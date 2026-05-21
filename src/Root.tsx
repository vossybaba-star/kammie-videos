import React from 'react'
import { Composition } from 'remotion'
import { W, H, FPS } from './tokens'
import { Signup }   from './compositions/Signup'
import { Strategy } from './compositions/Strategy'
import { Discover } from './compositions/Discover'
import { Research } from './compositions/Research'
import { Sequence } from './compositions/Sequence'
import { Replies }  from './compositions/Replies'

export function RemotionRoot() {
  return (
    <>
      <Composition
        id="Signup"
        component={Signup}
        durationInFrames={330}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="Strategy"
        component={Strategy}
        durationInFrames={390}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="Discover"
        component={Discover}
        durationInFrames={300}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="Research"
        component={Research}
        durationInFrames={390}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="Sequence"
        component={Sequence}
        durationInFrames={450}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="Replies"
        component={Replies}
        durationInFrames={300}
        fps={FPS}
        width={W}
        height={H}
      />
    </>
  )
}
