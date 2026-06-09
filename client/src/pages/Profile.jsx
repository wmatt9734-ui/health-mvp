import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Empty from '../components/Empty'
import LoadingState from '../components/LoadingState'
import { getProfile } from '../services/api'

export default function Profile() {
  const navigate = useNavigate()
  const [state, setState] = useState('loading')
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    loadProfile()
  }, [])

  async function loadProfile() {
    try {
      setState('loading')
      const data = await getProfile()
      setProfile(data)
      setState('success')
    } catch (err) {
      setState('error')
    }
  }

  if (state === 'loading') return <LoadingState message="正在加载..." />
  if (state === 'error') return <Empty icon="😵" title="加载失败" description="请返回重试" />

  const { user, stats, recentTrend } = profile

  return (
    <div className="px-4 py-6 space-y-4">
      <h2 className="text-xl font-bold text-gray-800">👤 我的</h2>

      {/* User Info */}
      <Card className="text-center py-6">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <span className="text-2xl">😊</span>
        </div>
        <p className="text-lg font-semibold text-gray-700">{user.nickname}</p>
      </Card>

      {/* Stats */}
      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-4">📊 我的统计</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-indigo-500">{stats.totalRecordDays}</p>
            <p className="text-xs text-gray-400 mt-1">累计记录</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-500">{stats.continuousDays}</p>
            <p className="text-xs text-gray-400 mt-1">连续天数</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-amber-500">{stats.resourceCompleteCount}</p>
            <p className="text-xs text-gray-400 mt-1">练习完成</p>
          </div>
        </div>
      </Card>

      {/* Recent Trend */}
      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-3">📈 近7天观察</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-lg">😴</span>
            <div>
              <p className="text-sm font-medium text-gray-700">睡眠趋势</p>
              <p className="text-sm text-gray-500">{recentTrend.sleepTrend}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-lg">💭</span>
            <div>
              <p className="text-sm font-medium text-gray-700">情绪趋势</p>
              <p className="text-sm text-gray-500">{recentTrend.emotionTrend}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-lg">💡</span>
            <div>
              <p className="text-sm font-medium text-gray-700">整体观察</p>
              <p className="text-sm text-gray-500">{recentTrend.overallNote}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Menu */}
      <Card hover onClick={() => navigate('/privacy')} className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-lg">🔒</span>
          <span className="text-sm font-medium text-gray-700">隐私说明</span>
        </div>
        <span className="text-gray-300">→</span>
      </Card>
    </div>
  )
}
