export type Phase = 'focus' | 'short' | 'long'

export interface Settings {
  focus: number // minutos
  short: number
  long: number
  longEvery: number // cada cuántos focus toca un descanso largo
}

export const DEFAULT_SETTINGS: Settings = {
  focus: 25,
  short: 5,
  long: 15,
  longEvery: 4,
}

export const PHASE_LABEL: Record<Phase, string> = {
  focus: 'Focus',
  short: 'Short break',
  long: 'Long break',
}
