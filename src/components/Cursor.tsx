import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useMediaQuery } from '../hooks/useEnvironment'

export function Cursor() {
  const isFine = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduce = useReducedMotion()
  const enabled = isFine && !reduce
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.28 })
  const springY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.28 })
  const dotSpringX = useSpring(dotX, { stiffness: 900, damping: 45, mass: 0.12 })
  const dotSpringY = useSpring(dotY, { stiffness: 900, damping: 45, mass: 0.12 })
  const [active, setActive] = useState(false)
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('cursor-custom')
      return
    }
    document.body.classList.add('cursor-custom')

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x.set(event.clientX)
      y.set(event.clientY)
      dotX.set(event.clientX)
      dotY.set(event.clientY)
      setVisible(true)
      const target = (event.target as HTMLElement).closest<HTMLElement>(
        'a, button, [role="button"], input, select, textarea, [data-cursor]',
      )
      if (target) {
        setActive(true)
        setLabel(target.getAttribute('data-cursor') ?? '')
      } else {
        setActive(false)
        setLabel('')
      }
    }
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)

    return () => {
      document.body.classList.remove('cursor-custom')
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
    }
  }, [dotX, dotY, enabled, x, y])

  if (!enabled) return null

  return (
    <>
      <motion.div
        className={`cursor-shell ${active ? 'is-active' : ''}`}
        data-label={label}
        style={{ x: springX, y: springY, opacity: visible ? 1 : 0 }}
        aria-hidden="true"
      />
      <motion.div
        className="cursor-dot"
        style={{ x: dotSpringX, y: dotSpringY, opacity: visible ? 1 : 0 }}
        aria-hidden="true"
      />
    </>
  )
}
