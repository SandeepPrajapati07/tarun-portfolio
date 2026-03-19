"use client"
import { Linkedin, Mail, Phone } from "lucide-react"
import { navLinks, personalInfo, socialLinks } from "@/data"

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
}

export default function Footer() {
  const handleScroll = (href: string) => {
    const id = href.replace("#", "")
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="bg-warm border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Logo + tagline */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-navy flex items-center justify-center">
                <span className="font-display text-sm font-bold text-white tracking-wider">
                  TK
                </span>
              </div>
              <span className="font-display text-navy font-semibold">
                {personalInfo.name}
              </span>
            </div>
            <p className="font-body text-sm text-text-3 leading-relaxed max-w-xs">
              {personalInfo.tagline}
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-col gap-2 md:items-center">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleScroll(link.href)}
                className="font-body text-sm text-text-2 hover:text-amber transition-colors text-left md:text-center"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex flex-col gap-4 md:items-end">
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => {
                const Icon = iconMap[s.icon]
                if (!Icon) return null
                return (
                  <a
                    key={s.platform}
                    href={s.url}
                    target={s.platform === "LinkedIn" ? "_blank" : undefined}
                    rel={
                      s.platform === "LinkedIn"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={s.platform}
                    className="w-9 h-9 border border-border flex items-center justify-center text-text-2 hover:border-amber hover:text-amber transition-all duration-200"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
            <p className="font-body text-xs text-text-3">
              {personalInfo.location}
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-xs text-text-3">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-body text-xs text-text-3">
            {personalInfo.title}
          </p>
        </div>
      </div>
    </footer>
  )
}
