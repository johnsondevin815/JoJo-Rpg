// High-Craft Roster-Wide JoJo Tarot & Upgrade Illustrations
if (typeof window.registerCardModel === "function") {
  registerCardModel("aja", (c, w, h) => {
    const cx = w * 0.5, cy = h * 0.54;
    const beam = c.createRadialGradient(cx, cy, 4, cx, cy, 44);
    beam.addColorStop(0, "rgba(255,255,255,0.95)"); beam.addColorStop(0.35, "rgba(250,204,21,0.55)"); beam.addColorStop(0.7, "rgba(239,68,68,0.28)"); beam.addColorStop(1, "rgba(239,68,68,0)");
    c.fillStyle = beam; c.beginPath(); c.arc(cx, cy, 44, 0, 6.283); c.fill();
    c.fillStyle = "#b45309"; c.strokeStyle = "#fef08a"; c.lineWidth = 2;
    c.beginPath(); c.arc(cx, cy, 26, 0, 6.283); c.fill(); c.stroke();
    c.fillStyle = "#7f1d1d"; c.beginPath(); c.arc(cx, cy, 20, 0, 6.283); c.fill();
    const gemG = c.createLinearGradient(cx - 14, cy - 18, cx + 14, cy + 18);
    gemG.addColorStop(0, "#fca5a5"); gemG.addColorStop(0.45, "#ef4444"); gemG.addColorStop(1, "#7f1d1d");
    c.fillStyle = gemG; c.strokeStyle = "#090d16"; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(cx - 7, cy - 18); c.lineTo(cx + 7, cy - 18); c.lineTo(cx + 16, cy - 6); c.lineTo(cx + 16, cy + 6); c.lineTo(cx + 7, cy + 18); c.lineTo(cx - 7, cy + 18); c.lineTo(cx - 16, cy + 6); c.lineTo(cx - 16, cy - 6); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = "rgba(254,202,202,0.75)"; c.lineWidth = 1.2;
    c.strokeRect(cx - 8, cy - 10, 16, 20);
    c.beginPath(); c.moveTo(cx - 16, cy - 6); c.lineTo(cx - 8, cy - 10); c.moveTo(cx + 16, cy - 6); c.lineTo(cx + 8, cy - 10); c.moveTo(cx - 16, cy + 6); c.lineTo(cx - 8, cy + 10); c.moveTo(cx + 16, cy + 6); c.lineTo(cx + 8, cy + 10); c.stroke();
    c.fillStyle = "#ffffff"; c.beginPath(); c.arc(cx - 4, cy - 6, 3.2, 0, 6.283); c.fill();
  });
  registerCardModel("clacker", (c, w, h) => {
    const cx = w * 0.5, cy = h * 0.56;
    c.strokeStyle = "#fde047"; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(cx - 28, cy - 14); c.quadraticCurveTo(cx, cy - 34, cx + 28, cy - 14); c.stroke();
    c.fillStyle = "#facc15"; c.beginPath(); c.arc(cx, cy - 24, 4.2, 0, 6.283); c.fill();
    new Array(-28, 28).forEach(ox => {
      c.strokeStyle = "rgba(250,204,21,0.45)"; c.lineWidth = 2;
      c.beginPath(); c.arc(cx + ox, cy + 4, 18, -0.9, 0.9); c.stroke();
      const bg = c.createRadialGradient(cx + ox - 4, cy, 2, cx + ox, cy + 4, 14);
      bg.addColorStop(0, "#bbf7d0"); bg.addColorStop(0.5, "#15803d"); bg.addColorStop(1, "#052e16");
      c.fillStyle = bg; c.strokeStyle = "#090d16"; c.lineWidth = 1.8;
      c.beginPath(); c.arc(cx + ox, cy + 4, 13.5, 0, 6.283); c.fill(); c.stroke();
      c.fillStyle = "rgba(255,255,255,0.65)"; c.beginPath(); c.ellipse(cx + ox - 4, cy - 1, 4, 2.2, -0.4, 0, 6.283); c.fill();
    });
  });
  registerCardModel("tommy", (c, w, h) => {
    const cx = w * 0.5, cy = h * 0.55;
    c.save(); c.translate(cx - 2, cy); c.rotate(-0.14);
    const wdG = c.createLinearGradient(-42, -6, -16, 10); wdG.addColorStop(0, "#92400e"); wdG.addColorStop(1, "#451a03");
    c.fillStyle = wdG; c.strokeStyle = "#090d16"; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-42, -3); c.lineTo(-16, -6); c.lineTo(-16, 6); c.lineTo(-42, 11); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "#1e293b"; c.fillRect(-16, -7, 34, 12); c.strokeRect(-16, -7, 34, 12);
    c.fillStyle = "#475569"; c.fillRect(18, -4, 28, 6.5); c.strokeRect(18, -4, 28, 6.5);
    c.fillStyle = "#0f172a"; c.beginPath(); c.arc(6, 10, 11, 0, 6.283); c.fill(); c.stroke();
    c.strokeStyle = "#64748b"; c.lineWidth = 1.2; c.beginPath(); c.arc(6, 10, 6.5, 0, 6.283); c.stroke();
    c.fillStyle = "#fef08a"; c.beginPath(); c.moveTo(47, 0); c.lineTo(62, -9); c.lineTo(56, 0); c.lineTo(62, 9); c.closePath(); c.fill();
    c.restore();
  });
  registerCardModel("biplane", (c, w, h) => {
    const cx = w * 0.5, cy = h * 0.55;
    c.fillStyle = "#4d5d2a"; c.strokeStyle = "#090d16"; c.lineWidth = 1.8;
    c.beginPath(); c.roundRect(cx - 38, cy - 6, 74, 12, 5); c.fill(); c.stroke();
    c.fillStyle = "#eab308"; c.beginPath(); c.roundRect(cx - 10, cy - 26, 24, 52, 6); c.fill(); c.stroke();
    c.strokeStyle = "#78350f"; c.lineWidth = 1.1;
    for(let r = -18; r <= 18; r += 9){ c.beginPath(); c.moveTo(cx - 9, cy + r); c.lineTo(cx + 13, cy + r); c.stroke(); }
    new Array(-18, 18).forEach(wy => {
      c.fillStyle = "#1d4ed8"; c.beginPath(); c.arc(cx + 2, cy + wy, 5.5, 0, 6.283); c.fill();
      c.fillStyle = "#f8fafc"; c.beginPath(); c.arc(cx + 2, cy + wy, 3.6, 0, 6.283); c.fill();
      c.fillStyle = "#dc2626"; c.beginPath(); c.arc(cx + 2, cy + wy, 1.8, 0, 6.283); c.fill();
    });
    c.fillStyle = "rgba(248,250,252,0.55)"; c.beginPath(); c.ellipse(cx + 39, cy, 3, 15, 0, 0, 6.283); c.fill();
  });
  registerCardModel("pluck", (c, w, h) => {
    const cx = w * 0.5, cy = h * 0.55;
    c.save(); c.translate(cx, cy); c.rotate(-0.35);
    const blG = c.createLinearGradient(-22, -4, 48, 4); blG.addColorStop(0, "#94a3b8"); blG.addColorStop(0.5, "#ffffff"); blG.addColorStop(1, "#cbd5e1");
    c.fillStyle = blG; c.strokeStyle = "#090d16"; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(-20, -4.5); c.lineTo(42, -4.5); c.lineTo(54, 0); c.lineTo(42, 4.5); c.lineTo(-20, 4.5); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = "#facc15"; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-16, 0); c.lineTo(40, 0); c.stroke();
    c.fillStyle = "#eab308"; c.strokeStyle = "#422006"; c.lineWidth = 1.6;
    c.beginPath(); c.roundRect(-24, -14, 6, 28, 2); c.fill(); c.stroke();
    c.fillStyle = "#7f1d1d"; c.fillRect(-38, -3, 14, 6); c.strokeRect(-38, -3, 14, 6);
    c.fillStyle = "#ef4444"; c.beginPath(); c.arc(-41, 0, 4.5, 0, 6.283); c.fill(); c.stroke();
    c.restore();
  });  registerCardModel("sword", (c, w, h) => { window.CARD_MODEL_RENDERERS["pluck"](c, w, h); });
  registerCardModel("nigerundayo", (c, w, h) => {
    const cx = w * 0.5, cy = h * 0.55;
    c.strokeStyle = "#fde047"; c.lineWidth = 2.4;
    for(let l = -1; l <= 1; l++){ c.beginPath(); c.moveTo(cx - 48, cy + l * 9); c.lineTo(cx + 8, cy + l * 9); c.stroke(); }
    c.fillStyle = "#ffffff"; c.strokeStyle = "#090d16"; c.lineWidth = 2;
    c.beginPath(); c.roundRect(cx - 12, cy - 16, 56, 28, 7); c.fill(); c.stroke();
    c.fillStyle = "#090d16"; c.font = "900 10px sans-serif"; c.textAlign = "center"; c.fillText("RUN!!", cx + 16, cy + 2);
  });
  registerCardModel("tripwire", (c, w, h) => {
    const cx = w * 0.5, cy = h * 0.56;
    c.strokeStyle = "#c084fc"; c.lineWidth = 5; c.beginPath(); c.moveTo(cx - 36, cy + 6); c.lineTo(cx + 36, cy - 6); c.stroke();
    c.strokeStyle = "#fde047"; c.lineWidth = 2.2; c.stroke();
    new Array([-36, 6], [36, -6]).forEach(([px, py]) => {
      c.fillStyle = "#4d5d2a"; c.strokeStyle = "#090d16"; c.lineWidth = 1.8; c.beginPath(); c.arc(cx + px, cy + py, 7, 0, 6.283); c.fill(); c.stroke();
    });
  });
  registerCardModel("knife", (c, w, h) => {
    const cx = w * 0.5, cy = h * 0.55;
    new Array(-0.38, -0.18, 0, 0.18, 0.38).forEach(ang => {
      c.save(); c.translate(cx, cy + 4); c.rotate(ang - 1.57);
      c.fillStyle = "#e2e8f0"; c.strokeStyle = "#090d16"; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(-4, -3); c.lineTo(22, -2.5); c.lineTo(29, 0); c.lineTo(22, 2.5); c.lineTo(-4, 3); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = "#eab308"; c.fillRect(-12, -2.5, 8, 5);
      c.restore();
    });
  });
  registerCardModel("knives", (c, w, h) => { window.CARD_MODEL_RENDERERS["knife"](c, w, h); });
  registerCardModel("kars", (c, w, h) => {
    const cx = w * 0.5, cy = h * 0.55;
    c.save(); c.translate(cx, cy); c.rotate(-0.22);
    const kG = c.createLinearGradient(-34, -8, 44, 8); kG.addColorStop(0, "#facc15"); kG.addColorStop(0.5, "#ffffff"); kG.addColorStop(1, "#c084fc");
    c.fillStyle = kG; c.strokeStyle = "#090d16"; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(-34, -7); c.quadraticCurveTo(8, -13, 46, -2); c.lineTo(36, 7); c.quadraticCurveTo(4, 11, -34, 7); c.closePath(); c.fill(); c.stroke();
    c.restore();
  });
  registerCardModel("blade", (c, w, h) => { window.CARD_MODEL_RENDERERS["kars"](c, w, h); });
  registerCardModel("jotaro", (c, w, h) => {
    const cx = w * 0.5, cy = h * 0.55;
    c.fillStyle = "#1e1b4b"; c.strokeStyle = "#facc15"; c.lineWidth = 2;
    c.beginPath(); c.roundRect(cx - 26, cy - 16, 52, 32, 9); c.fill(); c.stroke();
    c.fillStyle = "#facc15"; c.beginPath(); c.arc(cx - 10, cy, 8, 0, 6.283); c.fill();
    c.fillStyle = "#fde047"; c.beginPath(); c.moveTo(cx + 12, cy - 10); c.lineTo(cx + 15, cy - 3); c.lineTo(cx + 22, cy); c.lineTo(cx + 15, cy + 3); c.lineTo(cx + 12, cy + 10); c.lineTo(cx + 9, cy + 3); c.lineTo(cx + 2, cy); c.lineTo(cx + 9, cy - 3); c.closePath(); c.fill();
  });
}
