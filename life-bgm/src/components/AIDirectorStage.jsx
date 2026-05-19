import AIDirectorPanel from './AIDirectorPanel.jsx'

export default function AIDirectorStage({ onExit }) {
  return (
    <section className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-8 sm:px-8 lg:px-10">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-200/80">
            AI Director
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-white sm:text-5xl">
            AI 人生配乐导演
          </h1>
        </div>

        <button className="exit-button" onClick={onExit} type="button">
          返回首页
        </button>
      </header>

      <div className="grid flex-1 items-center gap-8 py-8 lg:grid-cols-[0.96fr_1.04fr] lg:py-10">
        <aside className="ai-stage-poster">
          <div className="ai-stage-disc" aria-hidden="true" />
          <div className="ai-stage-wave" aria-hidden="true">
            {Array.from({ length: 18 }).map((_, index) => (
              <span key={index} style={{ animationDelay: `${index * 80}ms` }} />
            ))}
          </div>
          <div className="ai-stage-copy">
            <p>Now directing</p>
            <strong>your life scene</strong>
          </div>
        </aside>

        <AIDirectorPanel className="lg:justify-self-end" />
      </div>
    </section>
  )
}
