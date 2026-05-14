import { stripe } from '@/lib/stripe'
import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Assinatura ausente.' }, { status: 400 })
  }

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error('[webhook] Assinatura inválida:', err)
    return NextResponse.json({ error: 'Webhook inválido.' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const inviteId = session.metadata?.invite_id
    const userId = session.metadata?.user_id

    if (!inviteId || !userId) {
      console.error('[webhook] metadata ausente:', session.metadata)
      return NextResponse.json({ error: 'Metadata ausente.' }, { status: 400 })
    }

    const supabase = await createClient()

    // Atualiza pagamento para paid
    await supabase
      .from('payments')
      .update({
        status: 'paid',
        stripe_payment_intent: session.payment_intent as string,
      })
      .eq('stripe_session_id', session.id)

    // Libera o convite como pago
    await supabase
      .from('invites')
      .update({ paid: true })
      .eq('id', inviteId)
      .eq('user_id', userId)
  }

  if (event.type === 'checkout.session.expired') {
    const session = event.data.object as Stripe.Checkout.Session
    await createClient().then((supabase) =>
      supabase
        .from('payments')
        .update({ status: 'failed' })
        .eq('stripe_session_id', session.id)
    )
  }

  return NextResponse.json({ received: true })
}
