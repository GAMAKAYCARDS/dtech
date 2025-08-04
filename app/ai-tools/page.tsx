"use client"

import { useState, useEffect } from "react"
import { 
  Brain, 
  Cpu, 
  Database, 
  LineChart, 
  PieChart, 
  Gauge, 
  Clock, 
  DollarSign,
  TrendingUp,
  Users,
  ShoppingBag,
  Eye,
  Star,
  Activity,
  Target,
  Zap,
  Sparkles,
  BarChart3,
  Settings,
  Play,
  Pause,
  RotateCcw,
  Download,
  Share2,
  Filter,
  Search,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Info
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import ProtectedRoute from "@/components/protected-route"

interface AITool {
  id: string
  name: string
  description: string
  status: "active" | "inactive" | "error"
  performance: number
  accuracy: number
  lastUpdated: string
  icon: React.ReactNode
  category: "monitoring" | "optimization" | "prediction" | "analysis"
}

interface PerformanceMetric {
  name: string
  value: number
  target: number
  unit: string
  trend: "up" | "down" | "stable"
  status: "good" | "warning" | "critical"
}

export default function AIToolsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isMonitoring, setIsMonitoring] = useState(true)
  const [aiTools, setAiTools] = useState<AITool[]>([])
  const [performanceMetrics, setPerformanceMetrics] = useState<PerformanceMetric[]>([])

  useEffect(() => {
    // Initialize AI tools
    const tools: AITool[] = [
      {
        id: "chat-assistant",
        name: "AI Chat Assistant",
        description: "Natural language processing for customer support",
        status: "active",
        performance: 94.2,
        accuracy: 87.3,
        lastUpdated: "2 minutes ago",
        icon: <Brain className="w-5 h-5" />,
        category: "monitoring"
      },
      {
        id: "voice-search",
        name: "Voice Search Engine",
        description: "Speech recognition and voice command processing",
        status: "active",
        performance: 89.7,
        accuracy: 92.1,
        lastUpdated: "1 minute ago",
        icon: <Search className="w-5 h-5" />,
        category: "monitoring"
      },
      {
        id: "image-recognition",
        name: "Image Recognition",
        description: "Computer vision for product identification",
        status: "active",
        performance: 91.5,
        accuracy: 87.3,
        lastUpdated: "3 minutes ago",
        icon: <Eye className="w-5 h-5" />,
        category: "analysis"
      },
      {
        id: "recommendation-engine",
        name: "Recommendation Engine",
        description: "Personalized product suggestions",
        status: "active",
        performance: 96.8,
        accuracy: 89.4,
        lastUpdated: "5 minutes ago",
        icon: <Target className="w-5 h-5" />,
        category: "optimization"
      },
      {
        id: "price-optimization",
        name: "Price Optimization",
        description: "Dynamic pricing based on market analysis",
        status: "active",
        performance: 88.3,
        accuracy: 85.7,
        lastUpdated: "10 minutes ago",
        icon: <DollarSign className="w-5 h-5" />,
        category: "prediction"
      },
      {
        id: "trend-prediction",
        name: "Trend Prediction",
        description: "Market trend analysis and forecasting",
        status: "active",
        performance: 82.9,
        accuracy: 78.6,
        lastUpdated: "15 minutes ago",
        icon: <TrendingUp className="w-5 h-5" />,
        category: "prediction"
      }
    ]

    setAiTools(tools)

    // Initialize performance metrics
    const metrics: PerformanceMetric[] = [
      {
        name: "Response Time",
        value: 1.2,
        target: 2.0,
        unit: "seconds",
        trend: "up",
        status: "good"
      },
      {
        name: "Accuracy Rate",
        value: 87.3,
        target: 90.0,
        unit: "%",
        trend: "up",
        status: "warning"
      },
      {
        name: "Uptime",
        value: 99.8,
        target: 99.9,
        unit: "%",
        trend: "stable",
        status: "good"
      },
      {
        name: "Data Processing",
        value: 2.4,
        target: 3.0,
        unit: "M records/sec",
        trend: "up",
        status: "good"
      },
      {
        name: "Error Rate",
        value: 0.3,
        target: 0.1,
        unit: "%",
        trend: "down",
        status: "critical"
      },
      {
        name: "User Satisfaction",
        value: 94.2,
        target: 95.0,
        unit: "%",
        trend: "up",
        status: "warning"
      }
    ]

    setPerformanceMetrics(metrics)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-green-500 bg-green-100 dark:bg-green-900/20"
      case "inactive":
        return "text-gray-500 bg-gray-100 dark:bg-gray-900/20"
      case "error":
        return "text-red-500 bg-red-100 dark:bg-red-900/20"
      default:
        return "text-gray-500 bg-gray-100 dark:bg-gray-900/20"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="w-4 h-4" />
      case "inactive":
        return <Pause className="w-4 h-4" />
      case "error":
        return <XCircle className="w-4 h-4" />
      default:
        return <Info className="w-4 h-4" />
    }
  }

  const getMetricStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "text-green-500"
      case "warning":
        return "text-yellow-500"
      case "critical":
        return "text-red-500"
      default:
        return "text-gray-500"
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case "down":
        return <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />
      default:
        return <TrendingUp className="w-4 h-4 text-gray-500" />
    }
  }

  const filteredTools = selectedCategory === "all" 
    ? aiTools 
    : aiTools.filter(tool => tool.category === selectedCategory)

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-8 py-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Cpu className="w-8 h-8 text-[#F7DD0F]" />
                <h1 className="text-3xl font-bold text-white">AI Tools & Measurement</h1>
              </div>
              <p className="text-gray-400">Monitor and optimize AI performance across all systems</p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-400">Live Monitoring</span>
                <Switch 
                  checked={isMonitoring} 
                  onCheckedChange={setIsMonitoring}
                  className="data-[state=checked]:bg-[#F7DD0F]"
                />
              </div>
              
              <Button variant="outline" size="sm" className="bg-white/10 border-gray-200/20 text-white">
                <RotateCcw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              
              <Button size="sm" className="bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          {/* Performance Overview */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
              <Gauge className="w-5 h-5 text-[#F7DD0F]" />
              <span>Performance Overview</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {performanceMetrics.map((metric, index) => (
                <Card key={index} className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-white">{metric.name}</h3>
                    {getTrendIcon(metric.trend)}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-white">
                        {metric.value}{metric.unit}
                      </span>
                      <span className={`text-sm font-medium ${getMetricStatusColor(metric.status)}`}>
                        {metric.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Target: {metric.target}{metric.unit}</span>
                      <span className="text-gray-400">
                        {metric.value >= metric.target ? "+" : "-"}{Math.abs(metric.value - metric.target).toFixed(1)}
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          metric.status === "good" ? "bg-green-500" :
                          metric.status === "warning" ? "bg-yellow-500" : "bg-red-500"
                        }`}
                        style={{ width: `${Math.min((metric.value / metric.target) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* AI Tools Monitoring */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white flex items-center space-x-2">
                <Brain className="w-5 h-5 text-[#F7DD0F]" />
                <span>AI Tools Monitoring</span>
              </h2>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40 bg-white/10 border-gray-200/20 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="monitoring">Monitoring</SelectItem>
                  <SelectItem value="optimization">Optimization</SelectItem>
                  <SelectItem value="prediction">Prediction</SelectItem>
                  <SelectItem value="analysis">Analysis</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredTools.map((tool) => (
                <Card key={tool.id} className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${getStatusColor(tool.status)}`}>
                        {tool.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{tool.name}</h3>
                        <p className="text-sm text-gray-400">{tool.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(tool.status)}
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(tool.status)}`}>
                        {tool.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                    <div>
                      <p className="text-gray-400">Performance</p>
                      <p className="text-white font-semibold">{tool.performance}%</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Accuracy</p>
                      <p className="text-white font-semibold">{tool.accuracy}%</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">Updated: {tool.lastUpdated}</span>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="bg-white/10 border-gray-200/20 text-white">
                        <Settings className="w-3 h-3" />
                      </Button>
                      <Button size="sm" className="bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90">
                        <Play className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Real-time Metrics */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
              <Activity className="w-5 h-5 text-[#F7DD0F]" />
              <span>Real-time Metrics</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                <div className="text-center">
                  <Database className="w-12 h-12 text-[#F7DD0F] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">2.4M</h3>
                  <p className="text-sm text-gray-400">Data Points Processed</p>
                  <div className="flex items-center justify-center mt-2">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-xs text-green-500">+12.5%</span>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                <div className="text-center">
                  <Users className="w-12 h-12 text-[#F7DD0F] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">1,247</h3>
                  <p className="text-sm text-gray-400">Active Users</p>
                  <div className="flex items-center justify-center mt-2">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-xs text-green-500">+8.3%</span>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                <div className="text-center">
                  <ShoppingBag className="w-12 h-12 text-[#F7DD0F] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">89</h3>
                  <p className="text-sm text-gray-400">Conversions Today</p>
                  <div className="flex items-center justify-center mt-2">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-xs text-green-500">+15.7%</span>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6 bg-white/5 backdrop-blur-sm border border-gray-200/20">
                <div className="text-center">
                  <Clock className="w-12 h-12 text-[#F7DD0F] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">1.2s</h3>
                  <p className="text-sm text-gray-400">Avg Response Time</p>
                  <div className="flex items-center justify-center mt-2">
                    <TrendingUp className="w-4 h-4 text-red-500 mr-1 rotate-180" />
                    <span className="text-xs text-red-500">-2.1%</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* AI Alerts */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-[#F7DD0F]" />
              <span>AI Alerts & Notifications</span>
            </h2>
            
            <div className="space-y-4">
              <Card className="p-4 bg-red-500/10 border-red-500/20">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-white">High Error Rate Detected</h4>
                    <p className="text-sm text-gray-400">Image recognition error rate increased to 0.3%</p>
                  </div>
                  <span className="text-xs text-red-400">2 min ago</span>
                </div>
              </Card>
              
              <Card className="p-4 bg-yellow-500/10 border-yellow-500/20">
                <div className="flex items-center space-x-3">
                  <Info className="w-5 h-5 text-yellow-500" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-white">Performance Optimization Needed</h4>
                    <p className="text-sm text-gray-400">Voice search accuracy below target (87.3% vs 90%)</p>
                  </div>
                  <span className="text-xs text-yellow-400">5 min ago</span>
                </div>
              </Card>
              
              <Card className="p-4 bg-green-500/10 border-green-500/20">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-white">System Optimization Complete</h4>
                    <p className="text-sm text-gray-400">Recommendation engine performance improved by 3.2%</p>
                  </div>
                  <span className="text-xs text-green-400">10 min ago</span>
                </div>
              </Card>
            </div>
          </div>

          {/* Action Items */}
          <div className="bg-gradient-to-r from-[#F7DD0F]/10 to-yellow-400/10 rounded-2xl border border-[#F7DD0F]/20 p-8">
            <div className="flex items-center space-x-2 mb-6">
              <Zap className="w-6 h-6 text-[#F7DD0F]" />
              <h3 className="text-xl font-semibold text-white">Recommended Actions</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-white font-semibold mb-2">Fix Error Rate</h4>
                <p className="text-gray-400 text-sm">Optimize image recognition to reduce errors</p>
                <Button size="sm" className="mt-3 bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90">
                  Optimize Now
                </Button>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-white font-semibold mb-2">Improve Accuracy</h4>
                <p className="text-gray-400 text-sm">Enhance voice search training data</p>
                <Button size="sm" className="mt-3 bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90">
                  Update Model
                </Button>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-white font-semibold mb-2">Scale Performance</h4>
                <p className="text-gray-400 text-sm">Increase processing capacity for growth</p>
                <Button size="sm" className="mt-3 bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90">
                  Scale Up
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
} 