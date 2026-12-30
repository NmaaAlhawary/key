import { useEffect, useRef } from 'react'
import { asset } from '../asset.js'

// A short silent film that starts when it is seen and rests on its last frame. Starts again next time it comes into view.
export default function Clip({ film, poster, className, active = true }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    v.muted = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let seen = false
    const io = new IntersectionObserver(([e]) => {
      const now = e.isIntersecting && active
      if (now && !seen) { v.currentTime = 0; v.play().catch(() => {}) }
      if (!e.isIntersecting) { v.pause() }
      seen = now
    }, { threshold: [0, .5] })
    io.observe(v)
    return () => io.disconnect()
  }, [active])
  return <video ref={ref} src={asset(film)} poster={asset(poster)} className={className} muted playsInline preload="metadata" aria-hidden="true" />
}
