'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  User,
  Farm,
  MapPin,
  Calendar,
  Cloud,
  TrendingUp,
  Leaf,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  BarChart3,
  MessageSquare,
  Camera,
  Sun,
  Droplets,
  Thermometer,
  Wind,
  CheckCircle,
  AlertTriangle,
  Clock,
  Package,
  IndianRupee
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Navigation } from '@/components/navigation'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { cn, formatCurrency } from '@/lib/utils'

type DashboardStat = {
  label: string
  value: string
  change: number
  icon: React.ReactNode
  color: string
}

type QuickAction = {
  title: string
  description: string
  icon: React.ReactNode
  link: string
  color: string
}

type Notification = {
  id: string
  title: string
  description: string
  time: string
  type: 'weather' | 'market' | 'disease' | 'reminder'
  read: boolean
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStat[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isLoading, setIsLoading] = useState(true)
  
  const { user, logout } = useAuth()
  const { toast } = useToast()

  const quickActions: QuickAction[] = [
    {
      title: 'AI Chat Assistant',
      description: 'Get farming advice',
      icon: <MessageSquare className="w-6 h-6" />,
      link: '/chat',
      color: 'bg-gradient-to-br from-green-500 to-emerald-500'
    },
    {
      title: 'Weather Forecast',
      description: 'Check 7-day forecast',
      icon: <Cloud className="w-6 h-6" />,
      link: '/weather',
      color: 'bg-gradient-to-br from-blue-500 to-cyan-500'
    },
    {
      title: 'Market Prices',
      description: 'View current rates',
      icon: <TrendingUp className="w-6 h-6" />,
      link: '/market',
      color: 'bg-gradient-to-br from-orange-500 to-amber-500'
    },
    {
      title: 'Crop Doctor',
      description: 'Detect diseases',
      icon: <Leaf className="w-6 h-6" />,
      link: '/disease',
      color: 'bg-gradient-to-br from-purple-500 to-pink-500'
    },
    {
      title: 'Farming Calendar',
      description: 'Schedule activities',
      icon: <Calendar className="w-6 h-6" />,
      link: '/calendar',
      color: 'bg-gradient-to-br from-indigo-500 to-blue-500'
    },
    {
      title: 'Soil Testing',
      description: 'Check soil health',
      icon: <Farm className="w-6 h-6" />,
      link: '/soil',
      color: 'bg-gradient-to-br from-brown-500 to-yellow-500'
    }
  ]

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const mockStats: DashboardStat[] = [
        {
          label: 'Active Crops',
          value: '3',
          change: 0,
          icon: <Leaf className="w-5 h-5" />,
          color: 'bg-green-100 text-green-600'
        },
        {
          label: 'Pending Tasks',
          value: '7',
          change: -2,
          icon: <Clock className="w-5 h-5" />,
          color: 'bg-blue-100 text-blue-600'
        },
        {
          label: 'Weather Alerts',
          value: '2',
          change: 1,
          icon: <AlertTriangle className="w-5 h-5" />,
          color: 'bg-orange-100 text-orange-600'
        },
        {
          label: 'Market Updates',
          value: '12',
          change: 3,
          icon: <TrendingUp className="w-5 h-5" />,
          color: 'bg-purple-100 text-purple-600'
        }
      ]
      
      const mockNotifications: Notification[] = [
        {
          id: '1',
          title: 'Rain Alert',
          description: 'Heavy rain expected tomorrow. Avoid pesticide spraying.',
          time: '2 hours ago',
          type: 'weather',
          read: false
        },
        {
          id: '2',
          title: 'Tomato Price Spike',
          description: 'Tomato prices increased by 15%. Good time to sell.',
          time: '5 hours ago',
          type: 'market',
          read: false
        },
        {
          id: '3',
          title: 'Irrigation Reminder',
          description: 'Time to water your tomato plants.',
          time: '1 day ago',
          type: 'reminder',
          read: true
        },
        {
          id: '4',
          title: 'Disease Detection',
          description: 'Early blight detected in your crop images.',
          time: '2 days ago',
          type: 'disease',
          read: true
        }
      ]
      
      setStats(mockStats)
      setNotifications(mockNotifications)
      
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load dashboard data',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    toast({
      title: 'Logged out',
      description: 'You have been successfully logged out'
    })
  }

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'weather': return <Cloud className="w-4 h-4" />
      case 'market': return <TrendingUp className="w-4 h-4" />
      case 'disease': return <Leaf className="w-4 h-4" />
      case 'reminder': return <Bell className="w-4 h-4" />
      default: return <Bell className="w-4 h-4" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'weather': return 'bg-blue-100 text-blue-600'
      case 'market': return 'bg-green-100 text-green-600'
      case 'disease': return 'bg-red-100 text-red-600'
      case 'reminder': return 'bg-yellow-100 text-yellow-600'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-agricultural-green-50 to-white">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="h-64 bg-gray-200 rounded-2xl"></div>
              <div className="h-64 bg-gray-200 rounded-2xl"></div>
              <div className="h-64 bg-gray-200 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-agricultural-green-50 to-white">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.fullName?.split(' ')[0] || 'Farmer'}! 👋
            </h1>
            <div className="flex items-center gap-4 text-gray-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{user?.village}, {user?.district}</span>
              </div>
              <div className="flex items-center gap-2">
                <Farm className="w-4 h-4" />
                <span>{user?.farmSize} acres • {user?.soilType} soil</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </Button>
            <Button variant="outline" className="gap-2" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                      <div className={cn(
                        "text-xs mt-1",
                        stat.change > 0 ? 'text-green-600' : 
                        stat.change < 0 ? 'text-red-600' : 'text-gray-600'
                      )}>
                        {stat.change > 0 ? '+' : ''}{stat.change} from last week
                      </div>
                    </div>
                    <div className={cn("w-12 h-12 rounded-full flex items-center justify-center", stat.color)}>
                      {stat.icon}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {quickActions.map((action, index) => (
                    <motion.div
                      key={action.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link href={action.link}>
                        <Card className="card-hover h-full">
                          <CardContent className="p-6">
                            <div className="flex flex-col items-center text-center">
                              <div className={cn(
                                "w-14 h-14 rounded-xl flex items-center justify-center mb-4",
                                action.color
                              )}>
                                <div className="text-white">
                                  {action.icon}
                                </div>
                              </div>
                              <h3 className="font-semibold mb-2">{action.title}</h3>
                              <p className="text-sm text-gray-600">{action.description}</p>
                              <ChevronRight className="w-5 h-5 text-gray-400 mt-3" />
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Weather Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cloud className="w-5 h-5" />
                  Today's Weather
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <div className="text-3xl font-bold">28°C</div>
                        <div className="text-gray-600">Partly Cloudy</div>
                      </div>
                      <div className="text-4xl">⛅</div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Thermometer className="w-4 h-4 text-gray-500" />
                          <span className="text-sm">Feels Like</span>
                        </div>
                        <span className="font-medium">30°C</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Droplets className="w-4 h-4 text-gray-500" />
                          <span className="text-sm">Humidity</span>
                        </div>
                        <span className="font-medium">65%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Wind className="w-4 h-4 text-gray-500" />
                          <span className="text-sm">Wind</span>
                        </div>
                        <span className="font-medium">12 km/h</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Sun className="w-4 h-4 text-gray-500" />
                          <span className="text-sm">UV Index</span>
                        </div>
                        <span className="font-medium">7 (High)</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-4">Crop Advisory</h4>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3 p-4 bg-green-50 rounded-xl">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Good for Irrigation</div>
                          <div className="text-sm text-gray-600">Water your crops in the morning</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-4 bg-yellow-50 rounded-xl">
                        <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Watch for Pests</div>
                          <div className="text-sm text-gray-600">Warm weather increases pest activity</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
                        <Cloud className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Rain Expected</div>
                          <div className="text-sm text-gray-600">80% chance tomorrow - plan accordingly</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notifications
                  {notifications.filter(n => !n.read).length > 0 && (
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={cn(
                        "p-3 rounded-lg border cursor-pointer hover:bg-gray-50",
                        !notification.read && "bg-blue-50 border-blue-200"
                      )}
                      onClick={() => markNotificationAsRead(notification.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center",
                          getNotificationColor(notification.type)
                        )}>
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{notification.title}</div>
                          <div className="text-sm text-gray-600">{notification.description}</div>
                          <div className="text-xs text-gray-500 mt-1">{notification.time}</div>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {notifications.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p>No notifications</p>
                      <p className="text-sm">You're all caught up!</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Market Snapshot */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <IndianRupee className="w-5 h-5" />
                  Market Snapshot
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">🍅</div>
                      <div>
                        <div className="font-medium">Tomato</div>
                        <div className="text-sm text-gray-600">Yeshwanthpur Market</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{formatCurrency(2000)}</div>
                      <div className="text-sm text-green-600">+10%</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">🌾</div>
                      <div>
                        <div className="font-medium">Rice</div>
                        <div className="text-sm text-gray-600">K.R. Market</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{formatCurrency(2750)}</div>
                      <div className="text-sm text-red-600">-1.8%</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">🥔</div>
                      <div>
                        <div className="font-medium">Potato</div>
                        <div className="text-sm text-gray-600">Mysore Mandi</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{formatCurrency(1350)}</div>
                      <div className="text-sm text-gray-600">0%</div>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full gap-2" asChild>
                    <Link href="/market">
                      View All Prices
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Farm Profile */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Your Farm Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-agricultural flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">{user?.fullName}</div>
                      <div className="text-sm text-gray-600">Farmer since 2023</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Farm Size</span>
                      <span className="font-medium">{user?.farmSize} acres</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Soil Type</span>
                      <span className="font-medium capitalize">{user?.soilType}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Primary Crop</span>
                      <span className="font-medium capitalize">{user?.primaryCrop || 'Not set'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Location</span>
                      <span className="font-medium text-right">{user?.village}, {user?.district}</span>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full gap-2">
                    <Settings className="w-4 h-4" />
                    Edit Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}