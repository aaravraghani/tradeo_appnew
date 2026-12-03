'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { SignInButton, SignUpButton, UserButton, useAuth } from '@clerk/nextjs'
import { Menu, X } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { APP_NAME, NAV_LINKS } from '@/lib/constants'
import { cn } from '@/lib/utils'

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isSignedIn } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Over the dark hero the header is transparent with light text; once scrolled it turns solid.
  const solid = scrolled || mobileMenuOpen

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <Container
        className={cn(
          'rounded-2xl transition-all duration-300',
          solid ? 'bg-white/90 shadow-lg ring-1 ring-black/5 backdrop-blur-md' : 'bg-transparent'
        )}
      >
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="group flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-mint font-display text-xl font-extrabold text-ink shadow-[0_0_20px_-2px_rgba(0,230,118,0.6)] transition-transform group-hover:rotate-[-8deg]">
              T
            </div>
            <span className={cn('font-display text-xl font-extrabold transition-colors', solid ? 'text-text-primary' : 'text-white')}>
              {APP_NAME}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                  solid ? 'text-text-secondary hover:bg-primary/10 hover:text-primary-dark' : 'text-white/75 hover:bg-white/10 hover:text-white'
                )}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            {isSignedIn ? (
              <>
                <Link
                  href="/home"
                  className={cn('rounded-xl px-4 py-2 text-sm font-semibold transition-colors', solid ? 'text-primary-dark hover:bg-primary/10' : 'text-white hover:bg-white/10')}
                >
                  Dashboard
                </Link>
                <UserButton appearance={{ elements: { avatarBox: 'w-9 h-9' } }} />
              </>
            ) : (
              <>
                <SignInButton mode="modal">
                  <button className={cn('rounded-xl px-4 py-2 text-sm font-semibold transition-colors', solid ? 'text-text-primary hover:bg-black/5' : 'text-white hover:bg-white/10')}>
                    Log In
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-ink shadow-[0_0_24px_-4px_rgba(0,230,118,0.7)] transition-all hover:scale-105 active:scale-95">
                    Get Started
                  </button>
                </SignUpButton>
              </>
            )}
          </div>

          <button
            className={cn('md:hidden', solid ? 'text-text-primary' : 'text-white')}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-divider py-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="rounded-xl px-3 py-2.5 font-semibold text-text-primary hover:bg-primary/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-4">
                {isSignedIn ? (
                  <>
                    <Link href="/home" className="rounded-xl px-3 py-2.5 font-semibold text-primary-dark hover:bg-primary/10">
                      Dashboard
                    </Link>
                    <UserButton />
                  </>
                ) : (
                  <>
                    <SignInButton mode="modal">
                      <button className="w-full rounded-xl border border-divider py-3 font-semibold text-text-primary">Log In</button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                      <button className="w-full rounded-xl bg-primary py-3 font-bold text-ink">Get Started</button>
                    </SignUpButton>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </Container>
    </header>
  )
}
