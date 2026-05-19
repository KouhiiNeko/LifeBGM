# life-bgm

“人生背景音乐”前端 App 原型。用户选择当前生活场景后，App 会切换到电影感场景视图，并用模拟播放器呈现对应的 BGM 氛围。

## 运行命令

如果系统已经安装了 Node.js 和 npm：

```bash
npm install
npm run dev
```

当前工作区已经配置了便携版 Node.js，也可以直接使用：

```powershell
.\.tools\node-v22.11.0-win-x64\npm.cmd install
.\.tools\node-v22.11.0-win-x64\npm.cmd run dev
```

构建生产版本：

```bash
npm run build
```

本地预览构建结果：

```bash
npm run preview
```

## 文件作用

- `package.json`：项目依赖与 Vite 运行脚本。
- `package-lock.json`：锁定当前已安装依赖版本。
- `vite.config.js`：Vite 配置，接入 React 插件。
- `index.html`：Vite 应用入口 HTML。
- `tailwind.config.js`：Tailwind 内容扫描、主题扩展、动画配置。
- `postcss.config.js`：Tailwind 与 Autoprefixer 的 PostCSS 配置。
- `src/main.jsx`：React 挂载入口。
- `src/App.jsx`：主应用状态，负责首页和场景详情视图切换。
- `src/data/scenes.js`：九个生活场景的数据、旁白、标签和视觉参数。
- `src/components/SceneGrid.jsx`：首页场景卡片网格。
- `src/components/SceneCard.jsx`：单个场景卡片。
- `src/components/SceneStage.jsx`：选中场景后的电影感详情视图。
- `src/components/PlayerControls.jsx`：模拟播放 / 暂停与进度条。
- `src/components/TagPill.jsx`：BGM 风格标签组件。
- `src/index.css`：Tailwind 入口、全局样式、玻璃拟态和场景视觉效果。
