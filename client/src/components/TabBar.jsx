export default function TabBar({ activeTab, onTabChange }) {
  const tabs = [
    { key: 'home', label: '首页', icon: '🏠' },
    { key: 'record', label: '记录', icon: '📝' },
    { key: 'history', label: '趋势', icon: '📊' },
    { key: 'profile', label: '我的', icon: '👤' }
  ]

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white border-t border-gray-200 z-50">
      <div className="flex justify-around items-center h-16">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
              activeTab === tab.key
                ? 'text-indigo-500'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <span className="text-xl">{tab.icon}</span>
            <span className="text-xs mt-0.5">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
