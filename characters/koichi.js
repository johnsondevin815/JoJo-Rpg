(function(){
  window._kPilotKeys = {}; window.addEventListener("keydown", e => { window._kPilotKeys[e.code] = true; }); window.addEventListener("keyup", e => { window._kPilotKeys[e.code] = false; });
  let kA3Front = 0, kA3Mix = 0, kAct = 0, kLastWave = -1, kRollT = 0, kRollHitT = 0, kFlurryT = 0, kFlurryTick = 0, kGuardT = 0, kVaultT = 0, kAnim = null;
  let kScoutT = 0, kScoutX = 0, kScoutY = 0;
  const kTags = new Array(), kPlates = new Array(), kFx = new Array(), kFreeze = new Array();
  window.getKoichiAct = () => kAct;
  window.isKoichiUnlocked = () => {
    try {
      const raw = localStorage.getItem("jojo_stand_arrow_shop_v1");
      if(raw){ const d = JSON.parse(raw); if(d?.shop?.fighters?.koichi) return true; }
      for(let i = 0; i < localStorage.length; i++){ const v = localStorage.getItem(localStorage.key(i)); if(v && v.includes('"koichi":true')) return true; }
    } catch(e){} return false;
  };
  window.isKoichiPlayer = () => !!(typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "koichi");
  function getKoichiUpg(){
    const p = (typeof state !== "undefined" && state.player) ? state.player : {};
    const st = (typeof state !== "undefined" && state.stats) ? state.stats : {};
    const u = window._kUpg || {};
    return {
      z: p.koichiZRank || st.koichiZRank || u.koichiZRank || 0,
      x: p.koichiXRank || st.koichiXRank || u.koichiXRank || 0,
      c: p.koichiCRank || st.koichiCRank || u.koichiCRank || 0,
      v: p.koichiVRank || st.koichiVRank || u.koichiVRank || 0,
      lock: !!(p.koichiActLock || st.koichiActLock || u.koichiActLock),
      rel: !!(p.koichiReliable || st.koichiReliable || u.koichiReliable)
    };
  }
  window.getKoichiUpg = getKoichiUpg;
  function syncKoichiSkills(){
    if(typeof CHARACTERS === "undefined" || !CHARACTERS.koichi) return;
    const sk = CHARACTERS.koichi.skills, up = getKoichiUpg(), cdM = up.lock ? 0.80 : 1.0;
    if(up.lock && window._kLockedAct === undefined) window._kLockedAct = kAct;
    if(up.lock && window._kLockedAct >= 0) kAct = window._kLockedAct;
    CHARACTERS.koichi.standName = (kAct === 0 ? "Echoes Egg (ACT 0)" : ("Echoes ACT " + kAct)) + (up.lock ? " [SPECIALIZED]" : "");
    if(kAct === 0){
      sk.Z.name = "Egg Barrel Roll"; sk.Z.cd = +(4.5 * cdM).toFixed(2); sk.Z.stam = 16;
      sk.X.name = "[Unhatched]"; sk.X.cd = 0.2; sk.X.stam = 0; sk.C.name = "[Unhatched]"; sk.C.cd = 0.2; sk.C.stam = 0; sk.V.name = "[Unhatched]"; sk.V.cd = 0.2; sk.V.stam = 0;
      sk.R.name = up.lock ? "ULT: COLOSSAL WRECKING EGG!" : "HATCH: ACT 1 (W2+)";
    } else if(kAct === 1){
      sk.Z.name = window._kDrone ? (window._kDrone.recall ? "Returning..." : "Recall ACT 1") : "Pilot ACT 1"; sk.Z.cd = window._kDrone ? 0 : +(6.5 * cdM).toFixed(2); sk.Z.stam = 0;
      sk.X.name = "Slap Imprint"; sk.X.cd = 0.35; sk.X.stam = Math.max(5, 22 - up.x * 5);
      sk.C.name = "Activate Imprints!"; sk.C.cd = +(Math.max(3.5, 7.5 - up.c * 1.0) * cdM).toFixed(2); sk.C.stam = 22;
      sk.V.name = "[Unlocks ACT 2]"; sk.V.cd = 0.2; sk.V.stam = 0;
      sk.R.name = up.lock ? "ULT: 50dB MIND SHATTER!" : "MOLT: ACT 2 (W6+)";
    } else if(kAct === 2){
      sk.Z.name = "WHOOSH! (Wind)"; sk.Z.cd = +(4.0 * cdM).toFixed(2); sk.Z.stam = 16;
      sk.X.name = "SIZZLE! (Heat)"; sk.X.cd = +(4.5 * cdM).toFixed(2); sk.X.stam = 18;
      sk.C.name = "BOING! (Elastic)"; sk.C.cd = +(4.8 * cdM).toFixed(2); sk.C.stam = 18;
      sk.V.name = "[Unlocks ACT 3]"; sk.V.cd = 0.2; sk.V.stam = 0;
      sk.R.name = up.lock ? "ULT: TRIPLE-WORD CATACLYSM!" : "AWAKEN: ACT 3 (W10+)";
    } else {
      sk.Z.name = "S-H-I-T! Barrage"; sk.Z.cd = +(5.2 * cdM).toFixed(2); sk.Z.stam = 20;
      sk.X.name = "THREE FREEZE!"; sk.X.cd = +(6.2 * cdM).toFixed(2); sk.X.stam = 24;
      sk.C.name = "Gravity Blitz Dunk"; sk.C.cd = +(5.5 * cdM).toFixed(2); sk.C.stam = 20;
      sk.V.name = "Kill Da Ho! Slam"; sk.V.cd = +(Math.max(3.5, 7.0 - up.v * 1.0) * cdM).toFixed(2); sk.V.stam = 20;
      sk.R.name = up.lock ? "ULT: 1,000G EVENT HORIZON!" : "100G SINGULARITY";
    }
  }
  window.syncKoichiSkills = syncKoichiSkills;
  window._drawEchoesEgg = drawEchoesEgg; function drawEchoesEgg(ctx, x, y, rollPhase, sc){
    ctx.save(); ctx.translate(x, y); ctx.scale(sc || 1, sc || 1); ctx.rotate(Math.sin(rollPhase) * 0.16);
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.ellipse(2, 4, 15, 11, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(0, 0, 14.5, 11.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 13.8, 10.8, 0, 0, 6.283); ctx.clip();
    const sOff = ((rollPhase * 8) % 24) - 12;
    new Array(new Array(-5 + sOff, -3, 4.8), new Array(4 + sOff, 3, 4.2), new Array(-11 + sOff, 4, 3.4), new Array(10 + sOff, -4, 3.8)).forEach(sp => {
      ctx.fillStyle = "#10b981"; ctx.beginPath(); ctx.arc(sp[0], sp[1], sp[2], 0, 6.283); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(sp[0], sp[1], sp[2] * 0.42, 0, 6.283); ctx.fill();
    });
    ctx.restore(); ctx.restore();
  }
  window._drawEchoesAct1 = drawEchoesAct1; function drawEchoesAct1(ctx, x, y, t){
    ctx.save(); ctx.translate(x, y);
    ctx.strokeStyle = "#15803d"; ctx.lineWidth = 4.2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.bezierCurveTo(-22, 14, -18, -16, -28, -6 + Math.sin(t * 4) * 4); ctx.stroke();
    ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.6; ctx.setLineDash(new Array(3, 3)); ctx.stroke(); ctx.setLineDash(new Array());
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(-29, -6 + Math.sin(t * 4) * 4, 3.4, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#581c87"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(-7, -9, 3.6, 0, 6.283); ctx.arc(-7, 9, 3.6, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#9333ea"; ctx.fillRect(4, -9, 7, 3.5); ctx.fillRect(4, 5.5, 7, 3.5);
    ctx.fillStyle = "#22c55e"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, 0, 9.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(7, -5.2, 3.6, 0, 6.283); ctx.arc(7, 5.2, 3.6, 0, 6.283); ctx.arc(-1, 0, 2.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function drawEchoesAct2(ctx, x, y, t, hasJewel){
    ctx.save(); ctx.translate(x, y);
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 3.8; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-22, 11 + Math.sin(t * 5) * 4, -26, -4); ctx.stroke();
    if(hasJewel){
      ctx.fillStyle = "#7e22ce"; ctx.beginPath(); ctx.arc(-26, -4, 3.2, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-26, -7.5); ctx.lineTo(-34, -4); ctx.lineTo(-26, -0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = "#4ade80"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(1, -9.5, 6.4, 4.4, -0.3, 0, 6.283); ctx.ellipse(1, 9.5, 6.4, 4.4, 0.3, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#86efac"; ctx.beginPath(); ctx.arc(0, 0, 8.6, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(2.5, 0, 6.2, 4.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(4.2, -1.5, 1.6, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  window._drawEchoesAct3 = drawEchoesAct3; function drawEchoesAct3(ctx, sx, sy, barraging, standExtend, pulse){
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(barraging ? (pulse || 0) * 0.12 : 0);
    ctx.shadowColor = "#22c55e"; ctx.shadowBlur = barraging ? 22 : 12;
    if(barraging){
      const ph = performance.now() * 0.022;
      new Array(-1, 1).forEach(side => {
        const sw = Math.sin(ph + side * 1.1) * 4.5, yOff = side * 7.5;
        ctx.save(); ctx.translate(-6, yOff); ctx.rotate(side * -0.18 + sw * 0.03);
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(-7, -3.8, 9, 7.6, 3.5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#16a34a"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.roundRect(-16 + sw * 0.3, -3.3, 10, 6.6, 2.8); ctx.fill(); ctx.stroke();
        ctx.restore();
      });
    }
    const _rm = typeof getM1PunchOffsets === "function" ? getM1PunchOffsets(Math.min(1, standExtend || 0), barraging, Math.sin(pulse || 0), 4, 24, 38) : { l: 4, r: 4 }; const ml = { l: Math.min(38, Math.max(2, _rm.l || 4)), r: Math.min(38, Math.max(2, _rm.r || 4)) };
    const bp = window._a3BeatPose;
    if(bp && bp.tRot) ctx.rotate(bp.tRot);
    if(bp && bp.knee > 0){
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(2, -1, 10 + bp.knee, 8.5, 3.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.arc(11 + bp.knee, 3.2, 4.4, 0, 6.283); ctx.fill(); ctx.stroke();
    }
    new Array(new Array(-1, ml.l), new Array(1, ml.r)).forEach(pr => {
      const sd = pr[0], reach = bp ? (sd < 0 ? bp.lExt : bp.rExt) : pr[1];
      const sRot = bp ? (sd < 0 ? bp.lRot : bp.rRot) : 0;
      ctx.save(); ctx.translate(0, sd * 13.5); ctx.rotate(sRot);
      const ax = Math.min(0, reach), aw = Math.max(7, 10 + reach - ax);
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(ax, -3.8, aw, 7.6, 3.2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#15803d"; ctx.fillRect(ax + aw * 0.45, -3.4, 4.5, 6.8);
      ctx.fillStyle = "#facc15"; ctx.beginPath();
      ctx.arc(ax + aw + 1.5, 0, bp ? 4.2 : 3.0, 0, 6.283); ctx.fill(); ctx.stroke();
      if(bp && reach > 16){
        ctx.fillStyle = "rgba(192,132,252,0.45)";
        ctx.beginPath(); ctx.arc(ax + aw + 2, 0, 8.5, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    });
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.roundRect(-8, -14.5, 16, 29, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.ellipse(0, -13, 5.5, 3.5, 0, 0, 6.283); ctx.ellipse(0, 13, 5.5, 3.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ec4899"; ctx.font = "900 8px sans-serif"; ctx.textAlign = "center"; ctx.fillText("3", -3.5, 3);
    ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(4.5, 0, 7.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#15803d"; new Array(-1.5, 1.8, 5.0, 8.0).forEach(px => { ctx.beginPath(); ctx.arc(px, 0, 1.8, 0, 6.283); ctx.fill(); });
    ctx.fillStyle = "#facc15"; ctx.fillRect(8.2, -4.2, 2.5, 2.4); ctx.fillRect(8.2, 1.8, 2.5, 2.4);
    ctx.restore();
  }
  window.drawKoichiModel = function(ctx, standExtend, barraging, pulse){
    const _ml = (kAct === 3 || (window._kDrone && !window._kDrone.recall)) ? { l: 5, r: 5 } : (typeof getM1PunchOffsets === "function" ? getM1PunchOffsets(standExtend, barraging, pulse, 5, 26, 38) : { l: 5, r: 5 });
    const t = performance.now() * 0.008, ext = standExtend || 0, bar = !!(barraging || kFlurryT > 0);
    ctx.save(); ctx.scale(0.88, 0.88);
    if(kAct === 0 && kRollT > 0){
      drawEchoesEgg(ctx, 3, 0, t * 1.8, (window._kColossalT > 0) ? (2.75 + getKoichiUpg().v * 0.3) : 1.48);
      const stride = Math.sin(t * 4.2) * 7.5;
      new Array(-1, 1).forEach(sd => {
        const lx = sd === 1 ? stride : -stride;
        ctx.fillStyle = "#114232"; ctx.strokeStyle = "#041e15"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(lx - 5, sd * 8 - 3.5, 10, 7, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#d6d3d1"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(lx + 4, sd * 8, 5.5, 3.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      });
    } else if(kAct === 0){ drawEchoesEgg(ctx, -20 + ext * 18, -20 + Math.sin(t * 1.6) * 2, t, 1.02); }
    else if(kAct === 1){
      const scOut = (typeof kScoutT !== "undefined" && kScoutT > 0) ? Math.sin(Math.min(1, kScoutT / 0.55) * 3.14) : 0;
      const ax = bar ? 30 : (-19 + ext * 15 + scOut * 56), ay = (bar || scOut > 0.1) ? (1 - scOut) * -12 : (-24 + Math.sin(t * 2) * 2.5);
      if(scOut > 0.05){ ctx.strokeStyle = "rgba(74,222,128,0.55)"; ctx.lineWidth = 2.0; ctx.setLineDash(new Array(4, 4)); ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(ax, ay); ctx.stroke(); ctx.setLineDash(new Array()); }
      if(!window._kDrone) drawEchoesAct1(ctx, ax, ay, t);
    }
    else if(kAct === 2){ drawEchoesAct2(ctx, bar ? 34 : (-19 + ext * 15), bar ? Math.sin(t * 6) * 14 : (-24 + Math.sin(t * 2) * 2.5), t, kPlates.length === 0); }
    else if(kAct === 3 && !window._kA3Pose){
      const a3Mix = barraging ? 1 : (window._kA3Mix || 0);
      drawEchoesAct3(ctx, -17 + a3Mix * 49, (-24 + Math.sin(t * 2) * 2) * (1 - a3Mix), !!barraging, ext, pulse);
    }
    ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.beginPath(); ctx.ellipse(-2, 3, 20, 17, 0, 0, 6.283); ctx.fill();
    new Array(new Array(-1, _ml.l), new Array(1, _ml.r)).forEach(pair => {
      const side = pair[0]; let reach = pair[1], armRot = 0, ay = side * 18.5, glow = 0;
      if(kRollT > 0){ armRot = side * 0.36 + Math.sin(t * 2.8) * 0.10; reach = 6.5 + side * Math.sin(t * 2.8) * 2.0; }
      else if(kAnim){
        const p01 = Math.min(1, kAnim.t / kAnim.dur);
        if(kAnim.type === "Z"){ reach = side === 1 ? 16 : 6; armRot = side === 1 ? -0.08 : 0.25; glow = 0.8; }
        else if(kAnim.type === "X"){ reach = side === 1 ? 18 * Math.sin(p01 * 3.14) + 6 : 5; armRot = side === 1 ? -0.12 : 0.3; glow = 1.0; }
        else if(kAnim.type === "C"){ reach = 15 * Math.sin(p01 * 3.14) + 5; armRot = -side * 0.22; glow = 0.9; }
        else if(kAnim.type === "V"){ ay = side * 12; armRot = -side * 0.65; reach = 10; glow = 1.0; }
        else if(kAnim.type === "R"){ armRot = side * 0.72 * Math.sin(p01 * 3.14); reach = 13; glow = 1.0; }
      }
      ctx.save(); ctx.translate(0, ay); ctx.rotate(armRot);
      ctx.fillStyle = "#f3c697"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(1, -3.8, 12 + reach, 7.6, 3.4); ctx.fill(); ctx.stroke();
      const sg = ctx.createLinearGradient(-5, 0, 10 + reach * 0.4, 0); sg.addColorStop(0, "#0b2e22"); sg.addColorStop(1, "#1b5e45");
      ctx.fillStyle = sg; ctx.strokeStyle = "#041e15"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-5, -4.8, 12.5 + reach * 0.38, 9.6, 3.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d97706"; ctx.fillRect(6 + reach * 0.38, -4.4, 2.6, 8.8);
      ctx.fillStyle = "#f3c697"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(10.5 + reach, -3.6, 6.4, 7.2, 2.0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fde68a"; new Array(-1.9, 0, 1.9).forEach(ky => { ctx.beginPath(); ctx.arc(12.5 + reach, ky, 0.85, 0, 6.283); ctx.fill(); });
      if(glow > 0){ ctx.fillStyle = "rgba(74,222,128,0.38)"; ctx.beginPath(); ctx.arc(13 + reach, 0, 7.2, 0, 6.283); ctx.fill(); }
      ctx.restore();
    });
    ctx.fillStyle = "#062118"; ctx.strokeStyle = "#041e15"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-10, -17, 22, 34, 7); ctx.fill(); ctx.stroke();
    const bg = ctx.createLinearGradient(-11, 0, 10, 0); bg.addColorStop(0, "#0b2e22"); bg.addColorStop(0.6, "#144936"); bg.addColorStop(1, "#1e6b50");
    ctx.fillStyle = bg; ctx.strokeStyle = "#041e15"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(-11, -20, 19, 40, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1e6b50"; ctx.strokeStyle = "#062118"; ctx.lineWidth = 1.2;
    new Array(-1, 1).forEach(sd => { ctx.beginPath(); ctx.moveTo(2, sd * 4.5); ctx.lineTo(8, sd * 13); ctx.lineTo(3, sd * 16); ctx.lineTo(-1, sd * 7.5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(5.5, sd * 12.5, 1.8, 0, 6.283); ctx.fill(); ctx.fillStyle = "#1e6b50"; });
    ctx.fillStyle = "#facc15"; new Array(-3.5, 0.5, 4.5).forEach(bx => { ctx.beginPath(); ctx.arc(bx, 0, 1.35, 0, 6.283); ctx.fill(); });
    ctx.fillStyle = "#09291e"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(1.5, 0, 8.8, 13.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f3c697"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(6.0, 0, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#475569"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(2.2, 0, 9.4, 0.88, 5.40); ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => { ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.moveTo(3, sd * 5.5); ctx.quadraticCurveTo(-3, sd * 11, -8.5, sd * 11.8); ctx.quadraticCurveTo(-4, sd * 7.5, 1, sd * 3.5); ctx.closePath(); ctx.fill(); ctx.stroke(); });
    new Array({ by: -4.2, cy: -8.5, tx: -12.5, ty: -8.2, w: 3.0 }, { by: 4.2, cy: 8.5, tx: -12.5, ty: 8.2, w: 3.0 }, { by: -2.0, cy: -4.4, tx: -14.8, ty: -4.0, w: 3.2 }, { by: 2.0, cy: 4.4, tx: -14.8, ty: 4.0, w: 3.2 }, { by: 0, cy: 0, tx: -15.8, ty: 0, w: 3.4 }).forEach(lk => {
      ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(3.5, lk.by - lk.w); ctx.quadraticCurveTo(-4, lk.cy - lk.w * 0.6, lk.tx, lk.ty); ctx.quadraticCurveTo(-4, lk.cy + lk.w * 0.6, 3.5, lk.by + lk.w); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.moveTo(3.5, lk.by - lk.w * 0.85); ctx.quadraticCurveTo(-4, lk.cy - lk.w * 0.4, lk.tx, lk.ty); ctx.lineTo(3.5, lk.by); ctx.closePath(); ctx.fill();
    });
    const cg = ctx.createRadialGradient(4.5, -1.5, 1, 2.5, 0, 8.8); cg.addColorStop(0, "#ffffff"); cg.addColorStop(0.55, "#e2e8f0"); cg.addColorStop(1, "#94a3b8");
    ctx.fillStyle = cg; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(3.8, 0, 7.6, 1.02, 5.26); ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array({ by: -2.6, tx: -8.8, ty: -4.8, w: 2.2 }, { by: 2.6, tx: -8.8, ty: 4.8, w: 2.2 }, { by: 0, tx: -10.4, ty: 0, w: 2.5 }).forEach(tp => { ctx.fillStyle = "#f1f5f9"; ctx.beginPath(); ctx.moveTo(5.0, tp.by - tp.w); ctx.quadraticCurveTo(-1.5, tp.ty * 0.7 - tp.w * 0.4, tp.tx, tp.ty); ctx.quadraticCurveTo(-1.5, tp.ty * 0.7 + tp.w * 0.4, 5.0, tp.by + tp.w); ctx.closePath(); ctx.fill(); ctx.stroke(); });
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(5.8, 0, 8.0, -1.08, 1.08); ctx.stroke();
    ctx.restore();
  };
  function playKoichiSFX(kind){
    const _n = performance.now(); if(_n - (window._kSfxT || 0) < 110) return; window._kSfxT = _n;
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
      const ac = window._koichiAC || (window._koichiAC = new AC()), t0 = ac.currentTime;
      const osc = ac.createOscillator(), g = ac.createGain(); osc.connect(g); g.connect(ac.destination);
      osc.onended = () => { try { osc.disconnect(); g.disconnect(); } catch(e){} };
      if(kind === "imprint"){ osc.type = "triangle"; osc.frequency.setValueAtTime(680, t0); osc.frequency.exponentialRampToValueAtTime(1320, t0 + 0.11); g.gain.setValueAtTime(0.05, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.14); osc.start(t0); osc.stop(t0 + 0.14); }
      else if(kind === "believe"){ osc.type = "sawtooth"; osc.frequency.setValueAtTime(240, t0); osc.frequency.exponentialRampToValueAtTime(520, t0 + 0.22); g.gain.setValueAtTime(0.06, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.25); osc.start(t0); osc.stop(t0 + 0.25); }
      else if(kind === "whoosh"){ osc.type = "sine"; osc.frequency.setValueAtTime(420, t0); osc.frequency.exponentialRampToValueAtTime(130, t0 + 0.28); g.gain.setValueAtTime(0.06, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.30); osc.start(t0); osc.stop(t0 + 0.30); }
      else if(kind === "sizzle"){ osc.type = "sawtooth"; osc.frequency.setValueAtTime(920, t0); osc.frequency.exponentialRampToValueAtTime(180, t0 + 0.24); g.gain.setValueAtTime(0.05, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.25); osc.start(t0); osc.stop(t0 + 0.25); }
      else if(kind === "boing"){ osc.type = "sine"; osc.frequency.setValueAtTime(210, t0); osc.frequency.exponentialRampToValueAtTime(760, t0 + 0.18); g.gain.setValueAtTime(0.07, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22); osc.start(t0); osc.stop(t0 + 0.22); }
      else if(kind === "freeze"){ osc.type = "sawtooth"; osc.frequency.setValueAtTime(155, t0); osc.frequency.exponentialRampToValueAtTime(38, t0 + 0.38); g.gain.setValueAtTime(0.08, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.40); osc.start(t0); osc.stop(t0 + 0.40); }
      else if(kind === "evolve"){ osc.type = "triangle"; osc.frequency.setValueAtTime(310, t0); osc.frequency.exponentialRampToValueAtTime(980, t0 + 0.42); g.gain.setValueAtTime(0.07, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.45); osc.start(t0); osc.stop(t0 + 0.45); }
    } catch(e){}
  }
  window.onKoichiM1Swing = function(p, step, range){
    if(!p || kRollT > 0) return false;
    const up = getKoichiUpg(), is3 = step === 3, dir = step === 2 ? -1 : 1;
    if(kAct === 3) window._kA3Front = is3 ? 0.22 : 0.46;
    if(kAct === 1 && window._kDrone && !window._kDrone.recall){
      const dr = window._kDrone, da = (typeof mouse !== "undefined") ? Math.atan2(mouse.y - dr.y, mouse.x - dr.x) : (dr.ang || 0);
      p.standExtend = 0; dr.punchExt = 1.0; dr.ang = da;
      kFx.push({ type: "m1_echo", act: 1, x: dr.x, y: dr.y, ang: da, dir, step, heavy: is3, r: 84, life: 0.26, maxLife: 0.26 });
      const mDmg = (typeof calcDamage === "function") ? calcDamage(14 * (is3 ? 1.6 : 1.0)).dmg : (is3 ? 24 : 15);
      (state.enemies || new Array()).forEach(en => {
        if(!en || en.hp <= 0) return;
        const dx = en.x - dr.x, dy = en.y - dr.y, dist = Math.hypot(dx, dy);
        const diff = Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - da), Math.cos(Math.atan2(dy, dx) - da)));
        if(dist <= 88 + (en.r || 18) && diff <= 1.2 && typeof damageEnemy === "function") damageEnemy(en, mDmg, is3, is3 ? 680 : 95, da);
      });
      return true;
    }
    const a = p.angle || 0;
    kFx.push({ type: "m1_echo", act: kAct, x: p.x, y: p.y, ang: a, dir, step, heavy: is3, r: range || 90, life: is3 ? 0.30 : 0.24, maxLife: is3 ? 0.30 : 0.24 });
    if(kAct === 0){
      p.ult = Math.min(100, (p.ult || 0) + 3.2 + up.c * 1.8);
      if(up.c > 0) kFx.push({ type: "egg_shot", x: p.x + Math.cos(a) * 22, y: p.y + Math.sin(a) * 22, vx: Math.cos(a) * 580, vy: Math.sin(a) * 580, ang: a, sc: 0.95 + up.c * 0.12, r: 18 + up.c * 2, dmg: 14 + up.c * 7, pierce: up.c, hitIds: new Array(), trail: new Array(), life: 0.48, maxLife: 0.48 });
    } else if(kAct === 1){
      state.projectiles.push({ fromPlayer: true, x: p.x + Math.cos(a) * 20, y: p.y + Math.sin(a) * 20, vx: Math.cos(a) * 610, vy: Math.sin(a) * 610, r: 12, dmg: 12, color: "#4ade80", life: 0.42, pierce: 1 });
    } else if(kAct === 3 && is3){
      const hx = p.x + Math.cos(a) * 48, hy = p.y + Math.sin(a) * 48;
      (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - hx, en.y - hy) <= 68) en.stun = Math.max(en.stun || 0, 0.35); });
      kFx.push({ type: "grav_crater", x: hx, y: hy, r: 54, life: 0.55, maxLife: 0.55 });
    }
    if(up.rel && is3){
      const hx = p.x + Math.cos(a) * 68, hy = p.y + Math.sin(a) * 68;
      kFx.push({ type: "imprint_blast", x: hx, y: hy, r: 105, armed: true, seed: 1.5, life: 0.42, maxLife: 0.42 });
      (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - hx, en.y - hy) <= 105 && typeof damageEnemy === "function") damageEnemy(en, 30, true, 220, a); });
      if((p._kRelIcd || 0) <= 0){
        p._kRelIcd = 1.3; const pool = new Array("whoosh", "sizzle", "boing");
        const kd = pool[Math.floor(Math.random() * 3)];
        kPlates.push({ kind: kd, x: hx + (Math.random() - 0.5) * 34, y: hy + (Math.random() - 0.5) * 34, arm: 0.55, dmg: 38, cd: 0, life: 5.5 });
      }
    }
    return false;
  };
  window.handleKoichiSkill = function(key, sk, p, ang){
    if(!p) return false;
    const up = getKoichiUpg(); syncKoichiSkills();
    const wv = (typeof state !== "undefined" && state.wave) ? state.wave : 1;
    const freeEvo = !!(state.isBossArena || state.debugInfCd || up.rel);
    const mx = (typeof mouse !== "undefined") ? mouse.x : (p.x + Math.cos(ang) * 140), my = (typeof mouse !== "undefined") ? mouse.y : (p.y + Math.sin(ang) * 140);
    const rawB = (typeof selectedChar !== "undefined" && selectedChar && selectedChar.baseDmg) ? selectedChar.baseDmg : 16;
    const baseD = ((typeof calcDamage === "function") ? calcDamage(rawB).dmg : 22) * (up.lock ? 1.35 : 1.0);
    if(key === "R"){
      if(!state.debugInfCd && (p.ult || 0) < 100) return true;
      if(up.lock){
        if(!state.debugInfCd) p.ult = 0;
        if(kAct === 0){
          const dur = 5.2 + up.z * 1.2;
          kRollT = dur; window._kColossalT = dur; window._kColPulse = 0; kRollHitT = 0;
          playKoichiSFX("evolve"); state.shake = 26;
          if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "COLOSSAL WRECKING EGG!!", "#4ade80");
        } else if(kAct === 1){
          playKoichiSFX("believe"); state.shake = 26;
          if(up.z > 0) p.invuln = Math.max(p.invuln || 0, 0.8 + up.z * 0.4);
          const foes = (state.enemies || new Array()).filter(e => e && e.hp > 0);
          const cnt = 12 + up.x * 3, bRad = Math.round(135 * (1 + up.x * 0.18));
          const bDmg = Math.round(baseD * (2.8 + up.v * 0.6));
          for(let n = 0; n < cnt; n++){
            const f = foes.length ? foes[n % foes.length] : null, ra = (n / cnt) * 6.283;
            const spread = 185 + up.v * 35;
            const tx = f ? (f.x + Math.cos(ra) * 20) : (p.x + Math.cos(ra) * spread);
            const ty = f ? (f.y + Math.sin(ra) * 20) : (p.y + Math.sin(ra) * spread);
            kFx.push({
              type: "act1_ult_bomb", x: tx, y: ty, r: bRad, stun: 1.6 + up.z * 0.45,
              after: up.c, delay: (n % 3) * 0.34 + 0.14, dmg: bDmg, life: 1.6, maxLife: 1.6
            });
          }
          if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "50dB MIND SHATTER!!", "#fde047");
        } else if(kAct === 2){
          playKoichiSFX("sizzle"); state.shake = 28;
          if(up.c > 0 && p.cds){ const rf = Math.max(0.25, 1 - up.c * 0.22); p.cds.Z *= rf; p.cds.X *= rf; p.cds.C *= rf; }
          const hRad = Math.round(235 * (1 + up.v * 0.18)), hDur = 4.6 + up.c * 0.8;
          const hDmg = Math.round(baseD * (1.65 + up.v * 0.35));
          kFx.push({
            type: "cataclysm_storm", x: p.x + Math.cos(ang) * 90, y: p.y + Math.sin(ang) * 90,
            vx: Math.cos(ang) * 380, vy: Math.sin(ang) * 380, r: hRad, zRank: up.z, xRank: up.x,
            tick: 0, dmg: hDmg, life: hDur, maxLife: hDur
          });
          for(let pb = 0; pb < up.x; pb++){
            const pa = ang + (pb - (up.x - 1) * 0.5) * 0.55;
            kFx.push({
              type: "magma_pinball", x: p.x, y: p.y, vx: Math.cos(pa) * 590, vy: Math.sin(pa) * 590,
              bounces: 4 + up.x * 2, hitCd: 0, lastHit: null, dmg: Math.round(baseD * 2.2), life: 4.0, maxLife: 4.0
            });
          }
          if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "TRIPLE-WORD FIRE HURRICANE!!", "#fb923c");
        } else {
          playKoichiSFX("freeze"); state.shake = 34;
          const oRad = Math.round(470 * (1 + up.v * 0.16)), oDur = 4.6 + up.c * 0.65;
          kFx.push({
            type: "act3_overdrive", x: p.x, y: p.y, r: oRad, pulled: false,
            zRank: up.z, xRank: up.x, cRank: up.c, vRank: up.v, tick: 0, life: oDur, maxLife: oDur
          });
          if(typeof addFloater === "function") addFloater(p.x, p.y - 48, "1,000G EVENT HORIZON!!", "#c084fc");
        }
        return true;
      }
      if(kAct < 3){
        const reqW = kAct === 0 ? 2 : (kAct === 1 ? 6 : 10);
        if(!freeEvo && wv < reqW){ if(typeof addFloater === "function") addFloater(p.x, p.y - 40, "WAVE " + reqW + " REQUIRED!", "#facc15"); return true; }
        if(!state.debugInfCd) p.ult = Math.min(90, (up.rel ? 45 : 0) + up.c * 8);
        kAct++; kRollT = 0; window._kDrone = null; playKoichiSFX("evolve"); kAnim = { type: "R", t: 0, dur: 0.65 }; syncKoichiSkills();
        const eRad = 155 + up.v * 28, totR = up.z + up.x + up.c + up.v;
        state.shake = 22; state.effects.push({ type: "ring", x: p.x, y: p.y, r: 10, maxR: eRad, color: "#10b981", life: 0.48, maxLife: 0.48 });
        (state.enemies || new Array()).forEach(en => {
          if(en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= eRad && typeof damageEnemy === "function"){
            damageEnemy(en, Math.round((45 + kAct * 22) * (1 + totR * 0.15)), true, 520, Math.atan2(en.y - p.y, en.x - p.x));
          }
        });
        return true;
      }
      if(!state.debugInfCd) p.ult = 0; playKoichiSFX("freeze"); state.shake = 30;
      const sRad = Math.round(360 * (1 + up.v * 0.16)), sDur = 3.6 + up.c * 0.6;
      kFx.push({
        type: "act3_overdrive", x: p.x, y: p.y, r: sRad, pulled: false,
        zRank: up.z, xRank: up.x, cRank: up.c, vRank: up.v, tick: 0, life: sDur, maxLife: sDur
      });
      return true;
    }
        if(kAct === 3 && key === "Z") return false;
    const infCd = !!((state.isBossArena && state.testInfCd) || state.debugInfCd);
    if(!infCd && p.cds && (p.cds[key] || 0) > 0 && !(kAct === 1 && key === "Z" && window._kDrone)) return true;
    if(kAct === 0 && key !== "Z"){ if(p.cds) p.cds[key] = 0; if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "EGG UNHATCHED!", "#86efac"); return true; }
    const cost = (sk && sk.stam) || 0; if(!infCd && cost > 0 && (p.stam || 0) < cost) return true;
    if(!infCd){ if(p.cds) p.cds[key] = (sk && sk.cd) || 5.0; if(cost > 0) p.stam = Math.max(0, (p.stam || 0) - cost); }
    kAnim = { type: key, t: 0, dur: 0.42 }; p.standExtend = 1.0;
    if(up.rel && (p._kRelSkIcd || 0) <= 0){
      p._kRelSkIcd = 1.8; const pool = new Array("whoosh", "sizzle", "boing");
      const kd = pool[Math.floor(Math.random() * 3)];
      const rx = p.x + Math.cos(ang) * 125 + (Math.random() - 0.5) * 45;
      const ry = p.y + Math.sin(ang) * 125 + (Math.random() - 0.5) * 45;
      kPlates.push({ kind: kd, x: rx, y: ry, arm: 0.55, dmg: Math.round(baseD * 2.4), cd: 0, life: 5.5 });
      kFx.push({ type: "act1_ult_bomb", x: rx, y: ry, delay: 0.45, dmg: Math.round(baseD * 1.8), life: 0.8, maxLife: 0.8 });
    }
    if(kAct === 0 && key === "Z"){ kRollT = 2.85 + up.z * 1.3; kRollHitT = 0; return true; }
    if(kAct === 1){
      const dr = window._kDrone;
      if(key === "V"){ if(p.cds) p.cds.V = 0; return true; }
      if(key === "Z"){ if(!dr){ window._kDrone = { x: p.x + Math.cos(ang) * 26, y: p.y + Math.sin(ang) * 26, kx: p.x, ky: p.y, ang, t: 0, shields: up.z, autoT: 2.5 + up.z * 0.75, autoTick: 0.10, hitCd: 0, recall: false }; if(p.cds) p.cds.Z = 0; syncKoichiSkills(); playKoichiSFX("imprint"); } else { window._kDrone = null; syncKoichiSkills(); if(p.cds && !(state.isBossArena && state.testInfCd) && !state.debugInfCd) p.cds.Z = (CHARACTERS.koichi.skills.Z.cd || 6.5); playKoichiSFX("whoosh"); } return true; }
      if(key === "X"){ const src = (dr && !dr.recall) ? dr : p; playKoichiSFX("imprint"); const da = Math.atan2(my - src.y, mx - src.x), d = Math.min(92, Math.hypot(mx - src.x, my - src.y)); const ix = src.x + Math.cos(da) * d, iy = src.y + Math.sin(da) * d; const foe = (state.enemies || new Array()).find(e => e && e.hp > 0 && Math.hypot(e.x - ix, e.y - iy) <= 56); kTags.push({ x: foe ? foe.x : ix, y: foe ? foe.y : iy, stuck: foe || null, age: up.x > 0 ? 0.5 : 0, life: 10.0 }); return true; }
      if(key === "C"){
        if(!kTags.length){ if(!infCd && p.cds) p.cds.C = 2.5; p.stun = 0.55; playKoichiSFX("whoosh"); return true; }
        playKoichiSFX("believe"); state.shake = 16; const hitMap = new Map(), echoList = new Array();
        kTags.forEach(tg => {
          const armed = (tg.age || 0) >= 0.45, rad = (armed ? 118 : 72) * (1 + up.x * 0.20);
          kFx.push({ type: "imprint_blast", x: tg.x, y: tg.y, r: rad, armed: armed, seed: Math.random() * 6.28, life: 0.52, maxLife: 0.52 });
          if(armed && up.c > 0) echoList.push({ x: tg.x, y: tg.y, r: rad * 0.85, dmg: Math.round(baseD * 1.15 * up.c) });
          (state.enemies || new Array()).forEach(en => { if(!en || en.hp <= 0 || Math.hypot(en.x - tg.x, en.y - tg.y) > rad + 18) return; const prev = hitMap.get(en) || 0, mult = armed ? (prev === 0 ? 5.2 : 4.2) : 1.4; if(typeof damageEnemy === "function") damageEnemy(en, Math.round(baseD * mult), armed && prev >= 1, armed ? 360 : 90, Math.atan2(en.y - tg.y, en.x - tg.x)); if(armed) hitMap.set(en, prev + 1); });
        });
        echoList.forEach(ec => kFx.push({ type: "act1_ult_bomb", x: ec.x, y: ec.y, delay: 0.35, dmg: ec.dmg, life: 0.65, maxLife: 0.65 }));
        let broke = false; hitMap.forEach((cnt, en) => { if(cnt >= 2){ broke = true; en.windup = 0; en.stun = 1.75; } });
        if(broke && p.cds && p.cds.C) p.cds.C *= 0.6;
        kTags.length = 0; return true;
      }
      return true;
    }
    if(kAct === 2){
      if(key === "V"){ if(p.cds) p.cds.V = 0; return true; }
      const cMult = 1 + up.v * 0.20, refund = () => { if(up.c > 0 && p.cds){ const rf = 1 - up.c * 0.15; p.cds.Z *= rf; p.cds.X *= rf; p.cds.C *= rf; } };
      const cd = Math.min(265, Math.hypot(mx - p.x, my - p.y)), ca = Math.atan2(my - p.y, mx - p.x), tx = p.x + Math.cos(ca) * cd, ty = p.y + Math.sin(ca) * cd;
      const nearIdx = kPlates.findIndex(pl => Math.hypot(pl.x - tx, pl.y - ty) <= 118), near = nearIdx >= 0 ? kPlates[nearIdx] : null;
      if(key === "Z"){
        playKoichiSFX("whoosh");
        for(let w = 0; w <= up.z; w++){
          const oa = (w - up.z * 0.5) * 0.22, na = ca + oa;
          kFx.push({ type: "whoosh_wave", x: p.x + Math.cos(na) * 26, y: p.y + Math.sin(na) * 26, vx: Math.cos(na) * 650, vy: Math.sin(na) * 650, dx: w === 0 ? tx : 0, dy: w === 0 ? ty : 0, ang: na, dmg: Math.round(baseD * 2.5 * cMult), spawnVortex: w === 0, hitIds: new Array(), life: 0.56, maxLife: 0.56 });
        }
      } else if(key === "X"){
        if(near && near.kind === "whoosh"){ playKoichiSFX("sizzle"); refund(); kPlates.splice(nearIdx, 1); kFx.push({ type: "fire_tornado", x: near.x, y: near.y, r: Math.round(225 * cMult), tick: 0, dmg: Math.round(baseD * 1.15 * cMult), life: 3.6, maxLife: 3.6 }); }
        else if(near && near.kind === "boing"){ playKoichiSFX("sizzle"); refund(); near.kind = "geyser"; near.life = 7.0; near.dmg = Math.round(baseD * 4.2 * cMult); }
        else { playKoichiSFX("sizzle"); const cnt = 1 + Math.min(2, up.x); for(let s0 = 0; s0 < cnt; s0++){ const sa = ca + (s0 - (cnt - 1) * 0.5) * 0.34; kPlates.push({ kind: "sizzle", x: p.x + Math.cos(sa) * cd, y: p.y + Math.sin(sa) * cd, arm: 0.65, dmg: Math.round(baseD * 3.0), cd: 0, life: 6.5 }); } }
      } else if(key === "C"){
        if(near && near.kind === "whoosh"){ playKoichiSFX("boing"); refund(); const nx = near.x, ny = near.y; kPlates.splice(nearIdx, 1); kFx.push({ type: "air_nova", x: nx, y: ny, r: Math.round(285 * cMult), dmg: Math.round(baseD * 3.6 * cMult), popped: false, life: 0.68, maxLife: 0.68 }); }
        else if(near && near.kind === "sizzle"){ playKoichiSFX("boing"); refund(); const sx = near.x, sy = near.y; kPlates.splice(nearIdx, 1); const foe = (state.enemies || new Array()).find(e => e && e.hp > 0 && Math.hypot(e.x - sx, e.y - sy) <= 340), pa = foe ? Math.atan2(foe.y - sy, foe.x - sx) : ca; kFx.push({ type: "magma_pinball", x: sx, y: sy, vx: Math.cos(pa) * 560, vy: Math.sin(pa) * 560, bounces: 4 + up.x * 2, hitCd: 0, lastHit: null, dmg: Math.round(baseD * 2.4 * cMult), life: 4.2, maxLife: 4.2 }); }
        else { playKoichiSFX("boing"); kPlates.push({ kind: "boing", x: tx, y: ty, arm: 0, dmg: Math.round(baseD * (2.8 + up.c * 0.9)), cd: 0, life: 6.5 }); }
      }
      return true;
    }
    if(key === "X"){
      playKoichiSFX("freeze");
const aimX = p.x + Math.cos(ang) * 110, aimY = p.y + Math.sin(ang) * 110;
const foes = (state.enemies || new Array()).filter(e => e && e.hp > 0 && Math.hypot(e.x - aimX, e.y - aimY) <= 195 + up.x * 35).slice(0, 1 + up.x);
const best = foes[0] || null, tx = best ? best.x : (p.x + Math.cos(ang) * 125), ty = best ? best.y : (p.y + Math.sin(ang) * 125);
foes.slice(1).forEach(ef => { const ex = kFreeze.find(z => z.en === ef); if(ex) ex.life = 4.8; else kFreeze.push({ en: ef, tick: 0, life: 4.8 }); });
kFx.push({ type: "a3_palm_slam", sx: p.x, sy: p.y, tx, ty, ang, tgt: best, dmg: Math.round(baseD * 2.6), slammed: false, trail: new Array(), life: 0.48, maxLife: 0.48 });
} else if(key === "C"){
playKoichiSFX("whoosh");
kFx.push({ type: "a3_blitz_dunk", sx: p.x, sy: p.y, x: p.x, y: p.y, ang, vx: Math.cos(ang) * 920, vy: Math.sin(ang) * 920, phase: 0, tick: 0, grabbed: new Array(), trail: new Array(), dmg: Math.round(baseD * (1.15 + up.c * 0.3)), bonusR: up.c * 28, life: 0.86, maxLife: 0.86 });
} else if(key === "V"){
if(kGuardT > 0){ kGuardT = 0; playKoichiSFX("whoosh"); const tgt = (state.enemies || new Array()).find(e => e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= 320), sx = tgt ? tgt.x : (p.x + Math.cos(ang) * 165), sy = tgt ? tgt.y : (p.y + Math.sin(ang) * 165); p.invuln = 0.45; kFx.push({ type: "meteor_slam", ox: p.x, oy: p.y, x: sx, y: sy, ang, r: 140 + up.v * 32, dmg: Math.round(baseD * 4.0), hit: false, life: 0.62, maxLife: 0.62 }); }
else { kGuardT = 0.95; p.standExtend = 0; window._kA3Front = 0.95; if(p.cds) p.cds.V = 0.15; }
}
return true;
};
  window.stepKoichi = function(dt){
    window._kLastTick = performance.now(); if(window._kA3Pose > 0) window._kA3Pose = Math.max(0, window._kA3Pose - dt);
    if((window._kA3Front || 0) > 0){
      window._kA3Front = Math.max(0, window._kA3Front - dt);
      const cp = (typeof state !== "undefined") ? state.player : null;
      if(cp && cp.comboTimer !== undefined && cp.comboTimer <= 0 && (cp.standExtend || 0) <= 0.05) window._kA3Front = 0;
    }
    const tgtMix = (window._kA3Front > 0) ? 1 : 0;
    window._kA3Mix = (window._kA3Mix || 0) + (tgtMix - (window._kA3Mix || 0)) * Math.min(1, dt * (tgtMix ? 20 : 10));
    if(!window.isKoichiPlayer() || typeof state === "undefined" || !state.player) return;
    const p = state.player, wv = state.wave || 1;
    if(p !== window._kLastPlayer || (wv === 1 && kLastWave > 1)){ window._kLastPlayer = p; kAct = 0; kRollT = 0; kGuardT = 0; kTags.length = 0; kPlates.length = 0; kFx.length = 0; kFreeze.length = 0; window._kDrone = null; window._kColossalT = 0; window._kLockedAct = undefined; window._kUpg = null; syncKoichiSkills(); }
    if(kLastWave === -1) syncKoichiSkills();
    kLastWave = wv;
    if(kAnim){ kAnim.t += dt; if(kAnim.t >= kAnim.dur) kAnim = null; }
    const up = getKoichiUpg();
    if(window._kColossalT > 0){
      window._kColossalT = Math.max(0, window._kColossalT - dt);
      if(up.x > 0){
        window._kColPulse = (window._kColPulse || 0) - dt;
        if(window._kColPulse <= 0){
          window._kColPulse = 0.52; playKoichiSFX("boing"); const pr = 115 + up.x * 26;
          state.effects.push({ type: "ring", x: p.x, y: p.y, r: 14, maxR: pr, color: "#4ade80", life: 0.3, maxLife: 0.3 });
          (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= pr && typeof damageEnemy === "function") damageEnemy(e, 24 + up.x * 14, true, 420, Math.atan2(e.y - p.y, e.x - p.x)); });
        }
      }
      if(window._kColossalT <= 0 && up.c > 0) p.ult = Math.min(100, (p.ult || 0) + up.c * 10);
    }
    p._kDashIcd = Math.max(0, (p._kDashIcd || 0) - dt);
    p._kRelIcd = Math.max(0, (p._kRelIcd || 0) - dt);
    p._kRelSkIcd = Math.max(0, (p._kRelSkIcd || 0) - dt);
    const isDashing = (p.dashTimer || 0) > 0.01;
    if(isDashing && !p._kWasDash){
      if(kAct === 0 && up.x > 0){
        playKoichiSFX("imprint");
        const ba = (p.angle || 0) + 3.1416;
        for(let eb = 0; eb < up.x; eb++){
          const dist = eb * 34;
          kFx.push({
            type: "egg_bomb", x: p.x + Math.cos(ba) * dist, y: p.y + Math.sin(ba) * dist,
            r: 95 + up.x * 22, dmg: 26 + up.x * 16, life: 0.52 + eb * 0.14, maxLife: 0.52 + eb * 0.14
          });
        }
      } else if(up.rel && kAct >= 2 && p._kDashIcd <= 0){
        p._kDashIcd = 1.6;
        kPlates.push({ kind: Math.random() < 0.5 ? "sizzle" : "boing", x: p.x, y: p.y, arm: 0.4, dmg: 38, cd: 0, life: 5.0 });
      }
    }
    p._kWasDash = isDashing;
        if(p._kVaultT > 0){
      p._kVaultT -= dt;
      if(p._kVaultT <= 0){
        const hot = !!p._kHotVault; p._kHotVault = false; playKoichiSFX(hot ? "sizzle" : "freeze");
        if(hot) kFx.push({ type: "lava_pool", x: p.x, y: p.y, r: 85, tick: 0, dmg: 18, life: 2.4, maxLife: 2.4 });
        (state.enemies || new Array()).forEach(e => {
          if(e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= (hot ? 145 : 110) && typeof damageEnemy === "function"){
            if(hot) e.burnTimer = 4.0;
            damageEnemy(e, hot ? 64 : 34, true, 540, Math.atan2(e.y - p.y, e.x - p.x));
          }
        });
      }
    }
    if(window._kDrone){
      const dr = window._kDrone;
      if(kAct !== 1 || p.hp <= 0) window._kDrone = null;
      else if(dr.recall){
        const ra = Math.atan2(p.y - dr.y, p.x - dr.x);
        dr.x += Math.cos(ra) * 980 * dt; dr.y += Math.sin(ra) * 980 * dt;
        if(Math.hypot(p.x - dr.x, p.y - dr.y) <= 36){ window._kDrone = null; syncKoichiSkills(); if(p.cds && !(state.isBossArena && state.testInfCd) && !state.debugInfCd) p.cds.Z = (CHARACTERS.koichi.skills.Z.cd || 6.5); } else if(p.cds) p.cds.Z = 0;
      } else {
        p.x = dr.kx; p.y = dr.ky; p.vx = 0; p.vy = 0;
        const kk = window._kPilotKeys || {};
        const ix = (kk.KeyD || kk.ArrowRight ? 1 : 0) - (kk.KeyA || kk.ArrowLeft ? 1 : 0);
        const iy = (kk.KeyS || kk.ArrowDown ? 1 : 0) - (kk.KeyW || kk.ArrowUp ? 1 : 0);
        if(ix || iy){ const ia = Math.atan2(iy, ix); const dSpd = 395 * (1 + up.z * 0.22); dr.x += Math.cos(ia) * dSpd * dt; dr.y += Math.sin(ia) * dSpd * dt; if(p.cds) p.cds.Z = Math.max(p.cds.Z || 0, 0.12); dr.ang = ia; }
        const maxL = 520 + up.v * 140; if(Math.hypot(dr.x - p.x, dr.y - p.y) > maxL){ const la = Math.atan2(dr.y - p.y, dr.x - p.x); dr.x = p.x + Math.cos(la) * maxL; dr.y = p.y + Math.sin(la) * maxL; }
        if(typeof applyStageBoundaries === "function") applyStageBoundaries(dr, false);
        if((dr.autoT || 0) > 0){
          dr.autoT = Math.max(0, dr.autoT - dt);
          dr.autoTick = (dr.autoTick || 0) - dt;
          if(dr.autoTick <= 0){
            dr.autoTick = Math.max(0.24, 0.42 - up.z * 0.06);
            playKoichiSFX("imprint");
            const foe = (state.enemies || new Array()).find(e => e && e.hp > 0 && Math.hypot(e.x - dr.x, e.y - dr.y) <= 58);
            kTags.push({ x: foe ? foe.x : dr.x, y: foe ? foe.y : dr.y, stuck: foe || null, age: up.x > 0 ? 0.5 : 0, life: 10.0 });
          }
          if(dr.autoT <= 0){
            window._kDrone = null; syncKoichiSkills(); playKoichiSFX("whoosh");
            if(p.cds && !(state.isBossArena && state.testInfCd) && !state.debugInfCd) p.cds.Z = (CHARACTERS.koichi.skills.Z.cd || 6.5);
          }
        }
        if(window._kDrone) dr.hitCd = Math.max(0, (dr.hitCd || 0) - dt);
        if(dr.hitCd <= 0){
          const pHit = (state.projectiles || new Array()).find(pr => pr && !pr.fromPlayer && Math.hypot(pr.x - dr.x, pr.y - dr.y) <= 28);
          if(pHit){ dr.hitCd = 0.55; pHit.life = 0; if((dr.shields || 0) > 0){ dr.shields--; playKoichiSFX("boing"); } else if(typeof hurtPlayer === "function") hurtPlayer(pHit.dmg || 16); }
        }
      }
    }
    if(kRollT > 0){ if(window._kColossalT > 0) p.invuln = 0.15; if(up.z > 0 || window._kColossalT > 0){ (state.projectiles || new Array()).forEach(pr => { if(pr && !pr.fromPlayer && Math.hypot(pr.x - p.x, pr.y - p.y) <= 64){ pr.fromPlayer = true; pr.vx *= -1.8; pr.vy *= -1.8; } }); }
      kRollT = Math.max(0, kRollT - dt); const a = p.angle || 0;
      const rSpd = 340 * (window._kColossalT > 0 ? (1.28 + up.z * 0.16) : 1); p.x += Math.cos(a) * rSpd * dt; p.y += Math.sin(a) * rSpd * dt;
      if(typeof applyStageBoundaries === "function") applyStageBoundaries(p, true);
      kRollHitT -= dt;
      if(kRollHitT <= 0){
        kRollHitT = 0.18;
        const isCol = (window._kColossalT || 0) > 0, hitR = isCol ? (82 + up.v * 16) : (60 + up.z * 10);
        (state.enemies || new Array()).forEach(en => {
          if(en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= hitR && typeof damageEnemy === "function"){
            en.windup = 0;
            en.stun = Math.max(en.stun || 0, isCol ? 1.15 : 0.75);
            damageEnemy(en, isCol ? (34 + up.v * 10) : 16, isCol, 480, Math.atan2(en.y - p.y, en.x - p.x));
          }
        });
      }
    }
        if(kGuardT > 0){
      kGuardT = Math.max(0, kGuardT - dt); p.invuln = Math.max(p.invuln || 0, 0.1);
      (state.projectiles || new Array()).forEach(pr => {
        if(pr && !pr.fromPlayer && Math.hypot(pr.x - p.x, pr.y - p.y) <= 88){
          pr.life = 0; kFx.push({ type: "grav_crater", x: pr.x, y: pr.y, r: 44, life: 0.45, maxLife: 0.45 });
        }
      });
      const atk = (state.enemies || new Array()).find(en => en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= 84);
      if(atk){
        kGuardT = 0; if(p.cds) p.cds.V = 6.5; playKoichiSFX("freeze");
        kFx.push({ type: "meteor_slam", x: atk.x, y: atk.y, r: 130, dmg: 68, hit: false, life: 0.52, maxLife: 0.52 });
      } else if(kGuardT <= 0 && p.cds && p.cds.V < 1.0) p.cds.V = 6.5;
    }
    for(let i = kFreeze.length - 1; i >= 0; i--){
      const f = kFreeze[i]; f.life -= dt;
      if(!f.en || f.en.hp <= 0 || f.life <= 0){ kFreeze.splice(i, 1); continue; }
      const d = Math.hypot(f.en.x - p.x, f.en.y - p.y), close = d <= (145 + up.x * 35 + (up.lock ? 80 : 0)), mid = d <= 240;
      f.gLvl = close ? 100 : (mid ? 50 : 20);
      const keep = close ? 0.08 : (mid ? 0.35 : 0.65);
      f.en.vx = (f.en.vx || 0) * keep; f.en.vy = (f.en.vy || 0) * keep;
      if(close) f.en.stun = Math.max(f.en.stun || 0, 0.14);
      f.tick = (f.tick || 0) - dt;
      if(close && f.tick <= 0){ f.tick = 0.45; if(typeof damageEnemy === "function") damageEnemy(f.en, 16, true, 0, 0); }
    }
    for(let i = kTags.length - 1; i >= 0; i--){
      const tg = kTags[i]; tg.life -= dt; tg.age = (tg.age || 0) + dt;
      if(tg.life <= 0 || (tg.stuck && tg.stuck.hp <= 0)){ kTags.splice(i, 1); continue; }
      if(tg.stuck){ tg.x = tg.stuck.x; tg.y = tg.stuck.y; if(tg.age >= 0.45){ tg.stuck.vx *= 0.82; tg.stuck.vy *= 0.82; } }
    }
    for(let a0 = 0; a0 < kPlates.length; a0++){
      for(let b0 = a0 + 1; b0 < kPlates.length; b0++){
        const p1 = kPlates[a0], p2 = kPlates[b0];
        if(!p1 || !p2 || p1.kind === p2.kind || p1.kind === "geyser" || p2.kind === "geyser") continue;
        if(Math.hypot(p1.x - p2.x, p1.y - p2.y) > 108) continue;
        const mx2 = (p1.x + p2.x) * 0.5, my2 = (p1.y + p2.y) * 0.5, dm = Math.max(p1.dmg || 36, p2.dmg || 36);
        const foe = (state.enemies || new Array()).find(e => e && e.hp > 0 && Math.hypot(e.x - mx2, e.y - my2) <= 380);
        const fa = foe ? Math.atan2(foe.y - my2, foe.x - mx2) : (p.angle || 0);
        const pair = p1.kind + "_" + p2.kind;
        if(pair === "whoosh_sizzle"){ playKoichiSFX("sizzle"); kFx.push({ type: "fire_tornado", x: mx2, y: my2, r: 225, tick: 0, dmg: Math.round(dm * 0.45), life: 3.6, maxLife: 3.6 }); }
        else if(pair === "sizzle_whoosh"){ playKoichiSFX("sizzle"); kFx.push({ type: "flamethrower_cone", x: p1.x, y: p1.y, ang: fa, len: 435, tick: 0, dmg: Math.round(dm * 0.55), life: 1.20, maxLife: 1.20 }); }
        else if(pair === "boing_sizzle"){ playKoichiSFX("sizzle"); p1.kind = "geyser"; p1.life = 7.0; p1.dmg = Math.round(dm * 1.45); kPlates.splice(b0, 1); break; }
        else if(pair === "sizzle_boing"){ playKoichiSFX("boing"); kFx.push({ type: "magma_pinball", x: mx2, y: my2, vx: Math.cos(fa) * 580, vy: Math.sin(fa) * 580, bounces: 4 + up.x * 2, hitCd: 0, lastHit: null, dmg: Math.round(dm * 0.85), life: 4.0, maxLife: 4.0 }); }
        else if(pair === "whoosh_boing"){ playKoichiSFX("boing"); kFx.push({ type: "air_nova", x: mx2, y: my2, r: 285, dmg: Math.round(dm * 1.25), popped: false, life: 0.68, maxLife: 0.68 }); }
        else if(pair === "boing_whoosh"){ playKoichiSFX("boing"); new Array(-0.42, 0, 0.42).forEach(oa => { const na = fa + oa; kFx.push({ type: "wind_blade", x: mx2, y: my2, vx: Math.cos(na) * 790, vy: Math.sin(na) * 790, ang: na, dmg: Math.round(dm * 1.1), trail: new Array(), hitIds: new Array(), life: 0.56, maxLife: 0.56 }); }); }
        kPlates.splice(b0, 1); kPlates.splice(a0, 1); a0--; break;
      }
    }
    for(let i = kPlates.length - 1; i >= 0; i--){
      const pl = kPlates[i]; pl.life -= dt; if(pl.cd > 0) pl.cd -= dt; if(pl.arm > 0) pl.arm -= dt;
      if(pl.life <= 0){ kPlates.splice(i, 1); continue; }
      if(pl.kind === "whoosh"){
        (state.enemies || new Array()).forEach(en => {
          if(en && en.hp > 0 && Math.hypot(en.x - pl.x, en.y - pl.y) <= 98){
            const wa = Math.atan2(en.y - pl.y, en.x - pl.x) + 0.9;
            en.x += Math.cos(wa) * 165 * dt; en.y += Math.sin(wa) * 165 * dt;
          }
        });
        continue;
      }
      if(pl.kind === "sizzle"){
        (state.projectiles || new Array()).forEach(pr => {
          if(pr && !pr.fromPlayer && Math.hypot(pr.x - pl.x, pr.y - pl.y) <= 220){
            const la = Math.atan2(pl.y - pr.y, pl.x - pr.x), sp = Math.hypot(pr.vx, pr.vy) || 350;
            pr.vx += Math.cos(la) * sp * 3.5 * dt; pr.vy += Math.sin(la) * sp * 3.5 * dt;
            if(Math.hypot(pr.x - pl.x, pr.y - pl.y) <= 32) pr.life = 0;
          }
        });
        if((pl.arm || 0) <= 0){
          const foe = (state.enemies || new Array()).find(en => en && en.hp > 0 && Math.hypot(en.x - pl.x, en.y - pl.y) <= 74);
          if(foe){
            foe.burnTimer = 4.0; playKoichiSFX("sizzle");
            if(typeof damageEnemy === "function") damageEnemy(foe, pl.dmg, true, 440, Math.atan2(foe.y - pl.y, foe.x - pl.x));
            kFx.push({ type: "lava_pool", x: pl.x, y: pl.y, r: 92, tick: 0, dmg: Math.round(pl.dmg * 0.34), life: 2.3, maxLife: 2.3 });
            kPlates.splice(i, 1);
          }
        }
      } else {
        const isGey = pl.kind === "geyser";
        (state.projectiles || new Array()).forEach(pr => {
          if(pr && !pr.fromPlayer && Math.hypot(pr.x - pl.x, pr.y - pl.y) <= 66){
            pr.fromPlayer = true; pr.vx *= -1.9; pr.vy *= -1.9; playKoichiSFX("boing");
          }
        });
        if(pl.cd <= 0 && Math.hypot(p.x - pl.x, p.y - pl.y) <= 50){
          pl.cd = 0.65; p.dashTimer = 0.36; p._kVaultT = 0.36; p._kHotVault = isGey; p.invuln = 0.42;
          const va = (typeof mouse !== "undefined") ? Math.atan2(mouse.y - p.y, mouse.x - p.x) : (p.angle || 0);
          playKoichiSFX("boing"); p.kbVx = Math.cos(va) * 940; p.kbVy = Math.sin(va) * 940;
          if(isGey) kPlates.splice(i, 1);
          continue;
        }
        const foe = (state.enemies || new Array()).find(en => en && en.hp > 0 && Math.hypot(en.x - pl.x, en.y - pl.y) <= 74);
        if(foe && pl.cd <= 0){
          if(isGey){
            playKoichiSFX("sizzle"); state.shake = 18; foe.burnTimer = 4.5; foe.stun = Math.max(foe.stun || 0, 1.45);
            kFx.push({ type: "geyser_pillar", x: pl.x, y: pl.y, r: 210, life: 0.75, maxLife: 0.75 });
            if(typeof damageEnemy === "function") damageEnemy(foe, pl.dmg, true, 620, Math.atan2(foe.y - pl.y, foe.x - pl.x));
            kPlates.splice(i, 1);
          } else {
            pl.cd = 0.50; playKoichiSFX("boing");
            if(typeof damageEnemy === "function") damageEnemy(foe, Math.round(pl.dmg * 0.65), false, 880, Math.atan2(foe.y - pl.y, foe.x - pl.x));
          }
        }
      }
    }
    for(let i = kFx.length - 1; i >= 0; i--){
      const f = kFx[i]; f.life -= dt;
      if(f.type === "egg_bomb"){
        if(f.life <= dt + 0.01 && !f.popped){
          f.popped = true; playKoichiSFX("believe"); state.shake = Math.max(state.shake || 0, 14);
          kFx.push({ type: "imprint_blast", x: f.x, y: f.y, r: f.r, armed: true, seed: Math.random() * 6.28, life: 0.46, maxLife: 0.46 });
          (state.enemies || new Array()).forEach(e => {
            if(e && e.hp > 0 && Math.hypot(e.x - f.x, e.y - f.y) <= f.r && typeof damageEnemy === "function"){
              e.stun = Math.max(e.stun || 0, 0.7);
              damageEnemy(e, f.dmg, true, 440, Math.atan2(e.y - f.y, e.x - f.x));
            }
          });
        }
      } else if(f.type === "egg_shot"){
        f.trail.push({ x: f.x, y: f.y }); if(f.trail.length > 5) f.trail.shift();
        f.x += f.vx * dt; f.y += f.vy * dt;
        (state.enemies || new Array()).forEach(en => {
          if(!en || en.hp <= 0 || f.life <= 0 || f.hitIds.includes(en)) return;
          if(Math.hypot(en.x - f.x, en.y - f.y) <= f.r + (en.r || 18)){
            f.hitIds.push(en);
            state.effects.push({ type: "ring", x: f.x, y: f.y, r: 6, maxR: 34, color: "#4ade80", life: 0.2, maxLife: 0.2 });
            if(typeof damageEnemy === "function") damageEnemy(en, f.dmg, false, 240, f.ang);
            if(f.hitIds.length >= (f.pierce || 1)) f.life = 0;
          }
        });
      } else if(f.type === "whoosh_wave"){
        f.trail = f.trail || new Array(); f.trail.push({ x: f.x, y: f.y }); if(f.trail.length > 6) f.trail.shift();
        f.x += f.vx * dt; f.y += f.vy * dt;
        for(let pi = kPlates.length - 1; pi >= 0; pi--){
          const pl = kPlates[pi]; if(Math.hypot(pl.x - f.x, pl.y - f.y) > 106) continue;
          if(pl.kind === "sizzle" || pl.kind === "geyser"){
            playKoichiSFX("sizzle");
            kFx.push({ type: "flamethrower_cone", x: pl.x, y: pl.y, ang: f.ang, len: 435, tick: 0, dmg: Math.round(f.dmg * 0.65), life: 1.20, maxLife: 1.20 });
            kPlates.splice(pi, 1); f.spawnVortex = false; f.life = 0; break;
          } else if(pl.kind === "boing"){
            playKoichiSFX("boing");
            kFx.push({ type: "air_nova", x: pl.x, y: pl.y, r: 130, dmg: 0, popped: true, life: 0.30, maxLife: 0.44 });
            new Array(-0.42, 0, 0.42).forEach(oa => {
              const na = f.ang + oa;
              kFx.push({ type: "wind_blade", x: pl.x, y: pl.y, vx: Math.cos(na) * 790, vy: Math.sin(na) * 790, ang: na, dmg: Math.round(f.dmg * 1.4), trail: new Array(), hitIds: new Array(), life: 0.56, maxLife: 0.56 });
            });
            kPlates.splice(pi, 1); f.spawnVortex = false; f.life = 0; break;
          }
        }
        if(f.life <= 0){ kFx.splice(i, 1); continue; }
        (state.enemies || new Array()).forEach(en => {
          if(!en || en.hp <= 0 || Math.hypot(en.x - f.x, en.y - f.y) > 104) return;
          en.x += Math.cos(f.ang) * 460 * dt; en.y += Math.sin(f.ang) * 460 * dt;
          if(typeof applyStageBoundaries === "function") applyStageBoundaries(en, false);
          if(!f.hitIds.includes(en)){ f.hitIds.push(en); if(typeof damageEnemy === "function") damageEnemy(en, f.dmg, false, 680, f.ang); }
        });
        if(f.spawnVortex && ((f.dx && Math.hypot(f.x - f.dx, f.y - f.dy) <= 34) || f.life <= 0.04)){
          f.spawnVortex = false; f.life = 0;
          kPlates.push({ kind: "whoosh", x: f.dx || f.x, y: f.dy || f.y, arm: 0, dmg: f.dmg, cd: 0, life: 4.8 });
        }
      } else if(f.type === "flamethrower_cone"){
        f.tick -= dt;
        if(f.tick <= 0){
          f.tick = 0.13;
          (state.enemies || new Array()).forEach(en => {
            if(!en || en.hp <= 0) return;
            const dx = en.x - f.x, dy = en.y - f.y, dist = Math.hypot(dx, dy);
            const df = Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - f.ang), Math.cos(Math.atan2(dy, dx) - f.ang)));
            if(dist <= f.len && df <= 0.55){ en.burnTimer = 4.5; if(typeof damageEnemy === "function") damageEnemy(en, f.dmg, true, 240, f.ang); }
          });
        }
      } else if(f.type === "wind_blade"){
        f.trail.push({ x: f.x, y: f.y }); if(f.trail.length > 8) f.trail.shift();
        f.x += f.vx * dt; f.y += f.vy * dt;
        (state.enemies || new Array()).forEach(en => {
          if(en && en.hp > 0 && !f.hitIds.includes(en) && Math.hypot(en.x - f.x, en.y - f.y) <= 84){
            f.hitIds.push(en); en.stun = Math.max(en.stun || 0, 0.55);
            if(typeof damageEnemy === "function") damageEnemy(en, f.dmg, true, 840, f.ang);
          }
        });
      } else if(f.type === "air_nova"){
        if(!f.popped && f.life <= 0.44){
          f.popped = true; playKoichiSFX("believe"); state.shake = 24;
          (state.projectiles || new Array()).forEach(pr => { if(pr && !pr.fromPlayer && Math.hypot(pr.x - f.x, pr.y - f.y) <= f.r){ pr.fromPlayer = true; pr.vx *= -2; pr.vy *= -2; } });
          (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - f.x, en.y - f.y) <= f.r + 18 && typeof damageEnemy === "function"){ en.stun = 0.95; damageEnemy(en, f.dmg, true, 960, Math.atan2(en.y - f.y, en.x - f.x)); } });
        }
      } else if(f.type === "fire_tornado" || f.type === "cataclysm_storm"){ if(f.type === "cataclysm_storm"){ ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.stroke(); }
        (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - f.x, en.y - f.y) <= f.r){ const pa = Math.atan2(f.y - en.y, f.x - en.x); en.x += Math.cos(pa + 0.38) * 235 * dt; en.y += Math.sin(pa + 0.38) * 235 * dt; } });
        f.tick -= dt;
        if(f.tick <= 0){ f.tick = 0.34; (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - f.x, en.y - f.y) <= f.r){ en.burnTimer = 3.5; if(typeof damageEnemy === "function") damageEnemy(en, f.dmg, true, 0, 0); } }); }
      } else if(f.type === "magma_pinball"){
        f.trail = f.trail || new Array(); f.trail.push({ x: f.x, y: f.y }); if(f.trail.length > 9) f.trail.shift();
        f.x += f.vx * dt; f.y += f.vy * dt; f.hitCd = Math.max(0, (f.hitCd || 0) - dt);
        const cw = (typeof canvas !== "undefined" ? canvas.width : 1366), ch = (typeof canvas !== "undefined" ? canvas.height : 768);
        if(f.x < 45 || f.x > cw - 45){ f.vx *= -1; f.x = Math.max(46, Math.min(cw - 46, f.x)); }
        if(f.y < 90 || f.y > ch - 95){ f.vy *= -1; f.y = Math.max(91, Math.min(ch - 96, f.y)); }
        if(f.hitCd <= 0){
          const hit = (state.enemies || new Array()).find(e => e && e.hp > 0 && e !== f.lastHit && Math.hypot(e.x - f.x, e.y - f.y) <= 66);
          if(hit){
            f.hitCd = 0.16; f.lastHit = hit; f.bounces--; playKoichiSFX("boing"); hit.burnTimer = 4.0;
            kFx.push({ type: "geyser_pillar", x: f.x, y: f.y, r: 130, life: 0.36, maxLife: 0.36 });
            if(typeof damageEnemy === "function") damageEnemy(hit, f.dmg, true, 420, Math.atan2(hit.y - f.y, hit.x - f.x));
            const nxt = (state.enemies || new Array()).find(e => e && e.hp > 0 && e !== hit && Math.hypot(e.x - f.x, e.y - f.y) <= 360);
            const na = nxt ? Math.atan2(nxt.y - f.y, nxt.x - f.x) : (Math.atan2(f.vy, f.vx) + 2.3);
            f.vx = Math.cos(na) * 590; f.vy = Math.sin(na) * 590; if(f.bounces <= 0) f.life = 0;
          }
        }
      } else if(f.type === "lava_pool"){
        f.tick = (f.tick || 0) - dt; if(f.tick <= 0){ f.tick = 0.45; (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - f.x, en.y - f.y) <= f.r && typeof damageEnemy === "function") damageEnemy(en, f.dmg, false, 0, 0); }); }
      } else if(f.type === "a3_palm_slam"){
        const prg = 1 - (f.life / f.maxLife), t01 = Math.min(1, prg / 0.42);
        const cx = f.sx + ((f.tgt ? f.tgt.x : f.tx) - f.sx) * t01;
        const cy = f.sy + ((f.tgt ? f.tgt.y : f.ty) - f.sy) * t01;
        f.cx = cx; f.cy = cy; f.trail.push({ x: cx, y: cy }); if(f.trail.length > 5) f.trail.shift();
        window._kA3Pose = 0.08;
        if(!f.slammed && prg >= 0.42){
          f.slammed = true; playKoichiSFX("freeze"); state.shake = 20;
          if(f.tgt && f.tgt.hp > 0){
            if(typeof damageEnemy === "function") damageEnemy(f.tgt, f.dmg, true, 40, f.ang);
            const ex = kFreeze.find(z => z.en === f.tgt);
            if(ex) ex.life = 4.8; else kFreeze.push({ en: f.tgt, tick: 0, life: 4.8 });
          }
          kFx.push({ type: "grav_crater", x: cx, y: cy, r: 95, life: 0.75, maxLife: 0.75 });
        }
      } else if(f.type === "a3_blitz_dunk"){
        window._kA3Pose = 0.1;
        if(f.phase === 0){
          f.trail.push({ x: f.x, y: f.y }); if(f.trail.length > 7) f.trail.shift();
          f.x += f.vx * dt; f.y += f.vy * dt;
          (state.enemies || new Array()).forEach(en => {
            if(en && en.hp > 0 && !f.grabbed.includes(en) && Math.hypot(en.x - f.x, en.y - f.y) <= 72){
              f.grabbed.push(en); en.stun = 4.6;
            }
          });
          if(f.grabbed.length > 0){
            f.phase = 1; f.life = 4.40; f.stageHit = 0; f.hookCnt = 0;
            f.cx = f.grabbed[0].x; f.cy = f.grabbed[0].y;
            playKoichiSFX("imprint"); state.shake = 12;
          } else if(f.life <= 0.58){ f.life = 0; }
        } else {
          const bt = 4.40 - f.life; f.bt = bt;
          p.invuln = Math.max(p.invuln || 0, 0.2); p.vx = 0; p.vy = 0;
          let lift = 0;
          if(bt >= 1.45 && bt < 2.05) lift = -46 * Math.min(1, (bt - 1.45) / 0.32);
          else if(bt >= 2.05 && bt < 3.92) lift = -46;
          else if(bt >= 3.92) lift = -46 * Math.max(0, (4.18 - bt) / 0.26);
          f.lift = lift;
          if(bt >= 3.92){
            const da = Math.atan2(p.y - f.cy, p.x - f.cx), dd = Math.max(0, Math.hypot(p.x - f.cx, p.y - f.cy) - 68);
            const tx = f.cx + Math.cos(da) * dd, ty = f.cy + Math.sin(da) * dd;
            const k01 = Math.min(1, (bt - 3.92) / 0.26);
            f.x = f.cx + (tx - f.cx) * k01; f.y = f.cy + (ty - f.cy) * k01;
          } else { f.x = f.cx; f.y = f.cy; }
          f.grabbed.forEach(en => { if(en && en.hp > 0){ en.x = f.x; en.y = f.y; en.vx = 0; en.vy = 0; en.stun = 0.6; } });
          if(bt >= 0.46 && f.stageHit < 1){
            f.stageHit = 1; playKoichiSFX("freeze"); state.shake = 22;
            f.grabbed.forEach(en => { if(en && en.hp > 0 && typeof damageEnemy === "function") damageEnemy(en, Math.round(f.dmg * 1.6), true, 0, 0); });
          } else if(bt >= 1.46 && f.stageHit < 2){
            f.stageHit = 2; playKoichiSFX("believe"); state.shake = 24;
            f.grabbed.forEach(en => { if(en && en.hp > 0 && typeof damageEnemy === "function") damageEnemy(en, Math.round(f.dmg * 1.8), true, 0, 0); });
          } else if(bt >= 2.05 && bt < 3.35){
            const targetHooks = Math.floor((bt - 2.05) / 0.26) + 1;
            if(targetHooks > (f.hookCnt || 0)){
              f.hookCnt = targetHooks; state.shake = 14;
              if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "josuke");
              f.grabbed.forEach(en => { if(en && en.hp > 0 && typeof damageEnemy === "function") damageEnemy(en, Math.round(f.dmg * 0.75), false, 0, 0); });
            }
          } else if(bt >= 4.18 && !f.dunked){
            f.dunked = true; playKoichiSFX("freeze"); state.shake = 32;
            kFx.push({ type: "dunk_burst", x: f.x, y: f.y, r: 180, life: 0.52, maxLife: 0.52 });
            kFx.push({ type: "grav_crater", x: f.x, y: f.y, r: 128, life: 1.2, maxLife: 1.2 });
            (state.enemies || new Array()).forEach(en => {
              if(en && en.hp > 0 && (f.grabbed.includes(en) || Math.hypot(en.x - f.x, en.y - f.y) <= 145)){
                en.stun = Math.max(en.stun || 0, 1.3);
                const ex = kFreeze.find(z => z.en === en); if(ex) ex.life = 4.8; else kFreeze.push({ en: en, tick: 0, life: 4.8 });
                if(typeof damageEnemy === "function") damageEnemy(en, Math.round(f.dmg * 3.2), true, 140, Math.atan2(en.y - p.y, en.x - p.x));
              }
            });
          }
        }
      } else if(f.type === "meteor_slam"){
        if(f.dmg > 0) window._kA3Pose = 0.08;
        if(!f.hit && f.life <= 0.32){
          f.hit = true; playKoichiSFX("freeze"); state.shake = 24;
          if(f.dmg > 0){ p.x = f.x - Math.cos(f.ang || 0) * 30; p.y = f.y - Math.sin(f.ang || 0) * 30; }
          kFx.push({ type: "dunk_burst", x: f.x, y: f.y, r: f.r, life: 0.42, maxLife: 0.42 });
          kFx.push({ type: "grav_crater", x: f.x, y: f.y, r: f.r * 0.85, life: 0.85, maxLife: 0.85 });
          (state.enemies || new Array()).forEach(en => {
            if(en && en.hp > 0 && Math.hypot(en.x - f.x, en.y - f.y) <= f.r + 18 && typeof damageEnemy === "function"){
              en.stun = 1.15; damageEnemy(en, f.dmg, true, 520, Math.atan2(en.y - f.y, en.x - f.x));
            }
          });
        }
      } else if(f.type === "act3_overdrive"){
        window._kA3Pose = 0.08;
        if(!f.pulled){
          f.pulled = true; const pullD = 140 + (f.vRank || 0) * 35;
          const foesAll = (state.enemies || new Array()).filter(en => en && en.hp > 0 && Math.hypot(en.x - f.x, en.y - f.y) <= f.r * 1.35);
          foesAll.forEach((en, idx) => {
            const pa = Math.atan2(f.y - en.y, f.x - en.x); en.x += Math.cos(pa) * pullD; en.y += Math.sin(pa) * pullD;
            if(idx < (f.xRank || 0) * 2 + 2){ const ex = kFreeze.find(z => z.en === en); if(ex) ex.life = 4.8; else kFreeze.push({ en: en, tick: 0, life: 4.8 }); }
          });
        }
        f.tick -= dt;
        if(f.tick <= 0){
          f.tick = Math.max(0.13, 0.26 - (f.zRank || 0) * 0.04); state.shake = 16;
          const foes = (state.enemies || new Array()).filter(en => en && en.hp > 0 && Math.hypot(en.x - f.x, en.y - f.y) <= f.r);
          if(foes.length){
            const tEn = foes[Math.floor(Math.random() * foes.length)];
            f.bx1 = f.bx2 || f.x; f.by1 = f.by2 || f.y; f.bx2 = tEn.x; f.by2 = tEn.y;
            kFx.push({ type: "dunk_burst", x: tEn.x, y: tEn.y, r: 90 + (f.vRank || 0) * 18, life: 0.28, maxLife: 0.28 });
          }
          const bHit = 24 + (f.cRank || 0) * 8;
          foes.forEach(en => { en.stun = 0.45; if(typeof damageEnemy === "function") damageEnemy(en, bHit, true, 0, 0); });
        }
      }
      else if(f.type === "act1_ult_bomb"){
        f.delay -= dt;
        if(f.delay <= 0){
          playKoichiSFX("imprint"); f.life = 0; const br = f.r || 135;
          kFx.push({ type: "imprint_blast", x: f.x, y: f.y, r: br, armed: true, seed: Math.random() * 6.28, life: 0.48, maxLife: 0.48 });
          (state.enemies || new Array()).forEach(en => {
            if(en && en.hp > 0 && Math.hypot(en.x - f.x, en.y - f.y) <= br + 12 && typeof damageEnemy === "function"){
              en.stun = Math.max(en.stun || 0, f.stun || 1.6);
              damageEnemy(en, f.dmg, true, 260, Math.atan2(en.y - f.y, en.x - f.x));
            }
          });
          if((f.after || 0) > 0){
            kFx.push({ type: "act1_ult_bomb", x: f.x, y: f.y, r: Math.round(br * 0.85), stun: 0.8, after: 0, delay: 0.36, dmg: Math.round(f.dmg * 0.35 * f.after), life: 0.6, maxLife: 0.6 });
          }
        }
      } else if(f.type === "cataclysm_storm"){
        f.x += f.vx * dt; f.y += f.vy * dt;
        const cw = (typeof canvas !== "undefined" ? canvas.width : 1366), ch = (typeof canvas !== "undefined" ? canvas.height : 768);
        let bounced = false;
        if(f.x < 110 || f.x > cw - 110){ f.vx *= -1; bounced = true; }
        if(f.y < 120 || f.y > ch - 120){ f.vy *= -1; bounced = true; }
        if(bounced){
          playKoichiSFX("boing"); kFx.push({ type: "geyser_pillar", x: f.x, y: f.y, r: 165, life: 0.42, maxLife: 0.42 });
          if((f.xRank || 0) > 0) kFx.push({ type: "lava_pool", x: f.x, y: f.y, r: 88 + f.xRank * 18, tick: 0, dmg: Math.round(f.dmg * 0.45), life: 2.4, maxLife: 2.4 });
        }
        (state.projectiles || new Array()).forEach(pr => { if(pr && !pr.fromPlayer && Math.hypot(pr.x - f.x, pr.y - f.y) <= f.r){ pr.fromPlayer = true; pr.vx *= -2; pr.vy *= -2; } });
        const pullS = 280 * (1 + (f.zRank || 0) * 0.25);
        (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - f.x, en.y - f.y) <= f.r){ const pa = Math.atan2(f.y - en.y, f.x - en.x); en.x += Math.cos(pa + 0.4) * pullS * dt; en.y += Math.sin(pa + 0.4) * pullS * dt; } });
        f.tick -= dt;
        if(f.tick <= 0){
          f.tick = 0.25; state.shake = 12;
          for(let wb = 0; wb < (f.zRank || 0); wb++){
            const wa = performance.now() * 0.008 + wb * 2.094;
            kFx.push({ type: "wind_blade", x: f.x, y: f.y, vx: Math.cos(wa) * 760, vy: Math.sin(wa) * 760, ang: wa, dmg: Math.round(f.dmg * 0.75), trail: new Array(), hitIds: new Array(), life: 0.45, maxLife: 0.45 });
          }
          (state.enemies || new Array()).forEach(en => { if(en && en.hp > 0 && Math.hypot(en.x - f.x, en.y - f.y) <= f.r){ en.burnTimer = 4.5; if(typeof damageEnemy === "function") damageEnemy(en, f.dmg, true, 0, 0); } });
        }
      }
      if(f.life <= 0) kFx.splice(i, 1);
    }
  };
  window.drawKoichiVFX = function(ctx){
    const _nowK = performance.now();
    if((typeof state !== "undefined" && state.mode === "playing") && (!window._kLastTick || (_nowK - window._kLastTick) > 6)){
      const _dtK = Math.min(0.05, Math.max(0.008, (_nowK - (window._kPrevK || _nowK)) * 0.001));
      window._kPrevK = _nowK; if(typeof window.stepKoichi === "function") window.stepKoichi(_dtK);
    }
    const p = (typeof state !== "undefined") ? state.player : null;
    if(!window.isKoichiPlayer() && !kFx.length && !kPlates.length && !kTags.length) return;
    ctx.save();
    if(window._kDrone && p && typeof window._drawEchoesAct1 === "function"){
      const dr = window._kDrone;
      ctx.strokeStyle = "rgba(74,222,128,0.52)"; ctx.lineWidth = 2.2; ctx.setLineDash(new Array(6, 5));
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(dr.x, dr.y); ctx.stroke();
      if(!dr.recall){ ctx.strokeStyle = "rgba(74,222,128,0.18)"; ctx.beginPath(); ctx.arc(p.x, p.y, 520, 0, 6.283); ctx.stroke(); ctx.strokeStyle = "rgba(248,113,113,0.58)"; ctx.beginPath(); ctx.arc(p.x, p.y, 26, 0, 6.283); ctx.stroke(); }
      ctx.setLineDash(new Array());
      const ma = (typeof mouse !== "undefined") ? Math.atan2(mouse.y - dr.y, mouse.x - dr.x) : (dr.ang || 0);
      dr.punchExt = Math.max(0, (dr.punchExt || 0) - 0.08); ctx.save(); ctx.translate(dr.x + Math.cos(ma) * (dr.punchExt * 12), dr.y + Math.sin(ma) * (dr.punchExt * 12)); ctx.rotate(ma); window._drawEchoesAct1(ctx, 0, 0, _nowK * 0.008); ctx.restore();
    }
    if(window.isKoichiPlayer() && p && kRollT > 0){
      const ba = (p.angle || 0) + 3.1416;
      for(let r = 1; r <= 3; r++){ ctx.strokeStyle = "rgba(110,231,183," + (0.55 - r * 0.14) + ")"; ctx.lineWidth = 3.2 - r * 0.6; ctx.beginPath(); ctx.arc(p.x + Math.cos(ba) * r * 18, p.y + Math.sin(ba) * r * 18, 16 + r * 5, ba - 0.8, ba + 0.8); ctx.stroke(); }
    }
    if(window.isKoichiPlayer() && p && kAct === 3){
      ctx.save(); ctx.translate(p.x, p.y);
      const rg = ctx.createRadialGradient(0, 0, 105, 0, 0, 138);
      rg.addColorStop(0, "rgba(0,0,0,0)"); rg.addColorStop(0.85, "rgba(74,222,128,0.09)"); rg.addColorStop(1, "rgba(168,85,247,0.22)");
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, 136, 0, 6.283); ctx.fill();
      for(let a0 = 0; a0 < 4; a0++){
        const rot = _nowK * 0.0009 + a0 * 1.5708;
        ctx.strokeStyle = a0 % 2 === 0 ? "rgba(74,222,128,0.42)" : "rgba(192,132,252,0.38)";
        ctx.lineWidth = 2.0; ctx.beginPath(); ctx.arc(0, 0, 135, rot, rot + 1.12); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(74,222,128,0.28)"; ctx.lineWidth = 1.4;
      for(let tk = 0; tk < 24; tk++){
        const ta = tk * 0.2618 - _nowK * 0.0006, inner = tk % 3 === 0 ? 126 : 130;
        ctx.beginPath(); ctx.moveTo(Math.cos(ta) * inner, Math.sin(ta) * inner);
        ctx.lineTo(Math.cos(ta) * 135, Math.sin(ta) * 135); ctx.stroke();
      }
      ctx.restore();
    }
        kPlates.forEach(pl => {
      ctx.save(); ctx.translate(pl.x, pl.y); ctx.save(); ctx.scale(1.42, 1.42);
      if(pl.kind === "whoosh"){
        ctx.fillStyle = "rgba(15,23,42,0.45)"; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 6.283); ctx.fill();
        for(let b = 0; b < 4; b++){ ctx.save(); ctx.rotate(_nowK * 0.009 + b * 1.5708); ctx.fillStyle = b % 2 === 0 ? "rgba(74,222,128,0.82)" : "rgba(125,211,252,0.78)"; ctx.beginPath(); ctx.moveTo(10, 0); ctx.quadraticCurveTo(28, -18, 46, -4); ctx.quadraticCurveTo(26, -7, 10, 0); ctx.fill(); ctx.restore(); }
      } else if(pl.kind === "sizzle" || pl.kind === "geyser"){
        const isG = pl.kind === "geyser", cr = isG ? 42 : 31;
        ctx.fillStyle = "#1c1917"; ctx.strokeStyle = isG ? "#f97316" : "#7c2d12"; ctx.lineWidth = 2.5; ctx.beginPath();
        for(let v = 0; v < 14; v++){ const va = v * 0.4488, vr = cr * (v % 2 === 0 ? 1.08 : 0.84); if(v === 0) ctx.moveTo(Math.cos(va) * vr, Math.sin(va) * vr); else ctx.lineTo(Math.cos(va) * vr, Math.sin(va) * vr); }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        const lg = ctx.createRadialGradient(0, 0, 3, 0, 0, cr * 0.82); lg.addColorStop(0, "#ffffff"); lg.addColorStop(0.38, "#fde047"); lg.addColorStop(0.78, "#ea580c"); lg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(0, 0, cr * 0.82, 0, 6.283); ctx.fill();
        for(let fl = 0; fl < (isG ? 7 : 4); fl++){ const fa = _nowK * 0.004 + fl * (6.283 / (isG ? 7 : 4)), fx = Math.cos(fa) * cr * 0.35, fy = Math.sin(fa) * cr * 0.35, fh = (isG ? 24 : 15) + Math.sin(_nowK * 0.018 + fl * 2) * 6; ctx.fillStyle = fl % 2 === 0 ? "rgba(249,115,22,0.88)" : "rgba(253,224,71,0.88)"; ctx.beginPath(); ctx.moveTo(fx - 7, fy); ctx.quadraticCurveTo(fx - 3, fy - fh, fx + Math.sin(_nowK * 0.015 + fl) * 4, fy - fh * 1.25); ctx.quadraticCurveTo(fx + 3, fy - fh, fx + 7, fy); ctx.closePath(); ctx.fill(); }
        ctx.restore();
      } else {
        const wob = 1 + Math.sin(_nowK * 0.012) * 0.07; ctx.scale(wob, 2 - wob);
        ctx.fillStyle = "rgba(16,185,129,0.32)"; ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3.0; ctx.beginPath();
        for(let p0 = 0; p0 <= 32; p0++){ const pa = (p0 / 32) * 6.283, pr = 31 + Math.cos(pa * 6) * 4.5; if(p0 === 0) ctx.moveTo(Math.cos(pa) * pr, Math.sin(pa) * pr); else ctx.lineTo(Math.cos(pa) * pr, Math.sin(pa) * pr); }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.4; ctx.beginPath();
        for(let s0 = 0; s0 < 26; s0++){ const sa = s0 * 0.48 + _nowK * 0.006, sr = 4 + s0 * 0.85; if(s0 === 0) ctx.moveTo(Math.cos(sa) * sr, Math.sin(sa) * sr); else ctx.lineTo(Math.cos(sa) * sr, Math.sin(sa) * sr); }
        ctx.stroke();
      }
      ctx.restore();
      if(kAct === 2 && pl.kind !== "geyser"){
        const nearM = (typeof mouse !== "undefined") && Math.hypot(mouse.x - pl.x, mouse.y - pl.y) <= 135;
        const tip = pl.kind === "whoosh" ? "[X] Fire Tornado  |  [C] Air Nova" : (pl.kind === "sizzle" ? "[Z] Flamethrower  |  [C] Magma Pinball" : "[Z] 3-Way Blades  |  [X] Geyser Mine");
        const bCol = pl.kind === "whoosh" ? "#38bdf8" : (pl.kind === "sizzle" ? "#fb923c" : "#4ade80");
ctx.globalAlpha = nearM ? 0.96 : 0.62; ctx.font = "800 11px sans-serif"; const tw = ctx.measureText(tip).width + 16;
ctx.fillStyle = "rgba(9,13,22,0.86)"; ctx.strokeStyle = nearM ? "#fde047" : bCol; ctx.lineWidth = nearM ? 2.0 : 1.3;
ctx.beginPath(); ctx.roundRect(-tw * 0.5, -68, tw, 20, 6); ctx.fill(); ctx.stroke();
ctx.fillStyle = nearM ? "#fef08a" : "#f1f5f9"; ctx.textAlign = "center"; ctx.fillText(tip, 0, -54);
}
ctx.restore();
});kTags.forEach(tg => {
      const armP = Math.min(1, (tg.age || 0) / 0.45), armed = armP >= 1;
      ctx.save(); ctx.translate(tg.x, tg.y);
      ctx.fillStyle = armed ? "rgba(34,197,94,0.22)" : "rgba(148,163,184,0.14)"; ctx.strokeStyle = armed ? "#4ade80" : "#94a3b8"; ctx.lineWidth = armed ? 2.4 : 1.6;
      ctx.beginPath(); ctx.arc(0, 0, 24 * armP + 8, 0, 6.283 * armP); ctx.fill(); ctx.stroke();
      if(armed){ ctx.strokeStyle = "rgba(74,222,128,0.32)"; ctx.setLineDash(new Array(5, 5)); ctx.beginPath(); ctx.arc(0, 0, 118, 0, 6.283); ctx.stroke(); ctx.setLineDash(new Array()); }
      ctx.fillStyle = armed ? "#facc15" : "#cbd5e1"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 2.6; ctx.font = "900 13px sans-serif"; ctx.textAlign = "center";
      const txt = armed ? "ドクン!! (ARMED)" : "ドクン..."; ctx.strokeText(txt, 0, -16); ctx.fillText(txt, 0, -16); ctx.restore();
    });
    kFx.forEach(f => {
      const a = Math.max(0, f.life / (f.maxLife || 1)); ctx.save(); ctx.globalAlpha = Math.min(1, a * 1.35);
      if(f.type === "egg_bomb" && typeof window._drawEchoesEgg === "function"){
        const p01 = 1 - a, wob = Math.sin(_nowK * 0.045) * 0.28 * (0.4 + p01);
        ctx.strokeStyle = "rgba(74,222,128," + (0.25 + p01 * 0.55).toFixed(2) + ")";
        ctx.lineWidth = 2.2; ctx.setLineDash(new Array(6, 4));
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (0.35 + p01 * 0.65), 0, 6.283); ctx.stroke();
        ctx.setLineDash(new Array());
        ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(wob);
        window._drawEchoesEgg(ctx, 0, 0, _nowK * 0.02, 1.15 + p01 * 0.28);
        ctx.restore();
      } else if(f.type === "egg_shot" && typeof window._drawEchoesEgg === "function"){
        (f.trail || new Array()).forEach((pt, ti) => {
          const tf = (ti + 1) / f.trail.length;
          ctx.strokeStyle = "rgba(110,231,183," + (tf * 0.45).toFixed(2) + ")";
          ctx.lineWidth = 2.2 * tf;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 10 * tf, 0, 6.283); ctx.stroke();
        });
        ctx.save(); ctx.translate(f.x, f.y); ctx.rotate((f.ang || 0) + (1 - a) * 11);
        window._drawEchoesEgg(ctx, 0, 0, _nowK * 0.015, f.sc || 1.0);
        ctx.restore();
      } else if(f.type === "m1_echo"){
        const p01 = 1 - a, reach = (f.r || 86) * (0.45 + p01 * 0.58);
        ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.ang || 0); ctx.globalCompositeOperation = "lighter";
        if(f.act === 0){
          ctx.strokeStyle = "#6ee7b7"; ctx.lineWidth = (f.heavy ? 7 : 4.5) * a;
          ctx.beginPath(); ctx.arc(8, 0, reach * 0.72, -0.75, 0.75); ctx.stroke();
          ctx.fillStyle = "#ffffff"; for(let s = -1; s <= 1; s++){ ctx.beginPath(); ctx.arc(reach * 0.72, s * 14, 3.5 * a, 0, 6.283); ctx.fill(); }
        } else if(f.act === 1){
          new Array(1.0, 0.72).forEach((m, ri) => {
            ctx.strokeStyle = ri === 0 ? "#4ade80" : "#fde047"; ctx.lineWidth = (f.heavy ? 4.2 : 2.8) * a;
            ctx.beginPath();
            for(let i = 0; i <= 22; i++){
              const th = -0.92 + (i / 22) * 1.84, wob = Math.sin(i * 3.2 + p01 * 16) * (f.heavy ? 8 : 5) * a;
              const rr = reach * m + wob, px = Math.cos(th) * rr, py = Math.sin(th) * rr;
              if(i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.stroke();
          });
          ctx.fillStyle = "#86efac"; ctx.font = "900 13px sans-serif";
          ctx.fillText(f.heavy ? "ドォン!" : (f.dir > 0 ? "ビッ!" : "ザッ!"), reach * 0.65, f.dir * -18);
        } else if(f.act === 2){
          const sw = f.dir || 1;
          ctx.strokeStyle = "#facc15"; ctx.lineWidth = (f.heavy ? 9 : 6) * a; ctx.lineCap = "round";
          ctx.beginPath(); ctx.arc(10, 0, reach * 0.86, sw > 0 ? -1.05 : -0.45, sw > 0 ? 0.45 : 1.05); ctx.stroke();
          ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3.2 * a; ctx.stroke();
          ctx.fillStyle = "#fef08a"; ctx.font = "900 14px sans-serif";
          ctx.fillText(f.heavy ? "ズバァン!!" : "シュッ!", reach * 0.62, sw * 22);
        } else {
          ctx.strokeStyle = "#c084fc"; ctx.lineWidth = (f.heavy ? 8 : 5) * a;
          ctx.beginPath(); ctx.arc(14, 0, reach * 0.82, -0.82, 0.82); ctx.stroke();
          ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3.0 * a;
          for(let g = -2; g <= 2; g++){ ctx.beginPath(); ctx.moveTo(22, g * 11); ctx.lineTo(reach * 0.95, g * 14); ctx.stroke(); }
          if(f.heavy){ ctx.fillStyle = "#4ade80"; ctx.font = "900 14px sans-serif"; ctx.fillText("ズシーン! (100G)", reach * 0.45, -24); }
        }
        ctx.restore();
      } else if(f.type === "imprint_blast"){
        const p01 = 1 - a, cr = f.r * (0.22 + p01 * 0.88);
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        const bg = ctx.createRadialGradient(f.x, f.y, 4, f.x, f.y, cr);
        bg.addColorStop(0, f.armed ? "rgba(255,255,255,0.9)" : "rgba(203,213,225,0.5)");
        bg.addColorStop(0.35, f.armed ? "rgba(250,204,21,0.65)" : "rgba(148,163,184,0.3)");
        bg.addColorStop(0.7, f.armed ? "rgba(16,185,129,0.45)" : "rgba(100,116,139,0.15)"); bg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(f.x, f.y, cr, 0, 6.283); ctx.fill();
        new Array(1.0, 0.66).forEach((m, ri) => {
          ctx.strokeStyle = !f.armed ? "#94a3b8" : (ri === 0 ? "#4ade80" : "#fde047"); ctx.lineWidth = (f.armed ? 3.4 : 1.8) * a;
          ctx.beginPath();
          for(let s = 0; s <= 36; s++){
            const sa = (s / 36) * 6.283, wob = f.armed ? Math.sin(s * 5 + p01 * 18) * 7 * a : 0, rr = cr * m + wob;
            const px = f.x + Math.cos(sa) * rr, py = f.y + Math.sin(sa) * rr;
            if(s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath(); ctx.stroke();
        });
        if(f.armed){
          const glyphs = new Array("ド", "ク", "ン", "ビ", "シ", "ッ");
          for(let k = 0; k < 12; k++){
            const ka = f.seed + (k / 12) * 6.283;
            ctx.strokeStyle = k % 2 === 0 ? "#ffffff" : "#4ade80"; ctx.lineWidth = 2.6 * a;
            ctx.beginPath(); ctx.moveTo(f.x + Math.cos(ka) * cr * 0.25, f.y + Math.sin(ka) * cr * 0.25);
            ctx.lineTo(f.x + Math.cos(ka) * cr * 1.14, f.y + Math.sin(ka) * cr * 1.14); ctx.stroke();
            if(k % 2 === 0){ ctx.fillStyle = "#fef08a"; ctx.font = "900 13px sans-serif"; ctx.fillText(glyphs[k / 2], f.x + Math.cos(ka) * cr * 0.82 - 6, f.y + Math.sin(ka) * cr * 0.82 + 5); }
          }
        }
        ctx.restore();
      } else if(f.type === "kanji_pop"){ ctx.fillStyle = f.col || "#4ade80"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 3.0; ctx.font = "900 18px sans-serif"; ctx.textAlign = "center"; ctx.strokeText(f.txt, f.x, f.y - (1 - a) * 22); ctx.fillText(f.txt, f.x, f.y - (1 - a) * 22); }
      else if(f.type === "whoosh_wave" || f.type === "wind_blade"){
        const isB = f.type === "wind_blade", sz = isB ? 78 : 62;
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        (f.trail || new Array()).forEach((pt, ti) => {
          const tf = (ti + 1) / f.trail.length; ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(f.ang || 0);
          ctx.fillStyle = isB ? ("rgba(56,189,248," + (tf * 0.42).toFixed(2) + ")") : ("rgba(74,222,128," + (tf * 0.35).toFixed(2) + ")");
          ctx.beginPath(); ctx.arc(0, 0, sz * tf, -1.1, 1.1); ctx.arc(-14 * tf, 0, sz * 0.82 * tf, 1.0, -1.0, true); ctx.closePath(); ctx.fill(); ctx.restore();
        });
        ctx.translate(f.x, f.y); ctx.rotate(f.ang || 0);
        const wg = ctx.createRadialGradient(8, 0, 4, 0, 0, sz * 1.1); wg.addColorStop(0, "#ffffff"); wg.addColorStop(0.5, isB ? "#38bdf8" : "#4ade80"); wg.addColorStop(1, "rgba(16,185,129,0)");
        ctx.fillStyle = wg; ctx.beginPath(); ctx.arc(0, 0, sz, -1.18, 1.18); ctx.arc(-18, 0, sz * 0.88, 1.02, -1.02, true); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(2, 0, sz * 0.96, -0.95, 0.95); ctx.stroke(); ctx.restore();
      } else if(f.type === "flamethrower_cone"){
        ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.ang || 0);
        ctx.fillStyle = "rgba(24,24,27,0.45)"; ctx.beginPath(); ctx.moveTo(0, -10); ctx.arc(0, 0, f.len * 0.92, -0.44, 0.44); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill();
        for(let sm = 0; sm < 14; sm++){ const prg = ((_nowK * 0.0032 + sm * 0.071) % 1), sx = prg * f.len * 1.02, sy = (sm % 2 === 0 ? 1 : -1) * (12 + prg * f.len * 0.38); ctx.fillStyle = "rgba(39,39,42," + ((1 - prg) * 0.55).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(sx, sy, 14 + prg * 32, 0, 6.283); ctx.fill(); }
        ctx.globalCompositeOperation = "lighter";
        for(let pIdx = 0; pIdx < 26; pIdx++){ const prg = ((_nowK * 0.0045 + pIdx * 0.0385) % 1), px = prg * f.len, spr = Math.sin(pIdx * 3.1 + _nowK * 0.016) * (6 + prg * f.len * 0.34), pr = (11 + prg * 40) * Math.min(1, a * 2.2); ctx.fillStyle = prg < 0.22 ? "rgba(255,255,255,0.88)" : (prg < 0.52 ? "rgba(253,224,71,0.68)" : (prg < 0.82 ? "rgba(249,115,22,0.52)" : "rgba(220,38,38,0.34)")); ctx.beginPath(); ctx.arc(px, spr, pr, 0, 6.283); ctx.fill(); }
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); for(let st = 0; st < 16; st++){ const sa = st * 0.3927 + _nowK * 0.02, sr = st % 2 === 0 ? 28 : 11; if(st === 0) ctx.moveTo(Math.cos(sa) * sr, Math.sin(sa) * sr); else ctx.lineTo(Math.cos(sa) * sr, Math.sin(sa) * sr); } ctx.closePath(); ctx.fill(); ctx.restore();
      } else if(f.type === "fire_tornado" || f.type === "cataclysm_storm"){ if(f.type === "cataclysm_storm"){ ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.stroke(); }
        ctx.save(); ctx.translate(f.x, f.y);
        for(let sm = 0; sm < 8; sm++){ const sa = -_nowK * 0.006 + sm * 0.785; ctx.fillStyle = "rgba(24,24,27,0.48)"; ctx.beginPath(); ctx.arc(Math.cos(sa) * (f.r * 0.82), Math.sin(sa) * (f.r * 0.82), 26, 0, 6.283); ctx.fill(); }
        ctx.globalCompositeOperation = "lighter";
        for(let arm = 0; arm < 4; arm++){
          const bA = _nowK * 0.016 + arm * 1.5708;
          for(let st = 0; st < 9; st++){ const d = 16 + st * ((f.r - 24) / 9), ca = bA + st * 0.42, pr = 22 - st * 1.3; ctx.fillStyle = st < 3 ? "rgba(255,255,255,0.75)" : (st < 6 ? "rgba(253,224,71,0.62)" : "rgba(234,88,12,0.48)"); ctx.beginPath(); ctx.arc(Math.cos(ca) * d, Math.sin(ca) * d, pr, 0, 6.283); ctx.fill(); }
        }
        ctx.fillStyle = "#18181b"; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 6.283); ctx.fill(); ctx.restore();
      } else if(f.type === "air_nova"){
        ctx.save(); ctx.translate(f.x, f.y);
        if(!f.popped){
          const sq = Math.max(0.18, (f.life - 0.44) / 0.24), br = 18 + sq * 56;
          ctx.globalCompositeOperation = "lighter";
          for(let k = 0; k < 12; k++){ const ka = k * 0.5236 + _nowK * 0.01; ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(Math.cos(ka) * (br + 44), Math.sin(ka) * (br + 44)); ctx.lineTo(Math.cos(ka) * br, Math.sin(ka) * br); ctx.stroke(); }
          ctx.fillStyle = "rgba(56,189,248,0.42)"; ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4.0; ctx.beginPath();
          for(let p0 = 0; p0 <= 32; p0++){ const pa = (p0 / 32) * 6.283, pr = br + Math.sin(pa * 5 + _nowK * 0.08) * 5; if(p0 === 0) ctx.moveTo(Math.cos(pa) * pr, Math.sin(pa) * pr); else ctx.lineTo(Math.cos(pa) * pr, Math.sin(pa) * pr); }
          ctx.closePath(); ctx.fill(); ctx.stroke();
        } else {
          const p01 = Math.min(1, 1 - (f.life / 0.44)), nr = f.r * (0.22 + p01 * 0.88), fade = 1 - p01;
          new Array(0.5, -0.5).forEach((tlt, ti) => { ctx.save(); ctx.rotate(tlt); ctx.strokeStyle = ti === 0 ? "#38bdf8" : "#4ade80"; ctx.lineWidth = 6 * fade; ctx.beginPath(); ctx.ellipse(0, 0, nr * 1.15, nr * 0.38, 0, 0, 6.283); ctx.stroke(); ctx.restore(); });
          ctx.globalCompositeOperation = "lighter";
          new Array(new Array(nr * 0.92, "#0ea5e9"), new Array(nr * 0.65, "#4ade80"), new Array(nr * 0.38, "#ffffff")).forEach((ly, li) => {
            ctx.fillStyle = ly[1]; ctx.globalAlpha = fade * 0.85; ctx.beginPath();
            for(let pt = 0; pt < 28; pt++){ const sa = pt * 0.2244 + li * 0.2, jg = pt % 2 === 0 ? 1.05 : 0.46; if(pt === 0) ctx.moveTo(Math.cos(sa) * ly[0] * jg, Math.sin(sa) * ly[0] * jg); else ctx.lineTo(Math.cos(sa) * ly[0] * jg, Math.sin(sa) * ly[0] * jg); }
            ctx.closePath(); ctx.fill();
          });
        }
        ctx.restore();
      } else if(f.type === "magma_pinball"){
        (f.trail || new Array()).forEach((pt, idx) => { const tr = (idx + 1) / f.trail.length; ctx.fillStyle = idx < 3 ? "rgba(39,39,42,0.45)" : "rgba(234,88,12," + (tr * 0.65).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(pt.x, pt.y, 12 + tr * 18, 0, 6.283); ctx.fill(); });
        ctx.save(); ctx.translate(f.x, f.y); ctx.scale(1.38, 1.38); ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.ellipse(0, 0, 26, 20, _nowK * 0.02, 0, 6.283); ctx.stroke();
        ctx.rotate(_nowK * 0.025); ctx.fillStyle = "#ea580c"; ctx.beginPath();
        for(let s = 0; s < 16; s++){ const sa = s * 0.3927, sr = s % 2 === 0 ? 20 : 12; if(s === 0) ctx.moveTo(Math.cos(sa) * sr, Math.sin(sa) * sr); else ctx.lineTo(Math.cos(sa) * sr, Math.sin(sa) * sr); }
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(0, 0, 10, 0, 6.283); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(-2, -2, 5, 0, 6.283); ctx.fill(); ctx.restore();
      } else if(f.type === "geyser_pillar"){
        const p01 = 1 - a, gr = f.r * (0.28 + p01 * 0.85);
        ctx.save(); ctx.translate(f.x, f.y);
        for(let cl = 0; cl < 8; cl++){ const ca = cl * 0.785; ctx.fillStyle = "rgba(24,24,27," + (a * 0.7).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(Math.cos(ca) * gr * 0.55, Math.sin(ca) * gr * 0.55, gr * 0.28, 0, 6.283); ctx.fill(); }
        ctx.globalCompositeOperation = "lighter";
        new Array(new Array(gr * 0.95, "#dc2626"), new Array(gr * 0.70, "#f97316"), new Array(gr * 0.45, "#fde047"), new Array(gr * 0.22, "#ffffff")).forEach((ly, li) => {
          ctx.fillStyle = ly[1]; ctx.beginPath();
          for(let pt = 0; pt < 24; pt++){ const sa = pt * 0.2618 + li * 0.15, jg = pt % 2 === 0 ? 1.06 : 0.48; if(pt === 0) ctx.moveTo(Math.cos(sa) * ly[0] * jg, Math.sin(sa) * ly[0] * jg); else ctx.lineTo(Math.cos(sa) * ly[0] * jg, Math.sin(sa) * ly[0] * jg); }
          ctx.closePath(); ctx.fill();
        });
        for(let rk = 0; rk < 10; rk++){ const ra = rk * 0.628 + 0.3, rd = p01 * gr * 1.08, lft = Math.sin(p01 * 3.14) * 38; ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(Math.cos(ra) * rd, Math.sin(ra) * rd - lft, 7 * a + 2, 0, 6.283); ctx.fill(); }
        ctx.restore();
      } else if(f.type === "lava_pool"){ ctx.fillStyle = "rgba(234,88,12,0.44)"; ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(f.x, f.y, f.r || 60, 0, 6.283); ctx.fill(); ctx.stroke(); }
      else if(f.type === "grav_crater" || f.type === "act3_overdrive"){
        const isU = f.type === "act3_overdrive", cr = f.r;
        ctx.save(); ctx.translate(f.x, f.y);
        if(isU){
          const cw = (typeof canvas !== "undefined" ? canvas.width : 1366), ch = (typeof canvas !== "undefined" ? canvas.height : 768);
          ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.fillStyle = "rgba(18,6,38," + (0.28 * Math.min(1, a * 2)).toFixed(2) + ")"; ctx.fillRect(0, 0, cw, ch);
          ctx.restore();
        }
        const vg = ctx.createRadialGradient(0, 0, 4, 0, 0, cr);
        vg.addColorStop(0, "rgba(2,6,23,0.92)"); vg.addColorStop(0.32, "rgba(59,7,100,0.72)");
        vg.addColorStop(0.72, "rgba(6,78,59,0.50)"); vg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = vg; ctx.beginPath(); ctx.arc(0, 0, cr, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "rgba(192,132,252,0.34)"; ctx.lineWidth = 1.3;
        new Array(0.18, 0.34, 0.54, 0.76, 0.96).forEach((rf, ri) => {
          const pulseR = cr * (rf - ((_nowK * 0.0007 + ri * 0.2) % 0.16));
          if(pulseR > 6){ ctx.beginPath(); ctx.arc(0, 0, pulseR, 0, 6.283); ctx.stroke(); }
        });
        for(let m = 0; m < 12; m++){
          const ma = m * 0.5236 + _nowK * (isU ? 0.0015 : 0.0004);
          ctx.strokeStyle = m % 2 === 0 ? "rgba(74,222,128,0.32)" : "rgba(168,85,247,0.32)";
          ctx.beginPath(); ctx.moveTo(Math.cos(ma) * cr, Math.sin(ma) * cr);
          ctx.quadraticCurveTo(Math.cos(ma + 0.28) * cr * 0.45, Math.sin(ma + 0.28) * cr * 0.45, 0, 0); ctx.stroke();
        }
        const slabs = isU ? 16 : 10;
        for(let s = 0; s < slabs; s++){
          const a1 = (s / slabs) * 6.283 + 0.04, a2 = ((s + 0.78) / slabs) * 6.283;
          const rIn = cr * (0.76 + (s % 2) * 0.05), rOut = cr * (0.98 + (s % 3) * 0.04);
          ctx.fillStyle = "#0f172a"; ctx.strokeStyle = s % 2 === 0 ? "#4ade80" : "#a855f7"; ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a1) * rIn, Math.sin(a1) * rIn); ctx.lineTo(Math.cos(a1) * rOut, Math.sin(a1) * rOut);
          ctx.lineTo(Math.cos(a2) * rOut, Math.sin(a2) * rOut); ctx.lineTo(Math.cos(a2) * rIn, Math.sin(a2) * rIn);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        for(let crk = 0; crk < 8; crk++){
          const ca = crk * 0.7854 + 0.15, m1 = cr * 0.42, m2 = cr * 0.78;
          ctx.strokeStyle = crk % 2 === 0 ? "#4ade80" : "#c084fc"; ctx.lineWidth = isU ? 2.8 : 2.0;
          ctx.beginPath(); ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(ca + 0.14) * m1, Math.sin(ca + 0.14) * m1);
          ctx.lineTo(Math.cos(ca - 0.09) * m2, Math.sin(ca - 0.09) * m2);
          ctx.lineTo(Math.cos(ca) * cr * 1.04, Math.sin(ca) * cr * 1.04); ctx.stroke();
        }
        if(isU){
          for(let w = 0; w < 3; w++){
            const ip = 1 - ((_nowK * 0.0016 + w * 0.333) % 1), ir = cr * (0.12 + ip * 0.95);
            ctx.strokeStyle = w === 0 ? "#fde047" : (w === 1 ? "#4ade80" : "#c084fc");
            ctx.lineWidth = (1 - ip) * 5.5 + 1; ctx.beginPath(); ctx.arc(0, 0, ir, 0, 6.283); ctx.stroke();
          }
        }
        const cols = isU ? 22 : 12;
        for(let b = -cols; b <= cols; b += 2){
          const bx = (b / cols) * cr * 0.86, maxH = Math.sqrt(Math.max(0, cr * cr * 0.82 - bx * bx));
          const cyc = (_nowK * 0.0055 + Math.abs(b) * 0.37) % 1, topY = -maxH * 0.95 + cyc * maxH * 1.25;
          const botY = Math.min(maxH * 0.45, topY + (isU ? 54 : 34));
          const bg2 = ctx.createLinearGradient(bx, topY, bx, botY);
          bg2.addColorStop(0, "rgba(255,255,255,0)");
          bg2.addColorStop(0.6, b % 4 === 0 ? "rgba(74,222,128,0.75)" : "rgba(192,132,252,0.75)");
          bg2.addColorStop(1, "#ffffff");
          ctx.strokeStyle = bg2; ctx.lineWidth = isU ? 2.6 : 2.0;
          ctx.beginPath(); ctx.moveTo(bx, topY); ctx.lineTo(bx, botY); ctx.stroke();
          if(cyc > 0.72){
            ctx.strokeStyle = "rgba(74,222,128,0.55)"; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.ellipse(bx, botY, 10 * (cyc - 0.6), 3.5 * (cyc - 0.6), 0, 0, 6.283); ctx.stroke();
          }
        }
        ctx.restore();
        for(let rk = 0; rk < (isU ? 14 : 8); rk++){
          const ra = rk * (6.283 / (isU ? 14 : 8)) + _nowK * 0.0007, rd = cr * (0.55 + (rk % 3) * 0.16);
          const ph = (_nowK * 0.0022 + rk * 0.31) % 1;
          const liftY = ph < 0.72 ? (-ph * 26) : (-(1 - (ph - 0.72) / 0.28) * 26);
          const rx = Math.cos(ra) * rd, ry = Math.sin(ra) * rd + liftY;
          ctx.fillStyle = "#1e293b"; ctx.strokeStyle = rk % 2 === 0 ? "#4ade80" : "#c084fc"; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(rx - 5, ry); ctx.lineTo(rx, ry - 5); ctx.lineTo(rx + 6, ry + 1); ctx.lineTo(rx - 1, ry + 5);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        ctx.restore();
      } else if(f.type === "a3_palm_slam" && typeof window._drawEchoesAct3 === "function"){
        (f.trail || new Array()).forEach((pt, idx) => {
          ctx.save(); ctx.globalAlpha = ((idx + 1) / f.trail.length) * 0.38;
          ctx.translate(pt.x, pt.y); ctx.rotate(f.ang || 0); window._drawEchoesAct3(ctx, 0, 0, false, 1.0, _nowK * 0.02); ctx.restore();
        });
        ctx.save(); ctx.translate(f.cx || f.sx, (f.cy || f.sy) - (f.slammed ? 0 : 16)); ctx.rotate(f.ang || 0);
        ctx.scale(f.slammed ? 1.18 : 1.05, f.slammed ? 1.18 : 1.05);
        window._drawEchoesAct3(ctx, 0, 0, false, 1.0, _nowK * 0.02);
        ctx.fillStyle = "rgba(192,132,252,0.55)"; ctx.beginPath(); ctx.arc(18, 0, f.slammed ? 22 : 12, 0, 6.283); ctx.fill();
        ctx.restore();
      } else if(f.type === "a3_blitz_dunk" && typeof window._drawEchoesAct3 === "function"){
        if(f.phase === 0){
          (f.trail || new Array()).forEach((pt, idx) => {
            const tf = (idx + 1) / f.trail.length;
            ctx.fillStyle = idx % 2 === 0 ? ("rgba(74,222,128," + (tf * 0.45).toFixed(2) + ")") : ("rgba(192,132,252," + (tf * 0.45).toFixed(2) + ")");
            ctx.beginPath(); ctx.arc(pt.x, pt.y, 18 * tf, 0, 6.283); ctx.fill();
          });
          ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.ang || 0); ctx.scale(1.15, 1.15);
          window._drawEchoesAct3(ctx, 0, 0, false, 1.0, 0.5); ctx.restore();
        } else {
          const bt = f.bt || 0, lift = f.lift || 0;
          const cw = (typeof canvas !== "undefined" ? canvas.width : 1366), ch = (typeof canvas !== "undefined" ? canvas.height : 768);
          ctx.fillStyle = "rgba(3,7,18,0.82)"; ctx.fillRect(0, 0, cw, 46); ctx.fillRect(0, ch - 46, cw, 46);
          ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(f.x, f.y + 12, 26, 10, 0, 0, 6.283); ctx.fill();
          let sx = f.x, sy = f.y + lift, sRot = f.ang || 0, cap = "";
          let pose = { lExt: 4, rExt: 4, lRot: 0, rRot: 0, tRot: 0, knee: 0 };
          if(bt < 1.05){
            const isWind = bt < 0.46, w01 = isWind ? (bt / 0.46) : Math.min(1, (bt - 0.46) / 0.12);
            cap = isWind ? "OK MASTA... LOCKING TARGET!" : "1ST BLOW — HEAVY GUT CRUSH!!";
            const dist = isWind ? (-34 - w01 * 6) : (-40 + w01 * 18);
            sx = f.x + Math.cos(sRot) * dist; sy = f.y + Math.sin(sRot) * dist;
            pose = isWind
              ? { lExt: 18, lRot: 0.18, rExt: -11 * w01, rRot: 0.65 * w01, tRot: 0.35 * w01, knee: 0 }
              : { lExt: -6, lRot: -0.35, rExt: 32 * w01, rRot: -0.22, tRot: -0.28, knee: 0 };
            if(!isWind){
              ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(sRot); ctx.globalCompositeOperation = "lighter";
              ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 6 * (1 - Math.min(0.8, (bt - 0.46) * 1.4));
              ctx.beginPath(); ctx.arc(8, 0, 48 + (bt - 0.46) * 35, -0.85, 0.85); ctx.stroke(); ctx.restore();
            }
          } else if(bt < 2.05){
            const isWind = bt < 1.46, w01 = isWind ? ((bt - 1.05) / 0.41) : Math.min(1, (bt - 1.46) / 0.14);
            cap = isWind ? "DROPPING LOW..." : "2ND BLOW — RISING KNEE & UPPERCUT!!";
            sRot = -1.5708;
            sx = f.x - 4; sy = isWind ? (f.y + 24 + w01 * 10) : (f.y + lift + 22);
            pose = isWind
              ? { lExt: -10 * w01, lRot: -0.7 * w01, rExt: -6, rRot: 0.4, tRot: -0.3 * w01, knee: 0 }
              : { lExt: 30 * w01, lRot: 0.18, rExt: -8, rRot: 0.5, tRot: 0.25, knee: 18 * w01 };
            if(!isWind){
              ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 7;
              ctx.beginPath(); ctx.moveTo(f.x, f.y + 16); ctx.lineTo(f.x, f.y + lift - 24); ctx.stroke(); ctx.restore();
            }
          } else if(bt < 3.35){
            cap = "S-H-I-T!! 50G ALTERNATING HOOK COMBO!!";
            const sub = (bt - 2.05) / 0.26, idx = Math.floor(sub), h01 = sub - idx, isLeft = (idx % 2 === 0);
            const rAng = (idx * 1.35) + 0.3;
            sx = f.x + Math.cos(rAng) * 34; sy = f.y + lift + Math.sin(rAng) * 34; sRot = rAng + 3.1416;
            const sw = h01 < 0.35 ? (-10 * (h01 / 0.35)) : (32 * Math.min(1, (h01 - 0.35) / 0.25));
            const rotSw = h01 < 0.35 ? 0.75 : (-0.35);
            pose = isLeft
              ? { lExt: sw, lRot: -rotSw, rExt: -6, rRot: 0.45, tRot: h01 < 0.35 ? -0.35 : 0.32, knee: 0 }
              : { lExt: -6, lRot: -0.45, rExt: sw, rRot: rotSw, tRot: h01 < 0.35 ? 0.35 : -0.32, knee: 0 };
            if(h01 >= 0.35){
              ctx.save(); ctx.translate(sx, sy); ctx.rotate(sRot); ctx.globalCompositeOperation = "lighter";
              ctx.strokeStyle = isLeft ? "#4ade80" : "#c084fc"; ctx.lineWidth = 6 * (1 - h01);
              ctx.beginPath(); ctx.arc(12, 0, 36, isLeft ? -1.1 : -0.2, isLeft ? 0.2 : 1.1); ctx.stroke(); ctx.restore();
            }
          } else {
            const isWind = bt < 3.92, w01 = isWind ? ((bt - 3.35) / 0.57) : Math.min(1, (bt - 3.92) / 0.18);
            cap = isWind ? "100G OVERHEAD CHARGE..." : "B-E-E-E-T-C-H!! 100G SLEDGEHAMMER DUNK!!";
            sx = f.x; sy = f.y + lift - (isWind ? (36 + w01 * 12) : 26); sRot = 1.5708;
            pose = isWind
              ? { lExt: -8 * w01, lRot: -0.95 * w01, rExt: -8 * w01, rRot: 0.95 * w01, tRot: 0, knee: 0 }
              : { lExt: 34 * w01, lRot: 0.26, rExt: 34 * w01, rRot: -0.26, tRot: 0, knee: 0 };
            ctx.save(); ctx.globalCompositeOperation = "lighter";
            ctx.fillStyle = isWind ? "rgba(250,204,21,0.45)" : "rgba(192,132,252,0.65)";
            ctx.beginPath(); ctx.arc(sx, sy + (isWind ? -10 : 24), isWind ? (14 + w01 * 18) : 34, 0, 6.283); ctx.fill(); ctx.restore();
          }
          window._a3BeatPose = pose;
          ctx.save(); ctx.translate(sx, sy); ctx.rotate(sRot); ctx.scale(1.26, 1.26);
          window._drawEchoesAct3(ctx, 0, 0, false, 0, 0); ctx.restore();
          window._a3BeatPose = null;
          ctx.fillStyle = "#fde047"; ctx.font = "900 14px sans-serif"; ctx.textAlign = "center";
          ctx.fillText(cap, cw * 0.5, ch - 18);
        }
      } else if(f.type === "dunk_burst"){
        const p01 = 1 - a, br = f.r * (0.25 + p01 * 0.85);
        ctx.save(); ctx.translate(f.x, f.y);
        new Array(0.45, -0.45).forEach((tl, ti) => {
          ctx.save(); ctx.rotate(tl); ctx.strokeStyle = ti === 0 ? "#4ade80" : "#c084fc"; ctx.lineWidth = 5 * a;
          ctx.beginPath(); ctx.ellipse(0, 0, br * 1.15, br * 0.36, 0, 0, 6.283); ctx.stroke(); ctx.restore();
        });
        ctx.globalCompositeOperation = "lighter";
        new Array(new Array(br * 0.9, "#7e22ce"), new Array(br * 0.62, "#4ade80"), new Array(br * 0.34, "#ffffff")).forEach((ly, li) => {
          ctx.fillStyle = ly[1]; ctx.beginPath();
          for(let pt = 0; pt < 20; pt++){
            const sa = pt * 0.31416 + li * 0.2, jg = pt % 2 === 0 ? 1.08 : 0.45;
            if(pt === 0) ctx.moveTo(Math.cos(sa) * ly[0] * jg, Math.sin(sa) * ly[0] * jg);
            else ctx.lineTo(Math.cos(sa) * ly[0] * jg, Math.sin(sa) * ly[0] * jg);
          }
          ctx.closePath(); ctx.fill();
        });
        ctx.restore();
      } else if(f.type === "meteor_slam"){
        const p01 = 1 - a; ctx.save(); ctx.translate(f.x, f.y);
        if(!f.hit){
          ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2.5; ctx.setLineDash(new Array(6, 4));
          ctx.beginPath(); ctx.arc(0, 0, f.r * (1 - p01 * 0.5), 0, 6.283); ctx.stroke(); ctx.setLineDash(new Array());
          const dropY = -240 * (1 - Math.min(1, p01 / 0.48));
          ctx.globalCompositeOperation = "lighter";
          ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, dropY - 70); ctx.lineTo(0, dropY); ctx.stroke();
          ctx.globalCompositeOperation = "source-over";
          if(typeof window._drawEchoesAct3 === "function"){
            ctx.save(); ctx.translate(0, dropY); ctx.rotate(1.5708); ctx.scale(1.22, 1.22);
            window._drawEchoesAct3(ctx, 0, 0, false, 1.0, _nowK * 0.03); ctx.restore();
          }
        }
        ctx.restore();
      }
      if(f.type === "act3_overdrive" && f.bx2 && typeof window._drawEchoesAct3 === "function"){
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(f.bx1, f.by1); ctx.lineTo(f.bx2, f.by2); ctx.stroke();
        ctx.restore();
        ctx.save(); ctx.translate(f.bx2, f.by2 - 14); ctx.rotate(Math.atan2(f.by2 - f.by1, f.bx2 - f.bx1)); ctx.scale(1.15, 1.15);
        window._drawEchoesAct3(ctx, 0, 0, true, 1.0, _nowK * 0.06); ctx.restore();
      }
      ctx.restore();
    });
        kFreeze.forEach(fz => {
      if(!fz.en || fz.en.hp <= 0) return;
      const g = fz.gLvl || 20, is100 = g >= 100, is50 = g >= 50;
      const pCol = is100 ? "#c084fc" : (is50 ? "#2dd4bf" : "#4ade80");
      const sCol = is100 ? "#fde047" : (is50 ? "#4ade80" : "#86efac");
      const cr = is100 ? 64 : (is50 ? 52 : 42);
      ctx.save(); ctx.translate(fz.en.x, fz.en.y);
      const wg = ctx.createRadialGradient(0, 0, 4, 0, 0, cr);
      wg.addColorStop(0, "rgba(2,6,23,0.90)");
      wg.addColorStop(0.48, is100 ? "rgba(88,28,135,0.68)" : "rgba(6,78,59,0.52)");
      wg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = wg; ctx.beginPath(); ctx.ellipse(0, 6, cr, cr * 0.62, 0, 0, 6.283); ctx.fill();
      for(let sl = 0; sl < 8; sl++){
        const sa1 = sl * 0.7854, sa2 = sa1 + 0.58;
        ctx.fillStyle = "#0f172a"; ctx.strokeStyle = sl % 2 === 0 ? pCol : sCol; ctx.lineWidth = is100 ? 2.2 : 1.5;
        ctx.beginPath();
        ctx.moveTo(Math.cos(sa1) * cr * 0.74, Math.sin(sa1) * cr * 0.46 + 6);
        ctx.lineTo(Math.cos(sa1) * cr * 1.02, Math.sin(sa1) * cr * 0.64 + 6);
        ctx.lineTo(Math.cos(sa2) * cr * 1.02, Math.sin(sa2) * cr * 0.64 + 6);
        ctx.lineTo(Math.cos(sa2) * cr * 0.74, Math.sin(sa2) * cr * 0.46 + 6);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      const rings = is100 ? 5 : (is50 ? 4 : 3);
      for(let r = 0; r < rings; r++){
        const ph = (_nowK * (is100 ? 0.0045 : 0.0026) + r / rings) % 1;
        const ry = -44 + ph * 54, rx = cr * (0.46 + ph * 0.48);
        ctx.strokeStyle = r % 2 === 0 ? pCol : sCol;
        ctx.lineWidth = (is100 ? 3.6 : 2.2) * (1 - ph * 0.45);
        ctx.beginPath(); ctx.ellipse(0, ry, rx, rx * 0.34, 0, 0, 6.283); ctx.stroke();
      }
      for(let b = -4; b <= 4; b++){
        const bx = b * (cr * 0.19), bo = (_nowK * (is100 ? 0.34 : 0.16) + Math.abs(b) * 9) % 30;
        ctx.strokeStyle = b % 2 === 0 ? sCol : pCol; ctx.lineWidth = is100 ? 2.8 : 1.8;
        ctx.beginPath(); ctx.moveTo(bx, -52 + bo); ctx.lineTo(bx, bo - 4); ctx.stroke();
      }
      ctx.restore();
      const lbl = is100 ? "ズズズ!! 100G CRUSH" : (g + "G WEIGHT");
      ctx.font = "900 11px sans-serif"; const tw = ctx.measureText(lbl).width + 16;
      ctx.fillStyle = "rgba(9,13,22,0.88)"; ctx.strokeStyle = sCol; ctx.lineWidth = is100 ? 2.2 : 1.4;
      ctx.beginPath(); ctx.roundRect(-tw * 0.5, cr * 0.62 + 8, tw, 19, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = sCol; ctx.textAlign = "center"; ctx.fillText(lbl, 0, cr * 0.62 + 21);
      ctx.restore();
    });
    if(kGuardT > 0 && p){
      ctx.save(); ctx.translate(p.x, p.y); ctx.globalCompositeOperation = "lighter";
      const gg = ctx.createRadialGradient(0, 0, 32, 0, 0, 84);
      gg.addColorStop(0, "rgba(0,0,0,0)"); gg.addColorStop(0.75, "rgba(74,222,128,0.22)"); gg.addColorStop(1, "rgba(192,132,252,0.48)");
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 0, 84, 0, 6.283); ctx.fill();
      new Array(1, -1).forEach((dir, di) => {
        ctx.strokeStyle = di === 0 ? "#4ade80" : "#c084fc"; ctx.lineWidth = 2.8;
        ctx.beginPath();
        for(let h = 0; h < 6; h++){
          const ha = h * 1.0472 + _nowK * 0.004 * dir, hr = di === 0 ? 80 : 68;
          if(h === 0) ctx.moveTo(Math.cos(ha) * hr, Math.sin(ha) * hr);
          else ctx.lineTo(Math.cos(ha) * hr, Math.sin(ha) * hr);
        }
        ctx.closePath(); ctx.stroke();
      });
      ctx.restore();
    }
        ctx.restore();
  };
})();





































































