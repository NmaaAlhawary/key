import { KEYS } from '../content.js'
import { asset } from '../asset.js'

// The six stages as the teeth of one long gold key (KEYS-Brand/vault-film/stagekey.py), on the logo's 8-unit grid:
// bow = the locked box, six teeth = the six keys, tip = the Vault.
const P = 8
const VB = { x: -10, y: -10, w: 650, h: 126 }   // must match the camera in stagekey.py
const BAR = { from: 92 }
const TIP = 620
const TOOTH_X = KEYS.map((_, i) => 148 + i * 88)   // left column of each tooth

const pct = x => `${((x - VB.x) / VB.w) * 100}%`


// Step-by-step timeline (seconds): the bow stitches out from its star, the shaft runs left to
// right, and each tooth drops the moment the shaft reaches it; its label lights up as it lands.
const BOW_T = 0.7, COL_T = 0.028, ROW_T = 0.09
const shaftT = x => BOW_T + (x - BAR.from) / P * COL_T
const toothT = (k, r) => shaftT(TOOTH_X[k] + P) + 0.05 + r * ROW_T
const labelT = k => toothT(k, k) + 0.15
const VAULT_T = shaftT(TIP) + 0.2
const t = v => ({ '--t': `${v.toFixed(3)}s` })

export default function KeyBlade() {
  return (
    <div className="blade">
      <div className="kb-row">
      <div className="kb"><img src={asset('/img/stage-key.webp')} width="2600" height="504" alt="" /></div>
        <div className="kb-vault" style={t(VAULT_T)}><small>Week 8</small><b>The Vault</b></div>
      </div>

      <div className="kb-labels">
        <div className="kb-l kb-end" style={{ left: pct(44), ...t(BOW_T * 0.8) }}><small>Week 0</small><b>The locked box</b></div>
        {KEYS.map((k, i) => (
          <div className="kb-l" key={k.n} style={{ left: pct(TOOTH_X[i] + P), ...t(labelT(i)) }}>
            <i className="kb-tick" /><span className="kb-n">{k.n}</span><b>{k.name.replace(' key', '')}</b><small>{k.week}</small>
          </div>
        ))}
      </div>
    </div>
  )
}
