"use client"

import { motion, useAnimationFrame } from "framer-motion"
import { useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Star, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

function FloatingCard({
  src,
  alt,
  className,
  delay = 0,
}: {
  src: string
  alt: string
  className: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={`absolute rounded-2xl overflow-hidden shadow-2xl border border-border/50 glow-pink-sm ${className}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src={src}
          alt={alt}
          width={220}
          height={310}
          className="object-cover w-full h-full"
        />
      </motion.div>
    </motion.div>
  )
}

const stats = [
  { value: "12.000+", label: "Convites criados" },
  { value: "4.9★", label: "Avaliação média" },
  { value: "R$15,90", label: "Por convite premium" },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background glow effects */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-[120px] bg-primary" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-10 blur-[100px]" style={{ background: 'oklch(0.75 0.18 195)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-16 lg:py-24">
          {/* Left — Copy */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 w-fit"
            >
              <Zap className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary">Novo: Templates com IA</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-balance"
            >
              Convites{" "}
              <span className="text-gradient">animados</span>{" "}
              que impressionam
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground leading-relaxed max-w-lg"
            >
              Crie em minutos convites digitais deslumbrantes para qualquer ocasião.
              Personalize, compartilhe e encante seus convidados — a partir de{" "}
              <strong className="text-foreground">R$15,90</strong>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Button
                size="lg"
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 glow-pink font-bold text-base px-8 h-12"
              >
                <Link href="/templates">
                  Criar Meu Convite
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-border text-foreground hover:bg-secondary h-12 text-base"
              >
                <Link href="#templates">Ver Templates</Link>
              </Button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-4 pt-2"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-background bg-gradient-to-br from-primary/80 to-primary/40"
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  +12.000 convites criados
                </p>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-3 gap-4 pt-4 border-t border-border/60"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="font-bold text-xl text-foreground">{stat.value}</span>
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Floating invite previews */}
          <div className="relative hidden lg:flex items-center justify-center h-[520px]">
            <FloatingCard
              src="/invite-neon.jpg"
              alt="Template neon"
              className="w-52 h-72 -rotate-6 left-0 top-8 z-10"
              delay={0.3}
            />
            <FloatingCard
              src="/invite-kids.jpg"
              alt="Template infantil"
              className="w-56 h-80 rotate-2 left-1/2 -translate-x-1/2 top-4 z-20"
              delay={0.45}
            />
            <FloatingCard
              src="/invite-luxury.jpg"
              alt="Template luxo"
              className="w-52 h-72 rotate-6 right-0 top-8 z-10"
              delay={0.6}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
