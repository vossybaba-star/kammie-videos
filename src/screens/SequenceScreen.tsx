import React from 'react'
import { C } from '../tokens'
import { AppShell, GlassCard, Avatar, SparklesIcon, Spinner } from '../components/ui'

const EMAILS = [
  { day: 1,  label: 'Trigger hook',   subject: 'saw your post about Black Friday emails',        preview: "Hey Sarah, saw your post about Graza's Black Friday email conversions — sounds like the sequence didn't land the way you wanted. We helped Brightland fix almost exactly this: 14% → 31% of revenue in 60 days. Worth 15 min? — Alex" },
  { day: 3,  label: 'Value add',      subject: 'The framework we used for Brightland',           preview: "Hey Sarah, sharing the exact playbook → [link]. Most DTC brands treat email like a broadcast channel. We treat it like a daily revenue engine. Where is Graza today? — Alex" },
  { day: 6,  label: 'Social proof',   subject: 'Case study: $2.1M in email revenue (90 days)',  preview: "A DTC food brand similar to Graza — $18M ARR, mostly paid. We rebuilt their email engine and added $2.1M in 90 days. Happy to share the full breakdown. — Alex" },
  { day: 9,  label: 'New angle',      subject: 'The paid↔email flywheel most brands miss',      preview: 'Most paid teams and email teams never talk. We bridge that gap. Seen 3.2× ROAS improvements once flows are aligned.' },
  { day: 12, label: 'Question-led',   subject: 'Quick question about your email revenue',       preview: "What % of Graza's revenue comes from email today? No trick question — just helps me know if there's a real opportunity here." },
  { day: 16, label: 'Resource share', subject: 'Benchmark: top DTC email revenue %',            preview: 'Put together this benchmark from 50 DTC brands. Top performers: 32-40% email. Median: 18%.' },
  { day: 21, label: 'Referral ask',   subject: 'Not the right time?',                           preview: "No worries. If you know another DTC founder battling low email revenue, I'd love an intro." },
  { day: 27, label: 'Graceful exit',  subject: 'Closing the loop',                              preview: "Last note — if you ever want to explore what a 90-day email transformation looks like for Graza, the door's open." },
]

export function SequenceScreen({ p }: { p: number }) {
  const contactSel   = p >= 0.1
  const genClicked   = p >= 0.17
  const generating   = p >= 0.17 && p < 0.32
  const emailsVis    = p >= 0.32
  const emailCount   = emailsVis ? Math.min(8, Math.floor(((p - 0.32) / 0.52) * 10)) : 0
  const sendHighlight= p >= 0.88

  return (
    <AppShell active="discover" title="Discover" subtitle="Graza · Sarah Osei">
      <div style={{ height: '100%', display: 'flex', overflow: 'hidden' }}>
        {/* Left: contact context */}
        <div style={{ width: 200, flexShrink: 0, borderRight: '1px solid rgba(255,255,255,0.40)', padding: 12, background: 'rgba(255,255,255,0.20)' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: C.fgDim, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 9 }}>Company</div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 12, padding: 9, borderRadius: 9, background: 'rgba(255,255,255,0.60)' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#fbbf24,#f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>🫒</div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: C.fg }}>Graza</div>
              <div style={{ fontSize: 9, color: C.fgMid }}>Food & Bev · 45 employees</div>
              <div style={{ fontSize: 9, color: C.green, fontWeight: 700, marginTop: 2 }}>⚡ 97/100</div>
            </div>
          </div>
          <div style={{ fontSize: 10, fontWeight: 700, color: C.fgDim, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 7 }}>Contact</div>
          {[{ name: 'Mike Kanter', role: 'CEO', sel: false }, { name: 'Sarah Osei', role: 'Head of Marketing', sel: contactSel }].map(c => (
            <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '7px 9px', borderRadius: 9, marginBottom: 5, background: c.sel ? C.primaryDim : 'rgba(255,255,255,0.50)', border: `1.5px solid ${c.sel ? C.primary : 'transparent'}` }}>
              <Avatar name={c.name} size={24} />
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: C.fg }}>{c.name}</div>
                <div style={{ fontSize: 8, color: C.fgMid }}>{c.role}</div>
              </div>
              {c.sel && <div style={{ marginLeft: 'auto', fontSize: 8, fontWeight: 700, color: C.primary }}>✓</div>}
            </div>
          ))}
        </div>

        {/* Right: sequence */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.40)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: C.fg }}>Sarah Osei · Graza</div>
              <div style={{ fontSize: 9, color: C.fgDim }}>Head of Marketing · sarah@graza.co</div>
            </div>
            <div style={{ marginLeft: 'auto' }}>
              {!genClicked && (
                <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 9, background: C.grad, color: '#fff', fontSize: 11, fontWeight: 700, border: 'none', cursor: 'pointer', boxShadow: C.shadow, fontFamily: 'inherit' }}>
                  <SparklesIcon size={12} color="#fff" /> Generate 8-email sequence
                </button>
              )}
              {generating && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '8px 14px', borderRadius: 9, background: C.primaryDim, border: `1px solid ${C.primaryBorder}` }}>
                  <Spinner size={13} />
                  <span style={{ fontSize: 11, fontWeight: 700, color: C.primary }}>Writing sequence…</span>
                </div>
              )}
              {emailsVis && (
                <div style={{ fontSize: 10, color: C.green, fontWeight: 700 }}>✓ {emailCount} / 8 emails ready</div>
              )}
            </div>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: 12 }}>
            {generating && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {[1,2,3].map(i => <div key={i} style={{ height: 54, borderRadius: 11, background: C.primaryDim, opacity: 1 - i * 0.25 }} />)}
              </div>
            )}
            {emailCount > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {EMAILS.slice(0, emailCount).map((email, i) => (
                  <div key={email.day} style={{ borderRadius: 11, overflow: 'hidden', background: C.glass, border: `1px solid ${C.glassBorder}` }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 12px', borderBottom: '1px solid rgba(255,255,255,0.40)' }}>
                      <div style={{ width: 22, height: 22, borderRadius: 7, background: i < 3 ? C.grad : C.primaryDim, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, fontWeight: 800, color: i < 3 ? '#fff' : C.primary, flexShrink: 0 }}>{email.day}d</div>
                      <div style={{ flex: 1, fontSize: 10, fontWeight: 700, color: C.fg }}>{email.subject}</div>
                      <div style={{ fontSize: 8, color: C.fgDim }}>{email.label}</div>
                    </div>
                    {i < 3 && <div style={{ padding: '7px 12px', fontSize: 10, color: C.fgMid, lineHeight: 1.6 }}>{email.preview.slice(0, 100)}…</div>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {emailCount >= 8 && (
            <div style={{ padding: '10px 14px', borderTop: '1px solid rgba(255,255,255,0.40)', background: 'rgba(255,255,255,0.30)' }}>
              <button style={{ width: '100%', padding: '11px', borderRadius: 11, border: 'none', background: sendHighlight ? C.gradPink : C.grad, color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, boxShadow: sendHighlight ? '0 0 30px rgba(124,110,247,0.40)' : C.shadow, fontFamily: 'inherit' }}>
                ✉ Send sequence to Sarah →
              </button>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
