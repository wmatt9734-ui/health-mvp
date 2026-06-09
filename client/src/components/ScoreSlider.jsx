import { SCORE_LABELS } from '../utils/constants'

export default function ScoreSlider({ label, field, value, onChange, min = 1, max = 5 }) {
  const labels = SCORE_LABELS[field]
  const currentLabel = labels?.[value] || value

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm text-indigo-500 font-medium">{currentLabel}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-400 w-4">{min}</span>
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={e => onChange(field, parseInt(e.target.value))}
          className="flex-1"
        />
        <span className="text-xs text-gray-400 w-4">{max}</span>
      </div>
    </div>
  )
}
