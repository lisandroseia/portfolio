const icons = {
  spa: (
    <>
      <rect x="4" y="6" width="16" height="12" rx="2" />
      <path d="M8 10h8M8 14h5" />
    </>
  ),
  saas: (
    <>
      <path d="M6 18h12v-2a4 4 0 0 0-8 0v2Z" />
      <path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M4 8c0-2.2 3.6-4 8-4s8 1.8 8 4" />
    </>
  ),
  performance: (
    <>
      <path d="M12 3v18" />
      <path d="M7 8l5-5 5 5" />
      <path d="M6 21h12" />
      <path d="M8 17h8" />
    </>
  ),
  landing: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18" />
      <path d="M8 15h8" />
    </>
  ),
  crm: (
    <>
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="6" r="2" />
      <circle cx="12" cy="18" r="2" />
      <path d="M7.5 7.5 10.5 16M16.5 7.5 13.5 16" />
    </>
  ),
} as const

export function ServiceIcon({
  name,
  className,
}: {
  name: keyof typeof icons
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {icons[name]}
    </svg>
  )
}
