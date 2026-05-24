import { normalizeLifeScene } from './lifeScene.js'

export const TIMELINE_STORAGE_KEY = 'life-bgm:today-life-scenes'
export const FAVORITES_STORAGE_KEY = 'life-bgm:favorite-life-scenes'

export function getTodayKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function createTimelineItem(scene) {
  const normalizedScene = normalizeLifeScene(scene)

  return {
    ...normalizedScene,
    timelineId: `${normalizedScene.id}-${Date.now()}`,
    createdAt: new Intl.DateTimeFormat('zh-CN', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date())
  }
}

export function getSceneFavoriteKey(scene) {
  return [scene.id, scene.variantIndex ?? 0, scene.sourcePrompt ?? ''].join('::')
}

export function loadTodayTimeline() {
  if (typeof window === 'undefined') return []

  try {
    const storedTimeline = JSON.parse(
      window.localStorage.getItem(TIMELINE_STORAGE_KEY) ?? '{}'
    )

    if (storedTimeline.date === getTodayKey() && Array.isArray(storedTimeline.items)) {
      return storedTimeline.items.map((item) => normalizeLifeScene(item))
    }
  } catch {
    return []
  }

  return []
}

export function saveTodayTimeline(items, date = getTodayKey()) {
  if (typeof window === 'undefined') return

  window.localStorage.setItem(
    TIMELINE_STORAGE_KEY,
    JSON.stringify({
      date,
      items: items.map((item) => normalizeLifeScene(item))
    })
  )
}

export function appendTodayTimelineItem(scene) {
  const today = getTodayKey()
  const timelineItem = createTimelineItem(scene)
  const currentTimeline = loadTodayTimeline()
  const nextTimeline = [timelineItem, ...currentTimeline]

  saveTodayTimeline(nextTimeline, today)

  return timelineItem
}

export function loadFavoriteScenes() {
  if (typeof window === 'undefined') return []

  try {
    const storedFavorites = JSON.parse(
      window.localStorage.getItem(FAVORITES_STORAGE_KEY) ?? '[]'
    )

    if (Array.isArray(storedFavorites)) {
      return storedFavorites.map((scene) => ({
        ...normalizeLifeScene(scene),
        favoriteKey: scene.favoriteKey,
        favoriteId: scene.favoriteId,
        favoritedAt: scene.favoritedAt
      }))
    }
  } catch {
    return []
  }

  return []
}

export function saveFavoriteScenes(scenes) {
  if (typeof window === 'undefined') return

  window.localStorage.setItem(
    FAVORITES_STORAGE_KEY,
    JSON.stringify(scenes.map((scene) => normalizeLifeScene(scene)))
  )
}
