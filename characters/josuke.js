(function(){
const j4Fx = new Array(), j4Debris = new Array(), j4Links = new Map(), j4BloodTrack = new Map();
let j4Wall = null, j4Tower = null, j4Shots = new Array(), j4Shards = new Array(), j4Slabs = new Array(), j4HairCd = 0, _inJ4Hit = false, _inAutoShard = false;
window.isJosukePlayer = () => typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "josuke";
window.resetJosukeState = () => { j4Fx.length = 0; j4Debris.length = 0; j4Links.clear(); j4Wall = null; j4Tower = null; j4Links.clear(); j4BloodTrack.clear(); j4Shots.length = 0; j4Shards.length = 0; j4Slabs.length = 0; j4HairCd = 0; };
function spawnSparkles(x, y, cnt, col){
  for(let i = 0; i < cnt; i++){
    const a = Math.random()*6.283, sp = 80 + Math.random()*160;
    j4Debris.push({ kind: "spark", x, y, vx: Math.cos(a)*sp, vy: Math.sin(a)*sp, r: 4.5 + Math.random()*3, rot: a, vr: 6, life: 0.36, maxLife: 0.36, col: col || (i % 2 === 0 ? "#f472b6" : "#38bdf8") });
  }
}
function triggerLinkEcho(srcEn, dmg){
  if(_inJ4Hit || j4Links.size <= 1 || !srcEn || dmg <= 0) return;
  const share = Math.max(4, Math.round(dmg * (state.stats?.jos4Heart ? 1.0 : 0.8)));
  _inJ4Hit = true;
  try {
    j4Links.forEach((t, oth) => {
      if(!oth || oth === srcEn || oth.hp <= 0) return;
      const a = Math.atan2(oth.y - srcEn.y, oth.x - srcEn.x);
      if(typeof damageEnemy === "function") damageEnemy(oth, share, false, 60, a); else oth.hp -= share;
      j4Fx.push({ type: "tether", x1: srcEn.x, y1: srcEn.y, x2: oth.x, y2: oth.y, life: 0.28, maxLife: 0.28 });
      j4Fx.push({ type: "fist", x: oth.x - Math.cos(a)*24, y: oth.y - Math.sin(a)*24, ang: a, life: 0.24, maxLife: 0.24 });
      spawnSparkles(oth.x, oth.y, 4);
    });
  } finally { _inJ4Hit = false; }
}
function getStageFloorStyle(){
  const rawWave = (typeof state !== "undefined" && state ? state.wave : 1) || 1;
  const part = (typeof state !== "undefined" && state && state.debugBgPart) ? state.debugBgPart : ((typeof state !== "undefined" && state && state.isMarathon) ? (rawWave > 40 ? 3 : rawWave > 20 ? 2 : 1) : ((typeof state !== "undefined" && state && (state.part || state.arc)) || 1));
  const stg = (typeof state !== "undefined" && state && state.debugBgStage) ? state.debugBgStage : (rawWave >= 20 ? 5 : rawWave >= 16 ? 4 : rawWave >= 11 ? 3 : rawWave >= 6 ? 2 : 1);
  if(part === 1) return stg >= 4 ? { fill: "#334155", trim: "#94a3b8", seam: "#0f172a", name: "CASTLE STONE" } : { fill: "#57534e", trim: "#d6d3d1", seam: "#292524", name: "MANSION STONE" };
  if(part === 2) return stg >= 4 ? { fill: "#bae6fd", trim: "#ffffff", seam: "#0284c7", name: "ALPINE ICE" } : { fill: "#d6d3d1", trim: "#f59e0b", seam: "#78716c", name: "ROMAN MARBLE" };
  if(part === 3) return stg === 5 ? { fill: "#7f1d1d", trim: "#facc15", seam: "#450a0a", name: "DIO CARPET" } : { fill: "#d97706", trim: "#fef08a", seam: "#78350f", name: "CAIRO SANDSTONE" };
  if(stg === 2) return { fill: "#a16207", trim: "#fef08a", seam: "#422006", name: "NIJIMURA TATAMI" };
  if(stg === 3) return { fill: "#334155", trim: "#facc15", seam: "#0f172a", name: "PORT STEEL" };
  if(stg === 4) return { fill: "#4c1d95", trim: "#f0abfc", seam: "#1e1b4b", name: "GHOST ALLEY" };
  return { fill: "#64748b", trim: "#facc15", seam: "#1e293b", name: "MORIOH TILE" };
}
function captureFloorPatch(wx, wy, ang, halfW){
  if(typeof _bgCacheCvs === "undefined" || !_bgCacheCvs || !_bgCacheCvs.width) return null;
  const cvs = document.createElement("canvas"); cvs.width = 26; cvs.height = halfW * 2;
  const c = cvs.getContext("2d");
  c.translate(13, halfW); c.rotate(-ang); c.drawImage(_bgCacheCvs, -wx, -wy);
  return cvs;
}function drawHeartPath(ctx, r){
  ctx.beginPath(); ctx.moveTo(0, r * 0.85);
  ctx.bezierCurveTo(-r * 1.3, r * 0.1, -r * 1.1, -r * 0.9, 0, -r * 0.35);
  ctx.bezierCurveTo(r * 1.1, -r * 0.9, r * 1.3, r * 0.1, 0, r * 0.85); ctx.closePath();
}window.drawFighterAmmoHud = function(ctx, p, ammo, maxAmmo, col, hiCol){
  if(!p || maxAmmo <= 0) return;
  const w = maxAmmo * 10 + 10, x0 = p.x - w * 0.5, y0 = p.y + 26;
  ctx.save();
  ctx.fillStyle = "rgba(9,13,24,0.86)"; ctx.strokeStyle = hiCol || "#facc15"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(x0, y0, w, 16, 6); ctx.fill(); ctx.stroke();
  for(let i = 0; i < maxAmmo; i++){
    const bx = x0 + 7 + i * 10, loaded = i < ammo;
    ctx.fillStyle = loaded ? (col || "#38bdf8") : "rgba(51,65,85,0.45)";
    ctx.strokeStyle = loaded ? "#ffffff" : "#475569"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.roundRect(bx, y0 + 3, 6, 10, 2); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = "#f8fafc"; ctx.font = "900 10px sans-serif"; ctx.textAlign = "left";
  ctx.fillText(ammo + "/" + maxAmmo, x0 + w + 5, y0 + 12);
  ctx.restore();
};
window.getJosukeTowerOffset = function(){
  if(!isJosukePlayer() || !j4Tower) return null;
  const u = Math.min(1, (j4Tower.jumpT || 0) / 0.28);
  const lift = -54 * (1 - Math.pow(1 - u, 2)) - Math.sin(u * Math.PI) * 28;
  return { liftY: lift, scale: 1 + 0.14 * u };
};
window.drawJosukeTowerBase = function(ctx){
  if(!isJosukePlayer() || !j4Tower) return;
  const tw = j4Tower, st = tw.st || { fill: "#57534e", trim: "#d6d3d1", seam: "#1e293b" };
  const u = Math.min(1, (tw.jumpT || 0) / 0.24), topY = -54 * u;
  ctx.save(); ctx.translate(tw.x, tw.y);
  ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.beginPath(); ctx.ellipse(0, 14, 54, 24, 0, 0, 6.283); ctx.fill();
  const hpPct = Math.max(0, tw.hp / tw.maxHp);
  ctx.strokeStyle = "rgba(15,23,42,0.8)"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 10, 50, 0, 6.283); ctx.stroke();
  ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 10, 50, -1.57, -1.57 + hpPct * 6.283); ctx.stroke();
  ctx.fillStyle = st.seam || "#1e293b"; ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-38, 12); ctx.lineTo(-30, topY + 14); ctx.lineTo(30, topY + 14); ctx.lineTo(38, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = st.fill;
  ctx.beginPath(); ctx.moveTo(-33, 10); ctx.lineTo(-26, topY + 14); ctx.lineTo(26, topY + 14); ctx.lineTo(33, 10); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = st.seam || "#0f172a"; ctx.lineWidth = 1.8;
  for(let t = 0.25; t <= 0.75; t += 0.25){ const y = 12 + (topY + 2) * t, hw = 36 - 7 * t; ctx.beginPath(); ctx.moveTo(-hw, y); ctx.lineTo(hw, y); ctx.stroke(); }
  ctx.strokeStyle = "rgba(56,189,248,0.65)"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-32, 8); ctx.lineTo(25, topY + 14); ctx.moveTo(32, 8); ctx.lineTo(-25, topY + 14); ctx.stroke();
  ctx.fillStyle = st.fill; ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.roundRect(-38, topY - 22, 76, 44, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "rgba(15,23,42,0.35)";
  ctx.beginPath(); ctx.roundRect(-30, topY - 15, 60, 30, 7); ctx.fill();
  ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.stroke();
  new Array(new Array(-36, -20), new Array(28, -20), new Array(-36, 12), new Array(28, 12)).forEach(c => {
    ctx.fillStyle = st.trim || "#facc15"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(c[0], topY + c[1], 8, 8, 2); ctx.fill(); ctx.stroke();
  });
  ctx.restore();
};
function collapseSniperTower(){
  if(!j4Tower) return;
  const tw = j4Tower; j4Tower = null;
  if(state.player) state.player.invuln = Math.max(state.player.invuln || 0, 0.45);
  j4Fx.push({ type: "diamond", x: tw.x, y: tw.y, r: 145, life: 0.42, maxLife: 0.42, col: "#f472b6" });
  for(let k = 0; k < 12; k++){
    const sa = (k / 12) * 6.283, sp = 680;
    j4Slabs.push({ x: tw.x + Math.cos(sa)*18, y: tw.y + Math.sin(sa)*18, vx: Math.cos(sa)*sp, vy: Math.sin(sa)*sp, ang: sa, rot: sa, life: 0.55, dmg: tw.dmg, st: tw.st, hitSet: new Set() });
  }
  state.shake = Math.max(state.shake || 0, 16);
  if(typeof addFloater === "function") addFloater(tw.x, tw.y - 36, "WATCHTOWER COLLAPSE!!", "#f472b6");
  if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
}
function fireRailgunBearing(p, ang){
  if(!j4Tower || j4Tower.ammo <= 0 || j4Tower.fireCd > 0) return false;
  const s = state.stats || {};
  j4Tower.ammo--; j4Tower.fireCd = 0.34;
  const dmg = Math.round((54 + (s.jos4XRank || 0) * 18) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * 1.65);
  const syOff = -54, ex = p.x + Math.cos(ang) * 1400, ey = p.y + syOff + Math.sin(ang) * 1400;
  j4Fx.push({ type: "railbeam", x1: p.x + Math.cos(ang)*26, y1: p.y + syOff + Math.sin(ang)*26, x2: ex, y2: ey, life: 0.34, maxLife: 0.34 });
  for(let m = 1; m <= 5; m++) j4Fx.push({ type: "mach", x: p.x + Math.cos(ang)*(m*75), y: p.y + Math.sin(ang)*(m*75), ang, r: 34, life: 0.24, maxLife: 0.24 });
  const dx = Math.cos(ang), dy = Math.sin(ang);
  (state.enemies || new Array()).forEach(en => {
    if(!en || en.hp <= 0) return;
    const vx = en.x - p.x, vy = en.y - p.y, along = vx * dx + vy * dy;
    if(along > 0 && along <= 1400 && Math.abs(-vx * dy + vy * dx) <= (en.r || 16) + 22){
      if(typeof damageEnemy === "function") damageEnemy(en, dmg, true, 420, ang); else en.hp -= dmg;
      if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.55);
      if(j4Links.has(en)) triggerLinkEcho(en, dmg);
      j4Fx.push({ type: "diamond", x: en.x, y: en.y, r: 58, life: 0.28, maxLife: 0.28, col: "#38bdf8" });
      spawnSparkles(en.x, en.y, 8, "#38bdf8");
    }
  });
  state.shake = Math.max(state.shake || 0, 14);
  if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
  if(j4Tower.ammo <= 0) collapseSniperTower();
  return true;
}
window.tryJosukeSniperM1 = function(p){
  if(!isJosukePlayer() || !j4Tower || !p) return false;
  fireRailgunBearing(p, p.angle);
  return true;
};function shatterAsphaltWall(blastAng){
  if(!j4Wall) return;
  const w = j4Wall, ang = typeof blastAng === "number" ? blastAng : w.ang;
  j4Wall = null;
  j4Fx.push({ type: "diamond", x: w.x, y: w.y, r: 115, life: 0.36, maxLife: 0.36, col: "#38bdf8" });
  for(let k = 0; k < 7; k++){
    const sa = ang + (k - 3) * 0.17, sp = 740 + (k % 2) * 90;
    j4Slabs.push({ x: w.x + Math.cos(sa)*14, y: w.y + Math.sin(sa)*14, vx: Math.cos(sa)*sp, vy: Math.sin(sa)*sp, ang: sa, rot: sa, life: 0.52, dmg: w.dmg, st: w.st, hitSet: new Set() });
  }
  state.shake = Math.max(state.shake || 0, 14);
  if(typeof addFloater === "function") addFloater(w.x, w.y - 30, (w.st?.name || "FLOOR") + " SHRAPNEL!!", "#38bdf8");
  if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
}function checkJosukeProps(cx, cy, rad, ang){
  if(!state.props || !state.player) return;
  const p = state.player, s = state.stats || {};
  state.props.forEach(pr => {
    if(!pr || Math.hypot(pr.x - cx, pr.y - cy) > rad + (pr.r || 24)) return;
    if(!pr.destroyed && pr.hp > 0){
      pr.hp = 0; pr.destroyed = true;
      if(typeof shatterProp === "function") shatterProp(pr);
      const sd = Math.round(28 * (s.dmgMult || 1));
      const foes = (state.enemies || new Array()).filter(e => e && e.hp > 0 && Math.hypot(e.x - pr.x, e.y - pr.y) <= 380);
      for(let k = 0; k < 4; k++){
        const a = ang + (k - 1.5) * 0.35;
        j4Shards.push({ x: pr.x, y: pr.y, vx: Math.cos(a)*560, vy: Math.sin(a)*560, ang: a, t: 0, dmg: sd, tgt: foes.length ? foes[k % foes.length] : null, trail: new Array() });
      }
      j4Fx.push({ type: "diamond", x: pr.x, y: pr.y, r: 58, life: 0.3, maxLife: 0.3, col: "#38bdf8" });
      spawnSparkles(pr.x, pr.y, 8, "#38bdf8");
      if(typeof addFloater === "function") addFloater(pr.x, pr.y - 26, "PROP SHATTER VOLLEY!", "#38bdf8");
    } else if(pr.destroyed && (pr._j4RestoreCd || 0) <= 0){
      pr.destroyed = false; pr.hp = pr.maxHp || 60; pr._j4RestoreCd = 8.0;
      p.hp = Math.min(p.maxHp, p.hp + 12);
      const rd = Math.round(46 * (s.dmgMult || 1));
      (state.enemies || new Array()).forEach(en => {
        if(en && en.hp > 0 && Math.hypot(en.x - pr.x, en.y - pr.y) <= 135){
          if(typeof damageEnemy === "function") damageEnemy(en, rd, true, 320, Math.atan2(en.y - pr.y, en.x - pr.x)); else en.hp -= rd;
          if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.85);
        }
      });
      j4Fx.push({ type: "diamond", x: pr.x, y: pr.y, r: 125, life: 0.38, maxLife: 0.38, col: "#f472b6" });
      spawnSparkles(pr.x, pr.y, 12, "#f472b6");
      if(typeof addFloater === "function") addFloater(pr.x, pr.y - 28, "PROP RESTORED! (+12 HP)", "#f472b6");
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
    }
  });
}function fireBloodNetworkShards(p){
  if(!state.stats?.jos4Heart || !p) return;
  const sd = Math.max(5, Math.round(14 * (state.stats?.dmgMult || 1)));
  const targets = new Set();
  j4BloodTrack.forEach((bt, trk) => { if(trk && trk.hp > 0 && Math.hypot(trk.x - p.x, trk.y - p.y) <= 480) targets.add(trk); });

  if(targets.size === 0) return;
  j4Fx.push({ type: "diamond", x: p.x, y: p.y, r: 44, life: 0.22, maxLife: 0.22, col: "#fb7185" });
  targets.forEach(trk => {
    const a = Math.atan2(trk.y - p.y, trk.x - p.x) + (Math.random() - 0.5) * 0.7;
    j4Shards.push({ x: p.x + Math.cos(a)*16, y: p.y + Math.sin(a)*16, vx: Math.cos(a)*540, vy: Math.sin(a)*540, ang: a, t: 0.08, dmg: sd, tgt: trk, trail: new Array() });
    j4Fx.push({ type: "tether", x1: p.x, y1: p.y, x2: trk.x, y2: trk.y, life: 0.18, maxLife: 0.18 });
  });
}
window.onJosukeM1Swing = function(p, step, range){ checkJosukeProps(p.x + Math.cos(p.angle)*(range*0.65), p.y + Math.sin(p.angle)*(range*0.65), range*0.65, p.angle); if(j4Wall && Math.hypot(j4Wall.x - p.x, j4Wall.y - p.y) <= range + j4Wall.halfW) shatterAsphaltWall(p.angle); fireBloodNetworkShards(p);
  if(!isJosukePlayer() || !p) return;
  j4Fx.push({ type: "cd_m1", x: p.x, y: p.y, ang: p.angle, step, r: range, life: 0.24, maxLife: 0.24 });
  spawnSparkles(p.x + Math.cos(p.angle)*(range*0.65), p.y + Math.sin(p.angle)*(range*0.65), step === 3 ? 8 : 3);
};
window.onJosukeEnemyHit = function(en, step, baseDmg, isM1){
  if(_inJ4Hit || !isJosukePlayer() || !en || en.hp <= 0) return;
  const p = state.player;
  if(j4Links.has(en)) triggerLinkEcho(en, baseDmg); if(!_inAutoShard && state.stats?.jos4Heart && j4BloodTrack.size > 0){ const sd = Math.max(4, Math.round(12 * (state.stats?.dmgMult || 1))); j4BloodTrack.forEach((bt, trk) => { if(trk && trk.hp > 0) j4Shards.push({ x: p.x, y: p.y, vx: (Math.random()-0.5)*420, vy: (Math.random()-0.5)*420, ang: Math.atan2(trk.y - p.y, trk.x - p.x), t: 0.14, dmg: sd, tgt: trk, trail: new Array() }); }); }
  if(isM1 && step === 3 && p){
    const bonus = Math.max(6, Math.round(baseDmg * 0.4));
    _inJ4Hit = true;
    try { if(typeof damageEnemy === "function") damageEnemy(en, bonus, true, 300, p.angle); else en.hp -= bonus; } finally { _inJ4Hit = false; }
    if(p.hp < p.maxHp){ p.hp = Math.min(p.maxHp, p.hp + 6); if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "+6 HP RESTORED", "#38bdf8"); }
    j4Fx.push({ type: "diamond", x: en.x, y: en.y, r: 62, life: 0.34, maxLife: 0.34, col: "#f472b6" });
    spawnSparkles(en.x, en.y, 8);
  }
};
window.handleJosukeSkill = function(key, sk, ang){
  if(!isJosukePlayer() || !state.player || key === "Z") return false;
  const p = state.player, s = state.stats || {};
  if(key !== "R"){
    if(p.cds && (p.cds[key] || 0) > 0) return true;
    const stamCost = sk.stam || 22;
    if(!state.debugInfCd && (p.stam || 0) < stamCost){
      if(typeof addFloater === "function") addFloater(p.x, p.y - 28, "NEED " + stamCost + " STAMINA!", "#ef4444");
      return true;
    }
    if(!state.debugInfCd){
      p.stam = Math.max(0, (p.stam || 0) - stamCost);
      const cdrMult = Math.max(0.25, (1 - (s.cdr || 0)) * (s.cdrMult || 1));
      const xCut = (key === "X" && s.jos4XRank) ? s.jos4XRank * 1.0 : 0; if(p.cds) p.cds[key] = Math.max(1.5, ((sk.cd || 6) - xCut) * cdrMult);
    }
  }
  if(key === "X" && j4Tower){ fireRailgunBearing(p, ang); return true; } if(key === "X"){ const xr = s.jos4XRank || 0; const dmg = Math.round((sk.dmg || 54) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (1 + xr * 0.35)); const spd = 960 * (1 + xr * 0.25); j4Shots.push({ x: p.x + Math.cos(ang)*22, y: p.y + Math.sin(ang)*22, vx: Math.cos(ang)*spd, vy: Math.sin(ang)*spd, ang, life: 0.56, dmg, hitSet: new Set() });
    j4Fx.push({ type: "mach", x: p.x + Math.cos(ang)*28, y: p.y + Math.sin(ang)*28, ang, r: 28, life: 0.22, maxLife: 0.22 });
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash");
    return true;
  }
  if(key === "C" && j4Tower){ collapseSniperTower(); return true; } if(key === "C" && j4Wall){ shatterAsphaltWall(ang); return true; } if(key === "C"){ const cr = s.jos4CRank || 0, st = getStageFloorStyle(); const dmg = Math.round((sk.dmg || 58) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (1 + cr * 0.35)); if(s.jos4Sniper){ j4Tower = { x: p.x, y: p.y, jumpT: 0, hp: Math.round(260 * (1 + cr * 0.3)), maxHp: Math.round(260 * (1 + cr * 0.3)), life: 7.0 + cr * 0.8, ammo: 6, maxAmmo: 6, fireCd: 0, dmg, st }; j4Fx.push({ type: "diamond", x: p.x, y: p.y, r: 95, life: 0.36, maxLife: 0.36, col: "#38bdf8" }); spawnSparkles(p.x, p.y, 12); state.shake = Math.max(state.shake || 0, 14); if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "SNIPER TOWER! AIM & FIRE (6 ROUNDS)", "#38bdf8"); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop"); return true; } const hw = Math.round(75 * (1 + cr * 0.3)); const wx = Math.max(64, Math.min((canvas.clientWidth || 1280) - 64, p.x + Math.cos(ang)*66)); const wy = Math.max(122, Math.min((canvas.clientHeight || 720) - 118, p.y + Math.sin(ang)*66)); const tex = captureFloorPatch(wx, wy, ang, hw); j4Wall = { x: wx, y: wy, ang, halfW: hw, hp: Math.round(140 * (1 + cr * 0.3)), life: 5.0, dmg, st, tex };
    j4Fx.push({ type: "diamond", x: wx, y: wy, r: 72, life: 0.32, maxLife: 0.32, col: "#f472b6" });
    checkJosukeProps(wx, wy, 85, ang); spawnSparkles(wx, wy, 8); state.shake = Math.max(state.shake || 0, 10);
    if(typeof addFloater === "function") addFloater(wx, wy - 30, st.name + " WALL! HIT TO BLAST", "#38bdf8");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("block");
    return true;
  }
  if(key === "V"){
    const dmg = Math.round((sk.dmg || 24) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
    const foes = (state.enemies || new Array()).filter(e => e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= 380).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y));
    const vr = s.jos4VRank || 0, cnt = 3 + vr * 2; for(let k = 0; k < cnt; k++){
      const spread = ang + (k - 1) * 0.45;
      const tgt = foes.length > 0 ? foes[k % foes.length] : null;
      j4Shards.push({ x: p.x + Math.cos(spread)*20, y: p.y + Math.sin(spread)*20, vx: Math.cos(spread)*520, vy: Math.sin(spread)*520, ang: spread, t: 0, dmg, tgt, trail: new Array() });
    }
    if(typeof addFloater === "function") addFloater(p.x, p.y - 28, "HOMING GLASS VOLLEY!", "#f472b6");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash");
    return true;
  }
  if(key === "R"){
    const stamCost = sk.stam || 45;
    if(!state.debugInfCd && (p.stam || 0) < stamCost){
      if(typeof addFloater === "function") addFloater(p.x, p.y - 28, "NEED " + stamCost + " STAMINA!", "#ef4444");
      return true;
    }
    if(!state.debugInfCd){ p.stam = Math.max(0, (p.stam || 0) - stamCost); p.ult = 0; }
    p.hp = Math.min(p.maxHp, p.hp + 35);
    const initDmg = Math.round((sk.dmg || 65) * (s.dmgMult || 1) * (s.ultDmgMult || 1));
    let linked = 0;
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.hp <= 0) return;
      if(Math.hypot(en.x - p.x, en.y - p.y) <= (s.jos4Heart ? 950 : 290)){
        j4Links.set(en, 5.0 + (s.jos4Heart ? 2.5 : 0)); linked++;
        if(typeof damageEnemy === "function") damageEnemy(en, initDmg, true, 160, Math.atan2(en.y - p.y, en.x - p.x)); else en.hp -= initDmg;
        if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.8);
      }
    });
    j4Fx.push({ type: "diamond", x: p.x, y: p.y, r: 280, life: 0.45, maxLife: 0.45, col: "#f472b6" });
    j4Fx.push({ type: "diamond", x: p.x, y: p.y, r: 190, life: 0.38, maxLife: 0.38, col: "#38bdf8" });
    spawnSparkles(p.x, p.y, 16); state.shake = Math.max(state.shake || 0, 16);
    if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "RESTORATION SURGE (+35 HP / " + linked + " LINKED)!", "#f472b6");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
    return true;
  }
  return false;
};
window.stepJosuke = function(dt){
  if(!isJosukePlayer()) return;
  const p = state.player;
  if(j4HairCd > 0) j4HairCd -= dt; if(state.props) state.props.forEach(pr => { if(pr && pr._j4RestoreCd > 0) pr._j4RestoreCd -= dt; }); if(p && p.barrageTimer > 0){ checkJosukeProps(p.x + Math.cos(p.angle)*65, p.y + Math.sin(p.angle)*65, 70, p.angle); if(Math.random() < 0.14) fireBloodNetworkShards(p); } if(p && p.barrageTimer > 0 && Math.random() < 0.7){ const ba = p.angle + (Math.random()-0.5)*0.95; j4Fx.push({ type: "fist", x: p.x + Math.cos(ba)*22, y: p.y + Math.sin(ba)*22, ang: ba, life: 0.16, maxLife: 0.16 }); if(Math.random() < 0.45) spawnSparkles(p.x + Math.cos(ba)*72, p.y + Math.sin(ba)*72, 1); }
  if(j4Wall && p && p.barrageTimer > 0 && Math.hypot(j4Wall.x - p.x, j4Wall.y - p.y) <= 135 + j4Wall.halfW) shatterAsphaltWall(p.angle);
  if(j4Tower && state.player){
    const p = state.player, st = j4Tower.st || { fill: "#57534e", trim: "#d6d3d1" };
    ctx.save(); ctx.translate(j4Tower.x, j4Tower.y);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(0, 18, 42, 22, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = st.fill; ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(-34, -22, 68, 44, 8); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.roundRect(-26, -15, 52, 30, 6); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.strokeStyle = "rgba(56,189,248,0.42)"; ctx.lineWidth = 2; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.moveTo(p.x + Math.cos(p.angle)*24, p.y + Math.sin(p.angle)*24); ctx.lineTo(p.x + Math.cos(p.angle)*900, p.y + Math.sin(p.angle)*900); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();
drawFighterAmmoHud(ctx, p, j4Tower.ammo, j4Tower.maxAmmo, "#38bdf8", "#facc15");
}
if(j4Wall){
    j4Wall.life -= dt;
    const ca = Math.cos(j4Wall.ang), sa = Math.sin(j4Wall.ang), nx = -sa, ny = ca;
    const clampToWall = (ent, rad, isEn) => {
      const dx = ent.x - j4Wall.x, dy = ent.y - j4Wall.y;
      const along = dx * nx + dy * ny, perp = dx * ca + dy * sa;
      const maxAlong = j4Wall.halfW + rad, minPerp = 14 + rad;
      if(Math.abs(along) <= maxAlong && Math.abs(perp) < minPerp){
        const sign = perp >= 0 ? 1 : -1, push = (minPerp - Math.abs(perp)) * sign;
        ent.x += ca * push; ent.y += sa * push;
        if(isEn){
          const vn = (ent.kbVx || 0) * ca + (ent.kbVy || 0) * sa;
          if(vn * sign < 0){ ent.kbVx -= ca * vn; ent.kbVy -= sa * vn; }
          j4Wall.hp -= 16 * dt;
        }
      }
    };
    if(p && p.hp > 0) clampToWall(p, p.r || 15, false);
    (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0) clampToWall(en, en.r || 16, true); });
    (state.projectiles || new Array()).forEach(pr => {
      if(!pr || pr.dead) return;
      const dx = pr.x - j4Wall.x, dy = pr.y - j4Wall.y;
      if(Math.abs(dx * nx + dy * ny) <= j4Wall.halfW + 12 && Math.abs(dx * ca + dy * sa) <= 22){
        if(pr.fromPlayer){ shatterAsphaltWall(Math.atan2(pr.vy || 0, pr.vx || 1)); return; }
        pr.dead = true; j4Wall.hp -= 20; spawnSparkles(pr.x, pr.y, 4, "#38bdf8");
      }
    });
    if(j4Wall && (j4Wall.hp <= 0 || j4Wall.life <= 0)) shatterAsphaltWall();
  }
  for(let i = j4Slabs.length - 1; i >= 0; i--){
    const sl = j4Slabs[i]; sl.life -= dt; sl.x += sl.vx * dt; sl.y += sl.vy * dt; sl.rot += 12 * dt;
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.hp <= 0 || sl.hitSet.has(en)) return;
      if(Math.hypot(en.x - sl.x, en.y - sl.y) <= (en.r || 16) + 18){
        sl.hitSet.add(en);
        if(typeof damageEnemy === "function") damageEnemy(en, sl.dmg, true, 360, sl.ang); else en.hp -= sl.dmg;
        if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.85);
        if(j4Links.has(en)) triggerLinkEcho(en, sl.dmg);
        spawnSparkles(en.x, en.y, 4, "#38bdf8");
      }
    });
    if(sl.life <= 0) j4Slabs.splice(i, 1);
  }
  if(p && p.hp > 0 && p.hp <= p.maxHp * 0.35 && j4HairCd <= 0){
    j4HairCd = 18.0; p.hp = Math.min(p.maxHp, p.hp + 15);
    j4Fx.push({ type: "diamond", x: p.x, y: p.y, r: 110, life: 0.4, maxLife: 0.4, col: "#f472b6" });
    spawnSparkles(p.x, p.y, 12);
    if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "DON'T INSULT MY HAIR!! (+15 HP)", "#f472b6");
  }
  for(const [en, t] of j4BloodTrack.entries()){ if(!en || en.hp <= 0 || t - dt <= 0) j4BloodTrack.delete(en); else j4BloodTrack.set(en, t - dt); } if(j4Tower && p){ j4Tower.life -= dt; j4Tower.jumpT = Math.min(0.28, (j4Tower.jumpT || 0) + dt); if(j4Tower.fireCd > 0) j4Tower.fireCd -= dt; p.x = j4Tower.x; p.y = j4Tower.y; p.invuln = Math.max(p.invuln || 0, 0.2); (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - j4Tower.x, en.y - j4Tower.y) <= 42 + (en.r || 16)){ j4Tower.hp -= 24 * dt; } }); if(j4Tower.hp <= 0 || j4Tower.life <= 0) collapseSniperTower(); } for(const [en, t] of j4Links.entries()){ if(!en || en.hp <= 0 || t - dt <= 0) j4Links.delete(en); else j4Links.set(en, t - dt); }
  for(let i = j4Shots.length - 1; i >= 0; i--){
    const b = j4Shots[i]; b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt;
    if(Math.random() < 0.65) j4Fx.push({ type: "mach", x: b.x, y: b.y, ang: b.ang, r: 15, life: 0.16, maxLife: 0.16 }); if(j4Wall && Math.hypot(b.x - j4Wall.x, b.y - j4Wall.y) <= j4Wall.halfW) shatterAsphaltWall(b.ang);
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.hp <= 0 || b.hitSet.has(en)) return;
      if(Math.hypot(en.x - b.x, en.y - b.y) <= (en.r || 16) + 14){
        b.hitSet.add(en);
        if(typeof damageEnemy === "function") damageEnemy(en, b.dmg, true, 340, b.ang); else en.hp -= b.dmg;
        if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.32);
        if(j4Links.has(en)) triggerLinkEcho(en, b.dmg); if(state.stats?.jos4Heart){ j4BloodTrack.set(en, 4.0); const nearFoes = (state.enemies || new Array()).filter(e => e && e.hp > 0 && Math.hypot(e.x - en.x, e.y - en.y) <= 380); for(let s3 = 0; s3 < 3; s3++){ const sa = b.ang + (s3 - 1)*0.65; const stgt = nearFoes.length ? nearFoes[s3 % nearFoes.length] : en; j4Shards.push({ x: en.x, y: en.y, vx: Math.cos(sa)*560, vy: Math.sin(sa)*560, ang: sa, t: 0, dmg: Math.round(b.dmg*0.35), tgt: stgt, trail: new Array() }); } }
        state.shake = Math.max(state.shake || 0, 12);
        j4Fx.push({ type: "mach", x: en.x + Math.cos(b.ang)*16, y: en.y + Math.sin(b.ang)*16, ang: b.ang, r: 44, life: 0.24, maxLife: 0.24 });
        j4Fx.push({ type: "diamond", x: en.x, y: en.y, r: 46, life: 0.24, maxLife: 0.24, col: "#38bdf8" });
        for(let sp = 0; sp < 8; sp++){
          const ea = b.ang + (Math.random() - 0.5) * 0.85, ev = 220 + Math.random() * 240;
          j4Debris.push({ kind: "spark", x: en.x, y: en.y, vx: Math.cos(ea)*ev, vy: Math.sin(ea)*ev, r: 5 + Math.random()*3, rot: ea, vr: 8, life: 0.32, maxLife: 0.32, col: sp % 2 === 0 ? "#ffffff" : "#38bdf8" });
        }
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      }
    });
    if(b.life <= 0) j4Shots.splice(i, 1);
  }
  for(let i = j4Shards.length - 1; i >= 0; i--){
    const sh = j4Shards[i]; sh.t += dt; sh.trail.push({ x: sh.x, y: sh.y }); if(sh.trail.length > 8) sh.trail.shift();
    if(sh.tgt && sh.tgt.hp > 0 && sh.t > 0.12){
      const ta = Math.atan2(sh.tgt.y - sh.y, sh.tgt.x - sh.x);
      const diff = Math.atan2(Math.sin(ta - sh.ang), Math.cos(ta - sh.ang));
      sh.ang += diff * Math.min(1, dt * 14);
      sh.vx = Math.cos(sh.ang) * 760; sh.vy = Math.sin(sh.ang) * 760;
    }
    sh.x += sh.vx * dt; sh.y += sh.vy * dt; if(j4Wall && Math.hypot(sh.x - j4Wall.x, sh.y - j4Wall.y) <= j4Wall.halfW) shatterAsphaltWall(sh.ang);
    let hit = false;
    (state.enemies || new Array()).forEach(en => {
      if(hit || !en || en.hp <= 0) return;
      if(Math.hypot(en.x - sh.x, en.y - sh.y) <= (en.r || 16) + 14){
        hit = true; en.blocking = false;
        _inAutoShard = true; try { if(typeof damageEnemy === "function") damageEnemy(en, sh.dmg, true, 160, sh.ang); else en.hp -= sh.dmg; } finally { _inAutoShard = false; }
        if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.85);
        if(j4Links.has(en)) triggerLinkEcho(en, sh.dmg); if(state.stats?.jos4Heart) j4BloodTrack.set(en, 4.0);
        j4Fx.push({ type: "diamond", x: en.x, y: en.y, r: 44, life: 0.26, maxLife: 0.26, col: "#f472b6" });
        spawnSparkles(en.x, en.y, 5);
      }
    });
    if(hit || sh.t >= 0.95) j4Shards.splice(i, 1);
  }
  for(let i = j4Debris.length - 1; i >= 0; i--){ const d = j4Debris[i]; d.life -= dt; d.x += d.vx*dt; d.y += d.vy*dt; d.rot += d.vr*dt; if(d.life <= 0) j4Debris.splice(i, 1); }
  for(let i = j4Fx.length - 1; i >= 0; i--){ j4Fx[i].life -= dt; if(j4Fx[i].life <= 0) j4Fx.splice(i, 1); }
};
window.drawJosukeVFX = function(ctx){
  if(!isJosukePlayer()) return;
  const now = performance.now() * 0.008;
  if(state.stats?.jos4Heart && state.player){
    const p = state.player;
    ctx.save();
    for(let k = 0; k < 3; k++){
      const a = now * 1.4 + k * 2.094, ox = p.x + Math.cos(a) * 24, oy = p.y + Math.sin(a) * 24;
      ctx.save(); ctx.translate(ox, oy); ctx.rotate(a);
      ctx.fillStyle = "#fb7185"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-4, -3.5); ctx.lineTo(-1.5, 0); ctx.lineTo(-4, 3.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    j4BloodTrack.forEach((bt, trk) => {
      if(!trk || trk.hp <= 0) return;
      const r = (trk.r || 16) + 12;
      ctx.strokeStyle = "rgba(251,113,133,0.4)"; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(trk.x, trk.y); ctx.stroke(); ctx.setLineDash([]);
      ctx.save(); ctx.translate(trk.x, trk.y); ctx.rotate(-now * 1.2);
      ctx.strokeStyle = "#fb7185"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.stroke();
      drawHeartPath(ctx, 7); ctx.fillStyle = "rgba(251,113,133,0.45)"; ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  }
  const bList = Array.from(j4Links.keys()).filter(e => e && e.hp > 0);
  if(bList.length > 1){
    ctx.save();
    for(let i = 0; i < bList.length; i++){
      const a = bList[i], b = bList[(i + 1) % bList.length];
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.save(); ctx.translate((a.x+b.x)*0.5, (a.y+b.y)*0.5); ctx.fillStyle = "#f472b6"; drawHeartPath(ctx, 7 + Math.sin(now*3)*1.5); ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }
  bList.forEach(en => {
    const r = (en.r || 16) + 15;
    ctx.save(); ctx.translate(en.x, en.y); ctx.rotate(now * 0.9);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(r, 0); ctx.lineTo(0, r); ctx.lineTo(-r, 0); ctx.closePath(); ctx.stroke();
    ctx.fillStyle = "#f472b6"; drawHeartPath(ctx, 6); ctx.fill();
    ctx.restore();
  });
  if(j4Tower && state.player){
    const p = state.player, st = j4Tower.st || { fill: "#57534e", trim: "#d6d3d1" };
    ctx.save(); ctx.translate(j4Tower.x, j4Tower.y);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(0, 18, 42, 22, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = st.fill; ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(-34, -22, 68, 44, 8); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.roundRect(-26, -15, 52, 30, 6); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.strokeStyle = "rgba(56,189,248,0.42)"; ctx.lineWidth = 2; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.moveTo(p.x + Math.cos(p.angle)*24, p.y + Math.sin(p.angle)*24); ctx.lineTo(p.x + Math.cos(p.angle)*900, p.y + Math.sin(p.angle)*900); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();
drawFighterAmmoHud(ctx, p, j4Tower.ammo, j4Tower.maxAmmo, "#38bdf8", "#facc15");
}
if(j4Wall){
    const st = j4Wall.st || { fill: "#57534e", trim: "#d6d3d1", seam: "#292524" };
    ctx.save(); ctx.translate(j4Wall.x, j4Wall.y); ctx.rotate(j4Wall.ang);
    ctx.fillStyle = "rgba(0,0,0,0.42)"; ctx.beginPath(); ctx.roundRect(-9, -j4Wall.halfW + 5, 26, j4Wall.halfW * 2, 4); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-13, -j4Wall.halfW, 26, j4Wall.halfW * 2, 4);
    if(j4Wall.tex){ ctx.save(); ctx.clip(); ctx.drawImage(j4Wall.tex, -13, -j4Wall.halfW); ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.fillRect(-13, -j4Wall.halfW, 6, j4Wall.halfW * 2); ctx.restore(); }
    else { ctx.fillStyle = st.fill; ctx.fill(); }
    ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-5, -j4Wall.halfW + 12); ctx.lineTo(7, -14); ctx.lineTo(-4, 14); ctx.lineTo(8, j4Wall.halfW - 12); ctx.stroke();
    ctx.restore();
  }
  j4Slabs.forEach(sl => {
    const st = sl.st || { fill: "#475569", trim: "#facc15" };
    ctx.save(); ctx.translate(sl.x, sl.y); ctx.rotate(sl.rot);
    ctx.fillStyle = st.fill; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-11, -8, 22, 16, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = st.trim; ctx.fillRect(-3, -7, 6, 14);
    ctx.restore();
  });
  j4Shots.forEach(b => {
    ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.ang);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(4, 0); ctx.stroke();
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.restore();
  });
  j4Shards.forEach(sh => {
    if(sh.trail.length > 1){
      ctx.save(); ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 3.5;
      ctx.beginPath(); sh.trail.forEach((pt, idx) => { if(idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); }); ctx.stroke(); ctx.restore();
    }
    if(sh.tgt && sh.tgt.hp > 0){
      ctx.save(); ctx.translate(sh.tgt.x, sh.tgt.y); ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2; drawHeartPath(ctx, (sh.tgt.r || 16) + 8); ctx.stroke(); ctx.restore();
    }
    ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(sh.ang);
    ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(-8, -7); ctx.lineTo(-3, 0); ctx.lineTo(-8, 7); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  });
  j4Debris.forEach(d => {
    const a = Math.max(0, d.life / d.maxLife);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(d.x, d.y); ctx.rotate(d.rot); ctx.fillStyle = d.col;
    if(d.kind === "spark"){
      const r = d.r * a; ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(r*0.35, -r*0.35); ctx.lineTo(r, 0); ctx.lineTo(r*0.35, r*0.35); ctx.lineTo(0, r); ctx.lineTo(-r*0.35, r*0.35); ctx.lineTo(-r, 0); ctx.lineTo(-r*0.35, -r*0.35); ctx.closePath(); ctx.fill();
    } else { ctx.fillRect(-d.r*0.5, -d.r*0.5, d.r, d.r); }
    ctx.restore();
  });
  j4Fx.forEach(fx => {
    const a = Math.max(0, fx.life / fx.maxLife), pr = 1 - a;
    ctx.save(); ctx.globalAlpha = a;
    if(fx.type === "cd_m1"){
      ctx.translate(fx.x, fx.y); ctx.rotate(fx.ang);
      const dir = fx.step === 2 ? -1 : 1, sweep = (-1.1 + pr * 2.2) * dir;
      if(fx.step < 3){
        ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 10 * a; ctx.beginPath(); ctx.arc(16, 0, fx.r * 0.72, -1.05, 1.05); ctx.stroke();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4.5 * a; ctx.beginPath(); ctx.arc(16, 0, fx.r * 0.64, -0.95, 0.95); ctx.stroke();
        const fxX = 16 + Math.cos(sweep) * (fx.r * 0.72), fxY = Math.sin(sweep) * (fx.r * 0.72);
        ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(fxX - 8, fxY - 7, 16, 14, 4); ctx.fill(); ctx.stroke();
      } else {
        const push = 20 + pr * (fx.r * 0.65);
        new Array(-13, 13).forEach(fy => { ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(push - 9, fy - 7, 18, 14, 4); ctx.fill(); ctx.stroke(); });
        ctx.save(); ctx.translate(push + 22, 0); ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; drawHeartPath(ctx, 18 * a); ctx.fill(); ctx.stroke(); ctx.restore();
      }
    } else if(fx.type === "diamond"){
      const r = fx.r * (1.15 - a * 0.35); ctx.strokeStyle = fx.col; ctx.lineWidth = 4 * a;
      ctx.beginPath(); ctx.moveTo(fx.x, fx.y - r); ctx.lineTo(fx.x + r, fx.y); ctx.lineTo(fx.x, fx.y + r); ctx.lineTo(fx.x - r, fx.y); ctx.closePath(); ctx.stroke();
      ctx.save(); ctx.translate(fx.x, fx.y); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5 * a; drawHeartPath(ctx, r * 0.55); ctx.stroke(); ctx.restore();
    } else if(fx.type === "mach"){
      ctx.translate(fx.x, fx.y); ctx.rotate(fx.ang); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3 * a;
      ctx.beginPath(); ctx.ellipse(0, 0, fx.r * 0.35, fx.r * (1.2 - a * 0.4), 0, 0, 6.283); ctx.stroke();
} else if(fx.type === "railbeam"){
ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 14 * a; ctx.beginPath(); ctx.moveTo(fx.x1, fx.y1); ctx.lineTo(fx.x2, fx.y2); ctx.stroke();
ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 7 * a; ctx.stroke();
ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3 * a; ctx.stroke();
} else if(fx.type === "tether"){
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 4 * a; ctx.beginPath(); ctx.moveTo(fx.x1, fx.y1); ctx.lineTo(fx.x2, fx.y2); ctx.stroke();
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.8 * a; ctx.stroke();
    } else if(fx.type === "fist"){
      ctx.translate(fx.x, fx.y); ctx.rotate(fx.ang); ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(pr * 46 - 8, -7, 16, 14, 4); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  });
};
})();















