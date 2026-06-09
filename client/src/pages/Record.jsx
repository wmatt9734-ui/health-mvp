import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import ScoreSlider from '../components/ScoreSlider'
import Tag from '../components/Tag'
import LoadingState from '../components/LoadingState'
import { EMOTIONS, DISCOMFORT_TAGS } from '../utils/constants'
import { createCheckin } from '../services/api'
import { validateCheckin } from '../utils/validators'
import { getToday } from '../utils/date'

export default function Record() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  // Body state
  const [body, setBody] = useState({
    appetite: 3,
    sleepQuality: 3,
    bowelStatus: 3,
    physicalActivity: 3,
    fatigueScore: 3,
    discomfortTags: [],
    note: ''
  })

  // Emotion state
  const [emotion, setEmotion] = useState({
    mainEmotions: [],
    emotionScore: 3,
    eventText: '',
    bodyFeelingText: '',
    thoughtText: '',
    behaviorText: '',
    reflectionText: ''
  })

  function handleBodySlider(field, value) {
    setBody(prev => ({ ...prev, [field]: value }))
  }

  function toggleEmotion(emotionLabel) {
    setEmotion(prev => ({
      ...prev,
      mainEmotions: prev.mainEmotions.includes(emotionLabel)
        ? prev.mainEmotions.filter(e => e !== emotionLabel)
        : [...prev.mainEmotions, emotionLabel]
    }))
  }

  function toggleDiscomfort(tag) {
    setBody(prev => ({
      ...prev,
      discomfortTags: prev.discomfortTags.includes(tag)
        ? prev.discomfortTags.filter(t => t !== tag)
        : [...prev.discomfortTags, tag]
    }))
  }

  async function handleSubmit() {
    const errors = validateCheckin(body, emotion)
    if (errors.length > 0) {
      setError(errors[0])
      return
    }

    try {
      setSubmitting(true)
      setError('')
      await createCheckin({ body, emotion })
      navigate(`/summary?date=${getToday()}`)
    } catch (err) {
      setError(err.message || '提交失败，请重试')
      setSubmitting(false)
    }
  }

  if (submitting) {
    return <LoadingState message="正在保存记录..." />
  }

  return (
    <div className="px-4 py-6 space-y-4">
      <h2 className="text-xl font-bold text-gray-800">📝 今日记录</h2>

      {/* Body Section */}
      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-4 flex items-center gap-2">
          🏃 身体记录
        </h3>
        <ScoreSlider label="食欲" field="appetite" value={body.appetite} onChange={handleBodySlider} />
        <ScoreSlider label="睡眠质量" field="sleepQuality" value={body.sleepQuality} onChange={handleBodySlider} />
        <ScoreSlider label="排便状况" field="bowelStatus" value={body.bowelStatus} onChange={handleBodySlider} />
        <ScoreSlider label="运动量" field="physicalActivity" value={body.physicalActivity} onChange={handleBodySlider} />
        <ScoreSlider label="疲劳程度" field="fatigueScore" value={body.fatigueScore} onChange={handleBodySlider} />

        <div className="mt-4">
          <p className="text-sm font-medium text-gray-700 mb-2">身体不适部位</p>
          <div className="flex flex-wrap gap-2">
            {DISCOMFORT_TAGS.map(tag => (
              <Tag
                key={tag}
                label={tag}
                active={body.discomfortTags.includes(tag)}
                onClick={() => toggleDiscomfort(tag)}
                color="gray"
              />
            ))}
          </div>
        </div>

        <div className="mt-4">
          <p className="text-sm font-medium text-gray-700 mb-2">身体备注（选填）</p>
          <textarea
            value={body.note}
            onChange={e => setBody(prev => ({ ...prev, note: e.target.value }))}
            placeholder="描述你的身体感受..."
            className="w-full p-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:border-indigo-300"
            rows={2}
          />
        </div>
      </Card>

      {/* Emotion Section */}
      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-4 flex items-center gap-2">
          💭 情绪记录
        </h3>

        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">今天的主情绪（可多选）</p>
          <div className="flex flex-wrap gap-2">
            {EMOTIONS.map(em => (
              <Tag
                key={em.label}
                label={`${em.emoji} ${em.label}`}
                active={emotion.mainEmotions.includes(em.label)}
                onClick={() => toggleEmotion(em.label)}
              />
            ))}
          </div>
        </div>

        <ScoreSlider label="情绪评分" field="emotionScore" value={emotion.emotionScore} onChange={(f, v) => setEmotion(prev => ({ ...prev, [f]: v }))} />

        <div className="space-y-3 mt-4">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">今天发生了什么（选填）</p>
            <textarea
              value={emotion.eventText}
              onChange={e => setEmotion(prev => ({ ...prev, eventText: e.target.value }))}
              placeholder="描述今天发生的事..."
              className="w-full p-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:border-indigo-300"
              rows={2}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">身体感受（选填）</p>
            <textarea
              value={emotion.bodyFeelingText}
              onChange={e => setEmotion(prev => ({ ...prev, bodyFeelingText: e.target.value }))}
              placeholder="情绪在身体上的反应..."
              className="w-full p-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:border-indigo-300"
              rows={2}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">你的想法（选填）</p>
            <textarea
              value={emotion.thoughtText}
              onChange={e => setEmotion(prev => ({ ...prev, thoughtText: e.target.value }))}
              placeholder="脑海中出现了什么想法..."
              className="w-full p-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:border-indigo-300"
              rows={2}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">你的行为（选填）</p>
            <textarea
              value={emotion.behaviorText}
              onChange={e => setEmotion(prev => ({ ...prev, behaviorText: e.target.value }))}
              placeholder="你做了什么..."
              className="w-full p-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:border-indigo-300"
              rows={2}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">反思（选填）</p>
            <textarea
              value={emotion.reflectionText}
              onChange={e => setEmotion(prev => ({ ...prev, reflectionText: e.target.value }))}
              placeholder="你对自己有什么新的理解..."
              className="w-full p-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:border-indigo-300"
              rows={2}
            />
          </div>
        </div>
      </Card>

      {/* Error */}
      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl">
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        onClick={handleSubmit}
        className="w-full py-4 bg-indigo-500 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-600 active:scale-[0.98] transition-all"
      >
        提交记录
      </button>
    </div>
  )
}
