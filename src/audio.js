// Tidebound · original score and sound design. All samples are made in memory.
const rate = 24000
const tau = Math.PI * 2
const pitch = midi => 440 * 2 ** ((midi - 69) / 12)
const rand = (seed = 271) => () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 2147483648 - 1)

// Eight cells per bar. The numbers index the lead scale, and dots leave room
// for natural note tails. Chord arrays start with a bass note.
const songs = [
  {
    bpm: 116, scale: [59,62,64,66,67,69,71,73,74,76],
    harmony: 'D G B A F E G A B G D A E G A D',
    lead: [
      '3..5.2.3','4.3.2..1','0..3.5.6','5...2..5',
      '3..5.8.7','6.4.2..3','4..6.8.6','5....2..',
      '6.5..3.2','1..4.3.2','3..5.8.9','7.5..2..',
      '4.6..4.3','2..1.4.6','5..2.3.2','1.......'
    ]
  },
  {
    bpm: 104, scale: [57,59,61,62,64,66,67,69,71,73],
    harmony: 'B F G D E B G A G A B F E G A B',
    lead: [
      '1...3.2.','0..1.3..','4..3..1.','0.....3.',
      '4.6.5..4','3...1..2','3..4..6.','7.......',
      '8..7.6.5','4.5..7..','5..3.2.1','0....3..',
      '4..1..4.','6..5.3..','2.4..2..','1.......'
    ]
  },
  {
    bpm: 128, scale: [62,64,66,67,69,71,73,74,76,78],
    harmony: 'E A D B E A B F E F A B G A F E',
    lead: [
      '5..2..3.','4.2..0..','2..4.7..','5....3..',
      '1.2..5.7','6..4.2..','3.2..5..','4...2...',
      '8.7.5..3','4..2..4.','6..7.9..','8.7..5.4',
      '3..5.7..','6..4..2.','4.2..0..','1.......'
    ]
  }
]
const chords = {
  D: [38,57,62,64,66], G: [43,59,62,66,69], B: [35,54,57,62,66],
  A: [45,57,61,64,71], F: [42,57,61,64,69], E: [40,55,59,62,66]
}

function sample(seconds, fn) {
  const out = new Float32Array(Math.ceil(rate * seconds))
  for (let i = 0; i < out.length; i++) {
    const t = i / rate
    out[i] = fn(t) * Math.min(1, (seconds - t) * 60, t * 700)
  }
  return out
}

// Gently damped harmonics for the guitar, glass keys and lighthouse bell.
function struck(f, timbre, decay) {
  return sample(4.8 / decay, t => {
    const a = tau * f * t
    let sum = Math.sin(a) + 0.18 * Math.sin(a * 1.003)
    for (let j = 0; j < timbre.length; j += 2) {
      sum += Math.sin(a * timbre[j]) * timbre[j + 1] * Math.exp(-t * (5 + j))
    }
    return sum * Math.exp(-t * decay) * Math.min(1, t * 180)
  })
}

function hiss(noise, seconds, cutoff, decay, bright = false) {
  let low = 0
  return sample(seconds, t => {
    const n = noise()
    low += cutoff * (n - low)
    return (bright ? n - low : low) * Math.exp(-t * decay)
  })
}

// A sample can run past the last bar into the first. No gap on loop.
function mix(out, wave, seconds, volume, speed = 1) {
  let p = Math.round(seconds * rate) % out.length
  for (let i = 0; i < wave.length - 1; i += speed) {
    const j = i | 0
    out[p] += volume * (wave[j] + (wave[j + 1] - wave[j]) * (i - j))
    if (++p === out.length) p = 0
  }
}

// The first play of a score is rendered in small jobs. Playback uses a
// single looped stereo buffer, independent of the game clock and frame rate.
function* score(ctx, index) {
  const song = songs[index], beat = 60 / song.bpm
  const buffer = ctx.createBuffer(2, Math.round(64 * beat * rate), rate)
  const l = buffer.getChannelData(0), r = buffer.getChannelData(1)
  const noise = rand(774 + index)
  const timbres = [[2, .34, 3.02, .12, 4.01, .18], [2, .14, 4, .36, 6.03, .1], [2.005, .28, 3.99, .27, 5.34, .08]]
  const melody = struck(440, timbres[index], [3.6, 2.3, 2.7][index])
  yield
  const string = struck(330, [2, .33, 3, .17, 4.02, .05], 4.9)
  const bass = struck(98, [2, .4, 3, .2], 4.5)
  const kick = sample(.45, t => Math.sin(tau * (54 * t + 3 * (1 - Math.exp(-45 * t)))) * Math.exp(-12 * t))
  const shake = hiss(noise, .115, .65, 34, true)
  const rim = hiss(noise, .17, .4, 26)
  yield
  const swell = sample(3.7, t => (Math.sin(tau * 330 * t) + Math.sin(tau * 331.6 * t) * .6) *
    Math.min(t * 3, 1) * Math.exp(-1.1 * t))
  yield
  const add = (s, t, gain, pan = 0, speed = 1) => {
    mix(l, s, beat * t, gain * (1 - pan), speed)
    mix(r, s, beat * t, gain * (1 + pan), speed)
  }
  for (let bar = 0; bar < 16; bar++) {
    const chord = chords[song.harmony.split(' ')[bar]]
    const at = 4 * bar
    for (let i = 1; i < 5; i++) {
      add(swell, at, index === 1 ? .026 : .016, (i - 2.5) * .32, pitch(chord[i]) / 330)
      yield
    }
    for (let n = 0; n < 8; n++) {
      const t = at + n / 2 + (n % 2 && index === 0 ? .045 : 0)
      const note = song.lead[bar][n]
      if (note !== '.') {
        const midi = song.scale[+note]
        add(melody, t, .128 + noise() * .01, .08, pitch(midi) / 440)
        add(melody, t + .75, .026, -.64, pitch(midi) / 441)
        add(melody, t + 1.5, .012, .6, pitch(midi) / 439)
        if (bar >= 8 && !(n % 2)) add(string, t, .028, -.2, pitch(midi + 12) / 330)
      }
      const p = [[1,3,0,4,2,0,3,4],[1,2,3,4,2,3,1,0],[1,0,3,2,4,3,0,2]][index][n]
      if (p) add(string, t + .01, .048 + noise() * .008, (n % 2 ? -.4 : .34), pitch(chord[p]) / 330)
      if (n === 0 || n === 4 || n === 7 && bar % 2 === 1) {
        add(bass, t, n === 7 ? .068 : .126, 0, pitch(chord[0] + (n === 7 ? 7 : 0)) / 98)
      }
      if (bar !== 15 || n < 4) {
        if (n === 0 || n === (index === 0 ? 5 : 4) || index === 2 && n === 3) add(kick, t, .153)
        if (n % 4 === 2) add(rim, t, .109, -.12)
        if (n % 2 || bar > 7) add(shake, t + .005, n % 2 ? .072 : .032, .39)
      }
      yield
    }
  }
  return buffer
}

function* coast(ctx) {
  const buf = ctx.createBuffer(2, rate * 16, rate)
  for (let channel = 0; channel < 2; channel++) {
    const out = buf.getChannelData(channel), noise = rand(7451 + channel)
    let wind = 0, surf = 0, foam = 0
    for (let i = 0; i < out.length; i++) {
      const t = i / rate, n = noise()
      const tide = .5 + .32 * Math.sin(t * tau * 3 / 16 + channel * .35) + .18 * Math.sin(t * tau / 4)
      wind += .024 * (n - wind)
      surf += .124 * (n - surf)
      foam += .55 * (n - foam)
      out[i] = (.114 * wind + .121 * (surf - wind) * tide + .039 * (foam - surf) * tide ** 3) *
        Math.min(1, t * 10, (16 - t) * 10)
      if (!(i % 16384)) yield
    }
  }
  return buf
}

function effect(ctx, name) {
  const tones = [], noise = rand()
  const tone = (start, end, len, gain, at = 0, damping = 5) => {
    // Constant pitches use a damped oscillator. Long fanfares can contain
    // a dozen voices and are constructed on first use, inside a game frame.
    if (start === end) {
      const delta = tau * start / rate, ds = Math.sin(delta), dc = Math.cos(delta)
      const fall = Math.exp(-damping / (len * rate))
      let s = 0, c = 1, amp = 1
      tones.push([at, gain, sample(len, () => {
        const value = s * (1 + .32 * c) * amp
        const next = c * ds + s * dc
        c = c * dc - s * ds
        s = next
        amp *= fall
        return value
      })])
      return
    }
    const speed = Math.log(end / start) / len
    tones.push([at, gain, sample(len, t => {
      const a = tau * start * Math.expm1(speed * t) / speed
      return (Math.sin(a) + .16 * Math.sin(2 * a)) * Math.exp(-damping * t / len)
    })])
  }
  const air = (t, cut, g, at = 0) => tones.push([at, g, hiss(noise, t, cut, 5 / t)])
  const chime = (notes, delay, vol = .195, duration = .57) =>
    notes.forEach((n, i) => tone(pitch(n), pitch(n), duration, vol, i * delay))
  switch (name) {
    case 'step': air(.085, .2, .16); tone(107, 63, .068, .055); break
    case 'jump': tone(265, 750, .215, .138, 0, 3.5); air(.105, .18, .18); break
    case 'double': tone(440, 1210, .201, .127, 0, 3.5); chime([86, 93], .06, .061, .27); break
    case 'dive': tone(405, 64, .274, .14, 0, 2.2); air(.3, .27, .34); break
    case 'dash': air(.33, .37, .45); tone(137, 553, .2, .107); break
    case 'land': tone(152, 56, .17, .17); air(.197, .16, .29); break
    case 'coin': chime([88, 95], .06, .123, .306); break
    case 'gem': chime([76, 81, 85, 88, 93], .077, .14, .78); break
    case 'hurt': tone(272, 78, .31, .24); tone(215, 62, .32, .167, .044); air(.203, .48, .317); break
    case 'fall': tone(484, 43, .724, .135, 0, 2.7); air(.68, .084, .33); break
    case 'respawn': chime([62, 69, 74], .1); break
    case 'stomp': tone(244, 61, .131, .25); tone(381, 735, .148, .135, .05); air(.13, .19, .252); break
    case 'checkpoint': chime([69, 74, 78, 81], .13, .172, .85); break
    case 'spring': tone(137, 1193, .317, .192, 0, 2.5); tone(274, 1833, .3, .096, .047); break
    case 'crumble': for (let i = 0; i < 8; i++) air(.19, .072 + .044 * i, .33, i * .046); break
    case 'finish': chime([62, 66, 69, 73, 74, 81], .117, .17, 1.21); break
    case 'win':
      chime([62, 66, 69, 74, 71, 74, 78, 81, 86], .163, .182, 1.25)
      for (const n of [50, 57, 66, 73]) tone(pitch(n), pitch(n), 1.6, .112, 1.3)
      break
    case 'ui': tone(719, 876, .105, .093); break
    case 'ring': chime([81, 88, 93], .048, .112, .46); break
    case 'shield': tone(198, 690, .46, .126); chime([74, 81, 88, 90], .095, .112, .77); break
    default: return null
  }
  const length = Math.max(...tones.map(([at,,s]) => Math.ceil(at * rate) + s.length))
  const buf = ctx.createBuffer(1, length, rate)
  for (const [at, gain, s] of tones) mix(buf.getChannelData(0), s, at, gain)
  return buf
}

export class Sound {
  constructor() {
    this.enabled = true
    this.paused = false
    this.level = 0
    this.fx = new Map()
    this.active = new Set()
    this.last = new Map()
    this.loops = new Map()
    this.sync = () => {
      if (!this.ctx) return
      const {ctx, master} = this
      clearTimeout(this.timer)
      master.gain.cancelScheduledValues(ctx.currentTime)
      master.gain.setTargetAtTime(this.audible ? .8 : 0, ctx.currentTime, .021)
      if (this.audible) {
        ctx.resume().catch(() => {})
        this.prepare()
      } else {
        this.timer = setTimeout(() => {
          if (!this.audible && ctx.state === 'running') ctx.suspend().catch(() => {})
        }, 120)
      }
    }
  }

  get audible() { return this.enabled && !this.paused && !document.hidden }

  start() {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio) return
    if (!this.ctx) {
      let ctx
      try { ctx = new Audio({latencyHint: 'interactive'}) } catch { return }
      this.ctx = ctx
      const limiter = ctx.createDynamicsCompressor()
      limiter.threshold.value = -10
      limiter.knee.value = 7
      limiter.ratio.value = 5
      limiter.attack.value = .003
      limiter.release.value = .16
      limiter.connect(ctx.destination)
      this.master = ctx.createGain()
      this.master.gain.value = 0
      this.master.connect(limiter)
      document.addEventListener('visibilitychange', this.sync)
    }
    this.sync()
  }

  setEnabled(value) {
    this.enabled = !!value
    if (this.enabled) this.start()
    else this.sync()
  }

  setPaused(value) {
    this.paused = !!value
    this.sync()
  }

  setLevel(index) {
    if (index === this.level || !songs[index]) return
    this.level = index
    if (this.ctx && this.audible) this.prepare()
  }

  prepare() {
    const ctx = this.ctx
    if (this.rendering || !this.audible) return
    const key = this.loops.has('sea') ? this.level : 'sea'
    if (this.loops.has(key)) {
      if (this.music?.key !== key) this.loop(key)
      return
    }
    this.rendering = true
    const job = key === 'sea' ? coast(ctx) : score(ctx, key)
    const render = () => {
      if (!this.audible || (key !== 'sea' && key !== this.level)) {
        this.rendering = false
        this.prepare()
        return
      }
      const until = performance.now() + 2.6
      do {
        const part = job.next()
        if (part.done) {
          this.loops.set(key, part.value)
          this.loop(key)
          this.rendering = false
          this.prepare()
          return
        }
      } while (performance.now() < until)
      setTimeout(render, 4)
    }
    setTimeout(render, 0)
  }

  loop(key) {
    const ctx = this.ctx, now = ctx.currentTime
    const node = ctx.createBufferSource(), gain = ctx.createGain()
    node.buffer = this.loops.get(key)
    node.loop = true
    gain.gain.value = 0
    gain.gain.setTargetAtTime(key === 'sea' ? .68 : .65, now, .15)
    node.connect(gain).connect(this.master)
    node.start()
    if (key === 'sea') return
    if (this.music) {
      this.music.gain.gain.setTargetAtTime(0, now, .078)
      this.music.node.stop(now + .48)
    }
    this.music = {key, node, gain}
  }

  play(name) {
    if (!this.ctx || !this.audible || this.active.size >= 22) return
    const now = this.ctx.currentTime
    const interval = {step: .14, land: .1, coin: .055, crumble: .23, ui: .065}[name] ?? .038
    if (now - (this.last.get(name) ?? -1) < interval) return
    if (!this.fx.has(name)) this.fx.set(name, effect(this.ctx, name))
    const buf = this.fx.get(name)
    if (!buf) return
    this.last.set(name, now)
    const node = this.ctx.createBufferSource()
    node.buffer = buf
    if (name === 'step' || name === 'land') node.playbackRate.value = .89 + Math.random() * .22
    this.active.add(node)
    node.onended = () => this.active.delete(node)
    node.connect(this.master)
    node.start()
  }
}
