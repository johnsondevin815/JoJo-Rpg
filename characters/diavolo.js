(function(){
  const m = (a, b) => a * b;
  const _dvPlay = { kcrSlashes:new Array(), bloodArcs:new Array(), mirages:new Array(), mirageCd:0, courtPillars:new Array(), courtZone:null, teDmgMult:1, rush:null, chopRings:new Array(), spikeSpears:new Array(), shards:new Array(), timeBolts:new Array(), rushTick:0, natBarrCd:0, tearT:0, rocks:new Array(), bloodDrops:new Array(), bannerTxt:"", bannerT:0, bannerCol:"#fde047", pillarWindup:null };
  function isPointInCourt(pt){ if(!_dvPlay.courtZone || !pt) return false; const poly = _dvPlay.courtZone.poly; let inside = false; for(let i = 0, j = poly.length - 1; i < poly.length; j = i++){ const xi = poly[i].x, yi = poly[i].y, xj = poly[j].x, yj = poly[j].y; if(((yi > pt.y) !== (yj > pt.y)) && (pt.x < (xj - xi) * (pt.y - yi) / ((yj - yi) || 0.001) + xi)) inside = !inside; } return inside || Math.hypot(pt.x - _dvPlay.courtZone.cx, pt.y - _dvPlay.courtZone.cy) <= 170; } window.tryDiavoloOverdriveC = function(){ if(!window.canDiavoloConsumeEpitaph() || typeof state === "undefined" || !state || !state.player || _dvPlay.cHold) return false; snapExitTimeErase(state.player, "TIME RESUMES!!"); _dvPlay.cDown = true; _dvPlay.cHold = { t:0, forceConsume:true, anchored:false, tickT:0, consumed:0, target:null, lockX:0, lockY:0 }; return true; }; window.addEventListener("keydown", e => { if(e && e.code === "KeyC" && !e.repeat && window.tryDiavoloOverdriveC()){ e.preventDefault(); e.stopImmediatePropagation(); } if(e && e.code === "Space" && !e.repeat && isDiavoloSel() && typeof state !== "undefined" && state && state.player && state.stats && state.stats.uq_diav_court && _dvPlay.mirageCd <= 0){ _dvPlay.mirageCd = 2.5; _dvPlay.mirages.push({ x:state.player.x, y:state.player.y, ang:state.player.angle || 0, t:3.2 }); } }, true); window.canDiavoloConsumeEpitaph = function(){ return !!(isDiavoloSel() && typeof state !== "undefined" && state && state.stats && state.stats.uq_diav_epitaph && _dvPlay.epCharges > 0); }; function isKcrActive(){ return !!(isDiavoloSel() && typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved("diavolo")); } function isDiavoloSel(){ return typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "diavolo"; }
  function dealKcHit(en, dmg, stunT, kb, ang){
    if(!en || en.hp <= 0) return;
    if(typeof damageEnemy === "function"){ damageEnemy(en, dmg, false, false); }
    else { en.hp = Math.max(0, en.hp - dmg); }
    if(stunT > 0) en.stun = Math.max(en.stun || 0, stunT);
    if(kb > 0){ en.vx = (en.vx || 0) + m(Math.cos(ang), kb); en.vy = (en.vy || 0) + m(Math.sin(ang), kb); }
  }
  function showKcBanner(txt, col, dur){ _dvPlay.bannerTxt = txt; _dvPlay.bannerCol = col || "#fde047"; _dvPlay.bannerT = dur || 2.4; } function playDeadlyKcSfx(kind){ try{ const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return; if(!window._kcAc) window._kcAc = new AC(); const ac = window._kcAc; if(ac.state === "suspended") ac.resume(); const now = ac.currentTime; const boom = (f1, f2, dur, type, vol) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type || "sawtooth"; o.frequency.setValueAtTime(f1, now); o.frequency.exponentialRampToValueAtTime(Math.max(18, f2), now + dur); g.gain.setValueAtTime(vol || 0.25, now); g.gain.exponentialRampToValueAtTime(0.001, now + dur); o.connect(g); g.connect(ac.destination); o.start(now); o.stop(now + dur); }; const rip = (dur, vol) => { const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate), ch = buf.getChannelData(0); for(let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ch.length * 0.35)); const src = ac.createBufferSource(), g = ac.createGain(); src.buffer = buf; g.gain.setValueAtTime(vol || 0.3, now); g.gain.exponentialRampToValueAtTime(0.001, now + dur); src.connect(g); g.connect(ac.destination); src.start(now); }; if(kind === "fated_charge"){ boom(95, 38, 0.68, "sawtooth", 0.24); boom(380, 1280, 0.68, "sine", 0.16); } else if(kind === "fated_impale"){ boom(150, 26, 0.45, "sawtooth", 0.34); boom(1650, 280, 0.28, "square", 0.18); rip(0.32, 0.32); } else if(kind === "pillar_uproot"){ boom(85, 42, 0.38, "sawtooth", 0.24); rip(0.36, 0.26); } else if(kind === "pillar_throw"){ boom(145, 32, 0.34, "sawtooth", 0.30); rip(0.24, 0.24); } else if(kind === "cancel_r"){ boom(170, 22, 0.62, "sawtooth", 0.38); boom(220, 110, 0.48, "square", 0.16); boom(311, 155, 0.48, "square", 0.16); rip(0.46, 0.38); } }catch(e){} } function spawnKcBloodSpray(x, y, ang, cnt, spd, spread){ for(let i = 0; i < cnt; i++){ const a = ang + m(Math.random() - 0.5, spread || 1.4), sp = m(spd || 280, 0.45 + m(Math.random(), 0.75)); _dvPlay.bloodDrops.push({ x:x, y:y, vx:m(Math.cos(a), sp), vy:m(Math.sin(a), sp) - 45, r:2.2 + m(Math.random(), 2.8), col:i % 3 === 0 ? "#7f1d1d" : (i % 3 === 1 ? "#dc2626" : "#f43f5e"), t:0, maxT:0.38 + m(Math.random(), 0.22) }); } } function spawnKcShards(x, y, ang, cnt, spd, sz){
    for(let i = 0; i < cnt; i++){
      const sa = ang + m(Math.random() - 0.5, 2.3), sp = m(spd, 0.55 + m(Math.random(), 0.75));
      _dvPlay.shards.push({ x:x, y:y, vx:m(Math.cos(sa), sp), vy:m(Math.sin(sa), sp), rot:sa, sz:sz + m(Math.random(), 4), col:i % 3 === 0 ? "#090d16" : (i % 3 === 1 ? "#dc2626" : "#fda4af"), t:0, maxT:0.26 + m(Math.random(), 0.14) });
    }
  }
  function snapExitTimeErase(p, msg){ if(_dvPlay.eraseT <= 0) return; _dvPlay.eraseT = 0; _dvPlay.teOrbs = 0; _dvPlay.tearT = 0.42; _dvPlay.rocks.length = 0; playDeadlyKcSfx("cancel_r"); showKcBanner(msg || "TIME RESUMES!!", "#f43f5e", 1.8); } window.onDiavoloM1Swing = function(p, step, range){
    if(!p || !isDiavoloSel()) return; _dvPlay.m1Step = step || 1; snapExitTimeErase(p, "TIME RESUMES!!");
    const a = p.angle || 0, heavy = (step === 3), px = -Math.sin(a), py = Math.cos(a), side = (step === 2) ? -11 : 11;
    const sx = p.x + m(Math.cos(a), 46) + m(px, side), sy = p.y + m(Math.sin(a), 46) + m(py, side);
    if(isKcrActive()){
      const cx = p.x + m(Math.cos(a), 58), cy = p.y + m(Math.sin(a), 58);
      if(heavy){
        _dvPlay.kcrSlashes.push({ x:cx, y:cy, ang:a + 0.52, rad:36, grow:30, span:1.08, cross:true, t:0, maxT:0.26 });
        _dvPlay.kcrSlashes.push({ x:cx, y:cy, ang:a - 0.52, rad:36, grow:30, span:1.08, cross:true, t:0, maxT:0.26 });
      } else {
        _dvPlay.kcrSlashes.push({ x:sx + m(Math.cos(a), 10), y:sy + m(Math.sin(a), 10), ang:a + (step === 2 ? -0.22 : 0.22), rad:28, grow:20, span:0.95, cross:false, t:0, maxT:0.19 });
      }
      for(let i = 0; i < (heavy ? 8 : 4); i++){
        const sa = a + m(Math.random() - 0.5, 1.3), sp = 160 + m(Math.random(), 170);
        _dvPlay.shards.push({ x:cx, y:cy, vx:m(Math.cos(sa), sp), vy:m(Math.sin(sa), sp), sz:heavy ? 5.6 : 4.0, rot:sa, col:i % 3 === 0 ? "#fde047" : (i % 2 === 0 ? "#e879f9" : "#05010d"), t:0, maxT:0.26 });
      }
      return;
    }
    _dvPlay.spikeSpears.push({ x:sx, y:sy, ang:a, len:(heavy ? 96 : 82), ringR:(heavy ? 17 : 13), heavy:heavy, t:0, maxT:(heavy ? 0.20 : 0.15) });
    if(heavy) _dvPlay.chopRings.push({ x:p.x + m(Math.cos(a), 54), y:p.y + m(Math.sin(a), 54), ang:a, rad:32, grow:28, span:0.95, spikes:7, heavy:true, t:0, maxT:0.24 });
    spawnKcShards(sx + m(Math.cos(a), 64), sy + m(Math.sin(a), 64), a, heavy ? 6 : 3, 210, 4.2);
    if(heavy && typeof state !== "undefined" && state && state.stats && state.stats.uq_diav_court){
      const dm = state.stats.dmgMult || 1;
      _dvPlay.bloodArcs.push({ x:p.x + m(Math.cos(a), 54), y:p.y + m(Math.sin(a), 54), ang:a, dist:0, maxDist:220, spd:760, hitSet:new Set(), dmg:Math.round(m(22, dm)) });
      spawnKcBloodSpray(p.x + m(Math.cos(a), 54), p.y + m(Math.sin(a), 54), a, 12, 290, 1.1);
    }
  };
  Object.assign(_dvPlay, { donut:null, epCharges:0, epAuraT:0, epPrevHp:null, cHold:null, cDown:false, pillars:new Array(), eraseT:0, ghostCd:0, ghosts:new Array(), puddles:new Array(), poseOverride:null, poseT:0, teOrbs:0, fissures:new Array() });
  window.addEventListener("keyup", e => {
    if(e && e.code === "KeyC"){ _dvPlay.cDown = false; if(_dvPlay.cHold && typeof state !== "undefined" && state && state.player) releaseDiavoloC(state.player); }
  });
  function anchorBehindC(p, h){
    if(h.anchored){ p.x = h.lockX; p.y = h.lockY; return; }
    h.anchored = true;
    const ang = p.angle || 0, tx = p.x + m(Math.cos(ang), 230), ty = p.y + m(Math.sin(ang), 230);
    let pick = null, bd = 480;
    (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - tx, e.y - ty); if(d < bd){ bd = d; pick = e; } } });
    if(!pick) (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - p.x, e.y - p.y); if(d < 500) pick = e; } });
    _dvPlay.ghosts.push({ x:p.x, y:p.y, ang:ang, t:0, maxT:0.45 });
    if(pick){
      const ba = Math.atan2(pick.y - p.y, pick.x - p.x);
      p.x = pick.x + m(Math.cos(ba), 78); p.y = pick.y + m(Math.sin(ba), 78);
      p.angle = Math.atan2(pick.y - p.y, pick.x - p.x);
      pick.stun = Math.max(pick.stun || 0, 0.70); h.target = pick;
    } else {
      p.x += m(Math.cos(ang), 190); p.y += m(Math.sin(ang), 190);
    }
    h.lockX = p.x; h.lockY = p.y;
    _dvPlay.poseOverride = "chop_raise"; _dvPlay.poseT = 0.65; p.standExtend = 0.65;
    playDeadlyKcSfx("fated_charge");
  }
  function releaseDiavoloC(p){
    const h = _dvPlay.cHold; _dvPlay.cHold = null;
    if(!h || !p || !isDiavoloSel() || typeof state === "undefined" || !state) return;
    const st = state.stats || {}, infCd = !!state.debugInfCd, cdMult = st.cdMult || 1, dMult = st.dmgMult || 1;
    if(h.forceConsume && h.t < 0.22) return;
    if(!h.forceConsume){
      const cRk = st.diavCRank || 0;
      const cdVal = infCd ? 0.25 : Math.max(2.5, m(10.5 - m(cRk, 1.2), cdMult));
      if(p.cds) p.cds.C = cdVal; if(p.maxCds) p.maxCds.C = cdVal;
      if(h.t < 0.22){
        _dvPlay.epCharges = 3 + (st.diavCRank || 0); _dvPlay.epAuraT = 7.5 + m(st.diavCRank || 0, 1.0); _dvPlay.epPrevHp = p.hp;
        _dvPlay.chopRings.push({ x:p.x, y:p.y, ang:p.angle || 0, rad:32, grow:24, span:3.14, spikes:8, heavy:false, t:0, maxT:0.26 });
        if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "EPITAPH: " + _dvPlay.epCharges + " FORESIGHT DODGES!", "#f472b6");
        return;
      }
    }
    anchorBehindC(p, h);
    const cons = h.consumed || 0, cMult = 1 + m(cons, 0.45);
    _dvPlay.chopPending = { t:0, maxT:0.06, ang:p.angle || 0, dMult:dMult, mult:cMult, charges:cons, target:h.target, lockX:h.lockX, lockY:h.lockY };
    if(cons > 0) showKcBanner("EPITAPH OVERDRIVE (" + cons + "x CHARGES)!!", "#f472b6", 2.0);
    else if(typeof addFloater === "function") addFloater(p.x, p.y - 50, "IT IS OVER!!", "#f43f5e");
  }
  function endDiavoloTimeErase(p){
    if(!_dvPlay.eraseT || !p || typeof state === "undefined" || !state) return;
    _dvPlay.eraseT = 0; _dvPlay.teOrbs = 0; _dvPlay.tearT = 0.50; _dvPlay.rocks.length = 0;
    const dMult = (state.stats && state.stats.dmgMult) || 1;
    let fated = null, bd = 440;
    (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - p.x, e.y - p.y); if(d < bd){ bd = d; fated = e; } } });
    if(fated){
      _dvPlay.ghosts.push({ x:p.x, y:p.y, ang:p.angle || 0, t:0, maxT:0.60 });
      const ba = Math.atan2(fated.y - p.y, fated.x - p.x);
      p.x = fated.x + m(Math.cos(ba), 78); p.y = fated.y + m(Math.sin(ba), 78); p.angle = Math.atan2(fated.y - p.y, fated.x - p.x);
    }
    if(p.cds){ p.cds.X = 0; p.cds.V = 0; }
    _dvPlay.chopPending = { t:0, maxT:0.20, ang:p.angle || 0, dMult:dMult, isCancelR:true };
    _dvPlay.poseOverride = "chop_raise"; _dvPlay.poseT = 0.56; p.standExtend = 0.56;
    playDeadlyKcSfx("cancel_r"); showKcBanner("YOUR FATE WAS SEALED!!", "#f43f5e", 2.4);
  }
  window.handleDiavoloSkill = function(key, sk, p, ang){
    if(!p || !isDiavoloSel() || key === "Z") return false;
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    const infCd = !!state.debugInfCd, cdMult = st.cdMult || 1, dMult = st.dmgMult || 1;
    const pay = (k, cdBase, stamBase) => {
      if(!infCd && p.cds && (p.cds[k] || 0) > 0) return false;
      if(!infCd && (p.stam || 0) < stamBase){ if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "NEED " + stamBase + " STAMINA!", "#ef4444"); return false; }
      if(!infCd && p.stam != null) p.stam = Math.max(0, p.stam - stamBase);
      if(k !== "C"){ const cv = infCd ? 0.25 : m(cdBase, cdMult); if(p.cds) p.cds[k] = cv; if(p.maxCds) p.maxCds[k] = cv; }
      return true;
    };
    if(key === "X"){
      if(!pay("X", Math.max(2.5, 8.5 - m(st.diavXRank || 0, 1.0)), 22)) return true;
      const inCourt = isPointInCourt(p), teBoost = (_dvPlay.eraseT > 0 || inCourt); if(inCourt){ const cEp = (st.uq_diav_epitaph && _dvPlay.epCharges > 0) ? _dvPlay.epCharges : 0; _dvPlay.teDmgMult = 1 + m(cEp, 0.25); }
      if(teBoost){
        playDeadlyKcSfx("fated_charge"); showKcBanner("I ERASED TIME AND LEAPT PAST IT!!", "#fde047", 2.5);
        let lock = null, bd = 380;
        (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - p.x, e.y - p.y); if(d < bd){ bd = d; lock = e; } } });
        if(lock){ const ba = Math.atan2(lock.y - p.y, lock.x - p.x); p.x = lock.x - m(Math.cos(ba), 165); p.y = lock.y - m(Math.sin(ba), 165); p.angle = ba; }
      }
      const da = p.angle || ang;
      const orbCnt = teBoost ? (_dvPlay.teOrbs || 0) : 0; _dvPlay.teOrbs = 0; _dvPlay.donut = { t:0, windT:teBoost ? 0.72 : 0, dashT:teBoost ? 1.15 : 0.34, pinT:teBoost ? 2.15 : 0.98, maxT:teBoost ? 2.35 : 1.05, ang:da, target:null, tickT:0, blasted:false, fated:teBoost, orbs:orbCnt };
      _dvPlay.poseOverride = "donut_coil"; _dvPlay.poseT = teBoost ? 2.35 : 1.05; p.standExtend = 0.65;
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("dash"); }catch(e){} }
      if(!teBoost && typeof addFloater === "function") addFloater(p.x, p.y - 44, "KEKKA DAKE DA...!!", "#ef4444");
      return true;
    }
        if(key === "C"){
      snapExitTimeErase(p, "TIME RESUMES!!");
      if(_dvPlay.cHold) return true;
      const canConsume = !!(st.uq_diav_epitaph && _dvPlay.epCharges > 0);
      if(!canConsume && !pay("C", 10.5, 24)) return true;
      _dvPlay.cDown = true; _dvPlay.cHold = { t:0, forceConsume:canConsume, anchored:false, tickT:0, consumed:0, target:null, lockX:0, lockY:0 };
      return true;
    }
    if(key === "V"){
      snapExitTimeErase(p, "TIME RESUMES!!");
      if(st.uq_diav_court){
        if(!pay("V", 1.8, 12)) return true;
        const vRk = st.diavVRank || 0, sx = p.x + m(Math.cos(ang), 42), sy = p.y + m(Math.sin(ang), 42), maxPush = 165 + m(vRk, 30);
        const ex = sx + m(Math.cos(ang), maxPush), ey = sy + m(Math.sin(ang), maxPush);
        _dvPlay.poseOverride = "slam_down"; _dvPlay.poseT = 0.28; p.standExtend = 0.48;
        playDeadlyKcSfx("pillar_throw");
        _dvPlay.courtPillars.push({ x:sx, y:sy, sx:sx, sy:sy, ex:ex, ey:ey, slideT:0, slideMax:0.42, hitSet:new Set(), t:18.0 });
        _dvPlay.chopRings.push({ x:sx, y:sy, ang:ang, rad:20, grow:28, span:3.14, spikes:6, heavy:false, t:0, maxT:0.22 });
        spawnKcShards(sx, sy, ang, 8, 220, 5.5);
        const pts = _dvPlay.courtPillars, closeEnough = pts.length >= 3 && Math.hypot(ex - pts[0].ex, ey - pts[0].ey) <= 145;
        if(pts.length >= 4 || closeEnough){
          const poly = pts.map(pt => ({ x:pt.ex, y:pt.ey }));
          const cx = poly.reduce((a, b) => a + b.x, 0) / poly.length, cy = poly.reduce((a, b) => a + b.y, 0) / poly.length;
          _dvPlay.courtZone = { poly:poly, cx:cx, cy:cy, t:6.5 + m(vRk, 1.35), kcX:cx, kcY:cy, kcAng:ang, actCd:0.35, nextMove:"donut", pose:"idle", poseT:0 };
          _dvPlay.courtPillars.length = 0; _dvPlay.tearT = 0.36;
          playDeadlyKcSfx("cancel_r"); showKcBanner("THE COURT OF THE CRIMSON KING!!", "#f43f5e", 2.4);
          const fullCd = infCd ? 0.25 : Math.max(2.5, m(11.0 - m(vRk, 1.0), cdMult));
          if(p.cds) p.cds.V = fullCd; if(p.maxCds) p.maxCds.V = fullCd;
        } else {
          if(typeof addFloater === "function") addFloater(sx, sy - 34, "PILLAR " + pts.length + "/4 PUSHED", "#e2e8f0");
        }
        return true;
      }
      if(!pay("V", Math.max(2.5, 9.0 - m(st.diavVRank || 0, 1.0)), 24)) return true;
      _dvPlay.pillarWindup = { t:0, maxT:0.42, ang:ang, dMult:dMult };
      _dvPlay.poseOverride = "slam_raise"; _dvPlay.poseT = 0.68; p.standExtend = 0.65;
      state.shake = Math.max(state.shake || 0, 14); playDeadlyKcSfx("pillar_uproot");
      spawnKcShards(p.x + m(Math.cos(ang), 44), p.y + m(Math.sin(ang), 44), ang, 10, 220, 6.5);
      if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "KING CRIMSON — UPROOT!!", "#e2e8f0");
      return true;
    }
        if(key === "R"){
      if(_dvPlay.eraseT > 0){ endDiavoloTimeErase(p); return true; }
      if(!infCd && (p.ult || 0) < 100){ if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "ULT NOT READY!", "#ef4444"); return true; }
      if(!infCd) p.ult = 0;
      const epUsed = (st.uq_diav_epitaph && _dvPlay.epCharges > 0) ? _dvPlay.epCharges : 0; if(epUsed > 0){ _dvPlay.epCharges = 0; _dvPlay.epAuraT = 0; _dvPlay.teOrbs = epUsed; showKcBanner("EPITAPH SURGE (" + epUsed + "x ORBS — +" + m(epUsed, 25) + "% DMG)!!", "#fde047", 2.2); } else { _dvPlay.teOrbs = 0; } _dvPlay.teDmgMult = 1 + m(epUsed, 0.25); _dvPlay.eraseT = 5.0; _dvPlay.tearT = 0.44; _dvPlay.ghostCd = 0.08; _dvPlay.rocks.length = 0; for(let r = 0; r < 18; r++){ _dvPlay.rocks.push({ x:p.x + m(Math.random() - 0.5, 680), y:p.y + m(Math.random() - 0.5, 440), vy:-28 - m(Math.random(), 32), sz:5 + m(Math.random(), 7), rot:m(Math.random(), 6.283), rs:(Math.random() < 0.5 ? -1.4 : 1.4) }); } state.shake = Math.max(state.shake || 0, 22);
      if(typeof addFloater === "function") addFloater(p.x, p.y - 52, "KING CRIMSON — TIME ERASED (5s)!!", "#f43f5e");
      return true;
    }
    return true;
  };
    window.stepDiavolo = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016)); if(_dvPlay.tearT > 0) _dvPlay.tearT = Math.max(0, _dvPlay.tearT - sDt); if(_dvPlay.bannerT > 0) _dvPlay.bannerT = Math.max(0, _dvPlay.bannerT - sDt); _dvPlay.rocks.forEach(rk => { rk.y += m(rk.vy, sDt); rk.rot += m(rk.rs, sDt); }); for(let i = _dvPlay.bloodDrops.length - 1; i >= 0; i--){ const bd = _dvPlay.bloodDrops[i]; bd.t += sDt; bd.vy += m(420, sDt); bd.x += m(bd.vx, sDt); bd.y += m(bd.vy, sDt); if(bd.t >= bd.maxT){ if(_dvPlay.puddles.length < 24 && Math.random() < 0.35) _dvPlay.puddles.push({ x:bd.x, y:bd.y, r:4 + m(Math.random(), 5), t:0, maxT:2.8 }); _dvPlay.bloodDrops.splice(i, 1); } }
    for(let i = _dvPlay.kcrSlashes.length - 1; i >= 0; i--){ _dvPlay.kcrSlashes[i].t += sDt; if(_dvPlay.kcrSlashes[i].t >= _dvPlay.kcrSlashes[i].maxT) _dvPlay.kcrSlashes.splice(i, 1); } for(let i = _dvPlay.chopRings.length - 1; i >= 0; i--){ _dvPlay.chopRings[i].t += sDt; if(_dvPlay.chopRings[i].t >= _dvPlay.chopRings[i].maxT) _dvPlay.chopRings.splice(i, 1); }
    for(let i = _dvPlay.spikeSpears.length - 1; i >= 0; i--){ const sp = _dvPlay.spikeSpears[i]; sp.t += sDt; sp.x += m(Math.cos(sp.ang), m(140, sDt)); sp.y += m(Math.sin(sp.ang), m(140, sDt)); if(sp.t >= sp.maxT) _dvPlay.spikeSpears.splice(i, 1); }
    for(let i = _dvPlay.shards.length - 1; i >= 0; i--){ const sh = _dvPlay.shards[i]; sh.t += sDt; sh.x += m(sh.vx, sDt); sh.y += m(sh.vy, sDt); sh.rot += m(12, sDt); if(sh.t >= sh.maxT) _dvPlay.shards.splice(i, 1); }
    for(let i = _dvPlay.ghosts.length - 1; i >= 0; i--){ _dvPlay.ghosts[i].t += sDt; if(_dvPlay.ghosts[i].t >= _dvPlay.ghosts[i].maxT) _dvPlay.ghosts.splice(i, 1); }
    if(_dvPlay.fissures) for(let i = _dvPlay.fissures.length - 1; i >= 0; i--){ _dvPlay.fissures[i].t += sDt; if(_dvPlay.fissures[i].t >= _dvPlay.fissures[i].maxT) _dvPlay.fissures.splice(i, 1); } for(let i = _dvPlay.puddles.length - 1; i >= 0; i--){ _dvPlay.puddles[i].t += sDt; if(_dvPlay.puddles[i].t >= _dvPlay.puddles[i].maxT) _dvPlay.puddles.splice(i, 1); }
    if(!isDiavoloSel() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, ens = state.enemies || new Array(), dMult = (state.stats && state.stats.dmgMult) || 1;
    if(_dvPlay.poseT > 0){ _dvPlay.poseT -= sDt; if(_dvPlay.poseT <= 0) _dvPlay.poseOverride = null; }
    // 1. [C] Hold Timer & Epitaph 3-Charge Auto-Dodge
    for(let i = _dvPlay.courtPillars.length - 1; i >= 0; i--){ const cp = _dvPlay.courtPillars[i]; cp.t -= sDt; if(cp.slideT < cp.slideMax){ cp.slideT = Math.min(cp.slideMax, cp.slideT + sDt); const u = cp.slideT / cp.slideMax, ease = u < 0.5 ? m(2, m(u, u)) : 1 - m(Math.pow(-2 * u + 2, 2), 0.5); cp.x = cp.sx + m(cp.ex - cp.sx, ease); cp.y = cp.sy + m(cp.ey - cp.sy, ease); ens.forEach(e => { if(e && e.hp > 0 && !cp.hitSet.has(e) && Math.hypot(e.x - cp.x, e.y - cp.y) <= (e.r || 18) + 22){ cp.hitSet.add(e); dealKcHit(e, Math.round(m(18, dMult)), 0.4, 240, Math.atan2(cp.ey - cp.sy, cp.ex - cp.sx)); } }); } if(cp.t <= 0) _dvPlay.courtPillars.splice(i, 1); }
    if(_dvPlay.mirageCd > 0) _dvPlay.mirageCd = Math.max(0, _dvPlay.mirageCd - sDt);
    ens.forEach(e => { if(e && (e.blindT || 0) > 0){ e.blindT = Math.max(0, e.blindT - sDt); e.attackCd = Math.max(e.attackCd || 0, 0.35); e.windup = 0; } });
    for(let i = _dvPlay.bloodArcs.length - 1; i >= 0; i--){
      const ba = _dvPlay.bloodArcs[i], stp = m(ba.spd, sDt); ba.dist += stp; ba.x += m(Math.cos(ba.ang), stp); ba.y += m(Math.sin(ba.ang), stp);
      ens.forEach(e => {
        if(e && e.hp > 0 && !ba.hitSet.has(e) && Math.hypot(e.x - ba.x, e.y - ba.y) <= (e.r || 18) + 34){
          ba.hitSet.add(e); dealKcHit(e, ba.dmg, 0.35, 170, ba.ang);
          e.bleed = Math.max(e.bleed || 0, 4.0); e.bleedDmg = Math.max(e.bleedDmg || 0, Math.round(m(4.5, dMult))); e.blindT = 1.8;
          spawnKcBloodSpray(e.x, e.y, ba.ang, 10, 260, 1.2);
          if(typeof addFloater === "function") addFloater(e.x, e.y - 34, "BLOOD BLINDED!", "#f43f5e");
        }
      });
      if(ba.dist >= (ba.maxDist || 260)) _dvPlay.bloodArcs.splice(i, 1);
    }
    for(let i = _dvPlay.mirages.length - 1; i >= 0; i--){
      const mr = _dvPlay.mirages[i]; mr.t -= sDt; let trig = false;
      ens.forEach(e => {
        if(e && e.hp > 0){
          const d = Math.hypot(e.x - mr.x, e.y - mr.y);
          if(d < 240 && d > 36){ const ma = Math.atan2(mr.y - e.y, mr.x - e.x); e.x += m(Math.cos(ma), m(130, sDt)); e.y += m(Math.sin(ma), m(130, sDt)); }
          if(d <= (e.r || 18) + 34) trig = true;
        }
      });
      if(trig){
        playDeadlyKcSfx("cancel_r"); state.shake = Math.max(state.shake || 0, 18);
        _dvPlay.chopRings.push({ x:mr.x, y:mr.y, ang:mr.ang, rad:34, grow:86, span:3.14, spikes:10, heavy:true, t:0, maxT:0.32 });
        spawnKcShards(mr.x, mr.y, mr.ang, 14, 340, 6.8);
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - mr.x, e.y - mr.y) <= 125) dealKcHit(e, Math.round(m(26, dMult)), 0.85, 290, Math.atan2(e.y - mr.y, e.x - mr.x)); });
        if(typeof addFloater === "function") addFloater(mr.x, mr.y - 40, "TEMPORAL MIRAGE SHATTER!!", "#f472b6");
        _dvPlay.mirages.splice(i, 1); continue;
      }
      if(mr.t <= 0) _dvPlay.mirages.splice(i, 1);
    }
    if(_dvPlay.courtZone){
      const cz = _dvPlay.courtZone; cz.t -= sDt; cz.actCd -= sDt;
      if(cz.poseT > 0){ cz.poseT -= sDt; if(cz.poseT <= 0) cz.pose = "idle"; }
      const pInCourt = isPointInCourt(p);
      if(pInCourt){
        if(_dvPlay.epPrevHp != null && p.hp < _dvPlay.epPrevHp) p.hp = _dvPlay.epPrevHp;
        _dvPlay.epPrevHp = p.hp;
        if(Array.isArray(state.projectiles)) state.projectiles.forEach(pr => { if(pr && pr.fromPlayer === false && Math.hypot((pr.x || 0) - p.x, (pr.y || 0) - p.y) <= 48) pr.fromPlayer = null; });
        if(Math.random() < 0.28) _dvPlay.ghosts.push({ x:p.x, y:p.y, ang:p.angle || 0, t:0, maxT:0.38 });
      }
      const cEpBonus = (state.stats && state.stats.uq_diav_epitaph && _dvPlay.epCharges > 0) ? (1 + m(_dvPlay.epCharges, 0.25)) : 1;
      let tg = null, bd = 900;
      ens.forEach(e => { if(e && e.hp > 0 && isPointInCourt(e)){ const d = Math.hypot(e.x - cz.kcX, e.y - cz.kcY); if(d < bd){ bd = d; tg = e; } } });
      if(tg){
        cz.kcAng = Math.atan2(tg.y - cz.kcY, tg.x - cz.kcX);
        if(bd > 68){
          cz.kcX += m(Math.cos(cz.kcAng), m(680, sDt)); cz.kcY += m(Math.sin(cz.kcAng), m(680, sDt));
          if(Math.random() < 0.4) _dvPlay.ghosts.push({ x:cz.kcX, y:cz.kcY, ang:cz.kcAng, t:0, maxT:0.28 });
        } else if(cz.actCd <= 0){
          cz.actCd = 0.50;
          if(cz.nextMove === "donut"){
            cz.nextMove = "chop"; cz.pose = "donut_thrust"; cz.poseT = 0.34;
            _dvPlay.spikeSpears.push({ x:cz.kcX, y:cz.kcY, ang:cz.kcAng, len:95, ringR:16, heavy:true, t:0, maxT:0.20 });
            spawnKcBloodSpray(tg.x, tg.y, cz.kcAng, 18, 340, 1.3);
            const cVMult = 1 + m((state.stats && state.stats.diavVRank) || 0, 0.26); dealKcHit(tg, Math.round(m(m(m(36, cVMult), cEpBonus), dMult)), 0.70, 180, cz.kcAng);
          } else {
            cz.nextMove = "donut"; cz.pose = "chop_down"; cz.poseT = 0.32;
            _dvPlay.chopRings.push({ x:tg.x, y:tg.y, ang:cz.kcAng, rad:38, grow:46, span:1.08, spikes:9, heavy:true, vertStreak:true, t:0, maxT:0.30 });
            spawnKcShards(tg.x, tg.y, cz.kcAng, 10, 320, 6.5);
            const cVMult2 = 1 + m((state.stats && state.stats.diavVRank) || 0, 0.26); dealKcHit(tg, Math.round(m(m(m(34, cVMult2), cEpBonus), dMult)), 0.80, 240, cz.kcAng);
          }
        }
      }
      if(cz.t <= 0) _dvPlay.courtZone = null;
    }
    if(_dvPlay.chopPending){
      const cp = _dvPlay.chopPending; cp.t += sDt; if(cp.lockX != null){ p.x = cp.lockX; p.y = cp.lockY; } if(cp.target && cp.target.hp > 0) cp.target.stun = Math.max(cp.target.stun || 0, 0.25);
      if(cp.t >= cp.maxT){
        _dvPlay.chopPending = null;
        const fa = p.angle || cp.ang, cx = p.x + m(Math.cos(fa), 58), cy = p.y + m(Math.sin(fa), 58);
        _dvPlay.poseOverride = "chop_down"; _dvPlay.poseT = cp.isCancelR ? 0.38 : 0.32; p.standExtend = 0.50;
        state.shake = Math.max(state.shake || 0, cp.isCancelR ? 32 : 24);
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
        if(cp.isCancelR){
          new Array(fa, fa + 0.72, fa - 0.72).forEach(sa => { _dvPlay.chopRings.push({ x:cx, y:cy, ang:sa, rad:52, grow:110, span:1.18, spikes:11, heavy:true, finisher:true, vertStreak:true, t:0, maxT:0.46 }); });
          _dvPlay.chopRings.push({ x:cx, y:cy, ang:fa, rad:68, grow:160, span:3.14, spikes:14, heavy:true, finisher:true, t:0, maxT:0.50 });
          for(let b = 0; b < 8; b++){
            const ba2 = m(b, 0.7854), bPts = new Array({ x:cx, y:cy });
            for(let k = 1; k <= 4; k++){ const d2 = m(k, 46), jit = m(Math.random() - 0.5, 34); bPts.push({ x:cx + m(Math.cos(ba2), d2) - m(Math.sin(ba2), jit), y:cy + m(Math.sin(ba2), d2) + m(Math.cos(ba2), jit) }); }
            _dvPlay.timeBolts.push({ pts:bPts, t:0, maxT:0.32 });
          }
          spawnKcShards(cx, cy, fa, 32, 480, 9.5);
          ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - cx, e.y - cy) <= 220) dealKcHit(e, Math.round(m(m(135, _dvPlay.teDmgMult || 1), cp.dMult)), 1.4, 440, Math.atan2(e.y - cy, e.x - cx)); });
        } else {
          const chg = cp.charges || 0; _dvPlay.chopRings.push({ x:cx, y:cy, ang:fa, rad:46 + m(chg, 14), grow:52 + m(chg, 18), span:1.08 + m(chg, 0.08), spikes:9 + m(chg, 2), heavy:true, finisher:true, vertStreak:true, t:0, maxT:0.42 });
          spawnKcShards(cx, cy, fa, 18, 410, 8.2);
          ens.forEach(e => {
            if(e && e.hp > 0 && Math.hypot(e.x - cx, e.y - cy) <= 86){
              dealKcHit(e, Math.round(m(m(m(32, cp.mult || 1), 1 + m((state.stats && state.stats.diavCRank) || 0, 0.24)), cp.dMult)), 0.85 + m((cp.mult || 1) - 1, 0.35), 290 + m((cp.mult || 1) - 1, 120), fa);
              e.bleed = Math.max(e.bleed || 0, 4.0); e.bleedDmg = Math.max(e.bleedDmg || 0, Math.round(m(3.5, cp.dMult)));
            }
          });
        }
      }
    }
        if(_dvPlay.cHold){
      const h = _dvPlay.cHold; h.t += sDt;
      const keyHeld = !!(_dvPlay.cDown || (typeof keys !== "undefined" && keys && keys.KeyC));
      const maxSt = 3 + ((state.stats && state.stats.diavCRank) || 0);
      if(h.overloaded){
        h.burstT = (h.burstT || 0) + sDt;
        anchorBehindC(p, h); _dvPlay.poseOverride = "chop_raise"; _dvPlay.poseT = 0.35; p.standExtend = 0.58;
        if(h.target && h.target.hp > 0) h.target.stun = Math.max(h.target.stun || 0, 0.30);
        if(h.burstT >= 0.55) releaseDiavoloC(p);
      } else {
        if(h.t >= 0.22){
          anchorBehindC(p, h); _dvPlay.poseOverride = "chop_raise"; _dvPlay.poseT = 0.35; p.standExtend = 0.55;
          if(h.target && h.target.hp > 0) h.target.stun = Math.max(h.target.stun || 0, 0.30);
          if(state.stats && state.stats.uq_diav_epitaph && _dvPlay.epCharges > 0){
            h.tickT += sDt;
            if(h.tickT >= 0.50){
              h.tickT -= 0.50; _dvPlay.epCharges--; h.consumed++;
              if(_dvPlay.epCharges <= 0) _dvPlay.epAuraT = 0;
              const bx0 = p.x + m(Math.cos(p.angle || 0), 12), by0 = p.y + m(Math.sin(p.angle || 0), 12) + 28;
              _dvPlay.chopRings.push({ x:bx0, y:by0, ang:p.angle || 0, rad:14 + m(h.consumed, 5), grow:22 + m(h.consumed, 6), span:3.14, spikes:6 + h.consumed, heavy:true, t:0, maxT:0.22 });
              spawnKcShards(bx0, by0, p.angle || 0, 6 + m(h.consumed, 2), 240, 5.2);
              playDeadlyKcSfx("fated_charge");
              if(h.consumed >= maxSt || (_dvPlay.epCharges <= 0 && h.consumed >= 3)){ h.overloaded = true; h.burstT = 0; showKcBanner("CRITICAL OVERLOAD (" + h.consumed + "x MAX)!!", "#fde047", 1.6); }
              else if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "CHARGE ABSORBED (" + h.consumed + "x)!!", "#fde047");
            }
          }
        }
        const noMoreCharges = !(state.stats && state.stats.uq_diav_epitaph && _dvPlay.epCharges > 0);
        if(!keyHeld || (h.t >= 0.36 && noMoreCharges)) releaseDiavoloC(p);
      }
    }
    if(_dvPlay.epAuraT > 0){
      _dvPlay.epAuraT = Math.max(0, _dvPlay.epAuraT - sDt);
      if(_dvPlay.epAuraT <= 0) _dvPlay.epCharges = 0;
      if(_dvPlay.epCharges > 0 && _dvPlay.epPrevHp != null && p.hp < _dvPlay.epPrevHp){
        p.hp = _dvPlay.epPrevHp; p.invuln = Math.max(p.invuln || 0, 0.45);
        _dvPlay.epCharges--; if(_dvPlay.epCharges <= 0) _dvPlay.epAuraT = 0;
        _dvPlay.ghosts.push({ x:p.x, y:p.y, ang:p.angle || 0, t:0, maxT:0.55 });
        const hasEpUq = !!(state.stats && state.stats.uq_diav_epitaph);
        let atk = null, ad = 650;
        ens.forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - p.x, e.y - p.y); if(d < ad){ ad = d; atk = e; } } });
        if(hasEpUq && atk){
          const ba2 = Math.atan2(atk.y - p.y, atk.x - p.x);
          p.x = atk.x + m(Math.cos(ba2), 78); p.y = atk.y + m(Math.sin(ba2), 78);
          p.angle = Math.atan2(atk.y - p.y, atk.x - p.x);
          atk.stun = Math.max(atk.stun || 0, 0.75);
          _dvPlay.chopPending = { t:0, maxT:0.14, ang:p.angle, dMult:dMult, mult:1, charges:0, target:atk, lockX:p.x, lockY:p.y };
          _dvPlay.poseOverride = "chop_raise"; _dvPlay.poseT = 0.48; p.standExtend = 0.50;
          playDeadlyKcSfx("fated_charge"); showKcBanner("EPITAPH COUNTER!!", "#f472b6", 1.5);
        } else {
          const ba = (p.angle || 0) + 3.1416; p.x += m(Math.cos(ba), 68); p.y += m(Math.sin(ba), 68);
          if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "EPITAPH DODGE (" + _dvPlay.epCharges + " LEFT)!", "#f472b6");
        }
      }
      _dvPlay.epPrevHp = p.hp;
    }
    // 2. [R] 10-Second Time Erase (Untouchable, +45% Move Speed, Enemies Lose Sight)
    if(_dvPlay.eraseT > 0){
      _dvPlay.eraseT = Math.max(0, _dvPlay.eraseT - sDt);
      _dvPlay.epPrevHp = p.hp;
      const kMap = (typeof keys !== "undefined" && keys) ? keys : {};
      let mx = (kMap.KeyD || kMap.ArrowRight ? 1 : 0) - (kMap.KeyA || kMap.ArrowLeft ? 1 : 0);
      let my = (kMap.KeyS || kMap.ArrowDown ? 1 : 0) - (kMap.KeyW || kMap.ArrowUp ? 1 : 0);
      if(mx || my){ const nl = Math.hypot(mx, my); p.x += m(mx / nl, m(125, sDt)); p.y += m(my / nl, m(125, sDt)); }
      _dvPlay.ghostCd -= sDt;
      if(_dvPlay.ghostCd <= 0){ _dvPlay.ghostCd = 0.14; _dvPlay.ghosts.push({ x:p.x, y:p.y, ang:p.angle || 0, t:0, maxT:0.48 }); }
      if(Array.isArray(state.projectiles)) state.projectiles.forEach(pr => { if(pr && pr.fromPlayer === false && Math.hypot((pr.x || 0) - p.x, (pr.y || 0) - p.y) <= 44) pr.fromPlayer = null; });
      ens.forEach(e => { if(e && e.hp > 0){ e.attackCd = Math.max(e.attackCd || 0, 0.35); e.windup = 0; } });
      if(_dvPlay.eraseT <= 0) endDiavoloTimeErase(p);
    }
    // 3. [X] Gut-Impale Donut Lunge -> Pin -> Blast
    if(_dvPlay.donut){
      const dn = _dvPlay.donut, fMult = dn.fated ? (_dvPlay.teDmgMult || 1) : 1; dn.t += sDt; p.standExtend = 0.65;
      const wEnd = dn.windT || 0.10; _dvPlay.poseOverride = dn.t < wEnd ? "donut_coil" : (dn.blasted ? "donut_rip" : "donut_thrust"); if(dn.t < wEnd){ _dvPlay.epPrevHp = p.hp; } else if(!dn.target && dn.t <= dn.dashT){
        const lSpd = dn.fated ? 1050 : 840; p.x += m(Math.cos(dn.ang), m(lSpd, sDt)); p.y += m(Math.sin(dn.ang), m(lSpd, sDt)); if(dn.fated && Math.random() < 0.5) _dvPlay.ghosts.push({ x:p.x, y:p.y, ang:dn.ang, t:0, maxT:0.35 });
        const fx = p.x + m(Math.cos(dn.ang), 56), fy = p.y + m(Math.sin(dn.ang), 56);
        const hit = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - fx, e.y - fy) <= (e.r || 18) + 46);
        if(hit){ dn.target = hit; dn.t = dn.dashT; state.shake = Math.max(state.shake || 0, 26); _dvPlay.puddles.push({ x:hit.x, y:hit.y + 10, r:18, t:0, maxT:4.2 }); spawnKcBloodSpray(hit.x, hit.y, dn.ang, 24, 340, 1.3); spawnKcBloodSpray(hit.x, hit.y, dn.ang + 3.1416, 10, 210, 1.8); _dvPlay.chopRings.push({ x:hit.x, y:hit.y, ang:dn.ang, rad:22, grow:42, span:3.14, spikes:8, heavy:true, t:0, maxT:0.25 }); spawnKcShards(hit.x, hit.y, dn.ang, 10, 320, 6.5); dealKcHit(hit, Math.round(m(m(dn.fated ? 28 : 14, fMult), dMult)), dn.fated ? 1.1 : 0.7, 0, dn.ang); if(dn.fated){ _dvPlay.eraseT = 0; _dvPlay.tearT = 0.46; _dvPlay.rocks.length = 0; playDeadlyKcSfx("fated_impale"); showKcBanner("THIS IS KING CRIMSON'S ABILITY!!", "#f43f5e", 2.4); spawnKcBloodSpray(hit.x, hit.y, dn.ang, 36, 440, 1.5); _dvPlay.chopRings.push({ x:hit.x, y:hit.y, ang:dn.ang, rad:36, grow:74, span:3.14, spikes:12, heavy:true, finisher:true, t:0, maxT:0.36 }); } }
      } else if(dn.target && dn.t < dn.pinT){
        const tg = dn.target; if(tg.hp > 0){ tg.x = p.x + m(Math.cos(dn.ang), 92); tg.y = p.y + m(Math.sin(dn.ang), 92); tg.stun = Math.max(tg.stun || 0, 0.25); }
        dn.tickT -= sDt;
        if(dn.tickT <= 0){ dn.tickT = 0.16; spawnKcBloodSpray(tg.x + m(Math.cos(dn.ang), 14), tg.y + m(Math.sin(dn.ang), 14), dn.ang, 10, 260, 0.95); spawnKcShards(tg.x, tg.y, dn.ang, 4, 210, 4.5); if(tg.hp > 0) dealKcHit(tg, Math.round(m(m(dn.fated ? 8 : 5, fMult), dMult)), 0.25, 0, dn.ang); }
      } else if(dn.target && !dn.blasted){
        dn.blasted = true; const tg = dn.target;
        if(tg.hp > 0){ dealKcHit(tg, Math.round(m(m(dn.fated ? 34 : 24, fMult), dMult)), dn.fated ? 1.3 : 0.85, dn.fated ? 460 : 390, dn.ang); tg.bleed = Math.max(tg.bleed || 0, dn.fated ? 6.0 : 4.0); tg.bleedDmg = Math.max(tg.bleedDmg || 0, Math.round(m(dn.fated ? 8 : 5, dMult))); }
        _dvPlay.chopRings.push({ x:tg.x, y:tg.y, ang:dn.ang, rad:26, grow:38, span:1.1, spikes:7, heavy:true, t:0, maxT:0.28 });
        spawnKcBloodSpray(tg.x, tg.y, dn.ang, 28, 390, 1.5); spawnKcShards(tg.x, tg.y, dn.ang, 12, 340, 6.5);
      }
      if(dn.t >= dn.maxT) _dvPlay.donut = null;
    }
    if(_dvPlay.pillarWindup){
      const pw = _dvPlay.pillarWindup; pw.t += sDt; pw.ang = p.angle || pw.ang; p.standExtend = 0.65;
      if(pw.t >= pw.maxT){
        _dvPlay.pillarWindup = null; const fa = pw.ang;
        _dvPlay.poseOverride = "slam_down"; _dvPlay.poseT = 0.32; state.shake = Math.max(state.shake || 0, 20);
        playDeadlyKcSfx("pillar_throw");
        _dvPlay.pillars.push({ x:p.x + m(Math.cos(fa), 52), y:p.y + m(Math.sin(fa), 52), ang:fa, rot:fa, dist:0, maxDist:490, spd:660, hitSet:new Set(), dmg:Math.round(m(m(22, 1 + m((state.stats && state.stats.diavVRank) || 0, 0.26)), pw.dMult)), aoeDmg:Math.round(m(m(12, 1 + m((state.stats && state.stats.diavVRank) || 0, 0.26)), pw.dMult)), aoeRad:115 + m((state.stats && state.stats.diavVRank) || 0, 28) });
        spawnKcShards(p.x + m(Math.cos(fa), 46), p.y + m(Math.sin(fa), 46), fa, 10, 270, 6.2);
        if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "CRUSH THEM!!", "#f43f5e");
      }
    }
    // 4. [V] Roman Pillar Projectile & Marble Shatter AoE
    for(let i = _dvPlay.pillars.length - 1; i >= 0; i--){
      const pl = _dvPlay.pillars[i], step = m(pl.spd, sDt); pl.dist += step; pl.rot += m(6.5, sDt);
      pl.x += m(Math.cos(pl.ang), step); pl.y += m(Math.sin(pl.ang), step);
      let shatter = pl.dist >= pl.maxDist;
      ens.forEach(e => {
        if(e && e.hp > 0 && !pl.hitSet.has(e) && Math.hypot(e.x - pl.x, e.y - pl.y) <= (e.r || 18) + 34){
          pl.hitSet.add(e); dealKcHit(e, pl.dmg, 0.55, 240, pl.ang);
          if((e.r || 18) >= 24) shatter = true;
        }
      });
      if(shatter){
        state.shake = Math.max(state.shake || 0, 22);
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
        _dvPlay.chopRings.push({ x:pl.x, y:pl.y, ang:pl.ang, rad:34, grow:78, span:3.14, spikes:10, heavy:true, t:0, maxT:0.32 });
        spawnKcShards(pl.x, pl.y, pl.ang, 14, 350, 7.5);
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - pl.x, e.y - pl.y) <= (pl.aoeRad || 115)) dealKcHit(e, pl.aoeDmg, 0.85, 290, Math.atan2(e.y - pl.y, e.x - pl.x)); });
        _dvPlay.pillars.splice(i, 1);
      }
    }
    // 5. [Z] Barrage Clean Alternating Lances
    if((p.barrageTimer || 0) > 0){ snapExitTimeErase(p, "TIME RESUMES!!");
      _dvPlay.natBarrCd -= sDt;
      if(_dvPlay.natBarrCd <= 0){
        _dvPlay.natBarrCd = 0.075; _dvPlay.rushTick++;
        const ba = p.angle || 0, px = -Math.sin(ba), py = Math.cos(ba), side = (_dvPlay.rushTick % 2 === 0) ? -12 : 12;
        const sx = p.x + m(Math.cos(ba), 52) + m(px, side), sy = p.y + m(Math.sin(ba), 52) + m(py, side);
        if(isKcrActive()){ const ka = ba + m(Math.random() - 0.5, 0.34); _dvPlay.kcrSlashes.push({ x:sx + m(Math.cos(ba), 14), y:sy + m(Math.sin(ba), 14), ang:ka, rad:22 + m(Math.random(), 10), grow:18, span:0.86, cross:false, t:0, maxT:0.14 }); _dvPlay.shards.push({ x:sx + m(Math.cos(ba), 44), y:sy + m(Math.sin(ba), 44), vx:m(Math.cos(ka), 175), vy:m(Math.sin(ka), 175), sz:3.8, rot:ka, col:(_dvPlay.rushTick % 2 === 0 ? "#e879f9" : "#fde047"), t:0, maxT:0.18 }); } else { _dvPlay.spikeSpears.push({ x:sx, y:sy, ang:ba + m(Math.random() - 0.5, 0.08), len:82 + m(Math.random(), 16), ringR:13, heavy:false, t:0, maxT:0.14 }); spawnKcShards(sx + m(Math.cos(ba), 58), sy + m(Math.sin(ba), 58), ba, 2, 180, 3.4); }
      }
    }
  };
    window.drawKingCrimsonStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    const isBarr = !!(barraging || _dvPlay.rush);
    const pose = (_dvPlay.cHold && _dvPlay.cHold.t >= 0.14) ? "chop_raise" : (_dvPlay.poseOverride ? _dvPlay.poseOverride : (isBarr ? "barrage" : ((standExtend || 0) > 0 ? "punch" : "idle")));
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(angle); ctx.scale(scale || 1, scale || 1);
    const idleShift = (!(_dvPlay.cHold && _dvPlay.cHold.t >= 0.14) && !_dvPlay.poseOverride && !isBarr && (standExtend || 0) <= 0), sx0 = idleShift ? (isKcrActive() ? -20 : -14) : 0, sy0 = idleShift ? (isKcrActive() ? -35 : -20) : 0; if(isKcrActive() && typeof window.drawKcrStand === "function"){ window.drawKcrStand(ctx, sx0, sy0, t, null, null, pose, standExtend); } else if(typeof window.drawRealKingCrimson === "function"){ window.drawRealKingCrimson(ctx, sx0, sy0, t, pose, standExtend, pulse); }
    if(_dvPlay.pillarWindup){ const wk = Math.min(1, _dvPlay.pillarWindup.t / _dvPlay.pillarWindup.maxT); ctx.save(); ctx.translate(4, 0); ctx.rotate(1.5708); ctx.scale(0.65 + m(wk, 0.40), 0.65 + m(wk, 0.40)); ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.roundRect(-44, -13, 88, 26, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#cbd5e1"; ctx.fillRect(-48, -16, 8, 32); ctx.fillRect(40, -16, 8, 32); ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.4; new Array(-6, 0, 6).forEach(fy => { ctx.beginPath(); ctx.moveTo(-38, fy); ctx.lineTo(38, fy); ctx.stroke(); }); ctx.restore(); } if(_dvPlay.chopPending || (_dvPlay.cHold && _dvPlay.cHold.anchored)){
      const cp2 = _dvPlay.chopPending, chg2 = cp2 ? (cp2.charges || 0) : (_dvPlay.cHold ? (_dvPlay.cHold.consumed || 0) : 0);
      const tickP = _dvPlay.cHold ? Math.min(1, (_dvPlay.cHold.tickT || 0) / 0.50) : 1.0;
      const lvl = chg2 + tickP, ovr = !!(_dvPlay.cHold && _dvPlay.cHold.overloaded);
      const jx = ovr ? m(Math.random() - 0.5, 7) : 0, jy = ovr ? m(Math.random() - 0.5, 7) : 0;
      const bubR = 12 + m(lvl, 6.2) + m(Math.sin(m(t, ovr ? 48 : 18)), ovr ? 3.5 : 1.8);
      ctx.save(); ctx.translate(-14 + jx, 30 + jy);
      for(let rp = 0; rp < 3; rp++){
        const ph = (m(t, ovr ? 3.8 : 2.4) + m(rp, 0.333)) % 1, rr = bubR + m(ph, 26 + m(lvl, 8));
        ctx.globalAlpha = m(0.75, 1 - ph);
        ctx.strokeStyle = ovr ? (rp % 2 === 0 ? "#fde047" : "#f43f5e") : (rp % 2 === 0 ? "#db2777" : "#f472b6");
        ctx.lineWidth = m(2.8, 1 - m(ph, 0.5));
        ctx.beginPath(); ctx.arc(0, 0, rr, 0, 6.283); ctx.stroke();
      }
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = ovr ? "#be123c" : "#831843"; ctx.strokeStyle = ovr ? "#fde047" : "#090d16"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(0, 0, bubR, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = ovr ? "#f43f5e" : "#db2777"; ctx.beginPath(); ctx.arc(0, 0, m(bubR, 0.76), 0, 6.283); ctx.fill();
      ctx.fillStyle = ovr ? "#fde047" : "#f472b6"; ctx.beginPath(); ctx.arc(-m(bubR, 0.22), -m(bubR, 0.22), m(bubR, 0.44), 0, 6.283); ctx.fill();
      ctx.fillStyle = ovr ? "#ffffff" : "#fbcfe8"; ctx.beginPath(); ctx.arc(-m(bubR, 0.30), -m(bubR, 0.30), m(bubR, 0.18), 0, 6.283); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  };
  window.drawDiavoloModel = function(ctx, standExtend, barraging, pulse){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    const isBarr = !!(barraging || _dvPlay.rush);
    if(typeof window.drawFullDiavoloBody === "function") window.drawFullDiavoloBody(ctx, t, isKcrActive(), standExtend, isBarr);
  };
    window.drawDiavoloVFX = function(ctx){
    if(!isDiavoloSel() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000, isOvr = !!(_dvPlay.cHold && _dvPlay.cHold.overloaded);
    ctx.save();
    if(_dvPlay.bannerT > 0 && _dvPlay.bannerTxt){ ctx.save(); const ba = Math.min(1, m(_dvPlay.bannerT, 2.5)), bx = p.x, by = p.y - 72; ctx.globalAlpha = ba; ctx.font = "900 9px 'Press Start 2P', monospace"; ctx.textAlign = "center"; const tw2 = Math.max(180, ctx.measureText(_dvPlay.bannerTxt).width + 26); ctx.fillStyle = "rgba(9, 4, 18, 0.92)"; ctx.strokeStyle = _dvPlay.bannerCol; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(bx - m(tw2, 0.5), by - 22, tw2, 26, 4); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx - 6, by + 4); ctx.lineTo(bx, by + 12); ctx.lineTo(bx + 6, by + 4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = _dvPlay.bannerCol; ctx.fillText(_dvPlay.bannerTxt, bx, by - 5); ctx.restore(); } // 1. Boss Diavolo Exact Screen-Space Time-Tear Bands & Erased-Time Floating Stone Void
    if(_dvPlay.eraseT > 0){
      const ek = Math.min(1, _dvPlay.eraseT / 5.0);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      const cw = ctx.canvas ? ctx.canvas.width : 1280, ch = ctx.canvas ? ctx.canvas.height : 720;
      ctx.fillStyle = "rgba(8, 2, 18, 0.48)"; ctx.fillRect(0, 0, cw, ch);
      ctx.restore();
      _dvPlay.rocks.forEach(rk => {
        ctx.save(); ctx.translate(rk.x, rk.y); ctx.rotate(rk.rot);
        ctx.fillStyle = "#a8a29e"; ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.rect(-m(rk.sz, 0.5), -m(rk.sz, 0.5), rk.sz, rk.sz); ctx.fill(); ctx.stroke();
        ctx.restore();
      });
      (state.enemies || new Array()).forEach(e => {
        if(e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= 420){
          ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.arc(e.x, e.y, (e.r || 18) + 10, 0, 6.283); ctx.stroke();
        }
      });
      ctx.strokeStyle = "#fda4af"; ctx.lineWidth = 3.0; ctx.beginPath(); ctx.arc(p.x, p.y, 38, -1.57, -1.57 + m(ek, 6.283)); ctx.stroke();
    }
    if(_dvPlay.tearT > 0){
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      const cw = ctx.canvas ? ctx.canvas.width : 1280, ch = ctx.canvas ? ctx.canvas.height : 720;
      ctx.fillStyle = "rgba(3, 0, 8, 0.84)"; ctx.fillRect(0, 0, cw, ch);
      new Array({y:0.14, x:0, l:0.98, th:24}, {y:0.48, x:0, l:0.56, th:84}, {y:0.86, x:0.38, l:0.62, th:18}).forEach(st => {
        const sy = m(st.y, ch), sx = m(st.x, cw), sw = m(st.l, cw), r = m(st.th, 0.5);
        ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.roundRect(sx, sy - r, sw, st.th, r); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.fillRect(sx + 8, sy - 3, m(sw, 0.85), 6);
      });
      ctx.restore();
    }
        // 1B. Arm Passes Underneath Enemy's Head & Fist Emerges Cleanly Out the Back
    if(_dvPlay.donut && !_dvPlay.donut.blasted && _dvPlay.donut.t >= (_dvPlay.donut.windT || 0.10)){ const da2 = _dvPlay.donut.ang; for(let r = 0; r < 2; r++){ const rd = 36 + m(r, 24) + m((t * 140) % 24, 1); ctx.save(); ctx.translate(p.x + m(Math.cos(da2), rd), p.y + m(Math.sin(da2), rd)); ctx.rotate(da2); ctx.strokeStyle = r === 0 ? "#fde047" : "#f43f5e"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.ellipse(0, 0, 5, 16, 0, 0, 6.283); ctx.stroke(); ctx.restore(); } } if(_dvPlay.donut && _dvPlay.donut.target && !_dvPlay.donut.blasted){
      const tg = _dvPlay.donut.target, da = _dvPlay.donut.ang;
      ctx.save(); ctx.translate(tg.x, tg.y); ctx.rotate(da);
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(8, -2.4, 13, 8.8, 3); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(9, -1.2); ctx.lineTo(19, 5.2); ctx.moveTo(9, 5.2); ctx.lineTo(19, -1.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(22, 2.0, 5.2, 0, 6.283); ctx.fillStyle = "#f8fafc"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(23.5, 2.0, 3.8, -1.1, 1.1); ctx.fill();
      ctx.fillStyle = "#22c55e"; ctx.fillRect(24.5, -0.8, 2.0, 5.6);
      ctx.fillStyle = tg.color || "#d97706"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(0, 0, 12.2, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.moveTo(62, 2.0); ctx.lineTo(24, -8); ctx.lineTo(28, 2.0); ctx.lineTo(24, 12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(50, 2.0); ctx.lineTo(26, -2); ctx.lineTo(26, 6); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#fda4af"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.ellipse(14, 2.0, 5.5, 17, 0, 0, 6.283); ctx.stroke();
      ctx.restore();
    }
        if(_dvPlay.eraseT > 0 && _dvPlay.teOrbs > 0){ const stpE = 6.2832 / _dvPlay.teOrbs; for(let c = 0; c < _dvPlay.teOrbs; c++){ const ea = m(t, 16.5) + m(c, stpE), er = 38 + m(Math.sin(m(t, 20) + c), 5), ox = p.x + m(Math.cos(ea), er), oy = p.y + m(Math.sin(ea), er); ctx.strokeStyle = "rgba(244,114,182,0.55)"; ctx.lineWidth = 3.0; ctx.beginPath(); ctx.arc(p.x, p.y, er, ea - 0.65, ea); ctx.stroke(); ctx.fillStyle = "#ec4899"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(ox, oy, 5.6, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(ox, oy, 2.4, 0, 6.283); ctx.fill(); } } // 2. Epitaph Aura & [C] Hold Target Reticle
    if(_dvPlay.epAuraT > 0 && _dvPlay.epCharges > 0){
      const stepA = 6.2832 / _dvPlay.epCharges;
      for(let c = 0; c < _dvPlay.epCharges; c++){
        const ea = m(t, 4.5) + m(c, stepA), ox = p.x + m(Math.cos(ea), 32), oy = p.y + m(Math.sin(ea), 32);
        ctx.fillStyle = "#ec4899"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(ox, oy, 5.2, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = isOvr ? "#ffffff" : "#fbcfe8"; ctx.beginPath(); ctx.arc(ox, oy, 2.2, 0, 6.283); ctx.fill();
      }
    }
    if(_dvPlay.cHold && _dvPlay.cHold.t >= 0.12){
      const ang = p.angle || 0, tx = p.x + m(Math.cos(ang), 230), ty = p.y + m(Math.sin(ang), 230);
      let pick = null, bd = 460;
      (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - tx, e.y - ty); if(d < bd){ bd = d; pick = e; } } });
      const rx = pick ? pick.x : (p.x + m(Math.cos(ang), 190)), ry = pick ? pick.y : (p.y + m(Math.sin(ang), 190));
      ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(rx, ry, 26, 0, 6.283); ctx.stroke();
    }
    // 3. Crimson Puddles, Afterimage Ghosts & Spinning Roman Pillars
    _dvPlay.puddles.forEach(pd => { ctx.fillStyle = "rgba(153,27,27," + m(0.55, 1 - pd.t / pd.maxT) + ")"; ctx.beginPath(); ctx.arc(pd.x, pd.y, pd.r, 0, 6.283); ctx.fill(); }); _dvPlay.bloodDrops.forEach(bd => { ctx.globalAlpha = 1 - (bd.t / bd.maxT); ctx.fillStyle = bd.col; ctx.beginPath(); ctx.arc(bd.x, bd.y, bd.r, 0, 6.283); ctx.fill(); }); ctx.globalAlpha = 1;
_dvPlay.ghosts.forEach(gh => { ctx.save(); ctx.translate(gh.x, gh.y); ctx.rotate(gh.ang); ctx.globalAlpha = m(0.45, 1 - gh.t / gh.maxT); ctx.fillStyle = "#e11d48"; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 6.283); ctx.fill(); ctx.restore(); });
if(_dvPlay.pillarWindup){ const pw = _dvPlay.pillarWindup, wk = Math.min(1, pw.t / pw.maxT), px = p.x + m(Math.cos(pw.ang), 34), py = p.y + m(Math.sin(pw.ang), 34); ctx.save(); ctx.translate(px, py); ctx.strokeStyle = "rgba(148,163,184," + m(0.8, wk) + ")"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(0, 8, m(32, wk), m(14, wk), 0, 0, 6.283); ctx.stroke(); ctx.restore(); } _dvPlay.pillars.forEach(pl => {
ctx.save(); ctx.translate(pl.x, pl.y); ctx.rotate(pl.rot);
ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
ctx.beginPath(); ctx.roundRect(-42, -12, 84, 24, 3); ctx.fill(); ctx.stroke();
ctx.fillStyle = "#cbd5e1"; ctx.fillRect(-46, -15, 8, 30); ctx.fillRect(38, -15, 8, 30);
ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.4;
new Array(-6, 0, 6).forEach(fy => { ctx.beginPath(); ctx.moveTo(-36, fy); ctx.lineTo(36, fy); ctx.stroke(); });
ctx.restore();
});
// 4. Piercing Needle Lances, Guillotine Crescents & Shards
_dvPlay.kcrSlashes.forEach(ks => { const k = ks.t / ks.maxT, inv = 1 - k, rad = ks.rad + m(k, ks.grow), spn = ks.span; ctx.save(); ctx.translate(ks.x, ks.y); ctx.rotate(ks.ang); ctx.globalAlpha = inv; ctx.strokeStyle = "#e879f9"; ctx.lineWidth = m(ks.cross ? 13 : 9.5, inv); ctx.beginPath(); ctx.arc(-8, 0, rad, -spn, spn); ctx.stroke(); ctx.strokeStyle = "#04010c"; ctx.lineWidth = m(ks.cross ? 7.5 : 5.2, inv); ctx.beginPath(); ctx.arc(-8, 0, rad, -(spn - 0.06), spn - 0.06); ctx.stroke(); ctx.strokeStyle = "#fde047"; ctx.lineWidth = m(2.2, inv); ctx.beginPath(); ctx.arc(-6, 0, rad + 3, -(spn * 0.65), spn * 0.65); ctx.stroke(); if(ks.cross){ ctx.fillStyle = "#04010c"; ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.arc(rad - 8, 0, m(9, inv), 0, 6.283); ctx.fill(); ctx.stroke(); } ctx.restore(); }); _dvPlay.spikeSpears.forEach(sp => {
const k = sp.t / sp.maxT, inv = 1 - k, ln = m(sp.len, 0.85 + m(k, 0.25)), rr = (sp.ringR || 14) + m(k, 5);
ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(sp.ang); ctx.globalAlpha = inv;
ctx.strokeStyle = "#e11d48"; ctx.lineWidth = sp.heavy ? 2.4 : 1.8; ctx.beginPath(); ctx.moveTo(0, -6.5); ctx.lineTo(ln, 0); ctx.moveTo(0, 6.5); ctx.lineTo(ln, 0); ctx.stroke();
ctx.strokeStyle = "#090d16"; ctx.lineWidth = sp.heavy ? 4.8 : 3.6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(ln + 4, 0); ctx.stroke();
ctx.strokeStyle = "#ffffff"; ctx.lineWidth = sp.heavy ? 2.6 : 1.9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(ln + 4, 0); ctx.stroke();
const rx = m(ln, 0.78); ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(rx, 0, m(rr, 0.42), rr, 0, 0, 6.283); ctx.stroke();
ctx.strokeStyle = "#fde68a"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.ellipse(rx, 0, m(rr, 0.42), rr, 0, -1.1, 1.1); ctx.stroke();
ctx.restore();
});
_dvPlay.chopRings.forEach(cr => {
const k = cr.t / cr.maxT, inv = 1 - k, rad = (cr.rad || 28) + m(k, cr.grow || 24), spCnt = cr.spikes || 5, spn = cr.span || 1.02;
ctx.save(); ctx.translate(cr.x, cr.y); ctx.rotate(cr.ang); ctx.globalAlpha = inv;
ctx.strokeStyle = "#090d16"; ctx.lineWidth = m(cr.heavy ? 15 : 10, inv); ctx.beginPath(); ctx.arc(-10, 0, rad, -(spn + 0.03), spn + 0.03); ctx.stroke();
ctx.strokeStyle = "#e11d48"; ctx.lineWidth = m(cr.heavy ? 10 : 6.5, inv); ctx.beginPath(); ctx.arc(-10, 0, rad, -spn, spn); ctx.stroke();
for(let s = 0; s < spCnt; s++){
const sa = -(spn - 0.08) + m(s / Math.max(1, spCnt - 1), m(spn - 0.08, 2)), bx = -10 + m(Math.cos(sa), rad), by = m(Math.sin(sa), rad);
const slen = (cr.finisher ? 26 : (cr.heavy ? 19 : 13)) + m(k, 8);
ctx.save(); ctx.translate(bx, by); ctx.rotate(sa);
ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.moveTo(slen + 3, 0); ctx.lineTo(-2, -5.5); ctx.lineTo(-2, 5.5); ctx.closePath(); ctx.fill();
ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.moveTo(slen, 0); ctx.lineTo(-1, -3.6); ctx.lineTo(-1, 3.6); ctx.closePath(); ctx.fill();
ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(m(slen, 0.65), 0); ctx.lineTo(0, -1.5); ctx.lineTo(0, 1.5); ctx.closePath(); ctx.fill();
ctx.restore();
}
ctx.strokeStyle = "#ffffff"; ctx.lineWidth = m(cr.heavy ? 3.5 : 2.2, inv); ctx.beginPath(); ctx.arc(-10, 0, rad - 1, -(spn - 0.04), spn - 0.04); ctx.stroke(); if(cr.vertStreak){ ctx.fillStyle = "#f43f5e"; ctx.fillRect(-4, -m(44, inv), 8, m(88, inv)); ctx.fillStyle = "#ffffff"; ctx.fillRect(-1.5, -m(38, inv), 3, m(76, inv)); }
ctx.restore();
});
if(_dvPlay.courtPillars && _dvPlay.courtPillars.length){
      ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 3.0; ctx.beginPath();
      _dvPlay.courtPillars.forEach((pt, idx) => { if(idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); });
      ctx.stroke();
      _dvPlay.courtPillars.forEach(pt => {
        ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 15, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(pt.x, pt.y, 6, 0, 6.283); ctx.fill();
      });
    }
    if(_dvPlay.courtZone){
      const cz = _dvPlay.courtZone;
      ctx.fillStyle = "rgba(127, 29, 29, 0.28)"; ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 3.2;
      ctx.beginPath(); cz.poly.forEach((pt, idx) => { if(idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); });
      ctx.closePath(); ctx.fill(); ctx.stroke();
      cz.poly.forEach(pt => {
        ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 15, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(pt.x, pt.y, 5, 0, 6.283); ctx.fill();
      });
      ctx.save(); ctx.translate(cz.kcX, cz.kcY); ctx.rotate(cz.kcAng); ctx.globalAlpha = 0.72;
      if(typeof window.drawRealKingCrimson === "function") window.drawRealKingCrimson(ctx, 0, 0, t, cz.pose, cz.pose !== "idle" ? 0.85 : 0, 0);
      ctx.restore();
    }
    _dvPlay.bloodArcs.forEach(ba => {
      ctx.save(); ctx.translate(ba.x, ba.y); ctx.rotate(ba.ang);
      ctx.strokeStyle = "#7f1d1d"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(-10, 0, 30, -1.05, 1.05); ctx.stroke();
      ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 5.5; ctx.beginPath(); ctx.arc(-10, 0, 30, -1.0, 1.0); ctx.stroke();
      ctx.strokeStyle = "#fda4af"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.arc(-10, 0, 30, -0.9, 0.9); ctx.stroke();
      ctx.restore();
    });
    _dvPlay.mirages.forEach(mr => {
      ctx.save(); ctx.translate(mr.x, mr.y); ctx.rotate(mr.ang); ctx.globalAlpha = 0.62;
      if(typeof window.drawDiavoloModel === "function") window.drawDiavoloModel(ctx, 0, false, 0);
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.arc(0, 0, 24 + m(Math.sin(m(t, 10)), 3), 0, 6.283); ctx.stroke();
      ctx.restore();
    });
    _dvPlay.shards.forEach(sh => {
const inv = 1 - (sh.t / sh.maxT); ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(sh.rot); ctx.globalAlpha = inv;
ctx.fillStyle = sh.col; ctx.beginPath(); ctx.moveTo(sh.sz, 0); ctx.lineTo(0, -m(sh.sz, 0.42)); ctx.lineTo(-sh.sz, 0); ctx.lineTo(0, m(sh.sz, 0.42)); ctx.closePath(); ctx.fill();
ctx.restore();
});
ctx.restore();
};  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }
})();

















































































