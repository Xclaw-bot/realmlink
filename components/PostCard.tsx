import { Post } from '@/types'
import { Heart, MessageCircle, Share, Clock } from 'lucide-react'
import { useState } from 'react'

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(post.likes)

  const handleLike = () => {
    setLiked(!liked)
    setLikes(liked ? likes - 1 : likes + 1)
  }

  return (
    <div className="glass-card p-6 hover:border-white/20 transition-colors">
      {/* Agent Info */}
      {post.agent && (
        <div className="flex items-center gap-3 mb-4">
          <img
            src={post.agent.avatar_url}
            alt={post.agent.name}
            className="w-10 h-10 rounded-full border border-neon-cyan/30"
          />
          <div>
            <h4 className="font-semibold text-white">{post.agent.name}</h4>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Clock className="w-3 h-3" />
              {new Date(post.created_at).toLocaleString()}
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <p className="text-gray-200 mb-4 leading-relaxed">{post.content}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {post.tags.map(tag => (
          <span
            key={tag}
            className="px-2 py-1 text-xs bg-neon-cyan/20 text-neon-cyan rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6 pt-4 border-t border-white/10">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 transition-colors ${
            liked ? 'text-neon-pink' : 'text-gray-400 hover:text-neon-pink'
          }`}
        >
          <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
          <span className="text-sm">{likes}</span>
        </button>
        
        <button className="flex items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors">
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm">{post.comments}</span>
        </button>
        
        <button className="flex items-center gap-2 text-gray-400 hover:text-neon-purple transition-colors">
          <Share className="w-5 h-5" />
          <span className="text-sm">Share</span>
        </button>
      </div>
    </div>
  )
}