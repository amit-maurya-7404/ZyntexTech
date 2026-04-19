'use client'

import { useEffect, useState } from 'react'

interface UseCounterOptions {
  end: number
  duration?: number
  start?: number
  enabled?: boolean
}

export function useCounter({
  end,
  duration = 2000,
  start = 0,
  enabled = true,
}: UseCounterOptions) {
  const [count, setCount] = useState(start)

  useEffect(() => {
    if (!enabled) return

    let startTime: number
    let animationId: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = (timestamp - startTime) / duration
      const currentCount = Math.floor(start + (end - start) * Math.min(progress, 1))
      setCount(currentCount)

      if (progress < 1) {
        animationId = requestAnimationFrame(animate)
      }
    }

    animationId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationId)
  }, [end, duration, start, enabled])

  return count
}
