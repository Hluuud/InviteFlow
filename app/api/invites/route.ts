import { createClient } from '@/lib/supabase/server'
import { generateSlug } from '@/lib/validations'
import { NextRequest, NextResponse } from 'next/server'

// GET /api/invites — lista todos os convites do usuário autenticado
export async function GET() {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }

  const { data, error } = await supabase
    .from('invites')
    .select('*, templates(name, category, thumbnail)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

// POST /api/invites — cria um novo convite
export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }

  const body = await request.json()
  const { template_id, title } = body

  if (!title || title.trim().length < 2) {
    return NextResponse.json({ error: 'Título obrigatório (mín. 2 caracteres).' }, { status: 400 })
  }

  const slug = generateSlug(title)

  const { data, error } = await supabase
    .from('invites')
    .insert({
      user_id: user.id,
      template_id: template_id ?? null,
      title: title.trim(),
      slug,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data, { status: 201 })
}
