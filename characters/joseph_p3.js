(function(){
const jFx = new Array(), jSparks = new Array(), jMarks = new Map();
let jAnim = null, jGrapple = null, jGrabThrow = null, jWeb = null, jDiv = null, jCar = null, jVineTick = 0;
function drawWhipBramble(ctx, hx, hy, sweep, len, pr, dir){
  const t = performance.now() * 0.015, snap = pr > 0.72 ? (pr - 0.72) / 0.28 : 0;
  const lag = (1 - snap * 1.35) * Math.sin(pr * 3.14159) * 1.15 * dir;
  const segs = 18, pts = new Array();
  for(let i = 0; i <= segs; i++){
    const f = i / segs;
    const a = sweep - lag * Math.sin(f * 2.35) + Math.sin(f * 6.283 - pr * 9) * 0.16 * (1 - snap * 0.6) * dir;
    const r = f * len * (0.85 + 0.15 * Math.sin(pr * 3.14159));
    pts.push({ x: hx + Math.cos(a) * r, y: hy + Math.sin(a) * r, a });
  }
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
  new Array(-1, 1).forEach(st => {
    ctx.strokeStyle = st === 1 ? "#c026d3" : "#f0abfc";
    for(let i = 0; i < segs; i++){
      const f = i / segs, w = (st === 1 ? 6.2 : 3.6) * (1 - f * 0.68);
      const off = Math.sin(f * 14 + t * st) * 3.2 * (1 - f * 0.4) * st;
      const nx = -Math.sin(pts[i].a), ny = Math.cos(pts[i].a);
      ctx.lineWidth = Math.max(1.4, w);
      ctx.beginPath(); ctx.moveTo(pts[i].x + nx * off, pts[i].y + ny * off);
      ctx.lineTo(pts[i+1].x + nx * off, pts[i+1].y + ny * off); ctx.stroke();
    }
  });
  ctx.fillStyle = "#f0abfc";
  for(let i = 2; i < segs - 1; i += 2){
    const sd = (i % 4 === 0) ? 1 : -1, p = pts[i], nx = -Math.sin(p.a), ny = Math.cos(p.a);
    ctx.beginPath(); ctx.moveTo(p.x - Math.cos(p.a)*2, p.y - Math.sin(p.a)*2);
    ctx.lineTo(p.x + nx * sd * 7.5, p.y + ny * sd * 7.5);
    ctx.lineTo(p.x + Math.cos(p.a)*2, p.y + Math.sin(p.a)*2); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = "#fef08a"; ctx.shadowColor = "#facc15"; ctx.lineWidth = 1.8;
  ctx.beginPath(); pts.forEach((p, idx) => { const j = Math.sin(idx * 5 + t * 3) * 3; const x = p.x - Math.sin(p.a)*j, y = p.y + Math.cos(p.a)*j; if(idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }); ctx.stroke();
  if(snap > 0.1){
    const tip = pts[segs]; ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(tip.x, tip.y, 6 * snap, 0, 6.283); ctx.fill();
  }
  ctx.restore();
}function drawBrambleStrand(ctx, x1, y1, x2, y2, opts){
  const o = opts || {}, t = performance.now() * 0.012, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
  if(len < 4) return;
  const ang = Math.atan2(dy, dx), nx = -Math.sin(ang), ny = Math.cos(ang);
  const w = o.w || 4.5, amp = o.amp || 10, freq = o.freq || 3.2, col = o.col || "#c026d3", hi = o.hi || "#f0abfc";
  ctx.save(); ctx.lineCap = "round";
  const segs = Math.max(6, Math.min(12, Math.floor(len / 18)));
  new Array(-1, 1).forEach(st => {
    ctx.strokeStyle = st === 1 ? col : hi; ctx.lineWidth = st === 1 ? w : w * 0.62;
    ctx.beginPath(); ctx.moveTo(x1, y1);
    for(let i = 1; i <= segs; i++){
      const p = i / segs, env = Math.sin(p * 3.14159);
      const off = Math.sin(p * freq * 6.283 + t * st + (o.seed || 0)) * amp * env * st;
      ctx.lineTo(x1 + dx * p + nx * off, y1 + dy * p + ny * off);
    }
    ctx.stroke();
  });
  ctx.fillStyle = hi;
  for(let i = 2; i < segs; i += 2){
    const p = i / segs, env = Math.sin(p * 3.14159), sd = (i % 4 === 0) ? 1 : -1;
    const off = Math.sin(p * freq * 6.283 + t + (o.seed || 0)) * amp * env;
    const bx = x1 + dx * p + nx * off, by = y1 + dy * p + ny * off;
    const tx = bx + nx * sd * (w + 5) - Math.cos(ang) * 2, ty = by + ny * sd * (w + 5) - Math.sin(ang) * 2;
    ctx.beginPath(); ctx.moveTo(bx - Math.cos(ang)*2.5, by - Math.sin(ang)*2.5); ctx.lineTo(tx, ty); ctx.lineTo(bx + Math.cos(ang)*2.5, by + Math.sin(ang)*2.5); ctx.closePath(); ctx.fill();
  }
  if(o.hamon !== false){
    ctx.strokeStyle = "#fef08a"; ctx.shadowColor = "#facc15"; ctx.lineWidth = Math.max(1.4, w * 0.34);
    ctx.beginPath(); ctx.moveTo(x1, y1);
    for(let i = 1; i <= segs; i++){
      const p = i / segs, jit = (Math.sin(i * 7.3 + t * 4) * 5) * Math.sin(p * 3.14159);
      ctx.lineTo(x1 + dx * p + nx * jit, y1 + dy * p + ny * jit);
    }
    ctx.stroke();
  }
  ctx.restore();
}
function drawBrambleRing(ctx, cx, cy, r, opts){
  const o = opts || {}, t = performance.now() * 0.01, segs = Math.max(14, Math.min(28, Math.floor(r * 0.18)));
  const col = o.col || "#c026d3", hi = o.hi || "#f0abfc", w = o.w || 4;
  ctx.save();
  new Array(-1, 1).forEach(st => {
    ctx.strokeStyle = st === 1 ? col : hi; ctx.lineWidth = st === 1 ? w : w * 0.58;
    ctx.beginPath();
    for(let i = 0; i <= segs; i++){
      const a = (i / segs) * 6.28318, rr = r + Math.sin(a * 6 + t * st * 2) * 3.5 * st;
      if(i === 0) ctx.moveTo(cx + Math.cos(a)*rr, cy + Math.sin(a)*rr);
      else ctx.lineTo(cx + Math.cos(a)*rr, cy + Math.sin(a)*rr);
    }
    ctx.closePath(); ctx.stroke();
  });
  ctx.fillStyle = hi;
  for(let i = 0; i < segs; i += 2){
    const a = (i / segs) * 6.28318, sd = (i % 4 === 0) ? 1 : -1;
    const bx = cx + Math.cos(a)*r, by = cy + Math.sin(a)*r, tx = cx + Math.cos(a)*(r + sd*(w + 5)), ty = cy + Math.sin(a)*(r + sd*(w + 5));
    ctx.beginPath(); ctx.moveTo(bx - Math.sin(a)*2.4, by + Math.cos(a)*2.4); ctx.lineTo(tx, ty); ctx.lineTo(bx + Math.sin(a)*2.4, by - Math.cos(a)*2.4); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}window.isJosephP3Unlocked = () => !!(typeof getArrowShopData === "function" && getArrowShopData().shop?.fighters?.joseph_p3);
window.isJosephP3Player = () => typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "joseph_p3";
window.isJosephP3Driving = () => !!jCar;
window.resetJosephP3State = () => { jFx.length = 0; jSparks.length = 0; jMarks.clear(); jAnim = null; jGrapple = null; jGrabThrow = null; jWeb = null; jDiv = null; jCar = null; jVineTick = 0; };
let jRoadBuffT = 0, jTeslaTick = 0;
function arcTeslaDamage(srcEn, dmg){
  const s = state.stats || {};
  if(!s.jos3Tesla || !srcEn || dmg <= 0) return;
  const share = Math.max(3, Math.round(dmg * 0.8));
  (state.enemies || new Array()).forEach(oth => {
    if(!oth || oth === srcEn || oth.hp <= 0) return;
    const linked = jMarks.has(oth) || (jWeb && Math.hypot(oth.x - jWeb.x, oth.y - jWeb.y) <= jWeb.r + (oth.r || 16));
    if(linked && Math.hypot(oth.x - srcEn.x, oth.y - srcEn.y) <= 235){
      oth.hp -= share;
      jFx.push({ type: "vine", x1: srcEn.x, y1: srcEn.y, x2: oth.x, y2: oth.y, life: 0.22, maxLife: 0.22, col: "#facc15" });
      if(oth.hp <= 0 && typeof damageEnemy === "function") damageEnemy(oth, 1);
    }
  });
}let jM1Pull = null, _inJHit = false;
window.onJosephP3M1Hit = function(en, step, baseDmg){
  if(_inJHit || !isJosephP3Player() || !en || en.hp <= 0) return;
  const p = state.player;
  if(step < 3){
    jMarks.set(en, 3.5);
    jFx.push({ type: "ring", x: en.x, y: en.y, r: (en.r || 16) + 12, life: 0.25, maxLife: 0.25, col: "#e879f9" });
  } else {
    const bonus = jMarks.has(en) ? Math.max(8, Math.round(baseDmg * 0.55)) : Math.max(4, Math.round(baseDmg * 0.25));
    jMarks.delete(en);
    if(!en.isBoss && (en.superArmor || 0) <= 0){
      en.kbVx = 0; en.kbVy = 0;
      jM1Pull = { en, sx: en.x, sy: en.y, tx: p.x + Math.cos(p.angle)*44, ty: p.y + Math.sin(p.angle)*44, t: 0, dur: 0.14, bonus, ang: p.angle };
    } else {
      _inJHit = true; try { if(typeof damageEnemy === "function") damageEnemy(en, bonus, true, 440, p.angle); else en.hp -= bonus; } finally { _inJHit = false; }
      jFx.push({ type: "ring", x: en.x, y: en.y, r: 62, life: 0.34, maxLife: 0.34, col: "#facc15" });
    }
  }
};
function drawCrusadersCar(ctx){
  const t = performance.now() * 0.015;
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(0, 4, 64, 33, 0, 0, 6.283); ctx.fill();
  new Array(-34, 34).forEach(wx => {
    new Array(-27, 27).forEach(wy => {
      ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(wx - 11, wy - 4.8, 22, 9.6, 3); ctx.fill(); ctx.stroke();
    });
  });
  ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#3f3f46"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(-24, -29, 48, 58, 4); ctx.fill(); ctx.stroke();
  new Array(-1, 1).forEach(sd => {
    ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#52525b"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(34, sd * 24, 22, 8.5, sd * 0.14, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-34, sd * 23, 20, 8.2, -sd * 0.12, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(4, 22, 24, 6.5, 3); ctx.fill(); ctx.stroke();
  const bg = ctx.createLinearGradient(-52, 0, 56, 0);
  bg.addColorStop(0, "#cbd5e1"); bg.addColorStop(0.55, "#f1f5f9"); bg.addColorStop(1, "#94a3b8");
  ctx.fillStyle = bg; ctx.strokeStyle = "#18181b"; ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.moveTo(-52, -16); ctx.lineTo(14, -20); ctx.lineTo(56, -13); ctx.lineTo(58, 0); ctx.lineTo(56, 13); ctx.lineTo(14, 20); ctx.lineTo(-52, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(57, 0); ctx.stroke();
  ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.2;
  new Array(24, 30, 36, 42, 48).forEach(vx => { ctx.beginPath(); ctx.moveTo(vx, -13); ctx.lineTo(vx, -7); ctx.moveTo(vx, 7); ctx.lineTo(vx, 13); ctx.stroke(); });
  ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(54, 0, 2.6, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#991b1b"; ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(-36, -16, 48, 32, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#7f1d1d"; ctx.beginPath(); ctx.roundRect(-34, -14, 15, 28, 4); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-14, -14, 16, 28, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#292524"; ctx.strokeStyle = "#18181b"; ctx.beginPath(); ctx.roundRect(-50, -16, 13, 32, 5); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(12, -18); ctx.lineTo(16, 0); ctx.lineTo(12, 18); ctx.stroke();
  ctx.strokeStyle = "#18181b"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(4, -7.5, 5.5, 0, 6.283); ctx.stroke();
  ctx.fillStyle = "#e2e8f0"; ctx.fillRect(60, -23, 4.5, 46); ctx.fillRect(-56, -21, 3.8, 42);
  new Array(-15, 15).forEach(hy => {
    ctx.fillStyle = "#fef08a"; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.arc(57, hy, 4.4, 0, 6.283); ctx.fill();
  });
  new Array(-7, 7).forEach(fy => { ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.arc(59, fy, 2.8, 0, 6.283); ctx.fill(); });
  ctx.shadowBlur = 0;
  ctx.save(); ctx.translate(-7, -7.5);
  new Array(-1, 1).forEach(sd => {
    ctx.fillStyle = "#a8a29e"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.roundRect(-2, sd * 6.5 - 2.5, 10, 5, 2.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = sd === -1 ? "#475569" : "#fed7aa"; ctx.beginPath(); ctx.arc(9, sd * 5.2, 3.2, 0, 6.283); ctx.fill();
  });
  ctx.fillStyle = "#a8a29e"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(-7, -9, 14, 18, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#06b6d4"; ctx.beginPath(); ctx.moveTo(4, -4); ctx.lineTo(9, 0); ctx.lineTo(4, 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(5.5, 0, 5.4, -1.2, 1.2); ctx.fill();
  ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(0, 0, 8.8, 9.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#292524"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(0, 0, 6.2, 6.6, 0, 0, 6.283); ctx.stroke();
  ctx.restore();
  drawBrambleStrand(ctx, -3, -12, 56, -15, { w: 3.4, amp: 5, freq: 3.0, seed: 1 });
  drawBrambleStrand(ctx, -3, -3, 56, 15, { w: 3.4, amp: 5, freq: 3.0, seed: 3 });
  ctx.restore();
}function drawJosephP3Dropkick(ctx){
  const t = performance.now() * 0.02;
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.34)"; ctx.beginPath(); ctx.ellipse(4, 14, 34, 11, 0, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "rgba(250,204,21,0.55)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(46, -12); ctx.quadraticCurveTo(56, 0, 46, 12); ctx.stroke();
  ctx.strokeStyle = "rgba(232,121,249,0.5)"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(38, -16); ctx.quadraticCurveTo(48, 0, 38, 16); ctx.stroke();
  ctx.fillStyle = "#57534e"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(6, -8, 26, 7.5, 3.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#78350f"; ctx.beginPath(); ctx.roundRect(30, -8.5, 11, 8.5, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#44403c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(8, -1, 30, 8.5, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#92400e"; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.roundRect(36, -1.5, 12, 9.5, 3.5); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  const bg = ctx.createLinearGradient(-16, -8, 12, 8); bg.addColorStop(0, "#78716c"); bg.addColorStop(1, "#a8a29e");
  ctx.fillStyle = bg; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.7;
  ctx.beginPath(); ctx.roundRect(-16, -9, 28, 18, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-12, -8); ctx.lineTo(6, 7); ctx.stroke();
  ctx.fillStyle = "#06b6d4"; ctx.beginPath(); ctx.moveTo(-15, -3); ctx.lineTo(-26, -8 + Math.sin(t)*3); ctx.lineTo(-24, -1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#a8a29e"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(-14, 6, 16, 6.5, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(3, 9.5, 4, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(-10, -14, 18, 6.5, 3); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(9, -11, 3.8, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(-18, -3, 7.5, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(-15, 0, 6.2, -0.4, 1.5); ctx.fill();
  ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.ellipse(-22, -6, 6.5, 11.5, -0.35, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#92400e"; ctx.beginPath(); ctx.ellipse(-24, -7, 5, 7.2, -0.35, 0, 6.283); ctx.fill();
  ctx.restore();
}window.drawJosephP3Model = function(ctx, standExtend, barraging, pulse){
  if(jCar){ drawCrusadersCar(ctx); return; }
  if(jGrapple && !jGrapple.hitEn){ drawJosephP3Dropkick(ctx); return; }
  const t = performance.now() * 0.01, _step = (typeof state !== "undefined" && state.player && state.player.comboStep) || 1;
  const isAct = standExtend > 0 || barraging || !!jAnim || !!jGrapple;
  const _pr = standExtend > 0 ? Math.max(0, Math.min(1, 1 - standExtend / (_step === 3 ? 0.52 : 0.23))) : 0;
  const _pk = Math.sin(Math.min(1, Math.max(0, (_pr - 0.15) / 0.85)) * 3.14159);
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.beginPath(); ctx.ellipse(-2, 3, 21, 22, 0, 0, 6.283); ctx.fill();
  new Array(-1, 1).forEach(side => {
    let reach = isAct ? 13 : 5, rot = 0;
    if(barraging){ reach = 14 + (side === 1 ? Math.sin(t * 9) : Math.cos(t * 9)) * 7; }
    else if(standExtend > 0 && !barraging){
      if(_step === 3 && side === -1){ reach = 8 + _pk * 26; rot = 0.25 * _pk; }
      else if(_step === 1 && side === 1){ reach = 12 + _pk * 16; rot = -0.45 + _pr * 0.95; }
      else if(_step === 2 && side === -1){ reach = 12 + _pk * 16; rot = 0.45 - _pr * 0.95; }
    } else if(jGrabThrow && jGrabThrow.phase === "hold"){
      reach = 22 + Math.sin(t * 18) * 2.5; rot = -side * 0.16;
    } else if(jAnim){
      const p01 = Math.min(1, jAnim.t / jAnim.dur);
      if(jAnim.type === "X" && side === 1){ reach = 18 * Math.sin(p01 * 3.14); }
      else if(jAnim.type === "X_THROW"){
        if(side === 1){ reach = 24 * Math.sin(p01 * 3.14); rot = -1.25 + p01 * 2.4; }
        else { reach = 4; rot = 0.55 * Math.sin(p01 * 3.14); }
      }
      else if(jAnim.type === "C"){ rot = side * 0.45 * Math.sin(p01 * 3.14); reach = 14; }
      else if(jAnim.type === "V" && side === 1){ reach = 15; rot = -0.25; }
    }
    ctx.save(); ctx.translate(-2, side * 20); ctx.rotate(rot);
    ctx.fillStyle = "#a8a29e"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-3, -4.8, 10, 9.6, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(5, -4.2, 8 + reach, 8.4, 3.8); ctx.fill(); ctx.stroke();
    if(side === -1){
      ctx.fillStyle = "#475569"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(13 + reach, 0, 4.8, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#94a3b8"; ctx.fillRect(12 + reach, -3, 3, 6);
    } else {
      ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(13 + reach, 0, 4.6, 0, 6.283); ctx.fill(); ctx.stroke();
    }
    ctx.strokeStyle = "#c026d3"; ctx.shadowColor = "#e879f9"; ctx.shadowBlur = 10; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.moveTo(4, -3.5); ctx.quadraticCurveTo(9 + reach*0.5, 4.5, 13 + reach, -2.5); ctx.stroke();
    ctx.shadowBlur = 0; ctx.restore();
  });
  const bg = ctx.createLinearGradient(-11, -20, 11, 20);
  bg.addColorStop(0, "#a8a29e"); bg.addColorStop(1, "#78716c");
  ctx.fillStyle = bg; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(-11, -21, 22, 42, 8); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-6, -18); ctx.lineTo(8, -11); ctx.moveTo(-6, 18); ctx.lineTo(8, 11); ctx.stroke();
  ctx.fillStyle = "#06b6d4"; ctx.strokeStyle = "#164e63"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(6, -7); ctx.lineTo(13, 0); ctx.lineTo(6, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(5, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(7.2, 0, 7.2, -1.25, 1.25); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(0.5, 0, 11.8, 12.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#92400e"; ctx.beginPath(); ctx.ellipse(0.5, 0, 8.2, 8.8, 0, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "#292524"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(0.5, 0, 8.3, 8.9, 0, 0, 6.283); ctx.stroke();
  if(standExtend > 0 && !barraging){
    if(_step < 3){
      const dir = _step === 1 ? 1 : -1, sweep = (-1.25 + _pr * 2.5) * dir, wLen = 146;
      drawWhipBramble(ctx, 12, dir * 18, sweep, wLen, _pr, dir);
    } else {
      const pullLen = _pk * 150;
      drawBrambleStrand(ctx, 12, 18, 14 + pullLen, 0, { w: 5.5, amp: 12, freq: 3.5, seed: 5 });
      if(_pk > 0.35) drawBrambleRing(ctx, 14 + pullLen, 0, 22 * _pk, { w: 3.5 });
    }
  }
  ctx.restore();
};
window.handleJosephP3Skill = function(key, sk, ang){
  if(!isJosephP3Player() || !state.player || key === "Z") return false;
  const p = state.player, s = state.stats || {};
  if(key === "R" && jCar){
    jCar.exit = true;
    return true;
  }
  if(key !== "R"){
    if(p.cds && (p.cds[key] || 0) > 0) return true;
    const stamCost = sk.stam || 24;
    if(!state.debugInfCd && (p.stam || 0) < stamCost){
      if(typeof addFloater === "function") addFloater(p.x, p.y - 28, "NEED " + stamCost + " STAMINA!", "#ef4444");
      return true;
    }
    if(!state.debugInfCd){
      p.stam = Math.max(0, (p.stam || 0) - stamCost);
      const cdrMult = Math.max(0.25, (1 - (s.cdr || 0)) * (s.cdrMult || 1));
      const xCut = (key === "X" && s.jos3XRank) ? s.jos3XRank * 1.0 : 0; if(p.cds) p.cds[key] = Math.max(1.5, ((sk.cd || 6) - xCut) * cdrMult);
    }
  }
  if(key === "X" && jGrabThrow && jGrabThrow.phase === "hold"){
    jGrabThrow.t = jGrabThrow.dur;
    return true;
  }
  if(key === "X"){
    jAnim = { type: "X", t: 0, dur: 0.45 };
    const reach = 410 * (1 + (s.aoeScale || 0) * 0.25 + (s.jos3XRank || 0) * 0.25);
    const dmg = Math.round((sk.dmg || 46) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (1 + (s.jos3XRank || 0) * 0.30));
    let hitEn = null, bestD = reach;
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.hp <= 0) return;
      const dx = en.x - p.x, dy = en.y - p.y, along = dx * Math.cos(ang) + dy * Math.sin(ang);
      const perp = Math.abs(-dx * Math.sin(ang) + dy * Math.cos(ang));
      if(along > 18 && along < bestD && perp <= (en.r || 16) + 32){ bestD = along; hitEn = en; }
    });
    const tx = hitEn ? hitEn.x : Math.max(46, Math.min(canvas.width - 46, p.x + Math.cos(ang) * reach));
    const ty = hitEn ? hitEn.y : Math.max(116, Math.min(canvas.height - 112, p.y + Math.sin(ang) * reach));
    const pullEnemy = !!(hitEn && !hitEn.isBoss && (hitEn.superArmor || 0) <= 0);
    jGrapple = { t: 0, windup: 0.22, dur: hitEn ? 0.56 : 0.72, sx: p.x, sy: p.y, tx, ty, ang, dmg, hitEn, pullEnemy, done: false, dkHits: new Set() };
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash");
    return true;
  }
  if(key === "C"){
    jAnim = { type: "C", t: 0, dur: 0.55 };
    const rad = 185 * (1 + (s.aoeScale || 0) * 0.3 + (s.jos3CRank || 0) * 0.30);
    const dmg = Math.round((sk.dmg || 38) * (s.dmgMult || 1) * (s.skillDmgMult || 1));
    const tx = Math.max(60, Math.min(canvas.width - 60, p.x + Math.cos(ang) * 95));
    const ty = Math.max(125, Math.min(canvas.height - 120, p.y + Math.sin(ang) * 95));
    jWeb = { x: tx, y: ty, r: rad, t: 0, dur: 1.5 + (s.tsBonus || 0) * 0.6 + (s.jos3Tesla ? 1.0 : 0), pulses: 0, dmg, maxP: 3 + (s.jos3CRank || 0) };
    jFx.push({ type: "ring", x: tx, y: ty, r: rad, life: 0.45, maxLife: 0.45, col: "#c026d3" });
    state.shake = Math.max(state.shake || 0, 12);
    if(typeof addFloater === "function") addFloater(tx, ty - 34, "HERMIT VINE SNARE!", "#e879f9");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
    return true;
  }
  if(key === "V"){
    jAnim = { type: "V", t: 0, dur: 0.45 };
    const dmg = Math.round((sk.dmg || 58) * (s.dmgMult || 1) * (s.skillDmgMult || 1) * (1 + (s.jos3VRank || 0) * 0.35));
    const mx = typeof mouse !== "undefined" ? mouse.x : p.x + Math.cos(ang) * 140;
    const my = typeof mouse !== "undefined" ? mouse.y : p.y + Math.sin(ang) * 140;
    let tgt = null, best = 290;
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.hp <= 0) return;
      const d = Math.hypot(en.x - mx, en.y - my);
      if(d < best && Math.hypot(en.x - p.x, en.y - p.y) <= 340){ best = d; tgt = en; }
    });
    jDiv = { en: tgt, t: 0, dur: 2.25 + (s.jos3VRank || 0) * 0.30, dmg: dmg }; p.invuln = 0; p.vx = 0; p.vy = 0;
    if(typeof addFloater === "function") addFloater(p.x, p.y - 38, "DIVINATION STANCE!", "#e879f9");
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
    const dmg = Math.round((sk.dmg || 72) * (s.dmgMult || 1) * (s.ultDmgMult || 1));
    jCar = { t: 0, dur: 4.8 + (s.jos3Roadtrip ? 1.4 : 0), dmg, hitCd: new Map(), exit: false, coilT: 0 };
    p.invuln = Math.max(p.invuln || 0, 5.0);
    jFx.push({ type: "ring", x: p.x, y: p.y, r: 95, life: 0.38, maxLife: 0.38, col: "#facc15" });
    state.shake = Math.max(state.shake || 0, 14);
    if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "STARDUST ROADTRIP!!", "#facc15");
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
    return true;
  }
  return false;
};
window.stepJosephP3 = function(dt){
  if(!isJosephP3Player()) return;
  const p = state.player, s = state.stats || {};
  if(jAnim){ jAnim.t += dt; if(jAnim.t >= jAnim.dur) jAnim = null; } if(jM1Pull){
    jM1Pull.t += dt; const pr = Math.min(1, jM1Pull.t / jM1Pull.dur), en = jM1Pull.en;
    if(en && en.hp > 0){ en.kbVx = 0; en.kbVy = 0; en.x = jM1Pull.sx + (jM1Pull.tx - jM1Pull.sx)*pr; en.y = jM1Pull.sy + (jM1Pull.ty - jM1Pull.sy)*pr; }
    if(pr >= 1){
      if(en && en.hp > 0){
        _inJHit = true; try { if(typeof damageEnemy === "function") damageEnemy(en, jM1Pull.bonus, true, 440, jM1Pull.ang); else en.hp -= jM1Pull.bonus; } finally { _inJHit = false; }
        en.kbVx = Math.cos(jM1Pull.ang) * 440; en.kbVy = Math.sin(jM1Pull.ang) * 440;
        jFx.push({ type: "ring", x: en.x, y: en.y, r: 64, life: 0.36, maxLife: 0.36, col: "#facc15" });
        for(let k = 0; k < 8; k++){ const sa = Math.random()*6.283, sp = 140+Math.random()*200; jSparks.push({ x: en.x, y: en.y, vx: Math.cos(sa)*sp, vy: Math.sin(sa)*sp, r: 3.4, life: 0.38, maxLife: 0.38, col: "#facc15" }); }
        arcTeslaDamage(en, jM1Pull.bonus); if(typeof addFloater === "function") addFloater(en.x, en.y - 32, "HAMON HAYMAKER +" + jM1Pull.bonus + "!", "#facc15");
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      }
      jM1Pull = null;
    }
  }
  for(const [en, t] of jMarks.entries()){ if(!en || en.hp <= 0 || t - dt <= 0) jMarks.delete(en); else jMarks.set(en, t - dt); }
  if(p && p.barrageTimer > 0){
    jVineTick -= dt;
    if(jVineTick <= 0){
      jVineTick = 0.055;
      const dir = Math.random() < 0.5 ? 1 : -1;
      const sa = p.angle + (Math.random() - 0.5) * 0.95, len = 148 * (1 + (s.aoeScale || 0) * 0.25);
      jFx.push({ type: "whip_lash", x: p.x + Math.cos(p.angle)*14, y: p.y + Math.sin(p.angle)*14, ang: sa, len, dir, life: 0.22, maxLife: 0.22 });
    }
  }
  if(jGrapple && p){
    jGrapple.t += dt; const wu = jGrapple.windup || 0.18;
    const rawU = jGrapple.t <= wu ? 0 : Math.min(1, (jGrapple.t - wu) / jGrapple.dur);
    const pr = rawU * rawU;
    if(jGrapple.t <= wu){
      const coil = Math.sin((jGrapple.t / wu) * 3.14159) * 10;
      p.x = jGrapple.sx - Math.cos(jGrapple.ang) * coil;
      p.y = jGrapple.sy - Math.sin(jGrapple.ang) * coil;
      p.angle = jGrapple.ang; p.invuln = Math.max(p.invuln || 0, 0.25);
    } else if(jGrapple.pullEnemy && jGrapple.hitEn && jGrapple.hitEn.hp > 0){
      jGrapple.hitEn.x = jGrapple.tx + (p.x + Math.cos(jGrapple.ang)*44 - jGrapple.tx) * pr;
      jGrapple.hitEn.y = jGrapple.ty + (p.y + Math.sin(jGrapple.ang)*44 - jGrapple.ty) * pr;
    } else {
      p.x = jGrapple.sx + (jGrapple.tx - jGrapple.sx) * pr; p.y = jGrapple.sy + (jGrapple.ty - jGrapple.sy) * pr;
      p.angle = jGrapple.ang; p.invuln = Math.max(p.invuln || 0, 0.28);
      if(!jGrapple.hitEn && jGrapple.dkHits){
        (state.enemies || new Array()).forEach(en => {
          if(!en || en.hp <= 0 || jGrapple.dkHits.has(en)) return;
          if(Math.hypot(en.x - p.x, en.y - p.y) <= (en.r || 16) + 34){
            jGrapple.dkHits.add(en);
            if(typeof damageEnemy === "function") damageEnemy(en, jGrapple.dmg, true, 420, jGrapple.ang); else en.hp -= jGrapple.dmg;
            if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.85);
            jFx.push({ type: "ring", x: en.x, y: en.y, r: 56, life: 0.3, maxLife: 0.3, col: "#facc15" });
          }
        });
      }
    }
    if(pr >= 1 && !jGrapple.done){
      jGrapple.done = true; state.shake = Math.max(state.shake || 0, 14);
      if(s.jos3Roadtrip && jGrapple.hitEn){ p.comboStep = 3; jRoadBuffT = 3.0; } if(jGrapple.hitEn && jGrapple.hitEn.hp > 0 && jGrapple.pullEnemy){
        jGrabThrow = { phase: "hold", en: jGrapple.hitEn, t: 0, dur: 0.42, tick: 0, dmg: jGrapple.dmg, ang: jGrapple.ang, hitSet: new Set() };
        if(typeof addFloater === "function") addFloater(jGrapple.hitEn.x, jGrapple.hitEn.y - 34, "SUNLIGHT OVERDRIVE!!", "#facc15");
      } else if(jGrapple.hitEn && jGrapple.hitEn.hp > 0){
        if(typeof damageEnemy === "function") damageEnemy(jGrapple.hitEn, jGrapple.dmg, true, 360, jGrapple.ang); else jGrapple.hitEn.hp -= jGrapple.dmg;
        if((jGrapple.hitEn.superArmor || 0) <= 0) jGrapple.hitEn.stun = Math.max(jGrapple.hitEn.stun || 0, 0.85);
        jFx.push({ type: "ring", x: jGrapple.hitEn.x, y: jGrapple.hitEn.y, r: 64, life: 0.34, maxLife: 0.34, col: "#facc15" });
        if(typeof addFloater === "function") addFloater(jGrapple.hitEn.x, jGrapple.hitEn.y - 32, "HERMIT SLAM!", "#facc15");
      } else {
        const slamR = 115; jFx.push({ type: "ring", x: p.x, y: p.y, r: slamR, life: 0.36, maxLife: 0.36, col: "#e879f9" });
        (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= slamR + (en.r || 16)){ if(typeof damageEnemy === "function") damageEnemy(en, Math.round(jGrapple.dmg * 0.85), true, 320, Math.atan2(en.y - p.y, en.x - p.x)); else en.hp -= Math.round(jGrapple.dmg * 0.85); } });
        if(s.jos3Roadtrip && jGrapple.dkHits && jGrapple.dkHits.size > 0){ p.comboStep = 3; jRoadBuffT = 3.0; } if(typeof addFloater === "function") addFloater(p.x, p.y - 30, "HERMIT DROPKICK!!", "#facc15");
      }
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      jGrapple = null;
    }
  }
  if(jGrabThrow && p){
    jGrabThrow.t += dt; const en = jGrabThrow.en;
    if(!en || en.hp <= 0){ jGrabThrow = null; }
    else if(jGrabThrow.phase === "hold"){
      jGrabThrow.ang = p.angle;
      en.x = p.x + Math.cos(p.angle) * 46; en.y = p.y + Math.sin(p.angle) * 46;
      en.kbVx = 0; en.kbVy = 0; if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.25);
      jGrabThrow.tick += dt;
      if(jGrabThrow.tick >= 0.18){
        jGrabThrow.tick = 0; const sd = Math.max(4, Math.round(jGrabThrow.dmg * 0.28));
        if(typeof damageEnemy === "function") damageEnemy(en, sd, false, 0, p.angle); else en.hp -= sd;
        jFx.push({ type: "ring", x: en.x, y: en.y, r: 36, life: 0.22, maxLife: 0.22, col: "#facc15" });
      }
      if(jGrabThrow.t >= jGrabThrow.dur){
        jGrabThrow.phase = "throw"; jGrabThrow.t = 0; jGrabThrow.dur = 0.36;
        jAnim = { type: "X_THROW", t: 0, dur: 0.36 };
        jFx.push({ type: "whip_lash", x: p.x + Math.cos(p.angle)*14, y: p.y + Math.sin(p.angle)*14, ang: p.angle, len: 135, dir: 1, life: 0.28, maxLife: 0.28 });
        if(typeof damageEnemy === "function") damageEnemy(en, Math.round(jGrabThrow.dmg * 0.75), true, 120, jGrabThrow.ang); else en.hp -= Math.round(jGrabThrow.dmg * 0.75);
        en.burnTimer = Math.max(en.burnTimer || 0, 2.0); en.burnDmg = Math.max(en.burnDmg || 0, Math.round(jGrabThrow.dmg * 0.22));
        if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "HERMIT THROW!!", "#e879f9");
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      }
    } else {
      en.x = Math.max(40, Math.min(canvas.width - 40, en.x + Math.cos(jGrabThrow.ang) * 540 * dt));
      en.y = Math.max(112, Math.min(canvas.height - 108, en.y + Math.sin(jGrabThrow.ang) * 540 * dt));
      if(Math.random() < 0.65) jSparks.push({ x: en.x + (Math.random()-0.5)*16, y: en.y + (Math.random()-0.5)*16, vx: -Math.cos(jGrabThrow.ang)*90, vy: -Math.sin(jGrabThrow.ang)*90, r: 4.2, life: 0.28, maxLife: 0.28, col: Math.random() < 0.5 ? "#facc15" : "#e879f9" });
      if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.85);
      (state.enemies || new Array()).forEach(oth => {
        if(!oth || oth === en || oth.hp <= 0 || jGrabThrow.hitSet.has(oth)) return;
        if(Math.hypot(oth.x - en.x, oth.y - en.y) <= (oth.r || 16) + (en.r || 16) + 22){
          jGrabThrow.hitSet.add(oth);
          const cd = Math.round(jGrabThrow.dmg * 0.85);
          if(typeof damageEnemy === "function") damageEnemy(oth, cd, true, 360, jGrabThrow.ang); else oth.hp -= cd;
          if((oth.superArmor || 0) <= 0) oth.stun = Math.max(oth.stun || 0, 0.85);
          jFx.push({ type: "ring", x: oth.x, y: oth.y, r: 58, life: 0.34, maxLife: 0.34, col: "#facc15" });
        }
      });
      if(jGrabThrow.t >= jGrabThrow.dur){
        jFx.push({ type: "ring", x: en.x, y: en.y, r: 68, life: 0.36, maxLife: 0.36, col: "#c026d3" });
        jGrabThrow = null;
      }
    }
  }
  if(jGrabThrow && jGrabThrow.en && jGrabThrow.en.hp > 0){
    if(p && jGrabThrow.phase === "hold") drawBrambleStrand(ctx, p.x, p.y, jGrabThrow.en.x, jGrabThrow.en.y, { w: 5.5, amp: 10, freq: 3.5 });
    drawBrambleRing(ctx, jGrabThrow.en.x, jGrabThrow.en.y, (jGrabThrow.en.r || 16) + 12, { w: 4, col: "#c026d3", hi: "#facc15" });
  }
  if(jWeb){
    jWeb.t += dt; const maxP = jWeb.maxP || 3, targetP = Math.min(maxP, Math.floor(jWeb.t / (jWeb.dur / maxP)) + 1);
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.hp <= 0) return;
      if(Math.hypot(en.x - jWeb.x, en.y - jWeb.y) <= jWeb.r + (en.r || 16) && (en.superArmor || 0) <= 0){
        en.vx = 0; en.vy = 0; en.stun = Math.max(en.stun || 0, 0.2); en.x += (jWeb.x - en.x) * 2.5 * dt; en.y += (jWeb.y - en.y) * 2.5 * dt;
      }
    });
    while(jWeb.pulses < targetP){
      jWeb.pulses++; const pd = Math.max(4, Math.round(jWeb.dmg * 0.45));
      jFx.push({ type: "ring", x: jWeb.x, y: jWeb.y, r: jWeb.r, life: 0.32, maxLife: 0.32, col: jWeb.pulses === 3 ? "#facc15" : "#e879f9" });
      (state.enemies || new Array()).forEach(en => {
        if(en && en.hp > 0 && Math.hypot(en.x - jWeb.x, en.y - jWeb.y) <= jWeb.r + (en.r || 16)){
          if(typeof damageEnemy === "function") damageEnemy(en, pd, jWeb.pulses === 3, 60, Math.atan2(en.y - jWeb.y, en.x - jWeb.x)); else en.hp -= pd;
        }
      });
    }
    if(jWeb.t >= jWeb.dur) jWeb = null;
  }
  if(jDiv){
      const p3Act = jDiv.t > 0.05 && ((p.dashTimer || 0) > 0 || (p.barrageTimer || 0) > 0 || (p.windup || 0) > 0 || (p.standExtend || 0) > 0 || !!jGrapple || !!jGrabThrow || !!jCar || (jAnim && jAnim.type !== "V") || (typeof mouse !== "undefined" && mouse && mouse.down)); if(p3Act){ jDiv.t = jDiv.dur; if(jAnim && jAnim.type === "V") jAnim = null; } else { jDiv.t += dt; p.vx = 0; p.vy = 0; p.invuln = 0; }
      if(jDiv.t >= jDiv.dur){
        jDiv = null;
        if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "WHIFF...", "#94a3b8");
      }
    }
    window._tryJosephP3Counter = function(pl, isProj){
      if(typeof window.isJosephP3Player === "function" && !window.isJosephP3Player()) return false;
      if(!jDiv) return false;
      if(isProj && state.projectiles){
        const hpj = state.projectiles.find(pr => pr && !pr.fromPlayer && Math.hypot(pr.x - pl.x, pr.y - pl.y) <= 56);
        if(hpj) hpj.life = 0;
      }
      let en = null, bd = 99999;
      (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const dist = Math.hypot(e.x - pl.x, e.y - pl.y); if(dist < bd){ bd = dist; en = e; } } });
      const dmg = jDiv.dmg; jDiv = null; pl.invuln = 0.55; state.shake = 14;
      if(en){
        if(typeof damageEnemy === "function") damageEnemy(en, dmg, true, 200, Math.atan2(en.y - pl.y, en.x - pl.x)); else en.hp -= dmg;
        arcTeslaDamage(en, dmg);
        const s = state.stats || {};
        if(s.jos3VRank && pl.cds) pl.cds.V = Math.max(0, (pl.cds.V || 0) * Math.pow(0.55, s.jos3VRank));
        if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 1.45);
        en.burnTimer = Math.max(en.burnTimer || 0, 2.5); en.burnDmg = Math.max(en.burnDmg || 0, Math.round(dmg * 0.25));
        jFx.push({ type:"ring", x:en.x, y:en.y, r:68, life:0.45, maxLife:0.45, col:"#facc15" });
        if(typeof addFloater === "function") addFloater(en.x, en.y - 36, "TOO SLOW! HERMIT PURPLE!!", "#facc15");
      }
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
      return true;
    };
    if(jCar && p){
    jCar.t += dt; p.invuln = Math.max(p.invuln || 0, 0.35);
    const mx = typeof mouse !== "undefined" ? mouse.x : p.x + Math.cos(p.angle)*120;
    const my = typeof mouse !== "undefined" ? mouse.y : p.y + Math.sin(p.angle)*120;
    const ta = Math.atan2(my - p.y, mx - p.x), diff = Math.atan2(Math.sin(ta - p.angle), Math.cos(ta - p.angle));
    p.angle += diff * Math.min(1, dt * 5.2);
    p.x = Math.max(64, Math.min(canvas.width - 64, p.x + Math.cos(p.angle) * 310 * dt));
    p.y = Math.max(128, Math.min(canvas.height - 124, p.y + Math.sin(p.angle) * 310 * dt));
    for(const [en, cd] of jCar.hitCd.entries()){ if(cd - dt <= 0) jCar.hitCd.delete(en); else jCar.hitCd.set(en, cd - dt); }
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.hp <= 0 || jCar.hitCd.has(en)) return;
      if(Math.hypot(en.x - p.x, en.y - p.y) <= (en.r || 16) + 54){
        jCar.hitCd.set(en, 0.45); const ka = p.angle + (Math.random() - 0.5) * 0.8;
        if(typeof damageEnemy === "function") damageEnemy(en, jCar.dmg, true, 540, ka); else en.hp -= jCar.dmg;
        if(!en.isDummy){ en.kbVx = (en.kbVx || 0) + Math.cos(ka)*540; en.kbVy = (en.kbVy || 0) + Math.sin(ka)*540; }
        if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.7); if(s.jos3Roadtrip && p.cds){ p.cds.X = Math.max(0, (p.cds.X || 0) - 1.5); p.cds.V = Math.max(0, (p.cds.V || 0) - 1.5); }
      }
    });
    if(s.jos3Roadtrip){ jCar.coilT = (jCar.coilT || 0) - dt; if(jCar.coilT <= 0){ jCar.coilT = 0.45; const zd = Math.max(8, Math.round(jCar.dmg * 0.35)); (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= 145){ if(typeof damageEnemy === "function") damageEnemy(en, zd, false, 80, Math.atan2(en.y - p.y, en.x - p.x)); else en.hp -= zd; jFx.push({ type: "vine", x1: p.x + Math.cos(p.angle)*42, y1: p.y + Math.sin(p.angle)*42, x2: en.x, y2: en.y, life: 0.18, maxLife: 0.18, col: "#facc15" }); } }); } } if(jCar.exit || jCar.t >= jCar.dur){
      const cx = Math.max(54, Math.min(canvas.width - 54, p.x + Math.cos(p.angle)*110));
      const cy = Math.max(122, Math.min(canvas.height - 118, p.y + Math.sin(p.angle)*110));
      const finDmg = Math.round(jCar.dmg * 1.25);
      jFx.push({ type: "ring", x: cx, y: cy, r: 145, life: 0.48, maxLife: 0.48, col: "#f97316" });
      state.shake = Math.max(state.shake || 0, 18);
      (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - cx, en.y - cy) <= 145 + (en.r || 16)){ if(typeof damageEnemy === "function") damageEnemy(en, finDmg, true, 480, Math.atan2(en.y - cy, en.x - cx)); else en.hp -= finDmg; } });
      if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "CRASH FINISHER!!", "#f97316");
      jCar = null;
    }
  }
  for(let i = jSparks.length - 1; i >= 0; i--){ const sp = jSparks[i]; sp.life -= dt; sp.x += sp.vx*dt; sp.y += sp.vy*dt; if(sp.life <= 0) jSparks.splice(i, 1); }
  for(let i = jFx.length - 1; i >= 0; i--){ jFx[i].life -= dt; if(jFx[i].life <= 0) jFx.splice(i, 1); }
};
window.drawJosephP3VFX = function(ctx){
  if(!isJosephP3Player()) return;
  const p = state.player, now = performance.now() * 0.008;
  jMarks.forEach((t, en) => {
    if(!en || en.hp <= 0) return;
    drawBrambleRing(ctx, en.x, en.y, (en.r || 16) + 10, { w: 3.2, col: "#c026d3", hi: "#facc15" });
  });
  if(jGrapple && p){
    const ext = Math.min(1, jGrapple.t / ((jGrapple.windup || 0.18) * 0.75));
    const tx = jGrapple.hitEn ? jGrapple.hitEn.x : jGrapple.tx, ty = jGrapple.hitEn ? jGrapple.hitEn.y : jGrapple.ty;
    const gx = p.x + (tx - p.x) * ext, gy = p.y + (ty - p.y) * ext;
    drawBrambleStrand(ctx, p.x, p.y, gx, gy, { w: 6, amp: 12, freq: 4.0 });
    if(ext >= 0.95) drawBrambleRing(ctx, gx, gy, 24, { w: 4, col: "#c026d3", hi: "#facc15" });
  }
  if(jGrabThrow && jGrabThrow.en && jGrabThrow.en.hp > 0){
    if(p && jGrabThrow.phase === "hold") drawBrambleStrand(ctx, p.x, p.y, jGrabThrow.en.x, jGrabThrow.en.y, { w: 5.5, amp: 10, freq: 3.5 });
    drawBrambleRing(ctx, jGrabThrow.en.x, jGrabThrow.en.y, (jGrabThrow.en.r || 16) + 12, { w: 4, col: "#c026d3", hi: "#facc15" });
  }
  if(jWeb){
    drawBrambleRing(ctx, jWeb.x, jWeb.y, jWeb.r, { w: 4.5 });
    drawBrambleRing(ctx, jWeb.x, jWeb.y, jWeb.r * 0.56, { w: 3.6, col: "#a21caf", hi: "#facc15" });
    for(let k = 0; k < 6; k++){
      const a = (k / 6) * 6.28318 + Math.sin(now * 0.6) * 0.08;
      drawBrambleStrand(ctx, jWeb.x, jWeb.y, jWeb.x + Math.cos(a)*jWeb.r, jWeb.y + Math.sin(a)*jWeb.r, { w: 3.6, amp: 8, freq: 2.4, seed: k, hamon: k % 2 === 0 });
    }
  }
  if(jDiv && typeof state !== "undefined" && state && state.player){ jDiv.en = state.player;
    const en = jDiv.en, er = (en.r || 16) + 16;
    drawBrambleRing(ctx, en.x, en.y, er, { w: 4.2, col: "#c026d3", hi: "#facc15" });
    for(let k = 0; k < 4; k++){
      const a = now * 1.4 + k * 1.5708;
      drawBrambleStrand(ctx, en.x + Math.cos(a)*(er+18), en.y + Math.sin(a)*(er+18), en.x + Math.cos(a)*(er-6), en.y + Math.sin(a)*(er-6), { w: 4, amp: 6, freq: 2, seed: k });
    }
  }
  jFx.forEach(fx => {
    const a = Math.max(0, fx.life / fx.maxLife);
    ctx.save(); ctx.globalAlpha = a;
    if(fx.type === "whip_lash"){
      drawWhipBramble(ctx, fx.x, fx.y, fx.ang, fx.len, 1 - a, fx.dir);
    } else if(fx.type === "vine"){
      drawBrambleStrand(ctx, fx.x1, fx.y1, fx.x2, fx.y2, { w: 5.2 * a, amp: 14, freq: 3.2, col: fx.col === "#facc15" ? "#eab308" : "#c026d3", seed: fx.x2 * 0.1 });
    } else if(fx.type === "ring"){
      const rr = fx.r * (1.15 - a * 0.35);
      drawBrambleRing(ctx, fx.x, fx.y, rr, { w: 4.8 * a, col: fx.col || "#c026d3" });
      for(let b = 0; b < 6; b++){ const ba = (b / 6) * 6.283 + a * 2; drawBrambleStrand(ctx, fx.x + Math.cos(ba)*(rr*0.4), fx.y + Math.sin(ba)*(rr*0.4), fx.x + Math.cos(ba)*rr, fx.y + Math.sin(ba)*rr, { w: 3.6*a, amp: 8, freq: 2.2, seed: b }); }
    }
    ctx.restore();
  });
  jSparks.forEach(sp => {
    const a = Math.max(0, sp.life / sp.maxLife), sr = sp.r * 2.0 * a;
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = sp.col; ctx.shadowBlur = 10; ctx.fillStyle = sp.col;
    ctx.beginPath(); ctx.moveTo(sp.x, sp.y - sr); ctx.lineTo(sp.x + sr*0.35, sp.y - sr*0.35); ctx.lineTo(sp.x + sr, sp.y); ctx.lineTo(sp.x + sr*0.35, sp.y + sr*0.35); ctx.lineTo(sp.x, sp.y + sr); ctx.lineTo(sp.x - sr*0.35, sp.y + sr*0.35); ctx.lineTo(sp.x - sr, sp.y); ctx.lineTo(sp.x - sr*0.35, sp.y - sr*0.35); ctx.closePath(); ctx.fill();
    ctx.restore();
  });
};
})();


















