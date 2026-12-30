import { asset } from '../asset.js'

// Page opener: the giant KEYS lettering with the 3D key standing in front of it.
export default function KeyHero({ title, text, facts = [], children }) {
  return (
    <section className="khero">
      <div className="wrap khero-in">
        <div className="khero-word">
          <svg viewBox="0 -1 338 102" aria-hidden="true" fill="none" stroke="currentColor">
            <path d="M2.5 0V100M71 0 2.5 66.5M28.5 41.5 77 100" />
            <path d="M158 2.5H102.5V97.5H158M102.5 50H150" />
            <path d="M174 0 213 54 252 0M213 54V100" />
            <path d="M334 17C327 7 314 2.5 299 2.5C279 2.5 266 11 266 26C266 43 282 47 300 50C320 53 335.5 58 335.5 74C335.5 90 320 97.5 300 97.5C282 97.5 268 92 260 81" />
          </svg>
        </div>
        <img className="khero-key" src={asset('/img/hero-key.webp')} alt="A gold key with six teeth, one for each KEYS stage" width="795" height="1883" fetchpriority="high" />
        <div className="khero-text"><h1>{title}</h1>{text && <p>{text}</p>}{children && <div className="khero-act">{children}</div>}</div>
        <HeroFacts facts={facts} />
      </div>
    </section>
  )
}

export function HeroFacts({ facts }) {
  return <dl className="khero-facts">{facts.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
}
