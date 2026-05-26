'use client'

import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Loader2, ExternalLink, AlertTriangle, CheckCircle2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { PLANS } from '@/lib/plans'
import type { Profile, SubscriptionTier } from '@/types'

export default function SettingsPage() {
  const [billingLoading, setBillingLoading] = useState(false)
  const [checkoutLoading, setCheckoutLoading] = useState<SubscriptionTier>(null)
  const [saving, setSaving] = useState(false)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [profileLoading, setProfileLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  const currentPlan = useMemo(
    () => PLANS.find((plan) => plan.id === profile?.subscription_tier) ?? null,
    [profile?.subscription_tier]
  )

  useEffect(() => {
    let active = true

    async function loadProfile() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        setProfileLoading(false)
        return
      }

      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle()

      if (active) {
        setProfile(data)
        setProfileLoading(false)
      }
    }

    loadProfile()

    return () => {
      active = false
    }
  }, [supabase])

  const openBillingPortal = async () => {
    setBillingLoading(true)
    try {
      const res = await fetch('/api/stripe/portal', { method: 'POST' })
      const data = await res.json()
      if (data.url) window.location.href = data.url
      else toast.error(data.error || 'Could not open billing portal')
    } catch {
      toast.error('Something went wrong')
    } finally {
      setBillingLoading(false)
    }
  }

  const startCheckout = async (planId: SubscriptionTier) => {
    const plan = PLANS.find((item) => item.id === planId)
    if (!plan || !plan.id) return

    setCheckoutLoading(plan.id)
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId: plan.monthlyPriceId }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url
      else if (data.redirect) window.location.href = data.redirect
      else toast.error(data.error || 'Could not start checkout')
    } catch {
      toast.error('Failed to start checkout')
    } finally {
      setCheckoutLoading(null)
    }
  }

  const handleSaveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    const form = new FormData(event.currentTarget)
    const { error } = await supabase.auth.updateUser({
      data: { full_name: form.get('name') as string },
    })
    if (error) toast.error(error.message)
    else {
      toast.success('Profile updated')
      router.refresh()
    }
    setSaving(false)
  }

  const handlePasswordChange = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    const form = new FormData(event.currentTarget)
    const newPass = form.get('new_password') as string
    const confirm = form.get('confirm_password') as string

    if (newPass !== confirm) {
      toast.error('Passwords do not match')
      setSaving(false)
      return
    }
    const { error } = await supabase.auth.updateUser({ password: newPass })
    if (error) toast.error(error.message)
    else toast.success('Password updated successfully')
    setSaving(false)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-white/40 text-sm mt-1">Manage your account and billing preferences.</p>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.06]">
          <h2 className="font-semibold text-white text-sm">Current plan</h2>
        </div>
        <div className="p-6">
          {profileLoading ? (
            <div className="flex items-center gap-2 text-sm text-white/40">
              <Loader2 className="w-4 h-4 animate-spin" />
              Loading billing details
            </div>
          ) : currentPlan ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-brand-600/25 bg-brand-600/10 p-4">
              <div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <p className="text-sm font-semibold text-white">{currentPlan.name} plan</p>
                </div>
                <p className="text-xs text-white/45 mt-1">
                  Status: {profile?.subscription_status || 'unknown'} - ${currentPlan.monthlyPrice}/mo
                </p>
              </div>
              <button
                onClick={openBillingPortal}
                disabled={billingLoading}
                className="flex items-center justify-center gap-2 bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white px-4 py-2 rounded-lg text-sm transition-colors"
              >
                {billingLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <><ExternalLink className="w-3.5 h-3.5" /> Billing portal</>}
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
              <p className="text-sm font-medium text-white">No active plan</p>
              <p className="text-xs text-white/40 mt-1">Choose a plan below to unlock SocialGrow features.</p>
            </div>
          )}
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.06]">
          <h2 className="font-semibold text-white text-sm">Profile</h2>
        </div>
        <form onSubmit={handleSaveProfile} className="p-6 space-y-4">
          <div>
            <label className="block text-sm text-white/50 mb-1.5">Full name</label>
            <input
              name="name"
              type="text"
              defaultValue={profile?.full_name ?? ''}
              placeholder="Your name"
              className="w-full bg-white/[0.04] border border-white/[0.08] focus:border-brand-600/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-white/50 mb-1.5">Email address</label>
            <input
              type="email"
              disabled
              value={profile?.email ?? ''}
              className="w-full bg-white/[0.02] border border-white/[0.05] rounded-xl px-4 py-2.5 text-sm text-white/30 cursor-not-allowed"
            />
            <p className="text-xs text-white/25 mt-1">Email cannot be changed.</p>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Save profile
          </button>
        </form>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.06]">
          <h2 className="font-semibold text-white text-sm">Change password</h2>
        </div>
        <form onSubmit={handlePasswordChange} className="p-6 space-y-4">
          {['new_password', 'confirm_password'].map((name) => (
            <div key={name}>
              <label className="block text-sm text-white/50 mb-1.5">
                {name === 'new_password' ? 'New password' : 'Confirm new password'}
              </label>
              <input
                name={name}
                type="password"
                required
                minLength={8}
                placeholder="Minimum 8 characters"
                className="w-full bg-white/[0.04] border border-white/[0.08] focus:border-brand-600/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none transition-colors"
              />
            </div>
          ))}
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Update password
          </button>
        </form>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.06]">
          <h2 className="font-semibold text-white text-sm">Plans</h2>
        </div>
        <div className="p-6 space-y-2">
          {PLANS.map((plan) => {
            const isCurrent = plan.id === profile?.subscription_tier
            return (
              <div key={plan.id} className="flex items-center justify-between gap-4 p-3 rounded-xl border border-white/[0.06] hover:border-white/[0.1] transition-colors">
                <div>
                  <span className="text-sm font-medium text-white">{plan.name}</span>
                  <span className="text-xs text-white/35 ml-2">${plan.monthlyPrice}/mo</span>
                </div>
                <button
                  onClick={() => startCheckout(plan.id)}
                  disabled={isCurrent || checkoutLoading === plan.id}
                  className="min-w-24 text-xs text-brand-400 hover:text-brand-300 disabled:text-white/30 disabled:cursor-not-allowed transition-colors"
                >
                  {checkoutLoading === plan.id ? 'Loading...' : isCurrent ? 'Current' : 'Select'}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden border border-red-500/10">
        <div className="px-6 py-4 border-b border-red-500/10 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-red-400" />
          <h2 className="font-semibold text-red-400 text-sm">Danger zone</h2>
        </div>
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-white">Delete account</p>
            <p className="text-xs text-white/35 mt-0.5">Permanently delete your account and all data. This cannot be undone.</p>
          </div>
          <button className="text-sm text-red-400 border border-red-500/20 hover:bg-red-500/10 px-4 py-2 rounded-lg transition-colors">
            Delete account
          </button>
        </div>
      </div>
    </div>
  )
}
