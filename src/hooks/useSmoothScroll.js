import { useEffect } from 'react'
import Lenis from 'lenis'
import { registerLenis } from '../lib/scroll'

// Buttery smooth scrolling that makes the whole journey feel premium.
// Skipped entirely when the visitor prefers reduced motion.
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    registerLenis(lenis)

    let raf
    const loop = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      registerLenis(null)
    }
  }, [enabled])
}
