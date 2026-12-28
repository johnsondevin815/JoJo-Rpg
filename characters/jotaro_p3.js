(() => {
  const jp3Fx = new Array(), jp3Sparks = new Array(), jp3Blood = new Array(), jp3Rocks = new Array(), jp3Bolts = new Array(), jp3Delays = new Array(), jp3TsKb = new Map();
  let jp3InhaleT = 0, jp3InhaleCd = 6.0;
  const hasOH = () => !!(typeof state !== "undefined" && state && state.stats && state.stats.uniques && state.stats.uniques.jotaro_oh);
  const hasMet = () => !!(typeof state !== "undefined" && state && state.stats && state.stats.uniques && state.stats.uniques.jotaro_meteor);
  const jp3Boulders = new Array();
  function spawnJp3Boulder(x, y, ang, dmg, big = false, autoFly = false, tgt = null){
    if(jp3Boulders.length >= 9) jp3Boulders.shift();
    const sc = big ? 1.45 : 1.0, pts = new Array();
    for(let v = 0; v < 7; v++){ const va = (v / 7) * 6.283 + (Math.random() - 0.5) * 0.28, vr = (20 + (v % 2) * 5 + Math.random() * 4) * sc; pts.push({ x: Math.cos(va) * vr, y: Math.sin(va) * vr * 0.84 }); }
    const spd = big ? 1180 : 1080;
    jp3Boulders.push({ x: x, y: y, vx: autoFly ? Math.cos(ang) * spd : Math.cos(ang) * 75, vy: autoFly ? Math.sin(ang) * spd : Math.sin(ang) * 75, z: big ? 26 : 4, vz: autoFly ? 95 : 185, rot: ang, vr: autoFly ? 9.5 : 1.8, sc: sc, big: big, flying: autoFly, tgt: tgt, dmg: dmg, pts: pts, life: autoFly ? 1.35 : 9.0 });
  }
  function shatterJp3Boulder(b){
    playJp3Crunch(b.big ? 68 : 92); state.shake = Math.max(state.shake || 0, b.big ? 38 : 24);
    const rad = Math.round((b.big ? 160 : 122) * b.sc * (b.zBoost || 1) * 0.85);
    makeJp3Crater(b.x, b.y, b.rot, rad);
    for(let r0 = 0; r0 < (b.big ? 20 : 12); r0++){ const ra = (r0 / (b.big ? 20 : 12)) * 6.283 + Math.random() * 0.25, rs = 150 + Math.random() * 240; jp3Rocks.push({ x: b.x, y: b.y, vx: Math.cos(ra) * rs, vy: Math.sin(ra) * rs * 0.72, z: 10, vz: 210 + Math.random() * 180, sz: (6 + Math.random() * 6) * b.sc, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 16, life: 0.82, maxLife: 0.82 }); }
    (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - b.x, e.y - b.y) <= rad + (e.r || 18)){ e.stun = Math.max(e.stun || 0, b.big ? 1.75 : 1.35); if(typeof damageEnemy === "function") damageEnemy(e, b.dmg, true, b.big ? 340 : 240, Math.atan2(e.y - b.y, e.x - b.x)); } });
    if(typeof addFloater === "function") addFloater(b.x, b.y - 42, b.big ? "COLOSSAL ROAD-SLAB CRUSH!!" : "BOULDER SHATTER!!", "#facc15");
  }
  const jp3SkyBolts = new Array();
  function playJp3Thunder(){
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
      const ac = window._jp3AudioCtx || (window._jp3AudioCtx = new AC()), t0 = ac.currentTime; if(ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(110, t0); o.frequency.exponentialRampToValueAtTime(22, t0 + 0.42);
      g.gain.setValueAtTime(0.55, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.44); o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + 0.44);
      const ln = Math.floor(ac.sampleRate * 0.26), bf = ac.createBuffer(1, ln, ac.sampleRate), dt0 = bf.getChannelData(0);
      for(let i = 0; i < ln; i++) dt0[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / ln, 1.35);
      const sr = ac.createBufferSource(), fl = ac.createBiquadFilter(), ng = ac.createGain(); sr.buffer = bf; fl.type = "lowpass"; fl.frequency.setValueAtTime(1600, t0); fl.frequency.exponentialRampToValueAtTime(260, t0 + 0.26);
      ng.gain.setValueAtTime(0.65, t0); ng.gain.exponentialRampToValueAtTime(0.001, t0 + 0.26); sr.connect(fl); fl.connect(ng); ng.connect(ac.destination); sr.start(t0);
    } catch(e){}
  }
  function spawnJp3HeavyV(tx, ty){
    jp3SkyBolts.push({ x: tx, y: ty, y1: ty - 430, seed: ((tx * 13 + ty * 7) % 100) / 100, life: 0.62, maxLife: 0.62 });
  }
  let jp3M1Cnt = 0, jp3M1ResetT = 0;
  function strikeNativeOhBolt(tx, ty, dmg, rad, col = "#38bdf8"){
    if(!state || !state.effects) return;
    state.effects.push({ type: "lightning", x1: tx + (Math.random() - 0.5) * 65, y1: ty - 340, x2: tx, y2: ty, color: col, life: 0.36, maxLife: 0.36 });
    state.effects.push({ type: "sp_crusher_slam", x: tx, y: ty, angle: 0, r: rad, life: 0.32, maxLife: 0.32 });
    state.shake = Math.max(state.shake || 0, 11);
    if(dma => dma) (state.enemies || new Array()).forEach(en => {
      if(en && en.hp > 0 && Math.hypot(en.x - tx, en.y - ty) <= rad + (en.r || 18) && typeof damageEnemy === "function"){
        damageEnemy(en, dmg, true, 150, Math.atan2(en.y - ty, en.x - tx));
      }
    });
  }
  function makeJp3Crater(cx, cy, ang, rad){
    const cracks = new Array(), plates = new Array(), puffs = new Array();
    for(let c = 0; c < 8; c++){ const ca = (c / 8) * 6.283 + (Math.random() - 0.5) * 0.3, segs = new Array(); for(let sg = 1; sg <= 4; sg++){ const sr = rad * (sg / 4) * (0.85 + Math.random() * 0.2), ja = ca + (Math.random() - 0.5) * 0.24; segs.push({ x: Math.cos(ja) * sr, y: Math.sin(ja) * sr * 0.88 }); } cracks.push({ segs: segs, br: null }); }
    for(let rg = 0; rg < 2; rg++){ const cnt = rg === 0 ? 6 : 9, bR = rad * (rg === 0 ? 0.36 : 0.68); for(let pl = 0; pl < cnt; pl++){ const pa = (pl / cnt) * 6.283 + rg * 0.3; plates.push({ a: pa, r0: bR, push: 13 + rg * 11, w: 13 + Math.random() * 6, h: 9 + Math.random() * 4, rot: pa, delay: rg * 0.06 }); } }
    for(let pf = 0; pf < 10; pf++){ const pa = (pf / 10) * 6.283; puffs.push({ a: pa, spd: rad * 0.9, r: 12 + Math.random() * 8 }); }
    jp3Fx.push({ type: "crater_smash", x: cx, y: cy, ang: ang, r: rad, cracks: cracks, plates: plates, puffs: puffs, life: 0.72, maxLife: 0.72 });
  }
  function sprayJp3Blood(x, y, ang, cnt, spd){
    for(let i = 0; i < cnt; i++){
      const ba = ang + (Math.random() - 0.5) * 0.82, bs = spd * (0.45 + Math.random() * 0.85);
      jp3Blood.push({ x: x, y: y, vx: Math.cos(ba) * bs, vy: Math.sin(ba) * bs, z: 8 + Math.random() * 10, vz: 75 + Math.random() * 130, r: 2.2 + Math.random() * 2.6, life: 1.35, maxLife: 1.35, col: i % 3 === 0 ? "#7f1d1d" : "#dc2626" });
    }
  }
  let jp3Act = null, jp3Imp = null, jp3WasBar = false, jp3WasTs = false, _inJp3Hit = false;
  const isJotaroP3 = () => !!(typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "jotaro" && !(typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved("jotaro")));

  function playJp3Crunch(freq = 120){
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
      const ac = window._jp3AudioCtx || (window._jp3AudioCtx = new AC()), t0 = ac.currentTime; if(ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(freq, t0); o.frequency.exponentialRampToValueAtTime(26, t0 + 0.24);
      g.gain.setValueAtTime(0.6, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.25); o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + 0.25);
      const ln = Math.floor(ac.sampleRate * 0.08), bf = ac.createBuffer(1, ln, ac.sampleRate), dt0 = bf.getChannelData(0);
      for(let i = 0; i < ln; i++) dt0[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / ln, 1.5);
      const sr = ac.createBufferSource(), fl = ac.createBiquadFilter(), ng = ac.createGain(); sr.buffer = bf; fl.type = "bandpass"; fl.frequency.setValueAtTime(950, t0);
      ng.gain.setValueAtTime(0.5, t0); ng.gain.exponentialRampToValueAtTime(0.001, t0 + 0.08); sr.connect(fl); fl.connect(ng); ng.connect(ac.destination); sr.start(t0);
    } catch(e){}
  }
  window.onJotaroP3EnemyHit = function(en, dmg, isM1){
    if(_inJp3Hit || !isJotaroP3() || !en || en.hp <= 0) return; if(hasOH() && isM1 && !(state.player && state.player.barrageTimer > 0)){ jp3M1ResetT = 1.35; jp3M1Cnt++; if(jp3M1Cnt >= 4){ jp3M1Cnt = 0; _inJp3Hit = true; try { strikeNativeOhBolt(en.x, en.y, Math.max(8, Math.round(dmg * 0.65)), 88, "#38bdf8"); } finally { _inJp3Hit = false; } } }
    const p = state.player, inTs = !!(state && (state.timeStopTimer > 0 || state.timeStop > 0));
    if(inTs && p && !(jp3Act && jp3Act.type === "beat")){
      const cur = jp3TsKb.get(en) || { x: en.x, y: en.y, force: 0, ang: p.angle || 0 };
      cur.force = Math.min(720, cur.force + (isM1 ? 120 : 56)); cur.ang = Math.atan2(en.y - p.y, en.x - p.x);
      jp3TsKb.set(en, cur); en.kbVx = 0; en.kbVy = 0; en.vx = 0; en.vy = 0;
    }
  };
  window.handleJotaroP3Skill = function(key, sk, p, ang){
    if(!isJotaroP3() || !p) return false;
    if(jp3Act && jp3Act.type === "beat" && jp3Act.phase === 1) return true;
    const s = state.stats || {}, cdr = Math.max(0.35, (1 - (s.cdr || 0)) * (s.cdrMult || 1));
    if(key === "X"){ if(hasMet() && jp3InhaleT > 0){ jp3InhaleT = 0; if(p.cds) p.cds.X = jp3InhaleCd; const idmg = Math.round(((sk.dmg || 66) * 0.55) * (s.dmgMult || 1) * (s.skillDmgMult || 1)); jp3Act = { type: "inhale", ang: ang, t: 0, dur: 0.90 + ((s.jotXRank || 0) * 0.18), reach: 270 + ((s.jotXRank || 0) * 45), pullSpd: 340 + ((s.jotXRank || 0) * 85), tick: 0, dmg: idmg }; window._jp4PoseActive = 0.92; if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "STAR BREATH INHALE!!", "#38bdf8"); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash"); return true; }
      jp3InhaleCd = Math.max(1.4, (sk.cd || 6.0) * cdr); if(p.cds) p.cds.X = hasMet() ? 0.22 : jp3InhaleCd; if(hasMet()) jp3InhaleT = 2.1;
      const dmg = Math.round(((sk.dmg || 66) * 1.18) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
      jp3Act = { type: "finger", ang: ang, t: 0, dur: 0.46, impaled: false, yanked: false, targets: new Array(), len: 370 + ((s.jotXRank || 0) * 35), twin: !!s.twinLine, dmg: dmg };
      window._jp4PoseActive = 0.48; return true;
    }
    if(key === "C"){
      if(p.cds) p.cds.C = Math.max(1.8, (sk.cd || 8.0) * cdr);
      const rad = Math.round(138 * (1 + (s.aoeScale || 0) * 0.55)), dmg = Math.round(((sk.dmg || 76) * 1.25) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
      jp3Act = { type: "smash", sx: p.x, sy: p.y, tx: p.x + Math.cos(ang) * (hasMet() ? 195 : 118), ty: p.y + Math.sin(ang) * (hasMet() ? 195 : 118), ang: ang, t: 0, dur: 0.62, hit: false, rad: rad, dmg: dmg };
      window._jp4PoseActive = 0.64; return true;
    }
    if(key === "R"){
      if(!state.debugInfCd){ if(p.ult < 100) return true; p.ult = 0; p.ultCd = Math.max(5, (sk.cd || 24) * cdr); if(p.cds) p.cds.R = p.ultCd; } else { p.ult = 100; }
      const baseD = Math.round(((sk.dmg || 88) * 1.22) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (s.ultMult || 1));
      jp3Act = { type: "beat", phase: 0, x: p.x + Math.cos(ang) * 24, y: p.y + Math.sin(ang) * 24, vx: Math.cos(ang) * 740, vy: Math.sin(ang) * 740, ang: ang, life: 0.22, bt: 0, stageHit: 0, hits: 0, grabbed: new Array(), trail: new Array(), dmg: baseD };
      window._jp4PoseActive = 0.75; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash"); return true;
    }
    return false;
  };

  window.stepJotaroP3 = function(dt){
    if(!isJotaroP3()) return;
    const p = state.player, s = (state && state.stats) ? state.stats : {}, tsFrozen = !!(state && (state.timeStopTimer > 0 || state.timeStop > 0));
    if(window._jp4PoseActive > 0) window._jp4PoseActive = Math.max(0, window._jp4PoseActive - dt);
    if(jp3Imp){ jp3Imp.t += dt; if(jp3Imp.t >= jp3Imp.dur) jp3Imp = null; }
    if(jp3InhaleT > 0){ jp3InhaleT -= dt; if(jp3InhaleT <= 0 && p && p.cds && p.cds.X < 0.5) p.cds.X = jp3InhaleCd; }
    for(let bi = jp3Boulders.length - 1; bi >= 0; bi--){
      const b = jp3Boulders[bi]; b.life -= dt;
      if(!b.flying){
        b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= Math.pow(0.02, dt); b.vy *= Math.pow(0.02, dt);
        b.z += b.vz * dt; b.vz -= 680 * dt; if(b.z <= 0){ b.z = 0; b.vz = Math.abs(b.vz) * 0.25; }
        if(p && ((p.standExtend || 0) > 0.14 || (jp3Act && jp3Act.type === "haymaker" && jp3Act.t >= 0.08)) && Math.hypot(b.x - p.x, b.y - p.y) <= 84){
          let pa = p.angle, bestD = 520;
          (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - b.x, e.y - b.y), ea = Math.atan2(e.y - b.y, e.x - b.x), df = Math.abs(Math.atan2(Math.sin(ea - p.angle), Math.cos(ea - p.angle))); if(d < bestD && df <= 0.34){ bestD = d; pa = ea; } } });
          const isHay = !!(jp3Act && jp3Act.type === "haymaker"); b.zBoost = isHay ? (1 + ((s.jotZRank || 0) * 0.20)) : 1; if(isHay && s.jotZRank) b.dmg = Math.round(b.dmg * (1 + s.jotZRank * 0.15)); b.flying = true; b.vx = Math.cos(pa) * 1080; b.vy = Math.sin(pa) * 1080; b.z = 14; b.vz = 75; b.vr = 11; b.rot = pa; b.life = 1.25;
          playJp3Crunch(115); state.shake = 18; jp3Fx.push({ type: "hay_cone", x: b.x, y: b.y, ang: pa, life: 0.24, maxLife: 0.24 });
          if(typeof addFloater === "function") addFloater(b.x, b.y - 34, "BOULDER PUNT!!", "#a855f7");
        }
      } else {
        if(b.tgt && b.tgt.hp > 0){ const ta = Math.atan2(b.tgt.y - b.y, b.tgt.x - b.x), sp0 = Math.hypot(b.vx, b.vy); b.vx = b.vx * 0.84 + Math.cos(ta) * sp0 * 0.16; b.vy = b.vy * 0.84 + Math.sin(ta) * sp0 * 0.16; b.rot = Math.atan2(b.vy, b.vx); }
        b.x += b.vx * dt; b.y += b.vy * dt; b.z = Math.max(8, b.z + b.vz * dt); b.vz -= 210 * dt;
        if(Math.random() < 0.65) jp3Sparks.push({ x: b.x, y: b.y - b.z, vx: -b.vx * 0.18 + (Math.random() - 0.5) * 90, vy: -b.vy * 0.18 + (Math.random() - 0.5) * 90, life: 0.22, maxLife: 0.22, col: "#c084fc" });
        const cw = (typeof canvas !== "undefined" && canvas) ? canvas.width : 1366, ch = (typeof canvas !== "undefined" && canvas) ? canvas.height : 768;
        let hitE = (b.x <= 48 || b.x >= cw - 48 || b.y <= 108 || b.y >= ch - 106);
        (state.enemies || new Array()).forEach(e => { if(!hitE && e && e.hp > 0 && Math.hypot(e.x - b.x, e.y - b.y) <= (e.r || 18) + 26 * b.sc) hitE = true; });
        if(hitE){ shatterJp3Boulder(b); jp3Boulders.splice(bi, 1); continue; }
      }
      if(b.life <= 0) jp3Boulders.splice(bi, 1);
    }
    for(let sbi = jp3SkyBolts.length - 1; sbi >= 0; sbi--){ jp3SkyBolts[sbi].life -= dt; if(jp3SkyBolts[sbi].life <= 0) jp3SkyBolts.splice(sbi, 1); } if(jp3M1ResetT > 0){ jp3M1ResetT -= dt; if(jp3M1ResetT <= 0) jp3M1Cnt = 0; }
    for(let di = jp3Delays.length - 1; di >= 0; di--){ const dl = jp3Delays[di]; dl.t -= dt; if(dl.t <= 0){ dl.fn(); jp3Delays.splice(di, 1); } }
    for(let bi = jp3Blood.length - 1; bi >= 0; bi--){ const b = jp3Blood[bi]; b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z = Math.max(0, b.z + b.vz * dt); b.vz -= 480 * dt; if(b.z <= 0){ b.vx *= 0.72; b.vy *= 0.72; } if(b.life <= 0) jp3Blood.splice(bi, 1); }
    for(let ri = jp3Rocks.length - 1; ri >= 0; ri--){ const rk = jp3Rocks[ri]; rk.life -= dt; rk.x += rk.vx * dt; rk.y += rk.vy * dt; rk.z += rk.vz * dt; rk.vz -= 640 * dt; rk.rot += rk.vr * dt; if(rk.z <= 0){ rk.z = 0; rk.vz = Math.abs(rk.vz) * 0.36; rk.vx *= 0.76; rk.vy *= 0.76; } if(rk.life <= 0) jp3Rocks.splice(ri, 1); }
    for(let si = jp3Sparks.length - 1; si >= 0; si--){ const sp = jp3Sparks[si]; sp.life -= dt; sp.x += sp.vx * dt; sp.y += sp.vy * dt; if(sp.life <= 0) jp3Sparks.splice(si, 1); }
    for(let fi = jp3Fx.length - 1; fi >= 0; fi--){ jp3Fx[fi].life -= dt; if(jp3Fx[fi].life <= 0) jp3Fx.splice(fi, 1); }
    if(tsFrozen){ for(const [en, cur] of jp3TsKb.entries()){ if(en && en.hp > 0){ en.x = cur.x; en.y = cur.y; en.kbVx = 0; en.kbVy = 0; en.vx = 0; en.vy = 0; } } }
    if(jp3WasTs && !tsFrozen){ for(const [en, cur] of jp3TsKb.entries()){ if(en && en.hp > 0 && cur.force > 0){ en.kbVx = Math.cos(cur.ang) * cur.force; en.kbVy = Math.sin(cur.ang) * cur.force; } } jp3TsKb.clear(); }
    jp3WasTs = tsFrozen;
    if(!p) return;
    const isBar = (p.barrageTimer || 0) > 0;
    if(isBar){}
    else if(jp3WasBar && !jp3Act){
      const hd = Math.round(48 * (s.dmgMult || 1) * (s.barrageDmgMult || 1));
      jp3Act = { type: "haymaker", ang: p.angle, t: 0, dur: 0.30, hit: false, dmg: hd }; window._jp4PoseActive = 0.32;
    }
    jp3WasBar = isBar;
    if(!jp3Act) return;
    if(jp3Act.type === "haymaker"){
      jp3Act.t += dt; window._jp4PoseActive = 0.1;
      if(!jp3Act.hit && jp3Act.t >= 0.10){
        jp3Act.hit = true; state.shake = 20; playJp3Crunch(135); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "jotaro");
        const hx = p.x + Math.cos(jp3Act.ang) * 48, hy = p.y + Math.sin(jp3Act.ang) * 48;
        (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= (e.r || 18) + 56 && typeof damageEnemy === "function") damageEnemy(e, jp3Act.dmg, true, tsFrozen ? 0 : 280, jp3Act.ang); });
        jp3Fx.push({ type: "hay_cone", x: hx, y: hy, ang: jp3Act.ang, life: 0.26, maxLife: 0.26 }); if(hasOH()){ const bCnt = 1 + (s.jotZRank || 0), bDmg = Math.round(jp3Act.dmg * 0.65); for(let bi = 0; bi < bCnt; bi++){ jp3Delays.push({ t: bi * 0.09, fn: () => { const live = (state.enemies || new Array()).filter(e => e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= 220); const pk = (bi > 0 && live.length > 0) ? live[bi % live.length] : null; strikeNativeOhBolt(pk ? pk.x : hx, pk ? pk.y : hy, bDmg, 96, "#38bdf8"); } }); } } if(hasMet()) makeJp3Crater(hx, hy, jp3Act.ang, Math.round(82 * (1 + (s.jotZRank || 0) * 0.20)));
        if(typeof addFloater === "function") addFloater(hx, hy - 36, "ORAAA!!", "#a855f7");
      }
      if(jp3Act.t >= jp3Act.dur) jp3Act = null;
    } else if(jp3Act.type === "finger"){
      jp3Act.t += dt; window._jp4PoseActive = 0.1; const a = jp3Act.ang, ox = p.x + Math.cos(a) * 30, oy = p.y + Math.sin(a) * 30;
      if(!jp3Act.impaled && jp3Act.t >= 0.14){
        jp3Act.impaled = true; state.shake = 16; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
        const hw = jp3Act.twin ? 38 : 24;
        (state.enemies || new Array()).forEach(e => {
          if(!e || e.hp <= 0) return;
          const dx = e.x - ox, dy = e.y - oy, fwd = dx * Math.cos(a) + dy * Math.sin(a), lat = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a));
          if(fwd >= -10 && fwd <= jp3Act.len && lat <= (e.r || 18) + hw){
            jp3Act.targets.push({ en: e }); e.stun = Math.max(e.stun || 0, 1.45); e.vx = 0; e.vy = 0; playJp3Crunch(185); sprayJp3Blood(e.x, e.y, a, 16, 340); jp3Fx.push({ type: "impale_wound", x: e.x, y: e.y, ang: a, life: 0.28, maxLife: 0.28 });
            if(typeof damageEnemy === "function") damageEnemy(e, jp3Act.dmg, true, 0, a);
          }
        });
        if(typeof addFloater === "function") addFloater(p.x, p.y - 38, jp3Act.twin ? "TWIN STAR FINGER!!" : "STAR FINGER!!", "#c084fc");
      }
      if(jp3Act.impaled && !jp3Act.yanked && jp3Act.t >= 0.28){ jp3Act.yanked = true; playJp3Crunch(160);
        jp3Act.targets.forEach(tg => { if(tg.en && tg.en.hp > 0){ const tx = p.x + Math.cos(a) * 58, ty = p.y + Math.sin(a) * 58; tg.en.x = tg.en.x * 0.35 + tx * 0.65; tg.en.y = tg.en.y * 0.35 + ty * 0.65; sprayJp3Blood(tg.en.x, tg.en.y, a + 3.1416, 10, 240); jp3Fx.push({ type: "yank_ring", x: tg.en.x, y: tg.en.y, r: 42, life: 0.22, maxLife: 0.22 }); } });
      }
      if(jp3Act.t >= jp3Act.dur) jp3Act = null;
    } else if(jp3Act.type === "smash"){
      jp3Act.t += dt; window._jp4PoseActive = 0.1; const lu = Math.min(1, jp3Act.t / 0.22), le = 1 - (1 - lu) * (1 - lu);
      p.x = jp3Act.sx + (jp3Act.tx - jp3Act.sx) * le; p.y = jp3Act.sy + (jp3Act.ty - jp3Act.sy) * le;
      if(!jp3Act.hit && jp3Act.t >= 0.24){
        jp3Act.hit = true; state.shake = 34; playJp3Crunch(92); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "jotaro");
        const cx = p.x + Math.cos(jp3Act.ang) * 48, cy = p.y + Math.sin(jp3Act.ang) * 48;
        (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - cx, e.y - cy) <= jp3Act.rad + (e.r || 18)){ e.stun = Math.max(e.stun || 0, 1.85); if(typeof damageEnemy === "function") damageEnemy(e, jp3Act.dmg, true, tsFrozen ? 0 : 180, Math.atan2(e.y - cy, e.x - cx)); } });
        const cracks = new Array(), plates = new Array(), puffs = new Array();
        for(let c = 0; c < 9; c++){
          const ca = (c / 9) * 6.283 + (Math.random() - 0.5) * 0.32, segs = new Array(); let cx0 = 0, cy0 = 0;
          for(let sg = 1; sg <= 4; sg++){ const sr = jp3Act.rad * (sg / 4) * (0.82 + Math.random() * 0.24), ja = ca + (Math.random() - 0.5) * 0.26; cx0 = Math.cos(ja) * sr; cy0 = Math.sin(ja) * sr * 0.88; segs.push({ x: cx0, y: cy0 }); }
          cracks.push({ segs: segs, br: Math.random() > 0.35 ? { idx: 1, x: segs[1].x + Math.cos(ca + 0.55) * 26, y: segs[1].y + Math.sin(ca + 0.55) * 22 } : null });
        }
        for(let ring = 0; ring < 2; ring++){
          const cnt = ring === 0 ? 7 : 10, baseR = jp3Act.rad * (ring === 0 ? 0.36 : 0.68);
          for(let pl = 0; pl < cnt; pl++){ const pa = (pl / cnt) * 6.283 + ring * 0.3 + (Math.random() - 0.5) * 0.22; plates.push({ a: pa, r0: baseR * (0.88 + Math.random() * 0.2), push: 14 + ring * 12, w: 13 + Math.random() * 7, h: 9 + Math.random() * 5, rot: pa + (Math.random() - 0.5) * 0.6, delay: ring * 0.065 }); }
        }
        for(let pf = 0; pf < 12; pf++){ const pa = (pf / 12) * 6.283 + (Math.random() - 0.5) * 0.25; puffs.push({ a: pa, spd: jp3Act.rad * (0.78 + Math.random() * 0.42), r: 12 + Math.random() * 10 }); }
        jp3Fx.push({ type: "crater_smash", x: cx, y: cy, ang: jp3Act.ang, r: jp3Act.rad, cracks: cracks, plates: plates, puffs: puffs, life: 0.78, maxLife: 0.78 });
        for(let s0 = 0; s0 < 18; s0++){ const sa = (s0 / 18) * 6.283, ss = 180 + Math.random() * 280; jp3Sparks.push({ x: cx, y: cy, vx: Math.cos(sa) * ss, vy: Math.sin(sa) * ss, life: 0.34, maxLife: 0.34, col: s0 % 2 === 0 ? "#a855f7" : "#facc15" }); }
        if(typeof addFloater === "function") addFloater(cx, cy - 42, "SKULL-CRACKER SMASH!!", "#facc15"); if(hasMet()){ const bCnt = 1 + (s.jotCRank || 0), bDmg = Math.round((jp3Act.dmg * 1.15 * (1 + (s.jotCRank || 0) * 0.15)) / Math.sqrt(bCnt)); for(let bi = 0; bi < bCnt; bi++){ const ba = jp3Act.ang + (bi - (bCnt - 1) * 0.5) * 0.48, br = 44 + (bi % 2) * 10; spawnJp3Boulder(cx + Math.cos(ba) * br, cy + Math.sin(ba) * br, ba, bDmg, false, false, null); } new Array(0.26, 0.52).forEach((dl, idx) => { const md0 = Math.round(jp3Act.dmg * 0.52), mr0 = Math.round(jp3Act.rad * 0.82), ma0 = jp3Act.ang; jp3Delays.push({ t: dl, fn: () => { let ne = null, nd = 260; (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - cx, e.y - cy); if(d < nd){ nd = d; ne = e; } } }); const mx = ne ? ne.x : (cx + Math.cos(ma0) * (idx + 1) * 58), my = ne ? ne.y : (cy + Math.sin(ma0) * (idx + 1) * 58); playJp3Crunch(105); state.shake = 22; makeJp3Crater(mx, my, ma0, mr0); (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - mx, e.y - my) <= mr0 + (e.r || 18)){ e.stun = Math.max(e.stun || 0, 1.3); if(typeof damageEnemy === "function") damageEnemy(e, md0, true, 120, ma0); } }); } }); }); }
      }
      if(jp3Act.t >= jp3Act.dur) jp3Act = null;
    } else if(jp3Act.type === "inhale"){
      jp3Act.t += dt; jp3Act.tick -= dt; window._jp4PoseActive = 0.1; jp3Act.ang = p.angle;
      const a = jp3Act.ang, ox = p.x + Math.cos(a) * 26, oy = p.y + Math.sin(a) * 26, pullX = p.x + Math.cos(a) * 52, pullY = p.y + Math.sin(a) * 52;
      (state.enemies || new Array()).forEach(e => {
        if(!e || e.hp <= 0) return;
        const dx = e.x - ox, dy = e.y - oy, dist = Math.hypot(dx, dy), df = Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - a), Math.cos(Math.atan2(dy, dx) - a)));
        if(dist <= 270 && df <= 0.78){
          const pa = Math.atan2(pullY - e.y, pullX - e.x); e.x += Math.cos(pa) * 340 * dt; e.y += Math.sin(pa) * 340 * dt; e.stun = Math.max(e.stun || 0, 0.45);
          if(jp3Act.tick <= 0 && typeof damageEnemy === "function"){ window._noUltGain = true; try { damageEnemy(e, Math.max(3, Math.round(jp3Act.dmg * 0.28)), false, 0, pa); } finally { window._noUltGain = false; } }
        }
      });
      if(state.projectiles){ for(let pi = state.projectiles.length - 1; pi >= 0; pi--){ const pr = state.projectiles[pi]; if(pr && !pr.fromPlayer && Math.hypot(pr.x - ox, pr.y - oy) <= 250){ const df = Math.abs(Math.atan2(Math.sin(Math.atan2(pr.y - oy, pr.x - ox) - a), Math.cos(Math.atan2(pr.y - oy, pr.x - ox) - a))); if(df <= 0.82) state.projectiles.splice(pi, 1); } } }
      jp3Boulders.forEach(b => { if(!b.flying && Math.hypot(b.x - ox, b.y - oy) <= 275){ const pa = Math.atan2(pullY - b.y, pullX - b.x); b.x += Math.cos(pa) * 390 * dt; b.y += Math.sin(pa) * 390 * dt; } }); if(jp3Act.tick <= 0) jp3Act.tick = 0.22;
      if(jp3Act.t >= jp3Act.dur) jp3Act = null;
    } else if(jp3Act.type === "beat") stepJp3Beat(jp3Act, p, dt);
  };

  function stepJp3Beat(f, p, dt){
    window._jp4PoseActive = 0.12;
    if(f.phase === 0){
      f.trail.push({ x: f.x, y: f.y }); if(f.trail.length > 7) f.trail.shift();
      f.x += f.vx * dt; f.y += f.vy * dt; f.life -= dt;
      (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && !f.grabbed.includes(en) && Math.hypot(en.x - f.x, en.y - f.y) <= 78){ f.grabbed.push(en); en.stun = 4.2; } });
      if(f.grabbed.length > 0){ f.cx = f.grabbed[0].x; f.cy = f.grabbed[0].y; f.phase = 1; f.life = 3.75; f.kSpd = 0; state.shake = 16; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "jotaro"); } else if(f.life <= 0) jp3Act = null;
      return;
    }
    f.life -= dt; const bt = 3.75 - f.life; f.bt = bt; p.invuln = Math.max(p.invuln || 0, 0.25);
    if(f.stageHit < 2){
      f.grabbed.forEach(en => { if(en && en.hp > 0){ en.x = f.cx; en.y = f.cy; en.stun = 0.6; en.vx = 0; en.vy = 0; } });
    } else if(f.kSpd > 15){
      const cw = (typeof canvas !== "undefined" && canvas) ? canvas.width : 1366, ch = (typeof canvas !== "undefined" && canvas) ? canvas.height : 768;
      f.grabbed.forEach(en => { if(en && en.hp > 0){ en.x = Math.max(54, Math.min(cw - 54, en.x + Math.cos(f.ang) * f.kSpd * dt)); en.y = Math.max(114, Math.min(ch - 110, en.y + Math.sin(f.ang) * f.kSpd * dt)); } });
      f.kSpd *= Math.pow(0.03, dt);
    }
    const hitG = (m, cr, kb) => f.grabbed.forEach(en => { if(en && en.hp > 0 && typeof damageEnemy === "function") damageEnemy(en, Math.round(f.dmg * m), cr, kb, f.ang); });
    if(bt >= 0.44 && f.stageHit < 1){ f.stageHit = 1; state.shake = 24; playJp3Crunch(130); jp3Imp = { x: f.cx, y: f.cy, t: 0, dur: 0.065, col: "#a855f7" }; hitG(1.15, true, 0); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "jotaro"); }
    if(bt >= 0.88 && bt < 2.68){
      const maxH = hasOH() ? 28 : 24, th = Math.min(maxH, Math.floor((bt - 0.88) / (hasOH() ? 0.062 : 0.072)) + 1);
      while(f.hits < th){ f.hits++; state.shake = 10; hitG(0.125, f.hits % 4 === 0, 0); if(state.effects){ const sd = f.hits % 2 === 0 ? 1 : -1, pp = f.ang + 1.5708; state.effects.push({ type: "barrage_hit", charId: "jotaro", x: f.cx + Math.cos(pp) * sd * 14, y: f.cy + Math.sin(pp) * sd * 14, angle: f.ang, heavy: false, color: sd > 0 ? "#8b5cf6" : "#facc15", life: 0.15, maxLife: 0.15 }); } if(f.hits % 4 === 1 && typeof addFloater === "function") addFloater(f.cx + (Math.random() - 0.5) * 32, f.cy - 28, "ORA!", "#c084fc"); if(hasOH() && f.hits % 3 === 0 && state.effects){ const bx0 = f.cx + (Math.random() - 0.5) * 52, by0 = f.cy + (Math.random() - 0.5) * 32; state.effects.push({ type: "lightning", x1: bx0 + (Math.random() - 0.5) * 70, y1: by0 - 340, x2: bx0, y2: by0, color: "#38bdf8", life: 0.36, maxLife: 0.36 }); state.effects.push({ type: "sp_crusher_slam", x: bx0, y: by0, angle: 0, r: 68, life: 0.28, maxLife: 0.28 }); } if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("barrage", "jotaro"); }
    }
    if(bt >= 3.24 && f.stageHit < 2){ f.stageHit = 2; if(hasMet()){ const mt = f.grabbed[0], fang = f.ang, bx0 = f.cx + Math.cos(fang) * 34, by0 = f.cy + Math.sin(fang) * 34, bd0 = Math.round(f.dmg * 1.25); jp3Delays.push({ t: 0.16, fn: () => { playJp3Crunch(75); spawnJp3Boulder(bx0, by0, fang, bd0, true, true, mt); if(typeof addFloater === "function") addFloater(bx0, by0 - 44, "CAIRO ROAD-SLAB HURL!!", "#facc15"); } }); } if(hasOH()){ const mainT = f.grabbed[0], hdmg = Math.round(f.dmg * 1.15), fang = f.ang, fcx = f.cx + Math.cos(fang) * 220, fcy = f.cy + Math.sin(fang) * 220; jp3Fx.push({ type: "heavy_warn", tgt: mainT, fx: fcx, fy: fcy, life: 0.40, maxLife: 0.40 }); jp3Delays.push({ t: 0.40, fn: () => { const lx = (mainT && mainT.hp > 0) ? mainT.x : fcx, ly = (mainT && mainT.hp > 0) ? mainT.y : fcy; playJp3Thunder(); state.shake = 44; spawnJp3HeavyV(lx, ly); if(state.effects) state.effects.push({ type: "sp_crusher_slam", x: lx, y: ly, angle: 0, r: 155, life: 0.42, maxLife: 0.42 }); makeJp3Crater(lx, ly, fang, 145); if(state.effects) state.effects.push({ type: "sp_time_warp", x: lx, y: ly, tx: lx, ty: ly, r: 155, life: 0.45, maxLife: 0.45 }); (state.enemies || new Array()).forEach(oe => { if(oe && oe.hp > 0 && Math.hypot(oe.x - lx, oe.y - ly) <= 150 + (oe.r || 18)){ oe.stun = Math.max(oe.stun || 0, 1.65); if(typeof damageEnemy === "function") damageEnemy(oe, hdmg, true, 240, Math.atan2(oe.y - ly, oe.x - lx)); } }); if(typeof addFloater === "function") addFloater(lx, ly - 52, "HEAVENSENT JUDGEMENT!!", "#fde047"); } }); } f.kSpd = 960; state.shake = 42; playJp3Crunch(85); jp3Imp = { x: f.cx, y: f.cy, t: 0, dur: 0.13, col: "#facc15", isFin: true }; hitG(2.45, true, 1100); jp3Fx.push({ type: "p3_burst", x: f.cx, y: f.cy, r: 165, life: 0.48, maxLife: 0.48 }); if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "GOOD GRIEF.", "#facc15"); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "jotaro"); }
    if(f.life <= 0) jp3Act = null;
  }

  window.drawJotaroP3VFX = function(ctx){
    if(!isJotaroP3()) return;
    const now = performance.now() * 0.008, p = state.player, pls = Math.sin(performance.now() * 0.045), inTs = !!(state && (state.timeStopTimer > 0 || state.timeStop > 0));
    if(inTs && p){ ctx.save(); ctx.translate(p.x, p.y); ctx.globalCompositeOperation = "lighter"; for(let fl = 0; fl < 6; fl++){ const fa = now * 1.6 + (fl / 6) * 6.283, fr = 28 + Math.sin(now * 3 + fl) * 5; ctx.fillStyle = fl % 2 === 0 ? "rgba(168,85,247,0.34)" : "rgba(250,204,21,0.28)"; ctx.beginPath(); ctx.arc(Math.cos(fa) * 8, Math.sin(fa) * 8, fr, 0, 6.283); ctx.fill(); } ctx.restore(); }
    if(jp3InhaleT > 0 && p){ ctx.save(); ctx.fillStyle = "#38bdf8"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.8; ctx.font = "italic 900 11px sans-serif"; ctx.textAlign = "center"; ctx.strokeText("[X] STAR BREATH!", p.x, p.y - 38); ctx.fillText("[X] STAR BREATH!", p.x, p.y - 38); ctx.restore(); }
    jp3Boulders.forEach(b => {
      const spin = b.flying ? (performance.now() * 0.012) : 0, wallH = 9 * b.sc;
      ctx.save(); ctx.fillStyle = "rgba(2,6,23,0.48)"; ctx.beginPath(); ctx.ellipse(b.x, b.y + 8, 23 * b.sc, 11 * b.sc, 0, 0, 6.283); ctx.fill();
      if(b.flying){
        ctx.save(); ctx.translate(b.x, b.y - b.z); ctx.rotate(b.rot);
        const wg = ctx.createLinearGradient(-85 * b.sc, 0, 10, 0); wg.addColorStop(0, "rgba(168,85,247,0)"); wg.addColorStop(0.65, "rgba(168,85,247,0.55)"); wg.addColorStop(1, "rgba(250,204,21,0.85)");
        ctx.strokeStyle = wg; ctx.lineWidth = 18 * b.sc; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-82 * b.sc, 0); ctx.lineTo(0, 0); ctx.stroke();
        ctx.strokeStyle = "rgba(254,240,138,0.82)"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-6 * b.sc, -24 * b.sc); ctx.lineTo(24 * b.sc, 0); ctx.lineTo(-6 * b.sc, 24 * b.sc); ctx.stroke();
        ctx.restore();
      }
      ctx.translate(b.x, b.y - b.z); ctx.rotate(spin);
      ctx.strokeStyle = "#78716c"; ctx.lineWidth = 2.4 * b.sc; ctx.beginPath(); ctx.moveTo(-18 * b.sc, -4 * b.sc); ctx.lineTo(-30 * b.sc, -10 * b.sc); ctx.lineTo(-27 * b.sc, -15 * b.sc); ctx.moveTo(16 * b.sc, 5 * b.sc); ctx.lineTo(29 * b.sc, 9 * b.sc); ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#020617"; ctx.lineWidth = 1.6;
      ctx.beginPath(); b.pts.forEach((pt, i) => { if(i === 0) ctx.moveTo(pt.x, pt.y + wallH); else ctx.lineTo(pt.x, pt.y + wallH); }); ctx.closePath(); ctx.fill(); ctx.stroke();
      const fg = ctx.createLinearGradient(-18 * b.sc, -16 * b.sc, 18 * b.sc, 16 * b.sc); fg.addColorStop(0, "#64748b"); fg.addColorStop(0.55, "#334155"); fg.addColorStop(1, "#1e293b");
      ctx.fillStyle = fg; ctx.strokeStyle = b.flying ? "#facc15" : "#a855f7"; ctx.lineWidth = (b.flying ? 2.4 : 1.8);
      ctx.beginPath(); b.pts.forEach((pt, i) => { if(i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); }); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = b.flying ? "#fef08a" : "#c084fc"; ctx.lineWidth = 1.6 * b.sc; ctx.beginPath(); ctx.moveTo(-12 * b.sc, -3 * b.sc); ctx.lineTo(2 * b.sc, 2 * b.sc); ctx.lineTo(13 * b.sc, -5 * b.sc); ctx.moveTo(2 * b.sc, 2 * b.sc); ctx.lineTo(-3 * b.sc, 11 * b.sc); ctx.stroke();
      ctx.restore();
      if(!b.flying && p && Math.hypot(b.x - p.x, b.y - p.y) <= 105){ ctx.save(); ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.6; ctx.font = "italic 900 10px sans-serif"; ctx.textAlign = "center"; ctx.strokeText("[M1] PUNT!", b.x, b.y - b.z - 24 * b.sc); ctx.fillText("[M1] PUNT!", b.x, b.y - b.z - 24 * b.sc); ctx.restore(); }
    });
    jp3SkyBolts.forEach(sb => {
      const alpha = Math.max(0, sb.life / sb.maxLife), prog = 1 - alpha, sf = Math.min(1, prog * 4.2), tNow = performance.now() * 0.045;
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 28;
      new Array(new Array(0, 1.0), new Array(-78, 0.48), new Array(78, 0.48)).forEach(([ox, sc], bIdx) => {
        const x1 = sb.x + ox, y1 = sb.y1 + (bIdx > 0 ? 46 : 0), dx = sb.x - x1, dy = sb.y - y1, ex = x1 + dx * sf, ey = y1 + dy * sf;
        ctx.fillStyle = "rgba(14,165,233," + (0.52 * alpha).toFixed(2) + ")"; ctx.beginPath(); ctx.ellipse(x1, y1, 82 * sc * alpha, 22 * sc * alpha, 0, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3.5 * sc * alpha; ctx.beginPath(); ctx.ellipse(x1, y1, 88 * sc * alpha, 25 * sc * alpha, 0, 0, 6.283); ctx.stroke();
        ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 3.0 * sc * alpha; ctx.beginPath(); ctx.ellipse(x1, y1, 58 * sc * alpha, 15 * sc * alpha, 0, 0, 6.283); ctx.stroke();
        const segs = bIdx === 0 ? 12 : 9, pts = new Array({ x: x1, y: y1 });
        for(let s = 1; s < segs; s++){ const f0 = (s / segs) * sf, jit = Math.sin(s * 2.7 + (sb.seed + bIdx * 0.31) * 18 + tNow) * (34 * sc); pts.push({ x: x1 + dx * f0 + jit, y: y1 + dy * f0 }); }
        pts.push({ x: ex, y: ey });
        new Array(new Array(34 * sc * alpha, "rgba(56,189,248," + (0.76 * alpha).toFixed(2) + ")"), new Array(17 * sc * alpha, "rgba(250,204,21," + (0.94 * alpha).toFixed(2) + ")"), new Array(7.2 * sc * alpha, "#ffffff")).forEach(([lw, cl]) => {
          ctx.strokeStyle = cl; ctx.lineWidth = lw; ctx.beginPath(); pts.forEach((pt, idx) => { if(idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); }); ctx.stroke();
        });
        if(bIdx === 0){
          new Array(2, 4, 6, 8, 10).forEach((idx, fk) => { if(!pts[idx]) return; const sd = fk % 2 === 0 ? 1 : -1, bx1 = pts[idx].x + sd * 36, by1 = pts[idx].y + 34, bx2 = bx1 + sd * 28, by2 = by1 + 30; ctx.strokeStyle = "rgba(125,211,252," + (0.85 * alpha).toFixed(2) + ")"; ctx.lineWidth = 5.5 * alpha; ctx.beginPath(); ctx.moveTo(pts[idx].x, pts[idx].y); ctx.lineTo(bx1, by1); ctx.lineTo(bx2, by2); ctx.stroke(); ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.4 * alpha; ctx.stroke(); });
        }
      });
      if(sf >= 0.82){
        const impR = 64 + prog * 92; ctx.fillStyle = "rgba(254,240,138," + (0.72 * alpha).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(sb.x, sb.y, 42 * alpha, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 6.5 * alpha; ctx.beginPath(); ctx.arc(sb.x, sb.y, impR, 0, 6.283); ctx.stroke();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.5 * alpha; ctx.beginPath(); ctx.arc(sb.x, sb.y, impR * 0.72, 0, 6.283); ctx.stroke();
        for(let k = 0; k < 10; k++){ const ka = (k / 10) * 6.283 + sb.seed * 6 + Math.sin(tNow * 0.5) * 0.08, mx = sb.x + Math.cos(ka + 0.24) * (impR * 0.58), my = sb.y + Math.sin(ka + 0.24) * (impR * 0.52), gx = sb.x + Math.cos(ka) * (impR * 1.22), gy = sb.y + Math.sin(ka) * (impR * 1.1); ctx.strokeStyle = k % 2 === 0 ? "#38bdf8" : "#fef08a"; ctx.lineWidth = 3.6 * alpha; ctx.beginPath(); ctx.moveTo(sb.x, sb.y); ctx.lineTo(mx, my); ctx.lineTo(gx, gy); ctx.stroke(); }
      }
      ctx.restore();
    });
    jp3Blood.forEach(b => { const ba = Math.min(1, b.life / 0.45); ctx.save(); ctx.globalAlpha = ba; if(b.z <= 0.5){ ctx.fillStyle = "#7f1d1d"; ctx.beginPath(); ctx.ellipse(b.x, b.y + 4, b.r * 1.7, b.r * 0.95, 0, 0, 6.283); ctx.fill(); } else { ctx.fillStyle = b.col; ctx.beginPath(); ctx.arc(b.x, b.y - b.z, b.r, 0, 6.283); ctx.fill(); } ctx.restore(); });
    jp3Rocks.forEach(rk => { const ra = Math.min(1, rk.life / 0.25); ctx.save(); ctx.globalAlpha = ra; ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.ellipse(rk.x, rk.y + 4, rk.sz * 0.9, rk.sz * 0.45, 0, 0, 6.283); ctx.fill(); ctx.translate(rk.x, rk.y - rk.z); ctx.rotate(rk.rot); ctx.fillStyle = "#334155"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.2; ctx.fillRect(-rk.sz * 0.5, -rk.sz * 0.4, rk.sz, rk.sz * 0.8); ctx.strokeRect(-rk.sz * 0.5, -rk.sz * 0.4, rk.sz, rk.sz * 0.8); ctx.restore(); });
    jp3Fx.forEach(fx => {
      const u = 1 - (fx.life / fx.maxLife), a = fx.life / fx.maxLife; ctx.save(); ctx.translate(fx.x, fx.y);
      if(fx.type === "hay_cone"){ ctx.rotate(fx.ang); ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 8 * a; ctx.beginPath(); ctx.arc(-6, 0, 38 + u * 34, -0.9, 0.9); ctx.stroke(); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.5 * a; ctx.beginPath(); ctx.arc(0, 0, 22 + u * 52, 0, 6.283); ctx.stroke(); }
      else if(fx.type === "heavy_warn"){ const wx = (fx.tgt && fx.tgt.hp > 0) ? (fx.tgt.x - fx.x) : (fx.fx - fx.x), wy = (fx.tgt && fx.tgt.hp > 0) ? (fx.tgt.y - fx.y) : (fx.fy - fx.y), wr = 24 + (1 - a) * 58; ctx.save(); ctx.translate(wx, wy); ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3; ctx.setLineDash(new Array(8, 5)); ctx.beginPath(); ctx.ellipse(0, 4, wr, wr * 0.86, now * 2, 0, 6.283); ctx.stroke(); ctx.setLineDash(new Array()); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-wr, 4); ctx.lineTo(wr, 4); ctx.moveTo(0, 4 - wr * 0.86); ctx.lineTo(0, 4 + wr * 0.86); ctx.stroke(); ctx.restore(); } else if(fx.type === "yank_ring"){ ctx.strokeStyle = "rgba(192,132,252," + a.toFixed(2) + ")"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(0, 0, fx.r * (1 - u * 0.65), 0, 6.283); ctx.stroke(); }
      else if(fx.type === "impale_wound"){
        ctx.rotate(fx.ang); ctx.fillStyle = "rgba(220,38,38," + a.toFixed(2) + ")";
        ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(28 + u * 26, -11 * a); ctx.lineTo(14 + u * 16, 0); ctx.lineTo(28 + u * 26, 11 * a); ctx.closePath(); ctx.fill();
      } else if(fx.type === "crater_smash"){
        const rx = fx.r, ry = fx.r * 0.88, crackP = Math.min(1, u / 0.16), glow = Math.max(0, 1 - u / 0.34);
        const pg = ctx.createRadialGradient(0, 2, 4, 0, 2, rx * 0.78); pg.addColorStop(0, "rgba(9,13,22," + (0.72 * a).toFixed(2) + ")"); pg.addColorStop(0.65, "rgba(30,27,75," + (0.38 * a).toFixed(2) + ")"); pg.addColorStop(1, "rgba(9,13,22,0)");
        ctx.fillStyle = pg; ctx.beginPath(); ctx.ellipse(0, 2, rx * 0.78, ry * 0.78, 0, 0, 6.283); ctx.fill();
        (fx.cracks || new Array()).forEach(ck => {
          const maxIdx = Math.max(1, Math.ceil(ck.segs.length * crackP));
          new Array(new Array(4.2 * a, "rgba(15,23,42," + (0.9 * a).toFixed(2) + ")"), new Array(2.0 * (0.4 + glow * 0.9), glow > 0.05 ? ("rgba(250,204,21," + (glow * 0.95).toFixed(2) + ")") : ("rgba(168,85,247," + (0.45 * a).toFixed(2) + ")"))).forEach(([lw, col]) => {
            ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, 0);
            for(let s = 0; s < maxIdx; s++) ctx.lineTo(ck.segs[s].x, ck.segs[s].y);
            if(ck.br && maxIdx > ck.br.idx){ ctx.moveTo(ck.segs[ck.br.idx].x, ck.segs[ck.br.idx].y); ctx.lineTo(ck.br.x, ck.br.y); }
            ctx.stroke();
          });
        });
        (fx.plates || new Array()).forEach(pl => {
          if(u < pl.delay) return;
          const pu = Math.min(1, (u - pl.delay) / (1 - pl.delay)), pop = Math.sin(Math.min(1, pu / 0.42) * 3.1416) * 9 * a, dist = pl.r0 + (1 - Math.pow(1 - pu, 3)) * pl.push;
          const px0 = Math.cos(pl.a) * dist, py0 = Math.sin(pl.a) * dist * 0.88;
          ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = "rgba(2,6,23,0.52)"; ctx.beginPath(); ctx.ellipse(px0, py0 + 4, pl.w * 0.62, pl.h * 0.55, pl.rot, 0, 6.283); ctx.fill();
          ctx.translate(px0, py0 - pop); ctx.rotate(pl.rot + pu * 0.22);
          ctx.fillStyle = "#1e293b"; ctx.fillRect(-pl.w * 0.5, -pl.h * 0.5 + 3.2, pl.w, pl.h);
          ctx.fillStyle = "#475569"; ctx.strokeStyle = glow > 0.15 ? "#c084fc" : "#0f172a"; ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.roundRect(-pl.w * 0.5, -pl.h * 0.5, pl.w, pl.h, 2); ctx.fill(); ctx.stroke(); ctx.restore();
        });
        if(u < 0.52){ const du = u / 0.52, da = (1 - du) * 0.42; (fx.puffs || new Array()).forEach(pf => { const dr = (1 - Math.pow(1 - du, 2.4)) * pf.spd; ctx.fillStyle = "rgba(148,163,184," + da.toFixed(2) + ")"; ctx.beginPath(); ctx.arc(Math.cos(pf.a) * dr, Math.sin(pf.a) * dr * 0.88, pf.r * (0.55 + du * 0.9), 0, 6.283); ctx.fill(); }); }
        if(u < 0.26){ const su = u / 0.26; ctx.strokeStyle = "rgba(253,224,71," + (1 - su).toFixed(2) + ")"; ctx.lineWidth = 3.2 * (1 - su) + 1; ctx.beginPath(); ctx.ellipse(0, 0, 18 + su * rx * 1.06, (18 + su * rx * 1.06) * 0.88, 0, 0, 6.283); ctx.stroke(); }
        if(u > 0.04 && u < 0.40){ const su2 = (u - 0.04) / 0.36; ctx.strokeStyle = "rgba(168,85,247," + (1 - su2).toFixed(2) + ")"; ctx.lineWidth = 6 * (1 - su2); ctx.beginPath(); ctx.ellipse(0, 0, 14 + su2 * rx * 0.96, (14 + su2 * rx * 0.96) * 0.88, 0, 0, 6.283); ctx.stroke(); }
        if(u < 0.12){ const fu = 1 - u / 0.12; ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = "#fef08a"; for(let st = 0; st < 8; st++){ const sa = st * 0.7854; ctx.beginPath(); ctx.moveTo(Math.cos(sa - 0.2) * 8, Math.sin(sa - 0.2) * 8); ctx.lineTo(Math.cos(sa) * (38 * fu + 14), Math.sin(sa) * (38 * fu + 14)); ctx.lineTo(Math.cos(sa + 0.2) * 8, Math.sin(sa + 0.2) * 8); ctx.closePath(); ctx.fill(); } ctx.restore(); }
      } else if(fx.type === "p3_burst"){ const br = fx.r * (0.25 + u * 0.85); ctx.globalCompositeOperation = "lighter"; new Array(new Array(br * 0.92, "#4c1d95"), new Array(br * 0.64, "#a855f7"), new Array(br * 0.35, "#fef08a")).forEach((ly, li) => { ctx.fillStyle = ly[1]; ctx.beginPath(); for(let pt = 0; pt < 20; pt++){ const sa = pt * 0.31416 + li * 0.2, jg = pt % 2 === 0 ? 1.08 : 0.45; if(pt === 0) ctx.moveTo(Math.cos(sa) * ly[0] * jg, Math.sin(sa) * ly[0] * jg); else ctx.lineTo(Math.cos(sa) * ly[0] * jg, Math.sin(sa) * ly[0] * jg); } ctx.closePath(); ctx.fill(); }); }
      ctx.restore();
    });
    jp3Sparks.forEach(sp => { ctx.save(); ctx.strokeStyle = sp.col; ctx.globalAlpha = sp.life / sp.maxLife; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.moveTo(sp.x, sp.y); ctx.lineTo(sp.x - sp.vx * 0.05, sp.y - sp.vy * 0.05); ctx.stroke(); ctx.restore(); });
    if(jp3Imp && !jp3Imp.isFin){ const iu = jp3Imp.t / jp3Imp.dur, inv = iu < 0.48; ctx.save(); ctx.translate(jp3Imp.x, jp3Imp.y); ctx.fillStyle = inv ? "rgba(9,13,22,0.72)" : "rgba(255,255,255,0.42)"; ctx.fillRect(-1600, -1200, 3200, 2400); for(let k = 0; k < 18; k++){ const ka = (k / 18) * 6.283; ctx.strokeStyle = inv ? "#ffffff" : jp3Imp.col; ctx.lineWidth = k % 2 === 0 ? 4.2 : 2.2; ctx.beginPath(); ctx.moveTo(Math.cos(ka) * 30, Math.sin(ka) * 30); ctx.lineTo(Math.cos(ka) * 280, Math.sin(ka) * 280); ctx.stroke(); } ctx.restore(); }
    if(!jp3Act || !p || typeof drawStarPlatinumStand !== "function") return;
    if(jp3Act.type === "haymaker"){
      const isW = jp3Act.t < 0.10, w = isW ? (jp3Act.t / 0.10) : Math.min(1, (jp3Act.t - 0.10) / 0.08);
      window._spBeatPose = isW ? { lExt: 12, lRot: 0.2, rExt: -10 * w, rRot: 0.65 * w, tRot: 0.35 * w } : { lExt: -6, lRot: -0.35, rExt: 32 * w, rRot: -0.22, tRot: -0.32 };
      drawStarPlatinumStand(ctx, p.x + Math.cos(jp3Act.ang) * 26, p.y + Math.sin(jp3Act.ang) * 26, jp3Act.ang, false, 0.5, pls, 1.0); window._spBeatPose = null;
    } else if(jp3Act.type === "finger"){
      const a = jp3Act.ang, isC = jp3Act.t < 0.14, sx = p.x + Math.cos(a) * 20, sy = p.y + Math.sin(a) * 20;
      window._spBeatPose = isC ? { lExt: jp3Act.twin ? -10 * (jp3Act.t / 0.14) : 6, lRot: 0.2, rExt: -10 * (jp3Act.t / 0.14), rRot: 0.25, tRot: 0.22 } : { lExt: jp3Act.twin ? 16 : -6, lRot: jp3Act.twin ? 0.32 : -0.3, rExt: 16, rRot: jp3Act.twin ? -0.32 : -0.58, tRot: jp3Act.twin ? 0 : -0.22 };
      drawStarPlatinumStand(ctx, sx, sy, a, false, 0.5, pls, 1.0); window._spBeatPose = null;
      if(!isC){
        const ext = jp3Act.t < 0.28 ? Math.min(1, (jp3Act.t - 0.14) / 0.05) : Math.max(0.08, 1 - (jp3Act.t - 0.28) / 0.18), curL = (jp3Act.len - 24) * ext;
        const hands = new Array(); if(jp3Act.twin){ hands.push(-10); hands.push(10); } else { hands.push(0); }
        ctx.save(); ctx.translate(sx, sy); ctx.rotate(a);
        hands.forEach(hy => {
          new Array(-2.4, 2.4).forEach(fo => {
            const fy = hy + fo;
            ctx.fillStyle = "#6366f1"; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 1.35;
            ctx.beginPath(); ctx.roundRect(22, fy - 1.85, curL, 3.7, 1.8); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = "#a5b4fc"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(24, fy - 0.7); ctx.lineTo(20 + curL, fy - 0.7); ctx.stroke();
            for(let kn = 0.28; kn < 0.88; kn += 0.28){ const kx = 22 + curL * kn; ctx.strokeStyle = "#312e81"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(kx, fy - 1.7); ctx.lineTo(kx, fy + 1.7); ctx.stroke(); }
            ctx.fillStyle = "#e0e7ff"; ctx.beginPath(); ctx.ellipse(21.5 + curL, fy, 2.6, 1.45, 0, 0, 6.283); ctx.fill();
          });
          ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(17, hy - 5.2, 7.5, 10.4, 2.5); ctx.fill(); ctx.stroke();
        });
        ctx.restore();
      }
    } else if(jp3Act.type === "smash"){
      const isW = jp3Act.t < 0.24, w = isW ? (jp3Act.t / 0.24) : Math.min(1, (jp3Act.t - 0.24) / 0.08);
      const zHop = isW ? (Math.sin(w * 2.6) * 16) : 0;
      const bx = p.x + Math.cos(jp3Act.ang) * (isW ? 22 : 34), by = p.y + Math.sin(jp3Act.ang) * (isW ? 22 : 34);
      ctx.save(); ctx.fillStyle = "rgba(0,0,0,0.42)"; ctx.beginPath(); ctx.ellipse(bx, by + 12, Math.max(10, 24 - zHop * 0.3), Math.max(5, 10 - zHop * 0.12), 0, 0, 6.283); ctx.fill(); ctx.restore();
      window._spBeatPose = isW ? { lExt: -6 * w, lRot: -1.02 * w, rExt: -6 * w, rRot: 1.02 * w, tRot: 0 } : { lExt: 32 * w, lRot: 0.26, rExt: 32 * w, rRot: -0.26, tRot: 0 };
      drawStarPlatinumStand(ctx, bx, by - zHop, jp3Act.ang, false, 0.5, pls, 1.0); window._spBeatPose = null;
    } else if(jp3Act.type === "inhale"){
      const a = jp3Act.ang, sx = p.x + Math.cos(a) * 24, sy = p.y + Math.sin(a) * 24;
      ctx.save(); ctx.translate(sx + Math.cos(a) * 16, sy + Math.sin(a) * 16); ctx.rotate(a);
      const fg = ctx.createLinearGradient(0, 0, 255, 0); fg.addColorStop(0, "rgba(192,132,252,0.34)"); fg.addColorStop(0.55, "rgba(56,189,248,0.16)"); fg.addColorStop(1, "rgba(56,189,248,0)");
      ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(255, -135); ctx.lineTo(255, 135); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill();
      for(let w = 0; w < 10; w++){
        const ph = ((performance.now() * 0.0032) + w * 0.1) % 1, dist = (1 - ph) * 245, spread = (w - 4.5) * 0.145, wy = Math.sin(spread) * dist + Math.sin(ph * 9 + w) * 8;
        ctx.strokeStyle = w % 2 === 0 ? ("rgba(224,242,254," + (ph * 0.85).toFixed(2) + ")") : ("rgba(192,132,252," + (ph * 0.75).toFixed(2) + ")");
        ctx.lineWidth = 2.4 * ph + 0.8; ctx.beginPath(); ctx.moveTo(dist + 26, wy * 1.12); ctx.quadraticCurveTo(dist + 12, wy * 0.9, Math.max(4, dist - 14), wy * 0.78); ctx.stroke();
      }
      for(let rg = 0; rg < 3; rg++){ const rp = ((performance.now() * 0.0028) + rg * 0.33) % 1, rx0 = (1 - rp) * 220 + 16; ctx.strokeStyle = "rgba(224,242,254," + (rp * 0.55).toFixed(2) + ")"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(rx0, 0, 8 + (1 - rp) * 10, 14 + (1 - rp) * 78, 0, 0, 6.283); ctx.stroke(); }
      ctx.restore();
      window._spBeatPose = { lExt: -6, lRot: -0.72, rExt: -6, rRot: 0.72, tRot: Math.sin(now * 5) * 0.05 };
      drawStarPlatinumStand(ctx, sx, sy, a, false, 0.5, pls, 1.0); window._spBeatPose = null;
    } else if(jp3Act.type === "beat"){
      const f = jp3Act;
      if(f.phase === 0){ f.trail.forEach((pt, idx) => { const tf = (idx + 1) / f.trail.length; ctx.fillStyle = "rgba(139,92,246," + (tf * 0.45).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(pt.x, pt.y, 18 * tf, 0, 6.283); ctx.fill(); }); drawStarPlatinumStand(ctx, f.x, f.y, f.ang, false, 0.6, pls, 1.0); return; }
      const bt = f.bt || 0; let sx = f.cx - Math.cos(f.ang) * 36, sy = f.cy - Math.sin(f.ang) * 36, cap = "", pose = { lExt: 4, rExt: 4, lRot: 0, rRot: 0, tRot: 0 };
      if(bt < 0.88){ const isW = bt < 0.44, w = isW ? (bt / 0.44) : Math.min(1, (bt - 0.44) / 0.12); cap = isW ? "GOOD GRIEF..." : "CHIN-SHATTERING HOOK!!"; pose = isW ? { lExt: 16, lRot: 0.2, rExt: -12 * w, rRot: 0.72 * w, tRot: 0.38 * w } : { lExt: -6, lRot: -0.35, rExt: 32 * w, rRot: -0.24, tRot: -0.32 }; }
      else if(bt < 2.68){ cap = "STEELY DAN PAYBACK - 24-HIT ORA WALLOP!!"; const pSin = Math.sin(performance.now() * 0.068); pose = { lExt: 4 + Math.max(0, pSin) * 21, rExt: 4 + Math.max(0, -pSin) * 21, lRot: 0.05, rRot: -0.05, tRot: pSin * 0.08 }; }
else { const isW = bt < 3.24, w = isW ? ((bt - 2.68) / 0.56) : Math.min(1, (bt - 3.24) / 0.14); cap = isW ? "YOU TRULY ARE THE LOWEST SCUM..." : "CAIRO SKULL-SPLITTER CROSS!!"; pose = isW ? { lExt: 18, lRot: 0.15, rExt: -14 * w, rRot: 0.82 * w, tRot: 0.45 * w } : { lExt: -10, lRot: -0.45, rExt: 36 * w, rRot: -0.18, tRot: -0.42 }; }
window._spBeatPose = pose; drawStarPlatinumStand(ctx, sx, sy, f.ang, false, 0.5, Math.sin(performance.now() * 0.055), 1.05); window._spBeatPose = null;
ctx.save(); ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 3.4; ctx.font = "italic 900 14px sans-serif"; ctx.textAlign = "center"; ctx.strokeText(cap, f.cx, f.cy - 52); ctx.fillText(cap, f.cx, f.cy - 52); ctx.restore();
if(jp3Imp && jp3Imp.isFin){ const iu = jp3Imp.t / jp3Imp.dur, inv = iu < 0.52; ctx.save(); ctx.translate(jp3Imp.x, jp3Imp.y); ctx.fillStyle = inv ? "rgba(12,6,24,0.88)" : "rgba(255,255,255,0.68)"; ctx.fillRect(-1800, -1400, 3600, 2800); for(let k = 0; k < 24; k++){ const ka = (k / 24) * 6.283; ctx.strokeStyle = inv ? "#fde047" : "#4c1d95"; ctx.lineWidth = k % 2 === 0 ? 5.5 : 2.6; ctx.beginPath(); ctx.moveTo(Math.cos(ka) * 26, Math.sin(ka) * 26); ctx.lineTo(Math.cos(ka) * 380, Math.sin(ka) * 380); ctx.stroke(); } ctx.restore(); }
}
};
})();




















