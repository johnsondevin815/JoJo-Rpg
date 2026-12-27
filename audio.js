/* ============================================================================
   JOJO HFTF & PART 1-4 MULTI-TRACK WEB AUDIO ENGINE - audio.js
   ============================================================================ */
const HFTFAudio = (() => {
  let ctx = null, muted = false, bgmTimer = null, step = 0, currentTrack = null, noiseBuf = null;

  function init() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    if (ctx && !noiseBuf) {
      noiseBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.25), ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
  }

  function tone(freq, endFreq, dur, type = "sawtooth", vol = 0.18, delay = 0) {
    if (muted || document.hidden || (typeof state !== "undefined" && state && state.mode === "paused")) return;
    init(); if (!ctx) return;
    const t0 = ctx.currentTime + delay, osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t0);
    if (endFreq && endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    gain.gain.setValueAtTime(vol, t0); gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain); gain.connect(ctx.destination); osc.start(t0); osc.stop(t0 + dur + 0.01);
  }

  function bgmTone(freq, endFreq, dur, type = "triangle", vol = 0.05, delay = 0, cut = 1750, det = 0) {
    if (muted || document.hidden || (typeof state !== "undefined" && state && state.mode === "paused")) return;
    init(); if (!ctx) return;
    const t0 = ctx.currentTime + delay, osc = ctx.createOscillator(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t0);
    if (det) osc.detune.setValueAtTime(det, t0);
    if (endFreq && endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    flt.type = "lowpass"; flt.frequency.setValueAtTime(cut, t0);
    g.gain.setValueAtTime(0.0008, t0); g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.015, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
    osc.connect(flt); flt.connect(g); g.connect(ctx.destination); osc.start(t0); osc.stop(t0 + dur + 0.015);
  }

  function noise(dur, vol = 0.18, filterFreq = 1200, delay = 0, fType = "bandpass") {
    if (muted || document.hidden || (typeof state !== "undefined" && state && state.mode === "paused")) return;
    init(); if (!ctx || !noiseBuf) return;
    const t0 = ctx.currentTime + delay, src = ctx.createBufferSource(), filt = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = noiseBuf; filt.type = fType; filt.frequency.setValueAtTime(filterFreq, t0);
    g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    src.connect(filt); filt.connect(g); g.connect(ctx.destination); src.start(t0); src.stop(t0 + dur + 0.01);
  }

  function playSFX(name, charId = "jotaro") {
    if (muted || document.hidden || (typeof state !== "undefined" && state && state.mode === "paused")) return;
    init();
    if (name === "m1") {
      if (charId === "joseph") { noise(0.11, 0.24, 2400); tone(520, 190, 0.09, "triangle", 0.17); }
      else if (charId === "jonathan") { noise(0.12, 0.22, 3200); tone(680, 260, 0.10, "sawtooth", 0.16); }
      else { tone(240, 85, 0.09, "square", 0.19); noise(0.07, 0.17, 900); }
    } else if (name === "m1_heavy") {
      tone(190, 42, 0.24, "sawtooth", 0.29); tone(110, 35, 0.26, "sine", 0.31); noise(0.16, 0.27, 700);
    } else if (name === "barrage") {
      const p0 = 260 + Math.random() * 140;
      if (charId === "joseph") { noise(0.06, 0.17, 2600); tone(p0 + 180, 180, 0.06, "triangle", 0.12); }
      else if (charId === "jonathan") { tone(p0 + 220, p0 + 60, 0.06, "sawtooth", 0.13); }
      else { tone(p0, 95, 0.065, "square", 0.15); }
    } else if (name === "beam") {
      tone(1150, 240, 0.28, "sawtooth", 0.22); tone(880, 180, 0.28, "square", 0.16);
    } else if (name === "timestop") {
      tone(320, 28, 0.65, "sawtooth", 0.36); tone(160, 24, 0.75, "sine", 0.40); noise(0.25, 0.24, 400);
      for (let i = 1; i <= 5; i++) tone(1400, 1200, 0.04, "square", 0.10, i * 0.55);
    } else if (name === "drop") {
      tone(987.77, 987.77, 0.12, "sine", 0.10, 0); tone(1318.51, 1318.51, 0.22, "triangle", 0.09, 0.05);
    } else if (name === "hurt") {
      tone(150, 55, 0.18, "sawtooth", 0.24); noise(0.12, 0.22, 600);
    } else if (name === "dash") {
      noise(0.12, 0.18, 1500); tone(300, 140, 0.10, "sine", 0.14);
    } else if (name === "buy" || name === "ui") {
      new Array(523.25, 659.25, 783.99, 1046.50).forEach((hz, i) => bgmTone(hz, hz, 0.24, i % 2 ? "sine" : "triangle", 0.065, i * 0.03, 1850));
    } else if (name === "reroll") {
      noise(0.14, 0.09, 2800, 0, "highpass");
      new Array(440, 554.37, 659.25, 880).forEach((hz, i) => bgmTone(hz, hz, 0.18, "triangle", 0.055, i * 0.04, 1900));
    } else if (name === "wave") {
      bgmTone(110, 55, 0.36, "sine", 0.20);
      new Array(293.66, 369.99, 440, 587.33).forEach((hz, i) => bgmTone(hz, hz * 1.005, 0.42, "sawtooth", 0.05, i * 0.03, 1550));
    } else if (name === "boss_warn") {
      bgmTone(95, 34, 0.42, "sine", 0.30, 0); bgmTone(95, 34, 0.48, "sine", 0.32, 0.24);
      new Array(146.83, 207.65, 293.66).forEach(hz => {
        bgmTone(hz, hz * 0.96, 0.65, "sawtooth", 0.075, 0.08, 1250, -7);
        bgmTone(hz, hz * 0.96, 0.65, "sawtooth", 0.075, 0.08, 1250, 7);
      });
    }
  }

  const TRACKS = {
    part1: {
      bpm: 138, wave: "sawtooth", cut: 1550, bassVol: 0.06, leadVol: 0.025,
      bass: new Array(73.42, 146.83, 73.42, 146.83, 87.31, 174.61, 110.00, 116.54, 110.00, 220.00, 110.00, 98.00, 87.31, 174.61, 82.41, 110.00),
      lead: new Array(587.33, 440.00, 349.23, 440.00, 523.25, 440.00, 349.23, 0, 587.33, 659.25, 698.46, 659.25, 587.33, 523.25, 493.88, 440.00)
    },
    part2: {
      bpm: 146, wave: "sawtooth", cut: 1950, bassVol: 0.065, leadVol: 0.027,
      bass: new Array(82.41, 164.81, 82.41, 164.81, 98.00, 196.00, 110.00, 123.47, 123.47, 246.94, 110.00, 98.00, 82.41, 164.81, 98.00, 123.47),
      lead: new Array(659.25, 0, 783.99, 739.99, 659.25, 0, 987.77, 880.00, 783.99, 739.99, 659.25, 587.33, 659.25, 783.99, 880.00, 987.77)
    },
    part3: {
      bpm: 142, wave: "sawtooth", cut: 1800, bassVol: 0.065, leadVol: 0.028,
      bass: new Array(43.65, 87.31, 43.65, 87.31, 51.91, 103.83, 65.41, 69.30, 65.41, 130.81, 65.41, 58.27, 51.91, 103.83, 65.41, 51.91),
      lead: new Array(349.23, 0, 415.30, 392.00, 349.23, 0, 523.25, 493.88, 415.30, 392.00, 349.23, 0, 311.13, 349.23, 415.30, 523.25)
    },
    part4: {
      bpm: 134, wave: "triangle", cut: 2150, bassVol: 0.065, leadVol: 0.030,
      bass: new Array(98.00, 196.00, 0, 98.00, 116.54, 130.81, 146.83, 174.61, 146.83, 293.66, 0, 130.81, 116.54, 98.00, 116.54, 130.81),
      lead: new Array(587.33, 659.25, 783.99, 0, 698.46, 587.33, 523.25, 587.33, 783.99, 880.00, 783.99, 698.46, 587.33, 523.25, 466.16, 587.33)
    },
    saga: {
      bpm: 148, wave: "sawtooth", cut: 2050, bassVol: 0.065, leadVol: 0.028,
      bass: new Array(65.41, 130.81, 77.78, 155.56, 87.31, 174.61, 98.00, 196.00, 103.83, 207.65, 98.00, 196.00, 87.31, 174.61, 77.78, 98.00),
      lead: new Array(523.25, 622.25, 698.46, 783.99, 830.61, 783.99, 698.46, 622.25, 783.99, 932.33, 1046.50, 932.33, 830.61, 783.99, 698.46, 783.99)
    },
    shop: {
      bpm: 102, wave: "triangle", cut: 1350, bassVol: 0.042, leadVol: 0.022,
      bass: new Array(65.41, 0, 98.00, 0, 87.31, 0, 130.81, 0, 73.42, 0, 110.00, 0, 98.00, 0, 123.47, 0),
      lead: new Array(523.25, 0, 659.25, 783.99, 0, 987.77, 880.00, 783.99, 659.25, 0, 587.33, 659.25, 0, 783.99, 659.25, 587.33)
    },
    boss: {
      bpm: 150, wave: "sawtooth", cut: 1400, bassVol: 0.08, leadVol: 0.032, menacing: true,
      bass: new Array(43.65, 43.65, 87.31, 46.25, 43.65, 43.65, 92.50, 55.00, 58.27, 58.27, 116.54, 65.41, 46.25, 46.25, 92.50, 43.65),
      lead: new Array(349.23, 369.99, 349.23, 0, 440.00, 466.16, 440.00, 369.99, 349.23, 0, 523.25, 493.88, 466.16, 440.00, 369.99, 349.23)
    }
  };

  function resolveMenuTrack() {
    if (typeof selectedArc === "undefined" || !selectedArc) return "part3";
    const id = String(selectedArc.id);
    if (id === "1" || id === "2" || id === "3" || id === "4") return "part" + id;
    return "saga";
  }

  function setTrack(trackName, fastPhase = false) {
    const isMenu = (typeof state !== "undefined" && state && state.mode === "menu");
    const key = trackName + (isMenu ? "_chill" : (fastPhase ? "_fast" : ""));
    if (currentTrack === key) return;
    currentTrack = key;
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    const tr = TRACKS[trackName] || (String(trackName).startsWith("boss") ? TRACKS.boss : TRACKS.part3);
    if (!tr || muted) return;
    step = 0;
    const bpm = isMenu ? Math.round(tr.bpm * 0.65) : (fastPhase ? Math.round(tr.bpm * 1.12) : tr.bpm);
    const sec = 60 / bpm / 4;
    bgmTimer = setInterval(() => {
      if (muted || document.hidden || (typeof state !== "undefined" && state && state.mode === "paused")) return;
      const inMenu = (typeof state !== "undefined" && state && state.mode === "menu");
      if (inMenu) {
        const want = resolveMenuTrack();
        if (currentTrack !== want + "_chill") { setTrack(want, false); return; }
      } else if (currentTrack && currentTrack.endsWith("_chill")) {
        setTrack(trackName, fastPhase); return;
      }
      const i = step % 16, bF = tr.bass[i], lF = tr.lead[i];
      if (inMenu || trackName === "shop") {
        if (i === 0 || i === 8) bgmTone(88, 42, 0.16, "sine", 0.045, 0, 500);
        if (i % 4 === 2) noise(0.03, 0.011, 4800, 0, "highpass");
        if (bF && i % 2 === 0) bgmTone(bF, bF, sec * 1.8, "sine", 0.045, 0, 460);
        if (lF) {
          bgmTone(lF, lF, sec * 2.4, "triangle", 0.024, 0, 1050);
          if (i % 4 === 0) bgmTone(lF * 0.75, lF * 0.75, sec * 3.0, "sine", 0.018, 0, 900);
        }
      } else {
        if (tr.menacing) {
          if (i === 0 || i === 2 || i === 8 || i === 10) bgmTone(122, 32, 0.14, "sine", 0.13);
          if (i === 4 || i === 12) noise(0.11, 0.065, 850, 0, "highpass");
          noise(0.03, i % 2 ? 0.012 : 0.024, 6800, 0, "highpass");
          if (i === 0 || i === 8) {
            bgmTone(bF * 2, bF * 2, sec * 3.5, "sawtooth", 0.018, 0, 900, -8);
            bgmTone(bF * 3, bF * 3, sec * 3.5, "sawtooth", 0.016, 0, 900, 8);
          }
        } else {
          if (i === 0 || i === 6 || i === 8 || i === 14) bgmTone(118, 36, 0.11, "sine", 0.10);
          if (i === 4 || i === 12) noise(0.10, 0.055, 950, 0, "highpass");
          noise(0.03, i % 2 ? 0.010 : 0.020, 6500, 0, "highpass");
        }
        if (bF) bgmTone(bF, bF * 0.99, sec * 0.92, tr.menacing ? "sawtooth" : "triangle", tr.bassVol, 0, tr.menacing ? 480 : 620);
        if (lF) {
          bgmTone(lF, lF, sec * 1.65, tr.wave, tr.leadVol, 0, tr.cut, -5);
          if (tr.menacing || fastPhase) bgmTone(lF, lF, sec * 1.65, tr.wave, tr.leadVol * 0.8, 0, tr.cut, 5);
        }
      }
      step++;
    }, Math.round(sec * 1000));
  }

  setInterval(() => {
    if (!muted && typeof state !== "undefined" && state && state.mode === "menu" && ctx && ctx.state === "running") {
      const want = resolveMenuTrack() + "_chill";
      if (currentTrack !== want) setTrack(resolveMenuTrack(), false);
    }
  }, 220);

  function stopBGM() { currentTrack = null; if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; } }
  function toggleMute() {
    muted = !muted;
    if (muted) stopBGM();
    else if (currentTrack) {
      const base = currentTrack.replace("_fast", ""), fast = currentTrack.endsWith("_fast");
      currentTrack = null; setTrack(base, fast);
    }
    return muted;
  }

  return { init, playSFX, setTrack, stopBGM, toggleMute, isMuted: () => muted };
})();




