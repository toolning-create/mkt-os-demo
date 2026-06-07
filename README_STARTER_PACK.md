# AI Coding Starter Pack

这是一个通用 AI Coding 治理包，适合非技术营销同事用 Codex 搭建工具、看板、自动化流程、AI 助手或轻量系统。

## 推荐阅读顺序

1. `00_非技术同事先看.md`
2. `01_五个万能口令.md`
3. `AGENTS.md`
4. 需要细节时再读 `docs/`

## 解压后怎么用

把整个 zip 解压到项目根目录。

之后每次和 Codex 开始任务时，先说：

```text
请先读取 AGENTS.md。现在只做一个小版本，先用 mock data，不接真实接口。
```

## 这个包的默认工作方式

- 小白先看根目录 00、01、02。
- Codex 先读 `AGENTS.md`。
- UI 任务读 `docs/design/`。
- 页面要更漂亮时，Codex 自动参考 `docs/design/BEAUTIFUL_UI_DEFAULTS.md` 和 `.agents/skills/xtool-ui-polish/`。
- 工程任务读 `docs/engineering/`。
- 复杂治理、代码健康、PRD 同步、排障读 `docs/coding-governance/`。
- 自动化技能提示放在 `.agents/skills/`。

## 安全底线

不要把这些东西交给 Codex：

- token
- API key
- App Secret
- `.env`
- `.env.local`
- 数据库地址
- 真实账号密码
- 生产环境配置
- 真实客户、广告、支付、财务账号信息

## 推荐节奏

1. 先做 mock 版本。
2. 每次只做一个小版本。
3. 看得见、能打开、能验证之后，再做下一步。
4. 复杂任务先要计划。
5. 变慢、闪屏、打不开时先排查。
6. 功能变化后同步 PRD。
7. 发给别人前跑发布检查，Codex 自动参考 `.agents/skills/xtool-release-check/`。
