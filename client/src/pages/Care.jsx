import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Tag from '../components/Tag'
import Empty from '../components/Empty'
import LoadingState from '../components/LoadingState'
import { getResources, getResourceCategories } from '../services/api'

export default function Care() {
  const navigate = useNavigate()
  const [state, setState] = useState('loading')
  const [resources, setResources] = useState([])
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      setState('loading')
      const [resourcesData, categoriesData] = await Promise.all([
        getResources(),
        getResourceCategories()
      ])
      setResources(resourcesData)
      setCategories(categoriesData)
      if (categoriesData.length > 0) {
        setActiveCategory(categoriesData[0])
      }
      setState('success')
    } catch (err) {
      setState('error')
    }
  }

  async function filterByCategory(category) {
    setActiveCategory(category)
    try {
      const data = await getResources(category)
      setResources(data)
    } catch (err) {
      // Keep existing data
    }
  }

  if (state === 'loading') return <LoadingState message="正在加载资源..." />
  if (state === 'error') return <Empty icon="😵" title="加载失败" description="请返回重试" />

  const categoryIcons = {
    '呼吸练习': '🌬️',
    '身体放松': '🧘',
    '正念冥想': '🧠',
    '情绪调节': '💝',
    '运动活动': '🏃',
    '睡眠改善': '🌙',
    '自我关怀': '🤗'
  }

  return (
    <div className="px-4 py-6 space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-gray-400 text-xl">←</button>
        <h2 className="text-xl font-bold text-gray-800">🌿 自我照顾</h2>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
        {categories.map(cat => (
          <Tag
            key={cat}
            label={`${categoryIcons[cat] || '🌿'} ${cat}`}
            active={activeCategory === cat}
            onClick={() => filterByCategory(cat)}
          />
        ))}
      </div>

      {/* Resource List */}
      {resources.length === 0 ? (
        <Empty icon="📭" title="暂无资源" description="该分类下暂无内容" />
      ) : (
        <div className="space-y-3">
          {resources.map(res => (
            <Card
              key={res.id}
              hover
              onClick={() => navigate(`/care/${res.id}`)}
              className="flex items-center gap-4"
            >
              <span className="text-3xl">{categoryIcons[res.category] || '🌿'}</span>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-700 truncate">{res.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {res.duration}分钟 · {res.category}
                  {res.applicableScenes?.length > 0 && ` · ${res.applicableScenes[0]}`}
                </p>
              </div>
              <span className="text-gray-300 text-lg">→</span>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
