import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { syncCheckoutSession } from '@/lib/stripe-sync'
import { getURL } from '@/lib/utils'

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message
  if (error && typeof error === 'object' && 'message' in error) {
    return String((error as { message: unknown }).message)
  }
  return 'sync_failed'
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const sessionId = searchParams.get('session_id')
  const redirectUrl = new URL(`${getURL()}dashboard`)
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!sessionId) {
    redirectUrl.searchParams.set('checkout_error', 'missing_session')
    return NextResponse.redirect(redirectUrl)
  }

  if (!user) {
    const loginUrl = new URL(`${getURL()}auth/login`)
    loginUrl.searchParams.set('redirect', `/dashboard?session_id=${encodeURIComponent(sessionId)}`)
    return NextResponse.redirect(loginUrl)
  }

  try {
    const result = await syncCheckoutSession(sessionId, user.id)
    if (result?.tier) redirectUrl.searchParams.set('checkout', 'success')
  } catch (error) {
    console.error('Checkout success sync error:', error)
    redirectUrl.searchParams.set('checkout_error', getErrorMessage(error))
  }

  return NextResponse.redirect(redirectUrl)
}
