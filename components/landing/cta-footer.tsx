"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Sparkles, Instagram, Twitter, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="py-24 bg-card/40 border-y border-border/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-6"
        >
          <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center glow-pink-sm">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            Crie seu convite{" "}
            <span className="text-gradient">agora mesmo</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            Junte-se a mais de 12.000 pessoas que já encantaram seus convidados com o InviteFlow.
            Seu convite fica pronto em minutos.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              size="lg"
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-pink font-bold text-base px-10 h-12"
            >
              <Link href="/templates">
                Criar Convite por R$15,90
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-border text-foreground hover:bg-secondary h-12"
            >
              <Link href="/cadastro">Criar conta grátis</Link>
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Garantia de 7 dias. Sem assinatura mensal.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="py-16 border-t border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">
                Invite<span className="text-primary">Flow</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A plataforma mais moderna para criação de convites digitais animados.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" aria-label="YouTube" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-foreground text-sm mb-4">Produto</h3>
            <ul className="flex flex-col gap-3">
              {["Templates", "Como Funciona", "Preços", "Editor"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground text-sm mb-4">Empresa</h3>
            <ul className="flex flex-col gap-3">
              {["Sobre nós", "Blog", "Carreiras", "Contato"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground text-sm mb-4">Legal</h3>
            <ul className="flex flex-col gap-3">
              {["Termos de Uso", "Política de Privacidade", "Cookies", "LGPD"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border/60">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} InviteFlow. Todos os direitos reservados.
          </p>
          <p className="text-xs text-muted-foreground">
            Feito com carinho no Brasil
          </p>
        </div>
      </div>
    </footer>
  )
}
