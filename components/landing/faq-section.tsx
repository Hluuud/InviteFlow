"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "Como funciona o pagamento?",
    answer:
      "O pagamento é feito por convite, no valor de R$15,90. Aceitamos Pix, cartão de crédito, débito, Apple Pay e Google Pay. Após a confirmação, você tem acesso imediato ao editor completo e ao link compartilhável.",
  },
  {
    question: "Por quanto tempo o link do convite fica ativo?",
    answer:
      "O link do seu convite fica ativo por 12 meses após a criação. Após esse período, você pode renovar por um valor simbólico. Não se preocupe: você receberá uma notificação antes do vencimento.",
  },
  {
    question: "Posso editar o convite depois de pagar?",
    answer:
      "Sim! Você pode editar os dados do convite (textos, imagens, cores) quantas vezes quiser durante a vigência do link. As alterações são salvas automaticamente e refletem imediatamente no link compartilhado.",
  },
  {
    question: "Os convidados precisam instalar algum aplicativo?",
    answer:
      "Não! O convite abre diretamente no navegador de qualquer celular, tablet ou computador — sem instalação. Funciona perfeitamente em Android, iPhone e todos os principais navegadores.",
  },
  {
    question: "Posso adicionar música ao convite?",
    answer:
      "Sim! Você pode fazer upload de um arquivo de áudio ou escolher uma das músicas da nossa biblioteca. A música toca automaticamente quando o convidado abre o convite (com opção de pausar).",
  },
  {
    question: "Como funciona o RSVP?",
    answer:
      "O convite possui um botão de confirmação de presença. Seus convidados clicam, preenchem o nome e confirmam. Você visualiza a lista completa de confirmados no seu dashboard em tempo real.",
  },
  {
    question: "Tenho direito a reembolso?",
    answer:
      "Oferecemos garantia de satisfação por 7 dias. Se por qualquer motivo você não estiver satisfeito com o convite, devolvemos 100% do valor — sem perguntas.",
  },
  {
    question: "Preciso criar uma conta?",
    answer:
      "Sim, é necessário criar uma conta gratuita para salvar seus convites e acessar o dashboard. O cadastro leva menos de 1 minuto e pode ser feito com sua conta Google.",
  },
]

function FaqItem({
  faq,
  index,
}: {
  faq: (typeof faqs)[0]
  index: number
}) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={cn(
        "rounded-2xl border transition-all duration-200",
        open ? "border-primary/40 bg-primary/5" : "border-border/60 bg-card"
      )}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
        aria-expanded={open}
      >
        <span className="font-semibold text-foreground">{faq.question}</span>
        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
          {open ? (
            <Minus className="w-3.5 h-3.5 text-primary" />
          ) : (
            <Plus className="w-3.5 h-3.5 text-muted-foreground" />
          )}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function FaqSection() {
  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-primary uppercase tracking-widest mb-3"
          >
            FAQ
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-balance"
          >
            Dúvidas frequentes
          </motion.h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FaqItem key={faq.question} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
