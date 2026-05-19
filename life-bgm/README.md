# life-bgm

“人生背景音乐”前端产品 demo。用户可以选择生活场景，也可以进入 AI 人生配乐导演，描述当前状态后生成一个电影感人生片段和适合搜索的 BGM 氛围。

## v0.6 新增

- 新增 Node.js + Express 后端代理：`POST /api/generate-scene`
- 前端通过本地接口生成片段，不暴露 API Key
- 后端从 `.env` 读取模型服务 API Key
- 支持 `AI_PROVIDER=deepseek` 或 `AI_PROVIDER=openai`
- API 失败、JSON 解析失败、网络错误时，前端自动回退到 `mockGenerateLifeScene`
- 保留时间线、收藏、播放、复制搜索词、换一种 BGM 等现有体验

## 配置 DeepSeek

复制 `.env.example` 为 `.env`，然后填入自己的 DeepSeek API Key：

```bash
AI_PROVIDER=deepseek
DEEPSEEK_API_KEY=sk-your-deepseek-api-key-here
DEEPSEEK_MODEL=deepseek-v4-flash
DEEPSEEK_BASE_URL=https://api.deepseek.com
REQUEST_TIMEOUT_MS=20000
PORT=8787
```

`.env` 已加入 `.gitignore`，不要提交真实 Key。

如果后端日志出现 `fetch failed`、`Connect Timeout Error`，说明当前终端网络连不上模型接口。可以让后端走你的本地代理，例如 Clash 常见端口：

```bash
HTTPS_PROXY=http://127.0.0.1:7890
```

修改 `.env` 后需要重启 `npm run server`。

## 切回 OpenAI

如果要切回 OpenAI，把 `.env` 改成：

```bash
AI_PROVIDER=openai
OPENAI_API_KEY=sk-your-openai-api-key-here
OPENAI_MODEL=gpt-4o-mini
OPENAI_BASE_URL=https://api.openai.com/v1
REQUEST_TIMEOUT_MS=20000
PORT=8787
```

## 运行命令

安装依赖：

```bash
npm install
```

启动后端代理：

```bash
npm run server
```

另开一个终端启动前端：

```bash
npm run dev
```

打开 Vite 地址，默认是：

```text
http://127.0.0.1:5173/
```

生产构建：

```bash
npm run build
```

当前工作区也带了便携版 Node.js，可以这样运行：

```powershell
.\.tools\node-v22.11.0-win-x64\npm.cmd install
.\.tools\node-v22.11.0-win-x64\npm.cmd run server
.\.tools\node-v22.11.0-win-x64\npm.cmd run dev
.\.tools\node-v22.11.0-win-x64\npm.cmd run build
```

## 文件作用

- `server/index.js`：Express 后端代理，读取环境变量并调用 DeepSeek 或 OpenAI。
- `.env.example`：环境变量示例，真实 `.env` 不提交。
- `vite.config.js`：Vite 配置，开发环境把 `/api` 代理到本地后端。
- `src/api/generateLifeScene.js`：前端生成片段 API 调用层，失败时回退到 mock。
- `src/data/mockAiDirector.js`：纯前端 mock 生成函数，作为 API fallback。
- `src/components/AIDirectorPanel.jsx`：AI 导演主界面，包含生成结果、时间线、收藏、播放和复制。
- `src/components/PlayerControls.jsx`：模拟播放器控件。
- `src/App.jsx`：应用主入口和页面切换。
- `src/index.css`：全局样式、电影感背景、玻璃拟态、播放动效。
- `src/data/scenes.js`：基础生活场景数据。
