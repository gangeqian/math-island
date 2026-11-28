# 数字探险岛 - 项目协作说明

## 项目命名与仓库
- 中文名数字探险岛，代码仓库名 math-island。数字过河是岛上第一个子游戏，后续子游戏围绕数学基本应用展开。
- 默认 GitHub 仓库：https://github.com/gangeqian/math-island （main 分支）。用户说上传或保存到仓库时，默认指这个地址。
- 沙箱内 git over HTTPS 会被代理拦截（401），改用 GitHub REST API（Git Data API：blob → tree → commit → ref）提交，令牌从 gh 已登录态读取，不要写死在脚本或文件里。
- 上传时排除 *.zip、.env.local、node_modules 与已从工作区删除的 stale 文件；dist 按历史惯例保留。

## 项目定位
面向 6 至 8 岁儿童的 20 以内加减法网页数学游戏《数字探险岛 - 数字过河》。
无后端、无账号、无第三方追踪，纯前端离线可运行。

## 技术边界
- TypeScript + HTML5 + CSS3 + 原生 SVG。
- 构建工具 Vite；单元测试 Vitest；浏览器测试 Playwright。
- 不使用 React、Vue、Phaser、Unity 等框架或游戏引擎。
- 数学引擎与表现层解耦：src/math 不引用 DOM、不引用 UI 模块。

## 目录约定
- src/math：纯数学逻辑，可独立测试。
- src/core：状态机、事件总线、游戏流程管理。
- src/games/river-crossing：过河游戏场景与动画。
- src/ui：页面级界面组件。
- src/services：存档、音效、奖励。
- src/art：原创 SVG 素材生成函数。
- public：PWA manifest、Service Worker、图标。
- tests/unit：数学引擎与逻辑单元测试。
- tests/e2e：浏览器端自动化测试。

## 开发约定
1. 每次提交前运行 npm run typecheck 与 npm test。
2. 新增数学规则必须同步补充单元测试。
3. 美术资源用原创 SVG 代码生成，禁止引用外链图片。
4. 游戏内文案面向儿童，友好、简短、鼓励性。
5. 状态切换必须经由状态机，禁止在 UI 事件里直接改写流程状态。
6. 动画与定时器在离开场景时必须清理，避免旧关卡回调残留。
7. 不编造测试结论；未做的真机测试明确标记为待人工验证。
