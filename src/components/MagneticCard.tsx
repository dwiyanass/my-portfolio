import React, { useCallback, useEffect, useRef } from 'react'

interface MagneticCardProps {
  children: React.ReactNode
  className?: string
  /** Maximum magnetic pull in pixels */
  strength?: number
  /** Maximum subtle 3D tilt in degrees */
  tilt?: number
  /** Subtle hover lift scale */
  scale?: number
}

/**
 * Smooth, fluid spring-damped Magnetic Card wrapper.
 * Uses a stationary outer hit-zone so bounding-box math never jitters at card edges,
 * while the inner layer glides with rAF lerp physics, gentle 3D tilt, and cursor sheen.
 */
export const MagneticCard: React.FC<MagneticCardProps> = ({
  children,
  className = '',
  strength = 9,
  tilt = 4.5,
  scale = 1.018,
}) => {
  const hitRef = useRef<HTMLDivElement | null>(null)
  const cardRef = useRef<HTMLDivElement | null>(null)
  const sheenRef = useRef<HTMLDivElement | null>(null)

  const stateRef = useRef({
    active: false,
    rafId: 0,
    x: 0,
    y: 0,
    rx: 0,
    ry: 0,
    s: 1,
    gx: 50,
    gy: 50,
    go: 0,
    tx: 0,
    ty: 0,
    trx: 0,
    try_: 0,
    ts: 1,
    tgx: 50,
    tgy: 50,
    tgo: 0,
  })

  const canAnimate = useCallback(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches
  }, [])

  const ensureRunning = useCallback(() => {
    const st = stateRef.current
    if (st.rafId) return

    if (cardRef.current) {
      cardRef.current.style.willChange = 'transform'
    }

    const step = () => {
      const card = cardRef.current
      const sheen = sheenRef.current

      const ease = st.active ? 0.13 : 0.085
      st.x += (st.tx - st.x) * ease
      st.y += (st.ty - st.y) * ease
      st.rx += (st.trx - st.rx) * ease
      st.ry += (st.try_ - st.ry) * ease
      st.s += (st.ts - st.s) * ease
      st.gx += (st.tgx - st.gx) * 0.16
      st.gy += (st.tgy - st.gy) * 0.16
      st.go += (st.tgo - st.go) * 0.12

      if (card) {
        card.style.transform = `perspective(900px) translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px, 0) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(2)}deg) scale3d(${st.s.toFixed(4)}, ${st.s.toFixed(4)}, 1)`
      }

      if (sheen) {
        sheen.style.opacity = st.go.toFixed(3)
        sheen.style.background = `radial-gradient(280px circle at ${st.gx.toFixed(1)}% ${st.gy.toFixed(1)}%, rgba(244, 255, 125, 0.24), rgba(255, 255, 255, 0.14) 42%, transparent 74%)`
      }

      const settled =
        !st.active &&
        Math.abs(st.x) < 0.04 &&
        Math.abs(st.y) < 0.04 &&
        Math.abs(st.rx) < 0.04 &&
        Math.abs(st.ry) < 0.04 &&
        Math.abs(st.s - 1) < 0.0005 &&
        st.go < 0.005

      if (settled) {
        st.x = 0
        st.y = 0
        st.rx = 0
        st.ry = 0
        st.s = 1
        st.go = 0
        st.rafId = 0
        if (card) {
          card.style.transform = ''
          card.style.willChange = ''
        }
        if (sheen) {
          sheen.style.opacity = '0'
        }
        return
      }

      st.rafId = window.requestAnimationFrame(step)
    }

    st.rafId = window.requestAnimationFrame(step)
  }, [])

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!canAnimate()) return
      const hit = hitRef.current
      if (!hit) return

      const rect = hit.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      const clampedX = Math.max(-1, Math.min(1, nx))
      const clampedY = Math.max(-1, Math.min(1, ny))

      const st = stateRef.current
      st.active = true
      st.tx = clampedX * strength
      st.ty = clampedY * strength
      st.trx = -clampedY * tilt
      st.try_ = clampedX * tilt
      st.ts = scale
      st.tgx = ((e.clientX - rect.left) / rect.width) * 100
      st.tgy = ((e.clientY - rect.top) / rect.height) * 100
      st.tgo = 1

      ensureRunning()
    },
    [canAnimate, ensureRunning, scale, strength, tilt],
  )

  const handlePointerLeave = useCallback(() => {
    const st = stateRef.current
    st.active = false
    st.tx = 0
    st.ty = 0
    st.trx = 0
    st.try_ = 0
    st.ts = 1
    st.tgo = 0
    ensureRunning()
  }, [ensureRunning])

  useEffect(() => {
    const st = stateRef.current
    return () => {
      if (st.rafId) {
        window.cancelAnimationFrame(st.rafId)
      }
    }
  }, [])

  return (
    <div
      ref={hitRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative ${className}`.trim()}
    >
      <div ref={cardRef} className="magnetic-card relative h-full w-full rounded-[inherit]">
        {children}
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 z-20 mix-blend-soft-light"
        />
      </div>
    </div>
  )
}
