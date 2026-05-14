'use server'

import { createClient } from '@/lib/supabase/server'
import { stripe } from '@/lib/stripe'
import { redirect } from 'next/navigation'

const INVITE_PRICE_CENTS = 1590

export async function createCheckoutSession(inviteId: string) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) return { error: 'Não autorizado.' }

  // Busca o convite e valida que pertence ao usuário
  const { data: invite, error: inviteError } = await supabase
    .from('invites')
    .select('id, title, paid, user_id')
    .eq('id', inviteId)
    .eq('user_id', user.id)
    .single()

  if (inviteError || !invite) return { error: 'Convite não encontrado.' }
  if (invite.paid) return { error: 'Este convite já foi pago.' }

  const idempotencyKey = `${user.id}-${inviteId}`

  // Verifica se já existe pagamento pendente/pago
  const { data: existing } = await supabase
    .from('payments')
    .select('stripe_session_id, status')
    .eq('idempotency_key', idempotencyKey)
    .single()

  if (existing?.status === 'paid') return { error: 'Este convite já foi pago.' }

  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'brl',
          product_data: {
            name: `Convite: ${invite.title}`,
            description: 'Convite digital animado — InviteFlow',
          },
          unit_amount: INVITE_PRICE_CENTS,
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${origin}/dashboard?payment=success&invite=${inviteId}`,
    cancel_url: `${origin}/checkout?invite=${inviteId}&canceled=1`,
    metadata: {
      invite_id: inviteId,
      user_id: user.id,
    },
    client_reference_id: inviteId,
  })

  // Registra o pagamento como pending
  await supabase.from('payments').upsert(
    {
      user_id: user.id,
      invite_id: inviteId,
      amount: INVITE_PRICE_CENTS,
      status: 'pending',
      stripe_session_id: session.id,
      idempotency_key: idempotencyKey,
    },
    { onConflict: 'idempotency_key' }
  )

  redirect(session.url!)
}
