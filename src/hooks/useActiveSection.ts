"use client"
import { useEffect, useState } from "react"
import type { NavLink } from "@/types"

export function useActiveSection(links: NavLink[]) {
  const [active, setActive] = useState(links[0]?.href ?? "")

  useEffect(() => {
    const ids = links.map((l) => l.href.replace("#", ""))
    const handler = () => {
      const scrollY = window.scrollY + 120
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && el.offsetTop <= scrollY) {
          setActive(`#${ids[i]}`)
          return
        }
      }
      setActive(`#${ids[0]}`)
    }
    window.addEventListener("scroll", handler, { passive: true })
    handler()
    return () => window.removeEventListener("scroll", handler)
  }, [links])

  return active
}
