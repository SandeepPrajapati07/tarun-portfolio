"use client"

interface DotGridProps {
  className?: string
  opacity?: number
}

export default function DotGrid({ className = "", opacity = 1 }: DotGridProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{
        backgroundImage: "radial-gradient(circle, #d1cdc4 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        opacity,
      }}
    />
  )
}
