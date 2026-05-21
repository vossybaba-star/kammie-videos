import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { W, H, APP_W, APP_H, BG } from '../tokens'
import { RepliesScreen } from '../screens/RepliesScreen'
import { ZoomWrapper } from '../overlays/ZoomWrapper'
import { HookText, BeatCaption, KammieBadge, EndCard, Vignettes } from '../overlays/TextOverlays'

const SCALE_BASE = W / APP_W
const APP_RENDERED_H = APP_H * SCALE_BASE
const appTop = (H - APP_RENDERED_H) / 2

export function Replies() {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const p = frame / durationInFrames

  // p=0.12→f=36 reply 1, p=0.38→f=114 reply 2, p=0.62→f=186 reply 3, p=0.82→f=246 celebration
  const zooms = [
    { frame: 0,   scale: SCALE_BASE,        x: 0, y: -10 },  // show empty inbox
    { frame: 40,  scale: SCALE_BASE * 1.3,  x: 0, y: 0   },  // zoom into first reply card
    { frame: 100, scale: SCALE_BASE * 1.2,  x: 0, y: 10  },  // slight pull back for reply 2
    { frame: 170, scale: SCALE_BASE * 1.15, x: 0, y: 20  },  // pull back more for reply 3
    { frame: 220, scale: SCALE_BASE * 1.05, x: 0, y: -10 },  // pull back to show celebration banner
    { frame: 260, scale: SCALE_BASE * 1.1,  x: 0, y: -20 },  // zoom into celebration
    { frame: 285, scale: SCALE_BASE,        x: 0, y: 0   },  // zoom out before end card
  ]

  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: 'absolute', top: appTop, left: 0, width: W, height: APP_RENDERED_H, overflow: 'hidden' }}>
        <ZoomWrapper frame={frame} keyframes={zooms}>
          <div style={{ width: APP_W, height: APP_H, transform: `scale(${SCALE_BASE})`, transformOrigin: 'top left' }}>
            <RepliesScreen p={p} />
          </div>
        </ZoomWrapper>
      </div>

      <Vignettes />
      <KammieBadge frame={frame} />

      <HookText frame={frame} text="Watch the replies come in." sub="3 prospects. Real conversations." startFrame={0} endFrame={35} />
      <BeatCaption frame={frame} text="37.5% reply rate. 3× industry average." accent="37.5%" startFrame={210} endFrame={278} />
      <EndCard frame={frame} totalFrames={durationInFrames} />
    </AbsoluteFill>
  )
}
