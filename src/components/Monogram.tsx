import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../lib/cn'

type MonogramProps = {
  className?: string
  decorative?: boolean
  label?: string
}

export function Monogram({ className, decorative = true, label = "L'amour Café" }: MonogramProps) {
  const rawId = useId()
  const maskId = `monogram-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <svg
      viewBox="0 0 200 200"
      className={cn('block', className)}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      focusable="false"
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
          <rect width="200" height="200" fill="black" />
          <text
            x="100"
            y="172"
            textAnchor="middle"
            fill="white"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="206"
            fontWeight="600"
            letterSpacing="-6"
          >
            A
          </text>
          <path
            d="M51 174a49 49 0 0 1 98 0"
            fill="none"
            stroke="black"
            strokeWidth="13"
            strokeLinecap="round"
          />
        </mask>
      </defs>
      <rect width="200" height="200" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  )
}

type OrnamentProps = {
  className?: string
  light?: boolean
  align?: 'center' | 'left'
  width?: number
}

export function Ornament({ className, light = false, align = 'center', width }: OrnamentProps) {
  const reduce = useReducedMotion()
  const pathProps = {
    initial: reduce ? undefined : { pathLength: 0, opacity: 0 },
    whileInView: reduce ? undefined : { pathLength: 1, opacity: 1 },
    viewport: { once: true, amount: 0.8 },
    transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] as const },
  }

  return (
    <div
      className={cn('ornament', align === 'left' && 'ornament--left', light && 'ornament--light', className)}
      aria-hidden="true"
    >
      <svg viewBox="0 0 420 28" style={width ? { width } : undefined}>
        <motion.path
          d="M8 14H166"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeLinecap="round"
          {...pathProps}
        />
        <motion.path
          d="M254 14H412"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeLinecap="round"
          {...pathProps}
        />
        <motion.path
          d="M210 2.5c-8 7-8 16 0 23 8-7 8-16 0-23Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          {...pathProps}
        />
        <motion.path
          d="M210 6.5c-4.5 4-4.5 11 0 15 4.5-4 4.5-11 0-15Z"
          fill="currentColor"
          opacity="0.5"
          {...pathProps}
        />
        <motion.circle cx="181" cy="14" r="2.2" fill="currentColor" {...pathProps} />
        <motion.circle cx="239" cy="14" r="2.2" fill="currentColor" {...pathProps} />
        <motion.path
          d="M190 14h7m26 0h7"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeLinecap="round"
          {...pathProps}
        />
      </svg>
    </div>
  )
}
