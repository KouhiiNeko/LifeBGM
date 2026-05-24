export default function SceneCard({ scene, index, onSelect }) {
  return (
    <button
      className="scene-card group min-h-[168px] text-left"
      onClick={onSelect}
      style={{ '--accent': scene.accent, '--scene-gradient': scene.gradient }}
      type="button"
    >
      <span className="scene-number">{String(index + 1).padStart(2, '0')}</span>
      <span className="scene-card-art" aria-hidden="true">
        <span />
      </span>
      <span className="relative z-10 mt-auto block">
        <span className="block text-2xl font-semibold text-white">{scene.sceneName}</span>
        <span className="mt-2 block text-sm leading-6 text-slate-300">{scene.subtitle}</span>
      </span>
      <span className="scene-card-shine" aria-hidden="true" />
    </button>
  )
}
