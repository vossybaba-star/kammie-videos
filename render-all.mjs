import { execSync } from 'child_process'
import { mkdirSync } from 'fs'

mkdirSync('out', { recursive: true })

const clips = [
  { id: 'Signup',   out: '01-signup.mp4'   },
  { id: 'Strategy', out: '02-strategy.mp4' },
  { id: 'Discover', out: '03-discover.mp4' },
  { id: 'Research', out: '04-research.mp4' },
  { id: 'Sequence', out: '05-sequence.mp4' },
  { id: 'Replies',  out: '06-replies.mp4'  },
]

for (const clip of clips) {
  console.log(`\n🎬 Rendering ${clip.id}…`)
  execSync(
    `npx remotion render src/index.ts ${clip.id} out/${clip.out} --codec=h264 --log=verbose`,
    { stdio: 'inherit' }
  )
  console.log(`✅ ${clip.out} done`)
}

console.log('\n🎉 All 6 clips rendered to out/')
