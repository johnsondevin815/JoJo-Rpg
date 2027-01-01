(function(){
  window.pickPart2StageFaction = function(st, arch){
    const r = Math.random();
    if(st <= 1) return arch === "sniper" ? "p2_corrupt_detective" : (arch === "heavy" ? "p2_enforcer_bruiser" : (arch === "rusher" ? "p2_corrupt_cop" : "p2_mobster"));
    if(st === 2) return arch === "sniper" ? "p2_uv_sniper" : (arch === "heavy" ? "p2_heavy_mech" : (arch === "rusher" ? "p2_uv_trooper" : "p2_bunker_cyborg"));
    if(st === 3) return arch === "sniper" ? "p2_bone_thrower" : (arch === "heavy" ? "p2_stone_guardian" : (arch === "rusher" ? "p2_colosseum_vamp" : "p2_pillar_cultist"));
    if(st === 4) return arch === "sniper" ? "p2_crossbow_vamp" : (arch === "heavy" ? "p2_pillar_golem" : (arch === "rusher" ? "p2_spike_zombie" : "p2_chariot_gladiator"));
    return arch === "sniper" ? "p2_stingy_vamp" : (arch === "heavy" ? "p2_masked_brute" : (arch === "rusher" ? (r < 0.5 ? "p2_wired_beck" : "p2_colosseum_vamp") : "p2_wired_beck"));
  };
  window.pickPart3StageFaction = function(st, arch){
    if(st <= 1) return arch === "sniper" ? "p3_harpooner" : (arch === "heavy" ? "p3_bosun_brute" : (arch === "rusher" ? "p3_barnacle_diver" : "p3_deckhand"));
    if(st === 2) return arch === "sniper" ? "p3_hol_gunner" : (arch === "heavy" ? "p3_road_enforcer" : (arch === "rusher" ? "p3_biker_scout" : "p3_desert_raider"));
    if(st === 3) return arch === "sniper" ? "p3_rooftop_sniper" : (arch === "heavy" ? "p3_stand_guard" : (arch === "rusher" ? "p3_stand_brawler" : "p3_cairo_assassin"));
    if(st === 4) return arch === "sniper" ? "p3_illusion_mage" : (arch === "heavy" ? "p3_gargoyle_knight" : (arch === "rusher" ? "p3_fleshbud_zealot" : "p3_mansion_butler"));
    return arch === "sniper" ? "p3_senator_gunner" : (arch === "heavy" ? "p3_world_acolyte" : (arch === "rusher" ? "p3_knife_dancer" : "p3_night_vamp"));
  };
  function stepGwNpcAnim(en){
  const isIdx = (en.x === undefined), now = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
  if(!isIdx){
    const dt = Math.min(0.05, Math.max(0.0005, en._gwLastT != null ? (now - en._gwLastT) : 0.016));
    en._gwLastT = now;
    const spd = Math.hypot(en.vx || 0, en.vy || 0);
    en._gwWalk = (en._gwWalk || (en.animPhase || 0)) + dt * (spd > 8 ? 9.2 : 1.6);
    const cd = en.attackCd != null ? en.attackCd : 1;
    if(en._prevGwCd != null && cd > en._prevGwCd + 0.30){ en._gwSwT = 0.42; }
    if((en.standExtend || 0) > 0 && (en._gwSwT || 0) <= 0) en._gwSwT = 0.36;
    en._prevGwCd = cd;
    if((en._gwSwT || 0) > 0) en._gwSwT = Math.max(0, en._gwSwT - dt);
  }
  const active = isIdx || (en._gwSwT || 0) > 0, swP = isIdx ? 0.25 : (active ? (1 - en._gwSwT / 0.42) : 0);
  const p1 = swP < 0.5 ? Math.sin((swP / 0.5) * 3.1416) : 0;
  const p2 = swP >= 0.5 ? Math.sin(((swP - 0.5) / 0.5) * 3.1416) : 0;
  return { isIdx:isIdx, wp:(isIdx ? 0.55 : (en._gwWalk || 0)), wind:(!isIdx && ((en.windup||0)>0 || (en.lungeWindup||0)>0)), active:active, swP:swP, strk:(isIdx ? 0.75 : (active ? Math.sin(swP * 3.1416) : 0)), p1:p1, p2:p2 };
}
function drawGwLegs(ctx, wp, col, lng){
  const step = Math.sin(wp) * 7.0, lOff = lng * 4.2;
  new Array({x:step + lOff, y:-10.8}, {x:-step - lOff, y:10.8}).forEach(lg => {
    ctx.fillStyle = col || "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.roundRect(lg.x - 8, lg.y - 4.5, 15.5, 9.0, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#141418"; ctx.beginPath(); ctx.ellipse(lg.x + 7.6, lg.y, 5.4, 3.7, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  });
}
function drawGwLimb(ctx, sx, sy, ex, ey, hx, hy, slv, cuff, skin, wU, wF){
  ctx.save(); ctx.lineCap = "round";
  ctx.strokeStyle = "#090d16"; ctx.lineWidth = wU + 3.2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.strokeStyle = slv; ctx.lineWidth = wU; ctx.stroke();
  ctx.strokeStyle = "#090d16"; ctx.lineWidth = wF + 3.2; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
  ctx.strokeStyle = slv; ctx.lineWidth = wF; ctx.stroke();
  const ang = Math.atan2(hy - ey, hx - ex);
  if(cuff){ ctx.save(); ctx.translate(hx - Math.cos(ang)*3.4, hy - Math.sin(ang)*3.4); ctx.rotate(ang); ctx.fillStyle = cuff; ctx.fillRect(-2.4, -wF * 0.52, 3.8, wF * 1.04); ctx.restore(); }
  ctx.fillStyle = skin; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx, hy, wF * 0.56, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.restore();
}
function computeGwPose(st, mode){
  let tw = 0, wAngR = 0, exL = 9, eyL = -18, hxL = 16, hyL = -12, exR = 9, eyR = 18, hxR = 16, hyR = 12;
  if(mode === "ranged"){
    const kck = (!st.isIdx && st.strk > 0.15) ? (-4.5 * st.strk) : 0, kHalf = kck * 0.5;
    exL = 13 + kHalf; eyL = -10.5; hxL = 21 + kck; hyL = -2.4; exR = 13 + kHalf; eyR = 10.5; hxR = 21 + kck; hyR = 2.4;
  } else if(mode === "dual_dagger"){
    const tR = st.wind ? -5 : (st.p1 * 16 - st.p2 * 4), tL = st.wind ? -5 : (st.p2 * 16 - st.p1 * 4);
    exR = 7 + Math.max(-3, tR * 0.35); eyR = 18 - st.p1 * 4; hxR = 16 + tR; hyR = 11 - st.p1 * 6;
    exL = 7 + Math.max(-3, tL * 0.35); eyL = -18 + st.p2 * 4; hxL = 16 + tL; hyL = -11 + st.p2 * 6;
    tw = st.wind ? -0.18 : (st.p1 * 0.28 - st.p2 * 0.28);
  } else if(mode === "fist"){
    const tL = st.wind ? -3 : (st.p1 * 15 - st.p2 * 3), tR = st.wind ? -4 : (st.p2 * 16 - st.p1 * 3);
    exL = 7 + Math.max(-2, tL * 0.35); eyL = -16 + st.p1 * 3; hxL = 15 + tL; hyL = -8 + st.p1 * 5;
    exR = 7 + Math.max(-2, tR * 0.35); eyR = 16 - st.p2 * 3; hxR = 15 + tR; hyR = 8 - st.p2 * 5;
    tw = st.wind ? -0.16 : (-st.p1 * 0.26 + st.p2 * 0.30);
  } else if(mode === "blunt"){
    wAngR = st.wind ? 1.08 : (st.active ? (1.08 - st.swP * 2.05) : 0.28);
    tw = st.wind ? -0.32 : (st.active ? (-0.25 + st.swP * 0.65) : 0);
    const rch = 18 + st.strk * 4;
    exR = 2 + Math.cos(wAngR + 0.35) * 12.5; eyR = 14 + Math.sin(wAngR + 0.35) * 11;
    hxR = 4 + Math.cos(wAngR) * rch; hyR = 8 + Math.sin(wAngR) * rch;
  } else {
    const th = st.wind ? -6 : (st.strk * 16);
    exR = 6 + th * 0.35; eyR = 18 - st.strk * 4; hxR = 17 + th; hyR = 11 - st.strk * 6;
    tw = st.wind ? -0.26 : (st.strk * 0.34);
  }
  return { tw:tw, wAngR:wAngR, exL:exL, eyL:eyL, hxL:hxL, hyL:hyL, exR:exR, eyR:eyR, hxR:hxR, hyR:hyR };
}
function drawBespokeFighter(ctx, en, o){
  const st = stepGwNpcAnim(en), fc = en.faction || "", isFist = !o.wpn, isDual = !isFist && !!(o.wpn && o.offWpn);
  const isBlunt = !isFist && !isDual && (fc.indexOf("brute")>=0 || fc.indexOf("enforcer")>=0 || fc.indexOf("butler")>=0 || fc.indexOf("knight")>=0 || en.archetype==="heavy" || (en.r||17)>=20);
  const mode = isFist ? "fist" : (isDual ? "dual_dagger" : (isBlunt ? "blunt" : "sharp")), ps = computeGwPose(st, mode);
  ctx.save(); ctx.scale((en.r || 18) / 18.5, (en.r || 18) / 18.5);
  drawGwLegs(ctx, st.wp, o.c3 || "#18181b", st.wind ? -0.35 : (st.strk * 0.8));
  if(o.cape){ const wv = Math.sin(st.wp * 0.6) * 3; ctx.fillStyle = o.cape; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(-8,-16); ctx.quadraticCurveTo(-24,-10+wv,-27,wv); ctx.quadraticCurveTo(-24,10+wv,-8,16); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  drawGwLimb(ctx, 0, -17.5, ps.exL, ps.eyL, ps.hxL, ps.hyL, o.arm || o.c2, o.trim, o.skin || "#f1c27d", 8.2, 7.2);
  if(o.offWpn){ ctx.save(); ctx.translate(ps.hxL - 16, ps.hyL); o.offWpn(ctx); ctx.restore(); }
  drawGwLimb(ctx, 0, 17.5, ps.exR, ps.eyR, ps.hxR, ps.hyR, o.arm || o.c2, o.trim, o.skin || "#f1c27d", 8.5, 7.5);
  if(o.wpn){ ctx.save(); ctx.translate(ps.hxR, ps.hyR); ctx.rotate(ps.wAngR); ctx.translate(-17, 0); o.wpn(ctx, 0); ctx.restore(); }
  ctx.save(); ctx.rotate(ps.tw);
  const g = ctx.createLinearGradient(-13, -20, 13, 20); g.addColorStop(0, o.c1); g.addColorStop(0.55, o.c2); g.addColorStop(1, o.c3);
  ctx.fillStyle = g; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.roundRect(-12, -20, 24, 40, 8); ctx.fill(); ctx.stroke();
  new Array(-1, 1).forEach(sd => { ctx.fillStyle = o.pauldron || o.c2; ctx.beginPath(); ctx.ellipse(-1.5, sd * 18.8, 9.2, 7.4, sd * 0.14, 0, 6.283); ctx.fill(); ctx.stroke(); });
  ctx.restore();
  ctx.fillStyle = o.skin || "#f1c27d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(5.5, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
  if(o.head){ o.head(ctx); } else if(typeof window.drawRandomJoJoNpcHair === "function"){ window.drawRandomJoJoNpcHair(ctx, en, { headX:5.5, headR:8.8 }); }
  ctx.restore();
}

  window.firePart2And3SniperProjectile = function(en){
    const fc = en.faction || "", a = en.angle || 0, sx = en.x + Math.cos(a) * 26, sy = en.y + Math.sin(a) * 26;
    const map = {
      p3_harpooner:         { sh: "harpoon_bolt", spd: 860, r: 7, col: "#38bdf8", sfx: "m1_heavy" },
      p2_corrupt_detective: { sh: "flintlock_pellet", spd: 880, r: 5, col: "#fbbf24", sfx: "beam" },
      p3_senator_gunner:    { sh: "flintlock_pellet", spd: 880, r: 5, col: "#fbbf24", sfx: "beam" },
      p2_crossbow_vamp:     { sh: "crossbow_bolt", spd: 860, r: 6, col: "#e2e8f0", sfx: "beam" },
      p2_bone_thrower:      { sh: "knife", spd: 820, r: 6, col: "#f8fafc", sfx: "m1_heavy" },
      p3_hol_gunner:        { sh: "flintlock_pellet", spd: 840, r: 5.5, col: "#c084fc", sfx: "beam" },
      p3_illusion_mage:     { sh: "orb", spd: 720, r: 8, col: "#a855f7", sfx: "beam" }
    };
    const cfg = map[fc];
    if(!cfg) return false;
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX(cfg.sfx);
    if(state.effects && cfg.sh === "flintlock_pellet") state.effects.push({ type: "ring", x: sx, y: sy, r: 4, maxR: 22, color: cfg.col, life: 0.2, maxLife: 0.2 });
    if(state.projectiles) state.projectiles.push({ fromPlayer: false, shape: cfg.sh, x: sx, y: sy, vx: Math.cos(a) * cfg.spd, vy: Math.sin(a) * cfg.spd, r: cfg.r, dmg: en.dmg, color: cfg.col, life: 1.25 });
    return true;
  };
  window.drawJoJoNpcBody = function(ctx, en, o){
  const st = stepGwNpcAnim(en), fc = en.faction || "";
  const isRanged = en.type === "sniper" || fc.indexOf("gunner") >= 0 || fc.indexOf("detective") >= 0 || fc.indexOf("trooper") >= 0 || fc.indexOf("crossbow") >= 0 || fc.indexOf("harpooneer") >= 0 || fc.indexOf("sniper") >= 0;
  const isFist = !isRanged && (!o.wpn || fc === "p2_mobster" || fc === "p4_delinquent" || fc === "p1_gargoyle" || fc === "p2_pillar_golem");
  const isDual = !isRanged && !isFist && !!(o.wpn && o.offWpn);
  const isBlunt = !isRanged && !isFist && !isDual && (fc === "p1_exec" || fc === "p2_corrupt_cop" || fc === "p2_enforcer_bruiser" || fc === "p2_heavy_mech" || fc === "p2_chariot_gladiator" || fc.indexOf("brute") >= 0 || fc.indexOf("butler") >= 0 || en.archetype === "heavy" || (en.r || 17) >= 20);
  const mode = isRanged ? "ranged" : (isFist ? "fist" : (isDual ? "dual_dagger" : (isBlunt ? "blunt" : "sharp")));
  const ps = computeGwPose(st, mode), sc = (en.r || 18) / 18.8;
  ctx.save(); ctx.scale(sc, sc);
  drawGwLegs(ctx, st.wp, o.shoulder || o.coat || "#18181b", isRanged ? 0 : (st.wind ? -0.35 : (st.strk * 0.8)));
  if(o.cape){
    const wv = Math.sin(st.wp * 0.55) * 3.5, wHalf = wv * 0.5;
    ctx.fillStyle = o.cape; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(-5, -15); ctx.quadraticCurveTo(-20, -20 + wHalf, -29, -13 + wv);
    ctx.lineTo(-24, 0); ctx.lineTo(-29, 13 - wv); ctx.quadraticCurveTo(-20, 20 - wHalf, -5, 15);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  const slv = o.sleeve || o.coat || "#334155", skn = o.skin || "#f1c27d";
  drawGwLimb(ctx, 0, -18, ps.exL, ps.eyL, ps.hxL, ps.hyL, slv, o.cuff, skn, 8.2, 7.2);
  if(o.offWpn){ ctx.save(); ctx.translate(ps.hxL, ps.hyL); o.offWpn(ctx, 0, 0); ctx.restore(); }
  drawGwLimb(ctx, 0, 18, ps.exR, ps.eyR, ps.hxR, ps.hyR, slv, o.cuff, skn, 8.4, 7.4);
  if(o.wpn){ ctx.save(); ctx.translate(ps.hxR, ps.hyR); ctx.rotate(ps.wAngR); o.wpn(ctx, 0, 0, 0); ctx.restore(); }
  if(!st.isIdx && st.strk > 0.15){
    if(mode === "blunt"){ ctx.strokeStyle = "rgba(226,232,240,0.55)"; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(4, 0, 36, -1.0, 1.0); ctx.stroke(); }
    else if(mode === "dual_dagger"){ const py = st.p1 >= st.p2 ? ps.hyR : ps.hyL, px = st.p1 >= st.p2 ? ps.hxR : ps.hxL; ctx.fillStyle = "rgba(248,250,252,0.68)"; ctx.beginPath(); ctx.moveTo(px + 8, py - 3.5); ctx.lineTo(px + 30, py); ctx.lineTo(px + 8, py + 3.5); ctx.closePath(); ctx.fill(); }
    else if(mode === "fist"){ const py = st.p1 >= st.p2 ? ps.hyL : ps.hyR, px = st.p1 >= st.p2 ? ps.hxL : ps.hxR; ctx.strokeStyle = "rgba(250,204,21,0.62)"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(px + 4, py, 9, -1.1, 1.1); ctx.stroke(); }
    else if(mode === "sharp"){ ctx.fillStyle = "rgba(248,250,252,0.60)"; ctx.beginPath(); ctx.moveTo(ps.hxR + 8, ps.hyR - 3.5); ctx.lineTo(ps.hxR + 30, ps.hyR); ctx.lineTo(ps.hxR + 8, ps.hyR + 3.5); ctx.closePath(); ctx.fill(); }
  }
  ctx.save(); ctx.rotate(ps.tw);
  ctx.fillStyle = o.coat; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.roundRect(-12, -21, 24, 42, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = o.shoulder || o.coat;
  ctx.beginPath(); ctx.arc(-2, -19.2, 7.6, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-2, 19.2, 7.6, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.restore();
  if(o.shirt){ ctx.fillStyle = o.shirt; ctx.beginPath(); ctx.moveTo(11, -7.5); ctx.lineTo(11, 7.5); ctx.lineTo(1, 5); ctx.lineTo(1, -5); ctx.closePath(); ctx.fill(); }
    if(o.lapel){ ctx.fillStyle = o.lapel; ctx.beginPath(); ctx.moveTo(10, 5); ctx.lineTo(3, 13); ctx.lineTo(0, 10); ctx.lineTo(8, 3); ctx.closePath(); ctx.fill(); }
    if(o.chestFn) o.chestFn(ctx);
    ctx.fillStyle = o.skin; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(5.5, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
    if(o.hair !== false && typeof window.drawRandomJoJoNpcHair === "function"){ window.drawRandomJoJoNpcHair(ctx, en, { headX:5.5, headR:8.8, c1:o.hair, c2:o.hairHi || o.cuff }); } else if(false && o.hair !== false){
      if(en.hairStyle === undefined) en.hairStyle = Math.floor(Math.random() * 8);
      const hs = en.hairStyle % 8, c1 = o.hair || "#1c1917", c2 = o.hairHi || o.cuff || "#475569";
      if(hs < 4 && typeof drawPresetJoJoHair === "function"){
        drawPresetJoJoHair(ctx, hs, c1, c2);
      } else {
        ctx.save(); ctx.fillStyle = c1; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(2.5, 0, 9.0, 0.95, 5.33); ctx.fill(); ctx.stroke();
        if(hs === 4){
          ctx.beginPath(); ctx.moveTo(4, -5.5); ctx.quadraticCurveTo(15, -4, 15, 0); ctx.quadraticCurveTo(15, 4, 4, 5.5); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = c2; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(6, -2.5); ctx.lineTo(13, -1.5); ctx.moveTo(6, 2.5); ctx.lineTo(13, 1.5); ctx.stroke();
        } else if(hs === 5){
          new Array(-3.5, 0, 3.5).forEach(cy => { ctx.beginPath(); ctx.arc(9.5, cy, 2.4, 0, 6.283); ctx.fill(); ctx.stroke(); });
          ctx.beginPath(); ctx.moveTo(-4, -3); ctx.quadraticCurveTo(-13, -6, -16, 0); ctx.quadraticCurveTo(-13, 6, -4, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if(hs === 6){
          for(let s = -3; s <= 3; s++){ ctx.fillStyle = s % 2 === 0 ? c1 : c2; ctx.beginPath(); ctx.moveTo(3, s * 2.2); ctx.quadraticCurveTo(-6, s * 4.5, -13, s * 3.1); ctx.lineTo(-2, s * 1.1); ctx.closePath(); ctx.fill(); ctx.stroke(); }
        } else {
          for(let s = -4; s <= 4; s++){ ctx.fillStyle = s % 2 === 0 ? c1 : c2; ctx.beginPath(); ctx.moveTo(2, s * 1.8); ctx.bezierCurveTo(-5, s * 4.2, -12, s * 2.5, -17, s * 3.6); ctx.lineTo(-2, s * 0.9); ctx.closePath(); ctx.fill(); ctx.stroke(); }
        }
        ctx.restore();
      }
    }
    if(o.headFn) o.headFn(ctx);
    ctx.restore();
  };
  window.drawPart2And3NpcModel = function(ctx, en){
    const fc = en.faction || "";
    if(fc === "p1_thug" || fc === "p1_pack_zombie"){
      const isZ = fc === "p1_pack_zombie";
      drawJoJoNpcBody(ctx, en, { coat:isZ?"#374151":"#78350f", shoulder:isZ?"#4b5563":"#92400e", cuff:"#facc15", shirt:isZ?"#1f2937":"#fef3c7", skin:isZ?"#cbd5e1":"#fed7aa", hair:isZ?"#090d16":"#1c1917",
        wpn:(c,x,y,a)=>{ c.fillStyle="#e2e8f0"; c.beginPath(); c.moveTo(x+2,y-2.5); c.lineTo(x+20,y); c.lineTo(x+2,y+2.5); c.closePath(); c.fill(); c.stroke(); if(a>0.1){ c.strokeStyle="rgba(226,232,240,0.45)"; c.lineWidth=7; c.beginPath(); c.arc(0,0,34,-1,1); c.stroke(); } }
      }); return true;
    }
    if(fc === "p1_ripper"){
      drawJoJoNpcBody(ctx, en, { cape:"#450a0a", coat:"#7f1d1d", shoulder:"#991b1b", sleeve:"#18181b", cuff:"#facc15", shirt:"#090d16", lapel:"#ef4444", skin:"#fed7aa", hair:"#090d16",
        wpn:(c,x,y,a)=>{ c.fillStyle="#f8fafc"; c.beginPath(); c.moveTo(x+2,y-2.5); c.lineTo(x+22,y); c.lineTo(x+2,y+2.5); c.closePath(); c.fill(); c.stroke(); if(a>0.1){ c.strokeStyle="rgba(239,68,68,0.5)"; c.lineWidth=8; c.beginPath(); c.arc(0,0,36,-1.1,1.1); c.stroke(); } },
        offWpn:(c,x,y)=>{ c.fillStyle="#f8fafc"; c.beginPath(); c.moveTo(x+2,y-2.5); c.lineTo(x+20,y); c.lineTo(x+2,y+2.5); c.closePath(); c.fill(); c.stroke(); }
      }); return true;
    }
    if(fc === "p1_ogre_sniper" || fc === "p1_vamp_sniper" || fc === "p1_sniper"){
      const isV = fc === "p1_vamp_sniper", isO = fc === "p1_ogre_sniper";
      drawJoJoNpcBody(ctx, en, { cape:isV?"#3b0764":"#1e293b", coat:isV?"#4c1d95":(isO?"#581c87":"#334155"), shoulder:isV?"#6b21a8":"#475569", cuff:"#facc15", shirt:"#090d16", skin:isV?"#e2e8f0":"#fed7aa", hair:isV?"#facc15":"#1c1917",
        wpn:(c,x,y)=>{ if(isO){ c.fillStyle="#78350f"; c.fillRect(x,y-2.4,22,4.8); c.strokeRect(x,y-2.4,22,4.8); } else { c.fillStyle="#78350f"; c.fillRect(x,y-2,18,4); c.strokeStyle="#cbd5e1"; c.lineWidth=2; c.beginPath(); c.arc(x+14,y,9.5,-1.15,1.15); c.stroke(); } },
        headFn:isV?(c)=>{ c.fillStyle="#ef4444"; c.beginPath(); c.arc(10,-3,1.8,0,6.283); c.arc(10,3,1.8,0,6.283); c.fill(); }:null
      }); return true;
    }
    if(fc === "p1_noble" || fc === "p1_exec" || fc === "p1_knight" || fc === "p1_gargoyle"){
      const isG = fc === "p1_gargoyle", isE = fc === "p1_exec", isN = fc === "p1_noble";
      drawJoJoNpcBody(ctx, en, { cape:isG?"#334155":(isN?"#3b0764":"#450a0a"), coat:isG?"#64748b":(isN?"#581c87":"#1e293b"), shoulder:isG?"#475569":"#7f1d1d", cuff:"#facc15", shirt:"#090d16", skin:isG?"#64748b":(isN?"#e2e8f0":"#cbd5e1"), hair:isN?"#fde047":"#1e293b",
        wpn:(c,x,y,a)=>{ if(isE){ c.fillStyle="#78350f"; c.fillRect(x,y-2,22,4); c.fillStyle="#e2e8f0"; c.beginPath(); c.arc(x+18,y,10,-1.15,1.15); c.fill(); c.stroke(); } else if(!isG){ c.fillStyle="#e2e8f0"; c.beginPath(); c.moveTo(x+2,y-3.5); c.lineTo(x+24,y); c.lineTo(x+2,y+3.5); c.closePath(); c.fill(); c.stroke(); } if(a>0.1){ c.strokeStyle="rgba(239,68,68,0.5)"; c.lineWidth=9; c.beginPath(); c.arc(0,0,38,-1.1,1.1); c.stroke(); } },
        headFn:(c)=>{ if(isN||isG){ c.fillStyle=isG?"#f59e0b":"#ef4444"; c.beginPath(); c.arc(10,-3,1.8,0,6.283); c.arc(10,3,1.8,0,6.283); c.fill(); } else { c.fillStyle="#334155"; c.beginPath(); c.arc(4.5,0,9.6,0,6.283); c.fill(); c.stroke(); c.fillStyle="#ef4444"; c.fillRect(9,-4.5,3,9); } }
      }); return true;
    }
    if(fc === "p2_bunker_cyborg" || fc === "p2_uv_sniper" || fc === "p2_colosseum_vamp" || fc === "p2_pillar_golem"){
      const isCy = fc === "p2_bunker_cyborg" || fc === "p2_uv_sniper", isGol = fc === "p2_pillar_golem";
      drawJoJoNpcBody(ctx, en, { cape:isCy?"":"#3b0764", coat:isCy?"#3f6212":(isGol?"#57534e":"#4c1d95"), shoulder:isCy?"#4d7c0f":(isGol?"#78716c":"#6b21a8"), cuff:isCy?"#38bdf8":"#facc15", shirt:"#090d16", skin:isGol?"#a8a29e":(isCy?"#fed7aa":"#e2e8f0"), hair:isCy?"#1c1917":"#fef08a",
        wpn:(c,x,y)=>{ if(isCy){ c.fillStyle="#1e293b"; c.fillRect(x+1,y-3,16,6); c.strokeRect(x+1,y-3,16,6); c.fillStyle="#38bdf8"; c.beginPath(); c.arc(x+17,y,3.5,0,6.283); c.fill(); } else { c.fillStyle="#f8fafc"; c.beginPath(); c.moveTo(x+2,y-3.5); c.lineTo(x+20,y); c.lineTo(x+2,y+3.5); c.closePath(); c.fill(); c.stroke(); } },
        headFn:(c)=>{ if(isCy){ c.fillStyle="#38bdf8"; c.fillRect(9.5,-5,3.5,10); } else { c.fillStyle="#ef4444"; c.beginPath(); c.arc(10,-3,1.8,0,6.283); c.arc(10,3,1.8,0,6.283); c.fill(); } }
      }); return true;
    }
    if(fc === "p3_cairo_assassin" || fc === "p3_stand_brawler" || fc === "p3_stand_guard" || fc === "p3_rooftop_sniper"){
      drawJoJoNpcBody(ctx, en, { cape:"#090d16", coat:"#1e1b4b", shoulder:"#312e81", cuff:"#a855f7", shirt:"#090d16", skin:"#fed7aa", hair:"#090d16",
        wpn:(c,x,y,a)=>{ c.fillStyle="#fbbf24"; c.beginPath(); c.moveTo(x+2,y-3); c.lineTo(x+19,y); c.lineTo(x+2,y+3); c.closePath(); c.fill(); c.stroke(); if(a>0.1){ c.strokeStyle="rgba(168,85,247,0.55)"; c.lineWidth=8; c.beginPath(); c.arc(0,0,36,-1.1,1.1); c.stroke(); } },
        headFn:(c)=>{ c.fillStyle="#a855f7"; c.beginPath(); c.arc(10,-3,1.8,0,6.283); c.arc(10,3,1.8,0,6.283); c.fill(); }
      }); return true;
    }
    if(fc === "p2_mobster"){
      drawJoJoNpcBody(ctx, en, { cape:"#0f172a", coat:"#1e293b", shoulder:"#334155", cuff:"#facc15", shirt:"#e2e8f0", lapel:"#475569", skin:"#fed7aa", hair:"#1c1917", hairHi:"#475569",
        wpn:(c,x,y,a)=>{ c.fillStyle="#facc15"; c.fillRect(x+1,y-4.5,5,9); if(a>0.1){ c.strokeStyle="rgba(250,204,21,0.5)"; c.lineWidth=6; c.beginPath(); c.arc(0,0,30,-0.8,0.8); c.stroke(); } },
        offWpn:(c,x,y)=>{ c.fillStyle="#facc15"; c.fillRect(x+1,y-4.5,5,9); },
        headFn:(c)=>{ c.fillStyle="#1e293b"; c.beginPath(); c.arc(4.2,0,11.2,0,6.283); c.fill(); c.stroke(); c.fillStyle="#334155"; c.beginPath(); c.ellipse(3.5,0,8.2,6.8,0,0,6.283); c.fill(); c.stroke(); c.strokeStyle="#facc15"; c.lineWidth=1.8; c.beginPath(); c.arc(3.5,0,7.6,0,6.283); c.stroke(); }
      }); return true;
    }
    if(fc === "p2_corrupt_cop"){
      drawJoJoNpcBody(ctx, en, { coat:"#1d4ed8", shoulder:"#1e40af", cuff:"#facc15", shirt:"#93c5fd", skin:"#fed7aa", hair:"#1c1917", hairHi:"#475569",
        chestFn:(c)=>{ c.fillStyle="#facc15"; c.beginPath(); c.arc(9,-9,2.4,0,6.283); c.fill(); },
        wpn:(c,x,y,a)=>{ c.fillStyle="#090d16"; c.beginPath(); c.roundRect(x+2,y-2.2,19,4.4,2); c.fill(); c.stroke(); if(a>0.1){ c.strokeStyle="rgba(59,130,246,0.5)"; c.lineWidth=7; c.beginPath(); c.arc(0,0,34,-1,1); c.stroke(); } },
        headFn:(c)=>{ c.fillStyle="#1e3a8a"; c.beginPath(); c.arc(4.5,0,9.6,0,6.283); c.fill(); c.stroke(); c.fillStyle="#090d16"; c.fillRect(9,-6,5,12); c.fillStyle="#facc15"; c.beginPath(); c.arc(8.5,0,2.1,0,6.283); c.fill(); }
      }); return true;
    }
    if(fc === "p2_enforcer_bruiser"){
      drawJoJoNpcBody(ctx, en, { coat:"#334155", shoulder:"#475569", sleeve:"#f3d5b5", shirt:"#1e293b", skin:"#f3d5b5", hair:"#451a03", hairHi:"#92400e", hair:"#451a03",
        wpn:(c,x,y,a)=>{ c.fillStyle="#94a3b8"; c.beginPath(); c.roundRect(x+2,y-2.8,24,5.6,2.5); c.fill(); c.stroke(); if(a>0.1){ c.strokeStyle="rgba(203,213,225,0.45)"; c.lineWidth=8; c.beginPath(); c.arc(0,0,38,-1.1,1.1); c.stroke(); } }
      }); return true;
    }
    if(fc === "p2_corrupt_detective"){
      drawJoJoNpcBody(ctx, en, { cape:"#451a03", coat:"#78350f", shoulder:"#92400e", cuff:"#facc15", shirt:"#fef3c7", lapel:"#b45309", skin:"#fed7aa", hair:"#1c1917", hairHi:"#475569",
        wpn:(c,x,y,a)=>{ c.fillStyle="#334155"; c.fillRect(x+2,y-2.2,16,4.4); c.strokeRect(x+2,y-2.2,16,4.4); if(a>0.2){ c.fillStyle="#fef08a"; c.beginPath(); c.arc(x+20,y,6,0,6.283); c.fill(); } },
        headFn:(c)=>{ c.fillStyle="#78350f"; c.beginPath(); c.arc(4.2,0,11.2,0,6.283); c.fill(); c.stroke(); c.fillStyle="#92400e"; c.beginPath(); c.ellipse(3.5,0,8.2,6.8,0,0,6.283); c.fill(); c.stroke(); c.strokeStyle="#090d16"; c.lineWidth=1.8; c.beginPath(); c.arc(3.5,0,7.6,0,6.283); c.stroke(); }
      }); return true;
    }
    if(fc === "p2_uv_trooper"){
      drawJoJoNpcBody(ctx, en, { coat:"#3f6212", shoulder:"#4d7c0f", cuff:"#38bdf8", shirt:"#1e293b", skin:"#fed7aa", hair:"#1c1917", hairHi:"#475569",
        chestFn:(c)=>{ c.fillStyle="#1e293b"; c.fillRect(-13,-11,6,22); },
        wpn:(c,x,y)=>{ c.fillStyle="#1e293b"; c.fillRect(x+1,y-3.5,14,7); c.strokeRect(x+1,y-3.5,14,7); c.fillStyle="#38bdf8"; c.beginPath(); c.arc(x+16,y,4,0,6.283); c.fill(); },
        headFn:(c)=>{ c.fillStyle="#365314"; c.beginPath(); c.arc(4.5,0,9.5,0,6.283); c.fill(); c.stroke(); c.fillStyle="#38bdf8"; c.fillRect(9.5,-5,3.5,10); }
      }); return true;
    }
    if(fc === "p2_heavy_mech"){
      drawJoJoNpcBody(ctx, en, { coat:"#475569", shoulder:"#334155", cuff:"#f97316", shirt:"#0f172a", skin:"#94a3b8",
        wpn:(c,x,y,a)=>{ c.fillStyle="#0f172a"; c.fillRect(x+1,y-4.5,18,9); c.strokeRect(x+1,y-4.5,18,9); c.fillStyle="#f97316"; c.beginPath(); c.arc(x+19,y,3.5,0,6.283); c.fill(); if(a>0.1){ c.strokeStyle="rgba(249,115,22,0.5)"; c.lineWidth=9; c.beginPath(); c.arc(0,0,38,-1,1); c.stroke(); } },
        headFn:(c)=>{ c.fillStyle="#334155"; c.beginPath(); c.roundRect(-2,-8,14,16,4); c.fill(); c.stroke(); c.fillStyle="#ef4444"; c.fillRect(9.5,-4.5,3,9); }
      }); return true;
    }
    if(fc === "p2_pillar_cultist" || fc === "p2_stone_guardian"){
      const isG = fc === "p2_stone_guardian";
      drawJoJoNpcBody(ctx, en, { cape:isG?"":"#450a0a", coat:isG?"#57534e":"#7f1d1d", shoulder:isG?"#78716c":"#991b1b", cuff:"#facc15", shirt:"#1c1917", skin:isG?"#a8a29e":"#d6d3d1",
        wpn:(c,x,y,a)=>{ c.fillStyle="#e2e8f0"; c.beginPath(); c.moveTo(x+2,y-3.5); c.lineTo(x+20,y); c.lineTo(x+2,y+3.5); c.closePath(); c.fill(); c.stroke(); if(a>0.1){ c.strokeStyle="rgba(220,38,38,0.5)"; c.lineWidth=8; c.beginPath(); c.arc(0,0,36,-1.1,1.1); c.stroke(); } },
        headFn:(c)=>{ c.fillStyle=isG?"#44403c":"#7f1d1d"; c.beginPath(); c.arc(3.5,0,10.2,0.8,5.48); c.lineTo(10,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle="#facc15"; c.beginPath(); c.moveTo(8,-4); c.lineTo(13,0); c.lineTo(8,4); c.closePath(); c.fill(); c.beginPath(); c.arc(10,-3.2,1.8,0,6.283); c.arc(10,3.2,1.8,0,6.283); c.fill(); }
      }); return true;
    }

    if(fc === "p2_bone_thrower" || fc === "p2_crossbow_vamp"){
      const isCb = fc === "p2_crossbow_vamp";
      drawJoJoNpcBody(ctx, en, { cape:"#1e1b4b", coat:"#581c87", shoulder:"#7e22ce", cuff:"#facc15", shirt:"#090d16", skin:"#e2e8f0", hair:"#090d16",
        wpn:(c,x,y)=>{ if(isCb){ c.fillStyle="#78350f"; c.fillRect(x,y-2.2,18,4.4); c.strokeStyle="#cbd5e1"; c.lineWidth=2; c.beginPath(); c.arc(x+14,y,9.5,-1.15,1.15); c.stroke(); } else { c.fillStyle="#f8fafc"; c.beginPath(); c.moveTo(x+2,y-3.5); c.lineTo(x+17,y); c.lineTo(x+2,y+3.5); c.closePath(); c.fill(); c.stroke(); } },
        headFn:(c)=>{ c.fillStyle="#ef4444"; c.beginPath(); c.arc(10,-3,1.8,0,6.283); c.arc(10,3,1.8,0,6.283); c.fill(); }
      }); return true;
    }
    if(fc === "p2_chariot_gladiator"){
      drawJoJoNpcBody(ctx, en, { cape:"#991b1b", coat:"#b45309", shoulder:"#d97706", sleeve:"#fed7aa", cuff:"#facc15", shirt:"#78350f", skin:"#fed7aa", hair:"#1c1917", hairHi:"#475569",
        wpn:(c,x,y,a)=>{ c.fillStyle="#f8fafc"; c.beginPath(); c.moveTo(x+2,y-3.5); c.lineTo(x+24,y); c.lineTo(x+2,y+3.5); c.closePath(); c.fill(); c.stroke(); if(a>0.1){ c.strokeStyle="rgba(250,204,21,0.55)"; c.lineWidth=8; c.beginPath(); c.arc(0,0,40,-1.1,1.1); c.stroke(); } },
        headFn:(c)=>{ c.fillStyle="#d97706"; c.beginPath(); c.arc(4.5,0,9.5,0,6.283); c.fill(); c.stroke(); c.fillStyle="#dc2626"; c.fillRect(-6,-2.5,15,5); c.strokeRect(-6,-2.5,15,5); }
      }); return true;
    }
    if(fc === "p2_spike_zombie"){
      drawJoJoNpcBody(ctx, en, { coat:"#374151", shoulder:"#4b5563", sleeve:"#cbd5e1", shirt:"#090d16", skin:"#cbd5e1", hair:"#090d16",
        wpn:(c,x,y,a)=>{ c.strokeStyle="#94a3b8"; c.lineWidth=2; c.beginPath(); c.moveTo(x+2,y); c.lineTo(x+16,y+a*6); c.stroke(); c.fillStyle="#0f172a"; c.beginPath(); c.arc(x+19,y+a*6,5.8,0,6.283); c.fill(); c.stroke(); },
        headFn:(c)=>{ c.strokeStyle="#94a3b8"; c.lineWidth=2.2; c.beginPath(); c.arc(5.5,0,9.4,0,6.283); c.stroke(); }
      }); return true;
    }
    if(fc === "p2_wired_beck" || fc === "p2_masked_brute" || fc === "p2_stingy_vamp"){
      const isB = fc === "p2_masked_brute";
      drawJoJoNpcBody(ctx, en, { cape:"#18181b", coat:isB?"#581c87":"#18181b", shoulder:isB?"#7e22ce":"#27272a", cuff:"#ef4444", shirt:"#7f1d1d", skin:"#e2e8f0", hair:"#fef08a",
        wpn:(c,x,y,a)=>{ if(isB){ c.fillStyle="#64748b"; c.fillRect(x+1,y-2,20,4); c.fillStyle="#e2e8f0"; c.beginPath(); c.arc(x+18,y,9,-1.15,1.15); c.fill(); c.stroke(); } else { c.fillStyle="#f8fafc"; new Array(-3.5,0,3.5).forEach(dy=>{ c.beginPath(); c.moveTo(x+2,y+dy-1.4); c.lineTo(x+15,y+dy); c.lineTo(x+2,y+dy+1.4); c.closePath(); c.fill(); c.stroke(); }); } if(a>0.1){ c.strokeStyle="rgba(239,68,68,0.55)"; c.lineWidth=9; c.beginPath(); c.arc(0,0,38,-1.1,1.1); c.stroke(); } },
        headFn:(c)=>{ c.fillStyle="#ef4444"; c.beginPath(); c.arc(10,-3.2,2.0,0,6.283); c.arc(10,3.2,2.0,0,6.283); c.fill(); }
      }); return true;
    }
    if(fc === "p3_deckhand" || fc === "p3_bosun_brute" || fc === "p3_barnacle_diver" || fc === "p3_harpooner"){
      const isD = fc === "p3_barnacle_diver", isH = fc === "p3_harpooner";
      drawJoJoNpcBody(ctx, en, { coat:isD?"#0e7490":"#1e3a8a", shoulder:isD?"#06b6d4":"#2563eb", cuff:"#f8fafc", shirt:"#f8fafc", skin:"#fed7aa", hair:"#1c1917", hairHi:"#475569",
        wpn:(c,x,y,a)=>{ if(isH){ c.fillStyle="#78350f"; c.fillRect(x,y-2.2,20,4.4); c.fillStyle="#e2e8f0"; c.beginPath(); c.moveTo(x+20,y-4); c.lineTo(x+28,y); c.lineTo(x+20,y+4); c.closePath(); c.fill(); } else { c.fillStyle="#64748b"; c.beginPath(); c.roundRect(x+1,y-2.5,19,5,2); c.fill(); c.stroke(); c.beginPath(); c.arc(x+20,y,5,0,6.283); c.fill(); c.stroke(); } if(a>0.1){ c.strokeStyle="rgba(56,189,248,0.5)"; c.lineWidth=8; c.beginPath(); c.arc(0,0,36,-1.1,1.1); c.stroke(); } },
        headFn:(c)=>{ if(isD){ const dg=c.createRadialGradient(3,-3,2,4.5,0,10.5); dg.addColorStop(0,"#fde047"); dg.addColorStop(0.55,"#b45309"); dg.addColorStop(1,"#451a03"); c.fillStyle=dg; c.beginPath(); c.arc(4.5,0,10.2,0,6.283); c.fill(); c.stroke(); c.fillStyle="#38bdf8"; c.beginPath(); c.roundRect(9.2,-5.2,4.2,10.4,2); c.fill(); c.stroke(); c.fillStyle="#f43f5e"; c.beginPath(); c.arc(-2,-7,2.8,0,6.283); c.arc(-3,6.5,3.2,0,6.283); c.fill(); } else if(isH){ c.fillStyle="#1d4ed8"; c.beginPath(); c.arc(3.8,0,9.4,0.85,5.43); c.closePath(); c.fill(); c.stroke(); c.strokeStyle="#f8fafc"; c.lineWidth=2; c.beginPath(); c.arc(4.5,0,8.8,-1.1,1.1); c.stroke(); c.beginPath(); c.moveTo(-4,-2); c.lineTo(-14,-6); c.lineTo(-12,-1); c.moveTo(-4,2); c.lineTo(-14,6); c.lineTo(-12,1); c.fill(); c.fillStyle="#facc15"; c.beginPath(); c.arc(10.5,3.2,2.2,0,6.283); c.fill(); } else { c.fillStyle="#090d16"; c.beginPath(); c.arc(7.5,0,8.2,-1.05,1.05); c.fill(); c.fillStyle="#1e3a8a"; c.beginPath(); c.arc(3.8,0,10.2,0,6.283); c.fill(); c.stroke(); c.fillStyle="#f8fafc"; c.beginPath(); c.arc(3.5,0,8.4,0,6.283); c.fill(); c.stroke(); c.strokeStyle="#1d4ed8"; c.lineWidth=1.8; c.beginPath(); c.arc(3.5,0,5.8,0,6.283); c.stroke(); c.fillStyle="#facc15"; c.beginPath(); c.arc(10.8,0,2.4,0,6.283); c.fill(); } }
      }); return true;
    }

    if(fc === "p3_desert_raider" || fc === "p3_road_enforcer" || fc === "p3_biker_scout" || fc === "p3_hol_gunner"){
      const isGun = fc === "p3_hol_gunner", isBk = fc === "p3_biker_scout";
      drawJoJoNpcBody(ctx, en, { cape:isBk?"":"#78350f", coat:isBk?"#090d16":"#9a3412", shoulder:isBk?"#1e293b":"#c2410c", cuff:"#facc15", shirt:"#fef3c7", skin:"#f3d5b5", hair:"#451a03", hairHi:"#92400e",
        wpn:(c,x,y,a)=>{ if(isGun){ c.fillStyle="#a855f7"; c.fillRect(x+2,y-2.2,16,4.4); c.strokeRect(x+2,y-2.2,16,4.4); if(a>0.2){ c.fillStyle="#e879f9"; c.beginPath(); c.arc(x+20,y,6,0,6.283); c.fill(); } } else { c.strokeStyle="#e2e8f0"; c.lineWidth=3; c.beginPath(); c.arc(x+4,y,13,-0.4,1.35); c.stroke(); if(a>0.1){ c.strokeStyle="rgba(250,204,21,0.5)"; c.lineWidth=8; c.beginPath(); c.arc(0,0,38,-1.1,1.1); c.stroke(); } } },
        headFn:(c)=>{ c.fillStyle=isGun?"#92400e":"#f8fafc"; c.beginPath(); c.arc(4,0,isGun?11.2:9.5,0,6.283); c.fill(); c.stroke(); }
      }); return true;
    }
    if(fc === "p3_mansion_butler" || fc === "p3_fleshbud_zealot" || fc === "p3_gargoyle_knight" || fc === "p3_illusion_mage"){
      const isMg = fc === "p3_illusion_mage", isFb = fc === "p3_fleshbud_zealot";
      drawJoJoNpcBody(ctx, en, { cape:"#1e1b4b", coat:isMg?"#4c1d95":"#18181b", shoulder:isMg?"#7e22ce":"#312e81", cuff:"#c084fc", shirt:"#e2e8f0", skin:"#e2e8f0", hair:"#090d16",
        wpn:(c,x,y,a)=>{ if(isMg){ c.fillStyle="#a855f7"; c.shadowColor="#a855f7"; c.shadowBlur=12; c.beginPath(); c.arc(x+7,y,5.5,0,6.283); c.fill(); c.shadowBlur=0; } else { c.fillStyle="#e2e8f0"; c.beginPath(); c.moveTo(x+2,y-3.2); c.lineTo(x+19,y); c.lineTo(x+2,y+3.2); c.closePath(); c.fill(); c.stroke(); if(a>0.1){ c.strokeStyle="rgba(192,132,252,0.5)"; c.lineWidth=8; c.beginPath(); c.arc(0,0,36,-1.1,1.1); c.stroke(); } } },
        headFn:(c)=>{ if(isFb){ c.fillStyle="#22c55e"; c.beginPath(); c.arc(10.5,0,2.6,0,6.283); c.fill(); } }
      }); return true;
    }
    if(fc === "p3_night_vamp" || fc === "p3_knife_dancer" || fc === "p3_world_acolyte" || fc === "p3_senator_gunner"){
      const isGn = fc === "p3_senator_gunner";
      drawJoJoNpcBody(ctx, en, { cape:"#090d16", coat:"#1e1b4b", shoulder:"#ca8a04", cuff:"#facc15", shirt:"#090d16", skin:"#e2e8f0", hair:"#fde047",
        wpn:(c,x,y,a)=>{ if(isGn){ c.fillStyle="#334155"; c.fillRect(x+2,y-2.2,16,4.4); c.strokeRect(x+2,y-2.2,16,4.4); } else { c.fillStyle="#fbbf24"; c.beginPath(); c.moveTo(x+2,y-3); c.lineTo(x+18,y); c.lineTo(x+2,y+3); c.closePath(); c.fill(); c.stroke(); if(a>0.1){ c.strokeStyle="rgba(250,204,21,0.55)"; c.lineWidth=8; c.beginPath(); c.arc(0,0,38,-1.1,1.1); c.stroke(); } } },
        headFn:(c)=>{ c.fillStyle="#ef4444"; c.beginPath(); c.arc(10,-3,1.8,0,6.283); c.arc(10,3,1.8,0,6.283); c.fill(); }
      }); return true;
    }
    return false;
  };
})();









