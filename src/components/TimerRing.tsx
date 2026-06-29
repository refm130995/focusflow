interface Props {
  progress: number // 0..1 restante
  time: string
  label: string
}

const SIZE = 260
const STROKE = 14
const R = (SIZE - STROKE) / 2
const CIRC = 2 * Math.PI * R

export function TimerRing({ progress, time, label }: Props) {
  return (
    <svg className="ring" width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
      <circle
        className="ring__track"
        cx={SIZE / 2}
        cy={SIZE / 2}
        r={R}
        fill="none"
        strokeWidth={STROKE}
      />
      <circle
        className="ring__bar"
        cx={SIZE / 2}
        cy={SIZE / 2}
        r={R}
        fill="none"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeDasharray={CIRC}
        strokeDashoffset={CIRC * (1 - progress)}
        transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
      />
      <text className="ring__time" x="50%" y="48%" dominantBaseline="middle" textAnchor="middle">
        {time}
      </text>
      <text className="ring__label" x="50%" y="62%" dominantBaseline="middle" textAnchor="middle">
        {label}
      </text>
    </svg>
  )
}
