import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import EditorClient from './editor-client'

export default async function EditorPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect(`/login?next=/editor/${id}`)

  const { data: invite, error } = await supabase
    .from('invites')
    .select('*, templates(name, category, description)')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (error || !invite) notFound()

  return <EditorClient invite={invite} />
}
