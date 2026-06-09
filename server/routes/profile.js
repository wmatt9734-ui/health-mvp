const db = require('../db')
const { generateProfileSummary } = require('../rules/profileSummary')

function getUserId(req) {
  const fingerprint = req.headers['x-fingerprint'] || req.query.fingerprint
  if (!fingerprint) return null
  const user = db.findOneByField('users.json', 'fingerprint', fingerprint)
  return user ? user.id : null
}

// GET /api/profile
function getProfile(req, res) {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ error: '未登录' })

    const user = db.findById('users.json', userId)
    if (!user) return res.status(404).json({ error: '用户不存在' })

    // Calculate continuous days
    const allCheckins = db.findByField('daily_checkins.json', 'userId', userId)
      .sort((a, b) => new Date(b.recordDate) - new Date(a.recordDate))

    let continuousDays = 0
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today)
      checkDate.setDate(checkDate.getDate() - i)
      const dateStr = checkDate.toISOString().split('T')[0]
      if (allCheckins.some(c => c.recordDate === dateStr)) {
        continuousDays++
      } else {
        break
      }
    }

    // Recent 7 days data
    const recentCheckins = db.queryRecent('daily_checkins.json', userId, 7)

    // Resource completion count
    const actions = db.findByField('user_resource_actions.json', 'userId', userId)
    const resourceCompleteCount = actions.filter(a => a.actionType === 'complete').length

    // Generate profile summary
    const profileSummary = generateProfileSummary(recentCheckins)

    res.json({
      user: {
        id: user.id,
        nickname: user.nickname,
        avatarUrl: user.avatarUrl,
        privacyAccepted: user.privacyAccepted
      },
      stats: {
        totalRecordDays: allCheckins.length,
        continuousDays,
        resourceCompleteCount
      },
      recentTrend: profileSummary,
      recentCheckins: recentCheckins.slice(0, 7)
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = { getProfile }
