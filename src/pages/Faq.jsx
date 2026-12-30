import { Link } from 'react-router-dom'
import { FAQ } from '../content.js'
import { useSettings } from '../useSettings.js'

export default function Faq() {
  const s = useSettings()
  return (
    <section className="sec x-open x-faq">
      <div className="wrap x-side">
        <div className="x-stick">
          <h1 className="h2">Good questions</h1>
          <p className="lead">Is yours missing? Ask us and we will reply by email.</p>
          <Link to="/contact" className="btn btn-gold">Ask a question</Link>
        </div>
        <div className="x-qa">
          {FAQ.map(([q, a], i) => <details key={q} name="faq" open={i === 0}><summary>{q}<i aria-hidden="true" /></summary><p>{a.replace('400 JOD', s.seat_price)}</p></details>)}
        </div>
      </div>
    </section>
  )
}
