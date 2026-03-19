"use client"
import { motion, useReducedMotion } from "framer-motion"
import { highlights } from "@/data"
import SectionWrapper from "@/components/ui/SectionWrapper"
import CountUp from "@/components/ui/CountUp"

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] as const } },
}

export default function Highlights() {
  const shouldReduce = useReducedMotion()
  return (
    <SectionWrapper id="highlights" className="bg-navy py-0">
      <motion.div
        variants={shouldReduce ? {} : { visible: { transition: { staggerChildren: 0.08 } } }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10"
      >
        {highlights.map((h) => (
          <motion.div
            key={h.label}
            variants={shouldReduce ? {} : fadeUp}
            className="px-6 py-10 text-center"
          >
            <p className="font-display text-3xl lg:text-4xl font-bold text-amber leading-none mb-1.5">
              {h.value}
            </p>
            <p className="font-body text-sm font-medium text-white mb-1">{h.label}</p>
            <p className="font-body text-xs text-white/40">{h.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
