"use client"
import { useScrollProgress } from "@/hooks/useScrollProgress"

export default function ScrollProgress() {
  const progress = useScrollProgress()
  return (
    <div
      className="fixed top-0 left-0 z-[9999] h-[2px] bg-amber origin-left"
      style={{ transform: `scaleX(${progress})` }}
    />
  )
}
