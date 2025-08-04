"use client"

import { useRef, useEffect, useState, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { useGLTF } from "@react-three/drei"
import { OrbitControls } from "@react-three/drei"
import * as THREE from "three"

// Glow Effect Component
function GlowEffect() {
  const glowRef = useRef<THREE.Mesh>(null)
  const timeRef = useRef(0)

  useFrame((state) => {
    timeRef.current = state.clock.elapsedTime
    
    if (glowRef.current) {
      // Pulsing glow effect
      const glowIntensity = 0.6 + Math.sin(timeRef.current * 2) * 0.3 // Pulse between 0.3 and 0.9
      const material = glowRef.current.material as THREE.MeshBasicMaterial
      material.opacity = glowIntensity
      glowRef.current.scale.setScalar(0.8 + Math.sin(timeRef.current * 1.5) * 0.05) // Smaller scale animation
    }
  })

  return (
    <mesh ref={glowRef} position={[0, 0, -0.3]}>
      <sphereGeometry args={[2.5, 32, 32]} />
      <meshBasicMaterial 
        color="#F7DD0F" 
        transparent={true} 
        opacity={0.6}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

// 3D Model Component for Category Indicator
function Model3DIndicator({ category }: { category: string }) {
  const meshRef = useRef<THREE.Group>(null)
  const timeRef = useRef(0)
  const [modelLoaded, setModelLoaded] = useState(false)

  // Load the appropriate model based on category
  let gltf = null
  try {
    if (category === "keyboard") {
      console.log("Loading keyboard model from /3d/keyboard/keyboard.gltf")
      gltf = useGLTF("/3d/keyboard/keyboard.gltf")
      console.log("Keyboard model loaded:", gltf)
    } else if (category === "mouse") {
      console.log("Loading mouse model from /3d/mouse/scene.gltf")
      gltf = useGLTF("/3d/mouse/scene.gltf")
      console.log("Mouse model loaded:", gltf)
    }
  } catch (error) {
    console.error("Error loading 3D model:", error)
  }

  useFrame((state) => {
    timeRef.current = state.clock.elapsedTime
    
    if (meshRef.current) {
      // Continuous 3D rotation with spin-slow animation
      const spinSpeed = 0.8 // Slightly faster spin for indicator
      meshRef.current.rotation.y += spinSpeed * 0.02 // Continuous slow rotation
      meshRef.current.rotation.x = Math.sin(timeRef.current * 1.2) * 0.1 // Gentle floating motion
      meshRef.current.rotation.z = Math.cos(timeRef.current * 0.9) * 0.05 // Subtle side motion
    }
  })

  useEffect(() => {
    if (gltf && gltf.scene) {
      console.log("Setting up model for category:", category)
      // Scale based on category
      if (category === "keyboard") {
        gltf.scene.scale.setScalar(0.25) // Scaled to 0.25 for keyboard
        console.log("Keyboard scaled to 0.25")
      } else if (category === "mouse") {
        gltf.scene.scale.setScalar(15.0) // Scaled to 15 for mouse
        console.log("Mouse scaled to 15.0")
      }
      gltf.scene.position.set(0, 0, 0)
      setModelLoaded(true)
    }
  }, [gltf, category])

  // Show fallback box if model failed to load
  if (!gltf || !gltf.scene) {
    console.log("Showing fallback for category:", category)
    return (
      <group ref={meshRef}>
        <mesh>
          <boxGeometry args={[4, 0.5, 3]} />
          <meshStandardMaterial color="#F7DD0F" />
        </mesh>
      </group>
    )
  }

  console.log("Rendering 3D model for category:", category)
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
      <boxGeometry args={[4, 0.5, 3]} />
      <meshStandardMaterial color="#F7DD0F" />
    </mesh>
  )
}

// Main 3D Category Indicator Component
export default function Category3DIndicator({ category, isVisible }: { category: string; isVisible: boolean }) {
  console.log("Category3DIndicator rendered for category:", category, "isVisible:", isVisible)
  
  if (!isVisible) return null

  // Only show for keyboard and mouse categories
  if (category !== "keyboard" && category !== "mouse") {
    return null
  }

  return (
    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-12 h-12">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 60 }}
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
        
        {/* 3D Model */}
        <Suspense fallback={<LoadingFallback />}>
          <Model3DIndicator category={category} />
        </Suspense>

        {/* Orbit Controls - disabled for indicator */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={false}
          autoRotateSpeed={0}
        />
      </Canvas>
    </div>
  )
} 