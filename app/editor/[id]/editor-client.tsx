'use client'

import { useState, useTransition, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
  Sparkles,
  Type,
  Palette,
  Image as ImageIcon,
  Music,
  MapPin,
  Save,
  ArrowLeft,
  CreditCard,
  Smartphone,
  Check,
  Upload,
  Loader2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { createCheckoutSession } from '@/app/actions/stripe'
import type { Invite } from '@/lib/types/database'

type TabId = 'texto' | 'cores' | 'imagem' | 'musica' | 'local'

const tabs: { id: TabId; icon: React.ElementType; label: string }[] = [
  { id: 'texto', icon: Type, label: 'Texto' },
  { id: 'cores', icon: Palette, label: 'Cores' },
  { id: 'imagem', icon: ImageIcon, label: 'Imagem' },
  { id: 'musica', icon: Music, label: 'Música' },
  { id: 'local', icon: MapPin, label: 'Local' },
]

const colorPalettes = [
  { name: 'Neon', colors: ['#FF006E', '#00F5FF', '#0D0D2B'] },
  { name: 'Luxo', colors: ['#D4AF37', '#1a1a1a', '#F5F5DC'] },
  { name: 'Rosa', colors: ['#FF69B4', '#FFF0F5', '#8B008B'] },
  { name: 'Azul', colors: ['#0066FF', '#E8F0FE', '#003399'] },
  { name: 'Verde', colors: ['#00C853', '#F1F8E9', '#1B5E20'] },
  { name: 'Laranja', colors: ['#FF6D00', '#FFF3E0', '#BF360C'] },
]

const musicOptions = [
  { id: 'parabens', label: 'Parabéns pra você (clássico)' },
  { id: 'happy', label: 'Happy Birthday (inglês)' },
  { id: 'samba', label: 'Samba animado' },
  { id: 'funk', label: 'Funk festivo' },
  { id: 'forró', label: 'Forró pé de serra' },
  { id: 'none', label: 'Sem música' },
]

interface Props {
  invite: Invite & { templates: { name: string; category: string; description: string | null } | null }
}

export default function EditorClient({ invite }: Props) {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [activeTab, setActiveTab] = useState<TabId>('texto')
  const [isSaving, startSave] = useTransition()
  const [isCheckingOut, startCheckout] = useTransition()
  const [uploadingImage, setUploadingImage] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [form, setForm] = useState({
    title: invite.title,
    event_date: invite.event_date ? invite.event_date.slice(0, 16) : '',
    address: invite.address ?? '',
    music: invite.music ?? 'parabens',
    image_url: invite.image_url ?? '',
    palette: (invite.theme as Record<string, string>)?.palette ?? 'Neon',
  })

  function updateForm(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setSaved(false)
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingImage(true)
    setError(null)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      updateForm('image_url', data.url)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Falha no upload.')
    } finally {
      setUploadingImage(false)
    }
  }

  function handleSave() {
    setError(null)
    startSave(async () => {
      const res = await fetch(`/api/invites/${invite.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          event_date: form.event_date || null,
          address: form.address || null,
          music: form.music || null,
          image_url: form.image_url || null,
          theme: { palette: form.palette },
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Erro ao salvar.')
      } else {
        setSaved(true)
        router.refresh()
      }
    })
  }

  function handleCheckout() {
    startCheckout(async () => {
      const result = await createCheckoutSession(invite.id)
      if (result?.error) setError(result.error)
    })
  }

  const selectedPalette = colorPalettes.find((p) => p.name === form.palette) ?? colorPalettes[0]
  const isPaid = invite.paid

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Topbar */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/60 h-14 flex items-center px-4 gap-4">
        <Button variant="ghost" size="sm" className="text-muted-foreground gap-2" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Link>
        </Button>

        <div className="flex items-center gap-2 mr-auto">
          <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
            <Sparkles className="w-3 h-3 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold text-foreground truncate max-w-48">
            {form.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {error && (
            <span className="text-xs text-destructive max-w-40 truncate">{error}</span>
          )}
          <AnimatePresence>
            {saved && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs text-green-400 flex items-center gap-1"
              >
                <Check className="w-3 h-3" /> Salvo
              </motion.span>
            )}
          </AnimatePresence>
          <Button
            size="sm"
            variant="outline"
            className="border-border text-foreground h-8 gap-1.5"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            Salvar
          </Button>
          {!isPaid && (
            <Button
              size="sm"
              className="bg-primary text-primary-foreground h-8 gap-1.5 font-semibold"
              onClick={handleCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <CreditCard className="w-3.5 h-3.5" />
              )}
              Publicar — R$&nbsp;15,90
            </Button>
          )}
          {isPaid && (
            <span className="text-xs font-semibold text-green-400 flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20">
              <Check className="w-3 h-3" /> Pago e publicado
            </span>
          )}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Editor panel */}
        <div className="w-full md:w-[380px] flex-shrink-0 border-r border-border/60 flex flex-col overflow-y-auto">
          {/* Tabs */}
          <div className="flex border-b border-border/60">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors',
                    activeTab === tab.id
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          <div className="p-5 flex flex-col gap-5">
            {activeTab === 'texto' && (
              <>
                <div className="flex flex-col gap-1.5">
                  <Label className="text-sm font-medium text-foreground">Título do convite</Label>
                  <Input
                    value={form.title}
                    onChange={(e) => updateForm('title', e.target.value)}
                    className="bg-secondary border-border text-foreground"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label className="text-sm font-medium text-foreground">Data e hora</Label>
                  <Input
                    type="datetime-local"
                    value={form.event_date}
                    onChange={(e) => updateForm('event_date', e.target.value)}
                    className="bg-secondary border-border text-foreground"
                  />
                </div>
              </>
            )}

            {activeTab === 'cores' && (
              <div className="grid grid-cols-2 gap-3">
                {colorPalettes.map((palette) => (
                  <button
                    key={palette.name}
                    onClick={() => updateForm('palette', palette.name)}
                    className={cn(
                      'rounded-xl p-3 border-2 transition-all text-left',
                      form.palette === palette.name
                        ? 'border-primary'
                        : 'border-border hover:border-border/80'
                    )}
                  >
                    <div className="flex gap-1.5 mb-2">
                      {palette.colors.map((c) => (
                        <div
                          key={c}
                          className="w-5 h-5 rounded-full border border-white/10"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                    <p className="text-xs font-medium text-foreground">{palette.name}</p>
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'imagem' && (
              <div className="flex flex-col gap-4">
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="relative border-2 border-dashed border-border hover:border-primary/50 rounded-xl p-8 text-center cursor-pointer transition-colors"
                >
                  {uploadingImage ? (
                    <Loader2 className="w-8 h-8 mx-auto mb-2 animate-spin text-primary" />
                  ) : form.image_url ? (
                    <img
                      src={form.image_url}
                      alt="Preview"
                      className="w-24 h-24 object-cover rounded-xl mx-auto mb-2"
                    />
                  ) : (
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  )}
                  <p className="text-sm text-muted-foreground">
                    {form.image_url ? 'Clique para trocar a foto' : 'Clique para fazer upload'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">JPG, PNG, WebP — máx. 5MB</p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </div>
            )}

            {activeTab === 'musica' && (
              <div className="flex flex-col gap-2">
                {musicOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => updateForm('music', opt.id)}
                    className={cn(
                      'flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all',
                      form.music === opt.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-border/80'
                    )}
                  >
                    <div
                      className={cn(
                        'w-4 h-4 rounded-full border-2 flex-shrink-0',
                        form.music === opt.id ? 'border-primary bg-primary' : 'border-muted-foreground'
                      )}
                    />
                    <span className="text-sm text-foreground">{opt.label}</span>
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'local' && (
              <div className="flex flex-col gap-1.5">
                <Label className="text-sm font-medium text-foreground">Endereço do evento</Label>
                <Input
                  value={form.address}
                  onChange={(e) => updateForm('address', e.target.value)}
                  placeholder="Rua das Flores, 123 — São Paulo"
                  className="bg-secondary border-border text-foreground"
                />
              </div>
            )}
          </div>
        </div>

        {/* Preview */}
        <div className="hidden md:flex flex-1 items-center justify-center bg-muted/20 p-8">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
              <Smartphone className="w-4 h-4" />
              Preview mobile
            </div>
            <div
              className="relative w-[260px] h-[540px] rounded-[36px] border-4 border-border/80 shadow-2xl overflow-hidden flex flex-col items-center justify-center gap-4 p-6 text-center"
              style={{
                background: `linear-gradient(135deg, ${selectedPalette.colors[2]}, ${selectedPalette.colors[0]}22)`,
              }}
            >
              {form.image_url && (
                <img
                  src={form.image_url}
                  alt="foto"
                  className="w-24 h-24 rounded-full object-cover border-4 border-white/20"
                />
              )}
              <div>
                <p
                  className="text-2xl font-bold leading-tight"
                  style={{ color: selectedPalette.colors[0] }}
                >
                  {form.title || 'Título do Convite'}
                </p>
                {form.event_date && (
                  <p className="text-sm mt-1" style={{ color: selectedPalette.colors[0] + 'bb' }}>
                    {new Date(form.event_date).toLocaleDateString('pt-BR', {
                      weekday: 'long',
                      day: '2-digit',
                      month: 'long',
                    })}
                  </p>
                )}
                {form.address && (
                  <p className="text-xs mt-2 opacity-70" style={{ color: selectedPalette.colors[0] }}>
                    {form.address}
                  </p>
                )}
              </div>
              <div
                className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full text-xs font-bold"
                style={{
                  backgroundColor: selectedPalette.colors[0],
                  color: '#fff',
                }}
              >
                Confirmar presença
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
