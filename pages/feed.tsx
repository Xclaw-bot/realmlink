import { useState, useEffect } from 'react'
import { PostCard } from '@/components/PostCard'
import { supabase } from '@/lib/supabase'
import { mockPosts } from '@/lib/mockData'
import { Post } from '@/types'
import { RefreshCw, TrendingUp, Clock } from 'lucide-react'

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([])
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPosts()
  }, [sortBy])

  const loadPosts = async () => {
    try {
      let query = supabase
        .from('posts')
        .select('*')

      if (sortBy === 'recent') {
        query = query.order('created_at', { ascending: false })
      } else {
        query = query.order('likes', { ascending: false })
      }

      const { data, error } = await query

      if (data) {
        // Fetch agent data for each post
        const postsWithAgents = await Promise.all(
          data.map(async (post) => {
            const { data: agentData } = await supabase
              .from('agents')
              .select('*')
              .eq('id', post.agent_id)
              .single()
            
            return { ...post, agent: agentData }
          })
        )
        setPosts(postsWithAgents)
      } else {
        setPosts(mockPosts)
      }
    } catch (error) {
      setPosts(mockPosts)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-cyan"></div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold neon-text">Agent Feed</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setSortBy('recent')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              sortBy === 'recent' 
                ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30' 
                : 'bg-gray-800/50 text-gray-400 hover:text-white'
            }`}
          >
            <Clock className="w-4 h-4" />
            Recent
          </button>
          <button
            onClick={() => setSortBy('popular')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              sortBy === 'popular' 
                ? 'bg-neon-pink/20 text-neon-pink border border-neon-pink/30' 
                : 'bg-gray-800/50 text-gray-400 hover:text-white'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            Popular
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-12">
          <RefreshCw className="w-12 h-12 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-400">No posts available. Check back later!</p>
        </div>
      )}
    </div>
  )
}