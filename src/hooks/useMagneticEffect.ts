"use client"
import { useRef, useEffect } from "react"

export function useMagneticEffect(strength = 0.3) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) * strength
      const dy = (e.clientY - cy) * strength
      el.style.transform = `translate(${dx}px, ${dy}px)`
    }

    const handleMouseLeave = () => {
      el.style.transform = "translate(0px, 0px)"
      el.style.transition = "transform 0.4s cubic-bezier(0.25,1,0.5,1)"
    }

    const handleMouseEnter = () => {
      el.style.transition = "transform 0.15s ease"
    }

    el.addEventListener("mousemove", handleMouseMove)
    el.addEventListener("mouseleave", handleMouseLeave)
    el.addEventListener("mouseenter", handleMouseEnter)
    return () => {
      el.removeEventListener("mousemove", handleMouseMove)
      el.removeEventListener("mouseleave", handleMouseLeave)
      el.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [strength])

  return ref
}
