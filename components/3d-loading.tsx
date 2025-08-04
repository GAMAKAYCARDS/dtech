"use client"

import { useState, useEffect, useRef } from "react"
import { Canvas, useFrame, useLoader } from "@react-three/fiber"
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"
import { OrbitControls, Text, Float, Environment } from "@react-three/drei"
import * as THREE from "three"

// Glow Effect Component
function GlowEffect() {
  const glowRef = useRef<THREE.Mesh>(null)
  const timeRef = useRef(0)

  useFrame((state) => {
    timeRef.current = state.clock.elapsedTime
    
    if (glowRef.current) {
      // Pulsing glow effect
      const glowIntensity = 0.8 + Math.sin(timeRef.current * 2.5) * 0.15 // Pulse between 0.65 and 0.95
      const material = glowRef.current.material as THREE.MeshBasicMaterial
      material.opacity = glowIntensity
      glowRef.current.scale.setScalar(1.8 + Math.sin(timeRef.current * 1.8) * 0.2) // Smaller scale animation
    }
  })

  return (
    <mesh ref={glowRef} position={[0, 0, -1.5]}>
      <sphereGeometry args={[6.5, 32, 32]} />
      <meshBasicMaterial 
        color="#F7DD0F" 
        transparent={true} 
        opacity={0.8}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

// 3D Model Component
function Model3D({ modelPath, isActive }: { modelPath: string; isActive: boolean }) {
  const gltf = useLoader(GLTFLoader, modelPath)
  const meshRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (meshRef.current && isActive) {
      // Rotate the model
      meshRef.current.rotation.y += 0.01
      
      // Add a gentle floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1
    }
  })

  useEffect(() => {
    if (gltf.scene) {
      // Scale and position the model
      gltf.scene.scale.setScalar(0.25)
      gltf.scene.position.set(0, 0, 0)
    }
  }, [gltf])

  return (
    <group ref={meshRef}>
      <primitive object={gltf.scene} />
    </group>
  )
}

// Loading Text Component
function LoadingText() {
  const textRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (textRef.current) {
      // Add a subtle pulse animation
      textRef.current.scale.x = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.05
      textRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.05
    }
  })

  return (
    <Text
      ref={textRef}
      position={[0, -2, 0]}
      fontSize={0.5}
      color="#F7DD0F"
      anchorX="center"
      anchorY="middle"
    >
      DopeTech
    </Text>
  )
}

// Main 3D Loading Component
export default function Loading3D() {
  const [currentModel, setCurrentModel] = useState<'mouse' | 'keyboard'>('mouse')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Alternate between mouse and keyboard every 2 seconds
    const interval = setInterval(() => {
      setCurrentModel(prev => prev === 'mouse' ? 'keyboard' : 'mouse')
    }, 2000)

    // Stop loading after 5 seconds
    const timeout = setTimeout(() => {
      setIsLoading(false)
    }, 5000)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      <div className="w-full h-full">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 50 }}
          style={{ background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)' }}
        >
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} intensity={0.5} color="#F7DD0F" />

          {/* Environment */}
          <Environment preset="city" />

          {/* Glow Effect */}
          <GlowEffect />
          
          {/* 3D Models */}
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            {currentModel === 'mouse' && (
              <Model3D modelPath="/3d/mouse/scene.gltf" isActive={true} />
            )}
                         {currentModel === 'keyboard' && (
               <Model3D modelPath="/3d/keyboard/keyboard.gltf" isActive={true} />
             )}
          </Float>

          {/* Loading Text */}
          <LoadingText />

          {/* Orbit Controls for interaction */}
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Canvas>

        {/* Overlay Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Welcome to <span className="text-[#F7DD0F]">DopeTech</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Loading your experience...
            </p>
            
            {/* Loading Spinner */}
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#F7DD0F]"></div>
            </div>
            
            {/* Model Indicator */}
            <div className="mt-8 text-sm text-gray-400">
              {currentModel === 'mouse' ? '🖱️ Mouse' : '⌨️ Keyboard'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 