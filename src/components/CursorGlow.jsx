import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

// A soft golden diya glow that trails the pointer, like a flame leaving faint embers.
// Pointer-only, disabled under reduced-motion and on touch devices.
export function CursorGlow() {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const g = ref.current
    if (!g) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    let tx = window.innerWidth / 2
    let ty = window.innerHeight / 2
    let x = tx
    let y = ty

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
    }
    window.addEventListener('pointermove', onMove)

    let raf
    const loop = () => {
      x += (tx - x) * 0.12
      y += (ty - y) * 0.12
      g.style.transform = `translate(${x - 300}px, ${y - 300}px)`
      raf = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [reduced])

  if (reduced) return null

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[4] h-[600px] w-[600px] rounded-full will-change-transform"
      style={{
        mixBlendMode: 'screen',
        background:
          'radial-gradient(circle, rgba(247,122,30,.12), rgba(231,178,60,.05) 35%, transparent 62%)',
      }}
    />
  )
}
