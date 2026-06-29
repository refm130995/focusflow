import { useCallback, useEffect, useRef, useState } from 'react'
import type { Phase, Settings } from './types'

interface TimerState {
  phase: Phase
  secondsLeft: number
  running: boolean
  completedFocus: number
}

const minutesFor = (phase: Phase, s: Settings) =>
  phase === 'focus' ? s.focus : phase === 'short' ? s.short : s.long

/**
 * Temporizador Pomodoro. La cuenta atrás se calcula contra un timestamp
 * objetivo (no decrementando un contador), de modo que sigue siendo precisa
 * aunque el navegador "throttlee" el intervalo en pestañas en segundo plano.
 */
export function useTimer(settings: Settings, onPhaseEnd?: (next: Phase) => void) {
  const [state, setState] = useState<TimerState>({
    phase: 'focus',
    secondsLeft: settings.focus * 60,
    running: false,
    completedFocus: 0,
  })
  const targetRef = useRef<number>(0)

  // Si cambian los minutos de la fase actual mientras está en pausa, refresca.
  useEffect(() => {
    setState((s) =>
      s.running ? s : { ...s, secondsLeft: minutesFor(s.phase, settings) * 60 },
    )
  }, [settings])

  const advance = useCallback(
    (prev: TimerState): TimerState => {
      let next: Phase
      let completedFocus = prev.completedFocus
      if (prev.phase === 'focus') {
        completedFocus += 1
        next = completedFocus % settings.longEvery === 0 ? 'long' : 'short'
      } else {
        next = 'focus'
      }
      onPhaseEnd?.(next)
      return {
        phase: next,
        secondsLeft: minutesFor(next, settings) * 60,
        running: false,
        completedFocus,
      }
    },
    [settings, onPhaseEnd],
  )

  useEffect(() => {
    if (!state.running) return
    targetRef.current = Date.now() + state.secondsLeft * 1000

    const id = window.setInterval(() => {
      const remaining = Math.round((targetRef.current - Date.now()) / 1000)
      setState((s) => {
        if (!s.running) return s
        if (remaining <= 0) return advance(s)
        return { ...s, secondsLeft: remaining }
      })
    }, 250)

    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.running, state.phase])

  const start = useCallback(() => setState((s) => ({ ...s, running: true })), [])
  const pause = useCallback(() => setState((s) => ({ ...s, running: false })), [])
  const reset = useCallback(
    () =>
      setState((s) => ({
        ...s,
        running: false,
        secondsLeft: minutesFor(s.phase, settings) * 60,
      })),
    [settings],
  )
  const skip = useCallback(() => setState((s) => advance(s)), [advance])

  return { ...state, start, pause, reset, skip }
}
