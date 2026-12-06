import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'

// Floating back-to-top button with a ring that fills as you scroll.
export default function ScrollTop() {
  const [show, setShow] = useState(false)
  const btn = useRef(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      btn.current?.style.setProperty('--p', max > 0 ? Math.min(y / max, 1).toFixed(3) : '0')
      // Hidden near the footer, which has its own Back to top button.
      setShow(y > 500 && max - y > 320)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <button
      ref={btn}
      type="button"
      className={`to-top ${show ? 'is-visible' : ''}`}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <svg className="to-top-ring" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="tt-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#2f7bff" />
          </linearGradient>
        </defs>
        <circle className="track" cx="24" cy="24" r="22" />
        <circle className="bar" cx="24" cy="24" r="22" pathLength="100" />
      </svg>
      <ArrowUp size={18} />
    </button>
  )
}
