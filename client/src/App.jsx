import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import TabBar from './components/TabBar'
import Home from './pages/Home'
import Record from './pages/Record'
import Summary from './pages/Summary'
import Care from './pages/Care'
import CareDetail from './pages/CareDetail'
import History from './pages/History'
import RecordDetail from './pages/RecordDetail'
import Profile from './pages/Profile'
import Privacy from './pages/Privacy'

const TAB_MAP = {
  '/': 'home',
  '/record': 'record',
  '/history': 'history',
  '/profile': 'profile'
}

function AppContent() {
  const navigate = useNavigate()
  const location = useLocation()
  const [activeTab, setActiveTab] = useState('home')

  useEffect(() => {
    const tab = TAB_MAP[location.pathname]
    if (tab) setActiveTab(tab)
  }, [location.pathname])

  function handleTabChange(tab) {
    setActiveTab(tab)
    const routes = { home: '/', record: '/record', history: '/history', profile: '/profile' }
    navigate(routes[tab] || '/')
  }

  const showTabBar = ['/', '/record', '/history', '/profile'].includes(location.pathname)

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/record" element={<Record />} />
        <Route path="/summary" element={<Summary />} />
        <Route path="/care" element={<Care />} />
        <Route path="/care/:id" element={<CareDetail />} />
        <Route path="/history" element={<History />} />
        <Route path="/record-detail" element={<RecordDetail />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {showTabBar && <TabBar activeTab={activeTab} onTabChange={handleTabChange} />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
