"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { navLinks, personalInfo } from "@/data"
import { useActiveSection } from "@/hooks/useActiveSection"
import ScrollProgress from "./ScrollProgress"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const active = useActiveSection(navLinks)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  const handleScroll = (href: string) => {
    setMobileOpen(false)
    const id = href.replace("#", "")
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <ScrollProgress />
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => handleScroll("#hero")}
              className="flex items-center gap-3 group"
            >
              <div className="w-9 h-9 bg-navy flex items-center justify-center shrink-0">
                <span className="font-display text-sm font-bold text-white tracking-wider">
                  TK
                </span>
              </div>
              <span className="font-display text-navy font-semibold text-base hidden sm:block tracking-wide">
                {personalInfo.name}
              </span>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleScroll(link.href)}
                  className="relative px-4 py-2 font-body text-sm font-medium text-text-2 hover:text-navy transition-colors duration-200"
                >
                  {link.label}
                  {active === link.href && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-amber"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => handleScroll("#contact")}
                className="px-5 py-2.5 bg-navy text-white font-body text-sm font-medium border border-navy hover:border-amber hover:bg-navy-dark transition-all duration-200"
              >
                Hire Me
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-navy"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
              className="lg:hidden bg-white border-b border-border overflow-hidden"
            >
              <nav className="px-4 py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleScroll(link.href)}
                    className={`text-left px-3 py-3 font-body text-sm font-medium rounded-sm transition-colors ${
                      active === link.href
                        ? "text-navy bg-amber-glow border-l-2 border-amber pl-4"
                        : "text-text-2"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => handleScroll("#contact")}
                  className="mt-3 px-4 py-3 bg-navy text-white font-body text-sm font-medium text-center"
                >
                  Hire Me
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
