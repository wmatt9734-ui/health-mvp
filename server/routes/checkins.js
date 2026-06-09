const { v4: uuidv4 } = require('uuid')
const db = require('../db')
const { assessRisk } = require('../rules/riskRules')

function getUserId(req) {
  const fingerprint = req.headers['x-fingerprint'] || req.query.fingerprint
  if (!fingerprint) return null
  const user = db.findOneByField('users.json', 'fingerprint', fingerprint)
  return user ? user.id : null
}

// GET /api/checkins/today
function getToday(req, res) {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ error: '未登录' })
    const today = new Date().toISOString().split('T')[0]
    const checkin = db.findOneByFields('daily_checkins.json', { userId, recordDate: today })
    res.json(checkin || null)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// POST /api/checkins — 创建或更新记录
function createOrUpdate(req, res) {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ error: '未登录' })
    const today = new Date().toISOString().split('T')[0]
    const { body: bodyData, emotion: emotionData } = req.body

    // Validate
    if (!bodyData || !emotionData) {
      return res.status(400).json({ error: '缺少身体或情绪数据' })
    }
    if (emotionData.emotionScore === undefined || emotionData.mainEmotions === undefined) {
      return res.status(400).json({ error: '情绪分值和主情绪为必填' })
    }

    // Risk assessment
    const riskResult = assessRisk(emotionData, bodyData)

    // Check if today's record exists
    const existing = db.findOneByFields('daily_checkins.json', { userId, recordDate: today })

    let checkin
    if (existing) {
      checkin = db.updateById('daily_checkins.json', existing.id, {
        body: bodyData,
        emotion: emotionData,
        riskLevel: riskResult.level,
        updatedAt: new Date().toISOString()
      })
    } else {
      checkin = {
        id: uuidv4(),
        userId,
        recordDate: today,
        status: 'completed',
        body: bodyData,
        emotion: emotionData,
        riskLevel: riskResult.level,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      db.insert('daily_checkins.json', checkin)

      // Update user stats
      const user = db.findById('users.json', userId)
      if (user) {
        db.updateById('users.json', userId, {
          totalRecordDays: (user.totalRecordDays || 0) + 1,
          lastActiveAt: new Date().toISOString()
        })
      }
    }

    // Record risk event if needed
    if (riskResult.level === 'high' || riskResult.level === 'medium') {
      const riskEvent = {
        id: uuidv4(),
        userId,
        recordDate: today,
        source: 'checkin',
        triggerType: riskResult.triggerType,
        riskLevel: riskResult.level,
        hitRules: riskResult.hitRules,
        createdAt: new Date().toISOString()
      }
      db.insert('risk_events.json', riskEvent)
    }

    // Invalidate cached summary for today
    const cachedSummary = db.findOneByFields('daily_summaries.json', { userId, recordDate: today })
    if (cachedSummary) {
      db.updateById('daily_summaries.json', cachedSummary.id, { riskHandled: false })
    }

    res.json(checkin)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// GET /api/checkins/recent?days=7
function getRecent(req, res) {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ error: '未登录' })
    const days = parseInt(req.query.days) || 7
    const checkins = db.queryRecent('daily_checkins.json', userId, days)
    res.json(checkins)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// GET /api/checkins/:date
function getByDate(req, res) {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ error: '未登录' })
    const { date } = req.params
    const checkin = db.findOneByFields('daily_checkins.json', { userId, recordDate: date })
    res.json(checkin || null)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = { getToday, createOrUpdate, getRecent, getByDate }
