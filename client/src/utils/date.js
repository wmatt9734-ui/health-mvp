export function formatDate(date) {
  const d = new Date(date)
  return d.toISOString().split('T')[0]
}

export function getToday() {
  return formatDate(new Date())
}

export function formatDisplayDate(dateStr) {
  const d = new Date(dateStr)
  const month = d.getMonth() + 1
  const day = d.getDate()
  const weekdays = ['日', '一', '二', '三', '四', '五', '六']
  const weekday = weekdays[d.getDay()]
  return `${month}月${day}日 周${weekday}`
}

export function getDaysAgo(days) {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return formatDate(d)
}

export function getRelativeDateLabel(dateStr) {
  const today = getToday()
  const yesterday = getDaysAgo(1)
  if (dateStr === today) return '今天'
  if (dateStr === yesterday) return '昨天'
  return formatDisplayDate(dateStr)
}
