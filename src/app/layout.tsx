import type { Metadata } from "next"
import { Cormorant_Garamond, Figtree } from "next/font/google"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
})

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Tarun Khemchandani — Pre-Sales Business Analyst",
  description:
    "Pre-Sales Business Analyst with 3.2+ years of experience bridging business vision with technical execution. Specializing in requirement engineering, client consulting, and IT sales strategy.",
  keywords: ["Business Analyst", "Pre-Sales", "BA", "IT Sales", "Requirement Engineering", "Ahmedabad"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${figtree.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
