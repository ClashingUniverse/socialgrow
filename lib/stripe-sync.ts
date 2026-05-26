import type Stripe from 'stripe'
import { stripe } from '@/lib/stripe'
import { createAdminClient } from '@/lib/supabase/server'

export function getTierFromPriceId(priceId: string): 'starter' | 'pro' | 'agency' | null {
  const map: Record<string, 'starter' | 'pro' | 'agency'> = {
    [process.env.NEXT_PUBLIC_STRIPE_PRICE_STARTER_MONTHLY!]: 'starter',
    [process.env.NEXT_PUBLIC_STRIPE_PRICE_STARTER_YEARLY!]: 'starter',
    [process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO_MONTHLY!]: 'pro',
    [process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO_YEARLY!]: 'pro',
    [process.env.NEXT_PUBLIC_STRIPE_PRICE_AGENCY_MONTHLY!]: 'agency',
    [process.env.NEXT_PUBLIC_STRIPE_PRICE_AGENCY_YEARLY!]: 'agency',
  }

  return map[priceId] || null
}

export async function syncSubscription(subscription: Stripe.Subscription) {
  const userId = subscription.metadata.supabase_user_id
  if (!userId) return null

  const item = subscription.items.data[0]
  const priceId = item?.price.id
  if (!priceId) return null

  const tier = getTierFromPriceId(priceId) ?? (
    subscription.metadata.tier === 'starter' ||
    subscription.metadata.tier === 'pro' ||
    subscription.metadata.tier === 'agency'
      ? subscription.metadata.tier
      : null
  )
  if (!tier) {
    throw new Error(`No plan tier configured for Stripe price ${priceId}`)
  }
  const supabase = createAdminClient()
  const { data: authUser, error: authUserError } = await supabase.auth.admin.getUserById(userId)
  if (authUserError) throw authUserError
  const user = authUser.user

  const { error: subscriptionError } = await supabase.from('subscriptions').upsert({
    user_id: userId,
    stripe_subscription_id: subscription.id,
    stripe_price_id: priceId,
    status: subscription.status,
    tier,
    billing_cycle: item.price.recurring?.interval === 'year' ? 'yearly' : 'monthly',
    current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
    current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
    cancel_at_period_end: subscription.cancel_at_period_end,
  }, { onConflict: 'stripe_subscription_id' })
  if (subscriptionError) throw subscriptionError

  const { error: profileError } = await supabase.from('profiles').upsert({
    id: userId,
    email: user?.email ?? '',
    full_name: user?.user_metadata?.full_name ?? null,
    avatar_url: user?.user_metadata?.avatar_url ?? null,
    stripe_customer_id: typeof subscription.customer === 'string' ? subscription.customer : subscription.customer.id,
    subscription_status: subscription.status as any,
    subscription_tier: tier,
  }, { onConflict: 'id' })
  if (profileError) throw profileError

  return { userId, tier, status: subscription.status }
}

export async function syncCheckoutSession(sessionId: string, userId: string) {
  const session = await stripe.checkout.sessions.retrieve(sessionId, {
    expand: ['subscription'],
  })

  const metadataUserId = session.metadata?.supabase_user_id

  if (metadataUserId && metadataUserId !== userId) {
    throw new Error('Checkout session does not belong to the current user')
  }

  if (!session.subscription || typeof session.subscription === 'string') {
    throw new Error('Checkout session has no subscription to sync')
  }

  return syncSubscription(session.subscription)
}
