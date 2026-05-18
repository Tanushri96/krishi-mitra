'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  Mic, 
  MicOff, 
  Bot, 
  User, 
  Sparkles,
  Cloud,
  Leaf,
  TrendingUp,
  Calendar,
  X,
  Menu,
  Download,
  Share2,
  Volume2,
  Globe,
  Clock,
  ChevronRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Navigation } from '@/components/navigation'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'
import { api } from '@/lib/api'

type Message = {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  suggestions?: string[]
}

type ChatSession = {
  id: string
  title: string
  lastMessage: string
  timestamp: Date
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m KrishiMitra, your AI farming assistant. How can I help you today? You can ask about crops, weather, diseases, market prices, or any farming-related questions.',
      timestamp: new Date(),
      suggestions: [
        'What fertilizer for tomatoes?',
        'Check weather forecast',
        'Rice disease symptoms',
        'Best crops for clay soil'
      ]
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [sessions, setSessions] = useState<ChatSession[]>([
    { id: '1', title: 'Tomato Farming Advice', lastMessage: 'What fertilizer should I use?', timestamp: new Date(Date.now() - 3600000) },
    { id: '2', title: 'Weather Forecast', lastMessage: 'Will it rain tomorrow?', timestamp: new Date(Date.now() - 86400000) },
    { id: '3', title: 'Rice Disease Help', lastMessage: 'Leaves turning yellow', timestamp: new Date(Date.now() - 172800000) },
  ])
  const [showSessions, setShowSessions] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  
  const { user, isLoading: authLoading } = useAuth()
  const { toast } = useToast()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const loadChatSessions = async () => {
    try {
      const sessionsData = await api.getChatSessions()
      setSessions(sessionsData.map((session: any) => ({
        id: session.session_id,
        title: session.title,
        lastMessage: session.last_message || 'New chat',
        timestamp: new Date(session.updated_at)
      })))
    } catch (error) {
      console.error('Failed to load chat sessions:', error)
    }
  }

  useEffect(() => {
    if (user) {
      loadChatSessions()
    }
  }, [user])

  const languages = [
    { code: 'en', name: 'English', icon: '🇬🇧' },
    { code: 'hi', name: 'Hindi', icon: '🇮🇳' },
    { code: 'kn', name: 'Kannada', icon: '🇮🇳' },
    { code: 'ta', name: 'Tamil', icon: '🇮🇳' },
    { code: 'te', name: 'Telugu', icon: '🇮🇳' },
  ]

  const quickActions = [
    { icon: <Cloud className="w-5 h-5" />, text: 'Weather Forecast', prompt: 'What is the weather forecast for this week?' },
    { icon: <Leaf className="w-5 h-5" />, text: 'Crop Disease', prompt: 'My crop leaves are turning yellow. What could be wrong?' },
    { icon: <TrendingUp className="w-5 h-5" />, text: 'Market Prices', prompt: 'What are the current market prices for tomatoes?' },
    { icon: <Calendar className="w-5 h-5" />, text: 'Farming Calendar', prompt: 'When should I sow wheat this season?' },
  ]

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    
    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userMessage,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMsg])
    setIsLoading(true)

    try {
      // Call real API
      const response = await api.sendChatMessage({
        message: userMessage,
        session_id: sessions[0]?.id || null,
        context: {
          crop_type: user?.primary_crop,
          soil_type: user?.soil_type,
          location: user?.village ? `${user.village}, ${user.district}` : null
        }
      })
      
      // Add AI response
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.message,
        timestamp: new Date(),
        suggestions: response.suggestions
      }
      setMessages(prev => [...prev, aiMsg])
      
      // Update sessions
      if (sessions.length > 0) {
        const updatedSessions = [...sessions]
        updatedSessions[0] = {
          ...updatedSessions[0],
          lastMessage: userMessage.length > 30 ? userMessage.substring(0, 30) + '...' : userMessage,
          timestamp: new Date()
        }
        setSessions(updatedSessions)
      } else {
        // Create new session if none exists
        await loadChatSessions()
      }
      
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to get response. Please try again.',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }



  const handleQuickAction = (prompt: string) => {
    setInput(prompt)
    inputRef.current?.focus()
  }

  const handleVoiceInput = () => {
    if (!isListening) {
      setIsListening(true)
      toast({
        title: 'Listening...',
        description: 'Speak your question now',
      })
      
      // Simulate voice recognition
      setTimeout(() => {
        setIsListening(false)
        setInput('What is the best fertilizer for rice crop?')
        toast({
          title: 'Voice input received',
          description: 'Ready to send your question',
        })
      }, 2000)
    } else {
      setIsListening(false)
      toast({
        title: 'Stopped listening',
      })
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-agricultural-green-50 to-white">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left sidebar - Chat sessions */}
          <AnimatePresence>
            {showSessions && (
              <motion.div
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                className="lg:hidden fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-xl"
              >
                <div className="p-6 h-full overflow-y-auto">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">Chat History</h2>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowSessions(false)}
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>
                  <ChatSessionsList sessions={sessions} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className={cn(
            "hidden lg:block w-80 flex-shrink-0",
            showSessions && "lg:hidden"
          )}>
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Chat History</h2>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Share2 className="w-4 h-4" />
                  New
                </Button>
              </div>
              <ChatSessionsList sessions={sessions} />
              
              {/* Quick Actions */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  {quickActions.map((action) => (
                    <Button
                      key={action.text}
                      variant="outline"
                      className="w-full justify-start gap-3 h-auto py-3"
                      onClick={() => handleQuickAction(action.prompt)}
                    >
                      <div className="text-agricultural-green-600">
                        {action.icon}
                      </div>
                      <div className="text-left">
                        <div className="font-medium">{action.text}</div>
                        <div className="text-xs text-gray-500">Click to use</div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main chat area */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-agricultural overflow-hidden">
              {/* Chat header */}
              <div className="p-6 border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="lg:hidden"
                      onClick={() => setShowSessions(true)}
                    >
                      <Menu className="w-5 h-5" />
                    </Button>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-agricultural flex items-center justify-center">
                        <Bot className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h1 className="text-xl font-bold">KrishiMitra AI Assistant</h1>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            <span>AI Powered</span>
                          </div>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>Online</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {/* Language selector */}
                    <div className="relative">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Globe className="w-4 h-4" />
                        {languages.find(l => l.code === selectedLanguage)?.name}
                      </Button>
                    </div>
                    
                    <Button variant="outline" size="icon">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Messages container */}
              <div className="h-[600px] overflow-y-auto p-6">
                <div className="space-y-6">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "flex gap-4",
                        message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                      )}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                        message.role === 'user' 
                          ? 'bg-agricultural-sky-500' 
                          : 'bg-gradient-agricultural'
                      )}>
                        {message.role === 'user' ? (
                          <User className="w-4 h-4 text-white" />
                        ) : (
                          <Bot className="w-4 h-4 text-white" />
                        )}
                      </div>
                      
                      <div className={cn(
                        "max-w-[80%]",
                        message.role === 'user' ? 'items-end' : 'items-start'
                      )}>
                        <div className={cn(
                          "rounded-2xl p-4",
                          message.role === 'user'
                            ? 'bg-agricultural-sky-100 text-gray-800 rounded-br-none'
                            : 'bg-gray-100 text-gray-800 rounded-bl-none'
                        )}>
                          <div className="whitespace-pre-wrap">{message.content}</div>
                          <div className="text-xs text-gray-500 mt-2">
                            {formatTime(message.timestamp)}
                          </div>
                        </div>
                        
                        {/* Suggestions */}
                        {message.role === 'assistant' && message.suggestions && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mt-3 flex flex-wrap gap-2"
                          >
                            {message.suggestions.map((suggestion, index) => (
                              <Button
                                key={index}
                                variant="outline"
                                size="sm"
                                className="text-xs gap-1"
                                onClick={() => handleQuickAction(suggestion)}
                              >
                                {suggestion}
                                <ChevronRight className="w-3 h-3" />
                              </Button>
                            ))}
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                  
                  {isLoading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex gap-4"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-agricultural flex items-center justify-center">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-gray-100 rounded-2xl rounded-bl-none p-4">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 rounded-full bg-agricultural-green-500 animate-pulse" />
                          <div className="w-2 h-2 rounded-full bg-agricultural-green-500 animate-pulse delay-150" />
                          <div className="w-2 h-2 rounded-full bg-agricultural-green-500 animate-pulse delay-300" />
                        </div>
                      </div>
                    </motion.div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Input area */}
              <div className="p-6 border-t">
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <Input
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask about crops, weather, diseases, market prices..."
                      className="pr-12 h-12 rounded-xl"
                      disabled={isLoading}
                    />
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2"
                      onClick={handleVoiceInput}
                      disabled={isLoading}
                    >
                      {isListening ? (
                        <MicOff className="w-5 h-5 text-red-500" />
                      ) : (
                        <Mic className="w-5 h-5" />
                      )}
                    </Button>
                  </div>
                  
                  <Button
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="h-12 px-6 bg-gradient-agricultural"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send
                      </>
                    )}
                  </Button>
                </div>
                
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="text-sm text-gray-500">Try asking:</span>
                  {[
                    'Best time to sow wheat?',
                    'Organic pest control methods',
                    'Current tomato market price',
                    'Rice disease treatment'
                  ].map((example) => (
                    <Button
                      key={example}
                      variant="ghost"
                      size="sm"
                      className="text-xs h-7"
                      onClick={() => handleQuickAction(example)}
                    >
                      {example}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Features banner */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-agricultural-green-100 flex items-center justify-center">
                      <Volume2 className="w-6 h-6 text-agricultural-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Voice Assistant</h3>
                      <p className="text-sm text-gray-500">Speak in your language</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-agricultural-sky-100 flex items-center justify-center">
                      <Leaf className="w-6 h-6 text-agricultural-sky-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Crop Doctor</h3>
                      <p className="text-sm text-gray-500">Upload image for diagnosis</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-agricultural-sun-100 flex items-center justify-center">
                      <Cloud className="w-6 h-6 text-agricultural-sun-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Weather Intelligence</h3>
                      <p className="text-sm text-gray-500">Smart crop advisories</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ChatSessionsList({ sessions }: { sessions: ChatSession[] }) {
  return (
    <div className="space-y-3">
      {sessions.map((session) => (
        <Card key={session.id} className="card-hover cursor-pointer">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold truncate">{session.title}</h3>
                <p className="text-sm text-gray-500 truncate">{session.lastMessage}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Clock className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-400">
                    {session.timestamp.toLocaleDateString()}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </CardContent>
        </Card>
      ))}
      
      {sessions.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Bot className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No chat history yet</p>
          <p className="text-sm">Start a conversation with the AI assistant</p>
        </div>
      )}
    </div>
  )
}