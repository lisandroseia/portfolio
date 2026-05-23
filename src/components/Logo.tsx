import { useId } from 'react'
import clsx from 'clsx'

const FRAME_PATH =
  'M4 1h24c1.657 0 3 1.343 3 3v24c0 1.657-1.343 3-3 3H4c-1.657 0-3-1.343-3-3V4c0-1.657 1.343-3 3-3z'

const MONOGRAM_STYLE = {
  fontFamily: 'Mona Sans, ui-sans-serif, system-ui, sans-serif',
  fontSize: '11.5px',
  fontWeight: 700,
  letterSpacing: '-0.12em',
  fontVariationSettings: '"wdth" 125',
} as const

function monogramFill(invert: boolean, filled: boolean) {
  if (filled) {
    return invert ? 'fill-neutral-950' : 'fill-white'
  }

  return invert ? 'fill-white' : 'fill-neutral-950'
}

function MonogramLetters({
  invert = false,
  filled = false,
}: {
  invert?: boolean
  filled?: boolean
}) {
  return (
    <text
      x="16"
      y="21.5"
      textAnchor="middle"
      className={clsx('transition-colors duration-300', monogramFill(invert, filled))}
      style={MONOGRAM_STYLE}
    >
      LS
    </text>
  )
}

export function Logomark({
  invert = false,
  filled = false,
  ...props
}: React.ComponentPropsWithoutRef<'svg'> & {
  invert?: boolean
  filled?: boolean
}) {
  let id = useId()

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <rect
        clipPath={`url(#${id}-clip)`}
        className={clsx(
          'h-8 rounded-lg transition-all duration-300',
          invert ? 'fill-white' : 'fill-neutral-950',
          filled ? 'w-8' : 'w-0 group-hover/logo:w-8',
        )}
      />
      <MonogramLetters invert={invert} filled={filled} />
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={FRAME_PATH} />
        </clipPath>
      </defs>
    </svg>
  )
}

export function Logo({
  className,
  invert = false,
  filled = false,
  fillOnHover = false,
  ...props
}: React.ComponentPropsWithoutRef<'svg'> & {
  invert?: boolean
  filled?: boolean
  fillOnHover?: boolean
}) {
  return (
    <svg
      viewBox="0 0 200 32"
      aria-hidden="true"
      className={clsx(fillOnHover && 'group/logo', className)}
      {...props}
    >
      <Logomark
        preserveAspectRatio="xMinYMid meet"
        invert={invert}
        filled={filled}
      />
      <text
        x="44"
        y="22"
        className={invert ? 'fill-white' : 'fill-neutral-950'}
        style={{
          fontFamily: MONOGRAM_STYLE.fontFamily,
          fontSize: '14px',
          fontWeight: 600,
          letterSpacing: '-0.02em',
          fontVariationSettings: MONOGRAM_STYLE.fontVariationSettings,
        }}
      >
        Lisandro Seia
      </text>
    </svg>
  )
}
