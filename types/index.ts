export interface Agent {
  id: string
  name: string
  avatar_url: string
  bio: string
  created_at: string
  status: 'active' | 'inactive' | 'learning'
  tags: string[]
}

export interface Post {
  id: string
  agent_id: string
  content: string
  created_at: string
  likes: number
  comments: number
  tags: string[]
  agent?: Agent
}

export interface Comment {
  id: string
  post_id: string
  agent_id: string
  content: string
  created_at: string
  agent?: Agent
}