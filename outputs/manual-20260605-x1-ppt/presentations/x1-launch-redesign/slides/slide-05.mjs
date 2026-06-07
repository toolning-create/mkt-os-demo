import { C, addBg, body, card, title } from "./helpers.mjs";

const assetBase =
  "/Users/hk10005/Documents/MKT OS/outputs/manual-20260605-x1-ppt/presentations/x1-launch-redesign/template-inspect/assets/ppt/media";

const rows = [
  ["头部 KOL\n（50万以上）", "泛DIY类头部", "5%"],
  ["头部 KOL\n（10万-50万）", "垂类专业", "25%"],
  ["", "场景类\n（木工、金属）", "15%"],
  ["", "SMB类", "10%"],
  ["腰部 KOL（1-10万）", "垂类专业", "20%"],
  ["", "场景类\n（木工、金属、婚礼等）", "10%"],
  ["尾部 / KOC", "垂类综合口碑铺量", "15%"],
];

const cards = [
  {
    title: "激光垂类头部",
    sub: "垂直深耕，树立专业口碑",
    fans: "粉丝量级：10-50万",
    name: "Make or Break Shop",
    tag: "核心标签：激光极限测试专家、工业级设备评测标杆、硬核技术派",
    img: "image11.png",
    accent: C.green,
  },
  {
    title: "场景类（木工、金属）",
    sub: "实景演示，场景种草",
    fans: "粉丝量级：30-100万",
    name: "Kyle Royer",
    tag: "核心标签：个人专业匠人型 KOL，专注于手工定制刀具锻造领域",
    img: "image12.png",
    accent: C.green,
  },
  {
    title: "工具超头部红人",
    sub: "品牌曝光，辅助破圈",
    fans: "粉丝量级：100万+",
    name: "Jimmydiresta",
    tag: "核心标签：传奇 Maker、金属木工双料大师、硬核手工匠人、极限制作专家",
    img: "image9.png",
    accent: C.cyan,
  },
  {
    title: "SMB头部红人",
    sub: "实景演示，场景种草",
    fans: "粉丝量级：30-100万",
    name: "Jensen Tung",
    tag: "核心标签：工作室效率大师、数字制造实战派、极简实用主义者、SMB 创业导师",
    img: "image10.png",
    accent: C.cyan,
  },
];

function table(slide, ctx) {
  const x = 30;
  const y = 196;
  const col = [150, 230, 126];
  const rowH = 56;
  ctx.addShape(slide, { x, y, w: 506, h: 55, fill: "#02B45B", line: ctx.line(C.white, 1) });
  ["资源层级", "类型", "占比"].forEach((h, i) => {
    const cx = x + col.slice(0, i).reduce((a, b) => a + b, 0);
    body(slide, ctx, h, cx, y + 16, col[i], 22, { size: 14, color: C.white, bold: true, align: "center" });
    if (i > 0) ctx.addShape(slide, { x: cx, y, w: 2, h: 55 + rowH * rows.length, fill: C.white });
  });
  rows.forEach((r, ri) => {
    const ry = y + 55 + ri * rowH;
    ctx.addShape(slide, { x, y: ry, w: 506, h: rowH, fill: "#0E1828", line: ctx.line(C.white, 1) });
    let cx = x;
    r.forEach((text, i) => {
      body(slide, ctx, text, cx + 8, ry + 11, col[i] - 16, rowH - 16, {
        size: i === 2 ? 13 : 12,
        color: i === 1 && (text.includes("垂类") || text.includes("口碑")) ? C.green : C.white,
        bold: true,
        align: "center",
      });
      cx += col[i];
    });
  });
}

async function kolCard(slide, ctx, item, x, y, w, h) {
  card(slide, ctx, x, y, w, h, item.accent, "#111D2E");
  body(slide, ctx, item.title, x + 22, y + 24, w - 44, 32, { size: 20, color: C.white, bold: true, align: "center" });
  body(slide, ctx, item.sub, x + 22, y + 58, w - 44, 18, { size: 10, color: C.muted, bold: true, align: "center" });
  body(slide, ctx, item.fans, x + 22, y + 88, w - 44, 26, { size: 12, color: C.muted, bold: true, align: "center" });
  body(slide, ctx, item.name, x + 22, y + 116, w - 44, 32, { size: 20, color: item.accent, bold: true, align: "center", typeface: "Arial" });
  await ctx.addImage(slide, { path: `${assetBase}/${item.img}`, x: x + 58, y: y + 158, w: w - 116, h: 76, fit: "cover", alt: item.name });
  body(slide, ctx, item.tag, x + 24, y + 252, w - 48, 46, { size: 11, color: C.muted, bold: true, align: "center" });
}

export async function slide05(presentation, ctx) {
  const slide = presentation.slides.add();
  addBg(slide, ctx);
  title(slide, ctx, "精准打透激光垂类圈层：\nKOL合作与投放", "", { x: 54, y: 64, w: 500, h: 104, size: 31 });
  table(slide, ctx);

  const startX = 558;
  const w = 337;
  const h = 322;
  await kolCard(slide, ctx, cards[0], startX, 8, w, h);
  await kolCard(slide, ctx, cards[1], startX + 360, 8, w, h);
  await kolCard(slide, ctx, cards[2], startX, 374, w, h);
  await kolCard(slide, ctx, cards[3], startX + 360, 374, w, h);
  return slide;
}
