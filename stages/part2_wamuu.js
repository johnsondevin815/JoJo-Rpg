(function(){
  const wamFx = new Array(), wamTornadoes = new Array();
  function drawWamuuReferenceArm(ctx, x0, y0, len, ang, hasGoldCoils, p2){
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(ang);
    const bG = ctx.createLinearGradient(0, -5.8, len, 5.8);
    bG.addColorStop(0, "#6e5f44"); bG.addColorStop(0.5, "#a3916e"); bG.addColorStop(1, "#5c4e36");
    ctx.fillStyle = bG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(0, -5.8, len, 11.6, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
    ctx.fillRect(len * 0.28, -6.1, 3.8, 12.2); ctx.strokeRect(len * 0.28, -6.1, 3.8, 12.2);
    if(hasGoldCoils){
      for(let c = 0; c < 4; c++){
        const cx = len - 13 + c * 3.1;
        ctx.fillStyle = c % 2 === 0 ? "#fde047" : "#ca8a04"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.roundRect(cx, -6.4, 2.8, 12.8, 1.4); ctx.fill(); ctx.stroke();
      }
    } else {
      ctx.fillStyle = "#eab308"; ctx.fillRect(len - 7, -5.5, 5.5, 11); ctx.strokeRect(len - 7, -5.5, 5.5, 11);
    }
    ctx.fillStyle = "#a3916e"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.roundRect(len - 1.5, -4.8, 8.2, 9.6, 2.8); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function drawAnatomicalZombieHorse(ctx, hx, hy, ph, now){
    ctx.save(); ctx.translate(hx, hy);
    ctx.fillStyle = "rgba(0,0,0,0.48)"; ctx.beginPath(); ctx.ellipse(0, 4, 25, 10, 0, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#2e1065"; ctx.lineWidth = 4.0; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(11, -5); ctx.lineTo(19 + ph * 10, -11); ctx.moveTo(11, 5); ctx.lineTo(19 - ph * 10, 11);
    ctx.moveTo(-12, -5); ctx.lineTo(-20 - ph * 10, -11); ctx.moveTo(-12, 5); ctx.lineTo(-20 + ph * 10, 11);
    ctx.stroke();
    ctx.fillStyle = "#94a3b8";
    new Array([19 + ph * 10, -11], [19 - ph * 10, 11], [-20 - ph * 10, -11], [-20 + ph * 10, 11]).forEach(([lx, ly]) => {
      ctx.beginPath(); ctx.arc(lx, ly, 2.2, 0, 6.283); ctx.fill();
    });
    const tw = Math.sin(now * 16 + hy) * 4;
    ctx.fillStyle = "#581c87"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-28, -4 + tw, -34, tw * 1.4); ctx.quadraticCurveTo(-27, 5 + tw, -18, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    const bG = ctx.createLinearGradient(-18, -9, 18, 9);
    bG.addColorStop(0, "#3b0764"); bG.addColorStop(0.5, "#6b21a8"); bG.addColorStop(1, "#4c1d95");
    ctx.fillStyle = bG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-18, -5); ctx.quadraticCurveTo(-10, -10.5, 0, -7.5); ctx.quadraticCurveTo(11, -10.5, 17, -5.5);
    ctx.lineTo(19, 0); ctx.lineTo(17, 5.5); ctx.quadraticCurveTo(11, 10.5, 0, 7.5); ctx.quadraticCurveTo(-10, 10.5, -18, 5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-7, -7.5, 11, 15, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#581c87"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(13, -5); ctx.lineTo(29, -3.5); ctx.lineTo(32, 0); ctx.lineTo(29, 3.5); ctx.lineTo(13, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.moveTo(19, -3.2); ctx.lineTo(28, -2.2); ctx.lineTo(28, 2.2); ctx.lineTo(19, 3.2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(23, -3.6, 1.7, 0, 6.283); ctx.arc(23, 3.6, 1.7, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  function drawZombieChariotRig(ctx, now, cabOffsetX, mountProg){
    ctx.save(); ctx.translate(cabOffsetX, 0); ctx.globalAlpha = Math.max(0.2, Math.min(1, mountProg));
    const gallop = Math.sin(now * 28);
    ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.fillRect(14, -2.5, 44, 5); ctx.strokeRect(14, -2.5, 44, 5);
    ctx.fillStyle = "#eab308"; ctx.fillRect(46, -18, 4.5, 36); ctx.strokeRect(46, -18, 4.5, 36);
    drawAnatomicalZombieHorse(ctx, 56 + gallop * 5, -17, gallop, now);
    drawAnatomicalZombieHorse(ctx, 56 - gallop * 5, 17, -gallop, now);
    new Array(-24, 24).forEach(wy => {
      ctx.fillStyle = "#451a03"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-18, wy - 4.5, 36, 9, 3); ctx.fill(); ctx.stroke();
      const rot = (now * 32) % 6.283;
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(Math.cos(rot)*14, wy - 4); ctx.lineTo(-Math.cos(rot)*14, wy + 4); ctx.stroke();
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-4, wy + (wy < 0 ? -4.5 : 4.5)); ctx.quadraticCurveTo(6, wy + (wy < 0 ? -15 : 15), 12, wy + (wy < 0 ? -11 : 11)); ctx.lineTo(4, wy + (wy < 0 ? -4.5 : 4.5)); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    const cabG = ctx.createLinearGradient(-20, -20, 22, 20);
    cabG.addColorStop(0, "#78350f"); cabG.addColorStop(0.5, "#eab308"); cabG.addColorStop(1, "#b45309");
    ctx.fillStyle = cabG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-20, -18); ctx.lineTo(12, -19); ctx.quadraticCurveTo(25, 0, 12, 19); ctx.lineTo(-20, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7f1d1d"; ctx.beginPath(); ctx.roundRect(-15, -13, 24, 26, 5); ctx.fill();
    ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(15, -10); ctx.lineTo(21, 0); ctx.lineTo(15, 10); ctx.stroke();
    ctx.restore();
  }
  window.drawWamuuModel = function(ctx, en){
    const now = performance.now() * 0.001, p2 = !!(en && en.phase === 2);
    const mv = en && en.activeMove, onChariot = !!(mv && mv.kind === "wamuu_chariot_charge");
    const breathe = Math.sin(now * 3.2), sway = onChariot ? 0 : Math.cos(now * 2.0) * 0.045;
    const sandstormPose = !!(mv && mv.kind === "wamuu_sandstorm");
    const ext = (en && en.standExtend > 0) ? Math.sin(Math.min(1, en.standExtend / 0.30) * Math.PI) : 0;
    ctx.save();
    if(onChariot){
      const boardT = mv.timer > 1.45 ? Math.min(1, (2.05 - mv.timer) / 0.60) : 1;
      const dismountT = mv.timer < 0.35 ? Math.min(1, (0.35 - mv.timer) / 0.35) : 0;
      const cabX = -26 * (1 - boardT);
      drawZombieChariotRig(ctx, now, cabX, Math.min(1, boardT * 1.6) * (1 - dismountT * 0.7));
      const jumpArc = mv.timer > 1.45 ? Math.sin(boardT * Math.PI) : (mv.timer < 0.35 ? Math.sin(dismountT * Math.PI) : 0);
      const riderX = -26 * boardT + dismountT * 24;
      ctx.translate(riderX, 0);
      ctx.scale(1 + jumpArc * 0.36, 1 + jumpArc * 0.36);
      if(mv.timer <= 0.35) ctx.rotate(jumpArc * 0.35);
    }
    ctx.rotate(sway);
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.beginPath(); ctx.ellipse(-2, 3, 24, 27, 0, 0, 6.283); ctx.fill();
    const auraR = (p2 ? 44 : 33) + breathe * 2.5;
    const ag = ctx.createRadialGradient(0, 0, 5, 0, 0, auraR);
    ag.addColorStop(0, p2 ? "rgba(34,211,238,0.52)" : "rgba(56,189,248,0.32)"); ag.addColorStop(1, "rgba(15,23,42,0)");
    ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, 0, auraR, 0, 6.283); ctx.fill();
    if(p2){
      ctx.strokeStyle = "rgba(186,230,253,0.78)"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, 29 + Math.sin(now * 8) * 2, 0, 6.283); ctx.stroke();
    }
    const lAng = sandstormPose ? 0.35 : (onChariot ? 0.18 : (-0.52 + breathe * 0.06 - ext * 0.35));
    const rAng = sandstormPose ? -0.35 : (onChariot ? -0.18 : (0.28 - breathe * 0.05 - ext * 0.28));
    drawWamuuReferenceArm(ctx, -1, -19.5, 22 + ext * 16, lAng, true, p2);
    drawWamuuReferenceArm(ctx, 1, 19.5, 23 + ext * 20, rAng, false, p2);
    new Array(-1, 1).forEach(sd => {
      const wy = sd * (19.6 + breathe * 0.4);
      const shG = ctx.createRadialGradient(-1, wy, 2, -1, wy, 11.6);
      shG.addColorStop(0, "#b8a582"); shG.addColorStop(0.65, "#8c7a58"); shG.addColorStop(1, "#4a402c");
      ctx.fillStyle = shG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(-1, wy, 11.0, 8.4, sd * 0.16, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    const bodyG = ctx.createLinearGradient(-14, -19, 14, 19);
    bodyG.addColorStop(0, "#6e5f44"); bodyG.addColorStop(0.5, "#a3916e"); bodyG.addColorStop(1, "#5c4e36");
    ctx.fillStyle = bodyG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.roundRect(-13.5, -19.5, 27, 39, 9.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#312e81"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-5, -18.5, 16.5, 37, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15";
    for(let sy = -14; sy <= 14; sy += 7){ ctx.beginPath(); ctx.arc(-2.5, sy, 1.5, 0, 6.283); ctx.fill(); }
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(4, -9); ctx.lineTo(9, -9); ctx.moveTo(4, 9); ctx.lineTo(9, 9); ctx.stroke();
    ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(4, -9, 2.0, 0, 6.283); ctx.arc(4, 9, 2.0, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#d6c38d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(-14, -16, 7.5, 32, 3.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(-9.5, 0, 3.4, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(2.5, 0, 10.6, -1.3, 1.3); ctx.stroke();
    ctx.fillStyle = "#ca8a04"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-9, -10.5, 14, 21, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#a3916e"; ctx.beginPath(); ctx.arc(5.2, 0, 9.5, -1.42, 1.42); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#b91c1c"; ctx.fillRect(6.5, -3.5, 4.5, 7);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(2.5, -10.6, 3.2, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.arc(2.5, 10.6, 3.2, 0, 6.283); ctx.stroke();
    const hornLen = p2 ? 24 : 18;
    const hG = ctx.createLinearGradient(8, 0, 8 + hornLen, 0);
    hG.addColorStop(0, "#fef08a"); hG.addColorStop(0.5, "#f8fafc"); hG.addColorStop(1, "#94a3b8");
    ctx.fillStyle = hG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(8, -3.2); ctx.lineTo(8 + hornLen, 0); ctx.lineTo(8, 3.2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = p2 ? "#22d3ee" : "#fde047"; ctx.beginPath(); ctx.arc(8.5, -3.5, 2.0, 0, 6.283); ctx.arc(8.5, 3.5, 2.0, 0, 6.283); ctx.fill();
    ctx.restore();
  };
  window.getWamuuMoves = function(en){
    const mv = new Array(
      { id: "wamuu_sandstorm", label: "DIVINE SANDSTORM!!", windup: 0.62 },
      { id: "wamuu_chariot_charge", label: "ZOMBIE-DRAWN WAR CHARIOT STAMPEDE!!", windup: 0.56 },
      { id: "wamuu_gale_cyclone", label: "WARRIOR'S GALE CYCLONE!!", windup: 0.52 }
    );
    if(en && en.phase === 2) mv.push({ id: "wamuu_atmospheric_rift", label: "FINAL MODE: ATMOSPHERIC RIFT!!", windup: 0.72 });
    return mv;
  };
  window.execWamuuMove = function(en, m, ang){
    if(m.id === "wamuu_sandstorm"){
      en.activeMove = { kind: "wamuu_sandstorm", angle: ang, timer: 0.75, tick: 0 };
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    } else if(m.id === "wamuu_chariot_charge"){
      en.activeMove = { kind: "wamuu_chariot_charge", angle: ang, timer: 2.05, hit: false, shot: 0, skidDone: false };
      wamFx.push({ kind: "chariot_lane", x: en.x, y: en.y, angle: ang, len: 640, life: 0.62, maxLife: 0.62 });
      wamFx.push({ kind: "summon_rune", x: en.x - Math.cos(ang)*26, y: en.y - Math.sin(ang)*26, r: 74, life: 0.65, maxLife: 0.65 });
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
    } else if(m.id === "wamuu_gale_cyclone"){
      en.activeMove = { kind: "wamuu_gale_cyclone", angle: ang, timer: 0.35 };
      en.standExtend = 0.30; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      const cnt = en.phase === 2 ? 5 : 3;
      for(let k = 0; k < cnt; k++){
        const ba = ang + (k - (cnt - 1) * 0.5) * 0.28;
        if(state.projectiles) state.projectiles.push({ fromPlayer: false, shape: "sandstorm_swirl", streamAngle: ba, spinDir: (k % 2 === 0 ? 1 : -1), x: en.x + Math.cos(ba)*30, y: en.y + Math.sin(ba)*30, vx: Math.cos(ba)*520, vy: Math.sin(ba)*520, r: 16, dmg: Math.round(en.dmg * 0.58), color: "#38bdf8", life: 1.65 });
      }
    } else if(m.id === "wamuu_atmospheric_rift"){
      en.activeMove = { kind: "wamuu_atmospheric_rift", angle: ang, timer: 0.55, launched: false }; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
      wamFx.push({ kind: "rift_sight", x: en.x, y: en.y, angle: ang, len: 680, life: 0.40, maxLife: 0.40 });
    }
  };
  window.stepWamuuBoss = function(dt){
    for(let i = wamTornadoes.length - 1; i >= 0; i--){
      const tn = wamTornadoes.at(i); tn.life -= dt; tn.spin += 13 * dt; if(!tn.trail) tn.trail = new Array(); tn.trail.push({ x: tn.x, y: tn.y, r: tn.r }); if(tn.trail.length > 12) tn.trail.shift();
      const cw = (typeof canvas !== "undefined" ? canvas.width : 1200), ch = (typeof canvas !== "undefined" ? canvas.height : 720);
      if(tn.launchT > 0){
        tn.launchT -= dt;
        tn.r = Math.min(tn.maxR, tn.r + ((tn.maxR - 58) / 0.45) * dt);
        tn.x += Math.cos(tn.angle) * 460 * dt; tn.y += Math.sin(tn.angle) * 460 * dt;
      } else {
        tn.stepT -= dt;
        if(tn.stepT <= 0){
          tn.stepT = 0.46;
          const turn = Math.random() < 0.5 ? 1.5708 : -1.5708;
          tn.dir += turn;
        }
        tn.x += Math.cos(tn.dir) * 320 * dt; tn.y += Math.sin(tn.dir) * 320 * dt;
      }
      if(tn.x < tn.r + 35){ tn.x = tn.r + 35; tn.dir = 0; tn.angle = 0; }
      if(tn.x > cw - tn.r - 35){ tn.x = cw - tn.r - 35; tn.dir = Math.PI; tn.angle = Math.PI; }
      if(tn.y < tn.r + 100){ tn.y = tn.r + 100; tn.dir = 1.5708; tn.angle = 1.5708; }
      if(tn.y > ch - tn.r - 95){ tn.y = ch - tn.r - 95; tn.dir = -1.5708; tn.angle = -1.5708; }
      if(state.player){
        const d = Math.hypot(state.player.x - tn.x, state.player.y - tn.y);
        if(d > 35 && d <= tn.r + 155){
          const pa = Math.atan2(tn.y - state.player.y, tn.x - state.player.x);
          state.player.x += Math.cos(pa) * 165 * dt; state.player.y += Math.sin(pa) * 165 * dt;
        }
        tn.tick += dt;
        if(tn.tick >= 0.24 && d <= tn.r * 0.88){
          tn.tick = 0; state.shake = Math.max(state.shake || 0, 12);
          if(typeof hurtPlayer === "function") hurtPlayer(tn.dmg);
          const ka = Math.atan2(state.player.y - tn.y, state.player.x - tn.x);
          state.player.kbVx = Math.cos(ka) * 360; state.player.kbVy = Math.sin(ka) * 360;
        }
      }
      if(tn.life <= 0) wamTornadoes.splice(i, 1);
    }
    for(let i = wamFx.length - 1; i >= 0; i--){
      const f = wamFx.at(i); f.life -= dt;
      if(f.kind === "rift_fissure" && state.player){
        const dx = state.player.x - f.x1, dy = state.player.y - f.y1, ang = Math.atan2(f.y2 - f.y1, f.x2 - f.x1);
        const fwd = dx * Math.cos(ang) + dy * Math.sin(ang), lat = Math.abs(-dx * Math.sin(ang) + dy * Math.cos(ang));
        if(fwd >= 0 && fwd <= 680 && lat <= 46){
          const pull = (-dx * Math.sin(ang) + dy * Math.cos(ang)) > 0 ? 1 : -1;
          state.player.x -= Math.sin(ang) * pull * 140 * dt; state.player.y += Math.cos(ang) * pull * 140 * dt;
          f.tick = (f.tick || 0) + dt;
          if(f.tick >= 0.40 && typeof hurtPlayer === "function"){ f.tick = 0; hurtPlayer(f.dmg); }
        }
      }
      if(f.life <= 0) wamFx.splice(i, 1);
    }
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.weapon !== "wind" || !(en.hp > 0)) return;
      if(!en.phase && en.hp <= en.maxHp * 0.5){
        en.phase = 2; en.speed *= 1.24; state.shake = Math.max(state.shake || 0, 16);
        wamFx.push({ kind: "wind_boom", x: en.x, y: en.y, r: 185, life: 0.65, maxLife: 0.65 });
        if(typeof addFloater === "function") addFloater(en.x, en.y - 48, "WAMUU PHASE 2: WIND SUIT & FINAL MODE!!", "#22d3ee");
      }
      const mv = en.activeMove; if(!mv) return;
      if(mv.kind === "wamuu_sandstorm"){
        if(state.player){ const wa = Math.atan2(state.player.y - en.y, state.player.x - en.x); const df = Math.atan2(Math.sin(wa - mv.angle), Math.cos(wa - mv.angle)); mv.angle += Math.max(-1.4 * dt, Math.min(1.4 * dt, df)); en.angle = mv.angle; }
        mv.tick = (mv.tick || 0) + dt;
        wamFx.push({ kind: "sandstorm_cone", x: en.x, y: en.y, angle: mv.angle, r: 340, life: 0.14, maxLife: 0.14 });
        if(mv.tick >= 0.16 && state.player){
          mv.tick = 0; const dx = state.player.x - en.x, dy = state.player.y - en.y, fwd = dx * Math.cos(mv.angle) + dy * Math.sin(mv.angle), lat = Math.abs(-dx * Math.sin(mv.angle) + dy * Math.cos(mv.angle));
          if(fwd >= 0 && fwd <= 340 && lat <= 28 + fwd * 0.24 && typeof hurtPlayer === "function"){
            hurtPlayer(Math.round(en.dmg * 0.32)); state.shake = Math.max(state.shake || 0, 9);
            state.player.kbVx = Math.cos(mv.angle) * 340; state.player.kbVy = Math.sin(mv.angle) * 340;
          }
        }
      } else if(mv.kind === "wamuu_chariot_charge"){
        if(mv.timer > 1.45){
          if(state.player){ mv.angle = Math.atan2(state.player.y - en.y, state.player.x - en.x); en.angle = mv.angle; }
        } else if(mv.timer > 0.35){
          en.angle = mv.angle; en.x += Math.cos(mv.angle) * 700 * dt; en.y += Math.sin(mv.angle) * 700 * dt; const cw = (typeof canvas !== "undefined" ? canvas.width : 1200), ch = (typeof canvas !== "undefined" ? canvas.height : 720); if (en.x < 85 || en.x > cw - 85) { mv.angle = Math.PI - mv.angle; en.angle = mv.angle; en.x = Math.max(85, Math.min(cw - 85, en.x)); } if (en.y < 145 || en.y > ch - 145) { mv.angle = -mv.angle; en.angle = mv.angle; en.y = Math.max(145, Math.min(ch - 145, en.y)); }
          wamFx.push({ kind: "wind_wake", x: en.x, y: en.y, angle: mv.angle, r: 68, life: 0.24, maxLife: 0.24 });
          wamFx.push({ kind: "dust_cloud", x: en.x - Math.cos(mv.angle)*28, y: en.y - Math.sin(mv.angle)*28, r: 30, life: 0.38, maxLife: 0.38 });
          if(mv.shot < 3 && mv.timer <= 1.32 - mv.shot * 0.30){
            mv.shot++; const ba = mv.angle;
            if(state.projectiles) state.projectiles.push({ fromPlayer: false, shape: "knife", x: en.x + Math.cos(ba)*46, y: en.y + Math.sin(ba)*46, vx: Math.cos(ba)*780, vy: Math.sin(ba)*780, r: 8, dmg: Math.round(en.dmg * 0.5), color: "#facc15", life: 1.3 });
          }
          if(!mv.hit && state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= (en.r || 24) + 60){
            mv.hit = true; state.shake = Math.max(state.shake || 0, 18); state.hitstop = Math.max(state.hitstop || 0, 0.065);
            if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
            if(typeof hurtPlayer === "function") hurtPlayer(Math.round(en.dmg * 1.2));
            state.player.stun = Math.max(state.player.stun || 0, 0.9);
            state.player.kbVx = Math.cos(mv.angle) * 720; state.player.kbVy = Math.sin(mv.angle) * 720;
            wamFx.push({ kind: "wind_boom", x: state.player.x, y: state.player.y, r: 125, life: 0.42, maxLife: 0.42 });
            if(typeof addFloater === "function") addFloater(state.player.x, state.player.y - 38, "WAR CHARIOT CRUSH!!", "#facc15");
          }
        } else if(!mv.skidDone){
          mv.skidDone = true; state.shake = Math.max(state.shake || 0, 14);
          wamFx.push({ kind: "wind_boom", x: en.x, y: en.y, r: 130, life: 0.45, maxLife: 0.45 });
        }
      } else if(mv.kind === "wamuu_atmospheric_rift"){
        en.angle += 24 * dt; en.standExtend = 0.25;
        wamFx.push({ kind: "mega_tornado", x: en.x, y: en.y, r: 58, spin: en.angle, life: 0.12, maxLife: 0.12 });
        if(!mv.launched && mv.timer <= 0.08){
          mv.launched = true; en.standExtend = 0.35; state.shake = Math.max(state.shake || 0, 14);
          if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
          const cardAng = Math.round(mv.angle / 1.5708) * 1.5708;
          wamTornadoes.push({ x: en.x, y: en.y, r: 58, maxR: 168, angle: mv.angle, dir: cardAng, launchT: 0.45, stepT: 0.46, life: 3.1, spin: 0, trail: new Array(), tick: 0, dmg: Math.round(en.dmg * 0.44) });
        }
      }
    });
  };
  window.drawWamuuVFX = function(ctx){
    const now = performance.now() * 0.015;
    wamTornadoes.forEach(tn => {
      ctx.save();
      const alpha = Math.max(0, Math.min(0.96, tn.life / 0.45));
      if(tn.trail && tn.trail.length > 1){
        for(let k = 0; k < tn.trail.length - 1; k++){
          const pt = tn.trail.at(k), frac = (k + 1) / tn.trail.length;
          ctx.globalAlpha = alpha * frac * 0.28;
          ctx.strokeStyle = "#34d399"; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r * (0.45 + frac * 0.45), tn.spin + k, tn.spin + k + 2.3); ctx.stroke();
        }
      }
      ctx.globalAlpha = alpha;
      ctx.shadowColor = "#10b981"; ctx.shadowBlur = 22;
      const g = ctx.createRadialGradient(tn.x, tn.y, 8, tn.x, tn.y, tn.r);
      g.addColorStop(0, "rgba(236,253,245,0.85)"); g.addColorStop(0.32, "rgba(110,231,183,0.58)");
      g.addColorStop(0.72, "rgba(16,185,129,0.34)"); g.addColorStop(1, "rgba(5,150,105,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(tn.x, tn.y, tn.r, 0, 6.283); ctx.fill();
      // Bold Mint-Emerald Concentric C-Arcs Matching Gale Cyclones (image_oNKZqa)
      const rings = new Array(
        { rf: 0.92, lw: 10, col: "#34d399", sp: 1.0, off: 0.0 },
        { rf: 0.72, lw: 12, col: "#a7f3d0", sp: -1.25, off: 1.1 },
        { rf: 0.50, lw: 11, col: "#10b981", sp: 1.5, off: 2.3 },
        { rf: 0.30, lw: 9,  col: "#ecfdf5", sp: -1.8, off: 0.6 }
      );
      rings.forEach(rg => {
        const rr = tn.r * rg.rf, sa = tn.spin * rg.sp + rg.off;
        ctx.strokeStyle = rg.col; ctx.lineWidth = rg.lw; ctx.lineCap = "butt";
        ctx.beginPath(); ctx.arc(tn.x, tn.y, rr, sa, sa + 2.35); ctx.stroke();
        ctx.beginPath(); ctx.arc(tn.x, tn.y, rr, sa + Math.PI, sa + Math.PI + 2.15); ctx.stroke();
      });
      // Dark Ink Eye-Dots Orbiting Inner Vortex (Matching Gale Cyclone Dots)
      for(let d = 0; d < 4; d++){
        const da = tn.spin * 1.35 + d * 1.5708, dr = tn.r * 0.56;
        ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(tn.x + Math.cos(da) * dr, tn.y + Math.sin(da) * dr, 5.2, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    });
    wamFx.forEach(f => {
      const t = 1 - (f.life / f.maxLife); ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(0.96, f.life / f.maxLife));
      if(f.kind === "mega_tornado"){
        ctx.shadowColor = "#10b981"; ctx.shadowBlur = 18;
        const g = ctx.createRadialGradient(f.x, f.y, 6, f.x, f.y, f.r);
        g.addColorStop(0, "rgba(236,253,245,0.85)"); g.addColorStop(0.55, "rgba(52,211,153,0.48)"); g.addColorStop(1, "rgba(16,185,129,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
        new Array(0.88, 0.58, 0.34).forEach((rf, idx) => {
          const rr = f.r * rf, sa = f.spin * (idx % 2 === 0 ? 1.4 : -1.4) + idx * 1.2;
          ctx.strokeStyle = idx === 1 ? "#a7f3d0" : "#34d399"; ctx.lineWidth = 8 - idx * 1.5;
          ctx.beginPath(); ctx.arc(f.x, f.y, rr, sa, sa + 2.3); ctx.stroke();
          ctx.beginPath(); ctx.arc(f.x, f.y, rr, sa + Math.PI, sa + Math.PI + 2.1); ctx.stroke();
        });
      } else if(f.kind === "chariot_lane" || f.kind === "rift_sight"){
        ctx.strokeStyle = f.kind === "chariot_lane" ? "rgba(250,204,21,0.58)" : "rgba(34,211,238,0.8)";
        ctx.lineWidth = f.kind === "chariot_lane" ? 54 : 3.5; ctx.setLineDash(new Array(12, 8));
        ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(f.x + Math.cos(f.angle)*f.len, f.y + Math.sin(f.angle)*f.len); ctx.stroke(); ctx.setLineDash(new Array());
      } else if(f.kind === "rift_fissure"){
        ctx.shadowColor = "#22d3ee"; ctx.shadowBlur = 16;
        ctx.strokeStyle = "rgba(8,145,178,0.55)"; ctx.lineWidth = 36; ctx.beginPath(); ctx.moveTo(f.x1, f.y1); ctx.lineTo(f.x2, f.y2); ctx.stroke();
        ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 3.5;
        ctx.beginPath();
        for(let s = 0; s <= 16; s++){
          const k = s / 16, bx = f.x1 + (f.x2 - f.x1) * k, by = f.y1 + (f.y2 - f.y1) * k;
          const jx = bx + Math.sin(now * 2 + s * 3) * 8, jy = by + Math.cos(now * 2 + s * 3) * 8;
          if(s === 0) ctx.moveTo(jx, jy); else ctx.lineTo(jx, jy);
        }
        ctx.stroke();
      } else if(f.kind === "summon_rune"){
        ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (0.4 + t * 0.7), 0, 6.283); ctx.stroke();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 0.65, 0, 6.283); ctx.stroke();
      } else if(f.kind === "dust_cloud"){
        ctx.fillStyle = "rgba(214,195,165,0.48)"; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (0.7 + t * 0.7), 0, 6.283); ctx.fill();
      } else if(f.kind === "sandstorm_cone"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle);
        const cg = ctx.createLinearGradient(0, 0, f.r, 0);
        cg.addColorStop(0, "rgba(34,211,238,0.68)"); cg.addColorStop(0.6, "rgba(16,185,129,0.34)"); cg.addColorStop(1, "rgba(56,189,248,0)");
        ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(16, -18); ctx.lineTo(f.r, -96); ctx.lineTo(f.r, 96); ctx.lineTo(16, 18); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 2.4;
        for(let r = 45; r < f.r; r += 55){ ctx.beginPath(); ctx.ellipse(r, 0, 12, 16 + r * 0.22, 0, 0, 6.283); ctx.stroke(); }
      } else if(f.kind === "rift_beam"){
        ctx.shadowColor = "#22d3ee"; ctx.shadowBlur = 24;
        ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(f.x1, f.y1); ctx.lineTo(f.x2, f.y2); ctx.stroke();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 18; ctx.stroke();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 7; ctx.stroke();
      } else if(f.kind === "wind_wake"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle); ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(0, 0, f.r, -0.85, 0.85); ctx.stroke();
      } else {
        const cr = f.r * (0.35 + t * 0.78); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(f.x, f.y, cr, 0, 6.283); ctx.stroke();
      }
      ctx.restore();
    });
  };
})();
