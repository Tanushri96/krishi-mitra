'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Upload,
  Camera,
  Image as ImageIcon,
  Leaf,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Download,
  Share2,
  RefreshCw,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Filter,
  Info,
  Clock,
  Thermometer,
  Droplets,
  Wind,
  Sprout,
  Shield,
  FlaskConical,
  Heart
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Navigation } from '@/components/navigation'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'

type DiseaseDetection = {
  id: string
  crop: string
  disease: string
  confidence: number
  symptoms: string[]
  causes: string[]
  organicTreatment: string[]
  chemicalTreatment: string[]
  prevention: string[]
  severity: 'low' | 'medium' | 'high'
  imageUrl: string
  timestamp: string
}

type DetectionHistory = {
  id: string
  crop: string
  disease: string
  confidence: number
  severity: 'low' | 'medium' | 'high'
  date: string
  imageUrl: string
}

export default function DiseasePage() {
  const [image, setImage] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [detection, setDetection] = useState<DiseaseDetection | null>(null)
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [selectedCrop, setSelectedCrop] = useState('Tomato')
  const [history, setHistory] = useState<DetectionHistory[]>([])
  
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { user } = useAuth()
  const { toast } = useToast()

  const crops = ['Tomato', 'Rice', 'Wheat', 'Potato', 'Cotton', 'Sugarcane', 'Maize', 'Vegetables']
  
  const severityColors = {
    low: 'bg-green-100 text-green-800 border-green-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    high: 'bg-red-100 text-red-800 border-red-200'
  }

  const severityIcons = {
    low: <CheckCircle className="w-5 h-5 text-green-600" />,
    medium: <AlertTriangle className="w-5 h-5 text-yellow-600" />,
    high: <AlertTriangle className="w-5 h-5 text-red-600" />
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast({
        title: 'Invalid file',
        description: 'Please upload an image file',
        variant: 'destructive'
      })
      return
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      toast({
        title: 'File too large',
        description: 'Please upload an image smaller than 10MB',
        variant: 'destructive'
      })
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      setImage(e.target?.result as string)
      analyzeImage(file)
    }
    reader.readAsDataURL(file)
  }

  const analyzeImage = async (file: File) => {
    setIsLoading(true)
    
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock detection result
      const mockDetection: DiseaseDetection = {
        id: '1',
        crop: selectedCrop,
        disease: 'Early Blight',
        confidence: 92.5,
        symptoms: [
          'Small, dark brown to black spots on lower leaves',
          'Spots have concentric rings (target-like appearance)',
          'Yellow halos around spots',
          'Leaves eventually turn yellow and drop'
        ],
        causes: [
          'Fungal infection (Alternaria solani)',
          'Warm, humid conditions (20-30°C)',
          'Poor air circulation',
          'Overhead irrigation'
        ],
        organicTreatment: [
          'Remove and destroy infected leaves',
          'Apply neem oil spray (2%) every 7-10 days',
          'Use baking soda solution (1 tbsp per liter water)',
          'Apply compost tea as foliar spray'
        ],
        chemicalTreatment: [
          'Chlorothalonil (Bravo) - Apply at first sign of disease',
          'Mancozeb (Dithane) - Protective fungicide',
          'Azoxystrobin (Quadris) - Systemic fungicide',
          'Copper-based fungicides for organic options'
        ],
        prevention: [
          'Use disease-resistant varieties',
          'Practice crop rotation (3-4 years)',
          'Ensure proper spacing for air circulation',
          'Water at base, avoid overhead irrigation',
          'Remove plant debris after harvest'
        ],
        severity: 'medium',
        imageUrl: image || '',
        timestamp: new Date().toISOString()
      }
      
      setDetection(mockDetection)
      
      // Add to history
      const historyItem: DetectionHistory = {
        id: Date.now().toString(),
        crop: selectedCrop,
        disease: mockDetection.disease,
        confidence: mockDetection.confidence,
        severity: mockDetection.severity,
        date: new Date().toLocaleDateString(),
        imageUrl: image || ''
      }
      
      setHistory(prev => [historyItem, ...prev.slice(0, 4)])
      
      toast({
        title: 'Analysis Complete',
        description: `Detected ${mockDetection.disease} with ${mockDetection.confidence}% confidence`
      })
      
    } catch (error) {
      toast({
        title: 'Analysis Failed',
        description: 'Failed to analyze image. Please try again.',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCamera = () => {
    toast({
      title: 'Camera Access',
      description: 'Camera feature will be available soon'
    })
  }

  const handleReset = () => {
    setImage(null)
    setDetection(null)
    setZoom(1)
    setRotation(0)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleShare = () => {
    if (detection) {
      navigator.clipboard.writeText(
        `Detected ${detection.disease} in ${detection.crop} with ${detection.confidence}% confidence. Severity: ${detection.severity}`
      )
      toast({
        title: 'Copied',
        description: 'Detection results copied to clipboard'
      })
    }
  }

  const handleDownload = () => {
    toast({
      title: 'Download',
      description: 'Report download will be available soon'
    })
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600'
    if (confidence >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getConfidenceBarColor = (confidence: number) => {
    if (confidence >= 90) return 'bg-green-500'
    if (confidence >= 70) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-agricultural-green-50 to-white">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Crop Doctor</h1>
            <p className="text-gray-600">AI-powered disease detection and treatment recommendations</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              History
            </Button>
            <Button variant="outline" className="gap-2">
              <Info className="w-4 h-4" />
              Guide
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Upload and Image */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="w-5 h-5" />
                  Upload Crop Image
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Crop Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Select Crop Type</label>
                  <div className="flex flex-wrap gap-2">
                    {crops.map((crop) => (
                      <Button
                        key={crop}
                        variant={selectedCrop === crop ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedCrop(crop)}
                        className={cn(
                          selectedCrop === crop && "bg-gradient-agricultural"
                        )}
                      >
                        {crop}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Upload Area */}
                {!image ? (
                  <div
                    className={cn(
                      "border-2 border-dashed rounded-2xl p-12 text-center transition-colors",
                      isDragging
                        ? "border-agricultural-green-500 bg-agricultural-green-50"
                        : "border-gray-300 hover:border-gray-400"
                    )}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    <div className="max-w-md mx-auto">
                      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-agricultural flex items-center justify-center">
                        <Upload className="w-10 h-10 text-white" />
                      </div>
                      
                      <h3 className="text-xl font-semibold mb-2">Upload Crop Image</h3>
                      <p className="text-gray-600 mb-6">
                        Drag & drop an image of your crop, or click to browse. We support JPG, PNG, and WebP formats.
                      </p>
                      
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          className="gap-2 bg-gradient-agricultural"
                        >
                          <ImageIcon className="w-4 h-4" />
                          Browse Files
                        </Button>
                        
                        <Button
                          variant="outline"
                          className="gap-2"
                          onClick={handleCamera}
                        >
                          <Camera className="w-4 h-4" />
                          Use Camera
                        </Button>
                      </div>
                      
                      <p className="text-sm text-gray-500 mt-6">
                        Upload clear images of affected leaves, stems, or fruits for best results
                      </p>
                    </div>
                    
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileInput}
                    />
                  </div>
                ) : (
                  /* Image Preview and Controls */
                  <div className="space-y-6">
                    <div className="relative rounded-xl overflow-hidden border bg-gray-100">
                      <div className="absolute top-4 right-4 z-10 flex gap-2">
                        <Button
                          variant="secondary"
                          size="icon"
                          onClick={() => setZoom(zoom => Math.min(zoom + 0.1, 3))}
                          disabled={zoom >= 3}
                        >
                          <ZoomIn className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="secondary"
                          size="icon"
                          onClick={() => setZoom(zoom => Math.max(zoom - 0.1, 0.5))}
                          disabled={zoom <= 0.5}
                        >
                          <ZoomOut className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="secondary"
                          size="icon"
                          onClick={() => setRotation(rotation => (rotation + 90) % 360)}
                        >
                          <RotateCw className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-center min-h-[400px]">
                        <motion.img
                          src={image}
                          alt="Uploaded crop"
                          className="max-w-full max-h-[400px] object-contain"
                          style={{
                            transform: `scale(${zoom}) rotate(${rotation}deg)`,
                            transition: 'transform 0.2s ease'
                          }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-3">
                      <Button
                        variant="outline"
                        className="gap-2"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <ImageIcon className="w-4 h-4" />
                        Change Image
                      </Button>
                      
                      <Button
                        variant="outline"
                        className="gap-2"
                        onClick={handleCamera}
                      >
                        <Camera className="w-4 h-4" />
                        Take New Photo
                      </Button>
                      
                      <Button
                        variant="outline"
                        className="gap-2"
                        onClick={handleReset}
                      >
                        <RefreshCw className="w-4 h-4" />
                        Reset
                      </Button>
                      
                      {detection && (
                        <>
                          <Button
                            variant="outline"
                            className="gap-2"
                            onClick={handleShare}
                          >
                            <Share2 className="w-4 h-4" />
                            Share
                          </Button>
                          
                          <Button
                            variant="outline"
                            className="gap-2"
                            onClick={handleDownload}
                          >
                            <Download className="w-4 h-4" />
                            Download Report
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Detection Results */}
            {detection && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8"
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FlaskConical className="w-5 h-5" />
                      Detection Results
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-8">
                      {/* Disease Info */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-2xl font-bold">{detection.disease}</h3>
                              <p className="text-gray-600">Detected in {detection.crop}</p>
                            </div>
                            <div className={cn(
                              "px-3 py-1 rounded-full border flex items-center gap-2",
                              severityColors[detection.severity]
                            )}>
                              {severityIcons[detection.severity]}
                              <span className="font-medium capitalize">{detection.severity} Severity</span>
                            </div>
                          </div>
                          
                          <div className="mb-6">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium">AI Confidence</span>
                              <span className={cn("font-bold", getConfidenceColor(detection.confidence))}>
                                {detection.confidence}%
                              </span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={cn("h-full rounded-full", getConfidenceBarColor(detection.confidence))}
                                style={{ width: `${detection.confidence}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-gray-50 p-4 rounded-xl">
                          <h4 className="font-semibold mb-3">Quick Facts</h4>
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <Thermometer className="w-4 h-4 text-gray-500" />
                              <span className="text-sm">Favors 20-30°C</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Droplets className="w-4 h-4 text-gray-500" />
                              <span className="text-sm">High humidity risk</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Wind className="w-4 h-4 text-gray-500" />
                              <span className="text-sm">Wind spreads spores</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-gray-500" />
                              <span className="text-sm">Treat within 3-5 days</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Symptoms */}
                      <div>
                        <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5" />
                          Symptoms
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {detection.symptoms.map((symptom, index) => (
                            <div key={index} className="flex items-start gap-2 p-3 bg-red-50 rounded-lg">
                              <div className="w-2 h-2 rounded-full bg-red-500 mt-2"></div>
                              <span className="text-sm">{symptom}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Treatment Options */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                            <Sprout className="w-5 h-5 text-green-600" />
                            Organic Treatment
                          </h4>
                          <div className="space-y-2">
                            {detection.organicTreatment.map((treatment, index) => (
                              <div key={index} className="flex items-start gap-2 p-3 bg-green-50 rounded-lg">
                                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                                <span className="text-sm">{treatment}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                            <FlaskConical className="w-5 h-5 text-blue-600" />
                            Chemical Treatment
                          </h4>
                          <div className="space-y-2">
                            {detection.chemicalTreatment.map((treatment, index) => (
                              <div key={index} className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                                <AlertTriangle className="w-4 h-4 text-blue-600 mt-0.5" />
                                <span className="text-sm">{treatment}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      {/* Prevention */}
                      <div>
                        <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                          <Shield className="w-5 h-5 text-purple-600" />
                          Prevention Methods
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {detection.prevention.map((method, index) => (
                            <div key={index} className="flex items-start gap-2 p-3 bg-purple-50 rounded-lg">
                              <Heart className="w-4 h-4 text-purple-600 mt-0.5" />
                              <span className="text-sm">{method}</span>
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

          {/* Right Column - History and Tips */}
          <div className="space-y-6">
            {/* Analysis Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Analysis Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 mx-auto mb-4 border-4 border-agricultural-green-200 border-t-agricultural-green-500 rounded-full animate-spin"></div>
                    <p className="font-medium">Analyzing Image</p>
                    <p className="text-sm text-gray-500 mt-1">AI is examining your crop image</p>
                    <div className="mt-4 text-xs text-gray-500">
                      Checking for disease patterns...
                    </div>
                  </div>
                ) : detection ? (
                  <div className="text-center py-4">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <p className="font-medium">Analysis Complete</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {detection.disease} detected
                    </p>
                    <Button
                      variant="outline"
                      className="mt-4 w-full"
                      onClick={handleReset}
                    >
                      Analyze Another Image
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="font-medium">Ready to Analyze</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Upload a crop image to begin
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Detection History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="w-5 h-5" />
                  Recent Scans
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-3 rounded-lg border hover:bg-gray-50 cursor-pointer"
                      onClick={() => {
                        // In production, load this detection
                        toast({
                          title: 'Loading',
                          description: `Loading ${item.disease} detection`
                        })
                      }}
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.crop}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Leaf className="w-6 h-6 text-gray-400" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{item.crop}</div>
                        <div className="text-sm text-gray-600">{item.disease}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <div className={cn(
                            "px-2 py-0.5 rounded text-xs",
                            severityColors[item.severity]
                          )}>
                            {item.severity}
                          </div>
                          <div className="text-xs text-gray-500">{item.confidence}%</div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">{item.date}</div>
                    </div>
                  ))}
                  
                  {history.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <p>No scan history yet</p>
                      <p className="text-sm mt-1">Your scans will appear here</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="w-5 h-5" />
                  Tips for Best Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-agricultural-green-500 mt-2"></div>
                    <span className="text-sm">Take photos in good natural light</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-agricultural-green-500 mt-2"></div>
                    <span className="text-sm">Focus on affected leaves or fruits</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-agricultural-green-500 mt-2"></div>
                    <span className="text-sm">Include both healthy and diseased parts</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-agricultural-green-500 mt-2"></div>
                    <span className="text-sm">Upload multiple angles if possible</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-agricultural-green-500 mt-2"></div>
                    <span className="text-sm">Select correct crop type for accuracy</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}