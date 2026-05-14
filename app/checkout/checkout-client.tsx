'use client'

import { useTransition } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Sparkles,
  ArrowLeft,
  ShieldCheck,
  CreditCard,
  Check,
  AlertTriangle,
  Loader2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createCheckoutSession } from '@/app/actions/stripe'

const included = [
  'Convite animado completo',
  'Link compartilhável permanente (12 meses)',
  'RSVP com lista de convidados',
  'Analytics de visualizações',
  'QR Code exclusivo',
  'Suporte prioritário',
]

interface Props {
  invite: { id: string; title: string }
  wasCanceled: boolean
}

export default function CheckoutClient({ invite, wasCanceled }: Props) {
  const [isPending, startTransition] = useTransition()

  function handleCheckout() {
    startTransition(async () => {
      await createCheckoutSession(invite.id)
    })
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/dashboard" className="inline-flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">
              Invite<span className="text-primary">Flow</span>
            </span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border/60 rounded-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-border/60">
            <div className="flex items-center gap-2 mb-1">
              <Button variant="ghost" size="sm" className="h-7 px-2 text-muted-foreground" asChild>
                <Link href={`/editor/${invite.id}`}>
                  <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                  Voltar
                </Link>
              </Button>
            </div>
            <h1 className="text-xl font-bold text-foreground">Publicar convite</h1>
            <p className="text-sm text-muted-foreground mt-0.5 truncate">
              {invite.title}
            </p>
          </div>

          {/* Canceled warning */}
          {wasCanceled && (
            <div className="mx-6 mt-5 p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center gap-2 text-sm text-yellow-400">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              Pagamento cancelado. Você pode tentar novamente.
            </div>
          )}

          {/* Included features */}
          <div className="px-6 py-5">
            <p className="text-sm font-semibold text-foreground mb-3">O que está incluído:</p>
            <ul className="flex flex-col gap-2">
              {included.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Price + CTA */}
          <div className="px-6 pb-6">
            <div className="flex items-center justify-between py-4 border-t border-border/60 mb-4">
              <span className="text-sm font-medium text-foreground">Total</span>
              <div className="text-right">
                <p className="text-2xl font-bold text-foreground">R$&nbsp;15,90</p>
                <p className="text-xs text-muted-foreground">pagamento único</p>
              </div>
            </div>

            <Button
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 font-bold text-base gap-2"
              onClick={handleCheckout}
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Redirecionando...
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4" />
                  Pagar com Stripe
                </>
              )}
            </Button>

            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
              <ShieldCheck className="w-3.5 h-3.5" />
              Pagamento 100% seguro via Stripe
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
