// Browser fingerprint generation for user identification
function getFingerprint() {
  let fp = localStorage.getItem('health_mvp_fingerprint')
  if (!fp) {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    ctx.textBaseline = 'top'
    ctx.font = '14px Arial'
    ctx.fillText('fingerprint', 2, 2)
    const canvasData = canvas.toDataURL()

    const nav = [
      navigator.language,
      screen.width + 'x' + screen.height,
      screen.colorDepth,
      new Date().getTimezoneOffset(),
      navigator.hardwareConcurrency || 0
    ].join('|')

    fp = btoa(canvasData.slice(-50) + nav).replace(/[^a-zA-Z0-9]/g, '').slice(0, 16)
    localStorage.setItem('health_mvp_fingerprint', fp)
  }
  return fp
}

const API_BASE = '/api'

async function request(path, options = {}) {
  const fp = getFingerprint()
  const headers = {
    'Content-Type': 'application/json',
    'x-fingerprint': fp,
    ...options.headers
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }))
    throw new Error(err.error || '请求失败')
  }
  return res.json()
}

// User
export const getUser = () => request('/user')
export const acceptPrivacy = () => request('/user/privacy', { method: 'PUT' })

// Checkins
export const getTodayCheckin = () => request('/checkins/today')
export const createCheckin = (data) => request('/checkins', { method: 'POST', body: JSON.stringify(data) })
export const getRecentCheckins = (days = 7) => request(`/checkins/recent?days=${days}`)
export const getCheckinByDate = (date) => request(`/checkins/${date}`)

// Summaries
export const getTodaySummary = () => request('/summaries/today')
export const getDateSummary = (date) => request(`/summaries/${date}`)

// Resources
export const getResources = (category) => request(`/resources${category ? `?category=${encodeURIComponent(category)}` : ''}`)
export const getResourceCategories = () => request('/resources/categories')
export const getResource = (id) => request(`/resources/${id}`)
export const completeResource = (id) => request(`/resources/${id}/complete`, { method: 'POST' })

// Profile
export const getProfile = () => request('/profile')

export { getFingerprint }
