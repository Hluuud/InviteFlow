"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", label: "Todos" },
  { id: "infantil", label: "Infantil" },
  { id: "neon", label: "Neon" },
  { id: "luxo", label: "Luxo" },
  { id: "adulto", label: "Adulto" },
  { id: "casamento", label: "Casamento" },
]

const templates = [
  {
    id: 1,
    name: "Neon Night",
    category: "neon",
    tag: "Popular",
    image: "/invite-neon.jpg",
    colors: ["oklch(0.72 0.22 320)", "oklch(0.75 0.18 195)", "#1a1a2e"],
  },
  {
    id: 2,
    name: "Festa Kids",
    category: "infantil",
    tag: "Infantil",
    image: "/invite-kids.jpg",
    colors: ["#FFB347", "#FF6B9D", "#87CEEB"],
  },
  {
    id: 3,
    name: "Gold Luxury",
    category: "luxo",
    tag: "Premium",
    image: "/invite-luxury.jpg",
    colors: ["#D4AF37", "#1a1a1a", "#F5F5DC"],
  },
  {
    id: 4,
    name: "Neon Night",
    category: "neon",
    tag: "Novo",
    image: "/invite-neon.jpg",
    colors: ["oklch(0.72 0.22 320)", "oklch(0.75 0.18 195)", "#1a1a2e"],
  },
  {
    id: 5,
    name: "Gold Luxury",
    category: "luxo",
    tag: "Premium",
    image: "/invite-luxury.jpg",
    colors: ["#D4AF37", "#1a1a1a", "#F5F5DC"],
  },
  {
    id: 6,
    name: "Festa Kids",
    category: "infantil",
    tag: "Infantil",
    image: "/invite-kids.jpg",
    colors: ["#FFB347", "#FF6B9D", "#87CEEB"],
  },
]

function TemplateCard({
  template,
  index,
}: {
  template: (typeof templates)[0]
  index: number
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl overflow-hidden bg-card border border-border/60 cursor-pointer"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={template.image}
          alt={template.name}
          fill
          className={cn(
            "object-cover transition-transform duration-500",
            hovered ? "scale-110" : "scale-100"
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Tag */}
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-primary text-primary-foreground">
            {template.tag}
          </span>
        </div>

        {/* Hover overlay */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            >
              <motion.button
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm glow-pink"
              >
                <Play className="w-4 h-4 fill-current" />
                Ver Preview
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Color palette */}
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          {template.colors.map((color, i) => (
            <div
              key={i}
              className="w-4 h-4 rounded-full border border-white/30"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      <div className="p-4 flex items-center justify-between">
        <div>
          <p className="font-semibold text-sm text-foreground">{template.name}</p>
          <p className="text-xs text-muted-foreground capitalize">{template.category}</p>
        </div>
        <Button size="sm" variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 text-xs">
          Usar este
          <ArrowRight className="w-3 h-3 ml-1" />
        </Button>
      </div>
    </motion.div>
  )
}

export function TemplatesSection() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filtered =
    activeCategory === "all"
      ? templates
      : templates.filter((t) => t.category === activeCategory)

  return (
    <section id="templates" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-primary uppercase tracking-widest mb-3"
          >
            Templates
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-balance"
          >
            Escolha o template perfeito
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl"
          >
            Mais de 50 templates animados para festas infantis, casamentos, aniversários adultos e muito mais.
          </motion.p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground glow-pink-sm"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((template, i) => (
              <TemplateCard key={template.id} template={template} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="flex justify-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-border text-foreground hover:bg-secondary"
            asChild
          >
            <Link href="/templates">
              Ver todos os templates
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
