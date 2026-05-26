import PlanGate from '@/components/dashboard/PlanGate'
import MessagesPanel from '@/components/dashboard/MessagesPanel'
import { getDashboardProfile } from '@/lib/dashboard-data'

export default async function MessagesPage() {
  const profile = await getDashboardProfile()

  return (
    <PlanGate
      feature="messages"
      profile={profile}
      title="Auto DMs"
      description="Send automated direct messages to new followers."
    >
      <MessagesPanel />
    </PlanGate>
  )
}
