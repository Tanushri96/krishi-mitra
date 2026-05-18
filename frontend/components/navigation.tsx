'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Menu, 
  X, 
  Leaf, 
  User, 
  LogIn, 
  UserPlus,
  Globe,
  Mic,
  CloudSun,
  ShoppingCart,
  Calendar
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, isLoading } = useAuth()

  const navItems = [
    { name: 'AI Chat', href: '/chat', icon: <Mic className="w-4 h-4" /> },
    { name: 'Weather', href: '/weather', icon: <CloudSun className="w-4 h-4" /> },
    { name: 'Market', href: '/market', icon: <ShoppingCart className="w-4 h-4" /> },
    { name: 'Calendar', href: '/calendar', icon: <Calendar className="w-4 h-4" /> },
    { name: 'Crop Doctor', href: '/disease', icon: <Leaf className="w-4 h-4" /> },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-agricultural flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <motion.div
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-agricultural-sun-500"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">KrishiMitra</h1>
              <p className="text-xs text-muted-foreground">Farmer Advisory Copilot</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-agricultural-green-600 transition-colors"
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" className="gap-2">
                <Globe className="w-4 h-4" />
                English
              </Button>
              
              {isLoading ? (
                <div className="w-20 h-9 bg-gray-200 animate-pulse rounded-md" />
              ) : user ? (
                <Link href="/dashboard">
                  <Button className="gap-2">
                    <User className="w-4 h-4" />
                    Dashboard
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/login">
                    <Button variant="outline" className="gap-2">
                      <LogIn className="w-4 h-4" />
                      Login
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button className="gap-2 bg-gradient-agricultural">
                      <UserPlus className="w-4 h-4" />
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden py-4 border-t"
          >
            <div className="space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.icon}
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
              
              <div className="pt-4 border-t space-y-3">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Globe className="w-4 h-4" />
                  English
                </Button>
                
                {isLoading ? (
                  <div className="w-full h-10 bg-gray-200 animate-pulse rounded-md" />
                ) : user ? (
                  <Link href="/dashboard" className="block" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full justify-start gap-2">
                      <User className="w-4 h-4" />
                      Dashboard
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link href="/login" className="block" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <LogIn className="w-4 h-4" />
                        Login
                      </Button>
                    </Link>
                    <Link href="/register" className="block" onClick={() => setIsMenuOpen(false)}>
                      <Button className="w-full justify-start gap-2 bg-gradient-agricultural">
                        <UserPlus className="w-4 h-4" />
                        Sign Up
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}