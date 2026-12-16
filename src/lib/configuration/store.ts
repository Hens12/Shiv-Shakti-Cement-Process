import { create } from 'zustand'
import {
  calculateCompoundWall,
  generateConfigId,
  type WallConfig,
  type WallCalculation,
  type Unit,
} from '@/lib/calculations/compound-wall'

// ----------------------------------------------------------
// Panel design definitions
// ----------------------------------------------------------
export interface PanelDesign {
  id: string
  code: string
  name: string
  image?: string
}

export interface TopDesign {
  id: string
  code: string
  name: string
  image?: string
}

export interface CapDesign {
  id: string
  code: string
  name: string
}

export const PANEL_DESIGNS: PanelDesign[] = [
  { id: 'CW-P-01', code: 'CW-P-01', name: 'Plain' },
  { id: 'CW-P-02', code: 'CW-P-02', name: 'Rock' },
  { id: 'CW-P-03', code: 'CW-P-03', name: 'Diamond' },
  { id: 'CW-P-04', code: 'CW-P-04', name: 'Diamond with Bindi' },
  { id: 'CW-P-05', code: 'CW-P-05', name: 'Square' },
]

export const TOP_DESIGNS: TopDesign[] = [
  { id: 'CW-T-01', code: 'CW-T-01', name: 'Top Design 01' },
  { id: 'CW-T-02', code: 'CW-T-02', name: 'Top Design 02' },
  { id: 'CW-T-03', code: 'CW-T-03', name: 'Top Design 03' },
]

export const CAP_DESIGNS: CapDesign[] = [
  { id: 'CW-C-01', code: 'CW-C-01', name: 'Cap 01' },
  { id: 'CW-C-02', code: 'CW-C-02', name: 'Cap 02' },
  { id: 'CW-C-03', code: 'CW-C-03', name: 'Cap 03' },
]

export const WALL_LENGTHS = [10, 20, 30, 40, 50, 100]
export const WALL_HEIGHTS = [4, 5, 6, 7, 8, 9, 10]
export const POST_HEIGHTS = [6, 7, 8, 9, 10]

export const MATERIALS = [
  { id: 'natural', name: 'Natural Concrete', color: '#9e9e9e' },
  { id: 'light', name: 'Light Concrete', color: '#c8c0b8' },
  { id: 'dark', name: 'Dark Concrete', color: '#5a5a5a' },
  { id: 'custom', name: 'Custom Color', color: '#b0b0b0' },
]

// ----------------------------------------------------------
// Configurator state
// ----------------------------------------------------------
export interface ConfiguratorState {
  // Configuration values
  wallLength: number
  wallHeight: number
  unit: Unit
  panelDesignId: string
  panelWidth: number
  panelHeight: number
  panelThickness: number
  postHeight: number
  postWidth: number
  postDepth: number
  topDesignId: string | null
  capId: string | null
  material: string
  customColor: string

  // UI state
  showDimensions: boolean
  architectMode: boolean
  currentStep: number
  configId: string | null

  // Actions
  setWallLength: (v: number) => void
  setWallHeight: (v: number) => void
  setUnit: (v: Unit) => void
  setPanelDesignId: (v: string) => void
  setPanelWidth: (v: number) => void
  setPanelHeight: (v: number) => void
  setPostHeight: (v: number) => void
  setTopDesignId: (v: string | null) => void
  setCapId: (v: string | null) => void
  setMaterial: (v: string) => void
  setCustomColor: (v: string) => void
  setShowDimensions: (v: boolean) => void
  setArchitectMode: (v: boolean) => void
  setCurrentStep: (v: number) => void

  // Computed
  getCalculation: () => WallCalculation
  getWallConfig: () => WallConfig
  serialize: () => string
  deserialize: (data: string) => void
  generateId: () => string
}

export const useConfiguratorStore = create<ConfiguratorState>((set, get) => ({
  wallLength: 40,
  wallHeight: 6,
  unit: 'ft',
  panelDesignId: 'CW-P-01',
  panelWidth: 5,
  panelHeight: 1,
  panelThickness: 0.15,
  postHeight: 8,
  postWidth: 0.5,
  postDepth: 0.5,
  topDesignId: null,
  capId: null,
  material: 'natural',
  customColor: '#9e9e9e',
  showDimensions: false,
  architectMode: false,
  currentStep: 0,
  configId: null,

  setWallLength: (v) => set({ wallLength: v }),
  setWallHeight: (v) => set({ wallHeight: v }),
  setUnit: (v) => set({ unit: v }),
  setPanelDesignId: (v) => set({ panelDesignId: v }),
  setPanelWidth: (v) => set({ panelWidth: v }),
  setPanelHeight: (v) => set({ panelHeight: v }),
  setPostHeight: (v) => set({ postHeight: v }),
  setTopDesignId: (v) => set({ topDesignId: v }),
  setCapId: (v) => set({ capId: v }),
  setMaterial: (v) => set({ material: v }),
  setCustomColor: (v) => set({ customColor: v }),
  setShowDimensions: (v) => set({ showDimensions: v }),
  setArchitectMode: (v) => set({ architectMode: v }),
  setCurrentStep: (v) => set({ currentStep: v }),

  getWallConfig: () => {
    const s = get()
    return {
      wallLength: s.wallLength,
      wallHeight: s.wallHeight,
      unit: s.unit,
      panelWidth: s.panelWidth,
      panelHeight: s.panelHeight,
      panelThickness: s.panelThickness,
      postWidth: s.postWidth,
      postDepth: s.postDepth,
      postHeight: s.postHeight,
      hasTopDesign: s.topDesignId !== null,
      topDesignHeight: 1,
      hasCap: s.capId !== null,
      capHeight: 0.3,
    }
  },

  getCalculation: () => {
    return calculateCompoundWall(get().getWallConfig())
  },

  serialize: () => {
    const s = get()
    return btoa(JSON.stringify({
      wl: s.wallLength, wh: s.wallHeight, u: s.unit,
      pd: s.panelDesignId, pw: s.panelWidth, ph: s.panelHeight,
      poh: s.postHeight, td: s.topDesignId, c: s.capId,
      m: s.material, cc: s.customColor,
    }))
  },

  deserialize: (data: string) => {
    try {
      const d = JSON.parse(atob(data))
      set({
        wallLength: d.wl, wallHeight: d.wh, unit: d.u,
        panelDesignId: d.pd, panelWidth: d.pw, panelHeight: d.ph,
        postHeight: d.poh, topDesignId: d.td, capId: d.c,
        material: d.m, customColor: d.cc,
      })
    } catch { /* ignore invalid data */ }
  },

  generateId: () => {
    const id = generateConfigId()
    set({ configId: id })
    return id
  },
}))
