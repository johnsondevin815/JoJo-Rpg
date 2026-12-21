(function(){
const pFx = new Array(), pBleeds = new Array(), pSparks = new Array(), pBounceTrails = new Array(), pGhostBlades = new Array(), pMirages = new Array(), pWaltzClones = new Array(); let pWaltzCd = 0, pAnubBuffT = 0;
let pParryT = 0, pParryUsed = false, pArmorOffT = 0, pHoraTick = 0;
let pAnim = null, pMillionSeq = null, pUltSeq = null, pBladeProj = null;
function applyPolnareffDoT(en, isPoison, dur, dps){
  if(!en || en.hp <= 0) return;
  if(isPoison){
    const prev = (en.poisonTimer || 0) > 0 ? (en.poisonStacks || 1) : 0;
    en.poisonStacks = Math.min(3, prev + 1);
    en.poisonTimer = Math.max(en.poisonTimer || 0, dur);
    en.poisonDmg = Math.max(en.poisonDmg || 0, dps * en.poisonStacks);
  } else {
    en.bleedTimer = Math.max(en.bleedTimer || 0, dur);
    en.bleedDmg = Math.max(en.bleedDmg || 0, dps);
  }
}window.isPolnareffUnlocked = () => {
  try {
    const raw = localStorage.getItem("jojo_stand_arrow_shop_v1");
    if(raw){ const d = JSON.parse(raw); if(d?.shop?.fighters?.polnareff) return true; }
    for(let i = 0; i < localStorage.length; i++){
      const v = localStorage.getItem(localStorage.key(i));
      if(v && v.includes('"fighters"') && v.includes('"polnareff":true')) return true;
    }
  } catch(e){}
  return false;
};
window.isPolnareffBladeActive = () => !pBladeProj; window.onPolnareffDash = (x, y, ang) => {
  if(!isPolnareffPlayer() || !state.stats?.uniques?.polnareff_waltz) return;
  if(pArmorOffT <= 0 && pWaltzCd > 0) return;
  if(pArmorOffT <= 0) pWaltzCd = 4.5;
  const s = state.stats || {}, baseC = (selectedChar?.skills?.C?.dmg || 44) * (s.dmgMult || 1) * (s.skillDmgMult || 1);
  const dmg = Math.max(8, Math.round(baseC * 0.65)), noBlade = !!pBladeProj;
  if(noBlade){
    pWaltzClones.push({ mode: "cyclone", x, y, ang, t: 0, dur: 0.55, dmg, hit: false });
  } else {
    const dist = 190 * (1 + (s.aoeScale || 0) * 0.25);
    pWaltzClones.push({ mode: "dash", x, y, ang, t: 0, dashDur: 0.22, spd: dist / 0.22, dmg, tick: 0.22, count: 0, targets: new Array() });
    pFx.push({ type: "lance", x, y, ang, len: dist + 35, w: 16, life: 0.36, maxLife: 0.36, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
  }
  pFx.push({ type: "ring", x, y, r: 48, life: 0.3, maxLife: 0.3, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
};window.isAnubisPolnareffSelected = () => {
  if(!isPolnareffPlayer()) return false;
  try {
    if(typeof getArrowShopData === "function"){ const d = getArrowShopData(); if(d?.shop?.equippedSkin === "anubis_polnareff_echo") return true; }
    const raw = localStorage.getItem("jojo_stand_arrow_shop_v1");
    if(raw){ const d = JSON.parse(raw); if(d?.shop?.equippedSkin === "anubis_polnareff_echo") return true; }
  } catch(e){}
  return false;
};window.isPolnareffPlayer = () => !!(
  typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "polnareff"
);window.drawPolnareffModel = function(ctx, standExtend, barraging, pulse){
  const t = performance.now() * 0.01, anub = isAnubisPolnareffSelected(), isAct = standExtend > 0 || barraging || pArmorOffT > 0 || !!pAnim;
  const armFwd = isAct ? 14 : 5;
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.beginPath(); ctx.ellipse(-2, 3, 20, 21, 0, 0, 6.283); ctx.fill();
  new Array(-1, 1).forEach(sd => {
    ctx.fillStyle = anub ? "#78350f" : "#ca8a04"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(-7, sd * 18.2, 5.2, 3.6, sd * 0.2, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  new Array(-1, 1).forEach(side => {
    let reach = armFwd, rot = 0;
    if(pAnim){
      const p01 = Math.min(1, pAnim.t / pAnim.dur);
      if(pAnim.type === "Z" && side === 1){ reach = 15 + Math.sin(t * 9) * 4; }
      else if(pAnim.type === "X" && side === 1){ reach = 17 * Math.sin(p01 * 3.14); }
      else if(pAnim.type === "C" && side === 1){ rot = (p01 - 0.5) * 1.1; reach = 14; }
      else if(pAnim.type === "V"){ rot = -side * 0.45; reach = 10; }
      else if(pAnim.type === "R"){ rot = side * 0.55; reach = 12; }
    }
    ctx.save(); ctx.translate(-2, side * 19.5); ctx.rotate(rot);
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-3, -4.4, 14 + reach, 8.8, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = anub ? "#450a0a" : "#18181b"; ctx.strokeStyle = "#09090b"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.roundRect(4 + reach, -4.5, 5.8, 9.0, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(12 + reach, 0, 4.4, 0, 6.283); ctx.fill();
    ctx.restore();
  });
  ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.7;
  ctx.beginPath(); ctx.roundRect(-10, -18, 20, 36, 8); ctx.fill(); ctx.stroke();
  const tg = ctx.createLinearGradient(-8, -15, 8, 12);
  tg.addColorStop(0, anub ? "#7f1d1d" : "#27272a"); tg.addColorStop(1, anub ? "#450a0a" : "#09090b");
  ctx.fillStyle = tg; ctx.strokeStyle = anub ? "#450a0a" : "#09090b"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.roundRect(-8.5, -15.5, 16.5, 25, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = anub ? "#450a0a" : "#18181b";
  ctx.beginPath(); ctx.roundRect(-7, -18.5, 13, 4.5, 2); ctx.fill();
  ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(-1, -18, 6.2, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-1, 18, 6.2, 0, 6.283); ctx.fill(); ctx.stroke();
  new Array(-1, 1).forEach(sd => {
    ctx.fillStyle = anub ? "#eab308" : "#dc2626"; ctx.beginPath(); ctx.arc(8.2, sd * 8, 1.7, 0, 6.283); ctx.fill();
    ctx.fillStyle = anub ? "#a855f7" : "#ef4444"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.arc(3.5, sd * 10.8, 2.2, 0, 6.283); ctx.fill(); ctx.stroke();
  });  ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(5.5, 0, 8.6, 0, 6.283); ctx.fill(); ctx.stroke();
  if(anub){
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(11.5, -3.2, 1.4, 0, 6.283); ctx.arc(11.5, 3.2, 1.4, 0, 6.283); ctx.fill();
  }
  const hg = ctx.createRadialGradient(-1, 0, 2, 0, 0, 10);
  hg.addColorStop(0, anub ? "#fef08a" : "#ffffff"); hg.addColorStop(0.75, anub ? "#eab308" : "#e2e8f0"); hg.addColorStop(1, anub ? "#854d0e" : "#64748b");
  ctx.fillStyle = hg; ctx.strokeStyle = anub ? "#422006" : "#334155"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(-0.5, 0, 9.4, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = anub ? "rgba(161,98,7,0.45)" : "rgba(148,163,184,0.45)"; ctx.lineWidth = 1.0;
  for(let s = -4; s <= 4; s++){ const sa = 3.14159 + s * 0.26; ctx.beginPath(); ctx.moveTo(-0.5, 0); ctx.lineTo(-0.5 + Math.cos(sa)*9.0, Math.sin(sa)*9.0); ctx.stroke(); }
  ctx.restore();
  drawSilverChariot(ctx, standExtend, barraging, pulse);
};function drawSilverChariot(ctx, standExtend, rapid, pulse){
  const off = pArmorOffT > 0, noBlade = !!pBladeProj, anub = isAnubisPolnareffSelected();
  const _step = (typeof state !== "undefined" && state.player && state.player.comboStep) || 1;
  const reach = rapid ? 34 : (standExtend > 0 ? (24 + Math.sin(Math.min(1, Math.max(0, 1 - standExtend / 0.35)) * 3.14159) * (_step === 3 ? 34 : 20)) : (off || !!pAnim ? 14 : 0));
  const ph = performance.now() * 0.012, isAct = reach > 8;
  const isSpinKick = !!(pAnim && pAnim.type === "C" && noBlade);
  const kickP = isSpinKick ? Math.min(1, pAnim.t / pAnim.dur) : 0;
  const pri = off ? (anub ? "#2e1065" : "#1e293b") : (anub ? "#78716c" : "#cbd5e1"), hi = off ? (anub ? "#f43f5e" : "#64748b") : (anub ? "#e7e5e4" : "#f8fafc"), dark = off ? (anub ? "#12040a" : "#0f172a") : (anub ? "#1c1917" : "#334155");
  ctx.save();
  ctx.translate(isSpinKick ? 12 : (isAct ? (18 + reach * 0.42) : -26), isSpinKick ? 0 : (isAct ? -6 : -26));
  if(isSpinKick) ctx.rotate(kickP * 6.28318);
  ctx.globalAlpha = isAct ? 0.97 : 0.94;
  ctx.shadowColor = (off && anub) ? "#f43f5e" : (off ? "#38bdf8" : (anub ? "#a855f7" : "#cbd5e1")); ctx.shadowBlur = anub ? 15 : 12;
  let pL = 0, pR = 0, bodyTwist = 0, lAng = anub ? -0.48 : 0, rAng = anub ? 1.15 : 0, rY = 14.5;
  const _pr = Math.max(0, Math.min(1, 1 - standExtend / (_step === 3 ? 0.52 : 0.23)));
  const _pk = Math.sin(Math.min(1, Math.max(0, (_pr - 0.2) / 0.8)) * 3.14159);
  if(rapid){
    const cyc = (ph * 3.8) % 1, spk = Math.sin(cyc * 3.14159);
    if(noBlade && anub){ pL = 14; pR = -6; rAng = 0.5; lAng = Math.sin(ph * 7.5) * 1.25; bodyTwist = lAng * 0.25; }
    else if(noBlade){ pL = 8 + Math.sin(ph * 5.5) * 14; pR = 10 + Math.cos(ph * 5.5) * 14; }
    else { pR = -4 + spk * 30; pL = anub ? (-4 + Math.cos(cyc*3.14159)*26) : (-6 * spk); lAng = anub ? 0.12 : (-0.52 * spk); rAng = 0; bodyTwist = -0.26 * spk; rY = 14.5 - 8 * spk; }
  } else if(standExtend > 0){
    const coil = _pr < 0.2 ? -(_pr / 0.2) * 7 : 0;
    const ext = _pr < 0.2 ? coil : _pk * (_step === 3 ? 34 : (_step === 2 ? 22 : 18));
    if(noBlade && anub){
      const sw = _step === 1 ? (-1.25 + _pr * 2.5) : (_step === 2 ? (1.25 - _pr * 2.5) : (-1.35 + _pr * 2.75));
      pL = 12 + _pk * 10; pR = -6; rAng = 0.5; lAng = sw; bodyTwist = sw * 0.32;
    } else if(noBlade && _step === 2){ pL = ext; pR = 0; bodyTwist = 0.22 * _pk; }
    else { pR = ext; pL = anub && _step === 2 ? ext * 0.9 : (-6 * _pk); lAng = anub ? (0.35 * _pk - 0.2) : (-0.55 * _pk); rAng = 0; bodyTwist = (_step === 3 ? -0.34 : -0.22) * _pk; rY = 14.5 - 9 * _pk; }
  }  ctx.rotate(bodyTwist);
  ctx.save(); ctx.translate(0, -14.5); ctx.rotate(lAng);
  ctx.fillStyle = dark; ctx.strokeStyle = "#09090b"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.roundRect(-2, -3.2, 13 + pL, 6.4, 3); ctx.fill(); ctx.stroke();
  if(anub){
    ctx.fillStyle = "#0891b2"; ctx.fillRect(10 + pL, -2.1, 5.5, 4.2);
    ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.roundRect(15 + pL, -5.2, 2.8, 10.4, 1.4); ctx.fill();
    const bg = ctx.createLinearGradient(17 + pL, 0, 62 + pL, 0); bg.addColorStop(0, "#f8fafc"); bg.addColorStop(0.6, "#94a3b8"); bg.addColorStop(1, "#475569");
    ctx.fillStyle = bg; ctx.strokeStyle = "#6b21a8"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(17 + pL, -2.4); ctx.quadraticCurveTo(40 + pL, -3.8, 62 + pL, 1.8); ctx.lineTo(54 + pL, 3.8); ctx.quadraticCurveTo(35 + pL, 1.0, 17 + pL, 2.4); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    ctx.fillStyle = hi; ctx.beginPath(); ctx.moveTo(11 + pL, -1.3); ctx.lineTo(23 + pL, 0); ctx.lineTo(11 + pL, 1.3); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  ctx.save(); ctx.translate(0, rY); ctx.rotate(rAng - bodyTwist * 0.85);
  ctx.fillStyle = dark; ctx.strokeStyle = "#09090b"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.roundRect(-2, -3.2, 13 + pR, 6.4, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = hi; ctx.strokeStyle = dark; ctx.beginPath(); ctx.arc(12 + pR, 0, 4.8, 0, 6.283); ctx.fill(); ctx.stroke();
  if(!noBlade){
    const rg = ctx.createLinearGradient(16 + pR, 0, 74 + pR, 0); rg.addColorStop(0, "#ffffff"); rg.addColorStop(0.7, "#e2e8f0"); rg.addColorStop(1, "#94a3b8");
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(16 + pR, -1.8); ctx.lineTo(74 + pR, 0); ctx.lineTo(16 + pR, 1.8); ctx.closePath(); ctx.fill();
    if(pR > 6 || rapid){
      const isH = _step === 3 && !rapid && _pr >= 0.2, tipX = 80 + pR * 1.15;
      const wg = ctx.createLinearGradient(44, 0, tipX, 0); wg.addColorStop(0, "rgba(56,189,248,0)"); wg.addColorStop(1, off ? "#38bdf8" : (anub ? "#c084fc" : "#e2e8f0"));
      ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(44, -2); ctx.lineTo(tipX, isH ? -13 : -7); ctx.lineTo(tipX + 8, 0); ctx.lineTo(tipX, isH ? 13 : 7); ctx.lineTo(44, 2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = off ? "#38bdf8" : (anub ? "#a855f7" : "#cbd5e1"); ctx.lineWidth = isH ? 7 : 4.5;
      ctx.beginPath(); ctx.arc(tipX - 16, 0, isH ? 24 : 15, -0.85, 0.85); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = isH ? 3.2 : 2;
      ctx.beginPath(); ctx.arc(tipX - 11, 0, isH ? 18 : 11, -0.75, 0.75); ctx.stroke();
    }
  }
  ctx.restore();
  if(anub && !off){
    ctx.save(); ctx.translate(-9.5, 0); ctx.rotate(-0.48);
    ctx.fillStyle = "#312e81"; ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.roundRect(-2.4, -20, 4.8, 40, 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  const cg = ctx.createLinearGradient(-8, -14, 9, 14); cg.addColorStop(0, hi); cg.addColorStop(0.55, pri); cg.addColorStop(1, dark);
  ctx.fillStyle = cg; ctx.strokeStyle = "#09090b"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(-7, off ? -12 : -14, off ? 13 : 15, off ? 24 : 28, 5.5); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = anub ? "#ca8a04" : dark; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-3, -9); ctx.lineTo(5, 0); ctx.lineTo(-3, 9); ctx.stroke();
  if(off){
    ctx.strokeStyle = anub ? "#f43f5e" : "#eab308"; ctx.lineWidth = 2.2;
    new Array(-7, -2.5, 2.5, 7).forEach(ry => { ctx.beginPath(); ctx.moveTo(-4, ry); ctx.lineTo(6, ry * 0.8); ctx.stroke(); });
  }
  new Array(-1, 1).forEach(sd => {
    const sg = ctx.createLinearGradient(-6, sd * 13, 5, sd * 19); sg.addColorStop(0, hi); sg.addColorStop(1, dark);
    ctx.fillStyle = sg; ctx.strokeStyle = "#09090b"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(-1, sd * (off ? 14.5 : 16), off ? 5.2 : 6.0, off ? 4.2 : 4.8, sd * 0.15, 0, 6.283); ctx.fill(); ctx.stroke();
    if(!off){
      ctx.fillStyle = hi; ctx.beginPath(); ctx.moveTo(-2, sd * 19.5); ctx.lineTo(0, sd * 24.5); ctx.lineTo(2.5, sd * 19.5); ctx.closePath(); ctx.fill();
    }
  });
  if(isSpinKick){
    ctx.save(); ctx.fillStyle = hi; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(4, -5.5, 34, 11, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = anub ? "#a855f7" : "#38bdf8"; ctx.beginPath(); ctx.roundRect(24, -5.8, 15, 11.6, 4); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = anub ? "rgba(168,85,247,0.75)" : "rgba(56,189,248,0.75)"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(0, 0, 42, -1.2, 0.35); ctx.stroke();
    ctx.restore();
  }
  const hg = ctx.createRadialGradient(4, 0, 1.5, 2, 0, 8.8); hg.addColorStop(0, hi); hg.addColorStop(0.65, pri); hg.addColorStop(1, dark);
  ctx.fillStyle = hg; ctx.strokeStyle = "#09090b"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(2.5, 0, off ? 7.8 : 8.6, off ? 6.8 : 7.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = (off && anub) ? "#ef4444" : (off ? "#38bdf8" : (anub ? "#ef4444" : "#facc15"));
  new Array(-1, 1).forEach(sd => {
    ctx.beginPath(); ctx.ellipse(6.5, sd * 2.7, 1.9, 1.0, 0, 0, 6.283); ctx.fill();
    if(!off){ ctx.strokeStyle = hi; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(3.5, sd * 3.4); ctx.lineTo(11, sd * 6.6); ctx.stroke(); } else if(anub && sd === 1){ ctx.fillStyle = "#f43f5e"; ctx.fillRect(-5, -1.5, 13, 3); }
  });
  ctx.restore();
}window.handlePolnareffSkill = function(key, sk, ang){
  if(!isPolnareffPlayer() || !state.player || key === "Z") return false;
  const p = state.player, s = state.stats || {};
  if(key === "X" && pBladeProj && pBladeProj.state !== "recall"){
    if(pBladeProj.state === "impaled"){
      if(typeof addFloater === "function") addFloater(p.x, p.y - 30, "BLADE IMPALED IN FOE!", "#facc15");
      return true;
    }
    if(p.cds && (p.cds.X || 0) > 0) return true;
    pBladeProj.state = "recall"; pBladeProj.hitIds = new Array();
    const cdrMult = Math.max(0.25, (1 - (s.cdr || 0)) * (s.cdrMult || 1));
    if(!state.debugInfCd && p.cds) p.cds.X = (sk.cd || 6.4) * cdrMult;
    if(typeof addFloater === "function") addFloater(p.x, p.y - 30, "BLADE RECALL!", isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash");
    return true;
  }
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
      if(p.cds) p.cds[key] = (key === "X") ? 0.45 : (sk.cd || 5) * cdrMult;
    }
  }
  if(key === "X"){
    pAnim = { type: "X", t: 0, dur: 0.35 };
    const xLvl = (s.polnareffXChain || 0);
    const dmg = Math.round((sk.dmg || 48) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (1 + xLvl * 0.15));
    const spd = (pArmorOffT > 0 ? 1180 : 960) * (1 + xLvl * 0.15);
    const sx = p.x + Math.cos(ang) * 34, sy = p.y + Math.sin(ang) * 34;
    pBladeProj = { state: "fly", x: sx, y: sy, lastX: sx, lastY: sy, vx: Math.cos(ang)*spd, vy: Math.sin(ang)*spd, ang, bounces: 3 + xLvl, dmg, life: 5.5, hitIds: new Array(), allHitIds: new Array() };
    pFx.push({ type: "ring", x: sx, y: sy, r: 58, life: 0.32, maxLife: 0.32, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
    if(pArmorOffT > 0){
      new Array(-1, 1).forEach(sd => {
        const ga = ang + sd * 0.16, gx = p.x + Math.cos(ang + sd*1.4)*28, gy = p.y + Math.sin(ang + sd*1.4)*28;
        pGhostBlades.push({ x: gx, y: gy, lx: gx, ly: gy, vx: Math.cos(ga)*spd, vy: Math.sin(ga)*spd, ang: ga, bounces: 2, life: 1.4 });
      });
    }
    state.shake = Math.max(state.shake || 0, 10);
    if(typeof addFloater === "function") addFloater(p.x, p.y - 32, "SHOOTING STAR!!", "#f8fafc");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
    return true;
  }
  if(key === "C"){
    pAnim = { type: "C", t: 0, dur: 0.65 };
    const dmg = Math.round((sk.dmg || 44) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
    const rad = 175 * (1 + (s.aoeScale || 0) * 0.35);
    if(pBladeProj){
      const unsh = !!(s.uniques && s.uniques.polnareff_unshackled);
      if(unsh){
        pFx.push({ type: "ghost", x: p.x, y: p.y, ang, life: 0.3, maxLife: 0.3, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
        p.x = Math.max(36, Math.min(canvas.width - 36, p.x + Math.cos(ang) * 145));
        p.y = Math.max(108, Math.min(canvas.height - 104, p.y + Math.sin(ang) * 145));
      }
      p.dashTimer = Math.max(p.dashTimer || 0, 0.22); p.invuln = Math.max(p.invuln || 0, 0.35);
      pFx.push({ type: "arc", x: p.x, y: p.y, ang, r: rad * 0.9, spread: 3.14, life: 0.42, maxLife: 0.42, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
      pFx.push({ type: "ring", x: p.x, y: p.y, r: rad * 0.95, life: 0.38, maxLife: 0.38, col: "#facc15" });
      if(state.effects) state.effects.push({ type: "ring", x: p.x, y: p.y, r: rad * 0.95, maxR: rad * 0.95, color: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8", life: 0.35, maxLife: 0.35 });
      state.shake = Math.max(state.shake || 0, 12);
      let hitAny = false;
      (state.enemies || new Array()).forEach(en => {
        if(!en || en.hp <= 0) return;
        if(Math.hypot(en.x - p.x, en.y - p.y) <= rad * 0.9 + (en.r || 16)){
          hitAny = true; const ka = Math.atan2(en.y - p.y, en.x - p.x);
          if(typeof damageEnemy === "function") damageEnemy(en, dmg, true, 580, ka); else en.hp -= dmg;
          if(!en.isDummy){ en.kbVx = (en.kbVx || 0) + Math.cos(ka) * 580; en.kbVy = (en.kbVy || 0) + Math.sin(ka) * 580; }
          if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.45);
          if((s.polnareffCBleed || 0) > 0){ en.slowTimer = Math.max(en.slowTimer || 0, 2.5); applyPolnareffDoT(en, false, 3.0, Math.round(dmg * 0.35 * s.polnareffCBleed)); }
          for(let k = 0; k < 6; k++){ const sa = Math.random()*6.283, sp = 140+Math.random()*220; pSparks.push({ x: en.x, y: en.y, vx: Math.cos(sa)*sp, vy: Math.sin(sa)*sp, r: 3.5, life: 0.38, maxLife: 0.38, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" }); }
        }
      });
      if(unsh && hitAny && p.cds) p.cds.C *= 0.5;
      if(typeof addFloater === "function") addFloater(p.x, p.y - 32, unsh ? "VAULT CYCLONE!" : "ACROBATIC CYCLONE!", isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8");
    } else {
      const anub = isAnubisPolnareffSelected(), dist = 210 * (1 + (s.aoeScale || 0) * 0.25);
      pAnim = { type: "C", t: 0, dur: 1.35 }; p.invuln = Math.max(p.invuln || 0, 0.72);
      if(anub){
        const a1 = ang - 0.36, a2 = ang + 0.36, leg = (dist * 0.62) / 0.14;
        pMillionSeq = { phase: "zig1", t: 0, dashDur: 0.14, spd: leg, ang: a1, ang2: a2, baseAng: ang, dmg, tick: 0.24, count: 0, targets: new Array(), bleed: (s.polnareffCBleed || 0), gTick: 0, anub: true };
      } else {
        pMillionSeq = { phase: "dash", t: 0, dashDur: 0.24, spd: dist / 0.24, ang, dmg, tick: 0.26, count: 0, targets: new Array(), bleed: (s.polnareffCBleed || 0), gTick: 0 };
      }
      pFx.push({ type: "ring", x: p.x, y: p.y, r: 58, life: 0.3, maxLife: 0.3, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
      pFx.push({ type: "lance", x: p.x, y: p.y, ang, len: dist + 45, w: 22, life: 0.42, maxLife: 0.42, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
      state.shake = Math.max(state.shake || 0, 12);
    }    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
    return true;
  }
  if(key === "V"){
    const bonus = (s.polnareffVWindow || 0);
    pAnim = { type: "V", t: 0, dur: 0.75 + bonus }; pParryT = 0.75 + bonus; pParryUsed = false;
    p.invuln = Math.max(p.invuln || 0, 0.8 + bonus);
    pFx.push({ type: "shield", x: p.x, y: p.y, ang, r: 58, life: 0.75 + bonus, maxLife: 0.75 + bonus });
    if(typeof addFloater === "function") addFloater(p.x, p.y - 34, pBladeProj ? "BLADE-CATCH PARRY!" : "CHARIOT PARRY!", "#38bdf8");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("block");
    return true;
  }
  if(key === "R"){
    const stamCost = sk.stam || 45;
    if(!state.debugInfCd && (p.stam || 0) < stamCost){
      if(typeof addFloater === "function") addFloater(p.x, p.y - 28, "NEED " + stamCost + " STAMINA!", "#ef4444");
      return true;
    }
    if(!state.debugInfCd){ p.stam = Math.max(0, (p.stam || 0) - stamCost); p.ult = 0; }
    if(pBladeProj){ pBounceTrails.push({ x1: pBladeProj.x, y1: pBladeProj.y, x2: p.x, y2: p.y, life: 0.45, maxLife: 0.45, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" }); pBladeProj = null; }
    pAnim = { type: "R", t: 0, dur: 0.75 }; p.invuln = Math.max(p.invuln || 0, 1.2);
    const dmg = Math.round((sk.dmg || 135) * (s.dmgMult || 1) * (s.ultDmgMult || 1));
    pUltSeq = { t: 0, burst: false, dmg };
    pFx.push({ type: "ring", x: p.x, y: p.y, r: 95, life: 0.26, maxLife: 0.26, col: "#facc15" });
    state.hitstop = Math.max(state.hitstop || 0, 0.06);
    if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "ARMOR OFF!!", isAnubisPolnareffSelected() ? "#f43f5e" : "#38bdf8");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("barrage");
    return true;
  }
  return false;
};
function triggerPolnareffRiposte(p, s, target, triggered){ const anub = isAnubisPolnareffSelected();
  pParryUsed = true; pParryT = 0;
  const caughtBlade = !!(pBladeProj && triggered);
  if(caughtBlade){
    pBounceTrails.push({ x1: pBladeProj.x, y1: pBladeProj.y, x2: p.x, y2: p.y, life: 0.48, maxLife: 0.48, col: "#facc15" });
    pBladeProj = null;
    if(p.cds) p.cds.X = 0;
  }
  const hasSword = !pBladeProj;
  pFx.push({ type: "ghost", x: p.x, y: p.y, ang: p.angle, life: 0.45, maxLife: 0.45, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
  const ang = target ? Math.atan2(target.y - p.y, target.x - p.x) : p.angle;
  if(target && triggered){ p.x = target.x + Math.cos(ang) * 36; p.y = target.y + Math.sin(ang) * 36; p.angle = ang + 3.14159; }
  const base = (selectedChar?.skills?.V?.dmg || 62) * (s.dmgMult || 1) * (s.skillDmgMult || 1);
  const dmg = Math.round(base * (triggered ? 1.55 : 0.75)), aoe = (s.polnareffVAoe || 0) > 0;
  if(aoe && triggered && p.cds) p.cds.X = 0;
  if(s.uniques && s.uniques.polnareff_waltz && pMirages.length > 0){
    pWaltzClones.forEach(w => {
    ctx.save(); ctx.translate(w.x, w.y); ctx.rotate(w.mode === "cyclone" ? (w.ang + (w.t / w.dur) * 6.283) : w.ang);
    const an = isAnubisPolnareffSelected(); ctx.globalAlpha = 0.72; ctx.shadowColor = an ? "#a855f7" : "#38bdf8"; ctx.shadowBlur = 16;
    ctx.fillStyle = an ? "#6b21a8" : "#0284c7"; ctx.strokeStyle = an ? "#eab308" : "#7dd3fc"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-8, -14, 16, 28, 6); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(3, 0, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
    if(w.mode === "cyclone"){ ctx.beginPath(); ctx.roundRect(4, -5, 34, 10, 4); ctx.fill(); ctx.stroke(); }
    else { ctx.fillStyle = "#e0f2fe"; ctx.beginPath(); ctx.moveTo(14, -1.8); ctx.lineTo(72, 0); ctx.lineTo(14, 1.8); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  });  pMirages.forEach(m => {
      const ma = Math.atan2((target ? target.y : p.y) - m.y, (target ? target.x : p.x) - m.x);
      new Array(-0.5, 0.5).forEach(oa => { pFx.push({ type: "lance", x: m.x - Math.cos(ma+oa)*30, y: m.y - Math.sin(ma+oa)*30, ang: ma+oa, len: 125, w: 14, life: 0.38, maxLife: 0.38, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" }); });
      (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - m.x, en.y - m.y) <= 125 + (en.r || 16)){ if(typeof damageEnemy === "function") damageEnemy(en, Math.round(dmg * 0.45), false, 180, ma); else en.hp -= Math.round(dmg * 0.45); } });
    });
  }
  const r = aoe ? 185 : (hasSword ? 135 : 115);
  const vCol = hasSword ? "#facc15" : "#38bdf8";
  if(hasSword){
    new Array(-0.55, 0.55).forEach(offA => { pFx.push({ type: "lance", x: p.x - Math.cos(p.angle + offA)*55, y: p.y - Math.sin(p.angle + offA)*55, ang: p.angle + offA, len: r + 55, w: 22, life: 0.52, maxLife: 0.52, col: vCol }); });
  if(pArmorOffT > 0){
    new Array(-1, 1).forEach(sd => {
      const ox = p.x - Math.sin(p.angle)*sd*30, oy = p.y + Math.cos(p.angle)*sd*30;
      new Array(-0.5, 0.5).forEach(oa => { pFx.push({ type: "lance", x: ox - Math.cos(p.angle+oa)*35, y: oy - Math.sin(p.angle+oa)*35, ang: p.angle+oa, len: (r+35)*0.72, w: 14, life: 0.45, maxLife: 0.45, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" }); });
    });
  }
  } else {
    pFx.push({ type: "arc", x: p.x, y: p.y, ang: p.angle, r, spread: 1.25, life: 0.4, maxLife: 0.4, col: vCol });
  }
  pFx.push({ type: "ring", x: p.x, y: p.y, r, life: 0.48, maxLife: 0.48, col: vCol });
  if(state.effects) state.effects.push({ type: "ring", x: p.x, y: p.y, r, maxR: r, color: vCol, life: 0.42, maxLife: 0.42 });
  state.shake = Math.max(state.shake || 0, triggered ? 16 : 9);
  (state.enemies || new Array()).forEach(en => {
    if(!en || en.hp <= 0) return;
    if(Math.hypot(en.x - p.x, en.y - p.y) <= r + (en.r || 16)){
      if(typeof damageEnemy === "function") damageEnemy(en, dmg, triggered, 340, p.angle); else en.hp -= dmg;
      for(let k = 0; k < 7; k++){ const sa = Math.random()*6.283, sp = 140+Math.random()*220; pSparks.push({ x: en.x, y: en.y, vx: Math.cos(sa)*sp, vy: Math.sin(sa)*sp, r: 3.5, life: 0.42, maxLife: 0.42, col: vCol }); }
      if(triggered && (en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.85);
    }
  });
  if(triggered && typeof addFloater === "function") addFloater(p.x, p.y - 36, anub ? "ANUBIS REMEMBERED!!" : (caughtBlade ? "BLADE-CATCH RIPOSTE!!" : "RIPOSTE CRIT!!"), "#facc15");
  if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
}window.stepPolnareff = function(dt){ if(!isPolnareffPlayer()) return;
  const p = state.player, s = state.stats || {};
  if(pAnim){ pAnim.t += dt; if(pAnim.t >= pAnim.dur) pAnim = null; }
  if(pBladeProj && p){
    const b = pBladeProj; b.life -= dt;
    if(b.state === "fly"){
      b.x += b.vx * dt; b.y += b.vy * dt;
      const minX = 34, maxX = canvas.width - 34, minY = 106, maxY = canvas.height - 102;
      let bounced = false;
      if(b.x <= minX){ b.x = minX; b.vx = Math.abs(b.vx); bounced = true; }
      else if(b.x >= maxX){ b.x = maxX; b.vx = -Math.abs(b.vx); bounced = true; }
      if(b.y <= minY){ b.y = minY; b.vy = Math.abs(b.vy); bounced = true; }
      else if(b.y >= maxY){ b.y = maxY; b.vy = -Math.abs(b.vy); bounced = true; }
      (state.enemies || new Array()).forEach(en => {
        if(!en || en.hp <= 0 || b.hitIds.includes(en)) return;
        if(Math.hypot(en.x - b.x, en.y - b.y) <= (en.r || 16) + 26){
          b.hitIds.push(en);
          const repeat = b.allHitIds && b.allHitIds.includes(en);
          if(b.allHitIds && !repeat) b.allHitIds.push(en);
          const hd = repeat ? Math.round(b.dmg * 0.55) : b.dmg;
          if(typeof damageEnemy === "function") damageEnemy(en, hd, !repeat, 180, b.ang); else en.hp -= hd;
          if(isAnubisPolnareffSelected()){
            const unsh = !!(s.uniques && s.uniques.polnareff_unshackled);
            applyPolnareffDoT(en, true, 4.0, Math.round(b.dmg * (unsh ? 0.48 : 0.32)));
            if(typeof addFloater === "function" && !repeat) addFloater(en.x, en.y - 38, "ANUBIS CURSE!", "#c084fc");
          }
          for(let k = 0; k < 8; k++){ const sa = Math.random()*6.283, sp = 140+Math.random()*220; pSparks.push({ x: en.x, y: en.y, vx: Math.cos(sa)*sp, vy: Math.sin(sa)*sp, r: 3.4, life: 0.4, maxLife: 0.4, col: "#facc15" }); }
          if(s.uniques && s.uniques.polnareff_unshackled && b.state === "fly"){
            b.state = "impaled"; b.impaledEn = en; b.turretT = 0.25;
            if(typeof addFloater === "function") addFloater(en.x, en.y - 28, "IMPALED!", isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8");
          } else if(b.bounces > 0){
            const nxt = (state.enemies || new Array()).find(e => e && e.hp > 0 && !b.hitIds.includes(e) && Math.hypot(e.x - b.x, e.y - b.y) <= 340);
            if(nxt){ const spd = Math.hypot(b.vx, b.vy), na = Math.atan2(nxt.y - b.y, nxt.x - b.x); b.vx = Math.cos(na)*spd; b.vy = Math.sin(na)*spd; bounced = true; }
          }
        }
      });
      if(bounced){
        pBounceTrails.push({ x1: b.lastX, y1: b.lastY, x2: b.x, y2: b.y, life: 0.45, maxLife: 0.45, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
        b.lastX = b.x; b.lastY = b.y; b.ang = Math.atan2(b.vy, b.vx); b.bounces--; b.hitIds = new Array();
        pFx.push({ type: "ring", x: b.x, y: b.y, r: 44, life: 0.28, maxLife: 0.28, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
        for(let k = 0; k < 7; k++){ const sa = Math.random()*6.283, sp = 120+Math.random()*200; pSparks.push({ x: b.x, y: b.y, vx: Math.cos(sa)*sp, vy: Math.sin(sa)*sp, r: 3.2, life: 0.35, maxLife: 0.35, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" }); }
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("block");
        if(b.bounces < 0){ b.state = "stuck"; b.life = 4.5; }
      }
    } else if(b.state === "impaled"){
      const tgt = b.impaledEn;
      if(!tgt || tgt.hp <= 0){
        b.state = "stuck"; b.impaledEn = null;
        pFx.push({ type: "ring", x: b.x, y: b.y, r: 46, life: 0.28, maxLife: 0.28, col: "#facc15" });
      } else {
        b.x = tgt.x; b.y = tgt.y; b.turretT = (b.turretT || 0) - dt;
        if(b.turretT <= 0){
          b.turretT = 0.75; pFx.push({ type: "ring", x: b.x, y: b.y, r: 170, life: 0.3, maxLife: 0.3, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
          if(isAnubisPolnareffSelected()){
            const ex = pBleeds.find(bl => bl.en === tgt && bl.anub);
            const pDps = Math.round(b.dmg * 0.48);
            if(ex){ ex.t = 4.0; ex.stacks = Math.min(3, (ex.stacks || 1) + 1); ex.dps = pDps * ex.stacks; }
            else { applyPolnareffDoT(tgt, true, 4.0, pDps); }
          }
          const td = Math.max(5, Math.round(b.dmg * 0.48));
          for(let q = 0; q < 4; q++){ const qa = (b.ang || 0) + q * 1.5708; pFx.push({ type: "lance", x: b.x, y: b.y, ang: qa, len: 170, w: 13, life: 0.26, maxLife: 0.26, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" }); }
          (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - b.x, en.y - b.y) <= 170 + (en.r || 16)){ if(typeof damageEnemy === "function") damageEnemy(en, td, false, 60, Math.atan2(en.y - b.y, en.x - b.x)); else en.hp -= td; } });
        }
      }
    } else if(b.state === "stuck"){
      if(Math.hypot(p.x - b.x, p.y - b.y) <= 44){
        pFx.push({ type: "ring", x: p.x, y: p.y, r: 52, life: 0.32, maxLife: 0.32, col: "#facc15" });
        if(typeof addFloater === "function") addFloater(p.x, p.y - 30, "BLADE EQUIPPED!", "#facc15");
        const cdrMult = Math.max(0.25, (1 - (s.cdr || 0)) * (s.cdrMult || 1));
        if(!state.debugInfCd && p.cds) p.cds.X = (selectedChar?.skills?.X?.cd || 6.4) * cdrMult * 0.5;
        pBladeProj = null;
      }
    } else if(b.state === "recall"){
      const ra = Math.atan2(p.y - b.y, p.x - b.x), rSpd = 1420;
      b.x += Math.cos(ra) * rSpd * dt; b.y += Math.sin(ra) * rSpd * dt; b.ang = ra;
      (state.enemies || new Array()).forEach(en => {
        if(!en || en.hp <= 0 || b.hitIds.includes(en)) return;
        if(Math.hypot(en.x - b.x, en.y - b.y) <= (en.r || 16) + 28){
          b.hitIds.push(en);
          if(typeof damageEnemy === "function") damageEnemy(en, Math.round(b.dmg * 0.85), true, 220, ra); else en.hp -= Math.round(b.dmg * 0.85);
          for(let k = 0; k < 6; k++){ const sa = Math.random()*6.283, sp = 140+Math.random()*200; pSparks.push({ x: en.x, y: en.y, vx: Math.cos(sa)*sp, vy: Math.sin(sa)*sp, r: 3.2, life: 0.36, maxLife: 0.36, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" }); }
        }
      });
      if(Math.hypot(p.x - b.x, p.y - b.y) <= 38){
        pBounceTrails.push({ x1: b.lastX, y1: b.lastY, x2: p.x, y2: p.y, life: 0.4, maxLife: 0.4, col: "#facc15" });
        pFx.push({ type: "ring", x: p.x, y: p.y, r: 58, life: 0.34, maxLife: 0.34, col: "#facc15" });
        pBladeProj = null;
      }
    }
  }
  if(pUltSeq && p){
    pUltSeq.t += dt;
    if(!pUltSeq.burst && pUltSeq.t >= 0.24){
      pUltSeq.burst = true; pArmorOffT = (s.uniques && s.uniques.polnareff_waltz) ? 12.5 : 9.0; state.shake = Math.max(state.shake || 0, 18); state.hitstop = Math.max(state.hitstop || 0, 0.07);
      for(let i = 0; i < 14; i++){
        const sa = (i / 14) * 6.283;
        pFx.push({ type: "plate", x: p.x, y: p.y, vx: Math.cos(sa)*440, vy: Math.sin(sa)*440, rot: sa, life: 0.65, maxLife: 0.65 });
        pFx.push({ type: "lance", x: p.x + Math.cos(sa)*18, y: p.y + Math.sin(sa)*18, ang: sa, len: 210, w: 16, life: 0.55, maxLife: 0.55, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
      }
      pFx.push({ type: "ring", x: p.x, y: p.y, r: 215, life: 0.55, maxLife: 0.55, col: isAnubisPolnareffSelected() ? "#f43f5e" : "#38bdf8" });
      if(state.effects) state.effects.push({ type: "ring", x: p.x, y: p.y, r: 215, maxR: 215, color: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8", life: 0.48, maxLife: 0.48 });
      (state.enemies || new Array()).forEach(en => {
        if(!en || en.hp <= 0) return;
        if(Math.hypot(en.x - p.x, en.y - p.y) <= 215 + (en.r || 16)){
          if(typeof damageEnemy === "function") damageEnemy(en, pUltSeq.dmg, true, 420, Math.atan2(en.y - p.y, en.x - p.x)); else en.hp -= pUltSeq.dmg;
          for(let k = 0; k < 10; k++){ const sa = Math.random()*6.283, sp = 160+Math.random()*260; pSparks.push({ x: en.x, y: en.y, vx: Math.cos(sa)*sp, vy: Math.sin(sa)*sp, r: 3.5, life: 0.48, maxLife: 0.48, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" }); }
        }
      });
      if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "ARMOR OFF: AFTERIMAGE WALTZ!", "#38bdf8");
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
    }
    if(pUltSeq.t >= 0.75) pUltSeq = null;
  }
  if(pArmorOffT > 0) pArmorOffT -= dt; if(pAnubBuffT > 0){ pAnubBuffT -= dt; if(p && p.attackCd > 0) p.attackCd = Math.max(0, p.attackCd - dt * 0.22); } if(pWaltzCd > 0) pWaltzCd = Math.max(0, pWaltzCd - dt);
  if(pParryT > 0 && p && !pParryUsed){
    pParryT -= dt;
    const threat = (state.enemies || new Array()).find(en => en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= (en.r || 16) + 72);
    const proj = (state.projectiles || new Array()).find(pr => pr && pr.fromEnemy && Math.hypot(pr.x - p.x, pr.y - p.y) <= 76);
    if(proj) proj.life = 0;
    if(threat || proj) triggerPolnareffRiposte(p, s, threat || null, true);
    else if(pParryT <= 0) triggerPolnareffRiposte(p, s, null, false);
  }
  if(p && p.barrageTimer > 0){
    pHoraTick -= dt;
    if(pHoraTick <= 0){
      pHoraTick = pArmorOffT > 0 ? 0.045 : 0.065;
      const spread = 0.45 + (s.polnareffZSpread || 0), len = 135 * (1 + (s.aoeScale || 0) * 0.2);
      const sa = p.angle + (Math.random() - 0.5) * spread * 2;
      const anub = isAnubisPolnareffSelected();
      if(!pBladeProj){
        pFx.push({ type: "lance", x: p.x + Math.cos(sa)*24, y: p.y + Math.sin(sa)*24, ang: sa, len, w: 12, life: 0.24, maxLife: 0.24, col: anub ? "#a855f7" : (pArmorOffT > 0 ? "#38bdf8" : "#f8fafc") });
        if(anub && Math.random() < 0.55){
          pFx.push({ type: "arc", x: p.x, y: p.y, ang: sa, r: len * 0.85, spread: 0.65, life: 0.22, maxLife: 0.22, col: pArmorOffT > 0 ? "#f43f5e" : "#a855f7" });
        }
      } else if(anub){
        pFx.push({ type: "arc", x: p.x, y: p.y, ang: sa, r: len * 0.92, spread: 0.85, life: 0.24, maxLife: 0.24, col: pArmorOffT > 0 ? "#f43f5e" : "#a855f7" });
        if(Math.random() < 0.45) pFx.push({ type: "arc", x: p.x, y: p.y, ang: sa, r: len * 0.72, spread: 0.7, life: 0.2, maxLife: 0.2, col: "#eab308" });
        if(pArmorOffT > 0){
          new Array(-1, 1).forEach(sd => {
            const ox = p.x - Math.sin(p.angle)*sd*30, oy = p.y + Math.cos(p.angle)*sd*30;
            pFx.push({ type: "lance", x: ox + Math.cos(sa)*18, y: oy + Math.sin(sa)*18, ang: sa, len: len*0.72, w: 8, life: 0.22, maxLife: 0.22, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
          });
        }
      } else if(state.effects){
        const perp = (Math.random() - 0.5) * 44, px = -Math.sin(p.angle) * perp, py = Math.cos(p.angle) * perp;
        const bx = p.x + Math.cos(p.angle) * 68, by = p.y + Math.sin(p.angle) * 68;
        state.effects.push({ type: "stand_punch", r: 46 + Math.random() * 22, ox: p.x + px * 0.8, oy: p.y + py * 0.8, x: p.x + Math.cos(p.angle)*34 + px, y: p.y + Math.sin(p.angle)*34 + py, tx: bx + px * 1.2, ty: by + py * 1.2, angle: p.angle + (Math.random() - 0.5) * 0.44, heavy: false, color: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8", life: 0.18, maxLife: 0.18 });
        if(Math.random() < 0.4) state.effects.push({ type: "sp_mach_ring", x: bx + px, y: by + py, angle: p.angle, r: 34, color: "#f8fafc", life: 0.16, maxLife: 0.16 });
        if(s.uniques && s.uniques.polnareff_unshackled){
          pFx.push({ type: "lance", x: p.x + Math.cos(p.angle)*22, y: p.y + Math.sin(p.angle)*22, ang: p.angle, len: 170, w: 14, life: 0.22, maxLife: 0.22, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
          const ad = Math.max(3, Math.round((selectedChar?.skills?.Z?.dmg || 9.5) * (s.dmgMult || 1) * 0.55));
          (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= 170 + (en.r || 16) && Math.abs(Math.atan2(Math.sin(Math.atan2(en.y-p.y, en.x-p.x) - p.angle), Math.cos(Math.atan2(en.y-p.y, en.x-p.x) - p.angle))) <= 0.42){ if(typeof damageEnemy === "function") damageEnemy(en, ad, false, 40, p.angle); else en.hp -= ad; } });
        }
      }
      if(s.uniques && s.uniques.polnareff_waltz && pMirages.length > 0){
        const md = Math.max(2, Math.round((selectedChar?.skills?.Z?.dmg || 9.5) * (s.dmgMult || 1) * 0.45));
        pWaltzClones.forEach(w => {
    ctx.save(); ctx.translate(w.x, w.y); ctx.rotate(w.mode === "cyclone" ? (w.ang + (w.t / w.dur) * 6.283) : w.ang);
    const an = isAnubisPolnareffSelected(); ctx.globalAlpha = 0.72; ctx.shadowColor = an ? "#a855f7" : "#38bdf8"; ctx.shadowBlur = 16;
    ctx.fillStyle = an ? "#6b21a8" : "#0284c7"; ctx.strokeStyle = an ? "#eab308" : "#7dd3fc"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-8, -14, 16, 28, 6); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(3, 0, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
    if(w.mode === "cyclone"){ ctx.beginPath(); ctx.roundRect(4, -5, 34, 10, 4); ctx.fill(); ctx.stroke(); }
    else { ctx.fillStyle = "#e0f2fe"; ctx.beginPath(); ctx.moveTo(14, -1.8); ctx.lineTo(72, 0); ctx.lineTo(14, 1.8); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  });  pMirages.forEach(m => {
          const ma = p.angle + (Math.random() - 0.5) * 0.5;
          pFx.push({ type: "lance", x: m.x + Math.cos(ma)*18, y: m.y + Math.sin(ma)*18, ang: ma, len: 120, w: 9, life: 0.2, maxLife: 0.2, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
          (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - m.x, en.y - m.y) <= 120 + (en.r || 16) && Math.abs(Math.atan2(Math.sin(Math.atan2(en.y-m.y, en.x-m.x) - ma), Math.cos(Math.atan2(en.y-m.y, en.x-m.x) - ma))) <= 0.45){ if(typeof damageEnemy === "function") damageEnemy(en, md, false, 30, ma); else en.hp -= md; } });
        });
      }
    }
  }
  if(pMillionSeq && p){
    const m = pMillionSeq; m.t += dt;
    if(m.phase === "dash" || m.phase === "zig1" || m.phase === "zig2"){
      m.gTick += dt;
      const curA = m.phase === "zig2" ? m.ang2 : m.ang;
      p.x = Math.max(36, Math.min(canvas.width - 36, p.x + Math.cos(curA) * m.spd * dt));
      p.y = Math.max(108, Math.min(canvas.height - 104, p.y + Math.sin(curA) * m.spd * dt));
      if(m.gTick >= 0.03){ m.gTick = 0; pFx.push({ type: "ghost", x: p.x, y: p.y, ang: curA, life: 0.32, maxLife: 0.32, col: m.anub ? "#a855f7" : "#38bdf8" }); }
      const hitW = (pArmorOffT > 0 ? 54 : 38) + m.bleed * 6;
      (state.enemies || new Array()).forEach(en => {
        if(!en || en.hp <= 0 || m.targets.includes(en)) return;
        if(Math.hypot(en.x - p.x, en.y - p.y) <= (en.r || 16) + hitW){
          m.targets.push(en);
          if(typeof damageEnemy === "function") damageEnemy(en, Math.round(m.dmg * 0.35), false, 0, curA); else en.hp -= Math.round(m.dmg * 0.35);
          if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 1.45);
          for(let k = 0; k < 5; k++){ const sa = Math.random()*6.283, sp = 120+Math.random()*180; pSparks.push({ x: en.x, y: en.y, vx: Math.cos(sa)*sp, vy: Math.sin(sa)*sp, r: 3.2, life: 0.35, maxLife: 0.35, col: m.anub ? "#f43f5e" : "#38bdf8" }); }
        }
      });
      if(m.t >= m.dashDur){
        if(m.phase === "zig1"){ m.phase = "zig2"; m.t = 0; pFx.push({ type: "lance", x: p.x, y: p.y, ang: m.ang2, len: 165, w: 20, life: 0.38, maxLife: 0.38, col: "#f43f5e" }); }
        else { m.phase = "cage"; m.t = 0; }
      }
    } else {
      m.tick -= dt;
      m.targets.forEach(en => { if(en && en.hp > 0 && (en.superArmor || 0) <= 0){ en.vx = 0; en.vy = 0; en.stun = Math.max(en.stun || 0, 0.25); } });
      if(m.tick <= 0 && m.count < 6){
        m.tick = 0.14; m.count++; const isLast = m.count === 6;
        const tickDmg = Math.max(2, Math.round(m.dmg * (isLast ? 0.40 : 0.11)));
        const cols = pArmorOffT > 0 ? 2 : 1;
        m.targets.forEach(en => {
          if(!en || en.hp <= 0) return;
          for(let c = 0; c < cols; c++){
            const sa = Math.random() * 6.283, len = isLast ? 135 : 95;
            pFx.push({ type: "lance", x: en.x - Math.cos(sa)*(len*0.5), y: en.y - Math.sin(sa)*(len*0.5), ang: sa, len, w: isLast ? 16 : 11, life: 0.28, maxLife: 0.28, col: isLast ? (m.bleed > 0 ? "#f87171" : "#facc15") : (m.anub ? "#a855f7" : "#38bdf8") });
          }
          if(typeof damageEnemy === "function") damageEnemy(en, tickDmg, isLast, isLast ? 260 : 0, m.ang); else en.hp -= tickDmg;
          for(let k = 0; k < (isLast ? 8 : 3); k++){ const sa = Math.random()*6.283, sp = 130+Math.random()*210; pSparks.push({ x: en.x, y: en.y, vx: Math.cos(sa)*sp, vy: Math.sin(sa)*sp, r: isLast ? 3.8 : 2.8, life: 0.36, maxLife: 0.36, col: isLast ? "#facc15" : "#ffffff" }); }
          if(isLast){
            pFx.push({ type: "ring", x: en.x, y: en.y, r: 68, life: 0.34, maxLife: 0.34, col: m.bleed > 0 ? "#f87171" : "#facc15" });
            if(m.bleed > 0){ en.slowTimer = Math.max(en.slowTimer || 0, 2.5); applyPolnareffDoT(en, false, 3.0, Math.round(m.dmg * 0.35 * m.bleed)); }
          }
        });
        if(m.targets.length > 0){ state.shake = Math.max(state.shake || 0, isLast ? 14 : 6); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX(isLast ? "m1_heavy" : "m1"); }
      }
      if(m.count >= 6 && m.t >= 1.15) pMillionSeq = null;
    }
  }  for(let i = pBleeds.length - 1; i >= 0; i--){
    const b = pBleeds[i]; b.t -= dt; b.tick += dt;
    if(!b.en || b.en.hp <= 0 || b.t <= 0){ pBleeds.splice(i, 1); continue; }
    if(b.tick >= 0.5){
      b.tick = 0; const bd = Math.max(2, Math.round(b.dps * 0.5));
      if(typeof damageEnemy === "function") damageEnemy(b.en, bd, false, 0, 0); else b.en.hp -= bd;
      const dCol = b.anub ? "#a855f7" : "#ef4444";
      pFx.push({ type: "ring", x: b.en.x, y: b.en.y, r: (b.en.r || 16) + 14, life: 0.24, maxLife: 0.24, col: dCol });
      for(let q = 0; q < 3; q++){ pSparks.push({ x: b.en.x + (Math.random()-0.5)*22, y: b.en.y + (Math.random()-0.5)*16, vx: (Math.random()-0.5)*24, vy: b.anub ? (-40 - Math.random()*30) : (35 + Math.random()*30), r: 3.6, life: 0.38, maxLife: 0.38, col: dCol }); }
    }
  }
  for(let i = pWaltzClones.length - 1; i >= 0; i--){
    const w = pWaltzClones[i]; w.t += dt;
    if(w.mode === "cyclone"){
      if(!w.hit){
        w.hit = true; const r = 160;
        pFx.push({ type: "arc", x: w.x, y: w.y, ang: w.ang, r, spread: 3.14, life: 0.42, maxLife: 0.42, col: isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8" });
        pFx.push({ type: "ring", x: w.x, y: w.y, r, life: 0.36, maxLife: 0.36, col: "#facc15" });
        (state.enemies || new Array()).forEach(en => {
          if(en && en.hp > 0 && Math.hypot(en.x - w.x, en.y - w.y) <= r + (en.r || 16)){
            const ka = Math.atan2(en.y - w.y, en.x - w.x);
            if(typeof damageEnemy === "function") damageEnemy(en, w.dmg, true, 520, ka); else en.hp -= w.dmg;
            if(!en.isDummy){ en.kbVx = (en.kbVx || 0) + Math.cos(ka) * 520; en.kbVy = (en.kbVy || 0) + Math.sin(ka) * 520; }
            if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.4);
          }
        });
      }
      if(w.t >= w.dur) pWaltzClones.splice(i, 1);
    } else if(w.mode === "dash"){
      w.x += Math.cos(w.ang) * w.spd * dt; w.y += Math.sin(w.ang) * w.spd * dt;
      (state.enemies || new Array()).forEach(en => {
        if(!en || en.hp <= 0 || w.targets.includes(en)) return;
        if(Math.hypot(en.x - w.x, en.y - w.y) <= (en.r || 16) + 38){
          w.targets.push(en);
          if(typeof damageEnemy === "function") damageEnemy(en, Math.round(w.dmg * 0.35), false, 0, w.ang); else en.hp -= Math.round(w.dmg * 0.35);
          if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 1.35);
        }
      });
      if(w.t >= w.dashDur){ w.mode = "cage"; w.t = 0; }
    } else {
      w.tick -= dt;
      w.targets.forEach(en => { if(en && en.hp > 0 && (en.superArmor || 0) <= 0){ en.vx = 0; en.vy = 0; en.stun = Math.max(en.stun || 0, 0.25); } });
      if(w.tick <= 0 && w.count < 5){
        w.tick = 0.13; w.count++; const isLast = w.count === 5;
        const td = Math.max(2, Math.round(w.dmg * (isLast ? 0.4 : 0.12)));
        w.targets.forEach(en => {
          if(!en || en.hp <= 0) return;
          const sa = Math.random() * 6.283, len = isLast ? 130 : 90;
          pFx.push({ type: "lance", x: en.x - Math.cos(sa)*(len*0.5), y: en.y - Math.sin(sa)*(len*0.5), ang: sa, len, w: isLast ? 15 : 10, life: 0.26, maxLife: 0.26, col: isLast ? "#facc15" : "#38bdf8" });
          if(typeof damageEnemy === "function") damageEnemy(en, td, isLast, isLast ? 240 : 0, w.ang); else en.hp -= td;
        });
      }
      if(w.count >= 5 && w.t >= 0.9) pWaltzClones.splice(i, 1);
    }
  }  for(let i = pMirages.length - 1; i >= 0; i--){ pMirages[i].life -= dt; if(pMirages[i].life <= 0) pMirages.splice(i, 1); }
  for(let i = pBounceTrails.length - 1; i >= 0; i--){ pBounceTrails[i].life -= dt; if(pBounceTrails[i].life <= 0) pBounceTrails.splice(i, 1); }
  for(let i = pSparks.length - 1; i >= 0; i--){ const sp = pSparks[i]; sp.life -= dt; sp.x += sp.vx * dt; sp.y += sp.vy * dt; if(sp.life <= 0) pSparks.splice(i, 1); }
  for(let i = pFx.length - 1; i >= 0; i--){ const fx = pFx[i]; fx.life -= dt; if(fx.vx){ fx.x += fx.vx * dt; fx.y += fx.vy * dt; fx.rot += 12 * dt; } if(fx.life <= 0) pFx.splice(i, 1); }
};
window.drawPolnareffVFX = function(ctx){ if(!isPolnareffPlayer()) return;
  const p = state.player, nowDot = performance.now() * 0.005;
  pBleeds.forEach(b => {
    if(!b.en || b.en.hp <= 0) return;
    const er = (b.en.r || 16) + 8, col = b.anub ? "#a855f7" : "#ef4444", sub = b.anub ? "#f43f5e" : "#fca5a5";
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.globalAlpha = 0.78;
    ctx.strokeStyle = col; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(b.en.x, b.en.y, er + Math.sin(nowDot * 2) * 2.5, 0, 6.283); ctx.stroke();
    if(b.anub){
      const st = b.stacks || 1;
      for(let k = 0; k < st; k++){
        const oa = nowDot * 1.4 + (k / st) * 6.283, ox = b.en.x + Math.cos(oa) * (er + 3), oy = b.en.y + Math.sin(oa) * (er + 3);
        ctx.fillStyle = "#e879f9"; ctx.beginPath(); ctx.arc(ox, oy, 3.8, 0, 6.283); ctx.fill();
      }
    } else {
      ctx.strokeStyle = sub; ctx.lineWidth = 2.2;
      new Array(-0.6, 0.6).forEach(sa => { ctx.beginPath(); ctx.moveTo(b.en.x - Math.cos(sa)*er*0.7, b.en.y - Math.sin(sa)*er*0.7); ctx.lineTo(b.en.x + Math.cos(sa)*er*0.7, b.en.y + Math.sin(sa)*er*0.7); ctx.stroke(); });
    }
    ctx.restore();
  });
  pBounceTrails.forEach(tr => {
    const a = Math.max(0, tr.life / tr.maxLife);
    ctx.save(); ctx.globalAlpha = a; ctx.lineCap = "round"; ctx.shadowColor = tr.col; ctx.shadowBlur = 18;
    ctx.strokeStyle = tr.col; ctx.lineWidth = 12 * a; ctx.beginPath(); ctx.moveTo(tr.x1, tr.y1); ctx.lineTo(tr.x2, tr.y2); ctx.stroke();
    ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 6 * a; ctx.beginPath(); ctx.moveTo(tr.x1, tr.y1); ctx.lineTo(tr.x2, tr.y2); ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.5 * a; ctx.beginPath(); ctx.moveTo(tr.x1, tr.y1); ctx.lineTo(tr.x2, tr.y2); ctx.stroke();
    ctx.restore();
  });
  if(pBladeProj){
    const b = pBladeProj, t = performance.now() * 0.01;
    ctx.save(); ctx.lineCap = "round";
    if(b.state === "fly" || b.state === "recall"){
      const anubV = isAnubisPolnareffSelected(); ctx.shadowColor = anubV ? "#a855f7" : "#38bdf8"; ctx.shadowBlur = 18; ctx.strokeStyle = anubV ? "#a855f7" : "#38bdf8"; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(b.lastX, b.lastY); ctx.lineTo(b.x, b.y); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(b.lastX, b.lastY); ctx.lineTo(b.x, b.y); ctx.stroke();
    } else if(b.state === "stuck" && p){
      ctx.strokeStyle = "rgba(250,204,21,0.35)"; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(b.x, b.y, 26 + Math.sin(t)*5, 0, 6.283); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(b.x, b.y, 18 - Math.sin(t)*3, 0, 6.283); ctx.stroke();
    }
    ctx.translate(b.x, b.y); ctx.rotate(b.ang); const anubB = isAnubisPolnareffSelected(); ctx.shadowColor = anubB ? "#a855f7" : "#38bdf8"; ctx.shadowBlur = 16;
    ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = anubB ? "#a855f7" : "#38bdf8"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-22, -3.5); ctx.lineTo(34, 0); ctx.lineTo(-22, 3.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(-16, -1.4); ctx.lineTo(32, 0); ctx.lineTo(-16, 1.4); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  for(let i = pGhostBlades.length - 1; i >= 0; i--){
    const gb = pGhostBlades[i]; gb.life -= 0.016; gb.x += gb.vx * 0.016; gb.y += gb.vy * 0.016;
    if(gb.x <= 34 || gb.x >= canvas.width - 34){ gb.vx *= -1; gb.lx = gb.x; gb.ly = gb.y; gb.bounces--; }
    if(gb.y <= 106 || gb.y >= canvas.height - 102){ gb.vy *= -1; gb.lx = gb.x; gb.ly = gb.y; gb.bounces--; }
    gb.ang = Math.atan2(gb.vy, gb.vx);
    if(gb.life <= 0 || gb.bounces < 0){ pGhostBlades.splice(i, 1); continue; }
    ctx.save(); ctx.globalAlpha = 0.72; const anubG = isAnubisPolnareffSelected(); ctx.shadowColor = anubG ? "#a855f7" : "#38bdf8"; ctx.shadowBlur = 14;
    ctx.strokeStyle = anubG ? "#a855f7" : "#38bdf8"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(gb.lx, gb.ly); ctx.lineTo(gb.x, gb.y); ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(gb.lx, gb.ly); ctx.lineTo(gb.x, gb.y); ctx.stroke();
    ctx.translate(gb.x, gb.y); ctx.rotate(gb.ang); ctx.scale(0.72, 0.72);
    ctx.fillStyle = anubG ? "#a855f7" : "#38bdf8"; ctx.beginPath(); ctx.moveTo(-20, -3); ctx.lineTo(30, 0); ctx.lineTo(-20, 3); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  pWaltzClones.forEach(w => {
    ctx.save(); ctx.translate(w.x, w.y); ctx.rotate(w.mode === "cyclone" ? (w.ang + (w.t / w.dur) * 6.283) : w.ang);
    const an = isAnubisPolnareffSelected(); ctx.globalAlpha = 0.72; ctx.shadowColor = an ? "#a855f7" : "#38bdf8"; ctx.shadowBlur = 16;
    ctx.fillStyle = an ? "#6b21a8" : "#0284c7"; ctx.strokeStyle = an ? "#eab308" : "#7dd3fc"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-8, -14, 16, 28, 6); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(3, 0, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
    if(w.mode === "cyclone"){ ctx.beginPath(); ctx.roundRect(4, -5, 34, 10, 4); ctx.fill(); ctx.stroke(); }
    else { ctx.fillStyle = "#e0f2fe"; ctx.beginPath(); ctx.moveTo(14, -1.8); ctx.lineTo(72, 0); ctx.lineTo(14, 1.8); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  });  pMirages.forEach(m => {
    const a = Math.max(0.2, m.life / m.maxLife);
    ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.ang); ctx.globalAlpha = a * 0.62;
    ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 16; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 24, 0, 6.283 * a); ctx.stroke();
    ctx.fillStyle = "#0284c7"; ctx.beginPath(); ctx.roundRect(-8, -14, 16, 28, 6); ctx.fill();
    ctx.beginPath(); ctx.arc(3, 0, 8.2, 0, 6.283); ctx.fill();
    if(!pBladeProj){ ctx.fillStyle = "#e0f2fe"; ctx.beginPath(); ctx.moveTo(14, -1.8); ctx.lineTo(68, 0); ctx.lineTo(14, 1.8); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  });
  if(pArmorOffT > 0 && p){
    const m1Ext = p.standExtend > 0 ? Math.sin(Math.min(1, Math.max(0, 1 - p.standExtend / 0.35)) * 3.14159) * 26 : (p.barrageTimer > 0 ? 18 : 0);
    new Array(-1, 1).forEach(sd => {
      const ox = p.x - Math.sin(p.angle) * sd * 30, oy = p.y + Math.cos(p.angle) * sd * 30;
      ctx.save(); ctx.translate(ox, oy); ctx.rotate(p.angle); ctx.scale(0.72, 0.72); ctx.globalAlpha = 0.6;
      const an = isAnubisPolnareffSelected(); ctx.shadowColor = an ? "#f43f5e" : "#38bdf8"; ctx.shadowBlur = 16; ctx.fillStyle = an ? "#7e22ce" : "#0284c7"; ctx.strokeStyle = an ? "#fda4af" : "#7dd3fc"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-8, -14, 16, 28, 6); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(3, 0, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-2, 11, 14 + m1Ext, 6, 3); ctx.fill();
      if(!pBladeProj){ ctx.fillStyle = "#e0f2fe"; ctx.beginPath(); ctx.moveTo(15 + m1Ext, -1.8); ctx.lineTo(72 + m1Ext, 0); ctx.lineTo(15 + m1Ext, 1.8); ctx.closePath(); ctx.fill(); }
      ctx.restore();
    });
  }
  pFx.forEach(fx => {
    const a = Math.max(0, fx.life / fx.maxLife);
    ctx.save(); ctx.globalAlpha = a; ctx.lineCap = "round"; const dCol = fx.col || (isAnubisPolnareffSelected() ? "#a855f7" : "#38bdf8"); ctx.shadowColor = dCol; ctx.shadowBlur = 16;
    if(fx.type === "lance"){
      ctx.translate(fx.x, fx.y); ctx.rotate(fx.ang);
      const lg = ctx.createLinearGradient(0, 0, fx.len, 0); lg.addColorStop(0, "rgba(56,189,248,0)"); lg.addColorStop(0.65, fx.col || "#38bdf8"); lg.addColorStop(1, "#ffffff");
      ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(fx.len * 0.85, -fx.w * 0.75 * a); ctx.lineTo(fx.len, 0); ctx.lineTo(fx.len * 0.85, fx.w * 0.75 * a); ctx.lineTo(0, 3); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(fx.len * 0.15, -fx.w * 0.22 * a); ctx.lineTo(fx.len * 0.98, 0); ctx.lineTo(fx.len * 0.15, fx.w * 0.22 * a); ctx.closePath(); ctx.fill();
    } else if(fx.type === "arc"){
      ctx.strokeStyle = dCol; ctx.lineWidth = 20 * a; ctx.beginPath(); ctx.arc(fx.x, fx.y, fx.r, fx.ang - fx.spread, fx.ang + fx.spread); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 5.5 * a; ctx.beginPath(); ctx.arc(fx.x, fx.y, fx.r * 0.94, fx.ang - fx.spread * 0.88, fx.ang + fx.spread * 0.88); ctx.stroke();
    } else if(fx.type === "shield" && p){
      ctx.translate(p.x, p.y); ctx.rotate(p.angle); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, fx.r, -1.3, 1.3); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, fx.r - 4, -1.2, 1.2); ctx.stroke();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, fx.r - 10, -1.1, 1.1); ctx.stroke();
    } else if(fx.type === "plate"){
      ctx.translate(fx.x, fx.y); ctx.rotate(fx.rot); ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-11, -6.5, 22, 13, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.fillRect(-8, -4.5, 16, 2.5);
    } else if(fx.type === "ring"){
      const rr = fx.r * (1.15 - a * 0.45);
      ctx.strokeStyle = dCol; ctx.lineWidth = 6.5 * a; ctx.beginPath(); ctx.arc(fx.x, fx.y, rr, 0, 6.283); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.2 * a; ctx.beginPath(); ctx.arc(fx.x, fx.y, rr * 0.94, 0, 6.283); ctx.stroke();
    } else if(fx.type === "ghost"){
      ctx.globalAlpha = a * 0.55; ctx.fillStyle = dCol; ctx.beginPath(); ctx.ellipse(fx.x, fx.y, 18, 22, fx.ang, 0, 6.283); ctx.fill();
    }
    ctx.restore();
  });
  pSparks.forEach(sp => {
    const a = Math.max(0, sp.life / sp.maxLife), sr = sp.r * 2.2 * a;
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = sp.col; ctx.shadowBlur = 12; ctx.fillStyle = sp.col;
    ctx.beginPath(); ctx.moveTo(sp.x, sp.y - sr); ctx.lineTo(sp.x + sr*0.35, sp.y - sr*0.35); ctx.lineTo(sp.x + sr, sp.y); ctx.lineTo(sp.x + sr*0.35, sp.y + sr*0.35); ctx.lineTo(sp.x, sp.y + sr); ctx.lineTo(sp.x - sr*0.35, sp.y + sr*0.35); ctx.lineTo(sp.x - sr, sp.y); ctx.lineTo(sp.x - sr*0.35, sp.y - sr*0.35); ctx.closePath(); ctx.fill();
    ctx.restore();
  });
};
})();



































