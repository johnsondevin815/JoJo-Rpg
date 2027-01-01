window.drawRingoMandomModel = function(ctx, en){
  if(!ctx || !en) return;
  const now = performance.now(), p = (typeof state !== "undefined") ? state.player : null;
  const ra = (en._aimT > 0) ? en._aimAng : (p ? Math.atan2(p.y - en.y, p.x - en.x) : (en.angle || 0));
    (en._trail || new Array()).forEach((pt, ti) => {
      const tf = (ti + 1) / en._trail.length;
      ctx.fillStyle = "rgba(217,70,239," + (tf * 0.16).toFixed(2) + ")";
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 16 * tf, 0, 6.283); ctx.fill();
    });
    ctx.save(); ctx.translate(en.x, en.y); ctx.rotate(ra); ctx.scale(1.14, 1.14);
    ctx.fillStyle = "rgba(0,0,0,0.34)"; ctx.beginPath(); ctx.ellipse(-1, 0, 17, 22, 0, 0, 6.283); ctx.fill();

    const moving = (en._strideSpd || 0) > 25 ? Math.sin(now * 0.018) * 7.5 : 1.2;
    new Array(-1, 1).forEach(sd => {
      const lx = sd * moving;
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-4 + lx, sd * 9.5 - 4.2, 14, 8.4, 3.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#5c3a21"; ctx.strokeStyle = "#271509"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(8 + lx, sd * 9.5 - 3.6); ctx.lineTo(16 + lx, sd * 9.5);
      ctx.lineTo(8 + lx, sd * 9.5 + 3.6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#facc15";
      new Array(-2.2, 0, 2.2).forEach(sy => { ctx.beginPath(); ctx.arc(7.5 + lx, sd * 9.5 + sy, 0.9, 0, 6.283); ctx.fill(); });
    });
    ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.roundRect(-3, 14.5, 10, 6.5, 2); ctx.fill(); ctx.stroke();

    if(en._clickT > 0){
      new Array(-1, 1).forEach(sd => {
        ctx.save(); ctx.translate(1, sd * 18.5); ctx.rotate(sd < 0 ? 0.52 : -0.78);
        ctx.fillStyle = "#e5ae81"; ctx.strokeStyle = "#5c2d0c"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(-2, -4, 17, 8, 3.5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#696492"; ctx.strokeStyle = "#312e4a"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.roundRect(11, -4.1, 5.5, 8.2, 2); ctx.fill(); ctx.stroke();
        if(sd < 0){ ctx.fillStyle = "#e2e8f0"; ctx.fillRect(8.5, -4.4, 2.4, 8.8); }
        ctx.restore();
      });
      ctx.strokeStyle = "#f0abfc"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(13, -4, 7 + Math.sin(now * 0.04) * 2, 0, 6.283); ctx.stroke();
    } else {
      ctx.save(); ctx.translate(0, -18.5); ctx.rotate(0.18);
      ctx.fillStyle = "#e5ae81"; ctx.strokeStyle = "#5c2d0c"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-3, -4.1, 16, 8.2, 3.6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.1;
      ctx.fillRect(7.8, -4.5, 2.6, 9);
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(9.1, 0, 1.5, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#696492"; ctx.strokeStyle = "#2e2a47"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(10.5, -4.2, 5.5, 8.4, 2.2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e5ae81";
      new Array(-2.2, 0, 2.2).forEach(fy => { ctx.beginPath(); ctx.arc(16.5, fy, 1.3, 0, 6.283); ctx.fill(); });
      ctx.restore();

      const kick = (en._muzzle > 0) ? -4.5 : 0;
      ctx.save(); ctx.translate(kick, 18.5); ctx.rotate(-0.14);
      ctx.fillStyle = "#e5ae81"; ctx.strokeStyle = "#5c2d0c"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-3, -4.2, 20, 8.4, 3.6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#696492"; ctx.strokeStyle = "#2e2a47"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(12.5, -4.3, 6, 8.6, 2.2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7c2d12"; ctx.strokeStyle = "#271509"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(16, 0.5, 5.5, 4.5, 1.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#475569"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(18.5, -2.8, 7.5, 5.8, 1.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#94a3b8"; ctx.fillRect(19.8, -2.0, 5, 1.6);
      ctx.fillStyle = "#334155"; ctx.fillRect(25.5, -2.0, 12.5, 3.6); ctx.strokeRect(25.5, -2.0, 12.5, 3.6);
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(26, -1.5, 11, 1.1);
      ctx.fillStyle = "#0f172a"; ctx.fillRect(36.5, -2.8, 1.5, 1.2);
      if(en._muzzle > 0){
        ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.moveTo(39, 0); ctx.lineTo(54, -7); ctx.lineTo(47, 0); ctx.lineTo(54, 7); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(42, 0, 4.2, 0, 6.283); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    const spineAnchors = new Array(-10.5, -6, -1.5, 3, 7.5, 11.5);
    spineAnchors.forEach((sy, idx) => {
      const wave = Math.sin(now * 0.005 + idx * 0.95) * 3.2;
      const cx1 = -25 - (idx % 2) * 4, cy1 = 15 - idx * 2.4 + wave;
      const cx2 = -22, cy2 = sy + wave * 0.6;
      ctx.strokeStyle = "#701a75"; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(-13, 16.5); ctx.bezierCurveTo(cx1, cy1, cx2, cy2, -9.2, sy); ctx.stroke();
      ctx.strokeStyle = "#d946ef"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-13, 16.5); ctx.bezierCurveTo(cx1, cy1, cx2, cy2, -9.2, sy); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(-11.2, sy + (cy2 - sy) * 0.16, 2.5, 0, 6.283); ctx.fill(); ctx.stroke();
    });

    const tg = ctx.createLinearGradient(-11, 0, 10, 0);
    tg.addColorStop(0, "#cbd5e1"); tg.addColorStop(0.55, "#f1f5f9"); tg.addColorStop(1, "#ffffff");
    ctx.fillStyle = tg; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-11, -19.5, 19.5, 39, 8.5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.2;
    new Array(-1, 1).forEach(sd => {
      ctx.beginPath(); ctx.moveTo(-8, sd * 17.5); ctx.lineTo(6, sd * 17.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-4, sd * 7); ctx.lineTo(6, sd * 4.5); ctx.stroke();
    });
    ctx.fillStyle = "#b45309"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.3;
    ctx.fillRect(-3.5, -18.8, 3.8, 37.6);
    ctx.fillStyle = "#facc15";
    for(let blt = -15; blt <= -6; blt += 3){ ctx.fillRect(-3.1, blt, 3.0, 1.6); }
    ctx.fillStyle = "#1e1b4b"; ctx.strokeStyle = "#e899dc"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(6.8, 0, 3.6, 0, 6.283); ctx.fill(); ctx.stroke();

    const cg = ctx.createLinearGradient(0, 0, 9, 0);
    cg.addColorStop(0, "#c68657"); cg.addColorStop(1, "#eab68c");
    ctx.fillStyle = cg; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(8.5, -5.2); ctx.lineTo(-0.5, 0); ctx.lineTo(8.5, 5.2); ctx.closePath(); ctx.fill(); ctx.stroke();

    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(3, -11.5); ctx.quadraticCurveTo(-12.5, -13.5, -13.5, 0);
    ctx.quadraticCurveTo(-12.5, 13.5, 3, 11.5);
    ctx.quadraticCurveTo(-7.5, 9.5, -8.5, 0); ctx.quadraticCurveTo(-7.5, -9.5, 3, -11.5);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    const mg = ctx.createLinearGradient(-20, 10, -7, 24);
    mg.addColorStop(0, "#6e474d"); mg.addColorStop(0.5, "#cfa5a8"); mg.addColorStop(1, "#5c373c");
    ctx.fillStyle = mg; ctx.strokeStyle = "#3b1d22"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(-12.5, 17, 7.2, 11.5, 0.22, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e2c2c6"; ctx.fillRect(-16.5, 15.5, 6, 3);
    const hg = ctx.createRadialGradient(-13, 17.5, 1.5, -15, 19, 9.5);
    hg.addColorStop(0, "#fbcfe8"); hg.addColorStop(0.5, "#c026d3"); hg.addColorStop(1, "#581c87");
    ctx.fillStyle = hg; ctx.strokeStyle = "#4a044e"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(-15, 19, 7.4, 9.2, -0.25, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.ellipse(-15, 19, 7.4, 9.2, -0.25, 0, 6.283); ctx.clip();
    ctx.strokeStyle = "#f5d0fe"; ctx.lineWidth = 1.15;
    for(let k = -12; k <= 12; k += 4.5){
      ctx.beginPath(); ctx.moveTo(-24, 19 + k - 6); ctx.lineTo(-6, 19 + k + 6);
      ctx.moveTo(-24, 19 + k + 6); ctx.lineTo(-6, 19 + k - 6); ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = "#eab68c"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(5.8, 0, 8.3, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(11.0, 0, 3.3, -1.05, 1.05); ctx.stroke();
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(12.2, -1.1, 2.2, 2.2);

    ctx.fillStyle = "#64748b"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(2.4, 0, 9.3, 0.85, 5.43); ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array(
      { by: -4.2, tx: -11.5, ty: -7.4, w: 2.8 },
      { by: 4.2, tx: -11.5, ty: 7.4, w: 2.8 },
{ by: -1.8, tx: -13.2, ty: -3.5, w: 3.0 },
{ by: 1.8, tx: -13.2, ty: 3.5, w: 3.0 },
{ by: 0, tx: -14.0, ty: 0, w: 3.2 }
).forEach(lk => {
ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.2;
ctx.beginPath(); ctx.moveTo(4, lk.by - lk.w); ctx.quadraticCurveTo(-3.5, lk.ty * 0.7, lk.tx, lk.ty);
ctx.quadraticCurveTo(-3.5, lk.ty * 0.7 + lk.w * 0.4, 4, lk.by + lk.w); ctx.closePath(); ctx.fill(); ctx.stroke();
});
const crg = ctx.createRadialGradient(4.8, -1.5, 1, 3, 0, 8.5);
crg.addColorStop(0, "#ffffff"); crg.addColorStop(0.6, "#e2e8f0"); crg.addColorStop(1, "#94a3b8");
ctx.fillStyle = crg; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.2;
ctx.beginPath(); ctx.arc(3.8, 0, 7.5, 0.98, 5.30); ctx.closePath(); ctx.fill(); ctx.stroke();
ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.0;
ctx.beginPath(); ctx.arc(5.8, 0, 7.8, -0.95, 0.95); ctx.stroke();
ctx.restore();
const hpPct = Math.max(0, Math.min(1, en.hp / Math.max(1, en.maxHp)));
ctx.save();
ctx.fillStyle = "rgba(9,13,22,0.85)"; ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 1.4;
ctx.fillRect(en.x - 28, en.y - 36, 56, 7); ctx.strokeRect(en.x - 28, en.y - 36, 56, 7);
ctx.fillStyle = "#e879f9"; ctx.fillRect(en.x - 27, en.y - 35, 54 * hpPct, 5);
ctx.fillStyle = "#f5d0fe"; ctx.font = "900 10px sans-serif"; ctx.textAlign = "center";
ctx.fillText("RINGO ROADAGAIN", en.x, en.y - 41); if((en.stun || 0) > 0 && window.drawJoJoStunStars) window.drawJoJoStunStars(ctx, en.x, en.y - 25, 14);
ctx.restore();
};  

window.drawRingoProjectilesVFX = function(ctx, rv){
  if(!ctx || !rv) return;
  const now = performance.now();
  if(rv._aimT > 0){
    const ra = rv._aimAng || 0;
    ctx.save(); ctx.strokeStyle = "rgba(250,204,21,0.72)"; ctx.lineWidth = 1.8; ctx.setLineDash(new Array(8, 5));
    ctx.beginPath(); ctx.moveTo(rv.x + Math.cos(ra) * 26, rv.y + Math.sin(ra) * 26);
    ctx.lineTo(rv.x + Math.cos(ra) * 760, rv.y + Math.sin(ra) * 760); ctx.stroke(); ctx.restore();
  }
  (rv._shells || new Array()).forEach(sh => {
    ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(now * 0.03);
    ctx.fillStyle = "#facc15"; ctx.fillRect(-3, -1.5, 6, 3); ctx.restore();
  });
  (rv._bullets || new Array()).forEach(bl => {
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    for(let t = 0; t < (bl.trail || new Array()).length; t++){
      const pt = bl.trail[t], tf = (t + 1) / bl.trail.length;
      ctx.strokeStyle = "rgba(253,224,71," + (tf * 0.75).toFixed(2) + ")"; ctx.lineWidth = 4.2 * tf;
      ctx.beginPath();
      const px0 = t > 0 ? bl.trail[t - 1].x : pt.x, py0 = t > 0 ? bl.trail[t - 1].y : pt.y;
      ctx.moveTo(px0, py0); ctx.lineTo(pt.x, pt.y); ctx.stroke();
    }
    ctx.translate(bl.x, bl.y); ctx.rotate(bl.ang || 0);
    ctx.fillStyle = "#fde047";
    ctx.beginPath(); ctx.moveTo(11, 0); ctx.lineTo(-5, -3.5); ctx.lineTo(-8, 0); ctx.lineTo(-5, 3.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(4, 0, 2.4, 0, 6.283); ctx.fill();
    ctx.restore();
  });
};


