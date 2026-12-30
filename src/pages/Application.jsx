import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'
import { CHALLENGES } from '../shared/rules.js'
import { PICK } from '../content.js'
import { useSettings } from '../useSettings.js'

export default function Application() {
  const s = useSettings()
  const m = s.call_dates.match(/^(\d+) to (\d+) (\w+)/)
  const days = m ? `${m[1]} to ${m[2]}` : s.call_dates, month = m?.[3]
  return (
    <>
      <PageHero img="/img/four-doors.jpg" pos="72% 50%" title={<>One of these doors<br />is yours</>} text="A 15-minute form, filled in with a parent. Applying is free, and nobody asks for your grades.">
        <Link to="/apply" className="btn btn-gold hero-btn">{s.apps_open ? 'Apply now' : 'Get notified'}</Link>
      </PageHero>

      <section className="sec">
        <div className="wrap x-two">
          <div>
            <h2 className="h2">Who can apply</h2>
            <p className="x-big">Anyone aged 13 to 16 on 1 April 2027, from any school in Amman.</p>
            <p>If you are curious, like building things and are ready to work with new people, this is for you. No experience needed.</p>
          </div>
          <div>
            <h2 className="h2">What it costs</h2>
            <p className="x-big">{s.seat_price} for a season seat, only if you are picked.</p>
            <p>Cost never decides who gets in: there are discounts and scholarship seats. <Link to="/parents" className="hi-link">See what a seat includes</Link></p>
          </div>
        </div>
      </section>

      <section className="sec x-tint">
        <div className="wrap">
          <h2 className="h2">Two pieces to send us</h2>
          <div className="x-piece">
            <h3>Show us something you fixed or built</h3>
            <div>
              <p>A toy, a bike, a game, a recipe. Tell us what went wrong, and what you tried to fix it.</p>
              <ul className="x-ways">
                <li><Icon name="camera" size={26} /><b>Photos</b>Up to 5, from your phone</li>
                <li><Icon name="video" size={26} /><b>A video</b>1 to 2 minutes</li>
                <li><Icon name="link" size={26} /><b>A link or file</b>YouTube, Drive, a PDF</li>
              </ul>
            </div>
          </div>
          <div className="x-piece">
            <h3>Answer the Key Challenge</h3>
            <div>
              <p>Pick one of two open problems, then the track that fits you best.</p>
              {CHALLENGES.map((c, i) => <Link className="x-go" to={`/challenges/problem-${'ab'[i]}`} key={c}><span>{c}</span><i aria-hidden="true">→</i></Link>)}
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap x-side">
          <div className="x-stick">
            <h2 className="h2">What we look for</h2>
            <p className="lead">Potential, not grades.</p>
          </div>
          <dl className="x-list">{PICK.map(p => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}</dl>
        </div>
      </section>

      <section className="sec x-black">
        <div className="wrap">
          <h2 className="h2">From form to team</h2>
          <ol className="x-path">
            <li><b>{days}</b><span>{month ? `${month}. ` : ''}Send your application</span></li>
            <li><b>40</b><span>students invited to the Key Trial, a fun 90-minute group challenge</span></li>
            <li><b>20</b><span>picked, in four teams of five from different schools</span></li>
            <li><b>7 days</b><span>and everyone hears back. The waiting list gets priority next season</span></li>
          </ol>
          <Link to="/apply" className="btn btn-gold">{s.apps_open ? 'Start my application' : 'Get notified'}</Link>
        </div>
      </section>
    </>
  )
}
