import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import InvitePublicView from './invite-public-view'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data } = await supabase
    .from('invites')
    .select('title')
    .eq('slug', slug)
    .eq('published', true)
    .single()

  return {
    title: data ? `Convite: ${data.title} — InviteFlow` : 'Convite',
    description: 'Você foi convidado! Confirme sua presença.',
  }
}

export default async function ConvitePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: invite, error } = await supabase
    .from('invites')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single()

  if (error || !invite) notFound()

  // Registra view de forma assíncrona (não bloqueia o render)
  supabase
    .from('analytics_events')
    .insert({ invite_id: invite.id, event_type: 'view' })
    .then(() => {})

  supabase
    .from('invites')
    .update({ views: (invite.views ?? 0) + 1 })
    .eq('id', invite.id)
    .then(() => {})

  return <InvitePublicView invite={invite} />
}
