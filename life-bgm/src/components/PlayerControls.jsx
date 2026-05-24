import { useEffect, useRef, useState } from 'react'

let activeAudioElement = null

function stopActiveAudio(exceptAudio = null) {
  if (!activeAudioElement || activeAudioElement === exceptAudio) return

  activeAudioElement.pause()
  activeAudioElement.currentTime = 0
  activeAudioElement = null
}

export default function PlayerControls({
  scene,
  isPlaying: controlledIsPlaying,
  onPlayChange,
  className = ''
}) {
  const [internalIsPlaying, setInternalIsPlaying] = useState(false)
  const [progress, setProgress] = useState(28)
  const [audioMessage, setAudioMessage] = useState('')
  const audioRef = useRef(null)
  const isControlled = typeof controlledIsPlaying === 'boolean'
  const isPlaying = isControlled ? controlledIsPlaying : internalIsPlaying

  useEffect(() => {
    if (!isControlled) {
      setInternalIsPlaying(false)
    }
    setProgress(28)
    setAudioMessage('')
  }, [scene.id, isControlled])

  useEffect(() => {
    if (!isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause()
      }
      return undefined
    }

    if (!scene.audioSrc) {
      setAudioMessage('暂无本地音频，已切换为模拟播放')
      return undefined
    }

    let isDisposed = false
    const audio = new Audio(scene.audioSrc)
    audio.loop = true
    audio.preload = 'auto'
    audioRef.current = audio
    stopActiveAudio(audio)
    activeAudioElement = audio
    setAudioMessage('')

    function handleAudioError() {
      if (isDisposed) return
      setAudioMessage('暂无本地音频，已切换为模拟播放')
      if (activeAudioElement === audio) {
        activeAudioElement = null
      }
      audio.pause()
    }

    audio.addEventListener('error', handleAudioError)

    audio.play().catch(handleAudioError)

    return () => {
      isDisposed = true
      audio.removeEventListener('error', handleAudioError)
      audio.pause()
      audio.currentTime = 0

      if (activeAudioElement === audio) {
        activeAudioElement = null
      }

      if (audioRef.current === audio) {
        audioRef.current = null
      }
    }
  }, [isPlaying, scene.audioSrc, scene.id])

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
        {audioMessage && <p className="player-audio-message">{audioMessage}</p>}
      </div>
    </div>
  )
}
