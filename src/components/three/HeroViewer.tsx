'use client'

import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, ContactShadows } from '@react-three/drei'
import { WallPost, WallPanel, TopPanel, PostCap, GroundPlane } from './WallParts'
import CompoundWallLoader from '@/components/ui/CompoundWallLoader'
import * as THREE from 'three'

// A small showcase wall rotating slowly — matches real CW construction with zero gaps
function ShowcaseWall() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08
    }
  })

  const panelW = 5
  const panelH = 1
  const postW = 0.5
  const panels = 4
  const spans = 3
  const postHeight = 5.2

  const totalWidth = spans * (panelW + postW) + postW
  const offsetX = -totalWidth / 2
  const insertedPanelW = panelW + 0.14

  return (
    <group ref={groupRef}>
      {/* Slotted Posts */}
      {Array.from({ length: spans + 1 }).map((_, i) => (
        <WallPost
          key={`post-${i}`}
          position={[offsetX + i * (panelW + postW) + postW / 2, 0, 0]}
          height={postHeight}
          width={postW}
          depth={postW}
          color="#7f7a74"
        />
      ))}

      {/* Panels seated inside post slots */}
      {Array.from({ length: spans }).map((_, si) =>
        Array.from({ length: panels }).map((_, pi) => (
          <WallPanel
            key={`panel-${si}-${pi}`}
            position={[
              offsetX + si * (panelW + postW) + postW + panelW / 2,
              panelH / 2 + pi * panelH,
              0,
            ]}
            width={insertedPanelW}
            height={panelH}
            thickness={0.15}
            designId="CW-P-05"
            color="#9e9e9e"
          />
        ))
      )}

      {/* Top decorative panels grounded flush on top */}
      {Array.from({ length: spans }).map((_, si) => (
        <TopPanel
          key={`top-${si}`}
          position={[
            offsetX + si * (panelW + postW) + postW + panelW / 2,
            panels * panelH - 0.005,
            0,
          ]}
          width={insertedPanelW}
          height={1}
          thickness={0.15}
          designId="CW-T-01"
          color="#a39c94"
        />
      ))}

      {/* Flush Post Caps */}
      {Array.from({ length: spans + 1 }).map((_, i) => (
        <PostCap
          key={`cap-${i}`}
          position={[offsetX + i * (panelW + postW) + postW / 2, postHeight - 0.005, 0]}
          width={postW + 0.14}
          height={0.32}
          capId="CW-C-01"
          color="#7f7a74"
        />
      ))}

      <GroundPlane size={70} />
    </group>
  )
}

export default function HeroViewer() {
  const [ready, setReady] = useState(false)

  return (
    <div className="relative w-full h-full">
      <div
        className={`absolute inset-0 z-10 transition-opacity duration-500 ${
          ready ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <CompoundWallLoader
          title="Loading 3D Compound Wall..."
          subtitle="Preparing interactive precast preview"
        />
      </div>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [17, 6.5, 17], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        onCreated={() => {
          setTimeout(() => setReady(true), 450)
        }}
      >
        <hemisphereLight args={['#f8fafc', '#9a948c', 0.6]} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[12, 16, 10]} intensity={1.25} castShadow shadow-bias={-0.0004} />
        <directionalLight position={[-8, 10, -8]} intensity={0.35} />
        <fog attach="fog" args={['#f5f5f4', 42, 105]} />

        <Suspense fallback={null}>
          <ShowcaseWall />
        </Suspense>

        <ContactShadows position={[0, 0.002, 0]} opacity={0.28} scale={60} blur={2} far={20} />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={false}
          autoRotate
          autoRotateSpeed={0.3}
        />
      </Canvas>
    </div>
  )
}
