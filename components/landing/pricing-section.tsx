"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Gratuito",
    price: "R$0",
    period: "",
    description: "Para explorar os templates",
    highlight: false,
    features: [
      "Visualize todos os templates",
      "Preview do convite",
      "Acesso à plataforma",
      "Suporte por e-mail",
    ],
    cta: "Começar Grátis",
    ctaHref: "/cadastro",
  },
  {
    name: "Premium",
    price: "R$15,90",
    period: "por convite",
    description: "Tudo que você precisa para uma festa incrível",
    highlight: true,
    features: [
      "Convite animado completo",
      "Editor visual avançado",
      "Link compartilhável permanente",
      "RSVP com lista de convidados",
      "Música de fundo",
      "Mapa integrado",
      "Contagem regressiva",
      "QR Code exclusivo",
      "Analytics de visualizações",
      "Suporte prioritário",
    ],
    cta: "Criar Meu Convite",
    ctaHref: "/templates",
  },
  {
    name: "Pacote",
    price: "R$39,90",
    period: "3 convites",
    description: "Para quem tem mais de uma ocasião",
    highlight: false,
    features: [
      "Tudo do plano Premium",
      "3 convites premium",
      "Economia de R$7,80",
      "Validade de 12 meses",
      "Templates exclusivos",
      "Suporte prioritário",
    ],
    cta: "Comprar Pacote",
    ctaHref: "/checkout?plan=pacote",
  },
]

export function PricingSection() {
  return (
    <section id="precos" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-primary uppercase tracking-widest mb-3"
          >
            Preços
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-balance"
          >
            Simples e transparente
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground max-w-xl"
          >
            Sem assinatura mensal. Pague apenas quando criar um convite.
          </motion.p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "relative flex flex-col rounded-2xl border p-8",
                plan.highlight
                  ? "bg-primary/5 border-primary/50 glow-pink-sm"
                  : "bg-card border-border/60"
              )}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 text-xs font-bold rounded-full bg-primary text-primary-foreground">
                    Mais Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <p className="text-sm font-semibold text-muted-foreground mb-2">{plan.name}</p>
                <div className="flex items-end gap-1.5 mb-1">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  {plan.period && (
                    <span className="text-sm text-muted-foreground pb-1">/{plan.period}</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm">
                    <Check
                      className={cn(
                        "w-4 h-4 flex-shrink-0 mt-0.5",
                        plan.highlight ? "text-primary" : "text-muted-foreground"
                      )}
                    />
                    <span className="text-muted-foreground">{feat}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className={cn(
                  "w-full font-semibold",
                  plan.highlight
                    ? "bg-primary text-primary-foreground hover:bg-primary/90 glow-pink"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                <Link href={plan.ctaHref}>
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Payment methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-4 mt-12"
        >
          <p className="text-sm text-muted-foreground">
            Pagamento 100% seguro. Aceitamos:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {["Pix", "Cartão de Crédito", "Débito", "Apple Pay", "Google Pay"].map((method) => (
              <span
                key={method}
                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-secondary text-secondary-foreground border border-border/60"
              >
                {method}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
