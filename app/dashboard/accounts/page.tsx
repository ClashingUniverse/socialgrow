import { createClient } from '@/lib/supabase/server'
import { Instagram, Plus, CheckCircle, Trash2 } from 'lucide-react'
import PlanGate from '@/components/dashboard/PlanGate'
import { getDashboardProfile } from '@/lib/dashboard-data'
import { getPlanAccess } from '@/lib/plan-access'

export default async function AccountsPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const profile = await getDashboardProfile()
  const access = getPlanAccess(profile)

  const { data: accounts } = await supabase
    .from('connected_accounts')
    .select('*')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: false })

  return (
    <PlanGate
      feature="accounts"
      profile={profile}
      title="Connected accounts"
      description="Manage your Instagram accounts."
    >
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Connected accounts</h1>
          <p className="text-white/40 text-sm mt-1">
            Manage your Instagram accounts
            {access ? ` - ${access.accountLimit === 'unlimited' ? 'unlimited' : access.accountLimit} allowed on your plan.` : '.'}
          </p>
        </div>

        <div className="glass-brand rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center shrink-0">
            <Instagram className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-white mb-0.5">Connect Instagram account</h2>
            <p className="text-sm text-white/40">Authorize SocialGrow via Instagram's official OAuth - we never see your password.</p>
          </div>
          <button className="shrink-0 flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors">
            <Plus className="w-4 h-4" />
            Connect
          </button>
        </div>

        {accounts && accounts.length > 0 ? (
          <div className="glass rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.06]">
              <span className="text-sm font-medium text-white">{accounts.length} account{accounts.length !== 1 ? 's' : ''} connected</span>
            </div>
            <div className="divide-y divide-white/[0.05]">
              {accounts.map((account) => (
                <div key={account.id} className="flex items-center gap-4 px-5 py-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold text-white shrink-0">
                    {account.username[0].toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white">@{account.username}</span>
                      {account.is_active && <CheckCircle className="w-3.5 h-3.5 text-green-400" />}
                    </div>
                    <span className="text-xs text-white/35">
                      {account.followers_count.toLocaleString()} followers - {account.following_count.toLocaleString()} following
                    </span>
                  </div>
                  <div className={`text-xs px-2.5 py-1 rounded-full ${account.is_active ? 'bg-green-400/10 text-green-400' : 'bg-white/[0.05] text-white/30'}`}>
                    {account.is_active ? 'Active' : 'Paused'}
                  </div>
                  <button className="text-white/20 hover:text-red-400 transition-colors p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="glass rounded-2xl p-12 text-center">
            <Instagram className="w-10 h-10 text-white/15 mx-auto mb-4" />
            <p className="text-white/40 text-sm">No accounts connected yet</p>
            <p className="text-white/25 text-xs mt-1">Connect your first Instagram account to start growing</p>
          </div>
        )}
      </div>
    </PlanGate>
  )
}
