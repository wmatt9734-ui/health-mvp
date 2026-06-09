export const EMOTIONS = [
  { label: '平静', emoji: '😌', color: '#22c55e' },
  { label: '开心', emoji: '😊', color: '#f59e0b' },
  { label: '焦虑', emoji: '😰', color: '#f97316' },
  { label: '悲伤', emoji: '😢', color: '#3b82f6' },
  { label: '愤怒', emoji: '😤', color: '#ef4444' },
  { label: '恐惧', emoji: '😨', color: '#8b5cf6' },
  { label: '疲惫', emoji: '😩', color: '#6b7280' },
  { label: '烦躁', emoji: '😖', color: '#ec4899' }
]

export const DISCOMFORT_TAGS = [
  '头痛', '肩颈', '腰背', '胃部', '眼睛',
  '膝盖', '喉咙', '皮肤', '牙齿', '其他'
]

export const SCORE_LABELS = {
  appetite: { 1: '很差', 2: '较差', 3: '一般', 4: '较好', 5: '很好' },
  sleepQuality: { 1: '很差', 2: '较差', 3: '一般', 4: '较好', 5: '很好' },
  bowelStatus: { 1: '很差', 2: '较差', 3: '一般', 4: '较好', 5: '很好' },
  physicalActivity: { 1: '几乎无', 2: '较少', 3: '一般', 4: '较多', 5: '充足' },
  fatigueScore: { 1: '精力充沛', 2: '轻微疲劳', 3: '有些疲劳', 4: '明显疲劳', 5: '极度疲劳' },
  emotionScore: { 1: '非常低落', 2: '偏低', 3: '一般', 4: '较好', 5: '非常好' }
}

export const RISK_COLORS = {
  low: '#22c55e',
  medium: '#f59e0b',
  high: '#ef4444'
}
