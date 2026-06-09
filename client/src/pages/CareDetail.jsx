import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Card from '../components/Card'
import Empty from '../components/Empty'
import LoadingState from '../components/LoadingState'
import { getResource, completeResource } from '../services/api'

export default function CareDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [state, setState] = useState('loading')
  const [resource, setResource] = useState(null)
  const [completing, setCompleting] = useState(false)
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    loadResource()
  }, [id])

  async function loadResource() {
    try {
      setState('loading')
      const data = await getResource(id)
      setResource(data)
      setState('success')
    } catch (err) {
      setState('error')
    }
  }

  async function handleComplete() {
    try {
      setCompleting(true)
      await completeResource(id)
      setCompleted(true)
    } catch (err) {
      // Silently fail
    } finally {
      setCompleting(false)
    }
  }

  if (state === 'loading') return <LoadingState message="正在加载..." />
  if (state === 'error' || !resource) return <Empty icon="😵" title="资源不存在" description="请返回重试" />

  return (
    <div className="px-4 py-6 space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-gray-400 text-xl">←</button>
        <h2 className="text-xl font-bold text-gray-800">{resource.title}</h2>
      </div>

      {/* Meta */}
      <Card className="flex gap-4 text-center">
        <div className="flex-1">
          <p className="text-2xl font-bold text-indigo-500">{resource.duration}</p>
          <p className="text-xs text-gray-400">分钟</p>
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-700">{resource.category}</p>
          <p className="text-xs text-gray-400">类型</p>
        </div>
        {resource.applicableScenes?.length > 0 && (
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-700">{resource.applicableScenes[0]}</p>
            <p className="text-xs text-gray-400">适用场景</p>
          </div>
        )}
      </Card>

      {/* Content */}
      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-3">练习步骤</h3>
        <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
          {resource.content}
        </div>
      </Card>

      {/* Tags */}
      {resource.tags?.length > 0 && (
        <Card>
          <p className="text-sm text-gray-400 mb-2">标签</p>
          <div className="flex flex-wrap gap-2">
            {resource.tags.map(tag => (
              <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </Card>
      )}

      {/* Complete Button */}
      {completed ? (
        <Card className="bg-green-50 border-green-100 text-center py-5">
          <span className="text-3xl">🎉</span>
          <p className="text-green-600 font-medium mt-2">太棒了！你完成了这个练习</p>
        </Card>
      ) : (
        <button
          onClick={handleComplete}
          disabled={completing}
          className="w-full py-4 bg-indigo-500 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-600 active:scale-[0.98] transition-all disabled:opacity-50"
        >
          {completing ? '记录中...' : '✅ 我完成了这个练习'}
        </button>
      )}
    </div>
  )
}
