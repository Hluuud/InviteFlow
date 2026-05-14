'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  LayoutDashboard,
  FileText,
  Settings,
  LogOut,
  Plus,
  Eye,
  Share2,
  MoreHorizontal,
  TrendingUp,
  CheckSquare,
  Bell,
  Search,
  Trash2,
  Edit3,
  CreditCard,
  CheckCircle,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { signOut } from '@/app/actions/auth'
import type { Invite } from '@/lib/types/database'

type InviteWithTemplate = Invite & {
  templates: { name: string; category: string } | null
}

interface Props {
  user: { id: string; email: string; name: string }
  invites: InviteWithTemplate[]
  stats: {
    totalInvites: number
    publishedInvites: number
    totalViews: number
    paidInvites: number
  }
  paymentSuccess?: boolean
  paidInviteId?: string
}

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: FileText, label: 'Templates', href: '/templates' },
  { icon: Settings, label: 'Configurações', href: '/dashboard/configuracoes' },
]

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export default function DashboardClient({ user, invites, stats, paymentSuccess, paidInviteId }: Props) {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [showBanner, setShowBanner] = useState(paymentSuccess)
  const [isPending, startTransition] = useTransition()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const filtered = invites.filter((i) =>
    i.title.toLowerCase().includes(search.toLowerCase())
  )

  async function handleDelete(id: string) {
    if (!confirm('Tem certeza que deseja excluir este convite?')) return
    setDeletingId(id)
    try {
      await fetch(`/api/invites/${id}`, { method: 'DELETE' })
      router.refresh()
    } finally {
      setDeletingId(null)
    }
  }

  function handleSignOut() {
    startTransition(async () => {
      await signOut()
    })
  }

  const statCards = [
    {
      icon: FileText,
      label: 'Convites Criados',
      value: stats.totalInvites.toString(),
      sub: `${stats.publishedInvites} publicados`,
    },
    {
      icon: Eye,
      label: 'Visualizações',
      value: stats.totalViews.toLocaleString('pt-BR'),
      sub: 'em todos os convites',
    },
    {
      icon: CreditCard,
      label: 'Convites Pagos',
      value: stats.paidInvites.toString(),
      sub: `de ${stats.totalInvites} criados`,
    },
    {
      icon: CheckSquare,
      label: 'Publicados',
      value: stats.publishedInvites.toString(),
      sub: 'link ativo',
    },
  ]

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-card border-r border-border/60 fixed inset-y-0 left-0 z-40">
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-border/60">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-base text-foreground">
            Invite<span className="text-primary">Flow</span>
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors',
                  item.href === '/dashboard'
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="px-3 py-4 border-t border-border/60">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
              {initials(user.name)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            disabled={isPending}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors mt-1"
          >
            <LogOut className="w-4 h-4" />
            {isPending ? 'Saindo...' : 'Sair'}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="md:ml-60 flex-1 flex flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border/60 h-16 flex items-center px-6 gap-4">
          <div className="relative flex-1 max-w-sm hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar convites..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-secondary border-border h-9 text-sm"
            />
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <Button variant="ghost" size="sm" className="text-muted-foreground h-9 w-9 p-0">
              <Bell className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold h-9 gap-1.5"
              asChild
            >
              <Link href="/templates">
                <Plus className="w-4 h-4" />
                Novo Convite
              </Link>
            </Button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          {/* Banner de sucesso */}
          <AnimatePresence>
            {showBanner && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="mb-6 flex items-center gap-3 p-4 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-400"
              >
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm font-medium flex-1">
                  Pagamento confirmado! Seu convite foi liberado para publicação.
                </p>
                <button onClick={() => setShowBanner(false)}>
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Welcome */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl font-bold text-foreground">
              Olá, {user.name.split(' ')[0]}!
            </h1>
            <p className="text-muted-foreground mt-1">
              Aqui está um resumo dos seus convites.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {statCards.map((stat, i) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-card border border-border/60 rounded-2xl p-5 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                  <p className="text-xs text-primary font-medium">{stat.sub}</p>
                </motion.div>
              )
            })}
          </div>

          {/* Invites */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">Meus Convites</h2>
              <span className="text-xs text-muted-foreground">{filtered.length} convite(s)</span>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <FileText className="w-10 h-10 mx-auto mb-3 opacity-40" />
                <p className="text-sm">
                  {search ? 'Nenhum convite encontrado.' : 'Você ainda não criou nenhum convite.'}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filtered.map((invite, i) => (
                  <motion.div
                    key={invite.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.06 }}
                    className={cn(
                      'flex items-center gap-4 p-4 bg-card border rounded-2xl hover:border-primary/30 transition-colors group',
                      paidInviteId === invite.id ? 'border-green-500/40' : 'border-border/60'
                    )}
                  >
                    {/* Thumbnail placeholder */}
                    <div className="w-14 h-18 rounded-xl bg-secondary flex-shrink-0 flex items-center justify-center overflow-hidden">
                      {invite.image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={invite.image_url}
                          alt={invite.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Sparkles className="w-5 h-5 text-primary/50" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground text-sm truncate">{invite.title}</p>
                      <p className="text-xs text-muted-foreground mb-1.5">
                        {invite.templates?.name ?? 'Sem template'} · {formatDate(invite.created_at)}
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Eye className="w-3 h-3" /> {invite.views}
                        </span>
                        {invite.paid && (
                          <span className="flex items-center gap-1 text-xs text-green-400">
                            <CreditCard className="w-3 h-3" /> Pago
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span
                        className={cn(
                          'px-2.5 py-1 rounded-full text-xs font-semibold',
                          invite.published
                            ? 'bg-green-500/10 text-green-400'
                            : 'bg-muted text-muted-foreground'
                        )}
                      >
                        {invite.published ? 'Publicado' : 'Rascunho'}
                      </span>

                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {invite.published && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                            asChild
                          >
                            <Link href={`/convite/${invite.slug}`} target="_blank">
                              <Share2 className="w-3.5 h-3.5" />
                            </Link>
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                          asChild
                        >
                          <Link href={`/editor/${invite.id}`}>
                            <Edit3 className="w-3.5 h-3.5" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                          disabled={deletingId === invite.id}
                          onClick={() => handleDelete(invite.id)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Criar novo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-4"
            >
              <Link
                href="/templates"
                className="flex items-center justify-center gap-3 p-4 rounded-2xl border-2 border-dashed border-border/60 hover:border-primary/40 hover:bg-primary/5 transition-colors text-muted-foreground hover:text-primary group"
              >
                <div className="w-8 h-8 rounded-full bg-secondary group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                  <Plus className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Criar novo convite</span>
              </Link>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
