import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { TRACKS } from '../shared/rules.js'
import { KEY_PROBLEMS, KEY_CHECKS, KEY_FORMATS } from '../content.js'

// One Key Challenge problem (A or B), from the Pilot Playbook: the problem, five tracks, how to answer.
export default function KeyProblem({ p }) {
  const other = KEY_PROBLEMS.find(x => x.slug !== p.slug)
  return (
    <>
      <PageHero img={p.img} pos={p.pos} title={p.problem}>
        <Link to="/apply" className="btn btn-gold hero-btn">Answer Problem {p.letter}</Link>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <p className="x-ask">{p.q}</p>
          <div className="x-two">
            <div><h2 className="h2">Why it matters</h2><p>{p.why}</p></div>
            <div><h2 className="h2">Who feels it</h2><ul className="x-who">{p.who.map(w => <li key={w}>{w}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section className="sec x-tint">
        <div className="wrap">
          <h2 className="h2">Answer it your way</h2>
          <p className="x-sub">Pick the one track that fits you best. It is our first clue to your role in a team.</p>
          <div className="x-tracks">
            {TRACKS.map(t => (
              <article key={t.key}>
                <h3>{t.name}</h3>
                <p className="x-task">{t.ask}</p>
                <p><b>A great answer</b>{t.five}.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap x-side">
          <div className="x-stick">
            <h2 className="h2">Before you send it</h2>
            <p className="x-sub">Use any one of these: {KEY_FORMATS.map(k => k.toLowerCase()).join(', ')}.</p>
          </div>
          <dl className="x-list">{KEY_CHECKS.map(([b, t]) => <div key={b}><dt>{b}</dt><dd>{t}</dd></div>)}</dl>
        </div>
      </section>

      <Link to={`/challenges/${other.slug}`} className="x-next">
        <span className="wrap"><small>Problem {other.letter}</small><b>{other.problem}</b><i aria-hidden="true">→</i></span>
      </Link>
    </>
  )
}
