import React from 'react'

export function HandLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="32" height="32" fill="#fff" stroke="#000" strokeWidth="1" />
      <rect x="6" y="10" width="4" height="4" fill="#ffb3c6" />
      <rect x="12" y="8" width="4" height="4" fill="#d4b5ff" />
      <rect x="18" y="10" width="4" height="4" fill="#fff4b3" />
      <rect x="8" y="18" width="16" height="2" fill="#000" />
    </svg>
  )
}

export default HandLogo
