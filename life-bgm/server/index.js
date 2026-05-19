import 'dotenv/config'
import express from 'express'
import { fetch, ProxyAgent } from 'undici'

const app = express()
const PORT = process.env.PORT || 8787
const AI_PROVIDER = (process.env.AI_PROVIDER || (process.env.DEEPSEEK_API_KEY ? 'deepseek' : 'openai')).toLowerCase()
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini'
const OPENAI_BASE_URL = (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/+$/, '')
const DEEPSEEK_MODEL = process.env.DEEPSEEK_MODEL || 'deepseek-v4-flash'
const DEEPSEEK_BASE_URL = (process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com').replace(/\/+$/, '')
const REQUEST_TIMEOUT_MS = clampNumber(process.env.REQUEST_TIMEOUT_MS ?? process.env.OPENAI_TIMEOUT_MS ?? 20000, 1000, 120000)
const PROXY_URL = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || process.env.ALL_PROXY || ''
const PROXY_DISPATCHER = createProxyDispatcher()

const SYSTEM_PROMPT = `你是一个“人生电影配乐导演”。
用户会描述自己当前的状态、情绪或正在做的事情。
你的任务是把它转化成一个适合播放背景音乐的人生电影片段。
请只返回 JSON，不要输出多余解释。
JSON 格式必须严格为：
{
  "sceneName": "场景名，6个字以内",
  "moodTags": ["情绪1", "情绪2", "情绪3"],
  "musicStyle": "音乐风格组合",
  "searchKeywords": "适合在音乐平台搜索的英文关键词",
  "narration": "一句电影旁白，温柔、有画面感，不要鸡汤",
  "energyLevel": 1-5,
  "tempo": "slow / medium / fast",
  "useCase": "focus / walk / recovery / sleep / commute / coding / workout / unknown"
}`

const sceneSchema = {
  type: 'object',
  additionalProperties: false,
  required: [
    'sceneName',
    'moodTags',
    'musicStyle',
    'searchKeywords',
    'narration',
    'energyLevel',
    'tempo',
    'useCase'
  ],
  properties: {
    sceneName: {
      type: 'string',
      description: '场景名，6个字以内'
    },
    moodTags: {
      type: 'array',
      minItems: 1,
      maxItems: 3,
      items: {
        type: 'string'
      }
    },
    musicStyle: {
      type: 'string'
    },
    searchKeywords: {
      type: 'string'
    },
    narration: {
      type: 'string'
    },
    energyLevel: {
      type: 'integer',
      minimum: 1,
      maximum: 5
    },
    tempo: {
      type: 'string',
      enum: ['slow', 'medium', 'fast']
    },
    useCase: {
      type: 'string',
      enum: ['focus', 'walk', 'recovery', 'sleep', 'commute', 'coding', 'workout', 'unknown']
    }
  }
}

const allowedTempos = new Set(['slow', 'medium', 'fast'])
const allowedUseCases = new Set([
  'focus',
  'walk',
  'recovery',
  'sleep',
  'commute',
  'coding',
  'workout',
  'unknown'
])

app.use(express.json({ limit: '32kb' }))

function createProxyDispatcher() {
  if (!PROXY_URL) return undefined

  try {
    return new ProxyAgent(PROXY_URL)
  } catch (error) {
    console.warn(`[openai-proxy] Ignoring invalid proxy URL: ${error.message}`)
    return undefined
  }
}

function clampNumber(value, min, max) {
  const number = Number(value)

  if (!Number.isFinite(number)) return min

  return Math.min(max, Math.max(min, Math.round(number)))
}

function compactString(value, fallback) {
  if (typeof value !== 'string') return fallback

  return value.trim() || fallback
}

function compactSceneName(value) {
  return Array.from(compactString(value, '未命名片段')).slice(0, 6).join('')
}

function compactMoodTags(value) {
  if (!Array.isArray(value)) {
    throw new Error('moodTags must be an array')
  }

  const tags = value
    .map((tag) => String(tag).trim())
    .filter(Boolean)
    .slice(0, 3)

  if (tags.length === 0) {
    throw new Error('moodTags must not be empty')
  }

  return tags
}

function sanitizeScene(scene) {
  const tempo = compactString(scene.tempo, 'medium').toLowerCase()
  const useCase = compactString(scene.useCase, 'unknown').toLowerCase()

  return {
    sceneName: compactSceneName(scene.sceneName),
    moodTags: compactMoodTags(scene.moodTags),
    musicStyle: compactString(scene.musicStyle, 'cinematic ambient + soft piano'),
    searchKeywords: compactString(
      scene.searchKeywords,
      'cinematic ambient soft piano life scene'
    ),
    narration: compactString(
      scene.narration,
      '镜头安静地跟着你，给这一刻留下一点光。'
    ),
    energyLevel: clampNumber(scene.energyLevel, 1, 5),
    tempo: allowedTempos.has(tempo) ? tempo : 'medium',
    useCase: allowedUseCases.has(useCase) ? useCase : 'unknown'
  }
}

function parseSceneJson(text) {
  const trimmed = text.trim()
  const fencedJson = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i)
  const jsonText = fencedJson ? fencedJson[1] : trimmed

  return JSON.parse(jsonText)
}

function extractOutputText(data) {
  if (typeof data.output_text === 'string') {
    return data.output_text
  }

  const outputParts = data.output ?? []

  for (const item of outputParts) {
    if (item.type !== 'message' || !Array.isArray(item.content)) continue

    for (const part of item.content) {
      if ((part.type === 'output_text' || part.type === 'text') && typeof part.text === 'string') {
        return part.text
      }
    }
  }

  return ''
}

function buildOpenAiUrl(path) {
  return `${OPENAI_BASE_URL}${path}`
}

function buildDeepSeekUrl(path) {
  return `${DEEPSEEK_BASE_URL}${path}`
}

function getActiveProvider() {
  return AI_PROVIDER === 'deepseek' ? 'deepseek' : 'openai'
}

function getActiveApiKey() {
  return getActiveProvider() === 'deepseek'
    ? process.env.DEEPSEEK_API_KEY
    : process.env.OPENAI_API_KEY
}

function getActiveModel() {
  return getActiveProvider() === 'deepseek' ? DEEPSEEK_MODEL : OPENAI_MODEL
}

function getActiveBaseUrl() {
  return getActiveProvider() === 'deepseek' ? DEEPSEEK_BASE_URL : OPENAI_BASE_URL
}

function describeNetworkError(error) {
  if (error.name === 'AbortError') {
    return `AI request timed out after ${REQUEST_TIMEOUT_MS}ms`
  }

  const causeCode = error.cause?.code

  if (causeCode) {
    return `AI network request failed: ${causeCode}`
  }

  return `AI network request failed: ${error.message}`
}

async function requestOpenAiScene(prompt, variant) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  let response

  try {
    response = await fetch(buildOpenAiUrl('/responses'), {
      method: 'POST',
      dispatcher: PROXY_DISPATCHER,
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        instructions: SYSTEM_PROMPT,
        input: `用户描述：${prompt}

这是第 ${variant + 1} 个候选版本。请在不偏离用户状态的前提下，给出和其他版本不同的音乐风格与镜头气质。`,
        max_output_tokens: 500,
        text: {
          format: {
            type: 'json_schema',
            name: 'life_bgm_scene',
            strict: true,
            schema: sceneSchema
          }
        }
      })
    })
  } catch (error) {
    throw new Error(describeNetworkError(error), { cause: error })
  } finally {
    clearTimeout(timeout)
  }

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`OpenAI API failed with ${response.status}: ${errorText.slice(0, 240)}`)
  }

  const data = await response.json()
  const outputText = extractOutputText(data)

  if (!outputText) {
    throw new Error('OpenAI API returned an empty response.')
  }

  return sanitizeScene(parseSceneJson(outputText))
}

async function requestDeepSeekScene(prompt, variant) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  let response

  try {
    response = await fetch(buildDeepSeekUrl('/chat/completions'), {
      method: 'POST',
      dispatcher: PROXY_DISPATCHER,
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: [
          {
            role: 'system',
            content: SYSTEM_PROMPT
          },
          {
            role: 'user',
            content: `用户描述：${prompt}

这是第 ${variant + 1} 个候选版本。请在不偏离用户状态的前提下，给出和其他版本不同的音乐风格与镜头气质。`
          }
        ],
        response_format: {
          type: 'json_object'
        },
        max_tokens: 500,
        stream: false
      })
    })
  } catch (error) {
    throw new Error(describeNetworkError(error), { cause: error })
  } finally {
    clearTimeout(timeout)
  }

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`DeepSeek API failed with ${response.status}: ${errorText.slice(0, 240)}`)
  }

  const data = await response.json()
  const outputText = data.choices?.[0]?.message?.content ?? ''

  if (!outputText) {
    throw new Error('DeepSeek API returned an empty response.')
  }

  return sanitizeScene(parseSceneJson(outputText))
}

async function requestLifeScene(prompt, variant) {
  if (getActiveProvider() === 'deepseek') {
    return requestDeepSeekScene(prompt, variant)
  }

  return requestOpenAiScene(prompt, variant)
}

app.get('/api/health', (request, response) => {
  response.json({
    ok: true,
    provider: getActiveProvider(),
    model: getActiveModel(),
    baseUrl: getActiveBaseUrl(),
    timeoutMs: REQUEST_TIMEOUT_MS,
    proxyEnabled: Boolean(PROXY_DISPATCHER),
    hasApiKey: Boolean(getActiveApiKey())
  })
})

app.post('/api/generate-scene', async (request, response) => {
  const prompt = compactString(request.body?.prompt, '')
  const variant = clampNumber(request.body?.variant, 0, 20)

  if (!prompt) {
    response.status(400).json({ error: 'prompt is required' })
    return
  }

  if (!getActiveApiKey()) {
    response.status(503).json({
      error:
        getActiveProvider() === 'deepseek'
          ? 'DEEPSEEK_API_KEY is not configured'
          : 'OPENAI_API_KEY is not configured'
    })
    return
  }

  try {
    const scene = await requestLifeScene(prompt, variant)
    response.json(scene)
  } catch (error) {
    console.error('[generate-scene]', error.message)
    response.status(502).json({
      error: 'failed to generate scene',
      detail: error.message
    })
  }
})

app.listen(PORT, () => {
  console.log(`Life BGM API server running at http://127.0.0.1:${PORT}`)
})
