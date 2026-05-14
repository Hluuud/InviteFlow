'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Calendar, Music, Share2, Check, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Invite } from '@/lib/types/database'

const COLOR_PALETTES: Record<string, { primary: string; bg: string; text: string }> = {
  Neon: { primary: '#FF006E', bg: '#0D0D2B', text: '#ffffff' },
  Luxo: { primary: '#D4AF37', bg: '#1a1a1a', text: '#F5F5DC' },
  Rosa: { primary: '#FF69B4', bg: '#FFF0F5', text: '#4a004a' },
  Azul: { primary: '#0066FF', bg: '#E8F0FE', text: '#003399' },
  Verde: { primary: '#00C853', bg: '#F1F8E9', text: '#1B5E20' },
  Laranja: { primary: '#FF6D00', bg: '#FFF3E0', text: '#BF360C' },
}

function formatEventDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

function formatEventTime(dateStr: string) {
  return new Date(dateStr).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function InvitePublicView({ invite }: { invite: Invite }) {
  const [rsvp, setRsvp] = useState<'yes' | 'no' | null>(null)
  const [copied, setCopied] = useState(false)

  const theme = (invite.theme as Record<string, string>) ?? {}
  const palette = COLOR_PALETTES[theme?.palette ?? 'Neon'] ?? COLOR_PALETTES.Neon

  async function handleRsvp(answer: 'yes' | 'no') {
    setRsvp(answer)
    await fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        invite_id: invite.id,
        event_type: answer === 'yes' ? 'rsvp_yes' : 'rsvp_no',
      }),
    })
  }

  function handleShare() {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: palette.bg }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
        style={{ backgroundColor: `${palette.bg}ee`, border: `1px solid ${palette.primary}33` }}
      >
        {/* Glow decoration */}
        <div
          className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: palette.primary }}
        />
        <div
          className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: palette.primary }}
        />

        {/* Photo */}
        {invite.image_url && (
          <div className="relative h-52 overflow-hidden">
            <img
              src={invite.image_url}
              alt="Foto do evento"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to bottom, transparent 50%, ${palette.bg})`,
              }}
            />
          </div>
        )}

        <div className="relative px-7 pt-7 pb-8 flex flex-col gap-5 text-center">
          {/* Badge */}
          <div className="flex justify-center">
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
              style={{ backgroundColor: `${palette.primary}22`, color: palette.primary }}
            >
              <Sparkles className="w-3 h-3" />
              Você foi convidado!
            </div>
          </div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-3xl font-bold leading-tight"
            style={{ color: palette.text }}
          >
            {invite.title}
          </motion.h1>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="flex flex-col gap-3"
          >
            {invite.event_date && (
              <div
                className="flex items-center gap-3 p-3 rounded-xl text-left"
                style={{ backgroundColor: `${palette.primary}15` }}
              >
                <Calendar className="w-4 h-4 flex-shrink-0" style={{ color: palette.primary }} />
                <div>
                  <p className="text-xs font-semibold capitalize" style={{ color: palette.primary }}>
                    {formatEventDate(invite.event_date)}
                  </p>
                  <p className="text-xs opacity-70" style={{ color: palette.text }}>
                    às {formatEventTime(invite.event_date)}
                  </p>
                </div>
              </div>
            )}

            {invite.address && (
              <div
                className="flex items-center gap-3 p-3 rounded-xl text-left"
                style={{ backgroundColor: `${palette.primary}15` }}
              >
                <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: palette.primary }} />
                <p className="text-xs" style={{ color: palette.text }}>
                  {invite.address}
                </p>
              </div>
            )}

            {invite.music && invite.music !== 'none' && (
              <div
                className="flex items-center gap-3 p-3 rounded-xl text-left"
                style={{ backgroundColor: `${palette.primary}15` }}
              >
                <Music className="w-4 h-4 flex-shrink-0" style={{ color: palette.primary }} />
                <p className="text-xs capitalize" style={{ color: palette.text }}>
                  {invite.music}
                </p>
              </div>
            )}
          </motion.div>

          {/* RSVP */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex flex-col gap-3"
          >
            {rsvp === null ? (
              <>
                <p className="text-sm font-medium" style={{ color: palette.text }}>
                  Você vai comparecer?
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleRsvp('yes')}
                    className="flex-1 py-3 rounded-2xl font-bold text-sm text-white transition-all active:scale-95"
                    style={{ backgroundColor: palette.primary }}
                  >
                    Vou comparecer!
                  </button>
                  <button
                    onClick={() => handleRsvp('no')}
                    className="flex-1 py-3 rounded-2xl font-bold text-sm transition-all active:scale-95"
                    style={{
                      backgroundColor: `${palette.primary}22`,
                      color: palette.primary,
                    }}
                  >
                    Não poderei ir
                  </button>
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-2 py-4"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${palette.primary}22` }}
                >
                  <Check className="w-6 h-6" style={{ color: palette.primary }} />
                </div>
                <p className="text-sm font-semibold" style={{ color: palette.text }}>
                  {rsvp === 'yes' ? 'Ótimo! Te esperamos!' : 'Tudo bem, você fará falta!'}
                </p>
              </motion.div>
            )}

            {/* Share */}
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 py-2 text-xs font-medium transition-all"
              style={{ color: `${palette.text}99` }}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              {copied ? 'Link copiado!' : 'Compartilhar convite'}
            </button>
          </motion.div>

          {/* Footer InviteFlow */}
          <div className="pt-2 border-t" style={{ borderColor: `${palette.primary}22` }}>
            <p className="text-xs" style={{ color: `${palette.text}55` }}>
              Criado com{' '}
              <span className="font-semibold" style={{ color: palette.primary }}>
                InviteFlow
              </span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
