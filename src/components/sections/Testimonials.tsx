"use client"
import { motion, useReducedMotion } from "framer-motion"
import { Star } from "lucide-react"
import { testimonials } from "@/data"
import SectionWrapper from "@/components/ui/SectionWrapper"
import type { Testimonial } from "@/types"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] as const } },
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const shouldReduce = useReducedMotion()
  return (
    <motion.div
      variants={shouldReduce ? {} : fadeUp}
      whileHover={{ y: shouldReduce ? 0 : -4 }}
      transition={{ duration: 0.25 }}
      className="group relative bg-white border-t-[3px] border-navy hover:border-amber shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
    >
      <div className="p-7 flex flex-col flex-1">
        {/* Stars */}
        <div className="flex gap-0.5 mb-5">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star
              key={i}
              size={14}
              className="text-amber fill-amber"
            />
          ))}
        </div>

        {/* Quote */}
        <blockquote className="font-display text-base lg:text-lg italic text-navy leading-relaxed flex-1 mb-6">
          &ldquo;{testimonial.text}&rdquo;
        </blockquote>

        {/* Author */}
        <div className="flex items-center gap-3 pt-4 border-t border-border">
          <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center shrink-0">
            <span className="font-display text-sm font-bold text-navy">
              {testimonial.name[0]}
            </span>
          </div>
          <div>
            <p className="font-body text-sm font-semibold text-navy">
              {testimonial.name}
            </p>
            <p className="font-body text-xs text-text-3">
              {testimonial.role} · {testimonial.company}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const shouldReduce = useReducedMotion()

  return (
    <SectionWrapper id="testimonials" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Large decorative quote */}
        <div
          className="absolute -top-8 left-0 font-display font-bold leading-none text-navy select-none pointer-events-none"
          style={{ fontSize: "clamp(120px, 20vw, 200px)", opacity: 0.04 }}
        >
          &ldquo;
        </div>

        {/* Header */}
        <motion.div
          variants={shouldReduce ? {} : { visible: { transition: { staggerChildren: 0.07 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 relative z-10"
        >
          <motion.p
            variants={shouldReduce ? {} : fadeUp}
            className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-amber mb-3"
          >
            Testimonials
          </motion.p>
          <motion.h2
            variants={shouldReduce ? {} : fadeUp}
            className="font-display font-bold text-navy"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            What Others Say
          </motion.h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={shouldReduce ? {} : { visible: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
