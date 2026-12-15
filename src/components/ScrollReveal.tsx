import React, { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  /** Stagger delay in milliseconds */
  delay?: number
  /** Fade-up travel distance in pixels */
  distance?: number
  /** Transition duration in milliseconds */
  duration?: number
  /** Trigger animation only once (default: true) */
  once?: boolean
}

/**
 * Fluid scroll-triggered Fade Up reveal using IntersectionObserver.
 * GPU-accelerated (opacity + translate3d), respects prefers-reduced-motion,
 * and avoids conflicting with inner card hover transforms.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  distance = 26,
  duration = 700,
  once = true,
}) => {
  const ref = useRef<HTMLDivElement | null>(null)
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const el = ref.current
    if (!el || isVisible) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true)
      return
    }

    // Reveal scrolled-past elements immediately; smoothly Fade Up elements already in view
    const rect = el.getBoundingClientRect()
    if (rect.bottom < 0) {
      setIsVisible(true)
      return
    }
    if (rect.top < window.innerHeight * 0.96) {
      let innerFrame = 0
      const outerFrame = window.requestAnimationFrame(() => {
        innerFrame = window.requestAnimationFrame(() => setIsVisible(true))
      })
      return () => {
        window.cancelAnimationFrame(outerFrame)
        window.cancelAnimationFrame(innerFrame)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true)
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            setIsVisible(false)
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -6% 0px',
      },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [isVisible, once])

  const revealStyle = {
    '--reveal-delay': `${delay}ms`,
    '--reveal-y': `${distance}px`,
    '--reveal-duration': `${duration}ms`,
  } as React.CSSProperties

  return (
    <div
      ref={ref}
      style={revealStyle}
      className={`scroll-fade-up ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  )
}

/**
 * Initializes Lenis butter-smooth inertial scrolling and smooth anchor navigation.
 * Automatically pauses while a modal/lightbox is open and respects prefers-reduced-motion.
 */
export function useSmoothScroll(paused: boolean) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      smoothWheel: true,
    })

    lenisRef.current = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }
    rafId = window.requestAnimationFrame(raf)

    // Intercept same-page anchor clicks (#about, #brand-sync, etc.) for fluid Lenis glide
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href || href === '#') return

      const destination = document.querySelector<HTMLElement>(href)
      if (!destination) return

      event.preventDefault()
      const offset = href === '#top' ? 0 : -72
      lenis.scrollTo(destination, {
        offset,
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      })

      // Keep URL hash in sync without abrupt browser jump
      if (window.history.pushState) {
        window.history.pushState(null, '', href)
      }
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (paused) {
      lenis.stop()
    } else {
      lenis.start()
    }
  }, [paused])
}
