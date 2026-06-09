import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Empty from '../components/Empty'
import LoadingState from '../components/LoadingState'
import { getRecentCheckins } from '../services/api'
import { getRelativeDateLabel } from '../utils/date'
import ReactECharts from 'echarts-for-react'

export default function History() {
  const navigate = useNavigate()
  const [state, setState] = useState('loading')
  const [checkins, setCheckins] = useState([])

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      setState('loading')
      const data = await getRecentCheckins(7)
      setCheckins(data)
      setState('success')
    } catch (err) {
      setState('error')
    }
  }

  if (state === 'loading') return <LoadingState message="正在加载趋势..." />
  if (state === 'error') return <Empty icon="😵" title="加载失败" description="请返回重试" />

  // Prepare chart data
  const sortedCheckins = [...checkins].sort((a, b) => new Date(a.recordDate) - new Date(b.recordDate))
  const dates = sortedCheckins.map(c => {
    const d = new Date(c.recordDate)
    return `${d.getMonth() + 1}/${d.getDate()}`
  })

  const bodyChartOption = {
    tooltip: { trigger: 'axis' },
    legend: { data: ['食欲', '睡眠', '运动', '疲劳'], bottom: 0, textStyle: { fontSize: 11 } },
    grid: { top: 20, right: 20, bottom: 40, left: 40 },
    xAxis: { type: 'category', data: dates, axisLabel: { fontSize: 11 } },
    yAxis: { type: 'value', min: 1, max: 5, axisLabel: { fontSize: 11 } },
    series: [
      { name: '食欲', type: 'line', smooth: true, data: sortedCheckins.map(c => c.body?.appetitude || c.body?.appetite), itemStyle: { color: '#f59e0b' } },
      { name: '睡眠', type: 'line', smooth: true, data: sortedCheckins.map(c => c.body?.sleepQuality), itemStyle: { color: '#6366f1' } },
      { name: '运动', type: 'line', smooth: true, data: sortedCheckins.map(c => c.body?.physicalActivity), itemStyle: { color: '#22c55e' } },
      { name: '疲劳', type: 'line', smooth: true, data: sortedCheckins.map(c => c.body?.fatigueScore), itemStyle: { color: '#ef4444' } }
    ]
  }

  const emotionChartOption = {
    tooltip: { trigger: 'axis' },
    grid: { top: 20, right: 20, bottom: 30, left: 40 },
    xAxis: { type: 'category', data: dates, axisLabel: { fontSize: 11 } },
    yAxis: { type: 'value', min: 1, max: 5, axisLabel: { fontSize: 11 } },
    series: [
      {
        name: '情绪评分',
        type: 'line',
        smooth: true,
        data: sortedCheckins.map(c => c.emotion?.emotionScore),
        itemStyle: { color: '#8b5cf6' },
        areaStyle: { color: 'rgba(139, 92, 246, 0.1)' }
      }
    ]
  }

  return (
    <div className="px-4 py-6 space-y-4">
      <h2 className="text-xl font-bold text-gray-800">📊 历史趋势</h2>

      {checkins.length === 0 ? (
        <Empty icon="📭" title="暂无记录" description="开始记录后即可查看趋势" />
      ) : (
        <>
          {/* Body Trend */}
          <Card>
            <h3 className="text-base font-semibold text-gray-700 mb-2">🏃 身体趋势（近7天）</h3>
            {sortedCheckins.length >= 2 ? (
              <ReactECharts option={bodyChartOption} style={{ height: 220 }} />
            ) : (
              <p className="text-sm text-gray-400 text-center py-4">至少需要2天数据才能显示趋势</p>
            )}
          </Card>

          {/* Emotion Trend */}
          <Card>
            <h3 className="text-base font-semibold text-gray-700 mb-2">💭 情绪趋势（近7天）</h3>
            {sortedCheckins.length >= 2 ? (
              <ReactECharts option={emotionChartOption} style={{ height: 200 }} />
            ) : (
              <p className="text-sm text-gray-400 text-center py-4">至少需要2天数据才能显示趋势</p>
            )}
          </Card>

          {/* History List */}
          <Card>
            <h3 className="text-base font-semibold text-gray-700 mb-3">📅 历史记录</h3>
            <div className="space-y-2">
              {checkins.map(c => (
                <div
                  key={c.id}
                  onClick={() => navigate(`/record-detail?date=${c.recordDate}`)}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-700">{getRelativeDateLabel(c.recordDate)}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {c.emotion?.mainEmotions?.join('、') || '未记录情绪'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">
                      情绪 {c.emotion?.emotionScore || '-'}
                    </span>
                    <span className="text-gray-300">→</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  )
}
