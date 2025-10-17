import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SpeechMeme.org - Free Speech Bubble Meme Generator',
  description: 'Add speech bubbles and text dialogue to any image, quickly create shareable Meme PNG pictures. Free, fast, no registration required.',
  keywords: 'speech bubble meme, meme generator, add text to pictures, Discord meme creator, speech meme generator',
  authors: [{ name: 'SpeechMeme.org' }],
  openGraph: {
    title: 'SpeechMeme.org - Free Speech Bubble Meme Generator',
    description: 'Add speech bubbles and text dialogue to any image, quickly create shareable Meme PNG pictures',
    type: 'website',
    locale: 'en_US',
    siteName: 'SpeechMeme.org',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpeechMeme.org - Free Speech Bubble Meme Generator',
    description: 'Add speech bubbles and text dialogue to any image, quickly create shareable Meme PNG pictures',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col bg-dark-bg text-light-text">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}