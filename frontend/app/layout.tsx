import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from 'react-hot-toast'
import { QueryProvider } from '@/components/query-provider'
import { AuthProvider } from '@/components/auth-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'KrishiMitra - Farmer Advisory Copilot',
  description: 'AI-powered intelligent assistant for farmers providing personalized agricultural advice',
  keywords: ['agriculture', 'farmer', 'AI', 'crop', 'weather', 'market', 'disease detection'],
  authors: [{ name: 'KrishiMitra Team' }],
  creator: 'KrishiMitra',
  publisher: 'KrishiMitra',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://krishimitra.com',
    title: 'KrishiMitra - Farmer Advisory Copilot',
    description: 'AI-powered intelligent assistant for farmers',
    siteName: 'KrishiMitra',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'KrishiMitra - Farmer Advisory Copilot',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KrishiMitra - Farmer Advisory Copilot',
    description: 'AI-powered intelligent assistant for farmers',
    images: ['/twitter-image.png'],
    creator: '@krishimitra',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased smooth-scroll`}>
        <QueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <AuthProvider>
              {children}
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: 'hsl(var(--background))',
                    color: 'hsl(var(--foreground))',
                    border: '1px solid hsl(var(--border))',
                  },
                  success: {
                    iconTheme: {
                      primary: 'hsl(var(--primary))',
                      secondary: 'hsl(var(--primary-foreground))',
                    },
                  },
                  error: {
                    iconTheme: {
                      primary: 'hsl(var(--destructive))',
                      secondary: 'hsl(var(--destructive-foreground))',
                    },
                  },
                }}
              />
            </AuthProvider>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  )
}