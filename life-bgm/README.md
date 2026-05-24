# Life BGM

让 AI 为你的人生片段配乐。

Life BGM 是一个“人生背景音乐”产品 demo。用户可以选择当前生活场景，或让 AI 根据一段文字描述生成“人生电影片段”，并匹配本地氛围音频、旁白、情绪标签和音乐搜索入口。

## 产品理念

每个人都是自己人生电影的主角。

生活里有很多不被命名的片段：深夜写代码、通勤路上、刚从图书馆出来、情绪慢慢恢复、收拾房间、一个人散步。Life BGM 想做的是给这些片段一点电影感，让用户用音乐重新感知“此刻正在发生”。

## 核心功能

- AI 人生配乐导演：输入当前状态，由大模型生成 Life Scene。
- 普通预设场景：起床、出门、通勤、学习、写代码、散步、收拾房间、深夜模式、情绪恢复。
- 统一 LifeScene 数据结构：AI 结果、mock 结果、普通场景都统一为同一套字段。
- 本地音频播放：按 `useCase` 自动匹配 `public/audio/` 下的 mp3。
- 音频 fallback：本地 mp3 不存在或加载失败时，自动切换为模拟播放。
- 今日人生片段时间线：生成或进入场景后自动记录，使用 localStorage 持久化。
- 时间线管理：再次进入片段、删除单条片段、清空今日片段。
- 收藏片段：收藏、取消收藏、再次进入收藏片段。
- 播放体验：当前播放状态、播放动效、当前片段提示。
- 复制音乐搜索词：结果卡片、时间线、收藏均可复制。
- 辅助搜索跳转：YouTube / Spotify / 网易云音乐搜索入口。
- DeepSeek / OpenAI 后端代理：API Key 只存在后端 `.env`，不暴露到前端。
- mock fallback：真实 API 请求失败时仍能完成前端体验闭环。

## 技术栈

- React
- Vite
- Tailwind CSS
- Node.js
- Express
- DeepSeek API / OpenAI API
- localStorage
- HTMLAudioElement

## 项目结构

```text
life-bgm/
├─ public/
│  └─ audio/
│     ├─ README.md
│     ├─ ambient.mp3        # 本地文件，不建议提交
│     ├─ coding.mp3         # 本地文件，不建议提交
│     └─ ...
├─ server/
│  └─ index.js              # Express 后端代理
├─ src/
│  ├─ api/
│  │  └─ generateLifeScene.js
│  ├─ components/
│  │  ├─ AIDirectorPanel.jsx
│  │  ├─ AIDirectorStage.jsx
│  │  ├─ MusicSearchPanel.jsx
│  │  ├─ PlayerControls.jsx
│  │  ├─ PlayingWave.jsx
│  │  ├─ SceneCard.jsx
│  │  ├─ SceneGrid.jsx
│  │  └─ SceneStage.jsx
│  ├─ data/
│  │  ├─ mockAiDirector.js
│  │  └─ scenes.js
│  ├─ utils/
│  │  ├─ clipboard.js
│  │  ├─ lifeScene.js
│  │  ├─ lifeSceneAudio.js
│  │  ├─ lifeSceneStorage.js
│  │  └─ musicSearchLinks.js
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ .env.example
├─ package.json
├─ tailwind.config.js
└─ vite.config.js
```

## 环境变量配置

复制 `.env.example` 为 `.env`，再填入自己的 API Key。

DeepSeek 默认配置：

```env
AI_PROVIDER=deepseek
DEEPSEEK_API_KEY=sk-your-deepseek-api-key-here
DEEPSEEK_MODEL=deepseek-v4-flash
DEEPSEEK_BASE_URL=https://api.deepseek.com
REQUEST_TIMEOUT_MS=20000
PORT=8787
```

如果你的网络需要代理访问模型服务，可以增加：

```env
HTTPS_PROXY=http://127.0.0.1:7890
```

注意：真实 `.env` 已被 `.gitignore` 忽略，不要把 API Key 提交到 Git。

## 本地运行方式

安装依赖：

```bash
npm install
```

启动后端 API 代理：

```bash
npm run server
```

另开一个终端启动前端：

```bash
npm run dev
```

打开页面：

```text
http://127.0.0.1:5173/
```

生产构建：

```bash
npm run build
```

如果 PowerShell 禁止执行 `npm.ps1`，使用：

```powershell
npm.cmd run dev
npm.cmd run server
```

当前工作区带了便携版 Node.js，也可以使用：

```powershell
.\.tools\node-v22.11.0-win-x64\npm.cmd run dev
.\.tools\node-v22.11.0-win-x64\npm.cmd run server
```

## 音频文件放置说明

本地音频文件放在：

```text
public/audio/
```

播放器会根据 `useCase` 自动匹配：

```text
coding   -> /audio/coding.mp3
focus    -> /audio/focus.mp3
recovery -> /audio/recovery.mp3
walk     -> /audio/walk.mp3
commute  -> /audio/commute.mp3
sleep    -> /audio/sleep.mp3
workout  -> /audio/workout.mp3
unknown  -> /audio/ambient.mp3
```

建议文件名保持：

```text
public/audio/coding.mp3
public/audio/focus.mp3
public/audio/recovery.mp3
public/audio/walk.mp3
public/audio/commute.mp3
public/audio/sleep.mp3
public/audio/workout.mp3
public/audio/ambient.mp3
```

如果某个音频文件不存在，页面不会崩溃，播放器会显示“暂无本地音频，已切换为模拟播放”。

`public/audio/*.mp3` 已加入 `.gitignore`，避免误提交本地音频素材。

## DeepSeek / OpenAI 切换说明

后端通过 `AI_PROVIDER` 切换模型服务。

使用 DeepSeek：

```env
AI_PROVIDER=deepseek
DEEPSEEK_API_KEY=sk-your-deepseek-api-key-here
DEEPSEEK_MODEL=deepseek-v4-flash
DEEPSEEK_BASE_URL=https://api.deepseek.com
```

切换到 OpenAI：

```env
AI_PROVIDER=openai
OPENAI_API_KEY=sk-your-openai-api-key-here
OPENAI_MODEL=gpt-4o-mini
OPENAI_BASE_URL=https://api.openai.com/v1
```

修改 `.env` 后需要重启后端：

```bash
npm run server
```

## fallback mock 机制

前端调用：

```text
POST /api/generate-scene
```

如果出现以下情况，会自动回退到 `mockGenerateLifeScene`：

- 后端未启动
- API Key 未配置
- 模型服务网络错误
- 模型服务返回错误
- 返回内容不是合法 JSON
- JSON 字段不完整或无法 normalize

mock 结果会继续走统一的 LifeScene normalize，所以时间线、收藏、播放、本地音频和搜索入口都不会中断。

## 当前版本进度

当前项目已完成 v0.8：

- v0.1：React + Vite + Tailwind 原型
- v0.2：AI 导演页与 mock 生成
- v0.3：今日人生片段时间线与 localStorage
- v0.4：产品 demo 视觉打磨
- v0.5：复制搜索词与收藏片段
- v0.6：Node/Express 后端代理，接入真实大模型 API
- v0.7：音乐平台搜索跳转
- v0.8：本地氛围音频播放与统一 LifeScene 系统

## 后续计划

- 为不同 `useCase` 准备更完整的原创/可授权音频素材。
- 增加音量控制、循环模式和淡入淡出。
- 支持用户自定义上传本地音频。
- 增加 Life Scene 编辑功能。
- 增加多日历史回顾，而不只是“今日片段”。
- 增加导出人生片段卡片或分享图。
- 增加移动端交互细节优化。
- 为后端增加更完整的错误分类与请求日志。

## 截图

> 截图占位：首页

```text
docs/screenshots/home.png
```

> 截图占位：AI 导演页

```text
docs/screenshots/ai-director.png
```

> 截图占位：普通场景播放页

```text
docs/screenshots/scene-player.png
```
