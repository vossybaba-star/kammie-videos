import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { W, H, APP_W, APP_H, BG } from '../tokens'
import { SignUpScreen } from '../screens/SignUpScreen'
import { ZoomWrapper } from '../overlays/ZoomWrapper'
import { HookText, BeatCaption, KammieBadge, EndCard, Vignettes } from '../overlays/TextOverlays'

// Canvas: 1080x1920  App: 960x540 rendered inside a 1080-wide slot
const SCALE_BASE = W / APP_W  // 1.125 — fills canvas width
const APP_RENDERED_H = APP_H * SCALE_BASE  // ~607px

export function Signup() {
  const frame = useCurrentFrame()
  const { durationInFrames, fps } = useVideoConfig()
  const p = frame / durationInFrames

  // App is centered vertically
  const appTop = (H - APP_RENDERED_H) / 2  // ~657px from top

  // Zoom keyframes: zoom into email field, then google button, then connected state
  const zooms = [
    { frame: 0,   scale: SCALE_BASE,        x: 0,   y: 0   },   // normal
    { frame: 30,  scale: SCALE_BASE * 1.0,  x: 0,   y: 0   },   // hold
    { frame: 55,  scale: SCALE_BASE * 1.45, x: 0,   y: 40  },   // zoom into email field
    { frame: 90,  scale: SCALE_BASE * 1.45, x: 0,   y: 60  },   // hold on fields
    { frame: 120, scale: SCALE_BASE * 1.35, x: 0,   y: 90  },   // slide to google btn
    { frame: 160, scale: SCALE_BASE * 1.45, x: 0,   y: 60  },   // zoom: "Connecting..."
    { frame: 230, scale: SCALE_BASE * 1.5,  x: 0,   y: 80  },   // zoom: connected badge
    { frame: 300, scale: SCALE_BASE,        x: 0,   y: 0   },   // zoom out before end card
  ]

  return (
    <AbsoluteFill style={{ background: BG }}>
      {/* App layer */}
      <div style={{ position: 'absolute', top: appTop, left: 0, width: W, height: APP_RENDERED_H, overflow: 'hidden' }}>
        <ZoomWrapper frame={frame} keyframes={zooms}>
          <div style={{ width: APP_W, height: APP_H, transform: `scale(${SCALE_BASE})`, transformOrigin: 'top left' }}>
            <SignUpScreen p={p} />
          </div>
        </ZoomWrapper>
      </div>

      <Vignettes />
      <KammieBadge frame={frame} />

      <HookText frame={frame} text="Sign up in 10 seconds." sub="Google + email — done." startFrame={0} endFrame={40} />
      <BeatCaption frame={frame} text="Your inbox connected. Kammie ready to send." accent="Kammie" startFrame={180} endFrame={260} />
      <EndCard frame={frame} totalFrames={durationInFrames} />
    </AbsoluteFill>
  )
}
