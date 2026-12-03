import React from 'react'
import { TICKER_STOCKS } from '@/lib/constants'

/** Endless scrolling strip of (illustrative) SEA stock moves. */
export const TickerTape: React.FC = () => {
  const items = [...TICKER_STOCKS, ...TICKER_STOCKS]
  return (
    <div className="relative border-y border-white/10 bg-ink-light py-4" aria-label="Sample Southeast Asian stocks">
      <div className="mask-fade-edges group flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee gap-10 pr-10 group-hover:[animation-play-state:paused]">
          {items.map((s, i) => {
            const up = s.change >= 0
            return (
              <div key={`${s.symbol}-${i}`} className="flex shrink-0 items-center gap-3 font-mono text-sm" aria-hidden={i >= TICKER_STOCKS.length}>
                <span className="font-bold text-white">{s.symbol}</span>
                <span className="text-white/50">{s.price.toLocaleString('en-US')}</span>
                <span className={`rounded-md px-1.5 py-0.5 text-xs font-bold ${up ? 'bg-primary/15 text-primary' : 'bg-accent-red/15 text-accent-red'}`}>
                  {up ? '▲' : '▼'} {Math.abs(s.change).toFixed(1)}%
                </span>
              </div>
            )
          })}
        </div>
      </div>
      <p className="mt-2 text-center text-[10px] uppercase tracking-[0.2em] text-white/30">Sample prices · practise with real market data inside the app</p>
    </div>
  )
}
