// A tiny bridge so any component can drive the shared Lenis instance.
// useSmoothScroll registers the instance here; UI can call scrollToEl().
let lenis = null

export function registerLenis(instance) {
  lenis = instance
}

export function scrollToEl(target, options = {}) {
  const el =
    typeof target === 'string' ? document.querySelector(target) : target
  if (!el) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // When Lenis is running, let it own the smooth motion for a buttery result.
  if (lenis && !reduced) {
    lenis.scrollTo(el, { duration: 1.2, ...options })
    return
  }

  // Fallback (reduced-motion or Lenis not active): native scroll.
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}
