(function(){
  const dioP3Fx = new Array(), dioP3Drops = new Array();
  let knifeThrowSeq = null, dioDonutSeq = null, _dioPrevM1 = 0;
  window.isPart3DioPlayer = () => !!(typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "dio");
  window.isDioP3GreatestHigh = () => !!(isPart3DioPlayer() && state.player && ((state.stats && state.stats.uniques && state.stats.uniques.dio_greatest_high) || state.player.hp <= state.player.maxHp * 0.50));
  window.getDioP3KnifeAnim = () => knifeThrowSeq; window.isDioP3DonutImpaling = () => !!(isPart3DioPlayer() && dioDonutSeq);
  function spawnKnifeFan(p, ang, count, spread, dmg, inTs){
    const s = state.stats || {};
    for(let i = 0; i < count; i++){
      const ka = ang + (count === 1 ? 0 : (i / (count - 1) - 0.5) * spread);
      if(state.projectiles) state.projectiles.push({
        fromPlayer: true, suspendedInTs: !!inTs, shape: "knife",
        x: p.x + Math.cos(ka) * 28, y: p.y + Math.sin(ka) * 28,
        vx: Math.cos(ka) * 940, vy: Math.sin(ka) * 940, heavyKnife: true,
        r: 7, dmg: dmg, color: "#fbbf24", life: 1.65,
        pierce: (s.uniques && (s.uniques.dio_knives || s.uniques.dio_checkmate)) ? 2 : 1
      });
    }
  }
  window.onDioP3PrimaryAttack = function(p, isThird){
    if(!isPart3DioPlayer() || !p || !isThird) return;
    const s = state.stats || {}, u = s.uniques || {};
    if(u.dio_checkmate){
      const kd = Math.round(18 * (s.dmgMult || 1));
      if(state.projectiles) state.projectiles.push({ fromPlayer: true, shape: "knife", x: p.x + Math.cos(p.angle)*34, y: p.y + Math.sin(p.angle)*34, vx: Math.cos(p.angle)*900, vy: Math.sin(p.angle)*900, r: 7, dmg: kd, color: "#facc15", life: 1.4, pierce: 2 });
    }
    if(u.dio_greatest_high){ if(state.effects) state.effects.push({ type: "ring", x: p.x + Math.cos(p.angle)*48, y: p.y + Math.sin(p.angle)*48, r: 44, maxR: 44, color: "#ef4444", life: 0.22, maxLife: 0.22 });
      const tx = p.x + Math.cos(p.angle)*56, ty = p.y + Math.sin(p.angle)*56;
      dioP3Fx.push({ kind: "donut_impale", x: tx, y: ty, angle: p.angle, life: 0.22, maxLife: 0.22 });
      let hitCount = 0;
      (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - tx, en.y - ty) <= 68) hitCount++; });
      if(hitCount > 0){ const h = Math.max(2, Math.round(4 * hitCount)); p.hp = Math.min(p.maxHp, p.hp + h); }
    }
  };
  window.handleDioP3Skill = function(key, sk, p, lockedAngle){
    const s = state.stats || {};
    if(key === "X" || key === "C"){
      if(!state.debugInfCd){
        if((p.stam || 0) < (sk.stam || 0)){
          if(typeof addFloater === "function") addFloater(p.x, p.y - 28, "NEED " + sk.stam + " STAMINA!", "#ef4444");
          return true;
        }
        p.stam -= (sk.stam || 0);
        const cdScale = Math.max(0.30, (s.cdrMult || 1) * (1 - (s.cdr || 0)));
        if(p.cds) p.cds[key] = (sk.cd || 6) * cdScale;
      }
    }
    if(key === "X"){
      const inTs = (state.timeStopTimer || 0) > 0;
      const baseCnt = (s.uniques && (s.uniques.dio_knives || s.uniques.dio_checkmate)) ? 7 : (3 + Math.floor((s.extraProj || 0) * 0.5));
      const dmg = Math.round((sk.dmg || 22) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
      knifeThrowSeq = { t: 0, dur: 0.84, angle: lockedAngle, rThrown: false, lThrown: false, cnt: Math.max(3, baseCnt), dmg: Math.round(dmg * 0.55), inTs: inTs }; if(state.effects) state.effects.push({ type: "ring", x: p.x, y: p.y, r: 54, color: "#facc15", life: 0.28, maxLife: 0.28 });
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash");
      if(inTs && (s.uniques && s.uniques.dio_checkmate)){ const mx = typeof mouse !== "undefined" ? mouse.x : p.x + Math.cos(lockedAngle)*160, my = typeof mouse !== "undefined" ? mouse.y : p.y + Math.sin(lockedAngle)*160; for(let k = 0; k < 6; k++){ const ra = (k / 6) * 6.283, kx = mx + Math.cos(ra)*95, ky = my + Math.sin(ra)*95, ia = Math.atan2(my - ky, mx - kx); if(state.projectiles) state.projectiles.push({ fromPlayer: true, suspendedInTs: true, shape: "knife", x: kx, y: ky, vx: Math.cos(ia)*940, vy: Math.sin(ia)*940, r: 7, dmg: dmg, color: "#facc15", life: 1.75, pierce: 2 }); } if(p.cds && p.cds.X > 0) p.cds.X *= 0.50; }
      if(inTs && (s.dioTsKnifeSpam || 0) > 0){
        const cdSlot = state.skillCooldowns || state.cooldowns;
        if(cdSlot && cdSlot.X > 0) cdSlot.X *= Math.pow(0.80, s.dioTsKnifeSpam);
      }
      return true;
    }
    if(key === "C"){
      const range = 265 * (1 + (s.aoeScale || 0)), cw = (typeof canvas !== "undefined" ? canvas.width : 1200), ch = (typeof canvas !== "undefined" ? canvas.height : 720);
      let best = null, bestD = 95;
      const aimX = p.x + Math.cos(lockedAngle) * Math.min(range, 165), aimY = p.y + Math.sin(lockedAngle) * Math.min(range, 165);
      (state.enemies || new Array()).forEach(en => {
        if(!en || en.hp <= 0) return;
        const distFromDio = Math.hypot(en.x - p.x, en.y - p.y);
        if(distFromDio > range) return;
        const d = Math.hypot(en.x - aimX, en.y - aimY);
        if(d < bestD){ best = en; bestD = d; }
      });
      if(!best){
        (state.enemies || new Array()).forEach(en => {
          if(!en || en.hp <= 0) return;
          const distFromDio = Math.hypot(en.x - p.x, en.y - p.y);
          if(distFromDio <= range && distFromDio < bestD + 180){ best = en; bestD = distFromDio - 180; }
        });
      }
      const dmg = Math.round((sk.dmg || 58) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
      if(best){
        if(state.effects) state.effects.push({ type: "ring", x: p.x, y: p.y, r: range, maxR: range, color: "rgba(250,204,21,0.45)", life: 0.32, maxLife: 0.32 });
        p.x = Math.max(50, Math.min(cw - 50, best.x - Math.cos(lockedAngle) * 84));
        p.y = Math.max(120, Math.min(ch - 140, best.y - Math.sin(lockedAngle) * 84));
        p.angle = Math.atan2(best.y - p.y, best.x - p.x);
        p.invuln = Math.max(p.invuln || 0, 1.25); p.standExtend = 1.15;
        best.stun = Math.max(best.stun || 0, 1.35); best.vx = 0; best.vy = 0;
        if(typeof damageEnemy === "function") damageEnemy(best, dmg, true, p.angle); else best.hp -= dmg;
        const healAmt = Math.round(dmg * (0.22 + (s.dioBloodDrainBonus || 0) + (isDioP3GreatestHigh() ? 0.08 : 0)));
        if(healAmt > 0) p.hp = Math.min(p.maxHp, p.hp + healAmt);
        dioDonutSeq = { target: best, t: 0, dur: 1.05, angle: p.angle, tick: 0 };
          if(s.uniques && s.uniques.dio_greatest_high){
            if(p.cds) p.cds.Z = 0;
            if((best.hp <= 0 || best.hp <= best.maxHp * 0.35) && p.cds) p.cds.C *= 0.25;
            if(state.effects) state.effects.push({ type: "ring", x: best.x, y: best.y, r: 150, maxR: 150, color: "#dc2626", life: 0.38, maxLife: 0.38 });
            (state.enemies || new Array()).forEach(oe => {
              if(oe && oe !== best && oe.hp > 0 && Math.hypot(oe.x - best.x, oe.y - best.y) <= 150){
                const sdmg = Math.round(dmg * 0.65);
                if(typeof damageEnemy === "function") damageEnemy(oe, sdmg, false, p.angle); else oe.hp -= sdmg;
                oe.stun = Math.max(oe.stun || 0, 0.75);
              }
            });
          }
        if(typeof addFloater === "function") addFloater(best.x, best.y - 44, "SHINEI!! DONUT IMPALE!! (+" + healAmt + " HP)", "#ef4444");
      } else {
        p.x = Math.max(50, Math.min(cw - 50, p.x + Math.cos(lockedAngle) * 180));
        p.y = Math.max(120, Math.min(ch - 140, p.y + Math.sin(lockedAngle) * 180));
        p.standExtend = 0.45;
        if(typeof addFloater === "function") addFloater(p.x, p.y - 38, "NO TARGET IN RANGE!", "#facc15");
      }
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
      state.shake = Math.max(state.shake || 0, 18); state.hitstop = Math.max(state.hitstop || 0, 0.075);
      return true;
    }
    return false;
  };
  window.stepDioP3 = function(dt){
    for(let i = dioP3Drops.length - 1; i >= 0; i--){
      const b = dioP3Drops.at(i); b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= 0.92; b.vy *= 0.92;
      if(b.life <= 0) dioP3Drops.splice(i, 1);
    }
    for(let i = dioP3Fx.length - 1; i >= 0; i--){
      const f = dioP3Fx.at(i); f.life -= dt;
      if(f.life <= 0) dioP3Fx.splice(i, 1);
    }
    if(!isPart3DioPlayer() || !state.player) return;
    const p = state.player;
    if(isDioP3GreatestHigh() && !p._dioGhTriggered){
      p._dioGhTriggered = true; state.shake = Math.max(state.shake || 0, 16);
      if(state.effects) state.effects.push({ type: "ring", x: p.x, y: p.y, r: 190, color: "#facc15", life: 0.55, maxLife: 0.55 });
      if(typeof addFloater === "function") addFloater(p.x, p.y - 50, "THIS IS THE GREATEST HIGH!!", "#facc15");
    } else if(!isDioP3GreatestHigh()){ p._dioGhTriggered = false; }
    if(dioDonutSeq){
      const ds = dioDonutSeq; ds.t += dt; ds.tick += dt;
      if(!ds.target || ds.target.hp <= 0 || ds.t >= ds.dur){
        if(ds.target && ds.target.hp > 0 && !ds.target.isDummy && (ds.target.mass || 1) < 900){ ds.target.kbVx = Math.cos(ds.angle) * 760; ds.target.kbVy = Math.sin(ds.angle) * 760; }
        dioDonutSeq = null;
      } else {
        p.vx = 0; p.vy = 0; p.standExtend = 0.85;
        if(!ds.target.isDummy && (ds.target.mass || 1) < 900){ ds.target.x = p.x + Math.cos(ds.angle) * 84; ds.target.y = p.y + Math.sin(ds.angle) * 84; }
        ds.target.vx = 0; ds.target.vy = 0; ds.target.stun = Math.max(ds.target.stun || 0, 0.35);
        if(ds.tick >= 0.05){
          ds.tick = 0;
          
          for(let b = 0; b < 4; b++){
            const ba = ds.angle + (Math.random() - 0.5) * 1.1, spd = 190 + Math.random() * 320;
            dioP3Drops.push({ x: ds.target.x, y: ds.target.y, vx: Math.cos(ba)*spd, vy: Math.sin(ba)*spd, r: 3.5 + Math.random()*3.5, life: 0.65, maxLife: 0.65 });
          }
        }
      }
    }
    if(knifeThrowSeq){
      const ks = knifeThrowSeq; ks.t += dt;
      if(!ks.rThrown && ks.t >= 0.30){ state.shake = Math.max(state.shake || 0, 10);
        ks.rThrown = true;
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_light");
        spawnKnifeFan(p, ks.angle, ks.cnt, 0.34, ks.dmg, ks.inTs);
        dioP3Fx.push({ kind: "hand_swipe", x: p.x, y: p.y, angle: ks.angle, dir: 1, life: 0.18, maxLife: 0.18 });
      }
      if(!ks.lThrown && ks.t >= 0.56){ state.shake = Math.max(state.shake || 0, 14); state.hitstop = Math.max(state.hitstop || 0, 0.045);
        ks.lThrown = true;
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
        spawnKnifeFan(p, ks.angle, ks.cnt, 0.20, ks.dmg, ks.inTs);
        dioP3Fx.push({ kind: "hand_swipe", x: p.x, y: p.y, angle: ks.angle, dir: -1, life: 0.18, maxLife: 0.18 });
      }
      if(ks.t >= ks.dur) knifeThrowSeq = null;
    }
  };
  window.drawDioP3HandProps = function(ctx, side, reach){
    if(!knifeThrowSeq) return;
    const ks = knifeThrowSeq;
    const released = (side === 1 ? ks.rThrown : ks.lThrown);
    if(released) return;
    ctx.save(); ctx.translate(12 + reach, 0); ctx.rotate(side * 0.18);
    for(let k = -1; k <= 1; k++){
      ctx.save(); ctx.rotate(k * 0.30);
      // Crimson-wrapped hilt + gold pommel ring + gold crossguard
      ctx.fillStyle = "#dc2626"; ctx.fillRect(-5, -1.8, 7, 3.6);
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(-6.5, 0, 2.2, 0, 6.283); ctx.fill();
      ctx.fillRect(2, -3.6, 2.4, 7.2);
      // Two-tone gleaming silver-white steel blade (bright upper bevel + shaded lower bevel)
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(4.4, -2.6); ctx.lineTo(25, 0); ctx.lineTo(4.4, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.moveTo(4.4, 0); ctx.lineTo(25, 0); ctx.lineTo(4.4, 2.6); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(4.4, -2.6); ctx.lineTo(25, 0); ctx.lineTo(4.4, 2.6); ctx.closePath(); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  };
  window.drawGoldTheWorldDonutPose = function(ctx, px, py, angle, scale){
    ctx.save(); ctx.translate(px, py); ctx.rotate(angle); ctx.scale(scale || 1, scale || 1);
    ctx.translate(36, 0);
    ctx.shadowColor = "#facc15"; ctx.shadowBlur = 16;
    // Left arm bent 90-deg outward to his left side (matching your sketch)
    ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-8, -34, 9, 16, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-8, -35, 22, 8.5, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#16a34a"; ctx.fillRect(9, -35, 3, 8.5);
    // Twisted muscular golden torso + twin silver oxygen tanks + green heart crests
    ctx.save(); ctx.rotate(-0.62);
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(-16, -12, 6, 9, 3); ctx.roundRect(-16, 3, 6, 9, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-12, -23, 24, 46, 8); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-2, -21, 8.5, 0, 6.283); ctx.arc(-2, 21, 8.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.arc(-2, -21, 3.4, 0, 6.283); ctx.arc(-2, 21, 3.4, 0, 6.283); ctx.fill();
    ctx.restore();
    // Normal-length muscular right arm driving straight into the front of the opponent's chest
    ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(2, -5.0, 32, 10.0, 4.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#16a34a"; ctx.fillRect(27, -5.0, 4, 10.0);
    // Clean solid golden triangular helmet crest (no green Y)
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-4, -10.5);
    ctx.quadraticCurveTo(9, -10.5, 16, 0);
    ctx.quadraticCurveTo(9, 10.5, -4, 10.5);
    ctx.quadraticCurveTo(-1, 0, -4, -10.5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  };
  window.drawDioP3VFX = function(ctx){
    if(dioDonutSeq && dioDonutSeq.target && dioDonutSeq.target.hp > 0){
      const en = dioDonutSeq.target, a = dioDonutSeq.angle;
      ctx.save(); ctx.translate(en.x, en.y); ctx.rotate(a);
      // Crimson exit-wound ring on back of torso
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(14, 0, 8.5, -1.2, 1.2); ctx.stroke();
      // Emerging lemon-gold gauntlet cuff + dark olive-slate fist with gold knuckle studs poking out the back of the enemy!
      ctx.fillStyle = "#fef08a"; ctx.strokeStyle = "#854d0e"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(10, -4.8, 7, 9.6, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#26302b"; ctx.strokeStyle = "#111815"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(20, 0, 6.2, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.fillRect(23.5, -3.4, 2.2, 6.8);
      ctx.fillStyle = "rgba(220,38,38,0.72)";
      ctx.beginPath(); ctx.arc(22, 0, 5.5, -1.15, 1.15); ctx.fill();
      ctx.restore();
    }
    dioP3Drops.forEach(b => {
      ctx.save(); ctx.globalAlpha = Math.max(0, b.life / b.maxLife);
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.fill();
      ctx.restore();
    });
    dioP3Fx.forEach(f => {
      const a = Math.max(0, f.life / f.maxLife); ctx.save(); ctx.globalAlpha = a;
      if(f.kind === "hand_swipe"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle);
        ctx.strokeStyle = "#fef08a"; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 12; ctx.lineWidth = 7.5 * a;
        ctx.beginPath(); ctx.arc(8, 0, 44, f.dir > 0 ? -0.95 : -0.15, f.dir > 0 ? 0.15 : 0.95); ctx.stroke();
      } else if(f.kind === "donut_impale"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle);
        const cg = ctx.createLinearGradient(0, 0, 86, 0);
        cg.addColorStop(0, "rgba(220,38,38,0.95)"); cg.addColorStop(0.65, "rgba(239,68,68,0.65)"); cg.addColorStop(1, "rgba(127,29,29,0)");
        ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(86, -34); ctx.lineTo(86, 34); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#fca5a5"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(4, 0, 22, -1.0, 1.0); ctx.stroke();
      }
      ctx.restore();
    });
  };
})();
