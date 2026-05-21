import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { W, H, APP_W, APP_H, BG } from '../tokens'
import { StrategyScreen } from '../screens/StrategyScreen'
import { ZoomWrapper } from '../overlays/ZoomWrapper'
import { HookText, BeatCaption, KammieBadge, EndCard, Vignettes } from '../overlays/TextOverlays'

const SCALE_BASE = W / APP_W
const APP_RENDERED_H = APP_H * SCALE_BASE
const appTop = (H - APP_RENDERED_H) / 2

export function Strategy() {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const p = frame / durationInFrames

  // zoom into URL field while typing, hold through scan steps, widen for profile card
  const zooms = [
    { frame: 0,   scale: SCALE_BASE,        x: 0, y: 0   },
    { frame: 20,  scale: SCALE_BASE * 1.3,  x: 0, y: -20 },  // zoom into form
    { frame: 95,  scale: SCALE_BASE * 1.3,  x: 0, y: -20 },  // hold on scan steps
    { frame: 180, scale: SCALE_BASE * 1.25, x: 0, y: -10 },  // slide up slightly as steps complete
    { frame: 245, scale: SCALE_BASE * 1.35, x: 0, y: 10  },  // zoom into profile card appearing
    { frame: 330, scale: SCALE_BASE * 1.3,  x: 0, y: 10  },  // hold on full profile
    { frame: 370, scale: SCALE_BASE,        x: 0, y: 0   },  // zoom out before end card
  ]

  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: 'absolute', top: appTop, left: 0, width: W, height: APP_RENDERED_H, overflow: 'hidden' }}>
        <ZoomWrapper frame={frame} keyframes={zooms}>
          <div style={{ width: APP_W, height: APP_H, transform: `scale(${SCALE_BASE})`, transformOrigin: 'top left' }}>
            <StrategyScreen p={p} />
          </div>
        </ZoomWrapper>
      </div>

      <Vignettes />
      <KammieBadge frame={frame} />

      <HookText frame={frame} text="Drop your URL. Kammie builds your strategy." sub="ICP · personas · pain points — in seconds." startFrame={0} endFrame={45} />
      <BeatCaption frame={frame} text="Your full outreach strategy. Built by Kammie." accent="Kammie" startFrame={230} endFrame={320} />
      <EndCard frame={frame} totalFrames={durationInFrames} />
    </AbsoluteFill>
  )
}
