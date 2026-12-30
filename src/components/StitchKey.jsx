import { asset } from '../asset.js'

// The 3D gold key with `teeth` earned teeth (0 to 6); teeth still to earn are dark.
// Rendered from KEYS-Brand/hero-key/set.html (?s=key&n=0..6).
export default function StitchKey({ teeth = 1, size = 150, animate = true, className = '' }) {
  return (
    <span className={`skey skey3d ${animate ? 'stitch-anim' : ''} ${className}`} style={{ width: size }} aria-hidden="true">
      <img src={asset(`/img/key3d-${teeth}.webp`)} width="852" height="336" alt="" />
    </span>
  )
}
