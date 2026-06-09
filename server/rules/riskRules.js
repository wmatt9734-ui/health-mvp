/**
 * riskRules.js — 风险判断规则
 * 
 * 判断维度：
 * 1. 文本关键词风险
 * 2. 情绪高风险评分组合
 * 3. 身体高风险提示词
 */

const HIGH_RISK_KEYWORDS = [
  '自杀', '想死', '不想活', '活不下去', '结束生命',
  '自残', '伤害自己', '割腕', '跳楼',
  '没有希望', '绝望', '无法忍受'
]

const MEDIUM_RISK_KEYWORDS = [
  '很痛苦', '很难受', '撑不下去', '崩溃',
  '焦虑', '恐慌', '害怕', '恐惧',
  '失眠很久', '长期失眠', '整夜睡不着'
]

const BODY_HIGH_RISK_KEYWORDS = [
  '胸痛', '心悸', '呼吸困难', '剧烈头痛',
  '持续呕吐', '大量出血', '意识模糊'
]

function assessRisk(emotion, body) {
  const hitRules = []
  let level = 'low'
  let triggerType = 'none'
  let highRiskMessage = ''

  const textFields = [
    emotion?.eventText || '',
    emotion?.bodyFeelingText || '',
    emotion?.thoughtText || '',
    emotion?.behaviorText || '',
    emotion?.reflectionText || '',
    body?.note || ''
  ]
  const allText = textFields.join(' ')

  // Check high risk keywords
  const hitHighKeywords = HIGH_RISK_KEYWORDS.filter(kw => allText.includes(kw))
  if (hitHighKeywords.length > 0) {
    level = 'high'
    triggerType = 'keyword'
    hitRules.push(...hitHighKeywords.map(kw => `高风险关键词: ${kw}`))
  }

  // Check body high risk
  const hitBodyKeywords = BODY_HIGH_RISK_KEYWORDS.filter(kw => allText.includes(kw))
  if (hitBodyKeywords.length > 0) {
    if (level !== 'high') {
      level = 'high'
      triggerType = 'body'
    }
    hitRules.push(...hitBodyKeywords.map(kw => `身体高风险: ${kw}`))
  }

  // Check emotion score + negative emotion combination
  if (emotion?.emotionScore <= 1 && emotion?.mainEmotions?.some(e =>
    ['悲伤', '愤怒', '恐惧', '焦虑', '绝望'].includes(e)
  )) {
    if (level !== 'high') {
      level = 'medium'
      triggerType = 'emotion_score'
    }
    hitRules.push('情绪评分极低(≤1) + 负面主情绪')
  }

  // Check medium risk keywords
  if (level === 'low') {
    const hitMediumKeywords = MEDIUM_RISK_KEYWORDS.filter(kw => allText.includes(kw))
    if (hitMediumKeywords.length >= 2) {
      level = 'medium'
      triggerType = 'keyword'
      hitRules.push(...hitMediumKeywords.map(kw => `中风险关键词: ${kw}`))
    } else if (hitMediumKeywords.length === 1) {
      hitRules.push(`关注关键词: ${hitMediumKeywords[0]}`)
    }
  }

  // High risk message
  if (level === 'high') {
    highRiskMessage = '我们注意到你正在经历非常困难的时刻。你的感受很重要，请考虑联系专业帮助：\n\n' +
      '📞 24小时心理援助热线：400-161-9995\n' +
      '📞 北京心理危机研究与干预中心：010-82951332\n' +
      '📞 生命热线：400-821-1215\n\n' +
      '你不是一个人，专业人员可以帮助你度过这段困难时期。'
  } else if (level === 'medium') {
    highRiskMessage = '你似乎正在经历一些挑战，这是正常的。如果感觉难以承受，请不要犹豫寻求帮助：\n\n' +
      '📞 24小时心理援助热线：400-161-9995\n\n' +
      '同时，建议尝试一些自我照顾练习来帮助调节。'
  }

  return { level, triggerType, hitRules, highRiskMessage }
}

module.exports = { assessRisk }
