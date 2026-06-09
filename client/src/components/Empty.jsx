export default function Empty({ icon = '📭', title = '暂无数据', description = '' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-gray-400">
      <span className="text-5xl mb-4">{icon}</span>
      <p className="text-lg font-medium text-gray-500">{title}</p>
      {description && <p className="text-sm mt-1">{description}</p>}
    </div>
  )
}
