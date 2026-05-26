'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Play, TrendingUp, Users, Zap } from 'lucide-react'

const stats = [
  { label: 'Active users', value: '14,000+', icon: Users },
  { label: 'Avg. follower growth', value: '+340%', icon: TrendingUp },
  { label: 'Actions per day', value: '2.4M+', icon: Zap },
]

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-brand text-sm text-brand-400 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse-slow" />
            AI-Powered Instagram Growth Platform
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            <span className="gradient-text">Grow your Instagram</span>
            <br />
            <span className="text-white/90">on autopilot</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            SocialGrow uses AI to engage your target audience 24/7 - real comments,
            smart follows, and precision targeting that converts followers into customers.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link
              href="/auth/signup"
              className="group flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-7 py-3.5 rounded-xl font-medium text-base transition-all duration-200 hover:shadow-lg hover:shadow-brand-600/30 hover:-translate-y-0.5"
            >
              Start your free trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <button className="group flex items-center gap-2.5 text-white/60 hover:text-white transition-colors px-4 py-3.5">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/15 transition-colors">
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </div>
              Watch demo
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto mb-20"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text-blue mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/40">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Hero Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative mx-auto max-w-5xl"
          >
            {/* Glow behind mockup */}
            <div className="absolute inset-0 -top-10 bg-brand-600/20 blur-3xl rounded-full" />

            {/* Mock dashboard */}
            <div className="relative glass rounded-2xl border border-white/[0.08] overflow-hidden">
              {/* Top bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <div className="flex-1 mx-4 bg-white/[0.05] rounded-md h-6" />
              </div>

              {/* Dashboard content */}
              <div className="p-6 grid grid-cols-4 gap-4">
                {/* Stat cards */}
                {[
                  { label: 'New followers', value: '+1,284', change: '+12.4%', color: 'brand' },
                  { label: 'Engagement rate', value: '8.7%', change: '+3.2%', color: 'accent' },
                  { label: 'Reach', value: '48.2K', change: '+28%', color: 'green' },
                  { label: 'Actions today', value: '842', change: '/ 1,000', color: 'amber' },
                ].map((card, i) => (
                  <div key={i} className="glass rounded-xl p-4">
                    <div className="text-xs text-white/40 mb-2">{card.label}</div>
                    <div className="text-xl font-bold text-white mb-1">{card.value}</div>
                    <div className="text-xs text-green-400">{card.change}</div>
                  </div>
                ))}

                {/* Chart area */}
                <div className="col-span-3 glass rounded-xl p-4 h-40 flex flex-col">
                  <div className="text-xs text-white/40 mb-3">Follower growth</div>
                  <div className="flex-1 flex items-end gap-1">
                    {[30, 45, 35, 60, 48, 75, 65, 90, 80, 95, 85, 100].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-brand-600/40 rounded-sm hover:bg-brand-500/60 transition-colors"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="glass rounded-xl p-4 h-40 flex flex-col gap-2">
                  <div className="text-xs text-white/40 mb-1">Targeting</div>
                  {['Fashion', 'Fitness', 'Travel'].map((tag, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-xs text-white/60">{tag}</span>
                      <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full bg-brand-500 rounded-full" style={{ width: `${[80, 65, 50][i]}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
