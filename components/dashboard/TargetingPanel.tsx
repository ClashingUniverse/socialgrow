'use client'

import { useState } from 'react'
import { X, Plus } from 'lucide-react'

export default function TargetingPanel() {
  const [hashtags, setHashtags] = useState(['fitness', 'healthylifestyle', 'workout', 'gym'])
  const [competitors, setCompetitors] = useState(['@nike', '@gymshark', '@underarmour'])
  const [newHashtag, setNewHashtag] = useState('')
  const [newCompetitor, setNewCompetitor] = useState('')

  const addHashtag = () => {
    const tag = newHashtag.replace('#', '').trim()
    if (tag && !hashtags.includes(tag)) {
      setHashtags([...hashtags, tag])
      setNewHashtag('')
    }
  }

  const addCompetitor = () => {
    const handle = newCompetitor.startsWith('@') ? newCompetitor.trim() : `@${newCompetitor.trim()}`
    if (handle !== '@' && !competitors.includes(handle)) {
      setCompetitors([...competitors, handle])
      setNewCompetitor('')
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Targeting</h1>
        <p className="text-white/40 text-sm mt-1">Define your ideal audience for precise growth.</p>
      </div>

      <div className="glass rounded-2xl p-6">
        <h2 className="font-semibold text-white mb-1">Target hashtags</h2>
        <p className="text-xs text-white/35 mb-4">SocialGrow will engage with users who post with these hashtags.</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {hashtags.map((tag) => (
            <span key={tag} className="flex items-center gap-1.5 bg-brand-600/10 border border-brand-600/25 text-brand-400 text-sm px-3 py-1 rounded-full">
              #{tag}
              <button onClick={() => setHashtags(hashtags.filter((item) => item !== tag))} className="text-brand-400/60 hover:text-brand-300 transition-colors">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            value={newHashtag}
            onChange={(event) => setNewHashtag(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && addHashtag()}
            placeholder="Add hashtag (e.g. photography)"
            className="flex-1 bg-white/[0.04] border border-white/[0.08] focus:border-brand-600/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none transition-colors"
          />
          <button onClick={addHashtag} className="bg-brand-600/15 hover:bg-brand-600/25 text-brand-400 px-4 py-2.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-1.5">
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>

      <div className="glass rounded-2xl p-6">
        <h2 className="font-semibold text-white mb-1">Competitor accounts</h2>
        <p className="text-xs text-white/35 mb-4">Engage with followers of these competitor accounts - your best-fit audience.</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {competitors.map((handle) => (
            <span key={handle} className="flex items-center gap-1.5 bg-purple-600/10 border border-purple-600/25 text-purple-400 text-sm px-3 py-1 rounded-full">
              {handle}
              <button onClick={() => setCompetitors(competitors.filter((item) => item !== handle))} className="text-purple-400/60 hover:text-purple-300 transition-colors">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            value={newCompetitor}
            onChange={(event) => setNewCompetitor(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && addCompetitor()}
            placeholder="Add competitor handle (e.g. @nike)"
            className="flex-1 bg-white/[0.04] border border-white/[0.08] focus:border-brand-600/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none transition-colors"
          />
          <button onClick={addCompetitor} className="bg-purple-600/15 hover:bg-purple-600/25 text-purple-400 px-4 py-2.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-1.5">
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>

      <div className="glass rounded-2xl p-6">
        <h2 className="font-semibold text-white mb-1">Location targeting</h2>
        <p className="text-xs text-white/35 mb-4">Optionally target users from specific cities or countries.</p>
        <input
          placeholder="e.g. New York, London, Mumbai"
          defaultValue="United States, United Kingdom"
          className="w-full bg-white/[0.04] border border-white/[0.08] focus:border-brand-600/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="glass rounded-2xl p-6">
          <h2 className="font-semibold text-white mb-4">Gender</h2>
          <div className="space-y-2">
            {['All genders', 'Male', 'Female'].map((gender) => (
              <label key={gender} className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="gender" defaultChecked={gender === 'All genders'} className="accent-brand-500" />
                <span className="text-sm text-white/60">{gender}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h2 className="font-semibold text-white mb-4">Language</h2>
          <select className="w-full bg-white/[0.04] border border-white/10 focus:border-brand-600/50 rounded-xl px-3 py-2.5 text-sm text-white/70 outline-none transition-colors">
            <option value="any">Any language</option>
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="pt">Portuguese</option>
            <option value="hi">Hindi</option>
          </select>
        </div>
      </div>

      <button className="w-full bg-brand-600 hover:bg-brand-500 text-white py-3 rounded-xl font-medium text-sm transition-colors">
        Save targeting settings
      </button>
    </div>
  )
}
