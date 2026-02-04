import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-gray-900 to-black">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  )
}