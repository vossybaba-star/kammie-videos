import React from 'react'
import { C } from '../tokens'
import { KammieLogo, SparklesIcon, Spinner, CheckIcon } from '../components/ui'

const URL_TARGET = 'velocitygrowth.co'
const STEPS = ['Reading your website', 'Understanding what you sell', 'Building your ICP', 'Finding your champions']

const ICP_ITEMS = [
  { icon: '🎯', label: 'Target market',  value: 'DTC ecommerce brands, $5M–$50M revenue' },
  { icon: '⚡', label: 'Pain points',    value: 'Low ROAS, high CAC, email < 20% of rev' },
  { icon: '📈', label: 'Value prop',     value: '2× email revenue in 90 days'             },
  { icon: '👤', label: 'Champions',      value: 'Founder/CEO · Head of Marketing'          },
  { icon: '📦', label: 'Products',       value: 'Paid media · Email revenue engine'        },
]

export function StrategyScreen({ p }: { p: number }) {
  const URL_LEN = URL_TARGET.length
  const typedLen = p < 0.08 ? 0 : p < 0.22 ? Math.floor(((p - 0.08) / 0.14) * URL_LEN) : URL_LEN
  const typedURL = URL_TARGET.slice(0, typedLen)

  const scanning    = p >= 0.24
  const scanStep    = scanning ? Math.min(3, Math.floor((p - 0.24) / 0.09)) : 0
  const showProfile = p >= 0.62

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `radial-gradient(ellipse at 50% 0%, rgba(124,110,247,0.20) 0%, ${C.bg} 65%)`, fontFamily: "'Manrope',sans-serif", padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 6 }}>
            <KammieLogo size={22} />
            <span style={{ fontSize: 12, fontWeight: 800, background: C.grad, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Kammie</span>
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, color: C.fg }}>Let's set you up</div>
          <div style={{ fontSize: 11, color: C.fgMid, marginTop: 3 }}>Drop your website. Kammie does the rest.</div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.94)', borderRadius: 18, border: '1px solid rgba(255,255,255,0.80)', boxShadow: C.shadow, overflow: 'hidden' }}>
          <div style={{ height: 3, background: C.grad }} />
          <div style={{ padding: 20 }}>

            {!showProfile && (
              <div style={{ marginBottom: scanning ? 14 : 0 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: C.fgMid, marginBottom: 5, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Your website</div>
                <div style={{ display: 'flex', gap: 8, padding: '9px 12px', borderRadius: 11, border: `1.5px solid ${scanning ? C.primary : 'rgba(124,110,247,0.25)'}`, background: scanning ? C.primaryDim : '#fff', alignItems: 'center', boxShadow: scanning ? `0 0 0 3px ${C.primaryDim}` : 'none' }}>
                  {scanning && <Spinner size={13} />}
                  <span style={{ fontSize: 12, fontWeight: 600, color: C.fg, flex: 1 }}>
                    {typedURL}
                    {!scanning && typedLen < URL_LEN && typedLen > 0 && <span style={{ display: 'inline-block', width: 1.5, height: 12, background: C.primary, marginLeft: 1, verticalAlign: 'middle' }} />}
                  </span>
                  {!scanning && <div style={{ padding: '3px 9px', borderRadius: 7, background: C.grad, color: '#fff', fontSize: 10, fontWeight: 700 }}>Analyse →</div>}
                  {scanning && <div style={{ fontSize: 10, color: C.primary, fontWeight: 600 }}>Analysing…</div>}
                </div>
              </div>
            )}

            {scanning && !showProfile && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 14 }}>
                {STEPS.map((step, i) => {
                  const done   = i < scanStep
                  const active = i === scanStep
                  return (
                    <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '8px 11px', borderRadius: 9, fontSize: 11, fontWeight: 600, background: done ? C.primaryDim : active ? 'rgba(124,110,247,0.06)' : 'transparent', color: done ? C.primary : active ? C.fg : C.fgDim }}>
                      <div style={{ width: 18, height: 18, borderRadius: '50%', flexShrink: 0, background: done ? C.grad : 'transparent', border: active ? `2px solid ${C.primary}` : `1px solid rgba(124,110,247,0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: done ? '#fff' : C.fgDim }}>
                        {done ? '✓' : active ? <Spinner size={9} /> : i + 1}
                      </div>
                      {step}
                    </div>
                  )
                })}
              </div>
            )}

            {showProfile && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <div style={{ width: 26, height: 26, borderRadius: 7, background: C.grad, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <SparklesIcon size={13} color="#fff" />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: C.fg }}>Velocity Growth</div>
                    <div style={{ fontSize: 9, color: C.fgDim }}>Profile built · velocitygrowth.co</div>
                  </div>
                  <div style={{ marginLeft: 'auto', padding: '2px 8px', borderRadius: 20, background: C.greenDim, border: `1px solid ${C.greenBorder}`, fontSize: 9, fontWeight: 700, color: C.green }}>✓ Ready</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {ICP_ITEMS.map((item, i) => (
                    <div key={item.label} style={{ display: 'flex', gap: 9, padding: '9px 11px', borderRadius: 9, background: C.primaryDim, border: `1px solid rgba(124,110,247,0.15)`, opacity: p >= 0.62 + i * 0.05 ? 1 : 0 }}>
                      <span style={{ fontSize: 13, flexShrink: 0 }}>{item.icon}</span>
                      <div>
                        <div style={{ fontSize: 8, fontWeight: 700, color: C.fgDim, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>{item.label}</div>
                        <div style={{ fontSize: 10, fontWeight: 600, color: C.fg }}>{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button style={{ width: '100%', marginTop: 14, padding: '11px', borderRadius: 11, background: C.grad, color: '#fff', fontSize: 12, fontWeight: 700, border: 'none', fontFamily: 'inherit', boxShadow: C.shadow }}>
                  Start finding prospects →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
