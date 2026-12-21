(function(){
  const nySteam = new Array(), nyFx = new Array(), nyGrenades = new Array();
  for(let i = 0; i < 14; i++) nySteam.push({ x: 140 + (i * 173) % 920, y: 180 + (i * 131) % 360, ph: i * 0.7 });
  window.drawNewYorkStreetStage = function(ctx, w, h, t){
    ctx.save();
    ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
    // 2.5D Asphalt Boulevard with Wet Night Gradient & Tire Tracks
    const roadG = ctx.createLinearGradient(0, 152, 0, h - 152);
    roadG.addColorStop(0, "#0f172a"); roadG.addColorStop(0.25, "#1e293b");
    roadG.addColorStop(0.5, "#263347"); roadG.addColorStop(0.75, "#1e293b"); roadG.addColorStop(1, "#0f172a");
    ctx.fillStyle = roadG; ctx.fillRect(18, 152, w - 36, h - 304);
    ctx.strokeStyle = "rgba(15,23,42,0.55)"; ctx.lineWidth = 1.4;
    for(let ax = 54; ax < w - 54; ax += 88){
      for(let ay = 166; ay < h - 166; ay += 64){ ctx.strokeRect(ax, ay, 82, 58); }
    }
    const midY = h * 0.5;
    ctx.fillStyle = "rgba(15,23,42,0.34)";
    ctx.fillRect(24, midY - 58, w - 48, 22); ctx.fillRect(24, midY + 36, w - 48, 22);
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(24, midY - 4); ctx.lineTo(w - 24, midY - 4);
    ctx.moveTo(24, midY + 4); ctx.lineTo(w - 24, midY + 4); ctx.stroke();
    ctx.fillStyle = "rgba(248,250,252,0.82)";
    const cwX = w * 0.5 - 40;
    for(let cy = 162; cy < h - 172; cy += 28){ ctx.fillRect(cwX, cy, 80, 14); }
    // Raised 3D Concrete Sidewalks + Curb Drop-Shadow
    ctx.fillStyle = "rgba(0,0,0,0.52)";
    ctx.fillRect(18, 152, w - 36, 9); ctx.fillRect(18, h - 161, w - 36, 9);
    const swTopG = ctx.createLinearGradient(0, 118, 0, 152);
    swTopG.addColorStop(0, "#475569"); swTopG.addColorStop(1, "#64748b");
    ctx.fillStyle = swTopG; ctx.fillRect(18, 118, w - 36, 34);
    const swBotG = ctx.createLinearGradient(0, h - 152, 0, h - 118);
    swBotG.addColorStop(0, "#64748b"); swBotG.addColorStop(1, "#334155");
    ctx.fillStyle = swBotG; ctx.fillRect(18, h - 152, w - 36, 34);
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6;
    for(let sx = 18; sx < w - 18; sx += 56){
      ctx.strokeRect(sx, 118, 56, 34); ctx.strokeRect(sx, h - 152, 56, 34);
    }
    // 2.5D Extruded 1938 New York Brownstone & Art-Deco Buildings (Top & Bottom)
    const bCols = new Array("#3b1d14", "#292524", "#3f2318", "#1e293b", "#3b1d14");
    const bW = (w - 36) / 5;
    for(let b = 0; b < 5; b++){
      const bx = 18 + b * bW, isDiner = (b === 2);
      // Top Extruded Building Roof + Facade Wall
      ctx.fillStyle = isDiner ? "#451a03" : bCols.at(b);
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
      ctx.fillRect(bx, 72, bW, 46); ctx.strokeRect(bx, 72, bW, 46);
      // 3D Roof Cornice Ledge
      ctx.fillStyle = "#57534e"; ctx.fillRect(bx + 2, 72, bW - 4, 8);
      if(isDiner){
        // Straight's Diner Illuminated Windows + Striped Awning
        ctx.fillStyle = "rgba(254,240,138,0.48)";
        ctx.fillRect(bx + 12, 86, bW * 0.36, 22); ctx.fillRect(bx + bW * 0.54, 86, bW * 0.36, 22);
        for(let st = 0; st < 8; st++){
          ctx.fillStyle = st % 2 === 0 ? "#b91c1c" : "#fef3c7";
          ctx.fillRect(bx + 6 + st * ((bW - 12) / 8), 108, (bW - 12) / 8, 10);
        }
        ctx.fillStyle = "#1c1917"; ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(bx + bW * 0.14, 76, bW * 0.72, 18, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fef08a"; ctx.font = "900 11px sans-serif"; ctx.textAlign = "center";
        ctx.fillText("STRAIGHT'S DINER", bx + bW * 0.5, 89);
      } else {
        for(let wn = 0; wn < 3; wn++){
          const wx = bx + 16 + wn * ((bW - 24) / 3);
          ctx.fillStyle = (b + wn) % 2 === 0 ? "rgba(253,224,71,0.34)" : "rgba(15,23,42,0.85)";
          ctx.fillRect(wx, 85, 22, 22); ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5; ctx.strokeRect(wx, 85, 22, 22);
        }
      }
      // Bottom Extruded Building Roof + Facade
      ctx.fillStyle = bCols.at((b + 2) % 5); ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
      ctx.fillRect(bx, h - 118, bW, 46); ctx.strokeRect(bx, h - 118, bW, 46);
      ctx.fillStyle = "#44403c"; ctx.fillRect(bx + 2, h - 80, bW - 4, 8);
      for(let wn = 0; wn < 3; wn++){
        const wx = bx + 16 + wn * ((bW - 24) / 3);
        ctx.fillStyle = (b + wn) % 3 === 0 ? "rgba(253,224,71,0.30)" : "rgba(15,23,42,0.85)";
        ctx.fillRect(wx, h - 110, 22, 20); ctx.strokeRect(wx, h - 110, 22, 20);
      }
    }
    // Warm Streetlamp Pools + Rising Manhole Steam
    const lamps = new Array(135, w * 0.5 - 190, w * 0.5 + 190, w - 135);
    lamps.forEach(lx => {
      const lyList = new Array(132, h - 132);
      lyList.forEach(ly => {
        const lg = ctx.createRadialGradient(lx, ly, 4, lx, ly, 92);
        lg.addColorStop(0, "rgba(254,240,138,0.42)"); lg.addColorStop(0.55, "rgba(245,158,11,0.14)"); lg.addColorStop(1, "rgba(245,158,11,0)");
        ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, 92, 0, 6.283); ctx.fill();
        ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(lx, ly, 5.5, 0, 6.283); ctx.fill();
      });
    });
    nySteam.forEach(st => {
      const sy = st.y - ((t * 18 + st.ph * 20) % 26);
      const al = 0.16 * (1 - ((t * 18 + st.ph * 20) % 26) / 26);
      ctx.fillStyle = "rgba(203,213,225," + al.toFixed(3) + ")";
      ctx.beginPath(); ctx.arc(st.x + Math.sin(t * 2 + st.ph) * 6, sy, 14, 0, 6.283); ctx.fill();
    });
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
    ctx.restore();
  };
  function drawStraizoStyledArm(ctx, x0, y0, len, p2){
    ctx.save();
    const upLen = len * 0.44;
    const upG = ctx.createLinearGradient(x0, y0 - 5, x0 + upLen, y0 + 5);
    upG.addColorStop(0, "#6b7280"); upG.addColorStop(0.5, "#9ca3af"); upG.addColorStop(1, "#4b5563");
    ctx.fillStyle = upG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(x0, y0 - 5.2, upLen, 10.4, 4.4); ctx.fill(); ctx.stroke();
    const foreX = x0 + upLen - 1, foreLen = len * 0.56;
    const fG = ctx.createLinearGradient(foreX, y0 - 4.5, foreX + foreLen, y0 + 4.5);
    fG.addColorStop(0, "#1c1917"); fG.addColorStop(0.55, "#292524"); fG.addColorStop(1, "#090d16");
    ctx.fillStyle = fG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.roundRect(foreX, y0 - 4.5, foreLen, 9.0, 3.8); ctx.fill(); ctx.stroke();
    const hx = x0 + len - 1.5;
    ctx.fillStyle = "#e2b487"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.15;
    ctx.beginPath(); ctx.roundRect(hx, y0 - 4.4, 7.6, 8.8, 2.5); ctx.fill(); ctx.stroke();
    const ks = new Array(-2.6, -0.8, 0.9, 2.7);
    ks.forEach(sy => { ctx.fillStyle = "#cfa072"; ctx.beginPath(); ctx.arc(hx + 4.4, y0 + sy, 1.0, 0, 6.283); ctx.fill(); });
    ctx.fillStyle = "#e2b487"; ctx.beginPath(); ctx.roundRect(hx + 6.0, y0 - 3.4, 3.4, 6.8, 1.7); ctx.fill(); ctx.stroke();
    if(p2){
      ctx.strokeStyle = "rgba(239,68,68,0.65)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(foreX + 2, y0); ctx.lineTo(hx + 6, y0); ctx.stroke();
    }
    ctx.restore();
  }
  window.drawStraizoModel = function(ctx, en){
    const t = performance.now() * 0.01, p2 = !!(en && en.phase === 2);
    const ext = (en && en.standExtend > 0) ? Math.sin(Math.min(1, en.standExtend / 0.30) * Math.PI) : 0;
    const lReach = 6 + ext * 22, rReach = 6 + ext * 26;
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.46)"; ctx.beginPath(); ctx.ellipse(-2, 3, 22, 25, 0, 0, 6.283); ctx.fill();
    const auraR = p2 ? 38 : 28;
    const ag = ctx.createRadialGradient(0, 0, 5, 0, 0, auraR);
    ag.addColorStop(0, p2 ? "rgba(239,68,68,0.44)" : "rgba(148,163,184,0.22)");
    ag.addColorStop(1, "rgba(15,23,42,0)");
    ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, 0, auraR, 0, 6.283); ctx.fill();
    const wave = Math.sin(t) * 4.2;
    ctx.fillStyle = "#1c1917"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(-6, -13); ctx.quadraticCurveTo(-25, -24 + wave, -42, -15 - wave * 0.6); ctx.quadraticCurveTo(-28, -5 + wave * 0.4, -8, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, 13); ctx.quadraticCurveTo(-24, 23 - wave, -40, 14 + wave * 0.6); ctx.quadraticCurveTo(-26, 5 - wave * 0.4, -8, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    const sides = new Array(-1, 1);
    sides.forEach(sd => {
      const rch = sd < 0 ? lReach : rReach, wy = sd * 19.2;
      drawStraizoStyledArm(ctx, 2, wy, 16.5 + rch * 0.85, p2);
      const shG = ctx.createRadialGradient(-1, wy, 2, -1, wy, 10.6);
      shG.addColorStop(0, "#9ca3af"); shG.addColorStop(1, "#4b5563");
      ctx.fillStyle = shG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(-1, wy, 9.8, 7.2, sd * 0.16, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    const tunicG = ctx.createLinearGradient(-12, -18, 12, 18);
    tunicG.addColorStop(0, "#9ca3af"); tunicG.addColorStop(0.55, "#6b7280"); tunicG.addColorStop(1, "#374151");
    ctx.fillStyle = tunicG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-12, -18, 24, 36, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1f2937";
    ctx.beginPath(); ctx.arc(4, -7, 1.8, 0, 6.283); ctx.arc(4, 7, 1.8, 0, 6.283);
    ctx.arc(9, -6, 1.8, 0, 6.283); ctx.arc(9, 6, 1.8, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#7f1d1d"; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(10.5, -16); ctx.lineTo(10.5, 16); ctx.stroke();
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(9, -3.5, 3.4, 7);
    ctx.fillStyle = "#27272a"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(-2, 0, 12.6, 15.0, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#52525b"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(-2, 0, 11.8, -1.2, 1.2); ctx.stroke();
    ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#27272a"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-22, -7); ctx.lineTo(-13, -13.5); ctx.lineTo(-1, -13.5); ctx.lineTo(6, -10); ctx.lineTo(8.5, 0); ctx.lineTo(6, 10); ctx.lineTo(-1, 13.5); ctx.lineTo(-13, 13.5); ctx.lineTo(-22, 7); ctx.lineTo(-17, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e2b487"; ctx.beginPath(); ctx.arc(3.5, 0, 8.8, -1.28, 1.28); ctx.fill();
    ctx.fillStyle = "#090d16";
    ctx.beginPath(); ctx.moveTo(3, -8.5); ctx.lineTo(10, -5.5); ctx.lineTo(5, -3);
    ctx.moveTo(3, 8.5); ctx.lineTo(10, 5.5); ctx.lineTo(5, 3); ctx.fill();
    ctx.fillStyle = "#ef4444";
    ctx.beginPath(); ctx.arc(6.8, -3.4, 2.1, 0, 6.283); ctx.arc(6.8, 3.4, 2.1, 0, 6.283); ctx.fill();
    if(p2){
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, 26 + Math.sin(t * 8) * 3, 0, 6.283); ctx.stroke();
    }
    ctx.restore();
  };  window.triggerStraizoHydrantGeyser = function(x, y){
    nyFx.push({ kind: "hydrant_geyser", x: x, y: y, r: 128, life: 4.5, maxLife: 4.5, tick: 0 });
    if(typeof addFloater === "function") addFloater(x, y - 34, "FIRE HYDRANT GEYSER — HAMON CONDUCTOR!!", "#38bdf8");
  };
  window.getStraizoMoves = function(en){
    const mv = new Array(
      { id: "straizo_ripper", label: "SPACE RIPPER STINGY EYES!!", windup: 0.65 },
      { id: "straizo_lunge", label: "VAMPIRIC FLASH-STEP LUNGE!", windup: 0.52 },
      { id: "straizo_palm", label: "CORRUPTED HAMON OVERDRIVE SPIRAL!!", windup: 0.58 }
    );
    if(en && en.phase === 2) mv.push({ id: "straizo_grenades", label: "DESPERATE GRENADE BARRAGE!!", windup: 0.50 });
    return mv;
  };
  window.execStraizoMove = function(en, m, ang){
    if(m.id === "straizo_ripper"){
      en.activeMove = { kind: "straizo_ripper", angle: ang, timer: 0.62, fired: false };
      nyFx.push({ kind: "ripper_sight", x: en.x, y: en.y, angle: ang, len: 720, life: 0.34, maxLife: 0.34 });
    } else if(m.id === "straizo_lunge"){
      const tx = state.player ? state.player.x - Math.cos(ang) * 78 : en.x + Math.cos(ang) * 180;
      const ty = state.player ? state.player.y - Math.sin(ang) * 78 : en.y + Math.sin(ang) * 180;
      nyFx.push({ kind: "bat_mist", x: en.x, y: en.y, r: 58, life: 0.45, maxLife: 0.45 });
      en.x = Math.max(48, Math.min(canvas.width - 48, tx)); en.y = Math.max(122, Math.min(canvas.height - 122, ty));
      en.angle = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : ang;
      nyFx.push({ kind: "bat_mist", x: en.x, y: en.y, r: 52, life: 0.35, maxLife: 0.35 });
      en.activeMove = { kind: "straizo_lunge", angle: en.angle, timer: 0.46, dashed: false, hit: false };
    } else if(m.id === "straizo_palm"){
      en.activeMove = { kind: "straizo_palm", angle: ang, timer: 0.52, slammed: false };
      if(typeof addFloater === "function") addFloater(en.x, en.y - 44, "CORRUPTED HAMON OVERDRIVE!!", "#facc15");
    } else if(m.id === "straizo_grenades"){
      en.x = Math.max(54, Math.min(canvas.width - 54, en.x - Math.cos(ang) * 95));
      en.y = Math.max(126, Math.min(canvas.height - 126, en.y - Math.sin(ang) * 95));
      en.activeMove = { kind: "straizo_grenades", angle: ang, timer: 0.72, thrown: 0 };
    }
  };
  window.stepStraizoAndNYStage = function(dt){
    for(let i = nyFx.length - 1; i >= 0; i--){
      const f = nyFx.at(i); f.life -= dt;
      if(f.kind === "hamon_wave"){
        if(state.player && f.life > 0.35){
          const wantA = Math.atan2(state.player.y - f.y, state.player.x - f.x);
          const diff = Math.atan2(Math.sin(wantA - f.angle), Math.cos(wantA - f.angle));
          f.angle += Math.max(-1.8 * dt, Math.min(1.8 * dt, diff));
        }
        f.x += Math.cos(f.angle) * 560 * dt; f.y += Math.sin(f.angle) * 560 * dt;
        if(!f.hit && state.player && Math.hypot(state.player.x - f.x, state.player.y - f.y) <= 32 + (state.player.r || 18)){
          f.hit = true; state.shake = Math.max(state.shake || 0, 10);
          if(typeof hurtPlayer === "function") hurtPlayer(f.dmg);
          state.player.stun = Math.max(state.player.stun || 0, 0.55);
          state.player.kbVx = Math.cos(f.angle) * 480; state.player.kbVy = Math.sin(f.angle) * 480;
          nyFx.push({ kind: "ny_boom", x: f.x, y: f.y, r: 58, life: 0.28, maxLife: 0.28 });
        }
      } else if(f.kind === "hydrant_geyser"){
        f.tick = (f.tick || 0) + dt;
        if(f.tick >= 0.45){
          f.tick = 0;
          (state.enemies || new Array()).forEach(en => {
            if(en && en.hp > 0 && Math.hypot(en.x - f.x, en.y - f.y) <= f.r){
              const ka = Math.atan2(en.y - f.y, en.x - f.x);
              en.kbVx = Math.cos(ka) * 260; en.kbVy = Math.sin(ka) * 260;
              if(selectedChar && (selectedChar.id === "joseph" || selectedChar.id === "jonathan") && typeof damageEnemy === "function"){
                damageEnemy(en, 18, false, 120, ka); en.stun = Math.max(en.stun || 0, 0.55);
              }
            }
          });
        }
      }
      if(f.life <= 0) nyFx.splice(i, 1);
    }
    for(let i = nyGrenades.length - 1; i >= 0; i--){
      const g = nyGrenades.at(i); g.fuse -= dt; g.x += g.vx * dt; g.y += g.vy * dt; g.vx *= 0.91; g.vy *= 0.91;
      if(g.fuse <= 0){
        nyFx.push({ kind: "ny_boom", x: g.x, y: g.y, r: 138, life: 0.52, maxLife: 0.52 });
        state.shake = Math.max(state.shake || 0, 14);
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
        if(state.player && Math.hypot(state.player.x - g.x, state.player.y - g.y) <= 138 + (state.player.r || 18) && typeof hurtPlayer === "function"){
          const ka = Math.atan2(state.player.y - g.y, state.player.x - g.x);
          hurtPlayer(g.dmg); state.player.kbVx = Math.cos(ka) * 520; state.player.kbVy = Math.sin(ka) * 520;
        }
        nyGrenades.splice(i, 1);
      }
    }
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.weapon !== "straizo" || !(en.hp > 0)) return;
      if(!en.phase && en.hp <= en.maxHp * 0.5){
        en.phase = 2; en.speed *= 1.20; state.shake = Math.max(state.shake || 0, 16);
        nyFx.push({ kind: "hamon_vortex", x: en.x, y: en.y, r: 185, life: 0.65, maxLife: 0.65 });
        if(typeof addFloater === "function") addFloater(en.x, en.y - 48, "STRAIZO PHASE 2: STONE MASK OVERDRIVE!!", "#ef4444");
      }
      const mv = en.activeMove; if(!mv) return;
      if(mv.kind === "straizo_ripper"){
        if(!mv.fired && state.player) mv.angle = Math.atan2(state.player.y - en.y, state.player.x - en.x);
        en.angle = mv.angle;
        if(!mv.fired && mv.timer <= 0.30){
          mv.fired = true; state.shake = Math.max(state.shake || 0, 14); state.hitstop = Math.max(state.hitstop || 0, 0.045);
          if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
          const spreads = en.phase === 2 ? new Array(-0.18, -0.06, 0.06, 0.18) : new Array(-0.045, 0.045);
          spreads.forEach(sp => {
            const ba = mv.angle + sp, ex = en.x + Math.cos(ba) * 720, ey = en.y + Math.sin(ba) * 720;
            nyFx.push({ kind: "stingy_beam", x1: en.x, y1: en.y, x2: ex, y2: ey, angle: ba, life: 0.46, maxLife: 0.46 });
            if(state.player){
              const dx = state.player.x - en.x, dy = state.player.y - en.y, fwd = dx * Math.cos(ba) + dy * Math.sin(ba), lat = Math.abs(-dx * Math.sin(ba) + dy * Math.cos(ba));
              if(fwd >= 0 && fwd <= 720 && lat <= 28 + (state.player.r || 18) && typeof hurtPlayer === "function"){
                hurtPlayer(Math.round(en.dmg * 0.90)); state.player.kbVx = Math.cos(ba) * 460; state.player.kbVy = Math.sin(ba) * 460;
              }
            }
          });
        }
      } else if(mv.kind === "straizo_lunge"){
        if(mv.timer > 0.24 && state.player){ mv.angle = Math.atan2(state.player.y - en.y, state.player.x - en.x); en.angle = mv.angle; }
        else {
          if(!mv.dashed){ mv.dashed = true; en.standExtend = 0.28; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy"); }
          en.x += Math.cos(mv.angle) * 720 * dt; en.y += Math.sin(mv.angle) * 720 * dt;
          nyFx.push({ kind: "claw_slash", x: en.x, y: en.y, angle: mv.angle, r: 54, life: 0.22, maxLife: 0.22 });
          if(!mv.hit && state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= (en.r || 22) + 52){
            mv.hit = true; state.shake = Math.max(state.shake || 0, 14); state.hitstop = Math.max(state.hitstop || 0, 0.05);
            if(typeof hurtPlayer === "function") hurtPlayer(Math.round(en.dmg * 0.95));
            state.player.stun = Math.max(state.player.stun || 0, 0.65);
            state.player.kbVx = Math.cos(mv.angle) * 540; state.player.kbVy = Math.sin(mv.angle) * 540;
            en.hp = Math.min(en.maxHp, en.hp + Math.round(en.maxHp * 0.06));
            nyFx.push({ kind: "ny_boom", x: state.player.x, y: state.player.y, r: 78, life: 0.34, maxLife: 0.34 });
            if(typeof addFloater === "function") addFloater(en.x, en.y - 36, "VAMPIRIC DRAIN!!", "#ef4444");
          }
        }
      } else if(mv.kind === "straizo_palm"){
        en.x += Math.cos(mv.angle) * 480 * dt; en.y += Math.sin(mv.angle) * 480 * dt;
        if(!mv.slammed && mv.timer <= 0.24){
          mv.slammed = true; en.standExtend = 0.30; state.shake = Math.max(state.shake || 0, 16); state.hitstop = Math.max(state.hitstop || 0, 0.055);
          if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
          nyFx.push({ kind: "hamon_vortex", x: en.x, y: en.y, r: 175, life: 0.55, maxLife: 0.55 });
          (state.props || new Array()).forEach(pr => { if(pr && pr.hp > 0 && pr.kind === "fire_hydrant" && Math.hypot(pr.x - en.x, pr.y - en.y) <= 190 && typeof shatterProp === "function"){ pr.hp = 0; shatterProp(pr); } });
          const cnt = en.phase === 2 ? 7 : 5;
          for(let w = 0; w < cnt; w++){
            const wa = mv.angle + (w - (cnt - 1) * 0.5) * 0.25;
            nyFx.push({ kind: "hamon_wave", x: en.x + Math.cos(wa)*30, y: en.y + Math.sin(wa)*30, angle: wa, dmg: Math.round(en.dmg * 0.78), life: 0.85, maxLife: 0.85, hit: false });
          }
          if(state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= 175 && typeof hurtPlayer === "function"){
            const ka = Math.atan2(state.player.y - en.y, state.player.x - en.x);
            hurtPlayer(Math.round(en.dmg * 1.1)); state.player.stun = Math.max(state.player.stun || 0, 0.85);
            state.player.kbVx = Math.cos(ka) * 620; state.player.kbVy = Math.sin(ka) * 620;
          }
        }
      } else if(mv.kind === "straizo_grenades" && mv.thrown < 7 && mv.timer <= 0.72 - mv.thrown * 0.09){
        mv.thrown++; const ga = mv.angle + (mv.thrown - 4) * 0.26;
        nyGrenades.push({ x: en.x, y: en.y, vx: Math.cos(ga) * (310 + mv.thrown * 36), vy: Math.sin(ga) * (310 + mv.thrown * 36), fuse: 0.95, dmg: Math.round(en.dmg * 0.78) });
      }
    });
  };
  window.drawStraizoAndNYVFX = function(ctx){
    nyGrenades.forEach(g => {
      ctx.save();
      const pulse = Math.max(8, 28 * (g.fuse / 0.95));
      ctx.strokeStyle = "rgba(239,68,68,0.85)"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(g.x, g.y, pulse, 0, 6.283); ctx.stroke();
      ctx.fillStyle = "rgba(239,68,68,0.18)"; ctx.beginPath(); ctx.arc(g.x, g.y, 138, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(g.x, g.y, 8, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(g.x + 4, g.y - 4, 3 + Math.random()*2, 0, 6.283); ctx.fill();
      ctx.restore();
    });
    nyFx.forEach(f => {
      const t = 1 - (f.life / f.maxLife); ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(0.95, f.life / f.maxLife));
      if(f.kind === "hydrant_geyser"){
        const wg = ctx.createRadialGradient(f.x, f.y, 8, f.x, f.y, f.r);
        wg.addColorStop(0, "rgba(186,230,253,0.78)"); wg.addColorStop(0.65, "rgba(56,189,248,0.36)"); wg.addColorStop(1, "rgba(2,132,199,0)");
        ctx.fillStyle = wg; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (0.4 + (performance.now()*0.002 % 0.6)), 0, 6.283); ctx.stroke();
      } else if(f.kind === "stingy_beam"){
        const px = -Math.sin(f.angle || 0), py = Math.cos(f.angle || 0);
        ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 18;
        new Array(-4.5, 4.5).forEach(off => {
          ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 8.5;
          ctx.beginPath(); ctx.moveTo(f.x1 + px * off, f.y1 + py * off); ctx.lineTo(f.x2 + px * off * 0.4, f.y2 + py * off * 0.4); ctx.stroke();
          ctx.strokeStyle = "#fecaca"; ctx.lineWidth = 3.2; ctx.stroke();
        });
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(f.x2, f.y2, 16 * (f.life / f.maxLife), 0, 6.283); ctx.fill();
      } else if(f.kind === "ripper_sight"){
        ctx.strokeStyle = "rgba(239,68,68,0.75)"; ctx.lineWidth = 2.5; ctx.setLineDash(new Array(9, 6));
        ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(f.x + Math.cos(f.angle)*f.len, f.y + Math.sin(f.angle)*f.len); ctx.stroke(); ctx.setLineDash(new Array());
      } else if(f.kind === "hamon_vortex"){
        const cr = f.r * (0.35 + t * 0.78); ctx.shadowColor = "#facc15"; ctx.shadowBlur = 24;
        const vg = ctx.createRadialGradient(f.x, f.y, 10, f.x, f.y, cr);
        vg.addColorStop(0, "rgba(254,240,138,0.65)"); vg.addColorStop(0.55, "rgba(239,68,68,0.38)"); vg.addColorStop(1, "rgba(127,29,29,0)");
        ctx.fillStyle = vg; ctx.beginPath(); ctx.arc(f.x, f.y, cr, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 5.5; ctx.beginPath(); ctx.arc(f.x, f.y, cr, 0, 6.283); ctx.stroke();
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(f.x, f.y, cr * 0.68, 0, 6.283); ctx.stroke();
      } else if(f.kind === "hamon_wave"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle); ctx.shadowColor = "#facc15"; ctx.shadowBlur = 16;
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 8.5; ctx.beginPath(); ctx.arc(0, 0, 26, -0.92, 0.92); ctx.stroke();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4.2; ctx.beginPath(); ctx.arc(0, 0, 26, -0.92, 0.92); ctx.stroke();
        ctx.strokeStyle = "rgb(255,255,255)"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(0, 0, 26, -0.82, 0.82); ctx.stroke();
      } else if(f.kind === "claw_slash"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle); ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 14;
        ctx.strokeStyle = "#7f1d1d"; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(10, 0, f.r, -0.85, 0.85); ctx.stroke();
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(10, 0, f.r, -0.85, 0.85); ctx.stroke();
        ctx.strokeStyle = "rgb(255,255,255)"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(10, 0, f.r, -0.75, 0.75); ctx.stroke();
      } else if(f.kind === "ny_boom"){
        const cr = f.r * (0.35 + t * 0.78); ctx.shadowColor = "#f97316"; ctx.shadowBlur = 22;
        const bg = ctx.createRadialGradient(f.x, f.y, 8, f.x, f.y, cr);
        bg.addColorStop(0, "rgba(255,255,255,0.92)"); bg.addColorStop(0.45, "rgba(250,204,21,0.72)");
        bg.addColorStop(0.8, "rgba(234,88,12,0.45)"); bg.addColorStop(1, "rgba(185,28,28,0)");
        ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(f.x, f.y, cr, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 4.5; ctx.stroke();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5; ctx.stroke();
      } else if(f.kind === "bat_mist"){
        ctx.fillStyle = "rgba(127,29,29,0.68)"; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (1 + t * 0.55), 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.5; ctx.stroke();
      }
      ctx.restore();
    });
  };
})();