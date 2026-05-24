# Life BGM Local Audio

把本地氛围音频 mp3 放在这个目录下，播放器会按 `useCase` 自动匹配：

```text
coding.mp3
focus.mp3
recovery.mp3
walk.mp3
commute.mp3
sleep.mp3
workout.mp3
ambient.mp3
```

例如文件 `public/audio/coding.mp3` 会在页面中通过 `/audio/coding.mp3` 访问。

如果某个文件不存在，播放器会自动回退到模拟播放，不会导致页面崩溃。
