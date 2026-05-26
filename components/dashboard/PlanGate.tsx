import Link from 'next/link'
import { LockKeyhole } from 'lucide-react'
import { canUseFeature, type PlanFeatureKey } from '@/lib/plan-access'
import type { Profile } from '@/types'

type PlanGateProps = {
  children: React.ReactNode
  feature: PlanFeatureKey
  profile: Profile | null
  title: string
  description: string
}

export default function PlanGate({ children, feature, profile, title, description }: PlanGateProps) {
  if (canUseFeature(profile, feature)) return <>{children}</>

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">{title}</h1>
        <p className="text-white/40 text-sm mt-1">{description}</p>
      </div>

      <div className="glass rounded-2xl p-8 text-center">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/15 text-brand-400">
          <LockKeyhole className="h-5 w-5" />
        </div>
        <h2 className="text-lg font-semibold text-white">Upgrade required</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-white/45">
          This area is not included in your current plan. Choose the plan that matches the workflow you want to unlock.
        </p>
        <Link
          href="/#pricing"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-500"
        >
          View plans
        </Link>
      </div>
    </div>
  )
}
