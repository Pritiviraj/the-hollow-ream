import { create } from 'zustand'

export interface RendererInfo {
  webglVersion: string
  gpu: string
}

interface DiagnosticsState {
  renderer: RendererInfo | null
  physicsReady: boolean
  setRenderer: (info: RendererInfo) => void
  setPhysicsReady: (ready: boolean) => void
}

export const useDiagnosticsStore = create<DiagnosticsState>()((set) => ({
  renderer: null,
  physicsReady: false,
  setRenderer: (renderer) => set({ renderer }),
  setPhysicsReady: (physicsReady) => set({ physicsReady }),
}))