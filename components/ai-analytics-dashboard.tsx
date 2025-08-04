"use client"

import { useState, useEffect } from "react"
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  Eye, 
  Star, 
  Sparkles, 
  BarChart3, 
  Activity,
  Target,
  Zap
} from "lucide-react"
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

interface UserBehavior {
  viewedProducts: number[]
  cartItems: number[]
  searchHistory: string[]
}

interface AIAnalyticsProps {
  products: Product[]
  userBehavior: UserBehavior
  cart: any[]
}

interface AnalyticsMetric {
  label: string
  value: string | number
  change: number
  icon: React.ReactNode
  color: string
}

interface CategoryInsight {
  category: string
  views: number
  conversions: number
  avgRating: number
  totalRevenue: number
}

export default function AIAnalyticsDashboard({ products, userBehavior, cart }: AIAnalyticsProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [analytics, setAnalytics] = useState<AnalyticsMetric[]>([])
  const [categoryInsights, setCategoryInsights] = useState<CategoryInsight[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate AI analytics processing
    setTimeout(() => {
      generateAnalytics()
      setIsLoading(false)
    }, 2000)
  }, [products, userBehavior, cart])

  const generateAnalytics = () => {
    // Calculate metrics
    const totalProducts = products.length
    const totalViews = userBehavior.viewedProducts.length
    const totalCartItems = userBehavior.cartItems.length
    const totalSearches = userBehavior.searchHistory.length
    const avgRating = products.reduce((acc, p) => acc + p.rating, 0) / products.length
    const totalRevenue = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0)
    
    // Calculate conversion rate
    const conversionRate = totalViews > 0 ? (totalCartItems / totalViews * 100) : 0
    
    // Calculate engagement score
    const engagementScore = Math.min(100, (totalViews + totalSearches + totalCartItems) * 10)

    const metrics: AnalyticsMetric[] = [
      {
        label: "Total Views",
        value: totalViews,
        change: 12.5,
        icon: <Eye className="w-5 h-5" />,
        color: "text-blue-500"
      },
      {
        label: "Cart Additions",
        value: totalCartItems,
        change: 8.3,
        icon: <ShoppingBag className="w-5 h-5" />,
        color: "text-green-500"
      },
      {
        label: "Search Queries",
        value: totalSearches,
        change: 15.7,
        icon: <Target className="w-5 h-5" />,
        color: "text-purple-500"
      },
      {
        label: "Conversion Rate",
        value: `${conversionRate.toFixed(1)}%`,
        change: 5.2,
        icon: <TrendingUp className="w-5 h-5" />,
        color: "text-orange-500"
      },
      {
        label: "Avg Rating",
        value: avgRating.toFixed(1),
        change: 2.1,
        icon: <Star className="w-5 h-5" />,
        color: "text-yellow-500"
      },
      {
        label: "Engagement Score",
        value: engagementScore,
        change: 18.9,
        icon: <Activity className="w-5 h-5" />,
        color: "text-pink-500"
      }
    ]

    setAnalytics(metrics)

    // Generate category insights
    const categoryData = products.reduce((acc, product) => {
      const category = product.category
      if (!acc[category]) {
        acc[category] = {
          category,
          views: 0,
          conversions: 0,
          avgRating: 0,
          totalRevenue: 0,
          count: 0
        }
      }
      
      acc[category].count++
      acc[category].avgRating += product.rating
      acc[category].totalRevenue += product.price
      
      return acc
    }, {} as Record<string, any>)

    // Calculate views and conversions per category
    userBehavior.viewedProducts.forEach(productId => {
      const product = products.find(p => p.id === productId)
      if (product && categoryData[product.category]) {
        categoryData[product.category].views++
      }
    })

    userBehavior.cartItems.forEach(productId => {
      const product = products.find(p => p.id === productId)
      if (product && categoryData[product.category]) {
        categoryData[product.category].conversions++
      }
    })

    const insights = Object.values(categoryData).map((cat: any) => ({
      category: cat.category,
      views: cat.views,
      conversions: cat.conversions,
      avgRating: cat.avgRating / cat.count,
      totalRevenue: cat.totalRevenue
    }))

    setCategoryInsights(insights)
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      keyboard: "text-blue-500",
      mouse: "text-green-500", 
      audio: "text-purple-500",
      speaker: "text-orange-500",
      accessories: "text-pink-500"
    }
    return colors[category as keyof typeof colors] || "text-gray-500"
  }

  const getPerformanceColor = (value: number, threshold: number) => {
    return value >= threshold ? "text-green-500" : "text-red-500"
  }

  if (isLoading) {
    return (
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <BarChart3 className="w-8 h-8 text-[#F7DD0F] animate-pulse" />
              <h2 className="text-3xl font-bold text-white">AI Analytics</h2>
            </div>
            <p className="text-gray-400">Processing insights...</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-800 rounded-lg h-32 mb-4"></div>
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
    <section className="py-16 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <BarChart3 className="w-8 h-8 text-[#F7DD0F]" />
            <h2 className="text-3xl font-bold text-white">AI Analytics Dashboard</h2>
          </div>
          <p className="text-gray-400 mb-6">
            Real-time insights powered by artificial intelligence
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {analytics.map((metric, index) => (
            <Card key={index} className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20 hover:border-[#F7DD0F]/50 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-white/10 ${metric.color}`}>
                  {metric.icon}
                </div>
                <div className="text-right">
                  <span className="text-sm text-gray-400">+{metric.change}%</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">
                  {metric.value}
                </h3>
                <p className="text-sm text-gray-400">
                  {metric.label}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Category Insights */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#F7DD0F]" />
            <span>Category Performance</span>
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {categoryInsights.map((insight, index) => (
              <Card key={index} className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                <div className="flex items-center justify-between mb-4">
                  <h4 className={`text-lg font-semibold capitalize ${getCategoryColor(insight.category)}`}>
                    {insight.category}
                  </h4>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span className="text-white font-medium">
                      {insight.avgRating.toFixed(1)}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400">Views</p>
                    <p className="text-white font-semibold">{insight.views}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Conversions</p>
                    <p className={`font-semibold ${getPerformanceColor(insight.conversions, 1)}`}>
                      {insight.conversions}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400">Revenue</p>
                    <p className="text-white font-semibold">${insight.totalRevenue.toFixed(0)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Conv. Rate</p>
                    <p className={`font-semibold ${getPerformanceColor(insight.views > 0 ? (insight.conversions / insight.views * 100) : 0, 10)}`}>
                      {insight.views > 0 ? ((insight.conversions / insight.views) * 100).toFixed(1) : 0}%
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* AI Insights Summary */}
        <div className="bg-gradient-to-r from-[#F7DD0F]/10 to-yellow-400/10 rounded-2xl border border-[#F7DD0F]/20 p-8">
          <div className="flex items-center space-x-2 mb-6">
            <Zap className="w-6 h-6 text-[#F7DD0F]" />
            <h3 className="text-xl font-semibold text-white">AI Insights</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">Top Performing Category</h4>
              <p className="text-gray-400">
                {categoryInsights.length > 0 
                  ? categoryInsights.reduce((max, cat) => cat.conversions > max.conversions ? cat : max).category
                  : "No data"
                }
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">User Engagement</h4>
              <p className="text-gray-400">
                {userBehavior.viewedProducts.length + userBehavior.cartItems.length + userBehavior.searchHistory.length} interactions
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">Recommendation Accuracy</h4>
              <p className="text-gray-400">
                {Math.round((userBehavior.cartItems.length / Math.max(userBehavior.viewedProducts.length, 1)) * 100)}% success rate
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 