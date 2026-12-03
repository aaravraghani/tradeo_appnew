'use client'

import React, { useCallback, useState } from 'react'
import { SignUpButton } from '@clerk/nextjs'
import { motion, useReducedMotion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { LiveChart } from '@/components/landing/LiveChart'
import { APP_DESCRIPTION } from '@/lib/constants'
import { ArrowRight, Play, Sparkles, Flame, Trophy, TrendingUp, Zap } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.1 + i * 0.1, duration: 0.6, ease: 'easeOut' } }),
}

const FloatingChip: React.FC<{
  className: string
  delay?: number
  children: React.ReactNode
}> = ({ className, delay = 0, children }) => {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -12, 0] }}
      transition={{
        opacity: { delay: 0.6 + delay, duration: 0.4 },
        scale: { delay: 0.6 + delay, type: 'spring', stiffness: 260, damping: 16 },
        y: { delay: 1 + delay, duration: 4 + delay, repeat: Infinity, ease: 'easeInOut' },
      }}
      className={`absolute z-20 rounded-2xl px-4 py-2.5 text-sm font-semibold shadow-2xl backdrop-blur-md ${className}`}
    >
      {children}
    </motion.div>
  )
}

const PhoneMockup: React.FC = () => {
  const [value, setValue] = useState(112450)
  const [pct, setPct] = useState(12.45)

  const onTick = useCallback((last: number, first: number) => {
    setValue(Math.round(100000 * (last / 100)))
    setPct(((last - first) / first) * 100 + 9)
  }, [])

  const up = pct >= 0

  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      {/* Glow behind phone */}
      <div className="absolute -inset-10 rounded-[3rem] bg-gradient-to-tr from-primary/40 via-violet/30 to-mint/30 blur-3xl" />

      <div className="relative rounded-[2.75rem] border border-white/15 bg-gradient-to-b from-white/15 to-white/5 p-2.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-ink-light">
          {/* Notch */}
          <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />

          <div className="space-y-4 px-5 pb-6 pt-10 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-white/50">Welcome back 👋</p>
                <p className="font-display text-base font-bold">Your Portfolio</p>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-accent-orange/20 px-2.5 py-1 text-xs font-bold text-accent-orange">
                <Flame size={14} /> 7
              </div>
            </div>

            <div>
              <p className="font-display text-3xl font-extrabold tabular-nums">
                ${value.toLocaleString('en-US')}
              </p>
              <p className={`text-sm font-semibold tabular-nums ${up ? 'text-primary' : 'text-accent-red'}`}>
                {up ? '▲' : '▼'} {Math.abs(pct).toFixed(2)}% all time
              </p>
            </div>

            <div className="-mx-1">
              <LiveChart className="w-full" height={90} onTick={onTick} />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { s: 'GOTO', c: '+8.3%', e: '🛵' },
                { s: 'GRAB', c: '+15.7%', e: '🚗' },
              ].map((h) => (
                <div key={h.s} className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                  <p className="text-xs text-white/50">{h.e} {h.s}</p>
                  <p className="text-sm font-bold text-primary">{h.c}</p>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-white/60">Level 4 · Investor</span>
                <span className="font-semibold text-mint">850 / 1000 XP</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary via-mint to-violet"
                  initial={{ width: '10%' }}
                  animate={{ width: '85%' }}
                  transition={{ delay: 0.8, duration: 1.6, ease: 'easeOut' }}
                />
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-primary to-emerald-500 p-3.5 text-ink">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/30 text-lg">🎯</div>
              <div className="flex-1">
                <p className="text-sm font-bold">Daily Mission</p>
                <p className="text-xs font-medium opacity-80">Complete 2 lessons · +100 XP</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FloatingChip className="-right-4 top-16 bg-primary text-ink sm:-right-10" delay={0}>
        <span className="flex items-center gap-1.5"><Zap size={16} /> +50 XP</span>
      </FloatingChip>
      <FloatingChip className="-left-4 top-1/2 border border-white/15 bg-white/10 text-white sm:-left-14" delay={0.4}>
        <span className="flex items-center gap-1.5"><Trophy size={16} className="text-accent-yellow" /> Badge unlocked!</span>
      </FloatingChip>
      <FloatingChip className="-bottom-5 right-2 border border-white/15 bg-white/10 text-white sm:-right-8" delay={0.8}>
        <span className="flex items-center gap-1.5"><TrendingUp size={16} className="text-primary" /> You're #2 this week</span>
      </FloatingChip>
    </div>
  )
}

export const Hero: React.FC = () => {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-24 pt-32 text-white lg:pb-32 lg:pt-40">
      {/* Animated colour blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-[28rem] w-[28rem] animate-blob rounded-full bg-primary/30 blur-[110px]" />
        <div className="absolute right-[-10rem] top-32 h-[32rem] w-[32rem] animate-blob rounded-full bg-violet/30 blur-[120px] [animation-delay:-6s]" />
        <div className="absolute bottom-[-10rem] left-1/3 h-[26rem] w-[26rem] animate-blob rounded-full bg-mint/20 blur-[110px] [animation-delay:-12s]" />
        <div className="bg-grid mask-radial absolute inset-0" />
      </div>

      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <motion.div custom={0} variants={fadeUp} initial="hidden" animate="show"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Now live in Southeast Asia
            </motion.div>

            <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="show"
              className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[3.5rem] xl:text-[3.9rem]"
            >
              Learn to invest <br className="hidden sm:block" />
              like{' '}
              <span className="relative inline-block whitespace-nowrap">
                <span className="text-gradient">playing a game</span>
                <svg className="absolute -bottom-3 left-0 w-full" viewBox="0 0 300 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 11 C 60 3, 120 3, 170 8 S 260 14, 297 5"
                    stroke="url(#underline)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    pathLength={1}
                    className="animate-draw"
                  />
                  <defs>
                    <linearGradient id="underline" x1="0" x2="300" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#00E676" />
                      <stop offset="1" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </motion.h1>

            <motion.p custom={2} variants={fadeUp} initial="hidden" animate="show"
              className="mx-auto mt-8 max-w-xl text-lg text-white/70 lg:mx-0"
            >
              {APP_DESCRIPTION}
            </motion.p>

            <motion.div custom={3} variants={fadeUp} initial="hidden" animate="show"
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <SignUpButton mode="modal">
                <button className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-2xl bg-primary px-8 text-lg font-bold text-ink shadow-[0_0_40px_-5px_rgba(0,230,118,0.7)] transition-all hover:scale-[1.03] hover:shadow-[0_0_60px_-5px_rgba(0,230,118,0.9)] active:scale-95">
                  <span className="absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                  <Sparkles size={20} className="mr-2" />
                  Start Learning Free
                  <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
                </button>
              </SignUpButton>
              <a
                href="#features"
                className="group inline-flex h-14 items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-7 text-lg font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
              >
                <span className="mr-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-transform group-hover:scale-110">
                  <Play size={14} className="fill-white" />
                </span>
                See How It Works
              </a>
            </motion.div>

            <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show"
              className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/60 lg:justify-start"
            >
              {['100% free to start', 'No credit card', 'Made for ages 18–25'].map((t) => (
                <span key={t} className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-xs text-primary">✓</span>
                  {t}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.3, duration: 0.9, type: 'spring', stiffness: 60 }}
            className="relative px-6"
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
