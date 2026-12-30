import { Link } from 'react-router-dom'
import { asset } from '../asset.js'
import { PROBLEMS, KEY_PROBLEMS, KEY_RULES } from '../content.js'

// Two challenges, one after the other: each fills the width with its picture.
const TWO = [
  { p: KEY_PROBLEMS.find(p => p.slug === 'problem-a'), when: 'First, in your application', name: 'The Key Challenge', go: 'See the Key Challenge' },
  { p: PROBLEMS.find(p => p.slug === 'banking'), when: 'Then, with your team', name: 'A real company\'s problem', go: 'See the banking problem' },
]

export default function Challenges() {
  return (
    <>
      <section className="sec x-open">
        <div className="wrap">
          <h1 className="h2">Two challenges.<br />No single right answer.</h1>
        </div>
      </section>
      {TWO.map(({ p, when, name, go }, k) => (
        <Link key={p.slug} to={`/challenges/${p.slug}`} className={`x-chal ${k ? 'flip' : ''}`}>
          <div className="x-chal-pic"><img src={asset(p.img)} alt="" style={{ objectPosition: p.pos }} /></div>
          <div className="x-chal-t">
            <small>{when}</small>
            <h2>{name}</h2>
            <p>{p.q}</p>
            <span className="btn btn-gold">{go}</span>
          </div>
        </Link>
      ))}
      <section className="sec">
        <div className="wrap x-two">
          {KEY_RULES.map(([b, t]) => <div key={b}><h2 className="h2">{b}</h2><p>{t}</p></div>)}
        </div>
      </section>
    </>
  )
}
