"use client"
import { motion, useReducedMotion } from "framer-motion"
import { Users, FileText, Lightbulb, GraduationCap, TrendingUp } from "lucide-react"
import Image from "next/image"
import { personalInfo, highlights, domains } from "@/data"
import SectionWrapper from "@/components/ui/SectionWrapper"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] as const } },
}
const stagger = { visible: { transition: { staggerChildren: 0.07 } } }

const strengths = [
  {
    icon: Users,
    title: "Client-First Approach",
    desc: "Direct interaction with founders, CXOs, and decision-makers from day one.",
  },
  {
    icon: FileText,
    title: "Documentation Excellence",
    desc: "Clear, structured BRD/FRD/SRS docs that teams can actually build from.",
  },
  {
    icon: Lightbulb,
    title: "Technical Empathy",
    desc: "A developer background that makes every business conversation more precise.",
  },
]

export default function About() {
  const shouldReduce = useReducedMotion()

  return (
    <SectionWrapper id="about" className="py-20 lg:py-28 bg-warm-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={shouldReduce ? {} : stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-14"
        >
          <motion.p
            variants={shouldReduce ? {} : fadeUp}
            className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-amber mb-3"
          >
            About Me
          </motion.p>
          <motion.h2
            variants={shouldReduce ? {} : fadeUp}
            className="font-display font-bold text-navy leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            I bridge the gap between
            <br />
            <span className="italic text-amber">business vision &amp; technical delivery.</span>
          </motion.h2>
        </motion.div>

        {/* Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1] }}
            className="relative"
          >
            <div className="relative w-full max-w-sm mx-auto lg:mx-0">
              {/* Offset navy border */}
              <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-navy/20 pointer-events-none" />
              {/* Amber corner accent */}
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-amber z-10" />

              <div className="relative aspect-[4/5] bg-warm-200 overflow-hidden">
                <Image
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = "none"
                  }}
                />
                {/* Fallback initials */}
                <div className="absolute inset-0 flex items-center justify-center bg-navy/5">
                  <span className="font-display text-7xl font-bold text-navy/20">
                    TK
                  </span>
                </div>
              </div>

              {/* Experience badge */}
              <div className="absolute -bottom-4 -right-4 z-10 bg-amber px-4 py-3 shadow-lg">
                <p className="font-display text-2xl font-bold text-white leading-none">
                  {personalInfo.yearsExperience}
                </p>
                <p className="font-body text-[10px] text-white/80 uppercase tracking-wider mt-0.5">
                  Years Exp.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            variants={shouldReduce ? {} : stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="flex flex-col gap-6"
          >
            <motion.p
              variants={shouldReduce ? {} : fadeUp}
              className="font-body text-text-2 leading-relaxed text-base lg:text-lg"
            >
              {personalInfo.about}
            </motion.p>

            {/* Strengths */}
            <motion.div
              variants={shouldReduce ? {} : stagger}
              className="grid grid-cols-1 gap-4"
            >
              {strengths.map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  variants={shouldReduce ? {} : fadeUp}
                  className="flex items-start gap-4"
                >
                  <div className="w-9 h-9 shrink-0 bg-amber/10 flex items-center justify-center">
                    <Icon size={16} className="text-amber" />
                  </div>
                  <div>
                    <h4 className="font-body text-sm font-semibold text-navy mb-0.5">
                      {title}
                    </h4>
                    <p className="font-body text-sm text-text-3 leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Education */}
            <motion.div
              variants={shouldReduce ? {} : fadeUp}
              className="flex items-center gap-3 pt-4 border-t border-border"
            >
              <GraduationCap size={18} className="text-navy shrink-0" />
              <div>
                <p className="font-body text-[10px] text-text-3 uppercase tracking-wider">
                  Education
                </p>
                <p className="font-body text-sm font-medium text-navy">
                  {personalInfo.university}
                </p>
              </div>
            </motion.div>

            {/* Career arc */}
            <motion.div
              variants={shouldReduce ? {} : fadeUp}
              className="flex items-center gap-3 p-4 bg-navy/5 border-l-4 border-amber"
            >
              <TrendingUp size={18} className="text-amber shrink-0" />
              <p className="font-body text-sm text-navy leading-relaxed">
                Started in{" "}
                <span className="font-semibold">Game Development</span> →
                Grew into{" "}
                <span className="font-semibold">Business Analysis &amp; Pre-Sales</span>
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Highlights strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
          className="mt-20 bg-navy"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => (
              <div
                key={h.label}
                className={`px-6 py-8 text-center ${
                  i < highlights.length - 1 ? "border-r border-white/10" : ""
                }`}
              >
                <p className="font-display text-3xl lg:text-4xl font-bold text-amber leading-none mb-1">
                  {h.value}
                </p>
                <p className="font-body text-sm font-medium text-white mb-1">
                  {h.label}
                </p>
                <p className="font-body text-xs text-white/50">{h.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
