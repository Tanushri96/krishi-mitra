'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Leaf,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  MapPin,
  Farm,
  Globe,
  CheckCircle,
  ArrowRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phone: '',
    village: '',
    district: '',
    state: '',
    farmSize: '',
    soilType: '',
    primaryCrop: ''
  })
  
  const { login, register } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  const soilTypes = ['Clay', 'Sandy', 'Loamy', 'Red', 'Black', 'Alluvial']
  const crops = ['Rice', 'Wheat', 'Tomato', 'Potato', 'Cotton', 'Sugarcane', 'Maize', 'Vegetables', 'Fruits', 'Other']

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      if (isLogin) {
        await login(formData.email, formData.password)
        toast({
          title: 'Login Successful',
          description: 'Welcome back to KrishiMitra!'
        })
        router.push('/dashboard')
      } else {
        await register(formData)
        toast({
          title: 'Registration Successful',
          description: 'Your account has been created!'
        })
        router.push('/dashboard')
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: isLogin ? 'Invalid email or password' : 'Registration failed',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const features = [
    { icon: <Leaf className="w-5 h-5" />, text: 'AI Chat Assistant' },
    { icon: <Farm className="w-5 h-5" />, text: 'Crop Disease Detection' },
    { icon: <Globe className="w-5 h-5" />, text: 'Weather Intelligence' },
    { icon: <CheckCircle className="w-5 h-5" />, text: 'Market Price Dashboard' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-agricultural-green-50 via-white to-agricultural-sky-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row items-center justify-center min-h-[90vh] gap-12">
          {/* Left side - Brand and Features */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/2 max-w-lg"
          >
            <Link href="/" className="inline-block mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-agricultural flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gradient">KrishiMitra</h1>
                  <p className="text-sm text-gray-600">Farmer Advisory Copilot</p>
                </div>
              </div>
            </Link>
            
            <h2 className="text-4xl font-bold mb-6">
              {isLogin ? 'Welcome Back' : 'Join KrishiMitra'}
            </h2>
            
            <p className="text-gray-600 mb-8">
              {isLogin 
                ? 'Sign in to access AI-powered agricultural advice, weather forecasts, market prices, and disease detection.'
                : 'Create your free account to get personalized farming recommendations and intelligent agricultural assistance.'
              }
            </p>
            
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-agricultural-green-100 flex items-center justify-center">
                    <div className="text-agricultural-green-600">
                      {feature.icon}
                    </div>
                  </div>
                  <span className="font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>
            
            <div className="bg-gradient-to-r from-agricultural-green-50 to-agricultural-sky-50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-agricultural-green-600" />
                </div>
                <div>
                  <div className="font-semibold">Free for Farmers</div>
                  <div className="text-sm text-gray-600">No hidden costs, no subscriptions</div>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Join 10,000+ farmers using KrishiMitra to make better farming decisions with AI technology.
              </p>
            </div>
          </motion.div>
          
          {/* Right side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/2 max-w-md w-full"
          >
            <div className="bg-white rounded-2xl shadow-agricultural-lg p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">
                  {isLogin ? 'Sign In to Your Account' : 'Create Farmer Account'}
                </h3>
                <p className="text-gray-600">
                  {isLogin 
                    ? 'Enter your credentials to continue'
                    : 'Fill in your details to get started'
                  }
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {!isLogin && (
                  <>
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          name="fullName"
                          placeholder="Ramesh Kumar"
                          className="pl-10"
                          value={formData.fullName}
                          onChange={handleChange}
                          required={!isLogin}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          name="phone"
                          type="tel"
                          placeholder="9876543210"
                          className="pl-10"
                          value={formData.phone}
                          onChange={handleChange}
                          required={!isLogin}
                        />
                      </div>
                    </div>
                  </>
                )}
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      name="email"
                      type="email"
                      placeholder="farmer@example.com"
                      className="pl-10"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="pl-10 pr-10"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      minLength={8}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5 text-gray-400" />
                      ) : (
                        <Eye className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                  </div>
                  {!isLogin && (
                    <p className="text-xs text-gray-500 mt-2">
                      Password must be at least 8 characters long
                    </p>
                  )}
                </div>
                
                {!isLogin && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Village</label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <Input
                            name="village"
                            placeholder="Your Village"
                            className="pl-10"
                            value={formData.village}
                            onChange={handleChange}
                            required={!isLogin}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">District</label>
                        <Input
                          name="district"
                          placeholder="Your District"
                          value={formData.district}
                          onChange={handleChange}
                          required={!isLogin}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">State</label>
                      <Input
                        name="state"
                        placeholder="Your State"
                        value={formData.state}
                        onChange={handleChange}
                        required={!isLogin}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Farm Size (acres)</label>
                        <Input
                          name="farmSize"
                          type="number"
                          placeholder="5"
                          value={formData.farmSize}
                          onChange={handleChange}
                          required={!isLogin}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">Soil Type</label>
                        <select
                          name="soilType"
                          className="w-full px-3 py-2 border rounded-lg bg-white"
                          value={formData.soilType}
                          onChange={handleChange}
                          required={!isLogin}
                        >
                          <option value="">Select Soil Type</option>
                          {soilTypes.map(type => (
                            <option key={type} value={type.toLowerCase()}>{type}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Primary Crop (Optional)</label>
                      <select
                        name="primaryCrop"
                        className="w-full px-3 py-2 border rounded-lg bg-white"
                        value={formData.primaryCrop}
                        onChange={handleChange}
                      >
                        <option value="">Select Primary Crop</option>
                        {crops.map(crop => (
                          <option key={crop} value={crop.toLowerCase()}>{crop}</option>
                        ))}
                      </select>
                    </div>
                  </>
                )}
                
                {isLogin && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="remember"
                        className="w-4 h-4 rounded border-gray-300"
                      />
                      <label htmlFor="remember" className="ml-2 text-sm">
                        Remember me
                      </label>
                    </div>
                    <Link href="/forgot-password" className="text-sm text-agricultural-green-600 hover:underline">
                      Forgot password?
                    </Link>
                  </div>
                )}
                
                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-agricultural gap-2"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      {isLogin ? 'Sign In' : 'Create Account'}
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
                
                {!isLogin && (
                  <p className="text-xs text-gray-500 text-center">
                    By creating an account, you agree to our Terms of Service and Privacy Policy
                  </p>
                )}
              </form>
              
              <div className="mt-8 pt-8 border-t">
                <div className="text-center">
                  <p className="text-gray-600">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                  </p>
                  <Button
                    variant="link"
                    className="mt-2"
                    onClick={() => setIsLogin(!isLogin)}
                  >
                    {isLogin ? 'Create new account' : 'Sign in instead'}
                  </Button>
                </div>
                
                <div className="mt-6">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">Or continue with</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <Button variant="outline" className="gap-2">
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      Google
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <Phone className="w-5 h-5" />
                      Phone
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <Link href="/" className="text-sm text-gray-600 hover:text-gray-900">
                ← Back to home
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}