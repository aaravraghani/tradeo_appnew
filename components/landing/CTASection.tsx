'use client'

import React from 'react'
import { SignUpButton } from '@clerk/nextjs'
import { motion, useReducedMotion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { TRUST_BADGES } from '@/lib/constants'
import { ArrowRight, Sparkles } from 'lucide-react'

const FLOATERS = [
  { e: '📈', x: '8%', y: '18%', d: 0 },
  { e: '💰', x: '88%', y: '14%', d: 0.6 },
  { e: '🏆', x: '14%', y: '72%', d: 1.2 },
  { e: '🔥', x: '82%', y: '68%', d: 0.3 },
  { e: '🚀', x: '50%', y: '8%', d: 0.9 },
  { e: '🎯', x: '93%', y: '42%', d: 1.5 },
  { e: '⭐', x: '4%', y: '45%', d: 1.8 },
]

export const CTASection: React.FC = () => {
  const reduceMotion = useReducedMotion()
  return (
    <section className="bg-white px-4 py-24 sm:px-6">
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-emerald-500 to-teal-500 bg-[length:200%_200%] px-6 py-20 text-center shadow-[0_40px_100px_-30px_rgba(0,200,83,0.6)] animate-gradient md:py-28">
        {/* Decorative rings */}
        <div className="pointer-events-none absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full border-[40px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 -z-10 h-96 w-96 animate-spin-slow rounded-full border-[50px] border-dashed border-white/10" />

        {FLOATERS.map((f) => (
          <motion.span
            key={f.e}
            className="pointer-events-none absolute hidden select-none text-4xl drop-shadow-lg sm:block"
            style={{ left: f.x, top: f.y }}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            animate={reduceMotion ? undefined : { y: [0, -16, 0], rotate: [0, 8, -8, 0] }}
            transition={{
              opacity: { delay: f.d * 0.3 },
              scale: { delay: f.d * 0.3, type: 'spring' },
              y: { duration: 4 + f.d, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 5 + f.d, repeat: Infinity, ease: 'easeInOut' },
            }}
            aria-hidden="true"
          >
            {f.e}
          </motion.span>
        ))}

        <Container className="relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">
              <Sparkles size={16} /> Join thousands of young investors
            </span>
            <h2 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
              Your first trade is 5 minutes away.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/90 md:text-xl">
              Take the first step towards financial freedom. Start learning today with zero risk.
            </p>

            <div className="mt-10">
              <SignUpButton mode="modal">
                <button className="group relative inline-flex h-16 items-center justify-center overflow-hidden rounded-2xl bg-ink px-10 text-lg font-bold text-white shadow-2xl transition-all hover:scale-[1.04] active:scale-95">
                  <span className="absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                  Get Started Free
                  <ArrowRight size={22} className="ml-2 transition-transform group-hover:translate-x-1" />
                </button>
              </SignUpButton>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {TRUST_BADGES.map((badge) => (
                <span key={badge} className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs text-primary-dark">✓</span>
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>
        </Container>
      </div>
    </section>
  )
}
