import PlanGate from '@/components/dashboard/PlanGate'
import TargetingPanel from '@/components/dashboard/TargetingPanel'
import { getDashboardProfile } from '@/lib/dashboard-data'

export default async function TargetingPage() {
  const profile = await getDashboardProfile()

  return (
    <PlanGate
      feature="targeting"
      profile={profile}
      title="Targeting"
      description="Define your ideal audience for precise growth."
    >
      <TargetingPanel />
    </PlanGate>
  )
}
