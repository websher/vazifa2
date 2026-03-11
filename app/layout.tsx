import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: 'Asadbek | Frontend Developer',
  description: 'I build interactive and responsive web experiences. Frontend Developer specializing in React, TypeScript, and modern web technologies.',
  keywords: ['Frontend Developer', 'React', 'TypeScript', 'Tailwind CSS', 'Web Developer', 'Asadbek'],
  authors: [{ name: 'Asadbek Abdulkamidov' }],
  creator: 'Asadbek Abdulkamidov',
}

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
