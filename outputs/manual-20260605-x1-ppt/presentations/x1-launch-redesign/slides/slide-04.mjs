import { C, addBg, body, card, chip, title } from "./helpers.mjs";

const cols = [
  { head: "Awareness", sub: "痛点唤醒 ＆ 趋势科普", color: C.green },
  { head: "Consideration", sub: "硬核深度评测 ＆ ROI算账对比", color: C.cyan },
  { head: "Conversion", sub: "真实开箱晒单 ＆ 临门一脚", color: C.pink },
];

const rows = [
  {
    label: "OGC\n官方素材",
    cells: [
      [
        "痛点解决\"前后对比\" 视频",
        "低速+幅面受限，同时拥有振镜级极速与框架机大幅面，加工效率提升 3-10 倍\n一机兼容全品类材质，业务边界不再受限",
      ],
      [
        "产品视频",
        "产品背后故事/技术讲解篇",
        "短视频：卖点场景和利益点",
        "对比类文章：VSCO2/多机",
      ],
      ["开箱教程与各功能演示视频", "X1 配置推荐指南", "产品详情页"],
    ],
  },
  {
    label: "PGC\n红人媒体",
    cells: [
      [
        "行业市场趋势",
        "过去的激光机是一次性消费，未来的激光机是终身投资 \n为什么 90% 的激光店都卡在月入XX美元？\n做激光定制最痛苦的 5 件事，你中了几个？\n3 年换了 3 台机器，我花了多少冤枉钱？",
        "KOL痛点共鸣",
        "红人分享自己在相关领域遇到的痛点和困扰，自然引出产品作为解决方案，示例：\"我之前一直被 XX 问题困扰，直到我发现了这个X1...\"",
      ],
      [
        "深度测评+极限测试",
        "功能测试类：全材质/厚度极限测试、同一加工中三头无缝切换工作实况、大幅面彩色金属雕刻实测\n深度技术拆解：LaserSwap™技术、四轴联动难度在哪、X1 的模块化设计未来可以升级到什么程度",
        "真实商业ROI",
        "X1 能做的 10 个高利润小生意、用 X1 从 0 到 1开一个定制礼品店、不同行业的人怎么用X1赚钱？",
        "多机选择/竞品对比",
        "场景化创意展示",
      ],
      [
        "新手购机真实体验",
        "X1 开箱到第一个成品，全程无剪辑\n新手用 X1 能做什么？5 个最简单的入门项目",
        "ROI计算、回本周期内容",
        "我用 X1 在 30 天内赚回了成本、不同业务类型多久能回本、我用 X1 一周赚了多少钱？",
        "问题解答类",
        "关于 X1 最常见的 10 个问题解答、配件和激光头如何选配",
      ],
    ],
  },
  {
    label: "UGC\n用户分享",
    cells: [
      ["#xToolX1话题", "鼓励用户分享自己现有设备的经历"],
      ["普通人X1 创业成功纪录片", "全职妈妈 Lisa 、大学生 Mike、退休老人 Tom、小微企业主 John"],
      ["#xToolX1晒单征集活动", "社群“种草”与问答互助生态"],
    ],
  },
];

function cell(slide, ctx, x, y, w, h, color, entries) {
  ctx.addShape(slide, { x, y, w, h, fill: "#162336", line: ctx.line("#243B52", 1) });
  let cy = y + 12;
  entries.forEach((entry, idx) => {
    const isHead = idx % 2 === 0;
    if (isHead) {
      chip(slide, ctx, entry, x + 20, cy, w - 40, color, 9.6);
      cy += 30;
    } else {
      const textH = entry.length > 150 ? 74 : entry.length > 95 ? 58 : 38;
      body(slide, ctx, entry, x + 18, cy, w - 36, textH, { size: h > 180 ? 8.2 : 8.6, color: C.text });
      cy += textH + 4;
    }
  });
}

export async function slide04(presentation, ctx) {
  const slide = presentation.slides.add();
  addBg(slide, ctx);
  title(slide, ctx, "深度渗透Maker圈的内容路径", "", { x: 164, y: 22, w: 960, size: 33 });

  const startX = 142;
  const colW = 340;
  const gap = 24;
  cols.forEach((c, i) => {
    const x = startX + i * (colW + gap);
    chip(slide, ctx, c.head, x + 35, 82, 270, c.color, 17);
    body(slide, ctx, c.sub, x + 35, 115, 270, 22, { size: 12.5, color: C.white, bold: true, align: "center" });
    if (i < 2) {
      ctx.addShape(slide, { x: x + 316, y: 102, w: 42, h: 8, fill: "#AAB1BC" });
      ctx.addShape(slide, { x: x + 354, y: 93, w: 18, h: 26, geometry: "triangle", fill: "#AAB1BC" });
    }
  });

  const rowY = [160, 306, 622];
  const rowH = [140, 310, 88];
  rows.forEach((r, ri) => {
    card(slide, ctx, 30, rowY[ri], 92, rowH[ri], "#243B52", "#101B2A");
    body(slide, ctx, r.label, 42, rowY[ri] + rowH[ri] / 2 - 22, 68, 48, {
      size: 12,
      color: C.white,
      bold: true,
      align: "center",
    });
    r.cells.forEach((entries, ci) => {
      const x = startX + ci * (colW + gap);
      cell(slide, ctx, x, rowY[ri], colW, rowH[ri], cols[ci].color, entries);
    });
  });

  return slide;
}
