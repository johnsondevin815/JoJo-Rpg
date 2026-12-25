/* ==========================================================================
   JOJO HFTF (CPS-3 ARCADE) PROCEDURAL WEB AUDIO ENGINE — audio.js
   ========================================================================== */
const HFTFAudio = (() => {
  let ctx = null;
  let muted = false;
  let bgmTimer = null;
  let step = 0;
  let currentTrack = null;

  function init() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
  }

  function tone(freq, endFreq, dur, type = "sawtooth", vol = 0.16, delay = 0) {
    if (muted || document.hidden || (typeof state !== "undefined" && state && state.mode === "paused")) return;
    init();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    }
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.01);
  }

  function noise(dur, vol = 0.18, filterFreq = 1200, delay = 0) {
    if (muted || document.hidden || (typeof state !== "undefined" && state && state.mode === "paused")) return;
    init();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filt = ctx.createBiquadFilter();
    filt.type = "bandpass";
    filt.frequency.setValueAtTime(filterFreq, t0);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

    src.connect(filt);
    filt.connect(gain);
    gain.connect(ctx.destination);
    src.start(t0);
  }

  // HFTF Combat Sound Effects
  function playSFX(name, charId = "jotaro") {
    if (muted || document.hidden || (typeof state !== "undefined" && state && state.mode === "paused")) return;
    init();
    if (name === "m1") {
      if (charId === "joseph") { noise(0.11, 0.22, 2400); tone(520, 190, 0.09, "triangle", 0.14); }
      else if (charId === "jonathan") { noise(0.12, 0.2, 3200); tone(680, 260, 0.1, "sawtooth", 0.13); }
      else { tone(240, 85, 0.09, "square", 0.16); noise(0.07, 0.15, 900); }
    } else if (name === "m1_heavy") {
      tone(190, 42, 0.24, "sawtooth", 0.26);
      tone(110, 35, 0.26, "sine", 0.28);
      noise(0.16, 0.25, 700);
    } else if (name === "barrage") {
      const pitch = 260 + Math.random() * 140;
      if (charId === "joseph") { noise(0.06, 0.15, 2600); tone(pitch + 180, 180, 0.06, "triangle", 0.1); }
      else if (charId === "jonathan") { tone(pitch + 220, pitch + 60, 0.06, "sawtooth", 0.11); }
      else { tone(pitch, 95, 0.065, "square", 0.13); }
    } else if (name === "beam") {
      tone(1150, 240, 0.28, "sawtooth", 0.2);
      tone(880, 180, 0.28, "square", 0.14);
    } else if (name === "timestop") {
      // Iconic HFTF Time Stop Bass Drop + Clock Tick
      tone(320, 28, 0.65, "sawtooth", 0.34);
      tone(160, 24, 0.75, "sine", 0.38);
      noise(0.25, 0.22, 400);
      for (let i = 1; i <= 5; i++) tone(1400, 1200, 0.04, "square", 0.09, i * 0.55);
    } else if (name === "drop") {
      tone(620, 180, 0.32, "triangle", 0.2);
      tone(130, 26, 0.55, "sawtooth", 0.35, 0.18);
      noise(0.45, 0.32, 350, 0.18);
    } else if (name === "parry") {
      // Sharp CPS-3 Guard Impact Chime
      tone(1320, 1760, 0.12, "square", 0.22);
      tone(1980, 2400, 0.18, "triangle", 0.2, 0.03);
    } else if (name === "hurt") {
      tone(150, 55, 0.18, "sawtooth", 0.22);
      noise(0.12, 0.2, 600);
    } else if (name === "dash") {
      noise(0.12, 0.16, 1500);
      tone(300, 140, 0.1, "sine", 0.12);
    } else if (name === "buy") {
      tone(587, 587, 0.08, "square", 0.15, 0);
      tone(880, 880, 0.16, "square", 0.16, 0.08);
    } else if (name === "boss_warn") {
      tone(110, 82, 0.45, "sawtooth", 0.28);
      tone(146, 110, 0.45, "sawtooth", 0.24, 0.15);
    }
  }
  // HFTF CPS-3 Stage & Boss Music Sequencer
  const TRACKS = {
    part1: { tempo: 155, wave: "sawtooth", bass: [110, 110, 130.8, 146.8, 164.8, 146.8, 130.8, 98], lead: [440, 0, 523.3, 493.9, 440, 392, 440, 0] },
    part2: { tempo: 140, wave: "triangle", bass: [98, 98, 116.5, 98, 130.8, 116.5, 98, 87.3], lead: [392, 466.2, 523.3, 587.3, 523.3, 466.2, 392, 0] },
    part3: { tempo: 132, wave: "square", bass: [130.8, 130.8, 155.6, 174.6, 196, 174.6, 155.6, 116.5], lead: [523.3, 0, 622.3, 587.3, 523.3, 466.2, 392, 466.2] },
    boss1: { tempo: 122, wave: "sawtooth", bass: [82.4, 82.4, 87.3, 82.4, 98, 87.3, 82.4, 73.4], lead: [329.6, 349.2, 329.6, 293.7, 329.6, 392, 349.2, 329.6] },
    boss2: { tempo: 118, wave: "sawtooth", bass: [73.4, 73.4, 87.3, 98, 110, 98, 87.3, 65.4], lead: [293.7, 349.2, 440, 415.3, 392, 349.2, 293.7, 0] },
    boss3: { tempo: 112, wave: "sawtooth", bass: [65.4, 65.4, 77.8, 87.3, 98, 87.3, 77.8, 58.3], lead: [261.6, 311.1, 392, 370, 349.2, 311.1, 261.6, 466.2] },
    shop:  { tempo: 170, wave: "triangle", bass: [130.8, 164.8, 196, 164.8, 146.8, 174.6, 220, 174.6], lead: [523.3, 659.3, 784, 659.3, 587.3, 698.5, 880, 784] }
  };

  function setTrack(trackName, fastPhase = false) {
    const key = trackName + (fastPhase ? "_fast" : "");
    if (currentTrack === key) return;
    currentTrack = key;
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    const tr = TRACKS[trackName];
    if (!tr || muted) return;

    step = 0;
    const ms = fastPhase ? Math.round(tr.tempo * 0.84) : tr.tempo;
    bgmTimer = setInterval(() => {
      if (muted || document.hidden || (typeof state !== "undefined" && state && state.mode === "paused")) return;
      const idx = step % tr.bass.length;
      const bFreq = tr.bass[idx];
      const lFreq = tr.lead[idx];
      if (bFreq) tone(bFreq, bFreq * 0.98, 0.13, "triangle", 0.085);
      if (lFreq && (step % 2 === 0 || fastPhase)) tone(lFreq, lFreq, 0.12, tr.wave, 0.05);
      if (step % 2 === 1) noise(0.03, 0.035, 6500);
      step++;
    }, ms);
  }

  function stopBGM() {
    currentTrack = null;
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
  }

  function toggleMute() {
    muted = !muted;
    if (muted) stopBGM();
    else if (currentTrack) {
      const base = currentTrack.replace("_fast", "");
      const fast = currentTrack.endsWith("_fast");
      currentTrack = null;
      setTrack(base, fast);
    }
    return muted;
  }

  return { init, playSFX, setTrack, stopBGM, toggleMute, isMuted: () => muted };
})();

