import { useId } from 'react'
import { cn } from '../lib/cn'

type LogoProps = {
  className?: string
}

export function Logo({ className }: LogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bgId = `lamour-bg-${uid}`
  const goldId = `lamour-gold-${uid}`
  const css = `.serif { font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, 'Times New Roman', serif; } .sans { font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif; }`

  return (
    <svg
      viewBox="0 0 600 600"
      className={cn('block', className)}
      role="img"
      aria-label="L'amour Café"
      preserveAspectRatio="xMidYMid meet"
      focusable="false"
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#93401F" />
          <stop offset="55%" stopColor="#8B3A1B" />
          <stop offset="100%" stopColor="#7A3016" />
        </linearGradient>
        <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#A8781F" />
          <stop offset="45%" stopColor="#D7A63E" />
          <stop offset="100%" stopColor="#A8781F" />
        </linearGradient>
        <style>{css}</style>
      </defs>

      <rect width="600" height="600" fill={`url(#${bgId})`} />

      <g stroke={`url(#${goldId})`} fill="none" strokeWidth="1.6" opacity="0.9">
        <path d="M60 62 C150 62 185 78 300 78 C415 78 450 62 540 62" />
        <path d="M60 78 C150 78 185 62 300 62 C415 62 450 78 540 78" opacity="0.35" />
        <path d="M300 40 c-7 8 -14 10 -14 18 a14 14 0 0 0 28 0 c0 -8 -7 -10 -14 -18 z" fill={`url(#${goldId})`} stroke="none" />
        <path d="M300 58 l-10 12 h20 z" fill={`url(#${goldId})`} stroke="none" />
        <circle cx="268" cy="62" r="3.2" fill={`url(#${goldId})`} stroke="none" />
        <circle cx="332" cy="62" r="3.2" fill={`url(#${goldId})`} stroke="none" />
        <path d="M300 78 c-18 -14 -30 -6 -26 6 3 9 16 8 26 -6 z" fill="none" />
        <path d="M300 78 c18 -14 30 -6 26 6 -3 9 -16 8 -26 -6 z" fill="none" />
      </g>

      <g stroke={`url(#${goldId})`} fill="none" strokeWidth="1.6" opacity="0.9" transform="translate(0,600) scale(1,-1)">
        <path d="M60 62 C150 62 185 78 300 78 C415 78 450 62 540 62" />
        <path d="M60 78 C150 78 185 62 300 62 C415 62 450 78 540 78" opacity="0.35" />
        <path d="M300 40 c-7 8 -14 10 -14 18 a14 14 0 0 0 28 0 c0 -8 -7 -10 -14 -18 z" fill={`url(#${goldId})`} stroke="none" />
        <path d="M300 58 l-10 12 h20 z" fill={`url(#${goldId})`} stroke="none" />
        <circle cx="268" cy="62" r="3.2" fill={`url(#${goldId})`} stroke="none" />
        <circle cx="332" cy="62" r="3.2" fill={`url(#${goldId})`} stroke="none" />
        <path d="M300 78 c-18 -14 -30 -6 -26 6 3 9 16 8 26 -6 z" fill="none" />
        <path d="M300 78 c18 -14 30 -6 26 6 -3 9 -16 8 -26 -6 z" fill="none" />
      </g>

      <text x="300" y="352" textAnchor="middle" className="serif" fontSize="300" fontWeight="700" fill="#F6ECE0" letterSpacing="-4">
        A
      </text>
      <path d="M232 352 a68 68 0 0 1 136 0" fill="none" stroke="#8B3A1B" strokeWidth="16" opacity="0.95" />
      <path d="M236 356 a64 64 0 0 1 128 0" fill="none" stroke="#8B3A1B" strokeWidth="10" opacity="0.95" />

      <text x="300" y="418" textAnchor="middle" className="serif" fontSize="46" fontWeight="600" fill="#F6ECE0" letterSpacing="6">
        L&apos;AMOUR
      </text>

      <text x="300" y="448" textAnchor="middle" className="sans" fontSize="11" fontWeight="500" fill="#D7A63E" letterSpacing="3.4">
        CAFÉ &amp; CULTURE
      </text>
    </svg>
  )
}
