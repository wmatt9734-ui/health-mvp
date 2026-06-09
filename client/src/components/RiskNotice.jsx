export default function RiskNotice({ level, message }) {
  if (!message) return null

  const bgColors = {
    high: 'bg-red-50 border-red-200',
    medium: 'bg-amber-50 border-amber-200',
    low: 'bg-green-50 border-green-200'
  }

  const textColors = {
    high: 'text-red-800',
    medium: 'text-amber-800',
    low: 'text-green-800'
  }

  const icons = {
    high: '🆘',
    medium: '⚠️',
    low: '✅'
  }

  return (
    <div className={`rounded-2xl p-4 border ${bgColors[level] || bgColors.low}`}>
      <div className="flex items-start gap-3">
        <span className="text-2xl">{icons[level]}</span>
        <div className={`text-sm whitespace-pre-line ${textColors[level]}`}>
          {message}
        </div>
      </div>
    </div>
  )
}
