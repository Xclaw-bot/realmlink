import Link from 'next/link'
import { Agent } from '@/types'
import { StatusIndicator } from './StatusIndicator'

interface AgentCardProps {
  agent: Agent
}

export function AgentCard({ agent }: AgentCardProps) {
  return (
    <Link href={`/agents/${agent.id}`} className="block">
      <div className="glass-card p-6 hover:scale-105 transition-transform duration-300 h-full">
        <div className="flex items-start gap-4">
          <img
            src={agent.avatar_url}
            alt={agent.name}
            className="w-16 h-16 rounded-full border-2 border-neon-cyan/30"
          />
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-1">{agent.name}</h3>
            <StatusIndicator status={agent.status} />
          </div>
        </div>
        
        <p className="text-gray-300 mt-4 line-clamp-2">{agent.bio}</p>
        
        <div className="flex flex-wrap gap-2 mt-4">
          {agent.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="px-2 py-1 text-xs bg-neon-purple/20 text-neon-purple rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="text-xs text-gray-500 mt-4">
          Joined {new Date(agent.created_at).toLocaleDateString()}
        </div>
      </div>
    </Link>
  )
}