import { useEffect, useState } from 'react'

export default function PlayerControls({
  scene,
  isPlaying: controlledIsPlaying,
  onPlayChange,
  className = ''
}) {
  const [internalIsPlaying, setInternalIsPlaying] = useState(false)
  const [progress, setProgress] = useState(28)
  const isControlled = typeof controlledIsPlaying === 'boolean'
  const isPlaying = isControlled ? controlledIsPlaying : internalIsPlaying

  useEffect(() => {
    if (!isControlled) {
      setInternalIsPlaying(false)
    }
    setProgress(28)
  }, [scene.id, isControlled])

  useEffect(() => {
    if (!isPlaying) return undefined

    const timer = window.setInterval(() => {
      setProgress((current) => (current >= 100 ? 0 : current + 1.6))
    }, 420)

    return () => window.clearInterval(timer)
  }, [isPlaying])

  function handleTogglePlay() {
    const nextIsPlaying = !isPlaying

    if (!isControlled) {
      setInternalIsPlaying(nextIsPlaying)
    }

    onPlayChange?.(nextIsPlaying, scene)
  }

  return (
    <div className={`player-shell ${isPlaying ? 'is-playing' : ''} ${className}`}>
      <button
        className="play-button"
        onClick={handleTogglePlay}
        type="button"
        aria-label={isPlaying ? '暂停当前 BGM' : '播放当前 BGM'}
      >
        <span className={isPlaying ? 'pause-icon' : 'play-icon'} aria-hidden="true" />
      </button>

      <div className="min-w-0 flex-1">
        <div className="mb-2 flex items-center justify-between gap-4 text-xs uppercase tracking-[0.22em] text-slate-400">
          <span>{isPlaying ? 'Playing' : 'Paused'}</span>
          <span>{scene.tempo}</span>
        </div>
        <div className="progress-track" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  )
}
