'use client'

import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { FadeIn } from '@/components/animations/FadeIn'
import { LiveChart } from '@/components/landing/LiveChart'
import { Bot, Flame, Gamepad2, LineChart, Trophy, Zap } from 'lucide-react'

// ─── Mini demos ───────────────────────────────────────────────────────────────

const LessonDemo: React.FC = () => {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-4 shadow-lg ring-1 ring-black/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-xl">📊</div>
            <div>
              <p className="text-sm font-bold text-text-primary">Lesson 5: The P/E Ratio</p>
              <p className="text-xs text-text-secondary">5 min · Beginner</p>
            </div>
          </div>
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.4, type: 'spring' }}
            className="rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-white"
          >
            +50 XP
          </motion.span>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-mint"
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, ease: 'easeOut', delay: 0.2 }}
          />
        </div>
      </div>
      <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-lg ring-1 ring-black/5">
        {days.map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.08 }}
            className="flex flex-col items-center gap-1"
          >
            <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm ${i < 6 ? 'bg-accent-orange/15' : 'bg-gray-100'}`}>
              {i < 6 ? '🔥' : '·'}
            </span>
            <span className="text-[10px] font-semibold text-text-secondary">{d}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

const CHAT = [
  { q: 'What is a dividend?', a: "A slice of a company's profit paid to shareholders — a thank-you for owning the stock! 💰" },
  { q: 'Is Grab a good buy?', a: "Let's check its revenue growth and P/E together, then you decide 🧐" },
  { q: 'What does ETF mean?', a: 'Exchange-Traded Fund: a basket of stocks you can buy in one go 🧺' },
]

const ChatDemo: React.FC = () => {
  const reduceMotion = useReducedMotion()
  const [i, setI] = useState(0)
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    if (reduceMotion) { setTyping(false); return }
    setTyping(true)
    const t1 = setTimeout(() => setTyping(false), 1300)
    const t2 = setTimeout(() => setI((n) => (n + 1) % CHAT.length), 5200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [i, reduceMotion])

  return (
    <div className="flex min-h-[200px] flex-col justify-end gap-3">
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="space-y-3">
          <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-violet px-4 py-2.5 text-sm font-medium text-white shadow-lg">
            {CHAT[i].q}
          </div>
          <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-sm text-text-primary shadow-lg ring-1 ring-black/5">
            {typing ? (
              <span className="flex gap-1 py-1">
                {[0, 1, 2].map((d) => (
                  <motion.span key={d} className="h-2 w-2 rounded-full bg-violet/60"
                    animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: d * 0.15 }} />
                ))}
              </span>
            ) : (
              CHAT[i].a
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

const LeaderboardDemo: React.FC = () => {
  const reduceMotion = useReducedMotion()
  const [swap, setSwap] = useState(false)
  useEffect(() => {
    if (reduceMotion) return
    const t = setInterval(() => setSwap((s) => !s), 2600)
    return () => clearInterval(t)
  }, [reduceMotion])

  const base = [
    { name: 'Sarah K.', pct: '+24.5%', you: false },
    { name: 'You', pct: '+18.2%', you: true },
    { name: 'Mike R.', pct: '+15.8%', you: false },
  ]
  const rows = swap ? [base[1], base[0], base[2]].map((r, i) => (i === 0 ? { ...r, pct: '+25.1%' } : r)) : base
  const medals = ['🥇', '🥈', '🥉']

  return (
    <div className="space-y-2">
      {rows.map((r, i) => (
        <motion.div
          layout
          key={r.name}
          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
          className={`flex items-center justify-between rounded-xl px-3 py-2.5 shadow-sm ${r.you ? 'bg-accent-yellow text-ink ring-2 ring-accent-yellow/50' : 'bg-white ring-1 ring-black/5'}`}
        >
          <span className="flex items-center gap-2 text-sm font-semibold">
            <span className="text-lg">{medals[i]}</span>
            {r.name}
          </span>
          <span className={`text-sm font-bold ${r.you ? '' : 'text-primary'}`}>{r.pct}</span>
        </motion.div>
      ))}
    </div>
  )
}

const SimDemo: React.FC = () => (
  <div className="rounded-2xl bg-ink p-5 text-white shadow-2xl ring-1 ring-white/10">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs text-white/50">Virtual balance</p>
        <p className="font-display text-2xl font-extrabold">$100,000</p>
      </div>
      <div className="flex gap-2">
        <span className="rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-ink">Buy</span>
        <span className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold">Sell</span>
      </div>
    </div>
    <LiveChart className="mt-3 w-full" height={110} start={60} intervalMs={900} />
    <div className="mt-3 flex gap-2 text-xs">
      {['1D', '1W', '1M', '1Y'].map((p, i) => (
        <span key={p} className={`rounded-md px-2.5 py-1 font-semibold ${i === 1 ? 'bg-white/15' : 'text-white/50'}`}>{p}</span>
      ))}
    </div>
  </div>
)

// ─── Section ──────────────────────────────────────────────────────────────────

const CARDS = [
  {
    span: 'md:col-span-4',
    bg: 'bg-gradient-to-br from-primary/15 via-mint/10 to-white',
    icon: Gamepad2,
    iconBg: 'bg-primary',
    tag: 'Gamified learning',
    title: '5-minute lessons that feel like levelling up',
    body: 'Earn XP, unlock badges and keep your streak alive. Like Duolingo, but for your money.',
    chips: ['Micro-lessons', 'XP & badges', 'Daily streaks'],
    demo: <LessonDemo />,
  },
  {
    span: 'md:col-span-2',
    bg: 'bg-gradient-to-br from-violet/15 via-accent-blue/10 to-white',
    icon: Bot,
    iconBg: 'bg-violet',
    tag: 'AI coach',
    title: 'Ask anything, 24/7',
    body: 'Instant answers in your language.',
    chips: [],
    demo: <ChatDemo />,
  },
  {
    span: 'md:col-span-2',
    bg: 'bg-gradient-to-br from-accent-yellow/25 via-accent-orange/10 to-white',
    icon: Trophy,
    iconBg: 'bg-accent-orange',
    tag: 'Compete',
    title: 'Climb the leaderboard',
    body: 'Weekly challenges with friends.',
    chips: [],
    demo: <LeaderboardDemo />,
  },
  {
    span: 'md:col-span-4',
    bg: 'bg-gradient-to-br from-accent-blue/15 via-primary/10 to-white',
    icon: LineChart,
    iconBg: 'bg-accent-blue',
    tag: 'Risk-free simulator',
    title: 'Trade real SEA stocks with $100K of play money',
    body: 'Real market data from GoTo, Grab, Sea and more. Make mistakes here, not with your savings.',
    chips: ['$100K virtual cash', 'Real market data', 'Zero risk'],
    demo: <SimDemo />,
  },
]

export const Features: React.FC = () => {
  return (
    <section id="features" className="relative scroll-mt-20 overflow-hidden bg-background-gray py-24">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-violet/10 blur-3xl" />

      <Container className="relative">
        <FadeIn>
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary-dark">
              <Zap size={14} /> Your personal investment gym
            </span>
            <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-text-primary md:text-5xl">
              Everything you need to go from <span className="text-primary">zero</span> to <span className="text-violet">confident</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-6">
          {CARDS.map((c, i) => {
            const Icon = c.icon
            const wide = c.span === 'md:col-span-4'
            return (
              <motion.div
                key={c.tag}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: (i % 2) * 0.12, duration: 0.55 }}
                whileHover={{ y: -6 }}
                className={`${c.span} ${c.bg} group relative overflow-hidden rounded-[2rem] border border-white bg-white p-7 shadow-card transition-shadow hover:shadow-2xl md:p-8`}
              >
                <div className={`grid h-full gap-8 ${wide ? 'lg:grid-cols-2 lg:items-center' : ''}`}>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${c.iconBg} text-white shadow-lg transition-transform group-hover:rotate-[-8deg] group-hover:scale-110`}>
                        <Icon size={22} />
                      </span>
                      <span className="text-sm font-bold uppercase tracking-wider text-text-secondary">{c.tag}</span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight text-text-primary md:text-[1.7rem]">
                      {c.title}
                    </h3>
                    <p className="mt-3 text-text-secondary">{c.body}</p>
                    {c.chips.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {c.chips.map((chip) => (
                          <span key={chip} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-text-primary shadow-sm ring-1 ring-black/5">
                            ✓ {chip}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>{c.demo}</div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <FadeIn delay={0.2}>
          <p className="mt-10 flex items-center justify-center gap-2 text-sm text-text-secondary">
            <Flame size={16} className="text-accent-orange" /> Built to make learning a daily habit — not a chore.
          </p>
        </FadeIn>
      </Container>
    </section>
  )
}
