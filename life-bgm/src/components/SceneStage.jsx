import { useEffect, useMemo, useRef, useState } from 'react'
import MusicSearchPanel from './MusicSearchPanel.jsx'
import PlayerControls from './PlayerControls.jsx'
import PlayingWave from './PlayingWave.jsx'
import TagPill from './TagPill.jsx'
import { copyTextToClipboard } from '../utils/clipboard.js'
import { normalizeLifeScene } from '../utils/lifeScene.js'
import {
  appendTodayTimelineItem,
  getSceneFavoriteKey,
  loadFavoriteScenes,
  saveFavoriteScenes
} from '../utils/lifeSceneStorage.js'

export default function SceneStage({ scene, onExit }) {
  const lifeScene = useMemo(() => normalizeLifeScene(scene), [scene])
  const [currentPlayingScene, setCurrentPlayingScene] = useState(null)
  const [favoriteScenes, setFavoriteScenes] = useState(loadFavoriteScenes)
  const [copiedTarget, setCopiedTarget] = useState(null)
  const [recordedAt, setRecordedAt] = useState('')
  const copyTimerRef = useRef(null)
  const hasRecordedRef = useRef(false)
  const favoriteKey = getSceneFavoriteKey(lifeScene)
  const isFavorited = favoriteScenes.some(
    (favoriteScene) => favoriteScene.favoriteKey === favoriteKey
  )
  const isPlaying = currentPlayingScene?.id === lifeScene.id

  useEffect(() => {
    if (hasRecordedRef.current) return

    hasRecordedRef.current = true
    const timelineItem = appendTodayTimelineItem(lifeScene)
    setRecordedAt(timelineItem.createdAt)
  }, [lifeScene])

  useEffect(() => {
    saveFavoriteScenes(favoriteScenes)
  }, [favoriteScenes])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  function handlePlayChange(nextIsPlaying) {
    setCurrentPlayingScene(nextIsPlaying ? lifeScene : null)
  }

  function handleToggleFavorite() {
    setFavoriteScenes((currentFavorites) => {
      const isAlreadyFavorited = currentFavorites.some(
        (favoriteScene) => favoriteScene.favoriteKey === favoriteKey
      )

      if (isAlreadyFavorited) {
        return currentFavorites.filter(
          (favoriteScene) => favoriteScene.favoriteKey !== favoriteKey
        )
      }

      return [
        {
          ...lifeScene,
          favoriteKey,
          favoriteId: `favorite-${Date.now()}`,
          favoritedAt: new Intl.DateTimeFormat('zh-CN', {
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
          }).format(new Date())
        },
        ...currentFavorites
      ]
    })
  }

  async function handleCopySearchKeywords() {
    const didCopy = await copyTextToClipboard(lifeScene.searchKeywords)

    if (!didCopy) return

    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current)
    }

    setCopiedTarget(lifeScene.id)
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedTarget(null)
    }, 1400)
  }

  return (
    <section
      className="relative mx-auto flex min-h-screen w-full max-w-7xl items-center px-5 py-8 sm:px-8 lg:px-10"
      style={{
        '--accent': lifeScene.accent,
        '--accent-soft': lifeScene.accentSoft,
        '--scene-gradient': lifeScene.gradient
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
            你正在进入：{lifeScene.sceneName}
          </p>
          <h2 className="mt-6 max-w-3xl font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            {lifeScene.narration}
          </h2>

          <div className="mt-8 flex flex-wrap gap-2">
            {lifeScene.moodTags.map((tag) => (
              <TagPill key={tag}>{tag}</TagPill>
            ))}
          </div>

          <div className="scene-meta-grid">
            <section className="ai-result-section">
              <p className="ai-result-label">音乐风格</p>
              <p className="mt-2 text-base font-semibold text-white">{lifeScene.musicStyle}</p>
            </section>
            <section className="ai-result-section">
              <p className="ai-result-label">搜索词</p>
              <p className="mt-2 text-sm leading-6 text-slate-200">{lifeScene.searchKeywords}</p>
            </section>
            <section className="ai-result-section">
              <p className="ai-result-label">本地音频</p>
              <p className="mt-2 text-sm leading-6 text-slate-200">{lifeScene.audioSrc}</p>
            </section>
            <section className="ai-result-section">
              <p className="ai-result-label">已记录</p>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                {recordedAt ? `今日人生片段 · ${recordedAt}` : '正在写入时间线'}
              </p>
            </section>
          </div>

          {isPlaying && (
            <div className="now-playing-banner mt-6">
              <span className="now-playing-dot" aria-hidden="true" />
              正在播放：{lifeScene.sceneName} · {lifeScene.musicStyle}
            </div>
          )}

          <div className="mt-6 grid gap-3">
            <PlayerControls
              isPlaying={isPlaying}
              onPlayChange={handlePlayChange}
              scene={lifeScene}
            />
            {isPlaying && <PlayingWave />}
          </div>

          <MusicSearchPanel searchKeywords={lifeScene.searchKeywords} />

          <div className="scene-action-row">
            <button
              className={`favorite-button ${isFavorited ? 'is-favorited' : ''}`}
              onClick={handleToggleFavorite}
              type="button"
            >
              {isFavorited ? '已收藏' : '收藏片段'}
            </button>
            <button
              className="copy-search-button"
              onClick={handleCopySearchKeywords}
              type="button"
            >
              {copiedTarget === lifeScene.id ? '已复制' : '复制搜索词'}
            </button>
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
            <strong>{lifeScene.sceneName}</strong>
            <span>{lifeScene.tempo}</span>
          </div>
        </aside>
      </div>
    </section>
  )
}
