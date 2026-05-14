'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Search, Sparkles, Filter, ArrowRight, Star, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/cta-footer'
import type { Template } from '@/lib/types/database'

const CATEGORY_LABELS: Record<string, string> = {
  all: 'Todos',
  aniversario: 'Aniversário',
  infantil: 'Infantil',
  casamento: 'Casamento',
  formatura: 'Formatura',
  corporativo: 'Corporativo',
}

const TEMPLATE_IMAGES: Record<string, string> = {
  aniversario: '/invite-neon.jpg',
  infantil: '/invite-kids.jpg',
  casamento: '/invite-luxury.jpg',
  formatura: '/invite-luxury.jpg',
  corporativo: '/invite-neon.jpg',
}

interface Props {
  templates: Template[]
  isLoggedIn: boolean
  userId: string | null
}

function TemplateCard({
  template,
  index,
  onSelect,
  isSelecting,
}: {
  template: Template
  index: number
  onSelect: (id: string) => void
  isSelecting: boolean
}) {
  const [hovered, setHovered] = useState(false)
  const imgSrc = template.thumbnail ?? TEMPLATE_IMAGES[template.category] ?? '/invite-neon.jpg'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl overflow-hidden bg-card border border-border/60 hover:border-primary/40 transition-colors duration-300"
    >
      <div className="relative h-60 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgSrc}
          alt={template.name}
          className={cn(
            'w-full h-full object-cover transition-transform duration-500',
            hovered ? 'scale-110' : 'scale-100'
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-primary text-primary-foreground capitalize">
            {CATEGORY_LABELS[template.category] ?? template.category}
          </span>
          {template.premium && (
            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-500/90 text-black">
              Premium
            </span>
          )}
        </div>

        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            >
              <motion.button
                initial={{ scale: 0.85 }}
                animate={{ scale: 1 }}
                onClick={() => onSelect(template.id)}
                disabled={isSelecting}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm disabled:opacity-70"
              >
                {isSelecting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
                Usar este template
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute bottom-3 left-3 flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-primary text-primary" />
          <span className="text-xs text-white font-medium">
            {template.premium ? '5.0' : '4.8'}
          </span>
        </div>
      </div>

      <div className="p-4 flex items-center justify-between">
        <div>
          <p className="font-semibold text-sm text-foreground">{template.name}</p>
          <p className="text-xs text-muted-foreground line-clamp-1">
            {template.description ?? CATEGORY_LABELS[template.category]}
          </p>
        </div>
        <Button
          size="sm"
          className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs h-8 px-3 flex-shrink-0"
          onClick={() => onSelect(template.id)}
          disabled={isSelecting}
        >
          Usar
          <ArrowRight className="w-3 h-3 ml-1" />
        </Button>
      </div>
    </motion.div>
  )
}

export default function TemplatesClient({ templates, isLoggedIn, userId }: Props) {
  const router = useRouter()
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [selectingId, setSelectingId] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const categories = ['all', ...Array.from(new Set(templates.map((t) => t.category)))]

  const filtered = templates.filter((t) => {
    const matchCat = activeCategory === 'all' || t.category === activeCategory
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  function handleSelect(templateId: string) {
    if (!isLoggedIn) {
      router.push(`/login?next=/templates`)
      return
    }
    setSelectingId(templateId)
    startTransition(async () => {
      try {
        const res = await fetch('/api/invites', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            template_id: templateId,
            title: 'Meu Convite',
          }),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error)
        router.push(`/editor/${data.id}`)
      } catch {
        setSelectingId(null)
      }
    })
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 mb-4"
            >
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary">
                {templates.length} templates disponíveis
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl font-bold tracking-tight text-balance"
            >
              Escolha seu template
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-3 text-lg text-muted-foreground max-w-xl"
            >
              Templates animados para cada ocasião. Personalize e compartilhe em minutos.
            </motion.p>
          </div>

          {/* Search + Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar templates..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-secondary border-border h-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-medium transition-all h-10',
                    activeCategory === cat
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-muted-foreground hover:text-foreground'
                  )}
                >
                  {CATEGORY_LABELS[cat] ?? cat}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-6">
            {filtered.length} template{filtered.length !== 1 ? 's' : ''} encontrado
            {filtered.length !== 1 ? 's' : ''}
          </p>

          {/* Grid */}
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((template, i) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  index={i}
                  onSelect={handleSelect}
                  isSelecting={selectingId === template.id && isPending}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center py-20 text-center">
              <Filter className="w-12 h-12 text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">Nenhum template encontrado.</p>
              <button
                onClick={() => {
                  setActiveCategory('all')
                  setSearch('')
                }}
                className="mt-3 text-sm text-primary hover:underline"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
