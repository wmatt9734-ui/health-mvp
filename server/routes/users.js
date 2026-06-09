const { v4: uuidv4 } = require('uuid')
const db = require('../db')

// GET /api/user — 获取或创建用户（通过 fingerprint header）
function getUser(req, res) {
  try {
    const fingerprint = req.headers['x-fingerprint'] || req.query.fingerprint
    if (!fingerprint) {
      return res.status(400).json({ error: '缺少用户标识' })
    }
    let user = db.findOneByField('users.json', 'fingerprint', fingerprint)
    if (!user) {
      user = {
        id: uuidv4(),
        fingerprint,
        nickname: '用户' + fingerprint.slice(-4),
        avatarUrl: '',
        privacyAccepted: false,
        privacyAcceptedAt: null,
        privacyVersion: '',
        totalRecordDays: 0,
        continuousDays: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        lastActiveAt: new Date().toISOString()
      }
      db.insert('users.json', user)
    } else {
      db.updateById('users.json', user.id, { lastActiveAt: new Date().toISOString() })
    }
    res.json(user)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// PUT /api/user/privacy — 同意隐私条款
function acceptPrivacy(req, res) {
  try {
    const fingerprint = req.headers['x-fingerprint']
    if (!fingerprint) return res.status(400).json({ error: '缺少用户标识' })
    const user = db.findOneByField('users.json', 'fingerprint', fingerprint)
    if (!user) return res.status(404).json({ error: '用户不存在' })
    const updated = db.updateById('users.json', user.id, {
      privacyAccepted: true,
      privacyAcceptedAt: new Date().toISOString(),
      privacyVersion: '1.0'
    })
    res.json(updated)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = { getUser, acceptPrivacy }
