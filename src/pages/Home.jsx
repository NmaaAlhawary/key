import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import VaultIntro, { shouldPlay } from '../components/VaultIntro.jsx'
import { HeroFacts } from '../components/KeyHero.jsx'
import Clip from '../components/Clip.jsx'
import PartnerBand from '../components/PartnerBand.jsx'
import KeyBlade from '../components/KeyBlade.jsx'
import { asset } from '../asset.js'
import { useSettings } from '../useSettings.js'
import { PROBLEMS } from '../content.js'
import { api } from '../api.js'

const SLIDES = [
  { img: '/img/petra.jpg', pos: 'center 40%', credit: 'Al-Khazneh, Petra · Photo: Brian Jeffery Beggerly, CC BY 2.0' },
  { img: '/img/amman.jpg', pos: 'center 55%', credit: 'Amman · Photo: Bernard Gagnon, CC BY-SA 4.0' },
  { img: '/img/key-tag.jpg', pos: 'center 35%' },
  { img: '/img/stage.jpg', pos: 'center 45%' },
]

const JOURNEY = [
  { title: 'Apply', sub: 'Open call', img: '/img/journey-apply.jpg', text: 'Ages 13 to 16, any school in Amman. A 15-minute form, no grades asked. Then a fun Key Trial.' },
  { title: 'The Locked Box', sub: 'Week 0 · Handover', img: '/img/journey-box.jpg', text: 'A real company hands your team of five a sealed box with a real problem inside.' },
  { title: 'Six Keys', sub: 'Weeks 1 to 7 · Training', img: '/img/six-keys3d.jpg', text: 'Train in robotics, AI and business. Pass each stage\'s challenge to earn its key.' },
  { title: 'The Vault', sub: 'Week 8 · Pitch night', film: '/film/vault-night.mp4', img: '/img/journey-vault.jpg', text: 'Pitch to the leaders who hold the keys. Three golden keys open the vault on stage.' },
]

// A signed company: its logo when the admin has uploaded one, its name until then.
function Backer({ p }) {
  return p.has_logo ? <span className="backer"><img src={`/api/public/logo/${p.id}`} alt={p.org} /></span> : <span>{p.org}</span>
}

export default function Home() {
  const s = useSettings()
  const [partners, setPartners] = useState([])
  const [i, setI] = useState(0)
  const [prob, setProb] = useState(0)
  const [step, setStep] = useState(0)
  const steps = useRef(null)
  const [intro, setIntro] = useState(shouldPlay)
  useEffect(() => { if (intro) return; const t = setTimeout(() => setI(x => (x + 1) % SLIDES.length), 6000); return () => clearTimeout(t) }, [i, intro])
  useEffect(() => { api('/api/public/partners').then(setPartners).catch(() => {})}, [])
  // the photo beside the journey follows the step in the middle of the screen
  useEffect(() => {
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setStep(+e.target.dataset.k)), { rootMargin: '-50% 0px -50% 0px' })
    steps.current?.querySelectorAll('li').forEach(li => o.observe(li))
    return () => o.disconnect()
  }, [])
  return (
    <>
      {intro && <VaultIntro onDone={() => setIntro(false)} />}
      <section className="khero photo">
        <div className="slides">
          {SLIDES.map((sl, k) => <div key={sl.img} className={`slide ${k === i ? 'on' : ''}`}><img src={asset(sl.img)} alt="" style={{ objectPosition: sl.pos }} /></div>)}
        </div>
        <div className="wrap khero-in">
          <div className="khero-text">
            <h1>Every company is a locked door. Earn the keys to open it.</h1>
            <p>An eight-week innovation season where student teams crack a real company's problem, earn six keys, and pitch inside the Vault.</p>
            <div className="khero-act">
              <Link to="/apply" className="btn btn-red">{s.apps_open ? 'Apply now' : 'Get ready'}</Link>
              <Link to="/how-it-works" className="khero-link">How it works</Link>
            </div>
          </div>
          <div className="khero-nav">{SLIDES.map((sl, k) => <button key={sl.img} aria-label={`Photo ${k + 1}`} aria-current={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}</div>
          <HeroFacts facts={[[s.apps_open ? 'Applications' : 'Applications open', s.apps_open ? s.call_dates : `${s.call_dates.split(' to ')[0]} March 2027`], ['Season', 'Eight weeks, six keys'], ['Vault night', 'Late May 2027'], ['Where', 'Amman, ages 13 to 16']]} />
        </div>
        {SLIDES[i].credit && <small className="credit">{SLIDES[i].credit}</small>}
      </section>

      <section className="h-say">
        <div className="wrap">
          <h2>Real companies hand teams of five students the key to a real problem.</h2>
          <div className="h-say-b">
            <p>KEYS is a hands-on innovation season for school students aged 13 to 16. A bank, a telecom, a logistics firm and a hotel each bring one problem they are facing today.</p>
            <p>Over eight weeks, teams train in robotics, AI and business, build a working prototype, and pitch it at the Vault to the company leaders who decide, key by key, who opens it.</p>
          </div>
        </div>
      </section>

      <section className="h-prob">
        <h2 className="h2 wrap">Four companies, four problems</h2>
        <div className="h-comp">
          {PROBLEMS.slice(0, 4).map((p, k) => {
            const signed = partners.find(x => x.kind === 'Lock Partner' && x.team_sector === p.sector)
            return (
              <Link key={p.slug} to={`/challenges/${p.slug}`} className={k === prob ? 'on' : ''} onMouseEnter={() => setProb(k)} onFocus={() => setProb(k)}>
                <img src={asset(p.img)} alt="" loading="lazy" />
                <div>
                  <b>{p.sector}</b>
                  <p>{p.q}</p>
                  {signed ? <Backer p={signed} /> : <small>Company to be announced</small>}
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="h-way">
        <div className="wrap">
          <h2 className="h2">Six stages. Six keys.</h2>
          <p className="lead">Every stage ends with one challenge. Pass it and your team collects that stage's key. Collect all six and your key fits the Vault.</p>
          <KeyBlade />
          <div className="h-steps">
            <div className="h-steps-pic" aria-hidden="true">
              {JOURNEY.map((j, k) => j.film
                ? <Clip key={j.title} film={j.film} poster={j.img} active={k === step} className={k === step ? 'on' : ''} />
                : <img key={j.title} src={asset(j.img)} alt="" loading="lazy" className={k === step ? 'on' : ''} />)}
            </div>
            <ol ref={steps}>
              {JOURNEY.map((j, k) => (
                <li key={j.title} data-k={k} className={k === step ? 'on' : ''}>
                  {j.film ? <Clip film={j.film} poster={j.img} /> : <img src={asset(j.img)} alt="" loading="lazy" />}
                  <small>{j.sub}</small>
                  <h3>{j.title}</h3>
                  <p>{j.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="h-vault">
        <img src={asset('/img/vault-ajar.jpg')} alt="" loading="lazy" />
        <div className="wrap">
          <div className="h-vault-in">
            <h2 className="h2">The night the vault opens</h2>
            <p>One public evening in late May 2027, with families, schools, the four companies and media. Each Keyholder walks to the team they believe in and hands over a golden key. The audience votes one more: the People's Key.</p>
            <p>Seven keys are in the room. Three open the vault.</p>
            <Link to="/vault" className="btn btn-red">Inside Vault night</Link>
          </div>
        </div>
      </section>

      <section className="h-get">
        <div className="wrap h-get-in">
          <h2 className="h2">What you take home</h2>
          <dl>
            {[
              ['A real project', 'A problem a real company is facing today, not a textbook exercise.'],
              ['A team', 'Four teammates from other schools. Each is good at something you are not.'],
              ['New skills', 'Robotics, sensors, coding, AI, money sense and public speaking.'],
              ['Your keys', 'Real metal keys with an NFC chip. Tap one to open your team\'s project page.'],
            ].map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="h-safe">
        <img src={asset('/img/hands.jpg')} alt="" loading="lazy" />
        <div>
          <h2 className="h2">Safe rooms. Real doors.</h2>
          <p>Training happens in safe, supervised spaces in Amman, after school. Vetted adults, two-adult rule, female staff always present, and photos only with consent.</p>
          <Link to="/parents" className="btn btn-line">For parents</Link>
        </div>
      </section>

      <PartnerBand partners={partners} />

      <section className="h-cta">
        <img src={asset('/img/cta-box.jpg')} alt="" loading="lazy" />
        <div className="wrap">
          <h2 className="h2">Ready to find your key?</h2>
          <p>Twenty students. Four real problems. One night the vault opens.</p>
          <div className="h-cta-act">
            <Link to="/apply" className="btn btn-red">{s.apps_open ? 'Apply now' : 'Get notified'}</Link>
            <Link to="/application" className="btn btn-line">Application details</Link>
          </div>
          <small>Applications {s.call_dates}, ages 13 to 16, seat {s.seat_price}</small>
        </div>
      </section>
    </>
  )
}
