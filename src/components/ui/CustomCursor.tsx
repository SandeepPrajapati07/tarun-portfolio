"use client"
import { useEffect, useState } from "react"
import { motion, useSpring } from "framer-motion"

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isButton, setIsButton] = useState(false)

  const x = useSpring(0, { stiffness: 150, damping: 18 })
  const y = useSpring(0, { stiffness: 150, damping: 18 })
  const ringX = useSpring(0, { stiffness: 100, damping: 20 })
  const ringY = useSpring(0, { stiffness: 100, damping: 20 })

  useEffect(() => {
    setMounted(true)
    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      ringX.set(e.clientX)
      ringY.set(e.clientY)
    }

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isLink =
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[data-cursor]")
      const isBtn = target.closest("button") !== null
      setIsHovering(!!isLink)
      setIsButton(isBtn)
    }

    window.addEventListener("mousemove", move)
    window.addEventListener("mouseover", handleOver)
    return () => {
      window.removeEventListener("mousemove", move)
      window.removeEventListener("mouseover", handleOver)
    }
  }, [x, y, ringX, ringY])

  if (!mounted) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[9998] hidden md:block">
      {/* Amber dot */}
      <motion.div
        className="absolute w-[5px] h-[5px] rounded-full bg-amber"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      {/* Ring */}
      <motion.div
        className="absolute rounded-full border border-amber/60 transition-all duration-200"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovering ? 56 : 36,
          height: isHovering ? 56 : 36,
          backgroundColor: isHovering
            ? isButton
              ? "rgba(217,119,6,0.08)"
              : "rgba(217,119,6,0.15)"
            : "transparent",
        }}
      />
    </div>
  )
}
