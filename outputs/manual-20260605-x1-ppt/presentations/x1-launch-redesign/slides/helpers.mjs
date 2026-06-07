export const C = {
  bg: "#0B1322",
  panel: "#111D2E",
  panel2: "#162336",
  panel3: "#1B2A40",
  text: "#F5F7FB",
  muted: "#AEB8C8",
  faint: "#6F7A8D",
  line: "#223B50",
  cyan: "#12B8F2",
  green: "#31E5A1",
  blue: "#4E8DFF",
  pink: "#FF477A",
  amber: "#FFB020",
  white: "#FFFFFF",
};

export function addBg(slide, ctx, pageLabel = "") {
  ctx.addShape(slide, { x: 0, y: 0, w: ctx.W, h: ctx.H, fill: C.bg });
  ctx.addShape(slide, { x: 0, y: 540, w: ctx.W, h: 180, fill: "#0D2631" });
  for (let x = 80; x <= 1200; x += 80) {
    ctx.addShape(slide, { x, y: 0, w: 1, h: ctx.H, fill: "#14324A55" });
  }
  for (let y = 80; y <= 680; y += 80) {
    ctx.addShape(slide, { x: 0, y, w: ctx.W, h: 1, fill: "#14324A44" });
  }
  ctx.addShape(slide, { x: 64, y: 64, w: 88, h: 4, fill: C.green });
  ctx.addShape(slide, { x: 1128, y: 64, w: 88, h: 4, fill: C.cyan });
  if (pageLabel) {
    ctx.addText(slide, {
      text: pageLabel,
      x: 1120,
      y: 34,
      w: 96,
      h: 22,
      size: 10,
      color: C.faint,
      align: "right",
      typeface: "Arial",
    });
  }
}

export function title(slide, ctx, main, sub = "", opts = {}) {
  ctx.addText(slide, {
    text: main,
    x: opts.x ?? 72,
    y: opts.y ?? 44,
    w: opts.w ?? 1100,
    h: opts.h ?? 54,
    size: opts.size ?? 34,
    color: opts.color ?? C.green,
    bold: true,
    typeface: "Noto Sans SC",
  });
  if (sub) {
    ctx.addText(slide, {
      text: sub,
      x: opts.subX ?? 74,
      y: opts.subY ?? 96,
      w: opts.subW ?? 1080,
      h: opts.subH ?? 26,
      size: opts.subSize ?? 15,
      color: opts.subColor ?? C.cyan,
      bold: true,
      typeface: "Arial",
    });
  }
}

export function card(slide, ctx, x, y, w, h, accent = C.green, fill = C.panel) {
  ctx.addShape(slide, { x, y, w, h, fill, line: ctx.line("#1F394E", 1) });
  ctx.addShape(slide, { x, y, w, h: 4, fill: accent });
}

export function chip(slide, ctx, text, x, y, w, accent = C.green, size = 12) {
  ctx.addShape(slide, { x, y, w, h: 26, fill: accent });
  ctx.addText(slide, {
    text,
    x,
    y: y + 4,
    w,
    h: 18,
    size,
    color: C.white,
    bold: true,
    align: "center",
    typeface: "Noto Sans SC",
  });
}

export function label(slide, ctx, text, x, y, w, color = C.green, size = 13) {
  ctx.addText(slide, {
    text,
    x,
    y,
    w,
    h: 20,
    size,
    color,
    bold: true,
    typeface: "Noto Sans SC",
  });
}

export function body(slide, ctx, text, x, y, w, h, opts = {}) {
  return ctx.addText(slide, {
    text,
    x,
    y,
    w,
    h,
    size: opts.size ?? 12.5,
    color: opts.color ?? C.text,
    bold: opts.bold ?? false,
    typeface: opts.typeface ?? "Noto Sans SC",
    insets: opts.insets ?? { left: 0, right: 0, top: 0, bottom: 0 },
  });
}

export function sectionHeader(slide, ctx, num, text, x, y, color = C.green, w = 240) {
  ctx.addText(slide, {
    text: num,
    x,
    y,
    w: 34,
    h: 26,
    size: 21,
    color,
    bold: true,
    typeface: "Arial",
  });
  ctx.addText(slide, {
    text,
    x: x + 40,
    y: y + 1,
    w,
    h: 24,
    size: 18,
    color,
    bold: true,
    typeface: "Noto Sans SC",
  });
}

export function arrow(slide, ctx, x, y, w, color = "#A8B2C0") {
  ctx.addShape(slide, { x, y: y + 9, w: w - 16, h: 10, fill: color });
  ctx.addShape(slide, { x: x + w - 20, y, w: 22, h: 28, geometry: "triangle", fill: color });
}
