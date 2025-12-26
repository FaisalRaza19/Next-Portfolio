import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Faisal Raza Portfolio',
  description: 'Full-stack developer portfolio showcasing projects, skills, and experience.',
  generator: 'Faisal Raza',
  authors: [{ name: 'Faisal Raza', url: 'https://your-portfolio-url.com' }],
  keywords: ['Faisal Raza', 'Portfolio', 'Full-stack Developer', 'React', 'Next.js', 'MERN'],
  themeColor: '#111827',
  icons: {
    icon: [
      {
        url: '/me.jpg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/me.jpg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/me.jpg',
        type: 'image/svg+xml+jpg',
      },
    ],
    apple: '/me.jpg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
