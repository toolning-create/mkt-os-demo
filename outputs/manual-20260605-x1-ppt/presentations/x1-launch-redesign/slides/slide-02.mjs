import { C, addBg, body, card, label, sectionHeader, title } from "./helpers.mjs";

const stages = [
  {
    num: "01",
    title: "悬念预热",
    date: "8.20 - 9.3 (2周)",
    accent: C.green,
    claim: "What Defines the Next Generation of Lasers?",
    desc: "通过 \"痛点共鸣 + 悬念制造 + 圈层渗透\" 的组合拳，建立新品认知，通过预热沉淀意向用户。",
    items: [
      ["技术悬念", "每2天在页面+全域发一个视频，讲来时路+新技术"],
      ["Next Level展会", "现场真机演示 + 专属早鸟价锁单"],
      ["KOL矩阵预热：", "邀请20-30位KOL进行造势，I've been testing something big from xTool. It changes everything."],
      ["转化动作：", "预热页面留leads\n线下活动提前收款"],
    ],
  },
  {
    num: "02",
    title: "预售上市",
    date: "9.4 - 9.23 (3周)",
    accent: C.amber,
    claim: "The Next-Gen All-in-One Laser Factory",
    desc: "以技术功能和场景化种草Maker圈层，开启预售，举办线下发布会并联动KOL/媒体集中引爆声量。",
    items: [
      ["IFA全球发布会", "全球直播，线下展陈"],
      ["SMB 行业峰会", "精准击穿中SMB，把 \"X1 = 赚钱工具\" 的心智打透"],
      ["全量 KOL / 媒体：", "统一时间发布深度开箱 + 功能测评，集中爆发"],
      ["转化动作：", "全款预售权益\n分期付款\n全面Host可预约"],
    ],
  },
  {
    num: "03",
    title: "现货开售",
    date: "9.24 口碑发酵期",
    accent: C.blue,
    claim: "All the Best Lasers, Built into One",
    desc: "依托真实用户口碑打造强声量传播，塑造速通IP产品形象，聚焦好评沉淀并联合主播带货。",
    items: [
      ["口碑发酵月", "发起#xToolX1全球晒单#征集活动，用户开箱、第一个作品等"],
      ["Maker Faire", "占领全球 Maker 心智高地，展示 X1 的技术领先性和创意可能性"],
      ["转化动作：", "Trade-up 以旧换新\n现货赠礼"],
    ],
  },
  {
    num: "04",
    title: "持续热销",
    date: "10月 - 12月 不同激光头营销",
    accent: C.pink,
    claim: "All the Best Lasers, Built into One",
    desc: "落地可升级平台承诺，提升客单价 & LTV",
    items: [
      ["高利润赛道教育", "发布 \"行业趋势类\"、\"金属加工月入过万\"等内容"],
      ["KOL场景内容合作", "头部做商业案例，KOC 做真实使用分享"],
      ["UGC 激励", "发起 \"我的 X1 创业故事\" 大赛，奖励金属光源模块"],
      ["转化动作：", "配件模块老客专属 9 折优惠"],
    ],
  },
];

export async function slide02(presentation, ctx) {
  const slide = presentation.slides.add();
  addBg(slide, ctx);
  title(slide, ctx, "X1全球上市节奏与里程碑计划", "", { x: 80, y: 42, w: 1120, size: 35 });
  ctx.addShape(slide, { x: 80, y: 112, w: 1120, h: 1, fill: "#2E4860" });

  const w = 270;
  const gap = 18;
  const top = 142;
  stages.forEach((s, idx) => {
    const x = 80 + idx * (w + gap);
    card(slide, ctx, x, top, w, 522, s.accent, idx % 2 ? "#121F31" : "#162336");
    sectionHeader(slide, ctx, s.num, s.title, x + 18, top + 30, s.accent, 170);
    body(slide, ctx, s.date, x + 18, top + 62, w - 36, 20, { size: 11.5, color: C.muted });
    body(slide, ctx, s.claim, x + 18, top + 98, w - 36, 45, { size: 13.2, color: C.white, bold: true, typeface: "Arial" });
    body(slide, ctx, s.desc, x + 18, top + 154, w - 36, 70, { size: 11.2, color: C.muted });

    let y = top + 244;
    s.items.forEach(([head, text]) => {
      label(slide, ctx, head, x + 18, y, w - 36, s.accent, 11.2);
      body(slide, ctx, text, x + 18, y + 21, w - 36, 48, { size: 9.4, color: C.text, bold: true });
      y += text.includes("\n") ? 76 : 68;
    });
  });

  return slide;
}
