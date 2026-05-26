'use client'

import { motion } from 'framer-motion'
import {
  Bot, Target, BarChart3, MessageSquare,
  UserCheck, Shield, Clock, Sparkles
} from 'lucide-react'

const features = [
  {
    icon: Bot,
    title: 'AI-powered engagement',
    description: 'Our AI writes contextually relevant comments that feel human, driving real engagement and profile visits.',
    color: 'brand',
  },
  {
    icon: Target,
    title: 'Precision targeting',
    description: 'Target users by hashtag, location, competitors\' followers, or niche interests. Reach your exact audience.',
    color: 'accent',
  },
  {
    icon: BarChart3,
    title: 'Advanced analytics',
    description: 'Track follower growth, engagement rate, reach, and ROI across all your connected accounts in real-time.',
    color: 'green',
  },
  {
    icon: MessageSquare,
    title: 'Auto DM campaigns',
    description: 'Send personalized welcome messages to new followers or outreach sequences to warm prospects.',
    color: 'teal',
  },
  {
    icon: UserCheck,
    title: 'Smart follow / unfollow',
    description: 'Intelligently follow targeted users and unfollow non-followers to keep your ratio healthy.',
    color: 'amber',
  },
  {
    icon: Shield,
    title: 'Safety-first approach',
    description: 'Built-in rate limiting and human-like delays keep your account safe and within platform limits.',
    color: 'red',
  },
  {
    icon: Clock,
    title: '24/7 automation',
    description: 'Your account grows while you sleep. Set it up once and let SocialGrow handle the rest.',
    color: 'purple',
  },
  {
    icon: Sparkles,
    title: 'AI content ideas',
    description: 'Get AI-generated caption ideas, hashtag recommendations, and posting time suggestions.',
    color: 'pink',
  },
]

const colorMap: Record<string, string> = {
  brand: 'text-brand-400 bg-brand-600/10 border-brand-600/20',
  accent: 'text-accent-400 bg-accent-600/10 border-purple-600/20',
  green: 'text-green-400 bg-green-600/10 border-green-600/20',
  teal: 'text-teal-400 bg-teal-600/10 border-teal-600/20',
  amber: 'text-amber-400 bg-amber-600/10 border-amber-600/20',
  red: 'text-red-400 bg-red-600/10 border-red-600/20',
  purple: 'text-purple-400 bg-purple-600/10 border-purple-600/20',
  pink: 'text-pink-400 bg-pink-600/10 border-pink-600/20',
}

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm text-brand-400 font-medium mb-3 uppercase tracking-wider"
          >
            Everything you need
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold gradient-text mb-4"
          >
            Built for real growth
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg"
          >
            Every tool you need to grow your Instagram presence - all in one platform.
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => {
            const Icon = feature.icon
            const colorClass = colorMap[feature.color]
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-xl p-5 group hover:border-white/[0.12] transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-10 h-10 rounded-lg border flex items-center justify-center mb-4 ${colorClass}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-white mb-2 text-sm">{feature.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
