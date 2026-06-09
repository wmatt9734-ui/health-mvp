const { v4: uuidv4 } = require('uuid')
const db = require('../db')
const { generateAnalysis } = require('../rules/analysis')
const { assessRisk } = require('../rules/riskRules')
const { recommendResources } = require('../rules/resourceRules')
const { getRandomQuote } = require('../data/quotes')

function getUserId(req) {
  const fingerprint = req.headers['x-fingerprint'] || req.query.fingerprint
  if (!fingerprint) return null
  const user = db.findOneByField('users.json', 'fingerprint', fingerprint)
  return user ? user.id : null
}

// GET /api/summaries/today
function getTodaySummary(req, res) {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ error: '未登录' })
    const today = new Date().toISOString().split('T')[0]
    const summary = buildSummary(userId, today)
    res.json(summary)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// GET /api/summaries/:date
function getDateSummary(req, res) {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ error: '未登录' })
    const { date } = req.params
    const summary = buildSummary(userId, date)
    res.json(summary)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

function buildSummary(userId, recordDate) {
  // Check cache
  const cached = db.findOneByFields('daily_summaries.json', { userId, recordDate })
  if (cached && cached.riskHandled !== false) {
    return cached
  }

  // Get today's checkin
  const checkin = db.findOneByFields('daily_checkins.json', { userId, recordDate })
  if (!checkin) {
    return null
  }

  // Get recent 7 days
  const recentCheckins = db.queryRecent('daily_checkins.json', userId, 7)

  // Risk assessment
  const riskResult = assessRisk(checkin.emotion, checkin.body)

  // Generate analysis
  const analysis = generateAnalysis(checkin, recentCheckins)

  // Recommend resources
  const recommendedIds = riskResult.level === 'high'
    ? [] // High risk: no regular recommendations
    : recommendResources(checkin.emotion, checkin.body)

  // Get quote
  const quote = getRandomQuote()

  const summary = {
    id: cached ? cached.id : uuidv4(),
    userId,
    recordDate,
    quote,
    bodySummary: analysis.bodySummary,
    weeklyBodySummary: analysis.weeklyBodySummary,
    emotionSummary: analysis.emotionSummary,
    suggestion: riskResult.level === 'high' ? riskResult.highRiskMessage : analysis.suggestion,
    recommendedResourceIds: recommendedIds,
    riskLevel: riskResult.level,
    ruleVersion: '1.0',
    riskHandled: true,
    createdAt: cached ? cached.createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }

  // Save/update cache
  if (cached) {
    db.updateById('daily_summaries.json', cached.id, summary)
  } else {
    db.insert('daily_summaries.json', summary)
  }

  return summary
}

module.exports = { getTodaySummary, getDateSummary, buildSummary }
