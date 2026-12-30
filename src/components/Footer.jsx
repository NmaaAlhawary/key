import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { useSettings } from '../useSettings.js'

const COLS = [
  ['The season', [['/how-it-works', 'How it works'], ['/challenges', 'Challenges'], ['/vault', 'Vault night'], ['/partners', 'Partners']]],
  ['Applying', [['/application', 'Application details'], ['/status', 'Check my application'], ['/faq', 'Questions'], ['/parents', 'Parents and safeguarding'], ['/contact', 'Contact']]],
]

export default function Footer() {
  const s = useSettings()
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-main">
          <div className="foot-say">
            <p>Eight weeks.<br />Six keys.<br />One Vault.</p>
            <Link to="/apply" className="btn btn-gold">{s.apps_open ? 'Apply now' : 'Get ready'}</Link>
          </div>
          {COLS.map(([t, links]) => (
            <nav key={t} aria-label={t}>
              <h2>{t}</h2>
              <ul>{links.map(([to, l]) => <li key={to}><Link to={to}>{l}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="foot-end">
          <Link to="/" aria-label="KEYS home"><Logo height={18} color="#fff" mark={false} /></Link>
          <span>Applications {s.call_dates}</span>
          <span>© {new Date().getFullYear()} KEYS, Amman</span>
        </div>
      </div>
    </footer>
  )
}
