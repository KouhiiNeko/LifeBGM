import { useState } from 'react'
import AIDirectorStage from './components/AIDirectorStage.jsx'
import SceneGrid from './components/SceneGrid.jsx'
import SceneStage from './components/SceneStage.jsx'
import { scenes } from './data/scenes.js'

export default function App() {
  const [activeScene, setActiveScene] = useState(null)
  const [isAiDirectorOpen, setIsAiDirectorOpen] = useState(false)

  return (
    <main className="min-h-screen overflow-hidden bg-[#070911] text-white">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(125,211,252,0.2),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.18),transparent_34%),linear-gradient(145deg,#070911_0%,#101426_48%,#05060a_100%)]" />
        <div className="film-grain" />
      </div>

      {activeScene ? (
        <SceneStage scene={activeScene} onExit={() => setActiveScene(null)} />
      ) : isAiDirectorOpen ? (
        <AIDirectorStage onExit={() => setIsAiDirectorOpen(false)} />
      ) : (
        <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-8 sm:px-8 lg:px-10">
          <header className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="brand-mark" aria-hidden="true">
                <span />
              </div>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-slate-300">
                life-bgm
              </p>
            </div>
            <div className="hidden h-px flex-1 bg-white/10 sm:block" />
            <p className="hidden text-sm text-slate-400 sm:block">
              Cinematic mood player
            </p>
          </header>

          <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[0.92fr_1.08fr] lg:py-12">
            <section className="animate-floatIn">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.32em] text-cyan-200/80">
                AI cinematic scoring
              </p>
              <h1 className="home-hero-title max-w-3xl font-display text-6xl leading-tight text-white sm:text-7xl lg:text-8xl">
                Life BGM
              </h1>
              <p className="home-hero-slogan mt-5 max-w-xl text-2xl font-semibold leading-9 text-white">
                让 AI 为你的人生片段配乐
              </p>
              <p className="mt-4 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                描述你正在经历的情绪、状态或场景，Life BGM 会把这一刻生成电影片段，
                推荐 BGM 氛围，并记录成属于今天的人生时间线。
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  className="hero-primary-button"
                  onClick={() => setIsAiDirectorOpen(true)}
                  type="button"
                >
                  进入导演模式
                </button>
                <span className="text-sm text-slate-400">
                  或者从右侧选择一个生活场景
                </span>
              </div>

              <div className="cinema-window mt-9 max-w-xl">
                <div className="cinema-sky" />
                <div className="cinema-road" />
                <div className="cinema-caption">
                  <span>Now scoring</span>
                  <strong>your current scene</strong>
                </div>
              </div>
            </section>

            <SceneGrid scenes={scenes} onSelectScene={setActiveScene} />
          </div>
        </section>
      )}
    </main>
  )
}
