'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative glass-brand rounded-3xl p-12 sm:p-16 text-center overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-radial from-brand-600/20 via-transparent to-transparent" />

          <div className="relative">
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
              Start growing today
            </h2>
            <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto">
              Join 14,000+ creators and businesses using SocialGrow to grow their Instagram following on autopilot.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/auth/signup"
                className="group flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-8 py-4 rounded-xl font-medium transition-all hover:shadow-xl hover:shadow-brand-600/30 hover:-translate-y-0.5"
              >
                Start your free trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <p className="text-sm text-white/30">No credit card required · Cancel anytime</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
