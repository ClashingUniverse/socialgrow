'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'Is SocialGrow safe to use?',
    a: 'Yes. We use conservative rate limits that mimic natural human behavior, with built-in delays between actions. We stay well within Instagram\'s acceptable usage thresholds and update our systems continuously to stay compliant.',
  },
  {
    q: 'Will I get real followers?',
    a: 'Absolutely. We only engage with real accounts that match your target audience. We do not use bots or fake accounts - every follower gained through SocialGrow is a real person who chose to follow you.',
  },
  {
    q: 'How long does it take to see results?',
    a: 'Most users see noticeable follower growth within the first week. Significant results typically appear within 30 days, depending on your niche, current engagement rate, and posting frequency.',
  },
  {
    q: 'Can I cancel at any time?',
    a: 'Yes, you can cancel your subscription at any time from your dashboard. Your plan stays active until the end of the billing period. No hidden fees, no cancellation penalties.',
  },
  {
    q: 'Do I need to provide my Instagram password?',
    a: 'No. We use Instagram\'s official OAuth connection method - you authorize SocialGrow through Instagram\'s own login screen. We never see or store your password.',
  },
  {
    q: 'What happens during the 14-day free trial?',
    a: 'You get full access to your chosen plan\'s features for 14 days, completely free. No credit card is required to start. You\'ll only be charged after the trial ends if you choose to continue.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-bold gradient-text mb-4"
          >
            Common questions
          </motion.h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-medium text-white text-sm pr-4">{faq.q}</span>
                <span className="shrink-0 w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                  {open === i
                    ? <Minus className="w-3 h-3 text-brand-400" />
                    : <Plus className="w-3 h-3 text-white/60" />
                  }
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="px-5 pb-5 text-sm text-white/50 leading-relaxed border-t border-white/[0.06] pt-4">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
