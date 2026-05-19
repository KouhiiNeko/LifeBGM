import PlayerControls from './PlayerControls.jsx'
import TagPill from './TagPill.jsx'

export default function SceneStage({ scene, onExit }) {
  return (
    <section
      className="relative mx-auto flex min-h-screen w-full max-w-7xl items-center px-5 py-8 sm:px-8 lg:px-10"
      style={{
        '--accent': scene.accent,
        '--accent-soft': scene.accentSoft,
        '--scene-gradient': scene.gradient
      }}
    >
      <div className="scene-backdrop" aria-hidden="true">
        <div className="scene-backdrop-core" />
        <div className="scene-backdrop-lines">
          {Array.from({ length: 24 }).map((_, index) => (
            <span key={index} style={{ animationDelay: `${index * 90}ms` }} />
          ))}
        </div>
      </div>

      <div className="grid w-full items-center gap-8 lg:grid-cols-[1fr_0.85fr]">
        <section className="glass-panel animate-floatIn p-6 sm:p-8 lg:p-10">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-[var(--accent-soft)]">
            你正在进入：{scene.title}
          </p>
          <h2 className="mt-6 max-w-3xl font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            {scene.narration}
          </h2>

          <div className="mt-8 flex flex-wrap gap-2">
            {scene.tags.map((tag) => (
              <TagPill key={tag}>{tag}</TagPill>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <PlayerControls scene={scene} />
            <button className="exit-button" onClick={onExit} type="button">
              退出场景
            </button>
          </div>
        </section>

        <aside className="stage-poster animate-floatIn" style={{ animationDelay: '120ms' }}>
          <div className="poster-lens" />
          <div className="poster-orbit poster-orbit-one" />
          <div className="poster-orbit poster-orbit-two" />
          <div className="poster-content">
            <p>Scene</p>
            <strong>{scene.title}</strong>
            <span>{scene.tempo}</span>
          </div>
        </aside>
      </div>
    </section>
  )
}
