import React from 'react'
import { C } from '../tokens'
import { AppShell, GlassCard, Avatar, SparklesIcon, Spinner } from '../components/ui'

const SEARCH = 'DTC ecommerce brands'

export function DiscoverScreen({ p }: { p: number }) {
  const typedLen    = p < 0.1 ? 0 : p < 0.26 ? Math.floor(((p - 0.1) / 0.16) * SEARCH.length) : SEARCH.length
  const typedSearch = SEARCH.slice(0, typedLen)
  const showResults   = p >= 0.28
  const showExpanded  = p >= 0.46
  const showEnriching = p >= 0.46 && p < 0.68
  const showEnriched  = p >= 0.68
  const showContact   = p >= 0.86

  return (
    <AppShell active="discover" title="Discover" subtitle="Find your next best customers">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.40)', background: 'rgba(242,240,254,0.85)' }}>
          <div style={{ display: 'flex', gap: 9, alignItems: 'center' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 9, padding: '8px 12px', borderRadius: 11, border: `1.5px solid ${typedLen > 0 ? C.primary : 'rgba(124,110,247,0.25)'}`, background: '#fff', boxShadow: typedLen > 0 ? `0 0 0 3px ${C.primaryDim}` : 'none' }}>
              {typedLen > 5 ? <Spinner size={13} /> : <span style={{ fontSize: 13, opacity: 0.4 }}>🔍</span>}
              <span style={{ fontSize: 11, fontWeight: 600, color: C.fg, flex: 1 }}>
                {typedSearch}
                {typedLen < SEARCH.length && typedLen > 0 && <span style={{ display: 'inline-block', width: 1.5, height: 11, background: C.primary, marginLeft: 1, verticalAlign: 'middle' }} />}
              </span>
            </div>
            <div style={{ padding: '8px 13px', borderRadius: 11, background: C.grad, color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5, boxShadow: C.shadow }}>
              <SparklesIcon size={11} color="#fff" /> AI Find
            </div>
          </div>
          {showResults && (
            <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
              {['Ecommerce', 'Health & Beauty', 'Food & Bev', '11–200 employees'].map((f, i) => (
                <div key={f} style={{ padding: '3px 10px', borderRadius: 20, fontSize: 9, fontWeight: 700, background: i === 0 ? C.grad : C.primaryDim, color: i === 0 ? '#fff' : C.primary, border: i === 0 ? 'none' : `1px solid ${C.primaryBorder}` }}>{f}</div>
              ))}
            </div>
          )}
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 12 }}>
          {showResults && (
            <div style={{ display: showExpanded ? 'flex' : 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, flexDirection: 'column' }}>
              {showExpanded ? (
                <GlassCard style={{ padding: 14 }}>
                  <div style={{ display: 'flex', gap: 11, marginBottom: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 9, background: 'linear-gradient(135deg,#fbbf24,#f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🫒</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 800, color: C.fg }}>Graza</div>
                      <div style={{ fontSize: 10, color: C.fgMid }}>Food & Beverage · DTC · 45 employees</div>
                    </div>
                    <div style={{ padding: '3px 9px', borderRadius: 9, background: C.greenDim, border: `1px solid ${C.greenBorder}`, fontSize: 10, fontWeight: 700, color: C.green, height: 'fit-content' }}>⚡ 97</div>
                  </div>

                  {showEnriching && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '10px', borderRadius: 9, background: C.primaryDim, border: `1px solid ${C.primaryBorder}` }}>
                      <Spinner size={14} />
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: C.fg }}>Kammie is researching Graza…</div>
                        <div style={{ fontSize: 9, color: C.fgDim }}>Scraping website · finding contacts · scoring fit</div>
                      </div>
                    </div>
                  )}

                  {showEnriched && (
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 600, color: C.fgMid, lineHeight: 1.6, marginBottom: 10, padding: '9px 11px', background: 'rgba(255,255,255,0.60)', borderRadius: 9 }}>
                        Graza makes premium olive oil in a squeeze-bottle format. Fast-growth DTC brand with 200k+ Instagram followers. Recently launched new SKUs.
                      </div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: C.fgDim, marginBottom: 7, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Contacts</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {[
                          { name: 'Mike Kanter', role: 'Co-Founder & CEO',  hl: false },
                          { name: 'Sarah Osei',  role: 'Head of Marketing', hl: showContact },
                        ].map(c => (
                          <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 11px', borderRadius: 9, background: c.hl ? C.primaryDim : 'rgba(255,255,255,0.60)', border: `1.5px solid ${c.hl ? C.primary : 'transparent'}` }}>
                            <Avatar name={c.name} size={28} />
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: 11, fontWeight: 700, color: C.fg }}>{c.name}</div>
                              <div style={{ fontSize: 9, color: C.fgMid }}>{c.role}</div>
                            </div>
                            <div style={{ padding: '3px 9px', borderRadius: 7, background: c.hl ? C.grad : 'transparent', border: `1px solid ${c.hl ? 'transparent' : C.primaryBorder}`, fontSize: 9, fontWeight: 700, color: c.hl ? '#fff' : C.primary }}>
                              {c.hl ? 'Selected ✓' : 'Add'}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </GlassCard>
              ) : (
                [
                  { name: 'Graza', industry: 'Food & Bev', desc: 'Premium olive oil for home cooks', score: 97, emoji: '🫒', grad: 'linear-gradient(135deg,#fbbf24,#f59e0b)' },
                  { name: 'Jolie', industry: 'Health & Home', desc: 'Filtered showerhead for healthy hair', score: 89, emoji: '🚿', grad: 'linear-gradient(135deg,#818cf8,#6366f1)' },
                  { name: 'Immi',  industry: 'Food & Bev', desc: 'Healthy instant ramen, DTC first', score: 84, emoji: '🍜', grad: 'linear-gradient(135deg,#34d399,#10b981)' },
                ].map(co => (
                  <GlassCard key={co.name} style={{ padding: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                      <div style={{ width: 34, height: 34, borderRadius: 9, background: co.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17 }}>{co.emoji}</div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: C.green }}>⚡ {co.score}</div>
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: C.fg, marginBottom: 2 }}>{co.name}</div>
                    <div style={{ fontSize: 9, color: C.fgMid, marginBottom: 5 }}>{co.industry}</div>
                    <div style={{ fontSize: 9, color: C.fgDim, lineHeight: 1.5 }}>{co.desc}</div>
                  </GlassCard>
                ))
              )}
            </div>
          )}
          {!showResults && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 10, color: C.fgDim }}>
              <span style={{ fontSize: 36 }}>🔍</span>
              <div style={{ fontSize: 12, fontWeight: 600 }}>Search for your ideal customer</div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
