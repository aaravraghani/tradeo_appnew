'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { FadeIn } from '@/components/animations/FadeIn'
import { PAIN_POINTS } from '@/lib/constants'
import { ArrowDown, Check } from 'lucide-react'

const TINTS = [
  'from-accent-orange/20 to-accent-yellow/10',
  'from-accent-red/20 to-pink-400/10',
  'from-violet/20 to-accent-blue/10',
]

export const ProblemStatement: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <Container>
        <FadeIn>
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="inline-block rounded-full bg-accent-orange/10 px-4 py-1.5 text-sm font-semibold text-accent-orange">
              Sound familiar? 🤔
            </span>
            <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-text-primary md:text-5xl">
              Investing shouldn&apos;t feel <span className="italic text-accent-red">overwhelming</span>
            </h2>
            <p className="mt-4 text-lg text-text-secondary">
              We heard you. So we flipped every frustration into something fun.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PAIN_POINTS.map((point, index) => (
            <motion.div
              key={point.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              whileHover={{ y: -8, rotate: index === 1 ? 0 : index === 0 ? -1 : 1 }}
              className="group relative overflow-hidden rounded-3xl border border-divider bg-white p-8 shadow-card transition-shadow hover:shadow-2xl"
            >
              <div className={`absolute inset-0 -z-0 bg-gradient-to-br ${TINTS[index % TINTS.length]} opacity-60 transition-opacity group-hover:opacity-100`} />
              <div className="relative">
                <motion.div
                  className="text-6xl"
                  whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {point.emoji}
                </motion.div>
                <p className="mt-5 text-lg font-semibold text-text-primary/70 line-through decoration-accent-red/60 decoration-2">
                  {point.text}
                </p>
                <div className="my-4 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow">
                  <ArrowDown size={16} className="text-text-secondary transition-transform group-hover:translate-y-0.5" />
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-white/80 p-4 ring-1 ring-primary/20 backdrop-blur">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <p className="font-semibold text-text-primary">{point.fix}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
