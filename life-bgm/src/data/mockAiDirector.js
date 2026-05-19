const directorPresets = [
  {
    keywords: ['学习', '论文', '代码'],
    variants: [
      {
        id: 'ai-late-lab',
        sceneName: '深夜实验室',
        moodTags: ['焦虑', '专注', '不想放弃'],
        musicStyle: 'dark ambient + cinematic piano',
        searchKeywords: 'late night coding ambient piano',
        narration: '屏幕的光像一盏小型月亮，你在安静里把混乱重新编译成方向。',
        energyLevel: 7,
        useCase: '深夜推进、代码冲刺、论文收尾',
        tempo: '78 BPM',
        accent: '#c084fc',
        accentSoft: '#f0abfc',
        gradient: 'linear-gradient(135deg, #111827 0%, #4c1d95 50%, #e879f9 100%)'
      },
      {
        id: 'ai-focus-plotline',
        sceneName: '专注剧情线',
        moodTags: ['冷静', '推进', '持续燃烧'],
        musicStyle: 'minimal techno + low pulse synth',
        searchKeywords: 'minimal techno focus coding low pulse',
        narration: '你把世界音量调低，只留下键盘、呼吸和一个正在靠近的答案。',
        energyLevel: 8,
        useCase: '长时间专注、复杂任务、需要稳定推进',
        tempo: '96 BPM',
        accent: '#38bdf8',
        accentSoft: '#bae6fd',
        gradient: 'linear-gradient(135deg, #082f49 0%, #1d4ed8 52%, #7dd3fc 100%)'
      },
      {
        id: 'ai-paper-night-drive',
        sceneName: '论文夜航',
        moodTags: ['克制', '清醒', '有一点孤独'],
        musicStyle: 'neo-classical piano + soft drone',
        searchKeywords: 'neo classical piano soft drone study night',
        narration: '文字像远处的灯塔，你在一页一页的海面上继续向前。',
        energyLevel: 5,
        useCase: '阅读、写作、论文修改、夜间复盘',
        tempo: '66 BPM',
        accent: '#a7f3d0',
        accentSoft: '#ccfbf1',
        gradient: 'linear-gradient(135deg, #052e2b 0%, #0f766e 52%, #99f6e4 100%)'
      }
    ]
  },
  {
    keywords: ['难过', '累', '崩溃'],
    variants: [
      {
        id: 'ai-emotion-recovery',
        sceneName: '情绪恢复片段',
        moodTags: ['低落', '疲惫', '慢慢回来'],
        musicStyle: 'healing piano + warm strings',
        searchKeywords: 'healing piano warm strings recovery',
        narration: '这一幕没有要求你立刻好起来，镜头只是陪你把呼吸一点点找回。',
        energyLevel: 3,
        useCase: '情绪修复、放空、睡前慢慢降落',
        tempo: '60 BPM',
        accent: '#f9a8d4',
        accentSoft: '#fbcfe8',
        gradient: 'linear-gradient(135deg, #3b1025 0%, #be185d 50%, #fbcfe8 100%)'
      },
      {
        id: 'ai-soft-landing',
        sceneName: '柔软降落',
        moodTags: ['委屈', '放松', '被接住'],
        musicStyle: 'ambient pad + distant guitar',
        searchKeywords: 'ambient pad distant guitar comfort',
        narration: '你不用解释发生了什么，音乐先替你把肩膀轻轻放下来。',
        energyLevel: 2,
        useCase: '崩溃后缓冲、洗澡、睡前整理情绪',
        tempo: '52 BPM',
        accent: '#f0abfc',
        accentSoft: '#fae8ff',
        gradient: 'linear-gradient(135deg, #32113f 0%, #a21caf 48%, #fae8ff 100%)'
      }
    ]
  },
  {
    keywords: ['出门', '走路', '通勤'],
    variants: [
      {
        id: 'ai-city-roam',
        sceneName: '城市漫游',
        moodTags: ['移动中', '松弛', '观察世界'],
        musicStyle: 'city pop + lo-fi groove',
        searchKeywords: 'city walk lo-fi groove commute',
        narration: '人行道向前铺开，城市的噪声被剪成一段刚刚好的节奏。',
        energyLevel: 6,
        useCase: '出门、通勤、散步、独自穿过城市',
        tempo: '92 BPM',
        accent: '#67e8f9',
        accentSoft: '#a5f3fc',
        gradient: 'linear-gradient(135deg, #092635 0%, #0b7285 52%, #6ee7f9 100%)'
      },
      {
        id: 'ai-commute-trailer',
        sceneName: '通勤预告片',
        moodTags: ['清醒', '出发', '城市感'],
        musicStyle: 'cinematic beat + bright synth arps',
        searchKeywords: 'cinematic commute bright synth beat',
        narration: '车门打开的一瞬间，今天的片头字幕从人群背后缓慢升起。',
        energyLevel: 7,
        useCase: '早高峰、出门前、需要提起精神',
        tempo: '104 BPM',
        accent: '#5eead4',
        accentSoft: '#ccfbf1',
        gradient: 'linear-gradient(135deg, #042f2e 0%, #0d9488 52%, #99f6e4 100%)'
      }
    ]
  },
  {
    keywords: ['开心', '兴奋'],
    variants: [
      {
        id: 'ai-hero-moment',
        sceneName: '主角高光时刻',
        moodTags: ['开心', '兴奋', '世界发亮'],
        musicStyle: 'uplifting synth pop + cinematic drums',
        searchKeywords: 'uplifting cinematic synth pop victory',
        narration: '镜头忽然拉远，所有灯光都像提前知道你会赢一次。',
        energyLevel: 9,
        useCase: '好消息、出发前、完成一件重要的小事',
        tempo: '118 BPM',
        accent: '#facc15',
        accentSoft: '#fde68a',
        gradient: 'linear-gradient(135deg, #2a1c16 0%, #ca8a04 50%, #fde68a 100%)'
      },
      {
        id: 'ai-sunlit-run',
        sceneName: '日光奔跑镜头',
        moodTags: ['轻盈', '兴奋', '想立刻出发'],
        musicStyle: 'indie pop + handclap rhythm',
        searchKeywords: 'indie pop handclap sunny montage',
        narration: '世界像刚被擦亮，你往前一步，连空气都跟着打起拍子。',
        energyLevel: 8,
        useCase: '出游、庆祝、完成目标后的散步',
        tempo: '110 BPM',
        accent: '#fb7185',
        accentSoft: '#fecdd3',
        gradient: 'linear-gradient(135deg, #4c0519 0%, #e11d48 48%, #fecdd3 100%)'
      }
    ]
  }
]

const defaultVariants = [
  {
    id: 'ai-unnamed-life-scene',
    sceneName: '未命名人生片段',
    moodTags: ['未知', '悬浮', '等待命名'],
    musicStyle: 'soft cinematic ambient + minimal piano',
    searchKeywords: 'soft cinematic ambient minimal piano',
    narration: '这一段还没有标题，但你的生活已经开始给它铺上底色。',
    energyLevel: 5,
    useCase: '日常过渡、独处、给当下留一点空间',
    tempo: '70 BPM',
    accent: '#93c5fd',
    accentSoft: '#bfdbfe',
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 52%, #93c5fd 100%)'
  },
  {
    id: 'ai-floating-scene',
    sceneName: '漂浮日常',
    moodTags: ['松散', '安静', '慢半拍'],
    musicStyle: 'dream pop ambient + vinyl texture',
    searchKeywords: 'dream pop ambient vinyl texture daily life',
    narration: '这不是高潮段落，但镜头知道，每个过场也有它自己的光。',
    energyLevel: 4,
    useCase: '独处、发呆、整理房间、普通下午',
    tempo: '74 BPM',
    accent: '#93c5fd',
    accentSoft: '#dbeafe',
    gradient: 'linear-gradient(135deg, #172554 0%, #2563eb 52%, #dbeafe 100%)'
  }
]

export function mockGenerateLifeScene(prompt, options = {}) {
  const normalizedPrompt = prompt.trim().toLowerCase()
  const matchedPreset = directorPresets.find(({ keywords }) =>
    keywords.some((keyword) => normalizedPrompt.includes(keyword.toLowerCase()))
  )
  const variants = matchedPreset?.variants ?? defaultVariants
  const variantIndex = Math.abs(options.variant ?? 0) % variants.length
  const selectedResult = variants[variantIndex]

  return {
    ...selectedResult,
    variantIndex,
    variantCount: variants.length,
    sourcePrompt: prompt.trim()
  }
}

export const mockGenerateLifeBgm = mockGenerateLifeScene
