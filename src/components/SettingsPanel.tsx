import type { Settings } from '../types'

interface Props {
  settings: Settings
  onChange: (next: Settings) => void
  disabled: boolean
}

const FIELDS: { key: keyof Settings; label: string; min: number; max: number }[] = [
  { key: 'focus', label: 'Focus (min)', min: 1, max: 90 },
  { key: 'short', label: 'Short break', min: 1, max: 30 },
  { key: 'long', label: 'Long break', min: 1, max: 60 },
  { key: 'longEvery', label: 'Long every', min: 2, max: 8 },
]

export function SettingsPanel({ settings, onChange, disabled }: Props) {
  return (
    <div className="settings">
      {FIELDS.map((f) => (
        <label key={f.key} className="settings__field">
          <span>{f.label}</span>
          <input
            type="number"
            min={f.min}
            max={f.max}
            value={settings[f.key]}
            disabled={disabled}
            onChange={(e) => {
              const value = Math.max(f.min, Math.min(f.max, Number(e.target.value) || f.min))
              onChange({ ...settings, [f.key]: value })
            }}
          />
        </label>
      ))}
    </div>
  )
}
