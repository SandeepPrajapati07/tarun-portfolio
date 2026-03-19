"use client"
import type { ReactNode } from "react"
import { useMagneticEffect } from "@/hooks/useMagneticEffect"

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  target?: string
  rel?: string
  type?: "button" | "submit" | "reset"
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  target,
  rel,
  type = "button",
}: MagneticButtonProps) {
  const ref = useMagneticEffect(0.25)

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        className={className}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      className={className}
    >
      {children}
    </button>
  )
}
