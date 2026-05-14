export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string | null
          email: string | null
          role: 'user' | 'admin'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name?: string | null
          email?: string | null
          role?: 'user' | 'admin'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string | null
          email?: string | null
          role?: 'user' | 'admin'
          updated_at?: string
        }
      }
      templates: {
        Row: {
          id: string
          name: string
          category: 'aniversario' | 'infantil' | 'casamento' | 'formatura' | 'corporativo'
          premium: boolean
          thumbnail: string | null
          description: string | null
          price_in_cents: number
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          category: 'aniversario' | 'infantil' | 'casamento' | 'formatura' | 'corporativo'
          premium?: boolean
          thumbnail?: string | null
          description?: string | null
          price_in_cents?: number
          created_at?: string
        }
        Update: {
          name?: string
          category?: 'aniversario' | 'infantil' | 'casamento' | 'formatura' | 'corporativo'
          premium?: boolean
          thumbnail?: string | null
          description?: string | null
          price_in_cents?: number
        }
      }
      invites: {
        Row: {
          id: string
          user_id: string
          template_id: string | null
          title: string
          event_date: string | null
          address: string | null
          music: string | null
          theme: Json
          image_url: string | null
          published: boolean
          slug: string | null
          paid: boolean
          views: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          template_id?: string | null
          title: string
          event_date?: string | null
          address?: string | null
          music?: string | null
          theme?: Json
          image_url?: string | null
          published?: boolean
          slug?: string | null
          paid?: boolean
          views?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          template_id?: string | null
          title?: string
          event_date?: string | null
          address?: string | null
          music?: string | null
          theme?: Json
          image_url?: string | null
          published?: boolean
          slug?: string | null
          paid?: boolean
          views?: number
          updated_at?: string
        }
      }
      payments: {
        Row: {
          id: string
          user_id: string
          invite_id: string
          provider: 'stripe' | 'mercadopago'
          amount: number
          status: 'pending' | 'paid' | 'failed' | 'refunded'
          stripe_session_id: string | null
          stripe_payment_intent: string | null
          idempotency_key: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          invite_id: string
          provider?: 'stripe' | 'mercadopago'
          amount: number
          status?: 'pending' | 'paid' | 'failed' | 'refunded'
          stripe_session_id?: string | null
          stripe_payment_intent?: string | null
          idempotency_key?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          status?: 'pending' | 'paid' | 'failed' | 'refunded'
          stripe_session_id?: string | null
          stripe_payment_intent?: string | null
          updated_at?: string
        }
      }
      analytics_events: {
        Row: {
          id: string
          invite_id: string
          event_type: 'view' | 'click_whatsapp' | 'rsvp_yes' | 'rsvp_no' | 'share'
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          invite_id: string
          event_type: 'view' | 'click_whatsapp' | 'rsvp_yes' | 'rsvp_no' | 'share'
          metadata?: Json
          created_at?: string
        }
        Update: never
      }
    }
  }
}

// Tipos utilitários derivados
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Template = Database['public']['Tables']['templates']['Row']
export type Invite = Database['public']['Tables']['invites']['Row']
export type Payment = Database['public']['Tables']['payments']['Row']
export type AnalyticsEvent = Database['public']['Tables']['analytics_events']['Row']
