import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { asset } from '../asset.js'

// Seats still open: shown as white marks until real partners sign.
const SEATS = [['Banking', 'bank'], ['Telecom', 'phone'], ['Logistics', 'truck'], ['Hospitality', 'food'], ['Foundations', 'heart'], ['Media', 'video']]

// A signed partner's logo, turned white. A logo with a solid background would become a white block, so that one shows its name.
function Mark({ p }) {
  const [solid, setSolid] = useState(false)
  function check(e) {
    const c = document.createElement('canvas'); c.width = c.height = 8
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(e.target, 0, 0, 8, 8)
    const d = x.getImageData(0, 0, 8, 8).data
    if ([0, 7, 56, 63].every(i => d[i * 4 + 3] > 250)) setSolid(true)
  }
  return p.has_logo && !solid ? <img src={`/api/public/logo/${p.id}`} alt={p.org} onLoad={check} /> : <b>{p.org}</b>
}

export default function PartnerBand({ partners }) {
  const n = partners.length
  // enough marks to fill the row, however few partners there are
  const row = n ? Array.from({ length: Math.ceil(6 / n) * n }, (_, i) => partners[i % n]) : SEATS
  return (
    <section className="h-back h-one">
      <img className="h-back-bg" src={asset('/img/vault-macro.jpg')} alt="" loading="lazy" />
      <div className="wrap">
        <div className="h-back-t">
          <h2 className="h2">Safe rooms.<br />Real doors.</h2>
          <p>Training happens in safe, supervised spaces in Amman, after school. Vetted adults, two-adult rule, female staff always present, and photos only with consent.</p>
          <Link to="/parents" className="btn btn-line">For parents</Link>
        </div>
        <div className="h-back-t">
          <h2 className="h2">Who backs<br />the season</h2>
          <p>{n ? 'The companies and organisations that put real problems, and real keys, in students\' hands.' : 'Seats are open for season one. Bring one real problem, and five students will spend eight weeks earning the keys to open it.'}</p>
          <Link to="/partners" className="btn btn-line">Become a partner</Link>
        </div>
        <div className="h-logos">
          <div style={{ '--t': `${row.length * 5}s` }}>
            {[0, 1].map(c => (
              <ul key={c} aria-hidden={c === 1}>
                {row.map((p, i) => <li key={i} aria-hidden={n > 0 && i >= n}>{n ? <Mark p={p} /> : <><Icon name={p[1]} size={38} weight="light" /><b>{p[0]}</b></>}</li>)}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
