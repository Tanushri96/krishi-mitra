'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Search,
  Filter,
  Download,
  Share2,
  MapPin,
  Calendar,
  BarChart3,
  AlertCircle,
  ShoppingCart,
  Package,
  IndianRupee,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Star,
  Eye
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Navigation } from '@/components/navigation'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { cn, formatCurrency } from '@/lib/utils'

type MarketPrice = {
  id: string
  crop: string
  cropIcon: string
  minPrice: number
  maxPrice: number
  modalPrice: number
  unit: string
  change: number
  changePercent: number
  market: string
  district: string
  arrival: number
  date: string
  trend: 'up' | 'down' | 'stable'
}

type MarketAlert = {
  id: string
  crop: string
  type: 'price_drop' | 'price_spike' | 'high_demand' | 'low_supply'
  title: string
  description: string
  severity: 'low' | 'medium' | 'high'
  timestamp: string
}

type PriceTrend = {
  date: string
  price: number
}

export default function MarketPage() {
  const [prices, setPrices] = useState<MarketPrice[]>([])
  const [filteredPrices, setFilteredPrices] = useState<MarketPrice[]>([])
  const [alerts, setAlerts] = useState<MarketAlert[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCrop, setSelectedCrop] = useState<string>('all')
  const [selectedMarket, setSelectedMarket] = useState<string>('all')
  const [isLoading, setIsLoading] = useState(true)
  const [priceTrend, setPriceTrend] = useState<PriceTrend[]>([])
  const [selectedPrice, setSelectedPrice] = useState<MarketPrice | null>(null)
  
  const { user } = useAuth()
  const { toast } = useToast()

  const crops = [
    'Tomato', 'Rice', 'Wheat', 'Potato', 'Onion', 'Maize', 'Cotton', 'Sugarcane',
    'Groundnut', 'Soybean', 'Pulses', 'Vegetables', 'Fruits', 'Spices'
  ]

  const markets = [
    'Yeshwanthpur, Bangalore',
    'K.R. Market, Bangalore',
    'Mysore Mandi',
    'Hubli APMC',
    'Belgaum Market',
    'All Markets'
  ]

  const cropIcons: Record<string, string> = {
    'Tomato': '🍅',
    'Rice': '🌾',
    'Wheat': '🌾',
    'Potato': '🥔',
    'Onion': '🧅',
    'Maize': '🌽',
    'Cotton': '🧵',
    'Sugarcane': '🎋',
    'Groundnut': '🥜',
    'Soybean': '🫘',
    'Pulses': '🫘',
    'Vegetables': '🥦',
    'Fruits': '🍎',
    'Spices': '🌶️'
  }

  useEffect(() => {
    loadMarketData()
  }, [])

  useEffect(() => {
    filterPrices()
  }, [searchQuery, selectedCrop, selectedMarket, prices])

  const loadMarketData = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // Mock market data
      const mockPrices: MarketPrice[] = [
        {
          id: '1',
          crop: 'Tomato',
          cropIcon: '🍅',
          minPrice: 1800,
          maxPrice: 2200,
          modalPrice: 2000,
          unit: 'quintal',
          change: 200,
          changePercent: 10,
          market: 'Yeshwanthpur, Bangalore',
          district: 'Bangalore Urban',
          arrival: 1500,
          date: '2024-01-18',
          trend: 'up'
        },
        {
          id: '2',
          crop: 'Rice',
          cropIcon: '🌾',
          minPrice: 2500,
          maxPrice: 3000,
          modalPrice: 2750,
          unit: 'quintal',
          change: -50,
          changePercent: -1.8,
          market: 'K.R. Market, Bangalore',
          district: 'Bangalore Urban',
          arrival: 5000,
          date: '2024-01-18',
          trend: 'down'
        },
        {
          id: '3',
          crop: 'Potato',
          cropIcon: '🥔',
          minPrice: 1200,
          maxPrice: 1500,
          modalPrice: 1350,
          unit: 'quintal',
          change: 0,
          changePercent: 0,
          market: 'Mysore Mandi',
          district: 'Mysore',
          arrival: 3000,
          date: '2024-01-18',
          trend: 'stable'
        },
        {
          id: '4',
          crop: 'Onion',
          cropIcon: '🧅',
          minPrice: 1500,
          maxPrice: 1800,
          modalPrice: 1650,
          unit: 'quintal',
          change: 300,
          changePercent: 22,
          market: 'Hubli APMC',
          district: 'Dharwad',
          arrival: 2000,
          date: '2024-01-18',
          trend: 'up'
        },
        {
          id: '5',
          crop: 'Maize',
          cropIcon: '🌽',
          minPrice: 1600,
          maxPrice: 1900,
          modalPrice: 1750,
          unit: 'quintal',
          change: 100,
          changePercent: 6,
          market: 'Belgaum Market',
          district: 'Belgaum',
          arrival: 4000,
          date: '2024-01-18',
          trend: 'up'
        },
        {
          id: '6',
          crop: 'Cotton',
          cropIcon: '🧵',
          minPrice: 5500,
          maxPrice: 6000,
          modalPrice: 5750,
          unit: 'quintal',
          change: -200,
          changePercent: -3.4,
          market: 'Yeshwanthpur, Bangalore',
          district: 'Bangalore Urban',
          arrival: 1000,
          date: '2024-01-18',
          trend: 'down'
        }
      ]
      
      const mockAlerts: MarketAlert[] = [
        {
          id: '1',
          crop: 'Tomato',
          type: 'price_spike',
          title: 'Tomato Prices Rising',
          description: 'Prices increased by 10% due to low supply. Good time to sell.',
          severity: 'high',
          timestamp: '2 hours ago'
        },
        {
          id: '2',
          crop: 'Onion',
          type: 'high_demand',
          title: 'High Onion Demand',
          description: 'Increased demand from neighboring states. Prices expected to rise further.',
          severity: 'medium',
          timestamp: '1 day ago'
        },
        {
          id: '3',
          crop: 'Cotton',
          type: 'price_drop',
          title: 'Cotton Prices Falling',
          description: 'Prices dropped by 3.4%. Consider holding stock for better rates.',
          severity: 'low',
          timestamp: '2 days ago'
        }
      ]
      
      const mockTrend: PriceTrend[] = [
        { date: 'Jan 12', price: 1800 },
        { date: 'Jan 13', price: 1850 },
        { date: 'Jan 14', price: 1900 },
        { date: 'Jan 15', price: 1950 },
        { date: 'Jan 16', price: 2000 },
        { date: 'Jan 17', price: 2050 },
        { date: 'Jan 18', price: 2100 },
      ]
      
      setPrices(mockPrices)
      setFilteredPrices(mockPrices)
      setAlerts(mockAlerts)
      setPriceTrend(mockTrend)
      setSelectedPrice(mockPrices[0])
      
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load market data',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const filterPrices = () => {
    let filtered = prices
    
    if (searchQuery) {
      filtered = filtered.filter(price =>
        price.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
        price.market.toLowerCase().includes(searchQuery.toLowerCase()) ||
        price.district.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    if (selectedCrop !== 'all') {
      filtered = filtered.filter(price => price.crop === selectedCrop)
    }
    
    if (selectedMarket !== 'all') {
      filtered = filtered.filter(price => price.market === selectedMarket)
    }
    
    setFilteredPrices(filtered)
  }

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-600" />
      case 'down': return <TrendingDown className="w-4 h-4 text-red-600" />
      case 'stable': return <Minus className="w-4 h-4 text-gray-600" />
    }
  }

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200'
      case 'medium': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'low': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'price_spike': return <ArrowUpRight className="w-4 h-4" />
      case 'price_drop': return <ArrowDownRight className="w-4 h-4" />
      case 'high_demand': return <TrendingUp className="w-4 h-4" />
      case 'low_supply': return <Package className="w-4 h-4" />
      default: return <AlertCircle className="w-4 h-4" />
    }
  }

  const handleRefresh = () => {
    loadMarketData()
    toast({
      title: 'Refreshing',
      description: 'Updating market data...'
    })
  }

  const handleShare = (price: MarketPrice) => {
    navigator.clipboard.writeText(
      `${price.crop} price: ${formatCurrency(price.modalPrice)}/quintal at ${price.market}`
    )
    toast({
      title: 'Copied',
      description: 'Price information copied to clipboard'
    })
  }

  const handleAddToWatchlist = (price: MarketPrice) => {
    toast({
      title: 'Added to Watchlist',
      description: `${price.crop} added to your watchlist`
    })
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
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Market Price Dashboard</h1>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>Karnataka Markets</span>
              <span className="text-sm text-gray-500">• Updated today</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" onClick={handleRefresh}>
              <RefreshCw className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search crops, markets, districts..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="flex gap-3">
                <select
                  className="px-4 py-2 border rounded-lg bg-white"
                  value={selectedCrop}
                  onChange={(e) => setSelectedCrop(e.target.value)}
                >
                  <option value="all">All Crops</option>
                  {crops.map(crop => (
                    <option key={crop} value={crop}>{crop}</option>
                  ))}
                </select>
                
                <select
                  className="px-4 py-2 border rounded-lg bg-white"
                  value={selectedMarket}
                  onChange={(e) => setSelectedMarket(e.target.value)}
                >
                  <option value="all">All Markets</option>
                  {markets.map(market => (
                    <option key={market} value={market}>{market}</option>
                  ))}
                </select>
                
                <Button variant="outline" className="gap-2">
                  <Filter className="w-4 h-4" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Market Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Market Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Crops Listed</span>
                  <span className="font-semibold">{prices.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Active Markets</span>
                  <span className="font-semibold">{markets.length - 1}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Price Updates Today</span>
                  <span className="font-semibold">42</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Average Price Change</span>
                  <span className="font-semibold text-green-600">+5.2%</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Price Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.slice(0, 3).map((alert) => (
                  <div
                    key={alert.id}
                    className={cn(
                      "p-3 rounded-lg border",
                      getAlertColor(alert.severity)
                    )}
                  >
                    <div className="flex items-start gap-2">
                      {getAlertIcon(alert.type)}
                      <div className="flex-1">
                        <div className="font-medium text-sm">{alert.title}</div>
                        <div className="text-xs opacity-75">{alert.description}</div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-600 mt-2">{alert.timestamp}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Trading Advice
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="font-medium text-green-800">Best to Sell</div>
                  <div className="text-sm text-green-700">Tomato, Onion, Maize</div>
                  <div className="text-xs text-green-600 mt-1">Prices rising due to low supply</div>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="font-medium text-yellow-800">Hold Stock</div>
                  <div className="text-sm text-yellow-700">Cotton, Rice</div>
                  <div className="text-xs text-yellow-600 mt-1">Prices expected to recover soon</div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="font-medium text-blue-800">Good to Buy</div>
                  <div className="text-sm text-blue-700">Potato, Pulses</div>
                  <div className="text-xs text-blue-600 mt-1">Stable prices, good quality available</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Price Table */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IndianRupee className="w-5 h-5" />
              Current Market Prices
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Crop</th>
                    <th className="text-left py-3 px-4">Market</th>
                    <th className="text-left py-3 px-4">Min Price</th>
                    <th className="text-left py-3 px-4">Max Price</th>
                    <th className="text-left py-3 px-4">Modal Price</th>
                    <th className="text-left py-3 px-4">Change</th>
                    <th className="text-left py-3 px-4">Arrival</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPrices.map((price) => (
                    <motion.tr
                      key={price.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b hover:bg-gray-50"
                      onClick={() => setSelectedPrice(price)}
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{price.cropIcon}</span>
                          <div>
                            <div className="font-medium">{price.crop}</div>
                            <div className="text-sm text-gray-500">{price.district}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium">{price.market}</div>
                        <div className="text-sm text-gray-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {price.date}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium">
                        {formatCurrency(price.minPrice)}
                      </td>
                      <td className="py-3 px-4 font-medium">
                        {formatCurrency(price.maxPrice)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-lg">
                          {formatCurrency(price.modalPrice)}
                        </div>
                        <div className="text-sm text-gray-500">per {price.unit}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          {getTrendIcon(price.trend)}
                          <span className={cn(
                            "font-medium",
                            price.trend === 'up' ? 'text-green-600' :
                            price.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                          )}>
                            {price.change > 0 ? '+' : ''}{price.change} ({price.changePercent}%)
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium">{price.arrival.toLocaleString()} {price.unit}s</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleShare(price)
                            }}
                          >
                            <Share2 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleAddToWatchlist(price)
                            }}
                          >
                            <Star className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedPrice(price)
                            }}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
              
              {filteredPrices.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg">No prices found</p>
                  <p className="text-sm">Try different search or filter criteria</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Price Details and Trends */}
        {selectedPrice && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  {selectedPrice.crop} Price Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-end gap-2">
                  {priceTrend.map((point, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-gradient-to-t from-agricultural-green-500 to-agricultural-green-300 rounded-t"
                        style={{ height: `${(point.price / 2500) * 100}%` }}
                      ></div>
                      <div className="text-xs text-gray-500 mt-2">{point.date}</div>
                      <div className="text-sm font-medium">{formatCurrency(point.price)}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600">Weekly High</div>
                    <div className="text-xl font-bold">{formatCurrency(Math.max(...priceTrend.map(p => p.price)))}</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600">Weekly Low</div>
                    <div className="text-xl font-bold">{formatCurrency(Math.min(...priceTrend.map(p => p.price)))}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Market Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2">Price Analysis</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Current Price</span>
                        <span className="font-medium">{formatCurrency(selectedPrice.modalPrice)}/{selectedPrice.unit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Price Range</span>
                        <span className="font-medium">
                          {formatCurrency(selectedPrice.minPrice)} - {formatCurrency(selectedPrice.maxPrice)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Market Rank</span>
                        <span className="font-medium">#{selectedPrice.trend === 'up' ? '1' : '3'} in Karnataka</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Trading Recommendations</h4>
                    <div className={cn(
                      "p-4 rounded-lg",
                      selectedPrice.trend === 'up' ? 'bg-green-50 border border-green-200' :
                      selectedPrice.trend === 'down' ? 'bg-red-50 border border-red-200' :
                      'bg-gray-50 border border-gray-200'
                    )}>
                      <div className="font-medium mb-2">
                        {selectedPrice.trend === 'up' ? 'Good Time to Sell' :
                         selectedPrice.trend === 'down' ? 'Consider Holding' : 'Neutral Market'}
                      </div>
                      <div className="text-sm">
                        {selectedPrice.trend === 'up' 
                          ? 'Prices are rising due to increased demand. Consider selling now for better profits.'
                          : selectedPrice.trend === 'down'
                          ? 'Prices are declining. Hold your stock for better rates in coming days.'
                          : 'Prices are stable. Good time for both buying and selling.'}
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Nearby Markets</h4>
                    <div className="space-y-2">
                      {markets.slice(0, 3).map((market) => (
                        <div key={market} className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span className="text-sm">{market}</span>
                          </div>
                          <Button variant="ghost" size="sm" className="h-7">
                            View Prices
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}