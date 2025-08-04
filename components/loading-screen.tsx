"use client"

import { useState, useEffect } from "react"
import {
  Keyboard,
  Mouse,
  Headphones,
  Speaker,
  Camera,
  Zap,
  Cable,
} from "lucide-react"
import DVDBouncer from "@/components/dvd-bouncer"

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      <div className="relative w-full h-full">
        {/* DVD Bouncing Tech Products with Trails and Mouse Repulsion */}
        <div className="product-float-container">
          <DVDBouncer speed={0.5} trailColor="rgba(247, 221, 15, 0.4)" repelDistance={120} repelForce={2}>
            <div className="w-16 h-16 bg-white dark:bg-gray-800 dvd-icon-round shadow-lg flex items-center justify-center border-2 border-[#F7DD0F]">
              <Keyboard className="w-8 h-8 text-black dark:text-white" />
            </div>
          </DVDBouncer>

          <DVDBouncer speed={0.7} trailColor="rgba(0, 0, 0, 0.3)" repelDistance={100} repelForce={2.5}>
            <div className="w-16 h-16 bg-black dvd-icon-round shadow-lg flex items-center justify-center border-2 border-[#F7DD0F]">
              <Mouse className="w-8 h-8 text-[#F7DD0F]" />
            </div>
          </DVDBouncer>

          <DVDBouncer speed={0.6} trailColor="rgba(247, 221, 15, 0.5)" repelDistance={110} repelForce={1.8}>
            <div className="w-16 h-16 bg-[#F7DD0F] dvd-icon-round shadow-lg flex items-center justify-center">
              <Headphones className="w-8 h-8 text-black" />
            </div>
          </DVDBouncer>

          <DVDBouncer speed={0.8} trailColor="rgba(255, 255, 255, 0.4)" repelDistance={130} repelForce={2.2}>
            <div className="w-16 h-16 bg-white dark:bg-gray-800 dvd-icon-round shadow-lg flex items-center justify-center border-2 border-black dark:border-white">
              <Speaker className="w-8 h-8 text-black dark:text-white" />
            </div>
          </DVDBouncer>

          <DVDBouncer speed={0.4} trailColor="rgba(255, 255, 255, 0.3)" repelDistance={140} repelForce={1.5}>
            <div className="w-16 h-16 bg-white dark:bg-gray-800 dvd-icon-round shadow-lg flex items-center justify-center border-2 border-black dark:border-white">
              <Camera className="w-8 h-8 text-black dark:text-white" />
            </div>
          </DVDBouncer>

          <DVDBouncer speed={0.9} trailColor="rgba(247, 221, 15, 0.6)" repelDistance={90} repelForce={3}>
            <div className="w-16 h-16 bg-[#F7DD0F] dvd-icon-round shadow-lg flex items-center justify-center">
              <Zap className="w-8 h-8 text-black" />
            </div>
          </DVDBouncer>

          <DVDBouncer speed={0.5} trailColor="rgba(0, 0, 0, 0.4)" repelDistance={115} repelForce={2}>
            <div className="w-16 h-16 bg-black dvd-icon-round shadow-lg flex items-center justify-center border-2 border-[#F7DD0F]">
              <Cable className="w-8 h-8 text-[#F7DD0F]" />
            </div>
          </DVDBouncer>
        </div>

        <div className="max-w-6xl mx-auto px-8 text-center relative z-10 h-full flex items-center justify-center">
          <div className="space-y-12 fade-in-up">
            {/* iOS 26 Style Glass Window */}
            <div className="ios-glass-window">
              <div className="glass-content">
                <h1 className="text-3xl md:text-4xl professional-title mb-8">
                  Welcome to <span className="text-[#F7DD0F] dark:!text-white font-bold">DopeTech</span> Store
                </h1>
                <h2 className="text-xl md:text-2xl professional-subtitle mb-6 font-bold text-black dark:text-white">
                  Premium Tech Gear for Every Setup
                </h2>
                <p className="text-lg professional-body text-[#F7DD0F] font-medium">
                  Loading our curated collection...
                </p>
                
                {/* Loading Spinner */}
                <div className="mt-8 flex justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#F7DD0F]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 