import { asset } from '../asset.js'

// The locked box from Week 0 in 3D: open box, key, front panel, so the key rises from inside it.
// Rendered from KEYS-Brand/hero-key/set.html (?s=box&l=back|key|front).
export default function KeyBox() {
  return (
    <div className="kbox3" aria-hidden="true">
      <img src={asset('/img/box3d-back.webp')} alt="" />
      <div className="kbox3-key"><img src={asset('/img/box3d-key.webp')} alt="" /></div>
      <img src={asset('/img/box3d-front.webp')} alt="" />
    </div>
  )
}
