'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, ContactShadows } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import CompoundWallScene from './CompoundWallScene'
import CompoundWallLoader from '@/components/ui/CompoundWallLoader'
import { useConfiguratorStore } from '@/lib/configuration/store'

type CameraPreset = 'perspective' | 'front' | 'side' | 'top' | 'full'

function CameraRig({
  presetRequest,
  wallLength,
  wallHeight,
  controlsRef,
}: {
  presetRequest: { preset: CameraPreset; seq: number }
  wallLength: number
  wallHeight: number
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>
}) {
  const { camera } = useThree()

  useEffect(() => {
    const dist = Math.max(wallLength * 0.72, 16)
    const midY = Math.max(wallHeight * 0.5, 2.5)
    let pos: [number, number, number] = [dist * 0.65, wallHeight + 4, dist * 0.65]
    let target: [number, number, number] = [0, midY, 0]

    switch (presetRequest.preset) {
      case 'front':
        pos = [0, midY + 0.5, dist * 1.05]
        target = [0, midY, 0]
        break
      case 'side':
        pos = [dist * 0.9, midY + 1, 0.1]
        target = [0, midY, 0]
        break
      case 'top':
        pos = [0, Math.max(wallLength * 0.95, 22), 0.2]
        target = [0, 0, 0]
        break
      case 'full':
        pos = [dist * 0.55, wallHeight + Math.max(wallLength * 0.14, 4), dist * 0.85]
        target = [0, midY, 0]
        break
      case 'perspective':
      default:
        pos = [dist * 0.65, wallHeight + 4, dist * 0.65]
        target = [0, midY, 0]
        break
    }

    camera.position.set(pos[0], pos[1], pos[2])
    if (controlsRef.current) {
      controlsRef.current.target.set(target[0], target[1], target[2])
      controlsRef.current.update()
    } else {
      camera.lookAt(target[0], target[1], target[2])
    }
  }, [presetRequest, wallLength, wallHeight, camera, controlsRef])

  return null
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[2, 1, 0.2]} />
      <meshStandardMaterial color="#d4d0cc" />
    </mesh>
  )
}

interface ConfiguratorViewerProps {
  className?: string
}

export default function ConfiguratorViewer({ className = '' }: ConfiguratorViewerProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null)
  const [sceneReady, setSceneReady] = useState(false)
  const [presetRequest, setPresetRequest] = useState<{ preset: CameraPreset; seq: number }>({
    preset: 'perspective',
    seq: 0,
  })

  const {
    wallLength, wallHeight, panelWidth, panelHeight, panelThickness,
    postWidth, postDepth, postHeight, panelDesignId,
    topDesignId, capId, material, customColor, showDimensions, architectMode, setArchitectMode,
  } = useConfiguratorStore()

  // Dynamic camera distance based on wall length
  const camDistance = Math.max(wallLength * 0.72, 16)

  const selectPreset = (preset: CameraPreset) => {
    setPresetRequest(prev => ({ preset, seq: prev.seq + 1 }))
  }

  return (
    <div className={`relative bg-concrete-100 rounded-xl overflow-hidden ${className}`}>
      {/* Camera preset buttons */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1">
        {(
          [
            { label: 'Front', preset: 'front' },
            { label: 'Side', preset: 'side' },
            { label: 'Top', preset: 'top' },
            { label: 'View Full Wall', preset: 'full' },
            { label: 'Reset', preset: 'perspective' },
          ] as { label: string; preset: CameraPreset }[]
        ).map(item => (
          <button
            key={item.label}
            type="button"
            onClick={() => selectPreset(item.preset)}
            className={`px-2.5 py-1 text-[10px] font-medium rounded shadow-sm transition-colors ${
              presetRequest.preset === item.preset && item.preset !== 'perspective'
                ? 'bg-accent-blue text-white'
                : 'bg-white/90 hover:bg-white text-concrete-700'
            }`}
          >
            {item.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setArchitectMode(!architectMode)}
          className={`mt-1 px-2.5 py-1 text-[10px] font-medium rounded shadow-sm transition-colors ${
            architectMode
              ? 'bg-charcoal text-white'
              : 'bg-white/90 hover:bg-white text-concrete-700'
          }`}
        >
          Architect Grid
        </button>
      </div>

      {/* Compound Wall Loading Screen overlay while WebGL scene initializes */}
      <div
        className={`absolute inset-0 z-20 transition-opacity duration-500 ${
          sceneReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <CompoundWallLoader
          title="Preparing 3D Compound Wall..."
          subtitle="Rendering posts, panels & architectural textures"
        />
      </div>

      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{
          position: [camDistance * 0.65, wallHeight + 4, camDistance * 0.65],
          fov: 45,
          near: 0.1,
          far: 1000,
        }}
        className="three-canvas"
        style={{ height: '100%' }}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => {
          gl.toneMapping = 4 // ACESFilmicToneMapping
          gl.toneMappingExposure = 1.08
          setTimeout(() => setSceneReady(true), 450)
        }}
      >
        <color attach="background" args={[architectMode ? '#e5e7eb' : '#ece9e4']} />

        {/* Architectural outdoor daylight rig */}
        <hemisphereLight args={['#f8fafc', '#9a948c', 0.65]} />
        <ambientLight intensity={0.25} />
        <directionalLight
          position={[18, 28, 22]}
          intensity={1.35}
          castShadow
          shadow-bias={-0.0004}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={160}
          shadow-camera-left={-70}
          shadow-camera-right={70}
          shadow-camera-top={30}
          shadow-camera-bottom={-10}
        />
        <directionalLight position={[-14, 12, -16]} intensity={0.4} color="#dbeafe" />

        {/* Environment fog */}
        <fog attach="fog" args={[architectMode ? '#e5e7eb' : '#ece9e4', 80, 240]} />

        <CameraRig
          presetRequest={presetRequest}
          wallLength={wallLength}
          wallHeight={wallHeight}
          controlsRef={controlsRef}
        />

        <Suspense fallback={<LoadingFallback />}>
          <CompoundWallScene
            wallLength={wallLength}
            wallHeight={wallHeight}
            panelWidth={panelWidth}
            panelHeight={panelHeight}
            panelThickness={panelThickness}
            postWidth={postWidth}
            postDepth={postDepth}
            postHeight={postHeight}
            panelDesignId={panelDesignId}
            topDesignId={topDesignId}
            capId={capId}
            material={material}
            customColor={customColor}
            showDimensions={showDimensions}
            architectMode={architectMode}
          />
        </Suspense>

        <ContactShadows
          position={[0, 0.002, 0]}
          opacity={0.32}
          scale={120}
          blur={1.8}
          far={40}
        />

        <OrbitControls
          ref={controlsRef}
          enablePan
          enableZoom
          enableRotate
          minDistance={3}
          maxDistance={220}
          maxPolarAngle={Math.PI / 2 - 0.04}
          target={[0, wallHeight / 2, 0]}
        />
      </Canvas>
    </div>
  )
}
