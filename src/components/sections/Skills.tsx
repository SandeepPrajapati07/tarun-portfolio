"use client"
import { useState } from "react"
import { motion, useReducedMotion, AnimatePresence } from "framer-motion"
import { coreSkills, softSkills } from "@/data"
import SectionWrapper from "@/components/ui/SectionWrapper"
import type { CoreSkill } from "@/types"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] as const } },
}

const tabs = [
  { id: "businessAnalysis" as const, label: "Business Analysis" },
  { id: "salesAndBD" as const, label: "Sales & BD" },
  { id: "toolsMethodologies" as const, label: "Tools & Methods" },
  { id: "technical" as const, label: "Technical" },
]

function SkillBar({ skill, delay }: { skill: CoreSkill; delay: number }) {
  const shouldReduce = useReducedMotion()
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
      className="flex flex-col gap-2"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-body text-sm font-medium text-navy">
          <span>{skill.icon}</span>
          {skill.name}
        </span>
        <span className="font-body text-xs font-semibold text-text-3">
          {skill.level}%
        </span>
      </div>
      <div className="h-1.5 bg-warm-200 rounded-none relative overflow-hidden">
        <motion.div
          className="h-full bg-navy relative"
          initial={{ width: 0 }}
          animate={{ width: shouldReduce ? `${skill.level}%` : `${skill.level}%` }}
          transition={{ delay: delay + 0.1, duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
        >
          <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-amber" />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState<keyof typeof coreSkills>("businessAnalysis")
  const shouldReduce = useReducedMotion()

  return (
    <SectionWrapper id="skills" className="py-20 lg:py-28 bg-warm-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={shouldReduce ? {} : { visible: { transition: { staggerChildren: 0.07 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >
          <motion.p
            variants={shouldReduce ? {} : fadeUp}
            className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-amber mb-3"
          >
            Capabilities
          </motion.p>
          <motion.h2
            variants={shouldReduce ? {} : fadeUp}
            className="font-display font-bold text-navy"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Skills Dashboard
          </motion.h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-border mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-4 py-3 font-body text-sm font-medium transition-colors ${
                activeTab === tab.id ? "text-navy" : "text-text-3 hover:text-text-2"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber"
                />
              )}
            </button>
          ))}
        </div>

        {/* Skill bars */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16"
          >
            {coreSkills[activeTab].map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} delay={i * 0.06} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Soft Skills */}
        <motion.div
          variants={shouldReduce ? {} : { visible: { transition: { staggerChildren: 0.07 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3
            variants={shouldReduce ? {} : fadeUp}
            className="font-display text-xl font-semibold text-navy mb-8 italic"
          >
            Soft Skills & Professional Strengths
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {softSkills.map((s) => (
              <motion.div
                key={s.skill}
                variants={shouldReduce ? {} : fadeUp}
                className="group bg-white p-5 border-b-2 border-border hover:border-amber transition-all duration-300 hover:shadow-sm relative"
              >
                <div className="absolute left-0 top-0 bottom-0 w-0 bg-amber group-hover:w-1 transition-all duration-300" />
                <h4 className="font-display text-base font-semibold text-navy mb-1">
                  {s.skill}
                </h4>
                <p className="font-body text-xs text-text-3 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
