(() => {
  const jp4Shots = new Array(), jp4Fx = new Array(), jp4Sparks = new Array(), jp4Shells = new Array(), jp4Rails = new Array();
  const jp4Kneel = new Map(), jp4TsKb = new Map();
  let jp4Act = null, jp4Imp = null, jp4WasTs = false, jp4Mark = null, jp4MarkCd = 1.2, jp4ParryCd = 0, jp4CounterM1 = 0, jp4Chop = null, jp4BarHits = 0, _inJp4Hit = false;
  const isJotaroP4 = () => !!(typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "jotaro" && typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved("jotaro"));
  const kneelMult = (en) => jp4Kneel.has(en) ? (1.25 + ((state.stats && state.stats.jp4CRank) || 0) * 0.15) : 1.0;

  function playJp4BoneCrunch(){
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
      const ac = window._jp4AudioCtx || (window._jp4AudioCtx = new AC()), t0 = ac.currentTime; if(ac.state === "suspended") ac.resume();
      const th = ac.createOscillator(), tg = ac.createGain(); th.type = "sine"; th.frequency.setValueAtTime(145, t0); th.frequency.exponentialRampToValueAtTime(30, t0 + 0.19);
      tg.gain.setValueAtTime(0.55, t0); tg.gain.exponentialRampToValueAtTime(0.001, t0 + 0.20); th.connect(tg); tg.connect(ac.destination); th.start(t0); th.stop(t0 + 0.20);
      new Array(0, 0.026, 0.054).forEach((off, idx) => {
        const len = Math.floor(ac.sampleRate * 0.045), buf = ac.createBuffer(1, len, ac.sampleRate), dat = buf.getChannelData(0);
        for(let i = 0; i < len; i++) dat[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.8);
        const src = ac.createBufferSource(), bp = ac.createBiquadFilter(), ng = ac.createGain();
        src.buffer = buf; bp.type = "bandpass"; bp.frequency.setValueAtTime(1350 + idx * 420, t0 + off); bp.Q.setValueAtTime(3.2, t0 + off);
        ng.gain.setValueAtTime(0.48 - idx * 0.08, t0 + off); ng.gain.exponentialRampToValueAtTime(0.001, t0 + off + 0.045); src.connect(bp); bp.connect(ng); ng.connect(ac.destination); src.start(t0 + off);
      });
    } catch(e){}
  }

  function shatterJp4Mark(en, baseD, p){
    if(!jp4Mark || jp4Mark.en !== en) return;
    jp4Mark = null; jp4MarkCd = 2.6; if(p && p.cds) p.cds.X = 0;
    jp4Fx.push({ type: "mark_boom", x: en.x, y: en.y, r: 96, life: 0.34, maxLife: 0.34 });
    (state.enemies || new Array()).forEach(oe => { if(oe && oe.hp > 0 && Math.hypot(oe.x - en.x, oe.y - en.y) <= 96){ oe.stun = Math.max(oe.stun || 0, 1.2); if(typeof damageEnemy === "function") damageEnemy(oe, Math.round(baseD * 0.65), true, 160, 0); } });
    if(typeof addFloater === "function") addFloater(en.x, en.y - 46, "WEAKPOINT SHATTERED! [X] RESET!", "#38bdf8");
  }
  window.tryJotaroP4TimeSnap = function(){
    if(!isJotaroP4() || !(state && state.stats && state.stats.jp4ReflexUq) || !(state.timeStopTimer > 0.08)) return false;
    const rem = Math.min(0.45, (state.timeStopTimer / 2.6) * 0.45), p = state.player;
    state.timeStopTimer = 0; if(state.timeStop > 0) state.timeStop = 0;
    if(p && p.cds && p.cds.V > 0) p.cds.V = Math.max(1.5, p.cds.V * (1 - rem));
    if(p && typeof addFloater === "function") addFloater(p.x, p.y - 44, "TIME-SNAP! (-" + Math.round(rem * 100) + "% CD)", "#fde047");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("timestop");
    return true;
  };
  window.onJotaroP4EnemyHit = function(en, dmg, isM1){
    if(_inJp4Hit || !isJotaroP4() || !en || en.hp <= 0) return;
    const p = state.player, s = state.stats || {}, inTs = !!(state && (state.timeStopTimer > 0 || state.timeStop > 0));
    _inJp4Hit = true;
    try {
      if(inTs && p && !(jp4Act && jp4Act.type === "beat")){
        const cur = jp4TsKb.get(en) || { x: en.x, y: en.y, force: 0, ang: p.angle || 0 };
        cur.force = Math.min(680, cur.force + (isM1 ? 115 : 52)); cur.ang = Math.atan2(en.y - p.y, en.x - p.x);
        jp4TsKb.set(en, cur); en.kbVx = 0; en.kbVy = 0; en.vx = 0; en.vy = 0;
        if(s.jp4VRank && typeof damageEnemy === "function") damageEnemy(en, Math.max(2, Math.round(dmg * 0.12 * s.jp4VRank)), false, 0, cur.ang);
      }
      if(jp4CounterM1 > 0 && isM1){
        jp4CounterM1 = 0; playJp4BoneCrunch(); state.shake = 26; en.stun = Math.max(en.stun || 0, 1.6);
        jp4Fx.push({ type: "mark_boom", x: en.x, y: en.y, r: 88, life: 0.32, maxLife: 0.32 });
        if(typeof damageEnemy === "function") damageEnemy(en, Math.round(dmg * 1.45), true, inTs ? 0 : 280, p ? p.angle : 0);
        if(typeof addFloater === "function") addFloater(en.x, en.y - 42, "WATCH-SHATTER COUNTER!!", "#fde047");
      }
      if(s.jp4ZRank && p && (p.barrageTimer || 0) > 0 && (jp4Kneel.has(en) || inTs)){
        jp4BarHits++;
        if(jp4BarHits % 5 === 0){ jp4Fx.push({ type: "mach", x: en.x, y: en.y, ang: p.angle, r: 75, life: 0.24, maxLife: 0.24 }); (state.enemies || new Array()).forEach(oe => { if(oe && oe.hp > 0 && Math.hypot(oe.x - en.x, oe.y - en.y) <= 75 && typeof damageEnemy === "function") damageEnemy(oe, Math.round(dmg * 0.28 * s.jp4ZRank), false, inTs ? 0 : 90, p.angle); }); }
      }
    } finally { _inJp4Hit = false; }
  };

  window.handleJotaroP4Skill = function(key, sk, p, ang){
    if(!isJotaroP4() || !p) return false;
    if(jp4Act && jp4Act.type === "beat" && jp4Act.phase === 1) return true;
    const s = state.stats || {}, cdr = Math.max(0.35, (1 - (s.cdr || 0)) * (s.cdrMult || 1));
    if(key === "X"){
      const xr = s.jp4XRank || 0; if(p.cds) p.cds.X = Math.max(0.9, ((sk.cd || 5.5) - xr * 0.35) * cdr);
      const dmg = Math.round((((sk.dmg || 62) * 1.15 * (1 + xr * 0.10)) / (1 + xr)) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
      jp4Act = { type: "flick", ang: ang, t: 0, dur: 0.34, fired: false, dmg: dmg }; window._jp4PoseActive = 0.36; return true;
    }
    if(key === "C"){
      const cr = s.jp4CRank || 0;
      if(s.jp4ReflexUq && jp4Chop && jp4Chop.en && jp4Chop.en.hp > 0){
        const ce = jp4Chop.en, ba = Math.atan2(p.y - ce.y, p.x - ce.x); jp4Chop = null;
        if(p.cds) p.cds.C = Math.max(1.6, ((sk.cd || 7.5) - cr * 1.1) * cdr);
        jp4Fx.push({ type: "ts_blink", x: p.x, y: p.y, life: 0.3, maxLife: 0.3 });
        p.x = ce.x - Math.cos(ba) * 40; p.y = ce.y - Math.sin(ba) * 40; p.angle = ba;
        const cdmg = Math.round(((sk.dmg || 68) * 1.55 * (1 + cr * 0.32)) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
        jp4Act = { type: "chop", tgt: ce, hx: ce.x, hy: ce.y, ang: ba, t: 0, dur: 0.56, hit: false, dmg: cdmg }; window._jp4PoseActive = 0.58; return true;
      }
      if(p.cds) p.cds.C = Math.max(1.6, ((sk.cd || 7.5) - cr * 1.1) * cdr);
      let tgt = null, bd = 145;
      (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - p.x, e.y - p.y), df = Math.abs(Math.atan2(Math.sin(Math.atan2(e.y - p.y, e.x - p.x) - ang), Math.cos(Math.atan2(e.y - p.y, e.x - p.x) - ang))); if(d < bd && df <= 1.15){ bd = d; tgt = e; } } });
      const ga = tgt ? Math.atan2(tgt.y - p.y, tgt.x - p.x) : ang; p.angle = ga;
      const dist = tgt ? Math.min(92, Math.max(0, Math.hypot(tgt.x - p.x, tgt.y - p.y) - 42)) : 82; if(tgt) tgt.stun = Math.max(tgt.stun || 0, 0.45);
      const dmg = Math.round(((sk.dmg || 68) * 1.25 * (1 + cr * 0.32)) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
      jp4Act = { type: "gut", tgt: tgt, sx: p.x, sy: p.y, tx: p.x + Math.cos(ga) * dist, ty: p.y + Math.sin(ga) * dist, hx: p.x + Math.cos(ga) * (dist + 42), hy: p.y + Math.sin(ga) * (dist + 42), ang: ga, t: 0, dur: 0.64, hit: false, dmg: dmg };
      window._jp4PoseActive = 0.66; return true;
    }
    if(key === "R"){
      if(!state.debugInfCd){ if(p.ult < 100) return true; p.ult = 0; p.ultCd = Math.max(5, (sk.cd || 24) * cdr); if(p.cds) p.cds.R = p.ultCd; } else { p.ult = 100; }
      const baseD = Math.round(((sk.dmg || 85) * 1.2) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (s.ultMult || 1));
      jp4Act = { type: "beat", phase: 0, x: p.x + Math.cos(ang) * 24, y: p.y + Math.sin(ang) * 24, vx: Math.cos(ang) * 720, vy: Math.sin(ang) * 720, ang: ang, life: 0.22, bt: 0, lift: 0, stageHit: 0, hookCnt: 0, grabbed: new Array(), trail: new Array(), orbs: new Array(), dmg: baseD };
      window._jp4PoseActive = 0.75; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash"); return true;
    }
    return false;
  };

  window.stepJotaroP4 = function(dt){
    const p = state.player, s = (state && state.stats) ? state.stats : {}, tsFrozen = !!(state && (state.timeStopTimer > 0 || state.timeStop > 0));
    if(window._jp4PoseActive > 0) window._jp4PoseActive = Math.max(0, window._jp4PoseActive - dt);
    if(p && p._jp4Anim){ p._jp4Anim.t += dt; if(p._jp4Anim.t >= p._jp4Anim.dur) p._jp4Anim = null; }
    if(jp4Imp){ jp4Imp.t += dt; if(jp4Imp.t >= jp4Imp.dur) jp4Imp = null; }
    for(let si = jp4Sparks.length - 1; si >= 0; si--){ const sp = jp4Sparks[si]; sp.life -= dt; sp.x += sp.vx * dt; sp.y += sp.vy * dt; if(sp.life <= 0) jp4Sparks.splice(si, 1); }
    if(tsFrozen){ for(const [en, cur] of jp4TsKb.entries()){ if(en && en.hp > 0){ en.x = cur.x; en.y = cur.y; en.kbVx = 0; en.kbVy = 0; en.vx = 0; en.vy = 0; } } }
    if(jp4WasTs && !tsFrozen){
      if(p) p._jp4Anim = { type: "resume", t: 0, dur: 0.56 };
      for(const [en, cur] of jp4TsKb.entries()){ if(en && en.hp > 0 && cur.force > 0){ en.kbVx = Math.cos(cur.ang) * cur.force; en.kbVy = Math.sin(cur.ang) * cur.force; } }
      jp4TsKb.clear();
    }
    jp4WasTs = tsFrozen;
    if(p && (p.dashTimer || 0) > 0){
      if(s.jp4HuntUq && (p.standExtend || 0) > 0.12 && !p._jp4ShellDash){ p._jp4ShellDash = true; jp4Shells.push({ sx: p.x, sy: p.y, tx: p.x + Math.cos(p.angle) * 135, ty: p.y + Math.sin(p.angle) * 135, x: p.x, y: p.y, t: 0, life: 5.5 }); if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "BRASS CASING FLICKED!", "#fde047"); }
      if(s.jp4ReflexUq && jp4ParryCd <= 0){
        let att = null;
        if(state.projectiles) state.projectiles.forEach(pr => { if(!att && pr && !pr.fromPlayer && Math.hypot(pr.x - p.x, pr.y - p.y) <= 64){ pr.fromPlayer = true; pr.vx = -pr.vx * 1.4; pr.vy = -pr.vy * 1.4; att = { x: p.x + pr.vx * 0.15, y: p.y + pr.vy * 0.15 }; } });
        if(!att) (state.enemies || new Array()).forEach(e => { if(!att && e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= 64) att = e; });
        if(att){ jp4ParryCd = 6.0; jp4CounterM1 = 4.0; state.timeStopTimer = Math.max(state.timeStopTimer || 0, 0.65); p.invuln = Math.max(p.invuln || 0, 0.8); jp4Fx.push({ type: "ts_blink", x: p.x, y: p.y, life: 0.35, maxLife: 0.35 }); if(att.hp){ const ba = Math.atan2(att.y - p.y, att.x - p.x); p.x = att.x + Math.cos(ba) * 40; p.y = att.y + Math.sin(ba) * 40; p.angle = ba + 3.1416; } if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "0.5s REFLEX PARRY!!", "#38bdf8"); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("timestop"); }
      }
    } else if(p) p._jp4ShellDash = false;
    if(jp4ParryCd > 0) jp4ParryCd = Math.max(0, jp4ParryCd - dt);
    if(jp4CounterM1 > 0) jp4CounterM1 = Math.max(0, jp4CounterM1 - dt);
    if(jp4Chop){ jp4Chop.t -= dt; if(jp4Chop.t <= 0 || !jp4Chop.en || jp4Chop.en.hp <= 0){ if(p && p.cds && p.cds.C < 1.0) p.cds.C = 3.5; jp4Chop = null; } }
    if(s.jp4VRank && p && p.cds && p.cds.V > 0 && !p._jp4VCdScaled && tsFrozen){ p._jp4VCdScaled = true; p.cds.V *= Math.max(0.5, 1 - s.jp4VRank * 0.12); }
    if(!tsFrozen && p) p._jp4VCdScaled = false;
    if(s.jp4HuntUq){ if(jp4Mark && (!jp4Mark.en || jp4Mark.en.hp <= 0 || (jp4Mark.t -= dt) <= 0)) jp4Mark = null; if(!jp4Mark){ jp4MarkCd -= dt; if(jp4MarkCd <= 0){ jp4MarkCd = 3.5; let best = null, bh = 0; (state.enemies || new Array()).forEach(e => { if(e && e.hp > bh){ bh = e.hp; best = e; } }); if(best) jp4Mark = { en: best, t: 6.0 }; } } }
    for(let si = jp4Shells.length - 1; si >= 0; si--){ const shl = jp4Shells[si]; shl.t += dt; shl.life -= dt; const u = Math.min(1, shl.t / 0.22); shl.x = shl.sx + (shl.tx - shl.sx) * (1 - (1 - u) * (1 - u)); shl.y = shl.sy + (shl.ty - shl.sy) * (1 - (1 - u) * (1 - u)); if(shl.life <= 0) jp4Shells.splice(si, 1); }
    for(let ri = jp4Rails.length - 1; ri >= 0; ri--){ jp4Rails[ri].life -= dt; if(jp4Rails[ri].life <= 0) jp4Rails.splice(ri, 1); }
    for(const [en, tm] of jp4Kneel.entries()){ if(!en || en.hp <= 0 || tm - dt <= 0) jp4Kneel.delete(en); else jp4Kneel.set(en, tm - dt); }
    stepJp4ShotsAndAct(p, s, tsFrozen, dt);
  };

  function stepJp4ShotsAndAct(p, s, tsFrozen, dt){
    for(let i = jp4Shots.length - 1; i >= 0; i--){
      const sh = jp4Shots[i];
      if(tsFrozen){ if(sh.tsMove > 0){ const st = Math.min(dt, sh.tsMove); sh.tsMove -= st; sh.x += sh.vx * st; sh.y += sh.vy * st; } sh.suspended = true; continue; }
      sh.suspended = false; sh.life -= dt; sh.maxT = (sh.maxT || 8.0) - dt; sh.x += sh.vx * dt; sh.y += sh.vy * dt;
      (state.enemies || new Array()).forEach(e => {
        if(e && e.hp > 0 && !sh.hitSet.has(e) && Math.hypot(e.x - sh.x, e.y - sh.y) <= (e.r || 18) + 18){
          const rm = (sh.everHit && sh.everHit.has(e)) ? 0.35 : 1.0; sh.hitSet.add(e); if(sh.everHit) sh.everHit.add(e); shatterJp4Mark(e, sh.dmg, p);
          if(typeof damageEnemy === "function") damageEnemy(e, Math.max(4, Math.round(sh.dmg * rm * kneelMult(e))), rm === 1.0, 240, sh.ang);
          jp4Fx.push({ type: "mach", x: e.x, y: e.y, ang: sh.ang, r: 26, life: 0.2, maxLife: 0.2 }); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_hit");
        }
      });
      for(let si = jp4Shells.length - 1; si >= 0; si--){ const shl = jp4Shells[si]; if(Math.hypot(sh.x - shl.x, sh.y - shl.y) <= 38){ jp4Shells.splice(si, 1); sh.bounces = 0; sh.life = 0; const pts = new Array({ x: shl.x, y: shl.y }); let cx0 = shl.x, cy0 = shl.y; const used = new Set(); for(let k = 0; k < 5; k++){ let ne = null, nd = 520; (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0 && !used.has(e)){ const d = Math.hypot(e.x - cx0, e.y - cy0); if(d < nd){ nd = d; ne = e; } } }); if(!ne) break; used.add(ne); pts.push({ x: ne.x, y: ne.y }); shatterJp4Mark(ne, sh.dmg, p); if(typeof damageEnemy === "function") damageEnemy(ne, Math.round(sh.dmg * 1.45 * kneelMult(ne)), true, 180, Math.atan2(ne.y - cy0, ne.x - cx0)); cx0 = ne.x; cy0 = ne.y; } jp4Rails.push({ pts: pts, life: 0.36, maxLife: 0.36 }); state.shake = 22; if(typeof addFloater === "function") addFloater(shl.x, shl.y - 30, "RICOCHET RAIL-SHOT!!", "#fde047"); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam"); break; } }
      const cw = (typeof canvas !== "undefined" && canvas) ? canvas.width : 1366, ch = (typeof canvas !== "undefined" && canvas) ? canvas.height : 768;
      if(sh.bounces > 0 && (sh.x <= 54 || sh.x >= cw - 54 || sh.y <= 114 || sh.y >= ch - 110)){ sh.bounces--; sh.hitSet.clear(); sh.x = Math.max(56, Math.min(cw - 56, sh.x)); sh.y = Math.max(116, Math.min(ch - 112, sh.y)); let ne = null, nd = 2200; (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - sh.x, e.y - sh.y); if(d < nd){ nd = d; ne = e; } } }); if(ne) sh.ang = Math.atan2(ne.y - sh.y, ne.x - sh.x); else { if(sh.x <= 56 || sh.x >= cw - 56) sh.vx = -sh.vx; if(sh.y <= 116 || sh.y >= ch - 112) sh.vy = -sh.vy; sh.ang = Math.atan2(sh.vy, sh.vx); } const sp0 = Math.hypot(sh.vx, sh.vy); sh.vx = Math.cos(sh.ang) * sp0; sh.vy = Math.sin(sh.ang) * sp0; sh.life = 1.65; jp4Fx.push({ type: "mach", x: sh.x, y: sh.y, ang: sh.ang, r: 28, life: 0.22, maxLife: 0.22 }); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_hit"); }
      if(sh.maxT <= 0 || (sh.bounces <= 0 && (sh.life <= 0 || sh.hitSet.size >= (4 + ((s.jp4XRank || 0) * 2))))) jp4Shots.splice(i, 1);
    }
    for(let i = jp4Fx.length - 1; i >= 0; i--){ jp4Fx[i].life -= dt; if(jp4Fx[i].life <= 0) jp4Fx.splice(i, 1); }
    if(!jp4Act || !p) return;
    if(jp4Act.type === "flick"){
      jp4Act.t += dt; window._jp4PoseActive = 0.1;
      if(!jp4Act.fired && jp4Act.t >= 0.11){
        jp4Act.fired = true; const a = jp4Act.ang, xr0 = s.jp4XRank || 0, cnt = 1 + xr0;
        for(let bi = 0; bi < cnt; bi++){ const fa = a + (bi - (cnt - 1) * 0.5) * 0.13; jp4Shots.push({ x: p.x + Math.cos(fa) * 32, y: p.y + Math.sin(fa) * 32, vx: Math.cos(fa) * 1150, vy: Math.sin(fa) * 1150, ang: fa, tsMove: 0.032, life: 1.65, maxT: 8.0, dmg: jp4Act.dmg, bounces: xr0, hitSet: new Set(), everHit: new Set() }); }
        for(let m = 1; m <= 3; m++) jp4Fx.push({ type: "mach", x: p.x + Math.cos(a) * (m * 28), y: p.y + Math.sin(a) * (m * 28), ang: a, r: 26, life: 0.22, maxLife: 0.22 });
        if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "STEEL BEARING FLICK!", "#38bdf8"); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash");
      }
      if(jp4Act.t >= jp4Act.dur) jp4Act = null;
    } else if(jp4Act.type === "gut"){
      jp4Act.t += dt; window._jp4PoseActive = 0.1; const lu = Math.min(1, jp4Act.t / 0.22), le = 1 - (1 - lu) * (1 - lu); p.x = jp4Act.sx + (jp4Act.tx - jp4Act.sx) * le; p.y = jp4Act.sy + (jp4Act.ty - jp4Act.sy) * le; jp4Act.hx = (jp4Act.tgt && jp4Act.tgt.hp > 0) ? jp4Act.tgt.x : (p.x + Math.cos(jp4Act.ang) * 42); jp4Act.hy = (jp4Act.tgt && jp4Act.tgt.hp > 0) ? jp4Act.tgt.y : (p.y + Math.sin(jp4Act.ang) * 42);
      if(!jp4Act.hit && jp4Act.t >= 0.24){ jp4Act.hit = true; state.shake = 30; playJp4BoneCrunch(); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "jotaro"); if(jp4Act.tgt && jp4Act.tgt.hp > 0){ jp4Act.tgt.x += Math.cos(jp4Act.ang) * 14; jp4Act.tgt.y += Math.sin(jp4Act.ang) * 14; jp4Act.hx = jp4Act.tgt.x; jp4Act.hy = jp4Act.tgt.y; } for(let s0 = 0; s0 < 14; s0++){ const sa = jp4Act.ang + (Math.random() - 0.5) * 0.85, ss = 240 + Math.random() * 340; jp4Sparks.push({ x: jp4Act.hx, y: jp4Act.hy, vx: Math.cos(sa) * ss, vy: Math.sin(sa) * ss, life: 0.28, maxLife: 0.28, col: s0 % 2 === 0 ? "#fde047" : "#38bdf8" }); } (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - jp4Act.hx, e.y - jp4Act.hy) <= (e.r || 18) + 54){ const kDur = 2.5 + ((s.jp4CRank || 0) * 0.55); e.stun = Math.max(e.stun || 0, kDur); e.vx = 0; e.vy = 0; jp4Kneel.set(e, kDur); shatterJp4Mark(e, jp4Act.dmg, p); if(s.jp4ReflexUq && !jp4Chop){ jp4Chop = { en: e, t: 1.65 }; if(p.cds) p.cds.C = 0.15; } if(typeof damageEnemy === "function") damageEnemy(e, jp4Act.dmg, true, tsFrozen ? 0 : 50, jp4Act.ang); } }); jp4Fx.push({ type: "gut_arc", x: jp4Act.hx, y: jp4Act.hy, ang: jp4Act.ang, life: 0.32, maxLife: 0.32 }); if(typeof addFloater === "function") addFloater(jp4Act.hx, jp4Act.hy - 38, "GAKK!! KNEELING STUN!", "#c084fc"); }
      if(jp4Act.t >= jp4Act.dur) jp4Act = null;
    } else if(jp4Act.type === "chop"){
      jp4Act.t += dt; window._jp4PoseActive = 0.1; if(jp4Act.tgt && jp4Act.tgt.hp > 0){ jp4Act.hx = jp4Act.tgt.x; jp4Act.hy = jp4Act.tgt.y; }
      if(!jp4Act.hit && jp4Act.t >= 0.20){ jp4Act.hit = true; playJp4BoneCrunch(); state.shake = 28; (state.enemies || new Array()).forEach(oe => { if(oe && oe.hp > 0 && Math.hypot(oe.x - jp4Act.hx, oe.y - jp4Act.hy) <= 110 && typeof damageEnemy === "function") damageEnemy(oe, oe === jp4Act.tgt ? jp4Act.dmg : Math.round(jp4Act.dmg * 0.55), true, tsFrozen ? 0 : 320, jp4Act.ang); }); jp4Fx.push({ type: "chop_slash", x: jp4Act.hx, y: jp4Act.hy, ang: jp4Act.ang, r: 110, life: 0.36, maxLife: 0.36 }); if(typeof addFloater === "function") addFloater(jp4Act.hx, jp4Act.hy - 44, "TIME-SKIP NECK CHOP!!", "#c084fc"); }
      if(jp4Act.t >= jp4Act.dur) jp4Act = null;
    } else if(jp4Act.type === "beat") stepJp4Beat(jp4Act, p, dt);
  }

  function stepJp4Beat(f, p, dt){
    window._jp4PoseActive = 0.12;
    if(f.phase === 0){
      f.trail.push({ x: f.x, y: f.y }); if(f.trail.length > 7) f.trail.shift();
      f.x += f.vx * dt; f.y += f.vy * dt; p.x += f.vx * 0.75 * dt; p.y += f.vy * 0.75 * dt; f.life -= dt;
      (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && !f.grabbed.includes(en) && Math.hypot(en.x - f.x, en.y - f.y) <= 76){ f.grabbed.push(en); en.stun = 4.6; } });
      if(f.grabbed.length > 0){ f.cx = f.grabbed[0].x; f.cy = f.grabbed[0].y; f.phase = 1; f.life = 4.40; state.shake = 14; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "jotaro"); } else if(f.life <= 0) jp4Act = null;
      return;
    }
    f.life -= dt; const bt = 4.40 - f.life; f.bt = bt; p.invuln = Math.max(p.invuln || 0, 0.25); p.vx = 0; p.vy = 0;
    const pxT = f.cx - Math.cos(f.ang) * 68, pyT = f.cy - Math.sin(f.ang) * 68; p.x += (pxT - p.x) * Math.min(1, dt * 14); p.y += (pyT - p.y) * Math.min(1, dt * 14); p.angle = bt >= 3.92 ? (f.ang + 3.1416) : f.ang;
    let lift = (bt >= 1.45 && bt < 2.05) ? (-48 * Math.min(1, (bt - 1.45) / 0.32)) : ((bt >= 2.05 && bt < 3.92) ? -48 : (bt >= 3.92 ? (-48 * Math.max(0, (4.18 - bt) / 0.26)) : 0)); f.lift = lift;
    f.grabbed.forEach(en => { if(en && en.hp > 0){ en.x = f.cx; en.y = f.cy + lift; en.stun = 0.6; en.vx = 0; en.vy = 0; } });
    const hitG = (m, cr, kb) => f.grabbed.forEach(en => { if(en && en.hp > 0 && typeof damageEnemy === "function") damageEnemy(en, Math.round(f.dmg * m), cr, kb, f.ang); });
    if(bt >= 0.48 && f.stageHit < 1){ f.stageHit = 1; state.shake = 24; jp4Imp = { x: f.cx, y: f.cy, t: 0, dur: 0.065, col: "#38bdf8" }; hitG(1.15, true, 0); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "jotaro"); }
    if(bt >= 1.46 && f.stageHit < 2){ f.stageHit = 2; state.shake = 26; jp4Imp = { x: f.cx, y: f.cy - 20, t: 0, dur: 0.065, col: "#fde047" }; hitG(1.25, true, 0); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "jotaro"); }
    if(bt >= 2.05 && bt < 3.35){ const th = Math.min(20, Math.floor((bt - 2.05) / 0.065) + 1); while(f.hookCnt < th){ f.hookCnt++; state.shake = 9; hitG(0.14, f.hookCnt % 4 === 0, 0); if(f.hookCnt % 5 === 1 && f.orbs.length < 4) f.orbs.push({ a: (f.orbs.length / 4) * 6.283 + 0.78 }); if(state.effects){ const sd = f.hookCnt % 2 === 0 ? 1 : -1, pp = f.ang + 1.5708; state.effects.push({ type: "barrage_hit", charId: "jotaro", x: f.cx + Math.cos(pp) * sd * 14, y: f.cy + lift + Math.sin(pp) * sd * 14, angle: f.ang, heavy: false, color: sd > 0 ? "#38bdf8" : "#c084fc", life: 0.15, maxLife: 0.15 }); } if(f.hookCnt % 4 === 1 && typeof addFloater === "function") addFloater(f.cx + (Math.random() - 0.5) * 32, f.cy + lift - 26, "ORA!", "#38bdf8"); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("barrage", "jotaro"); } }
    if(bt >= 3.94 && f.stageHit < 3){ f.stageHit = 3; state.shake = 40; jp4Imp = { x: f.cx, y: f.cy, t: 0, dur: 0.13, col: "#fde047", isFin: true }; f.orbs.length = 0; hitG(2.35, true, 560); jp4Fx.push({ type: "dunk_burst", x: f.cx, y: f.cy, r: 155, life: 0.48, maxLife: 0.48 }); if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "YARE YARE DAZE...", "#fde047"); if(typeof HFTFAudio !== "undefined"){ HFTFAudio.playSFX("m1_heavy", "jotaro"); HFTFAudio.playSFX("timestop"); } }
    if(f.life <= 0){ f.grabbed.forEach(en => { if(en && en.hp > 0){ en.y = f.cy; jp4Kneel.set(en, 1.6); } }); jp4Act = null; }
  }

  window.drawJotaroP4VFX = function(ctx){
    const now = performance.now() * 0.008, p = state.player, pls = Math.sin(performance.now() * 0.045);
    jp4Shells.forEach(shl => { ctx.save(); ctx.translate(shl.x, shl.y); ctx.strokeStyle = "rgba(253,224,71,0.75)"; ctx.lineWidth = 2; ctx.setLineDash(new Array(5, 4)); ctx.beginPath(); ctx.arc(0, 0, 22 + Math.sin(now * 3) * 2, now, now + 6.283); ctx.stroke(); ctx.setLineDash(new Array()); ctx.rotate(now * 2.8); ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-7, -3.5, 14, 7, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fef08a"; ctx.fillRect(-5, -1.8, 10, 2); ctx.restore(); });
    jp4Rails.forEach(rl => { if(!rl.pts || rl.pts.length < 2) return; const ra = rl.life / rl.maxLife; ctx.save(); ctx.globalCompositeOperation = "lighter"; new Array(new Array(9 * ra, "#38bdf8"), new Array(4.5 * ra, "#fde047"), new Array(2 * ra, "#ffffff")).forEach(([lw, col]) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); rl.pts.forEach((pt, idx) => { if(idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); }); ctx.stroke(); }); rl.pts.forEach(pt => { ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(pt.x, pt.y, 7 * ra, 0, 6.283); ctx.fill(); }); ctx.restore(); });
    if(jp4Mark && jp4Mark.en && jp4Mark.en.hp > 0){ const me = jp4Mark.en, mr = (me.r || 18) + 14; ctx.save(); ctx.translate(me.x, me.y); ctx.rotate(now * 0.45); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, 0, mr, 0, 6.283); ctx.stroke(); for(let q = 0; q < 4; q++){ const qa = q * 1.5708; ctx.beginPath(); ctx.moveTo(Math.cos(qa) * (mr - 6), Math.sin(qa) * (mr - 6)); ctx.lineTo(Math.cos(qa) * (mr + 7), Math.sin(qa) * (mr + 7)); ctx.stroke(); } ctx.restore(); }
    if(jp4Chop && jp4Chop.en && jp4Chop.en.hp > 0){ ctx.save(); ctx.fillStyle = "#c084fc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.8; ctx.font = "italic 900 11px sans-serif"; ctx.textAlign = "center"; ctx.strokeText("[C] NECK CHOP!", jp4Chop.en.x, jp4Chop.en.y - (jp4Chop.en.r || 18) - 30); ctx.fillText("[C] NECK CHOP!", jp4Chop.en.x, jp4Chop.en.y - (jp4Chop.en.r || 18) - 30); ctx.restore(); }
    if(jp4CounterM1 > 0 && p){ ctx.save(); ctx.translate(p.x, p.y); ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, 0, 30 + Math.sin(now * 4) * 3, 0, 6.283); ctx.stroke(); ctx.restore(); }
    for(const [en] of jp4Kneel.entries()){ if(!en || en.hp <= 0) continue; ctx.save(); ctx.translate(en.x, en.y); ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2.4; ctx.setLineDash(new Array(5, 4)); ctx.beginPath(); ctx.ellipse(0, 6, (en.r || 18) + 12, ((en.r || 18) + 12) * 0.55, 0, 0, 6.283); ctx.stroke(); ctx.setLineDash(new Array()); ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.6; ctx.font = "italic 900 11px sans-serif"; ctx.textAlign = "center"; ctx.strokeText("KNEELING STUN", 0, -(en.r || 18) - 16); ctx.fillText("KNEELING STUN", 0, -(en.r || 18) - 16); ctx.restore(); }
    jp4Shots.forEach(sh => { if(sh.suspended){ ctx.save(); ctx.translate(sh.x, sh.y); const bg = ctx.createRadialGradient(-2.4, -2.4, 0.8, 0, 0, 7.2); bg.addColorStop(0, "#ffffff"); bg.addColorStop(0.4, "#e2e8f0"); bg.addColorStop(0.78, "#64748b"); bg.addColorStop(1, "#1e293b"); ctx.fillStyle = bg; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, 0, 7.0, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(-2.2, -2.2, 2.0, 0, 6.283); ctx.fill(); ctx.restore(); } else if(typeof drawSteelBearingProjectile === "function") drawSteelBearingProjectile(ctx, sh.x, sh.y, sh.ang, 1.05, false, "#38bdf8"); });
jp4Fx.forEach(fx => { const u = 1 - (fx.life / fx.maxLife), a = fx.life / fx.maxLife; ctx.save(); ctx.translate(fx.x, fx.y); if(fx.type === "chop_slash"){ ctx.rotate(fx.ang); ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 9 * a; ctx.beginPath(); ctx.arc(-4, 0, 42 + u * 24, -1.25, 1.05); ctx.stroke(); ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.6 * a; ctx.beginPath(); ctx.arc(-4, 0, 42 + u * 24, -1.1, 0.9); ctx.stroke(); ctx.globalCompositeOperation = "source-over"; ctx.strokeStyle = "rgba(56,189,248," + a.toFixed(2) + ")"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(0, 0, 24 + u * fx.r, 0, 6.283); ctx.stroke(); } else if(fx.type === "mark_boom"){ ctx.strokeStyle = "rgba(56,189,248," + a.toFixed(2) + ")"; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(0, 0, 20 + u * fx.r, 0, 6.283); ctx.stroke(); } else if(fx.type === "ts_blink"){ ctx.strokeStyle = "rgba(250,204,21," + a.toFixed(2) + ")"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 18 + u * 26, 0, 6.283); ctx.stroke(); } else if(fx.type === "mach"){ ctx.rotate(fx.ang); ctx.strokeStyle = "rgba(56,189,248," + a.toFixed(2) + ")"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.ellipse(0, 0, 10 + u * 18, 22 + u * 24, 0, 0, 6.283); ctx.stroke(); } else if(fx.type === "gut_arc"){ ctx.rotate(fx.ang); ctx.globalCompositeOperation = "lighter"; const cg = ctx.createLinearGradient(0, 0, 115 + u * 65, 0); cg.addColorStop(0, "rgba(192,132,252," + (0.75 * a).toFixed(2) + ")"); cg.addColorStop(1, "rgba(56,189,248,0)"); ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(4, -10); ctx.lineTo(115 + u * 65, -42 - u * 26); ctx.lineTo(115 + u * 65, 42 + u * 26); ctx.lineTo(4, 10); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 7 * a; ctx.beginPath(); ctx.arc(-6, 0, 38 + u * 32, -0.95, 0.95); ctx.stroke(); ctx.rotate(-fx.ang); ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 3.4; ctx.font = "italic 900 18px sans-serif"; ctx.textAlign = "center"; ctx.strokeText("GAKK!!", 0, -30 - u * 18); ctx.fillText("GAKK!!", 0, -30 - u * 18); } else if(fx.type === "dunk_burst"){ const br = fx.r * (0.25 + u * 0.85); ctx.globalCompositeOperation = "lighter"; new Array(new Array(br * 0.9, "#581c87"), new Array(br * 0.62, "#38bdf8"), new Array(br * 0.34, "#ffffff")).forEach((ly, li) => { ctx.fillStyle = ly[1]; ctx.beginPath(); for(let pt = 0; pt < 20; pt++){ const sa = pt * 0.31416 + li * 0.2, jg = pt % 2 === 0 ? 1.08 : 0.45; if(pt === 0) ctx.moveTo(Math.cos(sa) * ly[0] * jg, Math.sin(sa) * ly[0] * jg); else ctx.lineTo(Math.cos(sa) * ly[0] * jg, Math.sin(sa) * ly[0] * jg); } ctx.closePath(); ctx.fill(); }); } ctx.restore(); });
jp4Sparks.forEach(sp => { ctx.save(); ctx.strokeStyle = sp.col; ctx.globalAlpha = sp.life / sp.maxLife; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(sp.x, sp.y); ctx.lineTo(sp.x - sp.vx * 0.045, sp.y - sp.vy * 0.045); ctx.stroke(); ctx.restore(); });
if(jp4Imp && !jp4Imp.isFin){ const iu = jp4Imp.t / jp4Imp.dur, inv = iu < 0.48; ctx.save(); ctx.translate(jp4Imp.x, jp4Imp.y); ctx.fillStyle = inv ? "rgba(9,13,22,0.72)" : "rgba(255,255,255,0.42)"; ctx.fillRect(-1600, -1200, 3200, 2400); for(let k = 0; k < 18; k++){ const ka = (k / 18) * 6.283; ctx.strokeStyle = inv ? "#ffffff" : jp4Imp.col; ctx.lineWidth = k % 2 === 0 ? 4.2 : 2.2; ctx.beginPath(); ctx.moveTo(Math.cos(ka) * 30, Math.sin(ka) * 30); ctx.lineTo(Math.cos(ka) * 280, Math.sin(ka) * 280); ctx.stroke(); } ctx.restore(); }
if(!jp4Act || !p || typeof drawStarPlatinumStand !== "function") return;
if(jp4Act.type === "flick"){ const isC = jp4Act.t < 0.11, w = isC ? (jp4Act.t / 0.11) : Math.min(1, (jp4Act.t - 0.11) / 0.08); window._spBeatPose = isC ? { lExt: 18, lRot: 0.12, rExt: -8 * w, rRot: 0.35 * w, tRot: 0.2 * w } : { lExt: 14, lRot: 0.18, rExt: 26 * w, rRot: -0.1, tRot: -0.18 }; drawStarPlatinumStand(ctx, p.x + Math.cos(jp4Act.ang) * 22, p.y + Math.sin(jp4Act.ang) * 22, jp4Act.ang, false, 0.5, pls, 1.12); window._spBeatPose = null; }
else if(jp4Act.type === "gut"){ const isW = jp4Act.t < 0.24, w = isW ? (jp4Act.t / 0.24) : Math.min(1, (jp4Act.t - 0.24) / 0.10), dist = isW ? (-34 - w * 6) : (-40 + w * 18); window._spBeatPose = isW ? { lExt: 16, lRot: 0.2, rExt: -12 * w, rRot: 0.72 * w, tRot: 0.4 * w } : { lExt: -6, lRot: -0.35, rExt: 32 * w, rRot: -0.24, tRot: -0.32 }; drawStarPlatinumStand(ctx, jp4Act.hx + Math.cos(jp4Act.ang) * dist, jp4Act.hy + Math.sin(jp4Act.ang) * dist, jp4Act.ang, false, 0.5, pls, 1.22); window._spBeatPose = null; }
else if(jp4Act.type === "chop"){ const isW = jp4Act.t < 0.20, w = isW ? (jp4Act.t / 0.20) : Math.min(1, (jp4Act.t - 0.20) / 0.11), dist = isW ? (-34 - w * 5) : (-39 + w * 15); window._spBeatPose = isW ? { lExt: -6, lRot: -0.45, rExt: 14 * w, rRot: 1.08 * w, tRot: 0.48 * w } : { lExt: -8, lRot: -0.5, rExt: 14 + 18 * w, rRot: 1.08 - 1.68 * w, tRot: 0.48 - 0.88 * w }; drawStarPlatinumStand(ctx, jp4Act.hx + Math.cos(jp4Act.ang) * dist, jp4Act.hy + Math.sin(jp4Act.ang) * dist, jp4Act.ang, false, 0.5, pls, 1.24); window._spBeatPose = null; }
else if(jp4Act.type === "beat"){
const f = jp4Act;
if(f.phase === 0){ f.trail.forEach((pt, idx) => { const tf = (idx + 1) / f.trail.length; ctx.fillStyle = idx % 2 === 0 ? ("rgba(56,189,248," + (tf * 0.45).toFixed(2) + ")") : ("rgba(192,132,252," + (tf * 0.45).toFixed(2) + ")"); ctx.beginPath(); ctx.arc(pt.x, pt.y, 18 * tf, 0, 6.283); ctx.fill(); }); drawStarPlatinumStand(ctx, f.x, f.y, f.ang, false, 0.6, pls, 1.15); return; }
const bt = f.bt || 0, lift = f.lift || 0; ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(f.cx, f.cy + 12, 26, 10, 0, 0, 6.283); ctx.fill();
f.orbs.forEach(ob => { if(typeof drawSteelBearingProjectile === "function") drawSteelBearingProjectile(ctx, f.cx + Math.cos(ob.a) * 64, f.cy + lift + Math.sin(ob.a) * 64, ob.a + 3.1416, 1.0, false, "#fde047"); });
let sx = f.cx, sy = f.cy + lift, sRot = f.ang || 0, cap = "", pose = { lExt: 4, rExt: 4, lRot: 0, rRot: 0, tRot: 0 };
if(bt < 1.05){ const isW = bt < 0.46, w = isW ? (bt / 0.46) : Math.min(1, (bt - 0.46) / 0.12), dist = isW ? (-34 - w * 6) : (-40 + w * 18); cap = isW ? "STAR PLATINUM... LOCKING TARGET!" : "1ST BLOW - HEAVY GUT CRUSH!!"; sx = f.cx + Math.cos(sRot) * dist; sy = f.cy + Math.sin(sRot) * dist; pose = isW ? { lExt: 18, lRot: 0.18, rExt: -11 * w, rRot: 0.65 * w, tRot: 0.35 * w } : { lExt: -6, lRot: -0.35, rExt: 32 * w, rRot: -0.22, tRot: -0.28 }; }
else if(bt < 2.05){ const isW = bt < 1.46, w = isW ? ((bt - 1.05) / 0.41) : Math.min(1, (bt - 1.46) / 0.14); cap = isW ? "DROPPING LOW..." : "2ND BLOW - RISING CHIN UPPERCUT!!"; sRot = -1.5708; sx = f.cx - 4; sy = isW ? (f.cy + 24 + w * 10) : (f.cy + lift + 22); pose = isW ? { lExt: -10 * w, lRot: -0.7 * w, rExt: -6, rRot: 0.4, tRot: -0.3 * w } : { lExt: 30 * w, lRot: 0.18, rExt: -8, rRot: 0.5, tRot: 0.25 }; }
else if(bt < 3.35){ cap = "STAR PLATINUM: THE WORLD - ORA ORA BARRAGE!!"; sx = f.cx - Math.cos(f.ang) * 36; sy = f.cy + lift - Math.sin(f.ang) * 36; sRot = f.ang; const pSin = Math.sin(performance.now() * 0.065); pose = { lExt: 4 + Math.max(0, pSin) * 20, rExt: 4 + Math.max(0, -pSin) * 20, lRot: 0.05, rRot: -0.05, tRot: pSin * 0.07 }; }
else { const isW = bt < 3.92, w = isW ? ((bt - 3.35) / 0.57) : Math.min(1, (bt - 3.92) / 0.18); cap = isW ? "TIME HAS BEGUN TO MOVE AGAIN..." : "YARE YARE DAZE - OVERHEAD METEOR SLAM!!"; sx = f.cx; sy = f.cy + lift - (isW ? (36 + w * 12) : 26); sRot = 1.5708; pose = isW ? { lExt: -8 * w, lRot: -0.95 * w, rExt: -8 * w, rRot: 0.95 * w, tRot: 0 } : { lExt: 34 * w, lRot: 0.26, rExt: 34 * w, rRot: -0.26, tRot: 0 }; }
window._spBeatPose = pose; drawStarPlatinumStand(ctx, sx, sy, sRot, false, 0.5, Math.sin(performance.now() * 0.055), 1.24); window._spBeatPose = null;
ctx.save(); ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 3.4; ctx.font = "italic 900 14px sans-serif"; ctx.textAlign = "center"; ctx.strokeText(cap, f.cx, f.cy + lift - 58); ctx.fillText(cap, f.cx, f.cy + lift - 58); ctx.restore();
if(jp4Imp && jp4Imp.isFin){ const iu = jp4Imp.t / jp4Imp.dur, inv = iu < 0.52; ctx.save(); ctx.translate(jp4Imp.x, jp4Imp.y); ctx.fillStyle = inv ? "rgba(5,8,15,0.88)" : "rgba(255,255,255,0.68)"; ctx.fillRect(-1800, -1400, 3600, 2800); for(let k = 0; k < 24; k++){ const ka = (k / 24) * 6.283; ctx.strokeStyle = inv ? "#ffffff" : "#090d16"; ctx.lineWidth = k % 2 === 0 ? 5.5 : 2.6; ctx.beginPath(); ctx.moveTo(Math.cos(ka) * 26, Math.sin(ka) * 26); ctx.lineTo(Math.cos(ka) * 380, Math.sin(ka) * 380); ctx.stroke(); } ctx.restore(); }
}
};
})();
