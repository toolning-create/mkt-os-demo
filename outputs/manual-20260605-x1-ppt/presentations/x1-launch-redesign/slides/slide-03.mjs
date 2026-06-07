import { C, addBg, body, card, chip, title } from "./helpers.mjs";

const pillars = [
  {
    head: "全能进化",
    sub: "全光源覆盖，生意无边界",
    accent: C.green,
    text: [
      "首创多光源可调平台，一台设备集成多种激光源，实现“一台顶5台”的超高性价比配置。",
      "兼容百种材料工艺，轻松应对复杂材质与多样SKU需求。",
      "多工艺协同加工，一机即可完成高阶复杂合成品制作，打破传统设备的单一功能限制。",
    ],
  },
  {
    head: "产能革命",
    sub: "极速生产，大有可为",
    accent: C.cyan,
    text: [
      "4000mm/s 极速生产速度，小批量订单可瞬间拉满效率，大幅压缩交付周期。",
      "拥有610×305mm级别振镜幅面，轻松承接大尺寸设计需求，拓展业务边界。",
      "CoreXY 运动框架\n2500mm/s² 加速度，高加速度矢量切割，转角不掉速。",
    ],
  },
  {
    head: "极简智造",
    sub: "准备更少，出手更准",
    accent: C.blue,
    text: [
      "全自动可视化极简智控，操作直观易懂，新手也能极速上手，省时更高效。",
      "配备双摄像头智能定位，实现“所见即所得”，仅需3秒即可完成精准定位，告别繁琐调试。",
      "预知式人工智能料库自动排单，智能规避错误流程，从源头避免批量报废风险。",
    ],
  },
  {
    head: "可靠护航",
    sub: "工业级防护，长时间更安心",
    accent: C.green,
    text: [
      "搭载全域智能安全防护，秒发现秒灭火。",
      "一体压铸工业级机身，高精度加工且稳定，旺季连轴转依旧精准稳定。",
      "达到Class1 家用级安全标准，安全无隐患，无论是工作室还是门店经营，均无使用禁区。",
    ],
  },
];

export async function slide03(presentation, ctx) {
  const slide = presentation.slides.add();
  addBg(slide, ctx);
  title(slide, ctx, "信息桥梁：The Next-Gen All-In-One Laser Factory", "All the Best Lasers, Built into One", {
    x: 54,
    y: 38,
    w: 1160,
    size: 33,
    subX: 376,
    subY: 106,
    subW: 540,
    subSize: 21,
    subColor: C.cyan,
  });

  const x0 = 64;
  const y0 = 172;
  const w = 276;
  const gap = 15;
  pillars.forEach((p, i) => {
    const x = x0 + i * (w + gap);
    card(slide, ctx, x, y0, w, 362, p.accent, "#111D2E");
    chip(slide, ctx, p.head, x + 22, y0 + 28, 116, p.accent, 15);
    body(slide, ctx, p.sub, x + 22, y0 + 64, w - 44, 24, { size: 11.5, color: p.accent, bold: true });
    let y = y0 + 112;
    p.text.forEach((t, index) => {
      ctx.addShape(slide, { x: x + 22, y: y + 5, w: 6, h: 6, fill: p.accent });
      body(slide, ctx, t, x + 38, y, w - 58, index === 2 ? 72 : 58, { size: 12.1, color: C.text });
      y += index === 2 ? 82 : 68;
    });
  });

  ctx.addShape(slide, { x: 54, y: 578, w: 1172, h: 78, fill: "#0E1D2E", line: ctx.line(C.green, 1.2) });
  body(
    slide,
    ctx,
    "为【欧美个人SMB店主】在【旺季爆单赶工 & 跨材质定制订单】场景下，通过【4000mm/s四轴联动巨幅系统 & 行业首创多光源】，实现【单人产能利润的指数级爆发与极低成本的无边界扩品】！",
    82,
    604,
    1116,
    32,
    { size: 13.2, color: C.white, bold: true },
  );
  return slide;
}
