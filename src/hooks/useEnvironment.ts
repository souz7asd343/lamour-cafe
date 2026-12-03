import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export function useWebGLSupport() {
  const [supported, setSupported] = useState<boolean | null>(null)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
      setSupported(Boolean(gl))
    } catch {
      setSupported(false)
    }
  }, [])

  return supported
}

export function useDeviceTier() {
  const [tier, setTier] = useState<'high' | 'low'>('high')

  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
    const memory = nav.deviceMemory ?? 8
    const cores = navigator.hardwareConcurrency ?? 8
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = nav.connection?.saveData ?? false
    const isSmall = window.matchMedia('(max-width: 640px)').matches
    setTier(reduced || saveData || memory <= 4 || cores <= 4 || isSmall ? 'low' : 'high')
  }, [])

  return tier
}

export function useIsTouch() {
  const [isTouch, setIsTouch] = useState(false)
  useEffect(() => {
    setIsTouch(window.matchMedia('(hover: none), (pointer: coarse)').matches)
  }, [])
  return isTouch
}

export function useReduced() {
  return Boolean(useReducedMotion())
}

export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    document.body.classList.add('is-locked')
    return () => document.body.classList.remove('is-locked')
  }, [locked])
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false,
  )

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])

  return matches
}
