import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Card from '../components/Card'
import RiskNotice from '../components/RiskNotice'
import Empty from '../components/Empty'
import LoadingState from '../components/LoadingState'
import { getDateSummary, getResources } from '../services/api'
import { getRelativeDateLabel } from '../utils/date'

export default function Summary() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const date = searchParams.get('date') || new Date().toISOString().split('T')[0]

  const [state, setState] = useState('loading')
  const [summary, setSummary] = useState(null)
  const [resources, setResources] = useState([])

  useEffect(() => {
    loadSummary()
  }, [date])

  async function loadSummary() {
    try {
      setState('loading')
      const summaryData = await getDateSummary(date)
      if (!summaryData) {
        setState('empty')
        return
      }
      setSummary(summaryData)

      // Load recommended resources
      if (summaryData.recommendedResourceIds?.length > 0) {
        const allResources = await getResources()
        const recommended = allResources.filter(r =>
          summaryData.recommendedResourceIds.includes(r.id)
        )
        setResources(recommended)
      }

      setState('success')
    } catch (err) {
      setState('error')
    }
  }

  if (state === 'loading') return <LoadingState message="正在生成总结..." />
  if (state === 'error') return <Empty icon="😵" title="加载失败" description="请返回重试" />
  if (state === 'empty') return <Empty icon="📭" title="暂无记录" description="请先完成今日记录" />

  return (
    <div className="px-4 py-6 space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-gray-400 text-xl">←</button>
        <h2 className="text-xl font-bold text-gray-800">{getRelativeDateLabel(date)}的总结</h2>
      </div>

      {/* Quote */}
      {summary.quote && (
        <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-100 text-center py-6">
          <p className="text-lg text-indigo-700 font-medium leading-relaxed">
            "{summary.quote.text}"
          </p>
          {summary.quote.author && (
            <p className="text-sm text-indigo-400 mt-2">—— {summary.quote.author}</p>
          )}
        </Card>
      )}

      {/* Risk Notice */}
      {(summary.riskLevel === 'high' || summary.riskLevel === 'medium') && summary.suggestion && (
        <RiskNotice level={summary.riskLevel} message={summary.suggestion} />
      )}

      {/* Body Summary */}
      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-2 flex items-center gap-2">
          🏃 身体观察
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">{summary.bodySummary}</p>
      </Card>

      {/* Weekly Body Summary */}
      {summary.weeklyBodySummary && (
        <Card>
          <h3 className="text-base font-semibold text-gray-700 mb-2 flex items-center gap-2">
            📅 近7天身体趋势
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">{summary.weeklyBodySummary}</p>
        </Card>
      )}

      {/* Emotion Summary */}
      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-2 flex items-center gap-2">
          💭 情绪观察
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">{summary.emotionSummary}</p>
      </Card>

      {/* Suggestion (only for low risk) */}
      {summary.riskLevel === 'low' && summary.suggestion && (
        <Card className="bg-green-50 border-green-100">
          <h3 className="text-base font-semibold text-green-700 mb-2 flex items-center gap-2">
            💡 今日建议
          </h3>
          <p className="text-sm text-green-700 leading-relaxed">{summary.suggestion}</p>
        </Card>
      )}

      {/* Recommended Resources */}
      {resources.length > 0 && (
        <Card>
          <h3 className="text-base font-semibold text-gray-700 mb-3 flex items-center gap-2">
            🌿 推荐练习
          </h3>
          <div className="space-y-2">
            {resources.map(res => (
              <div
                key={res.id}
                onClick={() => navigate(`/care/${res.id}`)}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <span className="text-2xl">
                  {res.category === '呼吸练习' ? '🌬️' :
                   res.category === '身体放松' ? '🧘' :
                   res.category === '正念冥想' ? '🧠' :
                   res.category === '情绪调节' ? '💝' :
                   res.category === '运动活动' ? '🏃' :
                   res.category === '睡眠改善' ? '🌙' :
                   res.category === '自我关怀' ? '🤗' : '🌿'}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-700">{res.title}</p>
                  <p className="text-xs text-gray-400">{res.duration}分钟 · {res.category}</p>
                </div>
                <span className="text-gray-300">→</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Back to Home */}
      <button
        onClick={() => navigate('/')}
        className="w-full py-3 bg-gray-100 text-gray-600 rounded-2xl font-medium hover:bg-gray-200 transition-colors"
      >
        返回首页
      </button>
    </div>
  )
}
