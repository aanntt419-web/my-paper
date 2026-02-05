import React from "react"
import type { Metadata } from 'next'
import { Noto_Serif_KR } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const notoSerifKR = Noto_Serif_KR({ 
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-serif"
});

export const metadata: Metadata = {
  title: '이동건 | Trader',
  description: '코인, 코스피, 나스닥 트레이더 - 기술적 분석 및 펀더멘탈 분석 전문',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${notoSerifKR.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
