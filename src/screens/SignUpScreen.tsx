import React from 'react'
import { C } from '../tokens'
import { KammieLogo, GoogleIcon, CheckIcon, Spinner } from '../components/ui'

export function SignUpScreen({ p }: { p: number }) {
  const showEmail     = p >= 0.08
  const showPass      = p >= 0.18
  const showLoading   = p >= 0.35
  const showConnected = p >= 0.65

  const URL_TYPED = 'alex@velocitygrowth.co'
  const typedEmail = showEmail
    ? URL_TYPED.slice(0, p < 0.22 ? Math.floor(((p - 0.08) / 0.14) * URL_TYPED.length) : URL_TYPED.length)
    : ''

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `radial-gradient(ellipse at 50% 0%, rgba(124,110,247,0.20) 0%, ${C.bg} 65%)`, fontFamily: "'Manrope',sans-serif" }}>
      <div style={{ width: 340 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, marginBottom: 8 }}>
            <KammieLogo size={34} />
            <span style={{ fontSize: 20, fontWeight: 800, background: C.grad, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Kammie</span>
          </div>
          <div style={{ fontSize: 10, color: C.fgDim, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>AI Outreach Engine</div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.92)', borderRadius: 20, border: '1px solid rgba(255,255,255,0.80)', boxShadow: C.shadow, overflow: 'hidden' }}>
          <div style={{ height: 3, background: C.grad }} />
          <div style={{ padding: '24px 24px 20px' }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: C.fg, marginBottom: 4 }}>Create your account</div>
            <div style={{ fontSize: 12, color: C.fgMid, marginBottom: 20 }}>Start finding the right people today.</div>

            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.fgMid, marginBottom: 4, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Email</div>
              <div style={{ padding: '9px 12px', borderRadius: 10, border: `1.5px solid ${showEmail ? 'rgba(124,110,247,0.35)' : 'rgba(124,110,247,0.15)'}`, background: showEmail ? C.primaryDim : '#fff', fontSize: 12, fontWeight: 600, color: C.fg, minHeight: 36 }}>
                {typedEmail}
                {showEmail && typedEmail.length < URL_TYPED.length && <span style={{ display: 'inline-block', width: 1.5, height: 12, background: C.primary, marginLeft: 1, verticalAlign: 'middle' }} />}
              </div>
            </div>

            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.fgMid, marginBottom: 4, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Password</div>
              <div style={{ padding: '9px 12px', borderRadius: 10, border: '1.5px solid rgba(124,110,247,0.15)', background: '#fff', fontSize: 14, color: C.fgDim, letterSpacing: 3, minHeight: 36 }}>
                {showPass ? '●●●●●●●●●●' : ''}
              </div>
            </div>

            {!showConnected && (
              <button style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, padding: '11px', borderRadius: 12, border: `1.5px solid ${showLoading ? C.primary : 'rgba(124,110,247,0.28)'}`, background: showLoading ? C.gradPink : '#fff', color: showLoading ? '#fff' : C.fg, fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', boxShadow: showLoading ? C.shadow : 'none' }}>
                {showLoading ? <Spinner size={15} color="#fff" /> : <GoogleIcon />}
                {showLoading ? 'Connecting with Google…' : 'Continue with Google'}
              </button>
            )}

            {showConnected && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '13px 15px', borderRadius: 12, background: C.greenDim, border: `1px solid ${C.greenBorder}` }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <CheckIcon size={14} />
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#15803d' }}>Email connected!</div>
                  <div style={{ fontSize: 10, color: '#166534' }}>alex@velocitygrowth.co via Google</div>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: C.green }} />
                  <span style={{ fontSize: 9, fontWeight: 700, color: C.green }}>LIVE</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
