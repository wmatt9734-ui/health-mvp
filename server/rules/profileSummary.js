/**
 * profileSummary.js — 生成个人统计的轻量观察文本
 */

function generateProfileSummary(recentCheckins) {
  if (!recentCheckins || recentCheckins.length === 0) {
    return {
      sleepTrend: '暂无数据',
      emotionTrend: '暂无数据',
      overallNote: '开始记录你的第一天吧，每一步都算数。'
    }
  }

  const sleepScores = recentCheckins.map(c => c.body?.sleepQuality).filter(s => s !== undefined)
  const emotionScores = recentCheckins.map(c => c.emotion?.emotionScore).filter(s => s !== undefined)

  const sleepTrend = analyzeTrend(sleepScores, '睡眠')
  const emotionTrend = analyzeTrend(emotionScores, '情绪')

  let overallNote = ''
  const avgSleep = average(sleepScores)
  const avgEmotion = average(emotionScores)

  if (avgSleep >= 4 && avgEmotion >= 4) {
    overallNote = '近7天整体状态良好，继续保持！'
  } else if (avgSleep < 3 && avgEmotion < 3) {
    overallNote = '近期身心状态波动较大，建议关注自我照顾。'
  } else if (avgSleep < 3) {
    overallNote = '睡眠质量需要关注，良好的睡眠是身心健康的基石。'
  } else if (avgEmotion < 3) {
    overallNote = '情绪状态偏低，试着做一些让自己开心的小事。'
  } else {
    overallNote = '状态整体平稳，持续记录能帮助你更好地了解自己。'
  }

  return { sleepTrend, emotionTrend, overallNote }
}

function analyzeTrend(scores, label) {
  if (scores.length === 0) return `暂无${label}数据`
  if (scores.length === 1) return `${label}数据仅1天，暂无法判断趋势`

  const first = scores[scores.length - 1] // oldest
  const last = scores[0] // newest
  const diff = last - first

  if (diff > 0.5) {
    return `近${scores.length}天${label}呈上升趋势`
  } else if (diff < -0.5) {
    return `近${scores.length}天${label}呈下降趋势`
  } else {
    return `近${scores.length}天${label}相对平稳`
  }
}

function average(arr) {
  if (arr.length === 0) return 0
  return arr.reduce((a, b) => a + b, 0) / arr.length
}

module.exports = { generateProfileSummary }
