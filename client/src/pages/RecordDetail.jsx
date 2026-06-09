import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Card from '../components/Card'
import Empty from '../components/Empty'
import LoadingState from '../components/LoadingState'
import { getCheckinByDate, getDateSummary } from '../services/api'
import { getRelativeDateLabel } from '../utils/date'
import { EMOTIONS, SCORE_LABELS } from '../utils/constants'

export default function RecordDetail() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const date = searchParams.get('date')

  const [state, setState] = useState('loading')
  const [checkin, setCheckin] = useState(null)
  const [summary, setSummary] = useState(null)

  useEffect(() => {
    loadData()
  }, [date])

  async function loadData() {
    if (!date) { setState('error'); return }
    try {
      setState('loading')
      const [checkinData, summaryData] = await Promise.all([
        getCheckinByDate(date),
        getDateSummary(date).catch(() => null)
      ])
      setCheckin(checkinData)
      setSummary(summaryData)
      setState(checkinData ? 'success' : 'empty')
    } catch (err) {
      setState('error')
    }
  }

  if (state === 'loading') return <LoadingState message="正在加载..." />
  if (state === 'error') return <Empty icon="😵" title="加载失败" description="请返回重试" />
  if (state === 'empty') return <Empty icon="📭" title="该日无记录" description="这天还没有记录数据" />

  const body = checkin?.body || {}
  const emotion = checkin?.emotion || {}

  function getScoreLabel(field, value) {
    return SCORE_LABELS[field]?.[value] || value
  }

  return (
    <div className="px-4 py-6 space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-gray-400 text-xl">←</button>
        <h2 className="text-xl font-bold text-gray-800">{getRelativeDateLabel(date)}的记录</h2>
      </div>

      {/* Body Detail */}
      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-3">🏃 身体记录</h3>
        <div className="space-y-3">
          {[
            { label: '食欲', field: 'appetite', value: body.appetite },
            { label: '睡眠质量', field: 'sleepQuality', value: body.sleepQuality },
            { label: '排便状况', field: 'bowelStatus', value: body.bowelStatus },
            { label: '运动量', field: 'physicalActivity', value: body.physicalActivity },
            { label: '疲劳程度', field: 'fatigueScore', value: body.fatigueScore }
          ].map(item => (
            <div key={item.field} className="flex justify-between items-center">
              <span className="text-sm text-gray-600">{item.label}</span>
              <div className="flex items-center gap-2">
                <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-400 rounded-full"
                    style={{ width: `${(item.value / 5) * 100}%` }}
                  />
                </div>
                <span className="text-sm text-gray-500 w-16 text-right">{getScoreLabel(item.field, item.value)}</span>
              </div>
            </div>
          ))}
        </div>

        {body.discomfortTags?.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-sm text-gray-600">不适部位：{body.discomfortTags.join('、')}</p>
          </div>
        )}
        {body.note && (
          <div className="mt-2">
            <p className="text-sm text-gray-600">备注：{body.note}</p>
          </div>
        )}
      </Card>

      {/* Emotion Detail */}
      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-3">💭 情绪记录</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">主情绪</span>
            <span className="text-sm text-gray-700">
              {emotion.mainEmotions?.map(e => {
                const em = EMOTIONS.find(em => em.label === e)
                return em ? `${em.emoji} ${em.label}` : e
              }).join('  ') || '-'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">情绪评分</span>
            <span className="text-sm text-gray-700">{getScoreLabel('emotionScore', emotion.emotionScore)}</span>
          </div>
        </div>

        {[
          { label: '今天发生了什么', value: emotion.eventText },
          { label: '身体感受', value: emotion.bodyFeelingText },
          { label: '想法', value: emotion.thoughtText },
          { label: '行为', value: emotion.behaviorText },
          { label: '反思', value: emotion.reflectionText }
        ].filter(item => item.value).map(item => (
          <div key={item.label} className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-400 mb-1">{item.label}</p>
            <p className="text-sm text-gray-600">{item.value}</p>
          </div>
        ))}
      </Card>

      {/* Summary */}
      {summary && (
        <Card className="bg-indigo-50 border-indigo-100">
          <h3 className="text-base font-semibold text-indigo-700 mb-2">📋 当日总结</h3>
          {summary.bodySummary && <p className="text-sm text-indigo-600 mb-2">{summary.bodySummary}</p>}
          {summary.emotionSummary && <p className="text-sm text-indigo-600 mb-2">{summary.emotionSummary}</p>}
          {summary.suggestion && <p className="text-sm text-indigo-600">💡 {summary.suggestion}</p>}
        </Card>
      )}
    </div>
  )
}
