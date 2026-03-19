"use client"
import { motion } from "framer-motion"

interface AnimatedLineProps {
  className?: string
  delay?: number
  vertical?: boolean
}

export default function AnimatedLine({
  className = "",
  delay = 0,
  vertical = false,
}: AnimatedLineProps) {
  if (vertical) {
    return (
      <motion.div
        className={`absolute w-px bg-amber/30 ${className}`}
        initial={{ scaleY: 0, transformOrigin: "top" }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay, ease: [0.25, 1, 0.5, 1] }}
      />
    )
  }
  return (
    <motion.div
      className={`absolute h-px bg-amber/40 ${className}`}
      initial={{ scaleX: 0, transformOrigin: "left" }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1.2, delay, ease: [0.25, 1, 0.5, 1] }}
    />
  )
}
