import { ref } from 'vue'
import { assetUrl } from '../utils/assetUrl'

/**
 * 伽勒爾體育場道館戰風（Sword & Shield Gym Leader 風格原創合成 BGM）
 * 100% 本地 Web Audio API 即時合成，免外連音檔、零 404 與版權問題。
 * 約 148 BPM：四拍大鼓 + 拍手/小鼓 + 震撼鋸齒波 Bass + 體育場電子主旋律 + 群眾應援呼聲感合聲！
 * 如需替換為個人擁有的音檔，只要將 .mp3 / .m4a 上傳到 public/audio/（建議命名 gym-bgm.mp3），
 * 建置時會自動偵測並切換播放，無須手動修改程式碼。
 */
/* global __CUSTOM_BGM_PATH__ */
const DETECTED_BGM_PATH = typeof __CUSTOM_BGM_PATH__ === 'string' ? __CUSTOM_BGM_PATH__ : ''
const CUSTOM_BGM_URL = DETECTED_BGM_PATH ? assetUrl(DETECTED_BGM_PATH) : ''

const musicEnabled = ref(false)
let audioCtx = null
let masterGain = null
let loopTimer = null
let customAudio = null
let stepIdx = 0

// F# 小調（148 BPM，八分音符 = ~101ms）體育場電子搖滾進行
const BPM_STEP_MS = 101 // sixteenth-like punchy pulse (half-beat drive)
const TOTAL_STEPS = 64

// Bass pattern (F#1 / F#2 / A / B / C# / E octave bounce)
const BASS = [
  92.5, 0, 185.0, 92.5, 92.5, 0, 185.0, 92.5,
  92.5, 0, 185.0, 92.5, 110.0, 0, 123.47, 0,
  73.42, 0, 146.83, 73.42, 73.42, 0, 146.83, 73.42,
  82.41, 0, 164.81, 82.41, 110.0, 0, 138.59, 0,
  92.5, 0, 185.0, 92.5, 92.5, 0, 185.0, 92.5,
  123.47, 0, 246.94, 123.47, 110.0, 0, 185.0, 0,
  82.41, 0, 164.81, 82.41, 92.5, 0, 110.0, 0,
  138.59, 138.59, 0, 138.59, 123.47, 0, 110.0, 0,
]

// Bright stadium anthem lead synth (inspired by energetic EDM-rock gym battle drops)
const LEAD = [
  369.99, 0, 369.99, 440.0, 493.88, 0, 554.37, 0,
  493.88, 0, 440.0, 0, 369.99, 0, 329.63, 0,
  587.33, 0, 587.33, 554.37, 493.88, 0, 440.0, 0,
  493.88, 0, 554.37, 0, 659.25, 0, 0, 0,
  739.99, 0, 739.99, 659.25, 587.33, 0, 554.37, 0,
  493.88, 0, 554.37, 0, 587.33, 0, 659.25, 0,
  739.99, 0, 659.25, 0, 587.33, 0, 554.37, 493.88,
  554.37, 0, 659.25, 0, 739.99, 0, 0, 0,
]

// Rhythmic stadium chant chord hits ("Whoa-oh-oh!" energy on strong bars)
const CHANT_CHORDS = {
  0: [185.0, 220.0, 277.18],
  16: [146.83, 220.0, 293.66],
  24: [164.81, 246.94, 329.63],
  32: [185.0, 220.0, 277.18],
  40: [246.94, 293.66, 369.99],
  48: [164.81, 246.94, 329.63],
  56: [277.18, 329.63, 415.3],
}

function ensureCtx() {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return null
    audioCtx = new AudioContextClass()
    masterGain = audioCtx.createGain()
    masterGain.gain.value = 0.72
    masterGain.connect(audioCtx.destination)
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

function playKick() {
  const ctx = ensureCtx()
  if (!ctx || !masterGain) return
  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(145, now)
  osc.frequency.exponentialRampToValueAtTime(42, now + 0.11)
  gain.gain.setValueAtTime(0.18, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13)
  osc.connect(gain)
  gain.connect(masterGain)
  osc.start(now)
  osc.stop(now + 0.14)
}

function playClapSnare() {
  const ctx = ensureCtx()
  if (!ctx || !masterGain) return
  const duration = 0.09
  const bufferSize = Math.floor(ctx.sampleRate * duration)
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1

  const noise = ctx.createBufferSource()
  noise.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = 1850
  filter.Q.value = 1.1

  const gain = ctx.createGain()
  const now = ctx.currentTime
  gain.gain.setValueAtTime(0.065, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  noise.connect(filter)
  filter.connect(gain)
  gain.connect(masterGain)
  noise.start(now)
}

function playHiHat() {
  const ctx = ensureCtx()
  if (!ctx || !masterGain) return
  const duration = 0.028
  const bufferSize = Math.floor(ctx.sampleRate * duration)
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1
  const noise = ctx.createBufferSource()
  noise.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'highpass'
  filter.frequency.value = 6500
  const gain = ctx.createGain()
  const now = ctx.currentTime
  gain.gain.setValueAtTime(0.022, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  noise.connect(filter)
  filter.connect(gain)
  gain.connect(masterGain)
  noise.start(now)
}

function playTone(freq, duration = 0.14, gainPeak = 0.032, type = 'sawtooth', cutoff = 2800) {
  const ctx = ensureCtx()
  if (!ctx || !masterGain || !freq) return
  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, now)
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(cutoff, now)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  osc.connect(filter)
  filter.connect(gain)
  gain.connect(masterGain)
  osc.start(now)
  osc.stop(now + duration + 0.02)
}

function playChantChord(freqs) {
  freqs.forEach((f) => playTone(f, 0.42, 0.014, 'sawtooth', 1400))
}

function playCrowdSwell() {
  const ctx = ensureCtx()
  if (!ctx || !masterGain) return
  const duration = 0.85
  const bufferSize = Math.floor(ctx.sampleRate * duration)
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1
  const noise = ctx.createBufferSource()
  noise.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = 950
  filter.Q.value = 0.7
  const gain = ctx.createGain()
  const now = ctx.currentTime
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(0.026, now + 0.35)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  noise.connect(filter)
  filter.connect(gain)
  gain.connect(masterGain)
  noise.start(now)
}

function stepStadiumBgm() {
  const i = stepIdx % TOTAL_STEPS

  // Four-on-the-floor kick & stadium clap backbeat
  if (i % 4 === 0) playKick()
  if (i % 8 === 4) playClapSnare()
  if (i % 2 === 1) playHiHat()

  // Driving saw bass
  const bass = BASS[i]
  if (bass > 0) playTone(bass, 0.14, 0.036, 'sawtooth', 620)

  // Stadium lead anthem
  const lead = LEAD[i]
  if (lead > 0) playTone(lead, 0.16, 0.024, 'square', 2600)

  // Stadium chord chant stabs + crowd cheer swell on phrase boundaries
  if (CHANT_CHORDS[i]) playChantChord(CHANT_CHORDS[i])
  if (i === 0 || i === 32) playCrowdSwell()

  stepIdx += 1
}

function startSynthBgm() {
  if (loopTimer) return
  // 體育場登場短號 + 群眾歡呼
  playCrowdSwell()
  playTone(369.99, 0.09, 0.032, 'square', 2400)
  setTimeout(() => playTone(493.88, 0.09, 0.032, 'square', 2600), 80)
  setTimeout(() => playTone(739.99, 0.2, 0.036, 'square', 3000), 165)
  stepIdx = 0
  loopTimer = setInterval(stepStadiumBgm, BPM_STEP_MS)
}

export function useSound() {
  function toggleMusic() {
    musicEnabled.value = !musicEnabled.value
    if (musicEnabled.value) {
      if (CUSTOM_BGM_URL && typeof Audio !== 'undefined') {
        if (!customAudio) {
          customAudio = new Audio(CUSTOM_BGM_URL)
          customAudio.loop = true
          customAudio.volume = 0.5
          customAudio.addEventListener('error', () => {
            if (musicEnabled.value) startSynthBgm()
          })
        }
        customAudio.play().catch(() => {
          if (musicEnabled.value) startSynthBgm()
        })
        return
      }
      startSynthBgm()
    } else {
      if (loopTimer) {
        clearInterval(loopTimer)
        loopTimer = null
      }
      if (customAudio) customAudio.pause()
    }
  }

  function playClick() {
    if (!musicEnabled.value) return
    playTone(739.99, 0.05, 0.02, 'square', 2600)
  }

  function playRoll() {
    if (!musicEnabled.value) return
    playTone(369.99, 0.06, 0.026, 'square', 2200)
    setTimeout(() => playTone(493.88, 0.06, 0.028, 'square', 2400), 65)
    setTimeout(() => playTone(659.25, 0.09, 0.03, 'square', 2800), 130)
  }

  function playEvolve() {
    if (!musicEnabled.value) return
    const notes = [493.88, 554.37, 659.25, 739.99, 987.77]
    playCrowdSwell()
    notes.forEach((n, i) => {
      setTimeout(() => playTone(n, 0.16, 0.034, 'square', 3200), i * 90)
    })
  }

  return {
    musicEnabled,
    toggleMusic,
    playClick,
    playRoll,
    playEvolve,
  }
}
