import { useCallback, useEffect, useRef, useState } from "react"

/* Minimal typing for the Web Speech API (not in the DOM lib). */
interface SpeechResult {
  isFinal: boolean
  0: { transcript: string }
}
interface SpeechEvent {
  resultIndex: number
  results: ArrayLike<SpeechResult>
}
interface Recognition {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((e: SpeechEvent) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}
type RecognitionCtor = new () => Recognition

const getRecognition = (): RecognitionCtor | undefined => {
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

export type VoiceState = "idle" | "recording" | "error"

/**
 * Voice input for the composer: microphone level for the waveform, a timer, and live
 * transcription where the browser supports it. Nothing is sent until the founder sends it.
 */
export function useVoice(onText: (text: string) => void) {
  const [state, setState] = useState<VoiceState>("idle")
  const [seconds, setSeconds] = useState(0)
  const [levels, setLevels] = useState<number[]>(() => Array(28).fill(0.08))
  const [interim, setInterim] = useState("")
  const [error, setError] = useState("")
  const supportsTranscription = typeof window !== "undefined" && !!getRecognition()

  const stream = useRef<MediaStream | null>(null)
  const audio = useRef<AudioContext | null>(null)
  const raf = useRef(0)
  const timer = useRef(0)
  const rec = useRef<Recognition | null>(null)
  const finalText = useRef("")
  const keep = useRef(true)

  const teardown = useCallback(() => {
    cancelAnimationFrame(raf.current)
    window.clearInterval(timer.current)
    stream.current?.getTracks().forEach((t) => t.stop())
    stream.current = null
    void audio.current?.close().catch(() => undefined)
    audio.current = null
  }, [])

  useEffect(() => () => {
    rec.current?.abort()
    teardown()
  }, [teardown])

  const start = useCallback(async () => {
    setError("")
    setInterim("")
    finalText.current = ""
    keep.current = true
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.current = s
      const ctx = new AudioContext()
      audio.current = ctx
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 64
      ctx.createMediaStreamSource(s).connect(analyser)
      const data = new Uint8Array(analyser.frequencyBinCount)
      const tick = () => {
        analyser.getByteFrequencyData(data)
        const avg = data.reduce((a, b) => a + b, 0) / data.length / 255
        setLevels((l) => [...l.slice(1), Math.max(0.08, Math.min(1, avg * 2.4))])
        raf.current = requestAnimationFrame(tick)
      }
      tick()
    } catch {
      setState("error")
      setError("Microphone access is blocked. Allow it in your browser to record.")
      return
    }

    setSeconds(0)
    timer.current = window.setInterval(() => setSeconds((v) => v + 1), 1000)
    setState("recording")

    const Ctor = getRecognition()
    if (Ctor) {
      const r = new Ctor()
      r.lang = navigator.language || "en-GB"
      r.continuous = true
      r.interimResults = true
      r.onresult = (e) => {
        let live = ""
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const res = e.results[i]
          if (res.isFinal) finalText.current += res[0].transcript
          else live += res[0].transcript
        }
        setInterim(finalText.current + live)
      }
      r.onerror = (e) => {
        if (e.error !== "aborted" && e.error !== "no-speech") setError("Transcription stopped. You can keep typing instead.")
      }
      r.onend = () => {
        if (keep.current && finalText.current.trim()) onText(finalText.current.trim())
      }
      rec.current = r
      r.start()
    }
  }, [onText])

  /** Stop and keep the transcript in the composer. */
  const stop = useCallback(() => {
    keep.current = true
    teardown()
    setState("idle")
    if (rec.current) rec.current.stop()
    else if (!supportsTranscription) setError("Voice transcription isn't available in this browser. Your recording wasn't kept.")
    rec.current = null
  }, [teardown, supportsTranscription])

  /** Stop and discard. */
  const cancel = useCallback(() => {
    keep.current = false
    rec.current?.abort()
    rec.current = null
    teardown()
    setInterim("")
    setState("idle")
  }, [teardown])

  return { state, seconds, levels, interim, error, supportsTranscription, start, stop, cancel, clearError: () => setError("") }
}

export const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
