/**
 * analysis.js — 生成身体观察、情绪观察、近期观察、今日建议
 */

function generateAnalysis(checkin, recentCheckins) {
  const { body, emotion } = checkin

  // Body summary
  const bodySummary = generateBodySummary(body)

  // Weekly body summary
  const weeklyBodySummary = generateWeeklyBodySummary(recentCheckins)

  // Emotion summary
  const emotionSummary = generateEmotionSummary(emotion)

  // Suggestion
  const suggestion = generateSuggestion(body, emotion)

  return {
    bodySummary,
    weeklyBodySummary,
    emotionSummary,
    suggestion
  }
}

function generateBodySummary(body) {
  const parts = []

  // Appetite
  if (body.appetite <= 2) {
    parts.push('今天食欲偏低，可能需要关注饮食规律')
  } else if (body.appetite >= 4) {
    parts.push('今天食欲不错，身体在正常运转')
  }

  // Sleep
  if (body.sleepQuality <= 2) {
    parts.push('睡眠质量较差，建议今晚尝试放松入睡')
  } else if (body.sleepQuality >= 4) {
    parts.push('睡眠质量良好，充足的休息是健康的基础')
  }

  // Bowel
  if (body.bowelStatus <= 2) {
    parts.push('排便状况不太理想，注意饮食纤维和水分摄入')
  }

  // Activity
  if (body.physicalActivity <= 2) {
    parts.push('今天活动量偏少，适当运动有助于身心调节')
  } else if (body.physicalActivity >= 4) {
    parts.push('今天运动充足，继续保持活力')
  }

  // Fatigue
  if (body.fatigueScore >= 4) {
    parts.push('疲劳感较明显，请给自己一些休息时间')
  } else if (body.fatigueScore <= 2) {
    parts.push('今天精力充沛，状态不错')
  }

  // Discomfort tags
  if (body.discomfortTags && body.discomfortTags.length > 0) {
    parts.push(`身体不适部位：${body.discomfortTags.join('、')}`)
  }

  if (parts.length === 0) {
    parts.push('今天身体各项指标平稳，继续保持')
  }

  return parts.join('。') + '。'
}

function generateWeeklyBodySummary(recentCheckins) {
  if (!recentCheckins || recentCheckins.length <= 1) {
    return '近7天数据不足，暂无法生成趋势观察。'
  }

  const parts = []
  const avgSleep = average(recentCheckins.map(c => c.body?.sleepQuality).filter(Boolean))
  const avgFatigue = average(recentCheckins.map(c => c.body?.fatigueScore).filter(Boolean))
  const avgActivity = average(recentCheckins.map(c => c.body?.physicalActivity).filter(Boolean))

  if (avgSleep < 3) {
    parts.push('近7天睡眠质量整体偏低，建议关注作息规律')
  } else if (avgSleep >= 4) {
    parts.push('近7天睡眠质量整体良好')
  }

  if (avgFatigue > 3) {
    parts.push('近期疲劳感偏高，注意劳逸结合')
  }

  if (avgActivity < 3) {
    parts.push('近期运动量偏少，建议适当增加活动')
  }

  if (parts.length === 0) {
    parts.push('近7天身体状态整体平稳')
  }

  return parts.join('。') + '。'
}

function generateEmotionSummary(emotion) {
  const parts = []

  if (emotion.mainEmotions && emotion.mainEmotions.length > 0) {
    parts.push(`今天的主要情绪是${emotion.mainEmotions.join('和')}`)
  }

  if (emotion.emotionScore <= 2) {
    parts.push('情绪状态较低落，请对自己温柔一些')
  } else if (emotion.emotionScore >= 4) {
    parts.push('情绪状态积极，希望这份好心情能持续')
  } else {
    parts.push('情绪状态中等，这是很正常的')
  }

  if (emotion.eventText) {
    parts.push(`今天发生了：${emotion.eventText}`)
  }

  if (emotion.thoughtText) {
    parts.push(`你的想法：${emotion.thoughtText}`)
  }

  return parts.join('。') + '。'
}

function generateSuggestion(body, emotion) {
  const suggestions = []

  // Sleep-based
  if (body.sleepQuality <= 2) {
    suggestions.push('今晚可以尝试睡前冥想或深呼吸练习，帮助放松入睡')
  }

  // Fatigue-based
  if (body.fatigueScore >= 4) {
    suggestions.push('身体在告诉你需要休息，试着减少今天的安排')
  }

  // Emotion-based
  if (emotion.emotionScore <= 2) {
    suggestions.push('情绪低落时，允许自己慢下来，做一些让自己舒服的小事')
  }

  // Activity-based
  if (body.physicalActivity <= 2) {
    suggestions.push('哪怕只是散步10分钟，也能帮助改善身心状态')
  }

  // Appetite-based
  if (body.appetite <= 2) {
    suggestions.push('食欲不佳时，可以尝试少量多餐，选择容易消化的食物')
  }

  if (suggestions.length === 0) {
    suggestions.push('今天状态不错，继续保持现有的好习惯')
  }

  return suggestions.join('。') + '。'
}

function average(arr) {
  if (arr.length === 0) return 0
  return arr.reduce((a, b) => a + b, 0) / arr.length
}

module.exports = { generateAnalysis }
