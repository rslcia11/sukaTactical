import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  showText?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'light' | 'compact'
}

const sizeMap = {
  sm: { width: 100, height: 32 },
  md: { width: 140, height: 44 },
  lg: { width: 200, height: 64 },
}

export function Logo({ className, showText = true, size = 'md', variant = 'default' }: LogoProps) {
  const { width, height } = sizeMap[size]
  
  // For light variant (used on dark backgrounds), use white
  // For default variant (used on light backgrounds), use dark
  const mainColor = variant === 'light' ? '#ffffff' : '#1a1a1a'
  const goldColor = '#c9a227'

  if (variant === 'compact') {
    return <LogoIcon className={className} size={size} />
  }

  return (
    <svg
      viewBox="0 0 200 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('flex-shrink-0', className)}
      width={width}
      height={height}
      aria-label="SUKA Tactical Logo"
      role="img"
    >
      {/* S */}
      <path
        d="M8 18C8 14 12 12 18 12C24 12 28 14 28 18C28 22 24 24 18 26C12 28 8 30 8 34C8 38 12 40 18 40C24 40 28 38 28 34"
        stroke={mainColor}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* U */}
      <path
        d="M38 12V32C38 36 42 40 50 40C58 40 62 36 62 32V12"
        stroke={mainColor}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* K - Main part */}
      <path
        d="M72 12V40"
        stroke={mainColor}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M72 26L88 12"
        stroke={mainColor}
        strokeWidth="4"
        strokeLinecap="round"
      />
      
      {/* K - Gold diagonal */}
      <path
        d="M78 26L94 40"
        stroke={goldColor}
        strokeWidth="4"
        strokeLinecap="round"
      />
      
      {/* A - With gold accent */}
      <path
        d="M104 40L120 12L136 40"
        stroke={mainColor}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M110 30H130"
        stroke={goldColor}
        strokeWidth="3"
        strokeLinecap="round"
      />
      
      {/* Decorative gold line */}
      <line
        x1="8"
        y1="46"
        x2="136"
        y2="46"
        stroke={goldColor}
        strokeWidth="2"
      />
      
      {/* TACTICAL text */}
      {showText && (
        <text
          x="72"
          y="60"
          textAnchor="middle"
          fill={mainColor}
          style={{
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '0.35em',
            fontFamily: 'var(--font-sans)',
          }}
        >
          TACTICAL
        </text>
      )}
    </svg>
  )
}

export function LogoIcon({ className, size = 'md', variant = 'default' }: Omit<LogoProps, 'showText'>) {
  const sizeValue = size === 'sm' ? 24 : size === 'md' ? 32 : 48
  const mainColor = variant === 'light' ? '#ffffff' : '#1a1a1a'
  const goldColor = '#c9a227'

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('flex-shrink-0', className)}
      width={sizeValue}
      height={sizeValue}
      aria-label="SUKA Icon"
      role="img"
    >
      {/* Simplified K mark */}
      <path
        d="M8 6V26"
        stroke={mainColor}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M8 16L20 6"
        stroke={mainColor}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M12 16L24 26"
        stroke={goldColor}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}
