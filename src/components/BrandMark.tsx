import { useId } from 'react'

type BrandMarkProps = {
  className?: string
  withStar?: boolean
  glow?: boolean
}

const STAR = Array.from({ length: 10 }, (_, i) => {
  const radius = i % 2 === 0 ? 58 : 24
  const angle = ((-90 + i * 36) * Math.PI) / 180
  return `${(200 + radius * Math.cos(angle)).toFixed(2)},${(200 + radius * Math.sin(angle)).toFixed(2)}`
}).join(' ')

export function BrandMark({ className, withStar = true, glow = true }: BrandMarkProps) {
  const id = useId().replace(/:/g, '')
  const gradient = `ring-${id}`
  const blur = `blur-${id}`

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role="img"
      aria-label="Apolo Shots"
      fill="none"
    >
      <defs>
        <linearGradient id={gradient} x1="40" y1="40" x2="360" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4FD1E8" />
          <stop offset="0.48" stopColor="#E0248F" />
          <stop offset="0.72" stopColor="#E0248F" />
          <stop offset="1" stopColor="#4FD1E8" />
        </linearGradient>
        <filter id={blur} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <circle cx="200" cy="200" r="181" stroke={`url(#${gradient})`} strokeOpacity="0.22" />
      <circle cx="200" cy="200" r="164" stroke={`url(#${gradient})`} strokeOpacity="0.4" />
      {glow && (
        <circle
          cx="200"
          cy="200"
          r="148"
          stroke={`url(#${gradient})`}
          strokeWidth="10"
          opacity="0.55"
          filter={`url(#${blur})`}
        />
      )}
      <circle cx="200" cy="200" r="148" stroke={`url(#${gradient})`} strokeWidth="2" />
      {withStar && (
        <polygon
          points={STAR}
          stroke={`url(#${gradient})`}
          strokeWidth="2"
          strokeLinejoin="miter"
        />
      )}
    </svg>
  )
}
