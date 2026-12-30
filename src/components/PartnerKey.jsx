import { asset } from '../asset.js'

// 3D gold marks for the four partner kinds, cut from the same cubes as the key.
// Rendered from KEYS-Brand/hero-key/set.html (?s=mark&m=lock|master|spare|locksmith).
const RATIO = { master: 164 / 84, spare: 164 / 76, locksmith: 68 / 84, lock: 68 / 84 }

export default function PartnerKey({ kind = 'master', height = 54, className = '' }) {
  return <img className={`pkey ${className}`} src={asset(`/img/mark3d-${kind}.webp`)} height={height} width={Math.round(height * RATIO[kind])} alt="" aria-hidden="true" />
}
