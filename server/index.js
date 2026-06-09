const express = require('express')
const cors = require('cors')
const path = require('path')

const users = require('./routes/users')
const checkins = require('./routes/checkins')
const summaries = require('./routes/summaries')
const resources = require('./routes/resources')
const profile = require('./routes/profile')

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// API Routes
app.get('/api/user', users.getUser)
app.put('/api/user/privacy', users.acceptPrivacy)

app.get('/api/checkins/today', checkins.getToday)
app.post('/api/checkins', checkins.createOrUpdate)
app.get('/api/checkins/recent', checkins.getRecent)
app.get('/api/checkins/:date', checkins.getByDate)

app.get('/api/summaries/today', summaries.getTodaySummary)
app.get('/api/summaries/:date', summaries.getDateSummary)

app.get('/api/resources', resources.listResources)
app.get('/api/resources/categories', resources.listCategories)
app.get('/api/resources/:id', resources.getResource)
app.post('/api/resources/:id/complete', resources.completeResource)

app.get('/api/profile', profile.getProfile)

// Serve static files from React build
const clientBuildPath = path.join(__dirname, '..', 'client', 'dist')
app.use(express.static(clientBuildPath))

// SPA fallback — all non-API routes serve index.html
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(clientBuildPath, 'index.html'))
  } else {
    res.status(404).json({ error: 'API route not found' })
  }
})

app.listen(PORT, () => {
  console.log(`🧠 全身心健康管理系统运行在 http://localhost:${PORT}`)
})
