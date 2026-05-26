'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Chen',
    handle: '@sarahchen.fit',
    role: 'Fitness creator',
    avatar: 'SC',
    text: 'I went from 2K to 18K followers in just 3 months. The targeting is incredibly accurate - every new follower is genuinely interested in fitness content.',
    stars: 5,
  },
  {
    name: 'Marcus Williams',
    handle: '@mwphotography',
    role: 'Photographer',
    avatar: 'MW',
    text: 'Best investment I\'ve made for my photography business. The AI comments feel completely natural, and my engagement rate doubled in the first month.',
    stars: 5,
  },
  {
    name: 'Priya Sharma',
    handle: '@priyaeats',
    role: 'Food blogger',
    avatar: 'PS',
    text: 'I was skeptical about automation but SocialGrow changed my mind. My account grew 400% and the followers actually engage with my content.',
    stars: 5,
  },
  {
    name: 'Alex Rivera',
    handle: '@alexrivera_agency',
    role: 'Social media agency',
    avatar: 'AR',
    text: 'Managing 15 client accounts with the Agency plan is seamless. The analytics are detailed and our clients see real, measurable results every month.',
    stars: 5,
  },
  {
    name: 'Emma Thompson',
    handle: '@emmastyle',
    role: 'Fashion influencer',
    avatar: 'ET',
    text: 'Finally a growth tool that doesn\'t get your account banned. The safety features are top-notch and the results speak for themselves.',
    stars: 5,
  },
  {
    name: 'David Park',
    handle: '@davidparklifts',
    role: 'Personal trainer',
    avatar: 'DP',
    text: 'SocialGrow helped me get 3 new high-ticket clients in my first month. The ROI is insane compared to paid advertising.',
    stars: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-bold gradient-text mb-4"
          >
            Loved by 14,000+ creators
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50"
          >
            Join thousands of creators and businesses growing with SocialGrow
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass rounded-xl p-5 hover:border-white/[0.12] transition-all"
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-amber-400 fill-current" />
                ))}
              </div>
              <p className="text-white/65 text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-600/20 flex items-center justify-center text-xs font-semibold text-brand-400">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{t.name}</div>
                  <div className="text-xs text-white/40">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
