import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { W, H, APP_W, APP_H, BG } from '../tokens'
import { DiscoverScreen } from '../screens/DiscoverScreen'
import { ZoomWrapper } from '../overlays/ZoomWrapper'
import { HookText, BeatCaption, KammieBadge, EndCard, Vignettes } from '../overlays/TextOverlays'

const SCALE_BASE = W / APP_W
const APP_RENDERED_H = APP_H * SCALE_BASE
const appTop = (H - APP_RENDERED_H) / 2

export function Discover() {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const p = frame / durationInFrames

  // p=0.28→f=84 results appear, p=0.46→f=138 Graza expanded, p=0.68→f=204 enriched, p=0.86→f=258 Sarah selected
  const zooms = [
    { frame: 0,   scale: SCALE_BASE,        x: 0, y: -30 },  // show search bar at top
    { frame: 25,  scale: SCALE_BASE * 1.2,  x: 0, y: -40 },  // zoom into search bar
    { frame: 95,  scale: SCALE_BASE * 1.1,  x: 0, y: 0   },  // pull back as company cards appear
    { frame: 150, scale: SCALE_BASE * 1.3,  x: 0, y: 20  },  // zoom into Graza expanded card
    { frame: 220, scale: SCALE_BASE * 1.3,  x: 0, y: 40  },  // slide down to contacts section
    { frame: 270, scale: SCALE_BASE * 1.25, x: 0, y: 50  },  // hold on Sarah selected
    { frame: 285, scale: SCALE_BASE,        x: 0, y: 0   },  // zoom out before end card
  ]

  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: 'absolute', top: appTop, left: 0, width: W, height: APP_RENDERED_H, overflow: 'hidden' }}>
        <ZoomWrapper frame={frame} keyframes={zooms}>
          <div style={{ width: APP_W, height: APP_H, transform: `scale(${SCALE_BASE})`, transformOrigin: 'top left' }}>
            <DiscoverScreen p={p} />
          </div>
        </ZoomWrapper>
      </div>

      <Vignettes />
      <KammieBadge frame={frame} />

      <HookText frame={frame} text="Find your perfect prospect." sub="AI scores every company for fit." startFrame={0} endFrame={45} />
      <BeatCaption frame={frame} text="Graza. 97/100 fit score. Sarah Osei selected." accent="Graza" startFrame={200} endFrame={272} />
      <EndCard frame={frame} totalFrames={durationInFrames} />
    </AbsoluteFill>
  )
}
