import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useVelocity } from 'framer-motion'
import { cn } from '../lib/cn'

type MarqueeRowProps = {
  items: readonly string[]
  reverse?: boolean
  className?: string
}

export function MarqueeRow({ items, reverse = false, className }: MarqueeRowProps) {
  const reduce = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const [halfWidth, setHalfWidth] = useState(0)
  const x = useMotionValue(reverse ? 0 : 0)
  const paused = useRef(false)
  const visible = useRef(true)
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)

  useEffect(() => {
    if (!trackRef.current) return
    const measure = () => {
      const width = trackRef.current ? trackRef.current.scrollWidth / 2 : 0
      setHalfWidth(width)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(trackRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduce) return
    if (reverse && halfWidth) x.set(-halfWidth)
  }, [halfWidth, reduce, reverse, x])

  useEffect(() => {
    const onVisibility = () => {
      visible.current = document.visibilityState === 'visible'
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useAnimationFrame((_time, delta) => {
    if (reduce || !halfWidth || paused.current || !visible.current) return
    const dt = Math.min(delta, 48)
    const scrollBoost = Math.max(-120, Math.min(120, velocity.get() * 0.018))
    const base = reverse ? 0.038 : 0.044
    const step = (base * dt + scrollBoost) * (reverse ? -1 : 1)
    let next = x.get() + step

    if (next <= -halfWidth) next += halfWidth
    if (next >= 0) next -= halfWidth
    x.set(next)
  })

  const content = items.map((item) => (
    <span className="marquee-item" key={item}>
      {item}
    </span>
  ))

  return (
    <div
      className={cn('marquee-row', reverse && 'marquee-row--reverse', className)}
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
      onFocus={() => {
        paused.current = true
      }}
      onBlur={() => {
        paused.current = false
      }}
      aria-hidden="true"
    >
      <motion.div ref={trackRef} className="marquee-track" style={{ x }}>
        {content}
        {content}
      </motion.div>
    </div>
  )
}

type MarqueeProps = {
  items: readonly string[]
  className?: string
}

export function Marquee({ items, className }: MarqueeProps) {
  return (
    <section className={cn('marquee-band', className)} aria-label="L'amour Café em poucas palavras">
      <p className="sr-only">{items.join(' · ')}</p>
      <MarqueeRow items={items} />
      <MarqueeRow items={items} reverse />
    </section>
  )
}
