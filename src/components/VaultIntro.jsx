import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { asset } from '../asset.js'

// The film is rendered in Blender: KEYS-Brand/vault-film/vault.py (wide and tall versions).
// It ends on the first hero photo. Plays when someone lands on the home page, once per visit. ?vault replays it.
const LANDED_HOME = window.location.pathname === import.meta.env.BASE_URL
const REPLAY = new URLSearchParams(window.location.search).has('vault')
let played = false

export function shouldPlay() {
  if (played || !LANDED_HOME || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try { return REPLAY || !sessionStorage.getItem('keys-vault') } catch { return false }
}

const FILM = window.matchMedia('(max-aspect-ratio: 4/5)').matches ? 'vault-tall' : 'vault-wide'

export default function VaultIntro({ onDone }) {
  const video = useRef(null)
  const end = useRef(() => {})
  const [phase, setPhase] = useState('load')   // load, play, out

  useEffect(() => {
    const root = document.documentElement, v = video.current
    root.classList.add('vault-on')
    let timer, over = false, started = false
    const finish = () => {
      if (over) return
      over = true; played = true
      try { sessionStorage.setItem('keys-vault', '1') } catch { /* private mode */ }
      setPhase('out'); root.classList.remove('vault-on')
      timer = setTimeout(onDone, 900)
    }
    end.current = finish
    const onPlay = () => { started = true; setPhase(p => p === 'load' ? 'play' : p) }
    const onKey = e => { if (['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); finish() } }
    v.addEventListener('playing', onPlay); v.addEventListener('ended', finish); v.addEventListener('error', finish)
    window.addEventListener('keydown', onKey)
    v.muted = true   // React does not write the attribute, and phones only autoplay muted video
    // the KEYS title from index.html is on top until about 2 s after loading; the film starts as it lifts
    const logo = setTimeout(() => v.play().catch(e => { if (e.name !== 'AbortError') finish() }), Math.max(0, 1950 - performance.now()))
    // a slow connection goes straight to the site, and a stalled film never traps anyone
    const slow = setTimeout(() => { if (!started) finish() }, 8000), cap = setTimeout(finish, 18000)
    return () => {
      over = true
      clearTimeout(timer); clearTimeout(logo); clearTimeout(slow); clearTimeout(cap)
      v.removeEventListener('playing', onPlay); v.removeEventListener('ended', finish); v.removeEventListener('error', finish)
      window.removeEventListener('keydown', onKey); root.classList.remove('vault-on')
    }
  }, [])

  return createPortal(
    <div className={`vault-intro ${phase}`}>
      <video ref={video} src={asset(`/film/${FILM}.mp4`)} muted playsInline preload="auto" aria-hidden="true" />
      <button type="button" onClick={() => end.current()}>Skip</button>
    </div>, document.body)
}
