import React from 'react'
import { C } from '../tokens'
import { AppShell, GlassCard, Avatar, SparklesIcon, Spinner } from '../components/ui'

const COMPANY_SIGNALS = [
  { icon: '📰', label: 'Press signal',   text: 'Featured in NYT Cooking — "best everyday olive oil"', tag: 'Trending',   tagColor: C.primary },
  { icon: '📦', label: 'Product launch', text: 'Squeeze bottle 2.0 shipped · 4.8★ on 600+ reviews',   tag: 'Recent',     tagColor: C.amber   },
  { icon: '📉', label: 'Revenue gap',    text: 'Email est. ~12% of revenue (benchmark: 25–35%)',        tag: 'Opportunity',tagColor: C.green   },
]

const PROSPECT_SIGNALS = [
  { icon: '💼', source: 'LinkedIn · 3 days ago', text: '"Our Black Friday email sequence underperformed. Open rates fine, conversions fell off a cliff. Need to rethink the whole flow."', hl: true  },
  { icon: '🔔', source: 'LinkedIn activity',     text: 'Followed Klaviyo + 2 DTC email agencies this week',                                                                              hl: false },
  { icon: '📋', source: 'Role change',           text: 'Promoted to Head of Marketing 4 months ago — first big campaign season as owner',                                                hl: false },
]

const LOAD_STEPS = ['Scraping Graza.co and press mentions', 'Analysing Sarah\'s LinkedIn activity', 'Checking email revenue benchmarks', 'Synthesising outreach angle']

export function ResearchScreen({ p }: { p: number }) {
  const loading     = p < 0.14
  const loadStep    = Math.min(3, Math.floor((p / 0.14) * 4))
  const showCompany = p >= 0.14
  const showProspect= p >= 0.42
  const showAngle   = p >= 0.68
  const anglePulse  = p >= 0.84

  return (
    <AppShell active="discover" title="Prospect Research" subtitle="Graza · Sarah Osei">
      <div style={{ height: '100%', overflowY: 'auto', padding: 14 }}>

        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 7 }}>
              <Spinner size={15} />
              <span style={{ fontSize: 12, fontWeight: 700, color: C.fg }}>Kammie is researching Sarah and Graza…</span>
            </div>
            {LOAD_STEPS.map((s, i) => {
              const done = i < loadStep; const active = i === loadStep
              return (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '7px 11px', borderRadius: 9, background: done ? C.primaryDim : active ? 'rgba(124,110,247,0.05)' : 'transparent' }}>
                  <div style={{ width: 17, height: 17, borderRadius: '50%', flexShrink: 0, background: done ? C.grad : 'transparent', border: active ? `2px solid ${C.primary}` : `1px solid rgba(124,110,247,0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: done ? '#fff' : C.fgDim }}>
                    {done ? '✓' : active ? <Spinner size={8} /> : i + 1}
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 600, color: done ? C.primary : active ? C.fg : C.fgDim }}>{s}</span>
                </div>
              )
            })}
          </div>
        )}

        {showCompany && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
            {/* Company intel */}
            <GlassCard style={{ padding: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: 'linear-gradient(135deg,#fbbf24,#f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>🫒</div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: C.fg }}>Graza</div>
                  <div style={{ fontSize: 8, color: C.fgDim }}>Company intelligence</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {COMPANY_SIGNALS.map((sig, i) => (
                  <div key={i} style={{ padding: '8px 10px', borderRadius: 9, background: 'rgba(255,255,255,0.65)', border: '1px solid rgba(255,255,255,0.60)', opacity: p >= 0.14 + i * 0.06 ? 1 : 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 3 }}>
                      <span style={{ fontSize: 11 }}>{sig.icon}</span>
                      <span style={{ fontSize: 8, fontWeight: 700, color: C.fgDim, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{sig.label}</span>
                      <span style={{ marginLeft: 'auto', fontSize: 7, fontWeight: 700, padding: '1px 6px', borderRadius: 20, background: `${sig.tagColor}20`, color: sig.tagColor }}>{sig.tag}</span>
                    </div>
                    <div style={{ fontSize: 9, color: C.fg, lineHeight: 1.5 }}>{sig.text}</div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Prospect intel */}
            <GlassCard style={{ padding: 12, opacity: showProspect ? 1 : 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
                <Avatar name="Sarah Osei" size={28} gradient={C.gradPink} />
                <div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: C.fg }}>Sarah Osei</div>
                  <div style={{ fontSize: 8, color: C.fgDim }}>Prospect intelligence</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {PROSPECT_SIGNALS.map((sig, i) => (
                  <div key={i} style={{ padding: '8px 10px', borderRadius: 9, background: sig.hl ? C.primaryDim : 'rgba(255,255,255,0.65)', border: `1px solid ${sig.hl ? C.primaryBorder : 'rgba(255,255,255,0.60)'}`, opacity: p >= 0.42 + i * 0.06 ? 1 : 0 }}>
                    <div style={{ fontSize: 8, fontWeight: 700, color: sig.hl ? C.primary : C.fgDim, marginBottom: 3 }}>{sig.icon} {sig.source}</div>
                    <div style={{ fontSize: 9, color: C.fg, lineHeight: 1.5, fontStyle: sig.hl ? 'italic' : 'normal' }}>{sig.text}</div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        )}

        {showAngle && (
          <div style={{ padding: 14, borderRadius: 13, background: 'linear-gradient(135deg,rgba(124,110,247,0.14),rgba(177,19,109,0.08))', border: `1.5px solid ${C.primaryBorder}`, boxShadow: anglePulse ? '0 0 40px rgba(124,110,247,0.28)' : C.aiGlow }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 11 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: C.grad, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <SparklesIcon size={13} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: C.fg }}>Outreach angle identified</div>
                <div style={{ fontSize: 8, color: C.fgDim }}>Kammie synthesised company + prospect intel</div>
              </div>
              <div style={{ marginLeft: 'auto', padding: '2px 9px', borderRadius: 20, background: C.greenDim, border: `1px solid ${C.greenBorder}`, fontSize: 8, fontWeight: 700, color: C.green }}>High confidence</div>
            </div>

            {[
              { label: '🎯 Primary trigger',  text: "Sarah posted that Graza's Black Friday email conversions 'fell off a cliff' — she's actively looking for a fix and is the budget holder." },
              { label: '📈 Revenue gap hook', text: "Graza email ≈ 12% of revenue vs 25–35% benchmark — frame as a concrete missed number, not a generic pitch." },
            ].map((item, i) => (
              <div key={i} style={{ padding: '9px 12px', borderRadius: 9, background: 'rgba(255,255,255,0.80)', marginBottom: 8, opacity: p >= 0.68 + i * 0.08 ? 1 : 0 }}>
                <div style={{ fontSize: 8, fontWeight: 700, color: C.fgDim, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontSize: 10, fontWeight: 600, color: C.fg, lineHeight: 1.6 }}>{item.text}</div>
              </div>
            ))}

            <button style={{ width: '100%', marginTop: 10, padding: '10px', borderRadius: 10, background: anglePulse ? C.gradPink : C.grad, color: '#fff', fontSize: 11, fontWeight: 700, border: 'none', fontFamily: 'inherit', boxShadow: C.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
              <SparklesIcon size={12} color="#fff" /> Generate personalised sequence →
            </button>
          </div>
        )}
      </div>
    </AppShell>
  )
}
