'use client'

import { motion } from 'framer-motion'
import { UserPlus, Settings, TrendingUp } from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: UserPlus,
    title: 'Connect your account',
    description: 'Link your Instagram account securely. We use OAuth - we never store your password.',
  },
  {
    step: '02',
    icon: Settings,
    title: 'Configure your targeting',
    description: 'Set your ideal audience by niche, hashtags, location, or competitor accounts. Our AI does the rest.',
  },
  {
    step: '03',
    icon: TrendingUp,
    title: 'Watch your account grow',
    description: 'SocialGrow runs 24/7 in the background, growing your followers while you focus on creating content.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm text-brand-400 font-medium mb-3 uppercase tracking-wider"
          >
            How it works
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold gradient-text mb-4"
          >
            Up and running in minutes
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-px bg-gradient-to-r from-transparent via-brand-600/30 to-transparent" />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center relative"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl glass-brand mb-5 relative">
                  <Icon className="w-7 h-7 text-brand-400" />
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-white/45 leading-relaxed max-w-xs mx-auto">{step.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
