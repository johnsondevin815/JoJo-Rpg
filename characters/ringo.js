(function(){
  window.isRingoUnlocked = function(){
    try {
      const raw = localStorage.getItem("jojo_stand_arrow_shop_v1");
      if(raw){ const d = JSON.parse(raw); if(d && d.shop && d.shop.fighters && d.shop.fighters.ringo) return true; }
      for(let i = 0; i < localStorage.length; i++){
        const v = localStorage.getItem(localStorage.key(i));
        if(v && v.includes('"ringo":true')) return true;
      }
    } catch(e){}
    return false;
  };
  let rAmmo = 6, rReloadT = 0, rFanT = 0, rFanTick = 0, rFanShots = 0, rMuzzleT = 0;
  let rQuickDraw = null, rCounterT = 0, rWatchT = 0, rRewindT = 0, rAimUltT = 0, rCut = null;
  let rBullets = new Array(), rShells = new Array(), rFx = new Array();
  let rHist = new Array(), rHistTick = 0;
  let rImpact = null, rShovelWin = 0, rShovelT = 0, rShovelAng = 0, rShovelHit = false, rShvSwingT = 0, rShvStep = 0, rShvSwingAng = 0, rShvSwingHit = false;
  let rChokeWin = 0, rChoke = null, rClones = new Array(), rFatalCd = 0, rFatalWave = -1;

  function getRingoUp(){
    const s = (typeof state !== "undefined" && state.stats) ? state.stats : (window._rUpg || {});
    return {
      z: s.ringoZRank || 0, x: s.ringoXRank || 0,
      c: s.ringoCRank || 0, v: s.ringoVRank || 0,
      brawl: !!s.ringoBrawl, watch: !!s.ringoWatch
    };
  }

  function playRingoSFX(kind){
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if(!AC) return;
      const ac = window._ringoAC || (window._ringoAC = new AC());
      if(ac.state === "suspended") ac.resume();
      const t = ac.currentTime, g = ac.createGain(); g.connect(ac.destination);
      if(kind === "shot" || kind === "heavy"){
        const len = Math.floor(ac.sampleRate * 0.14);
        const buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
        const dec = ac.sampleRate * (kind === "heavy" ? 0.045 : 0.025);
        for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / dec);
        const ns = ac.createBufferSource(); ns.buffer = buf;
        g.gain.setValueAtTime(kind === "heavy" ? 0.34 : 0.24, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        ns.connect(g); ns.start(t);
      } else if(kind === "shovel"){
        new Array(740, 1180, 1790).forEach((fr, idx) => {
          const o = ac.createOscillator(), gk = ac.createGain(); o.type = idx === 0 ? "triangle" : "sine";
          o.frequency.setValueAtTime(fr, t); o.frequency.exponentialRampToValueAtTime(fr * 0.65, t + 0.26);
          gk.gain.setValueAtTime(0.14 / (idx + 1), t); gk.gain.exponentialRampToValueAtTime(0.001, t + 0.27);
          o.connect(gk); gk.connect(ac.destination); o.start(t); o.stop(t + 0.28);
        });
      } else if(kind === "ricochet"){
        const o = ac.createOscillator(); o.type = "triangle";
        o.frequency.setValueAtTime(1650, t); o.frequency.exponentialRampToValueAtTime(420, t + 0.18);
        g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        o.connect(g); o.start(t); o.stop(t + 0.19);
      } else if(kind === "reload"){
        for(let k = 0; k < 3; k++){
          const o = ac.createOscillator(), gk = ac.createGain();
          o.type = "square"; o.frequency.setValueAtTime(620 + k * 140, t + k * 0.055);
          gk.gain.setValueAtTime(0.08, t + k * 0.055); gk.gain.exponentialRampToValueAtTime(0.001, t + k * 0.055 + 0.04);
          o.connect(gk); gk.connect(ac.destination); o.start(t + k * 0.055); o.stop(t + k * 0.055 + 0.045);
        }
      } else if(kind === "watch"){
        const o = ac.createOscillator(); o.type = "sawtooth";
        o.frequency.setValueAtTime(880, t); o.frequency.exponentialRampToValueAtTime(190, t + 0.42);
        g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.44);
        o.connect(g); o.start(t); o.stop(t + 0.45);
      }
    } catch(e){}
  }

  window.tryRingoFatalRewind = function(p){
    const up = getRingoUp(), wv = (typeof state !== "undefined" && state.wave) ? state.wave : 1;
    if(!up.watch || (rFatalCd > 0 && rFatalWave === wv)) return false;
    rFatalCd = 40; rFatalWave = wv; playRingoSFX("watch");
    const old = rHist.length ? rHist[0] : null;
    p.hp = Math.max(Math.round(p.maxHp * 0.65), old ? Math.round(old.hp) : 1);
    p.invuln = 1.6; rAmmo = 6; rReloadT = 0; rRewindT = 0.48; state.shake = 24;
    if(state.projectiles) state.projectiles.length = 0;
    if(p.cds) new Array("Z", "X", "C").forEach(k => { p.cds[k] = 0; });
    rClones.push({ x: p.x, y: p.y, ang: p.angle || 0, shots: 6 + up.z, tick: 0.08, life: 6.0 + up.v * 2.0 });
    rFx.push({ type: "paradox", x: p.x, y: p.y, r: 190, dmg: 85, hit: false, life: 0.35, maxLife: 0.35 });
    if(typeof addFloater === "function") addFloater(p.x, p.y - 52, "MANDOM: CHEATED DEATH!!", "#e879f9");
    return true;
  };
    window.drawRingoCharModel = function(ctx, standExtend, barraging, pulse){
  const _rOrigSave = true;
    const now = performance.now(), p = (typeof state !== "undefined") ? state.player : null;
    const isP = !!(p && typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "ringo");
    const mv = (isP && Math.hypot(p.vx || 0, p.vy || 0) > 20) ? Math.sin(now * 0.018) * 7.5 : 1.2;
    ctx.save();
    new Array(-1, 1).forEach(sd => {
      const lx = sd * mv;
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-4 + lx, sd * 9.5 - 4.2, 14, 8.4, 3.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#5c3a21"; ctx.strokeStyle = "#271509"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(8 + lx, sd * 9.5 - 3.6); ctx.lineTo(16 + lx, sd * 9.5);
      ctx.lineTo(8 + lx, sd * 9.5 + 3.6); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.roundRect(-3, 14.5, 10, 6.5, 2); ctx.fill(); ctx.stroke();
    const clickP = isP && (rWatchT > 0 || rRewindT > 0);
    const holstP = isP && (rCounterT > 0);
    const qdFire = isP && rQuickDraw && rQuickDraw.t >= 0.28;
    const shvP = isP && (rShovelT > 0 || rShvSwingT > 0), chkP = isP && !!rChoke;
    let swAng = 0;
    if(rShovelT > 0) swAng = -1.45 + (1 - rShovelT / 0.36) * 2.95;
    else if(rShvSwingT > 0){
      const sp0 = 1 - (rShvSwingT / 0.24);
      swAng = rShvStep === 1 ? (-1.3 + sp0 * 2.6) : (rShvStep === 2 ? (1.3 - sp0 * 2.6) : (-0.25 + sp0 * 0.35));
    }
    if(shvP){
      ctx.save(); ctx.translate(-6, 22); ctx.rotate(now * 0.02);
      ctx.fillStyle = "#475569"; ctx.fillRect(-5, -2, 12, 4);
      ctx.fillStyle = "#7c2d12"; ctx.fillRect(-8, -1, 4, 4);
      ctx.restore();
      ctx.rotate(swAng * 0.42);
    }
    if(holstP){
      ctx.save(); ctx.rotate(-now * 0.002);
      ctx.strokeStyle = "rgba(232,121,249,0.55)"; ctx.lineWidth = 1.8;
      ctx.setLineDash(new Array(8, 5)); ctx.beginPath(); ctx.arc(0, 0, 38, 0, 6.283); ctx.stroke();
      ctx.setLineDash(new Array()); ctx.restore();
      ctx.rotate(-0.34);
    }
    const drawDelt = (sy) => {
      const dg = ctx.createRadialGradient(0, sy - 1, 1, -1, sy, 6.8);
      dg.addColorStop(0, "#f5caa2"); dg.addColorStop(0.65, "#e5ae81"); dg.addColorStop(1, "#b8794b");
      ctx.fillStyle = dg; ctx.strokeStyle = "#5c2d0c"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(-1, sy, 6.4, 5.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    };
    if(shvP){
      ctx.save(); ctx.rotate(swAng * 0.65);
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.roundRect(-21, -5.5, 8, 11, 2.5); ctx.stroke();
      ctx.fillStyle = "#92400e"; ctx.fillRect(-20.5, -3.5, 2.6, 7);
      const wg = ctx.createLinearGradient(-13, -3, -13, 3);
      wg.addColorStop(0, "#78350f"); wg.addColorStop(0.5, "#b45309"); wg.addColorStop(1, "#451a03");
      ctx.fillStyle = wg; ctx.strokeStyle = "#271509"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-13, -3.1, 46, 6.2, 2.2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#d97706"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-7, -1.2); ctx.lineTo(29, -1.2); ctx.stroke();
      ctx.fillStyle = "#64748b"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.3;
      ctx.fillRect(26, -3.7, 9, 7.4); ctx.strokeRect(26, -3.7, 9, 7.4);
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath(); ctx.arc(28.5, 0, 1.1, 0, 6.283); ctx.arc(32.5, 0, 1.1, 0, 6.283); ctx.fill();
      const sg = ctx.createLinearGradient(34, -12, 62, 12);
      sg.addColorStop(0, "#1e293b"); sg.addColorStop(0.45, "#94a3b8");
      sg.addColorStop(0.8, "#f8fafc"); sg.addColorStop(1, "#cbd5e1");
      ctx.fillStyle = sg; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(34, -11.5); ctx.lineTo(49, -12.5); ctx.quadraticCurveTo(64, 0, 49, 12.5);
      ctx.lineTo(34, 11.5); ctx.lineTo(32, 6); ctx.lineTo(32, -6); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#334155";
      ctx.fillRect(34, -11.2, 4, 4.2); ctx.fillRect(34, 7.0, 4, 4.2);
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(35, 0); ctx.lineTo(52, 0); ctx.stroke();
      ctx.fillStyle = "rgba(120,53,15,0.45)";
      ctx.beginPath(); ctx.ellipse(47, 4.5, 4.5, 2.4, 0.3, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.moveTo(49, -10.5); ctx.quadraticCurveTo(61, 0, 49, 10.5); ctx.stroke();
      new Array(new Array(-16, 10, -0.52), new Array(16, 23, 0.56)).forEach(ar => {
        ctx.save(); ctx.translate(0, ar[0]); ctx.rotate(ar[2]);
        ctx.fillStyle = "#e5ae81"; ctx.strokeStyle = "#5c2d0c"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(0, -4, ar[1], 8, 3.5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#696492"; ctx.beginPath(); ctx.roundRect(ar[1] - 6, -4.4, 7.5, 8.8, 2.5); ctx.fill(); ctx.stroke();
        ctx.restore();
      });
      ctx.restore();
    } else if(clickP){
      new Array(-1, 1).forEach(sd => {
        ctx.save(); ctx.translate(1, sd * 18.2); ctx.rotate(sd < 0 ? 0.48 : -0.72);
        ctx.fillStyle = "#e5ae81"; ctx.strokeStyle = "#5c2d0c"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(0, -4, 16, 8, 3.5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#696492"; ctx.beginPath(); ctx.roundRect(10.5, -4.1, 5.5, 8.2, 2); ctx.fill(); ctx.stroke();
        if(sd < 0){ ctx.fillStyle = "#e2e8f0"; ctx.fillRect(8, -4.4, 2.4, 8.8); }
        ctx.restore();
      });
    } else if(chkP){
      ctx.save(); ctx.translate(2, -16); ctx.rotate(0.42);
      ctx.fillStyle = "#e5ae81"; ctx.strokeStyle = "#5c2d0c"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(0, -4.2, 26, 8.4, 3.6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#696492"; ctx.beginPath(); ctx.roundRect(19, -5.4, 9, 10.8, 3); ctx.fill(); ctx.stroke();
      ctx.restore();
      const rk = rChoke.fired ? -5.5 : 0;
      ctx.save(); ctx.translate(rk, 17.5); ctx.rotate(-0.34);
      ctx.fillStyle = "#e5ae81"; ctx.strokeStyle = "#5c2d0c"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(0, -4.2, 19.5, 8.4, 3.6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#696492"; ctx.beginPath(); ctx.roundRect(12.5, -4.3, 6, 8.6, 2.2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7c2d12"; ctx.strokeStyle = "#271509"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(16, 0.5, 5.5, 4.5, 1.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#475569"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(18.5, -2.8, 7.5, 5.8, 1.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#334155"; ctx.fillRect(25.5, -2.0, 12.5, 3.6); ctx.strokeRect(25.5, -2.0, 12.5, 3.6);
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(26, -1.5, 11, 1.1);
      if(rChoke.fired){
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.moveTo(39, 0); ctx.lineTo(58, -9); ctx.lineTo(49, 0); ctx.lineTo(58, 9); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    } else if(holstP){
      ctx.save(); ctx.translate(1, -17.5); ctx.rotate(0.92);
      ctx.fillStyle = "#e5ae81"; ctx.strokeStyle = "#5c2d0c"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(0, -3.9, 15.5, 7.8, 3.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#696492"; ctx.beginPath(); ctx.roundRect(10.5, -4, 5, 8, 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      ctx.save(); ctx.translate(-2, 17.8); ctx.rotate(0.55);
      ctx.fillStyle = "#e5ae81"; ctx.strokeStyle = "#5c2d0c"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(0, -4, 12.5, 8, 3.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#696492"; ctx.beginPath(); ctx.roundRect(7.5, -4.2, 5.5, 8.4, 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else {
      ctx.save(); ctx.translate(0, -18.5); ctx.rotate((barraging || rFanT > 0) ? 0.45 : 0.14);
      ctx.fillStyle = "#e5ae81"; ctx.strokeStyle = "#5c2d0c"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(0, -4.1, 16, 8.2, 3.6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e2e8f0"; ctx.fillRect(8.2, -4.5, 2.6, 9);
      ctx.fillStyle = "#696492"; ctx.beginPath(); ctx.roundRect(11, -4.2, 5.5, 8.4, 2.2); ctx.fill(); ctx.stroke();
      ctx.restore();
      const kick = (isP && (rMuzzleT > 0 || rFanT > 0 || qdFire)) ? -4 * Math.abs(Math.sin(now * 0.05)) : 0;
      ctx.save(); ctx.translate(kick, 18.5); ctx.rotate(qdFire ? 0.28 : -0.10);
      ctx.fillStyle = "#e5ae81"; ctx.strokeStyle = "#5c2d0c"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(0, -4.2, 19.5, 8.4, 3.6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#696492"; ctx.beginPath(); ctx.roundRect(12.5, -4.3, 6, 8.6, 2.2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7c2d12"; ctx.strokeStyle = "#271509"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(16, 0.5, 5.5, 4.5, 1.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#475569"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(18.5, -2.8, 7.5, 5.8, 1.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#334155"; ctx.fillRect(25.5, -2.0, 12.5, 3.6); ctx.strokeRect(25.5, -2.0, 12.5, 3.6);
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(26, -1.5, 11, 1.1);
      if(isP && (rMuzzleT > 0 || qdFire)){
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.moveTo(39, 0); ctx.lineTo(54, -7); ctx.lineTo(47, 0); ctx.lineTo(54, 7); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
        drawDelt(-17.4); drawDelt(17.4);
    new Array(-9.5, -5.5, -1.5, 2.5, 6.5, 10.5).forEach((sy, idx) => {
      const wv = Math.sin(now * 0.005 + idx * 0.95) * 3.2;
      const cx1 = -25 - (idx % 2) * 4, cy1 = 15 - idx * 2.4 + wv, cx2 = -22, cy2 = sy + wv * 0.6;
      ctx.strokeStyle = "#701a75"; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(-13, 15.5); ctx.bezierCurveTo(cx1, cy1, cx2, cy2, -9.2, sy); ctx.stroke();
      ctx.strokeStyle = "#d946ef"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-13, 15.5); ctx.bezierCurveTo(cx1, cy1, cx2, cy2, -9.2, sy); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(-11.2, sy + (cy2 - sy) * 0.16, 2.3, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    const tg = ctx.createLinearGradient(-10.5, 0, 9.5, 0);
    tg.addColorStop(0, "#cbd5e1"); tg.addColorStop(0.55, "#f1f5f9"); tg.addColorStop(1, "#ffffff");
    ctx.fillStyle = tg; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-10.5, -14.8, 19, 29.6, 7.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#b45309"; ctx.fillRect(-3.5, -14.2, 3.6, 28.4);
    ctx.fillStyle = "#1e1b4b"; ctx.strokeStyle = "#e899dc"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(5.2, 0, 2.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d99b6c";
    ctx.beginPath(); ctx.moveTo(8.2, -4.8); ctx.lineTo(-0.5, 0); ctx.lineTo(8.2, 4.8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(3, -11); ctx.quadraticCurveTo(-12.2, -13, -13.2, 0);
    ctx.quadraticCurveTo(-12.2, 13, 3, 11); ctx.quadraticCurveTo(-7.2, 9, -8.2, 0);
    ctx.quadraticCurveTo(-7.2, -9, 3, -11); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#9d7177"; ctx.strokeStyle = "#3b1d22"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(-12.5, 17, 7.2, 11.5, 0.22, 0, 6.283); ctx.fill(); ctx.stroke();
    const hg = ctx.createRadialGradient(-13, 17.5, 1.5, -15, 19, 9.5);
    hg.addColorStop(0, "#fbcfe8"); hg.addColorStop(0.5, "#c026d3"); hg.addColorStop(1, "#581c87");
    ctx.fillStyle = hg; ctx.strokeStyle = "#4a044e"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(-15, 19, 7.4, 9.2, -0.25, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.ellipse(-15, 19, 7.4, 9.2, -0.25, 0, 6.283); ctx.clip();
    ctx.strokeStyle = "#f5d0fe"; ctx.lineWidth = 1.1;
    for(let k = -12; k <= 12; k += 4.5){
      ctx.beginPath(); ctx.moveTo(-24, 19 + k - 6); ctx.lineTo(-6, 19 + k + 6);
      ctx.moveTo(-24, 19 + k + 6); ctx.lineTo(-6, 19 + k - 6); ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = "#eab68c"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(5.8, 0, 8.3, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(11.0, 0, 3.3, -1.05, 1.05); ctx.stroke();
    ctx.fillStyle = "#64748b"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(2.4, 0, 9.3, 0.85, 5.43); ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array(-4.2, -1.8, 0, 1.8, 4.2).forEach(by => {
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(4, by - 2.6); ctx.quadraticCurveTo(-4, by * 1.3, -12.5, by * 1.6);
      ctx.quadraticCurveTo(-4, by * 1.3 + 1.2, 4, by + 2.6); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(3.8, 0, 7.5, 0.98, 5.30); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  };
  function fireRingoBullet(p, ang, spd, dmg, bounces, pierce, isCrit, bleed){
    const gx = p.x + Math.cos(ang) * 28 - Math.sin(ang) * 14;
    const gy = p.y + Math.sin(ang) * 28 + Math.cos(ang) * 14;
    rMuzzleT = 0.12; rFx.push({ type: "cone", x: gx, y: gy, ang: ang, big: !!isCrit, life: 0.20, maxLife: 0.20 });
    rBullets.push({
      x: gx, y: gy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
      spd: spd, ang: ang, dmg: dmg, bounces: bounces || 0, pierce: pierce || 1,
      isCrit: !!isCrit, bleed: !!bleed, hits: new Array(), trail: new Array(), life: 1.9
    });
    rShells.push({
      x: gx, y: gy, vx: Math.cos(ang + 1.7) * 95,
      vy: Math.sin(ang + 1.7) * 95 - 30, life: 0.45
    });
  }

  function lockUltTarget(p){
    const hasM = (typeof mouse !== "undefined" && mouse.wx !== undefined);
    const mx = hasM ? mouse.wx : (p.x + Math.cos(p.angle || 0) * 240);
    const my = hasM ? mouse.wy : (p.y + Math.sin(p.angle || 0) * 240);
    let best = null, bestD = 99999;
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.hp <= 0) return;
      const d = Math.hypot(en.x - mx, en.y - my);
      if(d < bestD){ bestD = d; best = en; }
    });
    if(!best) return false;
    rAimUltT = 0; p.ult = 0; p.invuln = 6.6; rAmmo = 6; rReloadT = 0;
    playRingoSFX("watch");
    rCut = {
      target: best, t: 0, dur: 6.0, sfx1: false, sfxRw: false, sfx2: false,
      doneDmg: false, ox: p.x, oy: p.y
    };
    return true;
  }

  window.onRingoM1Swing = function(p){
    if(rChoke && (performance.now() - (rChoke.startMs || 0)) > 750) rChoke = null; if(rChoke) return true; if(rCut || rRewindT > 0 || rFanT > 0) return true;
    if(rAimUltT > 0){ lockUltTarget(p); return true; }
    if(getRingoUp().brawl && (rReloadT > 0 || rAmmo <= 0)){
      if(rShvSwingT > 0.07) return true;
      rShvStep = (rShvStep % 3) + 1; rShvSwingT = 0.24;
      rShvSwingAng = p.angle || 0; rShvSwingHit = false;
      rReloadT = Math.max(rReloadT, 0.48);
      p.kbVx = Math.cos(rShvSwingAng) * 210; p.kbVy = Math.sin(rShvSwingAng) * 210;
      playRingoSFX(rShvStep === 3 ? "shovel" : "ricochet");
      return true;
    }
    if(rReloadT > 0) return true;
    if(rAmmo <= 0){ rReloadT = 1.35; playRingoSFX("reload"); return true; }
    rAmmo--;
    const sixth = (rAmmo === 0);
    const raw = (typeof selectedChar !== "undefined" && selectedChar.baseDmg) ? selectedChar.baseDmg : 17;
    const baseD = (typeof calcDamage === "function") ? calcDamage(raw * (sixth ? 1.75 : 1.05), false).dmg : 22;
    playRingoSFX(sixth ? "heavy" : "shot");
    state.shake = Math.max(state.shake || 0, sixth ? 10 : 4);
    fireRingoBullet(p, p.angle || 0, sixth ? 1060 : 920, baseD, 0, sixth ? 2 : 1, sixth, false);
    if(rAmmo <= 0){ rReloadT = 1.35; setTimeout(() => playRingoSFX("reload"), 85); }
    return true;
  };
  window.handleRingoSkill = function(key, sk, p, ang){
    if(rChoke && (performance.now() - (rChoke.startMs || 0)) > 750) rChoke = null; if(rChoke) return true; if(rCut || rRewindT > 0) return true;
    const up = getRingoUp();
    const infCd = !!((state.isBossArena && state.testInfCd) || state.debugInfCd);
    if(key === "R"){
      if(!infCd && (p.ult || 0) < 100 && rAimUltT <= 0) return true;
      if(rAimUltT > 0){ lockUltTarget(p); return true; }
      const foes = (state.enemies || new Array()).filter(e => e && e.hp > 0);
      if(!foes.length) return true;
      if(foes.length === 1){ lockUltTarget(p); return true; }
      rAimUltT = 3.8; playRingoSFX("reload");
      if(typeof addFloater === "function"){
        addFloater(p.x, p.y - 46, "DEADEYE: CLICK OR PRESS [R] ON TARGET!", "#fde047");
      }
      return true;
    }
    if(up.brawl && key === "X" && rShovelWin > 0 && rShovelT <= 0){
      rShovelWin = 0; if(!infCd && p.cds) p.cds.X = p._rXCd || 5.0; rShovelT = 0.36; rShovelAng = p.angle || 0; rShovelHit = false, rShvSwingT = 0, rShvStep = 0, rShvSwingAng = 0, rShvSwingHit = false;
      p.invuln = Math.max(p.invuln || 0, 0.34);
      p.kbVx = Math.cos(rShovelAng) * 360; p.kbVy = Math.sin(rShovelAng) * 360;
      playRingoSFX("shovel"); state.shake = 15;
      return true;
    }
    if(key === "C" && (rCounterT > 0 || (up.brawl && rChokeWin > 0))){
      rCounterT = 0; rChokeWin = 0;
      if(!infCd && p.cds) p.cds.C = p._rCCd || 7.0;
      if(up.brawl){
        let tgt = null, bd = 210;
        (state.enemies || new Array()).forEach(e => {
          if(e && e.hp > 0){ const d = Math.hypot(e.x - p.x, e.y - p.y); if(d < bd){ bd = d; tgt = e; } }
        });
        const ca = tgt ? Math.atan2(tgt.y - p.y, tgt.x - p.x) : (p.angle || 0);
        p.angle = ca; p.invuln = 0.85;
        if(tgt){ p.x = tgt.x - Math.cos(ca) * 34; p.y = tgt.y - Math.sin(ca) * 34; }
        const dC = Math.round(((typeof getSkillDamage === "function") ? getSkillDamage("C") : 48) * (2.65 + up.c * 0.4));
        rChoke = { tgt: tgt, ang: ca, dmg: dC, t: 0, dur: 0.68, fired: false, startMs: performance.now() };
        playRingoSFX("shovel"); state.shake = 14;
        if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "ORCHARD CHOKE!!", "#f43f5e");
        return true;
      }
      playRingoSFX("heavy"); state.shake = 12;
      const dC = (typeof getSkillDamage === "function") ? getSkillDamage("C") : 46;
      fireRingoBullet(p, p.angle || 0, 1140, Math.round(dC * 1.55), up.x, 2, true, false);
      p.kbVx = -Math.cos(p.angle || 0) * 330; p.kbVy = -Math.sin(p.angle || 0) * 330;
      return true;
    }
    if(!infCd){
      const cost = sk ? sk.stam : 24;
      if((p.cds && p.cds[key] > 0) || (p.stam || 0) < cost) return true;
      p.stam -= cost;
      const wMult = (key === "V" && up.watch) ? 0.75 : 1;
      if(p.cds) p.cds[key] = (sk ? sk.cd : 6) * ((state.stats && state.stats.cdMult) || 1) * wMult;
    }
    if(key === "Z"){
      if(rReloadT > 0 || rAmmo <= 0){
        if(!infCd){ p.stam = Math.min(p.maxStam, p.stam + (sk ? sk.stam : 26)); if(p.cds) p.cds.Z = 0; }
        if(rReloadT <= 0){ rReloadT = 1.35; playRingoSFX("reload"); }
        return true;
      }
      const shots = rAmmo + up.z;
      rFanShots = shots; rFanT = shots * 0.095 + 0.06; rFanTick = 0;
      return true;
    }
    if(key === "X"){
      playRingoSFX("heavy"); state.shake = 10;
      if(up.brawl){ rShovelWin = 3.5; p._rXCd = (p.cds && p.cds.X) || 5.0; if(!infCd && p.cds) p.cds.X = 0.12; if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "[X] SHOVEL BASH READY!", "#fde047"); }
      const dX = (typeof getSkillDamage === "function") ? getSkillDamage("X") : 52;
      rFx.push({ type: "sight", x: p.x, y: p.y, ang: p.angle || 0, life: 0.24, maxLife: 0.24 });
      fireRingoBullet(p, p.angle || 0, 1180, dX, 2 + up.x * 2, 1, true, false);
      return true;
    }
    if(key === "C"){
      rCounterT = 2.15 + up.c * 0.25; playRingoSFX("reload");
      if(up.brawl) rChokeWin = 3.5;
      p._rCCd = (sk ? sk.cd : 7.2) * ((state.stats && state.stats.cdMult) || 1);
      if(!infCd && p.cds) p.cds.C = 0.16;
      if(typeof addFloater === "function") addFloater(p.x, p.y - 42, up.brawl ? "STANCE / [C] CHOKE!" : "QUICK-DRAW STANCE!", "#e879f9");
      return true;
    }
    if(key === "V"){
      playRingoSFX("watch"); rWatchT = 0.24; p.invuln = Math.max(p.invuln || 0, 0.95);
      if(up.watch){
        rClones.push({ x: p.x, y: p.y, ang: p.angle || 0, shots: 6 + up.z, tick: 0.08, life: 6.0 + up.v * 2.0 });
        rFx.push({ type: "paradox", x: p.x, y: p.y, r: 165, dmg: 75, hit: false, life: 0.35, maxLife: 0.35 });
      } else if(up.v > 0){
        const pDmg = Math.round(((typeof getSkillDamage === "function") ? getSkillDamage("V") : 48) * (0.9 + up.v * 0.35));
        rFx.push({ type: "paradox", x: p.x, y: p.y, r: 130 + up.v * 22, dmg: pDmg, hit: false, life: 0.5, maxLife: 0.5 });
      }
      if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "MANDOM... 6 SECONDS BACK!", "#e879f9");
      return true;
    }
        return false;
  };
  window.stepRingo = function(dt){ const now = performance.now(), up = getRingoUp(), _as = (typeof getPlayerAtkSpd === "function") ? getPlayerAtkSpd() : 1;
    if(rImpact){
      rImpact.t += dt;
      if(rImpact.t >= rImpact.dur) rImpact = null;
      else if(rImpact.t < 0.055) return;
    }
    if(rChoke){
      const p0 = (typeof state !== "undefined") ? state.player : null;
      rChoke.t += dt;
      if(p0){ p0.invuln = 0.25; p0.vx = 0; p0.vy = 0; }
      if(rChoke.t >= rChoke.dur || (now - (rChoke.startMs || 0)) >= 750){
        rChoke = null; rCounterT = 0; rChokeWin = 0; rFanT = 0; return;
      }
      const tgt = rChoke.tgt, ca = rChoke.ang;
      if(p0 && tgt && tgt.hp > 0 && !rChoke.fired){
        const sy = rChoke.t < 0.44 ? Math.sin(rChoke.t * 58) * 3.5 : 0;
        tgt.x = p0.x + Math.cos(ca) * 34 - Math.sin(ca) * sy;
        tgt.y = p0.y + Math.sin(ca) * 34 + Math.cos(ca) * sy;
        tgt.stun = Math.max(tgt.stun || 0, 0.3);
      }
      if(rChoke.t >= 0.44 && !rChoke.fired){
        rChoke.fired = true;
        playRingoSFX("heavy"); state.shake = 34; rMuzzleT = 0.22;
        rAmmo = Math.min(6, rAmmo + 3 + up.c); if(rAmmo > 0) rReloadT = 0;
        if(p0){
          const bx = p0.x + Math.cos(ca) * 34, by = p0.y + Math.sin(ca) * 34;
          rImpact = { t: 0, dur: 0.14, x: bx, y: by, ang: ca, label: "BANG!!" };
          fireRingoBullet(p0, ca, 1320, Math.round(rChoke.dmg * 0.65), 1, 3, true, true);
          if(up.c > 0) p0.stam = Math.min(p0.maxStam, p0.stam + 18 + up.c * 6);
          p0.kbVx = -Math.cos(ca) * 320; p0.kbVy = -Math.sin(ca) * 320;
        }
        if(tgt && tgt.hp > 0){
          tgt.bleedTimer = Math.max(tgt.bleedTimer || 0, 4.0);
          tgt.stun = Math.max(tgt.stun || 0, 1.5);
          if(typeof damageEnemy === "function") damageEnemy(tgt, rChoke.dmg, true, 1100, ca);
          tgt.kbVx = Math.cos(ca) * 1100; tgt.kbVy = Math.sin(ca) * 1100;
          tgt.x += Math.cos(ca) * 44; tgt.y += Math.sin(ca) * 44;
          if(p0 && up.v > 0) p0.hp = Math.min(p0.maxHp, p0.hp + rChoke.dmg * 0.12 * up.v);
          if(tgt.hp <= 0 && p0 && p0.cds){
            p0.cds.X = Math.max(0, (p0.cds.X || 0) - 2);
            p0.cds.C = Math.max(0, (p0.cds.C || 0) - 2);
          }
        }
        if(p0){
          const bx = p0.x + Math.cos(ca) * 34, by = p0.y + Math.sin(ca) * 34;
          (state.enemies || new Array()).forEach(e => {
            if(e && e !== tgt && e.hp > 0 && Math.hypot(e.x - bx, e.y - by) <= 185){
              if(typeof damageEnemy === "function") damageEnemy(e, Math.round(rChoke.dmg * 0.45), false, 780, ca);
              e.kbVx = Math.cos(ca) * 780; e.kbVy = Math.sin(ca) * 780;
              e.x += Math.cos(ca) * 26; e.y += Math.sin(ca) * 26;
            }
          });
        }
      }
            return;
    }
    if(typeof state === "undefined" || !state.player) return;
    if(typeof selectedChar === "undefined" || !selectedChar || selectedChar.id !== "ringo"){
      rCut = null; rAimUltT = 0; rBullets.length = 0; rShells.length = 0; return;
    }
    const p = state.player;
    const infCd = !!((state.isBossArena && state.testInfCd) || state.debugInfCd);
    rMuzzleT = Math.max(0, rMuzzleT - dt);
    if(rAimUltT > 0) rAimUltT = Math.max(0, rAimUltT - dt);
    if(rShovelWin > 0){ rShovelWin = Math.max(0, rShovelWin - dt); if(rShovelWin <= 0 && !infCd && p.cds) p.cds.X = p._rXCd || 5.0; }
    if(rChokeWin > 0){ rChokeWin = Math.max(0, rChokeWin - dt); if(rChokeWin <= 0 && rCounterT <= 0 && !infCd && p.cds) p.cds.C = p._rCCd || 7.0; }
    if(rFatalCd > 0) rFatalCd = Math.max(0, rFatalCd - dt);

    for(let ci = rClones.length - 1; ci >= 0; ci--){
      const cl = rClones[ci]; cl.life -= dt; cl.tick -= dt;
      const foe = (state.enemies || new Array()).find(e => e && e.hp > 0);
      if(foe) cl.ang = Math.atan2(foe.y - cl.y, foe.x - cl.x);
      if(cl.tick <= 0 && foe){
        if(cl.shots > 0){
          cl.shots--; cl.tick = cl.shots === 0 ? 1.15 : 0.22;
          playRingoSFX("shot");
          const bm = ((typeof getSkillDamage === "function") ? getSkillDamage("Z") : 18) * (1 + up.z * 0.18);
          rBullets.push({ x: cl.x + Math.cos(cl.ang) * 24, y: cl.y + Math.sin(cl.ang) * 24, vx: Math.cos(cl.ang) * 1050, vy: Math.sin(cl.ang) * 1050, spd: 1050, ang: cl.ang, dmg: Math.round(bm), bounces: up.x, pierce: 1, isCrit: cl.shots === 0, bleed: false, hits: new Array(), trail: new Array(), life: 1.6 });
          if(cl.shots === 0) cl.shots = 6 + up.z;
        }
      }
      if(cl.life <= 0) rClones.splice(ci, 1);
    }

    if(rShovelT > 0){
      rShovelT = Math.max(0, rShovelT - dt * _as);
      const sa = rShovelAng, sx = p.x + Math.cos(sa) * 44, sy = p.y + Math.sin(sa) * 44;
      (state.projectiles || new Array()).forEach(pr => {
        if(pr && !pr.fromPlayer && Math.hypot(pr.x - sx, pr.y - sy) <= 95){
          pr.life = 0;
          rFx.push({ type: "dirt", x: pr.x, y: pr.y, vx: Math.cos(sa) * 240, vy: -90, life: 0.35, maxLife: 0.35 });
        }
      });
      if(!rShovelHit && rShovelT <= 0.24){
        rShovelHit = true;
        const dS = Math.round(((typeof getSkillDamage === "function") ? getSkillDamage("X") : 54) * (1.85 + up.x * 0.22));
        for(let d = 0; d < 7; d++){
          const da = sa + (Math.random() - 0.5) * 1.3, ds = 160 + Math.random() * 190;
          rFx.push({ type: "dirt", x: sx, y: sy, vx: Math.cos(da) * ds, vy: Math.sin(da) * ds, life: 0.42, maxLife: 0.42 });
        }
        let hitAny = false;
        (state.enemies || new Array()).forEach(e => {
          if(e && e.hp > 0 && Math.hypot(e.x - sx, e.y - sy) <= (112 + up.x * 14)){
            hitAny = true; e.stun = Math.max(e.stun || 0, 1.45);
            if(typeof damageEnemy === "function") damageEnemy(e, dS, true, 920, sa); if(up.v > 0) p.hp = Math.min(p.maxHp, p.hp + dS * 0.12 * up.v); e.kbVx = Math.cos(sa) * 920; e.kbVy = Math.sin(sa) * 920; e.x += Math.cos(sa) * 34; e.y += Math.sin(sa) * 34;
            if(e.hp <= 0 && p.cds){ p.cds.X = Math.max(0, (p.cds.X || 0) - 2); p.cds.C = Math.max(0, (p.cds.C || 0) - 2); }
          }
        });
        if(hitAny){
          state.shake = 28;
          rImpact = { t: 0, dur: 0.11, x: sx, y: sy, ang: sa, label: "CLANG!!" };
        }
      }
    }

        const dashing = (p.dashTimer || 0) > 0.01;
    
    p._rWasDash = dashing;

    if(rShvSwingT > 0){
      rShvSwingT = Math.max(0, rShvSwingT - dt * _as);
      const sa = rShvSwingAng, sx = p.x + Math.cos(sa) * 42, sy = p.y + Math.sin(sa) * 42;
      if(!rShvSwingHit && rShvSwingT <= 0.16){
        rShvSwingHit = true;
        const raw = (typeof selectedChar !== "undefined" && selectedChar.baseDmg) ? selectedChar.baseDmg : 18;
        const mult = (rShvStep === 3 ? 1.65 : (rShvStep === 2 ? 1.25 : 1.15)) * (1 + up.z * 0.20);
        const dmg = (typeof calcDamage === "function") ? calcDamage(raw * mult, rShvStep === 3).dmg : 28;
        const kb = rShvStep === 3 ? 580 : 190;
        (state.enemies || new Array()).forEach(e => {
          if(e && e.hp > 0 && Math.hypot(e.x - sx, e.y - sy) <= 96){
            if(rShvStep === 3){ if(up.z > 0) e.bleedTimer = Math.max(e.bleedTimer || 0, 3.0); e.stun = Math.max(e.stun || 0, 0.75); e.kbVx = Math.cos(sa) * kb; e.kbVy = Math.sin(sa) * kb; }
            if(typeof damageEnemy === "function") damageEnemy(e, dmg, rShvStep === 3, kb, sa);
          }
        });
        if(rShvStep === 3){
          state.shake = Math.max(state.shake || 0, 14);
          for(let d = 0; d < 5; d++){
            const da = sa + (Math.random() - 0.5) * 1.2, ds = 140 + Math.random() * 150;
            rFx.push({ type: "dirt", x: sx, y: sy, vx: Math.cos(da) * ds, vy: Math.sin(da) * ds, life: 0.36, maxLife: 0.36 });
          }
        }
      }
      if(rShvSwingT <= 0 && rShvStep >= 3){
        rShvStep = 0; rAmmo = 6; rReloadT = 0; playRingoSFX("reload");
        if(typeof addFloater === "function") addFloater(p.x, p.y - 40, "CHAMBERED!", "#fde047");
      }
    } else if(rReloadT <= 0){ rShvStep = 0; }

    if(rReloadT > 0){ rReloadT = Math.max(0, rReloadT - dt * _as); if(rReloadT <= 0){ rAmmo = 6; rShvStep = 0; } }

    if(rFanT > 0){
      rFanT = Math.max(0, rFanT - dt * _as); rFanTick -= dt * _as;
      if(rFanTick <= 0 && rFanShots > 0){
        rFanShots--; rFanTick = 0.092;
        if(rAmmo > 0) rAmmo--;
        playRingoSFX(rFanShots === 0 ? "heavy" : "shot");
        state.shake = Math.max(state.shake || 0, 5);
        const bm = 1 + Math.min(1.1, (((state.stats && state.stats.barrageDmgMult) || 1) - 1) * 0.7);
        const rawZ = ((typeof getSkillDamage === "function") ? getSkillDamage("Z") : 16) * bm;
        const spread = (Math.random() - 0.5) * Math.max(0.05, 0.17 - up.z * 0.035);
        fireRingoBullet(p, (p.angle || 0) + spread, 1020, Math.round(rawZ), 0, 1, rFanShots === 0, up.z > 0 && rFanShots === 0);
        if(rFanShots <= 0){ rAmmo = 0; rFanT = 0; rReloadT = 1.35; setTimeout(() => playRingoSFX("reload"), 80); }
      } else if(rFanT <= 0 && rAmmo <= 0 && rReloadT <= 0){ rReloadT = 1.35; playRingoSFX("reload"); }
    }

    if(rQuickDraw){
      rQuickDraw.t += dt; p.invuln = 0.2; p.vx = 0; p.vy = 0;
      if(rQuickDraw.t >= rQuickDraw.dur || (now - (rQuickDraw.startMs || 0)) >= 820){
        rQuickDraw = null; return;
      }
      (state.enemies || new Array()).forEach(e => {
        if(e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= 320) e.stun = Math.max(e.stun || 0, 0.12);
      });
      if(rQuickDraw.t >= 0.28 && !rQuickDraw.fired){
        rQuickDraw.fired = true; playRingoSFX("heavy"); state.shake = 24; rMuzzleT = 0.22;
        const q = rQuickDraw, tgt = q.tgt, ca = q.ang; p.angle = ca;
        fireRingoBullet(p, ca, 1380, q.dmg, 1 + up.c, 3, true, true);
        if(tgt && tgt.hp > 0) tgt.stun = Math.max(tgt.stun || 0, 1.45);
        p.kbVx = -Math.cos(ca) * 340; p.kbVy = -Math.sin(ca) * 340;
      }
      return;
    }

    if(rCounterT > 0){
      const rAct = (p.dashTimer || 0) > 0 || (p.barrageTimer || 0) > 0 || (p.windup || 0) > 0 || (rFanT || 0) > 0 || (typeof mouse !== "undefined" && mouse && mouse.down); if(rAct){ rCounterT = 0; } else { rCounterT = Math.max(0, rCounterT - dt); p.vx = 0; p.vy = 0; }
      if(rCounterT <= 0){
        if(rChokeWin <= 0 && !infCd && p.cds) p.cds.C = p._rCCd || 7.0;
        if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "WHIFF...", "#94a3b8");
      }
    }
    window._tryRingoCounter = function(pl, isProj){
      if(typeof selectedChar === "undefined" || !selectedChar || selectedChar.id !== "ringo" || rCounterT <= 0) return false;
      if(isProj && state.projectiles){
        const hpj = state.projectiles.find(pr => pr && !pr.fromPlayer && Math.hypot(pr.x - pl.x, pr.y - pl.y) <= 56);
        if(hpj) hpj.life = 0;
      }
      rCounterT = 0; rChokeWin = 0; rAmmo = 6; rReloadT = 0; pl.invuln = 0.55;
      if(!infCd && pl.cds) pl.cds.C = (pl._rCCd || 7.0) * 0.72;
      if(up.c > 0){
        const stAdd = 20 + up.c * 6; pl.stam = Math.min(pl.maxStam, pl.stam + stAdd);
        if(up.watch && rFatalCd > 0){ const cut = 2.5 * up.c; rFatalCd = Math.max(0, rFatalCd - cut); }
      }
      playRingoSFX("watch"); state.shake = 14;
      let tgt = null, bd = 99999;
      (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const dist = Math.hypot(e.x - pl.x, e.y - pl.y); if(dist < bd){ bd = dist; tgt = e; } } });
      const ca = tgt ? Math.atan2(tgt.y - pl.y, tgt.x - pl.x) : (pl.angle || 0); pl.angle = ca;
      const baseD = (typeof getSkillDamage === "function") ? getSkillDamage("C") : 48;
      const mult = 2.55 + up.c * 0.4;
      rQuickDraw = { tgt:tgt, ang:ca, dmg:Math.round(baseD * mult), t:0, dur:0.76, fired:false, startMs:performance.now() };
      return true;
    };

    if(rWatchT > 0){
      rWatchT = Math.max(0, rWatchT - dt);
      if(rWatchT <= 0){
        const old = rHist.length ? rHist[0] : null;
        if(old && old.hp > p.hp){
          const rec = (up.watch ? 1.0 : (0.60 + up.v * 0.10)) * (old.hp - p.hp);
          p.hp = Math.min(p.maxHp, p.hp + rec);
        }
        rAmmo = 6; rReloadT = 0;
        if(p.cds) new Array("Z", "X", "C").forEach(k => { p.cds[k] = Math.max(0, (p.cds[k] || 0) - (3.5 + up.v * 0.5)); });
        rRewindT = 0.45; state.shake = 18;
      }
    }

    if(rRewindT > 0){
      rRewindT = Math.max(0, rRewindT - dt);
      if(rHist.length > 0){
        const snap = rHist.pop(); p.x = snap.px; p.y = snap.py;
        (snap.foes || new Array()).forEach(fs => {
          if(fs.ref && fs.ref.hp > 0){ fs.ref.x = fs.x; fs.ref.y = fs.y; fs.ref._ringoDejaVu = 4.5 + up.v * 1.0; }
        });
      }
      return;
    }
    const w = (typeof canvas !== "undefined" ? canvas.width : 1280), h = (typeof canvas !== "undefined" ? canvas.height : 720);
    (state.enemies || new Array()).forEach(e => { if(e && e._ringoDejaVu > 0) e._ringoDejaVu = Math.max(0, e._ringoDejaVu - dt); });
    if(rCut){
      rCut.t += dt; p.invuln = 0.25; p.vx = 0; p.vy = 0;
      (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0) e.stun = Math.max(e.stun || 0, 0.15); });
      if(state.projectiles) state.projectiles.length = 0;
      if(rCut.t >= 1.85 && !rCut.sfx1){ rCut.sfx1 = true; playRingoSFX("shot"); state.shake = 8; }
      if(rCut.t >= 2.85 && !rCut.sfxRw){ rCut.sfxRw = true; playRingoSFX("watch"); state.shake = 14; }
      if(rCut.t >= 4.55 && !rCut.sfx2){
        rCut.sfx2 = true; playRingoSFX("heavy"); state.shake = up.watch ? 36 : 28;
        const tgt = rCut.target;
        const wMult = up.watch ? 1.45 : 1.0;
        const sUltM = ((state.stats && state.stats.skillDmgMult) || 1) * ((state.stats && state.stats.ultDmgMult) || 1); const raw = (selectedChar.baseDmg || 18) * 12.0 * wMult * sUltM * ((tgt && (tgt._ringoDejaVu || 0) > 0) ? 1.35 : 1);
        const exD = (typeof calcDamage === "function") ? calcDamage(raw, true).dmg : 280;
        if(tgt && tgt.hp > 0 && typeof damageEnemy === "function"){
          tgt.stun = Math.max(tgt.stun || 0, 2.2);
          damageEnemy(tgt, exD, true, 640, 0);
        }
        const spRad = up.watch ? 360 : 240;
        const spDmg = up.watch ? Math.round(exD * (0.55 + up.v * 0.15)) : 45;
        (state.enemies || new Array()).forEach(e => {
          if(e && e !== tgt && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= spRad && typeof damageEnemy === "function"){
            if(up.watch){ e.stun = Math.max(e.stun || 0, 2.2); e._ringoDejaVu = 5.0; }
            damageEnemy(e, spDmg, up.watch, up.watch ? 620 : 460, Math.atan2(e.y - p.y, e.x - p.x));
          }
        });
        if(up.watch){
          rFx.push({ type: "paradox", x: p.x, y: p.y, r: 340, dmg: 0, hit: true, life: 0.55, maxLife: 0.55 });
          new Array(-48, 48).forEach(oy => {
            rClones.push({ x: p.x - 24, y: p.y + oy, ang: p.angle || 0, shots: 6 + up.z, tick: 0.06, life: 6.0 + up.v * 2.0 });
          });
        }
      }
            if(rCut.t >= rCut.dur){ rCut = null; rAmmo = 6; rReloadT = 0; }
      return;
    }
    rHistTick -= dt;
    if(rHistTick <= 0){
      rHistTick = 0.10;
      const fList = (state.enemies || new Array()).filter(e => e && e.hp > 0).map(e => ({ ref: e, x: e.x, y: e.y }));
      rHist.push({ px: p.x, py: p.y, hp: p.hp, foes: fList }); if(rHist.length > 60) rHist.shift();
    }
    for(let si = rShells.length - 1; si >= 0; si--){
      const sh = rShells[si]; sh.x += sh.vx * dt; sh.y += sh.vy * dt; if((sh.life -= dt) <= 0) rShells.splice(si, 1);
    }
    for(let fi = rFx.length - 1; fi >= 0; fi--){
      const fx = rFx[fi]; fx.life -= dt;
      if(fx.type === "paradox" && !fx.hit && fx.life <= 0.18){
        fx.hit = true; playRingoSFX("heavy"); state.shake = 14;
        (state.enemies || new Array()).forEach(e => {
          if(e && e.hp > 0 && Math.hypot(e.x - fx.x, e.y - fx.y) <= fx.r && typeof damageEnemy === "function"){
            damageEnemy(e, fx.dmg, true, 360, Math.atan2(e.y - fx.y, e.x - fx.x));
          }
        });
      }
      if(fx.life <= 0) rFx.splice(fi, 1);
    }
    for(let bi = rBullets.length - 1; bi >= 0; bi--){
      const bl = rBullets[bi];
      bl.trail.push({ x: bl.x, y: bl.y }); if(bl.trail.length > 7) bl.trail.shift();
      bl.x += bl.vx * dt * _as; bl.y += bl.vy * dt * _as; bl.life -= dt * _as;
      if(bl.bounces > 0 && (bl.x < 36 || bl.x > w - 36 || bl.y < 84 || bl.y > h - 88)){
        bl.bounces--; bl.dmg = Math.round(bl.dmg * 1.18); playRingoSFX("ricochet");
        if(bl.x < 36 || bl.x > w - 36) bl.vx *= -1; else bl.vy *= -1;
        const nxt = (state.enemies || new Array()).find(e => e && e.hp > 0 && !bl.hits.includes(e));
        if(nxt){ const na = Math.atan2(nxt.y - bl.y, nxt.x - bl.x); bl.vx = Math.cos(na) * bl.spd; bl.vy = Math.sin(na) * bl.spd; }
        bl.ang = Math.atan2(bl.vy, bl.vx);
      }
      for(let ei = 0; ei < (state.enemies || new Array()).length; ei++){
        const en = state.enemies[ei];
        if(!en || en.hp <= 0 || bl.hits.includes(en)) continue;
        if(Math.hypot(en.x - bl.x, en.y - bl.y) <= (en.r || 18) + 12){
          bl.hits.push(en);
          const mult = ((en._ringoDejaVu || 0) > 0 ? 1.35 : 1) * ((up.brawl && Math.hypot(en.x - p.x, en.y - p.y) <= 175) ? 1.25 : 1);
          if(bl.bleed) en.bleedTimer = Math.max(en.bleedTimer || 0, 3.0);
          if(bl.isCrit) en.stun = Math.max(en.stun || 0, 0.35);
          if(typeof damageEnemy === "function") damageEnemy(en, Math.round(bl.dmg * mult), bl.isCrit, bl.isCrit ? 320 : 140, bl.ang);
          if(bl.bounces > 0){
            bl.bounces--; bl.dmg = Math.round(bl.dmg * 1.18); playRingoSFX("ricochet");
            const nxt = (state.enemies || new Array()).find(e => e && e.hp > 0 && !bl.hits.includes(e));
            const na = nxt ? Math.atan2(nxt.y - bl.y, nxt.x - bl.x) : (bl.ang + 2.4);
            bl.vx = Math.cos(na) * bl.spd; bl.vy = Math.sin(na) * bl.spd; bl.ang = na;
          } else if(bl.hits.length >= bl.pierce){ bl.life = 0; }
          break;
        }
      }
      if(bl.life <= 0 || bl.x < -80 || bl.x > w + 80 || bl.y < -80 || bl.y > h + 80) rBullets.splice(bi, 1);
    }
  };

  window.drawRingoVFX = function(ctx){
    if(typeof state === "undefined" || !state.player || !selectedChar || selectedChar.id !== "ringo") return;
    const p = state.player, now = performance.now();
    ctx.save();
    const cylX = p.x - 30, cylY = p.y + 26, cylR = 14.5;
    const rp = rReloadT > 0 ? Math.max(0, 1 - rReloadT / 1.35) : 1;
    const loadedN = rReloadT > 0 ? Math.floor(rp * 6) : rAmmo;
    const cylSpin = rReloadT > 0 ? (rp * 18.85) : ((6 - rAmmo) * 1.0472);
    ctx.save(); ctx.translate(cylX, cylY);
    ctx.fillStyle = "rgba(2,6,23,0.78)";
    ctx.beginPath(); ctx.arc(0, 0, cylR + 3, 0, 6.283); ctx.fill();
    ctx.save(); ctx.rotate(cylSpin);
    ctx.fillStyle = "#334155"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, 0, cylR, 0, 6.283); ctx.fill(); ctx.stroke();
    for(let c = 0; c < 6; c++){
      const ca = c * 1.0472 - 1.5708, hx = Math.cos(ca) * 8.2, hy = Math.sin(ca) * 8.2;
      ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(hx, hy, 3.3, 0, 6.283); ctx.fill();
      if(c < loadedN){
        ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#854d0e"; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.arc(hx, hy, 2.9, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ea580c"; ctx.beginPath(); ctx.arc(hx, hy, 1.35, 0, 6.283); ctx.fill();
        ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.arc(hx - 0.8, hy - 0.8, 0.65, 0, 6.283); ctx.fill();
      }
    }
    ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 0, 2.7, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.restore();
    if(rReloadT > 0){
      ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, cylR + 2.2, -1.5708, -1.5708 + rp * 6.283); ctx.stroke();
      ctx.fillStyle = "#f0abfc"; ctx.font = "900 9px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(rReloadT.toFixed(1) + "s", 0, cylR + 12);
    }
    ctx.restore();
    if(rFanT > 0){
      ctx.save(); ctx.translate(p.x + Math.cos(p.angle || 0) * 32, p.y + Math.sin(p.angle || 0) * 32);
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = "rgba(253,224,71,0.72)"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, 12 + Math.sin(now * 0.05) * 4, 0, 6.283); ctx.stroke();
      ctx.restore();
    }
    if(rWatchT > 0 || rRewindT > 0){
      ctx.save(); ctx.translate(p.x, p.y);
      ctx.strokeStyle = "rgba(232,121,249,0.78)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 155, 0, 6.283); ctx.stroke();
      ctx.strokeStyle = "rgba(250,204,21,0.45)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, 136, 0, 6.283); ctx.stroke();
      for(let tk = 0; tk < 12; tk++){
        const ka = tk * 0.5236;
        ctx.beginPath(); ctx.moveTo(Math.cos(ka) * 140, Math.sin(ka) * 140);
        ctx.lineTo(Math.cos(ka) * 153, Math.sin(ka) * 153); ctx.stroke();
      }
      const ha = -now * 0.024;
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ha) * 124, Math.sin(ha) * 124); ctx.stroke();
      ctx.restore();
    }
    (state.enemies || new Array()).forEach(en => {
      if(en && en.hp > 0 && (en._ringoDejaVu || 0) > 0){
        const er = (en.r || 18) + 8;
        ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(en.x, en.y, er, now * 0.005, now * 0.005 + 4.4); ctx.stroke();
        ctx.save(); ctx.translate(en.x, en.y - er - 9); ctx.rotate(-now * 0.006);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(0, 0, 6, 0, 6.283); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -4); ctx.moveTo(0, 0); ctx.lineTo(3, 0); ctx.stroke();
        ctx.restore();
      }
    });
    if(rAimUltT > 0){
      const mx = (typeof mouse !== "undefined" && mouse.wx !== undefined) ? mouse.wx : p.x;
      const my = (typeof mouse !== "undefined" && mouse.wy !== undefined) ? mouse.wy : p.y;
      let tgt = null, bd = 99999;
      (state.enemies || new Array()).forEach(e => {
        if(e && e.hp > 0){ const d = Math.hypot(e.x - mx, e.y - my); if(d < bd){ bd = d; tgt = e; } }
      });
      if(tgt){
        ctx.save(); ctx.translate(tgt.x, tgt.y); ctx.rotate(now * 0.0045);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.arc(0, 0, 36, 0, 6.283); ctx.stroke();
        new Array(0, 1.57, 3.14, 4.71).forEach(a => {
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * 22, Math.sin(a) * 22);
          ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); ctx.stroke();
        });
        ctx.restore();
      }
    }
    rFx.forEach(fx => {
      const a = Math.max(0, fx.life / fx.maxLife);
      if(fx.type === "sight"){
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = "rgba(250,204,21," + a.toFixed(2) + ")"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(fx.x, fx.y);
        ctx.lineTo(fx.x + Math.cos(fx.ang) * 780, fx.y + Math.sin(fx.ang) * 780); ctx.stroke();
        ctx.restore();
      } else if(fx.type === "paradox"){
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = "rgba(232,121,249," + a.toFixed(2) + ")"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(fx.x, fx.y, fx.r * (1 - a * 0.35), 0, 6.283); ctx.stroke();
        ctx.strokeStyle = "rgba(253,224,71," + (a * 0.8).toFixed(2) + ")"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(fx.x, fx.y, fx.r * (0.65 - a * 0.2), 0, 6.283); ctx.stroke();
        ctx.restore();
      }
    });
        if(rShvSwingT > 0){
      const sp = 1 - (rShvSwingT / 0.24), dir = rShvStep === 2 ? -1 : 1;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(rShvSwingAng);
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = rShvStep === 3 ? "rgba(253,224,71,0.92)" : "rgba(226,232,240,0.82)";
      ctx.lineWidth = rShvStep === 3 ? 8 : 5.5;
      ctx.beginPath();
      if(rShvStep === 3) ctx.arc(14, 0, 58 + sp * 22, -0.75, 0.75);
      else ctx.arc(0, 0, 66, -1.1 * dir, (-1.1 + sp * 2.2) * dir, dir < 0);
      ctx.stroke(); ctx.restore();
    }
    if(rShovelT > 0){
      const sp = 1 - (rShovelT / 0.36);
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(rShovelAng);
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = "rgba(226,232,240,0.85)"; ctx.lineWidth = 10 * (1 - sp * 0.5);
      ctx.beginPath(); ctx.arc(0, 0, 74, -1.25, -1.25 + sp * 2.5); ctx.stroke();
      ctx.strokeStyle = "rgba(253,224,71,0.9)"; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.arc(0, 0, 84, -1.15, -1.15 + sp * 2.3); ctx.stroke();
      if(sp > 0.35 && sp < 0.72){
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(76, 0, 14, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    }
    if(rChoke){
      const cx = p.x + Math.cos(rChoke.ang) * 34, cy = p.y + Math.sin(rChoke.ang) * 34;
      ctx.save();
      if(!rChoke.fired){
        for(let rg = 0; rg < 2; rg++){
          ctx.strokeStyle = rg === 0 ? "#f43f5e" : "#e879f9"; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.arc(cx, cy, 17 + rg * 7 + Math.sin(now * 0.06 + rg) * 3, 0, 6.283); ctx.stroke();
        }
        ctx.fillStyle = "#fecdd3"; ctx.font = "900 10px sans-serif"; ctx.textAlign = "center";
        ctx.fillText("\u30B4\u30B4  CHOKE!", cx, cy - 28);
      } else {
        const bf = Math.min(1, (rChoke.t - 0.44) / 0.24);
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = "rgba(253,224,71," + (0.75 * (1 - bf)).toFixed(2) + ")";
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(rChoke.ang - 0.38) * 190, cy + Math.sin(rChoke.ang - 0.38) * 190);
        ctx.lineTo(cx + Math.cos(rChoke.ang + 0.38) * 190, cy + Math.sin(rChoke.ang + 0.38) * 190);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 4 * (1 - bf);
        ctx.beginPath(); ctx.arc(cx, cy, 22 + bf * 95, 0, 6.283); ctx.stroke();
      }
      ctx.restore();
    }
        rClones.forEach(cl => {
      ctx.save(); ctx.globalAlpha = Math.min(0.72, cl.life * 0.8); ctx.translate(cl.x, cl.y); ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 6.283 * Math.min(1, cl.life / 6.0)); ctx.stroke(); ctx.rotate(cl.ang);
      window.drawRingoCharModel(ctx, 0, true, 0); ctx.restore();
    });
    rFx.forEach(fx => {
      if(fx.type === "dirt"){
        fx.x += fx.vx * 0.016; fx.y += fx.vy * 0.016; fx.vy += 380 * 0.016;
        ctx.save(); ctx.translate(fx.x, fx.y); ctx.rotate(now * 0.02 + fx.x); ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1; ctx.fillRect(-4, -3, 8, 6); ctx.strokeRect(-4, -3, 8, 6); ctx.restore();
      }
    });
        rShells.forEach(sh => {
      ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(now * 0.03);
      ctx.fillStyle = "#facc15"; ctx.fillRect(-3.2, -1.6, 6.4, 3.2); ctx.restore();
    });
    rBullets.forEach(bl => {
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for(let i = 1; i < bl.trail.length; i++){
        const tf = i / bl.trail.length;
        ctx.strokeStyle = bl.isCrit ? ("rgba(232,121,249," + (tf * 0.85).toFixed(2) + ")") : ("rgba(253,224,71," + (tf * 0.78).toFixed(2) + ")");
        ctx.lineWidth = (bl.isCrit ? 5.5 : 3.8) * tf;
        ctx.beginPath(); ctx.moveTo(bl.trail[i - 1].x, bl.trail[i - 1].y); ctx.lineTo(bl.trail[i].x, bl.trail[i].y); ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.translate(bl.x, bl.y); ctx.rotate(bl.ang);
      if(bl.isCrit){
        ctx.strokeStyle = "rgba(244,114,182,0.85)"; ctx.lineWidth = 1.7;
        ctx.beginPath(); ctx.ellipse(-3, 0, 3.2, 8.5, 0, 0, 6.283); ctx.stroke();
      }
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1;
      ctx.fillRect(-8, -2.7, 8.5, 5.4); ctx.strokeRect(-8, -2.7, 8.5, 5.4);
      ctx.fillStyle = "#ca8a04"; ctx.fillRect(-9.8, -3.2, 2.2, 6.4);
      ctx.fillStyle = bl.isCrit ? "#f0abfc" : "#fb923c";
      ctx.beginPath(); ctx.moveTo(0.5, -2.7); ctx.quadraticCurveTo(8, -2.5, 13.5, 0);
      ctx.quadraticCurveTo(8, 2.5, 0.5, 2.7); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef9c3"; ctx.fillRect(-6, -1.5, 8, 1.1);
      ctx.restore();
    });
    ctx.restore();
  };
    window.drawRingoCutscene = function(ctx){
    if(rImpact && ctx){
      const w = ctx.canvas.width, h = ctx.canvas.height, im = rImpact;
      const inv = im.t < (im.dur * 0.52);
      ctx.save();
      ctx.fillStyle = inv ? "rgba(255,255,255,0.88)" : "rgba(5,5,12,0.86)";
      ctx.fillRect(0, 0, w, h);
      ctx.translate(im.x, im.y);
      ctx.strokeStyle = inv ? "#000000" : "#ffffff";
      for(let s = 0; s < 26; s++){
        const a = (s / 26) * 6.283 + im.ang;
        const r0 = 26 + (s % 3) * 14, r1 = 260 + (s % 4) * 90;
        ctx.lineWidth = (s % 2 === 0) ? 3.5 : 1.8;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
        ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.stroke();
      }
      ctx.fillStyle = inv ? "#000000" : "#fde047";
      ctx.beginPath();
      for(let k = 0; k < 16; k++){
        const ka = k * 0.3927, kr = (k % 2 === 0) ? 62 : 24;
        if(k === 0) ctx.moveTo(Math.cos(ka) * kr, Math.sin(ka) * kr);
        else ctx.lineTo(Math.cos(ka) * kr, Math.sin(ka) * kr);
      }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = inv ? "#ffffff" : "#000000";
      ctx.font = "italic 900 22px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(im.label || "IMPACT!!", 0, -48);
      ctx.restore();
    }
    if(rQuickDraw && ctx && typeof state !== "undefined" && state.player){
      const w = ctx.canvas.width, h = ctx.canvas.height, q = rQuickDraw, p = state.player;
      const flash = (q.t >= 0.28 && q.t <= 0.37), fade = Math.min(1, (q.dur - q.t) / 0.22);
      ctx.save();
      if(flash){
        ctx.fillStyle = "rgba(255,255,255,0.86)"; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#000000"; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + Math.cos(q.ang) * 950, p.y + Math.sin(q.ang) * 950); ctx.stroke();
      } else {
        ctx.fillStyle = "rgba(14,7,24," + (0.48 * fade).toFixed(2) + ")"; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 3 * fade;
        ctx.beginPath(); ctx.arc(p.x, p.y, 44 + q.t * 180, 0, 6.283); ctx.stroke();
        if(q.t > 0.28){
          ctx.save(); ctx.globalCompositeOperation = "lighter";
          ctx.strokeStyle = "rgba(253,224,71," + (0.85 * fade).toFixed(2) + ")"; ctx.lineWidth = 6 * fade;
          ctx.beginPath(); ctx.moveTo(p.x + Math.cos(q.ang) * 32, p.y + Math.sin(q.ang) * 32);
          ctx.lineTo(p.x + Math.cos(q.ang) * 760, p.y + Math.sin(q.ang) * 760); ctx.stroke();
          ctx.restore();
        }
      }
      if(q.t < 0.28){
        const by = h * 0.36;
        ctx.fillStyle = "rgba(6,4,14,0.94)"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.5;
        ctx.fillRect(0, by, w, 78); ctx.strokeRect(-4, by, w + 8, 78);
        const ex0 = w * 0.34, ey0 = by + 41;
        ctx.save(); ctx.translate(ex0, ey0); ctx.rotate(-0.08);
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-34, 2); ctx.quadraticCurveTo(0, -14, 34, -2);
        ctx.quadraticCurveTo(0, 12, -34, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#c026d3"; ctx.beginPath(); ctx.arc(2, -1, 8.5, 0, 6.283); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(2, -1, 4.2, 0, 6.283); ctx.fill();
        ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(2, -1, 2.1, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(-38, -6); ctx.lineTo(36, -13); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#fde047"; ctx.font = "italic 900 28px sans-serif"; ctx.textAlign = "left";
        ctx.fillText("QUICK-DRAW... TOO SLOW!", w * 0.43, by + 49);
      }
      const barH = 42 * fade;
      ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, w, barH); ctx.fillRect(0, h - barH, w, barH);
      ctx.restore();
      return;
    }
    if(!rCut || !ctx) return;
    const w = ctx.canvas.width, h = ctx.canvas.height, t = rCut.t, tgt = rCut.target;
    const wUp = !!getRingoUp().watch;
    const impact = (t >= 4.55 && t <= 4.75), rev = (t >= 2.85 && t < 3.85);
    ctx.save();
    if(impact){
      ctx.fillStyle = wUp ? "#f5d0fe" : "#ffffff"; ctx.fillRect(0, 0, w, h);
    } else {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#090514"); bg.addColorStop(0.55, rev ? "#3b0764" : (wUp ? "#240b3b" : "#180d2c")); bg.addColorStop(1, "#0b0713");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(15,23,42,0.55)";
      for(let tr = 0; tr < 9; tr++){
        const tx = (w * 0.08) + tr * (w * 0.105), tw = 14 + (tr % 3) * 6;
        ctx.fillRect(tx, 70, tw, h * 0.56);
      }
      ctx.save(); ctx.translate(w * 0.5, h * 0.42);
      ctx.strokeStyle = rev ? "rgba(232,121,249,0.72)" : (wUp ? "rgba(250,204,21,0.38)" : "rgba(250,204,21,0.22)");
      ctx.lineWidth = (rev || wUp) ? 4 : 2.5; ctx.beginPath(); ctx.arc(0, 0, 165, 0, 6.283); ctx.stroke();
      if(wUp){ ctx.beginPath(); ctx.arc(0, 0, 192, -t * 1.6, -t * 1.6 + 4.8); ctx.stroke(); }
      for(let tk = 0; tk < 12; tk++){
        const ka = tk * 0.5236;
        ctx.beginPath(); ctx.moveTo(Math.cos(ka) * 148, Math.sin(ka) * 148);
        ctx.lineTo(Math.cos(ka) * 162, Math.sin(ka) * 162); ctx.stroke();
      }
      const cAng = rev ? -(t - 2.85) * 15 : t * 1.15;
      ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(cAng) * 132, Math.sin(cAng) * 132); ctx.stroke();
      ctx.restore();
      if(wUp && rev){
        for(let sh = 0; sh < 18; sh++){
          const sa = (sh / 18) * 6.283, sd = 40 + (t - 2.85) * (220 + (sh % 3) * 70);
          const sx = w * 0.5 + Math.cos(sa) * sd, sy = h * 0.42 + Math.sin(sa) * sd;
          ctx.save(); ctx.translate(sx, sy); ctx.rotate(sa + t * 8);
          ctx.fillStyle = "rgba(240,171,252,0.85)";
          ctx.beginPath(); ctx.moveTo(-8, -4); ctx.lineTo(10, 0); ctx.lineTo(-4, 6); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
      }
      for(let sn = 0; sn < 28; sn++){
        const dir = rev ? -1 : 1;
        const sx = ((sn * 97 + t * dir * 90) % w + w) % w;
        const sy = ((sn * 53 + t * dir * 55) % (h - 150) + (h - 150)) % (h - 150) + 75;
        ctx.fillStyle = (rev || wUp) ? "rgba(240,171,252,0.68)" : "rgba(241,245,249,0.55)";
        ctx.beginPath(); ctx.arc(sx, sy, 1.5 + (sn % 2), 0, 6.283); ctx.fill();
      }
    }
        const rx = w * 0.27, ry = h * 0.58, exBase = w * 0.73;
    let atkF = 0;
    if(t >= 1.85 && t < 2.85) atkF = Math.min(1, (t - 1.85) / 0.65);
    else if(rev) atkF = Math.max(0, 1 - (t - 2.85) / 0.90);
    else if(t >= 3.95 && t < 4.55) atkF = Math.min(0.45, (t - 3.95) / 0.95);
    if(!impact){
      ctx.strokeStyle = "rgba(226,232,240,0.28)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(w * 0.08, ry + 38); ctx.lineTo(w * 0.92, ry + 38); ctx.stroke();
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.beginPath(); ctx.ellipse(rx, ry + 36, 42, 11, 0, 0, 6.283); ctx.fill();
    }
    const oldW = rWatchT, oldH = rCounterT, oldM = rMuzzleT;
    rWatchT = (t >= 2.75 && t < 3.75) ? 0.5 : 0;
    rCounterT = (t < 2.75 || (t >= 3.75 && t < 4.45)) ? 0.5 : 0;
    rMuzzleT = (t >= 4.55 && t < 4.98) ? 0.2 : 0;
    ctx.save(); ctx.translate(rx, ry); ctx.scale(1.9, 1.9);
    window.drawRingoCharModel(ctx, 0, false, 0); ctx.restore();
    rWatchT = oldW; rCounterT = oldH; rMuzzleT = oldM;

    const ex = exBase - atkF * (w * 0.14) + (t >= 4.55 ? Math.min(80, (t - 4.55) * 200) : 0);
    const tilt = t >= 4.60 ? Math.min(1.15, (t - 4.60) * 2.5) : 0;
    if(!impact){
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.beginPath(); ctx.ellipse(ex, ry + 36, 44, 11, 0, 0, 6.283); ctx.fill();
    }
    if(rev && typeof window.drawEnemyForCutscene === "function"){
      ctx.save(); ctx.globalAlpha = 0.28;
      window.drawEnemyForCutscene(ctx, tgt, ex - 28, ry, 3.14159, 1.85, atkF);
      ctx.restore();
    }
    if(typeof window.drawEnemyForCutscene === "function"){
      window.drawEnemyForCutscene(ctx, tgt, ex, ry, 3.14159 + tilt, 1.85, atkF);
    }
    if(atkF > 0.05 && t < 4.55){
      const px = ex - 30 - atkF * (ex - rx - 62), tCol = (tgt && tgt.color) || "#f43f5e";
      ctx.save(); ctx.translate(px, ry); ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = rev ? "#e879f9" : "#fde047"; ctx.lineWidth = 3.5;
      ctx.fillStyle = tCol;
      ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(10, -12); ctx.lineTo(4, 0); ctx.lineTo(10, 12);
      ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    if(wUp && !impact && t > 3.75){
      new Array(-34, 34).forEach(oy => {
        ctx.save(); ctx.globalAlpha = 0.34; ctx.translate(rx - 36, ry + oy); ctx.scale(1.65, 1.65);
        window.drawRingoCharModel(ctx, 0, true, 0); ctx.restore();
      });
    }
    if(t >= 4.55 && t < 5.25){
      ctx.save();
      ctx.strokeStyle = impact ? "#000000" : "#fde047"; ctx.lineWidth = impact ? 13 : 6;
      ctx.beginPath(); ctx.moveTo(rx + 48, ry); ctx.lineTo(w * 0.94, ry); ctx.stroke();
      if(wUp){
        ctx.strokeStyle = impact ? "#3b0764" : "#e879f9"; ctx.lineWidth = 3;
        new Array(-22, 22).forEach(oy => {
          ctx.beginPath(); ctx.moveTo(rx + 28, ry + oy); ctx.lineTo(w * 0.92, ry + oy * 0.4); ctx.stroke();
        });
        ctx.beginPath(); ctx.arc(ex, ry, 54 + (t - 4.55) * 280, 0, 6.283); ctx.stroke();
      }
      ctx.strokeStyle = impact ? "#000000" : "#e879f9"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(ex, ry, 28 + (t - 4.55) * 190, 0, 6.283); ctx.stroke();
      ctx.restore();
    }
        if(t >= 4.02 && t < 4.54){
      ctx.save();
      ctx.fillStyle = "#06040d"; ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 4;
      ctx.fillRect(0, h * 0.33, w, 98); ctx.strokeRect(-4, h * 0.33, w + 8, 98);
      ctx.strokeStyle = "rgba(250,204,21,0.35)"; ctx.lineWidth = 2;
      for(let sl = 0; sl < 10; sl++){
        const ly = h * 0.34 + sl * 9;
        ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(w, ly); ctx.stroke();
      }
      ctx.fillStyle = "#fde047"; ctx.font = "italic 900 36px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("\u30B4\u30B4  DRAW!!  \u30B4\u30B4", w * 0.5, h * 0.33 + 62);
      ctx.restore();
    }
    ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, w, 74); ctx.fillRect(0, h - 84, w, 84);
    const tName = (tgt && tgt.name) ? tgt.name.toUpperCase() : "TARGET";
    const sub = t < 1.85 ? '"Welcome... to the True Man\x27s World."'
      : (t < 2.85 ? (tName + " STRIKES FIRST!")
      : (t < 3.90 ? "MANDOM — 6 SECONDS BACK!!" : (t < 4.55 ? "THE SECOND DRAW..." : "TRUE MAN\x27S EXECUTION!!")));
    ctx.fillStyle = rev ? "#f0abfc" : "#fde047"; ctx.font = "900 18px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(sub, w * 0.5, h - 36);
    ctx.restore();
  };

const _origRingoAdult = window.drawRingoCharModel;
  window.drawRingoCharModel = function(ctx, standExtend, barraging, pulse){
    ctx.save(); ctx.scale(1.16, 1.16);
    if(_origRingoAdult) _origRingoAdult(ctx, standExtend, barraging, pulse);
    ctx.restore();
  };
  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }
})();

