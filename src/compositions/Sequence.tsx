import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { W, H, APP_W, APP_H, BG } from '../tokens'
import { SequenceScreen } from '../screens/SequenceScreen'
import { ZoomWrapper } from '../overlays/ZoomWrapper'
import { HookText, BeatCaption, KammieBadge, EndCard, Vignettes } from '../overlays/TextOverlays'

const SCALE_BASE = W / APP_W
const APP_RENDERED_H = APP_H * SCALE_BASE
const appTop = (H - APP_RENDERED_H) / 2

export function Sequence() {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const p = frame / durationInFrames

  // p=0.17→f=77 generate clicked, p=0.32→f=144 emails visible, p=0.88→f=396 send highlight
  const zooms = [
    { frame: 0,   scale: SCALE_BASE,        x: 0, y: -20 },  // show contact + generate btn
    { frame: 30,  scale: SCALE_BASE * 1.2,  x: 0, y: -30 },  // zoom into header + button
    { frame: 90,  scale: SCALE_BASE * 1.15, x: 0, y: -20 },  // hold on generating spinner
    { frame: 155, scale: SCALE_BASE * 1.1,  x: 0, y: 0   },  // pull back as emails appear
    { frame: 250, scale: SCALE_BASE * 1.2,  x: 0, y: 20  },  // zoom into email list
    { frame: 360, scale: SCALE_BASE * 1.25, x: 0, y: 50  },  // zoom down to send button
    { frame: 420, scale: SCALE_BASE * 1.25, x: 0, y: 55  },  // hold on send button glowing
    { frame: 440, scale: SCALE_BASE,        x: 0, y: 0   },  // zoom out before end card
  ]

  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: 'absolute', top: appTop, left: 0, width: W, height: APP_RENDERED_H, overflow: 'hidden' }}>
        <ZoomWrapper frame={frame} keyframes={zooms}>
          <div style={{ width: APP_W, height: APP_H, transform: `scale(${SCALE_BASE})`, transformOrigin: 'top left' }}>
            <SequenceScreen p={p} />
          </div>
        </ZoomWrapper>
      </div>

      <Vignettes />
      <KammieBadge frame={frame} />

      <HookText frame={frame} text="8 personalised emails. Written in seconds." sub="Based on Sarah's own words." startFrame={0} endFrame={45} />
      <BeatCaption frame={frame} text="Each email references Graza's actual situation." accent="Graza" startFrame={230} endFrame={330} />
      <EndCard frame={frame} totalFrames={durationInFrames} />
    </AbsoluteFill>
  )
}
