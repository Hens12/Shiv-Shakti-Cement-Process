// ============================================================
// Compound Wall Calculation Engine
// ============================================================
// Pure functions — no React dependencies.
// Unit-aware, fully testable.
// ============================================================

export type Unit = 'ft' | 'm' | 'in' | 'cm'

export interface WallConfig {
  wallLength: number
  wallHeight: number
  unit: Unit
  panelWidth: number
  panelHeight: number
  panelThickness: number
  postWidth: number
  postDepth: number
  postHeight: number
  hasTopDesign: boolean
  topDesignHeight: number
  hasCap: boolean
  capHeight: number
}

export interface WallCalculation {
  numberOfSpans: number
  numberOfPosts: number
  panelsPerSpan: number
  totalPanels: number
  topSections: number
  caps: number
  actualWallLength: number
  actualWallHeight: number
  postPositions: number[]    // x positions of each post
  spanCenters: number[]      // x center of each span
  panelStackHeight: number   // total stacked panel height
}

// ----------------------------------------------------------
// Unit conversion
// ----------------------------------------------------------
const TO_FEET: Record<Unit, number> = {
  ft: 1,
  m: 3.28084,
  in: 1 / 12,
  cm: 0.0328084,
}

export function convertToFeet(value: number, from: Unit): number {
  return value * TO_FEET[from]
}

export function convertFromFeet(valueFt: number, to: Unit): number {
  return valueFt / TO_FEET[to]
}

export function convertUnit(value: number, from: Unit, to: Unit): number {
  if (from === to) return value
  return convertFromFeet(convertToFeet(value, from), to)
}

// ----------------------------------------------------------
// Core calculator
// ----------------------------------------------------------
export function calculateCompoundWall(config: WallConfig): WallCalculation {
  const {
    wallLength,
    wallHeight,
    panelWidth,
    panelHeight,
    postWidth,
    postHeight,
    hasTopDesign,
    topDesignHeight,
    hasCap,
  } = config

  // Available span width = space between two posts for panels
  const spanWidth = panelWidth

  // Number of spans = how many panel sections fit in the wall length
  // Each span occupies: postWidth + panelWidth
  // Total = numberOfSpans * panelWidth + (numberOfSpans + 1) * postWidth
  // wallLength = numberOfSpans * spanWidth + (numberOfSpans + 1) * postWidth
  // wallLength = numberOfSpans * (spanWidth + postWidth) + postWidth
  // numberOfSpans = (wallLength - postWidth) / (spanWidth + postWidth)
  
  const rawSpans = (wallLength - postWidth) / (spanWidth + postWidth)
  const numberOfSpans = Math.max(1, Math.round(rawSpans))

  // Recalculate actual wall length based on integer spans
  const actualWallLength = numberOfSpans * (spanWidth + postWidth) + postWidth

  // Posts = spans + 1
  const numberOfPosts = numberOfSpans + 1

  // Panels per span — how many panels stack vertically
  const effectiveWallHeight = hasTopDesign
    ? wallHeight - topDesignHeight
    : wallHeight

  // Don't exceed post height
  const maxPanelHeight = Math.min(effectiveWallHeight, postHeight)
  const panelsPerSpan = Math.max(1, Math.round(maxPanelHeight / panelHeight))

  const panelStackHeight = panelsPerSpan * panelHeight
  const actualWallHeight = panelStackHeight + (hasTopDesign ? topDesignHeight : 0)

  const totalPanels = numberOfSpans * panelsPerSpan
  const topSections = hasTopDesign ? numberOfSpans : 0
  const caps = hasCap ? numberOfPosts : 0

  // Post positions (x coordinates, starting from 0)
  const postPositions: number[] = []
  for (let i = 0; i <= numberOfSpans; i++) {
    postPositions.push(i * (spanWidth + postWidth))
  }

  // Span centers (exact midpoint of clear space between post i [px, px+postWidth] and post i+1)
  const spanCenters: number[] = []
  for (let i = 0; i < numberOfSpans; i++) {
    const leftPostX = postPositions[i]
    spanCenters.push(leftPostX + postWidth + spanWidth / 2)
  }

  return {
    numberOfSpans,
    numberOfPosts,
    panelsPerSpan,
    totalPanels,
    topSections,
    caps,
    actualWallLength,
    actualWallHeight,
    postPositions,
    spanCenters,
    panelStackHeight,
  }
}

// ----------------------------------------------------------
// Configuration ID generator
// ----------------------------------------------------------
let counter = 0
export function generateConfigId(): string {
  counter++
  const year = new Date().getFullYear()
  const pad = String(counter).padStart(4, '0')
  return `CW-${year}-${pad}`
}

// ----------------------------------------------------------
// Estimated components summary
// ----------------------------------------------------------
export function getComponentSummary(calc: WallCalculation, config: WallConfig) {
  return {
    posts: { label: 'Posts', count: calc.numberOfPosts, height: config.postHeight, unit: config.unit },
    panels: { label: 'Wall Panels', count: calc.totalPanels, size: `${config.panelWidth}×${config.panelHeight}`, unit: config.unit },
    topSections: { label: 'Top Sections', count: calc.topSections },
    caps: { label: 'Post Caps', count: calc.caps },
  }
}
