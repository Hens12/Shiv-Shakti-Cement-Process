'use client'

import { useMemo } from 'react'
import * as THREE from 'three'

// ============================================================
// Procedural Concrete Grain Bump Texture (cached singleton)
// ============================================================
let cachedBumpTexture: THREE.CanvasTexture | null = null

function getConcreteBumpTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null
  if (cachedBumpTexture) return cachedBumpTexture

  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  const imgData = ctx.createImageData(size, size)
  const data = imgData.data
  // Deterministic pseudo-random concrete speckle + subtle pores
  let seed = 1337
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  for (let i = 0; i < data.length; i += 4) {
    const base = 128 + (rand() - 0.5) * 48
    // Occasional tiny concrete pinholes
    const pore = rand() > 0.985 ? -45 : 0
    const val = Math.max(0, Math.min(255, base + pore))
    data[i] = val
    data[i + 1] = val
    data[i + 2] = val
    data[i + 3] = 255
  }
  ctx.putImageData(imgData, 0, 0)

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 1.5)
  cachedBumpTexture = tex
  return tex
}

// ============================================================
// Concrete Material
// ============================================================
export function useConcreteMaterial(color: string = '#9e9e9e', bumpScale: number = 0.015) {
  return useMemo(() => {
    const bumpMap = getConcreteBumpTexture()
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color(color),
      roughness: 0.88,
      metalness: 0.03,
      bumpMap: bumpMap || undefined,
      bumpScale: bumpMap ? bumpScale : 0,
    })
  }, [color, bumpScale])
}

// ============================================================
// Wall Post — Slotted H-section precast concrete column
// ============================================================
export function WallPost({
  position,
  height,
  width = 0.5,
  depth = 0.5,
  slotWidth = 0.17,
  slotDepth = 0.09,
  color = '#8a8580',
}: {
  position: [number, number, number]
  height: number
  width?: number
  depth?: number
  slotWidth?: number
  slotDepth?: number
  color?: string
}) {
  const material = useConcreteMaterial(color, 0.018)
  const flangeDepth = Math.max(0.08, (depth - slotWidth) / 2)
  const flangeZ = slotWidth / 2 + flangeDepth / 2
  const coreWidth = Math.max(0.15, width - slotDepth * 2)
  const topCollarHeight = 0.12

  return (
    <group position={[position[0], position[1], position[2]]}>
      {/* Solid recessed center web (forms left & right vertical panel slots) */}
      <mesh
        position={[0, height / 2, 0]}
        material={material}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[coreWidth, height, slotWidth]} />
      </mesh>

      {/* Front flange */}
      <mesh
        position={[0, height / 2, flangeZ]}
        material={material}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[width, height, flangeDepth]} />
      </mesh>

      {/* Back flange */}
      <mesh
        position={[0, height / 2, -flangeZ]}
        material={material}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[width, height, flangeDepth]} />
      </mesh>

      {/* Solid top shoulder block so top of column is completely closed */}
      <mesh
        position={[0, height - topCollarHeight / 2, 0]}
        material={material}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[width, topCollarHeight, depth]} />
      </mesh>
    </group>
  )
}

// ============================================================
// Panel geometry generators (crisp architectural relief)
// ============================================================
function createRockGeometry(w: number, h: number, d: number) {
  const geo = new THREE.BoxGeometry(w, h, d, 48, 12, 1)
  const pos = geo.attributes.position
  const borderX = w / 2 - 0.14
  const borderY = h / 2 - 0.07

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    if (Math.abs(z) >= d / 2 - 0.001) {
      // Keep clean flat edges inside post slots & seam borders
      if (Math.abs(x) < borderX && Math.abs(y) < borderY) {
        const edgeFadeX = Math.min(1, (borderX - Math.abs(x)) * 4)
        const edgeFadeY = Math.min(1, (borderY - Math.abs(y)) * 6)
        const mask = edgeFadeX * edgeFadeY
        const ridge1 = Math.abs(Math.sin(x * 4.5 + Math.cos(y * 6.0)))
        const ridge2 = Math.abs(Math.cos(x * 9.2 - y * 5.4)) * 0.5
        const chiseled = (ridge1 + ridge2 - 0.45) * 0.042 * mask
        pos.setZ(i, z + (z > 0 ? chiseled : -chiseled))
      }
    }
  }
  geo.computeVertexNormals()
  return geo
}

function createDiamondReliefGeometry(w: number, h: number, d: number, count: number) {
  // Crisp faceted diamond tiles along the panel
  const geo = new THREE.BoxGeometry(w, h, d, count * 16, 16, 1)
  const pos = geo.attributes.position
  const tileW = (w - 0.28) / count
  const halfH = h / 2 - 0.06
  const startX = -((tileW * count) / 2)

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    if (Math.abs(z) >= d / 2 - 0.001) {
      const localX = x - startX
      if (localX >= 0 && localX <= tileW * count && Math.abs(y) <= halfH) {
        const cellX = ((localX % tileW) / tileW) * 2 - 1 // -1..1
        const cellY = y / halfH // -1..1
        const manhattan = Math.abs(cellX) + Math.abs(cellY)
        // Sharp diamond pyramid inside tile, recessed groove at boundary
        let relief = 0
        if (manhattan < 0.92) {
          relief = (0.92 - manhattan) * 0.045
        } else {
          relief = -0.015
        }
        pos.setZ(i, z + (z > 0 ? relief : -relief))
      }
    }
  }
  geo.computeVertexNormals()
  return geo
}

// ============================================================
// Wall Panel — Molded concrete plank with crisp design detail
// ============================================================
export function WallPanel({
  position,
  width = 5,
  height = 1,
  thickness = 0.15,
  designId = 'CW-P-01',
  color = '#9e9e9e',
}: {
  position: [number, number, number]
  width?: number
  height?: number
  thickness?: number
  designId?: string
  color?: string
}) {
  const material = useConcreteMaterial(color, 0.014)
  // Darkened concrete shade for horizontal mortar/reveal seams (zero see-through!)
  const seamMaterial = useConcreteMaterial('#5c5854', 0.01)

  const rockGeo = useMemo(
    () => (designId === 'CW-P-02' ? createRockGeometry(width, height - 0.015, thickness) : null),
    [designId, width, height, thickness]
  )

  const diamondCount = Math.max(3, Math.round(width / 1.2))
  const diamondGeo = useMemo(
    () =>
      designId === 'CW-P-03' || designId === 'CW-P-04'
        ? createDiamondReliefGeometry(width, height - 0.015, thickness, diamondCount)
        : null,
    [designId, width, height, thickness, diamondCount]
  )

  // Brick/Square coffer layout (inspired by CW.jpg double-course chamfered bricks)
  const brickCols = Math.max(4, Math.round(width / 0.95))
  const brickRows = 2
  const usableW = width - 0.24
  const brickW = usableW / brickCols - 0.045
  const brickH = (height - 0.1) / brickRows - 0.035

  const innerCoreHeight = height - 0.02

  return (
    <group position={position}>
      {/* Recessed horizontal mortar shadow core (prevents any seam gap between stacked panels) */}
      <mesh material={seamMaterial} castShadow receiveShadow>
        <boxGeometry args={[width, height, Math.max(0.06, thickness - 0.03)]} />
      </mesh>

      {/* Design-specific front/back sculpted geometry */}
      {designId === 'CW-P-02' && rockGeo && (
        <mesh geometry={rockGeo} material={material} castShadow receiveShadow />
      )}

      {(designId === 'CW-P-03' || designId === 'CW-P-04') && diamondGeo && (
        <group>
          <mesh geometry={diamondGeo} material={material} castShadow receiveShadow />
          {/* Raised circular Bindi medallions inside each diamond for CW-P-04 */}
          {designId === 'CW-P-04' &&
            Array.from({ length: diamondCount }).map((_, idx) => {
              const tileW = (width - 0.28) / diamondCount
              const cx = -((tileW * diamondCount) / 2) + tileW * (idx + 0.5)
              return (
                <group key={`bindi-${idx}`} position={[cx, 0, 0]}>
                  <mesh
                    position={[0, 0, thickness / 2 + 0.025]}
                    rotation={[Math.PI / 2, 0, 0]}
                    material={material}
                    castShadow
                    receiveShadow
                  >
                    <cylinderGeometry args={[0.1, 0.125, 0.045, 20]} />
                  </mesh>
                  <mesh
                    position={[0, 0, -(thickness / 2 + 0.025)]}
                    rotation={[Math.PI / 2, 0, 0]}
                    material={material}
                    castShadow
                    receiveShadow
                  >
                    <cylinderGeometry args={[0.125, 0.1, 0.045, 20]} />
                  </mesh>
                </group>
              )
            })}
        </group>
      )}

      {/* CW-P-01: Plain architectural plank with recessed perimeter reveal */}
      {designId === 'CW-P-01' && (
        <group>
          <mesh material={material} castShadow receiveShadow>
            <boxGeometry args={[width, innerCoreHeight, thickness]} />
          </mesh>
          {/* Crisp raised central face on front & back */}
          <mesh position={[0, 0, thickness / 2 + 0.01]} material={material} castShadow receiveShadow>
            <boxGeometry args={[width - 0.28, innerCoreHeight - 0.1, 0.02]} />
          </mesh>
          <mesh position={[0, 0, -(thickness / 2 + 0.01)]} material={material} castShadow receiveShadow>
            <boxGeometry args={[width - 0.28, innerCoreHeight - 0.1, 0.02]} />
          </mesh>
        </group>
      )}

      {/* CW-P-05: Architectural Square / Double-bevel Brick Relief (inspired by CW.jpg) */}
      {designId === 'CW-P-05' && (
        <group>
          <mesh material={material} castShadow receiveShadow>
            <boxGeometry args={[width, innerCoreHeight, thickness - 0.01]} />
          </mesh>
          {Array.from({ length: brickRows }).map((_, r) => {
            const rowY = (r === 0 ? -1 : 1) * (brickH / 2 + 0.025)
            const stagger = r % 2 === 1 ? (usableW / brickCols) * 0.22 : 0
            return Array.from({ length: brickCols }).map((__, c) => {
              const step = usableW / brickCols
              const bx = -usableW / 2 + step * (c + 0.5) + (c === brickCols - 1 && stagger > 0 ? -stagger * 0.3 : stagger * 0.15)
              const clampedW = Math.min(brickW, usableW / 2 - Math.abs(bx) + brickW / 2)
              if (clampedW < 0.2) return null
              return (
                <group key={`brick-${r}-${c}`} position={[bx, rowY, 0]}>
                  {/* Outer raised brick frame */}
                  <mesh position={[0, 0, thickness / 2 + 0.012]} material={material} castShadow receiveShadow>
                    <boxGeometry args={[clampedW, brickH, 0.024]} />
                  </mesh>
                  <mesh position={[0, 0, -(thickness / 2 + 0.012)]} material={material} castShadow receiveShadow>
                    <boxGeometry args={[clampedW, brickH, 0.024]} />
                  </mesh>
                  {/* Inner recessed/stepped boss */}
                  <mesh position={[0, 0, thickness / 2 + 0.026]} material={material} castShadow receiveShadow>
                    <boxGeometry args={[clampedW - 0.1, brickH - 0.08, 0.014]} />
                  </mesh>
                  <mesh position={[0, 0, -(thickness / 2 + 0.026)]} material={material} castShadow receiveShadow>
                    <boxGeometry args={[clampedW - 0.1, brickH - 0.08, 0.014]} />
                  </mesh>
                </group>
              )
            })
          })}
        </group>
      )}
    </group>
  )
}

// ============================================================
// Top Decorative Panel — Grounded exactly at local y = 0 (no vertical gap!)
// ============================================================
export function TopPanel({
  position,
  width = 5,
  height = 1,
  thickness = 0.15,
  designId = 'CW-T-01',
  color = '#a09890',
}: {
  position: [number, number, number]
  width?: number
  height?: number
  thickness?: number
  designId?: string
  color?: string
}) {
  const material = useConcreteMaterial(color, 0.014)

  const geometry = useMemo(() => {
    const hw = width / 2
    const shape = new THREE.Shape()
    shape.moveTo(-hw, 0)

    if (designId === 'CW-T-02') {
      // Heritage Gable / Stepped Pediment
      shape.lineTo(-hw, height * 0.55)
      shape.lineTo(-hw * 0.68, height * 0.55)
      shape.lineTo(0, height)
      shape.lineTo(hw * 0.68, height * 0.55)
      shape.lineTo(hw, height * 0.55)
      shape.lineTo(hw, 0)
    } else if (designId === 'CW-T-03') {
      // Smooth 4-Scallop Crown (grounded at y=0, curves up cleanly)
      shape.lineTo(-hw, height * 0.48)
      const scallops = 4
      const ptsPerScallop = 10
      const totalPts = scallops * ptsPerScallop
      for (let i = 1; i <= totalPts; i++) {
        const t = i / totalPts
        const x = -hw + t * width
        const localT = (t * scallops) % 1 || (i === totalPts ? 1 : 0)
        const arch = Math.sin(localT * Math.PI)
        // Center scallops slightly taller like an architectural crest
        const centerBoost = (1 - Math.abs(t - 0.5) * 2) * height * 0.18
        const y = height * 0.48 + arch * height * 0.34 + centerBoost
        shape.lineTo(x, y)
      }
      shape.lineTo(hw, 0)
    } else {
      // CW-T-01: Classic Ornamental Wave Arch (inspired by CW.jpg)
      shape.lineTo(-hw, height * 0.52)
      shape.bezierCurveTo(
        -hw * 0.55,
        height * 0.52,
        -hw * 0.38,
        height,
        0,
        height
      )
      shape.bezierCurveTo(
        hw * 0.38,
        height,
        hw * 0.55,
        height * 0.52,
        hw,
        height * 0.52
      )
      shape.lineTo(hw, 0)
    }

    shape.closePath()

    const extrudeDepth = Math.max(0.06, thickness - 0.025)
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: extrudeDepth,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
      curveSegments: 28,
    })
    // Center ONLY along Z so local Y=0 stays exact bottom edge!
    geo.translate(0, 0, -extrudeDepth / 2)
    geo.computeVertexNormals()
    return geo
  }, [designId, width, height, thickness])

  return (
    <group position={position}>
      <mesh geometry={geometry} material={material} castShadow receiveShadow />
      {/* Decorative central rosette/medallion relief on TopPanel (front & back) */}
      <mesh
        position={[0, height * 0.45, thickness / 2 + 0.012]}
        rotation={[Math.PI / 2, 0, 0]}
        material={material}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[height * 0.22, height * 0.25, 0.03, 24]} />
      </mesh>
      <mesh
        position={[0, height * 0.45, -(thickness / 2 + 0.012)]}
        rotation={[Math.PI / 2, 0, 0]}
        material={material}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[height * 0.25, height * 0.22, 0.03, 24]} />
      </mesh>
      {/* Horizontal bottom molding rail */}
      <mesh position={[0, 0.04, 0]} material={material} castShadow receiveShadow>
        <boxGeometry args={[width, 0.08, thickness + 0.02]} />
      </mesh>
    </group>
  )
}

// ============================================================
// Post Cap — Flush with post top (local y = 0 is bottom of cap)
// ============================================================
export function PostCap({
  position,
  width = 0.64,
  height = 0.32,
  capId = 'CW-C-01',
  color = '#8a8580',
}: {
  position: [number, number, number]
  width?: number
  height?: number
  capId?: string
  color?: string
}) {
  const material = useConcreteMaterial(color, 0.014)

  if (capId === 'CW-C-02') {
    // Modern Two-Tier Architectural Flat Coping Cap
    const h1 = height * 0.48
    const h2 = height * 0.42
    return (
      <group position={position}>
        <mesh position={[0, h1 / 2, 0]} material={material} castShadow receiveShadow>
          <boxGeometry args={[width * 1.08, h1, width * 1.08]} />
        </mesh>
        <mesh position={[0, h1 + h2 / 2, 0]} material={material} castShadow receiveShadow>
          <boxGeometry args={[width * 0.82, h2, width * 0.82]} />
        </mesh>
      </group>
    )
  }

  if (capId === 'CW-C-03') {
    // Architectural Sphere Finial Cap
    const baseH = height * 0.35
    const neckH = height * 0.2
    const ballR = width * 0.28
    return (
      <group position={position}>
        <mesh position={[0, baseH / 2, 0]} material={material} castShadow receiveShadow>
          <boxGeometry args={[width, baseH, width]} />
        </mesh>
        <mesh position={[0, baseH + neckH / 2, 0]} material={material} castShadow receiveShadow>
          <cylinderGeometry args={[ballR * 0.72, ballR * 0.95, neckH, 20]} />
        </mesh>
        <mesh position={[0, baseH + neckH + ballR * 0.82, 0]} material={material} castShadow receiveShadow>
          <sphereGeometry args={[ballR, 24, 24]} />
        </mesh>
      </group>
    )
  }

  // Default CW-C-01: Classic Stepped Pyramid Cap
  const baseH = height * 0.32
  const pyramidH = height * 0.68
  return (
    <group position={position}>
      {/* Wide drip-edge plinth sitting flush at y = 0 */}
      <mesh position={[0, baseH / 2, 0]} material={material} castShadow receiveShadow>
        <boxGeometry args={[width, baseH, width]} />
      </mesh>
      {/* Pyramid rotated 45 deg so edges align square with the post */}
      <mesh
        position={[0, baseH + pyramidH / 2, 0]}
        rotation={[0, Math.PI / 4, 0]}
        material={material}
        castShadow
        receiveShadow
      >
        <coneGeometry args={[width * 0.66, pyramidH, 4]} />
      </mesh>
    </group>
  )
}

// ============================================================
// Ground Plane
// ============================================================
export function GroundPlane({ size = 250 }: { size?: number }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[size, size]} />
      <meshStandardMaterial color="#e6e2dc" roughness={0.96} metalness={0.0} />
    </mesh>
  )
}
