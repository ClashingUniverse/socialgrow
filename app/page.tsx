import Navbar from '@/components/landing/Navbar'
import Hero from '@/components/landing/Hero'
import LogoBar from '@/components/landing/LogoBar'
import Features from '@/components/landing/Features'
import HowItWorks from '@/components/landing/HowItWorks'
import Pricing from '@/components/landing/Pricing'
import Testimonials from '@/components/landing/Testimonials'
import FAQ from '@/components/landing/FAQ'
import CTA from '@/components/landing/CTA'
import Footer from '@/components/landing/Footer'

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Global background */}
      <div className="fixed inset-0 bg-[#080c14] bg-grid" />
      <div className="fixed inset-0 bg-hero-glow pointer-events-none" />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <LogoBar />
        <Features />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
        <Footer />
      </div>
    </main>
  )
}
