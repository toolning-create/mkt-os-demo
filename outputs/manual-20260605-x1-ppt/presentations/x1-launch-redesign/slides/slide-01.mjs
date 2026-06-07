import { C, addBg } from "./helpers.mjs";

export async function slide01(presentation, ctx) {
  const slide = presentation.slides.add();
  addBg(slide, ctx);
  ctx.addShape(slide, { x: 0, y: 0, w: ctx.W, h: ctx.H, fill: "#07101D" });
  ctx.addShape(slide, { x: 0, y: 512, w: ctx.W, h: 208, fill: "#0B2831" });
  for (let i = 0; i < 7; i += 1) {
    ctx.addShape(slide, { x: 112 + i * 176, y: 120 + i * 22, w: 120, h: 1, fill: "#2CE6A755" });
  }
  ctx.addText(slide, {
    text: "X1 新品上市方案",
    x: 250,
    y: 258,
    w: 780,
    h: 76,
    size: 46,
    color: C.white,
    bold: true,
    align: "center",
    typeface: "Noto Sans SC",
  });
  ctx.addShape(slide, { x: 548, y: 392, w: 184, h: 5, fill: C.green });
  return slide;
}
