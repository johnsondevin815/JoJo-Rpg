(function(){
  window.PART5_ENEMY_META = {
    p5_switchblade:      { name:"Passione Street Rusher",        hp:118, dmg:23, speed:212, r:16, col:"#312e81" },
    p5_gunman:           { name:"Passione Street Gunman",        hp:96,  dmg:24, speed:150, r:16, col:"#4f46e5" },
    p5_caporegime:       { name:"Passione Caporegime Bruiser",   hp:215, dmg:34, speed:126, r:21, col:"#78350f" },
    p5_shadow_wisp:      { name:"Black Sabbath Shadow Wisp",     hp:92,  dmg:21, speed:214, r:15, col:"#090d16" },
    p5_train_guard:      { name:"FS Express Baton Guard",        hp:136, dmg:25, speed:188, r:17, col:"#065f46" },
    p5_aged_husk:        { name:"Grateful Dead Aged Passenger",  hp:112, dmg:23, speed:212, r:16, col:"#64748b" },
    p5_aisle_silencer:   { name:"Passione Corridor Silencer",    hp:108, dmg:27, speed:154, r:17, col:"#a89984" },
    p5_railway_brute:    { name:"Passione Heavy Railway Enforcer",hp:245,dmg:38, speed:130, r:22, col:"#881337" },
    p5_canal_enforcer:   { name:"Passione Canal Enforcer",       hp:148, dmg:27, speed:192, r:17, col:"#1e293b" },
    p5_lagoon_sniper:    { name:"Disguised Passione Hitman",     hp:118, dmg:29, speed:156, r:17, col:"#7f1d1d" },
    p5_cryo_brute:       { name:"La Squadra Cryo-Saboteur",      hp:265, dmg:40, speed:132, r:22, col:"#0284c7" },
    p5_rime_shard:       { name:"White Album Rime Construct",    hp:116, dmg:25, speed:226, r:16, col:"#38bdf8" },
    p5_metallica_colony: { name:"Metallica Scalpel Colony",      hp:128, dmg:30, speed:158, r:18, col:"#94a3b8" },
    p5_metallica_golem:  { name:"Amalgamated Metallica Brute",   hp:295, dmg:43, speed:136, r:23, col:"#64748b" },
    p5_razor_skitter:    { name:"Metallica Razor-Swarm",         hp:124, dmg:27, speed:232, r:17, col:"#cbd5e1" },
    p5_sardinia_guard:   { name:"Passione Sardinia Elite Guard", hp:162, dmg:29, speed:196, r:17, col:"#1e1b4b" }
  };
  if(window.PART4_ENEMY_META) Object.assign(window.PART4_ENEMY_META, window.PART5_ENEMY_META);
  if(typeof BOSS_ROSTER !== "undefined"){
    new Array(
      { id:"p5_5",  part:5, wave:5,  name:"Black Sabbath",          hp:1250, dmg:28, speed:195, r:24, color:"#4c1d95", weapon:"black_sabbath" },
      { id:"p5_10", part:5, wave:10, name:"Pesci & Prosciutto",     hp:1450, dmg:31, speed:182, r:22, color:"#16a34a", weapon:"pesci_beach_boy" },
      { id:"p5_15", part:5, wave:15, name:"Ghiaccio (White Album)", hp:1750, dmg:34, speed:248, r:23, color:"#38bdf8", weapon:"white_album" }
    ).forEach(b => { if(!BOSS_ROSTER.some(x => x.id === b.id)) BOSS_ROSTER.push(b); });
  }
  window.pickPart5StageFaction = function(st, arch){
    const m = {
      1:{ sniper:"p5_gunman", heavy:"p5_caporegime", rusher:"p5_switchblade", brawler:"p5_switchblade" },
      2:{ sniper:"p5_aisle_silencer", heavy:"p5_railway_brute", rusher:"p5_aged_husk", brawler:"p5_train_guard" },
      3:{ sniper:"p5_lagoon_sniper", heavy:"p5_cryo_brute", rusher:"p5_rime_shard", brawler:"p5_canal_enforcer" },
      4:{ sniper:"p5_metallica_colony", heavy:"p5_metallica_golem", rusher:"p5_razor_skitter", brawler:"p5_sardinia_guard" }
    };
    const row = m[st] || m[1];
    return row[arch === "brute" ? "heavy" : arch] || row.brawler;
  };
  function drawP5Legs(ctx, wp, sc, col, lng){
    const step = Math.sin(wp) * 7.2, off = lng * 4.4;
    new Array({x:step + off, y:-10.8 * sc}, {x:-step - off, y:10.8 * sc}).forEach(lg => {
      ctx.fillStyle = col || "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.roundRect(lg.x - 8, lg.y - 4.5, 15.5, 9.0, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.ellipse(lg.x + 7.6, lg.y, 5.4, 3.7, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    });
  }
  function drawP5Limb(ctx, sx, sy, ex, ey, hx, hy, slv, cuff, skin, wU, wF){
    ctx.save(); ctx.lineCap = "round";
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = wU + 3.2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = slv; ctx.lineWidth = wU; ctx.stroke();
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = wF + 3.2; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.strokeStyle = slv; ctx.lineWidth = wF; ctx.stroke();
    const ang = Math.atan2(hy - ey, hx - ex);
    if(cuff){ ctx.save(); ctx.translate(hx - Math.cos(ang)*3.4, hy - Math.sin(ang)*3.4); ctx.rotate(ang); ctx.fillStyle = cuff; ctx.fillRect(-2.4, -wF*0.52, 3.8, wF*1.04); ctx.restore(); }
    ctx.fillStyle = skin; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx, hy, wF * 0.56, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  function drawP5Torso(ctx, sc, coat, shld, trim, shirt, tie, tw){
    ctx.save(); ctx.scale(sc, sc); ctx.rotate(tw || 0);
    ctx.fillStyle = coat; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.roundRect(-12, -21, 24, 42, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = shld || coat; ctx.beginPath(); ctx.arc(-2, -19.2, 7.6, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(-2, 19.2, 7.6, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = shirt || "#f8fafc"; ctx.beginPath(); ctx.moveTo(-1, -7.5); ctx.lineTo(11.5, 0); ctx.lineTo(-1, 7.5); ctx.closePath(); ctx.fill();
    if(trim){ ctx.strokeStyle = trim; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-2, -11); ctx.lineTo(10, -3.5); ctx.moveTo(-2, 11); ctx.lineTo(10, 3.5); ctx.stroke(); }
    if(tie){ ctx.fillStyle = tie; ctx.fillRect(2, -1.6, 8, 3.2); }
    ctx.restore();
  }
  function drawPart5S123Bg(ctx, w, h, st, t){
    ctx.save();
    if(st === 1){
      ctx.fillStyle = "#1e1b4b"; ctx.fillRect(0, 0, w, 256);
      ctx.fillStyle = "#d97706"; ctx.fillRect(0, 148, w, 108);
      for(let a = 0; a < w; a += 160){ ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(a + 80, 210, 44, 3.1416, 0); ctx.fillRect(a + 36, 210, 88, 46); ctx.fill(); }
      ctx.fillStyle = "#475569"; ctx.fillRect(0, 256, w, h - 256);
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2;
      for(let y = 260; y < h; y += 44){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      for(let x = 0; x < w; x += 68){ ctx.beginPath(); ctx.moveTo(x, 256); ctx.lineTo(x, h); ctx.stroke(); }
    } else if(st === 2){
      const sp = (t * 680) % 240;
      ctx.fillStyle = "#0284c7"; ctx.fillRect(0, 0, w, 180);
      ctx.fillStyle = "#65a30d"; ctx.fillRect(0, 130, w, 56);
      ctx.fillStyle = "#78350f"; ctx.fillRect(0, 180, w, h - 180);
      ctx.fillStyle = "#064e3b"; ctx.fillRect(0, 184, w, 72);
      for(let wx = -sp; wx < w + 240; wx += 240){ ctx.fillStyle = "#bae6fd"; ctx.fillRect(wx + 24, 194, 150, 46); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3; ctx.strokeRect(wx + 24, 194, 150, 46); }
      ctx.fillStyle = "#991b1b"; ctx.fillRect(0, 268, w, h - 380);
      ctx.fillStyle = "#1e293b"; ctx.fillRect(0, h - 104, w, 104);
      for(let rx = -sp; rx < w + 120; rx += 120){ ctx.fillStyle = "#78350f"; ctx.fillRect(rx, h - 86, 22, 68); }
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(0, h - 76, w, 7); ctx.fillRect(0, h - 32, w, 7);
    } else {
      ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, w, 256);
      ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(w - 140, 62, 24, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#0f766e"; ctx.fillRect(0, 175, w, 82);
      for(let l = 120; l < w; l += 240){ ctx.fillStyle = "#1e293b"; ctx.fillRect(l - 3, 126, 6, 64); ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(l, 122, 9, 0, 6.283); ctx.fill(); }
      ctx.fillStyle = "#334155"; ctx.fillRect(0, 256, w, h - 360);
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3; ctx.setLineDash(new Array(26, 20)); ctx.beginPath(); ctx.moveTo(0, (256 + h - 104) * 0.5); ctx.lineTo(w, (256 + h - 104) * 0.5); ctx.stroke(); ctx.setLineDash(new Array());
      ctx.fillStyle = "#0d9488"; ctx.fillRect(0, h - 104, w, 104);
    }
    ctx.restore();
  }
  const _aero = { x:260, y:100, ang:0, lastNow:0, strafeCd:4.2, run:null, tracers:new Array(), blasts:new Array() };
  function drawSardBoulderPile(ctx, cx, cy, sc){
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
    ctx.fillStyle = "rgba(15,23,42,0.40)"; ctx.beginPath(); ctx.ellipse(7, 10, 48, 30, 0.15, 0, 6.283); ctx.fill();
    new Array({ox:-22,oy:-10,rx:24,ry:18,c:"#94a3b8"},{ox:20,oy:10,rx:22,ry:17,c:"#64748b"},{ox:0,oy:0,rx:32,ry:24,c:"#cbd5e1"}).forEach(b => {
      ctx.fillStyle = b.c; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(b.ox-b.rx,b.oy-2); ctx.lineTo(b.ox-b.rx*0.55,b.oy-b.ry); ctx.lineTo(b.ox+b.rx*0.65,b.oy-b.ry*0.85);
      ctx.lineTo(b.ox+b.rx,b.oy+4); ctx.lineTo(b.ox+b.rx*0.45,b.oy+b.ry); ctx.lineTo(b.ox-b.rx*0.6,b.oy+b.ry*0.8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f1f5f9"; ctx.beginPath(); ctx.moveTo(b.ox-b.rx*0.45,b.oy-b.ry*0.85); ctx.lineTo(b.ox+b.rx*0.55,b.oy-b.ry*0.75); ctx.lineTo(b.ox+4,b.oy-2); ctx.closePath(); ctx.fill();
    });
    ctx.restore();
  }
  function drawPart5SardiniaStage4(ctx, w, h){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, pBot = h - 216;
    ctx.save();
    const pg = ctx.createLinearGradient(0, 0, w * 0.3, pBot);
    pg.addColorStop(0, "#dce3ec"); pg.addColorStop(0.55, "#cbd5e1"); pg.addColorStop(1, "#b4c0cf");
    ctx.fillStyle = pg; ctx.fillRect(0, 0, w, pBot);
    for(let r = 0; r < 9; r++){
      const ry = 36 + r * Math.floor((pBot - 64) / 8);
      ctx.strokeStyle = (r % 2 === 0) ? "rgba(51,65,85,0.44)" : "rgba(71,85,105,0.28)"; ctx.lineWidth = (r % 2 === 0) ? 2.2 : 1.5;
      ctx.beginPath(); ctx.moveTo(0, ry + 18);
      for(let s = 1; s <= 11; s++){ ctx.lineTo(s * Math.ceil(w / 11), ry - s * 3.0 + (((r * 11 + s * 17) % 7) - 3) * 6); }
      ctx.stroke();
    }
    ctx.fillStyle = "#475569"; ctx.strokeStyle = "#f1f5f9"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(w * 0.52, 0); ctx.quadraticCurveTo(w * 0.62, 78, w, 118); ctx.lineTo(w, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    const uX = Math.round(w * 0.24), uY = 74;
    ctx.strokeStyle = "rgba(15,23,42,0.34)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(uX, uY); ctx.lineTo(uX + 68, uY + 46); ctx.stroke();
    ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.arc(uX, uY, 7, 0, 6.283); ctx.fill();
    new Array({x:w*0.56,y:34,rx:68,ry:22},{x:w*0.72,y:86,rx:62,ry:20},{x:uX+8,y:uY+6,rx:48,ry:24},{x:w*0.14,y:155,rx:64,ry:26},{x:w*0.38,y:195,rx:58,ry:24},{x:w*0.68,y:215,rx:72,ry:26},{x:w*0.87,y:265,rx:60,ry:24},{x:w*0.22,y:pBot-108,rx:66,ry:25},{x:w*0.52,y:pBot-82,rx:74,ry:24},{x:w*0.81,y:pBot-95,rx:64,ry:26}).forEach(g => {
      ctx.fillStyle = "#4d7c0f"; ctx.beginPath(); ctx.ellipse(g.x, g.y, g.rx, g.ry, 0.1, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#65a30d"; ctx.beginPath(); ctx.ellipse(g.x - 8, g.y - 3, g.rx * 0.68, g.ry * 0.64, -0.1, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#365314"; ctx.beginPath(); ctx.arc(g.x - g.rx * 0.3, g.y, g.ry * 0.4, 0, 6.283); ctx.fill();
    });
    const sg = ctx.createLinearGradient(0, pBot + 36, 0, h); sg.addColorStop(0, "#0e7490"); sg.addColorStop(0.5, "#0d9488"); sg.addColorStop(1, "#0284c7");
    ctx.fillStyle = sg; ctx.fillRect(0, pBot + 36, w, h - pBot - 36);
    ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.moveTo(0, pBot); for(let cx = 0; cx <= w + 48; cx += 48){ ctx.lineTo(cx, pBot + 66 + ((cx * 19) % 26)); } ctx.lineTo(w, pBot); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.moveTo(0, pBot); for(let cx = 0; cx <= w + 48; cx += 48){ ctx.lineTo(cx, pBot + 38 + ((cx * 13) % 18)); } ctx.lineTo(w, pBot); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(0, pBot - 8); for(let cx = 0; cx <= w + 48; cx += 48){ ctx.lineTo(cx, pBot + 10 + ((cx * 17) % 16)); } ctx.lineTo(w, pBot - 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array(0.06, 0.22, 0.42, 0.62, 0.80, 0.94).forEach(fx => { drawSardBoulderPile(ctx, w * fx, pBot - 4, 0.72); });
    ctx.restore();
  }
  let _aeroLastMs = -1;
  window.renderLiveAerosmithOverlay = function(ctx){
    if(typeof state === "undefined" || !state || typeof canvas === "undefined") return;
    if(!((state.debugBgPart === 5 && state.debugBgStage === 4) || (typeof selectedArc !== "undefined" && selectedArc && selectedArc.id === 5 && state.wave >= 16 && state.wave <= 19))) return;
    const now = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    if(Math.abs(now - _aeroLastMs) < 0.001) return;
    const dt = _aeroLastMs > 0 ? Math.min(0.05, Math.max(0.0002, now - _aeroLastMs)) : 0.016; _aeroLastMs = now;
    const w = canvas.width, h = canvas.height, p = state.player, pBot = h - 220;
    for(let i = _aero.blasts.length - 1; i >= 0; i--){ _aero.blasts[i].t += dt; if(_aero.blasts[i].t >= _aero.blasts[i].maxT) _aero.blasts.splice(i, 1); }
    for(let i = _aero.tracers.length - 1; i >= 0; i--){
      const tr = _aero.tracers[i]; tr.x += tr.vx * dt; tr.y += tr.vy * dt; tr.life -= dt;
      const hb = (state.props || new Array()).find(pr => pr && pr.hp > 0 && pr.kind === "p5_sard_boulder" && Math.hypot(pr.x - tr.x, pr.y - tr.y) <= 44);
      if(hb){ hb.hitFlash = 0.08; _aero.tracers.splice(i, 1); continue; }
      if(p && Math.hypot(p.x - tr.x, p.y - tr.y) <= 24){ if(typeof hurtPlayer === "function") hurtPlayer(12, true); _aero.tracers.splice(i, 1); continue; }
      if(tr.life <= 0) _aero.tracers.splice(i, 1);
    }
    if(_aero.run){
      const rn = _aero.run; rn.t += dt; const ca = Math.cos(rn.ang), sa = Math.sin(rn.ang);
      if(rn.t < rn.warnT){ _aero.x += (rn.x - ca * 560 - _aero.x) * Math.min(1, dt * 6); _aero.y += (rn.y - sa * 560 - _aero.y) * Math.min(1, dt * 6); _aero.ang = rn.ang; }
      else {
        rn.prog += 1240 * dt; _aero.x = rn.x + ca * (-560 + rn.prog); _aero.y = rn.y + sa * (-560 + rn.prog); _aero.ang = rn.ang; rn.fireT -= dt;
        if(rn.fireT <= 0 && rn.prog < 1100){ rn.fireT = 0.038; new Array(-15, 15).forEach(off => { _aero.tracers.push({ x:_aero.x + ca*26 - sa*off, y:_aero.y + sa*26 + ca*off, vx:ca*1600, vy:sa*1600, ang:rn.ang, life:0.36, maxL:0.36 }); }); }
        if(!rn.bombed && rn.prog >= 560){ rn.bombed = true; _aero.blasts.push({ x:rn.x, y:rn.y, t:0, maxT:0.50 }); state.shake = Math.max(state.shake || 0, 14); const cov = (state.props || new Array()).some(pr => pr && pr.hp > 0 && pr.kind === "p5_sard_boulder" && Math.hypot(pr.x - rn.x, pr.y - rn.y) <= 66); if(!cov && p && Math.hypot(p.x - rn.x, p.y - rn.y) <= 62 && typeof hurtPlayer === "function") hurtPlayer(24, true); }
        if(rn.prog >= 1220) _aero.run = null;
      }
    } else {
      const ph = now * 0.72, rx = w * 0.36, ry = Math.max(95, (pBot - 110) * 0.42), cy0 = (pBot + 44) * 0.5;
      _aero.x = w * 0.5 + Math.sin(ph) * rx; _aero.y = cy0 + Math.sin(ph * 2) * ry; _aero.ang = Math.atan2(Math.cos(ph * 2) * (ry * 2), Math.cos(ph) * rx);
      _aero.strafeCd -= dt;
      if(_aero.strafeCd <= 0){ _aero.strafeCd = 4.2; _aero.run = { x:(p ? p.x : w*0.5), y:(p ? Math.max(90, Math.min(pBot - 55, p.y)) : cy0), ang:(Math.random() < 0.5 ? 0.16 : 2.98), t:0, warnT:1.25, prog:0, fireT:0, bombed:false }; }
    }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if(_aero.run && _aero.run.t < _aero.run.warnT){ const rn = _aero.run; ctx.save(); ctx.translate(rn.x, rn.y); ctx.rotate(rn.ang); ctx.fillStyle = "rgba(220,38,38,0.22)"; ctx.fillRect(-580, -34, 1160, 68); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.4; ctx.strokeRect(-580, -34, 1160, 68); ctx.restore(); }
    _aero.tracers.forEach(tr => { ctx.save(); ctx.translate(tr.x, tr.y); ctx.rotate(tr.ang); ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(10, 0); ctx.stroke(); ctx.restore(); });
    _aero.blasts.forEach(bl => { const k = bl.t / bl.maxT; ctx.fillStyle = "rgba(249,115,22," + (0.6 * (1 - k)) + ")"; ctx.beginPath(); ctx.arc(bl.x, bl.y, 18 + k * 60, 0, 6.283); ctx.fill(); });
    ctx.translate(_aero.x, _aero.y); ctx.scale(1.38, 1.38); ctx.rotate(_aero.ang);
    new Array(-1, 1).forEach(sd => { ctx.fillStyle = "#b91c1c"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(8, sd*6); ctx.lineTo(2, sd*19); ctx.lineTo(-10, sd*37); ctx.lineTo(-17, sd*35); ctx.lineTo(-6, sd*17); ctx.lineTo(-4, sd*6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(3, sd*8, 4.4, 0, 6.283); ctx.fill(); ctx.fillStyle = "#dc2626"; ctx.fillRect(-31, sd*9 - 2, 7, 4); });
    ctx.fillStyle = "#b91c1c"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(-1, 0, 23, 8.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#bae6fd"; ctx.strokeStyle = "#eab308"; ctx.beginPath(); ctx.ellipse(-1, 0, 8.5, 4.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    const pSpan = Math.sin(now * 48) * 15; ctx.strokeStyle = "#eab308"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(25, -pSpan); ctx.lineTo(25, pSpan); ctx.stroke();
    ctx.restore();
  };
  window.drawPart5Background = function(ctx, w, h, stage, t){ if(stage === 4) drawPart5SardiniaStage4(ctx, w, h); else drawPart5S123Bg(ctx, w, h, stage, t); };
  window.initPart5StageProps = function(stage){
    if(typeof state === "undefined" || !state || typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, midY = Math.round((256 + (h - 102)) * 0.5), gx = w * 0.5;
    state.props = new Array(); state.propDebris = new Array();
    const addP = o => state.props.push(Object.assign({ vx:0, vy:0, rot:0, hitFlash:0, isFixed:false }, o));
    if(stage === 4){
      const pTop = 44, pBot = h - 220, m4 = Math.round((pTop + pBot) * 0.5); _aero.run = null; _aero.tracers.length = 0;
      addP({ kind:"p5_sard_boulder", x:gx - 255, y:m4 - 38, r:38, hp:240, maxHp:240, mass:6.5, col:"#cbd5e1", mat:"stone" });
      addP({ kind:"p5_sard_boulder", x:gx + 245, y:m4 + 42, r:40, hp:250, maxHp:250, mass:6.8, col:"#94a3b8", mat:"stone" });
      addP({ kind:"p5_sard_boulder", x:w - 185, y:pBot - 68, r:36, hp:220, maxHp:220, mass:6.0, col:"#cbd5e1", mat:"stone" });
      addP({ kind:"p5_sard_ruin_pillar", x:155, y:m4 + 52, r:32, hp:260, maxHp:260, mass:7.5, col:"#e2e8f0", mat:"stone", isFixed:true });
      addP({ kind:"p5_frog_rock", x:gx + 28, y:pTop + 62, r:26, hp:160, maxHp:160, mass:3.2, col:"#22c55e", mat:"stone" });
      addP({ kind:"p5_sard_payphone", x:gx - 155, y:pTop + 56, r:28, hp:185, maxHp:185, mass:5.5, col:"#0284c7", mat:"metal", isFixed:true });
      addP({ kind:"p5_veh_taxi", x:w - 175, y:78, r:52, hp:235, maxHp:235, mass:5.6, col:"#f8fafc", mat:"metal", rot:2.65, isKineticVeh:true, kineticHits:0 });
      addP({ kind:"p5_sard_sign50", x:w - 315, y:122, r:20, hp:95, maxHp:95, mass:1.8, col:"#dc2626", mat:"metal" });
      addP({ kind:"p5_sard_guardrail", x:w * 0.62, y:62, r:34, hp:175, maxHp:175, mass:4.5, col:"#94a3b8", mat:"metal", rot:0.42 });
      addP({ kind:"p5_sard_anchor", x:265, y:pBot - 52, r:26, hp:210, maxHp:210, mass:6.0, col:"#78350f", mat:"metal", isFixed:true });
      addP({ kind:"p5_sard_shrub", x:gx - 85, y:pBot - 62, r:28, hp:85, maxHp:85, mass:1.6, col:"#4d7c0f", mat:"wood" });
      addP({ kind:"p5_sard_shrub", x:w - 295, y:m4 - 68, r:28, hp:85, maxHp:85, mass:1.6, col:"#65a30d", mat:"wood" });
    } else if(stage === 3){
      addP({ kind:"p5_veh_alfa", x:245, y:midY - 46, r:56, hp:260, maxHp:260, mass:6.2, col:"#dc2626", mat:"metal", isKineticVeh:true, kineticHits:0 });
      addP({ kind:"p5_veh_taxi", x:w - 265, y:midY + 46, r:52, hp:235, maxHp:235, mass:5.6, col:"#f8fafc", mat:"metal", rot:3.1416, isKineticVeh:true, kineticHits:0 });
      addP({ kind:"p5_brazier", x:gx - 180, y:302, r:26, hp:160, maxHp:160, mass:4.5, col:"#f97316", mat:"metal", isFixed:true });
      addP({ kind:"p5_brazier", x:gx + 180, y:h - 148, r:26, hp:160, maxHp:160, mass:4.5, col:"#f97316", mat:"metal", isFixed:true });
    } else if(stage === 2){
      addP({ kind:"p5_luggage", x:gx - 220, y:316, r:26, hp:110, maxHp:110, mass:2.2, col:"#92400e", mat:"wood" });
      addP({ kind:"p5_luggage", x:gx + 220, y:h - 156, r:26, hp:110, maxHp:110, mass:2.2, col:"#78350f", mat:"wood" });
    } else {
      addP({ kind:"p5_brazier", x:gx - 210, y:midY, r:26, hp:150, maxHp:150, mass:4.0, col:"#f59e0b", mat:"metal", isFixed:true });
      addP({ kind:"p5_brazier", x:gx + 210, y:midY, r:26, hp:150, maxHp:150, mass:4.0, col:"#f59e0b", mat:"metal", isFixed:true });
    }
  };
  window.drawPart5Prop = function(ctx, pr){
    if(typeof window.renderLiveAerosmithOverlay === "function") window.renderLiveAerosmithOverlay(ctx);
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, k = pr && pr.kind;
    if(!k || !k.startsWith("p5_")) return false;
    ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.75)";
    if(k === "p5_sard_boulder"){ drawSardBoulderPile(ctx, 0, 0, 0.90); }
    else if(k === "p5_sard_ruin_pillar"){ ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-28,-28,56,56,6); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(0,0,22,0,6.283); ctx.fill(); ctx.stroke(); }
    else if(k === "p5_frog_rock"){ const vb = Math.sin(t*42)*1.6; ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0,2,25,19,0,0,6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.ellipse(vb,-1,10,8,0,0,6.283); ctx.fill(); ctx.stroke(); }
    else if(k === "p5_sard_payphone"){ const rg = Math.sin(t*36)*1.4; ctx.fillStyle = "#0284c7"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-18+rg,-18,36,36,4); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#bae6fd"; ctx.fillRect(-12+rg,-12,24,24); }
    else if(k === "p5_sard_sign50"){ ctx.fillStyle = "#475569"; ctx.fillRect(-2,-4,4,16); ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.arc(0,-10,12,0,6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#090d16"; ctx.font = "900 8px monospace"; ctx.textAlign = "center"; ctx.fillText("50",0,-7); }
    else if(k === "p5_sard_guardrail"){ ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.8; ctx.fillRect(-38,-5,76,10); ctx.strokeRect(-38,-5,76,10); }
    else if(k === "p5_sard_anchor"){ ctx.strokeStyle = "#451a03"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(8,6,13,0.2,4.4); ctx.stroke(); ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.arc(-4,-3,13,0,6.283); ctx.fill(); ctx.stroke(); }
    else if(k === "p5_sard_shrub"){ ctx.fillStyle = "#365314"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(-10,-4,16,0,6.283); ctx.arc(11,3,15,0,6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#65a30d"; ctx.beginPath(); ctx.arc(-5,-5,11,0,6.283); ctx.fill(); }
    else if(k === "p5_brazier"){ ctx.fillStyle = "#334155"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0,0,22,0,6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(0,0,13 + Math.sin(t*14)*2,0,6.283); ctx.fill(); }
    else if(k === "p5_luggage"){ ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-22,-15,44,30,5); ctx.fill(); ctx.stroke(); }
    else { ctx.fillStyle = pr.col || "#dc2626"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-48,-24,96,48,10); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#1e293b"; ctx.fillRect(-18,-19,38,38); }
    ctx.restore(); return true;
  };
  window.applyPart5StageCollision = function(ent, stage){
    if(!ent || typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, pd = (ent.r || 16) + 2, topB = (stage === 4 ? 44 : 258), botB = (stage === 4 ? (h - 220) : (h - 104));
    if(ent.x - pd < 26) ent.x = 26 + pd; if(ent.x + pd > w - 26) ent.x = w - 26 - pd;
    if(ent.y - pd < topB) ent.y = topB + pd; if(ent.y + pd > botB) ent.y = botB - pd;
  };
  const _p5Projs = new Array();
  window.firePart5SniperProjectile = function(en){
    if(!en || typeof state === "undefined" || !state.player) return;
    const p = state.player, a = Math.atan2(p.y - en.y, p.x - en.x);
    const kind = en.faction === "p5_metallica_colony" ? "scalpel" : (en.faction === "p5_lagoon_sniper" ? "carbine" : (en.faction === "p5_aisle_silencer" ? "silenced" : "pistol"));
    const spd = kind === "carbine" ? 860 : (kind === "scalpel" ? 720 : 650);
    if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX(kind === "scalpel" ? "hit_light" : "beam"); }catch(e){} }
    const offs = kind === "scalpel" ? new Array(-0.14, 0.14) : new Array(0);
    offs.forEach(o => { _p5Projs.push({ x:en.x + Math.cos(a)*26, y:en.y + Math.sin(a)*26, vx:Math.cos(a+o)*spd, vy:Math.sin(a+o)*spd, ang:a+o, dmg:en.dmg || 26, kind:kind, life:2.2 }); });
  };
  window.drawPart5Projectiles = function(ctx){
    for(let i = _p5Projs.length - 1; i >= 0; i--){
      const b = _p5Projs[i]; ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.ang);
      if(b.kind === "scalpel"){ ctx.rotate((performance.now()*0.018)%6.283); ctx.fillStyle = "#94a3b8"; ctx.fillRect(-10,-1.5,11,3); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(1,-2.2); ctx.lineTo(13,0); ctx.lineTo(1,2.2); ctx.closePath(); ctx.fill(); }
      else { ctx.fillStyle = b.kind === "carbine" ? "#fde047" : "#38bdf8"; ctx.beginPath(); ctx.ellipse(0, 0, b.kind === "carbine" ? 13 : 9, 2.8, 0, 0, 6.283); ctx.fill(); }
      ctx.restore();
    }
  };
  window.stepPart5Enemies = function(dt){
    if(typeof state === "undefined" || !state || !state.player) return;
    const p = state.player;
    for(let i = _p5Projs.length - 1; i >= 0; i--){
      const b = _p5Projs[i]; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if(Math.hypot(p.x - b.x, p.y - b.y) <= 22){ if(typeof hurtPlayer === "function") hurtPlayer(b.dmg, true); b.life = 0; }
      if(b.life <= 0) _p5Projs.splice(i, 1);
    }
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.hp <= 0 || !en.faction || !en.faction.startsWith("p5_")) return;
      const spd = Math.hypot(en.vx || 0, en.vy || 0);
      en._p5Walk = (en._p5Walk || 0) + dt * (spd > 8 ? 9.5 : 2.2);
      const cd = en.attackCd != null ? en.attackCd : 1;
      if(en._p5PrevCd != null && cd > en._p5PrevCd + 0.30) en._p5Strike = 0.30;
      en._p5PrevCd = cd; if((en._p5Strike || 0) > 0) en._p5Strike = Math.max(0, en._p5Strike - dt);
    });
  };
  function drawMetallicaBean(ctx, bx, by, sc, t, ph){
    ctx.save(); ctx.translate(bx, by); ctx.scale(sc, sc); ctx.rotate(Math.sin(t * 5.5 + ph) * 0.10);
    new Array(-1, 1).forEach(sd => { ctx.strokeStyle = "#090d16"; ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(0, sd*9); ctx.lineTo(7, sd*15); ctx.stroke(); ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.8; ctx.stroke(); });
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(0, 0, 11, 9.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-6, -6); ctx.lineTo(6, -1.5); ctx.stroke();
    ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(5, -4, 2.2, 0, 6.283); ctx.arc(5, 4, 2.2, 0, 6.283); ctx.ellipse(0, 0, 3.8, 2.4, 0, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  window.drawPart5EnemyModel = function(ctx, en){
    if(typeof window.renderLiveAerosmithOverlay === "function") window.renderLiveAerosmithOverlay(ctx);
    const fac = en && en.faction; if(!fac || !fac.startsWith("p5_")) return false;
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, wp = en._p5Walk != null ? en._p5Walk : (t * 5), isIdx = (en.x === undefined);
    const strk = isIdx ? 0.6 : ((en._p5Strike || 0) > 0 ? Math.sin(((en._p5Strike || 0) / 0.30) * 3.1416) : 0);
    ctx.save();
    if(fac === "p5_metallica_colony" || fac === "p5_razor_skitter"){
      ctx.fillStyle = "#991b1b"; ctx.beginPath(); ctx.ellipse(0, 0, 21, 23, 0, 0, 6.283); ctx.fill();
      drawMetallicaBean(ctx, -6, -9, 0.80, t, 1.2); drawMetallicaBean(ctx, -4, 10, 0.76, t, 2.6); drawMetallicaBean(ctx, 5, 0, 1.02, t, 0);
    } else if(fac === "p5_metallica_golem"){
      ctx.fillStyle = "#991b1b"; ctx.beginPath(); ctx.ellipse(-2, 0, 25, 27, 0, 0, 6.283); ctx.fill();
      drawP5Limb(ctx, 0, -22, 11, -21, 19, -13, "#94a3b8", "#334155", "#e2e8f0", 10.6, 9.4);
      drawP5Limb(ctx, 0, 22, 11, 21, 21 + strk*8, 12 - strk*10, "#94a3b8", "#334155", "#e2e8f0", 11.2, 9.8);
      ctx.fillStyle = "#64748b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-14,-23,28,46,11); ctx.fill(); ctx.stroke();
      drawMetallicaBean(ctx, 6, 0, 1.16, t, 0.7);
    } else if(fac === "p5_shadow_wisp" || fac === "p5_rime_shard"){
      ctx.fillStyle = fac === "p5_shadow_wisp" ? "#1e1b4b" : "#38bdf8"; ctx.beginPath(); ctx.arc(0, 0, 16, 0, 6.283); ctx.fill();
    } else {
      const isB = (fac === "p5_caporegime" || fac === "p5_railway_brute" || fac === "p5_cryo_brute"), sc = isB ? 1.16 : 1.0;
      const coats = { p5_switchblade:"#312e81", p5_gunman:"#4f46e5", p5_caporegime:"#b45309", p5_train_guard:"#065f46", p5_aged_husk:"#475569", p5_aisle_silencer:"#a89984", p5_railway_brute:"#881337", p5_canal_enforcer:"#1e293b", p5_lagoon_sniper:"#4a2719", p5_cryo_brute:"#334155", p5_sardinia_guard:"#1e1b4b" };
      const c = coats[fac] || "#312e81";
      drawP5Legs(ctx, wp, sc, "#18181b", strk * 0.7);
      drawP5Limb(ctx, 0, -18*sc, 10*sc, -17*sc, 16*sc, -11*sc, c, "#eab308", "#f1c27d", 8.2*sc, 7.2*sc);
      drawP5Limb(ctx, 0, 18*sc, 10*sc, 17*sc, (17 + strk*11)*sc, (11 - strk*6)*sc, c, "#eab308", "#f1c27d", 8.4*sc, 7.4*sc);
      drawP5Torso(ctx, sc, c, "#0f172a", "#eab308", "#f8fafc", "#dc2626", strk * 0.25);
      ctx.fillStyle = "#f1c27d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(5.5*sc, 0, 8.8*sc, 0, 6.283); ctx.fill(); ctx.stroke();
      if(typeof window.drawRandomJoJoNpcHair === "function") window.drawRandomJoJoNpcHair(ctx, en, { headX:5.5*sc, headR:8.8*sc });
    }
    ctx.restore(); return true;
  };
  /*P5_BOSS_SLOT*/
})();



