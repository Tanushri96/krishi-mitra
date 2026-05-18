'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar as CalendarIcon,
  CheckCircle,
  Clock,
  AlertCircle,
  Sprout,
  Droplets,
  Thermometer,
  Wind,
  Sun,
  Moon,
  Filter,
  Download,
  Share2,
  Bell,
  Plus,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  CloudRain,
  Shield
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Navigation } from '@/components/navigation'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'

type FarmingActivity = {
  id: string
  type: 'sowing' | 'watering' | 'fertilizing' | 'pest_control' | 'harvesting' | 'pruning'
  crop: string
  title: string
  description: string
  date: string
  time: string
  status: 'pending' | 'completed' | 'missed'
  priority: 'low' | 'medium' | 'high'
  reminders: string[]
  notes: string[]
}

type WeatherImpact = {
  activity: string
  impact: 'positive' | 'negative' | 'neutral'
  advice: string
}

export default function CalendarPage() {
  const [activities, setActivities] = useState<FarmingActivity[]>([])
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [view, setView] = useState<'month' | 'week' | 'day'>('month')
  const [selectedActivity, setSelectedActivity] = useState<FarmingActivity | null>(null)
  const [weatherImpacts, setWeatherImpacts] = useState<WeatherImpact[]>([])
  
  const { user } = useAuth()
  const { toast } = useToast()

  const activityTypes = {
    sowing: { icon: <Sprout className="w-5 h-5" />, color: 'bg-green-100 text-green-800' },
    watering: { icon: <Droplets className="w-5 h-5" />, color: 'bg-blue-100 text-blue-800' },
    fertilizing: { icon: <Thermometer className="w-5 h-5" />, color: 'bg-orange-100 text-orange-800' },
    pest_control: { icon: <Shield className="w-5 h-5" />, color: 'bg-red-100 text-red-800' },
    harvesting: { icon: <Sun className="w-5 h-5" />, color: 'bg-yellow-100 text-yellow-800' },
    pruning: { icon: <Wind className="w-5 h-5" />, color: 'bg-purple-100 text-purple-800' }
  }

  const priorityColors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800'
  }

  const statusColors = {
    pending: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    missed: 'bg-red-100 text-red-800'
  }

  useEffect(() => {
    loadActivities()
    loadWeatherImpacts()
  }, [])

  const loadActivities = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const mockActivities: FarmingActivity[] = [
        {
          id: '1',
          type: 'watering',
          crop: 'Tomato',
          title: 'Morning Irrigation',
          description: 'Water tomato plants in the morning. Avoid overhead watering to prevent fungal diseases.',
          date: '2024-01-19',
          time: '06:00 AM',
          status: 'pending',
          priority: 'high',
          reminders: ['1 hour before', '30 minutes before'],
          notes: ['Check soil moisture before watering', 'Use drip irrigation if available']
        },
        {
          id: '2',
          type: 'pest_control',
          crop: 'Tomato',
          title: 'Neem Oil Spray',
          description: 'Apply neem oil spray for pest control. Mix 2% solution with water.',
          date: '2024-01-20',
          time: '04:00 PM',
          status: 'pending',
          priority: 'medium',
          reminders: ['1 day before', '2 hours before'],
          notes: ['Avoid spraying during hot afternoon', 'Test on small area first']
        },
        {
          id: '3',
          type: 'fertilizing',
          crop: 'Rice',
          title: 'Top Dressing Fertilizer',
          description: 'Apply second top dressing of urea fertilizer to rice crop.',
          date: '2024-01-21',
          time: '08:00 AM',
          status: 'pending',
          priority: 'high',
          reminders: ['2 days before', '1 day before'],
          notes: ['Apply before irrigation', 'Use recommended dosage']
        },
        {
          id: '4',
          type: 'harvesting',
          crop: 'Vegetables',
          title: 'Harvest Leafy Vegetables',
          description: 'Harvest spinach and coriander leaves in the morning for best quality.',
          date: '2024-01-22',
          time: '07:00 AM',
          status: 'pending',
          priority: 'medium',
          reminders: ['1 day before', 'Morning of'],
          notes: ['Harvest before sun gets hot', 'Keep harvested produce in shade']
        },
        {
          id: '5',
          type: 'sowing',
          crop: 'Maize',
          title: 'Sow Maize Seeds',
          description: 'Sow maize seeds in prepared beds. Maintain proper spacing.',
          date: '2024-01-25',
          time: '09:00 AM',
          status: 'pending',
          priority: 'high',
          reminders: ['3 days before', '1 day before'],
          notes: ['Test seed germination rate', 'Treat seeds with fungicide']
        },
        {
          id: '6',
          type: 'watering',
          crop: 'All Crops',
          title: 'Evening Irrigation',
          description: 'Evening watering for all crops. Check soil moisture levels.',
          date: '2024-01-19',
          time: '05:00 PM',
          status: 'completed',
          priority: 'medium',
          reminders: [],
          notes: ['Completed on time', 'Soil moisture adequate']
        }
      ]
      
      setActivities(mockActivities)
      
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load activities',
        variant: 'destructive'
      })
    }
  }

  const loadWeatherImpacts = async () => {
    try {
      const mockImpacts: WeatherImpact[] = [
        {
          activity: 'Neem Oil Spray',
          impact: 'negative',
          advice: 'Rain forecast tomorrow. Postpone spraying to avoid wash-off.'
        },
        {
          activity: 'Morning Irrigation',
          impact: 'positive',
          advice: 'Clear weather expected. Good conditions for watering.'
        },
        {
          activity: 'Harvesting',
          impact: 'positive',
          advice: 'Dry weather forecast. Ideal for harvesting leafy vegetables.'
        }
      ]
      
      setWeatherImpacts(mockImpacts)
      
    } catch (error) {
      // Handle error
    }
  }

  const handleMarkComplete = (id: string) => {
    setActivities(prev => prev.map(activity =>
      activity.id === id ? { ...activity, status: 'completed' } : activity
    ))
    
    toast({
      title: 'Activity Completed',
      description: 'Marked as completed successfully'
    })
  }

  const handleAddActivity = () => {
    toast({
      title: 'Add Activity',
      description: 'Activity creation will be available soon'
    })
  }

  const handleSetReminder = (activity: FarmingActivity) => {
    toast({
      title: 'Reminder Set',
      description: `Reminders set for ${activity.title}`
    })
  }

  const handleShareCalendar = () => {
    navigator.clipboard.writeText('My Farming Calendar - KrishiMitra')
    toast({
      title: 'Copied',
      description: 'Calendar information copied to clipboard'
    })
  }

  const getActivitiesForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0]
    return activities.filter(activity => activity.date === dateStr)
  }

  const getUpcomingActivities = () => {
    const today = new Date().toISOString().split('T')[0]
    return activities
      .filter(activity => activity.date >= today && activity.status === 'pending')
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 5)
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getActivityCounts = () => {
    const pending = activities.filter(a => a.status === 'pending').length
    const completed = activities.filter(a => a.status === 'completed').length
    const today = new Date().toISOString().split('T')[0]
    const todayActivities = activities.filter(a => a.date === today).length
    
    return { pending, completed, today: todayActivities }
  }

  const counts = getActivityCounts()
  const upcomingActivities = getUpcomingActivities()
  const todayActivities = getActivitiesForDate(new Date())

  return (
    <div className="min-h-screen bg-gradient-to-b from-agricultural-green-50 to-white">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Farming Calendar</h1>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{user?.village || 'Your Farm'}, {user?.district || 'Location'}</span>
              <span className="text-sm text-gray-500">• {formatDate(new Date())}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2" onClick={handleShareCalendar}>
              <Share2 className="w-4 h-4" />
              Share
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
            <Button className="gap-2 bg-gradient-agricultural" onClick={handleAddActivity}>
              <Plus className="w-4 h-4" />
              Add Activity
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold">{counts.pending}</div>
                  <div className="text-sm text-gray-600">Pending Activities</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold">{counts.completed}</div>
                  <div className="text-sm text-gray-600">Completed</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold">{counts.today}</div>
                  <div className="text-sm text-gray-600">Today's Activities</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <CalendarIcon className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Calendar View */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5" />
                    January 2024
                  </CardTitle>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="icon">
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" onClick={() => setSelectedDate(new Date())}>
                        Today
                      </Button>
                      <Button variant="outline" size="icon">
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="flex border rounded-lg">
                      <Button
                        variant={view === 'month' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setView('month')}
                        className={cn(
                          "rounded-none rounded-l-lg",
                          view === 'month' && "bg-gradient-agricultural"
                        )}
                      >
                        Month
                      </Button>
                      <Button
                        variant={view === 'week' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setView('week')}
                        className={cn(
                          "rounded-none",
                          view === 'week' && "bg-gradient-agricultural"
                        )}
                      >
                        Week
                      </Button>
                      <Button
                        variant={view === 'day' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setView('day')}
                        className={cn(
                          "rounded-none rounded-r-lg",
                          view === 'day' && "bg-gradient-agricultural"
                        )}
                      >
                        Day
                      </Button>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Month View */}
                {view === 'month' && (
                  <div className="space-y-6">
                    {/* Weekday headers */}
                    <div className="grid grid-cols-7 gap-2">
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="text-center font-medium text-gray-600 py-2">
                          {day}
                        </div>
                      ))}
                    </div>
                    
                    {/* Calendar grid */}
                    <div className="grid grid-cols-7 gap-2">
                      {Array.from({ length: 35 }).map((_, index) => {
                        const date = new Date(2024, 0, index - 2) // January 2024
                        const dateStr = date.toISOString().split('T')[0]
                        const dayActivities = activities.filter(a => a.date === dateStr)
                        const isToday = dateStr === new Date().toISOString().split('T')[0]
                        
                        return (
                          <div
                            key={index}
                            className={cn(
                              "min-h-32 p-2 border rounded-lg",
                              isToday ? "bg-agricultural-green-50 border-agricultural-green-200" : "bg-white"
                            )}
                          >
                            <div className="flex justify-between items-center mb-2">
                              <span className={cn(
                                "font-medium",
                                isToday && "text-agricultural-green-600"
                              )}>
                                {date.getDate()}
                              </span>
                              {dayActivities.length > 0 && (
                                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                                  {dayActivities.length}
                                </span>
                              )}
                            </div>
                            
                            <div className="space-y-1">
                              {dayActivities.slice(0, 2).map(activity => (
                                <div
                                  key={activity.id}
                                  className={cn(
                                    "text-xs p-1 rounded truncate cursor-pointer",
                                    activityTypes[activity.type].color
                                  )}
                                  onClick={() => setSelectedActivity(activity)}
                                >
                                  {activity.time} {activity.crop}
                                </div>
                              ))}
                              {dayActivities.length > 2 && (
                                <div className="text-xs text-gray-500 text-center">
                                  +{dayActivities.length - 2} more
                                </div>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
                
                {/* Today's Activities */}
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-4">Today's Activities</h3>
                  <div className="space-y-4">
                    {todayActivities.length > 0 ? (
                      todayActivities.map(activity => (
                        <motion.div
                          key={activity.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-start gap-4 p-4 border rounded-xl hover:bg-gray-50"
                        >
                          <div className={cn(
                            "w-12 h-12 rounded-lg flex items-center justify-center",
                            activityTypes[activity.type].color
                          )}>
                            {activityTypes[activity.type].icon}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-semibold">{activity.title}</h4>
                                <p className="text-sm text-gray-600">{activity.crop} • {activity.time}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={cn(
                                  "px-2 py-1 rounded text-xs",
                                  priorityColors[activity.priority]
                                )}>
                                  {activity.priority}
                                </span>
                                <span className={cn(
                                  "px-2 py-1 rounded text-xs",
                                  statusColors[activity.status]
                                )}>
                                  {activity.status}
                                </span>
                              </div>
                            </div>
                            
                            <p className="text-sm mt-2">{activity.description}</p>
                            
                            <div className="flex items-center gap-4 mt-3">
                              <Button
                                size="sm"
                                className="gap-2"
                                onClick={() => handleSetReminder(activity)}
                              >
                                <Bell className="w-3 h-3" />
                                Reminder
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="gap-2"
                                onClick={() => handleMarkComplete(activity.id)}
                                disabled={activity.status === 'completed'}
                              >
                                <CheckCircle className="w-3 h-3" />
                                Mark Complete
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Edit className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <CalendarIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                        <p>No activities scheduled for today</p>
                        <p className="text-sm mt-1">Add activities to your farming calendar</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Activities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Upcoming
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingActivities.map(activity => (
                    <div
                      key={activity.id}
                      className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => setSelectedActivity(activity)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center",
                          activityTypes[activity.type].color
                        )}>
                          {activityTypes[activity.type].icon}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{activity.title}</div>
                          <div className="text-sm text-gray-600">
                            {activity.date} • {activity.time}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {upcomingActivities.length === 0 && (
                    <div className="text-center py-4 text-gray-500">
                      <p className="text-sm">No upcoming activities</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Weather Impacts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CloudRain className="w-5 h-5" />
                  Weather Impacts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weatherImpacts.map((impact, index) => (
                    <div
                      key={index}
                      className={cn(
                        "p-3 rounded-lg border",
                        impact.impact === 'positive' ? 'bg-green-50 border-green-200' :
                        impact.impact === 'negative' ? 'bg-red-50 border-red-200' :
                        'bg-gray-50 border-gray-200'
                      )}
                    >
                      <div className="flex items-start gap-2">
                        {impact.impact === 'positive' ? (
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                        ) : impact.impact === 'negative' ? (
                          <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-gray-600 mt-0.5" />
                        )}
                        <div>
                          <div className="font-medium text-sm">{impact.activity}</div>
                          <div className="text-sm mt-1">{impact.advice}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Activity Types Legend */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Activity Types
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(activityTypes).map(([type, config]) => (
                    <div key={type} className="flex items-center gap-3">
                      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", config.color)}>
                        {config.icon}
                      </div>
                      <div className="capitalize">{type.replace('_', ' ')}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Selected Activity Details Modal */}
        {selectedActivity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedActivity(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-14 h-14 rounded-xl flex items-center justify-center",
                      activityTypes[selectedActivity.type].color
                    )}>
                      {activityTypes[selectedActivity.type].icon}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{selectedActivity.title}</h2>
                      <p className="text-gray-600">{selectedActivity.crop} • {selectedActivity.date} {selectedActivity.time}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedActivity(null)}
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Description</h3>
                    <p className="text-gray-700">{selectedActivity.description}</p>
                    
                    <h3 className="font-semibold mt-6 mb-3">Notes</h3>
                    <div className="space-y-2">
                      {selectedActivity.notes.map((note, index) => (
                        <div key={index} className="flex items-start gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2"></div>
                          <span>{note}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Details</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status</span>
                        <span className={cn(
                          "px-2 py-1 rounded text-sm",
                          statusColors[selectedActivity.status]
                        )}>
                          {selectedActivity.status}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Priority</span>
                        <span className={cn(
                          "px-2 py-1 rounded text-sm",
                          priorityColors[selectedActivity.priority]
                        )}>
                          {selectedActivity.priority}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Activity Type</span>
                        <span className="capitalize">{selectedActivity.type.replace('_', ' ')}</span>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2">Reminders</h4>
                        <div className="space-y-2">
                          {selectedActivity.reminders.map((reminder, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm">
                              <Bell className="w-3 h-3 text-gray-500" />
                              <span>{reminder}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 flex gap-3">
                      <Button
                        className="flex-1 gap-2"
                        onClick={() => handleMarkComplete(selectedActivity.id)}
                        disabled={selectedActivity.status === 'completed'}
                      >
                        <CheckCircle className="w-4 h-4" />
                        Mark Complete
                      </Button>
                      <Button variant="outline" className="flex-1 gap-2">
                        <Edit className="w-4 h-4" />
                        Edit
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}