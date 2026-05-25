import React from 'react'

export function PixelEmoji({ type, size = 48 }: { type: string; size?: number }) {
  const common = { shapeRendering: 'crispEdges' as const }
  const bgFill = size > 64 ? 'transparent' : '#fff8e6'

  if (type.toLowerCase().includes('straw')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
        <rect width="32" height="32" fill={bgFill} />
        {/* strawberry body */}
        <path d="M11 6H21V8H24V11H26V17H25V21H23V24H20V26H12V24H9V21H7V17H6V11H8V8H11Z" fill="#ff5f6d" stroke="#3a2320" strokeWidth="0.8" />
        <rect x="11" y="8" width="10" height="3" fill="#ff7f88" />
        <rect x="7" y="13" width="1" height="3" fill="#d94c59" />
        <rect x="23" y="15" width="1" height="2" fill="#e94f61" />
        {/* leafy cap */}
        <rect x="9" y="4" width="5" height="3" fill="#5fb96b" transform="rotate(-20 9 4)" />
        <rect x="14" y="3" width="5" height="4" fill="#4fae5d" />
        <rect x="19" y="4" width="5" height="3" fill="#5fb96b" transform="rotate(20 19 4)" />
        <rect x="10" y="10" width="1" height="1" fill="#3b2f2f" />
        <rect x="14" y="9" width="1" height="1" fill="#3b2f2f" />
        <rect x="20" y="10" width="1" height="1" fill="#3b2f2f" />
        <rect x="11" y="15" width="1" height="1" fill="#3b2f2f" />
        <rect x="21" y="15" width="1" height="1" fill="#3b2f2f" />
        <rect x="15" y="21" width="1" height="1" fill="#3b2f2f" />
        {/* cute face */}
        <rect x="12" y="16" width="2" height="2" fill="#3a2320" />
        <rect x="18" y="16" width="2" height="2" fill="#3a2320" />
        <rect x="13" y="16" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="19" y="16" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="9" y="18" width="2" height="1" fill="#ff9aa5" />
        <rect x="21" y="18" width="2" height="1" fill="#ff9aa5" />
        <rect x="14" y="19" width="1" height="1" fill="#6b2b2b" />
        <rect x="15" y="20" width="3" height="1" fill="#6b2b2b" />
        <rect x="18" y="19" width="1" height="1" fill="#6b2b2b" />
      </svg>
    )
  }

  if (type.toLowerCase().includes('lemon')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
        <rect width="32" height="32" fill={bgFill} />
        {/* lemon body */}
        <path d="M5 15H7V12H10V10H12V9H21V10H23V12H26V15H28V17H26V20H23V22H21V23H12V22H9V20H6V17H5Z" fill="#ffd166" stroke="#3a2320" strokeWidth="0.8" />
        {/* highlight */}
        <rect x="11" y="11" width="4" height="2" fill="#fff7d6" opacity="0.9" />
        <rect x="16" y="12" width="1" height="1" fill="#fff7d6" opacity="0.9" />
        <rect x="7" y="16" width="1" height="2" fill="#e6b74e" />
        {/* texture */}
        <rect x="20" y="14" width="2" height="1" fill="#f0c85a" />
        {/* leaf */}
        <rect x="20" y="6" width="6" height="3" fill="#5fb96b" transform="rotate(14 20 6)" />
        {/* cute face */}
        <rect x="12" y="15" width="2" height="2" fill="#3a2320" />
        <rect x="18" y="15" width="2" height="2" fill="#3a2320" />
        <rect x="13" y="15" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="19" y="15" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="9" y="17" width="2" height="1" fill="#ffe08b" />
        <rect x="21" y="17" width="2" height="1" fill="#ffe08b" />
        <rect x="14" y="18" width="1" height="1" fill="#b77b24" />
        <rect x="15" y="19" width="3" height="1" fill="#b77b24" />
        <rect x="18" y="18" width="1" height="1" fill="#b77b24" />
      </svg>
    )
  }

  if (type.toLowerCase().includes('peach')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
        <rect width="32" height="32" fill={bgFill} />
        <path d="M12 5H15V7H17V5H20V7H23V10H25V14H26V21H24V24H21V27H11V24H8V21H6V14H7V10H9V7H12Z" fill="#ffc4a3" stroke="#3a2320" strokeWidth="0.8" />
        <rect x="10" y="10" width="5" height="5" fill="#ffd4bf" />
        <rect x="19" y="10" width="4" height="5" fill="#ffb38f" />
        <rect x="16" y="8" width="1" height="7" fill="#d98772" opacity="0.65" />
        <rect x="15" y="15" width="1" height="2" fill="#d98772" opacity="0.45" />
        <rect x="8" y="14" width="1" height="3" fill="#efa686" />
        <rect x="20" y="6" width="6" height="3" fill="#5fb96b" transform="rotate(18 20 6)" />
        {/* cute face */}
        <rect x="11" y="17" width="2" height="2" fill="#3a2320" />
        <rect x="19" y="17" width="2" height="2" fill="#3a2320" />
        <rect x="12" y="17" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="20" y="17" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="9" y="19" width="2" height="1" fill="#ff9f99" />
        <rect x="22" y="19" width="2" height="1" fill="#ff9f99" />
        <rect x="14" y="20" width="1" height="1" fill="#9f5f4b" />
        <rect x="15" y="21" width="3" height="1" fill="#9f5f4b" />
        <rect x="18" y="20" width="1" height="1" fill="#9f5f4b" />
      </svg>
    )
  }

  if (type.toLowerCase().includes('grape')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
        <rect width="32" height="32" fill={bgFill} />
        <rect x="15" y="4" width="2" height="5" fill="#5b7c3a" />
        <rect x="18" y="5" width="5" height="3" fill="#5fb96b" transform="rotate(15 18 5)" />
        <rect x="8" y="8" width="5" height="5" fill="#c78cff" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="14" y="7" width="5" height="5" fill="#bb7cff" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="20" y="8" width="5" height="5" fill="#b06bff" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="6" y="13" width="5" height="5" fill="#b86be8" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="12" y="13" width="5" height="5" fill="#a255dd" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="18" y="13" width="5" height="5" fill="#9e55df" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="24" y="14" width="4" height="4" fill="#9349d0" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="9" y="18" width="5" height="5" fill="#9b4bd1" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="15" y="18" width="5" height="5" fill="#8f40c5" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="21" y="19" width="5" height="5" fill="#8338ba" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="12" y="23" width="5" height="5" fill="#7d36b4" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="18" y="23" width="5" height="5" fill="#7430a8" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="9" y="9" width="2" height="1" fill="#ddb7ff" opacity="0.9" />
        <rect x="15" y="8" width="2" height="1" fill="#d8aaff" opacity="0.9" />
        <rect x="21" y="9" width="2" height="1" fill="#d1a1ff" opacity="0.9" />
        <rect x="7" y="14" width="1" height="2" fill="#9953c9" opacity="0.55" />
        <rect x="24" y="20" width="1" height="2" fill="#6f299b" opacity="0.45" />
        {/* cute face */}
        <rect x="11" y="14" width="2" height="2" fill="#3a2320" />
        <rect x="19" y="14" width="2" height="2" fill="#3a2320" />
        <rect x="12" y="14" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="20" y="14" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="7" y="16" width="2" height="1" fill="#d79cff" />
        <rect x="22" y="16" width="2" height="1" fill="#d79cff" />
        <rect x="14" y="17" width="1" height="1" fill="#5f267f" />
        <rect x="15" y="18" width="4" height="1" fill="#5f267f" />
        <rect x="19" y="17" width="1" height="1" fill="#5f267f" />
      </svg>
    )
  }

  if (type.toLowerCase().includes('mango')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
        <rect width="32" height="32" fill="#fff8e6" />
        {/* mango body */}
        <path d="M14 5H20V7H23V9H25V16H24V20H22V23H19V25H13V24H10V22H8V19H7V13H8V10H10V8H12V6H14Z" fill="#ffb74d" stroke="#3a2320" strokeWidth="0.8" />
        <rect x="18" y="18" width="4" height="4" fill="#ff8f5f" />
        {/* highlight */}
        <rect x="12" y="8" width="5" height="2" fill="#ffd89a" opacity="0.9" />
        <rect x="9" y="14" width="1" height="3" fill="#e39b3e" opacity="0.55" />
        {/* leaf */}
        <rect x="20" y="4" width="6" height="3" fill="#5fb96b" transform="rotate(-12 20 4)" />
        {/* face */}
        <rect x="12" y="15" width="2" height="2" fill="#3a2320" />
        <rect x="18" y="15" width="2" height="2" fill="#3a2320" />
        <rect x="13" y="15" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="19" y="15" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="10" y="17" width="2" height="1" fill="#ffc36b" />
        <rect x="21" y="17" width="2" height="1" fill="#ff9b6a" />
        <rect x="14" y="18" width="1" height="1" fill="#8a4b2b" />
        <rect x="15" y="19" width="3" height="1" fill="#8a4b2b" />
        <rect x="18" y="18" width="1" height="1" fill="#8a4b2b" />
      </svg>
    )
  }

  if (type.toLowerCase().includes('blue') || type.toLowerCase().includes('blueberry')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
        <rect width="32" height="32" fill="#fff8e6" />
        {/* blueberry cluster */}
        <path d="M10 6H15V7H17V9H18V14H17V16H15V17H10V16H8V14H7V9H8V7H10Z" fill="#6f86ff" stroke="#3a2320" strokeWidth="0.6" />
        <path d="M18 7H23V8H25V10H26V15H25V17H23V18H18V17H16V15H15V10H16V8H18Z" fill="#5269e8" stroke="#3a2320" strokeWidth="0.6" />
        <path d="M8 15H13V16H15V18H16V23H15V25H13V26H8V25H6V23H5V18H6V16H8Z" fill="#879aff" stroke="#3a2320" strokeWidth="0.6" />
        <path d="M16 15H22V16H24V18H25V24H24V26H22V27H16V26H14V24H13V18H14V16H16Z" fill="#6680ff" stroke="#3a2320" strokeWidth="0.6" />
        <rect x="19" y="9" width="3" height="1" fill="#22368c" />
        <rect x="20" y="8" width="1" height="3" fill="#22368c" />
        {/* tiny shine */}
        <rect x="11" y="8" width="3" height="1" fill="#dbe6ff" opacity="0.95" />
        <rect x="7" y="18" width="1" height="2" fill="#6b7ee6" opacity="0.55" />
        <rect x="22" y="21" width="1" height="2" fill="#4d61d8" opacity="0.45" />
        {/* face */}
        <rect x="11" y="17" width="2" height="2" fill="#3a2320" />
        <rect x="18" y="17" width="2" height="2" fill="#3a2320" />
        <rect x="12" y="17" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="19" y="17" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="8" y="20" width="2" height="1" fill="#a8b6ff" />
        <rect x="21" y="20" width="2" height="1" fill="#a8b6ff" />
        <rect x="13" y="20" width="1" height="1" fill="#25358f" />
        <rect x="14" y="21" width="4" height="1" fill="#25358f" />
        <rect x="18" y="20" width="1" height="1" fill="#25358f" />
      </svg>
    )
  }

  if (type.toLowerCase().includes('kiwi')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
        <rect width="32" height="32" fill="#fff8e6" />
        {/* kiwi outer */}
        <path d="M10 5H22V7H25V9H27V22H25V25H22V27H10V25H7V22H5V9H7V7H10Z" fill="#6b4a2a" stroke="#3a2320" strokeWidth="0.8" />
        {/* kiwi inner */}
        <path d="M11 8H21V10H24V21H21V24H11V22H8V11H11Z" fill="#a9e882" />
        <rect x="15" y="13" width="3" height="3" fill="#ecffd8" />
        <rect x="18" y="14" width="1" height="1" fill="#ecffd8" />
        <rect x="7" y="13" width="1" height="4" fill="#5a3a22" opacity="0.45" />
        <rect x="22" y="10" width="1" height="2" fill="#c4f39c" opacity="0.8" />
        {/* face */}
        <rect x="11" y="16" width="2" height="2" fill="#3a2320" />
        <rect x="20" y="16" width="2" height="2" fill="#3a2320" />
        <rect x="12" y="16" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="21" y="16" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="9" y="19" width="2" height="1" fill="#c8f0a0" />
        <rect x="22" y="19" width="2" height="1" fill="#c8f0a0" />
        <rect x="14" y="19" width="1" height="1" fill="#4f7f32" />
        <rect x="15" y="20" width="4" height="1" fill="#4f7f32" />
        <rect x="19" y="19" width="1" height="1" fill="#4f7f32" />
      </svg>
    )
  }

  if (type.toLowerCase().includes('cherry')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
        <rect width="32" height="32" fill="#fff8e6" />
        <path d="M15 5H17V8H19V10H21V12H19V10H17V13H15V10H13V12H11V10H13V8H15Z" fill="#5fb96b" stroke="#3a2320" strokeWidth="0.5" />
        <rect x="19" y="7" width="6" height="3" fill="#6bc879" transform="rotate(18 19 7)" />
        <path d="M8 13H14V15H16V21H15V24H12V26H8V25H6V23H5V17H6V15H8Z" fill="#ff5a72" stroke="#3a2320" strokeWidth="0.8" />
        <path d="M18 13H24V15H26V21H25V24H22V26H18V25H16V23H15V17H16V15H18Z" fill="#f04462" stroke="#3a2320" strokeWidth="0.8" />
        <rect x="8" y="15" width="3" height="2" fill="#ff8797" opacity="0.9" />
        <rect x="19" y="15" width="3" height="2" fill="#ff7890" opacity="0.9" />
        <rect x="9" y="19" width="2" height="2" fill="#3a2320" />
        <rect x="20" y="19" width="2" height="2" fill="#3a2320" />
        <rect x="10" y="19" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="21" y="19" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="12" y="22" width="1" height="1" fill="#7f1f32" />
        <rect x="13" y="23" width="5" height="1" fill="#7f1f32" />
        <rect x="18" y="22" width="1" height="1" fill="#7f1f32" />
      </svg>
    )
  }

  if (type.toLowerCase().includes('pineapple')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
        <rect width="32" height="32" fill="#fff8e6" />
        <rect x="11" y="3" width="4" height="5" fill="#5fb96b" transform="rotate(-18 11 3)" />
        <rect x="15" y="2" width="4" height="6" fill="#4fae5d" />
        <rect x="19" y="3" width="4" height="5" fill="#5fb96b" transform="rotate(18 19 3)" />
        <path d="M11 8H21V10H23V13H24V22H23V25H20V27H12V25H9V22H8V13H9V10H11Z" fill="#ffd55a" stroke="#3a2320" strokeWidth="0.8" />
        <rect x="11" y="11" width="3" height="2" fill="#ffe27d" />
        <rect x="17" y="11" width="3" height="2" fill="#e8b84c" opacity="0.7" />
        <rect x="12" y="15" width="2" height="1" fill="#d6a13d" />
        <rect x="18" y="15" width="2" height="1" fill="#d6a13d" />
        <rect x="15" y="18" width="2" height="1" fill="#d6a13d" />
        <rect x="12" y="17" width="2" height="2" fill="#3a2320" />
        <rect x="18" y="17" width="2" height="2" fill="#3a2320" />
        <rect x="13" y="17" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="19" y="17" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="14" y="21" width="1" height="1" fill="#9a6a24" />
        <rect x="15" y="22" width="3" height="1" fill="#9a6a24" />
        <rect x="18" y="21" width="1" height="1" fill="#9a6a24" />
      </svg>
    )
  }

  if (type.toLowerCase().includes('watermelon')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
        <rect width="32" height="32" fill="#fff8e6" />
        <path d="M6 10H26V13H25V17H23V21H20V24H12V22H9V18H7V14H6Z" fill="#5fb96b" stroke="#3a2320" strokeWidth="0.8" />
        <path d="M8 11H24V14H23V17H21V20H18V22H13V20H10V17H8Z" fill="#f6f1ce" />
        <path d="M9 12H23V15H22V18H20V20H17V21H14V20H11V17H9Z" fill="#ff6b7a" />
        <rect x="12" y="14" width="1" height="2" fill="#3a2320" />
        <rect x="19" y="14" width="1" height="2" fill="#3a2320" />
        <rect x="13" y="14" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="20" y="14" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="15" y="17" width="1" height="1" fill="#7a2230" />
        <rect x="16" y="18" width="3" height="1" fill="#7a2230" />
        <rect x="19" y="17" width="1" height="1" fill="#7a2230" />
        <rect x="14" y="13" width="1" height="1" fill="#6f2528" />
        <rect x="21" y="16" width="1" height="1" fill="#6f2528" />
      </svg>
    )
  }

  if (type.toLowerCase().includes('coconut')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
        <rect width="32" height="32" fill="#fff8e6" />
        <path d="M10 6H22V8H25V11H27V21H25V24H22V27H10V25H7V22H5V11H7V8H10Z" fill="#7b5637" stroke="#3a2320" strokeWidth="0.8" />
        <path d="M12 9H21V11H23V20H21V23H12V21H9V12H12Z" fill="#f4ead7" />
        <rect x="11" y="12" width="3" height="2" fill="#fff8ed" opacity="0.85" />
        <rect x="8" y="15" width="1" height="4" fill="#5b3b25" opacity="0.55" />
        <rect x="12" y="16" width="2" height="2" fill="#3a2320" />
        <rect x="19" y="16" width="2" height="2" fill="#3a2320" />
        <rect x="13" y="16" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="20" y="16" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="14" y="20" width="1" height="1" fill="#6a4128" />
        <rect x="15" y="21" width="3" height="1" fill="#6a4128" />
        <rect x="18" y="20" width="1" height="1" fill="#6a4128" />
      </svg>
    )
  }

  if (type.toLowerCase().includes('dragon') || type.toLowerCase().includes('dragonfruit')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
        <rect width="32" height="32" fill="#fff8e6" />
        {/* whole dragonfruit body */}
        <path d="M13 4H19V6H23V9H25V13H27V20H25V24H22V27H10V24H7V20H5V13H7V9H9V6H13Z" fill="#ff4da6" stroke="#3a2320" strokeWidth="0.8" />
        {/* skin highlights */}
        <rect x="13" y="5" width="5" height="2" fill="#ff7fbe" />
        <rect x="9" y="9" width="4" height="2" fill="#ff7fbe" />
        <rect x="6" y="15" width="1" height="3" fill="#d93688" opacity="0.55" />
        {/* green scale accents */}
        <rect x="8" y="6" width="5" height="3" fill="#75c96f" transform="rotate(-25 8 6)" />
        <rect x="20" y="6" width="5" height="3" fill="#75c96f" transform="rotate(25 20 6)" />
        <rect x="4" y="12" width="6" height="3" fill="#75c96f" transform="rotate(-18 4 12)" />
        <rect x="22" y="12" width="6" height="3" fill="#75c96f" transform="rotate(18 22 12)" />
        <rect x="7" y="21" width="6" height="3" fill="#75c96f" transform="rotate(18 7 21)" />
        <rect x="19" y="21" width="6" height="3" fill="#75c96f" transform="rotate(-18 19 21)" />
        {/* face */}
        <rect x="12" y="15" width="2" height="2" fill="#3a2320" />
        <rect x="18" y="15" width="2" height="2" fill="#3a2320" />
        <rect x="13" y="15" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="19" y="15" width="1" height="1" fill="#fff8f1" opacity="0.85" />
        <rect x="10" y="18" width="2" height="1" fill="#ff8fc6" />
        <rect x="21" y="18" width="2" height="1" fill="#ff8fc6" />
        <rect x="14" y="18" width="1" height="1" fill="#7f1d5a" />
        <rect x="15" y="19" width="3" height="1" fill="#7f1d5a" />
        <rect x="18" y="18" width="1" height="1" fill="#7f1d5a" />
      </svg>
    )
  }

  // default pixel fruit (strawberry-like)
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...common}>
      <rect width="32" height="32" fill={bgFill} />
      <rect x="6" y="6" width="20" height="20" fill="#ff6b6b" stroke="#3a2320" strokeWidth="1" />
    </svg>
  )
}

export default PixelEmoji
