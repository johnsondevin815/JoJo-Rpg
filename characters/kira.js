(function(){
const kqFx = new Array(), kqSparks = new Array(), kqBlood = new Array(), kqCraters = new Array(), kqBombs = new Map(), kqBleeds = new Map(), kqCoins = new Array(), kqPropBombs = new Set(), kqShas = new Array();
let kqSha = null, kqImpale = null, kqThumbT = 0, _inKqHit = false, _kqCoinDetCount = 0;
const isKosaku = () => !!(typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved("kira")); const kqClusters = new Array(), kqBubbles = new Array(), kqMines = new Array(), kqWindBlades = new Array(); let kqEcho = null, kqWindTick = 0; let kqSmash = null, kqDash = null, kqBtdT = 0, kqBtdHist = new Array(), kqBtdTick = 0; window.isKiraPlayer = () => { const ok = !!(typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "kira"); if(!ok && typeof state !== "undefined" && state && state.charId === "kira") state.charId = ""; return ok; };
window.resetKiraState = () => { kqFx.length = 0; kqSparks.length = 0; kqBlood.length = 0; kqCraters.length = 0; kqBleeds.clear(); kqBombs.clear(); kqCoins.length = 0; kqShas.length = 0; kqPropBombs.clear(); kqClusters.length = 0; kqBubbles.length = 0; kqMines.length = 0; kqWindBlades.length = 0; kqEcho = null; kqWindTick = 0; kqSmash = null; kqDash = null; kqBtdT = 0; kqBtdHist.length = 0; kqImpale = null; kqThumbT = 0; }; window.isKiraImpaling = () => !!(state && state.player && state.player.kiraImpaleLunge);
window.syncKqImpale = (en, phase, ang, dmg) => {
  if(!en) return;
  const ca = Math.cos(ang || 0), sa = Math.sin(ang || 0);
  if(phase === "hold"){
    if(Math.random() < 0.65) sprayKqBlood(en.x + ca * 14, en.y + sa * 14, ang, 3);
  } else if(phase === "finish"){
    kqFx.push({ type: "mach_kq", x: en.x, y: en.y, ang, r: 44, life: 0.28, maxLife: 0.28 });
    sprayKqBlood(en.x, en.y, ang, 16);
    for(let sp = 0; sp < 12; sp++){ const ea = ang + (Math.random()-0.5)*1.1, ev = 240 + Math.random()*260; kqSparks.push({ x: en.x, y: en.y, vx: Math.cos(ea)*ev, vy: Math.sin(ea)*ev, r: 5, life: 0.34, maxLife: 0.34, col: sp % 2 === 0 ? "#facc15" : "#f472b6" }); }
  } else {
    if(kqBombs.size >= 3 && !kqBombs.has(en)){ const first = kqBombs.keys().next().value; kqBombs.delete(first); }
    kqBombs.set(en, 6.0);
    const xr = state.stats?.kiraXRank || 0; kqBleeds.set(en, { t: 4.0 + xr * 2.0, tick: 0.45, dmg: Math.max(6, Math.round((dmg || 85) * 0.14)) }); if(state.stats?.kiraShaUq){ const p0 = state.player || en; const _xrSha = state.stats?.kiraXRank || 0, _vrSha = state.stats?.kiraVRank || 0; kqShas.push({ x: p0.x, y: p0.y, ang: ang || 0, life: 4.5 + _xrSha * 0.6, dmg: Math.round(52 * (state.stats?.dmgMult || 1) * (1 + _xrSha * 0.20 + _vrSha * 0.15)), blastsLeft: 3 + _xrSha, blastCd: 0.18, speed: 460, wheel: 0, mini: true, dropCoins: false }); }
    sprayKqBlood(en.x + ca * 16, en.y + sa * 16, ang, 18);
    
    kqFx.push({ type: "pierce_hand", x: en.x, y: en.y, ang, life: 0.50, maxLife: 0.50 });
    for(let sp = 0; sp < 10; sp++){ const ea = ang + (Math.random()-0.5)*0.8, ev = 220 + Math.random()*240; kqSparks.push({ x: en.x + ca*18, y: en.y + sa*18, vx: Math.cos(ea)*ev, vy: Math.sin(ea)*ev, r: 4.5, life: 0.32, maxLife: 0.32, col: sp % 2 === 0 ? "#ffffff" : "#f472b6" }); }
  }
}; 
function drawKqSkullEmblem(ctx, r, fill, stroke){
  ctx.save();
  ctx.fillStyle = fill || "#facc15"; ctx.strokeStyle = stroke || "#831843"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -r * 0.12, r * 0.78, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-r * 0.45, r * 0.32, r * 0.9, r * 0.48, 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-r * 0.65, -r * 0.55); ctx.lineTo(-r * 0.85, -r * 1.15); ctx.lineTo(-r * 0.25, -r * 0.78); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(r * 0.65, -r * 0.55); ctx.lineTo(r * 0.85, -r * 1.15); ctx.lineTo(r * 0.25, -r * 0.78); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#18181b";
  ctx.beginPath(); ctx.arc(-r * 0.28, -r * 0.15, r * 0.18, 0, 6.283); ctx.arc(r * 0.28, -r * 0.15, r * 0.18, 0, 6.283); ctx.fill();
  ctx.restore();
}
function sprayKqBlood(x, y, ang, cnt){
  for(let i = 0; i < cnt; i++){
    const a = ang + (Math.random() - 0.5) * 1.15, sp = 110 + Math.random() * 240;
    kqBlood.push({ x, y, vx: Math.cos(a)*sp, vy: Math.sin(a)*sp - 45, vz: 60 + Math.random()*90, z: 10, r: 3.2 + Math.random()*3.2, life: 0.55 + Math.random()*0.35, maxLife: 0.9, col: i % 3 === 0 ? "#ef4444" : (i % 2 === 0 ? "#dc2626" : "#991b1b") });
  }
}window.spawnKqBlast = spawnKqBlast; window.playKqExplosionSFX = playKqExplosionSFX; window.drawKiraCoinModel = function(ctx, x, y, tx, rad){
  const now = performance.now() * 0.001, glint = Math.sin(now * 3 + (tx || x) * 0.1);
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = "rgba(244,114,182,0.34)"; ctx.lineWidth = 1.3; ctx.setLineDash(new Array(4, 4));
  ctx.beginPath(); ctx.arc(0, 0, rad || 24, 0, 6.283); ctx.stroke(); ctx.setLineDash(new Array());
  ctx.scale(0.85, 0.85);
  ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(2, 3, 11, 9, 0, 0, 6.283); ctx.fill();
  const cg = ctx.createLinearGradient(-10, -10, 10, 10);
  cg.addColorStop(0, "#fef9c3"); cg.addColorStop(0.5, "#facc15"); cg.addColorStop(1, "#b45309");
  ctx.fillStyle = cg; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, 0, 10.5, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(0, 0, 8.0, 0, 6.283); ctx.stroke();
  ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#854d0e"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(0, 0, 2.8, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#713f12"; ctx.font = "900 5.5px sans-serif"; ctx.textAlign = "center";
  ctx.fillText("100", 0, -4.2); ctx.fillText("YEN", 0, 7.6);
  if(glint > 0.4){ ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.beginPath(); ctx.arc(-4.5, -4.5, 2.2, 0, 6.283); ctx.fill(); }
  ctx.restore();
};
window.drawKiraShaModel = function(ctx, x, y, ang, wheel, tgt){
  if(tgt && tgt.hp > 0){
    ctx.save(); ctx.strokeStyle = "rgba(239,68,68,0.45)"; ctx.lineWidth = 1.8; ctx.setLineDash(new Array(6, 6));
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tgt.x, tgt.y); ctx.stroke(); ctx.setLineDash(new Array()); ctx.restore();
  }
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang || 0);
  ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(-1, 2, 18, 16, 0, 0, 6.283); ctx.fill();
  const trOff = (wheel || 0) % 5;
  new Array(-13.5, 8.0).forEach(ty => {
    ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(-11, ty, 20, 5.5, 2.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#71717a";
    for(let tx = -9 + trOff; tx < 8; tx += 5) ctx.fillRect(tx, ty + 0.8, 2.2, 3.9);
  });
  const domeGrad = ctx.createRadialGradient(-13, -1, 1, -13, 0, 6.5);
  domeGrad.addColorStop(0, "#fef08a"); domeGrad.addColorStop(0.6, "#f59e0b"); domeGrad.addColorStop(1, "#92400e");
  ctx.fillStyle = domeGrad; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(-13, 0, 6.0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#15803d"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.roundRect(-11, -5.5, 5.5, 11, 2.2); ctx.fill(); ctx.stroke();
  const shellGrad = ctx.createLinearGradient(-10, 0, 10, 0);
  shellGrad.addColorStop(0, "#155e75"); shellGrad.addColorStop(0.5, "#06b6d4"); shellGrad.addColorStop(1, "#67e8f9");
  ctx.fillStyle = shellGrad; ctx.strokeStyle = "#083344"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(-1, 0, 12.5, 14.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#0e7490"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-8, -11); ctx.quadraticCurveTo(-2, -13, 4, -10); ctx.moveTo(-8, 11); ctx.quadraticCurveTo(-2, 13, 4, 10); ctx.moveTo(-4, -13.5); ctx.lineTo(-4, 13.5); ctx.stroke();
  ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.roundRect(7, -4.5, 8.5, 9.0, 2.5); ctx.fill(); ctx.stroke();
  const skullGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 13);
  skullGrad.addColorStop(0, "#cbd5e1"); skullGrad.addColorStop(0.55, "#f8fafc"); skullGrad.addColorStop(1, "#ffffff");
  ctx.fillStyle = skullGrad; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(5.5, 0, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2, -7.2); ctx.lineTo(10.5, -10.8); ctx.lineTo(8.2, -4.2); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2, 7.2); ctx.lineTo(10.5, 10.8); ctx.lineTo(8.2, 4.2); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(8.2, -3.2, 2.2, 0, 6.283); ctx.arc(8.2, 3.2, 2.2, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(8.6, -3.2, 1.1, 0, 6.283); ctx.arc(8.6, 3.2, 1.1, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 0.9;
  ctx.fillRect(1.5, -1.0, 6.5, 2.0); ctx.fillRect(5.2, -2.8, 1.8, 5.6);
  ctx.restore();
};
function playKqExplosionSFX(){
  try {
    const ac = (typeof HFTFAudio !== "undefined" && HFTFAudio.ctx) ? HFTFAudio.ctx : (window._kqAc || (window._kqAc = new (window.AudioContext || window.webkitAudioContext)()));
    if(ac.state === "suspended") ac.resume();
    const now = ac.currentTime;
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = "sine"; osc.frequency.setValueAtTime(145, now); osc.frequency.exponentialRampToValueAtTime(28, now + 0.42);
    g.gain.setValueAtTime(0.45, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.connect(g); g.connect(ac.destination); osc.start(now); osc.stop(now + 0.46);
    const len = Math.floor(ac.sampleRate * 0.48), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.6);
    const ns = ac.createBufferSource(), flt = ac.createBiquadFilter(), ng = ac.createGain();
    ns.buffer = buf; flt.type = "lowpass"; flt.frequency.setValueAtTime(1100, now); flt.frequency.exponentialRampToValueAtTime(160, now + 0.48);
    ng.gain.setValueAtTime(0.38, now); ng.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    ns.connect(flt); flt.connect(ng); ng.connect(ac.destination); ns.start(now);
  } catch(e){}
}function spawnKqBlast(x, y, rad, dmg, col, isChain){ playKqExplosionSFX(); const s = state.stats || {}, vr = s.kiraVRank || 0; rad = Math.round(rad * (1 + vr * 0.25));
  kqCraters.push({ x, y, r: rad * 0.78, life: 2.4, maxLife: 2.4, ang: Math.random() * 6.283 });
  const clouds = new Array();
  for(let p = 0; p < 14; p++){
    const pa = (p / 14) * 6.283 + (Math.random() - 0.5) * 0.35, dist = (0.15 + Math.random() * 0.55) * rad;
    const tone = p < 4 ? "#1e1b4b" : (p < 8 ? "#db2777" : (p < 11 ? "#f97316" : "#fde047"));
    clouds.push({ dx: Math.cos(pa)*dist, dy: Math.sin(pa)*dist, sr: (0.28 + Math.random() * 0.26) * rad, c: tone, dark: p < 4 });
  }
  const bolts = new Array();
  for(let b = 0; b < 8; b++) bolts.push({ a: (b / 8) * 6.283 + Math.random() * 0.4, zig: (Math.random() - 0.5) * 0.5 });
  kqFx.push({ type: "yba_boom", x, y, r: rad, clouds, bolts, tilt: Math.random() * 3.14, life: 0.56, maxLife: 0.56, col: col || "#ec4899" });
  for(let i = 0; i < 24; i++){
    const a = (i / 24) * 6.283 + Math.random() * 0.25, sp = 180 + Math.random() * 320;
    kqSparks.push({ x, y, vx: Math.cos(a)*sp, vy: Math.sin(a)*sp, r: 4.5 + Math.random()*4, life: 0.48, maxLife: 0.48, chunk: i % 4 === 0, col: i % 4 === 0 ? "#18181b" : (i % 3 === 0 ? "#ffffff" : (i % 2 === 0 ? "#f97316" : "#f472b6")) });
  }
  if(dmg > 0){
    _inKqHit = true;
    try {
      (state.enemies || new Array()).forEach(en => {
        if(!en || en.hp <= 0) return;
        if(Math.hypot(en.x - x, en.y - y) <= rad + (en.r || 16)){
          const ang = Math.atan2(en.y - y, en.x - x);
          const _wasAlive = en.hp > 0; if(typeof damageEnemy === "function") damageEnemy(en, dmg, true, 540, ang); else en.hp -= dmg; if(_wasAlive && en.hp <= 0 && !en.isDummy && !isKosaku() && typeof selectedArc !== "undefined" && selectedArc && selectedArc.id !== "dummy" && typeof JoJoEvolutions !== "undefined") JoJoEvolutions.addProgress("kira", 1);
          if((en.superArmor || 0) <= 0){ en.stun = Math.max(en.stun || 0, 0.85); en.kbVx = (en.kbVx || 0) + Math.cos(ang) * 440; en.kbVy = (en.kbVy || 0) + Math.sin(ang) * 440; }
        }
      });
    } finally { _inKqHit = false; }
  }
  state.shake = Math.max(state.shake || 0, 17);
  if(!isChain && state.stats?.kiraChain && dmg > 0){
    for(let cl = 0; cl < 3; cl++){
      const ca2 = (cl / 3) * 6.283 + Math.random() * 0.7, cd2 = 34 + Math.random() * 44;
      const clx = x + Math.cos(ca2) * cd2, cly = y + Math.sin(ca2) * cd2, clDmg = Math.max(8, Math.round(dmg * 0.32));
      setTimeout(() => {
        kqFx.push({ type: "mach_kq", x: clx, y: cly, ang: ca2, r: 46, life: 0.22, maxLife: 0.22 });
        for(let sp = 0; sp < 6; sp++){ const ea = Math.random() * 6.283, ev = 140 + Math.random() * 160; kqSparks.push({ x: clx, y: cly, vx: Math.cos(ea)*ev, vy: Math.sin(ea)*ev, r: 3.5, life: 0.24, maxLife: 0.24, col: sp % 2 === 0 ? "#facc15" : "#f472b6" }); }
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_light");
        _inKqHit = true;
        try {
          (state.enemies || new Array()).forEach(en => {
            if(en && en.hp > 0 && Math.hypot(en.x - clx, en.y - cly) <= 58 + (en.r || 16)){
              if(typeof damageEnemy === "function") damageEnemy(en, clDmg, false, 0, ca2); else en.hp -= clDmg;
            }
          });
        } finally { _inKqHit = false; }
      }, (cl + 1) * 70);
    }
    const cDmg = Math.round(dmg * 0.45);
    (state.enemies || new Array()).forEach(en => {
      if(en && en.hp > 0 && Math.hypot(en.x - x, en.y - y) > rad * 0.55 && Math.hypot(en.x - x, en.y - y) <= 185){
        kqFx.push({ type: "chain_arc", x1: x, y1: y, x2: en.x, y2: en.y, life: 0.34, maxLife: 0.34 });
        spawnKqBlast(en.x, en.y, 95, cDmg, "#e879f9", true);
      }
    });
    const cw = canvas.clientWidth || 1280, ch = canvas.clientHeight || 720, baseA = Math.random() * 6.283;
    _kqCoinDetCount++; for(let c2 = 0; c2 < (_kqCoinDetCount % 2 === 0 ? 1 : 0); c2++){
      let bx = x, by = y;
      for(let tr = 0; tr < 8; tr++){
        const ca = baseA + c2 * Math.PI + (tr * 0.45), dist = 115 + (tr % 3) * 18;
        const cx = Math.max(54, Math.min(cw - 54, x + Math.cos(ca) * dist));
        const cy = Math.max(116, Math.min(ch - 112, y + Math.sin(ca) * dist));
        bx = cx; by = cy;
        if(!kqCoins.some(oc => Math.hypot(oc.tx - cx, oc.ty - cy) < 52)) break;
      }
      kqCoins.push({ x, y, tx: bx, ty: by, t: 0, armT: 0.26, life: 9.0, dmg: Math.round(36 * (state.stats?.dmgMult || 1)) });
    }
  }
}
window.onKiraM1Swing = function(p, step, range){
  if(!isKiraPlayer() || !p) return;
  kqFx.push({ type: "kq_m1", x: p.x, y: p.y, ang: p.angle, step, r: range, life: 0.22, maxLife: 0.22 });
  if(state.stats?.kiraChain && state.props){
    const hx = p.x + Math.cos(p.angle) * (range * 0.68), hy = p.y + Math.sin(p.angle) * (range * 0.68);
    state.props.forEach(pr => {
      if(pr && !pr.destroyed && pr.hp > 0 && !kqPropBombs.has(pr) && Math.hypot(pr.x - hx, pr.y - hy) <= range * 0.65 + (pr.r || 24)){
        kqPropBombs.add(pr);
        kqFx.push({ type: "skull_ring", x: pr.x, y: pr.y, r: 36, life: 0.3, maxLife: 0.3 });
        if(typeof addFloater === "function") addFloater(pr.x, pr.y - 24, "PROP TRANSMUTED! [V]", "#f472b6");
      }
    });
  }
};
function addKosakuBombStack(en, addAmt){
  if(!en || en.hp <= 0) return;
  if(!isKosaku()){
    if(kqBombs.size >= 3 && !kqBombs.has(en)){ const first = kqBombs.keys().next().value; kqBombs.delete(first); }
    kqBombs.set(en, { t: 6.0, stacks: 1 });
    kqFx.push({ type: "skull_ring", x: en.x, y: en.y, r: (en.r || 16) + 18, life: 0.3, maxLife: 0.3 });
    if(typeof addFloater === "function") addFloater(en.x, en.y - 34, "PRIMARY BOMB TOUCH! [V]", "#f472b6");
    return;
  }
  const cur = kqBombs.get(en) || { t: 6.5, stacks: 0 };
  const maxSt = 6 + ((typeof state !== "undefined" && state && state.stats && state.stats.kosZRank) || 0); const nxt = Math.min(maxSt, (cur.stacks || 0) + (addAmt || 1));
  kqBombs.set(en, { t: 6.5, stacks: nxt });
  kqFx.push({ type: "skull_ring", x: en.x, y: en.y, r: (en.r || 16) + 14 + nxt * 3, life: 0.25, maxLife: 0.25 });
  if(typeof addFloater === "function") addFloater(en.x, en.y - 34, "BOMB STACK x" + nxt + " [V]", "#f472b6");
}
function triggerKosakuHostLoop(en){
  if(!en || !en._kosHost || en._kosHost.cd > 0) return;
  en._kosHost.cd = 1.45;
  (state.enemies || new Array()).forEach(oe => {
    if(oe && oe !== en && oe.hp > 0 && Math.hypot(oe.x - en.x, oe.y - en.y) <= 165){
      oe.x = en.x + (Math.random() - 0.5) * 26;
      oe.y = en.y + (Math.random() - 0.5) * 26;
      oe.stun = Math.max(oe.stun || 0, 0.85);
    }
  });
  const baseB = Math.round(52 * ((state.stats && state.stats.dmgMult) || 1) * ((state.stats && state.stats.skillDmgMult) || 1));
  spawnKqBlast(en.x, en.y, 115, baseB, "#e879f9", false);
  for(let c = 0; c < 4; c++){
    const ca = (c / 4) * 6.283 + 0.3, cd = 76;
    kqClusters.push({ x: en.x, y: en.y, tx: en.x + Math.cos(ca) * cd, ty: en.y + Math.sin(ca) * cd, t: 0, delay: 0.12 + c * 0.12, dmg: Math.round(baseB * 0.35) });
  }
  if(typeof addFloater === "function") addFloater(en.x, en.y - 38, "BOMB HOST: TIME LOOP!!", "#f0abfc");
}
window.onKiraEnemyHit = function(en, step, baseDmg, isM1){
  if(_inKqHit || !isKiraPlayer() || !en || en.hp <= 0) return;
  const p = state && state.player;
  if(isKosaku() && en._kosHost) triggerKosakuHostLoop(en);
  if(isKosaku() && p && (p.barrageTimer || 0) > 0){
    const now = performance.now();
    if(!en._kqBarT || now - en._kqBarT >= 140){ en._kqBarT = now; addKosakuBombStack(en, 1); }
    return;
  }
  if(isM1 && step === 3) addKosakuBombStack(en, 1);
};
window.handleKiraSkill = function(key, sk, ang){
  if(!isKiraPlayer() || !state.player || key === "Z") return false;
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
      const cut = (key === "X" ? (s.kiraXRank || 0) * 1.0 : (key === "V" ? (s.kiraVRank || 0) * 0.5 : 0)); if(p.cds) p.cds[key] = Math.max(0.8, ((sk.cd || 6) - cut) * cdrMult);
    }
  }
  if(isKosaku() && p && p.cds){
      if(key === "X" && s.kosXRank) p.cds.X = Math.max(1.5, (p.cds.X || 0) - s.kosXRank * 1.0);
      if(key === "C" && s.kosCRank) p.cds.C = Math.max(2.0, (p.cds.C || 0) - s.kosCRank * 1.2);
      if(key === "V" && s.kosVRank) p.cds.V = Math.max(1.2, (p.cds.V || 0) - s.kosVRank * 0.6);
    }
  if(key === "X"){
    const dmg = Math.round((sk.dmg || 52) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (1 + ((isKosaku() ? s.kosXRank : s.kiraXRank) || 0) * 0.22));
    if(isKosaku()){
      p._kosAnim = { type: "thumb", t: 0, dur: 0.46, fired: false, ang: ang, dmg: Math.round(dmg * 0.92) };
      if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "MEASURING DISTANCE...", "#6ee7b7");
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ui");
      return true;
    }
    kqImpale = { t: 0, dur: 0.22, holdT: 0, ang, dmg, pinned: null, hitSet: new Set() }; p.kiraImpaleLunge = { t: 0, dur: 0.22, ang: ang, spd: 1350, dmg: dmg };
    p.invuln = Math.max(p.invuln || 0, 0.72);
    kqFx.push({ type: "impale", x: p.x, y: p.y, ang, life: 0.36, maxLife: 0.36 });
    for(let m = 1; m <= 3; m++) kqFx.push({ type: "mach_kq", x: p.x + Math.cos(ang)*(m*46), y: p.y + Math.sin(ang)*(m*46), ang, r: 28, life: 0.26, maxLife: 0.26 });
    if(typeof addFloater === "function") addFloater(p.x, p.y - 30, "KILLER QUEEN IMPALE!", "#f472b6");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
    return true;
  }
  if(key === "C"){
    if(isKosaku()){
      let tgt = null, bd = 380 + ((s.kosCRank || 0) * 120);
      (state.enemies || new Array()).forEach(e => {
        if(e && e.hp > 0){
          const d = Math.hypot(e.x - p.x, e.y - p.y);
          if(d < bd){ bd = d; tgt = e; }
        }
      });
      const sa = tgt ? Math.atan2(tgt.y - p.y, tgt.x - p.x) : ang;
      p.angle = sa;
      const hitD = Math.round(((sk.dmg || 24) * 0.72) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (1 + ((s.kosCRank || 0) * 0.20)));
      kqDash = { sx: p.x, sy: p.y, ang: sa, tgt: tgt, t: 0, dur: 0.18, hitDmg: hitD, ghosts: new Array() };
      p.invuln = Math.max(p.invuln || 0, 0.35);
      if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "LOOK OVER HERE...!", "#f472b6");
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash");
      return true;
    }
    const cr = s.kiraCRank || 0, cnt = 6 + cr * 2;
    const dmg = Math.round((sk.dmg || 24) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (1 + cr * 0.25) * 0.72);
    const cw = canvas.clientWidth || 1280, ch = canvas.clientHeight || 720;
    for(let k = 0; k < cnt; k++){
      const sa = ang + (k - (cnt - 1) * 0.5) * 0.18, dist = 120 + (k % 3) * 58;
      const tx = Math.max(54, Math.min(cw - 54, p.x + Math.cos(sa) * dist));
      const ty = Math.max(116, Math.min(ch - 112, p.y + Math.sin(sa) * dist));
      kqCoins.push({ x: p.x, y: p.y, tx, ty, t: 0, armT: 0.24, life: 9.75, dmg });
    }
    if(typeof addFloater === "function") addFloater(p.x, p.y - 30, "COIN BOMB VOLLEY!", "#facc15");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    return true;
  }
  if(key === "V"){
    _kqCoinDetCount = 0; kqThumbT = 0.42;
    const vr = (isKosaku() ? s.kosVRank : s.kiraVRank) || 0, bDmg = Math.round(((sk.dmg || 68) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (1 + vr * 0.28)) * 0.72);
    if(isKosaku()){ p._kosAnim = { type: "click", t: 0, dur: 0.28 }; if(kqEcho && kqEcho.life > 0){ spawnKqBlast(kqEcho.x, kqEcho.y, 135, bDmg, "#e879f9", false); if(typeof addFloater === "function") addFloater(kqEcho.x, kqEcho.y - 30, "PHANTOM DETONATE!", "#f0abfc"); } }
    let detCnt = 0;
    for(const [en, info] of kqBombs.entries()){
      if(en && en.hp > 0){
        const st = (typeof info === "object" && info) ? (info.stacks || 1) : 1;
        detCnt += st;
        const mainD = isKosaku() ? Math.round(bDmg * 0.30 * st) : bDmg;
        spawnKqBlast(en.x, en.y, 125, mainD, "#ec4899", false);
        if(isKosaku()){
          for(let c = 0; c < st; c++){
            const ca = (c / st) * 6.283 + 0.35, cd = 68 + (c % 2) * 38;
            kqClusters.push({ x: en.x, y: en.y, tx: en.x + Math.cos(ca) * cd, ty: en.y + Math.sin(ca) * cd, t: 0, delay: 0.14 + c * 0.14, dmg: Math.round(bDmg * 0.28 * (1 + ((s.kosZRank || 0) * 0.18))) });
          }
        }
      }
    }
    kqBombs.clear();
    const _maxKqCoins = 18 + ((state.stats && state.stats.kiraCRank || 0) * 2); while(kqCoins.length > _maxKqCoins) kqCoins.shift();
    for(let i = kqCoins.length - 1; i >= 0; i--){
      const c = kqCoins[i];
      if(c && c.life > 0){ detCnt++; spawnKqBlast(c.x, c.y, 110, Math.round(bDmg * 0.78), "#facc15", false); kqCoins.splice(i, 1); }
    }
    for(const pr of kqPropBombs){
      if(pr && !pr.destroyed && pr.hp > 0){ detCnt++; spawnKqBlast(pr.x, pr.y, 125, Math.round(bDmg * 0.85), "#f472b6", false); pr.hp = 0; pr.destroyed = true; }
    }
    kqPropBombs.clear();
    if(typeof addFloater === "function") addFloater(p.x, p.y - 32, detCnt > 0 ? "KILLER QUEEN - DETONATE!" : "CLICK! (NO BOMBS)", "#f472b6");
    return true;
  }
  if(key === "R"){
    const cdrR = Math.max(0.35, (1 - (s.cdr || 0)) * (s.cdrMult || 1));
    if(isKosaku()){
      if(!state.debugInfCd){ if(p.ult < 100) return true; p.ult = 0; p.ultCd = Math.max(4, (sk.cd || 22) * cdrR); if(p.cds) p.cds.R = p.ultCd; }
      else { p.ult = 100; }
      p._kosAnim = { type: "click", t: 0, dur: 0.35 };
      p.invuln = Math.max(p.invuln || 0, 5.2);
      p._kosBtdShield = 6.5; if(s.kosBitesUq){ kqEcho = { x: p.x, y: p.y, ang: p.angle || 0, life: 7.5, barT: 0 }; if(typeof addFloater === "function") addFloater(p.x, p.y - 56, "TEMPORAL PHANTOM ECHO!!", "#f0abfc"); }
      if(state.projectiles) state.projectiles = state.projectiles.filter(pr => pr && pr.fromPlayer);
      const sx = p.x, sy = p.y;
      if(kqBtdHist.length > 0){
        const old = kqBtdHist[0];
        if(old){
          for(let g = 1; g <= 5; g++){
            const u = g / 5;
            kqFx.push({ type: "skull_ring", x: sx + (old.x - sx) * u, y: sy + (old.y - sy) * u, r: 24 + g * 5, life: 0.45 + g * 0.06, maxLife: 0.45 + g * 0.06 });
          }
          p.x = old.x; p.y = old.y;
          if(old.hp > p.hp) p.hp = Math.min(p.maxHp, old.hp);
        }
        p.stam = p.maxStam;
      }
      if(p.cds) new Array("Z", "X", "C").forEach(k => { p.cds[k] = 0; });
      const btdDmg = Math.round(((sk.dmg || 82) * 2.8) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (s.ultMult || 1));
      let victim = null, bd = 600;
      (state.enemies || new Array()).forEach(e => {
        if(e && e.hp > 0){
          const d = Math.hypot(e.x - p.x, e.y - p.y);
          if(d < bd){ bd = d; victim = e; }
          if(d <= 420){
            e.stun = Math.max(e.stun || 0, 2.8);
            addKosakuBombStack(e, 6);
            if(typeof damageEnemy === "function") damageEnemy(e, Math.round(btdDmg * 0.65), true, 320, Math.atan2(e.y - p.y, e.x - p.x));
          }
        }
      });
      if(state.effects){
        const w4 = (typeof canvas !== "undefined" && canvas) ? canvas.width : 1366;
        const h4 = (typeof canvas !== "undefined" && canvas) ? canvas.height : 768;
        const dummyBoss = { x: p.x, y: p.y, hp: 100, maxHp: 100, stun: 0 };
        state.effects.push({
          type: "kira_btd_rewind", isPlayerBtd: true, boss: dummyBoss, victim: victim,
          startKx: p.x, startKy: p.y, endKx: Math.round(w4 * 0.78), endKy: Math.round(h4 * 0.48),
          startPx: p.x, startPy: p.y, endPx: p.x, endPy: p.y,
          startHp: 100, targetHp: 100, dmg: btdDmg,
          eyeHit: false, ultDrained: true, boomStep: 0, life: 5.2, maxLife: 5.2
        });
      }
      if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "BITES THE DUST: TIMELINE REWOUND!!", "#f472b6");
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("timestop");
      return true;
    }
    if(!state.debugInfCd){ if(p.ult < 100) return true; p.ult = 0; p.ultCd = Math.max(4, (sk.cd || 22) * cdrR); if(p.cds) p.cds.R = p.ultCd; }
    else { p.ult = 100; }
    const shaD = Math.round(((sk.dmg || 82) * 2.25) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (s.ultMult || 1));
    const shaB = (s.kiraShaUq ? 6 : 3), shaS = (s.kiraShaUq ? 425 : 340); kqShas.push({ x: p.x + Math.cos(ang)*30, y: p.y + Math.sin(ang)*30, vx: Math.cos(ang)*140, vy: Math.sin(ang)*140, dmg: shaD, life: 8.5, warnT: 0, blastsLeft: shaB, blastCd: 0, wheel: 0, spd: shaS });
    if(typeof addFloater === "function") addFloater(p.x, p.y - 36, "SHEER HEART ATTACK!", "#38bdf8");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    return true;
  }
  return false;
};
window.stepKira = function(dt){
  if(!isKiraPlayer()) return; const s = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
  const p = state.player, now = performance.now();
  if(kqThumbT > 0) kqThumbT -= dt;
  if(p && p.barrageTimer > 0 && Math.random() < 0.72){ const ba = p.angle + (Math.random()-0.5)*0.95; kqFx.push({ type: "kq_fist", x: p.x + Math.cos(ba)*22, y: p.y + Math.sin(ba)*22, ang: ba, life: 0.16, maxLife: 0.16 }); }
  for(const [en, val] of kqBombs.entries()){
    const tv = (typeof val === "object" && val) ? val.t : val;
    if(!en || en.hp <= 0 || tv - dt <= 0) kqBombs.delete(en);
    else if(typeof val === "object" && val){ val.t = tv - dt; kqBombs.set(en, val); }
    else kqBombs.set(en, tv - dt);
  }
  if(isKosaku() && p){
    kqBtdTick -= dt;
    if(kqBtdTick <= 0){ kqBtdTick = 0.25; kqBtdHist.push({ x: p.x, y: p.y, hp: p.hp }); if(kqBtdHist.length > 20) kqBtdHist.shift(); }
  }
  if(p && p._kosAnim){
    p._kosAnim.t += dt;
    if(p._kosAnim.type === "thumb" && !p._kosAnim.fired && p._kosAnim.t >= 0.34){
      p._kosAnim.fired = true;
      const a0 = p._kosAnim.ang;
      const _launchAir = (ox, oy, oa) => {
        if(state.stats && state.stats.kosStrayUq){
          for(let m = -1; m <= 1; m++){
            const ma = oa + m * 0.34, md = 115 + Math.abs(m) * 35;
            kqMines.push({ sx: ox, sy: oy, tx: ox + Math.cos(ma) * md, ty: oy + Math.sin(ma) * md, x: ox, y: oy, t: 0, life: 8.5, trigT: 0, dmg: Math.round(p._kosAnim.dmg * 0.72) });
          }
        } else {
          kqBubbles.push({ x: ox + Math.cos(oa) * 34, y: oy + Math.sin(oa) * 34, vx: Math.cos(oa) * 440, vy: Math.sin(oa) * 440, dmg: p._kosAnim.dmg, life: 3.2 });
        }
      };
      _launchAir(p.x, p.y, a0);
      if(kqEcho && kqEcho.life > 0) _launchAir(kqEcho.x, kqEcho.y, Math.atan2((p.y + Math.sin(a0) * 260) - kqEcho.y, (p.x + Math.cos(a0) * 260) - kqEcho.x));
      kqFx.push({ type: "skull_ring", x: p.x + Math.cos(a0) * 32, y: p.y + Math.sin(a0) * 32, r: 28, life: 0.3, maxLife: 0.3 });
      if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "STRAY CAT AIR-BUBBLE!", "#6ee7b7");
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    }
    if(p._kosAnim.t >= p._kosAnim.dur) p._kosAnim = null;
  }
  for(let bi = kqBubbles.length - 1; bi >= 0; bi--){
    const bb = kqBubbles[bi]; bb.life -= dt;
    let near = null, bd = 320;
    (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - bb.x, e.y - bb.y); if(d < bd){ bd = d; near = e; } } });
    if(near){
      const ha = Math.atan2(near.y - bb.y, near.x - bb.x);
      bb.vx += (Math.cos(ha) * 460 - bb.vx) * Math.min(1, dt * 6.5);
      bb.vy += (Math.sin(ha) * 460 - bb.vy) * Math.min(1, dt * 6.5);
    }
    bb.x += bb.vx * dt; bb.y += bb.vy * dt;
    let hitEn = null;
    (state.enemies || new Array()).forEach(e => { if(!hitEn && e && e.hp > 0 && Math.hypot(e.x - bb.x, e.y - bb.y) <= (e.r || 18) + 22) hitEn = e; });
    if(hitEn || bb.life <= 0){
      if(hitEn) addKosakuBombStack(hitEn, 2 + ((state.stats && state.stats.kosXRank) || 0));
      spawnKqBlast(bb.x, bb.y, 118, bb.dmg, "#34d399", false);
      kqBubbles.splice(bi, 1);
    }
  }
  if(isKosaku() && p && state.stats && state.stats.kosStrayUq && (p.barrageTimer || 0) > 0){
    kqWindTick -= dt;
    if(kqWindTick <= 0){
      kqWindTick = 0.16;
      const wa = p.angle || 0, wd = Math.round(26 * (state.stats.dmgMult || 1) * (state.stats.barrageDmgMult || 1));
      kqWindBlades.push({ x: p.x + Math.cos(wa) * 28, y: p.y + Math.sin(wa) * 28, vx: Math.cos(wa) * 580, vy: Math.sin(wa) * 580, ang: wa, dmg: wd, life: 0.75, hitIds: {} });
    }
    if(state.projectiles){
      state.projectiles.forEach(pr => {
        if(pr && !pr.fromPlayer && Math.hypot(pr.x - p.x, pr.y - p.y) <= 52){
          pr.fromPlayer = true; pr.vx = -pr.vx * 1.45; pr.vy = -pr.vy * 1.45; pr.dmg = Math.round((pr.dmg || 20) * 1.8); pr.color = "#6ee7b7";
          kqFx.push({ type: "skull_ring", x: pr.x, y: pr.y, r: 22, life: 0.2, maxLife: 0.2 });
        }
      });
    }
  }
  for(let wi = kqWindBlades.length - 1; wi >= 0; wi--){
    const wb = kqWindBlades[wi]; wb.life -= dt; wb.x += wb.vx * dt; wb.y += wb.vy * dt;
    (state.enemies || new Array()).forEach(e => {
      if(e && e.hp > 0 && !wb.hitIds[e.id || (e.id = Math.random())] && Math.hypot(e.x - wb.x, e.y - wb.y) <= (e.r || 18) + 22){
        wb.hitIds[e.id] = true;
        if(typeof damageEnemy === "function") damageEnemy(e, wb.dmg, false, 140, wb.ang);
        addKosakuBombStack(e, 1);
      }
    });
    if(wb.life <= 0) kqWindBlades.splice(wi, 1);
  }
  for(let mi = kqMines.length - 1; mi >= 0; mi--){
    const mn = kqMines[mi]; mn.t += dt; mn.life -= dt;
    const u = Math.min(1, mn.t / 0.28);
    mn.x = mn.sx + (mn.tx - mn.sx) * (1 - (1 - u) * (1 - u));
    mn.y = mn.sy + (mn.ty - mn.sy) * (1 - (1 - u) * (1 - u));
    if(u >= 1){
      let near = null, bd = 140;
      (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - mn.x, e.y - mn.y); if(d < bd){ bd = d; near = e; } } });
      if(near || mn.trigT > 0){
        mn.trigT += dt;
        (state.enemies || new Array()).forEach(e => {
          if(e && e.hp > 0 && Math.hypot(e.x - mn.x, e.y - mn.y) <= 105){
            const pa = Math.atan2(mn.y - e.y, mn.x - e.x);
            e.x += Math.cos(pa) * 260 * dt; e.y += Math.sin(pa) * 260 * dt;
          }
        });
        if(mn.trigT >= 0.24){
          (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - mn.x, e.y - mn.y) <= 105) addKosakuBombStack(e, 2); });
          spawnKqBlast(mn.x, mn.y, 110, mn.dmg, "#34d399", false);
          kqMines.splice(mi, 1); continue;
        }
      }
    }
    if(mn.life <= 0) kqMines.splice(mi, 1);
  }
  (state.enemies || new Array()).forEach(e => {
    if(e && e._kosHost){
      e._kosHost.t -= dt; if(e._kosHost.cd > 0) e._kosHost.cd -= dt;
      if(e.hp <= 0){ triggerKosakuHostLoop(e); delete e._kosHost; }
      else if(e._kosHost.t <= 0) delete e._kosHost;
    }
  });
  if(kqEcho){
    kqEcho.life -= dt;
    if(p && (p.barrageTimer || 0) > 0){
      kqEcho.barT -= dt;
      if(kqEcho.barT <= 0){
        kqEcho.barT = 0.18;
        const ea = kqEcho.ang;
        kqFx.push({ type: "kq_fist", x: kqEcho.x + Math.cos(ea) * 24, y: kqEcho.y + Math.sin(ea) * 24, ang: ea, life: 0.16, maxLife: 0.16 });
        (state.enemies || new Array()).forEach(e => {
          if(e && e.hp > 0 && Math.hypot(e.x - kqEcho.x, e.y - kqEcho.y) <= 95){
            if(typeof damageEnemy === "function") damageEnemy(e, Math.round(18 * ((state.stats && state.stats.dmgMult) || 1)), false, 80, ea);
            addKosakuBombStack(e, 1);
          }
        });
      }
    }
    if(kqEcho.life <= 0) kqEcho = null;
  }
  if(kqBtdT > 0) kqBtdT = Math.max(0, kqBtdT - dt);
  if(p && p._kosBtdShield > 0){
    p._kosBtdShield = Math.max(0, p._kosBtdShield - dt);
    if(p.hp <= p.maxHp * 0.15){ p._kosBtdShield = 0; p.hp = Math.round(p.maxHp * 0.65); p.invuln = 1.6; spawnKqBlast(p.x, p.y, 260, 260, "#e879f9", false); if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "BITES THE DUST ACTIVATED!!", "#facc15"); }
  }
  if(kqDash && p){
    kqDash.t += dt; p.invuln = 0.25;
    const tgt = (kqDash.tgt && kqDash.tgt.hp > 0) ? kqDash.tgt : null;
    const tx = tgt ? (tgt.x - Math.cos(kqDash.ang) * 28 - Math.sin(kqDash.ang) * 10) : (kqDash.sx + Math.cos(kqDash.ang) * 240);
    const ty = tgt ? (tgt.y - Math.sin(kqDash.ang) * 28 + Math.cos(kqDash.ang) * 10) : (kqDash.sy + Math.sin(kqDash.ang) * 240);
    const u = Math.min(1, kqDash.t / kqDash.dur);
    const ease = 1 - (1 - u) * (1 - u);
    p.x = kqDash.sx + (tx - kqDash.sx) * ease;
    p.y = kqDash.sy + (ty - kqDash.sy) * ease;
    kqDash.ghosts.push({ x: p.x, y: p.y, life: 0.18 });
    let grabbed = tgt && Math.hypot(tgt.x - p.x, tgt.y - p.y) <= (tgt.r || 18) + 38 ? tgt : null;
    if(!grabbed){
      (state.enemies || new Array()).forEach(e => {
        if(!grabbed && e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= (e.r || 18) + 34) grabbed = e;
      });
    }
    if(grabbed){
      const sa = Math.atan2(grabbed.y - p.y, grabbed.x - p.x); p.angle = sa;
      addKosakuBombStack(grabbed, 2);
      kqSmash = { tgt: grabbed, ang: sa, t: 0, dur: 1.05, slams: 0, hitDmg: kqDash.hitDmg };
      p._kosAnim = { type: "smash", t: 0, dur: 1.05 };
      p.invuln = Math.max(p.invuln || 0, 1.15);
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      kqDash = null;
    } else if(kqDash.t >= kqDash.dur){
      kqDash = null;
    }
  }
  if(kqSmash){
    kqSmash.t += dt; if(p){ p.invuln = 0.25; p.vx = 0; p.vy = 0; }
    const tgt = kqSmash.tgt, sa = kqSmash.ang;
    if(tgt && tgt.hp > 0 && p){
      tgt.x = p.x + Math.cos(sa) * 28 + Math.sin(sa) * 10;
      tgt.y = p.y + Math.sin(sa) * 28 - Math.cos(sa) * 10;
      tgt.stun = Math.max(tgt.stun || 0, 0.35);
    }
    const slamTimes = new Array(0.16, 0.40, 0.64, 0.88);
    if(kqSmash.slams < 4 && kqSmash.t >= slamTimes[kqSmash.slams]){
      kqSmash.slams++;
      const fin = kqSmash.slams === 4;
      if(typeof state !== "undefined") state.shake = fin ? 30 : 18;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      if(tgt && tgt.hp > 0){
        const sd = fin ? Math.round(kqSmash.hitDmg * 1.35) : kqSmash.hitDmg;
        addKosakuBombStack(tgt, 1); if(fin && state.stats && state.stats.kosBitesUq){ tgt._kosHost = { t: 9.0, cd: 0.4 }; if(typeof addFloater === "function") addFloater(tgt.x, tgt.y - 42, "LIVING BOMB HOST IMPLANTED!!", "#f0abfc"); }
        kqCraters.push({ x: tgt.x, y: tgt.y + 4, r: fin ? 48 : 28, ang: sa, life: 1.8, maxLife: 1.8 });
        kqFx.push({ type: "skull_ring", x: tgt.x, y: tgt.y + 4, r: fin ? 68 : 40, life: 0.30, maxLife: 0.30 });
        sprayKqBlood(tgt.x, tgt.y + 4, sa, fin ? 14 : 7);
        if(typeof damageEnemy === "function") damageEnemy(tgt, sd, fin, fin ? 540 : 0, sa);
        if(fin){ tgt.kbVx = Math.cos(sa) * 540; tgt.kbVy = Math.sin(sa) * 540; }
      }
    }
    if(kqSmash.t >= kqSmash.dur || !tgt || tgt.hp <= 0){ kqSmash = null; kqDash = null; if(p) p._kosAnim = null; }
  }
  for(let ci = kqClusters.length - 1; ci >= 0; ci--){
    const cl = kqClusters[ci]; cl.t += dt;
    const u = Math.min(1, cl.t / 0.14);
    cl.cx = cl.x + (cl.tx - cl.x) * (1 - (1 - u) * (1 - u));
    cl.cy = cl.y + (cl.ty - cl.y) * (1 - (1 - u) * (1 - u));
    if(cl.t >= cl.delay){
      spawnKqBlast(cl.cx, cl.cy, 85 + ((s.kosVRank || 0) * 22), cl.dmg, "#f472b6", false);
      if(typeof addFloater === "function") addFloater(cl.cx, cl.cy - 20, "CLUSTER!", "#f472b6");
      kqClusters.splice(ci, 1);
    }
  }
  for(const [en, bl] of kqBleeds.entries()){
    if(!en || en.hp <= 0 || bl.t - dt <= 0){ kqBleeds.delete(en); continue; }
    bl.t -= dt; bl.tick -= dt;
    if(Math.random() < 0.35) sprayKqBlood(en.x, en.y, Math.random() * 6.283, 1);
    if(bl.tick <= 0){ bl.tick = 0.45; if(typeof damageEnemy === "function") damageEnemy(en, bl.dmg, false, 0, 0); else en.hp -= bl.dmg; }
  }
  for(let i = kqCoins.length - 1; i >= 0; i--){
    const c = kqCoins[i]; if(c.sx === undefined){ c.sx = c.x; c.sy = c.y; } c.t += dt; c.life -= dt;
    if(c.armT > 0) c.armT -= dt;
    const u = Math.min(1, c.t / 0.30);
    c.x = c.sx + (c.tx - c.sx) * (1 - (1 - u) * (1 - u));
    c.y = c.sy + (c.ty - c.sy) * (1 - (1 - u) * (1 - u)) - Math.sin(u * Math.PI) * 32;
    if(c.armT <= 0){
      let trig = false;
      (state.enemies || new Array()).forEach(en => { if(!trig && en && en.hp > 0 && Math.hypot(en.x - c.x, en.y - c.y) <= (en.r || 16) + 22) trig = true; });
      if(trig){ spawnKqBlast(c.x, c.y, 110, Math.round(c.dmg * 1.15), "#facc15", false); kqCoins.splice(i, 1); continue; }
    }
    if(c.life <= 0) kqCoins.splice(i, 1);
  }
  kqPropBombs.forEach(pr => {
    if(!pr || pr.destroyed){ kqPropBombs.delete(pr); return; }
    let hit = false;
    (state.enemies || new Array()).forEach(en => { if(!hit && en && en.hp > 0 && Math.hypot(en.x - pr.x, en.y - pr.y) <= (pr.r || 24) + (en.r || 16) + 22) hit = true; });
    if(hit){ pr.hp = 0; pr.destroyed = true; if(typeof shatterProp === "function") shatterProp(pr); spawnKqBlast(pr.x, pr.y, 125, Math.round(68 * (state.stats?.dmgMult || 1)), "#f472b6"); kqPropBombs.delete(pr); }
  });
  for(let si = kqShas.length - 1; si >= 0; si--){
    const sh = kqShas[si]; sh.life -= dt; sh.wheel += dt * 18;
    if(sh.blastCd > 0) sh.blastCd -= dt;
    let tgt = null, best = 9999;
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.hp <= 0) return;
      const d = Math.hypot(en.x - sh.x, en.y - sh.y) * (en.isBoss ? 0.65 : 1.0);
      if(d < best){ best = d; tgt = en; }
    });
    sh.tgt = tgt;
    if(tgt){
      sh.ang = Math.atan2(tgt.y - sh.y, tgt.x - sh.x);
      sh.x += Math.cos(sh.ang) * (sh.spd || 340) * dt; sh.y += Math.sin(sh.ang) * (sh.spd || 340) * dt;
      if(Math.hypot(tgt.x - sh.x, tgt.y - sh.y) <= (tgt.r || 16) + 24 && sh.blastCd <= 0 && sh.blastsLeft > 0){
        sh.blastsLeft--; sh.blastCd = 1.00;
        const _shaRad = (sh.minI ? 115 : 150) * (state.stats?.kiraShaUq ? (1.3 + (state.stats?.kiraVRank || 0) * 0.12) : 1.0); spawnKqBlast(sh.x, sh.y, _shaRad, sh.dmg, "#f97316");
        if(sh.dropCoins){
          const cw = canvas.width || 1280, ch = canvas.height || 720;
          for(let c3 = 0; c3 < 3; c3++){ const ca = (c3 / 3) * 6.283; kqCoins.push({ x: sh.x, y: sh.y, tx: Math.max(54, Math.min(cw - 54, sh.x + Math.cos(ca)*75)), ty: Math.max(116, Math.min(ch - 112, sh.y + Math.sin(ca)*75)), t: 0, armT: 0.2, life: 9.0, dmg: Math.round(36 * (state.stats?.dmgMult || 1)) }); }
        }
        if(typeof addFloater === "function") addFloater(sh.x, sh.y - 28, "LOOK OVER HERE!!", "#facc15");
      }
    }
    if(sh.life <= 0 || sh.blastsLeft <= 0) kqShas.splice(si, 1);
  }
  for(let i = kqCraters.length - 1; i >= 0; i--){ kqCraters[i].life -= dt; if(kqCraters[i].life <= 0) kqCraters.splice(i, 1); }
  for(let i = kqBlood.length - 1; i >= 0; i--){ const b = kqBlood[i]; b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z = Math.max(0, b.z + b.vz * dt); b.vz -= 420 * dt; if(b.z <= 0){ b.vx *= 0.82; b.vy *= 0.82; } if(b.life <= 0) kqBlood.splice(i, 1); }
  for(let i = kqSparks.length - 1; i >= 0; i--){ const s = kqSparks[i]; s.life -= dt; s.x += s.vx*dt; s.y += s.vy*dt; s.vx *= 0.94; s.vy *= 0.94; if(s.life <= 0) kqSparks.splice(i, 1); }
  for(let i = kqFx.length - 1; i >= 0; i--){ kqFx[i].life -= dt; if(kqFx[i].life <= 0) kqFx.splice(i, 1); }
};
window.drawKiraVFX = function(ctx){
  if(!isKiraPlayer()) return; const s = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
  const now = performance.now() * 0.008;
  for(const [en, val] of kqBombs.entries()){
    if(!en || en.hp <= 0) continue;
    const st = (typeof val === "object" && val) ? (val.stacks || 1) : 1;
    if(isKosaku()){
      for(let s = 0; s < st; s++){
        const oa = now * 0.45 + (s / st) * 6.283, orad = (en.r || 18) + 12;
        const ox = en.x + Math.cos(oa) * orad, oy = en.y + Math.sin(oa) * orad;
        ctx.save(); ctx.translate(ox, oy);
        ctx.fillStyle = "#ec4899"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(0, 0, 5.8, 0, 6.283); ctx.fill(); ctx.stroke();
        if(typeof drawKqSkullEmblem === "function") drawKqSkullEmblem(ctx, 5.0, "#f472b6", "#fde047");
ctx.restore();
}
}
}
kqClusters.forEach(cl => {
const px = cl.cx !== undefined ? cl.cx : cl.x, py = cl.cy !== undefined ? cl.cy : cl.y;
ctx.save(); ctx.translate(px, py);
ctx.fillStyle = "#ec4899"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.6;
ctx.beginPath(); ctx.arc(0, 0, 7.5 + Math.sin(now * 3) * 1.5, 0, 6.283); ctx.fill(); ctx.stroke();
ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(0, 0, 2.5, 0, 6.283); ctx.fill();
ctx.restore();
});
kqMines.forEach(mn => {
    ctx.save(); ctx.translate(mn.x, mn.y);
    const r0 = mn.trigT > 0 ? Math.max(10, 26 - mn.trigT * 52) : (15 + Math.sin(now * 2.5) * 1.5);
    const mg = ctx.createRadialGradient(-4, -4, 1, 0, 0, r0);
    mg.addColorStop(0, "rgba(255,255,255,0.85)"); mg.addColorStop(0.55, "rgba(110,231,183,0.38)"); mg.addColorStop(1, "rgba(244,114,182,0.68)");
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(0, 0, r0, 0, 6.283); ctx.fill();
    ctx.strokeStyle = mn.trigT > 0 ? "#fde047" : "#a7f3d0"; ctx.lineWidth = mn.trigT > 0 ? 2.4 : 1.6;
    ctx.beginPath(); ctx.arc(0, 0, r0, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(-2, -2, r0 * 0.58, -2.4, -1.1); ctx.stroke();
    if(mn.trigT > 0){
      ctx.strokeStyle = "rgba(110,231,183,0.75)"; ctx.lineWidth = 1.6;
      for(let v = 0; v < 8; v++){
        const va = now * 1.8 + (v / 8) * 6.283;
        ctx.beginPath(); ctx.moveTo(Math.cos(va) * 54, Math.sin(va) * 54); ctx.lineTo(Math.cos(va) * 14, Math.sin(va) * 14); ctx.stroke();
      }
    }
    ctx.restore();
  });
  kqWindBlades.forEach(wb => {
    ctx.save(); ctx.translate(wb.x, wb.y); ctx.rotate(wb.ang);
    ctx.strokeStyle = "rgba(52,211,153,0.45)"; ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.arc(-5, 0, 22, -0.95, 0.95); ctx.stroke();
    ctx.strokeStyle = "#ecfdf5"; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(0, 0, 20, -0.85, 0.85); ctx.stroke();
    ctx.restore();
  });
  (state.enemies || new Array()).forEach(e => {
    if(e && e.hp > 0 && e._kosHost){
      const hr = (e.r || 18) + 20;
      ctx.save(); ctx.translate(e.x, e.y);
      ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 2.2; ctx.setLineDash(new Array(6, 4));
      ctx.beginPath(); ctx.arc(0, 0, hr, now * 0.55, now * 0.55 + 6.283); ctx.stroke();
      ctx.setLineDash(new Array());
      ctx.strokeStyle = "rgba(250,204,21,0.75)"; ctx.lineWidth = 1.6;
      for(let tk = 0; tk < 12; tk++){
        const ta = -now * 0.35 + (tk / 12) * 6.283;
        ctx.beginPath(); ctx.moveTo(Math.cos(ta) * (hr - 4), Math.sin(ta) * (hr - 4)); ctx.lineTo(Math.cos(ta) * (hr + 3), Math.sin(ta) * (hr + 3)); ctx.stroke();
      }
      ctx.save(); ctx.translate(0, -hr - 10);
      if(typeof drawKqSkullEmblem === "function") drawKqSkullEmblem(ctx, 7.5, "#f0abfc", "#fde047");
      ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.6;
      ctx.font = "italic 900 10px sans-serif"; ctx.textAlign = "center";
      ctx.strokeText("BOMB HOST", 0, -10); ctx.fillText("BOMB HOST", 0, -10);
      ctx.restore();
      ctx.restore();
    }
  });
  if(kqEcho){
    const p0 = state.player;
    if(p0){
      ctx.save();
      ctx.strokeStyle = "rgba(232,121,249,0.38)"; ctx.lineWidth = 2; ctx.setLineDash(new Array(6, 6));
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(kqEcho.x, kqEcho.y); ctx.stroke();
      ctx.setLineDash(new Array()); ctx.restore();
    }
    ctx.save(); ctx.globalAlpha = Math.min(0.75, kqEcho.life * 0.45);
    ctx.translate(kqEcho.x, kqEcho.y); ctx.rotate(kqEcho.ang);
    ctx.fillStyle = "rgba(232,121,249,0.55)"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-12, -19, 24, 38, 7.5); ctx.fill(); ctx.stroke();
    ctx.restore();
    if(typeof drawKillerQueenStand === "function") drawKillerQueenStand(ctx, kqEcho.x - Math.cos(kqEcho.ang) * 10, kqEcho.y - Math.sin(kqEcho.ang) * 10, kqEcho.ang, !!(p0 && (p0.barrageTimer || 0) > 0), 0.75, now * 2, 0.98);
    ctx.save(); ctx.translate(kqEcho.x, kqEcho.y);
    ctx.strokeStyle = "#f0abfc"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 0, 28 + Math.sin(now * 2) * 3, 0, 6.283); ctx.stroke();
    ctx.fillStyle = "#f0abfc"; ctx.font = "italic 900 10px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("TEMPORAL ECHO", 0, -34);
    ctx.restore();
  }
  if(isKosaku() && state.player && s.kosStrayUq && (state.player.barrageTimer || 0) > 0){
    ctx.save(); ctx.translate(state.player.x, state.player.y);
    ctx.strokeStyle = "rgba(110,231,183,0.82)"; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(0, 0, 50, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.65)"; ctx.lineWidth = 1.8;
    for(let g = 0; g < 4; g++){
      const ga = now * 1.4 + (g / 4) * 6.283;
      ctx.beginPath(); ctx.arc(0, 0, 44, ga, ga + 0.85); ctx.stroke();
    }
    ctx.restore();
  }
  kqBubbles.forEach(bb => {
ctx.save(); ctx.translate(bb.x, bb.y);
const bg = ctx.createRadialGradient(-4, -4, 2, 0, 0, 17);
bg.addColorStop(0, "rgba(255,255,255,0.9)"); bg.addColorStop(0.55, "rgba(110,231,183,0.48)"); bg.addColorStop(1, "rgba(244,114,182,0.75)");
ctx.fillStyle = bg; ctx.strokeStyle = "#a7f3d0"; ctx.lineWidth = 2;
ctx.beginPath(); ctx.arc(0, 0, 16 + Math.sin(now * 3) * 2, 0, 6.283); ctx.fill(); ctx.stroke();
ctx.restore();
});
if(kqDash){
    kqDash.ghosts.forEach((gh, gi) => {
      const a = ((gi + 1) / Math.max(1, kqDash.ghosts.length)) * 0.45;
      ctx.save(); ctx.translate(gh.x, gh.y); ctx.rotate(kqDash.ang);
      ctx.fillStyle = "rgba(244,114,182," + a.toFixed(2) + ")";
      ctx.beginPath(); ctx.roundRect(-12, -18, 24, 36, 7); ctx.fill();
      ctx.restore();
    });
    const p0 = state.player;
    if(p0){
      ctx.save();
      ctx.strokeStyle = "rgba(253,224,71,0.75)"; ctx.lineWidth = 2.4;
      for(let w = -2; w <= 2; w++){
        const ox = -Math.sin(kqDash.ang) * (w * 9), oy = Math.cos(kqDash.ang) * (w * 9);
        ctx.beginPath(); ctx.moveTo(p0.x + ox, p0.y + oy); ctx.lineTo(p0.x + ox - Math.cos(kqDash.ang) * 48, p0.y + oy - Math.sin(kqDash.ang) * 48); ctx.stroke();
      }
      ctx.restore();
    }
  }
  if(kqSmash && kqSmash.tgt){
const ph = (kqSmash.t * 3.6) % 1, lift = Math.sin(ph * Math.PI) * 24, slamHit = ph > 0.78;
const tx = kqSmash.tgt.x, ty = kqSmash.tgt.y;
ctx.save();
const poolR = 14 + kqSmash.slams * 5;
ctx.fillStyle = "rgba(153,27,27,0.72)";
ctx.beginPath(); ctx.ellipse(tx, ty + 6, poolR, poolR * 0.62, 0.2, 0, 6.283); ctx.fill();
ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.4;
for(let cr = 0; cr < 6; cr++){
const ca = (cr / 6) * 6.283 + 0.25, clen = 20 + (kqSmash.slams * 8);
ctx.beginPath(); ctx.moveTo(tx, ty + 6); ctx.lineTo(tx + Math.cos(ca) * clen, ty + 6 + Math.sin(ca) * clen * 0.65); ctx.stroke();
}
if(slamHit){
ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3.0;
ctx.beginPath(); ctx.arc(tx, ty + 4, 26 + (ph - 0.78) * 110, 0, 6.283); ctx.stroke();
}
ctx.translate(tx, ty - lift);
ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 3.2;
ctx.font = "italic 900 15px sans-serif"; ctx.textAlign = "center";
const lbls = new Array("CRACK!!", "THUD!!", "SMASH!!", "DORA-SMASH!!");
const lb = lbls[Math.min(3, kqSmash.slams)];
ctx.strokeText(lb, 0, -28); ctx.fillText(lb, 0, -28);
ctx.restore();
}
if(kqBtdT > 0){
const p0 = state.player;
ctx.save(); ctx.translate(p0.x, p0.y);
ctx.strokeStyle = "rgba(232,121,249," + Math.min(0.85, kqBtdT * 1.4).toFixed(2) + ")"; ctx.lineWidth = 3.5;
ctx.beginPath(); ctx.arc(0, 0, 175 * (1 - kqBtdT * 0.4), 0, 6.283); ctx.stroke();
ctx.restore();
}kqBlood.forEach(b => {
    const a = Math.max(0, Math.min(1, b.life / 0.35));
    ctx.save(); ctx.globalAlpha = a * 0.92; ctx.fillStyle = b.col;
    ctx.beginPath(); ctx.arc(b.x, b.y - b.z * 0.35, b.r * (b.z <= 0 ? 1.25 : 0.9), 0, 6.283); ctx.fill();
    ctx.restore();
  });
  kqCraters.forEach(cr => {
    const a = Math.max(0, cr.life / cr.maxLife);
    ctx.save(); ctx.translate(cr.x, cr.y); ctx.rotate(cr.ang); ctx.globalAlpha = a * 0.55;
    ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(0, 0, cr.r, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#f97316"; ctx.lineWidth = 1.6;
    for(let k = 0; k < 6; k++){ const ca = k * 1.047; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ca)*cr.r*0.85, Math.sin(ca)*cr.r*0.85); ctx.stroke(); }
    ctx.restore();
  });
  kqBleeds.forEach((bl, en) => {
    if(!en || en.hp <= 0) return;
    ctx.save(); ctx.strokeStyle = "rgba(239,68,68,0.75)"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(en.x, en.y, (en.r || 16) + 7 + Math.sin(now * 4) * 2, 0, 6.283); ctx.stroke();
    ctx.restore();
  });
  kqBombs.forEach((t, en) => {
    if(!en || en.hp <= 0) return;
    const by = en.y - (en.r || 16) - 18 + Math.sin(now * 2.5) * 3;
    ctx.save(); ctx.translate(en.x, by);
    ctx.strokeStyle = "rgba(244,114,182,0.55)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, 0, 12 + Math.sin(now * 3) * 2, 0, 6.283); ctx.stroke();
    drawKqSkullEmblem(ctx, 8.5, "#f472b6", "#facc15");
    ctx.restore();
  });
  kqCoins.forEach(c => {
    const glint = Math.sin(now * 3 + c.tx * 0.1);
    ctx.save(); ctx.translate(c.x, c.y);
    ctx.strokeStyle = "rgba(244,114,182,0.24)"; ctx.lineWidth = 1.1; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(0, 0, 24, 0, 6.283); ctx.stroke(); ctx.setLineDash([]);
    ctx.scale(0.62, 0.62);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(2, 3, 11, 9, 0, 0, 6.283); ctx.fill();
    const cg = ctx.createLinearGradient(-10, -10, 10, 10);
    cg.addColorStop(0, "#fef9c3"); cg.addColorStop(0.5, "#facc15"); cg.addColorStop(1, "#b45309");
    ctx.fillStyle = cg; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 10.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(0, 0, 8.0, 0, 6.283); ctx.stroke();
    ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#854d0e"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, 0, 2.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#713f12"; ctx.font = "900 5.5px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("100", 0, -4.2); ctx.fillText("YEN", 0, 7.6);
    if(glint > 0.4){ ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.beginPath(); ctx.arc(-4.5, -4.5, 2.2, 0, 6.283); ctx.fill(); }
    ctx.restore();
  });
  kqPropBombs.forEach(pr => {
    if(!pr || pr.destroyed) return;
    const r = (pr.r || 24) + 6;
    ctx.save();
    ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.0; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.arc(pr.x, pr.y, r + Math.sin(now * 3) * 2, 0, 6.283); ctx.stroke(); ctx.setLineDash([]);
    ctx.translate(pr.x, pr.y - r - 8 + Math.sin(now * 2.5) * 2.5);
    drawKqSkullEmblem(ctx, 8.0, "#f472b6", "#facc15");
    ctx.restore();
  }); kqShas.forEach(kqSha => {
    if(kqSha.tgt && kqSha.tgt.hp > 0){
      ctx.save(); ctx.strokeStyle = "rgba(239,68,68,0.45)"; ctx.lineWidth = 1.8; ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(kqSha.x, kqSha.y); ctx.lineTo(kqSha.tgt.x, kqSha.tgt.y); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
    }
    ctx.save(); ctx.translate(kqSha.x, kqSha.y); ctx.rotate(kqSha.ang);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(-1, 2, 18, 16, 0, 0, 6.283); ctx.fill();
    const trOff = (kqSha.wheel || 0) % 5;
    new Array(-13.5, 8.0).forEach(ty => {
      ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-11, ty, 20, 5.5, 2.2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#71717a";
      for(let tx = -9 + trOff; tx < 8; tx += 5) ctx.fillRect(tx, ty + 0.8, 2.2, 3.9);
    });
    const domeGrad = ctx.createRadialGradient(-13, -1, 1, -13, 0, 6.5);
    domeGrad.addColorStop(0, "#fef08a"); domeGrad.addColorStop(0.6, "#f59e0b"); domeGrad.addColorStop(1, "#92400e");
    ctx.fillStyle = domeGrad; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(-13, 0, 6.0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#15803d"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-11, -5.5, 5.5, 11, 2.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(-8.5, 0, 1.7, 0, 6.283); ctx.fill();
    const shellGrad = ctx.createLinearGradient(-10, 0, 10, 0);
    shellGrad.addColorStop(0, "#155e75"); shellGrad.addColorStop(0.5, "#06b6d4"); shellGrad.addColorStop(1, "#67e8f9");
    ctx.fillStyle = shellGrad; ctx.strokeStyle = "#083344"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(-1, 0, 12.5, 14.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#0e7490"; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-8, -11); ctx.quadraticCurveTo(-2, -13, 4, -10);
    ctx.moveTo(-8, 11); ctx.quadraticCurveTo(-2, 13, 4, 10);
    ctx.moveTo(-4, -13.5); ctx.lineTo(-4, 13.5);
    ctx.stroke();
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(7, -4.5, 8.5, 9.0, 2.5); ctx.fill(); ctx.stroke();
    const skullGrad = ctx.createLinearGradient(0, 0, 13, 0);
    skullGrad.addColorStop(0, "#cbd5e1"); skullGrad.addColorStop(0.55, "#f8fafc"); skullGrad.addColorStop(1, "#ffffff");
    ctx.fillStyle = skullGrad; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(5.5, 0, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2, -7.2); ctx.lineTo(10.5, -10.8); ctx.lineTo(8.2, -4.2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2, 7.2); ctx.lineTo(10.5, 10.8); ctx.lineTo(8.2, 4.2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#090d16";
    ctx.beginPath(); ctx.arc(8.2, -3.2, 2.2, 0, 6.283); ctx.arc(8.2, 3.2, 2.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#ef4444";
    ctx.beginPath(); ctx.arc(8.6, -3.2, 1.1, 0, 6.283); ctx.arc(8.6, 3.2, 1.1, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 0.9;
    ctx.fillRect(1.5, -1.0, 6.5, 2.0);
    ctx.fillRect(5.2, -2.8, 1.8, 5.6);
    ctx.restore();
  });
  if(kqThumbT > 0 && state.player){
    const p = state.player, a = kqThumbT / 0.32, pr = 1 - a;
    const sx = p.x + Math.cos(p.angle)*18, sy = p.y + Math.sin(p.angle)*18;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(sx, sy);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3 * a;
    ctx.beginPath(); ctx.arc(0, 0, 14 + pr * 26, 0, 6.283); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.moveTo(0, -14*a); ctx.lineTo(3*a, -3*a); ctx.lineTo(14*a, 0); ctx.lineTo(3*a, 3*a); ctx.lineTo(0, 14*a); ctx.lineTo(-3*a, 3*a); ctx.lineTo(-14*a, 0); ctx.lineTo(-3*a, -3*a); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  kqSparks.forEach(s => {
    const a = Math.max(0, s.life / s.maxLife);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = s.col;
    if(s.chunk) ctx.fillRect(s.x - s.r*0.5, s.y - s.r*0.5, s.r, s.r);
    else { ctx.beginPath(); ctx.arc(s.x, s.y, s.r * a, 0, 6.283); ctx.fill(); }
    ctx.restore();
  });
  kqFx.forEach(fx => {
    const a = Math.max(0, fx.life / fx.maxLife), pr = 1 - a;
    ctx.save(); ctx.globalAlpha = a;
    if(fx.type === "kq_m1"){
      ctx.translate(fx.x, fx.y); ctx.rotate(fx.ang);
      const dir = fx.step === 2 ? -1 : 1, sweep = (-1.05 + pr * 2.1) * dir;
      if(fx.step < 3){
        ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 10 * a; ctx.beginPath(); ctx.arc(16, 0, fx.r * 0.72, -1.0, 1.0); ctx.stroke();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4 * a; ctx.beginPath(); ctx.arc(16, 0, fx.r * 0.64, -0.9, 0.9); ctx.stroke();
        const gx = 16 + Math.cos(sweep) * (fx.r * 0.72), gy = Math.sin(sweep) * (fx.r * 0.72);
        ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.roundRect(gx - 7, gy - 6, 14, 12, 3.5); ctx.fill(); ctx.stroke();
      } else {
        const push = 18 + pr * (fx.r * 0.68);
        ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(push - 8, -8, 16, 16, 4); ctx.fill(); ctx.stroke();
        ctx.save(); ctx.translate(push + 20, 0); drawKqSkullEmblem(ctx, 13 * a, "#f472b6", "#facc15"); ctx.restore();
      }
    } else if(fx.type === "kq_fist"){
      ctx.translate(fx.x, fx.y); ctx.rotate(fx.ang);
      ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(pr * 46 - 7, -6, 14, 12, 3.5); ctx.fill(); ctx.stroke();
    } else if(fx.type === "mach_kq"){
      ctx.translate(fx.x, fx.y); ctx.rotate(fx.ang);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.8 * a;
      ctx.beginPath(); ctx.ellipse(0, 0, fx.r * 0.32, fx.r * (1.15 - a * 0.35), 0, 0, 6.283); ctx.stroke();
    } else if(fx.type === "pierce_hand"){
      ctx.translate(fx.x, fx.y); ctx.rotate(fx.ang);
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 4 * a; ctx.beginPath(); ctx.ellipse(0, 0, 10, 24 * (1.2 - a * 0.3), 0, 0, 6.283); ctx.stroke();
      ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(14, -7); ctx.lineTo(14, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if(fx.type === "impale"){
      ctx.translate(fx.x, fx.y); ctx.rotate(fx.ang);
      ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 16 * a; ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(190, 0); ctx.stroke();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 6 * a; ctx.stroke();
      const tx = 30 + pr * 165;
      ctx.fillStyle = "#fdf2f8"; ctx.strokeStyle = "#831843"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(tx + 22, 0); ctx.lineTo(tx - 12, -9); ctx.lineTo(tx - 6, 0); ctx.lineTo(tx - 12, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if(fx.type === "yba_boom"){
      const ease = 1 - Math.pow(1 - pr, 2.8), r = fx.r * (0.24 + ease * 0.86), lift = pr * 16;
      // Layer 1: Ground-Anchored Blast Shadow & Horizontal Perspective Shock Rings
      ctx.globalAlpha = a * 0.65; ctx.fillStyle = "#090d16";
      ctx.beginPath(); ctx.ellipse(fx.x, fx.y + 8, r * 1.15, r * 0.48, 0, 0, 6.283); ctx.fill();
      new Array(0.54, -0.54).forEach((angOff, idx) => {
        ctx.save(); ctx.translate(fx.x, fx.y + 2); ctx.rotate(fx.tilt + angOff);
        ctx.globalAlpha = a * 0.9; ctx.strokeStyle = idx === 0 ? "#db2777" : "#f59e0b"; ctx.lineWidth = (7.5 - idx * 1.5) * a;
        ctx.beginPath(); ctx.ellipse(0, 0, r * 1.22, r * 0.40, 0, 0, 6.283); ctx.stroke();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4 * a; ctx.stroke();
        ctx.restore();
      });
      // Layer 2: Outlined Rising Charcoal-Violet Smoke Clouds (2.5D Vertical Volume)
      (fx.clouds || new Array()).forEach((pf, idx) => {
        if(idx >= 9) return;
        const cx = fx.x + pf.dx * (0.55 + ease * 0.65), cy = fx.y + pf.dy * (0.55 + ease * 0.65) - lift * (0.6 + (idx % 3) * 0.25);
        const cr = pf.sr * (0.36 + ease * 0.54);
        ctx.globalAlpha = a * 0.88; ctx.fillStyle = idx % 2 === 0 ? "#18181b" : "#3b0764";
        ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0 * a;
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, 6.283); ctx.fill(); ctx.stroke();
      });
      // Layer 3: Additive-Blended Multi-Tiered Asymmetric Fireball & Elevated Solar Core
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      const cyCore = fx.y - lift * 0.55;
      const aura = ctx.createRadialGradient(fx.x, cyCore, r * 0.05, fx.x, cyCore, r * 1.05);
      aura.addColorStop(0, "rgba(255,255,255,0.95)");
      aura.addColorStop(0.32, "rgba(253,224,71,0.85)");
      aura.addColorStop(0.62, "rgba(236,72,153,0.65)");
      aura.addColorStop(1, "rgba(126,34,206,0)");
      ctx.globalAlpha = a; ctx.fillStyle = aura;
      ctx.beginPath(); ctx.arc(fx.x, cyCore, r * 1.05, 0, 6.283); ctx.fill();
      // Asymmetric 16-point jagged anime blast starburst (outer crimson-pink, mid gold, elevated white core)
      new Array(
        new Array(r * 0.98, "#e11d48", fx.tilt + pr * 0.35, 0),
        new Array(r * 0.74, "#f97316", -fx.tilt - pr * 0.25, -lift * 0.35),
        new Array(r * 0.52, "#fde047", fx.tilt * 1.4, -lift * 0.6),
        new Array(r * 0.30, "#ffffff", 0, -lift * 0.75)
      ).forEach(layer => {
        const lr = layer[0], rot = layer[2], yOff = layer[3];
        ctx.fillStyle = layer[1];
        ctx.beginPath();
        for(let pt = 0; pt < 32; pt++){
          const sa = rot + (pt / 32) * 6.283, jag = pt % 2 === 0 ? (0.88 + ((pt * 7) % 5) * 0.06) : 0.48;
          const px = fx.x + Math.cos(sa) * (lr * jag), py = fx.y + yOff + Math.sin(sa) * (lr * jag);
          if(pt === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill();
      });
      // Layer 4: Radial Speed-Line Blast Rays & Jagged Lightning Arcs
      (fx.bolts || new Array()).forEach((bt, bi) => {
        const r0 = r * 0.28, r1 = r * (1.02 + ease * 0.48);
        ctx.strokeStyle = bi % 2 === 0 ? "#ffffff" : "#fde047"; ctx.lineWidth = 3.0 * a;
        ctx.beginPath(); ctx.moveTo(fx.x + Math.cos(bt.a)*r0, cyCore + Math.sin(bt.a)*r0); ctx.lineTo(fx.x + Math.cos(bt.a)*r1, cyCore + Math.sin(bt.a)*r1); ctx.stroke();
      });
      ctx.restore();
    } else if(fx.type === "chain_arc"){
      const mx = (fx.x1 + fx.x2) * 0.5 + (fx.y2 - fx.y1) * 0.18, my = (fx.y1 + fx.y2) * 0.5 - (fx.x2 - fx.x1) * 0.18;
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 6 * a;
      ctx.beginPath(); ctx.moveTo(fx.x1, fx.y1); ctx.lineTo(mx, my); ctx.lineTo(fx.x2, fx.y2); ctx.stroke();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.4 * a; ctx.stroke();
    } else if(fx.type === "skull_ring"){
      ctx.save(); ctx.translate(fx.x, fx.y);
      drawKqSkullEmblem(ctx, fx.r * 0.45, "#f472b6", "#facc15");
      ctx.restore();
    }
    ctx.restore();
  });
};
window.addEventListener("keydown", function(e){
  if(e.code === "KeyV" && isKiraPlayer() && state && state.player && !state.paused && !state.gameOver){
    const p = state.player, sk = (selectedChar && selectedChar.skills) ? selectedChar.skills.V : { cd: 2.5, stam: 12, dmg: 76 };
    if((kqBombs.size > 0 || kqCoins.length > 0 || kqPropBombs.size > 0) && (!p.cds || (p.cds.V || 0) <= 0.65)){
      e.preventDefault(); e.stopImmediatePropagation();
      if(p.cds) p.cds.V = 0;
      handleKiraSkill("V", sk, p.angle);
    }
  }
}, true);
})();

















































































