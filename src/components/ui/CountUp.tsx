"use client"
import { useCountUp } from "@/hooks/useCountUp"

interface CountUpProps {
  value: number
  suffix?: string
  className?: string
  duration?: number
}

export default function CountUp({
  value,
  suffix = "",
  className = "",
  duration = 1800,
}: CountUpProps) {
  const { count, ref } = useCountUp(value, duration)
  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className={className}>
      {count}
      {suffix}
    </span>
  )
}
