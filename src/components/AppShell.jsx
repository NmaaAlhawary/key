import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import { useSettings } from '../useSettings.js'

// The phone version's own bars (760px and under): a title bar on top, tabs at the bottom, and a "More" sheet.
// Larger screens keep Nav.jsx and never show these.
const TITLES = {
  '/how-it-works': 'Journey', '/application': 'Application', '/challenges': 'Challenges', '/vault': 'The Vault', '/parents': 'Parents',
  '/partners': 'Partners', '/faq': 'Questions', '/contact': 'Contact', '/apply': 'Apply', '/status': 'My application',
}
const ON_PHOTO = ['/', '/application', '/vault', '/parents', '/partners', '/how-it-works']
const MORE = [
  ['/application', 'form', 'How to apply'], ['/status', 'search', 'My application'], ['/vault', 'vault', 'The Vault'],
  ['/parents', 'shield', 'Parents'], ['/partners', 'hand', 'Partners'], ['/faq', 'ask', 'Questions'], ['/contact', 'mail', 'Contact'],
]

export default function AppShell({ light, onToggle }) {
  const s = useSettings()
  const go = useNavigate()
  const loc = useLocation()
  const path = loc.pathname.replace(/(.)\/$/, '$1')
  const [solid, setSolid] = useState(false)
  const sheet = useRef(null)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { sheet.current?.close() }, [loc.pathname])
  const problem = path.startsWith('/challenges/')
  const clear = !solid && (ON_PHOTO.includes(path) || problem)
  const back = () => (loc.key === 'default' ? go(problem ? '/challenges' : '/') : go(-1))
  const tab = (to, icon, label, on) => (
    <Link to={to} className={on ? 'on' : ''} aria-current={on ? 'page' : undefined}><Icon name={icon} size={25} weight={on ? 'fill' : 'regular'} /><span>{label}</span></Link>
  )
  return (
    <>
      <header className={`app-top ${clear ? 'clear' : ''}`}>
        {path === '/' ? <Link to="/" aria-label="KEYS home"><Logo height={17} color="currentColor" small /></Link> : <>
          <button onClick={back} aria-label={path === '/apply' ? 'Close the form' : 'Back'}>
            {path === '/apply' ? <Icon name="close" size={23} weight="regular" /> : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>}
          </button>
          <b>{TITLES[path] || (problem ? 'Challenge' : 'KEYS')}</b>
        </>}
      </header>
      {path !== '/apply' && (
        <nav className="app-tabs" aria-label="Main">
          {tab('/', 'home', 'Home', path === '/')}
          {tab('/how-it-works', 'path', 'Journey', path === '/how-it-works')}
          <Link to="/apply" className="app-go"><i><Icon name="key" size={27} weight="fill" /></i><span>{s.apps_open ? 'Apply' : 'Get ready'}</span></Link>
          {tab('/challenges', 'idea', 'Challenges', path.startsWith('/challenges'))}
          <button className={MORE.some(([to]) => to === path) ? 'on' : ''} aria-haspopup="dialog" onClick={() => sheet.current.showModal()}><Icon name="menu" size={25} weight={MORE.some(([to]) => to === path) ? 'fill' : 'regular'} /><span>More</span></button>
        </nav>
      )}
      <dialog className="app-sheet" ref={sheet} aria-label="More" onClick={e => e.target === sheet.current && sheet.current.close()}>
        <div>
          <ul>{MORE.map(([to, ic, l]) => <li key={to}><Link to={to} onClick={() => sheet.current.close()}><Icon name={ic} size={27} /><span>{l}</span></Link></li>)}
            <li><button onClick={onToggle}><Icon name={light ? 'moon' : 'sun'} size={27} /><span>{light ? 'Dark mode' : 'Light mode'}</span></button></li>
          </ul>
          <button className="app-close" onClick={() => sheet.current.close()}>Close</button>
          <p>Applications {s.call_dates}. © {new Date().getFullYear()} KEYS, Amman</p>
        </div>
      </dialog>
    </>
  )
}
