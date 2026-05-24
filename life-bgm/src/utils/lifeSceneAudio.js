const AUDIO_BY_USE_CASE = {
  coding: '/audio/coding.mp3',
  focus: '/audio/focus.mp3',
  recovery: '/audio/recovery.mp3',
  walk: '/audio/walk.mp3',
  commute: '/audio/commute.mp3',
  sleep: '/audio/sleep.mp3',
  workout: '/audio/workout.mp3',
  unknown: '/audio/ambient.mp3'
}

export function getAudioSrcForUseCase(useCase = 'unknown') {
  const normalizedUseCase = typeof useCase === 'string' ? useCase.trim().toLowerCase() : ''

  return AUDIO_BY_USE_CASE[normalizedUseCase] ?? AUDIO_BY_USE_CASE.unknown
}

export function withDefaultAudioSrc(scene) {
  const useCase = typeof scene?.useCase === 'string' ? scene.useCase : 'unknown'

  return {
    ...scene,
    audioSrc: scene?.audioSrc || getAudioSrcForUseCase(useCase)
  }
}
