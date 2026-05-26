import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Toaster } from 'react-hot-toast'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'SocialGrow - AI-Powered Instagram Growth',
    template: '%s | SocialGrow',
  },
  description: 'Grow your Instagram following with AI-powered automation. Smart targeting, auto-engagement, and real analytics.',
  keywords: ['instagram growth', 'instagram automation', 'social media tool', 'instagram followers'],
  openGraph: {
    title: 'SocialGrow - AI-Powered Instagram Growth',
    description: 'Grow your Instagram following with AI-powered automation.',
    type: 'website',
    url: 'https://yourdomain.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-[#080c14] text-white antialiased">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1a2235',
              color: '#e2e8f0',
              border: '1px solid rgba(58,106,255,0.2)',
            },
          }}
        />
      </body>
    </html>
  )
}
