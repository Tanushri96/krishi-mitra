'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Cloud,
  CloudRain,
  Sun,
  Thermometer,
  Droplets,
  Wind,
  Navigation,
  Calendar,
  AlertTriangle,
  CloudSun,
  Umbrella,
  ThermometerSun,
  CloudLightning,
  Sunrise,
  Sunset,
  MapPin,
  RefreshCw,
  Download,
  Share2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Navigation as Nav } from '@/components/navigation'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'

type WeatherData = {
  location: string
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  windDirection: number
  condition: string
  description: string
  icon: string
  sunrise: string
  sunset: string
  uvIndex: number
  pressure: number
  visibility: number
}

type ForecastDay = {
  date: string
  day: string
  tempMin: number
  tempMax: number
  condition: string
  rainfall: number
  humidity: number
  windSpeed: number
  icon: string
}

type WeatherAlert = {
  type: string
  severity: 'low' | 'medium' | 'high'
  title: string
  description: string
  time: string
  actions: string[]
}

export default function WeatherPage() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<ForecastDay[]>([])
  const [alerts, setAlerts] = useState<WeatherAlert[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedDay, setSelectedDay] = useState(0)
  const [unit, setUnit] = useState<'celsius' | 'fahrenheit'>('celsius')
  
  const { user } = useAuth()
  const { toast } = useToast()

  const conditionIcons: Record<string, React.ReactNode> = {
    'Clear': <Sun className="w-8 h-8 text-yellow-500" />,
    'Clouds': <Cloud className="w-8 h-8 text-gray-500" />,
    'Rain': <CloudRain className="w-8 h-8 text-blue-500" />,
    'Thunderstorm': <CloudLightning className="w-8 h-8 text-purple-500" />,
    'Drizzle': <CloudRain className="w-8 h-8 text-blue-400" />,
    'Snow': <Cloud className="w-8 h-8 text-blue-200" />,
    'Mist': <Cloud className="w-8 h-8 text-gray-400" />,
    'Fog': <Cloud className="w-8 h-8 text-gray-300" />,
  }

  const severityColors = {
    low: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    medium: 'bg-orange-100 text-orange-800 border-orange-200',
    high: 'bg-red-100 text-red-800 border-red-200'
  }

  useEffect(() => {
    loadWeatherData()
  }, [])

  const loadWeatherData = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // Mock weather data
      const mockWeather: WeatherData = {
        location: `${user?.village || 'Malleshwaram'}, ${user?.district || 'Bangalore Urban'}`,
        temperature: 28.5,
        feelsLike: 30.2,
        humidity: 65,
        windSpeed: 12.5,
        windDirection: 180,
        condition: 'Clouds',
        description: 'partly cloudy',
        icon: '04d',
        sunrise: '06:15 AM',
        sunset: '06:45 PM',
        uvIndex: 7,
        pressure: 1013,
        visibility: 10
      }
      
      const mockForecast: ForecastDay[] = [
        { date: '2024-01-19', day: 'Today', tempMin: 22, tempMax: 30, condition: 'Rain', rainfall: 15, humidity: 75, windSpeed: 15, icon: '10d' },
        { date: '2024-01-20', day: 'Sat', tempMin: 21, tempMax: 29, condition: 'Clouds', rainfall: 5, humidity: 70, windSpeed: 12, icon: '04d' },
        { date: '2024-01-21', day: 'Sun', tempMin: 20, tempMax: 28, condition: 'Clear', rainfall: 0, humidity: 65, windSpeed: 10, icon: '01d' },
        { date: '2024-01-22', day: 'Mon', tempMin: 21, tempMax: 29, condition: 'Clouds', rainfall: 2, humidity: 68, windSpeed: 11, icon: '04d' },
        { date: '2024-01-23', day: 'Tue', tempMin: 22, tempMax: 30, condition: 'Clear', rainfall: 0, humidity: 62, windSpeed: 9, icon: '01d' },
        { date: '2024-01-24', day: 'Wed', tempMin: 23, tempMax: 31, condition: 'Clear', rainfall: 0, humidity: 60, windSpeed: 8, icon: '01d' },
        { date: '2024-01-25', day: 'Thu', tempMin: 22, tempMax: 30, condition: 'Rain', rainfall: 8, humidity: 72, windSpeed: 14, icon: '10d' },
      ]
      
      const mockAlerts: WeatherAlert[] = [
        {
          type: 'rain',
          severity: 'medium',
          title: 'Rain Alert',
          description: 'Heavy rainfall expected tomorrow (15-20mm). Avoid pesticide spraying today.',
          time: 'Tomorrow, 2:00 PM - 6:00 PM',
          actions: ['Avoid pesticide application', 'Check drainage systems', 'Harvest ripe crops if possible']
        },
        {
          type: 'wind',
          severity: 'low',
          title: 'Wind Advisory',
          description: 'Moderate winds (15-20 km/h) expected for next 2 days.',
          time: 'Next 48 hours',
          actions: ['Secure farm structures', 'Check for fallen branches']
        }
      ]
      
      setWeather(mockWeather)
      setForecast(mockForecast)
      setAlerts(mockAlerts)
      
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load weather data',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getTemperature = (temp: number) => {
    if (unit === 'fahrenheit') {
      return Math.round((temp * 9/5) + 32)
    }
    return Math.round(temp)
  }

  const getTemperatureUnit = () => {
    return unit === 'celsius' ? '°C' : '°F'
  }

  const getWindDirection = (degrees: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
    const index = Math.round(degrees / 45) % 8
    return directions[index]
  }

  const getCropAdvisory = () => {
    if (!weather) return []
    
    const advisories = []
    
    if (weather.condition.includes('Rain') || forecast[0]?.rainfall > 10) {
      advisories.push({
        icon: <Umbrella className="w-5 h-5" />,
        text: 'Avoid pesticide spraying due to expected rain',
        severity: 'high'
      })
    }
    
    if (weather.temperature > 32) {
      advisories.push({
        icon: <ThermometerSun className="w-5 h-5" />,
        text: 'High temperature - Increase irrigation frequency',
        severity: 'medium'
      })
    }
    
    if (weather.humidity > 75) {
      advisories.push({
        icon: <Droplets className="w-5 h-5" />,
        text: 'High humidity - Watch for fungal diseases',
        severity: 'medium'
      })
    }
    
    if (weather.windSpeed > 15) {
      advisories.push({
        icon: <Wind className="w-5 h-5" />,
        text: 'Strong winds - Secure farm structures',
        severity: 'low'
      })
    }
    
    return advisories
  }

  const handleRefresh = () => {
    loadWeatherData()
    toast({
      title: 'Refreshing',
      description: 'Updating weather data...'
    })
  }

  const handleShare = () => {
    navigator.clipboard.writeText(`Weather in ${weather?.location}: ${weather?.temperature}°C, ${weather?.condition}`)
    toast({
      title: 'Copied',
      description: 'Weather information copied to clipboard'
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-agricultural-sky-50 to-white">
        <Nav />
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
    <div className="min-h-screen bg-gradient-to-b from-agricultural-sky-50 to-white">
      <Nav />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Weather Intelligence</h1>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{weather?.location}</span>
              <span className="text-sm text-gray-500">• Updated just now</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setUnit(unit === 'celsius' ? 'fahrenheit' : 'celsius')}
            >
              {getTemperatureUnit()}
            </Button>
            <Button variant="outline" size="icon" onClick={handleRefresh}>
              <RefreshCw className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleShare}>
              <Share2 className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Current Weather */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                    {conditionIcons[weather?.condition || 'Clear']}
                    <div>
                      <div className="text-5xl font-bold">
                        {getTemperature(weather?.temperature || 0)}{getTemperatureUnit()}
                      </div>
                      <div className="text-lg capitalize">{weather?.description}</div>
                    </div>
                  </div>
                  <div className="text-gray-600">
                    Feels like {getTemperature(weather?.feelsLike || 0)}{getTemperatureUnit()}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                      <Thermometer className="w-4 h-4" />
                      <span className="text-sm">High/Low</span>
                    </div>
                    <div className="font-semibold">
                      {getTemperature(forecast[0]?.tempMax || 0)}/{getTemperature(forecast[0]?.tempMin || 0)}°
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                      <Droplets className="w-4 h-4" />
                      <span className="text-sm">Humidity</span>
                    </div>
                    <div className="font-semibold">{weather?.humidity}%</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                      <Wind className="w-4 h-4" />
                      <span className="text-sm">Wind</span>
                    </div>
                    <div className="font-semibold">
                      {weather?.windSpeed} km/h {getWindDirection(weather?.windDirection || 0)}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                      <Sunrise className="w-4 h-4" />
                      <span className="text-sm">Sunrise</span>
                    </div>
                    <div className="font-semibold">{weather?.sunrise}</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                      <Sunset className="w-4 h-4" />
                      <span className="text-sm">Sunset</span>
                    </div>
                    <div className="font-semibold">{weather?.sunset}</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                      <Navigation className="w-4 h-4" />
                      <span className="text-sm">Pressure</span>
                    </div>
                    <div className="font-semibold">{weather?.pressure} hPa</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Crop Advisories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {getCropAdvisory().map((advisory, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={cn(
                      "flex items-start gap-3 p-3 rounded-lg border",
                      advisory.severity === 'high' ? 'border-red-200 bg-red-50' :
                      advisory.severity === 'medium' ? 'border-orange-200 bg-orange-50' :
                      'border-yellow-200 bg-yellow-50'
                    )}
                  >
                    <div className={cn(
                      "p-2 rounded-lg",
                      advisory.severity === 'high' ? 'text-red-600' :
                      advisory.severity === 'medium' ? 'text-orange-600' :
                      'text-yellow-600'
                    )}>
                      {advisory.icon}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{advisory.text}</div>
                    </div>
                  </motion.div>
                ))}
                
                {getCropAdvisory().length === 0 && (
                  <div className="text-center py-4 text-gray-500">
                    <CloudSun className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>No special advisories</p>
                    <p className="text-sm">Weather conditions are favorable for farming</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 7-Day Forecast */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              7-Day Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <div className="flex gap-4 min-w-max pb-4">
                {forecast.map((day, index) => (
                  <motion.button
                    key={day.date}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setSelectedDay(index)}
                    className={cn(
                      "flex flex-col items-center p-4 rounded-xl border-2 transition-all min-w-[120px]",
                      selectedDay === index
                        ? 'border-agricultural-sky-500 bg-agricultural-sky-50'
                        : 'border-gray-200 hover:border-gray-300'
                    )}
                  >
                    <div className="font-medium mb-2">{day.day}</div>
                    <div className="mb-3">
                      {conditionIcons[day.condition] || <Cloud className="w-8 h-8 text-gray-500" />}
                    </div>
                    <div className="text-2xl font-bold mb-1">
                      {getTemperature(day.tempMax)}°
                    </div>
                    <div className="text-gray-500 text-sm">
                      {getTemperature(day.tempMin)}°
                    </div>
                    <div className="flex items-center gap-1 mt-2 text-sm text-blue-600">
                      <CloudRain className="w-3 h-3" />
                      <span>{day.rainfall}mm</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
            
            {/* Selected day details */}
            {forecast[selectedDay] && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 p-6 bg-gray-50 rounded-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold">{forecast[selectedDay].day} Details</h3>
                    <p className="text-gray-600">
                      {new Date(forecast[selectedDay].date).toLocaleDateString('en-IN', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="text-3xl font-bold">
                    {getTemperature(forecast[selectedDay].tempMax)}° / {getTemperature(forecast[selectedDay].tempMin)}°
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Thermometer className="w-4 h-4" />
                      <span className="text-sm">Temperature</span>
                    </div>
                    <div className="font-semibold">
                      High: {getTemperature(forecast[selectedDay].tempMax)}°<br />
                      Low: {getTemperature(forecast[selectedDay].tempMin)}°
                    </div>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <CloudRain className="w-4 h-4" />
                      <span className="text-sm">Rainfall</span>
                    </div>
                    <div className="font-semibold">{forecast[selectedDay].rainfall} mm</div>
                    <div className="text-sm text-gray-500">
                      {forecast[selectedDay].rainfall > 10 ? 'Heavy rain' :
                       forecast[selectedDay].rainfall > 5 ? 'Moderate rain' :
                       forecast[selectedDay].rainfall > 0 ? 'Light rain' : 'No rain'}
                    </div>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Droplets className="w-4 h-4" />
                      <span className="text-sm">Humidity</span>
                    </div>
                    <div className="font-semibold">{forecast[selectedDay].humidity}%</div>
                    <div className="text-sm text-gray-500">
                      {forecast[selectedDay].humidity > 75 ? 'High' :
                       forecast[selectedDay].humidity > 50 ? 'Moderate' : 'Low'}
                    </div>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Wind className="w-4 h-4" />
                      <span className="text-sm">Wind</span>
                    </div>
                    <div className="font-semibold">{forecast[selectedDay].windSpeed} km/h</div>
                    <div className="text-sm text-gray-500">
                      {forecast[selectedDay].windSpeed > 15 ? 'Strong' :
                       forecast[selectedDay].windSpeed > 10 ? 'Moderate' : 'Light'}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>

        {/* Weather Alerts and Additional Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weather Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                Weather Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alerts.map((alert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={cn(
                      "p-4 rounded-xl border",
                      severityColors[alert.severity]
                    )}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-semibold">{alert.title}</div>
                        <div className="text-sm text-gray-600">{alert.time}</div>
                      </div>
                      <div className={cn(
                        "px-2 py-1 rounded text-xs font-medium",
                        alert.severity === 'high' ? 'bg-red-200 text-red-800' :
                        alert.severity === 'medium' ? 'bg-orange-200 text-orange-800' :
                        'bg-yellow-200 text-yellow-800'
                      )}>
                        {alert.severity.toUpperCase()}
                      </div>
                    </div>
                    <p className="text-sm mb-3">{alert.description}</p>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Recommended Actions:</div>
                      {alert.actions.map((action, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-current"></div>
                          {action}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
                
                {alerts.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <CloudSun className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>No active weather alerts</p>
                    <p className="text-sm">All clear for farming activities</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Additional Weather Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CloudSun className="w-5 h-5" />
                Additional Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3">UV Index</h4>
                  <div className="flex items-center gap-4">
                    <div className="text-3xl font-bold text-orange-600">{weather?.uvIndex}</div>
                    <div className="flex-1">
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500"
                          style={{ width: `${Math.min((weather?.uvIndex || 0) * 10, 100)}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Low</span>
                        <span>Moderate</span>
                        <span>High</span>
                        <span>Very High</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mt-2">
                    {weather?.uvIndex && weather.uvIndex > 8 ? 'Very high risk - Limit sun exposure' :
                     weather?.uvIndex && weather.uvIndex > 6 ? 'High risk - Use sun protection' :
                     weather?.uvIndex && weather.uvIndex > 3 ? 'Moderate risk' : 'Low risk'}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3">Visibility</h4>
                  <div className="flex items-center gap-4">
                    <div className="text-3xl font-bold">{weather?.visibility} km</div>
                    <div className="text-sm text-gray-600">
                      {weather?.visibility && weather.visibility > 10 ? 'Excellent visibility' :
                       weather?.visibility && weather.visibility > 5 ? 'Good visibility' :
                       weather?.visibility && weather.visibility > 2 ? 'Moderate visibility' : 'Poor visibility'}
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3">Agricultural Impact</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Irrigation Need</span>
                      <span className="font-medium text-agricultural-green-600">Moderate</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Pest Activity</span>
                      <span className="font-medium text-yellow-600">Low</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Disease Risk</span>
                      <span className="font-medium text-orange-600">Medium</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Harvest Conditions</span>
                      <span className="font-medium text-agricultural-green-600">Good</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}