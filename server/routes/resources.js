const { v4: uuidv4 } = require('uuid')
const db = require('../db')
const { getResources } = require('../data/resources')

// GET /api/resources
function listResources(req, res) {
  try {
    const { category } = req.query
    let resources = getResources()
    if (category) {
      resources = resources.filter(r => r.category === category)
    }
    res.json(resources)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// GET /api/resources/:id
function getResource(req, res) {
  try {
    const resources = getResources()
    const resource = resources.find(r => r.id === req.params.id)
    if (!resource) return res.status(404).json({ error: '资源不存在' })
    res.json(resource)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// POST /api/resources/:id/complete
function completeResource(req, res) {
  try {
    const fingerprint = req.headers['x-fingerprint']
    if (!fingerprint) return res.status(401).json({ error: '未登录' })
    const user = db.findOneByField('users.json', 'fingerprint', fingerprint)
    if (!user) return res.status(401).json({ error: '用户不存在' })

    const { id } = req.params
    const today = new Date().toISOString().split('T')[0]

    const action = {
      id: uuidv4(),
      userId: user.id,
      resourceId: id,
      actionType: 'complete',
      actionDate: today,
      createdAt: new Date().toISOString()
    }
    db.insert('user_resource_actions.json', action)
    res.json(action)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// GET /api/resources/categories
function listCategories(req, res) {
  try {
    const resources = getResources()
    const categories = [...new Set(resources.map(r => r.category))]
    res.json(categories)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = { listResources, getResource, completeResource, listCategories }
