'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, X, Loader2 } from 'lucide-react'
import { PLANS } from '@/lib/plans'
import { cn } from '@/lib/utils'
import type { Plan } from '@/types'
import toast from 'react-hot-toast'

export default function Pricing() {
  const [yearly, setYearly] = useState(false)
  const [loading, setLoading] = useState<string | null>(null)

  const handleCheckout = async (plan: Plan) => {
    setLoading(plan.id)
    try {
      const priceId = yearly ? plan.yearlyPriceId : plan.monthlyPriceId
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else if (data.redirect) {
        window.location.href = data.redirect
      } else {
        toast.error('Something went wrong. Please try again.')
      }
    } catch {
      toast.error('Failed to start checkout. Please try again.')
    } finally {
      setLoading(null)
    }
  }

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm text-brand-400 font-medium mb-3 uppercase tracking-wider"
          >
            Simple pricing
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold gradient-text mb-4"
          >
            Start growing today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg mb-8"
          >
            14-day free trial on all plans. No credit card required.
          </motion.p>

          {/* Billing toggle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-3"
          >
            <button
              onClick={() => setYearly(false)}
              className={cn('text-sm transition-colors', !yearly ? 'text-white' : 'text-white/40')}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(!yearly)}
              className={cn(
                'relative w-12 h-6 rounded-full transition-colors',
                yearly ? 'bg-brand-600' : 'bg-white/10'
              )}
            >
              <span
                className={cn(
                  'absolute top-1 w-4 h-4 rounded-full bg-white transition-transform',
                  yearly ? 'translate-x-7' : 'translate-x-1'
                )}
              />
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn('text-sm transition-colors flex items-center gap-2', yearly ? 'text-white' : 'text-white/40')}
            >
              Yearly
              <span className="text-xs text-green-400 font-medium bg-green-400/10 px-2 py-0.5 rounded-full">
                Save 25%
              </span>
            </button>
          </motion.div>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                'relative rounded-2xl p-6 flex flex-col',
                plan.highlighted
                  ? 'glass-brand border-brand-600/40 bg-brand-600/5'
                  : 'glass'
              )}
            >
              {/* Popular badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-brand-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-white/40 mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">
                    ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-white/40">/mo</span>
                </div>
                {yearly && (
                  <p className="text-xs text-white/30 mt-1">
                    Billed ${plan.yearlyPrice * 12}/year
                  </p>
                )}
              </div>

              {/* CTA */}
              <button
                onClick={() => handleCheckout(plan)}
                disabled={loading === plan.id}
                className={cn(
                  'w-full py-3 rounded-xl font-medium text-sm transition-all duration-200 mb-6 flex items-center justify-center gap-2',
                  plan.highlighted
                    ? 'bg-brand-600 hover:bg-brand-500 text-white hover:shadow-lg hover:shadow-brand-600/25'
                    : 'bg-white/[0.06] hover:bg-white/[0.1] text-white border border-white/10'
                )}
              >
                {loading === plan.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Start free trial'
                )}
              </button>

              {/* Features list */}
              <ul className="space-y-2.5 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature.text} className="flex items-start gap-2.5">
                    {feature.included ? (
                      <Check className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-white/20 mt-0.5 shrink-0" />
                    )}
                    <span className={cn('text-sm', feature.included ? 'text-white/70' : 'text-white/25')}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
