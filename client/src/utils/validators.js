export function validateCheckin(body, emotion) {
  const errors = []

  if (!body) {
    errors.push('请填写身体记录')
  } else {
    if (body.appetite === undefined || body.appetite < 1 || body.appetite > 5) {
      errors.push('食欲评分无效')
    }
    if (body.sleepQuality === undefined || body.sleepQuality < 1 || body.sleepQuality > 5) {
      errors.push('睡眠评分无效')
    }
    if (body.bowelStatus === undefined || body.bowelStatus < 1 || body.bowelStatus > 5) {
      errors.push('排便评分无效')
    }
    if (body.physicalActivity === undefined || body.physicalActivity < 1 || body.physicalActivity > 5) {
      errors.push('运动评分无效')
    }
    if (body.fatigueScore === undefined || body.fatigueScore < 1 || body.fatigueScore > 5) {
      errors.push('疲劳评分无效')
    }
  }

  if (!emotion) {
    errors.push('请填写情绪记录')
  } else {
    if (!emotion.mainEmotions || emotion.mainEmotions.length === 0) {
      errors.push('请选择至少一种主情绪')
    }
    if (emotion.emotionScore === undefined || emotion.emotionScore < 1 || emotion.emotionScore > 5) {
      errors.push('情绪评分无效')
    }
  }

  return errors
}
