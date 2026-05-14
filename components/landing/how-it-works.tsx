"use client"

import { motion } from "framer-motion"
import { LayoutTemplate, CreditCard, Share2, PartyPopper } from "lucide-react"

const steps = [
  {
    icon: LayoutTemplate,
    number: "01",
    title: "Escolha um template",
    description:
      "Navegue por mais de 50 templates animados separados por categoria: infantil, neon, luxo, casamento e muito mais.",
  },
  {
    icon: CreditCard,
    number: "02",
    title: "Personalize e pague",
    description:
      "Edite textos, cores, fotos e adicione música. Após personalizar, finalize com pagamento seguro via Pix ou cartão por apenas R$15,90.",
  },
  {
    icon: Share2,
    number: "03",
    title: "Compartilhe o link",
    description:
      "Receba um link exclusivo e animado. Envie pelo WhatsApp, Instagram, e-mail ou onde preferir em segundos.",
  },
  {
    icon: PartyPopper,
    number: "04",
    title: "Seus convidados se encantam",
    description:
      "Eles abrem o convite, confirmam presença pelo RSVP e veem todas as informações da festa em uma experiência premium.",
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 bg-card/40 border-y border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-primary uppercase tracking-widest mb-3"
          >
            Como Funciona
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-balance"
          >
            Pronto em menos de 5 minutos
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl"
          >
            Nenhum conhecimento técnico necessário. Interface simples para qualquer pessoa.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative flex flex-col gap-4"
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:block absolute top-8 left-[calc(100%_-_1rem)] w-full h-px bg-gradient-to-r from-border to-transparent"
                  />
                )}

                {/* Icon */}
                <div className="relative w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-primary" />
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center leading-none">
                    {step.number.replace("0", "")}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
