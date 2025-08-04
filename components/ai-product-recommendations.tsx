"use client"

import { useState, useEffect } from "react"
import { Sparkles, TrendingUp, Star, Heart, ShoppingBag } from "lucide-react"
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

interface AIRecommendationsProps {
  products: Product[]
  onAddToCart: (product: Product) => void
  userBehavior?: {
    viewedProducts: number[]
    cartItems: number[]
    searchHistory: string[]
  }
}

interface RecommendationReason {
  type: "trending" | "similar" | "complementary" | "popular" | "personalized"
  description: string
  confidence: number
}

interface RecommendationItem {
  product: Product
  reason: RecommendationReason
  score: number
}

export default function AIProductRecommendations({ 
  products, 
  onAddToCart, 
  userBehavior = { viewedProducts: [], cartItems: [], searchHistory: [] }
}: AIRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  // AI Recommendation Algorithm
  const generateRecommendations = (): RecommendationItem[] => {
    const recommendations: RecommendationItem[] = []
    
    // Analyze user behavior patterns
    const hasViewedKeyboards = userBehavior.viewedProducts.some(id => 
      products.find(p => p.id === id)?.category === "keyboard"
    )
    const hasViewedMice = userBehavior.viewedProducts.some(id => 
      products.find(p => p.id === id)?.category === "mouse"
    )
    const hasAudioInterest = userBehavior.searchHistory.some(term => 
      term.toLowerCase().includes("audio") || term.toLowerCase().includes("headphone")
    )

    // Generate personalized recommendations
    products.forEach(product => {
      let score = 0
      let reason: RecommendationReason = {
        type: "popular",
        description: "Popular choice among customers",
        confidence: 0.7
      }

      // Trending products (high rating + recent activity)
      if (product.rating >= 4.5 && product.reviews >= 50) {
        score += 30
        reason = {
          type: "trending",
          description: "Trending with excellent reviews",
          confidence: 0.9
        }
      }

      // Similar to viewed products
      if (hasViewedKeyboards && product.category === "keyboard") {
        score += 25
        reason = {
          type: "similar",
          description: "Similar to products you've viewed",
          confidence: 0.8
        }
      }

      if (hasViewedMice && product.category === "mouse") {
        score += 25
        reason = {
          type: "similar",
          description: "Similar to products you've viewed",
          confidence: 0.8
        }
      }

      // Complementary products
      if (hasViewedKeyboards && product.category === "mouse") {
        score += 20
        reason = {
          type: "complementary",
          description: "Perfect companion to your keyboard",
          confidence: 0.75
        }
      }

      if (hasAudioInterest && product.category === "audio") {
        score += 25
        reason = {
          type: "personalized",
          description: "Based on your audio interests",
          confidence: 0.85
        }
      }

      // Discount factor
      if (product.discount > 15) {
        score += 15
        reason = {
          type: "trending",
          description: `Great deal with ${product.discount}% off`,
          confidence: 0.8
        }
      }

      // Stock availability
      if (product.inStock) {
        score += 10
      }

      // Add to recommendations if score is significant
      if (score > 20) {
        recommendations.push({
          product,
          reason,
          score
        })
      }
    })

    // Sort by score and return top recommendations
    return recommendations
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
  }

  useEffect(() => {
    setIsLoading(true)
    
    // Simulate AI processing time
    setTimeout(() => {
      const aiRecommendations = generateRecommendations()
      setRecommendations(aiRecommendations)
      setIsLoading(false)
    }, 1500)
  }, [products, userBehavior])

  const getReasonIcon = (type: string) => {
    switch (type) {
      case "trending":
        return <TrendingUp className="w-4 h-4" />
      case "similar":
        return <Sparkles className="w-4 h-4" />
      case "complementary":
        return <Heart className="w-4 h-4" />
      case "personalized":
        return <Star className="w-4 h-4" />
      default:
        return <Sparkles className="w-4 h-4" />
    }
  }

  const getReasonColor = (type: string) => {
    switch (type) {
      case "trending":
        return "text-orange-500 bg-orange-100 dark:bg-orange-900/20"
      case "similar":
        return "text-blue-500 bg-blue-100 dark:bg-blue-900/20"
      case "complementary":
        return "text-pink-500 bg-pink-100 dark:bg-pink-900/20"
      case "personalized":
        return "text-purple-500 bg-purple-100 dark:bg-purple-900/20"
      default:
        return "text-gray-500 bg-gray-100 dark:bg-gray-900/20"
    }
  }

  const filteredRecommendations = selectedCategory === "all" 
    ? recommendations 
    : recommendations.filter(item => item.product.category === selectedCategory)

  if (isLoading) {
    return (
      <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="w-8 h-8 text-[#F7DD0F] animate-pulse" />
              <h2 className="text-3xl font-bold text-white">AI Recommendations</h2>
            </div>
            <p className="text-gray-400">Analyzing your preferences...</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-800 rounded-lg h-64 mb-4"></div>
                <div className="h-4 bg-gray-800 rounded mb-2"></div>
                <div className="h-3 bg-gray-800 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="w-8 h-8 text-[#F7DD0F]" />
            <h2 className="text-3xl font-bold text-white">AI Recommendations</h2>
          </div>
          <p className="text-gray-400 mb-6">
            Personalized picks just for you
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {[
              { id: "all", name: "All" },
              { id: "keyboard", name: "Keyboards" },
              { id: "mouse", name: "Mice" },
              { id: "audio", name: "Audio" },
              { id: "speaker", name: "Speakers" },
              { id: "accessories", name: "Accessories" }
            ].map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category.id
                    ? "bg-[#F7DD0F] text-black"
                    : "bg-white/10 text-gray-300 hover:bg-[#F7DD0F]/10"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Recommendations Grid */}
        {filteredRecommendations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecommendations.map((item) => (
              <Card key={item.product.id} className="group overflow-hidden bg-white/5 backdrop-blur-sm border border-gray-200/20 hover:border-[#F7DD0F]/50 transition-all duration-300 hover:scale-105">
                {/* Product Image */}
                <div className="relative">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  
                  {/* AI Badge */}
                  <div className="absolute top-3 left-3">
                    <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getReasonColor(item.reason.type)}`}>
                      {getReasonIcon(item.reason.type)}
                      <span className="capitalize">{item.reason.type}</span>
                    </div>
                  </div>

                  {/* Discount Badge */}
                  {item.product.discount > 0 && (
                    <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      -{item.product.discount}%
                    </div>
                  )}

                  {/* Confidence Score */}
                  <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-white">
                    {Math.round(item.reason.confidence * 100)}% match
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(item.product.rating) 
                              ? "text-yellow-400 fill-current" 
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-400">
                      ({item.product.reviews})
                    </span>
                  </div>

                  <h3 className="font-semibold text-lg mb-2 text-white">
                    {item.product.name}
                  </h3>
                  
                  <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                    {item.reason.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.product.features.slice(0, 2).map((feature, index) => (
                      <span
                        key={index}
                        className="text-xs bg-[#F7DD0F]/20 text-[#F7DD0F] px-2 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Price and Action */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-white">
                        ${item.product.price}
                      </span>
                      {item.product.originalPrice > item.product.price && (
                        <span className="text-lg text-gray-500 line-through">
                          ${item.product.originalPrice}
                        </span>
                      )}
                    </div>
                    
                    <Button
                      onClick={() => onAddToCart(item.product)}
                      disabled={!item.product.inStock}
                      className="bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90 disabled:opacity-50"
                      size="sm"
                    >
                      <ShoppingBag className="w-4 h-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Sparkles className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-400">No recommendations found for this category</p>
          </div>
        )}

        {/* AI Insights */}
        {recommendations.length > 0 && (
          <div className="mt-12 p-6 bg-gradient-to-r from-[#F7DD0F]/10 to-yellow-400/10 rounded-2xl border border-[#F7DD0F]/20">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-5 h-5 text-[#F7DD0F]" />
              <h3 className="text-lg font-semibold text-white">AI Insights</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-300">
              <div>
                <p className="font-medium text-[#F7DD0F] mb-1">Based on your interests:</p>
                <p>We found {recommendations.filter(r => r.reason.type === "personalized").length} personalized picks</p>
              </div>
              <div>
                <p className="font-medium text-[#F7DD0F] mb-1">Trending now:</p>
                <p>{recommendations.filter(r => r.reason.type === "trending").length} hot products</p>
              </div>
              <div>
                <p className="font-medium text-[#F7DD0F] mb-1">Perfect matches:</p>
                <p>Average confidence: {Math.round(recommendations.reduce((acc, r) => acc + r.reason.confidence, 0) / recommendations.length * 100)}%</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
} 