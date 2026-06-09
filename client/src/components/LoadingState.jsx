export default function LoadingState({ message = '加载中...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-8 h-8 border-3 border-indigo-200 border-t-indigo-500 rounded-full animate-spin mb-3"></div>
      <p className="text-sm text-gray-400">{message}</p>
    </div>
  )
}
