import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { stripe } from '@/lib/stripe'
import { getTierFromPriceId } from '@/lib/stripe-sync'
import { getURL } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // If not logged in, redirect to signup
    if (!user) {
      return NextResponse.json({ redirect: '/auth/signup' })
    }

    const { priceId } = await request.json()

    if (!priceId) {
      return NextResponse.json({ error: 'Price ID is required' }, { status: 400 })
    }

    const tier = getTierFromPriceId(priceId)

    if (!tier) {
      return NextResponse.json({ error: 'Unknown Stripe price ID' }, { status: 400 })
    }

    // Get or create Stripe customer
    const { data: profile } = await supabase
      .from('profiles')
      .select('stripe_customer_id, email, full_name')
      .eq('id', user.id)
      .maybeSingle()

    let customerId = profile?.stripe_customer_id

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: profile?.email || user.email!,
        name: profile?.full_name || undefined,
        metadata: { supabase_user_id: user.id },
      })
      customerId = customer.id

      // Save customer ID to profile
      await supabase.from('profiles').upsert({
        id: user.id,
        email: profile?.email || user.email!,
        full_name: profile?.full_name || user.user_metadata?.full_name || null,
        avatar_url: user.user_metadata?.avatar_url || null,
        stripe_customer_id: customerId,
      }, { onConflict: 'id' })
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: 'subscription',
      allow_promotion_codes: true,
      metadata: { supabase_user_id: user.id, tier },
      subscription_data: {
        trial_period_days: 14,
        metadata: { supabase_user_id: user.id, tier },
      },
      success_url: `${getURL()}api/stripe/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${getURL()}#pricing`,
    })

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error('Checkout error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
