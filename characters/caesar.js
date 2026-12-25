(function(){
  const cBubbles = new Array(), cCutters = new Array();
  const cLenses = new Array(), cFx = new Array(), cBeams = new Array();
  let cBarrierT = 0, cZStreamT = 0, cZTick = 0, cAnim = null, cGrapple = null;
  window.isCaesarUnlocked = () => {
    try {
      const raw = localStorage.getItem("jojo_stand_arrow_shop_v1");
      if(raw){ const d = JSON.parse(raw); if(d?.shop?.fighters?.caesar) return true; }
      for(let i = 0; i < localStorage.length; i++){
        const v = localStorage.getItem(localStorage.key(i));
        if(v && v.includes('"fighters"') && v.includes('"caesar":true')) return true;
      }
    } catch(e){}
    return false;
  };
  window.isCaesarPlayer = () => !!(
    typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "caesar"
  );
  window.drawCaesarModel = function(ctx, standExtend, barraging, pulse){
    const _m1 = typeof getM1PunchOffsets === "function"
      ? getM1PunchOffsets(standExtend, barraging, pulse, 6, 30, 44) : { l: 6, r: 6 };
    const t = performance.now() * 0.01, wv = Math.sin(t);
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.38)";
    ctx.beginPath(); ctx.ellipse(-2, 3, 22, 20, 0, 0, 6.283); ctx.fill();
    new Array(-1, 1).forEach(sd => {
      const sg = ctx.createLinearGradient(-4, sd * 8, -38, sd * 14);
      sg.addColorStop(0, "#e598a6"); sg.addColorStop(0.55, "#c96d7e");
      sg.addColorStop(1, "#883949");
      ctx.fillStyle = sg; ctx.strokeStyle = "#4c1d28"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-4, sd * 7);
      ctx.quadraticCurveTo(-20, sd * 17 + wv * 3, -38, sd * 13 - wv * 3.5);
      ctx.lineTo(-35, sd * 7 - wv * 2.5);
      ctx.quadraticCurveTo(-19, sd * 9 + wv * 1.5, -6, sd * 3);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    new Array(new Array(-1, _m1.l), new Array(1, _m1.r)).forEach(pair => {
      const side = pair[0];
      let reach = pair[1], armRot = 0, ay = side * 20, hamonGlow = 0;
      if(cAnim){
        const p01 = Math.min(1, cAnim.t / cAnim.dur);
        if(cAnim.type === "Z"){
          const zp = Math.sin(performance.now() * 0.055);
          reach = 14 + (side === -1 ? zp * 13 : -zp * 13); hamonGlow = 0.85;
        } else if(cAnim.type === "X"){
          armRot = side * (-0.55 + Math.sin(p01 * Math.PI * 0.85) * 1.15);
          reach = 14 * Math.sin(p01 * Math.PI); hamonGlow = 1.0 - p01 * 0.4;
        } else if(cAnim.type === "C"){
          ay = side * (20 - Math.sin(p01 * Math.PI) * 9);
          armRot = -side * Math.sin(p01 * Math.PI) * 0.28;
          reach = 16 * Math.sin(p01 * Math.PI); hamonGlow = 1.0;
        } else if(cAnim.type === "V"){
          armRot = side * Math.sin(p01 * Math.PI) * 0.78;
          reach = 10 * Math.sin(p01 * Math.PI); hamonGlow = 1.0;
        } else if(cAnim.type === "R"){
          armRot = side === 1 ? -0.22 * Math.sin(p01 * Math.PI) : 0.65 * Math.sin(p01 * Math.PI);
          reach = (side === 1 ? 20 : 8) * Math.sin(p01 * Math.PI); hamonGlow = 1.0;
        }
      }
      ctx.save(); ctx.translate(0, ay); ctx.rotate(armRot);
      const ag = ctx.createLinearGradient(0, 0, 16 + reach, 0);
      ag.addColorStop(0, "#c68b53"); ag.addColorStop(1, "#f3c697");
      ctx.fillStyle = ag; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(1, -4.2, 13 + reach, 8.4, 3.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0284c7"; ctx.strokeStyle = "#0c4a6e"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(8 + reach, -4.6, 7.5, 9.2, 3.2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.roundRect(11.5 + reach, -3.8, 3.6, 7.6, 1.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      new Array(-2.2, 0, 2.2).forEach(ky => {
        ctx.beginPath(); ctx.arc(13.3 + reach, ky, 0.95, 0, 6.283); ctx.fill();
      });
      const jg = ctx.createLinearGradient(-5, 0, 10 + reach * 0.35, 0);
      jg.addColorStop(0, "#0369a1"); jg.addColorStop(1, "#38bdf8");
      ctx.fillStyle = jg; ctx.strokeStyle = "#0c4a6e"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.roundRect(-5, -5.2, 12 + reach * 0.35, 10.4, 4.2); ctx.fill(); ctx.stroke();
      if(hamonGlow > 0){
        ctx.fillStyle = "rgba(250, 204, 21, 0.42)";
        ctx.beginPath(); ctx.arc(14 + reach, 0, 7.5, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.85)"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(14 + reach, 0, 9.5, 0, 6.283); ctx.stroke();
      }
      ctx.restore();
    });
    ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#0369a1"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.roundRect(-11, -19, 24, 38, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#0f172a"; ctx.fillRect(8, -16, 4.2, 32);
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(10.2, 9, 2.5, 0, 6.283); ctx.fill();
    const bodyGrad = ctx.createLinearGradient(-12, 0, 10, 0);
    bodyGrad.addColorStop(0, "#0369a1"); bodyGrad.addColorStop(0.6, "#0ea5e9");
    bodyGrad.addColorStop(1, "#38bdf8");
    ctx.fillStyle = bodyGrad; ctx.strokeStyle = "#0c4a6e"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.roundRect(-12, -22, 20, 44, 8.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7dd3fc"; ctx.strokeStyle = "#0369a1"; ctx.lineWidth = 1.3;
    new Array(-1, 1).forEach(sd => {
      ctx.beginPath(); ctx.moveTo(3, sd * 5); ctx.lineTo(9, sd * 14);
      ctx.lineTo(4, sd * 17); ctx.lineTo(-1, sd * 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(6.2, sd * 13.5, 1.9, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#7dd3fc";
    });
    const collarGrad = ctx.createRadialGradient(2, 0, 2, 1, 0, 15);
    collarGrad.addColorStop(0, "#f4acb7"); collarGrad.addColorStop(0.7, "#d88c9a");
    collarGrad.addColorStop(1, "#9f4a5c");
    ctx.fillStyle = collarGrad; ctx.strokeStyle = "#4c1d28"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(1.5, 0, 9.5, 15, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f3c697"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(6.5, 0, 8.6, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#6b21a8"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.arc(6.2, 0, 8.8, -1.35, 1.35); ctx.stroke();
    ctx.fillStyle = "#facc15";
    new Array(-0.9, -0.45, 0, 0.45, 0.9).forEach(ha => {
      const hx = 6.2 + Math.cos(ha) * 8.8, hy = Math.sin(ha) * 8.8;
      ctx.beginPath(); ctx.moveTo(hx + 1.4, hy); ctx.lineTo(hx - 1.2, hy - 1.5);
      ctx.lineTo(hx - 1.2, hy + 1.5); ctx.closePath(); ctx.fill();
    });
    const hairGrad = ctx.createRadialGradient(4, 0, 1, 3, 0, 11);
    hairGrad.addColorStop(0, "#fef9c3"); hairGrad.addColorStop(0.65, "#fde047");
    hairGrad.addColorStop(1, "#eab308");
    ctx.fillStyle = hairGrad; ctx.strokeStyle = "#854d0e"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(3.5, 0, 9.6, 0.95, 5.33); ctx.closePath(); ctx.fill(); ctx.stroke();
    const spikes = new Array(
      { bx: 4, by: -6, tx: -7, ty: -14.5, w: 2.4 }, { bx: 4, by: 6, tx: -7, ty: 14.5, w: 2.4 },
      { bx: 5, by: -4, tx: -14, ty: -9.5, w: 2.6 }, { bx: 5, by: 4, tx: -14, ty: 9.5, w: 2.6 },
      { bx: 6, by: -2, tx: -17, ty: -4.2, w: 2.7 }, { bx: 6, by: 2, tx: -17, ty: 4.2, w: 2.7 },
      { bx: 6.5, by: 0, tx: -18.5, ty: 0, w: 2.8 }
    );
    spikes.forEach(sp => {
      ctx.beginPath(); ctx.moveTo(sp.bx, sp.by);
      ctx.lineTo((sp.bx + sp.tx)*0.5, sp.by - sp.w); ctx.lineTo(sp.tx, sp.ty);
      ctx.lineTo((sp.bx + sp.tx)*0.5, sp.by + sp.w); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    new Array(-3.5, 0, 3.5).forEach(by => {
      ctx.beginPath(); ctx.moveTo(5.5, by - 1.6); ctx.lineTo(11.2, by * 1.15);
      ctx.lineTo(5.5, by + 1.6); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    new Array(-1, 1).forEach(fd => {
      ctx.save(); ctx.translate(5.5, -8.6); ctx.rotate(-0.55 + fd * 0.28);
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(-6.5, -1.5, 8.0, 2.7, -0.15, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    ctx.fillStyle = "#dc2626"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(5.6, -8.6, 2.3, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.restore();
  };
  function spawnBubble(x, y, vx, vy, r, dmg, isTrap, life, isPrism){
    cBubbles.push({
      x, y, vx, vy, r, dmg, isTrap: !!isTrap, isPrism: !!isPrism,
      life: life || 2.4, maxLife: life || 2.4, trapped: null, tick: 0
    });
  }
  function fireSolarBeam(x1, y1, x2, y2, dmg, col, widthMult){
    const wm = widthMult || 1;
    cBeams.push({ x1, y1, x2, y2, life: 0.32, maxLife: 0.32, col: col || "#facc15", wm });
    const dx = x2 - x1, dy = y2 - y1, len2 = dx*dx + dy*dy || 1;
    const hitRad = 32 + wm * 8;
    (state.enemies || new Array()).forEach(en => {
      if(!en || !(en.hp > 0)) return;
      const t = Math.max(0, Math.min(1, ((en.x - x1)*dx + (en.y - y1)*dy)/len2));
      if(Math.hypot(en.x - (x1 + t*dx), en.y - (y1 + t*dy)) <= (en.r || 16) + hitRad){
        if(typeof damageEnemy === "function") damageEnemy(en, dmg, true, Math.atan2(dy, dx));
        else en.hp -= dmg;
      }
    });
  }
  function triggerOverdriveCounter(p, s){
    cBarrierT = 0;
    const bdmg = Math.round(56 * (s.dmgMult || 1) * (s.skillDmgMult || 1));
    cFx.push({ x: p.x, y: p.y, r: 155, life: 0.36, maxLife: 0.36, col: "#facc15" });
    if(p.cds) p.cds.X = 0;
    (state.enemies || new Array()).forEach(en => {
      if(en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= 155){
        if(typeof damageEnemy === "function") damageEnemy(en, bdmg, true, 0); else en.hp -= bdmg;
        const pa = Math.atan2(en.y - p.y, en.x - p.x); en.kbVx = Math.cos(pa)*540; en.kbVy = Math.sin(pa)*540;
      }
    });
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
  }
  window.onCaesarPrimaryAttack = function(p, isThird){
    if(!isCaesarPlayer()) return;
    const s = state.stats || {}, u = s.uniques || {};
    if(u.caesar_overdrive){
      const tx = p.x + Math.cos(p.angle)*48, ty = p.y + Math.sin(p.angle)*48;
      const cdmg = Math.round(16 * (s.dmgMult || 1));
      cFx.push({ x: tx, y: ty, r: 54, life: 0.22, maxLife: 0.22, col: "#38bdf8" });
      (state.enemies || new Array()).forEach(en => {
        if(en && en.hp > 0 && Math.hypot(en.x - tx, en.y - ty) <= 58){
          if(typeof damageEnemy === "function") damageEnemy(en, cdmg, false, p.angle); else en.hp -= cdmg;
        }
      });
      if(isThird){
        const spd = 660 * (s.projSpeedMult || 1);
        cCutters.push({ x: tx, y: ty, vx: Math.cos(p.angle)*spd, vy: Math.sin(p.angle)*spd, r: 16, dmg: Math.round(30 * (s.dmgMult || 1)), bounces: 1, hitSet: new Set(), life: 1.45 });
      }
      return;
    }
    if(!isThird) return;
    const dmg = Math.round(16 * (s.dmgMult || 1)), r = 14 * (1 + (s.aoeScale || 0) * 0.3);
    spawnBubble(p.x + Math.cos(p.angle)*34, p.y + Math.sin(p.angle)*34, Math.cos(p.angle)*165, Math.sin(p.angle)*165, r, dmg, false, 1.9, false);
  };
  window.handleCaesarSkill = function(key, sk, ang){
    if(!isCaesarPlayer() || !state.player) return false;
    const p = state.player, s = state.stats || {}, u = s.uniques || {};
    if(key === "V" && cBarrierT > 0 && cBarrierT < 2.35 && u.caesar_overdrive){ triggerOverdriveCounter(p, s); return true; }
    if(key !== "R"){
      if(p.cds && (p.cds[key] || 0) > 0) return true;
      const stamCost = sk.stam || 20;
      if(!state.debugInfCd && (p.stam || 0) < stamCost){
        if(typeof addFloater === "function") addFloater(p.x, p.y - 28, "NEED " + stamCost + " STAMINA!", "#ef4444");
        return true;
      }
      if(!state.debugInfCd){
        p.stam = Math.max(0, (p.stam || 0) - stamCost);
        const cdrMult = Math.max(0.25, (1 - (s.cdr || 0)) * (s.cdrMult || 1));
        if(p.cds) p.cds[key] = (sk.cd || 5) * cdrMult;
      }
    }
    if(key === "Z"){
      cAnim = { type: "Z", t: 0, dur: u.caesar_overdrive ? 0.35 : 1.05 + (s.barrageBonus || 0) };
      if(u.caesar_overdrive){
        const bdmg = Math.round(15 * (s.dmgMult || 1) * (s.barrageDmgMult || 1));
        for(let i = 0; i < 10; i++){
          const sa = ang + (Math.random() - 0.5) * 0.65, spd = 500 + Math.random()*190;
          spawnBubble(p.x + Math.cos(sa)*28, p.y + Math.sin(sa)*28, Math.cos(sa)*spd, Math.sin(sa)*spd, 13, bdmg, false, 0.78, false);
        }
        p.kbVx = -Math.cos(ang)*320; p.kbVy = -Math.sin(ang)*320;
        cFx.push({ x: p.x + Math.cos(ang)*30, y: p.y + Math.sin(ang)*30, r: 62, life: 0.25, maxLife: 0.25, col: "#38bdf8" });
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam"); return true;
      }
      cZStreamT = 1.05 + (s.barrageBonus || 0); cZTick = 0;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam"); return true;
    }
    if(key === "X"){
      cAnim = { type: "X", t: 0, dur: 0.36 };
      const dmg = Math.round((sk.dmg || 32) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
      if(u.caesar_constellation && cBubbles.some(b => b.isPrism)){
        const ex = p.x + Math.cos(ang)*720, ey = p.y + Math.sin(ang)*720;
        const prisms = cBubbles.filter(b => b.isPrism);
        const pierced = prisms.filter(pr => {
          const dx = ex - p.x, dy = ey - p.y, l2 = dx*dx + dy*dy || 1;
          const t = Math.max(0, Math.min(1, ((pr.x - p.x)*dx + (pr.y - p.y)*dy)/l2));
          return Math.hypot(pr.x - (p.x + t*dx), pr.y - (p.y + t*dy)) <= pr.r + 48;
        });
        const ampMult = 1 + pierced.length * 0.10;
        const wm = 1 + Math.min(1.4, pierced.length * 0.10);
        const ampDmg = Math.round(dmg * ampMult);
        fireSolarBeam(p.x + Math.cos(ang)*26, p.y + Math.sin(ang)*26, ex, ey, ampDmg, "#facc15", wm);
        pierced.forEach(pr => {
          cFx.push({ x: pr.x, y: pr.y, r: 68, life: 0.28, maxLife: 0.28, col: "#38bdf8" });
          (state.enemies || new Array()).forEach(en => {
            if(en && en.hp > 0 && Math.hypot(en.x - pr.x, en.y - pr.y) <= 68){
              if(typeof damageEnemy === "function") damageEnemy(en, Math.round(ampDmg * 0.45), true, ang);
              else en.hp -= Math.round(ampDmg * 0.45);
            }
          });
        });
        if(pierced.length > 0 && prisms.length > 1){
          for(let i = 0; i < prisms.length; i++){
            const a = prisms[i], b = prisms[(i + 1) % prisms.length];
            fireSolarBeam(a.x, a.y, b.x, b.y, Math.round(ampDmg * 0.60), "#38bdf8", 1.05);
          }
        }
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam"); return true;
      }
      const cnt = 3 + (s.caesarExtraCutters || 0), bnc = 1 + (s.caesarCutterBounces || 0);
      const spd = 640 * (s.projSpeedMult || 1);
      for(let i = 0; i < cnt; i++){
        const off = cnt === 1 ? 0 : ((i / (cnt - 1)) - 0.5) * 0.44, a = ang + off;
        cCutters.push({ x: p.x + Math.cos(a)*28, y: p.y + Math.sin(a)*28, vx: Math.cos(a)*spd, vy: Math.sin(a)*spd, r: 15, dmg, bounces: bnc, hitSet: new Set(), life: 1.65 });
      }
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("knife"); return true;
    }
    if(key === "C"){
      cAnim = { type: "C", t: 0, dur: 0.42 };
      const dmg = Math.round((sk.dmg || 46) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
      const r = 34 * (1 + (s.aoeScale || 0)), spd = u.caesar_overdrive ? 680 : 340;
      spawnBubble(p.x + Math.cos(ang)*32, p.y + Math.sin(ang)*32, Math.cos(ang)*spd, Math.sin(ang)*spd, r, dmg, true, 2.6 + (s.caesarTrapBonus || 0), false);
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam"); return true;
    }
    if(key === "V"){
      cAnim = { type: "V", t: 0, dur: 0.48 };
      cBarrierT = 2.6 + (s.caesarBarrierBonus || 0);
      cFx.push({ x: p.x, y: p.y, r: 68, life: 0.32, maxLife: 0.32, col: "#38bdf8" });
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash"); return true;
    }
    if(key === "R"){ if(!state.debugInfCd && (p.ult || 0) < 100) return true; if(!state.debugInfCd) p.ult = 0;
      cAnim = { type: "R", t: 0, dur: 0.72 };
      const dmg = Math.round((sk.dmg || 145) * (s.dmgMult || 1) * (s.ultDmgMult || 1));
      const cx = typeof mouse !== "undefined" ? mouse.x : p.x + Math.cos(ang)*160;
      const cy = typeof mouse !== "undefined" ? mouse.y : p.y + Math.sin(ang)*160;
      const isOrb = !!u.caesar_constellation;
      cFx.push({ x: p.x, y: p.y, r: 95, life: 0.45, maxLife: 0.45, col: "#f43f5e" });
      for(let i = 0; i < 7; i++){
        const a = (i / 7) * Math.PI * 2, d = i === 0 ? 0 : 128;
        cLenses.push({ x: cx + Math.cos(a)*d, y: cy + Math.sin(a)*d, r: 52 * (1 + (s.aoeScale || 0)*0.3), dmg: Math.round(dmg * 0.24), charge: 0.48 + i * 0.06, life: isOrb ? 4.0 : 1.55, tick: 0, burstDone: false, orbit: isOrb, orbitAng: a, orbitR: i === 0 ? 64 : 138 });
      }
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
      state.shake = Math.max(state.shake || 0, 16); return true;
    }
    return false;
  };
  window.stepCaesar = function(dt){
    if(!isCaesarPlayer() || !state.player){
      cBubbles.length = 0; cCutters.length = 0; cLenses.length = 0;
      cFx.length = 0; cBeams.length = 0; cBarrierT = 0; cZStreamT = 0;
      cAnim = null; cGrapple = null; return;
    }
    const p = state.player, s = state.stats || {}, u = s.uniques || {};
    if(cAnim){ cAnim.t += dt; if(cAnim.t >= cAnim.dur) cAnim = null; }
    const w = typeof canvas !== "undefined" ? canvas.width : 1280;
    const h = typeof canvas !== "undefined" ? canvas.height : 720;
    if(cGrapple){
      const dx = cGrapple.tx - p.x, dy = cGrapple.ty - p.y, d = Math.hypot(dx, dy);
      p.invuln = Math.max(p.invuln || 0, 0.25);
      if(d <= 36 || (cGrapple.t += dt) > 0.35){
        const sdmg = Math.round(62 * (s.dmgMult || 1) * (s.skillDmgMult || 1));
        cFx.push({ x: p.x, y: p.y, r: 130, life: 0.34, maxLife: 0.34, col: "#38bdf8" });
        if(p.cds) p.cds.Z = 0;
        (state.enemies || new Array()).forEach(en => {
          if(en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= 130){
            if(typeof damageEnemy === "function") damageEnemy(en, sdmg, true, p.angle);
            else en.hp -= sdmg;
            en.stun = Math.max(en.stun || 0, 0.95);
          }
        });
        cGrapple = null;
      } else { p.x += (dx / d) * 1200 * dt; p.y += (dy / d) * 1200 * dt; }
    }
    if(cZStreamT > 0){
      cZStreamT -= dt; cZTick += dt;
      const rate = Math.max(0.055, 0.095 / (1 + (s.caesarZRateBonus || 0)));
      if(cZTick >= rate){
        cZTick = 0;
        const a = p.angle + (Math.random() - 0.5) * 0.65;
        const spd = (360 + Math.random()*140) * (s.projSpeedMult || 1);
        const dmg = Math.round(13 * (s.dmgMult || 1) * (s.barrageDmgMult || 1));
        const r = (11 + Math.random()*5) * (1 + (s.aoeScale || 0)*0.35);
        if(u.caesar_constellation){
          const prisms = cBubbles.filter(b => b.isPrism);
          if(prisms.length >= 14) prisms[0].life = 0;
          const pSpd = 320 + Math.random() * 240;
          spawnBubble(p.x + Math.cos(a)*46, p.y + Math.sin(a)*46, Math.cos(a)*pSpd, Math.sin(a)*pSpd, 18, dmg, false, 9.0, true);
        } else {
          spawnBubble(p.x + Math.cos(a)*28, p.y + Math.sin(a)*28, Math.cos(a)*spd, Math.sin(a)*spd, r, dmg, false, 1.35, false);
        }
      }
    }
    if(cBarrierT > 0){
      cBarrierT -= dt;
      if(u.caesar_overdrive){
        let mx = 0, my = 0;
        if(typeof keys !== "undefined"){
          if(keys.KeyW || keys.w || keys.ArrowUp) my -= 1;
          if(keys.KeyS || keys.s || keys.ArrowDown) my += 1;
          if(keys.KeyA || keys.a || keys.ArrowLeft) mx -= 1;
          if(keys.KeyD || keys.d || keys.ArrowRight) mx += 1;
        }
        const mLen = Math.hypot(mx, my);
        if(mLen > 0){
          p.x += (mx / mLen) * 135 * dt; p.y += (my / mLen) * 135 * dt;
          if(Math.random() < dt * 14){
            spawnBubble(p.x - (mx/mLen)*24, p.y - (my/mLen)*24, 0, 0, 14, Math.round(16*(s.dmgMult||1)), false, 1.5, false);
          }
        }
      }
      const br = 54 * (1 + (s.aoeScale || 0)*0.25);
      (state.projectiles || new Array()).forEach(pr => {
        if(pr && !pr.fromPlayer && Math.hypot(pr.x - p.x, pr.y - p.y) <= br + (pr.r || 8)){
          pr.fromPlayer = true; pr.vx = -(pr.vx || 0)*1.35; pr.vy = -(pr.vy || 0)*1.35;
          pr.dmg = Math.round((pr.dmg || 20) * (1.5 + (s.caesarReflectBonus || 0))); pr.color = "#facc15";
          cFx.push({ x: pr.x, y: pr.y, r: 28, life: 0.22, maxLife: 0.22, col: "#facc15" });
        }
      });
      (state.enemies || new Array()).forEach(en => {
        if(en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= br + (en.r || 18)){
          const pa = Math.atan2(en.y - p.y, en.x - p.x); en.kbVx = Math.cos(pa)*460; en.kbVy = Math.sin(pa)*460;
        }
      });
    }
    for(let i = cBubbles.length - 1; i >= 0; i--){
      const b = cBubbles[i]; b.life -= dt;
      if(b.trapped && b.trapped.hp > 0){
        b.x = b.trapped.x; b.y = b.trapped.y; b.trapped.vx = 0; b.trapped.vy = 0;
        b.trapped.stun = Math.max(b.trapped.stun || 0, 0.2); b.tick += dt;
        if(b.tick >= 0.35){
          b.tick = 0; const td = Math.round(b.dmg * 0.28);
          if(typeof damageEnemy === "function") damageEnemy(b.trapped, td, false, 0);
          else b.trapped.hp -= td;
        }
      } else {
        b.x += b.vx * dt; b.y += b.vy * dt;
        const drag = b.isPrism ? 0.02 : 0.45;
        b.vx *= Math.pow(drag, dt); b.vy *= Math.pow(drag, dt);
        if(!b.isPrism){
          (state.enemies || new Array()).forEach(en => {
            if(b.life > 0 && en && en.hp > 0 && Math.hypot(en.x - b.x, en.y - b.y) <= b.r + (en.r || 16)){
              if(b.isTrap && !b.trapped){
                b.trapped = en; b.life = 1.45 + (s.caesarTrapBonus || 0);
                en.stun = Math.max(en.stun || 0, b.life);
                if(typeof damageEnemy === "function") damageEnemy(en, b.dmg, true, Math.atan2(b.vy, b.vx));
                else en.hp -= b.dmg;
                cFx.push({ x: b.x, y: b.y, r: b.r*1.4, life: 0.26, maxLife: 0.26, col: "#38bdf8" });
                if(u.caesar_overdrive) cGrapple = { tx: en.x, ty: en.y, t: 0 };
              } else if(!b.isTrap){
                if(typeof damageEnemy === "function") damageEnemy(en, b.dmg, false, Math.atan2(b.vy, b.vx));
                else en.hp -= b.dmg;
                cFx.push({ x: b.x, y: b.y, r: b.r*1.8, life: 0.22, maxLife: 0.22, col: "#facc15" });
                b.life = 0;
              }
            }
          });
        }
      }
      if(b.life <= 0){
        if(b.isTrap){
          const pr = b.r * 2.1; cFx.push({ x: b.x, y: b.y, r: pr, life: 0.32, maxLife: 0.32, col: "#facc15" });
          (state.enemies || new Array()).forEach(en => {
            if(en && en.hp > 0 && Math.hypot(en.x - b.x, en.y - b.y) <= pr){
              const pd = Math.round(b.dmg * 0.75);
              if(typeof damageEnemy === "function") damageEnemy(en, pd, true, 0); else en.hp -= pd;
            }
          });
        }
        cBubbles.splice(i, 1);
      }
    }
    for(let i = cCutters.length - 1; i >= 0; i--){
      const c = cCutters[i]; c.life -= dt; c.x += c.vx * dt; c.y += c.vy * dt;
      if((c.x < 28 && c.vx < 0) || (c.x > w - 28 && c.vx > 0)){
        if(c.bounces > 0){ c.vx = -c.vx; c.bounces--; c.hitSet.clear(); } else c.life = 0;
      }
      if((c.y < 96 && c.vy < 0) || (c.y > h - 88 && c.vy > 0)){
        if(c.bounces > 0){ c.vy = -c.vy; c.bounces--; c.hitSet.clear(); } else c.life = 0;
      }
      for(let bi = cBubbles.length - 1; bi >= 0; bi--){
        const b = cBubbles[bi];
        if(!b.isPrism && Math.hypot(b.x - c.x, b.y - c.y) <= c.r + b.r){
          b.life = 0; cFx.push({ x: b.x, y: b.y, r: b.r*2.3, life: 0.28, maxLife: 0.28, col: "#facc15" });
          (state.enemies || new Array()).forEach(en => {
            if(en && en.hp > 0 && Math.hypot(en.x - b.x, en.y - b.y) <= b.r * 2.3){
              const cd = Math.round(b.dmg * 1.25);
              if(typeof damageEnemy === "function") damageEnemy(en, cd, true, 0); else en.hp -= cd;
            }
          });
        }
      }
      (state.enemies || new Array()).forEach(en => {
        if(en && en.hp > 0 && !c.hitSet.has(en) && Math.hypot(en.x - c.x, en.y - c.y) <= c.r + (en.r || 16)){
          c.hitSet.add(en);
          if(typeof damageEnemy === "function") damageEnemy(en, c.dmg, true, Math.atan2(c.vy, c.vx));
          else en.hp -= c.dmg;
          cFx.push({ x: en.x, y: en.y, r: 28, life: 0.2, maxLife: 0.2, col: "#38bdf8" });
        }
      });
      if(c.life <= 0) cCutters.splice(i, 1);
    }
    for(let i = cLenses.length - 1; i >= 0; i--){
      const ln = cLenses[i];
      if(ln.orbit){
        ln.orbitAng += dt * 2.2;
        ln.x = p.x + Math.cos(ln.orbitAng) * ln.orbitR; ln.y = p.y + Math.sin(ln.orbitAng) * ln.orbitR;
      }
      if(ln.charge > 0){ ln.charge -= dt; continue; }
      ln.life -= dt; ln.tick += dt;
      if(!ln.burstDone || ln.tick >= 0.28){
        ln.burstDone = true; ln.tick = 0;
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
        state.shake = Math.max(state.shake || 0, 8);
        cFx.push({ x: ln.x, y: ln.y, r: ln.r * 1.35, life: 0.26, maxLife: 0.26, col: "#facc15" });
        (state.enemies || new Array()).forEach(en => {
          if(en && en.hp > 0 && Math.hypot(en.x - ln.x, en.y - ln.y) <= ln.r + (en.r || 16)){
            if(typeof damageEnemy === "function") damageEnemy(en, ln.dmg, true, 0); else en.hp -= ln.dmg;
            en.stun = Math.max(en.stun || 0, 0.35);
          }
        });
        for(let bi = cBubbles.length - 1; bi >= 0; bi--){
          const b = cBubbles[bi];
          if(!b.isPrism && Math.hypot(b.x - ln.x, b.y - ln.y) <= ln.r + b.r) b.life = 0;
        }
      }
      if(ln.life <= 0) cLenses.splice(i, 1);
    }
    for(let i = cFx.length - 1; i >= 0; i--){ cFx[i].life -= dt; if(cFx[i].life <= 0) cFx.splice(i, 1); }
    for(let i = cBeams.length - 1; i >= 0; i--){ cBeams[i].life -= dt; if(cBeams[i].life <= 0) cBeams.splice(i, 1); } p._cPrevX = p.x; p._cPrevY = p.y;
  };
  window.drawCaesarVFX = function(ctx){
    if(!isCaesarPlayer()) return;
    const p = state.player, now = performance.now();
    for(let i = 0; i < cBubbles.length; i++){
      for(let j = i + 1; j < cBubbles.length; j++){
        const a = cBubbles[i], b = cBubbles[j];
        if(Math.hypot(a.x - b.x, a.y - b.y) < (a.isPrism && b.isPrism ? 210 : 92)){
          ctx.save(); ctx.strokeStyle = a.isPrism ? "rgba(56,189,248,0.55)" : "rgba(254,240,138,0.45)";
          ctx.lineWidth = 1.5;
          const mx = (a.x + b.x)*0.5 + Math.sin(now*0.03 + i)*8;
          const my = (a.y + b.y)*0.5 + Math.cos(now*0.03 + j)*8;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.lineTo(b.x, b.y);
          ctx.stroke(); ctx.restore();
        }
      }
    }
    cBeams.forEach(bm => {
      const a = Math.max(0, bm.life / bm.maxLife);
      ctx.save(); ctx.globalAlpha = a; ctx.lineCap = "round";
      ctx.strokeStyle = bm.col; ctx.lineWidth = 16 * (bm.wm || 1) * a;
      ctx.beginPath(); ctx.moveTo(bm.x1, bm.y1); ctx.lineTo(bm.x2, bm.y2); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 6 * (bm.wm || 1) * a;
      ctx.beginPath(); ctx.moveTo(bm.x1, bm.y1); ctx.lineTo(bm.x2, bm.y2); ctx.stroke();
      ctx.restore();
    });
    cBubbles.forEach((b, idx) => {
      ctx.save(); ctx.translate(b.x, b.y);
      const bg = ctx.createRadialGradient(-b.r*0.32, -b.r*0.32, 1, 0, 0, b.r);
      bg.addColorStop(0, "rgba(255,255,255,0.92)");
      bg.addColorStop(0.4, (b.isTrap || b.isPrism) ? "rgba(56,189,248,0.52)" : "rgba(250,204,21,0.42)");
      bg.addColorStop(0.78, "rgba(244,114,182,0.58)"); bg.addColorStop(1, "rgba(56,189,248,0.92)");
      ctx.fillStyle = bg; ctx.strokeStyle = b.isPrism ? "#ffffff" : (b.isTrap ? "#38bdf8" : "#fef08a");
      ctx.lineWidth = (b.isTrap || b.isPrism) ? 2.6 : 1.7;
      ctx.beginPath(); ctx.arc(0, 0, b.r, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.rotate(now * 0.006 + idx);
      ctx.strokeStyle = "rgba(244,114,182,0.75)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, b.r * 0.72, 0.2, 2.1); ctx.stroke();
      ctx.strokeStyle = "rgba(56,189,248,0.85)";
      ctx.beginPath(); ctx.arc(0, 0, b.r * 0.72, 3.3, 5.2); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.88)";
      ctx.beginPath(); ctx.ellipse(-b.r*0.32, -b.r*0.32, b.r*0.28, b.r*0.14, -0.6, 0, 6.283);
      ctx.fill(); ctx.restore();
    });
    cCutters.forEach(c => {
      const ang = Math.atan2(c.vy, c.vx);
      ctx.save(); ctx.translate(c.x, c.y);
      ctx.save(); ctx.rotate(ang);
      const wg = ctx.createLinearGradient(-34, 0, 6, 0);
      wg.addColorStop(0, "rgba(56,189,248,0)"); wg.addColorStop(1, "rgba(56,189,248,0.55)");
      ctx.fillStyle = wg; ctx.beginPath();
      ctx.moveTo(-34, -3); ctx.lineTo(4, -14); ctx.lineTo(4, 14); ctx.lineTo(-34, 3);
      ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.rotate(now * 0.032); ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 14;
      ctx.fillStyle = "rgba(56,189,248,0.38)"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(0, 0, c.r, c.r * 0.52, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, c.r * 0.88, -1.0, 1.0); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, c.r * 0.88, 2.14, 4.14); ctx.stroke();
      ctx.restore();
    });
    if(cBarrierT > 0 && p){ ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle); ctx.fillStyle = "rgba(56,189,248,0.45)"; ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(0, 0, 28, 15, 0, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.restore();
      const br = 54 * (1 + ((state.stats && state.stats.aoeScale) || 0)*0.25);
      ctx.save(); ctx.translate(p.x, p.y);
      const sg = ctx.createRadialGradient(-16, -16, 4, 0, 0, br);
      sg.addColorStop(0, "rgba(255,255,255,0.16)"); sg.addColorStop(0.65, "rgba(56,189,248,0.24)");
      sg.addColorStop(0.88, "rgba(244,114,182,0.42)"); sg.addColorStop(1, "rgba(250,204,21,0.82)");
      ctx.fillStyle = sg; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.arc(0, 0, br, 0, 6.283); ctx.fill(); ctx.stroke();
      for(let k = 0; k < 6; k++){
        const ka = now * 0.005 + k * 1.047;
        ctx.fillStyle = k % 2 === 0 ? "#fef08a" : "#ffffff";
        ctx.beginPath(); ctx.arc(Math.cos(ka)*br, Math.sin(ka)*br, 3.2, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    }
    cLenses.forEach((ln, idx) => {
      ctx.save(); const lensY = ln.y - 165;
      if(ln.charge > 0){
        const p01 = 1 - Math.min(1, ln.charge / 0.65);
        ctx.strokeStyle = "rgba(244,63,94,0.85)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ln.x, ln.y, ln.r, 0, 6.283); ctx.stroke();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(ln.x, ln.y, ln.r * (1.35 - p01 * 0.35), 0, 6.283); ctx.stroke();
        const lg = ctx.createRadialGradient(ln.x - 10, lensY - 6, 2, ln.x, lensY, ln.r * 0.72);
        lg.addColorStop(0, "#ffffff"); lg.addColorStop(0.45, "rgba(244,63,94,0.75)");
        lg.addColorStop(1, "rgba(56,189,248,0.92)");
        ctx.fillStyle = lg; ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.ellipse(ln.x, lensY, ln.r * 0.72 * p01, ln.r * 0.34 * p01, 0, 0, 6.283);
        ctx.fill(); ctx.stroke();
      } else {
        const a = Math.max(0, ln.life / (ln.orbit ? 4.0 : 1.55));
        const pulseW = 1 + Math.sin(now * 0.045 + idx) * 0.14;
        ctx.globalAlpha = Math.min(1, a * 1.35);
        const bm = ctx.createLinearGradient(ln.x - ln.r*0.75, ln.y, ln.x + ln.r*0.75, ln.y);
        bm.addColorStop(0, "rgba(244,63,94,0)"); bm.addColorStop(0.22, "rgba(244,63,94,0.62)");
        bm.addColorStop(0.40, "rgba(250,204,21,0.92)"); bm.addColorStop(0.50, "rgba(255,255,255,1.0)");
        bm.addColorStop(0.60, "rgba(250,204,21,0.92)"); bm.addColorStop(0.78, "rgba(244,63,94,0.62)");
        bm.addColorStop(1, "rgba(244,63,94,0)");
        ctx.fillStyle = bm; const bw = ln.r * 1.45 * pulseW;
        ctx.beginPath(); ctx.moveTo(ln.x - bw * 0.38, lensY); ctx.lineTo(ln.x + bw * 0.38, lensY);
        ctx.lineTo(ln.x + bw * 0.55, ln.y); ctx.lineTo(ln.x - bw * 0.55, ln.y); ctx.closePath(); ctx.fill();
        const gf = ctx.createRadialGradient(ln.x, ln.y, 2, ln.x, ln.y, ln.r * 1.15);
        gf.addColorStop(0, "rgba(255,255,255,0.98)"); gf.addColorStop(0.45, "rgba(250,204,21,0.78)");
        gf.addColorStop(0.8, "rgba(244,63,94,0.45)"); gf.addColorStop(1, "rgba(244,63,94,0)");
        ctx.fillStyle = gf; ctx.beginPath(); ctx.arc(ln.x, ln.y, ln.r * 1.15, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(ln.x, ln.y, ln.r * (0.85 + Math.sin(now*0.03)*0.12), 0, 6.283); ctx.stroke();
        ctx.shadowColor = "#f43f5e"; ctx.shadowBlur = 18;
        ctx.fillStyle = "rgba(244,63,94,0.72)"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.ellipse(ln.x, lensY, ln.r * 0.78, ln.r * 0.36, 0, 0, 6.283);
        ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    });
    cFx.forEach(f => {
      const p01 = 1 - (f.life / f.maxLife);
      ctx.save(); ctx.globalAlpha = 1 - p01; ctx.strokeStyle = f.col; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (0.35 + p01 * 0.75), 0, 6.283); ctx.stroke();
      ctx.restore();
    });
  };
})();


