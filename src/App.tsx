import { useEffect, useMemo, useState } from 'react'
import { useTimer } from './useTimer'
import { loadSettings, saveSettings } from './storage'
import { TimerRing } from './components/TimerRing'
import { SettingsPanel } from './components/SettingsPanel'
import { PHASE_LABEL, type Phase, type Settings } from './types'

function format(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/** Pequeño beep al terminar una fase, generado con la Web Audio API. */
function beep() {
  try {
    const ctx = new AudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.frequency.value = 660
    gain.gain.setValueAtTime(0.001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5)
    osc.start()
    osc.stop(ctx.currentTime + 0.5)
  } catch {
    // audio not available
  }
}

export default function App() {
  const [settings, setSettings] = useState<Settings>(loadSettings)
  const { phase, secondsLeft, running, completedFocus, start, pause, reset, skip } = useTimer(
    settings,
    () => beep(),
  )

  useEffect(() => {
    saveSettings(settings)
  }, [settings])

  const total = useMemo(() => {
    const mins = phase === 'focus' ? settings.focus : phase === 'short' ? settings.short : settings.long
    return mins * 60
  }, [phase, settings])

  const progress = total > 0 ? secondsLeft / total : 0

  return (
    <div className={`app app--${phase}`}>
      <header className="head">
        <h1 className="head__title">◷ FocusFlow</h1>
        <div className="phases">
          {(['focus', 'short', 'long'] as Phase[]).map((p) => (
            <span key={p} className={`phases__item ${phase === p ? 'is-active' : ''}`}>
              {PHASE_LABEL[p]}
            </span>
          ))}
        </div>
      </header>

      <main className="stage">
        <TimerRing progress={progress} time={format(secondsLeft)} label={PHASE_LABEL[phase]} />

        <div className="actions">
          {running ? (
            <button className="btn btn--primary" onClick={pause}>
              Pause
            </button>
          ) : (
            <button className="btn btn--primary" onClick={start}>
              Start
            </button>
          )}
          <button className="btn" onClick={reset}>
            Reset
          </button>
          <button className="btn" onClick={skip}>
            Skip
          </button>
        </div>

        <p className="streak">
          🍅 {completedFocus} focus session{completedFocus === 1 ? '' : 's'} completed
        </p>

        <SettingsPanel settings={settings} onChange={setSettings} disabled={running} />
      </main>

      <footer className="foot">React + TypeScript · timestamp-accurate timer</footer>
    </div>
  )
}
