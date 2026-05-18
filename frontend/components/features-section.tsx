'use client'

import { motion } from 'framer-motion'
import { 
  Brain, 
  Cloud, 
  Camera, 
  BarChart3, 
  CalendarDays,
  Volume2,
  Globe,
  Shield
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: <Brain className="w-8 h-8" />,
    title: "AI Chat Copilot",
    description: "Conversational AI assistant that answers agricultural queries in simple language with multilingual support.",
    color: "from-agricultural-green-500 to-emerald-500",
  },
  {
    icon: <Cloud className="w-8 h-8" />,
    title: "Weather Intelligence",
    description: "Live weather forecasts, rain alerts, and crop-specific recommendations based on weather conditions.",
    color: "from-agricultural-sky-500 to-blue-500",
  },
  {
    icon: <Camera className="w-8 h-8" />,
    title: "Disease Detection",
    description: "Upload crop images for AI-powered disease identification with treatment and prevention suggestions.",
    color: "from-agricultural-earth-500 to-amber-500",
  },
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: "Market Dashboard",
    description: "Real-time mandi prices, historical trends, and sell/hold recommendations for maximum profit.",
    color: "from-agricultural-sun-500 to-orange-500",
  },
  {
    icon: <CalendarDays className="w-8 h-8" />,
    title: "Farming Calendar",
    description: "Personalized reminders for sowing, watering, fertilizing, pest control, and harvesting.",
    color: "from-purple-500 to-violet-500",
  },
  {
    icon: <Volume2 className="w-8 h-8" />,
    title: "Voice Assistant",
    description: "Speech-to-text and text-to-speech support for low-literacy farmers in multiple languages.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Crop Recommendations",
    description: "AI suggests best crops based on soil type, season, region, and water availability.",
    color: "from-cyan-500 to-teal-500",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Organic Solutions",
    description: "Natural and organic treatment options for pests and diseases with step-by-step guidance.",
    color: "from-lime-500 to-green-500",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything a Farmer Needs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive agricultural tools powered by AI to help you make better farming decisions
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="h-full card-hover border-0 shadow-agricultural overflow-hidden group">
                <div className={`h-2 bg-gradient-to-r ${feature.color}`} />
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${feature.color} bg-opacity-10`}>
                      <div className={`text-gradient bg-gradient-to-r ${feature.color}`}>
                        {feature.icon}
                      </div>
                    </div>
                  </div>
                  <CardTitle className="mt-4">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-gray-500">
                    <span className="inline-flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-agricultural-green-500" />
                      AI-powered
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 p-6 bg-gradient-to-r from-agricultural-green-50 to-agricultural-sky-50 rounded-2xl">
            <div className="text-left">
              <h3 className="text-xl font-bold mb-2">All Features Included</h3>
              <p className="text-gray-600">
                No hidden costs. Get access to all AI tools with your free account.
              </p>
            </div>
            <button className="px-6 py-3 bg-gradient-agricultural text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
              Start Free Trial
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}