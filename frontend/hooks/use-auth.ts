import { useState, useEffect, createContext, useContext } from 'react'

interface User {
  id: string
  email: string
  fullName: string
  role: string
  village: string
  district: string
  state: string
  farmSize: number
  soilType: string
  primaryCrop?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (userData: any) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored auth token
    const token = localStorage.getItem('auth_token')
    if (token) {
      // In production, verify token with backend
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock user data
      const mockUser: User = {
        id: '1',
        email,
        fullName: 'Ramesh Kumar',
        role: 'farmer',
        village: 'Malleshwaram',
        district: 'Bangalore Urban',
        state: 'Karnataka',
        farmSize: 5,
        soilType: 'red',
        primaryCrop: 'Tomato'
      }
      
      setUser(mockUser)
      localStorage.setItem('auth_token', 'mock_token')
      localStorage.setItem('user', JSON.stringify(mockUser))
      
    } catch (error) {
      throw new Error('Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (userData: any) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newUser: User = {
        id: '2',
        email: userData.email,
        fullName: userData.fullName,
        role: 'farmer',
        village: userData.village,
        district: userData.district,
        state: userData.state,
        farmSize: userData.farmSize,
        soilType: userData.soilType,
        primaryCrop: userData.primaryCrop
      }
      
      setUser(newUser)
      localStorage.setItem('auth_token', 'mock_token')
      localStorage.setItem('user', JSON.stringify(newUser))
      
    } catch (error) {
      throw new Error('Registration failed')
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}