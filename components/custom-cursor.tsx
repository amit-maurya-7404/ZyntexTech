'use client'

import { useCursor } from '@/hooks/use-cursor'

export function CustomCursor() {
  const position = useCursor()

  return (
    <>
      <div
        className="hidden md:block fixed w-6 h-6 border-2 border-primary rounded-full pointer-events-none z-[9999] transition-all duration-75"
        style={{
          left: `${position.x - 12}px`,
          top: `${position.y - 12}px`,
          opacity: 0.6,
        }}
      />
      <div
        className="hidden md:block fixed w-2 h-2 bg-primary rounded-full pointer-events-none z-[9999] transition-all duration-100"
        style={{
          left: `${position.x - 4}px`,
          top: `${position.y - 4}px`,
        }}
      />
    </>
  )
}
