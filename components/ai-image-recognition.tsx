"use client"

import { useState, useRef } from "react"
import { Upload, Camera, Search, Sparkles, X, Image as ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface Product {
  id: number
  name: string
  price: number
  originalPrice: number
  image: string
  category: string
  rating: number
  reviews: number
  description: string
  features: string[]
  inStock: boolean
  discount: number
}

interface AIImageRecognitionProps {
  products: Product[]
  onAddToCart: (product: Product) => void
  isOpen?: boolean
  onToggle?: () => void
}

interface RecognitionResult {
  product: Product
  confidence: number
  reason: string
}

export default function AIImageRecognition({ products, onAddToCart, isOpen: externalIsOpen, onToggle }: AIImageRecognitionProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false)
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen
  const setIsOpen = onToggle || setInternalIsOpen
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [recognitionResults, setRecognitionResults] = useState<RecognitionResult[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
        processImage(file)
      }
      reader.readAsDataURL(file)
    }
  }

  const processImage = async (file: File) => {
    setIsProcessing(true)
    
    // Simulate AI image processing
    setTimeout(() => {
      // Mock AI recognition logic
      const results: RecognitionResult[] = []
      
      // Analyze image characteristics (in real app, this would use computer vision)
      const fileName = file.name.toLowerCase()
      const fileSize = file.size
      
      // Simple heuristic-based recognition
      if (fileName.includes("keyboard") || fileSize > 500000) {
        const keyboard = products.find(p => p.category === "keyboard")
        if (keyboard) {
          results.push({
            product: keyboard,
            confidence: 0.85,
            reason: "Detected keyboard-like features in image"
          })
        }
      }
      
      if (fileName.includes("mouse") || fileSize < 300000) {
        const mouse = products.find(p => p.category === "mouse")
        if (mouse) {
          results.push({
            product: mouse,
            confidence: 0.78,
            reason: "Detected mouse-like features in image"
          })
        }
      }
      
      if (fileName.includes("headphone") || fileName.includes("audio")) {
        const headphones = products.find(p => p.category === "audio")
        if (headphones) {
          results.push({
            product: headphones,
            confidence: 0.92,
            reason: "Detected audio equipment features"
          })
        }
      }
      
      // Add some random recommendations if no specific matches
      if (results.length === 0) {
        const randomProducts = products
          .sort(() => 0.5 - Math.random())
          .slice(0, 3)
          .map(product => ({
            product,
            confidence: Math.random() * 0.3 + 0.4,
            reason: "Similar visual characteristics detected"
          }))
        results.push(...randomProducts)
      }
      
      setRecognitionResults(results)
      setIsProcessing(false)
    }, 2000)
  }

  const handleCameraCapture = () => {
    // In a real implementation, this would open the camera
    alert("Camera capture would be implemented here")
  }

  const clearImage = () => {
    setUploadedImage(null)
    setRecognitionResults([])
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <>
      {/* Image Recognition Button */}
      <Button
        onClick={() => setIsOpen(true)}
        variant="ghost"
        size="sm"
        className="p-2 rounded-full bg-white/10 text-gray-300 hover:bg-[#F7DD0F]/10 hover:text-[#F7DD0F] transition-all duration-200"
        aria-label="AI Image Recognition"
      >
        <Camera className="w-5 h-5" />
      </Button>

      {/* Image Recognition Main Content */}
      {isOpen && (
        <div className="w-full h-full bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-2xl border border-gray-200 dark:border-gray-700">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-[#F7DD0F] to-yellow-400 rounded-full flex items-center justify-center">
                  <Camera className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    AI Image Recognition
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Upload an image to find similar products
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Upload Area */}
            <div className="mb-8">
              {!uploadedImage ? (
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#F7DD0F] to-yellow-400 rounded-full flex items-center justify-center">
                      <Upload className="w-8 h-8 text-black" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Upload Product Image
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        Upload an image of a product to find similar items
                      </p>
                    </div>
                    <div className="flex space-x-3">
                      <Button
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Image
                      </Button>
                      <Button
                        onClick={handleCameraCapture}
                        variant="outline"
                      >
                        <Camera className="w-4 h-4 mr-2" />
                        Take Photo
                      </Button>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <img
                      src={uploadedImage}
                      alt="Uploaded product"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <button
                      onClick={clearImage}
                      className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {isProcessing && (
                    <div className="text-center py-8">
                      <div className="flex items-center justify-center space-x-2 mb-4">
                        <Sparkles className="w-6 h-6 text-[#F7DD0F] animate-pulse" />
                        <span className="text-lg font-semibold text-gray-900 dark:text-white">
                          AI is analyzing your image...
                        </span>
                      </div>
                      <div className="flex space-x-1 justify-center">
                        <div className="w-2 h-2 bg-[#F7DD0F] rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-[#F7DD0F] rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                        <div className="w-2 h-2 bg-[#F7DD0F] rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Recognition Results */}
            {recognitionResults.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-4">
                  <Sparkles className="w-5 h-5 text-[#F7DD0F]" />
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                    AI Recognition Results
                  </h4>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recognitionResults.map((result, index) => (
                    <Card key={index} className="p-4 bg-white/5 backdrop-blur-sm border border-gray-200/20 hover:border-[#F7DD0F]/50 transition-all duration-300">
                      <div className="relative mb-3">
                        <img
                          src={result.product.image}
                          alt={result.product.name}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-white">
                          {Math.round(result.confidence * 100)}% match
                        </div>
                      </div>
                      
                      <h5 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {result.product.name}
                      </h5>
                      
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {result.reason}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-[#F7DD0F]">
                          ${result.product.price}
                        </span>
                        <Button
                          onClick={() => onAddToCart(result.product)}
                          size="sm"
                          className="bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90"
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

                         {/* Instructions */}
             <div className="mt-12 p-4 bg-gradient-to-r from-[#F7DD0F]/10 to-yellow-400/10 rounded-lg border border-[#F7DD0F]/20">
               <div className="flex items-start space-x-3">
                 <ImageIcon className="w-5 h-5 text-[#F7DD0F] mt-0.5" />
                 <div>
                   <h5 className="font-semibold text-gray-900 dark:text-white mb-1">
                     How it works
                   </h5>
                   <p className="text-sm text-gray-600 dark:text-gray-400">
                     Our AI analyzes the visual features of your uploaded image and finds products with similar characteristics. 
                     The confidence score indicates how well each product matches your image.
                   </p>
                 </div>
               </div>
                           </div>
         </div>
       )}
     </>
   )
} 