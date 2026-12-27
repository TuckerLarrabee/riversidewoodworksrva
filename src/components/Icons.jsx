// Tree of life, with the roots drawn as a river.
export function TreeMark({ size = 30, strokeWidth = 3 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="32" cy="32" r="29" />
      <path d="M32 44V11" />
      <path d="M32 37c-6-2-13-6-17-13M32 37c6-2 13-6 17-13" />
      <path d="M32 29c-5-2-9-7-11-13M32 29c5-2 9-7 11-13" />
      <path d="M13 49c3-2.5 6-2.5 9.5 0s6.5 2.5 9.5 0 6-2.5 9.5 0 6.5 2.5 9 0" />
    </svg>
  )
}

export function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Brand-colored social badges.
const badge = { width: 28, height: 28, viewBox: '0 0 32 32', 'aria-hidden': true }

export const SocialIcons = {
  facebook: (
    <svg {...badge}>
      <circle cx="16" cy="16" r="16" fill="#1877F2" />
      <path fill="#fff" d="M17.6 25.5v-7.8h2.6l.4-3h-3v-1.9c0-.9.3-1.5 1.5-1.5h1.6V8.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2h-2.6v3h2.6v7.8h3.1z" />
    </svg>
  ),
  instagram: (
    <svg {...badge}>
      <defs>
        <radialGradient id="ig-grad" cx="0.3" cy="1.07" r="1.2">
          <stop offset="0" stopColor="#FFD776" />
          <stop offset="0.25" stopColor="#F3A554" />
          <stop offset="0.5" stopColor="#E1306C" />
          <stop offset="0.8" stopColor="#C13584" />
          <stop offset="1" stopColor="#5851DB" />
        </radialGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#ig-grad)" />
      <rect x="8" y="8" width="16" height="16" rx="5" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="16" cy="16" r="3.8" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="20.6" cy="11.4" r="1.1" fill="#fff" />
    </svg>
  ),
  x: (
    <svg {...badge}>
      <circle cx="16" cy="16" r="16" fill="#000" />
      <path fill="#fff" d="M20.6 9h2.3l-5 5.7 5.9 7.8h-4.6l-3.6-4.7-4.1 4.7H9.2l5.3-6.1L8.9 9h4.7l3.2 4.3L20.6 9zm-.8 12.1h1.3l-8.2-10.8h-1.4l8.3 10.8z" />
    </svg>
  ),
}
