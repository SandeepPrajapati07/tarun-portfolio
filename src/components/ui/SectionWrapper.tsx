"use client"
import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] as const },
  },
}

interface SectionWrapperProps {
  id: string
  className?: string
  children: ReactNode
}

export default function SectionWrapper({
  id,
  className = "",
  children,
}: SectionWrapperProps) {
  const shouldReduce = useReducedMotion()

  return (
    <motion.section
      id={id}
      className={`relative overflow-hidden ${className}`}
      variants={shouldReduce ? {} : fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </motion.section>
  )
}
