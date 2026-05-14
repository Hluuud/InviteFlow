"use client"

import { motion } from "framer-motion"
import {
  Music,
  MapPin,
  CheckSquare,
  Smartphone,
  Palette,
  QrCode,
  Timer,
  MessageCircle,
  Sparkles,
} from "lucide-react"

const features = [
  {
    icon: Music,
    title: "Música de fundo",
    description: "Adicione trilha sonora personalizada ao convite.",
  },
  {
    icon: MapPin,
    title: "Mapa integrado",
    description: "Link do Google Maps direto no convite.",
  },
  {
    icon: CheckSquare,
    title: "RSVP inteligente",
    description: "Confirmação de presença com lista de convidados.",
  },
  {
    icon: Smartphone,
    title: "100% responsivo",
    description: "Perfeito em celular, tablet e desktop.",
  },
  {
    icon: Palette,
    title: "Cores personalizadas",
    description: "Escolha paleta e fontes do seu jeito.",
  },
  {
    icon: QrCode,
    title: "QR Code",
    description: "Inclua QR Code para acesso rápido.",
  },
  {
    icon: Timer,
    title: "Contagem regressiva",
    description: "Contador animado até o grande dia.",
  },
  {
    icon: MessageCircle,
    title: "Compartilhamento fácil",
    description: "Envie via WhatsApp, Instagram ou e-mail.",
  },
  {
    icon: Sparkles,
    title: "IA para frases",
    description: "Sugestões de frases criativas com inteligência artificial.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-primary uppercase tracking-widest mb-3"
          >
            Recursos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-balance"
          >
            Tudo que você precisa
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl"
          >
            Recursos profissionais que tornam seus convites únicos e memoráveis.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group flex items-start gap-4 p-5 rounded-2xl bg-card border border-border/60 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
