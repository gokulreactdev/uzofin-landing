// Tiny Web Audio synth for UI feedback. Everything is generated on the fly,
// so there are no audio files to load and nothing plays until the user opts in.

let ctx = null
let master = null

function getContext() {
  if (ctx) return ctx
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return null
  ctx = new AudioCtx()
  master = ctx.createGain()
  master.gain.value = 0.35
  master.connect(ctx.destination)
  return ctx
}

// Browsers keep the context suspended until a user gesture
export async function unlockAudio() {
  const c = getContext()
  if (c && c.state === 'suspended') {
    try {
      await c.resume()
    } catch {
      /* ignore - will retry on next gesture */
    }
  }
  return c
}

function tone({ freq = 440, to, type = 'sine', duration = 0.12, gain = 0.2, delay = 0 }) {
  const c = getContext()
  if (!c || c.state !== 'running') return
  const t = c.currentTime + delay
  const osc = c.createOscillator()
  const amp = c.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + duration)

  amp.gain.setValueAtTime(0.0001, t)
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.01)
  amp.gain.exponentialRampToValueAtTime(0.0001, t + duration)

  osc.connect(amp).connect(master)
  osc.start(t)
  osc.stop(t + duration + 0.02)
}

const sounds = {
  // soft tick on hover
  hover: () => tone({ freq: 1800, type: 'sine', duration: 0.05, gain: 0.04 }),
  // short "pop" for button presses
  click: () => {
    tone({ freq: 520, to: 880, type: 'triangle', duration: 0.09, gain: 0.16 })
    tone({ freq: 1320, type: 'sine', duration: 0.06, gain: 0.05, delay: 0.03 })
  },
  // airy sweep, used for carousel / section changes
  whoosh: () => tone({ freq: 220, to: 660, type: 'sine', duration: 0.28, gain: 0.07 }),
  // three-note chime when sound is switched on / page is ready
  chime: () => {
    ;[523.25, 659.25, 987.77].forEach((f, i) =>
      tone({ freq: f, type: 'sine', duration: 0.5, gain: 0.09, delay: i * 0.09 }),
    )
  },
}

export function playSound(name) {
  sounds[name]?.()
}
