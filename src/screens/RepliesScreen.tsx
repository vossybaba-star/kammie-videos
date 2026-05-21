import React from 'react'
import { C } from '../tokens'
import { AppShell, GlassCard, Avatar } from '../components/ui'

const REPLIES = [
  { from: 'Mike Kanter', co: 'Graza', role: 'Co-Founder & CEO',  msg: "Hey Alex, this is timely — we've been struggling with exactly this. Let's set up a call.", time: 'now',   grad: 'linear-gradient(135deg,#fbbf24,#f59e0b)' },
  { from: 'Sarah Osei',  co: 'Graza', role: 'Head of Marketing', msg: "This is exactly what we need right now. Can you send over a case study?",               time: '2m ago', grad: C.gradPink },
  { from: 'Tom Chen',    co: 'Jolie', role: 'Founder',            msg: "Interested — what does your onboarding process look like for a brand at our stage?",     time: '4m ago', grad: 'linear-gradient(135deg,#34d399,#10b981)' },
]

export function RepliesScreen({ p }: { p: number }) {
  const visible  = p < 0.12 ? 0 : p < 0.38 ? 1 : p < 0.62 ? 2 : 3
  const showStat = p >= 0.82

  return (
    <AppShell active="outreach" title="Replies" subtitle="3 new replies this week">
      <div style={{ padding: 16, height: '100%', display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto' }}>
        {showStat && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '11px 14px', borderRadius: 13, background: 'linear-gradient(135deg,rgba(34,197,94,0.12),rgba(34,197,94,0.06))', border: `1px solid ${C.greenBorder}`, boxShadow: '0 0 30px rgba(34,197,94,0.15)' }}>
            <div style={{ fontSize: 26 }}>🎉</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.fg }}>3 prospects replied!</div>
              <div style={{ fontSize: 10, color: C.fgMid }}>8 sequences sent · 37.5% reply rate · 3× industry average</div>
            </div>
          </div>
        )}

        {visible === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, gap: 9, color: C.fgDim }}>
            <span style={{ fontSize: 36 }}>💬</span>
            <div style={{ fontSize: 12, fontWeight: 600 }}>Waiting for replies…</div>
          </div>
        )}

        {REPLIES.slice(0, visible).map((reply, i) => (
          <GlassCard key={reply.from} style={{ padding: 14 }}>
            <div style={{ display: 'flex', gap: 11, marginBottom: 9 }}>
              <Avatar name={reply.from} size={36} gradient={reply.grad} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: C.fg }}>{reply.from}</span>
                  <span style={{ fontSize: 9, color: C.fgMid }}>· {reply.co}</span>
                  <div style={{ marginLeft: 'auto', padding: '2px 7px', borderRadius: 9, background: C.greenDim, border: `1px solid ${C.greenBorder}`, fontSize: 8, fontWeight: 700, color: C.green }}>Replied ↩</div>
                </div>
                <div style={{ fontSize: 9, color: C.fgDim }}>{reply.role} · {reply.time}</div>
              </div>
            </div>
            <div style={{ padding: '9px 12px', borderRadius: 9, background: 'rgba(255,255,255,0.70)', fontSize: 11, fontWeight: 500, color: C.fg, lineHeight: 1.6 }}>"{reply.msg}"</div>
            <div style={{ display: 'flex', gap: 7, marginTop: 9 }}>
              <button style={{ flex: 1, padding: '7px', borderRadius: 8, background: C.grad, color: '#fff', fontSize: 10, fontWeight: 700, border: 'none', fontFamily: 'inherit', cursor: 'pointer' }}>Reply</button>
              <button style={{ padding: '7px 11px', borderRadius: 8, background: 'rgba(255,255,255,0.70)', color: C.primary, fontSize: 10, fontWeight: 700, border: `1px solid ${C.primaryBorder}`, fontFamily: 'inherit', cursor: 'pointer' }}>Schedule call</button>
            </div>
          </GlassCard>
        ))}
      </div>
    </AppShell>
  )
}
