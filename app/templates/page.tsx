import { createClient } from '@/lib/supabase/server'
import TemplatesClient from './templates-client'

export default async function TemplatesPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: templates } = await supabase
    .from('templates')
    .select('*')
    .order('created_at', { ascending: true })

  return (
    <TemplatesClient
      templates={templates ?? []}
      isLoggedIn={!!user}
      userId={user?.id ?? null}
    />
  )
}
