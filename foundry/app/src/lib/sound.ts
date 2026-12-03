import { useCallback } from "react"

/**
 * Soft interface sounds, made with the Web Audio API so there are no files to load.
 * A few moments only: sending a message, a reply arriving, finishing something, and starting a recording.
 * There is no warning sound on purpose. Sounds can be switched off in Settings.
 */

type Note = { freq: number; to?: number; at: number; dur: number; type?: OscillatorType; gain?: number }
export type Sound = Note[]

/** A quick, light upward blip. */
export const sendSound: Sound = [{ freq: 520, to: 760, at: 0, dur: 0.09, type: "sine", gain: 0.05 }]

/** Two soft rising notes. */
export const receiveSound: Sound = [
  { freq: 660, at: 0, dur: 0.11, type: "triangle", gain: 0.035 },
  { freq: 880, at: 0.07, dur: 0.14, type: "triangle", gain: 0.03 },
]

/** A short, bright chime for a ticked box or a finished task. */
export const doneSound: Sound = [
  { freq: 988, at: 0, dur: 0.16, type: "sine", gain: 0.04 },
  { freq: 1480, at: 0.05, dur: 0.2, type: "sine", gain: 0.025 },
]

/** A round little bubble pop when recording starts. */
export const bubbleSound: Sound = [
  { freq: 320, to: 820, at: 0, dur: 0.07, type: "sine", gain: 0.06 },
  { freq: 900, to: 1200, at: 0.05, dur: 0.05, type: "sine", gain: 0.02 },
]

const KEY = "foundry-sound"
let ctx: AudioContext | null = null

export function soundOn() {
  try {
    return localStorage.getItem(KEY) !== "off"
  } catch {
    return true
  }
}

export function setSoundOn(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off")
  } catch {
    /* per-viewer convenience only */
  }
}

export function playSound(sound: Sound) {
  if (!soundOn() || typeof window === "undefined") return
  try {
    ctx ??= new AudioContext()
    if (ctx.state === "suspended") void ctx.resume()
    const now = ctx.currentTime + 0.01
    for (const n of sound) {
      const osc = ctx.createOscillator()
      const amp = ctx.createGain()
      osc.type = n.type ?? "sine"
      osc.frequency.setValueAtTime(n.freq, now + n.at)
      if (n.to) osc.frequency.exponentialRampToValueAtTime(n.to, now + n.at + n.dur)
      // Fast attack, smooth decay: no clicks.
      amp.gain.setValueAtTime(0.0001, now + n.at)
      amp.gain.exponentialRampToValueAtTime(n.gain ?? 0.04, now + n.at + 0.012)
      amp.gain.exponentialRampToValueAtTime(0.0001, now + n.at + n.dur)
      osc.connect(amp).connect(ctx.destination)
      osc.start(now + n.at)
      osc.stop(now + n.at + n.dur + 0.02)
    }
  } catch {
    /* audio unavailable: stay silent */
  }
}

export function useSound(sound: Sound) {
  return useCallback(() => playSound(sound), [sound])
}
