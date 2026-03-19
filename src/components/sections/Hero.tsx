"use client"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Download, Linkedin, MapPin, Briefcase, Mail } from "lucide-react"
import { personalInfo, stats, socialLinks } from "@/data"
import DotGrid from "@/components/ui/DotGrid"
import CountUp from "@/components/ui/CountUp"
import type { Stat } from "@/types"

const stagger = {
  visible: { transition: { staggerChildren: 0.07 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] as const } },
}

function StatItem({ stat }: { stat: Stat }) {
  return (
    <div className="text-center sm:text-left">
      <div className="font-display text-3xl lg:text-4xl font-bold text-navy leading-none">
        <CountUp value={stat.value} suffix={stat.suffix} />
      </div>
      <div className="font-body text-xs text-text-3 mt-1 uppercase tracking-wider">
        {stat.label}
      </div>
    </div>
  )
}

export default function Hero() {
  const shouldReduce = useReducedMotion()

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 bg-warm overflow-hidden"
    >
      <DotGrid opacity={0.6} />

      {/* Large decorative TK */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-display font-bold text-navy leading-none"
          style={{ fontSize: "clamp(200px, 40vw, 600px)", opacity: 0.03 }}
        >
          TK
        </span>
      </div>

      {/* Amber decorative lines */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-amber/30"
        style={{ top: "35%" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.8, duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
      />
      <motion.div
        className="absolute left-0 right-0 h-px bg-amber/20"
        style={{ top: "70%" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.0, duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* LEFT */}
          <motion.div
            variants={shouldReduce ? {} : stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Label */}
            <motion.div variants={shouldReduce ? {} : fadeUp}>
              <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-amber border border-amber/30 px-3 py-1.5 bg-amber/5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber animate-[dot-pulse_2s_ease-in-out_infinite]" />
                {personalInfo.title}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={shouldReduce ? {} : fadeUp}
              className="font-display font-bold leading-tight"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              <span className="block text-navy">Turning Ideas</span>
              <span className="block text-amber italic">Into Solutions.</span>
            </motion.h1>

            {/* Sub tagline */}
            <motion.p
              variants={shouldReduce ? {} : fadeUp}
              className="font-body text-base lg:text-lg text-text-2 leading-relaxed max-w-xl"
            >
              {personalInfo.subTagline}
            </motion.p>

            {/* Status pill */}
            <motion.div variants={shouldReduce ? {} : fadeUp} className="flex flex-col gap-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-navy/20 bg-amber-glow w-fit">
                <span className="w-2 h-2 rounded-full bg-amber animate-[dot-pulse_2s_ease-in-out_infinite]" />
                <span className="font-body text-sm font-medium text-navy">
                  Open to Opportunities
                </span>
              </div>
              <p className="font-body text-xs text-text-3 pl-1 uppercase tracking-wider">
                {personalInfo.availableFor}
              </p>
            </motion.div>

            {/* CTA row */}
            <motion.div
              variants={shouldReduce ? {} : fadeUp}
              className="flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() => {
                  const el = document.getElementById("experience")
                  if (el) el.scrollIntoView({ behavior: "smooth" })
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white font-body text-sm font-medium hover:bg-navy-dark hover:shadow-lg transition-all duration-200"
              >
                View My Work
                <ArrowRight size={14} />
              </button>
              <a
                href={personalInfo.resumeLink}
                download
                className="inline-flex items-center gap-2 px-6 py-3 border border-navy text-navy font-body text-sm font-medium hover:bg-navy hover:text-white transition-all duration-200"
              >
                <Download size={14} />
                Download Resume
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-11 h-11 border border-border text-text-2 hover:border-amber hover:text-amber transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={shouldReduce ? {} : fadeUp}
              className="flex flex-wrap gap-6 pt-4 border-t border-border"
            >
              {stats.map((stat) => (
                <StatItem key={stat.label} stat={stat} />
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — Business Card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
            className="relative hidden lg:block"
          >
            {/* Diamond accent */}
            <div className="absolute -top-3 -right-3 w-5 h-5 bg-amber rotate-45 z-20" />

            <div className="relative bg-white border border-border shadow-2xl"
              style={{ boxShadow: "12px 16px 40px rgba(30,58,95,0.12)" }}
            >
              {/* Navy top bar */}
              <div className="bg-navy px-6 py-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center">
                  <span className="font-display text-xl font-bold text-white tracking-wider">
                    TK
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {personalInfo.name}
                  </h3>
                  <p className="font-body text-xs text-white/60 uppercase tracking-wider mt-0.5">
                    {personalInfo.title}
                  </p>
                </div>
              </div>

              {/* Amber accent line */}
              <div className="h-[3px] bg-amber" />

              {/* Card body */}
              <div className="px-6 py-6 space-y-5">
                {/* Company info */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-body text-[10px] text-text-3 uppercase tracking-wider mb-1">
                      Current Role
                    </p>
                    <p className="font-body text-sm font-medium text-navy">
                      Pre Sales Executive
                    </p>
                  </div>
                  <div>
                    <p className="font-body text-[10px] text-text-3 uppercase tracking-wider mb-1">
                      Company
                    </p>
                    <p className="font-body text-sm font-medium text-navy">Aloqa</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-text-2">
                  <MapPin size={13} />
                  <span className="font-body text-xs">{personalInfo.location}</span>
                </div>

                {/* Divider */}
                <div className="h-px bg-amber/40" />

                {/* Expertise tags */}
                <div>
                  <p className="font-body text-[10px] text-text-3 uppercase tracking-wider mb-2">
                    Core Expertise
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Pre-Sales BA", "FRD / SRS", "Agile BA", "Client Consulting", "Stakeholder Mgmt"].map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 font-body text-[10px] font-medium border border-amber/40 text-amber bg-amber/5 uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact row */}
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-center gap-1.5 font-body text-xs text-text-2 hover:text-amber transition-colors"
                  >
                    <Mail size={12} />
                    {personalInfo.email}
                  </a>
                  <div className="flex items-center gap-1.5 font-body text-xs text-text-3">
                    <Briefcase size={12} />
                    <span>{personalInfo.yearsExperience} yrs</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
