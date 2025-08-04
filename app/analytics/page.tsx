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
  Zap,
  Brain,
  Cpu,
  Database,
  LineChart,
  PieChart,
  Gauge,
  Clock,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Calendar,
  RefreshCw,
  Download,
  Share2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import ProtectedRoute from "@/components/protected-route"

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

interface AnalyticsMetric {
  label: string
  value: string | number
  change: number
  icon: React.ReactNode
  color: string
  trend: "up" | "down" | "neutral"
}

interface CategoryInsight {
  category: string
  views: number
  conversions: number
  avgRating: number
  totalRevenue: number
  growth: number
}

interface AIInsight {
  type: "recommendation" | "trend" | "alert" | "prediction"
  title: string
  description: string
  confidence: number
  impact: "high" | "medium" | "low"
  action?: string
}

export default function AIAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("7d")
  const [isLoading, setIsLoading] = useState(true)
  const [analytics, setAnalytics] = useState<AnalyticsMetric[]>([])
  const [categoryInsights, setCategoryInsights] = useState<CategoryInsight[]>([])
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([])
  const [selectedMetric, setSelectedMetric] = useState("all")

  // Mock data for demonstration
  const mockProducts: Product[] = [
    {
      id: 1,
      name: "DopeTech Mechanical Keyboard",
      price: 299.99,
      originalPrice: 349.99,
      image: "/products/keyboard.png",
      category: "keyboard",
      rating: 4.8,
      reviews: 124,
      description: "Premium mechanical keyboard with Cherry MX switches",
      features: ["RGB Backlight", "Wireless", "Programmable Keys"],
      inStock: true,
      discount: 14
    },
    {
      id: 2,
      name: "DopeTech Gaming Mouse",
      price: 89.99,
      originalPrice: 119.99,
      image: "/products/Screenshot 2025-08-02 215024.png",
      category: "mouse",
      rating: 4.9,
      reviews: 89,
      description: "High-precision gaming mouse with 25,600 DPI",
      features: ["25,600 DPI", "RGB", "Programmable Buttons"],
      inStock: true,
      discount: 25
    },
    {
      id: 3,
      name: "DopeTech Wireless Headphones",
      price: 199.99,
      originalPrice: 249.99,
      image: "/products/Screenshot 2025-08-02 215007.png",
      category: "audio",
      rating: 4.7,
      reviews: 156,
      description: "Studio-grade wireless headphones with ANC",
      features: ["Active Noise Cancellation", "40h Battery", "Bluetooth 5.0"],
      inStock: true,
      discount: 20
    }
  ]

  const mockUserBehavior: UserBehavior = {
    viewedProducts: [1, 2, 3, 1, 2],
    cartItems: [1, 3],
    searchHistory: ["keyboard", "gaming", "wireless", "mechanical"]
  }

  useEffect(() => {
    // Simulate AI analytics processing
    setTimeout(() => {
      generateAnalytics()
      setIsLoading(false)
    }, 2000)
  }, [timeRange])

  const generateAnalytics = () => {
    const totalViews = mockUserBehavior.viewedProducts.length
    const totalCartItems = mockUserBehavior.cartItems.length
    const totalSearches = mockUserBehavior.searchHistory.length
    const avgRating = mockProducts.reduce((acc, p) => acc + p.rating, 0) / mockProducts.length
    const totalRevenue = mockProducts.reduce((acc, p) => acc + p.price, 0)
    const conversionRate = totalViews > 0 ? (totalCartItems / totalViews * 100) : 0
    const engagementScore = Math.min(100, (totalViews + totalSearches + totalCartItems) * 10)

    const metrics: AnalyticsMetric[] = [
      {
        label: "Total Views",
        value: totalViews,
        change: 12.5,
        icon: <Eye className="w-5 h-5" />,
        color: "text-blue-500",
        trend: "up"
      },
      {
        label: "Cart Additions",
        value: totalCartItems,
        change: 8.3,
        icon: <ShoppingBag className="w-5 h-5" />,
        color: "text-green-500",
        trend: "up"
      },
      {
        label: "Search Queries",
        value: totalSearches,
        change: 15.7,
        icon: <Target className="w-5 h-5" />,
        color: "text-purple-500",
        trend: "up"
      },
      {
        label: "Conversion Rate",
        value: `${conversionRate.toFixed(1)}%`,
        change: 5.2,
        icon: <TrendingUp className="w-5 h-5" />,
        color: "text-orange-500",
        trend: "up"
      },
      {
        label: "Avg Rating",
        value: avgRating.toFixed(1),
        change: 2.1,
        icon: <Star className="w-5 h-5" />,
        color: "text-yellow-500",
        trend: "neutral"
      },
      {
        label: "Engagement Score",
        value: engagementScore,
        change: 18.9,
        icon: <Activity className="w-5 h-5" />,
        color: "text-pink-500",
        trend: "up"
      },
      {
        label: "AI Accuracy",
        value: "87.3%",
        change: 3.4,
        icon: <Brain className="w-5 h-5" />,
        color: "text-indigo-500",
        trend: "up"
      },
      {
        label: "Revenue Generated",
        value: `$${totalRevenue.toFixed(0)}`,
        change: 22.1,
        icon: <DollarSign className="w-5 h-5" />,
        color: "text-emerald-500",
        trend: "up"
      }
    ]

    setAnalytics(metrics)

    // Generate category insights
    const insights: CategoryInsight[] = [
      {
        category: "keyboard",
        views: 45,
        conversions: 12,
        avgRating: 4.8,
        totalRevenue: 3599.88,
        growth: 15.2
      },
      {
        category: "mouse",
        views: 38,
        conversions: 8,
        avgRating: 4.9,
        totalRevenue: 719.92,
        growth: 8.7
      },
      {
        category: "audio",
        views: 52,
        conversions: 15,
        avgRating: 4.7,
        totalRevenue: 2999.85,
        growth: 23.4
      }
    ]

    setCategoryInsights(insights)

    // Generate AI insights
    const aiInsights: AIInsight[] = [
      {
        type: "recommendation",
        title: "Keyboard Category Trending",
        description: "Mechanical keyboards showing 15% increase in engagement. Consider promoting premium models.",
        confidence: 0.92,
        impact: "high",
        action: "Increase keyboard inventory"
      },
      {
        type: "trend",
        title: "Voice Search Adoption",
        description: "Voice search usage increased by 45% this week. Users prefer hands-free shopping.",
        confidence: 0.87,
        impact: "medium",
        action: "Optimize voice commands"
      },
      {
        type: "prediction",
        title: "Revenue Forecast",
        description: "AI predicts 23% revenue growth next month based on current trends and user behavior.",
        confidence: 0.78,
        impact: "high"
      },
      {
        type: "alert",
        title: "Image Recognition Success",
        description: "Image recognition accuracy improved to 87.3%. Users finding products 3x faster.",
        confidence: 0.95,
        impact: "medium"
      }
    ]

    setAiInsights(aiInsights)
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <ArrowUpRight className="w-4 h-4 text-green-500" />
      case "down":
        return <ArrowDownRight className="w-4 h-4 text-red-500" />
      default:
        return <TrendingUp className="w-4 h-4 text-gray-500" />
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "text-red-500 bg-red-100 dark:bg-red-900/20"
      case "medium":
        return "text-yellow-500 bg-yellow-100 dark:bg-yellow-900/20"
      case "low":
        return "text-green-500 bg-green-100 dark:bg-green-900/20"
      default:
        return "text-gray-500 bg-gray-100 dark:bg-gray-900/20"
    }
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "recommendation":
        return <Sparkles className="w-4 h-4" />
      case "trend":
        return <TrendingUp className="w-4 h-4" />
      case "alert":
        return <Zap className="w-4 h-4" />
      case "prediction":
        return <Brain className="w-4 h-4" />
      default:
        return <BarChart3 className="w-4 h-4" />
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-b from-black to-gray-900">
        {isLoading ? (
          <div className="max-w-7xl mx-auto px-8 py-8">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <Brain className="w-8 h-8 text-[#F7DD0F] animate-pulse" />
                <h1 className="text-3xl font-bold text-white">AI Analytics Dashboard</h1>
              </div>
              <p className="text-gray-400">Processing AI insights...</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-800 rounded-lg h-32 mb-4"></div>
                  <div className="h-4 bg-gray-800 rounded mb-2"></div>
                  <div className="h-3 bg-gray-800 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-8 py-8">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Brain className="w-8 h-8 text-[#F7DD0F]" />
                  <h1 className="text-3xl font-bold text-white">AI Analytics Dashboard</h1>
                </div>
                <p className="text-gray-400">Real-time insights powered by artificial intelligence</p>
              </div>
              
              <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-32 bg-white/10 border-gray-200/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24h">Last 24h</SelectItem>
                    <SelectItem value="7d">Last 7 days</SelectItem>
                    <SelectItem value="30d">Last 30 days</SelectItem>
                    <SelectItem value="90d">Last 90 days</SelectItem>
                  </SelectContent>
                </Select>
                
                <Button variant="outline" size="sm" className="bg-white/10 border-gray-200/20 text-white">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
                
                <Button size="sm" className="bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {analytics.map((metric, index) => (
                <Card key={index} className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20 hover:border-[#F7DD0F]/50 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-white/10 ${metric.color}`}>
                      {metric.icon}
                    </div>
                    <div className="flex items-center space-x-1">
                      {getTrendIcon(metric.trend)}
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

            {/* AI Insights Section */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white flex items-center space-x-2">
                  <Brain className="w-5 h-5 text-[#F7DD0F]" />
                  <span>AI Insights</span>
                </h2>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400">Confidence:</span>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {aiInsights.map((insight, index) => (
                  <Card key={index} className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div className={`p-2 rounded-lg ${getImpactColor(insight.impact)}`}>
                          {getInsightIcon(insight.type)}
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">{insight.title}</h4>
                          <p className="text-sm text-gray-400">{insight.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-medium text-[#F7DD0F]">
                          {Math.round(insight.confidence * 100)}%
                        </span>
                        <div className={`text-xs px-2 py-1 rounded-full mt-1 ${getImpactColor(insight.impact)}`}>
                          {insight.impact}
                        </div>
                      </div>
                    </div>
                    
                    {insight.action && (
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200/20">
                        <span className="text-sm text-gray-400">Recommended Action:</span>
                        <Button size="sm" className="bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90">
                          {insight.action}
                        </Button>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>

            {/* Category Performance */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
                <PieChart className="w-5 h-5 text-[#F7DD0F]" />
                <span>Category Performance</span>
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {categoryInsights.map((insight, index) => (
                  <Card key={index} className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg font-semibold text-white capitalize">
                        {insight.category}
                      </h4>
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-white font-medium">
                          {insight.avgRating.toFixed(1)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div>
                        <p className="text-gray-400">Views</p>
                        <p className="text-white font-semibold">{insight.views}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Conversions</p>
                        <p className="text-green-500 font-semibold">{insight.conversions}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Revenue</p>
                        <p className="text-white font-semibold">${insight.totalRevenue.toFixed(0)}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Growth</p>
                        <p className="text-green-500 font-semibold">+{insight.growth}%</p>
                      </div>
                    </div>
                    
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-[#F7DD0F] h-2 rounded-full" 
                        style={{ width: `${(insight.conversions / insight.views) * 100}%` }}
                      ></div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* AI Performance Metrics */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
                <Cpu className="w-5 h-5 text-[#F7DD0F]" />
                <span>AI Performance Metrics</span>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                  <div className="text-center">
                    <Gauge className="w-12 h-12 text-[#F7DD0F] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">87.3%</h3>
                    <p className="text-sm text-gray-400">Recommendation Accuracy</p>
                  </div>
                </Card>
                
                <Card className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                  <div className="text-center">
                    <Clock className="w-12 h-12 text-[#F7DD0F] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">1.2s</h3>
                    <p className="text-sm text-gray-400">Avg Response Time</p>
                  </div>
                </Card>
                
                <Card className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                  <div className="text-center">
                    <Database className="w-12 h-12 text-[#F7DD0F] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">2.4M</h3>
                    <p className="text-sm text-gray-400">Data Points Analyzed</p>
                  </div>
                </Card>
                
                <Card className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                  <div className="text-center">
                    <LineChart className="w-12 h-12 text-[#F7DD0F] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">94.1%</h3>
                    <p className="text-sm text-gray-400">Prediction Accuracy</p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Action Items */}
            <div className="bg-gradient-to-r from-[#F7DD0F]/10 to-yellow-400/10 rounded-2xl border border-[#F7DD0F]/20 p-8">
              <div className="flex items-center space-x-2 mb-6">
                <Zap className="w-6 h-6 text-[#F7DD0F]" />
                <h3 className="text-xl font-semibold text-white">AI-Powered Actions</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">Optimize Inventory</h4>
                  <p className="text-gray-400 text-sm">AI suggests increasing keyboard stock by 25%</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">Personalize Experience</h4>
                  <p className="text-gray-400 text-sm">Customize recommendations for 1,247 users</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">Predict Trends</h4>
                  <p className="text-gray-400 text-sm">Forecast 23% revenue growth next month</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
} 