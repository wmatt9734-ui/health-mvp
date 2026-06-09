/**
 * resourceRules.js — 根据情绪和身体状态推荐资源
 */

const { getResources } = require('../data/resources')

function recommendResources(emotion, body) {
  const allResources = getResources()
  const scores = allResources.map(resource => {
    let score = 0

    // Match by main emotions
    if (emotion?.mainEmotions) {
      const emotionTags = {
        '焦虑': ['焦虑', '紧张', '压力'],
        '悲伤': ['悲伤', '低落', '抑郁'],
        '愤怒': ['愤怒', '烦躁', '生气'],
        '恐惧': ['恐惧', '害怕', '不安'],
        '疲惫': ['疲惫', '疲劳', '倦怠'],
        '平静': ['平静', '放松', '安宁'],
        '开心': ['开心', '愉悦', '幸福']
      }
      for (const em of emotion.mainEmotions) {
        const tags = emotionTags[em] || [em]
        if (resource.tags?.some(t => tags.some(et => t.includes(et)))) {
          score += 3
        }
        if (resource.applicableScenes?.some(s => tags.some(et => s.includes(et)))) {
          score += 2
        }
      }
    }

    // Match by body state
    if (body?.sleepQuality <= 2 && resource.tags?.some(t => t.includes('睡眠') || t.includes('放松'))) {
      score += 3
    }
    if (body?.fatigueScore >= 4 && resource.tags?.some(t => t.includes('疲劳') || t.includes('恢复'))) {
      score += 3
    }
    if (body?.physicalActivity <= 2 && resource.tags?.some(t => t.includes('运动') || t.includes('活动'))) {
      score += 2
    }

    // Emotion score based
    if (emotion?.emotionScore <= 2 && resource.tags?.some(t => t.includes('情绪') || t.includes('调节'))) {
      score += 2
    }

    // Check contraindications
    if (resource.contraindications?.length > 0) {
      const allText = [
        emotion?.eventText, emotion?.thoughtText, body?.note
      ].filter(Boolean).join(' ')
      for (const ci of resource.contraindications) {
        if (allText.includes(ci)) {
          score -= 5
        }
      }
    }

    return { resource, score }
  })

  return scores
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(s => s.resource.id)
}

module.exports = { recommendResources }
