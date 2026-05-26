import { createClient } from '@/lib/supabase/server'
import { syncCheckoutSession } from '@/lib/stripe-sync'
import { TrendingUp, Users, Heart, Eye, Zap, ArrowUpRight } from 'lucide-react'

const stats = [
  { label: 'New followers', value: '+284', change: '+12.4%', icon: Users, positive: true },
  { label: 'Engagement rate', value: '8.7%', change: '+0.8%', icon: Heart, positive: true },
  { label: 'Reach', value: '48.2K', change: '+28%', icon: Eye, positive: true },
  { label: 'Actions today', value: '842', change: '/ 1,000', icon: Zap, positive: true },
]

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message
  if (error && typeof error === 'object' && 'message' in error) {
    return String((error as { message: unknown }).message)
  }
  return 'sync_failed'
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams?: { checkout?: string; checkout_error?: string; session_id?: string }
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  let checkoutError = searchParams?.checkout_error

  if (user && searchParams?.session_id) {
    try {
      await syncCheckoutSession(searchParams.session_id, user.id)
    } catch (error) {
      console.error('Dashboard checkout sync error:', error)
      checkoutError = getErrorMessage(error)
    }
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, subscription_tier, subscription_status')
    .eq('id', user!.id)
    .maybeSingle()

  const { data: accounts } = await supabase
    .from('connected_accounts')
    .select('*')
    .eq('user_id', user!.id)

  const firstName = profile?.full_name?.split(' ')[0] || 'there'

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Good morning, {firstName}
        </h1>
        <p className="text-white/40 text-sm mt-1">
          Here's what's happening with your accounts today.
        </p>
      </div>

      {checkoutError && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4">
          <p className="text-sm font-medium text-red-300">Plan sync failed</p>
          <p className="text-xs text-red-200/70 mt-1">{checkoutError}</p>
        </div>
      )}

      {searchParams?.checkout === 'success' && profile?.subscription_tier && (
        <div className="rounded-xl border border-green-500/20 bg-green-500/10 p-4">
          <p className="text-sm font-medium text-green-300">Your {profile.subscription_tier} plan is active.</p>
          <p className="text-xs text-green-200/70 mt-1">Subscription status: {profile.subscription_status}</p>
        </div>
      )}

      {/* No plan warning */}
      {!profile?.subscription_tier && (
        <div className="glass-brand rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-white">Start your free trial</p>
            <p className="text-xs text-white/50 mt-0.5">Connect a plan to start growing your account</p>
          </div>
          <a
            href="/#pricing"
            className="text-sm bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-1.5"
          >
            Choose a plan <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="glass rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-white/40">{stat.label}</span>
                <div className="w-7 h-7 rounded-lg bg-brand-600/15 flex items-center justify-center">
                  <Icon className="w-3.5 h-3.5 text-brand-400" />
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className={`text-xs ${stat.positive ? 'text-green-400' : 'text-red-400'}`}>
                {stat.change}
              </div>
            </div>
          )
        })}
      </div>

      {/* Growth chart + connected accounts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-white text-sm">Follower growth</h2>
            <select className="bg-white/[0.05] border border-white/10 text-xs text-white/60 rounded-lg px-2 py-1 outline-none">
              <option>Last 30 days</option>
              <option>Last 7 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          {/* Fake chart bars */}
          <div className="flex items-end gap-1.5 h-36">
            {[40, 35, 55, 45, 70, 60, 80, 65, 85, 75, 90, 85, 95, 88, 100,
              92, 98, 88, 95, 100, 88, 96, 100, 90, 98, 92, 100, 95, 100, 98
            ].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-brand-600/40 hover:bg-brand-500/60 transition-colors cursor-pointer"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-white/25 mt-2">
            <span>Apr 1</span><span>Apr 10</span><span>Apr 20</span><span>Apr 30</span>
          </div>
        </div>

        {/* Connected accounts */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white text-sm">Connected accounts</h2>
            <button className="text-xs text-brand-400 hover:text-brand-300">+ Add</button>
          </div>

          {accounts && accounts.length > 0 ? (
            <div className="space-y-3">
              {accounts.map((acc) => (
                <div key={acc.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white">
                    {acc.username[0].toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white font-medium truncate">@{acc.username}</p>
                    <p className="text-xs text-white/40">{acc.followers_count.toLocaleString()} followers</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${acc.is_active ? 'bg-green-400' : 'bg-white/20'}`} />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-32 text-center">
              <p className="text-sm text-white/30 mb-3">No accounts connected</p>
              <button className="text-xs bg-brand-600/20 hover:bg-brand-600/30 text-brand-400 px-3 py-1.5 rounded-lg transition-colors">
                Connect Instagram
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Recent activity */}
      <div className="glass rounded-xl p-5">
        <h2 className="font-semibold text-white text-sm mb-4">Recent activity</h2>
        <div className="space-y-2">
          {[
            { action: 'Followed', target: '@minimalist.design', time: '2 min ago', type: 'follow' },
            { action: 'Commented on', target: '@fitnessjourney post', time: '5 min ago', type: 'comment' },
            { action: 'Liked', target: '@travel.lovers post', time: '8 min ago', type: 'like' },
            { action: 'Followed', target: '@foodbloggers.daily', time: '12 min ago', type: 'follow' },
            { action: 'Unfollowed', target: '@non.follower123', time: '18 min ago', type: 'unfollow' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 py-2 border-b border-white/[0.04] last:border-0">
              <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                item.type === 'follow' ? 'bg-brand-400' :
                item.type === 'like' ? 'bg-red-400' :
                item.type === 'comment' ? 'bg-green-400' : 'bg-white/20'
              }`} />
              <span className="text-sm text-white/60">
                <span className="text-white/80">{item.action}</span> {item.target}
              </span>
              <span className="ml-auto text-xs text-white/25 shrink-0">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
