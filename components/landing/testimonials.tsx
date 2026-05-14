"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Ana Paula",
    role: "Mãe da Isabela, 7 anos",
    avatar: "AP",
    rating: 5,
    comment:
      "Usei para a festinha da minha filha e todos os convidados amaram! Ficou super fofo e animado. O processo foi muito simples.",
  },
  {
    name: "Carlos Mendes",
    role: "Aniversário de 50 anos",
    avatar: "CM",
    rating: 5,
    comment:
      "Template de luxo impressionante. Parecia um produto profissional caríssimo. Meus amigos ficaram surpresos com a qualidade.",
  },
  {
    name: "Juliana Torres",
    role: "Organizadora de eventos",
    avatar: "JT",
    rating: 5,
    comment:
      "Já usei para mais de 20 clientes. A plataforma é rápida, intuitiva e o resultado final é sempre incrível. Melhor investimento!",
  },
  {
    name: "Rafael Lima",
    role: "Festa Neon 25 anos",
    avatar: "RL",
    rating: 5,
    comment:
      "O template Neon Night deixou minha festa ainda mais especial. Os convidados ficaram mandando mensagens perguntando onde fiz.",
  },
  {
    name: "Mariana Costa",
    role: "Casamento civil",
    avatar: "MC",
    rating: 5,
    comment:
      "Perfeito para nosso casamento íntimo! Economizamos muito em comparação a um convite físico e o digital ficou muito mais bonito.",
  },
  {
    name: "Pedro Alves",
    role: "Chá revelação",
    avatar: "PA",
    rating: 5,
    comment:
      "Fiz o convite do chá revelação em menos de 10 minutos. O link compartilhável funcionou perfeitamente no WhatsApp. Amei!",
  },
]

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[0]
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="flex flex-col gap-4 p-6 rounded-2xl bg-card border border-border/60 hover:border-primary/30 transition-colors duration-300"
    >
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
        ))}
      </div>

      {/* Comment */}
      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
        &ldquo;{testimonial.comment}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
          {testimonial.avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
          <p className="text-xs text-muted-foreground">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

export function Testimonials() {
  return (
    <section className="py-24 bg-card/40 border-y border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-primary uppercase tracking-widest mb-3"
          >
            Avaliações
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-balance"
          >
            Amado por milhares de famílias
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Avaliação média de{" "}
            <strong className="text-foreground">4.9 estrelas</strong> em mais de 12.000 convites criados.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
