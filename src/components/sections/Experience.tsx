"use client"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { MapPin, Calendar, Briefcase } from "lucide-react"
import { experiences } from "@/data"
import SectionWrapper from "@/components/ui/SectionWrapper"
import type { Experience } from "@/types"
import { useRef } from "react"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] as const } },
}

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const shouldReduce = useReducedMotion()
  return (
    <motion.div
      variants={shouldReduce ? {} : fadeUp}
      className="relative pl-8 pb-12 last:pb-0"
    >
      {/* Timeline dot */}
      <div
        className={`absolute left-0 top-1.5 -translate-x-1/2 w-4 h-4 rounded-full border-2 z-10 ${
          exp.isCurrent
            ? "bg-amber border-amber shadow-[0_0_0_4px_rgba(217,119,6,0.2)]"
            : "bg-white border-navy"
        }`}
      />

      <div className="group bg-white border border-border hover:border-amber/40 transition-all duration-300 hover:shadow-md relative">
        {/* Amber hover left border */}
        <div className="absolute left-0 top-0 bottom-0 w-0 bg-amber group-hover:w-1 transition-all duration-300" />

        <div className="p-6 lg:p-8">
          {/* Header row */}
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <h3 className="font-display text-xl lg:text-2xl font-bold text-navy">
                {exp.role}
              </h3>
              <p className="font-display text-lg font-semibold text-amber italic mt-0.5">
                {exp.company}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 font-body text-[10px] font-semibold uppercase tracking-wider border border-border text-text-2">
                {exp.type}
              </span>
              {exp.isCurrent && (
                <span className="px-2.5 py-1 font-body text-[10px] font-semibold uppercase tracking-wider bg-amber text-white">
                  Current
                </span>
              )}
            </div>
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap gap-4 mb-4 font-body text-xs text-text-3">
            <span className="flex items-center gap-1.5">
              <Calendar size={12} />
              {exp.startDate} — {exp.endDate} · {exp.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={12} />
              {exp.location} · {exp.mode}
            </span>
          </div>

          {/* Short desc */}
          <p className="font-body text-sm text-amber font-medium italic mb-3">
            {exp.shortDesc}
          </p>

          {/* Description */}
          <p className="font-body text-sm text-text-2 leading-relaxed mb-5">
            {exp.description}
          </p>

          {/* Technical foundation tag for Unity role */}
          {exp.role.includes("Unity") && (
            <div className="flex items-center gap-2 mb-4 px-4 py-2 bg-navy/5 border-l-2 border-amber w-fit">
              <Briefcase size={13} className="text-amber" />
              <span className="font-body text-xs font-semibold text-navy">
                The Technical Foundation — gives Tarun a developer&#39;s perspective in every BA conversation
              </span>
            </div>
          )}

          {/* Responsibilities */}
          <div className="mb-5">
            <p className="font-body text-[10px] font-semibold uppercase tracking-wider text-text-3 mb-3">
              Key Responsibilities
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {exp.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-2 font-body text-xs text-text-2 leading-relaxed">
                  <span className="w-1 h-1 rounded-full bg-amber mt-1.5 shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-2">
            {exp.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 font-body text-[10px] font-medium border border-amber/30 text-amber bg-amber/5 uppercase tracking-wider"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const shouldReduce = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 20%"],
  })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <SectionWrapper id="experience" className="py-20 lg:py-28 bg-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={shouldReduce ? {} : { visible: { transition: { staggerChildren: 0.07 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.p
            variants={shouldReduce ? {} : fadeUp}
            className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-amber mb-3"
          >
            Career Timeline
          </motion.p>
          <motion.h2
            variants={shouldReduce ? {} : fadeUp}
            className="font-display font-bold text-navy"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Professional Journey
          </motion.h2>
        </motion.div>

        {/* Timeline */}
        <div
          ref={containerRef}
          className="relative"
          style={{ paddingLeft: "1px" }}
        >
          {/* Vertical line */}
          <div className="absolute left-0 top-2 bottom-0 w-px bg-border">
            <motion.div
              className="absolute top-0 left-0 w-full bg-amber"
              style={shouldReduce ? { height: "100%" } : { height: lineHeight }}
            />
          </div>

          <motion.div
            variants={shouldReduce ? {} : { visible: { transition: { staggerChildren: 0.12 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
