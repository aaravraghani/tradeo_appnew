'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { FadeIn } from '@/components/animations/FadeIn'
import { HOW_IT_WORKS } from '@/lib/constants'

const STEP_STYLES = [
  { ring: 'ring-primary/30', bg: 'bg-primary', glow: 'shadow-[0_10px_40px_-8px_rgba(0,200,83,0.6)]' },
  { ring: 'ring-violet/30', bg: 'bg-violet', glow: 'shadow-[0_10px_40px_-8px_rgba(139,92,246,0.6)]' },
  { ring: 'ring-accent-orange/30', bg: 'bg-accent-orange', glow: 'shadow-[0_10px_40px_-8px_rgba(255,112,67,0.6)]' },
]

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="relative scroll-mt-20 overflow-hidden bg-white py-24">
      <Container>
        <FadeIn>
          <div className="mx-auto mb-20 max-w-2xl text-center">
            <span className="inline-block rounded-full bg-violet/10 px-4 py-1.5 text-sm font-semibold text-violet">
              Quick start 🚀
            </span>
            <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-text-primary md:text-5xl">
              From sign-up to first trade in <span className="text-gradient">3 steps</span>
            </h2>
            <p className="mt-4 text-lg text-text-secondary">Getting started is simple — and completely free.</p>
          </div>
        </FadeIn>

        <div className="relative">
          {/* Connector line that draws itself on scroll (desktop) */}
          <div className="absolute left-[16.66%] right-[16.66%] top-10 hidden h-1 rounded-full bg-divider md:block">
            <motion.div
              className="h-full origin-left rounded-full bg-gradient-to-r from-primary via-violet to-accent-orange"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.4, ease: 'easeInOut', delay: 0.2 }}
            />
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {HOW_IT_WORKS.map((step, index) => {
              const s = STEP_STYLES[index % STEP_STYLES.length]
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: 0.2 + index * 0.35, duration: 0.5 }}
                  className="group relative text-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 6 }}
                    className={`relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-3xl ${s.bg} ${s.glow} ring-8 ${s.ring} text-4xl`}
                  >
                    {step.icon}
                    <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-ink font-display text-sm font-extrabold text-white ring-4 ring-white">
                      {step.id}
                    </span>
                  </motion.div>
                  <h3 className="mt-8 font-display text-2xl font-extrabold text-text-primary">{step.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-text-secondary">{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
