import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import DashboardSidebar from '@/components/dashboard/Sidebar'
import DashboardTopbar from '@/components/dashboard/Topbar'
import type { Profile } from '@/types'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle()

  const displayProfile: Profile = profile ?? {
    id: user.id,
    email: user.email ?? '',
    full_name: user.user_metadata?.full_name ?? null,
    avatar_url: user.user_metadata?.avatar_url ?? null,
    stripe_customer_id: null,
    subscription_status: null,
    subscription_tier: null,
    created_at: user.created_at,
    updated_at: user.updated_at ?? user.created_at,
  }

  return (
    <div className="min-h-screen bg-[#080c14] flex">
      <DashboardSidebar profile={displayProfile} />
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardTopbar profile={displayProfile} />
        <main className="flex-1 p-4 sm:p-6 pb-24 lg:pb-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
