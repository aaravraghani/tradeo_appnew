'use client'

import React, { useEffect, useId, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// Deterministic starting series so server and client render the same markup.
function seedSeries(length: number, start: number) {
  const out: number[] = []
  let v = start
  for (let i = 0; i < length; i++) {
    v += Math.sin(i * 1.7) * 1.4 + Math.cos(i * 0.6) * 0.9 + 0.35
    out.push(v)
  }
  return out
}

interface LiveChartProps {
  points?: number
  start?: number
  height?: number
  intervalMs?: number
  color?: string
  className?: string
  onTick?: (last: number, first: number) => void
}

/** A small random-walk line chart that keeps moving, to make mockups feel alive. */
export const LiveChart: React.FC<LiveChartProps> = ({
  points = 28,
  start = 100,
  height = 96,
  intervalMs = 1100,
  color = '#00E676',
  className = '',
  onTick,
}) => {
  const id = useId().replace(/:/g, '')
  const reduceMotion = useReducedMotion()
  const [series, setSeries] = useState(() => seedSeries(points, start))

  useEffect(() => {
    if (reduceMotion) return
    const t = setInterval(() => {
      setSeries((prev) => {
        const last = prev[prev.length - 1]
        // Gentle upward drift so the story stays positive
        const next = last + (Math.random() - 0.42) * 3
        return [...prev.slice(1), next]
      })
    }, intervalMs)
    return () => clearInterval(t)
  }, [intervalMs, reduceMotion])

  useEffect(() => {
    onTick?.(series[series.length - 1], series[0])
  }, [series, onTick])

  const width = 300
  const min = Math.min(...series)
  const max = Math.max(...series)
  const range = max - min || 1
  const pad = 8
  const coords = series.map((v, i) => [
    (i / (series.length - 1)) * width,
    pad + (1 - (v - min) / range) * (height - pad * 2),
  ])
  const line = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `${line} L${width},${height} L0,${height} Z`
  const [lx, ly] = coords[coords.length - 1]

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={className}
      style={{ height }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`fill-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#fill-${id})`} style={{ transition: 'd 0.9s ease' }} />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        style={{ transition: 'd 0.9s ease' }}
      />
      <circle cx={lx} cy={ly} r="4" fill={color} style={{ transition: 'cx 0.9s ease, cy 0.9s ease' }} />
      <circle cx={lx} cy={ly} r="9" fill={color} opacity="0.25" className="animate-pulse-soft" style={{ transition: 'cx 0.9s ease, cy 0.9s ease' }} />
    </svg>
  )
}
