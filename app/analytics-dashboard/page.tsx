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
  Share2,
  BarChart,
  TrendingDown,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import ProtectedRoute from "@/components/protected-route"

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

interface SalesData {
  date: string
  revenue: number
  orders: number
  customers: number
}

export default function AnalyticsDashboardPage() {
  const [timeRange, setTimeRange] = useState("7d")
  const [isLoading, setIsLoading] = useState(true)
  const [analytics, setAnalytics] = useState<AnalyticsMetric[]>([])
  const [categoryInsights, setCategoryInsights] = useState<CategoryInsight[]>([])
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([])
  const [salesData, setSalesData] = useState<SalesData[]>([])

  useEffect(() => {
    // Simulate analytics processing
    setTimeout(() => {
      generateAnalytics()
      setIsLoading(false)
    }, 2000)
  }, [timeRange])

  const generateAnalytics = () => {
    const metrics: AnalyticsMetric[] = [
      {
        label: "Total Revenue",
        value: "$124,567",
        change: 12.5,
        icon: <DollarSign className="w-5 h-5" />,
        color: "text-green-500",
        trend: "up"
      },
      {
        label: "Total Orders",
        value: "1,247",
        change: 8.3,
        icon: <ShoppingBag className="w-5 h-5" />,
        color: "text-blue-500",
        trend: "up"
      },
      {
        label: "Active Users",
        value: "8,934",
        change: 15.7,
        icon: <Users className="w-5 h-5" />,
        color: "text-purple-500",
        trend: "up"
      },
      {
        label: "Conversion Rate",
        value: "3.2%",
        change: 5.2,
        icon: <TrendingUp className="w-5 h-5" />,
        color: "text-orange-500",
        trend: "up"
      },
      {
        label: "Avg Order Value",
        value: "$99.87",
        change: 2.1,
        icon: <BarChart className="w-5 h-5" />,
        color: "text-yellow-500",
        trend: "neutral"
      },
      {
        label: "Customer Satisfaction",
        value: "4.8/5",
        change: 18.9,
        icon: <Star className="w-5 h-5" />,
        color: "text-pink-500",
        trend: "up"
      },
      {
        label: "Return Rate",
        value: "2.3%",
        change: -3.4,
        icon: <TrendingDown className="w-5 h-5" />,
        color: "text-red-500",
        trend: "down"
      },
      {
        label: "Page Views",
        value: "45,678",
        change: 22.1,
        icon: <Eye className="w-5 h-5" />,
        color: "text-emerald-500",
        trend: "up"
      }
    ]

    setAnalytics(metrics)

    // Generate category insights
    const insights: CategoryInsight[] = [
      {
        category: "keyboard",
        views: 1245,
        conversions: 89,
        avgRating: 4.8,
        totalRevenue: 26750,
        growth: 15.2
      },
      {
        category: "mouse",
        views: 987,
        conversions: 67,
        avgRating: 4.9,
        totalRevenue: 5980,
        growth: 8.7
      },
      {
        category: "audio",
        views: 1567,
        conversions: 123,
        avgRating: 4.7,
        totalRevenue: 24560,
        growth: 23.4
      },
      {
        category: "monitors",
        views: 2341,
        conversions: 156,
        avgRating: 4.6,
        totalRevenue: 45670,
        growth: 18.9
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
        title: "High Return Rate Alert",
        description: "Mouse category showing 4.2% return rate, above industry average of 2.5%.",
        confidence: 0.95,
        impact: "high",
        action: "Review product quality"
      }
    ]

    setAiInsights(aiInsights)

    // Generate sales data
    const sales: SalesData[] = [
      { date: "2024-01-01", revenue: 12500, orders: 89, customers: 67 },
      { date: "2024-01-02", revenue: 13200, orders: 94, customers: 71 },
      { date: "2024-01-03", revenue: 11800, orders: 82, customers: 65 },
      { date: "2024-01-04", revenue: 14500, orders: 103, customers: 78 },
      { date: "2024-01-05", revenue: 15600, orders: 112, customers: 85 },
      { date: "2024-01-06", revenue: 14200, orders: 98, customers: 73 },
      { date: "2024-01-07", revenue: 13800, orders: 95, customers: 70 }
    ]

    setSalesData(sales)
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
        return <AlertCircle className="w-4 h-4" />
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
                <BarChart3 className="w-8 h-8 text-[#F7DD0F] animate-pulse" />
                <h1 className="text-3xl font-bold text-white">Analytics Dashboard</h1>
              </div>
              <p className="text-gray-400">Loading analytics data...</p>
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
                  <BarChart3 className="w-8 h-8 text-[#F7DD0F]" />
                  <h1 className="text-3xl font-bold text-white">Analytics Dashboard</h1>
                </div>
                <p className="text-gray-400">Comprehensive business analytics and insights</p>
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
                      <span className="text-sm text-gray-400">
                        {metric.trend === "down" ? "-" : "+"}{Math.abs(metric.change)}%
                      </span>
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

            {/* Sales Chart */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
                <LineChart className="w-5 h-5 text-[#F7DD0F]" />
                <span>Sales Trend</span>
              </h2>
              
              <Card className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      ${salesData.reduce((sum, day) => sum + day.revenue, 0).toLocaleString()}
                    </h3>
                    <p className="text-sm text-gray-400">Total Revenue</p>
                  </div>
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {salesData.reduce((sum, day) => sum + day.orders, 0)}
                    </h3>
                    <p className="text-sm text-gray-400">Total Orders</p>
                  </div>
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {salesData.reduce((sum, day) => sum + day.customers, 0)}
                    </h3>
                    <p className="text-sm text-gray-400">Total Customers</p>
                  </div>
                </div>
                
                {/* Simple bar chart representation */}
                <div className="mt-6 flex items-end justify-between h-32">
                  {salesData.map((day, index) => (
                    <div key={index} className="flex flex-col items-center">
                      <div 
                        className="w-8 bg-[#F7DD0F] rounded-t"
                        style={{ height: `${(day.revenue / 16000) * 100}%` }}
                      ></div>
                      <span className="text-xs text-gray-400 mt-2">
                        {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Category Performance */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
                <PieChart className="w-5 h-5 text-[#F7DD0F]" />
                <span>Category Performance</span>
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                        <p className="text-white font-semibold">{insight.views.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Conversions</p>
                        <p className="text-green-500 font-semibold">{insight.conversions}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Revenue</p>
                        <p className="text-white font-semibold">${insight.totalRevenue.toLocaleString()}</p>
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

            {/* AI Insights */}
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

            {/* Quick Actions */}
            <div className="bg-gradient-to-r from-[#F7DD0F]/10 to-yellow-400/10 rounded-2xl border border-[#F7DD0F]/20 p-8">
              <div className="flex items-center space-x-2 mb-6">
                <Zap className="w-6 h-6 text-[#F7DD0F]" />
                <h3 className="text-xl font-semibold text-white">Quick Actions</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">Generate Report</h4>
                  <p className="text-gray-400 text-sm">Create detailed analytics report</p>
                  <Button size="sm" className="mt-3 bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90">
                    Generate
                  </Button>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Share2 className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">Share Insights</h4>
                  <p className="text-gray-400 text-sm">Share analytics with team</p>
                  <Button size="sm" className="mt-3 bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90">
                    Share
                  </Button>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">Set Alerts</h4>
                  <p className="text-gray-400 text-sm">Configure performance alerts</p>
                  <Button size="sm" className="mt-3 bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90">
                    Configure
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
} 