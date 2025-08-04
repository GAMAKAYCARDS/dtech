"use client"

import { useRef, useEffect, useState, Suspense } from "react"
import { Canvas, useFrame, useLoader } from "@react-three/fiber"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import { OrbitControls } from "@react-three/drei"
import * as THREE from "three"

// Easing function for smooth animation
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

// Ultra-smooth easing function for fluid animation
function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2
}

// Smooth ease-out function for fluid deceleration
function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4)
}

// Ultra-smooth ease-in-out for fluid transitions
function easeInOutQuint(t: number): number {
  return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2
}

// Smooth ease-in for fluid start
function easeInQuint(t: number): number {
  return t * t * t * t * t
}

// Glow Effect Component
function GlowEffect() {
  const glowRef = useRef<THREE.Mesh>(null)
  const timeRef = useRef(0)

  useFrame((state) => {
    timeRef.current = state.clock.elapsedTime
    
    if (glowRef.current) {
      // Pulsing glow effect
      const glowIntensity = 0.7 + Math.sin(timeRef.current * 1.8) * 0.25 // Pulse between 0.45 and 0.95
      const material = glowRef.current.material as THREE.MeshBasicMaterial
      material.opacity = glowIntensity
      glowRef.current.scale.setScalar(1.2 + Math.sin(timeRef.current * 1.2) * 0.1) // Smaller scale animation
    }
  })

  return (
    <mesh ref={glowRef} position={[0, 0, -0.8]}>
      <sphereGeometry args={[4.5, 32, 32]} />
      <meshBasicMaterial 
        color="#F7DD0F" 
        transparent={true} 
        opacity={0.7}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

// 3D Keyboard Model Component
function Keyboard3D({ isAnimating, onAnimationComplete }: { isAnimating: boolean; onAnimationComplete: () => void }) {
  const meshRef = useRef<THREE.Group>(null)
  const [animationProgress, setAnimationProgress] = useState(0)
  const [animationComplete, setAnimationComplete] = useState(false)

  // Load the model - let Suspense handle errors
  let gltf = null
  try {
    gltf = useLoader(GLTFLoader, "/3d/keyboard/keyboard.gltf")
  } catch (error) {
    // Don't set state here to avoid re-renders
  }

  useFrame((state) => {
    if (meshRef.current && isAnimating) {
      // Balanced speed - not too fast, not too slow
      const newProgress = animationProgress + 0.002 // Moderate speed for good timing
      if (newProgress >= 1) {
        setAnimationProgress(1) // Keep at 1, don't reset
        setAnimationComplete(true)
        onAnimationComplete()
      } else {
        setAnimationProgress(newProgress)
      }
      
      // Apply ultra-smooth easing for fluid motion
      const easedProgress = easeInOutQuint(newProgress)
      
      // Enhanced 3D rotation with spin-slow animation
      const time = state.clock.elapsedTime
      const spinSpeed = 0.5 // Slower spin for elegance
      
      // Continuous 3D spin even after animation completes
      if (animationComplete) {
        meshRef.current.rotation.y += spinSpeed * 0.02 // Continuous slow rotation
        meshRef.current.rotation.x = Math.sin(time * 0.8) * 0.1 // Gentle floating motion
        meshRef.current.rotation.z = Math.cos(time * 0.6) * 0.05 // Subtle side motion
        return
      }
      
                    // Ultra-fluid animation phases with zero-gravity tumble:
      // 0-0.4: Float from bottom to middle with gentle tumble
      // 0.4-0.6: Gentle pause and settle with micro-tumbles
      // 0.6-0.8: Fluid 360 rotation with continued tumble
      // 0.8-1: Smooth upward exit with final tumble
      if (easedProgress <= 0.4) {
        // Phase 1: Fluid float from bottom to middle with zero-g tumble
        const phase1Progress = easeInQuint(easedProgress / 0.4)
        meshRef.current.position.y = THREE.MathUtils.lerp(-8, 0, phase1Progress) // Fluid float from deeper bottom to middle
        meshRef.current.position.x = 0 // Stay centered horizontally
        
        // Zero-gravity tumble effect - very gradual and smooth rotation on multiple axes
        meshRef.current.rotation.y = THREE.MathUtils.lerp(Math.PI * 0.25, 0, phase1Progress) // Smooth straighten from 45° to 0°
        meshRef.current.rotation.x = THREE.MathUtils.lerp(0, Math.PI * 0.15, easeInOutQuart(phase1Progress)) // Very gentle forward tumble
        meshRef.current.rotation.z = THREE.MathUtils.lerp(0, Math.PI * 0.1, easeInQuint(phase1Progress)) // Very subtle side tumble
        
        meshRef.current.scale.setScalar(THREE.MathUtils.lerp(0.25, 0.25, phase1Progress)) // Smooth scale up
        meshRef.current.visible = true
      } else if (easedProgress <= 0.6) {
        // Phase 2: Gentle settle and pause with micro-tumbles
        const phase2Progress = (easedProgress - 0.4) / 0.2
        meshRef.current.position.y = THREE.MathUtils.lerp(0, 0.2, easeInOutQuart(phase2Progress)) // Gentle bounce
        meshRef.current.position.x = 0 // Stay centered
        
        // Micro-tumbles during settle phase - very gradual
        meshRef.current.rotation.y = 0 // Keep straight (0°)
        meshRef.current.rotation.x = THREE.MathUtils.lerp(Math.PI * 0.15, Math.PI * 0.05, easeInOutQuart(phase2Progress)) // Very gentle forward tumble settle
        meshRef.current.rotation.z = THREE.MathUtils.lerp(Math.PI * 0.1, Math.PI * 0.02, easeInOutQuart(phase2Progress)) // Very subtle side tumble settle
        
        meshRef.current.scale.setScalar(0.25) // Keep size
        meshRef.current.visible = true
      } else if (easedProgress <= 0.8) {
        // Phase 3: Fluid 360 rotation with continued tumble + enhanced 3D spin
        const phase3Progress = (easedProgress - 0.6) / 0.2
        meshRef.current.position.y = 0.2 // Stay in gentle bounce position
        meshRef.current.position.x = 0 // Stay centered
        
        // Enhanced 3D rotation with spin-slow animation
        const time = state.clock.elapsedTime
        const spinSpeed = 0.5 // Slower spin for elegance
        meshRef.current.rotation.y = THREE.MathUtils.lerp(0, Math.PI * 2, easeInOutQuart(phase3Progress)) + (time * spinSpeed) // Fluid 360° + continuous spin
        meshRef.current.rotation.x = THREE.MathUtils.lerp(Math.PI * 0.05, Math.PI * 0.2, easeInOutQuart(phase3Progress)) + Math.sin(time * 0.8) * 0.1 // Enhanced tumble with sine wave
        meshRef.current.rotation.z = THREE.MathUtils.lerp(Math.PI * 0.02, Math.PI * 0.15, easeInOutQuart(phase3Progress)) + Math.cos(time * 0.6) * 0.05 // Enhanced side tumble with cosine wave
        
        meshRef.current.scale.setScalar(0.25) // Keep size
        meshRef.current.visible = true
      } else {
        // Phase 4: Smooth upward exit with final tumble
        const phase4Progress = (easedProgress - 0.8) / 0.2
        meshRef.current.position.y = THREE.MathUtils.lerp(0.2, 8, easeInQuint(phase4Progress)) // Smooth upward exit
        meshRef.current.position.x = 0 // Stay centered
        
        // Final tumble as it exits - very gradual
        meshRef.current.rotation.y = Math.PI * 2 // Keep final rotation
        meshRef.current.rotation.x = THREE.MathUtils.lerp(Math.PI * 0.2, Math.PI * 0.4, easeInQuint(phase4Progress)) // Very gradual final forward tumble
        meshRef.current.rotation.z = THREE.MathUtils.lerp(Math.PI * 0.15, Math.PI * 0.3, easeInQuint(phase4Progress)) // Very gradual final side tumble
        
        meshRef.current.scale.setScalar(THREE.MathUtils.lerp(0.25, 0.25, phase4Progress)) // Smooth scale down
        
        // Smooth fade out while moving up
        meshRef.current.visible = phase4Progress < 0.9 // Smooth disappear
      }
    }
  })

  useEffect(() => {
    if (gltf && gltf.scene) {
      // Scale keyboard to 0.25
      gltf.scene.scale.setScalar(0.25)
      gltf.scene.position.set(0, 0, 0)
    }
  }, [gltf])

  useEffect(() => {
    if (isAnimating) {
      // Instant initialization
      setAnimationProgress(0)
      setAnimationComplete(false)
      
      // Immediate mesh setup - keyboard starts animating instantly
      if (meshRef.current) {
        meshRef.current.position.x = 0 // Start centered horizontally
        meshRef.current.position.y = -8 // Start from deeper bottom
        meshRef.current.rotation.y = 0 // Start straight
        meshRef.current.scale.setScalar(0.25) // Scaled size
        meshRef.current.visible = true // Show immediately
      }
    }
  }, [isAnimating])

  // Show fallback box if model failed to load or is null
  if (!gltf || !gltf.scene) {
    return (
      <group ref={meshRef}>
        <mesh>
          <boxGeometry args={[5, 0.5, 10]} />
          <meshStandardMaterial color="#F7DD0F" />
        </mesh>
      </group>
    )
  }

  // Show actual keyboard model
  return (
    <group ref={meshRef}>
      <primitive object={gltf.scene} />
    </group>
  )
}

// Loading Fallback
function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[5, 0.5, 10]} />
      <meshStandardMaterial color="#F7DD0F" />
    </mesh>
  )
}

// Main 3D Keyboard Slide Component
export default function Keyboard3DSlide({ isVisible, isAnimating, onAnimationComplete }: { isVisible: boolean; isAnimating: boolean; onAnimationComplete: () => void }) {
  const [animationProgress, setAnimationProgress] = useState(0)
  const [entranceProgress, setEntranceProgress] = useState(0)

  // Instant entrance when component becomes visible
  useEffect(() => {
    if (isVisible) {
      setEntranceProgress(1) // Instant full visibility
    } else {
      setEntranceProgress(0) // Hide completely when not visible
    }
  }, [isVisible])

  // Animation start
  useEffect(() => {
    if (isAnimating) {
      setAnimationProgress(0)
    }
  }, [isAnimating])

  // Update animation progress - much faster
  useEffect(() => {
    if (isAnimating) {
      const interval = setInterval(() => {
        setAnimationProgress(prev => {
          const newProgress = prev + 0.005 // Faster for quicker appearance
          if (newProgress >= 1) {
            clearInterval(interval)
            return 1
          }
          return newProgress
        })
      }, 8) // ~120fps for smooth animation

      return () => clearInterval(interval)
    }
  }, [isAnimating])



  // Hide component completely when not visible
  useEffect(() => {
    if (!isVisible) {
      setAnimationProgress(0)
      setEntranceProgress(0)
    }
  }, [isVisible])

  if (!isVisible) return null

  return (
    <div 
      className="fixed inset-0 z-40 pointer-events-none"
      style={{
        opacity: entranceProgress,
        display: isVisible ? 'block' : 'none'
      }}
    >

      
      {/* Glow effect for superhero feel */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-yellow-400/10"></div>
      
      {/* 3D Canvas positioned to flow over content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 60 }}
          style={{ 
            background: 'transparent',
            width: '100%',
            height: '100%'
          }}
          gl={{ 
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
          }}
        >
          {/* Lighting */}
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} intensity={0.5} color="#F7DD0F" />

          {/* Glow Effect */}
          <GlowEffect />
          
          {/* 3D Keyboard */}
          <Suspense fallback={<LoadingFallback />}>
            <Keyboard3D isAnimating={isAnimating} onAnimationComplete={onAnimationComplete} />
          </Suspense>

          {/* Orbit Controls - disabled during animation */}
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate={false}
            autoRotateSpeed={0}
          />
        </Canvas>
      </div>
    </div>
  )
} 