(function(){
  const uvZones = new Array();
  window.triggerBunkerUVField = function(x, y){
    uvZones.push({ x: x, y: y, r: 132, life: 5.5, maxLife: 5.5, tick: 0 });
    if(typeof addFloater === "function") addFloater(x, y - 34, "UV CONTAINMENT BEAM — PILLAR MAN BURN!!", "#c084fc");
  };
  window.drawGermanBunkerStage = function(ctx, w, h, t){
    ctx.save();
    ctx.fillStyle = "#070b12"; ctx.fillRect(0, 0, w, h);
    // 2.5D Poured Concrete Bunker Floor with Beveled Slabs & Corner Bolts
    const flG = ctx.createRadialGradient(w * 0.5, h * 0.45, 50, w * 0.5, h * 0.5, w * 0.65);
    flG.addColorStop(0, "#334155"); flG.addColorStop(0.55, "#1e293b"); flG.addColorStop(1, "#0f172a");
    ctx.fillStyle = flG; ctx.fillRect(18, 90, w - 36, h - 180);
    for(let gx = 36; gx < w - 54; gx += 96){
      for(let gy = 108; gy < h - 118; gy += 84){
        const bw = Math.min(92, w - 38 - gx), bh = Math.min(80, h - 108 - gy);
        ctx.strokeStyle = "rgba(9,13,22,0.72)"; ctx.lineWidth = 2; ctx.strokeRect(gx, gy, bw, bh);
        ctx.strokeStyle = "rgba(148,163,184,0.12)"; ctx.lineWidth = 1; ctx.strokeRect(gx + 2, gy + 2, bw - 4, bh - 4);
        ctx.fillStyle = "rgba(15,23,42,0.65)";
        ctx.beginPath(); ctx.arc(gx + 6, gy + 6, 1.8, 0, 6.283); ctx.arc(gx + bw - 6, gy + 6, 1.8, 0, 6.283); ctx.fill();
      }
    }
    // Recessed Industrial Steel Drainage Channels
    const trenches = new Array(w * 0.28, w * 0.72);
    trenches.forEach(tx => {
      ctx.fillStyle = "#090d16"; ctx.fillRect(tx - 10, 96, 20, h - 192);
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.6;
      for(let ty = 104; ty < h - 104; ty += 12){
        ctx.beginPath(); ctx.moveTo(tx - 8, ty); ctx.lineTo(tx + 8, ty); ctx.stroke();
      }
    });
    // 3D Wall Perimeter Drop-Shadow & Yellow-Black Hazard Striping
    ctx.fillStyle = "rgba(0,0,0,0.48)"; ctx.fillRect(18, 90, w - 36, 16);
    for(let hx = 22; hx < w - 38; hx += 28){
      ctx.fillStyle = (Math.floor(hx / 28) % 2 === 0) ? "rgba(234,179,8,0.52)" : "rgba(9,13,22,0.75)";
      ctx.fillRect(hx, 92, 22, 8); ctx.fillRect(hx, h - 100, 22, 8);
    }
    // Top-Center 3D Curved Stone Pillar Alcove (Santana's Rock Wall + Catwalks)
    const cx = w * 0.5, alcR = 178;
    ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(cx, 92, alcR, 0.06, Math.PI - 0.06); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.arc(cx, 92, alcR - 7, 0.08, Math.PI - 0.08); ctx.stroke();
    // Multi-Layered Sculpted Ancient Stone Cliff & Aztec Sun-Disk Relief
    const rkG = ctx.createRadialGradient(cx, 124, 14, cx, 142, 156);
    rkG.addColorStop(0, "#8c8275"); rkG.addColorStop(0.55, "#575049"); rkG.addColorStop(1, "#292524");
    ctx.fillStyle = rkG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(cx - 148, 94); ctx.quadraticCurveTo(cx - 134, 214, cx, 228);
    ctx.quadraticCurveTo(cx + 134, 214, cx + 148, 94); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Carved Aztec Sun-Disk & Step-Fret Stone Glyphs
    ctx.strokeStyle = "rgba(214,211,209,0.42)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, 144, 66, 0.15, Math.PI - 0.15); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, 144, 52, 0.20, Math.PI - 0.20); ctx.stroke();
    ctx.strokeStyle = "rgba(28,25,23,0.75)"; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - 88, 114); ctx.lineTo(cx - 46, 134); ctx.lineTo(cx - 58, 172); ctx.lineTo(cx - 32, 194);
    ctx.moveTo(cx + 88, 114); ctx.lineTo(cx + 46, 134); ctx.lineTo(cx + 58, 172); ctx.lineTo(cx + 32, 194);
    ctx.stroke();    const santanaAwake = (typeof state !== "undefined" && ((state.wave || 1) >= 10 || (state.enemies || new Array()).some(e => e && e.weapon === "blades")));
    if(!santanaAwake){
      // Sculpted High-Detail Embedded Santana Pillar Man Silhouette
      ctx.save();
      ctx.fillStyle = "#44403c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(cx, 156, 26, 36, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(cx - 46, 132, 20, 42, 8); ctx.roundRect(cx + 26, 132, 20, 42, 8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, 118, 14, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#78716c"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cx - 12, 146); ctx.lineTo(cx, 152); ctx.lineTo(cx + 12, 146);
      ctx.moveTo(cx, 152); ctx.lineTo(cx, 176); ctx.stroke();
      ctx.fillStyle = "#ef4444"; ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.ellipse(cx - 5, 116, 2.8, 1.4, -0.2, 0, 6.283); ctx.ellipse(cx + 5, 116, 2.8, 1.4, 0.2, 0, 6.283); ctx.fill();
      ctx.restore();
    } else {
      // Shattered Dark Stone Crater + Rubble Chunks Once Santana Breaks Free
      ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(cx, 154, 32, 42, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      const chunks = new Array([-48, 204], [46, 208], [-22, 224], [26, 222]);
      chunks.forEach(([rx, ry]) => {
        ctx.fillStyle = "#57534e"; ctx.beginPath(); ctx.roundRect(cx + rx - 8, ry - 6, 16, 12, 3); ctx.fill();
      });
    }
    // 3D Steel Catwalk Platforms & Riveted Scaffolding Ladders Flanking Alcove
    const catwalks = new Array({ x: cx - 168, y: 102, w: 68 }, { x: cx + 100, y: 102, w: 68 });
    catwalks.forEach(cw => {
      ctx.fillStyle = "#334155"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2;
      ctx.fillRect(cw.x, cw.y, cw.w, 16); ctx.strokeRect(cw.x, cw.y, cw.w, 16);
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.4;
      for(let px = cw.x + 6; px < cw.x + cw.w; px += 8){ ctx.beginPath(); ctx.moveTo(px, cw.y); ctx.lineTo(px, cw.y + 16); ctx.stroke(); }
    });
    const ladders = new Array(
      { x1: cx - 156, y1: 116, x2: cx - 94, y2: 132 },
      { x1: cx - 144, y1: 158, x2: cx - 84, y2: 140 },
      { x1: cx + 88, y1: 120, x2: cx + 154, y2: 118 },
      { x1: cx + 76, y1: 182, x2: cx + 128, y2: 156 }
    );
    ladders.forEach(ld => {
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(ld.x1, ld.y1 - 5.5); ctx.lineTo(ld.x2, ld.y2 - 5.5);
      ctx.moveTo(ld.x1, ld.y1 + 5.5); ctx.lineTo(ld.x2, ld.y2 + 5.5); ctx.stroke();
      for(let r = 0; r <= 5; r++){
        const rx = ld.x1 + (ld.x2 - ld.x1) * (r / 5), ry = ld.y1 + (ld.y2 - ld.y1) * (r / 5);
        ctx.beginPath(); ctx.moveTo(rx, ry - 5.5); ctx.lineTo(rx, ry + 5.5); ctx.stroke();
      }
    });
    // Upper-Left & Upper-Right Armored German UV Observation Bunkers
    const pods = new Array({ x: 24, y: 104, side: 1 }, { x: w - 136, y: 104, side: -1 });
    pods.forEach(pd => {
      ctx.fillStyle = "rgba(0,0,0,0.52)"; ctx.beginPath(); ctx.roundRect(pd.x + 4, pd.y + 6, 112, 144, 12); ctx.fill();
      const bG = ctx.createLinearGradient(pd.x, pd.y, pd.x + 112, pd.y + 142);
      bG.addColorStop(0, "#334155"); bG.addColorStop(0.5, "#1e293b"); bG.addColorStop(1, "#0f172a");
      ctx.fillStyle = bG; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.roundRect(pd.x, pd.y, 112, 142, 12); ctx.fill(); ctx.stroke();
      // Armored Observation Glass + Glowing Telemetry Monitors
      ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(pd.x + 14, pd.y + 14, 84, 34, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(56,189,248,0.28)"; ctx.fillRect(pd.x + 20, pd.y + 20, 32, 20);
      ctx.fillStyle = "rgba(250,204,21,0.26)"; ctx.fillRect(pd.x + 58, pd.y + 20, 32, 20);
      // Heavy Steel Roof Hatch & Corner Rivets
      ctx.fillStyle = "#475569"; ctx.fillRect(pd.x + 22, pd.y + 56, 68, 22); ctx.strokeRect(pd.x + 22, pd.y + 56, 68, 22);
      // Sweeping Violet UV Searchlight Cone onto Bunker Floor
      const lx = pd.x + 56, ly = pd.y + 108, coneDir = pd.side > 0 ? 0.55 : (Math.PI - 0.55);
      const coneG = ctx.createRadialGradient(lx, ly, 8, lx, ly, 165);
      coneG.addColorStop(0, "rgba(216,180,254,0.48)"); coneG.addColorStop(0.6, "rgba(168,85,247,0.18)"); coneG.addColorStop(1, "rgba(147,51,234,0)");
      ctx.fillStyle = coneG; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.arc(lx, ly, 165, coneDir - 0.36, coneDir + 0.36); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#e9d5ff"; ctx.strokeStyle = "#7e22ce"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(lx, ly, 8.5, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    // Bottom-Center 3D Heavy Steel Air-Ventilation Duct with Louver Blades
    ctx.fillStyle = "rgba(0,0,0,0.48)"; ctx.fillRect(cx - 64, h - 118, 128, 26);
    ctx.fillStyle = "#334155"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(cx - 64, h - 118, 128, 24, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#090d16"; ctx.fillRect(cx - 56, h - 113, 112, 14);
    ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2;
    for(let vx = cx - 50; vx <= cx + 50; vx += 10){
      ctx.beginPath(); ctx.moveTo(vx, h - 113); ctx.lineTo(vx + 3, h - 99); ctx.stroke();
    }
    // Active UV Containment Fields
    for(let i = uvZones.length - 1; i >= 0; i--){
      const z = uvZones.at(i); z.life -= 0.016; z.tick += 0.016;
      if(z.tick >= 0.45){
        z.tick = 0;
        (state.enemies || new Array()).forEach(en => {
          if(en && en.hp > 0 && Math.hypot(en.x - z.x, en.y - z.y) <= z.r && typeof damageEnemy === "function"){
            damageEnemy(en, 24, false, 90, Math.atan2(en.y - z.y, en.x - z.x));
            en.burnTimer = Math.max(en.burnTimer || 0, 2.0); en.burnDmg = Math.max(en.burnDmg || 0, 10);
          }
        });
      }
      if(z.life <= 0){ uvZones.splice(i, 1); continue; }
      const ug = ctx.createRadialGradient(z.x, z.y, 10, z.x, z.y, z.r);
      ug.addColorStop(0, "rgba(233,213,255,0.72)"); ug.addColorStop(0.65, "rgba(168,85,247,0.36)"); ug.addColorStop(1, "rgba(126,34,206,0)");
      ctx.fillStyle = ug; ctx.beginPath(); ctx.arc(z.x, z.y, z.r, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "#d8b4fe"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(z.x, z.y, z.r, 0, 6.283); ctx.stroke();
    }
    ctx.strokeStyle = "#64748b"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
    ctx.restore();
  };

  const sanFx = new Array(), sanRibs = new Array();
  function drawSantanaStyledArm(ctx, x0, y0, len, spread, p2){
    ctx.save();
    const bG = ctx.createLinearGradient(x0, y0 - 5.5, x0 + len, y0 + 5.5);
    bG.addColorStop(0, "#6b5e43"); bG.addColorStop(0.5, "#8c7d5e"); bG.addColorStop(1, "#4a402c");
    ctx.fillStyle = bG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(x0, y0 - 5.5, len, 11.0, 4.6); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#3a3222"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(x0 + len * 0.28, y0 - 2.5); ctx.lineTo(x0 + len * 0.68, y0 - 2.5); ctx.stroke();
    if(p2){
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x0 + len * 0.42, y0 - 5.5); ctx.lineTo(x0 + len * 0.75, y0 - 12); ctx.lineTo(x0 + len * 0.88, y0 - 5.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    const hx = x0 + len - 1.5;
    ctx.fillStyle = "#8c7d5e"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.35;
    ctx.beginPath(); ctx.roundRect(hx, y0 - 4.8, 8.2, 9.6, 2.8); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
    const claws = new Array(-3.2, -1.0, 1.2, 3.4);
    claws.forEach((cy, idx) => {
      const fan = cy * (1 + spread * 0.45);
      ctx.beginPath(); ctx.moveTo(hx + 6.5, y0 + cy * 0.85);
      ctx.quadraticCurveTo(hx + 10.5, y0 + fan, hx + 12.5, y0 + fan * 1.15); ctx.stroke();
    });
    ctx.restore();
  }
  window.drawSantanaModel = function(ctx, en){
    const now = performance.now() * 0.001, t = now * 10, p2 = !!(en && en.phase === 2);
    const mv = en && en.activeMove;
    if(mv && mv.kind === "santana_contort_ambush" && mv.timer > 0.28){
      ctx.save();
      const pg = ctx.createRadialGradient(0, 0, 4, 0, 0, 26);
      pg.addColorStop(0, "#ef4444"); pg.addColorStop(0.65, "#991b1b"); pg.addColorStop(1, "rgba(69,10,10,0)");
      ctx.fillStyle = pg; ctx.beginPath(); ctx.ellipse(0, 0, 26 + Math.sin(t*1.4)*4, 18 - Math.sin(t*1.4)*3, 0, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "#fca5a5"; ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore(); return;
    }
    // Animated Idle Breathing, Sway & Claw Reach
    const breathe = Math.sin(now * 3.2), sway = Math.cos(now * 2.1) * 0.05;
    const ext = (en && en.standExtend > 0) ? Math.sin(Math.min(1, en.standExtend / 0.30) * Math.PI) : 0;
    const lReach = 3 + breathe * 1.6 + ext * 20;   // Left arm coiled near chest
    const rReach = 10 + breathe * 2.4 + ext * 26;  // Right arm reaching forward with splayed claws
    ctx.save();
    ctx.rotate(sway);
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.beginPath(); ctx.ellipse(-2, 3, 24, 27, 0, 0, 6.283); ctx.fill();
    // Swirling Crimson-Rose Pillar Man Bio-Aura (Matching Reference Background)
    const auraR = (p2 ? 44 : 35) + breathe * 2.5;
    const ag = ctx.createRadialGradient(-4, 0, 6, -4, 0, auraR);
    ag.addColorStop(0, p2 ? "rgba(244,63,94,0.55)" : "rgba(225,29,72,0.38)");
    ag.addColorStop(0.6, "rgba(190,18,60,0.18)"); ag.addColorStop(1, "rgba(15,23,42,0)");
    ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(-4, 0, auraR, 0, 6.283); ctx.fill();
    for(let pl = 0; pl < 5; pl++){
      const pa = (pl / 5) * 6.283 + now * 1.4;
      ctx.fillStyle = "rgba(244,63,94,0.22)";
      ctx.beginPath(); ctx.arc(-6 + Math.cos(pa) * 18, Math.sin(pa) * 18, 11 + Math.sin(now * 4 + pl) * 2.5, 0, 6.283); ctx.fill();
    }
    if(p2){
      for(let b = 0; b < 6; b++){
        const ba = (b / 6) * 6.283 + Math.sin(now * 2.5) * 0.14;
        ctx.save(); ctx.rotate(ba); ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(14, -3); ctx.lineTo(33, 0); ctx.lineTo(14, 3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      }
    }
    // Articulated Deltoid Shoulders & Asymmetric Idle Arms
    new Array(-1, 1).forEach(sd => {
      const isRight = sd > 0, rch = isRight ? rReach : lReach, wy = sd * (19.6 + breathe * 0.6);
      drawSantanaStyledArm(ctx, isRight ? 3 : -1, wy, (isRight ? 18 : 13) + rch * 0.85, isRight ? (0.45 + breathe * 0.15) : 0.1, p2);
      const shG = ctx.createRadialGradient(-1, wy, 2, -1, wy, 11.4);
      shG.addColorStop(0, "#9c8d6c"); shG.addColorStop(0.65, "#786a4c"); shG.addColorStop(1, "#4a402c");
      ctx.fillStyle = shG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.ellipse(-1, wy, 10.6, 8.0, sd * 0.18, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    // Sculpted Olive-Bronze Pillar Man Torso & White-Grey Loincloth Wrap
    const scX = 1 + breathe * 0.035, scY = 1 + breathe * 0.025;
    ctx.save(); ctx.scale(scX, scY);
    const bodyG = ctx.createLinearGradient(-14, -19, 14, 19);
    bodyG.addColorStop(0, "#5c503a"); bodyG.addColorStop(0.45, "#8c7d5e"); bodyG.addColorStop(1, "#4a402c");
    ctx.fillStyle = bodyG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.roundRect(-13.5, -19.5, 27, 39, 9.5); ctx.fill(); ctx.stroke();
    // Pectoral & Abdominal Anime Shading Lines
    ctx.strokeStyle = "#292318"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(3, -15); ctx.lineTo(3, 15); ctx.moveTo(-4, -8); ctx.lineTo(9, -8); ctx.moveTo(-4, 8); ctx.lineTo(9, 8); ctx.stroke();
    // White-Grey Pillar Man Loincloth Hip Straps (Matching Reference)
    ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(-14, -15, 7.5, 30, 3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-11, -12); ctx.lineTo(-11, 12); ctx.stroke();
    ctx.restore();
    // Flowing Chestnut-Copper Wild Hair Swept Behind Head (Face Fully Visible)
    const hw = Math.sin(now * 4.5) * 4.2;
    const hairG = ctx.createLinearGradient(-34, 0, 5, 0);
    hairG.addColorStop(0, "#9c4d34"); hairG.addColorStop(0.55, "#783722"); hairG.addColorStop(1, "#3b180e");
    ctx.fillStyle = hairG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-34, -9 + hw); ctx.quadraticCurveTo(-24, -19 - hw * 0.4, -10, -14.5);
    ctx.lineTo(1, -13.5); ctx.lineTo(4.5, -9.5); ctx.lineTo(2.5, 0); ctx.lineTo(4.5, 9.5); ctx.lineTo(1, 13.5);
    ctx.lineTo(-10, 14.5); ctx.quadraticCurveTo(-24, 19 + hw * 0.4, -34, 9 - hw);
    ctx.quadraticCurveTo(-26, 0 + hw * 0.5, -34, -9 + hw);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#b86346"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-12, -7); ctx.quadraticCurveTo(-22, -10 + hw * 0.6, -31, -5 + hw);
    ctx.moveTo(-12, 7); ctx.quadraticCurveTo(-22, 10 - hw * 0.6, -31, 5 - hw); ctx.stroke();
    // Sculpted Olive-Bronze Face Clearly Visible in Front
    const faceG = ctx.createRadialGradient(5.5, 0, 2, 4.5, 0, 10.5);
    faceG.addColorStop(0, "#a89878"); faceG.addColorStop(0.7, "#8c7d5e"); faceG.addColorStop(1, "#5c503a");
    ctx.fillStyle = faceG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(4.8, 0, 9.6, -1.45, 1.45); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Parted Chestnut Side-Bangs Framing Forehead
    ctx.fillStyle = "#5c2818";
    ctx.beginPath(); ctx.moveTo(2.5, -9.5); ctx.lineTo(9.0, -7.2); ctx.lineTo(5.2, -5.0); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(2.5, 9.5); ctx.lineTo(9.0, 7.2); ctx.lineTo(5.2, 5.0); ctx.closePath(); ctx.fill();
    // Short Curved Pillar Man Brow Horns on Forehead Temples
    ctx.fillStyle = "#334155"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(5.5, -6.2); ctx.lineTo(10.5, -8.5); ctx.lineTo(7.5, -4.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(5.5, 6.2); ctx.lineTo(10.5, 8.5); ctx.lineTo(7.5, 4.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Sharp Anime Nose Bridge & Brow Shadow
    ctx.strokeStyle = "#3a3222"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(8.5, -2.5); ctx.lineTo(11.8, 0); ctx.lineTo(8.5, 2.5); ctx.stroke();
    // Piercing Pillar Man Eyes
    ctx.fillStyle = p2 ? "#ef4444" : "#fde047"; ctx.shadowColor = p2 ? "#ef4444" : "#facc15"; ctx.shadowBlur = 5;
    ctx.beginPath(); ctx.ellipse(8.2, -3.5, 2.1, 1.2, -0.15, 0, 6.283); ctx.ellipse(8.2, 3.5, 2.1, 1.2, 0.15, 0, 6.283); ctx.fill();
    ctx.restore();
  };
  window.getSantanaMoves = function(en){
    const mv = new Array(
      { id: "santana_saw_rush", label: "RIB-BLADE BUZZSAW RUSH!!", windup: 0.54 },
      { id: "santana_bone_bullets", label: "HIGH-VELOCITY BONE BULLETS!", windup: 0.48 },
      { id: "santana_contort_ambush", label: "CONTORTION OOZE AMBUSH!!", windup: 0.52 }
    );
    if(en && en.phase === 2) mv.push({ id: "santana_rib_prison", label: "PILLAR MAN RIB-CAGE SHREDDER!!", windup: 0.58 });
    return mv;
  };
  window.execSantanaMove = function(en, m, ang){
    if(m.id === "santana_saw_rush"){
      en.activeMove = { kind: "santana_saw_rush", angle: ang, timer: 0.58, hit: false };
    } else if(m.id === "santana_bone_bullets"){
      en.activeMove = { kind: "santana_bone_bullets", angle: ang, timer: 0.28, fired: true };
      en.standExtend = 0.28; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      const cnt = en.phase === 2 ? 7 : 5;
      for(let k = 0; k < cnt; k++){
        const ba = ang + (k - (cnt - 1) * 0.5) * 0.18;
        if(state.projectiles) state.projectiles.push({ fromPlayer: false, shape: (k % 2 === 0 ? "santana_rib" : "santana_bone"), x: en.x + Math.cos(ba)*28, y: en.y + Math.sin(ba)*28, vx: Math.cos(ba)*580, vy: Math.sin(ba)*580, r: 10, dmg: Math.round(en.dmg * 0.54), color: "#f8fafc", life: 1.6 });
      }
    } else if(m.id === "santana_contort_ambush"){
      en.activeMove = { kind: "santana_contort_ambush", angle: ang, timer: 0.92, erupted: false };
      sanFx.push({ kind: "ooze_burst", x: en.x, y: en.y, r: 54, life: 0.35, maxLife: 0.35 });
    } else if(m.id === "santana_rib_prison"){
      en.activeMove = { kind: "santana_rib_prison", angle: ang, timer: 0.45, spawned: false };
      if(state.player) sanRibs.push({ x: state.player.x, y: state.player.y, fuse: 1.05, maxFuse: 1.05, dmg: Math.round(en.dmg * 1.15) });
    }
  };
  window.stepSantanaBoss = function(dt){
    for(let i = sanFx.length - 1; i >= 0; i--){ const f = sanFx.at(i); f.life -= dt; if(f.life <= 0) sanFx.splice(i, 1); }
    for(let i = sanRibs.length - 1; i >= 0; i--){
      const rb = sanRibs.at(i); rb.fuse -= dt;
      if(state.player && rb.fuse > 0.35){ rb.x += (state.player.x - rb.x) * 3.5 * dt; rb.y += (state.player.y - rb.y) * 3.5 * dt; }
      if(rb.fuse <= 0){
        sanFx.push({ kind: "bone_burst", x: rb.x, y: rb.y, r: 145, life: 0.48, maxLife: 0.48 });
        state.shake = Math.max(state.shake || 0, 15);
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
        if(state.player && Math.hypot(state.player.x - rb.x, state.player.y - rb.y) <= 145 && typeof hurtPlayer === "function"){
          hurtPlayer(rb.dmg); state.player.stun = Math.max(state.player.stun || 0, 0.85);
        }
        sanRibs.splice(i, 1);
      }
    }
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.weapon !== "blades" || !(en.hp > 0)) return;
      if(!en.phase && en.hp <= en.maxHp * 0.5){
        en.phase = 2; en.speed *= 1.22; state.shake = Math.max(state.shake || 0, 16);
        sanFx.push({ kind: "bone_burst", x: en.x, y: en.y, r: 175, life: 0.6, maxLife: 0.6 });
        if(typeof addFloater === "function") addFloater(en.x, en.y - 48, "SANTANA PHASE 2: RIB-BLADE OVERDRIVE!!", "#ef4444");
      }
      const mv = en.activeMove; if(!mv) return;
      if(mv.kind === "santana_saw_rush"){
        en.x += Math.cos(mv.angle) * 640 * dt; en.y += Math.sin(mv.angle) * 640 * dt;
        sanFx.push({ kind: "saw_arc", x: en.x, y: en.y, angle: mv.angle, r: 52, life: 0.2, maxLife: 0.2 });
        if(!mv.hit && state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= (en.r || 22) + 52){
          mv.hit = true; state.shake = Math.max(state.shake || 0, 14); state.hitstop = Math.max(state.hitstop || 0, 0.05);
          if(typeof hurtPlayer === "function") hurtPlayer(Math.round(en.dmg * 0.95));
          state.player.kbVx = Math.cos(mv.angle) * 560; state.player.kbVy = Math.sin(mv.angle) * 560;
          state.player.burnTimer = Math.max(state.player.burnTimer || 0, 3.0); state.player.burnDmg = Math.max(state.player.burnDmg || 0, 8);
        }
      } else if(mv.kind === "santana_bone_bullets" && !mv.fired && mv.timer <= 0.2){
        mv.fired = true; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
        const cnt = en.phase === 2 ? 7 : 5;
        for(let k = 0; k < cnt; k++){
          const ba = mv.angle + (k - (cnt - 1) * 0.5) * 0.18;
          if(state.projectiles) state.projectiles.push({ fromPlayer: false, shape: (k % 2 === 0 ? "santana_rib" : "santana_bone"), x: en.x + Math.cos(ba)*28, y: en.y + Math.sin(ba)*28, vx: Math.cos(ba)*580, vy: Math.sin(ba)*580, r: 10, dmg: Math.round(en.dmg * 0.54), color: "#f8fafc", life: 1.6 });
        }
      } else if(mv.kind === "santana_contort_ambush"){
        if(mv.timer > 0.28){
          en.invuln = Math.max(en.invuln || 0, 0.15);
          if(state.player){ const sa = Math.atan2(state.player.y - en.y, state.player.x - en.x); en.x += Math.cos(sa) * 430 * dt; en.y += Math.sin(sa) * 430 * dt; en.angle = sa; }
        } else if(!mv.erupted){
          mv.erupted = true; en.standExtend = 0.32; state.shake = Math.max(state.shake || 0, 15); state.hitstop = Math.max(state.hitstop || 0, 0.05);
          if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
          sanFx.push({ kind: "bone_burst", x: en.x, y: en.y, r: 145, life: 0.45, maxLife: 0.45 });
          if(state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= 145 && typeof hurtPlayer === "function"){
            hurtPlayer(Math.round(en.dmg * 1.05)); state.player.stun = Math.max(state.player.stun || 0, 0.85);
            en.hp = Math.min(en.maxHp, en.hp + Math.round(en.maxHp * 0.05));
            if(typeof addFloater === "function") addFloater(en.x, en.y - 36, "FLESH ABSORPTION!!", "#ef4444");
          }
        }
      }
    });
  };
  window.drawSantanaBoneProjectile = function(ctx, pr){
    const ang = Math.atan2(pr.vy || 0, pr.vx || 1), now = performance.now() * 0.018;
    ctx.save();
    if(pr.shape === "santana_rib"){
      ctx.rotate(ang + now);
      ctx.shadowColor = "#f43f5e"; ctx.shadowBlur = 12;
      const rG = ctx.createLinearGradient(-16, -12, 18, 12);
      rG.addColorStop(0, "#94a3b8"); rG.addColorStop(0.45, "#f8fafc"); rG.addColorStop(1, "#e2e8f0");
      ctx.fillStyle = rG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-15, -7); ctx.quadraticCurveTo(4, -17, 19, -2);
      ctx.quadraticCurveTo(6, -6, -11, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(-14, -3, 3.6, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(244,63,94,0.65)"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, 18, -0.9, 0.7); ctx.stroke();
    } else {
      ctx.rotate(ang);
      const trG = ctx.createLinearGradient(-34, 0, 14, 0);
      trG.addColorStop(0, "rgba(244,63,94,0)"); trG.addColorStop(1, "rgba(244,63,94,0.65)");
      ctx.fillStyle = trG; ctx.beginPath(); ctx.moveTo(-34, -5); ctx.lineTo(10, -2); ctx.lineTo(10, 2); ctx.lineTo(-34, 5); ctx.closePath(); ctx.fill();
      const bG = ctx.createLinearGradient(-12, -4, 18, 4);
      bG.addColorStop(0, "#cbd5e1"); bG.addColorStop(0.65, "#f8fafc"); bG.addColorStop(1, "#fecdd3");
      ctx.fillStyle = bG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-11, -3.2); ctx.lineTo(10, -2.6); ctx.lineTo(19, 0); ctx.lineTo(10, 2.6); ctx.lineTo(-11, 3.2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath(); ctx.arc(-11, -3.2, 3.0, 0, 6.283); ctx.arc(-11, 3.2, 3.0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(12, 0); ctx.stroke();
    }
    ctx.restore();
  };
  window.drawSantanaVFX = function(ctx){
    sanRibs.forEach(rb => {
      ctx.save(); const rad = 32 + 115 * (rb.fuse / rb.maxFuse);
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(rb.x, rb.y, rad, 0, 6.283); ctx.stroke();
      for(let b = 0; b < 8; b++){
        const ba = (b / 8) * 6.283 + performance.now() * 0.006;
        ctx.save(); ctx.translate(rb.x + Math.cos(ba)*rad, rb.y + Math.sin(ba)*rad); ctx.rotate(ba + Math.PI);
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(14, 0); ctx.lineTo(-6, 4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      }
      ctx.restore();
    });
    sanFx.forEach(f => {
      const t = 1 - (f.life / f.maxLife); ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(0.95, f.life / f.maxLife));
      if(f.kind === "saw_arc"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle); ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(8, 0, f.r, -0.9, 0.9); ctx.stroke();
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(8, 0, f.r - 6, -0.8, 0.8); ctx.stroke();
      } else if(f.kind === "bone_burst"){
        const cr = f.r * (0.35 + t * 0.75); ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(f.x, f.y, cr, 0, 6.283); ctx.stroke();
        ctx.strokeStyle = "#ea580c"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(f.x, f.y, cr * 0.72, 0, 6.283); ctx.stroke();
      } else if(f.kind === "ooze_burst"){
        ctx.fillStyle = "rgba(185,28,28,0.62)"; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (1 + t * 0.45), 0, 6.283); ctx.fill();
      }
      ctx.restore();
    });
  };
})();
