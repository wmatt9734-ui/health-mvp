export default function Tag({ label, active = false, onClick, color = 'indigo' }) {
  const colorMap = {
    indigo: active ? 'bg-indigo-500 text-white' : 'bg-indigo-50 text-indigo-600',
    green: active ? 'bg-green-500 text-white' : 'bg-green-50 text-green-600',
    red: active ? 'bg-red-500 text-white' : 'bg-red-50 text-red-600',
    blue: active ? 'bg-blue-500 text-white' : 'bg-blue-50 text-blue-600',
    gray: active ? 'bg-gray-500 text-white' : 'bg-gray-100 text-gray-600'
  }

  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
        colorMap[color] || colorMap.indigo
      }`}
    >
      {label}
    </button>
  )
}
