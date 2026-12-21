(function(){
  const esiFx = new Array(), esiGeysers = new Array(), esiPuddles = new Array();
  function drawEsidisiStyledArm(ctx, x0, y0, len, spread, p2){
    ctx.save();
    const bG = ctx.createLinearGradient(x0, y0 - 5.5, x0 + len, y0 + 5.5);
    bG.addColorStop(0, "#8c5e35"); bG.addColorStop(0.5, "#c89666"); bG.addColorStop(1, "#7c4d25");
    ctx.fillStyle = bG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(x0, y0 - 5.5, len, 11.0, 4.6); ctx.fill(); ctx.stroke();
    // Deep Violet Wrist Bracer (Matching Reference)
    ctx.fillStyle = "#4c1d95"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
    ctx.fillRect(x0 + len - 7.5, y0 - 5.2, 6.5, 10.4); ctx.strokeRect(x0 + len - 7.5, y0 - 5.2, 6.5, 10.4);
    if(p2){
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(x0 + 2, y0); ctx.lineTo(x0 + len - 2, y0); ctx.stroke();
    }
    const hx = x0 + len - 1.2;
    ctx.fillStyle = "#c89666"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.roundRect(hx, y0 - 4.6, 7.8, 9.2, 2.6); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = p2 ? "#ef4444" : "#090d16"; ctx.lineWidth = 1.3;
    const fgs = new Array(-3.0, -1.0, 1.0, 3.0);
    fgs.forEach(fy => {
      const fan = fy * (1 + spread * 0.45);
      ctx.beginPath(); ctx.moveTo(hx + 6, y0 + fy * 0.8); ctx.quadraticCurveTo(hx + 10, y0 + fan, hx + 12.5, y0 + fan * 1.15); ctx.stroke();
    });
    ctx.restore();
  }
  window.drawEsidisiModel = function(ctx, en){
    const now = performance.now() * 0.001, p2 = !!(en && en.phase === 2);
    const breathe = Math.sin(now * 3.3), sway = Math.cos(now * 2.2) * 0.05;
    const ext = (en && en.standExtend > 0) ? Math.sin(Math.min(1, en.standExtend / 0.30) * Math.PI) : 0;
    const lReach = 6 + breathe * 1.8 + ext * 22, rReach = 9 + breathe * 2.2 + ext * 26;
    ctx.save();
    ctx.rotate(sway);
    ctx.fillStyle = "rgba(0,0,0,0.48)"; ctx.beginPath(); ctx.ellipse(-2, 3, 24, 27, 0, 0, 6.283); ctx.fill();
    const auraR = (p2 ? 44 : 33) + breathe * 2.5;
    const ag = ctx.createRadialGradient(0, 0, 5, 0, 0, auraR);
    ag.addColorStop(0, p2 ? "rgba(239,68,68,0.55)" : "rgba(249,115,22,0.34)"); ag.addColorStop(1, "rgba(15,23,42,0)");
    ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, 0, auraR, 0, 6.283); ctx.fill();
    // Articulated Arms + Copper-Bronze Spiked Shoulder Pauldrons (Matching Reference)
    new Array(-1, 1).forEach(sd => {
      const isR = sd > 0, rch = isR ? rReach : lReach, wy = sd * (19.8 + breathe * 0.5);
      drawEsidisiStyledArm(ctx, isR ? 2 : -1, wy, (isR ? 17 : 14) + rch * 0.85, isR ? 0.45 : 0.25, p2);
      const shG = ctx.createRadialGradient(-1, wy, 2, -1, wy, 11.5);
      shG.addColorStop(0, "#ea580c"); shG.addColorStop(0.65, "#c2410c"); shG.addColorStop(1, "#7c2d12");
      ctx.fillStyle = shG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(-1, wy, 10.8, 8.2, sd * 0.16, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1c1917";
      for(let st = -6; st <= 6; st += 6){ ctx.beginPath(); ctx.arc(-1 + st, wy + sd * 6.5, 1.6, 0, 6.283); ctx.fill(); }
    });
    // Bronze-Tan Torso + Twin Round Copper Spiked Pectoral Guards + Gold-Studded Belt
    const bodyG = ctx.createLinearGradient(-14, -19, 14, 19);
    bodyG.addColorStop(0, "#8c5e35"); bodyG.addColorStop(0.5, "#c89666"); bodyG.addColorStop(1, "#7c4d25");
    ctx.fillStyle = bodyG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.roundRect(-13.5, -19.5, 27, 39, 9.5); ctx.fill(); ctx.stroke();
    new Array(-8.2, 8.2).forEach(py => {
      const pg = ctx.createRadialGradient(5.5, py, 1.5, 5, py, 7.2);
      pg.addColorStop(0, "#fb923c"); pg.addColorStop(0.6, "#c2410c"); pg.addColorStop(1, "#7c2d12");
      ctx.fillStyle = pg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(5, py, 6.8, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
    ctx.fillRect(-13.5, -4.5, 5.5, 9); ctx.strokeRect(-13.5, -4.5, 5.5, 9);
    if(p2){
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(6, 0); ctx.lineTo(-4, 12); ctx.moveTo(6, -12); ctx.lineTo(-5, 0); ctx.lineTo(6, 12); ctx.stroke();
    }
    // Fluffy White Curly Hair Flaring Behind Neck (Matching Reference)
    const hw = Math.sin(now * 4.5) * 3.0;
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.arc(-14, -7 + hw * 0.4, 7.5, 0, 6.283); ctx.arc(-16, 0, 8.5, 0, 6.283); ctx.arc(-14, 7 - hw * 0.4, 7.5, 0, 6.283);
    ctx.fill(); ctx.stroke();
    // Bronze-Tan Face + Twin Large Gold Hoop Earrings (Matching Reference)
    ctx.fillStyle = "#c89666"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(4.8, 0, 9.6, -1.45, 1.45); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(2.5, -10.8, 3.6, 0, 6.283); ctx.stroke();
    ctx.beginPath(); ctx.arc(2.5, 10.8, 3.6, 0, 6.283); ctx.stroke();
    // Tall Striped Purple-and-Copper Pillar Man Beanie Hat + Studded Rim (Matching Reference)
    const hatG = ctx.createLinearGradient(-10, -10, 6, 10);
    hatG.addColorStop(0, "#4c1d95"); hatG.addColorStop(0.35, "#c2410c"); hatG.addColorStop(0.7, "#4c1d95"); hatG.addColorStop(1, "#c2410c");
    ctx.fillStyle = hatG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.roundRect(-11, -10.2, 16, 20.4, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#eab308"; ctx.fillRect(2.5, -9.8, 3.2, 19.6);
    // Piercing Glowing Eyes
    ctx.fillStyle = p2 ? "#ef4444" : "#f8fafc"; ctx.shadowColor = "#f97316"; ctx.shadowBlur = 6;
    ctx.beginPath(); ctx.ellipse(8.2, -3.5, 2.2, 1.2, -0.15, 0, 6.283); ctx.ellipse(8.2, 3.5, 2.2, 1.2, 0.15, 0, 6.283); ctx.fill();
    ctx.restore();
  };  window.drawEsidisiVeinProjectile = function(ctx, pr){
    const ang = Math.atan2(pr.vy || 0, pr.vx || 1);
    ctx.save(); ctx.rotate(ang);
    ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 12;
    const trG = ctx.createLinearGradient(-36, 0, 14, 0);
    trG.addColorStop(0, "rgba(220,38,38,0)"); trG.addColorStop(1, "rgba(239,68,68,0.65)");
    ctx.fillStyle = trG; ctx.beginPath(); ctx.moveTo(-36, -4.5); ctx.lineTo(12, -1.5); ctx.lineTo(12, 1.5); ctx.lineTo(-36, 4.5); ctx.closePath(); ctx.fill();
    const nG = ctx.createLinearGradient(-16, -3, 22, 3);
    nG.addColorStop(0, "#7f1d1d"); nG.addColorStop(0.55, "#ef4444"); nG.addColorStop(1, "#fecaca");
    ctx.fillStyle = nG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-16, -2.2); ctx.lineTo(11, -2.6); ctx.lineTo(23, 0); ctx.lineTo(11, 2.6); ctx.lineTo(-16, 2.2); ctx.lineTo(-12, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(15, 0); ctx.stroke();
    ctx.restore();
  };
  window.getEsidisiMoves = function(en){
    const mv = new Array(
      { id: "esidisi_homing_needles", label: "ERRATIC BLAZE: HOMING BLOOD NEEDLES!!", windup: 0.54 },
      { id: "esidisi_spin_blood", label: "500°C BOILING BLOOD CYCLONE!!", windup: 0.50 },
      { id: "esidisi_leap_grab", label: "FLAME-MODE LEAP GRAB: VEIN STAB!!", windup: 0.58 }
    );
    if(en && en.phase === 2) mv.push({ id: "esidisi_geyser_eruption", label: "HYSTERICAL WAIL: BOILING GEYSERS!!", windup: 0.55 });
    return mv;
  };
  window.execEsidisiMove = function(en, m, ang){
    if(m.id === "esidisi_homing_needles"){
      en.activeMove = { kind: "esidisi_homing_needles", angle: ang, timer: 0.30, fired: true };
      en.standExtend = 0.30; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
      const cnt = en.phase === 2 ? 7 : 5;
      for(let k = 0; k < cnt; k++){
        const ba = ang + (k - (cnt - 1) * 0.5) * 0.22;
        if(state.projectiles) state.projectiles.push({ fromPlayer: false, veinHoming: true, arcTimer: 0.24, turnDir: (k % 2 === 0 ? 1 : -1), shape: "vein_needle", x: en.x + Math.cos(ba)*28, y: en.y + Math.sin(ba)*28, vx: Math.cos(ba)*480, vy: Math.sin(ba)*480, r: 9, dmg: Math.round(en.dmg * 0.56), color: "#ef4444", life: 1.8 });
      }
    } else if(m.id === "esidisi_spin_blood"){
      en.activeMove = { kind: "esidisi_spin_blood", angle: ang, timer: 0.78, tick: 0 };
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
    } else if(m.id === "esidisi_leap_grab"){
      en.activeMove = { kind: "esidisi_leap_grab", angle: ang, timer: 0.62, slammed: false };
    } else if(m.id === "esidisi_geyser_eruption"){
      en.activeMove = { kind: "esidisi_geyser_eruption", angle: ang, timer: 0.45 };
      for(let g = 0; g < 4; g++){
        const ga = ang + g * 1.57, dist = g === 0 ? 0 : 125;
        const gx = state.player ? state.player.x + Math.cos(ga) * dist : en.x + Math.cos(ga) * 140;
        const gy = state.player ? state.player.y + Math.sin(ga) * dist : en.y + Math.sin(ga) * 140;
        esiGeysers.push({ x: gx, y: gy, r: 108, fuse: 0.95, maxFuse: 0.95, dmg: Math.round(en.dmg * 1.05) });
      }
    }
  };
  window.stepEsidisiBoss = function(dt){
    for(let i = esiFx.length - 1; i >= 0; i--){ const f = esiFx.at(i); f.life -= dt; if(f.life <= 0) esiFx.splice(i, 1); }
    for(let i = esiPuddles.length - 1; i >= 0; i--){
      const pd = esiPuddles.at(i); pd.life -= dt; pd.tick = (pd.tick || 0) + dt;
      if(pd.tick >= 0.42){
        pd.tick = 0;
        if(state.player && Math.hypot(state.player.x - pd.x, state.player.y - pd.y) <= pd.r + (state.player.r || 16) && typeof hurtPlayer === "function"){
          hurtPlayer(pd.dmg); state.player.burnTimer = Math.max(state.player.burnTimer || 0, 2.2); state.player.burnDmg = Math.max(state.player.burnDmg || 0, 9);
        }
      }
      if(pd.life <= 0) esiPuddles.splice(i, 1);
    }
    for(let i = esiGeysers.length - 1; i >= 0; i--){
      const gy = esiGeysers.at(i); gy.fuse -= dt;
      if(gy.fuse <= 0){
        esiFx.push({ kind: "boil_boom", x: gy.x, y: gy.y, r: gy.r, life: 0.52, maxLife: 0.52 });
        esiPuddles.push({ x: gy.x, y: gy.y, r: 54, life: 4.5, maxLife: 4.5, tick: 0, dmg: Math.round(gy.dmg * 0.25) });
        state.shake = Math.max(state.shake || 0, 15);
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
        if(state.player && Math.hypot(state.player.x - gy.x, state.player.y - gy.y) <= gy.r && typeof hurtPlayer === "function"){
          hurtPlayer(gy.dmg); state.player.burnTimer = Math.max(state.player.burnTimer || 0, 4.0); state.player.burnDmg = Math.max(state.player.burnDmg || 0, 12);
        }
        esiGeysers.splice(i, 1);
      }
    }
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.weapon !== "flame" || !(en.hp > 0)) return;
      if(!en.phase && en.hp <= en.maxHp * 0.5){
        en.phase = 2; en.speed *= 1.22; state.shake = Math.max(state.shake || 0, 16);
        esiFx.push({ kind: "boil_boom", x: en.x, y: en.y, r: 175, life: 0.65, maxLife: 0.65 });
        if(typeof addFloater === "function") addFloater(en.x, en.y - 48, "ESIDISI PHASE 2: ERRATIC BLAZE KING!!", "#ef4444");
      }
      const mv = en.activeMove; if(!mv) return;
      if(mv.kind === "esidisi_spin_blood"){
        en.angle += 15 * dt; mv.tick = (mv.tick || 0) + dt;
        esiFx.push({ kind: "vein_whip", x: en.x, y: en.y, angle: en.angle, r: 62, life: 0.16, maxLife: 0.16 });
        if(mv.tick >= 0.11){
          mv.tick = 0; const ba = en.angle, dist = 75 + Math.random() * 145;
          const px = en.x + Math.cos(ba) * dist, py = en.y + Math.sin(ba) * dist;
          esiPuddles.push({ x: px, y: py, r: 34 + Math.random() * 14, life: 4.5, maxLife: 4.5, tick: 0, dmg: Math.round(en.dmg * 0.22) });
          if(state.projectiles) state.projectiles.push({ fromPlayer: false, shape: "vein_needle", x: en.x + Math.cos(ba)*28, y: en.y + Math.sin(ba)*28, vx: Math.cos(ba)*520, vy: Math.sin(ba)*520, r: 8, dmg: Math.round(en.dmg * 0.42), color: "#ef4444", life: 1.2 });
        }
      } else if(mv.kind === "esidisi_leap_grab"){
        if(mv.timer > 0.25 && state.player){
          en.invuln = Math.max(en.invuln || 0, 0.15);
          const la = Math.atan2(state.player.y - en.y, state.player.x - en.x);
          en.x += Math.cos(la) * 480 * dt; en.y += Math.sin(la) * 480 * dt; en.angle = la;
        } else if(!mv.slammed){
          mv.slammed = true; en.standExtend = 0.34; state.shake = Math.max(state.shake || 0, 16); state.hitstop = Math.max(state.hitstop || 0, 0.055);
          if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
          esiFx.push({ kind: "boil_boom", x: en.x, y: en.y, r: 155, life: 0.52, maxLife: 0.52 });
          esiPuddles.push({ x: en.x, y: en.y, r: 64, life: 4.5, maxLife: 4.5, tick: 0, dmg: Math.round(en.dmg * 0.25) });
          for(let sp = 0; sp < 8; sp++){
            const sa = (sp / 8) * 6.283;
            if(state.projectiles) state.projectiles.push({ fromPlayer: false, shape: "vein_needle", x: en.x + Math.cos(sa)*22, y: en.y + Math.sin(sa)*22, vx: Math.cos(sa)*440, vy: Math.sin(sa)*440, r: 8, dmg: Math.round(en.dmg * 0.42), color: "#ef4444", life: 0.85 });
          }
          if(state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= 155 && typeof hurtPlayer === "function"){
            hurtPlayer(Math.round(en.dmg * 1.12)); state.player.stun = Math.max(state.player.stun || 0, 0.85);
            state.player.burnTimer = Math.max(state.player.burnTimer || 0, 4.5); state.player.burnDmg = Math.max(state.player.burnDmg || 0, 13);
            if(typeof addFloater === "function") addFloater(en.x, en.y - 36, "500°C VEIN SCALD!!", "#ef4444");
          }
        }
      }
    });
  };
  window.drawEsidisiVFX = function(ctx){
    const now = performance.now() * 0.008;
    esiPuddles.forEach(pd => {
      ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(0.88, pd.life / 0.8));
      const pg = ctx.createRadialGradient(pd.x, pd.y, 4, pd.x, pd.y, pd.r);
      pg.addColorStop(0, "rgba(249,115,22,0.85)"); pg.addColorStop(0.65, "rgba(185,28,28,0.82)"); pg.addColorStop(1, "rgba(69,10,10,0)");
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(pd.x, pd.y, pd.r, 0, 6.283); ctx.fill();
      for(let b = 0; b < 3; b++){
        const ba = b * 2.1 + pd.x, br = (pd.r * 0.48) * Math.sin(now + b);
        const pop = 2.5 + Math.abs(Math.sin(now * 1.5 + b)) * 3.5;
        ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(pd.x + Math.cos(ba)*br, pd.y + Math.sin(ba)*br, pop, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    });
    esiGeysers.forEach(gy => {
      ctx.save(); const pulse = gy.r * (1 - gy.fuse / gy.maxFuse);
      ctx.fillStyle = "rgba(239,68,68,0.22)"; ctx.beginPath(); ctx.arc(gy.x, gy.y, gy.r, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "#f97316"; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(gy.x, gy.y, pulse, 0, 6.283); ctx.stroke();
      ctx.restore();
    });
    esiFx.forEach(f => {
      const t = 1 - (f.life / f.maxLife); ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(0.95, f.life / f.maxLife));
      if(f.kind === "vein_whip"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle); ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 14;
        ctx.strokeStyle = "#b91c1c"; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.arc(0, 0, f.r, -0.95, 0.95); ctx.stroke();
        ctx.strokeStyle = "#f97316"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(0, 0, f.r, -0.85, 0.85); ctx.stroke();
      } else {
        const cr = f.r * (0.35 + t * 0.78); ctx.shadowColor = "#f97316"; ctx.shadowBlur = 20;
        const bg = ctx.createRadialGradient(f.x, f.y, 8, f.x, f.y, cr);
        bg.addColorStop(0, "rgba(255,255,255,0.92)"); bg.addColorStop(0.45, "rgba(250,204,21,0.72)");
        bg.addColorStop(0.8, "rgba(239,68,68,0.48)"); bg.addColorStop(1, "rgba(127,29,29,0)");
        ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(f.x, f.y, cr, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#f97316"; ctx.lineWidth = 4; ctx.stroke();
      }
      ctx.restore();
    });
  };
})();
