import { create } from 'zustand'
import type { MenuCategoryId } from '../data/site'

export type ViewerVariant = 'cup' | 'cappuccino' | 'affogato' | 'pao'

type UIState = {
  menuCategory: MenuCategoryId
  setMenuCategory: (category: MenuCategoryId) => void
  viewerVariant: ViewerVariant
  setViewerVariant: (variant: ViewerVariant) => void
  exploded: boolean
  toggleExploded: () => void
  lifted: boolean
  setLifted: (lifted: boolean) => void
  lightMode: boolean
  setLightMode: (light: boolean) => void
  preloaderDone: boolean
  setPreloaderDone: (done: boolean) => void
  menuPdfOpen: boolean
  setMenuPdfOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  menuCategory: 'cafes',
  setMenuCategory: (menuCategory) => set({ menuCategory }),
  viewerVariant: 'cup',
  setViewerVariant: (viewerVariant) => set({ viewerVariant, lifted: false }),
  exploded: false,
  toggleExploded: () => set((state) => ({ exploded: !state.exploded })),
  lifted: false,
  setLifted: (lifted) => set({ lifted }),
  lightMode: false,
  setLightMode: (lightMode) => set({ lightMode }),
  preloaderDone: false,
  setPreloaderDone: (preloaderDone) => set({ preloaderDone }),
  menuPdfOpen: false,
  setMenuPdfOpen: (menuPdfOpen) => set({ menuPdfOpen }),
}))
