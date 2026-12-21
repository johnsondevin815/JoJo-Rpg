(function(){
  window.isShadowDioUnlocked = () => {
    try {
      if(typeof getArrowShopData === "function"){
        const d = getArrowShopData();
        return !!(d && d.shop && ((d.shop.skins && d.shop.skins.shadow_dio_echo) || (d.shop.auras && d.shop.auras.shadow_dio_echo)));
      }
    } catch(e){}
    return false;
  };
  (function syncSavedDioEchoSkin(){
    try {
      const saved = localStorage.getItem("jojo_dio_echo_skin");
      if(saved === "shadow" || saved === "gold"){ window.dioEchoSkin = saved; return; }
      if(typeof getArrowShopData === "function"){
        const d = getArrowShopData();
        if(d && d.shop && (d.shop.equippedSkin === "shadow_dio_echo" || d.shop.equippedAura === "shadow_dio_echo")) window.dioEchoSkin = "shadow";
      }
    } catch(e){}
  })();
  window.isShadowDioSelected = () => {
    if(!window.dioEchoSkin && isShadowDioUnlocked()){
      try {
        const saved = localStorage.getItem("jojo_dio_echo_skin");
        if(saved === "shadow") window.dioEchoSkin = "shadow";
        else if(typeof getArrowShopData === "function" && getArrowShopData()?.shop?.equippedAura === "shadow_dio_echo") window.dioEchoSkin = "shadow";
      } catch(e){}
    }
    return !!(typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "dio" && window.dioEchoSkin === "shadow" && isShadowDioUnlocked());
  };
  const shFx = new Array(), shDrops = new Array();
  let shKnifeSeq = null, shStandLunge = null;
  window.getShadowDioKnifeAnim = () => shKnifeSeq;
  window.drawShadowDioModel = function(ctx, standExtend, isBarraging){
    const frame16 = Math.floor(performance.now() / 62.5);
    const t16 = frame16 * 0.5;
    const wave = Math.sin(t16) * 4.2;
    const p = (typeof state !== "undefined" && state.player) ? state.player : {};
    const step = p.comboStep || 0;
    const isM1Finisher = (standExtend > 0 && !isBarraging && step === 3);
    const isBarrageEnd = (isBarraging && (p.barrageTimer || 0) > 0 && (p.barrageTimer || 0) <= 0.16);
    const dioPunching = ((standExtend > 0 && !isM1Finisher) || (isBarraging && !isBarrageEnd));
    ctx.save();
    // 1. Trailing Emerald-Green Waist Sash Loop (HFTF sprite)
    ctx.strokeStyle = "#14532d"; ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.moveTo(-6, -15); ctx.quadraticCurveTo(-22, -21 + wave * 0.6, -27, -12 + wave);
    ctx.moveTo(-6, 15); ctx.quadraticCurveTo(-20, 20 - wave * 0.6, -24, 12 - wave); ctx.stroke();
    ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-6, -15); ctx.quadraticCurveTo(-21, -20 + wave * 0.6, -26, -12 + wave); ctx.stroke();
    // 2. Shadow DIO's Own Fists (M1 Hits 1-2 & Barrage) + Black Wrist Bracers + Knife Throw Rotation
    const _ka = shKnifeSeq;
    const tStepped = _ka ? (Math.floor(_ka.t * 16) / 16) : 0;
    const pulse = Math.sin(performance.now() * 0.055);
    const _m1Off = (typeof getM1PunchOffsets === "function") ? getM1PunchOffsets((standExtend > 0 && !isM1Finisher) ? standExtend : 0, isBarraging && !isBarrageEnd, pulse, 5, 28, 40) : { l: 5, r: 5 };
    [[-1, _m1Off.l], [1, _m1Off.r]].forEach(([side, reach]) => {
      let rot = 0;
      if(_ka){
        if(side === 1) rot = tStepped < 0.30 ? Math.min(1.25, (tStepped / 0.16) * 1.25) : (tStepped < 0.46 ? 1.25 - ((tStepped - 0.30) / 0.16) * 1.95 : -0.70 * Math.max(0, 1 - (tStepped - 0.46) / 0.25));
        else rot = tStepped < 0.56 ? -Math.min(1.25, (tStepped / 0.16) * 1.25) : (tStepped < 0.72 ? -1.25 + ((tStepped - 0.56) / 0.16) * 1.95 : 0.70 * Math.max(0, 1 - (tStepped - 0.72) / 0.12));
        reach = 11;
      }
      ctx.save(); ctx.translate(-2, side * 19.5); ctx.rotate(rot);
      const upperLen = 11 + reach * 0.42;
      const armGrad = ctx.createLinearGradient(-3, 0, upperLen + 10 + reach * 0.55, 0);
      armGrad.addColorStop(0, "#c28848"); armGrad.addColorStop(1, "#eab676");
      ctx.fillStyle = armGrad; ctx.strokeStyle = "#1c1008"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-3, -4.2, upperLen, 8.4, 4); ctx.fill(); ctx.stroke();
      const bx = upperLen - 3;
      ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(bx, -3.8, 6 + reach * 0.55, 7.6, 3); ctx.fill(); ctx.stroke();
      const fx = bx + 6 + reach * 0.55;
      ctx.fillStyle = "#eab676"; ctx.beginPath(); ctx.arc(fx, 0, (isBarraging || standExtend > 0) ? 5.0 : 4.4, 0, 6.283); ctx.fill(); ctx.stroke();
      if(_ka && !(side === 1 ? _ka.rThrown : _ka.lThrown)){
        ctx.save(); ctx.translate(fx, 0); ctx.rotate(side * 0.18);
        for(let k = -1; k <= 1; k++){
          ctx.save(); ctx.rotate(k * 0.30);
          ctx.fillStyle = "#dc2626"; ctx.fillRect(-5, -1.8, 7, 3.6);
          ctx.fillStyle = "#c084fc"; ctx.fillRect(2, -3.6, 2.4, 7.2);
          ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(4.4, -2.5); ctx.lineTo(24, 0); ctx.lineTo(4.4, 2.5); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }
      ctx.restore();
    });
    const torsoGrad = ctx.createLinearGradient(-11, 0, 11, 0);
    torsoGrad.addColorStop(0, "#b87a3d"); torsoGrad.addColorStop(0.55, "#eab676"); torsoGrad.addColorStop(1, "#f3c78b");
    ctx.fillStyle = torsoGrad; ctx.strokeStyle = "#1c1008"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.roundRect(-11, -21, 22, 42, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d99b56";
    ctx.beginPath(); ctx.arc(-2, -19.5, 7.6, 0, 6.283); ctx.arc(-2, 19.5, 7.6, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#15803d"; ctx.fillRect(-11, -18, 4.5, 36);
    // 4. Shadowed Lower Face + Exact Sketch Spiky Top-Layer Hair Blades & Side Bangs (image_bMXFsN)
    ctx.fillStyle = "#1c0a00"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(6.8, 0, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
    // Base blonde head fill under the spiky blades
    ctx.fillStyle = "#fde047";
    ctx.beginPath(); ctx.arc(3.0, 0, 8.8, 0.95, 5.33); ctx.closePath(); ctx.fill();
    // Two pointed diamond front side-bangs framing the shadowed brow (left/right edges of face in sketch)
    [-1, 1].forEach(sd => {
      ctx.fillStyle = "#fef08a"; ctx.strokeStyle = "#854d0e"; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(8.2, sd * 2.2);
      ctx.lineTo(12.2, sd * 6.8);
      ctx.lineTo(7.2, sd * 9.5);
      ctx.lineTo(5.8, sd * 5.2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    // Full top layer of long overlapping spiky anime hair blades covering the entire crown (back-to-front layered)
    const blades = [
      { bx: 4.5, by: -5.5, tx: -6.5,  ty: -13.5, w: 2.3, col: "#facc15" },
      { bx: 4.5, by:  5.5, tx: -6.5,  ty:  13.5, w: 2.3, col: "#facc15" },
      { bx: 6.2, by: -4.2, tx: -15.5, ty: -9.5,  w: 2.5, col: "#fde047" },
      { bx: 6.2, by:  4.2, tx: -15.5, ty:  9.5,  w: 2.5, col: "#fde047" },
      { bx: 7.4, by: -2.6, tx: -19.0, ty: -5.2 + wave * 0.18, w: 2.6, col: "#fef08a" },
      { bx: 7.4, by:  2.6, tx: -19.0, ty:  5.2 + wave * 0.18, w: 2.6, col: "#fef08a" },
      { bx: 8.0, by: -1.1, tx: -17.5, ty: -1.8 + wave * 0.22, w: 2.4, col: "#fef9c3" },
      { bx: 8.0, by:  1.1, tx: -20.5, ty:  1.4 + wave * 0.25, w: 2.6, col: "#fef9c3" }
    ];
    blades.forEach(bl => {
      ctx.fillStyle = bl.col; ctx.strokeStyle = "#854d0e"; ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(bl.bx, bl.by);
      ctx.lineTo((bl.bx + bl.tx) * 0.48, bl.by - bl.w);
      ctx.lineTo(bl.tx, bl.ty);
      ctx.lineTo((bl.bx + bl.tx) * 0.48, bl.by + bl.w);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  };
  window.drawShadowTheWorldStand = function(ctx, px, py, angle, barraging, standExtend, pulse, scale){
    const p = (typeof state !== "undefined" && state.player) ? state.player : {};
    const sentForward = ((p._shDioStandFinisherTimer || 0) > 0);
    const frame16 = Math.floor(performance.now() / 62.5);
    const bob16 = Math.round(Math.sin(frame16 * 0.7) * 2.5);
    const isOut = (shStandLunge && shStandLunge.state === "out");
    const isImpale = (shStandLunge && shStandLunge.state === "impale");
    ctx.save(); ctx.translate(px, py); ctx.rotate(angle); ctx.scale(scale || 1, scale || 1);
    let lx = sentForward ? 46 : -24, ly = (sentForward ? -4 : -18) + bob16;
    if(shStandLunge){
      const dAng = shStandLunge.angle - angle;
      lx = Math.cos(dAng) * shStandLunge.dist;
      ly = Math.sin(dAng) * shStandLunge.dist;
    }
    ctx.translate(lx, ly);
    if(shStandLunge) ctx.rotate(shStandLunge.angle - angle);
    const silGrad = ctx.createLinearGradient(0, -26, 0, 26);
    silGrad.addColorStop(0, "#f5d0fe"); silGrad.addColorStop(0.32, "#e879f9");
    silGrad.addColorStop(0.68, "#9333ea"); silGrad.addColorStop(1, "#3b0764");
    ctx.fillStyle = silGrad;
    if(isOut || isImpale || sentForward){
      // Exact sketch pose: Torso twisted ~38 deg into the thrust, left arm bent 90-deg behind head, right arm thrusting straight through the enemy!
      const twist = isOut ? -0.45 : -0.68;
      // Left bent guard arm (upper arm out to -18,-18, forearm bent forward along -24)
      ctx.save(); ctx.translate(-6, -12);
      ctx.beginPath(); ctx.roundRect(-14, -14, 10, 18, 4); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-14, -18, 22, 9, 4); ctx.fill();
      ctx.restore();
      // Twisted muscular torso + twin oxygen tanks
      ctx.save(); ctx.rotate(twist);
      ctx.beginPath(); ctx.roundRect(-16, -12, 6, 9, 3); ctx.roundRect(-16, 3, 6, 9, 3); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-12, -23, 24, 46, 8); ctx.fill();
      ctx.beginPath(); ctx.arc(-2, -21, 8.5, 0, 6.283); ctx.arc(-2, 21, 8.5, 0, 6.283); ctx.fill();
      ctx.restore();
      // Right thrusting arm driving straight forward through the opponent's torso!
      const thrustReach = isOut ? 14 : 44;
      ctx.beginPath(); ctx.roundRect(2, -1, 16 + thrustReach, 10.5, 5); ctx.fill();
      ctx.beginPath(); ctx.arc(16 + thrustReach, 4.2, isOut ? 5.5 : 7.2, 0, 6.283); ctx.fill();
      // Head & flat-top crown
      ctx.beginPath(); ctx.arc(5, -2, 9.5, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.moveTo(3, -10); ctx.lineTo(13, -8); ctx.lineTo(13, 4); ctx.lineTo(3, 6); ctx.closePath(); ctx.fill();
    } else {
      // Idle stance hovering behind Shadow DIO
      [-1, 1].forEach(sd => {
        const ay = sd * 21;
        ctx.beginPath(); ctx.roundRect(-4, ay - 5, 20, 10, 4.5); ctx.fill();
        ctx.beginPath(); ctx.arc(18, ay, 4.8, 0, 6.283); ctx.fill();
      });
      ctx.beginPath(); ctx.roundRect(-16, -12, 6, 9, 3); ctx.roundRect(-16, 3, 6, 9, 3); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-12, -23, 24, 46, 8); ctx.fill();
      ctx.beginPath(); ctx.arc(-2, -21, 8.5, 0, 6.283); ctx.arc(-2, 21, 8.5, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(6, 0, 9.5, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.moveTo(4, -8); ctx.lineTo(14, -6); ctx.lineTo(14, 6); ctx.lineTo(4, 8); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = "rgba(46, 16, 101, 0.36)";
    for(let dy = -22; dy <= 22; dy += 4){ ctx.fillRect(-16 + (Math.abs(dy) % 8 === 0 ? 2 : 0), dy, 54, 1.5); }
    ctx.restore();
  };
  function spawnShadowPortalKnives(p, lockedAngle, count, dmg, inTs){
    const mx = typeof mouse !== "undefined" ? mouse.x : p.x + Math.cos(lockedAngle) * 180;
    const my = typeof mouse !== "undefined" ? mouse.y : p.y + Math.sin(lockedAngle) * 180;
    shFx.push({ kind: "shadow_ring", x: mx, y: my, r: 96, life: 0.34, maxLife: 0.34 });
    for(let i = 0; i < count; i++){
      const pa = (i / count) * 6.283 + (inTs ? 0.35 : 0);
      const px = mx + Math.cos(pa) * 96, py = my + Math.sin(pa) * 96;
      const ka = Math.atan2(my - py, mx - px);
      if(state.projectiles) state.projectiles.push({
        fromPlayer: true, suspendedInTs: !!inTs, shape: "knife",
        x: px, y: py, vx: Math.cos(ka) * 920, vy: Math.sin(ka) * 920,
        r: 7, dmg: dmg, color: "#c084fc", life: 1.55, pierce: 2
      });
    }
  }
  window.onShadowDioPrimaryAttack = function(p, isThird){
    if(!isShadowDioSelected() || !isThird) return;
    const u = (state.stats && state.stats.uniques) ? state.stats.uniques : {};
    if(u.dio_greatest_high){
      const tx = p.x + Math.cos(p.angle) * 56, ty = p.y + Math.sin(p.angle) * 56;
      if(state.effects) state.effects.push({ type: "ring", x: tx, y: ty, r: 46, maxR: 46, color: "#ef4444", life: 0.24, maxLife: 0.24 });
      let hitAny = false;
      (state.enemies || new Array()).forEach(en => {
        if(en && en.hp > 0 && Math.hypot(en.x - tx, en.y - ty) <= 58){
          hitAny = true;
          const bonus = Math.round(24 * ((state.stats && state.stats.dmgMult) || 1));
          if(typeof damageEnemy === "function") damageEnemy(en, bonus, true, p.angle); else en.hp -= bonus;
        }
      });
      if(hitAny && p){
        p.hp = Math.min(p.maxHp, p.hp + 14);
        if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "+14 HP", "#22c55e");
      }
    }
  };
  window.handleShadowDioSkill = function(key, sk, p, lockedAngle){
    if(!isShadowDioSelected()) return false;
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
      const dmg = Math.round((sk.dmg || 22) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * 0.42);
      shKnifeSeq = { t: 0, dur: 0.84, angle: lockedAngle, rThrown: false, lThrown: false, cnt: Math.max(3, baseCnt), dmg: dmg, inTs: inTs };
      shFx.push({ kind: "shadow_ring", x: p.x, y: p.y, r: 58, life: 0.30, maxLife: 0.30 });
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash");
      if(inTs && ((s.dioTsKnifeSpam || 0) > 0 || (s.uniques && s.uniques.dio_checkmate)) && p.cds && p.cds.X > 0) p.cds.X *= 0.50;
      return true;
    }
    if(key === "C"){
      const maxRange = 285 * (1 + (s.aoeScale || 0));
      const dmg = Math.round((sk.dmg || 58) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
      shStandLunge = { state: "out", dist: 12, maxDist: maxRange, angle: lockedAngle, dmg: dmg, holdT: 0, target: null };
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash");
      return true;
    }
    return false;
  };
  window.stepShadowDio = function(dt){
    for(let i = shDrops.length - 1; i >= 0; i--){ const b = shDrops.at(i); b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt; if(b.life <= 0) shDrops.splice(i, 1); }
    for(let i = shFx.length - 1; i >= 0; i--){ const f = shFx.at(i); f.life -= dt; if(f.life <= 0) shFx.splice(i, 1); }
    if(!isShadowDioSelected() || !state.player) return; if(state.player._shDioStandFinisherTimer > 0) state.player._shDioStandFinisherTimer = Math.max(0, state.player._shDioStandFinisherTimer - dt); if(state.player.barrageTimer > 0 && state.player.barrageTimer <= 0.16) state.player._shDioStandFinisherTimer = 0.24;
    const p = state.player;
    if(shStandLunge){
      const sl = shStandLunge, s = state.stats || {};
      if(sl.state === "out"){
        sl.dist += 980 * dt;
        const sx = p.x + Math.cos(sl.angle) * sl.dist, sy = p.y + Math.sin(sl.angle) * sl.dist;
        let hitEn = null;
        (state.enemies || new Array()).forEach(en => {
          if(!hitEn && en && en.hp > 0 && Math.hypot(en.x - sx, en.y - sy) <= 44) hitEn = en;
        });
        if(hitEn){
          sl.state = "impale"; sl.holdT = 0.45; sl.sprayT = 0; sl.target = hitEn; sl.dist = Math.max(20, Math.hypot(hitEn.x - p.x, hitEn.y - p.y) - 34); shFx.push({ kind: "blood_gush", x: hitEn.x, y: hitEn.y, angle: sl.angle, life: 0.45, maxLife: 0.45 });
          if(s.uniques && s.uniques.dio_greatest_high){
            if(p.cds) p.cds.Z = 0;
            if((hitEn.hp <= 0 || hitEn.hp <= hitEn.maxHp * 0.35) && p.cds) p.cds.C *= 0.25;
            if(state.effects) state.effects.push({ type: "ring", x: hitEn.x, y: hitEn.y, r: 150, maxR: 150, color: "#dc2626", life: 0.38, maxLife: 0.38 });
            (state.enemies || new Array()).forEach(oe => {
              if(oe && oe !== hitEn && oe.hp > 0 && Math.hypot(oe.x - hitEn.x, oe.y - hitEn.y) <= 150){
                const sdmg = Math.round(sl.dmg * 0.65);
                if(typeof damageEnemy === "function") damageEnemy(oe, sdmg, false, sl.angle); else oe.hp -= sdmg;
                oe.stun = Math.max(oe.stun || 0, 0.75);
              }
            });
          }
          hitEn.stun = Math.max(hitEn.stun || 0, 1.25 + (s.dioDonutStunBonus || 0));
          hitEn.vx = 0; hitEn.vy = 0;
          if(typeof damageEnemy === "function") damageEnemy(hitEn, sl.dmg, true, sl.angle); else hitEn.hp -= sl.dmg;
          const healAmt = Math.round(sl.dmg * (0.22 + (s.dioBloodDrainBonus || 0)));
          if(healAmt > 0) p.hp = Math.min(p.maxHp, p.hp + healAmt);
          if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
          state.shake = Math.max(state.shake || 0, 16); state.hitstop = Math.max(state.hitstop || 0, 0.06);
          shFx.push({ kind: "shadow_ring", x: hitEn.x, y: hitEn.y, r: 64, life: 0.35, maxLife: 0.35 });
          for(let b = 0; b < 14; b++){
            const ba = sl.angle + (Math.random() - 0.5) * 1.2, spd = 190 + Math.random() * 290;
            shDrops.push({ x: hitEn.x, y: hitEn.y, vx: Math.cos(ba)*spd, vy: Math.sin(ba)*spd, r: 3.5 + Math.random()*3.5, life: 0.65, maxLife: 0.65 });
          }
          if(typeof addFloater === "function") addFloater(hitEn.x, hitEn.y - 42, "SHADOW DONUT!! (+" + healAmt + " HP)", "#c084fc");
        } else if(sl.dist >= sl.maxDist){
          sl.state = "back";
        }
      } else if(sl.state === "impale"){
        sl.holdT -= dt; sl.sprayT = (sl.sprayT || 0) + dt; if(sl.target && sl.target.hp > 0 && sl.sprayT >= 0.05){ sl.sprayT = 0; for(let b = 0; b < 5; b++){ const ba = sl.angle + (Math.random() - 0.5) * 1.15, spd = 210 + Math.random() * 320; shDrops.push({ x: sl.target.x, y: sl.target.y, vx: Math.cos(ba)*spd, vy: Math.sin(ba)*spd, r: 3.5 + Math.random()*4, life: 0.68, maxLife: 0.68 }); } }
        if(sl.target && sl.target.hp > 0){ sl.target.vx = 0; sl.target.vy = 0; }
        if(sl.holdT <= 0){
          if(sl.target && sl.target.hp > 0 && !sl.target.isDummy && (sl.target.mass || 1) < 900){
            sl.target.kbVx = Math.cos(sl.angle) * 620; sl.target.kbVy = Math.sin(sl.angle) * 620;
          }
          sl.state = "back";
        }
      } else if(sl.state === "back"){
        sl.dist -= 1150 * dt;
        if(sl.dist <= -18) shStandLunge = null;
      }
    }
    if(shKnifeSeq){
      const ks = shKnifeSeq; ks.t += dt;
      if(!ks.rThrown && ks.t >= 0.30){ ks.rThrown = true; state.shake = Math.max(state.shake || 0, 10); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_light"); spawnShadowPortalKnives(p, ks.angle, ks.cnt, ks.dmg, ks.inTs); }
      if(!ks.lThrown && ks.t >= 0.56){ ks.lThrown = true; state.shake = Math.max(state.shake || 0, 14); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy"); spawnShadowPortalKnives(p, ks.angle + 0.25, ks.cnt, ks.dmg, ks.inTs); }
      if(ks.t >= ks.dur) shKnifeSeq = null;
    }
  };
  window.drawShadowDioVFX = function(ctx){
shDrops.forEach(b => { ctx.save(); ctx.globalAlpha = Math.max(0, b.life / b.maxLife); ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.fill(); ctx.restore(); });
shFx.forEach(f => {
const a = Math.max(0, f.life / f.maxLife); ctx.save(); ctx.globalAlpha = a;
if(f.kind === "shadow_ring"){
ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 3 * a; ctx.setLineDash([8, 6]);
ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (1.15 - a * 0.2), 0, 6.283); ctx.stroke();
} else if(f.kind === "blood_gush"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle);
        const cg = ctx.createLinearGradient(0, 0, 84, 0);
        cg.addColorStop(0, "rgba(220,38,38,0.95)"); cg.addColorStop(0.65, "rgba(239,68,68,0.65)"); cg.addColorStop(1, "rgba(127,29,29,0)");
        ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(84, -34); ctx.lineTo(84, 34); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#fca5a5"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(4, 0, 22, -1.0, 1.0); ctx.stroke();
      } else if(f.kind === "flesh_tendril"){
ctx.strokeStyle = "#22c55e"; ctx.shadowColor = "#a855f7"; ctx.shadowBlur = 12; ctx.lineWidth = 5 * a;
ctx.beginPath(); ctx.moveTo(f.x1, f.y1); ctx.quadraticCurveTo((f.x1+f.x2)*0.5, (f.y1+f.y2)*0.5 - 24, f.x2, f.y2); ctx.stroke();
}
ctx.restore();
});
};
})();
