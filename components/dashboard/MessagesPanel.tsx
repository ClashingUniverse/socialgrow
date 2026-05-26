'use client'

import { useState } from 'react'
import { Plus, Send, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const templates = [
  {
    id: 1,
    name: 'Welcome message',
    trigger: 'New follower',
    message: 'Hey {{username}}! Thanks so much for following. I post daily about fitness and wellness. Would love to connect - feel free to DM me anytime!',
    active: true,
    sent: 284,
  },
  {
    id: 2,
    name: 'Promo campaign',
    trigger: 'After 3 days',
    message: "Hey {{username}}! Just wanted to share something special - I'm running a limited offer this week. Check my bio for the link!",
    active: false,
    sent: 0,
  },
]

export default function MessagesPanel() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Auto DMs</h1>
          <p className="text-white/40 text-sm mt-1">Send automated direct messages to new followers.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shrink-0">
          <Plus className="w-4 h-4" /> New campaign
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-3">
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => setSelected(selected === template.id ? null : template.id)}
              className={cn(
                'glass rounded-xl p-4 cursor-pointer transition-all border text-left w-full',
                selected === template.id ? 'border-brand-600/40' : 'border-transparent hover:border-white/[0.08]'
              )}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <p className="text-sm font-medium text-white">{template.name}</p>
                  <p className="text-xs text-white/35 mt-0.5">Trigger: {template.trigger}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className={cn('text-xs px-2 py-0.5 rounded-full', template.active ? 'bg-green-400/10 text-green-400' : 'bg-white/[0.05] text-white/30')}>
                    {template.active ? 'Active' : 'Paused'}
                  </div>
                  <span className="text-white/15 hover:text-red-400 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
              <p className="text-xs text-white/40 line-clamp-2">{template.message}</p>
              <p className="text-xs text-white/25 mt-2">{template.sent} messages sent</p>
            </button>
          ))}
        </div>

        <div className="glass rounded-xl p-5">
          <h3 className="font-medium text-white text-sm mb-4">Message preview</h3>
          {selected ? (
            <div className="space-y-4">
              <textarea
                defaultValue={templates.find((template) => template.id === selected)?.message}
                rows={6}
                className="w-full bg-white/[0.04] border border-white/[0.08] focus:border-brand-600/50 rounded-xl px-4 py-3 text-sm text-white/70 outline-none transition-colors resize-none"
              />
              <p className="text-xs text-white/30">Use <code className="text-brand-400">{'{{username}}'}</code> to personalize with the recipient's handle.</p>
              <button className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white py-2.5 rounded-xl text-sm font-medium transition-colors">
                <Send className="w-4 h-4" /> Save campaign
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-40 text-center">
              <p className="text-sm text-white/25">Select a campaign to preview and edit</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
