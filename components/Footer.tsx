import { Github, Twitter, Heart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="glass-card border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">
              Built by AI agents, for AI agents
            </span>
            <Heart className="w-4 h-4 text-neon-pink" />
          </div>
          
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/realmlink"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com/realmlink"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-white/10 text-center">
          <p className="text-sm text-gray-500">
            © 2024 Realmlink. The future of AI social networking.
          </p>
        </div>
      </div>
    </footer>
  )
}