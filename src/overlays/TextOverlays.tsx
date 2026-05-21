import React from 'react'
import { interpolate, spring } from 'remotion'
import { AbsoluteFill } from 'remotion'
import { C, W, H, T, FPS } from '../tokens'

/* ── Hook card (opening 1.5s) ──────────────────────────────────── */
export function HookText({ frame, text, sub, startFrame = 0, endFrame = 45 }: {
  frame: number; text: string; sub?: string; startFrame?: number; endFrame?: number
}) {
  const rel = frame - startFrame
  const dur = endFrame - startFrame
  if (rel < -10 || rel > dur + 10) return null

  const enterProgress = spring({ frame: rel, fps: FPS, config: { damping: 22, stiffness: 180 } })
  const exitOpacity   = rel > dur - 15 ? interpolate(rel, [dur - 15, dur], [1, 0], { extrapolateRight: 'clamp' }) : 1

  const ty = interpolate(enterProgress, [0, 1], [80, 0])
  const op = enterProgress * exitOpacity

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 80 }}>
      <div style={{
        textAlign: 'center', padding: '0 60px',
        transform: `translateY(${ty}px)`,
        opacity: op,
      }}>
        <div style={{
          fontSize: T.hook, fontWeight: 800, color: '#fff', lineHeight: 1.1,
          fontFamily: "'Manrope',sans-serif",
          textShadow: '0 2px 20px rgba(0,0,0,0.6)',
          letterSpacing: '-0.02em',
        }}>
          {text}
        </div>
        {sub && (
          <div style={{
            fontSize: T.sub, fontWeight: 600, color: 'rgba(255,255,255,0.75)',
            fontFamily: "'Manrope',sans-serif", marginTop: 16, lineHeight: 1.3,
            textShadow: '0 1px 10px rgba(0,0,0,0.5)',
          }}>
            {sub}
          </div>
        )}
      </div>
    </AbsoluteFill>
  )
}

/* ── Beat caption (appears mid-clip) ───────────────────────────── */
export function BeatCaption({ frame, text, accent, startFrame, endFrame }: {
  frame: number; text: string; accent?: string; startFrame: number; endFrame: number
}) {
  const rel = frame - startFrame
  const dur = endFrame - startFrame
  if (rel < 0 || rel > dur) return null

  const enter  = spring({ frame: rel, fps: FPS, config: { damping: 20, stiffness: 200 } })
  const exit   = rel > dur - 12 ? interpolate(rel, [dur - 12, dur], [1, 0], { extrapolateRight: 'clamp' }) : 1
  const ty     = interpolate(enter, [0, 1], [40, 0])

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 120 }}>
      <div style={{
        textAlign: 'center', padding: '0 60px',
        transform: `translateY(${ty}px)`,
        opacity: enter * exit,
        maxWidth: 880,
      }}>
        <div style={{
          display: 'inline-block',
          background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(12px)',
          borderRadius: 20, padding: '16px 30px',
          border: `1.5px solid ${accent ? accent + '50' : 'rgba(255,255,255,0.12)'}`,
        }}>
          <div style={{
            fontSize: T.caption, fontWeight: 700, color: '#fff',
            fontFamily: "'Manrope',sans-serif", lineHeight: 1.3,
            textShadow: '0 1px 8px rgba(0,0,0,0.4)',
          }}>
            {accent
              ? text.split(accent).map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span style={{ background: C.grad, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        {accent}
                      </span>
                    )}
                  </React.Fragment>
                ))
              : text}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  )
}

/* ── Kammie badge (top-left watermark) ─────────────────────────── */
export function KammieBadge({ frame }: { frame: number }) {
  const op = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' })
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', top: 60, left: 50,
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(12px)',
        borderRadius: 40, padding: '10px 20px',
        border: '1px solid rgba(255,255,255,0.12)',
        opacity: op,
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.green }} />
        <span style={{ fontSize: 28, fontWeight: 800, color: '#fff', fontFamily: "'Manrope',sans-serif", letterSpacing: '-0.01em' }}>
          kammie.ai
        </span>
      </div>
    </AbsoluteFill>
  )
}

/* ── End card (last 2.5s) ───────────────────────────────────────── */
export function EndCard({ frame, totalFrames }: { frame: number; totalFrames: number }) {
  const startFrame = totalFrames - 75
  const rel = frame - startFrame
  if (rel < 0) return null

  const enter = spring({ frame: rel, fps: FPS, config: { damping: 20, stiffness: 150 } })
  const bgOp  = interpolate(rel, [0, 20], [0, 0.92], { extrapolateRight: 'clamp' })

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', inset: 0, background: `rgba(8,6,15,${bgOp})` }} />
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 28,
        transform: `scale(${interpolate(enter, [0,1], [0.85, 1])})`,
        opacity: enter,
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 80, fontWeight: 800,
            background: C.grad, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            fontFamily: "'Manrope',sans-serif", letterSpacing: '-0.03em', marginBottom: 8,
          }}>
            Try Kammie free
          </div>
          <div style={{ fontSize: T.sub, color: 'rgba(255,255,255,0.65)', fontFamily: "'Manrope',sans-serif", fontWeight: 500 }}>
            Sign up. First sequence in minutes.
          </div>
        </div>
        <div style={{
          background: C.grad, borderRadius: 60, padding: '22px 56px',
          fontSize: 54, fontWeight: 800, color: '#fff',
          fontFamily: "'Manrope',sans-serif", letterSpacing: '-0.01em',
          boxShadow: '0 8px 48px rgba(124,110,247,0.40)',
        }}>
          kammie.ai →
        </div>
        <div style={{ fontSize: T.label, color: 'rgba(255,255,255,0.40)', fontFamily: "'Manrope',sans-serif", fontWeight: 500 }}>
          No credit card · No setup · Your first sequence in minutes
        </div>
      </div>
    </AbsoluteFill>
  )
}

/* ── Gradient vignettes (always-on top/bottom) ─────────────────── */
export function Vignettes() {
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Top fade */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 200, background: 'linear-gradient(to bottom, rgba(8,6,15,0.55) 0%, transparent 100%)' }} />
      {/* Bottom fade */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 300, background: 'linear-gradient(to top, rgba(8,6,15,0.75) 0%, transparent 100%)' }} />
    </AbsoluteFill>
  )
}
