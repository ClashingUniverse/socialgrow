'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard, BarChart3, Settings, Zap,
  Users, MessageSquare, Target, ChevronRight, LogOut
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import type { Profile } from '@/types'

const navItems = [
  { label: 'Overview',    href: '/dashboard',             icon: LayoutDashboard },
  { label: 'Analytics',   href: '/dashboard/analytics',   icon: BarChart3 },
  { label: 'Automation',  href: '/dashboard/automation',  icon: Zap },
  { label: 'Targeting',   href: '/dashboard/targeting',   icon: Target },
  { label: 'Accounts',    href: '/dashboard/accounts',    icon: Users },
  { label: 'Messages',    href: '/dashboard/messages',    icon: MessageSquare },
]

const bottomItems = [
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
]

const tierColors: Record<string, string> = {
  starter: 'text-blue-400 bg-blue-400/10',
  pro:     'text-purple-400 bg-purple-400/10',
  agency:  'text-amber-400 bg-amber-400/10',
}

export default function DashboardSidebar({ profile }: { profile: Profile | null }) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <>
    <aside className="hidden lg:flex w-56 shrink-0 h-screen sticky top-0 flex-col border-r border-white/[0.06] bg-[#0a0f1a]">
      {/* Logo */}
      <div className="p-4 border-b border-white/[0.06]">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white" fill="white" />
          </div>
          <span className="font-semibold text-white text-sm">SocialGrow</span>
        </Link>
      </div>

      {/* Plan badge */}
      {profile?.subscription_tier && (
        <div className="px-3 pt-3">
          <div className={cn('flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium', tierColors[profile.subscription_tier])}>
            <span className="capitalize">{profile.subscription_tier} plan</span>
            <Link href="/dashboard/settings" className="opacity-60 hover:opacity-100">
              <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      )}

      {/* Nav items */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] text-white/25 uppercase tracking-widest px-3 pt-2 pb-1">Main</p>
        {navItems.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors',
                active
                  ? 'bg-brand-600/15 text-brand-400'
                  : 'text-white/45 hover:text-white/80 hover:bg-white/[0.04]'
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom items */}
      <div className="p-3 border-t border-white/[0.06] space-y-0.5">
        {bottomItems.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors',
                active
                  ? 'bg-brand-600/15 text-brand-400'
                  : 'text-white/45 hover:text-white/80 hover:bg-white/[0.04]'
              )}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </Link>
          )
        })}

        {/* User info + logout */}
        <div className="flex items-center gap-2.5 px-3 py-2 mt-1">
          <div className="w-6 h-6 rounded-full bg-brand-600/30 flex items-center justify-center text-[10px] font-semibold text-brand-400 shrink-0">
            {profile?.full_name?.[0]?.toUpperCase() || profile?.email?.[0]?.toUpperCase() || '?'}
          </div>
          <span className="text-xs text-white/40 truncate flex-1">
            {profile?.full_name || profile?.email || 'Account'}
          </span>
          <button
            onClick={handleLogout}
            title="Log out"
            className="text-white/25 hover:text-white/60 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>

    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-white/[0.08] bg-[#0a0f1a]/95 backdrop-blur-xl">
      <div className="grid grid-cols-6 px-2 py-2">
        {[...navItems.slice(0, 5), bottomItems[0]].map((item) => {
          const Icon = item.icon
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 rounded-lg px-1 py-2 text-[10px] transition-colors',
                active ? 'text-brand-400 bg-brand-600/10' : 'text-white/40'
              )}
            >
              <Icon className="w-4 h-4" />
              <span className="truncate">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
    </>
  )
}
