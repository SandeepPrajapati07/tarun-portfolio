"use client"
import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Mail, Phone, MapPin, Linkedin, Copy, Check } from "lucide-react"
import { personalInfo, socialLinks } from "@/data"
import SectionWrapper from "@/components/ui/SectionWrapper"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] as const } },
}

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
}

export default function Contact() {
  const shouldReduce = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({
    name: "",
    email: "",
    inquiry: "",
    company: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <SectionWrapper id="contact" className="py-20 lg:py-28 bg-navy overflow-hidden relative">
      {/* Amber top line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-amber" />

      {/* Dot grid on dark bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Left */}
          <motion.div
            variants={shouldReduce ? {} : { visible: { transition: { staggerChildren: 0.07 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-7"
          >
            <div>
              <motion.p
                variants={shouldReduce ? {} : fadeUp}
                className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-amber mb-3"
              >
                Get In Touch
              </motion.p>
              <motion.h2
                variants={shouldReduce ? {} : fadeUp}
                className="font-display font-bold text-white leading-tight"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              >
                Let&apos;s start a
                <br />
                <span className="text-amber italic">conversation.</span>
              </motion.h2>
            </div>

            <motion.p
              variants={shouldReduce ? {} : fadeUp}
              className="font-body text-sm text-white/60 leading-relaxed"
            >
              {personalInfo.subTagline}
            </motion.p>

            {/* Contact details */}
            <motion.div
              variants={shouldReduce ? {} : { visible: { transition: { staggerChildren: 0.07 } } }}
              className="flex flex-col gap-4"
            >
              <motion.button
                variants={shouldReduce ? {} : fadeUp}
                onClick={copyEmail}
                className="flex items-center gap-3 group text-left"
              >
                <div className="w-9 h-9 border border-white/20 flex items-center justify-center text-amber group-hover:bg-amber group-hover:border-amber transition-all duration-200">
                  {copied ? <Check size={15} /> : <Mail size={15} />}
                </div>
                <div>
                  <p className="font-body text-[10px] text-white/40 uppercase tracking-wider">
                    Email {copied && "— Copied!"}
                  </p>
                  <p className="font-body text-sm text-white/80 group-hover:text-amber transition-colors">
                    {personalInfo.email}
                  </p>
                </div>
                <Copy size={13} className="ml-auto text-white/20 group-hover:text-amber/60 transition-colors" />
              </motion.button>

              <motion.a
                variants={shouldReduce ? {} : fadeUp}
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-3 group"
              >
                <div className="w-9 h-9 border border-white/20 flex items-center justify-center text-amber group-hover:bg-amber group-hover:border-amber transition-all duration-200">
                  <Phone size={15} />
                </div>
                <div>
                  <p className="font-body text-[10px] text-white/40 uppercase tracking-wider">
                    Phone
                  </p>
                  <p className="font-body text-sm text-white/80 group-hover:text-amber transition-colors">
                    {personalInfo.phone}
                  </p>
                </div>
              </motion.a>

              <motion.div
                variants={shouldReduce ? {} : fadeUp}
                className="flex items-center gap-3"
              >
                <div className="w-9 h-9 border border-white/20 flex items-center justify-center text-amber">
                  <MapPin size={15} />
                </div>
                <div>
                  <p className="font-body text-[10px] text-white/40 uppercase tracking-wider">
                    Location
                  </p>
                  <p className="font-body text-sm text-white/80">{personalInfo.location}</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Social icons */}
            <motion.div
              variants={shouldReduce ? {} : fadeUp}
              className="flex items-center gap-3"
            >
              {socialLinks.map((s) => {
                const Icon = iconMap[s.icon]
                if (!Icon) return null
                return (
                  <a
                    key={s.platform}
                    href={s.url}
                    target={s.platform === "LinkedIn" ? "_blank" : undefined}
                    rel={s.platform === "LinkedIn" ? "noopener noreferrer" : undefined}
                    aria-label={s.platform}
                    className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:border-amber hover:text-amber transition-all duration-200"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </motion.div>

            {/* Availability badge */}
            <motion.div
              variants={shouldReduce ? {} : fadeUp}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-amber/30 animate-[amber-glow_2s_ease-in-out_infinite] w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-amber animate-[dot-pulse_2s_ease-in-out_infinite]" />
              <span className="font-body text-sm font-medium text-amber">
                Available for new opportunities
              </span>
            </motion.div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1] }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] gap-4 text-center">
                <div className="w-14 h-14 bg-amber flex items-center justify-center">
                  <Check size={24} className="text-white" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Message Sent!
                </h3>
                <p className="font-body text-sm text-white/60">
                  Thank you for reaching out. I&apos;ll get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-body text-[10px] font-semibold uppercase tracking-wider text-white/50">
                      Name *
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="px-4 py-3 bg-white text-navy font-body text-sm border border-navy-light focus:border-amber outline-none transition-colors duration-200 placeholder:text-text-3"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-body text-[10px] font-semibold uppercase tracking-wider text-white/50">
                      Email *
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="px-4 py-3 bg-white text-navy font-body text-sm border border-navy-light focus:border-amber outline-none transition-colors duration-200 placeholder:text-text-3"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-body text-[10px] font-semibold uppercase tracking-wider text-white/50">
                    Type of Inquiry *
                  </label>
                  <select
                    name="inquiry"
                    required
                    value={form.inquiry}
                    onChange={handleChange}
                    className="px-4 py-3 bg-white text-navy font-body text-sm border border-navy-light focus:border-amber outline-none transition-colors duration-200"
                  >
                    <option value="">Select inquiry type</option>
                    <option value="Business Analysis">Business Analysis</option>
                    <option value="Pre-Sales">Pre-Sales</option>
                    <option value="Consulting">Consulting</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-body text-[10px] font-semibold uppercase tracking-wider text-white/50">
                    Company
                  </label>
                  <input
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                    className="px-4 py-3 bg-white text-navy font-body text-sm border border-navy-light focus:border-amber outline-none transition-colors duration-200 placeholder:text-text-3"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-body text-[10px] font-semibold uppercase tracking-wider text-white/50">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or inquiry..."
                    className="px-4 py-3 bg-white text-navy font-body text-sm border border-navy-light focus:border-amber outline-none transition-colors duration-200 resize-none placeholder:text-text-3"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-amber text-white font-body text-sm font-semibold uppercase tracking-wider hover:bg-navy hover:text-white transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
