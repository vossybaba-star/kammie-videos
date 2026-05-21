import React from 'react'
import { interpolate } from 'remotion'

export type ZoomKeyframe = {
  frame: number
  scale: number
  x: number   // translate X in px (positive = move right)
  y: number   // translate Y in px (positive = move down)
}

type Props = {
  frame: number
  keyframes: ZoomKeyframe[]
  children: React.ReactNode
}

export function ZoomWrapper({ frame, keyframes, children }: Props) {
  if (keyframes.length === 0) return <>{children}</>

  const frames = keyframes.map(k => k.frame)
  const opts   = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

  const scale = interpolate(frame, frames, keyframes.map(k => k.scale), opts)
  const x     = interpolate(frame, frames, keyframes.map(k => k.x),     opts)
  const y     = interpolate(frame, frames, keyframes.map(k => k.y),     opts)

  return (
    <div style={{
      width: '100%', height: '100%',
      transform: `scale(${scale}) translate(${x}px, ${y}px)`,
      transformOrigin: 'center center',
      willChange: 'transform',
    }}>
      {children}
    </div>
  )
}
