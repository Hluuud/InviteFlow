import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import CheckoutClient from './checkout-client'

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ invite?: string; canceled?: string }>
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login?next=/checkout')

  const params = await searchParams
  const inviteId = params.invite

  if (!inviteId) redirect('/dashboard')

  const { data: invite, error } = await supabase
    .from('invites')
    .select('id, title, paid, user_id')
    .eq('id', inviteId)
    .eq('user_id', user.id)
    .single()

  if (error || !invite) redirect('/dashboard')
  if (invite.paid) redirect(`/dashboard?payment=success&invite=${inviteId}`)

  return (
    <CheckoutClient
      invite={{ id: invite.id, title: invite.title }}
      wasCanceled={params.canceled === '1'}
    />
  )
}
