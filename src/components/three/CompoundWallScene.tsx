'use client'

import { useMemo } from 'react'
import { Html } from '@react-three/drei'
import { WallPost, WallPanel, TopPanel, PostCap, GroundPlane } from './WallParts'
import { calculateCompoundWall, type WallConfig } from '@/lib/calculations/compound-wall'
import { MATERIALS } from '@/lib/configuration/store'

interface CompoundWallSceneProps {
  wallLength: number
  wallHeight: number
  panelWidth: number
  panelHeight: number
  panelThickness: number
  postWidth: number
  postDepth: number
  postHeight: number
  panelDesignId: string
  topDesignId: string | null
  capId: string | null
  material: string
  customColor: string
  showDimensions: boolean
  architectMode?: boolean
}

export default function CompoundWallScene(props: CompoundWallSceneProps) {
  const {
    wallLength, wallHeight, panelWidth, panelHeight, panelThickness,
    postWidth, postDepth, postHeight, panelDesignId,
    topDesignId, capId, material, customColor, showDimensions, architectMode = false,
  } = props

  const wallConfig: WallConfig = useMemo(() => ({
    wallLength,
    wallHeight,
    unit: 'ft',
    panelWidth,
    panelHeight,
    panelThickness,
    postWidth,
    postDepth,
    postHeight,
    hasTopDesign: topDesignId !== null,
    topDesignHeight: 1,
    hasCap: capId !== null,
    capHeight: 0.32,
  }), [wallLength, wallHeight, panelWidth, panelHeight, panelThickness, postWidth, postDepth, postHeight, topDesignId, capId])

  const calc = useMemo(() => calculateCompoundWall(wallConfig), [wallConfig])

  // Material colors — post uses slightly deeper tone of the selected concrete finish
  const matDef = MATERIALS.find(m => m.id === material)
  const baseColor = material === 'custom' ? customColor : (matDef?.color || '#9e9e9e')
  const postColor = material === 'dark' ? '#4a4846' : material === 'light' ? '#b3aba3' : '#7f7a74'

  // Center the wall in the scene
  const offsetX = -calc.actualWallLength / 2

  // Panels insert 0.07 ft into each adjacent post's recessed slot (0.14 ft total overlap) -> ZERO gap
  const slotDepth = 0.09
  const slotOverlap = 0.14
  const insertedPanelWidth = panelWidth + slotOverlap

  return (
    <group>
      {/* Ground */}
      <GroundPlane />

      {/* Architectural grid when enabled */}
      {architectMode && (
        <gridHelper args={[160, 80, '#2563eb', '#cbd5e1']} position={[0, 0.005, 0]} />
      )}

      {/* Slotted Precast Posts */}
      {calc.postPositions.map((px, i) => (
        <WallPost
          key={`post-${i}`}
          position={[offsetX + px + postWidth / 2, 0, 0]}
          height={postHeight}
          width={postWidth}
          depth={postDepth}
          slotWidth={panelThickness + 0.03}
          slotDepth={slotDepth}
          color={postColor}
        />
      ))}

      {/* Stacked Wall Panels (seated cleanly inside post slots) */}
      {calc.spanCenters.map((cx, spanIdx) =>
        Array.from({ length: calc.panelsPerSpan }).map((_, panelIdx) => (
          <WallPanel
            key={`panel-${spanIdx}-${panelIdx}`}
            position={[
              offsetX + cx,
              panelHeight / 2 + panelIdx * panelHeight,
              0,
            ]}
            width={insertedPanelWidth}
            height={panelHeight}
            thickness={panelThickness}
            designId={panelDesignId}
            color={baseColor}
          />
        ))
      )}

      {/* Top Decorative Panels (grounded flush at panelStackHeight) */}
      {topDesignId && calc.spanCenters.map((cx, spanIdx) => (
        <TopPanel
          key={`top-${spanIdx}`}
          position={[
            offsetX + cx,
            calc.panelStackHeight - 0.005,
            0,
          ]}
          width={insertedPanelWidth}
          height={1}
          thickness={panelThickness}
          designId={topDesignId}
          color={baseColor}
        />
      ))}

      {/* Post Caps (seated flush at postHeight) */}
      {capId && calc.postPositions.map((px, i) => (
        <PostCap
          key={`cap-${i}`}
          position={[
            offsetX + px + postWidth / 2,
            postHeight - 0.005,
            0,
          ]}
          width={postWidth + 0.14}
          height={0.32}
          capId={capId}
          color={postColor}
        />
      ))}

      {/* Dynamic Dimension Helpers */}
      {showDimensions && (
        <group>
          {/* Total Length bar */}
          <mesh position={[0, 0.04, 1.4]}>
            <boxGeometry args={[calc.actualWallLength, 0.03, 0.03]} />
            <meshBasicMaterial color="#2563eb" />
          </mesh>
          <mesh position={[-calc.actualWallLength / 2, 0.04, 1.4]}>
            <boxGeometry args={[0.04, 0.35, 0.04]} />
            <meshBasicMaterial color="#2563eb" />
          </mesh>
          <mesh position={[calc.actualWallLength / 2, 0.04, 1.4]}>
            <boxGeometry args={[0.04, 0.35, 0.04]} />
            <meshBasicMaterial color="#2563eb" />
          </mesh>
          <Html position={[0, 0.45, 1.4]} center>
            <div className="px-2 py-0.5 bg-accent-blue text-white text-[11px] font-semibold rounded shadow whitespace-nowrap">
              Length: {calc.actualWallLength.toFixed(1)} ft ({calc.numberOfSpans} spans)
            </div>
          </Html>

          {/* Height bar */}
          <mesh position={[offsetX - 0.8, calc.actualWallHeight / 2, 0]}>
            <boxGeometry args={[0.03, calc.actualWallHeight, 0.03]} />
            <meshBasicMaterial color="#2563eb" />
          </mesh>
          <Html position={[offsetX - 1.1, calc.actualWallHeight / 2, 0]} center>
            <div className="px-2 py-0.5 bg-charcoal text-white text-[11px] font-semibold rounded shadow whitespace-nowrap">
              Wall: {calc.actualWallHeight.toFixed(1)} ft
            </div>
          </Html>
        </group>
      )}
    </group>
  )
}
