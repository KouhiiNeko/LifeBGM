import { mockGenerateLifeScene } from '../data/mockAiDirector.js'
import { normalizeLifeScene } from '../utils/lifeScene.js'

const API_ENDPOINT = '/api/generate-scene'
const API_VARIANT_COUNT = 4

const apiVisualVariants = [
  {
    accent: '#c084fc',
    accentSoft: '#f0abfc',
    gradient: 'linear-gradient(135deg, #111827 0%, #4c1d95 50%, #e879f9 100%)'
  },
  {
    accent: '#38bdf8',
    accentSoft: '#bae6fd',
    gradient: 'linear-gradient(135deg, #082f49 0%, #1d4ed8 52%, #7dd3fc 100%)'
  },
  {
    accent: '#5eead4',
    accentSoft: '#ccfbf1',
    gradient: 'linear-gradient(135deg, #042f2e 0%, #0d9488 52%, #99f6e4 100%)'
  },
  {
    accent: '#f9a8d4',
    accentSoft: '#fbcfe8',
    gradient: 'linear-gradient(135deg, #3b1025 0%, #be185d 50%, #fbcfe8 100%)'
  }
]

function clampNumber(value, min, max) {
  const number = Number(value)

  if (!Number.isFinite(number)) return min

  return Math.min(max, Math.max(min, Math.round(number)))
}

function compactText(value, fallback) {
  if (typeof value !== 'string') return fallback

  return value.trim() || fallback
}

function compactTags(tags) {
  if (!Array.isArray(tags)) {
    throw new Error('AI response moodTags must be an array.')
  }

  const compactedTags = tags
    .map((tag) => String(tag).trim())
    .filter(Boolean)
    .slice(0, 3)

  if (compactedTags.length === 0) {
    throw new Error('AI response moodTags is empty.')
  }

  return compactedTags
}

function normalizeApiScene(data, prompt, variant) {
  const variantIndex = Math.abs(variant ?? 0) % API_VARIANT_COUNT
  const visual = apiVisualVariants[variantIndex % apiVisualVariants.length]
  const apiEnergyLevel = clampNumber(data.energyLevel, 1, 5)

  return normalizeLifeScene({
    id: `ai-api-${Date.now()}-${variantIndex}`,
    sceneName: Array.from(compactText(data.sceneName, '未命名片段')).slice(0, 6).join(''),
    moodTags: compactTags(data.moodTags),
    musicStyle: compactText(data.musicStyle, 'cinematic ambient + soft piano'),
    searchKeywords: compactText(
      data.searchKeywords,
      'cinematic ambient soft piano life scene'
    ),
    narration: compactText(
      data.narration,
      '镜头安静地跟着你，给这一刻留下一点光。'
    ),
    energyLevel: apiEnergyLevel * 2,
    tempo: compactText(data.tempo, 'medium'),
    useCase: compactText(data.useCase, 'unknown'),
    ...visual,
    variantIndex,
    variantCount: API_VARIANT_COUNT,
    sourcePrompt: prompt.trim(),
    generatedBy: 'api'
  })
}

export async function generateLifeScene(prompt, options = {}) {
  const sourcePrompt = typeof prompt === 'string' ? prompt : ''
  const variant = options.variant ?? 0

  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: sourcePrompt,
        variant
      })
    })

    if (!response.ok) {
      throw new Error(`Generate scene API failed: ${response.status}`)
    }

    const data = await response.json()

    return normalizeApiScene(data, sourcePrompt, variant)
  } catch (error) {
    console.warn('Falling back to mock life scene:', error)
    return {
      ...mockGenerateLifeScene(sourcePrompt, { variant }),
      generatedBy: 'mock'
    }
  }
}
