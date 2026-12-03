'use client'

import React, { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { FadeIn } from '@/components/animations/FadeIn'
import { STATS, COUNTRIES } from '@/lib/constants'

/** Counts up from 0 to the numeric part of e.g. "50M+" or "4.8★" when scrolled into view. */
const CountUp: React.FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduceMotion = useReducedMotion()
  const match = value.match(/^([\d.]+)(.*)$/)
  const target = match ? parseFloat(match[1]) : 0
  const suffix = match ? match[2] : value
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0
  const [display, setDisplay] = useState(reduceMotion ? target : 0)

  useEffect(() => {
    if (!inView || !match) return
    if (reduceMotion) { setDisplay(target); return }
    const controls = animate(0, target, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, reduceMotion])

  if (!match) return <span ref={ref}>{value}</span>
  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(decimals)}
      {suffix}
    </span>
  )
}

const STAT_COLORS = ['text-primary', 'text-mint', 'text-accent-yellow', 'text-violet']

export const Stats: React.FC = () => {
  return (
    <section id="about" className="relative isolate scroll-mt-20 overflow-hidden bg-ink py-24 text-white">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial absolute inset-0" />
        <div className="absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      </div>

      <Container>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur transition-colors hover:bg-white/10 md:p-8"
            >
              <p className={`font-display text-4xl font-extrabold md:text-6xl ${STAT_COLORS[index % STAT_COLORS.length]}`}>
                <CountUp value={stat.value} />
              </p>
              <p className="mt-2 text-sm text-white/60 md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mx-auto mt-24 max-w-2xl text-center">
            <motion.div
              className="mx-auto mb-6 inline-block text-7xl"
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              🌏
            </motion.div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
              Built for <span className="text-gradient">Southeast Asia</span>
            </h2>
            <p className="mt-4 text-lg text-white/60">
              Learn in your language with local examples from GoTo, Grab, Sea Limited &amp; more.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 flex flex-wrap justify-center gap-3 md:gap-4">
          {COUNTRIES.map((country, index) => (
            <motion.div
              key={country.code}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + index * 0.08, type: 'spring', stiffness: 260, damping: 18 }}
              whileHover={{ y: -6, scale: 1.06 }}
              className="flex cursor-default items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur transition-colors hover:border-primary/50 hover:bg-primary/10"
            >
              <span className="text-3xl">{country.flag}</span>
              <span className="font-semibold">{country.name}</span>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-white/40">…with more countries coming soon</p>
      </Container>
    </section>
  )
}
