import { useEffect } from 'react'

// Fades elements marked with data-reveal into view once. Uses IntersectionObserver
// (no scroll listener), so it stays cheap on phones.
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        let i = 0
        entries.forEach((e) => {
          // Also reveal anything already scrolled past (e.g. page reloaded mid-scroll).
          if (!e.isIntersecting && e.boundingClientRect.top >= 0) return
          e.target.style.setProperty('--d', `${Math.min(i++, 5) * 80}ms`)
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
