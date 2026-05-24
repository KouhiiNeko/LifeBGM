import { getAudioSrcForUseCase } from './lifeSceneAudio.js'

const ALLOWED_USE_CASES = new Set([
  'coding',
  'focus',
  'recovery',
  'walk',
  'commute',
  'sleep',
  'workout',
  'unknown'
])

function compactString(value, fallback = '') {
  if (typeof value !== 'string') return fallback

  return value.trim() || fallback
}

function compactTags(value) {
  if (!Array.isArray(value)) return ['未命名']

  const tags = value.map((tag) => String(tag).trim()).filter(Boolean)

  return tags.length > 0 ? tags : ['未命名']
}

function clampEnergyLevel(value) {
  const number = Number(value)

  if (!Number.isFinite(number)) return 5

  return Math.min(10, Math.max(1, Math.round(number)))
}

export function normalizeLifeScene(scene) {
  const rawUseCase = compactString(scene?.useCase, 'unknown').toLowerCase()
  const useCase = ALLOWED_USE_CASES.has(rawUseCase) ? rawUseCase : 'unknown'
  const moodTags = compactTags(scene?.moodTags ?? scene?.tags)
  const musicStyle = compactString(scene?.musicStyle, moodTags.join(' + '))
  const sceneName = compactString(scene?.sceneName ?? scene?.title, '未命名片段')

  return {
    ...scene,
    id: compactString(scene?.id, `life-scene-${Date.now()}`),
    sceneName,
    moodTags,
    musicStyle,
    searchKeywords: compactString(scene?.searchKeywords, musicStyle),
    narration: compactString(scene?.narration, '这一幕还没有旁白，但音乐已经在场。'),
    energyLevel: clampEnergyLevel(scene?.energyLevel),
    tempo: compactString(scene?.tempo, 'medium'),
    useCase,
    audioSrc: compactString(scene?.audioSrc, getAudioSrcForUseCase(useCase))
  }
}
