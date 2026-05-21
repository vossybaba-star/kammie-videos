import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { W, H, APP_W, APP_H, BG } from '../tokens'
import { ResearchScreen } from '../screens/ResearchScreen'
import { ZoomWrapper } from '../overlays/ZoomWrapper'
import { HookText, BeatCaption, KammieBadge, EndCard, Vignettes } from '../overlays/TextOverlays'

const SCALE_BASE = W / APP_W
const APP_RENDERED_H = APP_H * SCALE_BASE
const appTop = (H - APP_RENDERED_H) / 2

export function Research() {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const p = frame / durationInFrames

  // p=0.14→f=55 company intel, p=0.42→f=164 prospect intel, p=0.68→f=265 angle card, p=0.84→f=328 pulse
  const zooms = [
    { frame: 0,   scale: SCALE_BASE,        x: 0, y: -20 },  // loading state, show top
    { frame: 30,  scale: SCALE_BASE * 1.15, x: 0, y: -30 },  // zoom into loading steps
    { frame: 90,  scale: SCALE_BASE * 1.0,  x: 0, y: 0   },  // pull back for intel grid
    { frame: 160, scale: SCALE_BASE * 1.1,  x: -35, y: 10 }, // slight left+zoom on prospect panel appearing
    { frame: 230, scale: SCALE_BASE * 1.05, x: 0, y: 20  },  // center for full intel
    { frame: 270, scale: SCALE_BASE * 1.2,  x: 0, y: 50  },  // zoom into angle synthesis card
    { frame: 350, scale: SCALE_BASE * 1.15, x: 0, y: 50  },  // hold on angle card
    { frame: 375, scale: SCALE_BASE,        x: 0, y: 0   },  // zoom out before end card
  ]

  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: 'absolute', top: appTop, left: 0, width: W, height: APP_RENDERED_H, overflow: 'hidden' }}>
        <ZoomWrapper frame={frame} keyframes={zooms}>
          <div style={{ width: APP_W, height: APP_H, transform: `scale(${SCALE_BASE})`, transformOrigin: 'top left' }}>
            <ResearchScreen p={p} />
          </div>
        </ZoomWrapper>
      </div>

      <Vignettes />
      <KammieBadge frame={frame} />

      <HookText frame={frame} text="Kammie finds the angle that wins replies." sub="Company signals · prospect intel · synthesised." startFrame={0} endFrame={48} />
      <BeatCaption frame={frame} text="Sarah posted about bad email conversions. Kammie saw it." accent="Kammie" startFrame={255} endFrame={345} />
      <EndCard frame={frame} totalFrames={durationInFrames} />
    </AbsoluteFill>
  )
}
