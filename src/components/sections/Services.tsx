"use client"
import { motion, useReducedMotion } from "framer-motion"
import { Handshake, FileText, GitBranch, Zap } from "lucide-react"
import { services } from "@/data"
import SectionWrapper from "@/components/ui/SectionWrapper"
import type { Service } from "@/types"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] as const } },
}

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  handshake: Handshake,
  "file-text": FileText,
  "git-branch": GitBranch,
  zap: Zap,
}

function ServiceCard({ service }: { service: Service }) {
  const Icon = iconMap[service.icon] ?? Zap
  const shouldReduce = useReducedMotion()

  return (
    <motion.div
      variants={shouldReduce ? {} : fadeUp}
      className="group relative bg-white border border-border hover:shadow-lg transition-all duration-300 overflow-hidden"
    >
      {/* Hover left amber border */}
      <div className="absolute left-0 top-0 bottom-0 w-0 bg-amber group-hover:w-1 transition-all duration-300" />

      {/* Big background number */}
      <div className="absolute top-4 right-4 font-display font-bold text-navy/6 leading-none select-none pointer-events-none group-hover:-translate-y-1 transition-transform duration-300"
        style={{ fontSize: "80px" }}
      >
        {service.number}
      </div>

      <div className="p-7 lg:p-8 relative z-10">
        {/* Icon */}
        <div className="w-11 h-11 bg-amber/10 flex items-center justify-center mb-5">
          <Icon size={20} className="text-amber" />
        </div>

        {/* Title */}
        <h3 className="font-display text-xl font-bold text-navy mb-3">
          {service.title}
        </h3>

        {/* Description */}
        <p className="font-body text-sm text-text-2 leading-relaxed mb-5">
          {service.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 font-body text-[10px] font-medium border border-border text-text-3 uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Value prop */}
        <div className="pt-4 border-t border-border">
          <p className="font-body text-xs font-semibold text-amber uppercase tracking-wider">
            → {service.highlight}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Services() {
  const shouldReduce = useReducedMotion()

  return (
    <SectionWrapper id="services" className="py-20 lg:py-28 bg-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={shouldReduce ? {} : { visible: { transition: { staggerChildren: 0.07 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14"
        >
          <motion.p
            variants={shouldReduce ? {} : fadeUp}
            className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-amber mb-3"
          >
            Services
          </motion.p>
          <motion.h2
            variants={shouldReduce ? {} : fadeUp}
            className="font-display font-bold text-navy"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            What I Bring to the Table
          </motion.h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={shouldReduce ? {} : { visible: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
