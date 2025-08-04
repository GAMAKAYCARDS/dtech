"use client"

import { useState, useEffect } from "react"
import { Shield, Lock, AlertTriangle } from "lucide-react"
import AdminAuth from "./admin-auth"

interface ProtectedRouteProps {
  children: React.ReactNode
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showAuth, setShowAuth] = useState(false)

  useEffect(() => {
    // Check if admin is authenticated
    const checkAuth = () => {
      const isAdmin = localStorage.getItem("adminAuthenticated") === "true"
      const loginTime = localStorage.getItem("adminLoginTime")
      
      if (isAdmin && loginTime) {
        const loginDate = new Date(loginTime)
        const now = new Date()
        const hoursSinceLogin = (now.getTime() - loginDate.getTime()) / (1000 * 60 * 60)
        
        // Session expires after 8 hours
        if (hoursSinceLogin < 8) {
          setIsAuthenticated(true)
        } else {
          // Session expired
          localStorage.removeItem("adminAuthenticated")
          localStorage.removeItem("adminLoginTime")
          setIsAuthenticated(false)
        }
      } else {
        setIsAuthenticated(false)
      }
      
      setIsLoading(false)
    }

    checkAuth()
  }, [])

  const handleLogin = (authenticated: boolean) => {
    setIsAuthenticated(authenticated)
    setShowAuth(false)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#F7DD0F] to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Shield className="w-8 h-8 text-black" />
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">Checking Authentication...</h2>
          <p className="text-gray-400">Verifying admin access</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-8 py-8">
          {/* Access Denied Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">
              Access Restricted
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              This area requires administrator privileges
            </p>
            
            <div className="max-w-2xl mx-auto">
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-6 mb-8">
                <div className="flex items-center space-x-3 mb-4">
                  <AlertTriangle className="w-6 h-6 text-red-500" />
                  <h3 className="text-lg font-semibold text-white">Admin Access Required</h3>
                </div>
                <p className="text-gray-300 mb-4">
                  The analytics dashboard and AI tools are restricted to authorized administrators only. 
                  Please contact your system administrator for access credentials.
                </p>
                <div className="text-sm text-gray-400">
                  <p><strong>Features Protected:</strong></p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>AI Analytics Dashboard</li>
                    <li>Performance Metrics</li>
                    <li>AI Tools Monitoring</li>
                    <li>System Alerts</li>
                    <li>Data Export</li>
                  </ul>
                </div>
              </div>
              
              <Button 
                onClick={() => setShowAuth(true)}
                className="bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90 px-8 py-3 text-lg"
              >
                <Lock className="w-5 h-5 mr-2" />
                Admin Login
              </Button>
            </div>
          </div>

          {/* Feature Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm border border-gray-200/20 rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">Analytics Dashboard</h3>
              </div>
              <p className="text-gray-400 mb-4">
                Comprehensive analytics with AI-powered insights, performance metrics, 
                and real-time data visualization for business intelligence.
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <span>User Behavior Analysis</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <span>Revenue Tracking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <span>AI Performance Metrics</span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-gray-200/20 rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">AI Tools Monitoring</h3>
              </div>
              <p className="text-gray-400 mb-4">
                Real-time monitoring of AI systems, performance optimization, 
                and automated alerts for system health and efficiency.
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <span>System Performance</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <span>Error Rate Monitoring</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <span>Automated Alerts</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Admin Authentication Modal */}
        {showAuth && (
          <AdminAuth 
            onLogin={handleLogin}
            isAuthenticated={false}
          />
        )}
      </div>
    )
  }

  return <>{children}</>
} 