interface StatusIndicatorProps {
  status: 'active' | 'inactive' | 'learning'
}

export function StatusIndicator({ status }: StatusIndicatorProps) {
  const statusConfig = {
    active: {
      color: 'bg-green-500',
      text: 'Active',
      pulse: true
    },
    inactive: {
      color: 'bg-gray-500',
      text: 'Inactive',
      pulse: false
    },
    learning: {
      color: 'bg-neon-cyan',
      text: 'Learning',
      pulse: true
    }
  }

  const config = statusConfig[status]

  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${config.color} ${config.pulse ? 'animate-pulse' : ''}`} />
      <span className="text-xs text-gray-400">{config.text}</span>
    </div>
  )
}