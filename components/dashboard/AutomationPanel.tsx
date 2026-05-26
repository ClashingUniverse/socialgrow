'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Zap, MessageSquare, UserPlus, Heart, Play, Pause, Info } from 'lucide-react'

type Toggle = { label: string; desc: string; key: string; icon: React.ElementType; color: string }

const automations: Toggle[] = [
  {
    key: 'auto_follow',
    label: 'Auto Follow',
    desc: 'Automatically follow users who match your targeting criteria.',
    icon: UserPlus,
    color: 'text-brand-400',
  },
  {
    key: 'auto_unfollow',
    label: 'Auto Unfollow',
    desc: "Unfollow users who haven't followed you back after 72 hours.",
    icon: UserPlus,
    color: 'text-red-400',
  },
  {
    key: 'auto_like',
    label: 'Auto Like',
    desc: 'Like posts from your target audience to increase visibility.',
    icon: Heart,
    color: 'text-pink-400',
  },
  {
    key: 'auto_comment',
    label: 'AI Auto Comment',
    desc: 'Post contextually relevant AI-generated comments on targeted posts.',
    icon: MessageSquare,
    color: 'text-green-400',
  },
]

const speeds = [
  { id: 'slow', label: 'Slow', desc: 'Safest - about 200 actions/day' },
  { id: 'medium', label: 'Medium', desc: 'Balanced - about 500 actions/day' },
  { id: 'fast', label: 'Fast', desc: 'Aggressive - about 1,000 actions/day' },
]

export default function AutomationPanel() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    auto_follow: true,
    auto_unfollow: true,
    auto_like: false,
    auto_comment: true,
  })
  const [running, setRunning] = useState(true)
  const [speed, setSpeed] = useState('medium')
  const [commentTone, setCommentTone] = useState('friendly')

  const toggle = (key: string) => setEnabled((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Automation</h1>
          <p className="text-white/40 text-sm mt-1">Control how SocialGrow grows your account.</p>
        </div>

        <button
          onClick={() => setRunning(!running)}
          className={cn(
            'flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all shrink-0',
            running
              ? 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/15'
              : 'bg-green-500/10 text-green-400 border border-green-500/20 hover:bg-green-500/15'
          )}
        >
          {running
            ? <><Pause className="w-4 h-4" /> Pause all</>
            : <><Play className="w-4 h-4" /> Resume all</>
          }
        </button>
      </div>

      <div className={cn(
        'flex items-center gap-3 px-4 py-3 rounded-xl text-sm border',
        running
          ? 'bg-green-500/5 border-green-500/15 text-green-400'
          : 'bg-white/[0.03] border-white/10 text-white/40'
      )}>
        <span className={cn('w-2 h-2 rounded-full shrink-0', running ? 'bg-green-400 animate-pulse-slow' : 'bg-white/20')} />
        {running ? 'Automation is active and running' : 'All automation is paused'}
        <span className="ml-auto text-xs opacity-60">
          {running ? '842 actions taken today' : '-'}
        </span>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/[0.06]">
          <h2 className="font-semibold text-white text-sm">Automation modules</h2>
        </div>
        <div className="divide-y divide-white/[0.05]">
          {automations.map((item) => {
            const Icon = item.icon
            const isOn = enabled[item.key]
            return (
              <div key={item.key} className="flex items-center gap-4 px-5 py-4">
                <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center shrink-0', isOn ? 'bg-white/[0.06]' : 'bg-white/[0.03]')}>
                  <Icon className={cn('w-4 h-4', isOn ? item.color : 'text-white/20')} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn('text-sm font-medium', isOn ? 'text-white' : 'text-white/40')}>{item.label}</p>
                  <p className="text-xs text-white/30 mt-0.5 truncate">{item.desc}</p>
                </div>
                <button
                  onClick={() => toggle(item.key)}
                  className={cn(
                    'relative h-[22px] w-10 rounded-full transition-colors shrink-0',
                    isOn ? 'bg-brand-600' : 'bg-white/10'
                  )}
                  aria-pressed={isOn}
                >
                  <span className={cn(
                    'absolute left-0.5 top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow transition-transform',
                    isOn ? 'translate-x-[18px]' : 'translate-x-0'
                  )} />
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <div className="glass rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="font-semibold text-white text-sm">Action speed</h2>
          <Info className="w-3.5 h-3.5 text-white/25" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {speeds.map((s) => (
            <button
              key={s.id}
              onClick={() => setSpeed(s.id)}
              className={cn(
                'p-3 rounded-xl border text-left transition-all',
                speed === s.id
                  ? 'border-brand-600/50 bg-brand-600/10'
                  : 'border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05]'
              )}
            >
              <p className={cn('text-sm font-medium mb-0.5', speed === s.id ? 'text-brand-400' : 'text-white/70')}>{s.label}</p>
              <p className="text-xs text-white/30">{s.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="glass rounded-2xl p-5">
        <h2 className="font-semibold text-white text-sm mb-4">AI comment tone</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {['friendly', 'professional', 'casual', 'enthusiastic'].map((tone) => (
            <button
              key={tone}
              onClick={() => setCommentTone(tone)}
              className={cn(
                'py-2 rounded-lg text-sm capitalize transition-all border',
                commentTone === tone
                  ? 'border-brand-600/50 bg-brand-600/10 text-brand-400'
                  : 'border-white/[0.07] text-white/40 hover:text-white/60 hover:bg-white/[0.04]'
              )}
            >
              {tone}
            </button>
          ))}
        </div>
      </div>

      <div className="glass rounded-2xl p-5">
        <h2 className="font-semibold text-white text-sm mb-1">Active hours</h2>
        <p className="text-xs text-white/35 mb-4">SocialGrow will only run automation during these hours.</p>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-white/40">From</label>
            <input
              type="time"
              defaultValue="08:00"
              className="bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-brand-600/50"
            />
          </div>
          <span className="hidden sm:block text-white/20 mt-5">-</span>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-white/40">To</label>
            <input
              type="time"
              defaultValue="23:00"
              className="bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-brand-600/50"
            />
          </div>
        </div>
      </div>

      <button className="w-full bg-brand-600 hover:bg-brand-500 text-white py-3 rounded-xl font-medium text-sm transition-colors">
        Save automation settings
      </button>
    </div>
  )
}
