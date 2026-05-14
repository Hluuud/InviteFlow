import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

const ALLOWED_EVENTS = ['view', 'rsvp_yes', 'rsvp_no', 'share'] as const
type EventType = (typeof ALLOWED_EVENTS)[number]

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { invite_id, event_type } = body

  if (!invite_id || !ALLOWED_EVENTS.includes(event_type as EventType)) {
    return NextResponse.json({ error: 'Parâmetros inválidos.' }, { status: 400 })
  }

  const supabase = await createClient()

  // Garante que o convite existe e está publicado
  const { data: invite } = await supabase
    .from('invites')
    .select('id')
    .eq('id', invite_id)
    .eq('published', true)
    .single()

  if (!invite) {
    return NextResponse.json({ error: 'Convite não encontrado.' }, { status: 404 })
  }

  await supabase.from('analytics_events').insert({ invite_id, event_type })

  return NextResponse.json({ ok: true })
}
