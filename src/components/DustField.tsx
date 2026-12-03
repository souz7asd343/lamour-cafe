import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

type DustFieldProps = {
  count?: number
  className?: string
}

export function DustField({ count = 34, className }: DustFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let frame = 0
    let running = true
    const particles = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.5 + 0.35,
      vx: (Math.random() - 0.5) * 0.00008,
      vy: -Math.random() * 0.0001 - 0.00003,
      alpha: Math.random() * 0.4 + 0.08,
      phase: Math.random() * Math.PI * 2,
    }))

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      if (!running) return
      context.clearRect(0, 0, width, height)
      for (const p of particles) {
        if (!reduce) {
          p.x += p.vx
          p.y += p.vy
          if (p.y < -0.03) p.y = 1.03
          if (p.x < -0.03) p.x = 1.03
          if (p.x > 1.03) p.x = -0.03
        }
        const flicker = 0.72 + Math.sin(time * 0.0006 + p.phase) * 0.28
        context.beginPath()
        context.fillStyle = `rgba(224, 182, 90, ${p.alpha * flicker})`
        context.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2)
        context.fill()
      }
      if (!reduce) frame = requestAnimationFrame(draw)
    }

    resize()
    draw(0)
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting
        if (running && !reduce) {
          cancelAnimationFrame(frame)
          frame = requestAnimationFrame(draw)
        }
      },
      { threshold: 0.05 },
    )
    intersectionObserver.observe(canvas)

    return () => {
      running = false
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
    }
  }, [count, reduce])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
