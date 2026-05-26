import { PLANS } from '@/lib/plans'
import type { Profile, SubscriptionTier } from '@/types'

export type PlanFeatureKey =
  | 'analytics'
  | 'automation'
  | 'targeting'
  | 'accounts'
  | 'messages'
  | 'white_label'

type PlanAccess = {
  accountLimit: number | 'unlimited'
  actionLimit: number | 'unlimited'
  features: PlanFeatureKey[]
}

export const PLAN_ACCESS: Record<Exclude<SubscriptionTier, null>, PlanAccess> = {
  starter: {
    accountLimit: 1,
    actionLimit: 500,
    features: ['analytics', 'automation', 'accounts'],
  },
  pro: {
    accountLimit: 5,
    actionLimit: 'unlimited',
    features: ['analytics', 'automation', 'targeting', 'accounts', 'messages'],
  },
  agency: {
    accountLimit: 'unlimited',
    actionLimit: 'unlimited',
    features: ['analytics', 'automation', 'targeting', 'accounts', 'messages', 'white_label'],
  },
}

export function isSubscribed(profile: Pick<Profile, 'subscription_status' | 'subscription_tier'> | null) {
  return Boolean(
    profile?.subscription_tier &&
    (profile.subscription_status === 'active' || profile.subscription_status === 'trialing')
  )
}

export function canUseFeature(
  profile: Pick<Profile, 'subscription_status' | 'subscription_tier'> | null,
  feature: PlanFeatureKey
) {
  if (!isSubscribed(profile) || !profile?.subscription_tier) return false
  return PLAN_ACCESS[profile.subscription_tier].features.includes(feature)
}

export function getPlan(profile: Pick<Profile, 'subscription_tier'> | null) {
  return PLANS.find((plan) => plan.id === profile?.subscription_tier) ?? null
}

export function getPlanAccess(profile: Pick<Profile, 'subscription_tier'> | null) {
  return profile?.subscription_tier ? PLAN_ACCESS[profile.subscription_tier] : null
}
