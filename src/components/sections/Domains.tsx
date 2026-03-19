"use client"
import { motion, useReducedMotion } from "framer-motion"
import { domains } from "@/data"
import SectionWrapper from "@/components/ui/SectionWrapper"

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] as const } },
}

export default function Domains() {
  const shouldReduce = useReducedMotion()
  // Duplicate for infinite scroll
  const doubled = [...domains, ...domains]

  return (
    <SectionWrapper id="domains" className="py-16 bg-warm-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <motion.div
          variants={shouldReduce ? {} : { visible: { transition: { staggerChildren: 0.07 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.p
            variants={shouldReduce ? {} : fadeUp}
            className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-amber mb-3"
          >
            Domain Experience
          </motion.p>
          <motion.h2
            variants={shouldReduce ? {} : fadeUp}
            className="font-display font-bold text-navy"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
          >
            Industries &amp; Domains
          </motion.h2>
        </motion.div>
      </div>

      {/* Ticker */}
      <div className="relative overflow-hidden">
        <div
          className={`flex gap-4 ${shouldReduce ? "" : "animate-[ticker-scroll_28s_linear_infinite] hover:[animation-play-state:paused]"}`}
          style={{ width: "max-content" }}
        >
          {doubled.map((domain, i) => (
            <div
              key={`${domain.name}-${i}`}
              className="flex items-center gap-4 px-6 py-5 bg-white border border-border shrink-0 min-w-[200px] hover:border-amber/40 transition-colors duration-200"
            >
              <span className="text-3xl">{domain.icon}</span>
              <div>
                <p className="font-body text-sm font-semibold text-navy whitespace-nowrap">
                  {domain.name}
                </p>
                <p className="font-body text-xs text-text-3">
                  {domain.projects} Projects
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
