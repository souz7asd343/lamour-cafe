import { useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Monogram } from './Monogram'

type PreloaderProps = {
  onDone: () => void
}

export function Preloader({ onDone }: PreloaderProps) {
  const reduce = useReducedMotion()
  const clipId = `cup-fill-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'loading' | 'cover' | 'exit'>('loading')
  const [skipped, setSkipped] = useState(false)
  const skippedRef = useRef(false)
  useEffect(() => {
    const duration = reduce ? 320 : 800
    const start = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const raw = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - raw, 3)
      setProgress(Math.round(eased * 100))
      if (raw < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        window.setTimeout(() => {
          if (!skippedRef.current) setPhase('cover')
        }, 70)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduce])

  useEffect(() => {
    if (phase !== 'cover') return
    const timer = window.setTimeout(() => setPhase('exit'), reduce ? 100 : 260)
    return () => window.clearTimeout(timer)
  }, [phase, reduce])

  useEffect(() => {
    if (phase !== 'exit') return
    const timer = window.setTimeout(onDone, reduce ? 180 : skippedRef.current ? 260 : 600)
    return () => window.clearTimeout(timer)
  }, [onDone, phase, reduce])

  const finish = () => {
    skippedRef.current = true
    setSkipped(true)
    setProgress(100)
    setPhase('exit')
  }

  const liquidOffset = (1 - progress / 100) * 70

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      animate={phase === 'exit' ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: reduce ? 0.25 : skipped ? 0.4 : 0.78, ease: [0.76, 0, 0.24, 1] }}
      role="status"
      aria-live="polite"
      aria-label="Carregando a experiência L'amour Café"
    >
      <img
        className="preloader__photo"
        src="/images/hero-bg.webp"
        alt=""
        aria-hidden="true"
        width="800"
        height="1201"
        decoding="async"
      />
      <div className="preloader__veil" aria-hidden="true" />
      <div className="preloader__grain" />
      <div className="preloader__center">
        <Monogram className="preloader__monogram" />
        <div className="preloader__cup" aria-hidden="true">
          <svg viewBox="0 0 160 150" className="preloader__cup-svg">
            <defs>
              <clipPath id={clipId}>
                <path d="M42 56h76l-8.2 52.2c-1.7 10.5-9.8 17.8-20.5 17.8H70.7c-10.7 0-18.8-7.3-20.5-17.8L42 56Z" />
              </clipPath>
            </defs>
            <ellipse cx="80" cy="132" rx="57" ry="9" fill="rgba(244,232,216,0.12)" />
            <path
              d="M42 56h76l-8.2 52.2c-1.7 10.5-9.8 17.8-20.5 17.8H70.7c-10.7 0-18.8-7.3-20.5-17.8L42 56Z"
              fill="rgba(244,232,216,0.06)"
              stroke="#F4E8D8"
              strokeWidth="1.25"
            />
            <g clipPath={`url(#${clipId})`}>
              <g style={{ transform: `translateY(${liquidOffset}px)`, transition: 'transform 0.18s linear' }}>
                <rect x="38" y="52" width="84" height="82" fill="#3A1F0E" />
                <path
                  d="M38 56c10 4 20 4 30 0s20-4 30 0 16 4 24 0v7H38v-7Z"
                  fill="#6A3A1E"
                  opacity="0.75"
                />
                <ellipse cx="82" cy="59" rx="32" ry="4" fill="#8B552D" opacity="0.32" />
              </g>
            </g>
            <path
              d="M42 56h76"
              stroke="#E0B65A"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M121 69c18-2 25 7 24 19-1 11-9 18-24 16"
              fill="none"
              stroke="#F4E8D8"
              strokeWidth="1.3"
            />
            <path
              d="M66 38c-7-9 7-13 0-22M82 38c-7-9 7-13 0-22M98 38c-7-9 7-13 0-22"
              fill="none"
              stroke="#F4E8D8"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.42"
            >
              <animate attributeName="opacity" values="0.12;0.48;0.12" dur="2.4s" repeatCount="indefinite" />
            </path>
          </svg>
        </div>
        <div className="preloader__percent" aria-hidden="true">
          {progress.toString().padStart(3, '0')}
          <small>%</small>
        </div>
        <div className="preloader__label">A infusão começa</div>
        <div className="preloader__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <div className="preloader__bar-fill" style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      </div>
      <button type="button" className="preloader__skip" onClick={finish}>
        Pular
      </button>
      <motion.div
        className="preloader__wipe"
        initial={{ y: '100%' }}
        animate={{ y: phase === 'loading' ? '100%' : '0%' }}
        transition={{ duration: reduce ? 0.2 : 0.62, ease: [0.76, 0, 0.24, 1] }}
      />
    </motion.div>
  )
}
