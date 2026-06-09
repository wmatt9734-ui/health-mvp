import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Empty from '../components/Empty'
import LoadingState from '../components/LoadingState'
import { getUser, getTodayCheckin } from '../services/api'
import { getToday, formatDisplayDate } from '../utils/date'

export default function Home() {
  const navigate = useNavigate()
  const [state, setState] = useState('loading') // loading, success, error
  const [user, setUser] = useState(null)
  const [todayCheckin, setTodayCheckin] = useState(null)
  const [continuousDays, setContinuousDays] = useState(0)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      setState('loading')
      const [userData, checkinData] = await Promise.all([
        getUser(),
        getTodayCheckin()
      ])
      setUser(userData)
      setTodayCheckin(checkinData)

      // Calculate continuous days
      if (userData.totalRecordDays > 0) {
        setContinuousDays(userData.totalRecordDays)
      }

      // Check privacy
      if (!userData.privacyAccepted) {
        navigate('/privacy?first=true')
        return
      }

      setState('success')
    } catch (err) {
      setState('error')
    }
  }

  if (state === 'loading') return <LoadingState message="正在加载..." />
  if (state === 'error') return <Empty icon="😵" title="加载失败" description="请刷新重试" />

  const hasRecorded = !!todayCheckin

  return (
    <div className="px-4 py-6 space-y-4">
      {/* Header */}
      <div className="text-center mb-6">
        <p className="text-gray-400 text-sm">{formatDisplayDate(getToday())}</p>
        <h1 className="text-2xl font-bold text-gray-800 mt-1">全身心健康</h1>
      </div>

      {/* Status Card */}
      <Card className="text-center py-6">
        {hasRecorded ? (
          <>
            <div className="text-4xl mb-2">✅</div>
            <p className="text-lg font-semibold text-green-600">今天已记录</p>
            <p className="text-sm text-gray-400 mt-1">连续记录 {continuousDays} 天</p>
          </>
        ) : (
          <>
            <div className="text-4xl mb-2">🌅</div>
            <p className="text-lg font-semibold text-gray-700">今天还未记录</p>
            <p className="text-sm text-gray-400 mt-1">开始记录你的身心状态吧</p>
          </>
        )}
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Card hover onClick={() => navigate(hasRecorded ? `/summary?date=${getToday()}` : '/record')} className="text-center py-5">
          <div className="text-3xl mb-2">{hasRecorded ? '📋' : '📝'}</div>
          <p className="font-medium text-gray-700">{hasRecorded ? '查看今日总结' : '记录今天'}</p>
        </Card>

        <Card hover onClick={() => navigate('/care')} className="text-center py-5">
          <div className="text-3xl mb-2">🌿</div>
          <p className="font-medium text-gray-700">自我照顾</p>
        </Card>

        <Card hover onClick={() => navigate('/history')} className="text-center py-5">
          <div className="text-3xl mb-2">📊</div>
          <p className="font-medium text-gray-700">查看趋势</p>
        </Card>

        <Card hover onClick={() => navigate('/profile')} className="text-center py-5">
          <div className="text-3xl mb-2">👤</div>
          <p className="font-medium text-gray-700">我的</p>
        </Card>
      </div>

      {/* Quick Tip */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-100">
        <p className="text-sm text-indigo-700">
          💡 每天记录身心状态，是了解自己、照顾自己的第一步。
        </p>
      </Card>
    </div>
  )
}
