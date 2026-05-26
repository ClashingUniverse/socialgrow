// ─── Database Types ─────────────────────────────────────────

export type Profile = {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  stripe_customer_id: string | null
  subscription_status: SubscriptionStatus
  subscription_tier: SubscriptionTier
  created_at: string
  updated_at: string
}

export type Subscription = {
  id: string
  user_id: string
  stripe_subscription_id: string
  stripe_price_id: string
  status: SubscriptionStatus
  tier: SubscriptionTier
  billing_cycle: 'monthly' | 'yearly'
  current_period_start: string
  current_period_end: string
  cancel_at_period_end: boolean
  created_at: string
}

export type SubscriptionStatus =
  | 'active'
  | 'trialing'
  | 'past_due'
  | 'canceled'
  | 'unpaid'
  | 'incomplete'
  | null

export type SubscriptionTier = 'starter' | 'pro' | 'agency' | null

// ─── Plan Types ──────────────────────────────────────────────

export type PlanFeature = {
  text: string
  included: boolean
}

export type Plan = {
  id: SubscriptionTier
  name: string
  description: string
  monthlyPrice: number
  yearlyPrice: number
  monthlyPriceId: string
  yearlyPriceId: string
  features: PlanFeature[]
  highlighted: boolean
  badge?: string
}

// ─── API Response Types ──────────────────────────────────────

export type ApiResponse<T = void> =
  | { success: true; data: T }
  | { success: false; error: string }
