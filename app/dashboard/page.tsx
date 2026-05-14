import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import DashboardClient from './dashboard-client'

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ payment?: string; invite?: string }>
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login?next=/dashboard')

  const params = await searchParams

  const [profileResult, invitesResult] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase
      .from('invites')
      .select('*, templates(name, category)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false }),
  ])

  const profile = profileResult.data
  const invites = invitesResult.data ?? []

  const stats = {
    totalInvites: invites.length,
    publishedInvites: invites.filter((i) => i.published).length,
    totalViews: invites.reduce((sum, i) => sum + (i.views ?? 0), 0),
    paidInvites: invites.filter((i) => i.paid).length,
  }

  return (
    <DashboardClient
      user={{
        id: user.id,
        email: user.email ?? '',
        name: profile?.name ?? user.email ?? '',
      }}
      invites={invites}
      stats={stats}
      paymentSuccess={params.payment === 'success'}
      paidInviteId={params.invite}
    />
  )
}
