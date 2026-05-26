import PlanGate from '@/components/dashboard/PlanGate'
import AutomationPanel from '@/components/dashboard/AutomationPanel'
import { getDashboardProfile } from '@/lib/dashboard-data'

export default async function AutomationPage() {
  const profile = await getDashboardProfile()

  return (
    <PlanGate
      feature="automation"
      profile={profile}
      title="Automation"
      description="Control how SocialGrow grows your account."
    >
      <AutomationPanel />
    </PlanGate>
  )
}
