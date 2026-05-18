'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { 
  Mic, 
  CloudSun, 
  Leaf, 
  TrendingUp, 
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react'
import Link from 'next/link'

export function HeroSection() {
  const features = [
    { icon: <Mic className="w-5 h-5" />, text: 'AI Chat Assistant' },
    { icon: <CloudSun className="w-5 h-5" />, text: 'Live Weather' },
    { icon: <Leaf className="w-5 h-5" />, text: 'Disease Detection' },
    { icon: <TrendingUp className="w-5 h-5" />, text: 'Market Prices' },
    { icon: <Calendar className="w-5 h-5" />, text: 'Farming Calendar' },
  ]

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-agricultural-green-100 text-agricultural-green-800 mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">AI-Powered Agriculture</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Your Intelligent
              <span className="block text-gradient">Farmer Advisory Copilot</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Get personalized agricultural advice, weather forecasts, market prices, 
              and disease detection—all in one platform. Empowering farmers with AI technology.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border"
                >
                  <div className="text-agricultural-green-600">
                    {feature.icon}
                  </div>
                  <span className="text-sm font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/register">
                <Button size="lg" className="gap-2 bg-gradient-agricultural">
                  Get Started Free
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/chat">
                <Button size="lg" variant="outline" className="gap-2">
                  <Mic className="w-4 h-4" />
                  Try AI Chat
                </Button>
              </Link>
            </div>
            
            <div className="mt-8 flex items-center gap-4 text-sm text-gray-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white bg-gray-200"
                  />
                ))}
              </div>
              <span>Join 10,000+ farmers using KrishiMitra</span>
            </div>
          </motion.div>
          
          {/* Right Content - Hero Image/Animation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-agricultural-lg">
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-agricultural opacity-10" />
              
              {/* Animated elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-64">
                  {/* Central circle */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-agricultural opacity-20"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  
                  {/* Orbiting elements */}
                  {[
                    { icon: <Mic className="w-8 h-8" />, color: 'bg-agricultural-green-500' },
                    { icon: <CloudSun className="w-8 h-8" />, color: 'bg-agricultural-sky-500' },
                    { icon: <Leaf className="w-8 h-8" />, color: 'bg-agricultural-earth-500' },
                    { icon: <TrendingUp className="w-8 h-8" />, color: 'bg-agricultural-sun-500' },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className={`absolute w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center text-white shadow-lg`}
                      style={{
                        top: `${50 + 40 * Math.sin((index * Math.PI) / 2)}%`,
                        left: `${50 + 40 * Math.cos((index * Math.PI) / 2)}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      animate={{
                        rotate: 360,
                      }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      {item.icon}
                    </motion.div>
                  ))}
                  
                  {/* Center content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-white shadow-xl flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gradient">AI</div>
                        <div className="text-sm text-gray-600">Copilot</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating chat bubbles */}
              <motion.div
                className="absolute top-8 left-8 w-48 p-4 bg-white rounded-2xl shadow-lg"
                initial={{ y: 0 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="text-sm font-medium text-gray-900">
                  What fertilizer for tomatoes?
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  AI response: Use NPK 10:26:26...
                </div>
              </motion.div>
              
              <motion.div
                className="absolute bottom-8 right-8 w-48 p-4 bg-white rounded-2xl shadow-lg"
                initial={{ y: 0 }}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                <div className="text-sm font-medium text-gray-900">
                  Rain forecast: 80% tomorrow
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Avoid pesticide spraying today
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}