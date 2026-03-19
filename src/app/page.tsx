import PageLoader from "@/components/ui/PageLoader"
import CustomCursor from "@/components/ui/CustomCursor"
import Navbar from "@/components/ui/Navbar"
import Footer from "@/components/ui/Footer"
import Hero from "@/components/sections/Hero"
import About from "@/components/sections/About"
import Experience from "@/components/sections/Experience"
import Skills from "@/components/sections/Skills"
import Services from "@/components/sections/Services"
import Domains from "@/components/sections/Domains"
import Testimonials from "@/components/sections/Testimonials"
import Contact from "@/components/sections/Contact"

export default function Home() {
  return (
    <main className="relative bg-warm">
      <PageLoader />
      <CustomCursor />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Services />
      <Domains />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
