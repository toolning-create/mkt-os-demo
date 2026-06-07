import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { findUnsafeCopyEditPaths, normaliseCopyEditsPayload } from "../src/lib/copyEditModel.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const copyEditsPath = path.join(rootDir, "src", "mocks", "campaignCopyEdits.json");
const host = "127.0.0.1";
const startPort = Number(process.env.PORT || 5174);

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(payload, null, 2));
}

async function readCopyEdits() {
  if (!existsSync(copyEditsPath)) {
    return normaliseCopyEditsPayload({});
  }

  const raw = await readFile(copyEditsPath, "utf8");
  return normaliseCopyEditsPayload(JSON.parse(raw));
}

function readRequestBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;

    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > 1_500_000) {
        reject(new Error("COPY_EDIT_PAYLOAD_TOO_LARGE"));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });

    request.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    request.on("error", reject);
  });
}

async function handleCopyEdits(request, response) {
  if (request.method === "GET") {
    try {
      sendJson(response, 200, await readCopyEdits());
    } catch (error) {
      sendJson(response, 500, { error: "COPY_EDIT_READ_FAILED", message: error.message });
    }
    return;
  }

  if (request.method === "POST") {
    try {
      const body = await readRequestBody(request);
      const parsedPayload = JSON.parse(body || "{}");
      const unsafePaths = findUnsafeCopyEditPaths(parsedPayload);
      if (unsafePaths.length) {
        throw new Error(`COPY_EDIT_PATH_NOT_ALLOWED: ${unsafePaths.slice(0, 3).join(", ")}`);
      }

      const payload = normaliseCopyEditsPayload(parsedPayload);
      await writeFile(copyEditsPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
      sendJson(response, 200, payload);
    } catch (error) {
      const statusCode = error.message === "COPY_EDIT_PAYLOAD_TOO_LARGE" ? 413 : 400;
      sendJson(response, statusCode, { error: "COPY_EDIT_SAVE_FAILED", message: error.message });
    }
    return;
  }

  sendJson(response, 405, { error: "METHOD_NOT_ALLOWED" });
}

async function serveStatic(request, response, pathname) {
  const cleanPath = pathname === "/" ? "/index.html" : pathname;
  const resolvedPath = path.resolve(rootDir, `.${decodeURIComponent(cleanPath)}`);

  if (!resolvedPath.startsWith(rootDir)) {
    response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Forbidden");
    return;
  }

  try {
    const content = await readFile(resolvedPath);
    response.writeHead(200, {
      "Cache-Control": "no-store",
      "Content-Type": mimeTypes[path.extname(resolvedPath)] || "application/octet-stream",
    });
    response.end(content);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
}

function createAppServer() {
  return createServer(async (request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);

  if (url.pathname === "/__mkt-os-copy-edits") {
    await handleCopyEdits(request, response);
    return;
  }

  await serveStatic(request, response, url.pathname);
  });
}

function listenOnAvailablePort(port, attemptsLeft = 20) {
  const server = createAppServer();

  server.once("error", (error) => {
    if (error.code === "EADDRINUSE" && attemptsLeft > 0) {
      listenOnAvailablePort(port + 1, attemptsLeft - 1);
      return;
    }

    console.error(error);
    process.exitCode = 1;
  });

  server.listen(port, host, () => {
    console.log(`MKT OS local demo: http://${host}:${port}`);
    if (port !== startPort) {
      console.log(`Port ${startPort} was busy, so the demo moved to ${port}.`);
    }
    console.log("Copy edits save to src/mocks/campaignCopyEdits.json");
  });
}

listenOnAvailablePort(startPort);
