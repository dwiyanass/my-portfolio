import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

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
