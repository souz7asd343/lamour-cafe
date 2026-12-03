import Lenis from 'lenis'

let lenisInstance: Lenis | null = null

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance
}

export function scrollToTarget(target: string | HTMLElement, offset = -78) {
  const element = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  if (!element) return

  if (lenisInstance) {
    lenisInstance.scrollTo(element, { offset, duration: 1.4 })
    return
  }

  const top = element.getBoundingClientRect().top + window.scrollY + offset
  window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
