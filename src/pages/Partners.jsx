import { useState } from 'react'
import Modal from '../components/Modal.jsx'
import { api, STATIC } from '../api.js'
import PageHero from '../components/PageHero.jsx'
import PartnerKey from '../components/PartnerKey.jsx'
import { PARTNER_KINDS, LOCK_GIVES } from '../content.js'

const MARK = { 'Lock Partner': 'lock', 'Master Key Partner': 'master', 'Spare Key': 'spare', Locksmith: 'locksmith' }

const EMPTY = { org: '', kind: 'Lock Partner', sector: '', contact_name: '', role: '', email: '', phone: '', message: '', website: '' }

export default function Partners() {
  const [f, setF] = useState(EMPTY)
  const [state, setState] = useState({})
  const [open, setOpen] = useState(false)
  const bind = k => ({ value: f[k], onChange: e => setF({ ...f, [k]: e.target.value }) })
  async function send(e) {
    e.preventDefault()
    setState({ busy: true })
    try { await api('/api/partners', { method: 'POST', body: f }); setState({ ok: true }); setF(EMPTY) }
    catch (err) { setState({ err: err.message }) }
  }
  return (
    <>
      <PageHero img="/img/glass-box-wide.jpg" pos="76% 50%" title={<>Put a real problem<br />in the box</>} text="Five students from five schools spend eight weeks earning the keys to open it, then pitch their answer to you on Vault night.">
        <button className="btn btn-gold hero-btn" onClick={() => setOpen(true)}>Become a partner</button>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <h2 className="h2">Four to six hours of your team's time</h2>
          <p className="lead">Training happens in our own supervised spaces, not in your building.</p>
          <dl className="x-hours">{LOCK_GIVES.map(([n, t]) => <div key={t}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
        </div>
      </section>

      <section className="sec x-tint">
        <div className="wrap">
          <h2 className="h2">Four ways to join</h2>
          <div className="x-kinds">
            {PARTNER_KINDS.map(p => (
              <article key={p.name}>
                <PartnerKey kind={MARK[p.name]} height={58} />
                <div><h3>{p.name}</h3><p>{p.who}</p><small>{p.many}</small></div>
                <div><b>You give</b><p>{p.gives}</p></div>
                <div><b>You get</b><p>{p.gets}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec x-black">
        <div className="wrap">
          <h2 className="h2">What happens next</h2>
          <ol className="x-path three">
            <li><b>1</b><span>Tell us a little about you</span></li>
            <li><b>2</b><span>Get the partner pack and a time to meet</span></li>
            <li><b>3</b><span>Write the problem card together</span></li>
          </ol>
          <button className="btn btn-gold" onClick={() => setOpen(true)}>Get in touch</button>
        </div>
      </section>

      <Modal open={open} onClose={() => setOpen(false)} title="Become a KEYS partner" sub="We reply with the partner pack and a time to meet.">
            {STATIC ? <div className="static-note"><b>Partner enquiries are opening soon.</b> The online form goes live with the open call. Until then, ask the KEYS team for the partner pack.</div> : state.ok ? <div className="alert alert-ok" style={{ margin: 0 }}>Thank you. We have your message and will be in touch soon.</div> : (
              <form onSubmit={send}>
                {state.err && <div className="alert alert-bad">{state.err}</div>}
                <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" {...bind('website')} />
                <div className="grid2">
                  <label className="field"><span>Organisation <span className="req">*</span></span><input required {...bind('org')} /></label>
                  <label className="field"><span>I am interested in</span>
                    <select {...bind('kind')}>{PARTNER_KINDS.map(p => <option key={p.name}>{p.name}</option>)}<option>Not sure yet</option></select>
                  </label>
                  <label className="field"><span>Your name <span className="req">*</span></span><input required {...bind('contact_name')} /></label>
                  <label className="field"><span>Your role</span><input {...bind('role')} /></label>
                  <label className="field"><span>Email <span className="req">*</span></span><input type="email" required {...bind('email')} /></label>
                  <label className="field"><span>Phone</span><input type="tel" {...bind('phone')} /></label>
                  <label className="field"><span>Sector</span><input {...bind('sector')} placeholder="Banking, telecom, health..." /></label>
                </div>
                <label className="field" style={{ marginTop: 18 }}><span>A problem you might bring, or a question</span><textarea rows={4} {...bind('message')} /></label>
                <button className="btn btn-red" style={{ width: "100%", marginTop: 6 }} disabled={state.busy}>{state.busy ? 'Sending…' : 'Send'}</button>
              </form>
            )}
      </Modal>
    </>
  )
}
