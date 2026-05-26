'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { Bell, CheckCircle2, CreditCard, Search, Sparkles } from 'lucide-react'
import { PLANS } from '@/lib/plans'
import type { Profile } from '@/types'

export default function DashboardTopbar({ profile }: { profile: Profile | null }) {
  const [open, setOpen] = useState(false)
  const [readIds, setReadIds] = useState<string[]>([])
  const plan = useMemo(
    () => PLANS.find((item) => item.id === profile?.subscription_tier),
    [profile?.subscription_tier]
  )

  const notifications = plan
    ? [
        {
          id: `plan-${plan.id}-${profile?.subscription_status}`,
          icon: CheckCircle2,
          title: `${plan.name} plan activated`,
          body: profile?.subscription_status === 'trialing'
            ? 'Your trial is running. Come check what is unlocked for your plan.'
            : 'Your subscription is active. Come check what is unlocked for your plan.',
          href: '/dashboard/settings',
          color: 'text-green-400 bg-green-400/10',
        },
        {
          id: `features-${plan.id}`,
          icon: Sparkles,
          title: `${plan.name} features are ready`,
          body: plan.features.filter((feature) => feature.included).slice(0, 3).map((feature) => feature.text).join(', '),
          href: '/dashboard/automation',
          color: 'text-brand-400 bg-brand-600/15',
        },
      ]
    : [
        {
          id: 'choose-plan',
          icon: CreditCard,
          title: 'Choose a plan',
          body: 'Pick Starter, Pro, or Agency to unlock automation features.',
          href: '/#pricing',
          color: 'text-amber-400 bg-amber-400/10',
        },
      ]

  useEffect(() => {
    const stored = window.localStorage.getItem('socialgrow:read-notifications')
    if (stored) setReadIds(JSON.parse(stored))
  }, [])

  const unreadCount = notifications.filter((item) => !readIds.includes(item.id)).length

  const markAllRead = () => {
    const next = Array.from(new Set([...readIds, ...notifications.map((item) => item.id)]))
    setReadIds(next)
    window.localStorage.setItem('socialgrow:read-notifications', JSON.stringify(next))
  }

  return (
    <header className="h-14 border-b border-white/[0.06] px-6 flex items-center gap-4 sticky top-0 bg-[#080c14]/80 backdrop-blur-xl z-10">
      {/* Search */}
      <div className="flex-1 max-w-sm relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/25" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-white/[0.04] border border-white/[0.07] rounded-lg pl-8 pr-3 py-1.5 text-sm text-white placeholder-white/25 outline-none focus:border-brand-600/40 transition-colors"
        />
      </div>

      <div className="flex items-center gap-3 ml-auto">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-label="Notifications"
            className="relative w-8 h-8 flex items-center justify-center rounded-lg text-white/40 hover:text-white/80 hover:bg-white/[0.05] transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-brand-500" />
            )}
          </button>

          {open && (
            <div className="absolute right-0 top-11 w-80 rounded-xl border border-white/[0.08] bg-[#0d1320] shadow-2xl shadow-black/40 overflow-hidden">
              <div className="px-4 py-3 border-b border-white/[0.06] flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">Notifications</p>
                  <p className="text-xs text-white/35 mt-0.5">
                    {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up'}
                  </p>
                </div>
                <button
                  onClick={markAllRead}
                  className="text-xs text-brand-400 hover:text-brand-300 transition-colors"
                >
                  Mark read
                </button>
              </div>
              <div className="divide-y divide-white/[0.05]">
                {notifications.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => {
                        const next = Array.from(new Set([...readIds, item.id]))
                        setReadIds(next)
                        window.localStorage.setItem('socialgrow:read-notifications', JSON.stringify(next))
                        setOpen(false)
                      }}
                      className="flex gap-3 p-4 hover:bg-white/[0.04] transition-colors"
                    >
                      <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.color}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-white">{item.title}</span>
                        <span className="mt-1 block text-xs leading-5 text-white/45">{item.body}</span>
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-600 to-accent-500 flex items-center justify-center text-xs font-semibold text-white shrink-0">
          {profile?.full_name?.[0]?.toUpperCase() || profile?.email?.[0]?.toUpperCase() || '?'}
        </div>
      </div>
    </header>
  )
}
