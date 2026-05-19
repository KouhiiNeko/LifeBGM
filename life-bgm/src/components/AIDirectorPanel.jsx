import { useEffect, useRef, useState } from 'react'
import { generateLifeScene } from '../api/generateLifeScene.js'
import PlayerControls from './PlayerControls.jsx'
import TagPill from './TagPill.jsx'

const TIMELINE_STORAGE_KEY = 'life-bgm:today-life-scenes'
const FAVORITES_STORAGE_KEY = 'life-bgm:favorite-life-scenes'
const EXAMPLE_PROMPTS = [
  '深夜写代码，有点焦虑但还想继续推进',
  '刚从图书馆出来，天黑了，有点累',
  '今天状态很差，只想慢慢恢复一下'
]

function getTodayKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function createTimelineItem(scene) {
  return {
    ...scene,
    timelineId: `${scene.id}-${Date.now()}`,
    createdAt: new Intl.DateTimeFormat('zh-CN', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date())
  }
}

function getSceneFavoriteKey(scene) {
  return [scene.id, scene.variantIndex ?? 0, scene.sourcePrompt ?? ''].join('::')
}

function loadTodayTimeline() {
  if (typeof window === 'undefined') return []

  try {
    const storedTimeline = JSON.parse(
      window.localStorage.getItem(TIMELINE_STORAGE_KEY) ?? '{}'
    )

    if (storedTimeline.date === getTodayKey() && Array.isArray(storedTimeline.items)) {
      return storedTimeline.items
    }
  } catch {
    return []
  }

  return []
}

function loadFavoriteScenes() {
  if (typeof window === 'undefined') return []

  try {
    const storedFavorites = JSON.parse(
      window.localStorage.getItem(FAVORITES_STORAGE_KEY) ?? '[]'
    )

    if (Array.isArray(storedFavorites)) {
      return storedFavorites
    }
  } catch {
    return []
  }

  return []
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to the textarea fallback for ordinary browser environments.
    }
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.focus()
  textarea.select()
  textarea.setSelectionRange(0, textarea.value.length)

  try {
    document.execCommand('copy')
    return true
  } finally {
    document.body.removeChild(textarea)
  }
}

export default function AIDirectorPanel({ className = '' }) {
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState(null)
  const [timelineDate, setTimelineDate] = useState(getTodayKey)
  const [timeline, setTimeline] = useState(loadTodayTimeline)
  const [favoriteScenes, setFavoriteScenes] = useState(loadFavoriteScenes)
  const [currentPlayingScene, setCurrentPlayingScene] = useState(null)
  const [copiedTarget, setCopiedTarget] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const copyTimerRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    window.localStorage.setItem(
      TIMELINE_STORAGE_KEY,
      JSON.stringify({
        date: timelineDate,
        items: timeline
      })
    )
  }, [timeline, timelineDate])

  useEffect(() => {
    if (typeof window === 'undefined') return

    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteScenes))
  }, [favoriteScenes])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  function addGeneratedScene(scene) {
    const today = getTodayKey()
    const timelineItem = createTimelineItem(scene)

    setTimelineDate(today)
    setResult(timelineItem)
    setTimeline((currentTimeline) =>
      timelineDate === today ? [timelineItem, ...currentTimeline] : [timelineItem]
    )
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const trimmedPrompt = prompt.trim()
    if (!trimmedPrompt || isGenerating) return

    setIsGenerating(true)
    try {
      const scene = await generateLifeScene(trimmedPrompt, { variant: 0 })
      addGeneratedScene(scene)
    } finally {
      setIsGenerating(false)
    }
  }

  async function handleAlternativeBgm() {
    if (!result || isGenerating) return

    const nextVariant = ((result.variantIndex ?? 0) + 1) % (result.variantCount ?? 1)
    const sourcePrompt = prompt.trim() || result.sourcePrompt || ''

    setIsGenerating(true)
    try {
      const scene = await generateLifeScene(sourcePrompt, { variant: nextVariant })
      addGeneratedScene(scene)
    } finally {
      setIsGenerating(false)
    }
  }

  function handlePlayChange(isPlaying, scene) {
    setCurrentPlayingScene(isPlaying ? scene : null)
  }

  function handleReenterScene(scene) {
    setResult(scene)
    setPrompt(scene.sourcePrompt ?? '')
    setCurrentPlayingScene(scene)
  }

  function handleClearTimeline() {
    setTimelineDate(getTodayKey())
    setTimeline([])
    setCurrentPlayingScene(null)
  }

  function handleExamplePrompt(examplePrompt) {
    setPrompt(examplePrompt)
  }

  function handleToggleFavorite(scene) {
    const favoriteKey = getSceneFavoriteKey(scene)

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
          ...scene,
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

  async function handleCopySearchKeywords(scene, targetId) {
    const didCopy = await copyTextToClipboard(scene.searchKeywords)

    if (!didCopy) return

    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current)
    }

    setCopiedTarget(targetId)
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedTarget(null)
    }, 1400)
  }

  const isResultPlaying =
    Boolean(result) && currentPlayingScene?.timelineId === result.timelineId
  const isResultFavorited =
    Boolean(result) &&
    favoriteScenes.some(
      (favoriteScene) => favoriteScene.favoriteKey === getSceneFavoriteKey(result)
    )

  return (
    <section className={`grid w-full max-w-2xl gap-4 ${className}`}>
      <form className="ai-director-panel" onSubmit={handleSubmit}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
            AI 人生配乐导演
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            告诉 AI 你现在的人生片段
          </h2>
        </div>

        <label className="sr-only" htmlFor="life-fragment">
          告诉 AI 你现在的人生片段
        </label>
        <textarea
          id="life-fragment"
          className="ai-director-input"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="例如“我现在深夜写代码，有点焦虑但还想继续推进”"
          rows={4}
        />

        <div className="example-prompt-section">
          <p className="ai-result-label">示例输入</p>
          <div className="example-prompt-grid">
            {EXAMPLE_PROMPTS.map((examplePrompt) => (
              <button
                className="example-prompt-card"
                key={examplePrompt}
                onClick={() => handleExamplePrompt(examplePrompt)}
                type="button"
              >
                {examplePrompt}
              </button>
            ))}
          </div>
        </div>

        <button
          className="ai-director-button"
          disabled={isGenerating || !prompt.trim()}
          type="submit"
        >
          {isGenerating ? '生成中...' : '生成我的 BGM'}
        </button>
      </form>

      {currentPlayingScene && <NowPlayingBanner scene={currentPlayingScene} />}

      {result ? (
        <AIResultCard
          isPlaying={isResultPlaying}
          isFavorited={isResultFavorited}
          isGenerating={isGenerating}
          result={result}
          copiedTarget={copiedTarget}
          onAlternativeBgm={handleAlternativeBgm}
          onCopySearchKeywords={handleCopySearchKeywords}
          onToggleFavorite={handleToggleFavorite}
          onPlayChange={handlePlayChange}
        />
      ) : (
        <AIEmptyState />
      )}

      <LifeSceneTimeline
        currentPlayingScene={currentPlayingScene}
        copiedTarget={copiedTarget}
        onClearTimeline={handleClearTimeline}
        onCopySearchKeywords={handleCopySearchKeywords}
        onReenterScene={handleReenterScene}
        timeline={timeline}
      />

      <FavoriteScenesPanel
        favoriteScenes={favoriteScenes}
        onReenterScene={handleReenterScene}
        onToggleFavorite={handleToggleFavorite}
      />
    </section>
  )
}

function AIEmptyState() {
  return (
    <section className="ai-empty-state">
      <span className="ai-empty-disc" aria-hidden="true" />
      <div className="relative z-10">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
          Ready
        </p>
        <h3 className="mt-3 font-display text-3xl leading-tight text-white">
          描述你此刻的状态，AI 会为这一幕配乐
        </h3>
        <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
          可以写情绪、地点、正在做的事，甚至只是一句“我有点累”。这里不会连接真实平台，
          只用 mock 结果展示完整体验。
        </p>
      </div>
    </section>
  )
}

function NowPlayingBanner({ scene }) {
  return (
    <div className="now-playing-banner">
      <span className="now-playing-dot" aria-hidden="true" />
      正在播放：{scene.sceneName} · {scene.musicStyle}
    </div>
  )
}

function AIResultCard({
  copiedTarget,
  isFavorited,
  isGenerating,
  isPlaying,
  onAlternativeBgm,
  onCopySearchKeywords,
  onPlayChange,
  onToggleFavorite,
  result
}) {
  const copyTargetId = `result-${result.timelineId}`

  return (
    <article
      className={`ai-result-card ${isPlaying ? 'is-currently-playing' : ''}`}
      style={{
        '--accent': result.accent,
        '--accent-soft': result.accentSoft,
        '--scene-gradient': result.gradient
      }}
    >
      <div className="ai-result-glow" aria-hidden="true" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent-soft)]">
              Generated scene
            </p>
            <h3 className="mt-3 font-display text-5xl leading-none text-white sm:text-6xl">
              {result.sceneName}
            </h3>
          </div>

          <button
            className="secondary-action-button"
            disabled={isGenerating}
            onClick={onAlternativeBgm}
            type="button"
          >
            {isGenerating ? '生成中...' : '换一种 BGM'}
          </button>
          <button
            className={`favorite-button ${isFavorited ? 'is-favorited' : ''}`}
            onClick={() => onToggleFavorite(result)}
            type="button"
          >
            {isFavorited ? '已收藏' : '收藏'}
          </button>
        </div>

        <blockquote className="ai-narration-block">
          {result.narration}
        </blockquote>

        <div className="ai-result-sections">
          <section className="ai-result-section">
            <p className="ai-result-label">情绪标签</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {result.moodTags.map((tag) => (
                <TagPill key={tag}>{tag}</TagPill>
              ))}
            </div>
          </section>

          <section className="ai-result-section">
            <p className="ai-result-label">音乐风格</p>
            <p className="mt-2 text-base font-semibold text-white">{result.musicStyle}</p>
          </section>

          <section className="ai-result-section">
            <p className="ai-result-label">推荐搜索关键词</p>
            <p className="mt-2 text-sm leading-6 text-slate-200">{result.searchKeywords}</p>
            <button
              className="copy-search-button"
              onClick={() => onCopySearchKeywords(result, copyTargetId)}
              type="button"
            >
              {copiedTarget === copyTargetId ? '已复制' : '复制音乐搜索词'}
            </button>
          </section>

          <section className="ai-result-section">
            <p className="ai-result-label">能量强度</p>
            <div className="mt-3 flex items-center gap-3 text-white">
              <span className="energy-meter" aria-hidden="true">
                <span style={{ width: `${result.energyLevel * 10}%` }} />
              </span>
              {result.energyLevel}/10
            </div>
          </section>

          <section className="ai-result-section sm:col-span-2">
            <p className="ai-result-label">适合场景</p>
            <p className="mt-2 text-sm leading-6 text-slate-200">{result.useCase}</p>
          </section>
        </div>

        <div className="mt-6 grid gap-3">
          <PlayerControls
            isPlaying={isPlaying}
            onPlayChange={onPlayChange}
            scene={result}
          />
          {isPlaying && <PlayingWave />}
        </div>
      </div>
    </article>
  )
}

function FavoriteScenesPanel({ favoriteScenes, onReenterScene, onToggleFavorite }) {
  return (
    <section className="favorite-scenes-card">
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
            Favorites
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white">我的收藏片段</h3>
        </div>
        <span className="text-sm text-slate-400">{favoriteScenes.length} 段</span>
      </div>

      {favoriteScenes.length > 0 ? (
        <div className="favorite-scenes-list">
          {favoriteScenes.map((scene) => (
            <article className="favorite-scene-item" key={scene.favoriteKey}>
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <strong className="text-white">{scene.sceneName}</strong>
                  <span className="favorite-scene-time">{scene.favoritedAt}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {scene.moodTags.map((tag) => (
                    <span className="ai-timeline-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm font-medium text-white">{scene.musicStyle}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{scene.narration}</p>
              </div>

              <div className="favorite-actions">
                <button
                  className="timeline-reenter-button"
                  onClick={() => onReenterScene(scene)}
                  type="button"
                >
                  再次进入此片段
                </button>
                <button
                  className="favorite-remove-button"
                  onClick={() => onToggleFavorite(scene)}
                  type="button"
                >
                  取消收藏
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="relative z-10 mt-5 text-sm text-slate-400">
          还没有收藏片段。
        </p>
      )}
    </section>
  )
}

function PlayingWave() {
  return (
    <div className="playing-wave" aria-hidden="true">
      {Array.from({ length: 18 }).map((_, index) => (
        <span key={index} style={{ animationDelay: `${index * 70}ms` }} />
      ))}
    </div>
  )
}

function LifeSceneTimeline({
  copiedTarget,
  currentPlayingScene,
  onClearTimeline,
  onCopySearchKeywords,
  onReenterScene,
  timeline
}) {
  return (
    <section className="ai-timeline-card">
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
            Today
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white">今日人生片段</h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-400">{timeline.length} 段</span>
          {timeline.length > 0 && (
            <button className="timeline-clear-button" onClick={onClearTimeline} type="button">
              清空今日片段
            </button>
          )}
        </div>
      </div>

      {timeline.length > 0 ? (
        <ol className="ai-timeline-list">
          {timeline.map((item) => {
            const isPlaying = currentPlayingScene?.timelineId === item.timelineId
            const copyTargetId = `timeline-${item.timelineId}`

            return (
              <li
                key={item.timelineId}
                className={`ai-timeline-item ${isPlaying ? 'is-playing' : ''}`}
              >
                <div className="ai-timeline-dot" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <time className="ai-timeline-time">{item.createdAt}</time>
                    <strong className="text-white">{item.sceneName}</strong>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.moodTags.map((tag) => (
                      <span className="ai-timeline-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-sm font-medium text-white">{item.musicStyle}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{item.narration}</p>
                  <div className="timeline-actions">
                    <button
                      className="timeline-reenter-button"
                      onClick={() => onReenterScene(item)}
                      type="button"
                    >
                      再次进入此片段
                    </button>
                    <button
                      className="timeline-copy-button"
                      onClick={() => onCopySearchKeywords(item, copyTargetId)}
                      type="button"
                    >
                      {copiedTarget === copyTargetId ? '已复制' : '复制音乐搜索词'}
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      ) : (
        <p className="relative z-10 mt-5 text-sm text-slate-400">
          今天的人生电影还没有开始记录。
        </p>
      )}
    </section>
  )
}
