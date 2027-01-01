(function(){
  const josFx = new Array(), josTraps = new Array(), josGrenades = new Array(), josClackers = new Array(), josDecoys = new Array();
  let josBiplane = null, josCounterTimer = 0, josTommyBurst = null, josSpool = null, _josPrevBar = 0;
  window.isPart2Joseph = () => !!(typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "joseph");
  window.isJosephHoldingTommy = () => !!josTommyBurst;
  window.activateJosephBiplaneUlt = function(p){
    const s = state.stats || {};
    p.invuln = Math.max(p.invuln || 0, 0.95); state.shake = Math.max(state.shake || 0, 15);
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
    if(typeof addFloater === "function") addFloater(p.x, p.y - 48, "1938 BIPLANE STRAFE: OVERHEAD BULLET RAIN!!", "#facc15");
    josBiplane = { x: p.x - 420, y: p.y - 110, t: 0, dur: 2.8, tick: 0, angle: p.angle, dmgBase: 9 * (s.dmgMult || 1) * (s.ultDmgMult || 1) };
  };
  window.handleJosephP2Skill = function(key, sk, p, lockedAngle){ if(josCounterTimer > 0 && key !== "V"){ josCounterTimer = 0; for(let k = josFx.length - 1; k >= 0; k--){ if(josFx[k] && josFx[k].kind === "next_line_pose") josFx.splice(k, 1); } if(typeof addFloater === "function" && p) addFloater(p.x, p.y - 34, "WHIFF...", "#94a3b8"); } if(key !== "X" && key !== "C" && key !== "V") return false;
    if(key === "C"){
      if(josSpool){
        josTraps.push({ x1: josSpool.x1, y1: josSpool.y1, x2: p.x, y2: p.y, life: 7.5 + (s.josWireDur || 0), tick: 0, dmg: josSpool.dmg });
        josSpool = null;
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
        if(typeof addFloater === "function") addFloater(p.x, p.y - 38, "HAMON TRIPWIRE SET!!", "#facc15");
        return true;
      }
      if(!state.debugInfCd && !(state.isBossArena && state.testInfCd)){
        if((p.cds && p.cds.C > 0) || (p.stam || 0) < (sk.stam || 0)) return true;
        p.stam -= (sk.stam || 0); if(!p.cds) p.cds = {};
        p.cds.C = (sk.cd || 8.5) * (state.stats && state.stats.cdMult ? state.stats.cdMult : 1);
      }
      const s2 = state.stats || {}, db = (sk.dmg || 42) * (s2.dmgMult || 1) * (s2.skillDmgMult || 1);
      josSpool = { x1: p.x, y1: p.y, maxLen: Math.round((280 + (s2.josWireLen || 0)) * (s2.aoeScale || 1)), dmg: Math.round(db * 0.65 * (s2.josWireMult || 1)), timer: 4.5, sparkTick: 0 };
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("skill");
      if(typeof addFloater === "function") addFloater(p.x, p.y - 38, "SPOOLING HAMON WIRE — WALK TO STRETCH!!", "#facc15");
      return true;
    }
    if(!state.debugInfCd && !(state.isBossArena && state.testInfCd)){
      if((p.cds && p.cds[key] > 0) || (p.stam || 0) < (sk.stam || 0)) return true;
      p.stam -= (sk.stam || 0); if(!p.cds) p.cds = {};
      p.cds[key] = (sk.cd || 6) * (state.stats && state.stats.cdMult ? state.stats.cdMult : 1);
    }
    const s = state.stats || {}, dmgBase = (sk.dmg || 46) * (s.dmgMult || 1) * (s.skillDmgMult || 1);
    if(key === "X"){
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "TOMMY GUN OVERDRIVE!!", "#facc15");
      josTommyBurst = { t: 0, dur: 1.15 + (s.josTommyDur || 0), shotTick: 0, angle: lockedAngle, dmg: Math.max(2, Math.round(dmgBase * 0.08 * (s.josTommyMult || 1))), grensLeft: 1 + (s.josExtraGrenade || 0), nextGrenT: 0.55, grenDmg: Math.round(dmgBase * 0.65 * (s.josTommyMult || 1)) };
      return true;
    }
    if(key === "V"){
      josCounterTimer = 2.25 + (s.josCounterWin || 0); p.invuln = 0; p.vx = 0; p.vy = 0;
      p._josCounterAngle = lockedAngle; p._josCounterDmg = Math.round(dmgBase * 1.75 * (s.josCounterMult || 1));
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("skill");
      if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "YOUR NEXT LINE IS...!!", "#facc15");
      josFx.push({ kind: "next_line_pose", x: p.x, y: p.y, angle: lockedAngle, life: 2.25, maxLife: 2.25 });
      return true;
    }
    return false;
  };  function triggerJosephCounterBlast(p, attacker){
    josCounterTimer = 0;
    const ang = attacker ? Math.atan2(attacker.y - p.y, attacker.x - p.x) : (p._josCounterAngle || p.angle);
    p.angle = ang; p.invuln = Math.max(p.invuln || 0, 0.75);
    state.shake = Math.max(state.shake || 0, 16); state.hitstop = Math.max(state.hitstop || 0, 0.065);
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
    if(typeof addFloater === "function") addFloater(p.x, p.y - 50, "NANI?! HAMON CLACKER OVERDRIVE!!", "#fde047");
    const sC = state.stats || {}, uqC = sC.uniques || {}; if(sC.josCounterRefund){ if(p.cds && p.cds.V > 0) p.cds.V *= 0.5; p.stam = Math.min(p.maxStam || 130, (p.stam || 0) + 18); } if(uqC.joseph_secret){ josDecoys.push({ x: p.x, y: p.y, life: 2.0, dmg: Math.round((p._josCounterDmg || 105) * 0.85) }); p.x -= Math.cos(ang) * 74; p.y -= Math.sin(ang) * 74; if(typeof applyStageBoundaries === "function") applyStageBoundaries(p, false); for(let k = -2; k <= 2; k++){ const ca = ang + k * 0.22; josClackers.push({ x: p.x + Math.cos(ca)*26, y: p.y + Math.sin(ca)*26, vx: Math.cos(ca)*640, vy: Math.sin(ca)*640, bounces: 4, life: 1.5, dmg: Math.round(18 * (sC.dmgMult || 1)) }); } } josFx.push({ kind: "counter_beam", x: p.x, y: p.y, angle: ang, len: 380, life: 0.62, maxLife: 0.62 });
    const dmg = p._josCounterDmg || 105;
    (state.enemies || new Array()).forEach(en => {
      if(!en || !(en.hp > 0)) return;
      const dx = en.x - p.x, dy = en.y - p.y, fwd = dx * Math.cos(ang) + dy * Math.sin(ang), lat = Math.abs(-dx * Math.sin(ang) + dy * Math.cos(ang));
      if(fwd >= -15 && fwd <= 390 && lat <= 78 + (en.r || 20)){
        if(typeof damageEnemy === "function") damageEnemy(en, dmg, true, 860, ang);
        en.stun = Math.max(en.stun || 0, 2.0); en.kbVx = Math.cos(ang) * 860; en.kbVy = Math.sin(ang) * 860;
      }
    });
  }
  window.stepJosephP2 = function(dt){
    const p = (typeof state !== "undefined" && state ? state.player : null);
    if(!p || state.mode !== "playing" || !isPart2Joseph()) return;
    const s = state.stats || {};
    if((p.barrageTimer || 0) > 0){
      p._josBarTick = (p._josBarTick || 0) + dt * (1 + Math.max(0, ((s.speedMult || 1) - 1) * 0.5));
      if(p._josBarTick >= 0.16){
        p._josBarTick = 0; const bDmg = Math.max(2, Math.round(2.5 * (s.dmgMult || 1) * (s.barrageDmgMult || 1)));
        (state.enemies || new Array()).forEach(en => {
          if(!en || !(en.hp > 0)) return;
          const dx = en.x - p.x, dy = en.y - p.y, fwd = dx * Math.cos(p.angle) + dy * Math.sin(p.angle), lat = Math.abs(-dx * Math.sin(p.angle) + dy * Math.cos(p.angle));
          if(fwd >= -8 && fwd <= 138 + (en.r || 20) && lat <= 64 + (en.r || 20)){
            if(typeof damageEnemy === "function") damageEnemy(en, bDmg, Math.random() < 0.18, 45, p.angle);
            en.hitstun = Math.max(en.hitstun || 0, 0.22);
            josFx.push({ kind: "clacker_spark", x: en.x + (Math.random()-0.5)*20, y: en.y + (Math.random()-0.5)*20, r: 26, life: 0.16, maxLife: 0.16 });
          }
        });
      }
    } else if(_josPrevBar > 0){
      const uqZ = (s.uniques || {}); if(uqZ.joseph_secret){ josGrenades.push({ x: p.x + Math.cos(p.angle)*28, y: p.y + Math.sin(p.angle)*28, vx: Math.cos(p.angle)*480, vy: Math.sin(p.angle)*480, stuckTo: null, fuse: 0.60, maxFuse: 0.60, dmg: Math.round(28 * (s.dmgMult || 1)) }); } const cntZ = 4 + (s.josClackerBonus || 0); const dirs = new Array(); for(let z = 0; z < cntZ; z++){ dirs.push(-0.36 + (0.72 / Math.max(1, cntZ - 1)) * z); }
      dirs.forEach(off => { const a = p.angle + off; josClackers.push({ x: p.x + Math.cos(a)*32, y: p.y + Math.sin(a)*32, vx: Math.cos(a)*620, vy: Math.sin(a)*620, bounces: 4, life: 1.55, dmg: Math.round(16 * (s.dmgMult || 1)) }); });
    }
    _josPrevBar = p.barrageTimer || 0;
    if(josCounterTimer > 0){
      const p2Act = (p.dashTimer || 0) > 0 || (p.barrageTimer || 0) > 0 || (p.windup || 0) > 0 || (p.standExtend || 0) > 0 || !!josTommyBurst || !!josBiplane || (typeof mouse !== "undefined" && mouse && mouse.down); if(p2Act){ josCounterTimer = 0; for(let k = josFx.length - 1; k >= 0; k--){ if(josFx[k] && josFx[k].kind === "next_line_pose") josFx.splice(k, 1); } } else { josCounterTimer = Math.max(0, josCounterTimer - dt); p.vx = 0; p.vy = 0; p.invuln = 0; }
      if(josCounterTimer === 0 && typeof addFloater === "function") addFloater(p.x, p.y - 34, "WHIFF...", "#94a3b8");
    }
    window._tryJosephP2Counter = function(pl, isProj){
      if(typeof selectedChar === "undefined" || !selectedChar || selectedChar.id !== "joseph" || josCounterTimer <= 0) return false;
      if(isProj && state.projectiles){
        const hpj = state.projectiles.find(pr => pr && !pr.fromPlayer && Math.hypot(pr.x - pl.x, pr.y - pl.y) <= 56);
        if(hpj) hpj.life = 0;
      }
      let best = null, bd = 99999;
      (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const dist = Math.hypot(e.x - pl.x, e.y - pl.y); if(dist < bd){ bd = dist; best = e; } } });
      pl.invuln = 0.55; state.shake = Math.max(state.shake || 0, 14);
      for(let k = josFx.length - 1; k >= 0; k--){ if(josFx[k] && josFx[k].kind === "next_line_pose") josFx.splice(k, 1); } triggerJosephCounterBlast(pl, best); return true;
    };
    if(josTommyBurst){
      const tb = josTommyBurst; tb.t += dt; tb.shotTick += dt;
      const ang = Math.atan2(mouse.y - p.y, mouse.x - p.x); p.angle = ang;
      if(tb.t >= tb.dur){
        josTommyBurst = null;
        const hasAja = !!(s.uniques && s.uniques.joseph_aja); if(hasAja){ const lAngs = new Array(-0.26, 0, 0.26); lAngs.forEach(la => { josFx.push({ kind: "aja_laser", x: p.x + Math.cos(ang)*34, y: p.y + Math.sin(ang)*34, angle: ang + la, len: 430, life: 0.45, maxLife: 0.45 }); }); (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= 440 && Math.abs(Math.atan2(en.y - p.y, en.x - p.x) - ang) <= 0.42 && typeof damageEnemy === "function"){ damageEnemy(en, Math.round(tb.dmg * 4.2), true, 360, ang); en.burnTimer = Math.max(en.burnTimer || 0, 4.0); en.burnDmg = Math.max(en.burnDmg || 0, 14); } }); } josFx.push({ kind: "tommy_cone", x: p.x + Math.cos(ang)*36, y: p.y + Math.sin(ang)*36, angle: ang, r: 360, life: 0.34, maxLife: 0.34 });
        for(let c = -5; c <= 5; c++){ const ca = ang + c * 0.11; josFx.push({ kind: "tommy_slug", x: p.x + Math.cos(ang)*36, y: p.y + Math.sin(ang)*36, angle: ca, spd: 1350, life: 0.28, maxLife: 0.28 }); }
        state.shake = Math.max(state.shake || 0, 12);
        (state.enemies || new Array()).forEach(en => {
          if(!en || !(en.hp > 0)) return;
          const d = Math.hypot(en.x - p.x, en.y - p.y); let da = Math.atan2(en.y - p.y, en.x - p.x) - ang;
          while(da > Math.PI) da -= 6.283; while(da < -Math.PI) da += 6.283;
          if(d <= 360 + (en.r || 20) && Math.abs(da) <= 0.58){ const ka = Math.atan2(en.y - p.y, en.x - p.x); if(typeof damageEnemy === "function") damageEnemy(en, Math.round(tb.dmg * 2.2), true, 480, ka); en.kbVx = Math.cos(ka) * 480; en.kbVy = Math.sin(ka) * 480; }
        });
      } else {
        if(tb.shotTick >= 0.045){
          tb.shotTick = 0; const spread = ang + (Math.random() - 0.5) * 0.42;
          josFx.push({ kind: "tommy_slug", x: p.x + Math.cos(ang)*36, y: p.y + Math.sin(ang)*36, angle: spread, spd: 1250, life: 0.26, maxLife: 0.26 });
          state.shake = Math.max(state.shake || 0, 4);
          (state.enemies || new Array()).forEach(en => {
            if(!en || !(en.hp > 0)) return;
            const dx = en.x - p.x, dy = en.y - p.y, fwd = dx * Math.cos(spread) + dy * Math.sin(spread), lat = Math.abs(-dx * Math.sin(spread) + dy * Math.cos(spread));
            if(fwd >= 0 && fwd <= 340 && lat <= 34 + (en.r || 20) && typeof damageEnemy === "function"){ damageEnemy(en, tb.dmg, false, 95, spread); en.hitstun = Math.max(en.hitstun || 0, 0.22); }
          });
        }
        if((tb.grensLeft || 0) > 0 && tb.t >= (tb.nextGrenT || 0.55)){ tb.grensLeft--; tb.nextGrenT += 0.32; const ga = ang + (Math.random() - 0.5) * 0.22; josGrenades.push({ x: p.x + Math.cos(ga)*32, y: p.y + Math.sin(ga)*32, vx: Math.cos(ga)*490, vy: Math.sin(ga)*490, stuckTo: null, fuse: 0.65, maxFuse: 0.65, dmg: tb.grenDmg }); }
      }
    }
    for(let i = josGrenades.length - 1; i >= 0; i--){
      const g = josGrenades.at(i); g.fuse -= dt;
      if(g.stuckTo && g.stuckTo.hp > 0){ g.x = g.stuckTo.x; g.y = g.stuckTo.y; }
      else { g.x += g.vx * dt; g.y += g.vy * dt; g.vx *= 0.94; g.vy *= 0.94; const hit = (state.enemies || new Array()).find(en => en && en.hp > 0 && Math.hypot(en.x - g.x, en.y - g.y) <= (en.r || 20) + 16); if(hit) g.stuckTo = hit; }
      if(g.fuse <= 0){
        josFx.push({ kind: "grenade_boom", x: g.x, y: g.y, r: 165, life: 0.55, maxLife: 0.55 }); state.shake = Math.max(state.shake || 0, 14);
        (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - g.x, en.y - g.y) <= 170 + (en.r || 20)){ const ka = Math.atan2(en.y - g.y, en.x - g.x); if(typeof damageEnemy === "function") damageEnemy(en, g.dmg, true, 720, ka); en.kbVx = Math.cos(ka) * 720; en.kbVy = Math.sin(ka) * 720; en.burnTimer = Math.max(en.burnTimer || 0, 3.5); en.burnDmg = Math.max(en.burnDmg || 0, 10); } });
        josGrenades.splice(i, 1);
      }
    }
    for(let i = josClackers.length - 1; i >= 0; i--){
      const c = josClackers.at(i); c.life -= dt; c.x += c.vx * dt; c.y += c.vy * dt;
      const hit = (state.enemies || new Array()).find(en => en && en.hp > 0 && Math.hypot(en.x - c.x, en.y - c.y) <= (en.r || 20) + 16);
      if(hit){
        if(typeof damageEnemy === "function") damageEnemy(hit, c.dmg, false, 220, Math.atan2(c.vy, c.vx));
        hit.stun = Math.max(hit.stun || 0, 0.42); josFx.push({ kind: "clacker_spark", x: c.x, y: c.y, r: 34, life: 0.22, maxLife: 0.22 });
        c.bounces--; if(c.bounces <= 0){ josClackers.splice(i, 1); continue; }
        const nxt = (state.enemies || new Array()).find(e2 => e2 && e2 !== hit && e2.hp > 0 && Math.hypot(e2.x - c.x, e2.y - c.y) <= 320);
        if(nxt){ const na = Math.atan2(nxt.y - c.y, nxt.x - c.x); c.vx = Math.cos(na) * 600; c.vy = Math.sin(na) * 600; } else { c.vx = -c.vx; c.vy = -c.vy; }
      }
      if(c.life <= 0) josClackers.splice(i, 1);
    }
    if(josSpool){
      josSpool.timer -= dt; const uqS = (s.uniques || {}); if(uqS.joseph_secret){ p.invuln = Math.max(p.invuln || 0, 0.15); josSpool.sparkTick = (josSpool.sparkTick || 0) + dt; if(josSpool.sparkTick >= 0.20){ josSpool.sparkTick = 0; josFx.push({ kind: "clacker_spark", x: p.x, y: p.y, r: 34, life: 0.35, maxLife: 0.35 }); (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= 55 && typeof damageEnemy === "function"){ damageEnemy(en, Math.round(josSpool.dmg * 0.45), false, 80, 0); en.stun = Math.max(en.stun || 0, 0.65); } }); } } const dist = Math.hypot(p.x - josSpool.x1, p.y - josSpool.y1);
      if(dist >= josSpool.maxLen || josSpool.timer <= 0){
        const ang = Math.atan2(p.y - josSpool.y1, p.x - josSpool.x1);
        const ex = dist >= josSpool.maxLen ? (josSpool.x1 + Math.cos(ang) * josSpool.maxLen) : p.x;
        const ey = dist >= josSpool.maxLen ? (josSpool.y1 + Math.sin(ang) * josSpool.maxLen) : p.y;
        josTraps.push({ x1: josSpool.x1, y1: josSpool.y1, x2: ex, y2: ey, life: 7.5 + (s.josWireDur || 0), tick: 0, dmg: josSpool.dmg }); if(s.uniques && s.uniques.joseph_secret){ const mx = (josSpool.x1 + ex) * 0.5, my = (josSpool.y1 + ey) * 0.5; (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - mx, en.y - my) <= 185){ en.x += (mx - en.x) * 0.55; en.y += (my - en.y) * 0.55; en.stun = Math.max(en.stun || 0, 1.1); } }); }
        josSpool = null; if(typeof addFloater === "function") addFloater(ex, ey - 38, "HAMON TRIPWIRE LOCKED!!", "#facc15");
      }
    }
    for(let i = josTraps.length - 1; i >= 0; i--){
      const tr = josTraps.at(i); tr.life -= dt; tr.tick += dt;
      if(tr.tick >= 0.35){
        tr.tick = 0; const vx = tr.x2 - tr.x1, vy = tr.y2 - tr.y1, len2 = vx * vx + vy * vy || 1;
        (state.enemies || new Array()).forEach(en => {
          if(!en || !(en.hp > 0)) return;
          const u = Math.max(0, Math.min(1, ((en.x - tr.x1) * vx + (en.y - tr.y1) * vy) / len2));
          const cx = tr.x1 + u * vx, cy = tr.y1 + u * vy;
          if(Math.hypot(en.x - cx, en.y - cy) <= (en.r || 20) + 16){
            if(typeof damageEnemy === "function") damageEnemy(en, tr.dmg, true, 120, Math.atan2(vy, vx));
            en.stun = Math.max(en.stun || 0, 1.15); en.burnTimer = Math.max(en.burnTimer || 0, 3.2); en.burnDmg = Math.max(en.burnDmg || 0, Math.round(tr.dmg * 0.45));
            josFx.push({ kind: "clacker_spark", x: en.x, y: en.y, r: 42, life: 0.28, maxLife: 0.28 }); if(s.josWireMult > 1){ (state.enemies || new Array()).forEach(e2 => { if(e2 && e2 !== en && e2.hp > 0 && Math.hypot(e2.x - en.x, e2.y - en.y) <= 115 && typeof damageEnemy === "function") damageEnemy(e2, Math.round(tr.dmg * 0.5), false, 0, 0); }); }
          }
        });
      }
      if(tr.life <= 0) josTraps.splice(i, 1);
    }
    for(let i = josDecoys.length - 1; i >= 0; i--){
      const dc = josDecoys.at(i); dc.life -= dt;
      (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - dc.x, en.y - dc.y) <= 240){ const pa = Math.atan2(dc.y - en.y, dc.x - en.x); en.x += Math.cos(pa) * 140 * dt; en.y += Math.sin(pa) * 140 * dt; } });
      if(dc.life <= 0){
        josFx.push({ kind: "grenade_boom", x: dc.x, y: dc.y, r: 155, life: 0.50, maxLife: 0.50 }); state.shake = Math.max(state.shake || 0, 12);
        (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - dc.x, en.y - dc.y) <= 160 && typeof damageEnemy === "function"){ damageEnemy(en, dc.dmg, true, 620, Math.atan2(en.y - dc.y, en.x - dc.x)); en.stun = Math.max(en.stun || 0, 1.2); } });
        josDecoys.splice(i, 1);
      }
    }
    if(josBiplane){
      josBiplane.t += dt; josBiplane.tick += dt; const bp = josBiplane, prog = Math.min(1, bp.t / bp.dur);
      bp.x = (p.x - 420) + prog * 840; bp.y = p.y - 110 + Math.sin(prog * 6.283) * 80;
      if(bp.tick >= 0.15){
        bp.tick = 0; bp.salvo = (bp.salvo || 0) + 1; const alive = (state.enemies || new Array()).filter(e => e && e.hp > 0);
        const tgt = alive.length ? alive.at(Math.floor(Math.random() * alive.length)) : { x: bp.x + (Math.random()-0.5)*160, y: bp.y + 110 + (Math.random()-0.5)*160 };
        const ix = tgt.x + (Math.random() - 0.5) * 44, iy = tgt.y + (Math.random() - 0.5) * 44;
        josFx.push({ kind: "biplane_strafe", x1: bp.x, y1: bp.y - 125, x2: ix, y2: iy, life: 0.26, maxLife: 0.26 }); state.shake = Math.max(state.shake || 0, 8);
        (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - ix, en.y - iy) <= 84 + (en.r || 20) && typeof damageEnemy === "function"){ damageEnemy(en, Math.round(bp.dmgBase), Math.random() < 0.28, 260, Math.atan2(en.y - iy, en.x - ix)); en.stun = Math.max(en.stun || 0, 0.45); if(s.josPlaneBombs && bp.salvo % 4 === 0){ en.burnTimer = Math.max(en.burnTimer || 0, 3.0); en.burnDmg = Math.max(en.burnDmg || 0, 10); } } }); if(s.uniques && s.uniques.joseph_aja && bp.salvo % 2 === 0){ josFx.push({ kind: "aja_beam_drop", x: bp.x, y1: bp.y - 115, y2: bp.y + 85, life: 0.28, maxLife: 0.28 }); (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - bp.x, en.y - (bp.y + 85)) <= 95 && typeof damageEnemy === "function"){ damageEnemy(en, Math.round(bp.dmgBase * 1.4), true, 160, 0); en.burnTimer = Math.max(en.burnTimer || 0, 3.0); en.burnDmg = Math.max(en.burnDmg || 0, 11); } }); }
      }
      if(bp.t >= bp.dur) josBiplane = null;
    }
  };
    window.drawJosephP2VFX = function(ctx){
    if(!isPart2Joseph()) return;
    const p = (typeof state !== "undefined" && state ? state.player : null);
    if(p && josSpool){
      ctx.save(); ctx.shadowColor = "#facc15"; ctx.shadowBlur = 14;
      ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 4.5; ctx.setLineDash(new Array(7, 5));
      ctx.beginPath(); ctx.moveTo(josSpool.x1, josSpool.y1); ctx.lineTo(p.x, p.y); ctx.stroke(); ctx.setLineDash(new Array());
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.strokeStyle = "rgba(250,204,21,0.32)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(josSpool.x1, josSpool.y1, josSpool.maxLen, 0, 6.283); ctx.stroke();
      ctx.fillStyle = "#4d5d2a"; ctx.strokeStyle = "#1a200d"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(josSpool.x1, josSpool.y1, 10.5, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#84cc16"; ctx.beginPath(); ctx.arc(josSpool.x1, josSpool.y1, 3.8, 0, 6.283); ctx.fill();
      ctx.restore();
    }
    josTraps.forEach(tr => {
      ctx.save(); ctx.globalAlpha = Math.min(0.95, tr.life * 0.55); ctx.shadowColor = "#facc15"; ctx.shadowBlur = 18;
      ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(tr.x1, tr.y1); ctx.lineTo(tr.x2, tr.y2); ctx.stroke();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.strokeStyle = "rgb(255,255,255)"; ctx.lineWidth = 1.4; ctx.stroke();
      const pegs = new Array({ x: tr.x1, y: tr.y1, cap: true }, { x: tr.x2, y: tr.y2, cap: false });
      pegs.forEach(pg => {
        ctx.fillStyle = pg.cap ? "#4d5d2a" : "#facc15"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(pg.x, pg.y, pg.cap ? 10.5 : 7, 0, 6.283); ctx.fill(); ctx.stroke();
      });
      ctx.restore();
    });
    josClackers.forEach(c => {
      ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(performance.now() * 0.03);
      ctx.shadowColor = "#facc15"; ctx.shadowBlur = 12; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.stroke();
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(-14, 0, 6.5, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(14, 0, 6.5, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    josGrenades.forEach(g => {
      ctx.save(); ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(g.x, g.y, 14 + Math.sin(performance.now()*0.04)*5, 0, 6.283); ctx.stroke();
      ctx.fillStyle = "#365314"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(g.x, g.y, 7.5, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.restore();
    });    for(let i = josFx.length - 1; i >= 0; i--){
      const f = josFx.at(i); f.life -= 0.016; if(f.life <= 0){ josFx.splice(i, 1); continue; }
      const t = 1 - (f.life / f.maxLife), al = Math.max(0, f.life / f.maxLife); ctx.save(); ctx.globalAlpha = al;
      if(f.kind === "aja_laser"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle); ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 22;
        ctx.strokeStyle = "rgba(239,68,68,0.68)"; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(f.len, 0); ctx.stroke();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 10; ctx.stroke();
        ctx.strokeStyle = "rgb(255,255,255)"; ctx.lineWidth = 4; ctx.stroke();
      } else if(f.kind === "aja_beam_drop"){
        ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 24;
        ctx.strokeStyle = "rgba(239,68,68,0.72)"; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(f.x, f.y1); ctx.lineTo(f.x, f.y2); ctx.stroke();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 14; ctx.stroke();
        ctx.fillStyle = "rgba(250,204,21,0.65)"; ctx.beginPath(); ctx.arc(f.x, f.y2, 54 * (0.4 + t * 0.6), 0, 6.283); ctx.fill();
      } else if(f.kind === "tommy_slug"){
        const dist = f.spd * (t * f.maxLife), bx = f.x + Math.cos(f.angle)*dist, by = f.y + Math.sin(f.angle)*dist;
        const tx = f.x + Math.cos(f.angle)*Math.max(0, dist - 54), ty = f.y + Math.sin(f.angle)*Math.max(0, dist - 54);
        ctx.shadowColor = "#facc15"; ctx.shadowBlur = 10; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4.2;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(bx, by); ctx.stroke();
        ctx.strokeStyle = "rgb(255,255,255)"; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = "rgb(255,255,255)"; ctx.beginPath(); ctx.arc(bx, by, 3.2, 0, 6.283); ctx.fill();
      } else if(f.kind === "tommy_cone"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle); const cr = f.r * (0.45 + t * 0.65);
        const cg = ctx.createRadialGradient(0, 0, 12, 0, 0, cr);
        cg.addColorStop(0, "rgba(254,240,138,0.62)"); cg.addColorStop(0.65, "rgba(250,204,21,0.26)"); cg.addColorStop(1, "rgba(249,115,22,0)");
        ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, cr, -0.58, 0.58); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(0, 0, cr, -0.58, 0.58); ctx.stroke();
      } else if(f.kind === "grenade_boom"){
        const cr = f.r * (0.35 + t * 0.78); ctx.shadowColor = "#f97316"; ctx.shadowBlur = 22;
        const g = ctx.createRadialGradient(f.x, f.y, 8, f.x, f.y, cr);
        g.addColorStop(0, "rgba(255,255,255,0.92)"); g.addColorStop(0.45, "rgba(250,204,21,0.72)"); g.addColorStop(0.8, "rgba(234,88,12,0.45)"); g.addColorStop(1, "rgba(185,28,28,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, cr, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5; ctx.stroke();
      } else if(f.kind === "clacker_spark"){
        ctx.shadowColor = "#facc15"; ctx.shadowBlur = 12; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (0.4 + t * 0.7), 0, 6.283); ctx.stroke();
      } else if(f.kind === "next_line_pose"){
        const pl = state.player || f, ang = pl.angle || f.angle || 0; ctx.translate(pl.x, pl.y); ctx.shadowColor = "#facc15"; ctx.shadowBlur = 18;
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3; ctx.beginPath();
        for(let s = 0; s < 8; s++){ const sa = (s / 8) * 6.283 + t * 3.5, sr = 46 + Math.sin(t * 14) * 4; if(s === 0) ctx.moveTo(Math.cos(sa)*sr, Math.sin(sa)*sr); else ctx.lineTo(Math.cos(sa)*sr, Math.sin(sa)*sr); }
        ctx.closePath(); ctx.stroke();
        ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 36, 0, 6.283); ctx.stroke();
        ctx.fillStyle = "rgb(255,255,255)"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-58, -72, 116, 22, 8); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-6, -50); ctx.lineTo(0, -40); ctx.lineTo(8, -50); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#090d16"; ctx.font = "900 10px sans-serif"; ctx.textAlign = "center"; ctx.fillText("NEXT YOU'LL SAY...", 0, -57);
        ctx.fillStyle = "#c084fc"; ctx.font = "900 13px sans-serif"; ctx.fillText("ゴ", -38, -24 + Math.sin(t*10)*4); ctx.fillText("ゴ", 38, -18 - Math.sin(t*10)*4);
      } else if(f.kind === "counter_beam"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle); ctx.shadowColor = "#facc15"; ctx.shadowBlur = 24;
        ctx.strokeStyle = "rgba(192,132,252,0.72)"; ctx.lineWidth = 38; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(f.len, 0); ctx.stroke();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 18; ctx.stroke(); ctx.strokeStyle = "rgb(255,255,255)"; ctx.lineWidth = 7; ctx.stroke();
        for(let r = 1; r <= 4; r++){ const rx = (f.len / 4.2) * r; ctx.strokeStyle = r % 2 === 0 ? "#fde047" : "#c084fc"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(rx, 0, 8, 22 + r * 3, 0, 0, 6.283); ctx.stroke(); }
      } else if(f.kind === "taunt_ring"){
        const cr = f.r * (1 - t * 0.65); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(f.x, f.y, Math.max(12, cr), 0, 6.283); ctx.stroke();
      } else if(f.kind === "biplane_strafe"){
        ctx.shadowColor = "#facc15"; ctx.shadowBlur = 14; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(f.x1 - 10, f.y1); ctx.lineTo(f.x2 - 7, f.y2); ctx.moveTo(f.x1 + 10, f.y1); ctx.lineTo(f.x2 + 7, f.y2); ctx.stroke();
        ctx.strokeStyle = "rgb(255,255,255)"; ctx.lineWidth = 1.8; ctx.stroke();
        const er = 42 * (0.35 + t * 0.75);
        const eg = ctx.createRadialGradient(f.x2, f.y2, 4, f.x2, f.y2, er);
        eg.addColorStop(0, "rgba(255,255,255,0.92)"); eg.addColorStop(0.45, "rgba(250,204,21,0.75)"); eg.addColorStop(0.8, "rgba(234,88,12,0.45)"); eg.addColorStop(1, "rgba(185,28,28,0)");
        ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(f.x2, f.y2, er, 0, 6.283); ctx.fill(); ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 3; ctx.stroke();
      }
      ctx.restore();
    }
    for(let i = josDecoys.length - 1; i >= 0; i--){
      const dc = josDecoys.at(i); dc.life -= 0.016;
      (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - dc.x, en.y - dc.y) <= 240){ const pa = Math.atan2(dc.y - en.y, dc.x - en.x); en.x += Math.cos(pa) * 140 * 0.016; en.y += Math.sin(pa) * 140 * 0.016; } });
      if(dc.life <= 0){
        josFx.push({ kind: "grenade_boom", x: dc.x, y: dc.y, r: 155, life: 0.50, maxLife: 0.50 }); state.shake = Math.max(state.shake || 0, 12);
        (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - dc.x, en.y - dc.y) <= 160 && typeof damageEnemy === "function"){ damageEnemy(en, dc.dmg, true, 620, Math.atan2(en.y - dc.y, en.x - dc.x)); en.stun = Math.max(en.stun || 0, 1.2); } });
        josDecoys.splice(i, 1);
      }
    }
    josDecoys.forEach(dc => {
      ctx.save(); ctx.globalAlpha = 0.72; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 16;
      ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(dc.x, dc.y, 18 + Math.sin(performance.now()*0.03)*3, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#090d16"; ctx.font = "900 10px sans-serif"; ctx.textAlign = "center"; ctx.fillText("DECOY!", dc.x, dc.y - 24);
      ctx.restore();
    });
    if(josBiplane){
      const bx = josBiplane.x, by = josBiplane.y - 125; ctx.save();
      ctx.fillStyle = "rgba(9,13,22,0.34)"; ctx.beginPath(); ctx.ellipse(josBiplane.x, josBiplane.y + 52, 98, 38, 0, 0, 6.283); ctx.fill();
      (state.enemies || new Array()).forEach(en => {
        if(en && en.hp > 0 && Math.hypot(en.x - josBiplane.x, en.y - josBiplane.y) <= 290){
          ctx.strokeStyle = "rgba(239,68,68,0.8)"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(en.x, en.y, (en.r || 20) + 12, 0, 6.283); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(en.x - 18, en.y); ctx.lineTo(en.x + 18, en.y); ctx.moveTo(en.x, en.y - 18); ctx.lineTo(en.x, en.y + 18); ctx.stroke();
        }
      });
      ctx.translate(bx, by); ctx.rotate(Math.sin(josBiplane.t * 3.2) * 0.06); ctx.shadowColor = "rgba(0,0,0,0.55)"; ctx.shadowBlur = 18;
      ctx.fillStyle = "#ca8a04"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.roundRect(-24, -84, 34, 168, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#4d5d2a"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(-84, -7); ctx.lineTo(54, -17); ctx.quadraticCurveTo(76, -15, 78, 0); ctx.quadraticCurveTo(76, 15, 54, 17); ctx.lineTo(-84, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#b91c1c"; ctx.beginPath(); ctx.moveTo(-78, -3); ctx.lineTo(56, -8); ctx.lineTo(56, 8); ctx.lineTo(-78, 3); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-88, -38, 24, 76, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#b91c1c"; ctx.fillRect(-86, -34, 7, 68); ctx.fillStyle = "#f8fafc"; ctx.fillRect(-79, -34, 6, 68); ctx.fillStyle = "#1d4ed8"; ctx.fillRect(-73, -34, 6, 68);
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.roundRect(-12, -98, 44, 196, 10); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(120,53,15,0.35)"; ctx.lineWidth = 1.4;
      for(let rib = -84; rib <= 84; rib += 16){ ctx.beginPath(); ctx.moveTo(-10, rib); ctx.lineTo(30, rib); ctx.stroke(); }
      const rSigns = new Array(-1, 1);
      rSigns.forEach(sd => { const ry = sd * 74; ctx.fillStyle = "#1d4ed8"; ctx.beginPath(); ctx.arc(10, ry, 14, 0, 6.283); ctx.fill(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(10, ry, 9.5, 0, 6.283); ctx.fill(); ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(10, ry, 5, 0, 6.283); ctx.fill(); });
      ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.ellipse(-26, 0, 12, 8.5, 0, 0, 6.283); ctx.ellipse(-4, 0, 12, 8.5, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.roundRect(56, -15, 22, 30, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1e293b"; ctx.fillRect(62, -9, 22, 4); ctx.fillRect(62, 5, 22, 4);
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(86, -7, 4 + Math.random()*3, 0, 6.283); ctx.arc(86, 7, 4 + Math.random()*3, 0, 6.283); ctx.fill();
      ctx.fillStyle = "rgba(248,250,252,0.45)"; ctx.beginPath(); ctx.ellipse(81, 0, 4.5, 36, 0, 0, 6.283); ctx.fill();
      ctx.restore();
    }
  };
  function drawJosephStyledArm(ctx, x0, y0, len){
    ctx.save();
    const armG = ctx.createLinearGradient(x0, y0 - 5, x0 + len, y0 + 5);
    armG.addColorStop(0, "#b88456"); armG.addColorStop(0.5, "#e2b487"); armG.addColorStop(1, "#cfa072");
    ctx.fillStyle = armG; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(x0, y0 - 4.6, len, 9.2, 4.3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(120,53,15,0.5)"; ctx.lineWidth = 1.15;
    ctx.beginPath(); ctx.moveTo(x0 + 3, y0); ctx.lineTo(x0 + len * 0.56, y0); ctx.stroke();
    const gLen = Math.min(len * 0.52, 13.5), gx = x0 + len - gLen;
    ctx.fillStyle = "#4d5d2a"; ctx.strokeStyle = "#1a200d"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.roundRect(gx - 2.6, y0 - 4.8, 3.2, 9.6, 1.4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1c1917"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.25; ctx.beginPath(); ctx.roundRect(gx, y0 - 4.9, gLen, 9.8, 2.8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3f3f46"; ctx.fillRect(gx + 1.5, y0 - 5.2, 3.6, 10.4);
    ctx.fillStyle = "#e2b487"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.15; ctx.beginPath(); ctx.roundRect(x0 + len - 2, y0 - 4.7, 7.6, 9.4, 2.6); ctx.fill(); ctx.stroke();
    const ks = new Array(-2.8, -0.9, 1.0, 2.9);
    ks.forEach(sy => { ctx.fillStyle = "#cfa072"; ctx.beginPath(); ctx.arc(x0 + len + 2.8, y0 + sy, 1.1, 0, 6.283); ctx.fill(); });
    ctx.fillStyle = "#e2b487"; ctx.beginPath(); ctx.roundRect(x0 + len + 4.5, y0 - 3.6, 3.5, 7.2, 1.8); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  window.drawPart2JosephModel = function(ctx, lReach, rReach, isBarr, standExtend){
    const t = performance.now() * 0.01; ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.44)"; ctx.beginPath(); ctx.ellipse(-2, 3, 21.5, 24.5, 0, 0, 6.283); ctx.fill();
    const auraR = (isBarr || standExtend > 0) ? 34 : 28;
    const auraG = ctx.createRadialGradient(0, 0, 5, 0, 0, auraR);
    auraG.addColorStop(0, "rgba(254,240,138,0.36)"); auraG.addColorStop(0.65, "rgba(250,204,21,0.18)"); auraG.addColorStop(1, "rgba(234,179,8,0)");
    ctx.fillStyle = auraG; ctx.beginPath(); ctx.arc(0, 0, auraR, 0, 6.283); ctx.fill();
    const wave = Math.sin(t) * 3.8;
    ctx.fillStyle = "#65a30d"; ctx.strokeStyle = "#1a200d"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-4, -9); ctx.quadraticCurveTo(-22, -19 + wave, -36, -12 - wave * 0.6); ctx.quadraticCurveTo(-25, -4 + wave * 0.5, -7, -3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-15, -12 + wave * 0.5); ctx.lineTo(-13, -6 + wave * 0.4); ctx.moveTo(-25, -13 + wave * 0.4); ctx.lineTo(-23, -7 + wave * 0.3); ctx.stroke();
    const kick = josTommyBurst ? (Math.sin(t * 9) * 2.5) : 0;
    if(josTommyBurst){
      ctx.save(); ctx.translate(10 - kick, 4);
      ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(-12, -3.5, 16, 7, 2.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(2, -4.2, 22, 8.4, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#334155"; ctx.fillRect(24, -2.5, 18, 5); ctx.strokeRect(24, -2.5, 18, 5);
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(15, 6.5, 7.5, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(46, 0, 7 + Math.random()*5, 0, 6.283); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(0, -18.8); ctx.rotate(0.68); drawJosephStyledArm(ctx, 0, 0, 27 - kick * 0.6); ctx.restore();
      ctx.save(); ctx.translate(0, 18.8); ctx.rotate(-0.35); drawJosephStyledArm(ctx, 0, 0, 21 - kick); ctx.restore();
    } else if(josCounterTimer > 0){
      ctx.save(); ctx.translate(-2, -18.8); ctx.rotate(-2.25); drawJosephStyledArm(ctx, 0, 0, 22); ctx.restore();
      ctx.save(); ctx.translate(4, 15.5); ctx.rotate(-0.24); drawJosephStyledArm(ctx, 0, 0, 31);
      ctx.fillStyle = "#e2b487"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(34, -2.0, 9.5, 4.0, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(45, 0, 4.2, 0, 6.283); ctx.fill(); ctx.restore();
    } else {
      const sides = new Array(-1, 1);
      sides.forEach(sd => { const rch = sd < 0 ? (lReach || 5) : (rReach || 5), wy = sd * 18.8; drawJosephStyledArm(ctx, 2, wy, 15.5 + rch * 0.85); });
    }
    const shSides = new Array(-1, 1);
    shSides.forEach(sd => {
      const wy = sd * 18.8, shG = ctx.createRadialGradient(-1, wy, 2, -1, wy, 10.5);
      shG.addColorStop(0, "#e2b487"); shG.addColorStop(1, "#b88456");
      ctx.fillStyle = shG; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(-1, wy, 9.6, 7.0, sd * 0.16, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    if(isBarr){
      const hands = new Array(-1, 1);
      hands.forEach(sd => {
        const rch = sd < 0 ? (lReach || 16) : (rReach || 16), cx = 26 + rch * 0.85, cy = sd * 18.8, spin = t * (sd < 0 ? 7.5 : -7.5);
        ctx.save(); ctx.translate(cx, cy); ctx.scale(1.15, 0.36);
        const blurG = ctx.createRadialGradient(0, 0, 4, 0, 0, 26);
        blurG.addColorStop(0, "rgba(255,255,255,0.78)"); blurG.addColorStop(0.45, "rgba(250,204,21,0.55)"); blurG.addColorStop(0.82, "rgba(148,163,184,0.36)"); blurG.addColorStop(1, "rgba(250,204,21,0)");
        ctx.fillStyle = blurG; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(0, 0, 22, spin, spin + 2.4); ctx.stroke();
        ctx.scale(1 / 1.15, 1 / 0.36);
        for(let b = 0; b < 2; b++){ const ba = spin + b * 3.1416, bx = Math.cos(ba) * 25, by = Math.sin(ba) * 8.5; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(bx, by); ctx.stroke(); ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(bx, by, 5.4, 0, 6.283); ctx.fill(); ctx.stroke(); }
        ctx.restore();
      });
    }
    const midG = ctx.createLinearGradient(-10, 0, 12, 0);
    midG.addColorStop(0, "#b88456"); midG.addColorStop(0.55, "#e2b487"); midG.addColorStop(1, "#cfa072");
    ctx.fillStyle = midG; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-10, -16.5, 22, 33, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(120,53,15,0.45)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(6, -12); ctx.lineTo(6, 12); ctx.moveTo(2, 0); ctx.lineTo(10, 0); ctx.stroke();
    const tankG = ctx.createLinearGradient(-12, -17, 8, 17);
    tankG.addColorStop(0, "#5f7334"); tankG.addColorStop(0.55, "#4d5d2a"); tankG.addColorStop(1, "#36421b");
    ctx.fillStyle = tankG; ctx.strokeStyle = "#1a200d"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(-11.5, -17.5, 19.5, 35, 7.5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(26,32,13,0.65)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-2, -14); ctx.lineTo(4.5, -5); ctx.moveTo(-2, 14); ctx.lineTo(4.5, 5); ctx.moveTo(0, -5); ctx.lineTo(0, 5); ctx.stroke();
    ctx.strokeStyle = "#292524"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(8.5, -15); ctx.lineTo(8.5, 15); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1; ctx.fillRect(6.8, -3.5, 3.6, 7); ctx.strokeRect(6.8, -3.5, 3.6, 7);
    ctx.fillStyle = "#84cc16"; ctx.strokeStyle = "#1a200d"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(-1.5, 0, 11.8, 13.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.3; ctx.beginPath(); ctx.arc(-1.5, 0, 11.4, -1.25, 1.25); ctx.stroke();
    ctx.fillStyle = "#4a2511"; ctx.strokeStyle = "#1c0d06"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-15.5, -4); ctx.lineTo(-10.5, -12.5); ctx.lineTo(-2, -13.5); ctx.lineTo(5.5, -10.5); ctx.lineTo(8.5, 0); ctx.lineTo(5.5, 10.5); ctx.lineTo(-2, 13.5); ctx.lineTo(-10.5, 12.5); ctx.lineTo(-15.5, 4); ctx.lineTo(-12.5, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e2b487"; ctx.beginPath(); ctx.arc(3.5, 0, 8.9, -1.28, 1.28); ctx.fill();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.3; ctx.beginPath(); ctx.arc(1.2, 0, 10.7, -1.42, 1.42); ctx.stroke();
    ctx.strokeStyle = "#15803d"; ctx.lineWidth = 2.5; ctx.setLineDash(new Array(3.5, 3.5)); ctx.beginPath(); ctx.arc(1.2, 0, 10.7, -1.42, 1.42); ctx.stroke(); ctx.setLineDash(new Array());
    ctx.fillStyle = "#3e1d0d"; ctx.beginPath(); ctx.moveTo(2, -9); ctx.lineTo(10.5, -6); ctx.lineTo(6, -3); ctx.moveTo(4, -2); ctx.lineTo(12.5, 0); ctx.lineTo(4, 2); ctx.moveTo(2, 9); ctx.lineTo(10.5, 6); ctx.lineTo(6, 3); ctx.fill();
    ctx.restore();
  };
  if(typeof renderMenuSelectors === "function") renderMenuSelectors();
  window.addEventListener("load", () => { if(typeof renderMenuSelectors === "function") renderMenuSelectors(); });
})();





