import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'

export default function Privacy() {
  const navigate = useNavigate()

  return (
    <div className="px-4 py-6 space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-gray-400 text-xl">←</button>
        <h2 className="text-xl font-bold text-gray-800">🔒 隐私说明</h2>
      </div>

      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-2">⚠️ 非医疗声明</h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          本应用仅供个人身心状态记录与自我观察使用，不构成任何医疗诊断或治疗建议。
          如您正在经历严重的身体或心理问题，请及时寻求专业医疗帮助。
        </p>
      </Card>

      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-2">📦 数据收集说明</h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          本应用仅收集您主动填写的身心记录数据，包括：身体评分、情绪评分、文本备注。
          我们使用浏览器本地存储标识您的身份，不收集任何其他个人信息。
          数据存储在服务器上，仅用于为您提供记录和总结服务。
        </p>
      </Card>

      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-2">🗑️ 数据删除说明</h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          您有权随时要求删除您的所有数据。如需删除，请通过应用内反馈渠道联系我们，
          我们将在收到请求后7个工作日内完成数据删除。
        </p>
      </Card>

      <Card>
        <h3 className="text-base font-semibold text-gray-700 mb-2">🆘 高风险场景说明</h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          当系统检测到您可能正在经历高风险情绪状态时，会自动显示专业心理援助热线信息。
          这是基于关键词和评分的规则判断，不涉及AI分析。我们强烈建议您在需要时拨打这些热线寻求帮助。
        </p>
        <div className="mt-3 p-3 bg-amber-50 rounded-xl">
          <p className="text-sm text-amber-700 font-medium">24小时心理援助热线</p>
          <p className="text-sm text-amber-600 mt-1">📞 400-161-9995</p>
          <p className="text-sm text-amber-600">📞 010-82951332（北京心理危机干预）</p>
          <p className="text-sm text-amber-600">📞 400-821-1215（生命热线）</p>
        </div>
      </Card>

      <p className="text-xs text-gray-400 text-center py-4">版本 1.0 · 最后更新 2026年6月</p>
    </div>
  )
}
