import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  )
}

export function ArrowLeft(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20 12H4m6-6-6 6 6 6" />
    </svg>
  )
}

export function ChevronDown(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function Star(props: IconProps & { filled?: boolean }) {
  const { filled = true, ...rest } = props
  return (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2" aria-hidden {...rest}>
      <path d="m12 2.8 2.78 5.63 6.22.9-4.5 4.39 1.06 6.2L12 16.99l-5.56 2.93 1.06-6.2L3 9.33l6.22-.9L12 2.8Z" />
    </svg>
  )
}

export function Paw(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M8.2 11.4c1.1-.3 1.8-1.5 1.8-3.1 0-2-1.1-3.6-2.5-3.6S5 6.3 5 8.3c0 1.9 1.2 3.4 3.2 3.1Zm7.6 0c1.1.3 3.2-1.2 3.2-3.1 0-2-1.1-3.6-2.5-3.6s-2.5 1.6-2.5 3.6c0 1.6.7 2.8 1.8 3.1ZM4.3 15.6c.2 1.5 1.6 2.5 3.2 2.4 1.5-.1 2.7-1.2 3.1-2.7.2-.9-.4-1.8-1.3-2.2-1.4-.5-2.9-.1-3.9 1-.7.4-1.2 1-1.1 1.5Zm15.4 0c.1-.5-.4-1.1-1.1-1.5-1-1.1-2.5-1.5-3.9-1-.9.4-1.5 1.3-1.3 2.2.4 1.5 1.6 2.6 3.1 2.7 1.6.1 3-.9 3.2-2.4ZM12 14.3c-1.4 0-2.6.9-3 2.2-.3 1.1.5 2.2 1.6 2.5 1.1.4 2.3.4 3.4 0 1.1-.3 1.9-1.4 1.6-2.5-.4-1.3-1.6-2.2-3.6-2.2Z" />
    </svg>
  )
}

export function Parking(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <path d="M10 17V7h3.2a3.2 3.2 0 0 1 0 6.4H10" />
    </svg>
  )
}

export function Clock(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export function MapPin(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  )
}

export function Phone(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6.3 3.8h3l1.5 4-2 1.3a14 14 0 0 0 6.1 6.1l1.3-2 4 1.5v3c0 1.1-.9 2-2 2C10.2 19.7 4.3 13.8 4.3 5.8c0-1.1.9-2 2-2Z" />
    </svg>
  )
}

export function WhatsApp(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.02Zm-7.01 15.24h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.8-.23-.08-.39-.13-.56.12-.17.25-.64.8-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.6c.12.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.23-.17-.48-.29Z" />
    </svg>
  )
}

export function Instagram(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.4 6.7h.01" strokeWidth="2.4" />
    </svg>
  )
}

export function Facebook(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7.3h2.5l.4-2.9h-2.9V9c0-.8.2-1.4 1.5-1.4h1.5V5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2H7.7v2.9h2.6V21h3.2Z" />
    </svg>
  )
}

export function Globe(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.8 12h16.4M12 3.5c2.1 2.3 3.2 5.2 3.2 8.5s-1.1 6.2-3.2 8.5c-2.1-2.3-3.2-5.2-3.2-8.5S9.9 5.8 12 3.5Z" />
    </svg>
  )
}

export function Spotify(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4c-.2.3-.6.4-.9.2-2.6-1.6-5.9-2-9.8-1.1-.3.1-.7-.1-.8-.5-.1-.3.1-.7.5-.8 4.2-.9 7.9-.5 10.8 1.3.3.2.4.6.2.9Zm1.2-2.8c-.3.4-.8.5-1.1.2-3-1.8-7.5-2.4-11-1.3-.4.1-.8-.1-1-.5-.1-.4.1-.8.5-1 4-1.2 8.9-.6 12.3 1.5.4.2.5.7.3 1.1Zm.1-2.9C14.4 8.6 8.6 8.4 5.3 9.4c-.5.1-1-.1-1.1-.6-.1-.5.1-1 .6-1.1 3.8-1.1 10.2-.9 14.2 1.5.4.2.6.8.3 1.2-.2.4-.8.6-1.3.3Z" />
    </svg>
  )
}

export function Sparkle(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2.5c.4 5.1 2.4 7.1 7.5 7.5-5.1.4-7.1 2.4-7.5 7.5-.4-5.1-2.4-7.1-7.5-7.5 5.1-.4 7.1-2.4 7.5-7.5Zm7.1 11.7c.2 2.3 1.1 3.2 3.4 3.4-2.3.2-3.2 1.1-3.4 3.4-.2-2.3-1.1-3.2-3.4-3.4 2.3-.2 3.2-1.1 3.4-3.4ZM4.8 2.7c.1 1.5.7 2.1 2.2 2.2-1.5.1-2.1.7-2.2 2.2-.1-1.5-.7-2.1-2.2-2.2 1.5-.1 2.1-.7 2.2-2.2Z" />
    </svg>
  )
}

export function Calendar(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="5" width="17" height="15" rx="3" />
      <path d="M8 3v4m8-4v4M3.5 9.5h17" />
    </svg>
  )
}

export function Users(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M16.5 20v-1.6a3.9 3.9 0 0 0-3.9-3.9H7.4a3.9 3.9 0 0 0-3.9 3.9V20" />
      <circle cx="10" cy="7.5" r="3.5" />
      <path d="M20.5 20v-1.6a3.9 3.9 0 0 0-2.9-3.8M16.2 4.1a3.5 3.5 0 0 1 0 6.8" />
    </svg>
  )
}

export function Mail(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function Close(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function Plus(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function Minus(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14" />
    </svg>
  )
}

export function Reset(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.7 8.2A8.5 8.5 0 1 1 4 14" />
      <path d="M4 4v4.8h4.8" />
    </svg>
  )
}

export function Expand(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M8.5 3.5h-5v5m12-5h5v5m-17 7v5h5m7 0h5v-5" />
    </svg>
  )
}

export function Zoom(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 4.5 4.5M10.5 7.8v5.4M7.8 10.5h5.4" />
    </svg>
  )
}

export function Drag(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3v18M3 12h18M12 3l-2.5 2.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5" />
    </svg>
  )
}

export function Layers(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
      <path d="m3.5 12 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5" />
    </svg>
  )
}

export function Play(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M8 5.5v13l10-6.5L8 5.5Z" />
    </svg>
  )
}

export function Pause(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M7 5h3.5v14H7V5Zm6.5 0H17v14h-3.5V5Z" />
    </svg>
  )
}

export function Download(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 20h16" />
    </svg>
  )
}

export function Flower(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden {...props}>
      <path d="M12 3c2.8 2.2 2.8 5.5 0 7.7C9.2 8.5 9.2 5.2 12 3Z" />
      <path d="M12 21c-2.8-2.2-2.8-5.5 0-7.7 2.8 2.2 2.8 5.5 0 7.7Z" />
      <path d="M3 12c2.2-2.8 5.5-2.8 7.7 0-2.2 2.8-5.5 2.8-7.7 0Z" />
      <path d="M21 12c-2.2 2.8-5.5 2.8-7.7 0 2.2-2.8 5.5-2.8 7.7 0Z" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  )
}
