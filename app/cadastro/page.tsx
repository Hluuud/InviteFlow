"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Eye, EyeOff, Sparkles, ArrowRight, Chrome, Check, MailCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { signUp, signInWithGoogle } from "@/app/actions/auth"

const benefits = [
  "Crie convites em minutos",
  "Templates premium exclusivos",
  "RSVP inteligente incluso",
  "Garantia de 7 dias",
]

export default function CadastroPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setSuccessMessage(null)
    const formData = new FormData(e.currentTarget)
    startTransition(async () => {
      const result = await signUp(formData)
      if (result?.error) setError(result.error)
      if (result?.success) setSuccessMessage(result.message ?? "Cadastro realizado!")
    })
  }

  const handleGoogle = () => {
    startTransition(async () => {
      const result = await signInWithGoogle()
      if (result?.error) setError(result.error)
    })
  }

  if (successMessage) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-4">
            <MailCheck className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Verifique seu e-mail</h1>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">{successMessage}</p>
          <Link href="/login" className="text-primary font-semibold hover:underline text-sm">
            Voltar para o login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel — benefits */}
      <div className="hidden lg:flex flex-col justify-center px-16 w-1/2 bg-card border-r border-border/60 relative overflow-hidden">
        <div aria-hidden="true" className="absolute top-1/4 -left-20 w-80 h-80 rounded-full opacity-10 blur-[100px] bg-primary" />

        <Link href="/" className="flex items-center gap-2 mb-16">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center glow-pink-sm">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-xl text-foreground">
            Invite<span className="text-primary">Flow</span>
          </span>
        </Link>

        <h2 className="text-4xl font-bold text-foreground mb-4 leading-tight">
          Crie convites que{" "}
          <span className="text-gradient">encantam</span>
        </h2>
        <p className="text-muted-foreground mb-10 leading-relaxed">
          Junte-se a mais de 12.000 pessoas que já criaram momentos inesquecíveis com o InviteFlow.
        </p>

        <ul className="flex flex-col gap-4">
          {benefits.map((b) => (
            <li key={b} className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                <Check className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-4 py-16 relative">
        <div aria-hidden="true" className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full opacity-10 blur-[120px] bg-primary" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          {/* Logo mobile */}
          <div className="flex flex-col items-center mb-8 lg:hidden">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center glow-pink-sm">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl text-foreground">
                Invite<span className="text-primary">Flow</span>
              </span>
            </Link>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Criar sua conta</h1>
            <p className="text-sm text-muted-foreground mt-1">Grátis, sem cartão necessário</p>
          </div>

          {/* Card */}
          <div className="bg-card border border-border/60 rounded-2xl p-6 flex flex-col gap-5">
            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-sm text-destructive">
                {error}
              </div>
            )}

            {/* Google OAuth */}
            <Button
              variant="outline"
              className="w-full border-border text-foreground hover:bg-secondary h-11 gap-2 font-medium"
              type="button"
              onClick={handleGoogle}
              disabled={isPending}
            >
              <Chrome className="w-4 h-4" />
              Cadastrar com Google
            </Button>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-border/60" />
              <span className="text-xs text-muted-foreground">ou</span>
              <div className="flex-1 h-px bg-border/60" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="name" className="text-sm text-foreground font-medium">
                  Nome completo
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Seu nome"
                  required
                  autoComplete="name"
                  className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-10"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email" className="text-sm text-foreground font-medium">
                  E-mail
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="seu@email.com"
                  required
                  autoComplete="email"
                  className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-10"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="password" className="text-sm text-foreground font-medium">
                  Senha
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Mínimo 8 caracteres"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                Ao criar sua conta, você concorda com nossos{" "}
                <Link href="/termos" className="text-primary hover:underline">Termos de Uso</Link>{" "}
                e{" "}
                <Link href="/privacidade" className="text-primary hover:underline">Política de Privacidade</Link>.
              </p>

              <Button
                type="submit"
                disabled={isPending}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-pink h-11 font-semibold"
              >
                {isPending ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                    Criando conta...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Criar conta grátis
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </form>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Já tem conta?{" "}
            <Link href="/login" className="text-primary font-semibold hover:underline">
              Entrar
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
