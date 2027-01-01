(function(){
const LEG_OUTFITS = {
  giorno: { pant: "#db2777", cuff: "#84cc16", boot: "#451a03", sole: "#facc15", stroke: "#500724" },
  jonathan:  { pant: "#1d4ed8", cuff: "#facc15", boot: "#451a03", sole: "#1c1917", stroke: "#1e3a8a" },
  joseph:    { pant: "#57534e", cuff: "#a8a29e", boot: "#78350f", sole: "#292524", stroke: "#292524" },
  joseph_p3: { pant: "#44403c", cuff: "#d6d3d1", boot: "#78350f", sole: "#1c1917", stroke: "#1c1917" },
  jotaro:    { pant: "#09090b", cuff: "#facc15", boot: "#1e1b4b", sole: "#09090b", stroke: "#27272a" },
  dio:       { pant: "#eab308", cuff: "#16a34a", boot: "#92400e", sole: "#facc15", stroke: "#713f12" },
  josuke:    { pant: "#1e1b4b", cuff: "#f472b6", boot: "#0f172a", sole: "#38bdf8", stroke: "#312e81" },
  kira:      { pant: "#a5b4fc", cuff: "#818cf8", boot: "#451a03", sole: "#1c1917", stroke: "#312e81" },
  polnareff: { pant: "#18181b", cuff: "#e2e8f0", boot: "#334155", sole: "#94a3b8", stroke: "#09090b" },
  caesar:    { pant: "#3f6212", cuff: "#fef3c7", boot: "#7c2d12", sole: "#451a03", stroke: "#1a2e05" },
  dio_p1:    { pant: "#7f1d1d", cuff: "#facc15", boot: "#1c1917", sole: "#facc15", stroke: "#450a0a" },
  kars:      { pant: "#3b0764", cuff: "#facc15", boot: "#581c87", sole: "#facc15", stroke: "#1e1b4b" }
};
function drawSingleArticulatedLeg(ctx, side, reach, rot, st, isKick){
  ctx.save();
  ctx.translate(0, side * 9.5);
  ctx.rotate(rot);
  const back = reach < 0, len = 13 + Math.abs(reach) * 0.55;
  if(back) ctx.scale(-1, 1);
  ctx.fillStyle = st.pant; ctx.strokeStyle = st.stroke; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(-3, -4.2, len, 8.4, 4); ctx.fill(); ctx.stroke();
  const cuffX = len - 4;
  ctx.fillStyle = st.cuff;
  ctx.fillRect(cuffX, -4.0, 3.2, 8.0);
  const bootX = cuffX + 2.6, bootW = isKick ? 11 : 9.5;
  ctx.fillStyle = st.boot; ctx.strokeStyle = st.stroke; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(bootX, -4.4, bootW, 8.8, 3.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = st.sole;
  ctx.fillRect(bootX + bootW - 3.2, -3.8, 2.8, 7.6);
  if(isKick && !back){
    ctx.strokeStyle = st.cuff; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(bootX + bootW + 2, 0, 10, -0.85, 0.85); ctx.stroke();
  }
  ctx.restore();
}
window.drawFighterLegs = function(ctx, charId, standExtend, barraging, windupProgress){
  const st = LEG_OUTFITS[charId];
  if(!st) return;
  const p = typeof state !== "undefined" ? state.player : null;
  const step = p ? (p.comboStep || 1) : 1;
  const dashT = p ? Math.max(p.dashTimer || 0, p.karsDashTask ? 0.15 : 0) : 0;
  const spinT = p ? (p.spinTimer || 0) : 0;
  const isShadowD = (typeof isShadowDioSelected === "function" && isShadowDioSelected());
  let mode = null;
  const isBarrageWindup = p && (p.barrageTimer > 0 || p.windupKey === "Z" || p.activeSkill === "Z");
  if(dashT > 0) mode = "dash";
  else if(spinT > 0 || (charId === "kars" && barraging)) mode = "kick";
  else if(windupProgress > 0 && !isBarrageWindup && !barraging) mode = "lunge";

  if(!mode) return;
  const now = performance.now() * 0.02;
  if(mode === "kick"){
    const ext = standExtend > 0 ? Math.sin(Math.min(1, standExtend / 0.32) * 3.14159) : 0.85;
    drawSingleArticulatedLeg(ctx, -1, -8, -0.28, st, false);
    drawSingleArticulatedLeg(ctx, 1, 14 + ext * 18, -0.14, st, true);
  } else if(mode === "heavy"){
    const ext = Math.sin(Math.min(1, standExtend / 0.36) * 3.14159);
    drawSingleArticulatedLeg(ctx, -1, 10 + ext * 14, -0.12, st, false);
    drawSingleArticulatedLeg(ctx, 1, -10 - ext * 6, 0.22, st, false);
  } else if(mode === "dash"){
    const dp = Math.sin(Math.min(1, dashT / 0.18) * 3.14159);
    let mx = 0, my = 0;
    if(typeof keys !== "undefined"){
      if(keys["KeyW"] || keys["ArrowUp"]) my -= 1;
      if(keys["KeyS"] || keys["ArrowDown"]) my += 1;
      if(keys["KeyA"] || keys["ArrowLeft"]) mx -= 1;
      if(keys["KeyD"] || keys["ArrowRight"]) mx += 1;
    }
    const fAng = p ? (p.angle || 0) : 0;
    const mvAng = (mx !== 0 || my !== 0) ? Math.atan2(my, mx) : fAng;
    const rel = Math.atan2(Math.sin(mvAng - fAng), Math.cos(mvAng - fAng));
    const swap = (p && p.comboStep % 2 === 0) ? -1 : 1;
    if(Math.abs(rel) > 2.35){
      drawSingleArticulatedLeg(ctx, -swap, 10 + dp * 6, -0.14 * swap, st, false);
      drawSingleArticulatedLeg(ctx, swap, -18 - dp * 14, 0.16 * swap, st, true);
    } else if(Math.abs(rel) >= 0.75){
      const sDir = rel > 0 ? 1 : -1;
      drawSingleArticulatedLeg(ctx, sDir, 16 + dp * 14, sDir * 1.35, st, true);
      drawSingleArticulatedLeg(ctx, -sDir, 10 + dp * 8, sDir * 1.52, st, false);
    } else {
      drawSingleArticulatedLeg(ctx, -swap, 16 + dp * 14, -0.12 * swap, st, true);
      drawSingleArticulatedLeg(ctx, swap, -14 - dp * 10, 0.22 * swap, st, false);
    }
  } else if(mode === "lunge"){
    const stride = windupProgress * 14;
    drawSingleArticulatedLeg(ctx, -1, stride, -0.10, st, false);
    drawSingleArticulatedLeg(ctx, 1, -stride * 0.7, 0.18, st, false);
  } else if(mode === "barrage"){
    const pulse = Math.sin(now) * 2.5;
    drawSingleArticulatedLeg(ctx, -1, 8 + pulse, -0.14, st, false);
    drawSingleArticulatedLeg(ctx, 1, -8 - pulse, 0.18, st, false);
  }
};
})();










