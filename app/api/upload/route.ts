import { createClient } from '@/lib/supabase/server'
import { validateImageFile } from '@/lib/validations'
import { put } from '@vercel/blob'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }

  const formData = await request.formData()
  const file = formData.get('file') as File | null

  if (!file) {
    return NextResponse.json({ error: 'Nenhum arquivo enviado.' }, { status: 400 })
  }

  const { valid, error: validationError } = validateImageFile(file)
  if (!valid) {
    return NextResponse.json({ error: validationError }, { status: 400 })
  }

  const ext = file.name.split('.').pop() ?? 'jpg'
  const filename = `invites/${user.id}/${Date.now()}.${ext}`

  try {
    const blob = await put(filename, file, { access: 'public' })
    return NextResponse.json({ url: blob.url })
  } catch (err) {
    console.error('[upload] erro ao fazer upload:', err)
    return NextResponse.json({ error: 'Falha no upload. Tente novamente.' }, { status: 500 })
  }
}
