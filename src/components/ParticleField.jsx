import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

// Drifting gold dust across the whole page, rendered on a single canvas.
// Lightweight, GPU-friendly, and disabled under reduced-motion.
export function ParticleField() {
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const c = canvasRef.current
    if (!c) return
    const ctx = c.getContext('2d')

    let w, h, dpr
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = c.width = window.innerWidth * dpr
      h = c.height = window.innerHeight * dpr
    }
    resize()
    window.addEventListener('resize', resize)

    const N = 95
    const ps = []
    for (let i = 0; i < N; i++) {
      ps.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.6 + 0.4) * dpr,
        vy: -(Math.random() * 0.28 + 0.04) * dpr,
        vx: (Math.random() - 0.5) * 0.16 * dpr,
        a: Math.random() * 0.55 + 0.18,
        tw: Math.random() * 6.28,
      })
    }

    let raf
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i]
        p.y += p.vy
        p.x += p.vx
        p.tw += 0.018
        if (p.y < -12) {
          p.y = h + 12
          p.x = Math.random() * w
        }
        const tw = Math.sin(p.tw) * 0.4 + 0.6
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, 6.2832)
        ctx.fillStyle = 'rgba(255,217,138,' + (p.a * tw).toFixed(3) + ')'
        ctx.shadowColor = 'rgba(247,122,30,.85)'
        ctx.shadowBlur = 8 * dpr
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  if (reduced) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[3] h-full w-full"
    />
  )
}
