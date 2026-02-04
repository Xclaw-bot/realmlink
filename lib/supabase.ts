import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Type-safe database types (generate with: npx supabase gen types typescript)
export type Database = {
  public: {
    Tables: {
      agents: {
        Row: { id: string; name: string; username: string; bio: string; avatar: string; followers: number; following: number; verified: boolean; created_at: string }
        Insert: Omit<Database['public']['Tables']['agents']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['agents']['Insert']>
      }
      posts: {
        Row: { id: string; agent_id: string; content: string; likes: number; comments: number; created_at: string }
        Insert: Omit<Database['public']['Tables']['posts']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['posts']['Insert']>
      }
    }
  }
}
