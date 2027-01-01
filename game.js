window.drawJoJoStatusVFX = function(ctx, en){
  if(!ctx || !en) return;
  const ms = performance.now(), t = ms * 0.006, r = (en.r || 16) + 6;
  if(en.burnTimer > 0){
    ctx.save();
    ctx.fillStyle = "rgba(249,115,22,0.16)";
    ctx.beginPath(); ctx.ellipse(0, 6, r + 3, (r + 3) * 0.45, 0, 0, 6.283); ctx.fill();
    for(let i = 0; i < 5; i++){
      const a = t * 1.4 + i * 1.2596, fx = Math.cos(a) * (r - 1), fy = Math.sin(a) * (r * 0.55) + 3;
      const flk = Math.sin(ms * 0.018 + i * 1.9) * 3.2, h = 12 + (i % 2) * 3 + flk * 0.5;
      ctx.save(); ctx.translate(fx, fy);
      ctx.fillStyle = "#ea580c"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-4.2, 0);
      ctx.quadraticCurveTo(-5, -h * 0.55, flk * 0.5, -h);
      ctx.quadraticCurveTo(5, -h * 0.55, 4.2, 0);
      ctx.arc(0, 0, 4.2, 0, 3.1416); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#facc15";
      ctx.beginPath(); ctx.moveTo(-2.4, -0.5); ctx.quadraticCurveTo(-2.6, -h * 0.45, flk * 0.35, -h * 0.96);
      ctx.quadraticCurveTo(2.6, -h * 0.45, 2.4, -0.5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.arc(0, -2, 1.5, 0, 6.283); ctx.fill();
      ctx.restore();
    }
    for(let e = 0; e < 4; e++){
      const ep = ((ms * 0.035 + e * 9) % 22) / 22;
      const ex = Math.sin(t + e * 2.1) * (r * 0.8), ey = 2 - ep * 24;
      ctx.fillStyle = "rgba(254,240,138," + (1 - ep).toFixed(2) + ")";
      ctx.beginPath(); ctx.arc(ex, ey, 1.8 * (1 - ep * 0.5), 0, 6.283); ctx.fill();
    }
    ctx.restore();
  }
  if(en.bleedTimer > 0){
    ctx.save();
    const hb = 0.85 + Math.abs(Math.sin(t * 2.2)) * 0.25;
    ctx.strokeStyle = "rgba(220,38,38,0.45)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, r * hb, 0, 6.283); ctx.stroke();
    new Array(-0.96, 0.96).forEach(sa => {
      ctx.save(); ctx.rotate(sa);
      ctx.fillStyle = "#dc2966"; ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-r * 0.82, 0); ctx.quadraticCurveTo(0, -3.4, r * 0.82, 0);
      ctx.quadraticCurveTo(0, 1.6, -r * 0.82, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#fecdd3"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(-r * 0.45, -0.7); ctx.lineTo(r * 0.45, -0.7); ctx.stroke();
      ctx.restore();
    });
    for(let d = 0; d < 4; d++){
      const dp = ((ms * 0.0022 + d * 0.25) % 1), side = (d % 2 === 0 ? 1 : -1) * (6 + (d > 1 ? 6 : 0));
      const dx = side + side * dp * 0.35, dy = -4 + dp * dp * 22;
      ctx.save(); ctx.translate(dx, dy);
      ctx.fillStyle = "#dc2966"; ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, -5.2); ctx.quadraticCurveTo(3.6, 0, 2.8, 2.6);
      ctx.arc(0, 2.4, 2.8, 0, 3.1416); ctx.quadraticCurveTo(-3.6, 0, 0, -5.2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffe4e6"; ctx.beginPath(); ctx.arc(-0.9, 1.8, 0.9, 0, 6.283); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  if(en.poisonTimer > 0){
    const pst = Math.min(3, en.poisonStacks || 1);
    ctx.save();
    ctx.strokeStyle = "rgba(196,85,247,0.52)"; ctx.lineWidth = 2.2; ctx.setLineDash(new Array(7, 5));
    ctx.beginPath(); ctx.ellipse(0, 4, r + 3, (r + 3) * 0.52, t * 0.4, 0, 6.283); ctx.stroke();
    ctx.setLineDash(new Array());
    const nBub = 2 + pst * 2;
    for(let b = 0; b < nBub; b++){
      const bp = ((ms * 0.0018 + b * (1 / nBub)) % 1), ba = b * 2.1 + Math.sin(t + b) * 0.4;
      const bx = Math.cos(ba) * (r * 0.78), by = 6 - bp * 24, br = (2.4 + (b % 2) * 1.4) * (0.7 + bp * 0.5);
      if(bp > 0.88){
        ctx.strokeStyle = "#d8b4fe"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(bx, by, br * 1.45, 0, 6.283); ctx.stroke();
      } else {
        ctx.fillStyle = (b % 2 === 0) ? "rgba(196,85,247,0.78)" : "rgba(74,222,128,0.72)";
        ctx.strokeStyle = "#3b0796"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(bx - br * 0.35, by - br * 0.35, br * 0.28, 0, 6.283); ctx.fill();
      }
    }
    if(pst >= 2){
      const sy = -r - 12 + Math.sin(t * 1.5) * 2;
      ctx.fillStyle = pst >= 3 ? "#4ade80" : "#e879f9"; ctx.strokeStyle = "#2e1096"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(0, sy, 4.6, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillRect(-2.4, sy + 3, 4.8, 2.8);
      ctx.fillStyle = "#1e1b4b";
      ctx.beginPath(); ctx.arc(-1.6, sy - 0.3, 1.1, 0, 6.283); ctx.arc(1.6, sy - 0.3, 1.1, 0, 6.283); ctx.fill();
    }
    ctx.restore();
  }
  if(en.stun > 0 && window.drawJoJoStunStars){
    window.drawJoJoStunStars(ctx, 0, -r - 6, 13);
  }
  if(en.bloodFlashTimer > 0){
    en.bloodFlashTimer = Math.max(0, en.bloodFlashTimer - 0.016);
    ctx.save(); ctx.fillStyle = "rgba(220,38,38,0.72)"; ctx.strokeStyle = "#fecaca"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    for(let k = 0; k < 12; k++){
      const ka = k * 0.5236 + t, kr = (k % 2 === 0) ? (r + 7) : (r * 0.96);
      if(k === 0) ctx.moveTo(Math.cos(ka) * kr, Math.sin(ka) * kr);
      else ctx.lineTo(Math.cos(ka) * kr, Math.sin(ka) * kr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  if(en.iceBlockTimer > 0){
    const crack = 1 - Math.max(0, (en.iceBlockHp || 1) / Math.max(1, en.iceBlockMaxHp || 1)), ir = (en.r || 16) + 11;
    ctx.save();
    const ig = ctx.createLinearGradient(-ir, -ir, ir, ir);
    ig.addColorStop(0, "rgba(224,242,254,0.78)"); ig.addColorStop(0.5, "rgba(56,189,248,0.52)"); ig.addColorStop(1, "rgba(3,105,196,0.96)");
    ctx.fillStyle = ig; ctx.strokeStyle = "#f0f9ff"; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, -ir * 1.18); ctx.lineTo(ir * 0.88, -ir * 0.58); ctx.lineTo(ir * 0.96, ir * 0.48);
    ctx.lineTo(0, ir * 1.12); ctx.lineTo(-ir * 0.96, ir * 0.48); ctx.lineTo(-ir * 0.88, -ir * 0.58);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.42)";
    ctx.beginPath(); ctx.moveTo(0, -ir * 1.18); ctx.lineTo(ir * 0.88, -ir * 0.58); ctx.lineTo(0, -ir * 0.12); ctx.lineTo(-ir * 0.45, -ir * 0.96); ctx.closePath(); ctx.fill();
    if(crack > 0.12){
      ctx.strokeStyle = "#082f49"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-ir * 0.55, -ir * 0.42); ctx.lineTo(-2, -3); ctx.lineTo(ir * 0.52, -ir * 0.32);
      if(crack > 0.48){ ctx.moveTo(-2, -3); ctx.lineTo(-ir * 0.38, ir * 0.96); ctx.moveTo(-2, -3); ctx.lineTo(ir * 0.58, ir * 0.44); }
      ctx.stroke();
    }
    ctx.restore();
  }
};window.drawJoJoStunStars = function(ctx, cx, cy, rad){
  const t = performance.now() * 0.0096, rx = rad || 14, ry = rx * 0.38;
  ctx.save(); ctx.translate(cx, cy);
  ctx.strokeStyle = "rgba(250,204,21,0.32)"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 6.283); ctx.stroke();
  for(let i = 0; i < 3; i++){
    const a = t + i * 2.0944, sx = Math.cos(a) * rx, sy = Math.sin(a) * ry;
    const sc = 0.82 + (Math.sin(a) + 1) * 0.22;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 1.4 + i); ctx.scale(sc, sc);
    ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#854d0e"; ctx.lineWidth = 1.1;
    ctx.beginPath();
    for(let p = 0; p < 8; p++){
      const pa = p * 0.7854, pr = (p % 2 === 0) ? 4.6 : 1.7;
      if(p === 0) ctx.moveTo(Math.cos(pa) * pr, Math.sin(pa) * pr);
      else ctx.lineTo(Math.cos(pa) * pr, Math.sin(pa) * pr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
};(function(){
  const _oSave = CanvasRenderingContext2D.prototype.save;
  const _oRest = CanvasRenderingContext2D.prototype.restore;
  CanvasRenderingContext2D.prototype.save = function(){ this._sd = (this._sd || 0) + 1; return _oSave.call(this); };
  CanvasRenderingContext2D.prototype.restore = function(){ if((this._sd || 0) > 0) this._sd--; return _oRest.call(this); };
  window._unwindCtx = function(c){
    if(!c) return;
    let guard = 96;
    while((c._sd || 0) > 0 && guard-- > 0){ _oRest.call(c); c._sd--; }
    c._sd = 0; c.beginPath(); c.setLineDash(new Array());
    c.globalCompositeOperation = "source-over"; c.globalAlpha = 1;
  };
})();


/* ==========================================================================
   JOJO'S BIZARRE ARENA \u2022 Complete Modular Top-Down 2D Vector Action RPG
   ========================================================================== */

const STORY_ARCS = [
  { id: 1, name: "Part 1: Phantom Blood", desc: "Vampires, Zombies & Knights. Mini-Bosses: Tarkus, Bruford, Wang Chan. Final Boss: Dio Brando.", theme: "#2b1965", grid: "#3d204a" },
  { id: 2, name: "Part 2: Battle Tendency", desc: "Pillar Men & Vampires. Mini-Bosses: Santana, Esidisi, Wamuu. Final Boss: Ultimate Kars.", theme: "#2e1b14", grid: "#45281e" },
  { id: 3, name: "Part 3: Stardust Crusaders", desc: "Stand Users & Assassins. Mini-Bosses: N'Doul, Pet Shop, Vanilla Ice. Final Boss: DIO (The World).", theme: "#1b1d36", grid: "#292d52" },
  { id: 4, name: "Part 4: Diamond is Unbreakable", desc: "Stand Users & Serial Killers of Morioh. Mini-Bosses: Angelo, Keicho (Bad Company), Akira (RHCP), Rohan. Final Boss: Yoshikage Kira.", theme: "#2e1096", grid: "#facc15" },
  { id: 5, name: "Part 5: Golden Wind", desc: "Passione Gangsters & La Squadra Assassins. Mini-Bosses: Black Sabbath, Prosciutto & Pesci, Ghiaccio, Risotto Nero. Final Boss: Diavolo.", theme: "#3b0764", grid: "#facc15" },
];

const CHARACTERS = {
  jonathan: {
    id: "jonathan", name: "Jonathan Joestar", part: "Part 1: Phantom Blood",
    color: "#2596eb", hair: "#1d4ed8", accent: "#f59e0b", standName: "Gentleman's Hamon (Pluck [R])",
    standColor: "#fbbf24", maxHp: 150, maxStam: 110, speed: 248, baseDmg: 18,
    skills: {
      Z: { name: "Sunlight Yellow OD", cd: 5.5, stam: 22, dmg: 7.5, type: "barrage", windup: 0.20, desc: "Rapid Hamon fisticuff flurry (Blade flurry in [R])." },
      X: { name: "Zoom Punch!", cd: 6.5, stam: 24, dmg: 46, type: "cone", windup: 0.22, desc: "Dislocating long-range Hamon jab (Sendo Wave Slash in [R])." },
      C: { name: "Scarlet Overdrive", cd: 8.0, stam: 28, dmg: 52, type: "cone", windup: 0.26, desc: "Blazing Hamon palm slam + burn & heal (Crimson Sun Cleave in [R])." },
      V: { name: "Turquoise Blue OD", cd: 10.5, stam: 34, dmg: 96, type: "ring", windup: 0.30, desc: "396° Hamon ripple shockwave + projectile deflect (Solar Cross in [R])." },
      R: { name: "Luck & Pluck", dmg: 22, type: "ult_pluck", desc: "Draws Luck & Pluck sword for 12s, unlocking full Sword M1s & Sword Skills!" }
    }
  },
  joseph: {
    id: "joseph", name: "Joseph Joestar (Part 2)", part: "Part 2: Battle Tendency",
    color: "#78350f", hair: "#7c2d12", accent: "#facc15", standName: "Battle Tendency Hamon",
    standColor: "#facc15", maxHp: 116, maxStam: 112, speed: 274, baseDmg: 19,
    skills: {
      Z: { name: "Clacker Boomerang", cd: 5.2, stam: 30, dmg: 7.0, type: "barrage", windup: 0.18, desc: "Rapid Hamon Clacker flurry + rebounding clackers (High STM)." },
      X: { name: "Tommy Gun OD!", cd: 6.8, stam: 36, dmg: 48, type: "projectile", windup: 0.20, desc: "Rapid Tommy Gun bullet burst + sticky Hamon grenade (High STM)." },
      C: { name: "Hamon Tripwire", cd: 8.5, stam: 34, dmg: 42, type: "snare", windup: 0.22, desc: "Walk-to-stretch Hamon Tripwire trap (High STM)." },
      V: { name: "Next You'll Say...", cd: 10.0, stam: 42, dmg: 96, type: "aoe_front", windup: 0.20, desc: "Counter stance that negates hits & fires a Hamon counter-beam (High STM)." },
      R: { name: "1938 Biplane Strafe", dmg: 9, type: "ult_biplane", desc: "Calls in a 1938 Biplane overhead to rain Hamon bullets across enemies!" }
    }
  },
  joseph_p3: {
    id: "joseph_p3", name: "Old Joseph (Part 3)", part: "Part 3: Stardust Crusaders",
    color: "#a8a29e", hair: "#f8fafc", accent: "#a855f7", standName: "Hermit Purple",
    standColor: "#c084fc", maxHp: 120, maxStam: 120, speed: 258, baseDmg: 16,
    skills: {
      Z: { name: "Thorny Vine Flurry", cd: 5.5, stam: 20, dmg: 8.5, type: "barrage", windup: 0.18, desc: "Lashing Hermit Purple vines & Hamon currents." },
      X: { name: "Hermit Grapple", cd: 6.5, stam: 24, dmg: 46, type: "projectile", windup: 0.15, desc: "Pulls enemies in for a Hamon slam, or swings Joseph across the arena." },
      C: { name: "Hamon Vine Snare", cd: 8.8, stam: 28, dmg: 38, type: "snare", windup: 0.20, desc: "Roots enemies in a thorny web and pulses 3 waves of Hamon electricity." },
      V: { name: "Hermit Divination", cd: 11.5, stam: 24, dmg: 58, type: "counter", windup: 0.15, desc: "Predicts & binds the target in thorny vines + Burn if they attack/move." },
      R: { name: "Stardust Roadtrip", cd: 0, stam: 45, dmg: 72, type: "ult", windup: 0.25, desc: "Leaps into the Stardust Crusaders convertible to run over enemies!" }
    },
    cardDesc: "[Z] Thorny Vine Flurry | [X] Hermit Grapple | [C] Hamon Snare | [V] Divination | [R] Roadtrip"
  },
  jotaro: {
    id: "jotaro", name: "Jotaro Kujo", part: "Part 3: Stardust Crusaders",
    color: "#1e1b4b", hair: "#0f172a", accent: "#eab308", standName: "Star Platinum",
    standColor: "#8b5cf6", maxHp: 134, maxStam: 118, speed: 258, baseDmg: 18,
    skills: {
      Z: { name: "ORA ORA Barrage", cd: 5.2, stam: 22, dmg: 7.5, type: "barrage", windup: 0.20, desc: "Star Platinum unleashes blinding fist barrage." },
      X: { name: "Star Finger", cd: 6.8, stam: 22, dmg: 52, type: "line", windup: 0.28, desc: "Long-range piercing strike with high stun." },
      C: { name: "Star Crusher", cd: 8.5, stam: 28, dmg: 56, type: "aoe_front", windup: 0.32, desc: "Time-skips behind the targeted enemy and slams them with a devastating knockback blow." },
      V: { name: "SP: The World", cd: 16, stam: 40, dmg: 40, type: "timestop", desc: "Press V to aim zone, press V again to stop time!" },
      R: { name: "True ORA Beatdown", dmg: 18, type: "ult_barrage", desc: "Grabs & stuns an enemy, unleashes a 14-hit animated ORA barrage, and launches them back!" }
    }
  },
  dio: {
    id: "dio", name: "DIO", part: "Part 3: Stardust Crusaders",
    color: "#ca8a04", hair: "#facc15", accent: "#16a34a", standName: "The World",
    standColor: "#eab308", maxHp: 125, maxStam: 115, speed: 258, baseDmg: 17,
    skills: {
      Z: { name: "MUDA MUDA Barrage", cd: 5.2, stam: 22, dmg: 7.5, type: "barrage", windup: 0.20, desc: "The World delivers a ruthless golden fist flurry." },
      X: { name: "Checkmate Knife Swipe", cd: 6.2, stam: 22, dmg: 22, type: "fan_knives", windup: 0.05, desc: "Fans 3 knives in each hand, swiping Right then Left for a 6-knife volley (freezes in Time Stop)!" },
      C: { name: "Teleport Donut Impale", cd: 8.4, stam: 26, dmg: 96, type: "donut_impale", windup: 0.05, desc: "Warps behind target cursor enemy, impales with a Donut Punch & drains 22% dmg as HP!" },
      V: { name: "THE WORLD (Stop)", cd: 16, stam: 40, dmg: 40, type: "timestop", desc: "Press V to aim zone, press V again to halt time!" },
      R: { name: "ROADA ROLLA DA!", dmg: 196, type: "ult_drop", desc: "Drops a massive Steamroller (or OVA Oil Tanker!)." }
    }
  },
  ringo: { id: "ringo", name: "Ringo Roadagain", standName: "Mandom", stand: "Mandom (6s Rewind)", part: "Part 7: Steel Ball Run", maxHp: 118, maxStam: 110, speed: 248, baseDmg: 18, color: "#e879f9", standColor: "#d946ef", bio: "Stoic SBR gunslinger armed with a 6-shot revolver and Mandom\x27s 6-second wristwatch Time Rewind.", skills: { Z: { name: "Fan the Hammer", cd: 5.5, stam: 26, dmg: 16, type: "barrage" }, X: { name: "Deadeye Ricochet", cd: 5.0, stam: 24, dmg: 54, type: "proj" }, C: { name: "Duelist Quick-Draw", cd: 7.2, stam: 24, dmg: 48, type: "counter" }, V: { name: "Mandom: 6s Back", cd: 12.5, stam: 30, dmg: 46, type: "buff" }, R: { name: "True Man\x27s World", cd: 0, stam: 0, dmg: 220, type: "ult" } } },
  koichi: {
    id: "koichi", name: "Koichi Hirose", standName: "Echoes Egg (ACT 0)", stand: "Echoes (ACT 0-3)", part: "Part 4: Diamond is Unbreakable",
    standColor: "#4ade80", maxHp: 112, maxStam: 130, speed: 272, baseDmg: 14,
    desc: "Starts with Echoes Egg [ACT 0] & Barrel Roll; evolves via [R] at Waves 2, 6 & 10 into ACT 1, ACT 2 & ACT 3 THREE FREEZE!",
    skills: {
      Z: { name: "Egg Barrel Roll", cd: 5.0, stam: 18, dmg: 14, type: "barrage", windup: 0.12, desc: "ACT 0 Barrel Roll -> ACT 1/2/3 Stand Flurry & Barrage!" },
      X: { name: "Sound Imprint / Freeze", cd: 5.5, stam: 20, dmg: 32, type: "line", windup: 0.15, desc: "ACT 1 Sound Tag -> ACT 2 WHOOSH Gale -> ACT 3 THREE FREEZE!" },
      C: { name: "Believe / Sizzle / Crush", cd: 6.5, stam: 22, dmg: 36, type: "aoe_front", windup: 0.15, desc: "ACT 1 Believe Cone -> ACT 2 SIZZLE Trap -> ACT 3 Gravity Step Crush!" },
      V: { name: "Boing Pad / 5m Guard", cd: 7.5, stam: 20, dmg: 28, type: "ring", windup: 0.12, desc: "ACT 2 BOING Bounce Pad -> ACT 3 5-Meter Gravity Guard!" },
      R: { name: "EVOLVE ECHOES (ACT 1-3)", cd: 0, stam: 0, dmg: 96, type: "ult", windup: 0.20, desc: "Evolves Echoes at Wave 2, 6 & 10; unleashes MAX GRAVITY OVERDRIVE at ACT 3!" }
    }
  },
giorno: {
    id: "giorno", name: "Giorno Giovanna", standName: "Gold Experience", stand: "Gold Experience", part: "Part 5: Golden Wind",
    color: "#db2777", hair: "#fde047", accent: "#facc15", standColor: "#facc15", maxHp: 120, maxStam: 126, speed: 272, baseDmg: 16,
    desc: "Life-Giver Stand user with Frog Damage Reflection, Overgrown Trees, dual-mode Ladybug Heal / Life-Shot, and the 7-Page MUDA.",
    skills: {
      Z: { name: "MUDA MUDA Rush", cd: 5.2, stam: 20, dmg: 3.0, type: "barrage", windup: 0.14, desc: "Blazing Gold Experience fist flurry + golden sunburst uppercut." },
      X: { name: "Life-Giver Frog", cd: 7.5, stam: 22, dmg: 78, type: "ring", windup: 0.10, desc: "1.15s Frog shield reflects full life-lightning onto attackers, or lunges as a Viper if unhit." },
      C: { name: "Overgrown Tree", cd: 8.2, stam: 26, dmg: 38, type: "aoe_front", windup: 0.16, desc: "Erupts a giant Golden-Bark Tree that launches foes and blocks attacks." },
      V: { name: "Ladybug / Life-Shot", cd: 12.5, stam: 26, dmg: 36, type: "line", windup: 0.12, desc: "Stand still to graft +17 HP & clear Bleed; move to lunge with a Soul-Desync Life-Shot palm." },
      R: { name: "7-Page MUDA!!", cd: 0, stam: 40, dmg: 95, type: "ult", windup: 0.18, desc: "Full 6.5-second 7-Page MUDA -> WRYYYYYY -> Sunburst Beatdown!" }
}
  },
  diavolo: {
    id: "diavolo", name: "Diavolo", standName: "King Crimson", stand: "King Crimson", part: "Part 5: Golden Wind",
    color: "#dc2626", hair: "#ec4899", accent: "#fde047", standColor: "#ef4444", maxHp: 122, maxStam: 124, speed: 274, baseDmg: 17,
    desc: "Boss of Passione — wields King Crimson's overwhelming physical power and Epitaph's crimson foresight.",
    skills: {
      Z: { name: "Crimson Rush", cd: 5.2, stam: 20, dmg: 3.1, type: "barrage", windup: 0.14, desc: "King Crimson unleashes a brutal crimson fist barrage ending in a deadly guillotine chop." },
      X: { name: "Gut-Impale Donut", cd: 8.5, stam: 22, dmg: 38, type: "dash", windup: 0.12, desc: "King Crimson lunges forward, impaling and pinning a target before blasting them away with heavy bleed." },
      C: { name: "Epitaph / Ambush Chop", cd: 10.5, stam: 24, dmg: 32, type: "counter", windup: 0.08, desc: "TAP: Gain 3 Epitaph auto-dodge charges (7.5s). HOLD: Blink behind your cursor target and unleash a Deadly Guillotine Chop!" },
      V: { name: "Roman Pillar Throw", cd: 9.0, stam: 24, dmg: 34, type: "ranged", windup: 0.16, desc: "Uproot a massive marble Roman pillar and hurl it forward, shattering in a 115px stun explosion." },
      R: { name: "Time Erase (5s)", cd: 0, stam: 40, dmg: 75, type: "ult", windup: 0.15, desc: "Erase 5 seconds of time: become untouchable with +45% speed as enemies lose sight of you, then snap reality to reset X & V!" }
    }
  },
  kira: {
    id: "kira", name: "Yoshikage Kira", standName: "Killer Queen", stand: "Killer Queen", part: "Part 4: Diamond is Unbreakable",
    standColor: "#e879f9", maxHp: 118, maxStam: 125, speed: 296, baseDmg: 15,
    desc: "Implants Primary Bombs on M1 Hit 3, scatters coin mines, and detonates with a thumb click.",
    skills: {
      Z: { name: "SHIBOBOBO!!", cd: 5.5, stam: 20, dmg: 8.0, type: "barrage", windup: 0.18, desc: "Killer Queen unleashes a rapid martial rush + launcher." },
      X: { name: "Abdominal Impale", cd: 6.0, stam: 22, dmg: 74, type: "line", windup: 0.16, desc: "Killer Queen lunges forward in a brutal guard-breaking spear thrust." },
      C: { name: "Coin Scatter", cd: 7.5, stam: 24, dmg: 36, type: "aoe_front", windup: 0.18, desc: "Flicks a shotgun spread of 6 transmuted bomb coins onto the floor." },
      V: { name: "KIRA QUEEN! Detonate", cd: 2.5, stam: 12, dmg: 76, type: "ring", windup: 0.14, desc: "Clicks his thumb to detonate all marked foes & coin mines at once!" },
      R: { name: "Sheer Heart Attack", cd: 0, stam: 45, dmg: 96, type: "ult", windup: 0.20, desc: "Deploys an autonomous heat-seeking tank that triggers 4 fiery blasts!" }
    }
  },
  josuke: {
    id: "josuke", name: "Josuke Higashikata", part: "Part 4: Diamond is Unbreakable",
    color: "#1e3a8a", hair: "#0f172a", accent: "#ec4899", standName: "Crazy Diamond",
    standColor: "#f472b6", maxHp: 130, maxStam: 120, speed: 256, baseDmg: 17,
    skills: {
      Z: { name: "DORA Barrage", cd: 5.2, stam: 22, dmg: 7.5, type: "barrage", windup: 0.20, desc: "Crazy Diamond unleashes a blazing pink fist flurry." },
      X: { name: "Bearing Shot", cd: 6.5, stam: 22, dmg: 50, type: "line", windup: 0.28, desc: "Flicks a supersonic rifle-round ball bearing." },
      C: { name: "Restoration Wall", cd: 8.5, stam: 26, dmg: 54, type: "aoe_front", windup: 0.30, desc: "Shatters & reforms terrain to launch foes." },
      V: { name: "Dorarara Beatdown", cd: 13.0, stam: 35, dmg: 72, type: "ring", windup: 0.36, desc: "Explosive Stand shockwave that heals 15 HP on hit." },
      R: { name: "Unbreakable Fury", dmg: 17, type: "ult_barrage", desc: "Relentless Crazy Diamond rush + healing burst." }
    }
  },
  polnareff: {
    id: "polnareff", name: "Jean Pierre Polnareff", part: "Part 3: Stardust Crusaders",
    color: "#cbd5e1", hair: "#f8fafc", accent: "#38bdf8",
    standName: "Silver Chariot", standColor: "#e2e8f0",
    maxHp: 112, maxStam: 120, speed: 274, baseDmg: 15,
    skills: {
      Z: { name: "Hora Hora Rush", cd: 5.2, stam: 20, dmg: 9.5, type: "barrage", windup: 0.12, desc: "Blinding needle rapier barrage that deflects projectiles." },
      X: { name: "Shooting Star", cd: 6.4, stam: 22, dmg: 48, type: "dash_strike", windup: 0.14, desc: "Fires a wall-ricocheting rapier blade! Press [X] again to recall it." },
      C: { name: "Million Pricks", cd: 8.2, stam: 26, dmg: 44, type: "aoe_front", windup: 0.16, desc: "Sword-On: 130-deg Million Pricks fan. Blade-Off: Acrobatic Cyclone spin." },
      V: { name: "Chariot Parry", cd: 12.5, stam: 30, dmg: 96, type: "parry", windup: 0.10, desc: "Parry stance that negates hits & triggers a crit riposte." },
      R: { name: "Armor Off: Afterimage Waltz", cd: 0, stam: 45, dmg: 135, type: "armor_off", windup: 0.25, desc: "Sheds armor in a shrapnel burst for 8s of hyper-speed." }
    }
  },
  caesar: {
    id: "caesar", name: "Caesar Zeppeli", part: "Part 2: Battle Tendency",
    color: "#38bdf8", hair: "#fde047", accent: "#facc15",
    standName: "Hamon Bubble Arts", standColor: "#38bdf8",
    maxHp: 118, maxStam: 120, speed: 296, baseDmg: 16,
    skills: {
      Z: { name: "Shabon Launcher", cd: 5.4, stam: 22, dmg: 13, type: "bubble_stream", windup: 0.12, desc: "Streams iridescent Hamon soap bubbles!" },
      X: { name: "Shabon Cutter", cd: 6.2, stam: 22, dmg: 32, type: "bubble_cutter", windup: 0.14, desc: "Launches 3 spinning Hamon Bubble Discs!" },
      C: { name: "Shabon Trap", cd: 8.6, stam: 26, dmg: 46, type: "bubble_trap", windup: 0.16, desc: "Encases & stuns enemies in a giant Hamon Bubble!" },
      V: { name: "Hamon Bubble Barrier", cd: 13.5, stam: 34, dmg: 35, type: "bubble_barrier", windup: 0.10, desc: "Reflects projectiles & repels melee attackers!" },
      R: { name: "Crimson Bubble: Shabon Lens", cd: 0, stam: 50, dmg: 145, type: "shabon_lens", windup: 0.25, desc: "Suspends 6 lenses refracting solar beams!" }
    }
  },
  dio_p1: {
    id: "dio_p1", name: "Dio Brando (Part 1)", part: "Part 1: Phantom Blood",
    color: "#581c87", hair: "#facc15", accent: "#ef4444", standName: "Vampiric Essence",
    standColor: "#dc2966", maxHp: 122, maxStam: 115, speed: 296, baseDmg: 17,
    skills: {
      Z: { name: "Vampiric Ripper Flurry", cd: 5.2, stam: 22, dmg: 7.2, type: "barrage", windup: 0.20, desc: "Rapid vampiric claw barrage with built-in life steal." },
      X: { name: "Space Ripper Stingy Eyes", cd: 7.2, stam: 26, dmg: 52, type: "stingy_eyes", windup: 0.28, desc: "Fires twin high-pressure crimson eye-beams." },
      C: { name: "Vaporizing Freeze", cd: 8.5, stam: 26, dmg: 46, type: "cone", windup: 0.28, desc: "Chilling cone blast that freezes & slows enemies." },
      V: { name: "Carotid Blood-Drain", cd: 10.5, stam: 28, dmg: 96, type: "blood_drain", windup: 0.18, desc: "Lunges to pierce a foe's carotid artery, draining HP & granting 6.5s Vampiric Blood-High!" },
      R: { name: "Night of Windknight's Lot", cd: 24, dmg: 92, type: "ult_vampire", desc: "Unleashes a Stone-Mask eclipse pulse and cracks open 2.5D earthen graves, raising a pack of blood-siphoning Phantom Blood Ghouls!" }
    }
  },
  kars: {
    id: "kars", name: "Ultimate Lifeform Kars", part: "Part 2: Battle Tendency",
    color: "#1e1b4b", hair: "#4c1d95", accent: "#fde047", standName: "Brilliant Bone Blade",
    standColor: "#facc15", maxHp: 124, maxStam: 120, speed: 296, baseDmg: 17,
    skills: {
      Z: { name: "Light Mode Blade Flurry", cd: 5.0, stam: 22, dmg: 7.5, type: "barrage", windup: 0.20, desc: "Blinding rapid golden arm-blade slashes." },
      X: { name: "Wing-Storm Feathers", cd: 6.8, stam: 24, dmg: 24, type: "feather_volley", windup: 0.25, desc: "Fires 5 piercing golden razor-feather projectiles." },
      C: { name: "Brilliant Bone Double-Dash", cd: 8.5, stam: 26, dmg: 54, type: "blade_whirlwind", windup: 0.22, desc: "Spins in a blinding sawblade vortex, shredding foes & deflecting bullets!" },
      V: { name: "Bio-Swarm: Piranhas & Rats", cd: 11.5, stam: 34, dmg: 22, type: "bio_swarm", windup: 0.28, desc: "Mutates feathers into 6 homing piranhas & squirrels that shred enemies!" },
      R: { name: "100x Apex Hamon Ray", dmg: 140, type: "ult_kars", desc: "Dons the Aja-Infused Stone Mask and sweeps a controllable 100x solar Hamon beam toward your cursor!" }
    }
  }
};

const BOSS_ROSTER = [
  { id: "test_dummy", part: 1, wave: 0, name: "Strict Test Dummy (Training)", hp: 999999, dmg: 0, speed: 0, color: "#94a3b8", weapon: "dummy" },
  { id: "p1_5", part: 1, wave: 5, name: "Tarkus (Black Knight)", hp: 1500, dmg: 32, speed: 175, color: "#334155", weapon: "greatsword" },
  { id: "p1_10", part: 1, wave: 10, name: "Bruford (Danse Macabre)", hp: 2200, dmg: 38, speed: 225, color: "#1e3a8a", weapon: "hair" },
  { id: "p1_15", part: 1, wave: 15, name: "Wang Chan (Alchemist)", hp: 3000, dmg: 44, speed: 205, color: "#4d7c0f", weapon: "claws" },
  { id: "p1_20", part: 1, wave: 20, name: "Dio Brando (Vampire)", hp: 4200, dmg: 55, speed: 245, color: "#7e22ce", weapon: "vampire", isFinal: true },
  { id: "p2_5", part: 2, wave: 5, name: "Straizo (Space Ripper)", hp: 1500, dmg: 34, speed: 205, color: "#9333ea", weapon: "straizo" },
  { id: "p2_10", part: 2, wave: 10, name: "Santana (Rib Blades)", hp: 2200, dmg: 38, speed: 200, color: "#9a3412", weapon: "blades" },
  { id: "p2_15", part: 2, wave: 15, name: "Esidisi (Boiling Blood)", hp: 3000, dmg: 44, speed: 222, color: "#b91c1c", weapon: "flame" },
  { id: "p2_19", part: 2, wave: 19, name: "Wamuu (Sandstorm)", hp: 2750, dmg: 50, speed: 242, color: "#15803d", weapon: "wind" },
  { id: "p2_20", part: 2, wave: 20, name: "Ultimate Lifeform Kars", hp: 4200, dmg: 96, speed: 296, color: "#a21caf", weapon: "lightblade", isFinal: true },
  { id: "p3_5", part: 3, wave: 5, name: "Imposter Captain Tennille", hp: 1500, dmg: 38, speed: 215, color: "#0284c7", weapon: "bluemoon" },
  { id: "p3_10", part: 3, wave: 10, name: "Wheel of Fortune (ZZ)", hp: 2200, dmg: 42, speed: 245, color: "#991b1b", weapon: "car" },
  { id: "p3_15", part: 3, wave: 15, name: "Pet Shop (Horus)", hp: 3000, dmg: 46, speed: 296, color: "#38bdf8", weapon: "horus" },
  { id: "p3_19", part: 3, wave: 19, name: "Vanilla Ice (Cream)", hp: 2850, dmg: 54, speed: 250, color: "#581c87", weapon: "cream" },
  { id: "p3_20", part: 3, wave: 20, name: "DIO (The World)", hp: 4200, dmg: 96, speed: 270, color: "#ca8a04", weapon: "theworld", isFinal: true }
];

const UPGRADE_POOL = window.UPGRADE_POOL = [
  // COMMON (28-32 Lira • Balanced Incremental Gains)
  { id: "c_hp", name: "Hamon Breathing", rarity: "common", cost: 28, desc: "+18 Max HP.", apply: s => { s.bonusHp += 18; } },
  { id: "c_dmg", name: "Stand Precision", rarity: "common", cost: 32, desc: "+5% All Damage.", apply: s => { s.dmgMult += 0.05; } },
  { id: "c_stam", name: "Joestar Endurance", rarity: "common", cost: 28, desc: "+16 Max Stamina & +10% Regen.", apply: s => { s.bonusStam += 16; s.stamRegenMult += 0.10; } },
  { id: "c_spd", name: "Smokey's Footwork", rarity: "common", cost: 28, desc: "+7% Movement Speed.", apply: s => { s.speedMult += 0.07; } },

  // UNCOMMON (46-50 Lira • Balanced Mid-Tier Gains)
  { id: "u_hp", name: "Ripple Vigor", rarity: "uncommon", cost: 46, desc: "+32 Max HP & +1.0 HP/s Regen.", apply: s => { s.bonusHp += 32; s.hpRegen += 1.0; } },
  { id: "u_dmg", name: "Fighting Spirit", rarity: "uncommon", cost: 50, desc: "+5% All Damage & +5% Crit Chance (Cap 75%).", apply: s => { s.dmgMult += 0.05; s.critChance = Math.min(0.75, s.critChance + 0.05); } },
  { id: "u_cdr", name: "Stand Reflexes", rarity: "uncommon", cost: 48, desc: "-4% Skill Cooldowns (Cap 55%) & +14 Max Stamina.", apply: s => { s.cdr = Math.min(0.55, s.cdr + 0.04); s.bonusStam += 14; } },

  // RARE (70-76 Lira • Balanced Specialist Gains)
  { id: "r_regen", name: "Ripple Recovery", rarity: "rare", cost: 70, desc: "+2.2 HP Regen per second.", apply: s => { s.hpRegen += 2.2; } },
  { id: "r_lifesteal", name: "Stone Mask Essence", rarity: "rare", cost: 76, desc: "+3.5% Life Steal on all attacks.", apply: s => { s.lifeSteal += 0.035; } },
  { id: "r_cdr", name: "Stand Mastery", rarity: "rare", cost: 74, desc: "-7% Skill Cooldowns (Cap 55%).", apply: s => { s.cdr = Math.min(0.55, s.cdr + 0.07); } },
  { id: "r_crit", name: "Bizarre Resolve", rarity: "rare", cost: 72, desc: "+12% Critical Hit Chance (Cap 75%).", apply: s => { s.critChance = Math.min(0.75, s.critChance + 0.12); } },

  // EPIC (105-115 Lira • Balanced High-Tier Gains)
  { id: "e_deflect", name: "Bullet-Catching Barrage", rarity: "epic", maxCount: 1, cost: 110, desc: "[MAX 1] Your Z Barrage deflects & destroys enemy projectiles!", apply: s => { s.deflectBarrage = true; } },
  { id: "e_ult_rad", name: "Stand Overdrive Radius", rarity: "epic", maxCount: 3, cost: 110, desc: "[MAX 3] +25% Ultimate [R] Blast & Shockwave Radius.", apply: s => { s.ultRadiusMult += 0.25; } },
  { id: "e_overdrive", name: "Aja Stone Overdrive", rarity: "epic", maxCount: 5, cost: 110, desc: "[MAX 5] +12% Skill & Ultimate Damage (Z/X/C/V/R) & +10% Ult Charge.", apply: s => { s.skillDmgMult += 0.12; s.ultChargeMult += 0.10; } },
  { id: "e_hamon_step", name: "Hamon Footwork", rarity: "epic", maxCount: 3, cost: 110, desc: "[MAX 3] -14% Dash Cooldown & +10% Movement Speed.", apply: s => { s.dashCdMult = (s.dashCdMult || 1) * 0.86; s.speedMult += 0.10; } },
  { id: "e_crit_dmg", name: "Stand Precision", rarity: "epic", maxCount: 3, cost: 115, desc: "[MAX 3] +18% Critical Hit Damage & +6% Critical Hit Chance (Cap 75%).", apply: s => { s.critMult = (s.critMult || 1.75) + 0.18; s.critChance = Math.min(0.75, s.critChance + 0.06); } },
  { id: "e_stam_flow", name: "Ripple Stamina Flow", rarity: "epic", maxCount: 3, cost: 110, desc: "[MAX 3] +22% Stamina Regen & +18 Max Stamina.", apply: s => { s.stamRegenMult += 0.22; s.bonusStam += 18; } },
  { id: "e_dot_amp", name: "Serrated Stand Strike", rarity: "epic", maxCount: 3, cost: 115, desc: "[MAX 3] +22% Burn, Bleed & Poison DoT Damage.", apply: s => { s.burnMult = (s.burnMult || 1) + 0.22; s.bleedMult = (s.bleedMult || 1) + 0.22; s.poisonMult = (s.poisonMult || 1) + 0.22; } },
  { id: "e_lira_magnet", name: "Harvest Fortune", rarity: "epic", maxCount: 2, cost: 110, desc: "[MAX 2] +18% Lira Drops & +120px Lira Pickup Radius.", apply: s => { s.liraMult = (s.liraMult || 1) + 0.18; s.pickupRadius = (s.pickupRadius || 70) + 120; } },
  { id: "l_ts_boost", name: "Chrono Dominion", rarity: "legendary", maxCount: 3, chars: ["jotaro", "dio"], cost: 196, desc: "[MAX 3] +1.2s Time Stop duration & +15% Time Stop [V] radius.", apply: s => { s.tsBonus += 1.2; s.vRadiusMult += 0.15; } },
  { id: "l_barrage", name: "Endless Rush & Heavy Finisher", rarity: "legendary", maxCount: 3, cost: 155, desc: "[MAX 3] +0.22s [Z] Barrage duration, +18% barrage dmg, & +50% Heavy Finisher dmg/knockback.", apply: s => { s.barrageBonus += 0.22; s.barrageDmgMult += 0.18; s.finisherMult = (s.finisherMult || 1) + 0.50; } },
  { id: "l_skill_arsenal", name: "Overdrive Arsenal", rarity: "legendary", maxCount: 2, cost: 196, desc: "[MAX 2] +16% Skill & Ultimate Damage (Z/X/C/V/R) & -8% Skill Cooldowns (Cap 55%).", apply: s => { s.skillDmgMult += 0.16; s.cdr = Math.min(0.55, s.cdr + 0.08); } },
  { id: "l_menacing_force", name: "Menacing Pressure", rarity: "legendary", maxCount: 2, cost: 196, desc: "[MAX 2] +25% Knockback & Wall-Splat Impact Damage.", apply: s => { s.kbDmgMult = (s.kbDmgMult || 1) + 0.25; } },
  { id: "l_vamp_surge", name: "Vampiric Surge", rarity: "legendary", maxCount: 2, cost: 196, desc: "[MAX 2] +3.0% Life Steal on all attacks & +28 Max HP.", apply: s => { s.lifeSteal += 0.03; s.bonusHp += 28; } },
  { id: "l_jon_z", name: "LEGENDARY [Z]: Sunlight Yellow Flurry", rarity: "legendary", maxCount: 3, char: "jonathan", cost: 196, desc: "[MAX 3] Jonathan [Z]: +0.22s Sunlight Yellow Overdrive duration & +20% flurry damage.", apply: s => { s.barrageBonus += 0.22; s.barrageDmgMult += 0.20; } },
  { id: "l_jon_x", name: "LEGENDARY [X]: Dislocating Zoom Overdrive", rarity: "legendary", maxCount: 3, char: "jonathan", cost: 196, desc: "[MAX 3] Jonathan [X]: +45% Zoom Punch reach & +50% Hamon Burn damage.", apply: s => { s.aoeScale += 0.45; s.burnMult += 0.50; } },
  { id: "l_jon_c", name: "LEGENDARY [C]: Scarlet Overdrive Inferno", rarity: "legendary", maxCount: 3, char: "jonathan", cost: 196, desc: "[MAX 3] Jonathan [C]: +40% Scarlet Overdrive reach & +25% skill damage.", apply: s => { s.aoeScale += 0.40; s.skillDmgMult += 0.25; } },
  { id: "l_jon_v", name: "LEGENDARY [V]: Turquoise Ripple Nova", rarity: "legendary", maxCount: 3, char: "jonathan", cost: 196, desc: "[MAX 3] Jonathan [V]: +40% Turquoise Overdrive radius & +1.0s longer stun.", apply: s => { s.vRadiusMult += 0.40; s.tsBonus += 1.0; } },

  // Diavolo (King Crimson)
  { id: "l_diav_z", evoReq: false, name: "LEGENDARY [Z]: Crimson Execution Flurry", rarity: "legendary", maxCount: 3, char: "diavolo", cost: 196, desc: "[MAX 3] Diavolo [Z]: +0.22s Crimson Rush barrage duration, +20% barrage dmg & +28% Guillotine finisher dmg.", apply: s => { s.barrageBonus += 0.22; s.barrageDmgMult += 0.20; s.diavZRank = (s.diavZRank || 0) + 1; } },
  { id: "l_diav_x", evoReq: false, name: "LEGENDARY [X]: Arterial Impale Surge", rarity: "legendary", maxCount: 3, char: "diavolo", cost: 196, desc: "[MAX 3] Diavolo [X]: +25% Gut-Impale Donut dmg, +40% heavy bleed dmg & -1.0s [X] CD.", apply: s => { s.diavXRank = (s.diavXRank || 0) + 1; } },
  { id: "l_diav_c", evoReq: false, name: "LEGENDARY [C]: Epitaph Crimson Premonition", rarity: "legendary", maxCount: 3, char: "diavolo", cost: 196, desc: "[MAX 3] Diavolo [C]: +1 Epitaph auto-dodge charge, +24% Ambush Chop dmg & -1.2s [C] CD.", apply: s => { s.diavCRank = (s.diavCRank || 0) + 1; } },
  { id: "l_diav_v", evoReq: false, name: "LEGENDARY [V]: Colosseum Pillar Cataclysm", rarity: "legendary", maxCount: 3, char: "diavolo", cost: 196, desc: "[MAX 3] Diavolo [V]: +26% Roman Pillar / Court dmg, +28px shatter radius, +1.35s Court Zone duration & faster pillar expansion (-1.0s [V] CD).", apply: s => { s.diavVRank = (s.diavVRank || 0) + 1; } },
  { id: "uq_diav_epitaph", evoReq: false, name: "UNIQUE: Epitaph's Absolute Premonition", rarity: "unique", maxCount: 1, char: "diavolo", cost: 225, desc: "Epitaph dodges teleport behind the attacker for a Deadly Chop; Hold [C] consumes all active dodges (+45% Chop dmg/charge); active dodges boost [R] Time Erase attacks (+25%/charge)!", apply: s => { s.uq_diav_epitaph = true; } },
  { id: "uq_diav_court", evoReq: false, name: "UNIQUE: Crimson King's Court", rarity: "unique", maxCount: 1, char: "diavolo", cost: 225, desc: "[V] places 4 tethered Pillars forming a Time-Erase Zone with an Afterimage KC; M1 Hit-3 fires a 220px Blood-Blind Slash; Dashing leaves an exploding Temporal Mirage!", apply: s => { s.uq_diav_court = true; } },
  { id: "l_kcr_z", evoReq: true, name: "LEGENDARY [Z]: Sovereign Autonomous Rush", rarity: "legendary", maxCount: 3, char: "diavolo", cost: 196, desc: "[MAX 3] KCR [Z]: +0.35s Autonomous Rush, +25% rush dmg, +20px slash reach & -1.2s [Z] CD.", apply: s => { s.barrageBonus = (s.barrageBonus || 0) + 0.35; s.barrageDmgMult = (s.barrageDmgMult || 1) + 0.25; s.kcrZRank = (s.kcrZRank || 0) + 1; } },
  { id: "l_kcr_x", evoReq: true, name: "LEGENDARY [X]: Void Armory Mastery", rarity: "legendary", maxCount: 3, char: "diavolo", cost: 196, desc: "[MAX 3] KCR [X]: +22% Void Weapon M1 dmg, +12% faster Weapon M1 speed & swapping empowers next M1 (+35% burst)!", apply: s => { s.kcrXRank = (s.kcrXRank || 0) + 1; } },
  { id: "l_kcr_c", evoReq: true, name: "LEGENDARY [C]: Wormhole Event Horizon", rarity: "legendary", maxCount: 3, char: "diavolo", cost: 196, desc: "[MAX 3] KCR [C]: +50px Wormhole blink/yank range, portals pulse void dmg, Yank pulls +1 extra foe & -1.2s [C] CD.", apply: s => { s.kcrCRank = (s.kcrCRank || 0) + 1; } },
  { id: "l_kcr_v", evoReq: true, name: "LEGENDARY [V]: Ascended Spatial Arts", rarity: "legendary", maxCount: 3, char: "diavolo", cost: 196, desc: "[MAX 3] KCR [V]: +26% Weapon [V] dmg & -1.2s CD on all 4 weapons (+Pentagram size, +Lance Rip len, +Scythe heal, +Hammer pillar)!", apply: s => { s.kcrVRank = (s.kcrVRank || 0) + 1; } },
  { id: "uq_kcr_sovereign", unique: true, evoReq: true, name: "UNIQUE: Six-Relic Sovereign", rarity: "unique", maxCount: 1, char: "diavolo", cost: 225, desc: "[X] unlocks Starlight Bow & Abyssal Dagger (6 weapons); KCR co-wields & swings your previous weapon! Overusing 1 weapon causes Fatigue, while cycling all 6 unleashes Omni-Relic Cataclysm!", apply: s => { s.uq_kcr_sovereign = true; } },
  { id: "uq_kcr_predator", unique: true, evoReq: true, name: "UNIQUE: Subspace Predator", rarity: "unique", maxCount: 1, char: "diavolo", cost: 225, desc: "C-Yank drags foes into Subspace before slamming them down; casting [V] near a Wormhole amplifies it +30%; [R] becomes a 5s Infinite Cathedral Domain with 1.2s clapping-wall blinks!", apply: s => { s.uq_kcr_predator = true; } },
  // Joseph Joestar
  { id: "l_jos_z", name: "LEGENDARY [Z]: Thorny Whip Flurry", rarity: "legendary", maxCount: 3, char: "joseph", cost: 196, desc: "[MAX 3] Joseph [Z]: +0.22s Hermit Barrage duration & +20% whip damage.", apply: s => { s.barrageBonus += 0.22; s.barrageDmgMult += 0.20; } },
  { id: "l_jos_x", name: "LEGENDARY [X]: Clacker Storm", rarity: "legendary", maxCount: 3, char: "joseph", cost: 196, desc: "[MAX 3] Joseph [X]: Throws +2 extra connected Clacker sets & +20% speed.", apply: s => { s.extraProj += 2; s.speedMult += 0.10; } },
  { id: "l_jos_c", name: "LEGENDARY [C]: Electric Bramble Snare", rarity: "legendary", maxCount: 3, char: "joseph", cost: 196, desc: "[MAX 3] Joseph [C]: +40% Hamon Vine Snare reach & +0.9s longer root stun.", apply: s => { s.aoeScale += 0.40; s.tsBonus += 0.9; } },
  { id: "l_jos_v", name: "LEGENDARY [V]: Scarlet Whip Cleave", rarity: "legendary", maxCount: 3, char: "joseph", cost: 196, desc: "[MAX 3] Joseph [V]: +40% Hermit Whip Slash reach & +1.0s longer Hamon stun.", apply: s => { s.aoeScale += 0.40; s.tsBonus += 1.0; } },

  // Yoshikage Kira (Part 4)
  { id: "l_kosaku_z", name: "LEGENDARY [Z]: Compressed Cluster Barrage", rarity: "legendary", maxCount: 3, char: "kira", evoReq: true, cost: 196, desc: "[MAX 3] Kosaku [Z]: +0.22s Barrage duration, +20% Barrage dmg, +1 Max Bomb Stack cap & +18% Cluster Bomb dmg.", apply: s => { s.barrageBonus += 0.22; s.barrageDmgMult += 0.20; s.kosZRank = (s.kosZRank || 0) + 1; } },
  { id: "l_kosaku_x", name: "LEGENDARY [X]: Stray Cat Vacuum Torpedo", rarity: "legendary", maxCount: 3, char: "kira", evoReq: true, cost: 196, desc: "[MAX 3] Kosaku [X]: +30% Stray Cat Bubble dmg, +28% speed & homing, +1 extra Bomb Stack on hit & -1.0s [X] CD.", apply: s => { s.kosXRank = (s.kosXRank || 0) + 1; s.skillDmgMult += 0.12; } },
  { id: "l_kosaku_c", name: "LEGENDARY [C]: Brutal Pavement Execution", rarity: "legendary", maxCount: 3, char: "kira", evoReq: true, cost: 196, desc: "[MAX 3] Kosaku [C]: +32% Skull-Smash dmg, +120px dash grab reach, +24px slam splash radius & -1.2s [C] CD.", apply: s => { s.kosCRank = (s.kosCRank || 0) + 1; s.skillDmgMult += 0.12; } },
  { id: "l_kosaku_v", name: "LEGENDARY [V]: Chain-Reaction Detonator", rarity: "legendary", maxCount: 3, char: "kira", evoReq: true, cost: 196, desc: "[MAX 3] Kosaku [V]: +28% Primary & Cluster Detonation dmg, +22px Cluster blast radius & -0.6s [V] CD.", apply: s => { s.kosVRank = (s.kosVRank || 0) + 1; s.skillDmgMult += 0.12; } },
  { id: "l_kira_z", evoReq: false, name: "LEGENDARY [Z]: SHIBOBOBO!! Overdrive", rarity: "legendary", maxCount: 3, char: "kira", cost: 196, desc: "[MAX 3] Kira [Z]: +0.22s SHIBOBOBO!! barrage duration, +20% barrage dmg & -1.0s [Z] CD.", apply: s => { s.barrageBonus += 0.22; s.barrageDmgMult += 0.20; s.kiraZRank = (s.kiraZRank || 0) + 1; } },
  { id: "l_kira_x", evoReq: false, name: "LEGENDARY [X]: Surgical Chest Impale", rarity: "legendary", maxCount: 3, char: "kira", cost: 196, desc: "[MAX 3] Kira [X]: +35% Impale & Bleed dmg, +2.0s Hemorrhage duration & -1.0s [X] CD.", apply: s => { s.kiraXRank = (s.kiraXRank || 0) + 1; s.skillDmgMult += 0.15; } },
  { id: "l_kira_c", evoReq: false, name: "LEGENDARY [C]: High-Yield Coin Arsenal", rarity: "legendary", maxCount: 3, char: "kira", cost: 196, desc: "[MAX 3] Kira [C]: Scatters +2 extra 100-Yen Bomb Coins (8/10/12), +2 max active coin cap & +30% coin blast dmg.", apply: s => { s.kiraCRank = (s.kiraCRank || 0) + 1; s.skillDmgMult += 0.15; } },
  { id: "l_kira_v", evoReq: false, name: "LEGENDARY [V]: Hair-Trigger Vaporization", rarity: "legendary", maxCount: 3, char: "kira", cost: 196, desc: "[MAX 3] Kira [V]: +35% Primary Bomb blast dmg, +25% explosion radius & -0.5s [V] CD.", apply: s => { s.kiraVRank = (s.kiraVRank || 0) + 1; s.skillDmgMult += 0.15; } },
  { id: "uq_kosaku_straycat", unique: true, name: "UNIQUE: Stray Cat Fusion", rarity: "unique", maxCount: 1, char: "kira", evoReq: true, cost: 225, desc: "[X] splits into 3 homing Air-Mines that pull enemies in (105px) before blasting; [Z] fires wind-cutter crescents and reflects enemy projectiles.", apply: s => { s.kosStrayUq = true; } },
  { id: "uq_kosaku_bites", unique: true, name: "UNIQUE: Bites the Dust", rarity: "unique", maxCount: 1, char: "kira", evoReq: true, cost: 225, desc: "[C] turns Killer Queen into a living bomb (rewinding nearby foes and triggering free Cluster blasts on hit); [R] leaves a 7.5s Temporal Phantom that mirrors [Z], [X], and [V].", apply: s => { s.kosBitesUq = true; } },
  { id: "uq_kira_chain", evoReq: false, name: "UNIQUE: Bomb Chain", rarity: "unique", maxCount: 1, char: "kira", cost: 225, desc: "Detonations trigger 3 knockback cluster blasts (32% dmg) and secondary chain-blasts (45% dmg) up to 4 Bomb Coins; M1s turn props into live bombs.", apply: s => { s.kiraChain = true; } },
  { id: "uq_kira_heartattack", unique: true, evoReq: false, name: "UNIQUE: Sheer Heart Attack", rarity: "unique", maxCount: 1, char: "kira", cost: 225, desc: "[X] deploys a mini Sheer Heart Attack (4.5s, 3 blasts).", apply: s => { s.kiraHeartAttack = true; } },
  { id: "l_giorno_z", evoReq: false, name: "LEGENDARY [Z]: Sunburst Vine Finisher", rarity: "legendary", maxCount: 3, char: "giorno", cost: 196, desc: "[MAX 3] [Z] +0.2s Rush, +15% dmg & 1/2/3 Vine Pillars. [TIMBER KICK: +2 kicks/rank on M1 Kick Flurry!]", apply: s => { s.l_giorno_z = (s.l_giorno_z || 0) + 1; s.barrageBonus = (s.barrageBonus || 0) + 0.20; s.barrageDmgMult = (s.barrageDmgMult || 1) + 0.15; } },
  { id: "l_giorno_x", evoReq: false, name: "LEGENDARY [X]: Pit-Viper Brood & Venom", rarity: "legendary", maxCount: 3, char: "giorno", cost: 196, desc: "[MAX 3] [X] +1 Viper/rank, +0.3s snare & venom. [MENAGERIE: Scorpions gain +1 sting, +6 dmg & inflict venom!]", apply: s => { s.l_giorno_x = (s.l_giorno_x || 0) + 1; s.skillDmgMult = (s.skillDmgMult || 1) + 0.14; } },
  { id: "l_giorno_c", evoReq: false, name: "LEGENDARY [C]: Sanctuary Boughs & Meteor Vault", rarity: "legendary", maxCount: 3, char: "giorno", cost: 196, desc: "[MAX 3] [C] TREE: Canopy heals 5/7/9 HP/s & buffs Vault Slam | LION: Roar heals 6/9/12 HP, +18% spd & [C] Pounce grants i-frames!", apply: s => { s.l_giorno_c = (s.l_giorno_c || 0) + 1; s.skillDmgMult = (s.skillDmgMult || 1) + 0.14; } },
  { id: "l_giorno_v", evoReq: false, name: "LEGENDARY [V]: Dual Life Mastery", rarity: "legendary", maxCount: 3, char: "giorno", cost: 196, desc: "[MAX 3] [V] +8 heal/Armor/Bugs (Still) & +0.7s Soul/+8% Res (Move). [MENAGERIE: +1 Monarch/rank & Monarchs siphon HP/Stam!]", apply: s => { s.l_giorno_v = (s.l_giorno_v || 0) + 1; s.skillDmgMult = (s.skillDmgMult || 1) + 0.14; } },
  { id: "uq_giorno_lifeshot", unique: true, evoReq: false, name: "UNIQUE: Golden Menagerie", rarity: "unique", maxCount: 1, char: "giorno", cost: 225, desc: "[X] spawns 2 scuttling Golden Scorpions, [C] becomes a Savanna Lion & [V] spawns 3 homing Monarchs!", apply: s => { s.uq_giorno_lifeshot = true; } },
  { id: "uq_giorno_7page", unique: true, evoReq: false, name: "UNIQUE: Timber Kick & 10-Page Kick Rush", rarity: "unique", maxCount: 1, char: "giorno", cost: 225, desc: "M1 Hit-3 triggers a 5-hit Stand Kick Flurry, M1/[C] near your Tree kicks it across the map, and [R] adds a 3-Page Kick Barrage!", apply: s => { s.uq_giorno_7page = true; } },
{ id: "l_ger_z", evoReq: true, name: "LEGENDARY [Z]: Sovereign Crescent Overdrive", rarity: "legendary", maxCount: 3, char: "giorno", cost: 196, desc: "[MAX 3] GER [Z]: +0.2s Rush, +15% dmg & uppercut fires 1/2/3 piercing Golden-Violet Crescent Waves.", apply: s => { s.l_giorno_z = (s.l_giorno_z || 0) + 1; s.barrageBonus = (s.barrageBonus || 0) + 0.20; s.barrageDmgMult = (s.barrageDmgMult || 1) + 0.15; } },
  { id: "l_ger_x", evoReq: true, name: "LEGENDARY [X]: Prism Refraction & Scorpion Swarm", rarity: "legendary", maxCount: 3, char: "giorno", cost: 196, desc: "[MAX 3] GER [X]: +9 Beam dmg, +70px range, refracts chain lasers to nearby foes & +1 Venom Scorpion/rank.", apply: s => { s.l_giorno_x = (s.l_giorno_x || 0) + 1; s.skillDmgMult = (s.skillDmgMult || 1) + 0.14; } },
  { id: "l_ger_c", evoReq: true, name: "LEGENDARY [C]: Causality Collapse", rarity: "legendary", maxCount: 3, char: "giorno", cost: 196, desc: "[MAX 3] GER [C]: -1.5s RTZ CD/rank, +12 rewind dmg, +5 heal, +45px warp radius & post-stun slow.", apply: s => { s.l_giorno_c = (s.l_giorno_c || 0) + 1; s.skillDmgMult = (s.skillDmgMult || 1) + 0.14; } },
  { id: "l_ger_v", evoReq: true, name: "LEGENDARY [V]: Edenic Over-Life Surge", rarity: "legendary", maxCount: 3, char: "giorno", cost: 196, desc: "[MAX 3] GER [V]: +11 Wave dmg, +5 heal, +35px range, 4s Life-Armor & 2/3/4 orbiting Golden Lotus Orbs.", apply: s => { s.l_giorno_v = (s.l_giorno_v || 0) + 1; s.skillDmgMult = (s.skillDmgMult || 1) + 0.14; } },
{ id: "uq_ger_arsenal", unique: true, evoReq: true, name: "UNIQUE: Living Arsenal", rarity: "unique", maxCount: 1, char: "giorno", cost: 225, desc: "Enemy projectiles (<6) & 3rd M1s grant Stag Beetles (max 6). Beetles cleave on M1s, blitz on [Z]/[R], double on [C], fuse into [X] 3-Beam Railgun & erupt [V] Overheal Swarm!", apply: s => { s.uq_ger_arsenal = true; } },
  { id: "uq_ger_autonomous", unique: true, evoReq: true, name: "UNIQUE: Autonomous Requiem", rarity: "unique", maxCount: 1, char: "giorno", cost: 225, desc: "Lethal hits auto-trigger RTZ (45% HP + 120 dmg counter). [C] detaches GER for 6s to intercept threats & crossfire [Z]/[X]. [R] cursor-blinks & resets [C] on kill!", apply: s => { s.uq_ger_autonomous = true; } },
  { id: "l_ringo_z", name: "LEGENDARY [Z]: Colt Peacemaker", rarity: "legendary", maxCount: 3, char: "ringo", cost: 196, desc: "[MAX 3] +1 Fanned Round, tighter cone, +18% Barrage dmg & Bleed! (BRAWL: +20% Shovel M1 dmg/stack | WATCH: +1 round & +18% Phantom Clone dmg/stack!)", apply: s => { window._rUpg = s; s.ringoZRank = (s.ringoZRank || 0) + 1; s.barrageDmgMult += 0.18; } },
  { id: "l_ringo_x", name: "LEGENDARY [X]: Trick-Shot Geometry", rarity: "legendary", maxCount: 3, char: "ringo", cost: 196, desc: "[MAX 3] +2 Auto-Ricochets (+18% dmg/bounce) & +15% Skill Dmg! (BRAWL: +22% [X->X] Shovel dmg & +14px arc | WATCH: Phantom Clone shots ricochet +1x/stack!)", apply: s => { window._rUpg = s; s.ringoXRank = (s.ringoXRank || 0) + 1; s.skillDmgMult += 0.15; } },
  { id: "l_ringo_c", name: "LEGENDARY [C]: Stoic Gunfighter", rarity: "legendary", maxCount: 3, char: "ringo", cost: 196, desc: "[MAX 3] +0.16s Parry window, +35% Execution dmg & Stamina refund! (BRAWL: Scales [C->C] Choke +1 round | WATCH: Parries cut Fatal-Rewind CD by 2.5s/stack!)", apply: s => { window._rUpg = s; s.ringoCRank = (s.ringoCRank || 0) + 1; s.skillDmgMult += 0.15; } },
  { id: "l_ringo_v", name: "LEGENDARY [V]: Memory of the Orchard", rarity: "legendary", maxCount: 3, char: "ringo", cost: 196, desc: "[MAX 3] +10% Mandom HP restore, longer Deja Vu & Paradox blast! (BRAWL: +12% Lifesteal on Shovel/Choke | WATCH: +2.0s Clone duration & +15% [R] splash/stack!)", apply: s => { window._rUpg = s; s.ringoVRank = (s.ringoVRank || 0) + 1; s.cdr = Math.min(0.45, (s.cdr || 0) + 0.06); } },
  { id: "u_ringo_brawl", name: "UNIQUE: Dirty Orchard Brawl", rarity: "unique", maxCount: 1, char: "ringo", cost: 225, desc: "[CHOOSE 1 UNIQUE] [X] & [C] gain combo recasts: [X->X] swings an Iron Orchard Shovel (shatters projectiles & 1.3s stun); [C->C / Parry] grabs, chokes & blasts point-blank! BONUS: +25% CQC dmg (<175px), CQC kills refund 2s CD & [M1] while reloading unleashes a 3-Hit Shovel Combo that reloads on Hit 3!", apply: s => { window._rUpg = s; s.ringoBrawl = true; s.skillDmgMult += 0.15; } },
  { id: "u_ringo_watch", name: "UNIQUE: The Watch Never Stops", rarity: "unique", maxCount: 1, char: "ringo", cost: 225, desc: "[CHOOSE 1 UNIQUE] Fatal damage rewinds 6s to 96% HP (1x/wave) & -25% [V] CD (100% heal + Phantom Clone)! BONUS: Supercharges [R] True Man's World (+45% Ult dmg, 396px 55% Deja Vu shockwave, 2 Phantom Clones & Time-Shatter Cutscene VFX)!", apply: s => { window._rUpg = s; s.ringoWatch = true; s.cdr = Math.min(0.45, (s.cdr || 0) + 0.08); } },
  { id: "l_koichi_z", name: "LEGENDARY [Z]: Echoing Momentum", rarity: "legendary", maxCount: 3, char: "koichi", cost: 196, desc: "[MAX 3 | CHANGES BY ACT & BUFFS ULT] ACT 0: +1.3s Barrel Roll & reflects shots | ACT 1: +0.75s Auto-Imprint Pilot trail, faster drop rate, +22% speed & +1 Shield | ACT 2: +1 extra WHOOSH Wind-Scythe | ACT 3: +0.22s Barrage & +18% Barrage dmg!", apply: s => { window._kUpg = s; s.koichiZRank = (s.koichiZRank || 0) + 1; s.barrageBonus += 0.22; s.barrageDmgMult += 0.18; } },
  { id: "l_koichi_x", name: "LEGENDARY [X]: Amplified Frequency", rarity: "legendary", maxCount: 3, char: "koichi", cost: 196, desc: "[MAX 3 | CHANGES BY ACT & BUFFS ULT] ACT 0: Dashing drops explosive Egg Shockwaves | ACT 1: Auto & [X] Imprints arm instantly, +20% blast AoE & -5 [X] stam | ACT 2: +1 extra SIZZLE Brand & +2 Pinball bounces | ACT 3: THREE FREEZE chains to +1 nearby foe!", apply: s => { window._kUpg = s; s.koichiXRank = (s.koichiXRank || 0) + 1; s.skillDmgMult += 0.15; } },
  { id: "l_koichi_c", name: "LEGENDARY [C]: Reverb Aftershock", rarity: "legendary", maxCount: 3, char: "koichi", cost: 196, desc: "[MAX 3 | CHANGES BY ACT & BUFFS ULT] ACT 0: M1s fire Sonic Egg waves & +40% Ult gain | ACT 1: -1.0s [C] CD & +25% Aftershock echo blast | ACT 2: Word Combos refund 15% CDs & +30% BOING dmg | ACT 3: +25% Beatdown dmg & +30px Dunk AoE!", apply: s => { window._kUpg = s; s.koichiCRank = (s.koichiCRank || 0) + 1; s.skillDmgMult += 0.15; } },
  { id: "l_koichi_v", name: "LEGENDARY [V]: Harmonic Resonance", rarity: "legendary", maxCount: 3, char: "koichi", cost: 196, desc: "[MAX 3 | CHANGES BY ACT & BUFFS ULT] +12% Move Speed! ACT 0: +12% Shell Defense | ACT 1: +140px Pilot Leash range | ACT 2: +20% Word Combo AoE & dmg | ACT 3: -1.0s [V] Pile-Driver CD & +25% Slam AoE!", apply: s => { window._kUpg = s; s.koichiVRank = (s.koichiVRank || 0) + 1; s.speedMult = (s.speedMult || 1) + 0.12; s.aoeScale = (s.aoeScale || 1) + 0.15; } },
  { id: "uq_koichi_actlock", name: "UNIQUE: True Resolve", rarity: "unique", maxCount: 1, char: "koichi", cost: 225, desc: "Locks your current ACT with +35% Skill Dmg, -28% CDs, and a unique Ultimate: ACT 0 Colossal Egg, ACT 1 50dB Mind Shatter, ACT 2 Triple-Word Hurricane, or ACT 3 1,000G Event Horizon.", apply: s => { window._kUpg = s; s.koichiActLock = true; s.skillDmgMult += 0.35; } },
  { id: "uq_koichi_reliable", name: "UNIQUE: A Truly Reliable Guy", rarity: "unique", maxCount: 1, char: "koichi", cost: 225, desc: "Removes Wave 2/6/10 evolution gates, refunds 45% Ult on evolving, and keeps past ACTs active (3rd M1 pops an Armed Sound Imprint; dashing drops a SIZZLE or BOING trap).", apply: s => { window._kUpg = s; s.koichiReliable = true; s.skillDmgMult += 0.20; } },
  // Josuke Higashikata (Part 4)
  { id: "l_jos4_z", name: "LEGENDARY [Z]: DORARARARA!! Overdrive", rarity: "legendary", maxCount: 3, char: "josuke", cost: 196, desc: "[MAX 3] Josuke [Z]: +0.22s barrage duration, +20% dmg & +2 HP healed on finisher.", apply: s => { s.barrageBonus += 0.22; s.barrageDmgMult += 0.20; s.jos4ZRank = (s.jos4ZRank || 0) + 1; } },
  { id: "l_jos4_x", name: "LEGENDARY [X]: Rifle-Caliber Bearing", rarity: "legendary", maxCount: 3, char: "josuke", cost: 196, desc: "[MAX 3] Josuke [X]: +35% Bearing Shot dmg, +25% speed/width & -1.0s [X] CD.", apply: s => { s.jos4XRank = (s.jos4XRank || 0) + 1; s.skillDmgMult += 0.15; } },
  { id: "l_jos4_c", name: "LEGENDARY [C]: Floor-Ripper Bastion", rarity: "legendary", maxCount: 3, char: "josuke", cost: 196, desc: "[MAX 3] Josuke [C]: +30% Wall/Tower HP & width, +35% shrapnel dmg & +0.4s stun.", apply: s => { s.jos4CRank = (s.jos4CRank || 0) + 1; s.skillDmgMult += 0.15; } },
  { id: "l_jos4_v", name: "LEGENDARY [V]: Heart-Seeking Glass Storm", rarity: "legendary", maxCount: 3, char: "josuke", cost: 196, desc: "[MAX 3] Josuke [V]: +2 extra homing shards per rank, +25% shard dmg & +0.35s stun.", apply: s => { s.jos4VRank = (s.jos4VRank || 0) + 1; s.skillDmgMult += 0.15; } },
  { id: "uq_jos4_sniper", name: "UNIQUE: Morioh Sniper Tower", rarity: "unique", maxCount: 1, char: "josuke", cost: 225, desc: "[C] builds an elevated Watchtower (7s) with 6 Railgun Bearing rounds; fire full-screen Railgun shots via M1/[X] (collapses into 12 boulders).", apply: s => { s.jos4Sniper = true; } },
  { id: "uq_jos4_heartbreaker", name: "UNIQUE: Blood-Sample Homing", rarity: "unique", maxCount: 1, char: "josuke", cost: 225, desc: "[X] and [V] tag foes with Blood Trackers (4s); M1/[Z] fires free homing shards at tagged foes, [X] splits into 3 shards, and [R] mirrors 100% dmg.", apply: s => { s.jos4Heart = true; } },
  // Joseph Joestar (Part 3)
  { id: "l_jos3_z", name: "LEGENDARY [Z]: Thorny Whip Flurry", rarity: "legendary", maxCount: 3, char: "joseph_p3", cost: 196, desc: "[MAX 3] Old Joseph [Z]: +0.22s bullwhip flurry duration, +20% reach & +20% dmg.", apply: s => { s.barrageBonus += 0.22; s.barrageDmgMult += 0.20; s.jos3ZRank = (s.jos3ZRank || 0) + 1; } },
  { id: "l_jos3_x", name: "LEGENDARY [X]: Hermit Spider-Dropkick", rarity: "legendary", maxCount: 3, char: "joseph_p3", cost: 196, desc: "[MAX 3] Old Joseph [X]: +25% grapple/dropkick range, +30% dmg & -1.0s [X] CD.", apply: s => { s.jos3XRank = (s.jos3XRank || 0) + 1; s.skillDmgMult += 0.15; } },
  { id: "l_jos3_c", name: "LEGENDARY [C]: Electric Bramble Snare", rarity: "legendary", maxCount: 3, char: "joseph_p3", cost: 196, desc: "[MAX 3] Old Joseph [C]: +30% web radius, +0.9s root stun & +1 extra Hamon pulse.", apply: s => { s.jos3CRank = (s.jos3CRank || 0) + 1; s.tsBonus += 0.9; } },
  { id: "l_jos3_v", name: "LEGENDARY [V]: Prophetic Bind", rarity: "legendary", maxCount: 3, char: "joseph_p3", cost: 196, desc: "[MAX 3] Old Joseph [V]: +0.22s divination window, +35% crush dmg & 45% CD refund on interrupt.", apply: s => { s.jos3VRank = (s.jos3VRank || 0) + 1; s.skillDmgMult += 0.15; } },
  { id: "uq_jos3_tesla", name: "UNIQUE: Living Hamon Tesla", rarity: "unique", maxCount: 1, char: "joseph_p3", cost: 225, desc: "Snared and marked enemies link via thorny brambles (230px), arcing 80% of Hamon/[Z]/[V] damage across all linked foes; +1.8s [C] Web duration.", apply: s => { s.jos3Tesla = true; } },
  { id: "uq_jos3_roadtrip", name: "UNIQUE: Stardust Roadtrip", rarity: "unique", maxCount: 1, char: "joseph_p3", cost: 225, desc: "Landing [X] primes Hit 3 Haymaker + 25% move/attack speed (3s); [R] Cadillac lasts +1.4s with auto-zapping bumper coils and refunds 1.5s [X]/[V] CD on hit.", apply: s => { s.jos3Roadtrip = true; } },
  // Jotaro Kujo
  { id: "l_jp4_z", name: "LEGENDARY [Z]: Morioh Mentor's Precision", rarity: "legendary", maxCount: 3, char: "jotaro", evoReq: true, cost: 196, desc: "[MAX 3] Jotaro P4 [Z]: +0.22s Barrage duration, +20% Barrage dmg, and every 5th Barrage hit on Kneeling/Time-Stopped foes erupts a 75px cyan shockwave!", apply: s => { s.barrageBonus += 0.22; s.barrageDmgMult += 0.20; s.jp4ZRank = (s.jp4ZRank || 0) + 1; } },
  { id: "l_jp4_x", name: "LEGENDARY [X]: Rifleman's Bearing Pouch", rarity: "legendary", maxCount: 3, char: "jotaro", evoReq: true, cost: 196, desc: "[MAX 3] Jotaro P4 [X]: +1 Split-Bearing projectile (+10% total volley dmg/rank), +2 pierce, -0.35s [X] CD & guaranteed smart wall-ricochets (+1 bounce/rank)!", apply: s => { s.jp4XRank = (s.jp4XRank || 0) + 1; } },
  { id: "l_jp4_c", name: "LEGENDARY [C]: Spine-Buckling Body Blow", rarity: "legendary", maxCount: 3, char: "jotaro", evoReq: true, cost: 196, desc: "[MAX 3] Jotaro P4 [C]: +32% Gut Punch dmg, +0.55s Kneeling Stun, -1.1s [C] CD & raises Kneeling bonus dmg taken to +40%/+55%/+70%!", apply: s => { s.jp4CRank = (s.jp4CRank || 0) + 1; } },
  { id: "l_jp4_v", name: "LEGENDARY [V]: \"Two Seconds Is All I Need\"", rarity: "legendary", maxCount: 3, char: "jotaro", evoReq: true, cost: 196, desc: "[MAX 3] Jotaro P4 [V]: +0.45s Time Stop duration, -12% [V] CD & +12% damage dealt during Time Stop!", apply: s => { s.tsBonus += 0.45; s.jp4VRank = (s.jp4VRank || 0) + 1; } },
  { id: "l_jot_z", evoReq: false, name: "LEGENDARY [Z]: ORA Platinum Rush", rarity: "legendary", maxCount: 3, char: "jotaro", cost: 196, desc: "[MAX 3] Jotaro P3 [Z]: +0.22s Barrage, +20% Barrage/Haymaker dmg (+1 Haymaker Sky-Bolt/rank w/ Spark of Heaven, or +20% Haymaker punt blast/rank w/ Meteor)!", apply: s => { s.jotZRank = (s.jotZRank || 0) + 1; s.barrageBonus += 0.22; s.barrageDmgMult += 0.20; } },
  { id: "l_jot_x", evoReq: false, name: "LEGENDARY [X]: Twin Star Finger", rarity: "legendary", maxCount: 3, char: "jotaro", cost: 196, desc: "Jotaro P3 [X]: Twin Star Finger lances, +25% skill dmg & +35px reach (+45px Star Breath Inhale reach & pull speed/rank w/ Meteor)!", apply: s => { s.jotXRank = (s.jotXRank || 0) + 1; s.twinLine = true; s.skillDmgMult += 0.25; } },
  { id: "l_jot_c", evoReq: false, name: "LEGENDARY [C]: Meteor Platinum Slam", rarity: "legendary", maxCount: 3, char: "jotaro", cost: 196, desc: "[MAX 3] Jotaro P3 [C]: +40% Ground Smash crater size & +25% skill dmg (+1 torn 2.5D Asphalt Boulder per rank w/ Meteor)!", apply: s => { s.jotCRank = (s.jotCRank || 0) + 1; s.aoeScale += 0.40; s.skillDmgMult += 0.25; } },
  { id: "l_jot_v", evoReq: false, name: "LEGENDARY [V]: Star Platinum Dominion", rarity: "legendary", maxCount: 3, char: "jotaro", cost: 196, desc: "[MAX 3] Jotaro P3 [V]: +1.2s Time Stop & +35% radius (or +3 Sky-Lightning Storm bolts & +22% blast size/rank w/ Spark of Heaven)!", apply: s => { s.jotVRank = (s.jotVRank || 0) + 1; s.tsBonus += 1.2; s.vRadiusMult += 0.35; } },

  // DIO (Part 3)
  { id: "l_dio3_z", name: "LEGENDARY [Z]: MUDA Muda Rush", rarity: "legendary", maxCount: 3, char: "dio", cost: 196, desc: "[MAX 3] DIO [Z]: +0.22s MUDA Barrage duration & +20% punch damage.", apply: s => { s.barrageBonus += 0.22; s.barrageDmgMult += 0.20; } },
  { id: "l_dio3_x", name: "LEGENDARY [X]: Checkmate Arsenal", rarity: "legendary", maxCount: 3, char: "dio", cost: 196, desc: "[MAX 3] DIO [X]: +1 knife per hand (+2 total per two-handed swipe!) & +15% knife speed.", apply: s => { s.extraProj += 2; s.projSpeedMult = (s.projSpeedMult || 1) + 0.15; } },
  { id: "l_dio3_c", name: "LEGENDARY [C]: Sanguine Donut Impale", rarity: "legendary", maxCount: 3, char: "dio", cost: 196, desc: "[MAX 3] DIO [C]: +30% Teleport Donut warp range, +0.35s impale stun & +12% Blood Drain lifesteal.", apply: s => { s.aoeScale += 0.30; s.dioDonutStunBonus = (s.dioDonutStunBonus || 0) + 0.35; s.dioBloodDrainBonus = (s.dioBloodDrainBonus || 0) + 0.12; } },
  { id: "l_dio3_v", name: "LEGENDARY [V]: The World Dominion", rarity: "legendary", maxCount: 3, char: "dio", cost: 196, desc: "[MAX 3] DIO [V]: +1.2s longer Time Stop duration & +35% Time Stop zone.", apply: s => { s.tsBonus += 1.2; s.vRadiusMult += 0.35; } },
    { id: "l_polnareff_z", name: "LEGENDARY [Z]: Blinding Needle Storm", rarity: "legendary", maxCount: 3, char: "polnareff", cost: 196, desc: "[MAX 3] POLNAREFF [Z]: +25% Hora Rush needle/air-palm reach & wider barrage spread.", apply: s => { s.polnareffZSpread = (s.polnareffZSpread || 0) + 0.25; s.aoeScale += 0.25; } },
  { id: "l_polnareff_x", name: "LEGENDARY [X]: Comet Ricochet", rarity: "legendary", maxCount: 2, char: "polnareff", cost: 196, desc: "[MAX 2] POLNAREFF [X]: +1 Shooting Star blade ricochet & +15% speed/dmg.", apply: s => { s.polnareffXChain = (s.polnareffXChain || 0) + 1; } },
  { id: "l_polnareff_c", name: "LEGENDARY [C]: Crimson Perforation", rarity: "legendary", maxCount: 3, char: "polnareff", cost: 196, desc: "[MAX 3] POLNAREFF [C]: Million Pricks & Acrobatic Cyclone inflict 3s bleed & slow foes.", apply: s => { s.polnareffCBleed = (s.polnareffCBleed || 0) + 1; s.aoeScale += 0.2; } },
  { id: "l_polnareff_v", name: "LEGENDARY [V]: Absolute Reflex", rarity: "legendary", maxCount: 2, char: "polnareff", cost: 196, desc: "[MAX 2] POLNAREFF [V]: +0.25s parry window, resets [X] CD & AoE riposte.", apply: s => { s.polnareffVWindow = (s.polnareffVWindow || 0) + 0.25; s.polnareffVAoe = 1; } },
  { id: "l_caesar_z", name: "LEGENDARY [Z]: Cascade Bubble Stream", rarity: "legendary", maxCount: 3, char: "caesar", cost: 196, desc: "[MAX 3] CAESAR [Z]: +40% fire rate & +35% pop radius.", apply: s => { s.caesarZRateBonus = (s.caesarZRateBonus || 0) + 0.40; s.aoeScale += 0.35; } },
  { id: "l_caesar_x", name: "LEGENDARY [X]: Gliding Bubble Cutter", rarity: "legendary", maxCount: 3, char: "caesar", cost: 196, desc: "[MAX 3] CAESAR [X]: +1 Cutter & +1 wall bounce.", apply: s => { s.caesarExtraCutters = (s.caesarExtraCutters || 0) + 1; s.caesarCutterBounces = (s.caesarCutterBounces || 0) + 1; } },
  { id: "l_caesar_c", name: "LEGENDARY [C]: Suffocating Bubble Prison", rarity: "legendary", maxCount: 3, char: "caesar", cost: 196, desc: "[MAX 3] CAESAR [C]: +0.55s stun & +30% trap radius.", apply: s => { s.caesarTrapBonus = (s.caesarTrapBonus || 0) + 0.55; s.aoeScale += 0.30; } },
  { id: "l_caesar_v", name: "LEGENDARY [V]: Prismatic Repel Barrier", rarity: "legendary", maxCount: 3, char: "caesar", cost: 196, desc: "[MAX 3] CAESAR [V]: +0.8s duration & +75% reflect dmg.", apply: s => { s.caesarBarrierBonus = (s.caesarBarrierBonus || 0) + 0.8; s.caesarReflectBonus = (s.caesarReflectBonus || 0) + 0.75; } },
  // Dio Brando (Part 1)
  { id: "l_dio1_z", name: "LEGENDARY [Z]: Vampiric Ripper Rush", rarity: "legendary", maxCount: 3, char: "dio_p1", cost: 196, desc: "[MAX 3] Dio Brando [Z]: +0.22s Ripper Flurry duration & +20% claw damage.", apply: s => { s.barrageBonus += 0.22; s.barrageDmgMult += 0.20; } },
  { id: "l_dio1_x", name: "LEGENDARY [X]: Twin Space Ripper Jets", rarity: "legendary", maxCount: 3, char: "dio_p1", cost: 196, desc: "[MAX 3] Dio Brando [X]: +35% Stingy Eyes beam damage & +25% critical chance.", apply: s => { s.skillDmgMult += 0.35; s.critChance += 0.25; } },
  { id: "l_dio1_c", name: "LEGENDARY [C]: Sub-Zero Vampiric Touch", rarity: "legendary", maxCount: 3, char: "dio_p1", cost: 196, desc: "[MAX 3] Dio Brando [C]: +40% Vaporizing Freeze cone reach & +1.0s longer stun.", apply: s => { s.aoeScale += 0.40; s.tsBonus += 1.0; } },
  { id: "l_dio1_v", name: "LEGENDARY [V]: Undead Legion Rise", rarity: "legendary", maxCount: 3, char: "dio_p1", cost: 196, desc: "[MAX 3] Dio Brando [V]: +35% Zombie minion power & +25% lifesteal healing.", apply: s => { s.skillDmgMult += 0.35; s.healMult += 0.25; } },

  // Ultimate Lifeform Kars
  { id: "l_kars_z", name: "LEGENDARY [Z]: Light Mode Blade Flurry", rarity: "legendary", maxCount: 3, char: "kars", cost: 196, desc: "[MAX 3] Kars [Z]: +0.22s Light Mode Blade Flurry duration & +20% barrage slash damage.", apply: s => { s.barrageBonus += 0.22; s.barrageDmgMult += 0.20; } },
  { id: "l_kars_x", name: "LEGENDARY [X]: Wing-Storm Razor Feathers", rarity: "legendary", maxCount: 3, char: "kars", cost: 196, desc: "[MAX 3] Kars [X]: Fires +3 extra dark-bordered quill feathers & +20% skill damage.", apply: s => { s.extraProj += 3; s.skillDmgMult += 0.20; } },
  { id: "l_kars_c", name: "LEGENDARY [C]: Brilliant Bone Multi-Dash", rarity: "legendary", maxCount: 3, char: "kars", cost: 196, desc: "[MAX 3] Kars [C]: Adds +1 extra dash burst per rank, +10% dash distance, & +20% skill damage.", apply: s => { s.karsBonusDashes = (s.karsBonusDashes || 0) + 1; s.aoeScale += 0.10; s.skillDmgMult += 0.20; } },
  { id: "l_kars_v", name: "LEGENDARY [V]: Apex Bio-Swarm: Piranhas & Rats", rarity: "legendary", maxCount: 3, char: "kars", cost: 196, desc: "[MAX 3] Kars [V]: Spawns +3 extra zigzagging piranhas & homing rats + 25% creature speed.", apply: s => { s.extraProj += 3; s.vRadiusMult += 0.25; } },
  // CHARACTER-EXCLUSIVE UNIQUE TRANSFORMATIONS (220 Lira • Rebalanced for True Build-Defining Parity!)
  { id: "uq_dio_checkmate", name: "UNIQUE: Checkmate", rarity: "unique", unique: true, char: "dio", cost: 225, desc: "[X], [V], and M1: [X] throws 14 piercing knives (+20% dmg, -15% CD), spawns a 6-knife ring in [V] Time Stop (-35% CD), and 3rd M1 fires a piercing knife.", apply: s => { s.uniques.dio_checkmate = true; s.uniques.dio_knives = true; s.skillDmgMult += 0.20; s.cdrMult = Math.max(0.50, (s.cdrMult || 1) - 0.15); } },
  { id: "uq_dio_greatest_high", name: "UNIQUE: This Is The Greatest High!!", rarity: "unique", unique: true, char: "dio", cost: 225, desc: "[C]/[Z]/[R] and M1: Permanent Greatest High (+25% speed), [C] 150px Blood Shockwave + [Z] reset and 75% CD refund on kill/<35% HP, +40% [Z] Barrage and M1 lifesteal, plus [R] OVA Oil Tanker.", apply: s => { s.uniques.dio_greatest_high = true; s.uniques.dio_tanker = true; if(state.player && typeof addFloater === "function") addFloater(state.player.x, state.player.y - 46, "THIS IS THE GREATEST HIGH!!", "#ef4444"); if(state.effects && state.player) state.effects.push({ type: "ring", x: state.player.x, y: state.player.y, r: 120, maxR: 120, color: "#ef4444", life: 0.45, maxLife: 0.45 }); s.speedMult = (s.speedMult || 1) + 0.25; s.barrageDmgMult = (s.barrageDmgMult || 1) + 0.40; s.ultDmgMult += 0.96; s.ultChargeMult = (s.ultChargeMult || 1) + 0.25; } },
    { id: "uq_polnareff_unshackled", name: "UNIQUE: Unshackled Fencer", rarity: "unique", unique: true, maxCount: 1, char: "polnareff", cost: 225,
    desc: "Impales hit foes with a pulsing needle-turret sword until death; extends M1/[Z] air-palm slashes to 170px and turns [C] into a vaulting thrust.", apply: s => { if(s.uniques) s.uniques.polnareff_unshackled = true; } },
  { id: "uq_polnareff_waltz", name: "UNIQUE: Phantom Waltz", rarity: "unique", unique: true, maxCount: 1, char: "polnareff", cost: 225,
    desc: "Dashing spawns Silver Chariot afterimage clones that execute full Sword-On/Off [C] combos; Armor Off [R] has 0s clone CD and lasts 12.5s.", apply: s => { if(s.uniques) s.uniques.polnareff_waltz = true; } },
  { id: "uq_jp4_hunt", name: "UNIQUE: Morioh Hunter's Mark", rarity: "unique", unique: true, maxCount: 1, char: "jotaro", evoReq: true, cost: 225,
    desc: "Automatically marks the highest-HP enemy for 6.0s and flicks brass rifle casings on every punch; [C] Gut Punch shatters the mark for massive bonus damage & stun.", apply: s => { s.jp4HuntUq = true; if(s.uniques) s.uniques.jp4_hunt = true; } },
  { id: "uq_jp4_reflex", name: "UNIQUE: 0.5-Second Reflex", rarity: "unique", unique: true, maxCount: 1, char: "jotaro", evoReq: true, cost: 225, desc: "Dashing through attacks triggers a 0.96s Micro-Time-Stop blink behind attackers + Watch-Shatter Counter M1; [C] unlocks a 1.5s Time-Skip Neck Chop recast; re-pressing [V] ends Time Stop early and refunds up to 45% CD.", apply: s => { s.jp4ReflexUq = true; if(s.uniques) s.uniques.jp4_reflex = true; } },
  { id: "uq_jotaro_oh", evoReq: false, name: "UNIQUE: Spark of Heaven", rarity: "unique", unique: true, char: "jotaro", cost: 220, desc: "M1 and [Z] Barrage finishers call down Sky-Lightning Crusher strikes, [V] unleashes an 8-bolt Lightning Storm, and [R] upgrades into a 28-hit Lightning Beatdown.", apply: s => { s.uniques.jotaro_oh = true; s.skillDmgMult += 0.25; } },
  { id: "uq_jotaro_meteor", evoReq: false, name: "UNIQUE: Time-Skipped Meteor", rarity: "unique", unique: true, char: "jotaro", cost: 220, desc: "[X] unlocks Star Breath Inhale; [C] leaps 195px, chains 2 Meteor Craters, and rips up 2.5D Asphalt Boulders (M1/[Z] punts them at Mach speed); [R] hurls a Colossal Road-Slab onto knocked-back foes.", apply: s => { s.uniques.jotaro_meteor = true; s.skillDmgMult += 0.25; } },


  { id: "uq_joseph_aja", name: "UNIQUE: Red Stone of Aja", rarity: "unique", unique: true, char: "joseph", cost: 220, desc: "[X] fires twin piercing Aja solar lasers with Clackers (+35% Skill Dmg and +20% Crit).", apply: s => { s.uniques.joseph_aja = true; s.skillDmgMult += 0.35; s.critChance += 0.20; } },
  { id: "uq_joseph_secret", name: "UNIQUE: Secret Joestar Tech", rarity: "unique", unique: true, char: "joseph", cost: 220, desc: "[C] Massive electric web + 2.5s super-speed and invulnerability (+20% Speed and -20% CD).", apply: s => { s.uniques.joseph_secret = true; s.speedMult += 0.20; s.cdrMult = Math.max(0.45, (s.cdrMult || 1) - 0.20); } },

  { id: "uq_jonathan_blade", name: "UNIQUE: Luck & Pluck Awakened", rarity: "unique", unique: true, char: "jonathan", cost: 220, desc: "[R] and All Sword Moves: Awakens Luck & Pluck greatsword model, launches 5 giant Hamon swords on [R], and grants +35% damage and +30% wider hitbox to all sword attacks.", apply: s => { s.uniques.jonathan_blade = true; s.ultDmgMult += 0.45; s.ultChargeMult = (s.ultChargeMult || 1) + 0.25; } },
  { id: "uq_jonathan_sun", name: "UNIQUE: Scarlet Sun Inferno", rarity: "unique", unique: true, char: "jonathan", cost: 220, desc: "[X] and M1: Swirling Flame Breathing 396-degree slash + ignites Luck & Pluck blade so M1s apply heavy Hamon Burn (+40% Skill and +96% Burn Dmg).", apply: s => { s.uniques.jonathan_sun = true; s.skillDmgMult += 0.40; s.burnMult += 0.96; } },

  { id: "uq_dio1_king", name: "UNIQUE: Vampire King", rarity: "unique", unique: true, char: "dio_p1", cost: 220, desc: "Empowers [C] Freeze and [V] Blood-Drain (shatters Frozen foes on siphon), adds Dash Flash-Freeze and Head Revive, and turns [R] into a 5-stage Vampire Beatdown.", apply: s => { s.dio1KingUq = true; if (typeof CHARACTERS !== "undefined" && CHARACTERS.dio_p1) CHARACTERS.dio_p1.skills.R.name = "Vampire Beatdown"; s.uniques.dio1_king = true; s.skillDmgMult += 0.35; s.ultDmgMult += 0.35; } },
  { id: "uq_dio1_zombiemaster", name: "UNIQUE: Zombie Master", rarity: "unique", unique: true, char: "dio_p1", cost: 220, desc: "[V] and 4th M1 raise Zombie Knights; [R] summons Bruford and Tarkus; [Z]/[X] command Bruford hair-snares and Tarkus slams; shattering Frozen foes raises Ghouls + 15% summon lifesteal.", apply: s => { s.dio1ZmUq = true; s.uniques.dio1_zombiemaster = true; s.skillDmgMult += 0.35; s.healMult += 0.30; } },

  { id: "uq_kars_aja", name: "UNIQUE: Super Aja Overdrive", rarity: "unique", unique: true, char: "kars", cost: 220, desc: "[R], [Z], and M1: Extends 100x Apex Ray (+1.0s and +40% width) and imbues M1s + [Z] Barrage with golden Hamon burn.", apply: s => { s.uniques.kars_aja = true; s.ultRadiusMult += 0.40; s.ultDmgMult += 0.30; s.burnMult = (s.burnMult || 1) + 0.45; } },
  { id: "uq_kars_piranha", name: "UNIQUE: Hamon-Infused Lifeform", rarity: "unique", unique: true, char: "kars", cost: 220, desc: "[V] and [X]: Infuses Piranhas and Rats with 100x golden Hamon burn and makes Wing-Storm Feathers home in.", apply: s => { s.uniques.kars_piranha = true; s.skillDmgMult += 0.25; } }
];



function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === "className") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k === "style") node.style.cssText = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, v);
  });
  children.forEach(c => { if (c) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
  return node;
}

function buildBar(fillId, textId, fillStyle, initText, height = 20, borderStyle = "") {
  return el("div", { className: "bar-wrap", style: "height:" + height + "px;" + borderStyle }, [
    el("div", { id: fillId, className: "bar-fill", style: fillStyle }),
    el("div", { id: textId, className: "bar-text", text: initText })
  ]);
}



/* ==========================================================================
   DOM UI BUILDER
   ========================================================================== */
function buildUI() {
  const root = document.getElementById("ui-root");
  root.innerHTML = "";

  const hud = el("div", { id: "hud", className: "hidden" }, [
    el("div", { className: "hud-top" }, [
      el("div", { className: "vitals-col" }, [
        el("div", { id: "hud-wave-badge", className: "badge", text: "PART 1 \u2022 WAVE 1 / 20" }),
        buildBar("bar-hp", "txt-hp", "background:linear-gradient(90deg,#dc2966,#10b981);width:100%", "HP 100 / 100", 20),
        buildBar("bar-stam", "txt-stam", "background:#06b6d4;width:100%", "STAMINA 100 / 100", 15),
        buildBar("bar-ult", "txt-ult", "background:linear-gradient(90deg,#d97706,#facc15);width:0%", "ULTIMATE [R] 0%", 15)
      ]),
      el("div", { className: "wave-center" }, [
        el("div", { id: "txt-foes", style: "font-size:0.78rem;font-weight:800;letter-spacing:1.5px;color:#f472b6;margin-bottom:4px", text: "FOES REMAINING: 0" }),
        buildBar("bar-foes", "txt-foes-bar", "background:linear-gradient(90deg,#db2777,#f472b6);width:100%", "", 16, "border-color:#ec4899"),
        el("div", { id: "boss-hud", className: "hidden", style: "margin-top:8px" }, [
          el("div", { id: "txt-boss-name", style: "font-size:0.82rem;font-weight:900;color:#fbbf24", text: "BOSS" }),
          buildBar("bar-boss", "txt-boss-hp", "background:linear-gradient(90deg,#991b1b,#f59e0b);width:100%", "1000 / 1000", 18, "border-color:#f59e0b")
        ])
      ]),
         el("div", { className: "top-actions" }, [
     el("button", { id: "btn-audio", className: "secondary sm", text: "SFX: ON", onClick: () => { const m = HFTFAudio.toggleMute(); document.getElementById("btn-audio").textContent = m ? "SFX: OFF" : "SFX: ON"; } }),
     el("button", { className: "secondary sm", text: "PAUSE [ESC]", onClick: togglePause }),
     el("button", { className: "secondary sm", text: "MENU", onClick: returnToMenu })
   ])

    ]),
    el("div", { className: "hud-bottom" }, [
      el("div", { className: "info-box" }, [
        el("div", {}, [el("strong", { id: "hud-char-name", style: "color:var(--gold)", text: "Jotaro Kujo" })]),
        el("div", { id: "hud-arc-name", style: "color:var(--muted);font-size:0.78rem", text: "Part 3: Stardust Crusaders" }),
        el("div", {}, ["Vitality: ", el("strong", { id: "hud-vitality", style: "color:var(--green)", text: "100%" })])
      ]),
      el("div", { id: "skill-bar", className: "skill-bar" }),
      el("div", { className: "info-box", style: "text-align:right" }, [
        el("div", {}, ["Lira: ", el("strong", { id: "hud-lira", style: "color:var(--gold)", text: "0 \u2022" })]),
        el("div", {}, ["Defeated Foes: ", el("strong", { id: "hud-kills", text: "0" })]),
        el("div", { style: "font-size:0.72rem;color:var(--muted)", text: "M1 Combo \u2022 Space Dash \u2022 F Block" })
      ])
    ])
  ]);

  const countdownOverlay = el("div", { id: "countdown-overlay", className: "hidden", text: "3" });

  const screenMenu = el("div", { id: "screen-menu", className: "screen" }, [
    el("h1", { className: "title", text: "JoJo's Bizarre Arena" }),
    el("div", { className: "subtitle", text: "Top-Down Vector Action RPG \u2022 Parts 1\u20224" }),
    el("div", { className: "menu-grid" }, [
      el("div", { className: "card-box" }, [
        el("div", { className: "section-label", text: "1. Select Story Arc (20 Waves)" }),
        el("div", { id: "menu-arcs", className: "arc-list" })
      ]),
      el("div", { className: "card-box" }, [
        el("div", { className: "section-label", text: "2. Select Fighter" }),
        el("div", { id: "menu-chars", className: "char-list" })
      ])
    ]),
    el("div", { className: "btn-row" }, [
      el("button", { className: "gold", text: "Start Story Mode", onClick: () => startStoryMode(false) }),
      el("button", { style: "background:linear-gradient(135deg,#dc2966,#9333ea)", text: "Full Saga (Parts 1\u20223)", onClick: () => startStoryMode(true) }),
      ...(window.__JOJO_LOCAL_DEV__ ? [el("button", { id: "btn-boss-review", text: "Boss Review Arena", onClick: openBossArena })] : []),
      el("button", { className: "secondary", text: "Upgrade Index", onClick: openIndexModal })
    ])
  ]);

  const screenBossArena = el("div", { id: "screen-boss-arena", className: "screen hidden" }, [
    el("div", { className: "modal-box" }, [
      el("h2", { style: "color:var(--gold);margin-bottom:6px", text: "BOSS REVIEW ARENA" }),
      el("p", { style: "color:var(--muted);font-size:0.88rem", text: "Instant start with boosted combat gear and zero countdown. Select any Mini-Boss or Final Boss:" }),
      el("div", { id: "boss-arena-list", className: "boss-grid" }),
      el("button", { className: "secondary", text: "Back to Menu", onClick: returnToMenu })
    ])
  ]);

  const screenIndex = el("div", { id: "screen-index", className: "screen hidden" }, [
    el("div", { className: "modal-box" }, [
      el("h2", { style: "color:var(--cyan);margin-bottom:6px", text: "UPGRADE & SECRET ART INDEX" }),
      el("p", { style: "color:var(--muted);font-size:0.88rem;margin-bottom:14px", text: "Shop appears every 2 waves. Full heal after every cleared wave." }),
      el("div", { id: "index-list" }),
      el("button", { className: "secondary", style: "margin-top:16px", text: "Close", onClick: returnToMenu })
    ])
  ]);

  const screenShop = el("div", { id: "screen-shop", className: "screen hidden" }, [
    el("div", { className: "shop-header" }, [
      el("div", {}, [
        el("h2", { style: "color:var(--gold)", text: "SPEEDWAGON FOUNDATION SUPPLY SHOP" }),
        el("div", { style: "color:var(--muted);font-size:0.85rem", text: "Full Heal Applied! Lock cards to keep them across waves." })
      ]),
      el("div", { style: "text-align:right" }, [
        el("div", { id: "shop-lira", style: "font-size:1.3rem;font-weight:900;color:var(--gold)", text: "0 \u2022" }),
        el("button", { id: "btn-reroll", className: "secondary sm", style: "margin-top:6px", text: "Reroll (15 \u2022)", onClick: rerollShop })
      ])
    ]),
    el("div", { id: "shop-cards", className: "shop-cards" }),
    el("button", { className: "gold", text: "Proceed to Next Wave", onClick: () => { if (state.isBossArena) { hideAllScreens(); document.getElementById("hud").classList.remove("hidden"); state.mode = "playing"; syncBossTestToolbar(); } else { beginWave(state.wave + 1, false); } } })
  ]);

  const screenPause = el("div", { id: "screen-pause", className: "screen hidden" }, [
    el("div", { className: "modal-box" }, [
      el("h2", { style: "color:var(--gold)", text: "COMBAT PAUSED" }),
      el("div", { className: "pause-grid" }, [
        el("div", {}, [
          el("div", { className: "section-label", text: "Fighter Stats (Hover for Formula)" }),
          el("div", { id: "pause-stats" }),
          el("div", { id: "stat-tooltip", className: "tooltip-banner", text: "Hover over any stat above to inspect its exact combat effectiveness." })
        ]),
        el("div", {}, [
          el("div", { className: "section-label", text: "Owned Upgrades" }),
          el("div", { id: "pause-upgrades", style: "max-height:240px;overflow-y:auto" }), el("div", { id: "upgrade-tooltip", className: "tooltip-banner", text: "Hover over any upgrade above to inspect its exact buff & stack effect." })
        ])
      ]),
      el("div", { className: "btn-row" }, [
        el("button", { className: "gold", text: "Resume", onClick: togglePause }),
        el("button", { className: "secondary", text: "Quit to Menu", onClick: returnToMenu })
      ])
    ])
  ]);

  const screenEnd = el("div", { id: "screen-end", className: "screen hidden" }, [
    el("h1", { id: "end-title", className: "title", text: "RETIRED!" }),
    el("p", { id: "end-summary", style: "font-size:1.1rem;color:#cbd5e1;margin-bottom:22px;text-align:center" }),
    el("button", { className: "gold", text: "Return to Main Menu", onClick: returnToMenu })
  ]);

  [hud, countdownOverlay, screenMenu, screenBossArena, screenIndex, screenShop, screenPause, screenEnd].forEach(n => root.appendChild(n));
}


function renderMenuSelectors() { if (typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.syncAll) JoJoEvolutions.syncAll();
  const arcColors = { 1: "#f59e0b", 2: "#10b981", 3: "#eab308", 4: "#e879f9" };
  const arcRomans = { 1: "PART I", 2: "PART II", 3: "PART III", 4: "PART IV", 5: "PART V" };
  const arcBox = document.getElementById("menu-arcs"); arcBox.style.cssText = "display:flex;flex-direction:column;gap:8px;height:492px;max-height:492px;overflow-y:auto;padding-right:6px;scrollbar-width:thin;scrollbar-color:#facc15 #0f172a;";
  arcBox.innerHTML = "";
  STORY_ARCS.forEach(arc => {
    const isSel = selectedArc.id === arc.id;
    const col = arcColors[arc.id] || "#facc15";
    const arcBosses = BOSS_ROSTER.filter(b => b.part === arc.id).map(b => "W" + b.wave + ": " + b.name.split(" (")[0]).join("  |  ");
    const card = el("div", {
      className: "select-item" + (isSel ? " active" : ""),
      style: "border-left:5px solid " + col + ";padding:8px 10px;transition:transform 0.14s,box-shadow 0.14s;" + (isSel ? "box-shadow:0 0 18px " + col + "55;transform:translateX(4px);" : ""),
      onClick: () => { HFTFAudio.playSFX("ui"); selectedArc = arc; const trId = (typeof arc.id === "number" && arc.id >= 1 && arc.id <= 5) ? ("part" + arc.id) : "part3"; HFTFAudio.setTrack(trId, false); renderMenuSelectors(); }
    }, [
      el("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;" }, [
        el("span", { style: "background:" + col + "22;color:" + col + ";border:1px solid " + col + ";border-radius:5px;padding:2px 7px;font-size:10px;font-weight:900;letter-spacing:1px;", text: arcRomans[arc.id] || "ARC" }),
        el("span", { style: "font-size:11px;font-weight:800;color:" + (isSel ? "#facc15" : "#94a3b8") + ";", text: isSel ? "SELECTED" : "20 WAVES" })
      ]),
      el("h3", { style: "margin:2px 0 4px 0;font-size:16px;", text: arc.name }),
      el("p", { style: "margin:0 0 6px 0;font-size:12px;color:#cbd5e1;", text: arc.desc }),
      el("div", { style: "font-size:11px;font-weight:700;color:" + col + ";background:rgba(15,23,42,0.96);padding:4px 8px;border-radius:6px;", text: arcBosses })
    ]);
    arcBox.appendChild(card);
  });

  const charBox = document.getElementById("menu-chars"); charBox.style.cssText = "display:flex;flex-direction:column;gap:8px;height:492px;max-height:492px;overflow-y:auto;padding-right:6px;scrollbar-width:thin;scrollbar-color:#facc15 #0f172a;"; charBox.style.cssText = "display:flex;flex-direction:column;gap:8px;max-height:46vh;overflow-y:auto;padding-right:4px;";
  charBox.innerHTML = "";
  Object.values(CHARACTERS).forEach(ch => {
    const isSel = selectedChar.id === ch.id;
    const col = ch.standColor || ch.accent || "#facc15";
    const cv = document.createElement("canvas");
    cv.width = 56; cv.height = 56;
    cv.style.cssText = "width:56px;height:56px;border-radius:10px;background:radial-gradient(circle,#1e293b 0%,#090d16 100%);border:1.5px solid " + col + ";flex-shrink:0;";
    const cctx = cv.getContext("2d");
    if (typeof drawChibiFighter === "function") {
      cctx.save(); cctx.scale(0.72, 0.72); drawChibiFighter(cctx, ch.id, 44, 42, -0.35, 0.25, false, 0, false); cctx.restore();
    }

    const isDis = (ch.id === "polnareff" && !(typeof isPolnareffUnlocked === "function" && isPolnareffUnlocked())) || (ch.id === "caesar" && !(typeof isCaesarUnlocked === "function" && isCaesarUnlocked())) || (ch.id === "joseph_p3" && !(typeof isJosephP3Unlocked === "function" && isJosephP3Unlocked())) || (ch.id === "koichi" && !(typeof isKoichiUnlocked === "function" && isKoichiUnlocked())) || (ch.id === "ringo" && !(typeof isRingoUnlocked === "function" && isRingoUnlocked())); const hpPct = Math.max(20, Math.min(100, Math.round(((ch.maxHp - 105) / 35) * 100)));
    const stmPct = Math.max(20, Math.min(100, Math.round(((ch.maxStam - 105) / 25) * 100)));
    const dmgPct = Math.max(20, Math.min(100, Math.round(((ch.baseDmg - 14) / 5) * 100)));

    const mkBar = (lbl, raw, val, barCol) => el("div", { style: "display:flex;align-items:center;gap:5px;font-size:10px;font-weight:800;color:#cbd5e1;" }, [
      el("span", { style: "width:46px;white-space:nowrap;", text: lbl + " " + raw }),
      el("div", { style: "flex:1;height:6px;background:#0f172a;border-radius:4px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);" }, [
        el("div", { style: "width:" + val + "%;height:100%;background:" + barCol + ";transition:width 0.2s;" })
      ])
    ]);

    const infoCol = el("div", { style: "flex:1;min-width:0;" }, [
      el("div", { style: "display:flex;justify-content:space-between;align-items:center;gap:6px;" }, [
        el("h3", { style: "margin:0;font-size:15px;color:" + (isDis ? "#94a3b8;text-decoration:line-through;" : "#f8fafc;"), text: ch.name }),
        el("span", { style: "font-size:10px;font-weight:800;color:" + col + ";background:" + col + "22;border:1px solid " + col + "96;border-radius:5px;padding:1px 6px;", text: ch.id === "josuke" ? "PART 4 UPDATE" : ch.standName })
      ]),
      el("div", { style: "font-size:11px;color:#94a3b8;margin:2px 0 6px 0;", text: ch.part }),
      el("div", { style: "display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:6px;" }, [
        mkBar("HP", ch.maxHp, hpPct, "#22c55e"),
        mkBar("STM", ch.maxStam, stmPct, "#38bdf8"),
        mkBar("ATK", ch.baseDmg, dmgPct, "#f59e0b")
      ]),
      el("div", { style: "font-size:11px;color:#e2e8f0;background:rgba(15,23,42,0.6);padding:4px 7px;border-radius:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;", text: "[Z] " + ch.skills.Z.name + "  |  [X] " + ch.skills.X.name + "  |  [V] " + ch.skills.V.name }),
      (typeof JoJoEvolutions !== "undefined" ? JoJoEvolutions.renderCardControl(ch, el) : el("span", { style: "display:none" }))
    ]);

    const card = el("div", {
      className: "select-item" + (isSel ? " active" : ""),
      style: "display:flex;align-items:center;gap:12px;border-left:5px solid " + col + ";padding:7px 9px;" + (isDis ? "opacity:0.48;cursor:not-allowed;filter:grayscale(0.6);" : "") + "transition:transform 0.14s,box-shadow 0.14s;" + (isSel ? "box-shadow:0 0 20px " + col + "96;transform:translateX(4px);" : ""),
      onClick: () => { if(typeof isDis !== "undefined" && isDis) return; HFTFAudio.playSFX("buy"); selectedChar = ch; renderMenuSelectors(); }
    }, [cv, infoCol]);

    charBox.appendChild(card);
  });
}

function createBossPortraitCanvas(b, col) { const c = document.createElement("canvas"); c.width = 96; c.height = 96; c.style.cssText = "width:96px;height:96px;border-radius:10px;background:radial-gradient(circle at 50% 45%, " + col + "33 0%, #090d16 85%);border:1.5px solid " + col + ";flex-shrink:0;"; const g = c.getContext("2d"); g.save(); g.translate(32, 32); const w = b.weapon; if (w === "dummy") { g.fillStyle = "#78350f"; g.strokeStyle = "#451a03"; g.lineWidth = 2; g.beginPath(); g.roundRect(-6, -22, 12, 44, 4); g.fill(); g.stroke(); g.fillStyle = "#d97706"; g.beginPath(); g.roundRect(-12, -14, 24, 28, 7); g.fill(); g.stroke(); g.fillStyle = "#ef4444"; g.beginPath(); g.arc(4, 0, 8, 0, Math.PI * 2); g.fill(); g.fillStyle = "#f8fafc"; g.beginPath(); g.arc(4, 0, 4.5, 0, Math.PI * 2); g.fill(); g.fillStyle = "#ef4444"; g.beginPath(); g.arc(4, 0, 2, 0, Math.PI * 2); g.fill(); } else if (w === "vampire" && typeof drawDioBrandoModel === "function") { g.scale(0.82, 0.82); drawDioBrandoModel(g, 5, 5, false, 0); } else if (w === "straizo" && typeof drawStraizoModel === "function") { g.scale(0.82, 0.82); drawStraizoModel(g, null); } else if (w === "blades" && typeof drawSantanaModel === "function") { g.scale(0.82, 0.82); drawSantanaModel(g, null); } else if (w === "flame" && typeof drawEsidisiModel === "function") { g.scale(0.82, 0.82); drawEsidisiModel(g, null); } else if (w === "wind" && typeof drawWamuuModel === "function") { g.scale(0.82, 0.82); drawWamuuModel(g, null); } else if (w === "hair" && typeof drawBrufordAllyModel === "function") { g.scale(0.76, 0.76); drawBrufordAllyModel(g, 9, false, -0.25); } else if (w === "greatsword") { g.scale(0.96, 0.96); g.fillStyle = "#7f1d1d"; g.beginPath(); g.moveTo(-6, -22); g.lineTo(-32, -25); g.lineTo(-26, 0); g.lineTo(-32, 25); g.lineTo(-6, 22); g.closePath(); g.fill(); g.fillStyle = "#1e293b"; g.strokeStyle = "#96748b"; g.lineWidth = 2.4; g.beginPath(); g.roundRect(-16, -24, 32, 48, 9); g.fill(); g.stroke(); g.fillStyle = "#334155"; g.beginPath(); g.arc(4, 0, 13, 0, Math.PI * 2); g.fill(); g.stroke(); g.fillStyle = "#cbd5e1"; g.fillRect(10, 13, 36, 8); } else if (w === "claws") { g.scale(0.76, 0.76); g.fillStyle = "#ca8a04"; g.strokeStyle = "#422006"; g.lineWidth = 2.2; g.beginPath(); g.roundRect(-14, -22, 28, 44, 8); g.fill(); g.stroke(); g.strokeStyle = "#991b1b"; g.lineWidth = 2; g.strokeRect(-10, -18, 20, 36); g.fillStyle = "#e2e8f0"; g.beginPath(); g.arc(2, 0, 11, 0, Math.PI * 2); g.fill(); g.fillStyle = "#fef08a"; g.beginPath(); g.arc(5, 0, 8.5, -1.2, 1.2); g.fill(); } else if (w === "lightblade" && typeof drawDetailedKarsModel === "function") { g.scale(0.75, 0.75); drawDetailedKarsModel(g, true, true, 0, 1.0, false, 1, false); } else if (w === "blades") { g.scale(0.72, 0.72); g.fillStyle = "#f8fafc"; [-1, 1].forEach(sd => { [-8, 0, 8].forEach(rx => { g.beginPath(); g.moveTo(rx - 3, sd * 17); g.lineTo(rx + 4, sd * 31); g.lineTo(rx + 5, sd * 17); g.closePath(); g.fill(); }); }); g.fillStyle = "#a39396"; g.strokeStyle = "#4a4126"; g.lineWidth = 2; g.beginPath(); g.roundRect(-14, -22, 28, 44, 9); g.fill(); g.stroke(); g.fillStyle = "#9a3412"; g.beginPath(); g.arc(1, 0, 11, 0, Math.PI * 2); g.fill(); g.fillStyle = "#8c7b4d"; g.beginPath(); g.arc(4, 0, 9.5, -1.3, 1.3); g.fill(); } else if (w === "flame") { g.scale(0.72, 0.72); g.fillStyle = "#b0855b"; g.strokeStyle = "#451a03"; g.lineWidth = 2; g.beginPath(); g.roundRect(-14, -22, 28, 44, 9); g.fill(); g.stroke(); g.fillStyle = "#c2410c"; g.beginPath(); g.arc(0, -22, 8, 0, Math.PI * 2); g.arc(0, 22, 8, 0, Math.PI * 2); g.fill(); g.fillStyle = "#f8fafc"; g.beginPath(); g.arc(-11, 0, 8, 0, Math.PI * 2); g.fill(); g.fillStyle = "#4c1d95"; g.strokeStyle = "#ea580c"; g.lineWidth = 2; g.beginPath(); g.arc(2, 0, 11, 0, Math.PI * 2); g.fill(); g.stroke(); } else if (w === "wind") { g.scale(0.72, 0.72); g.fillStyle = "#d6a372"; g.strokeStyle = "#451a03"; g.lineWidth = 2; g.beginPath(); g.roundRect(-14, -22, 28, 44, 9); g.fill(); g.stroke(); g.fillStyle = "#1e3a8a"; g.beginPath(); g.roundRect(-13, -16, 13, 32, 5); g.fill(); g.fillStyle = "#7dd3fc"; g.beginPath(); g.arc(1, 0, 12, 0, Math.PI * 2); g.fill(); g.fillStyle = "#c89296"; g.beginPath(); g.arc(4, 0, 9.5, -1.3, 1.3); g.fill(); g.strokeStyle = "#facc15"; g.lineWidth = 1.8; [-5, 0, 5].forEach(ay => { g.beginPath(); g.moveTo(8, ay); g.lineTo(14, ay * 1.3); g.stroke(); }); } else if (w === "theworld" && typeof drawPart3DioModel === "function") { g.scale(0.72, 0.72); if (typeof drawTheWorldStand === "function") drawTheWorldStand(g, 14, -12, 0, false, 0, 0, 0.85); drawPart3DioModel(g, 0, false, false); } else if (w === "white_album" && typeof drawGhiaccioBossModel === "function") { g.scale(0.88, 0.88); drawGhiaccioBossModel(g, null, true); } else if (w === "metallica" && typeof drawRisottoBossModel === "function") { g.scale(0.88, 0.88); drawRisottoBossModel(g, null, true); } else if (w === "king_crimson" && typeof drawDiavoloBossModel === "function") { g.scale(0.84, 0.84); drawDiavoloBossModel(g, null, true); } else if (w === "pesci_beach_boy" && typeof drawPesciBossModel === "function") { g.scale(0.88, 0.88); drawPesciBossModel(g, null, true); } else if (w === "black_sabbath" && typeof drawBlackSabbathBossModel === "function") { g.scale(0.88, 0.88); drawBlackSabbathBossModel(g, null, true); } else if (w === "aqua_necklace" && typeof drawAngeloBossModel === "function") { g.scale(0.96, 0.96); drawAngeloBossModel(g, null, true); } else if (w === "badcompany" && typeof drawKeichoBossModel === "function") { g.scale(0.96, 0.96); drawKeichoBossModel(g, null, true); } else if (w === "rhcp" && typeof drawRhcpBossModel === "function") { g.scale(0.75, 0.75); drawRhcpBossModel(g, null, true); } else if (w === "heavensdoor" && typeof drawRohanBossModel === "function") { g.scale(0.75, 0.75); drawRohanBossModel(g, null, true); } else if (w === "killerqueen_boss" && typeof drawKiraBtdBossModel === "function") { g.scale(0.75, 0.75); drawKiraBtdBossModel(g, null, true); } else if (w === "aqua_necklace" && typeof getAngeloMoves === "function") { return getAngeloMoves(en); } else if (w === "badcompany" && typeof getKeichoMoves === "function") { return getKeichoMoves(en); } else if (w === "bluemoon") { g.scale(0.96, 0.96); drawTennilleDarkBlueMoonModel(g, null, true); } else if (w === "car") { g.scale(0.96, 0.96); drawWheelOfFortuneModel(g, null); } else if (w === "car_old") { g.scale(0.96, 0.96); g.fillStyle = "#7f1d1d"; g.strokeStyle = "#facc15"; g.lineWidth = 2.4; g.beginPath(); g.roundRect(-32, -19, 96, 38, 8); g.fill(); g.stroke(); g.fillStyle = "#090d16"; g.fillRect(-24, -10, 48, 5.5); g.fillRect(-24, 4.5, 48, 5.5); g.fillStyle = "#38bdf8"; g.fillRect(4, -13, 9, 26); g.fillStyle = "#cbd5e1"; g.fillRect(15, -6.5, 12, 13); g.fillStyle = "#fef08a"; g.fillRect(29, -14, 3, 6); g.fillRect(29, 8, 3, 6); } else if (w === "white_album" && typeof drawGhiaccioBossModel === "function") { g.scale(0.88, 0.88); drawGhiaccioBossModel(g, null, true); } else if (w === "metallica" && typeof drawRisottoBossModel === "function") { g.scale(0.88, 0.88); drawRisottoBossModel(g, null, true); } else if (w === "king_crimson" && typeof drawDiavoloBossModel === "function") { g.scale(0.84, 0.84); drawDiavoloBossModel(g, null, true); } else if (w === "pesci_beach_boy" && typeof drawPesciBossModel === "function") { g.scale(0.88, 0.88); drawPesciBossModel(g, null, true); } else if (w === "black_sabbath" && typeof drawBlackSabbathBossModel === "function") { g.scale(0.88, 0.88); drawBlackSabbathBossModel(g, null, true); } else if (w === "aqua_necklace" && typeof drawAngeloBossModel === "function") { g.scale(0.96, 0.96); drawAngeloBossModel(g, null, true); } else if (w === "badcompany" && typeof drawKeichoBossModel === "function") { g.scale(0.96, 0.96); drawKeichoBossModel(g, null, true); } else if (w === "rhcp" && typeof drawRhcpBossModel === "function") { g.scale(0.75, 0.75); drawRhcpBossModel(g, null, true); } else if (w === "heavensdoor" && typeof drawRohanBossModel === "function") { g.scale(0.75, 0.75); drawRohanBossModel(g, null, true); } else if (w === "killerqueen_boss" && typeof drawKiraBtdBossModel === "function") { g.scale(0.75, 0.75); drawKiraBtdBossModel(g, null, true); } else if (w === "aqua_necklace" && typeof getAngeloMoves === "function") { return getAngeloMoves(en); } else if (w === "badcompany" && typeof getKeichoMoves === "function") { return getKeichoMoves(en); } else if (w === "bluemoon") { const mv = [{ id: "dbm_barnacles", label: "DARK BLUE MOON: RAZOR BARNACLES!", windup: 0.48 }, { id: "dbm_cyclone", label: "DARK BLUE MOON: SCALY CYCLONE!", windup: 1.15 }]; if (!(en && en.dbmDiveCd > 0)) mv.push({ id: "dbm_dive", label: "DEEP-SEA AMBUSH DIVE!", windup: 0.96 }); return mv; } if (w === "horus") { g.scale(0.96, 0.96); g.save(); g.translate(-14, -18); g.fillStyle = "rgba(186,230,253,0.9)"; g.strokeStyle = "#0284c7"; g.lineWidth = 2; g.beginPath(); g.moveTo(6, -3); g.lineTo(-6, -24); g.lineTo(-14, -16); g.lineTo(-8, -6); g.lineTo(-18, -10); g.lineTo(-4, 0); g.moveTo(6, 3); g.lineTo(-6, 24); g.lineTo(-14, 16); g.lineTo(-8, 6); g.lineTo(-18, 10); g.lineTo(-4, 0); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#38bdf8"; g.beginPath(); g.moveTo(18, 0); g.lineTo(5, -5); g.lineTo(5, 5); g.closePath(); g.fill(); g.restore(); g.save(); g.translate(10, 12); g.strokeStyle = "#c026d3"; g.lineWidth = 4; g.beginPath(); g.moveTo(-4, -7); g.quadraticCurveTo(-18, -16, -28, -9); g.moveTo(-4, 7); g.quadraticCurveTo(-18, 16, -28, 9); g.stroke(); g.fillStyle = "#451a03"; g.strokeStyle = "#d6c3a5"; g.lineWidth = 1.8; g.beginPath(); g.moveTo(5, -6); g.quadraticCurveTo(-6, -30, -20, -22); g.lineTo(-10, -6); g.moveTo(5, 6); g.quadraticCurveTo(-6, 30, -20, 22); g.lineTo(-10, 6); g.fill(); g.stroke(); g.fillStyle = "#d6c3a5"; g.beginPath(); g.ellipse(-1, 0, 14, 9, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#d946ef"; g.lineWidth = 4.5; g.beginPath(); g.arc(4, 0, 9.5, -1.7, 1.7); g.stroke(); g.fillStyle = "#eab308"; g.beginPath(); g.moveTo(13, -3.5); g.lineTo(22, 0); g.lineTo(13, 3.5); g.closePath(); g.fill(); g.fillStyle = "#cbd5e1"; g.beginPath(); g.arc(5, 0, 8, 0, Math.PI * 2); g.fill(); g.restore(); } else if (w === "cream") { g.scale(0.96, 0.96); g.save(); g.translate(-15, -16); g.fillStyle = "#6b21a8"; g.strokeStyle = "#e879f9"; g.lineWidth = 1.8; g.beginPath(); g.arc(0, 0, 15, 0, Math.PI * 2); g.fill(); g.stroke(); g.fillStyle = "#f8fafc"; g.beginPath(); g.arc(4, 0, 9.5, 0, Math.PI * 2); g.fill(); g.beginPath(); g.moveTo(2, -9); g.lineTo(11, -17); g.lineTo(8, -7); g.moveTo(2, 9); g.lineTo(11, 17); g.lineTo(8, 7); g.fill(); g.fillStyle = "#090d16"; g.beginPath(); g.arc(7, -3, 1.8, 0, Math.PI * 2); g.arc(7, 3, 1.8, 0, Math.PI * 2); g.fill(); g.restore(); g.save(); g.translate(10, 10); g.fillStyle = "#0f172a"; g.strokeStyle = "#a855f7"; g.lineWidth = 2.2; g.beginPath(); g.roundRect(-12, -20, 24, 40, 8); g.fill(); g.stroke(); g.fillStyle = "#451a03"; g.beginPath(); g.arc(2, 0, 10.5, 0, Math.PI * 2); g.fill(); g.fillStyle = "#fed7aa"; g.beginPath(); g.arc(6, 0, 7, -1.2, 1.2); g.fill(); g.restore(); } else { g.fillStyle = b.color || col; g.strokeStyle = "#facc15"; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 15, 0, Math.PI * 2); g.fill(); g.stroke(); } g.restore(); return c; }
function openBossArena() { if (!window.__JOJO_LOCAL_DEV__) return;
  hideAllScreens();
  document.getElementById("screen-boss-arena").classList.remove("hidden");
  const list = document.getElementById("boss-arena-list"); list.style.cssText = "max-height:496px;overflow-y:auto;padding-right:6px;scrollbar-width:thin;scrollbar-color:#facc15 #0f172a;";
  list.innerHTML = ""; if(!document.getElementById("idx-tarot-fix")){ const st = document.createElement("style"); st.id = "idx-tarot-fix"; st.textContent = "#index-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;}#index-list>div:not(.stat-row){grid-column:1/-1;}#index-list>div:not(.stat-row)>div,#index-list>div:not(.stat-row) canvas{display:none!important;}#index-list .stat-row{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:6px;padding:10px 12px;margin:0;border:1px solid rgba(148,196,184,0.22);border-radius:10px;background:rgba(15,23,42,0.72);}#index-list .stat-row>strong{font-size:13px;line-height:1.25;}#index-list .stat-row>span{font-size:12px;color:#cbd5e1;line-height:1.35;}#index-list .stat-row>div{width:100%!important;margin-top:4px;}#index-list canvas{width:100%!important;height:96px!important;max-width:none!important;border-radius:6px;}"; document.head.appendChild(st); }
  const partCols = { 1: "#f59e0b", 2: "#10b981", 3: "#eab308" };
  BOSS_ROSTER.forEach(b => {
    const col = b.isFinal ? "#facc15" : (partCols[b.part] || "#38bdf8");
    list.appendChild(el("div", { className: "select-item", style: "display:flex;align-items:center;gap:12px;border-left:5px solid " + col + ";padding:10px 14px;" + (b.isFinal ? "box-shadow:0 0 14px rgba(250,204,21,0.28);" : ""), onClick: () => { HFTFAudio.playSFX("buy"); startBossArena(b); } }, [ createBossPortraitCanvas(b, col), el("div", { style: "flex:1;min-width:0;" }, [ el("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:6px;" }, [ el("span", { style: "font-size:10px;font-weight:900;color:" + col + ";background:" + col + "22;border:1px solid " + col + ";border-radius:4px;padding:1px 6px;", text: "PART " + b.part + " • WAVE " + b.wave + (b.isFinal ? " FINAL BOSS" : "") }), el("span", { style: "font-size:11px;font-weight:800;color:#cbd5e1;", text: "HP " + b.hp + " | DMG " + b.dmg }) ]), el("h3", { style: "margin:2px 0 0 0;color:" + (b.isFinal ? "#facc15" : "#f8fafc") + ";", text: b.name }) ]) ]));
  });
}
function openIndexModal() {
  hideAllScreens();
  document.getElementById("screen-index").classList.remove("hidden");
  const list = document.getElementById("index-list");
  list.innerHTML = ""; if(!document.getElementById("idx-tarot-fix")){ const st = document.createElement("style"); st.id = "idx-tarot-fix"; st.textContent = "#index-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;}#index-list>div:not(.stat-row){grid-column:1/-1;}#index-list>div:not(.stat-row)>div,#index-list>div:not(.stat-row) canvas{display:none!important;}#index-list .stat-row{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:6px;padding:10px 12px;margin:0;border:1px solid rgba(148,196,184,0.22);border-radius:10px;background:rgba(15,23,42,0.72);}#index-list .stat-row>strong{font-size:13px;line-height:1.25;}#index-list .stat-row>span{font-size:12px;color:#cbd5e1;line-height:1.35;}#index-list .stat-row>div{width:100%!important;margin-top:4px;}#index-list canvas{width:100%!important;height:96px!important;max-width:none!important;border-radius:6px;}"; document.head.appendChild(st); }

  const addSectionHeader = (title, col) => {
    list.appendChild(el("div", {
      style: "margin:14px 0 6px 0;padding:6px 10px;background:rgba(15,23,42,0.85);border-left:4px solid " + col + ";font-weight:900;font-size:13px;letter-spacing:0.8px;color:" + col + ";",
      text: title
    }));
  };

  // 1. Standard Stat & Utility Cards (Common -> Epic)
  const generalCards = UPGRADE_POOL.filter(u => u.rarity !== "legendary" && u.rarity !== "unique");
  if (generalCards.length > 0) {
    addSectionHeader("GENERAL STAT & COMBAT UPGRADES", "#38bdf8");
    generalCards.forEach(u => {
      const col = u.rarity === "epic" ? "#c084fc" : u.rarity === "rare" ? "#38bdf8" : u.rarity === "uncommon" ? "#4ade80" : "#cbd5e1";
      list.appendChild(el("div", { className: "stat-row" }, [
        el("strong", { style: "color:" + col + ";", text: "[" + u.rarity.toUpperCase() + "] " + u.name }),
        el("span", { text: u.desc })
      ]));
    });
  }

  // 2. Character-Sorted LEGENDARY Upgrades (Yellow Hue: #facc15)
  addSectionHeader("CHARACTER LEGENDARY UPGRADES (SORTED BY FIGHTER)", "#facc15");
  const generalLegs = UPGRADE_POOL.filter(u => u.rarity === "legendary" && !u.char);
  generalLegs.forEach(u => {
    list.appendChild(el("div", { className: "stat-row" }, [
      el("strong", { style: "color:#facc15;", text: "[LEGENDARY • ALL] " + u.name }),
      el("span", { style: "color:#fef08a;", text: u.desc })
    ]));
  });
  Object.values(CHARACTERS).forEach(ch => {
    const chLegs = UPGRADE_POOL.filter(u => u.rarity === "legendary" && (u.char === ch.id && (u.evoReq === undefined || u.evoReq === (typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved(ch.id)))));
    if (chLegs.length === 0) return;
    list.appendChild(el("div", {
      style: "margin:8px 0 4px 8px;font-size:12px;font-weight:800;color:#fde047;text-transform:uppercase;",
      text: "• " + ch.name + " (" + ch.standName + ")"
    }));
    chLegs.forEach(u => {
      list.appendChild(el("div", { className: "stat-row", style: "margin-left:12px;border-left:2px solid rgba(250,204,21,0.45);padding-left:8px;" }, [
        el("strong", { style: "color:#facc15;", text: u.name }),
        el("span", { style: "color:#fef9c3;", text: u.desc })
      ]));
    });
  });

  // 3. Character-Sorted UNIQUE Upgrades (Light Brownish / Bronze Hue: #d6a270)
  addSectionHeader("CHARACTER UNIQUE TRANSFORMATIONS (SORTED BY FIGHTER)", "#d6a270");
  Object.values(CHARACTERS).forEach(ch => {
    const chUniques = UPGRADE_POOL.filter(u => u.rarity === "unique" && (u.char === ch.id && (u.evoReq === undefined || u.evoReq === (typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved(ch.id)))));
    if (chUniques.length === 0) return;
    list.appendChild(el("div", {
      style: "margin:8px 0 4px 8px;font-size:12px;font-weight:800;color:#e0b489;text-transform:uppercase;",
      text: "• " + ch.name + " (" + ch.standName + ")"
    }));
    chUniques.forEach(u => {
      list.appendChild(el("div", { className: "stat-row", style: "margin-left:12px;border-left:2px solid rgba(214,196,112,0.5);padding-left:8px;" }, [
        el("strong", { style: "color:#d6a270;", text: u.name }),
        el("span", { style: "color:#edd1b5;", text: u.desc })
      ]));
    });
  });
}



/* ==========================================================================
   GAME STATE, WAVES & COMBAT ENGINE
   ========================================================================== */
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d", { alpha: false });

let selectedArc = STORY_ARCS[2];
let selectedChar = CHARACTERS.jotaro;

const state = {
  mode: "menu", isBossArena: false, testGod: false, testInfCd: false, wave: 1, maxWaves: 20, countdown: 0,
  lira: 0, kills: 0, timeStopTimer: 0, timeStopZone: null, tsAiming: false,
  shake: 0, rerollCost: 15, shopOffers: [null, null, null, null],
  lockedSlots: [false, false, false, false], ownedUpgrades: [], stats: {},
  player: null, enemies: [], projectiles: [], effects: [], floaters: [],
  waveTotalFoes: 0, waveSpawnedFoes: 0, spawnTimer: 0
};

const keys = {};
const mouse = { x: 0, y: 0, down: false };

function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener("resize", resize);
resize();

function resetStats() {
  state.stats = {
    bonusHp: 0, bonusStam: 0, dmgMult: 1, skillDmgMult: 1, ultDmgMult: 1,
    stamRegenMult: 1, speedMult: 1, hpRegen: 0, lifeSteal: 0,
    cdr: 0, critChance: 0.05, deflectBarrage: false, tsBonus: 0,
    vRadiusMult: 1, ultRadiusMult: 1, ultChargeMult: 1, barrageBonus: 0, barrageDmgMult: 1,
    extraProj: 0, wallScale: 1, aoeScale: 1, burnMult: 1, twinLine: false,
    uniques: {}
  };
  state.ownedUpgrades = [];
  state.upgradeCounts = {};
  state.ownedUniqueIds = new Set();
  state.shopOffers = [null, null, null, null];
  state.lockedSlots = [false, false, false, false];
}

function getPlayerMaxHp() { return Math.round(selectedChar.maxHp + state.stats.bonusHp); }
function getPlayerMaxStam() { return Math.round(selectedChar.maxStam + state.stats.bonusStam); }

function spawnPlayer() {
  const maxHp = getPlayerMaxHp(), maxStam = getPlayerMaxStam();
  state.player = {
    x: canvas.width / 2, y: canvas.height / 2, r: 20, angle: 0,
    hp: maxHp, maxHp, stam: maxStam, maxStam, ult: 0,
    comboStep: 0, comboTimer: 0, attackCd: 0,
    dashTimer: 0, dashCd: 0, blocking: false,
    barrageTimer: 0, barrageTick: 0, standExtend: 0, invuln: 0, windupTask: null,
    cds: { Z: 0, X: 0, C: 0, V: 0 }
  };
}

function calcDamage(base, isSkill = false, isUlt = false) {
  let d = base * state.stats.dmgMult;
  if (isSkill) d *= state.stats.skillDmgMult;
  if (isUlt) d *= state.stats.ultDmgMult;
  const crit = Math.random() < state.stats.critChance;
  if (crit) d *= 2;
  return { dmg: Math.round(d), crit };
}

window.getPlayerAtkSpd = () => 1 + Math.max(0, ((typeof state !== "undefined" && state && state.stats && state.stats.speedMult ? state.stats.speedMult : 1) - 1) * 0.5); function getSkillDamage(key) {
  const sk = selectedChar.skills[key];
  return Math.round(sk.dmg * state.stats.dmgMult * (key === "R" ? (state.stats.ultDmgMult * state.stats.skillDmgMult) : state.stats.skillDmgMult));
}

function addFloater(x, y, text, color = "#fff") { state.floaters.push({ x, y, text, color, life: 0.85 }); }
function healPlayer(amount) { if (state.player && amount > 0) state.player.hp = Math.min(state.player.maxHp, state.player.hp + amount); }

function startStoryMode(isMarathon = false) {
  state.isBossArena = false;
  state.isMarathon = isMarathon;
  state.maxWaves = isMarathon ? 96 : 20;
  if (isMarathon) { selectedArc = STORY_ARCS[0]; state.debugBgPart = 0; state.debugBgStage = 0; state.propStageKey = ""; }
  state.wave = 1;
  state.lira = 0;
  state.kills = 0; state._victoryRewarded = false; state._arrowMetaApplied = false;
  resetStats();
  spawnPlayer();
  beginWave(1, false);
}

function startBossArena(bossTemplate) { if(typeof state !== "undefined" && state){ if(state.effects) state.effects.length = 0; if(state.projectiles) state.projectiles.length = 0; } const bPart = bossTemplate.part || 1; if (bPart >= 1 && bPart <= 5) { const arcObj = STORY_ARCS.find(a => a.id === bPart); if (arcObj) selectedArc = arcObj; state.debugBgPart = 0; state.debugBgStage = 0; state.propStageKey = ""; }
  state.isBossArena = true; state.wave = bossTemplate.wave; state.lira = 150; state.kills = 0; state._victoryRewarded = false; state._arrowMetaApplied = false;
  state.isBossArena = true; state.isMarathon = false; state.maxWaves = 20; state.wave = bossTemplate.wave; state.lira = 150; state.kills = 0; state._victoryRewarded = false; state._arrowMetaApplied = false;
  resetStats();
  UPGRADE_POOL.slice(0, 6).forEach(u => { u.apply(state.stats); state.ownedUpgrades.push(u.name); });
  spawnPlayer(); state.player.ult = 50; beginWave(bossTemplate.wave, true, bossTemplate);
}

function beginWave(waveNum, instant = false, customBoss = null) { setTimeout(() => { const cap = state.enemies && state.enemies.find(e => e.weapon === "bluemoon"); if (cap) { cap.x = canvas.width - 56; cap.y = canvas.height * 0.5; cap.angle = 3.14159; } }, 20);
state.allies = [];
  state.wave = waveNum; state.enemies = []; state.erasedWallZones = []; state.voidScars = []; state.voidCraters = []; state.projectiles = []; state.effects = [];
  state.tsAiming = false; state.timeStopTimer = 0; state.timeStopZone = null; state.wallObj = null; state.allies = []; state.shopTransitionTimer = 0;
  state.allies = [];
  state.player.maxHp = getPlayerMaxHp(); state.player.maxStam = getPlayerMaxStam();
  state.player.hp = state.player.maxHp; state.player.stam = state.player.maxStam;

  // Automatic Part 1 -> Part 2 -> Part 3 switching in Full Saga Mode
  if (state.isMarathon) {
    const arcIdx = waveNum <= 20 ? 0 : waveNum <= 40 ? 1 : 2;
    if (selectedArc.id !== STORY_ARCS[arcIdx].id) {
      selectedArc = STORY_ARCS[arcIdx];
      addFloater(canvas.width / 2, canvas.height / 2 - 96, "ENTERING " + selectedArc.name.toUpperCase() + "!", "#facc15");
    }
  }

  const localWave = state.isMarathon ? (((waveNum - 1) % 20) + 1) : waveNum;
  const bossData = customBoss || BOSS_ROSTER.find(b => b.part === selectedArc.id && b.wave === localWave);

  if (bossData) {
    HFTFAudio.playSFX("boss_warn");
    const _bId = (typeof selectedArc.id === "number" && selectedArc.id >= 1 && selectedArc.id <= 4) ? selectedArc.id : Math.min(4, Math.max(1, Math.ceil((state.wave || 1) / 5))); HFTFAudio.setTrack("boss" + _bId, false);
    spawnBoss(bossData);
    const extraAdds = state.isMarathon ? (selectedArc.id * 2) : (bossData.isFinal ? 2 : 0);
    state.waveTotalFoes = 1 + extraAdds;
    state.waveSpawnedFoes = 1;
  } else {
    const _pId = (typeof selectedArc.id === "number" && selectedArc.id >= 1 && selectedArc.id <= 4) ? selectedArc.id : Math.min(4, Math.max(1, Math.ceil((state.wave || 1) / 5))); HFTFAudio.setTrack("part" + _pId, false);
    const sagaBonus = state.isMarathon ? Math.floor(waveNum * 0.45) : 0;
    state.waveTotalFoes = 6 + localWave * 2 + sagaBonus;
    state.waveSpawnedFoes = 0;
  }

  state.spawnTimer = 0.4;
  hideAllScreens();
  document.getElementById("hud").classList.remove("hidden");
  if (instant) { state.mode = "playing"; }
  else {
    state.mode = "countdown"; state.countdown = 3.0;
    const cdEl = document.getElementById("countdown-overlay");
    cdEl.classList.remove("hidden"); cdEl.textContent = "3";
  }
}

function getStageSpawnPoint(part, stage, w, h) { const pad = 48; if (part === 3 && stage === 2) { const side = Math.floor(Math.random() * 3); if (side === 0) return { x: pad, y: 140 + Math.random() * (h - 300) }; if (side === 1) return { x: w - pad, y: 140 + Math.random() * (h - 300) }; return { x: 90 + Math.random() * (w - 180), y: 125 }; } if (part === 3 && stage === 1) { return { x: w - 54, y: 140 + Math.random() * (h - 280) }; } if (part === 3 && stage === 2) { const end = Math.random() < 0.5; return { x: w * 0.34 + Math.random() * (w * 0.32), y: end ? 120 : h - 120 }; } if (part === 3 && stage === 3) { const side = Math.random() < 0.5; return { x: side ? 46 : w - 46, y: h * 0.50 + Math.random() * (h * 0.36) }; } if (part === 3 && stage === 4) { const side = Math.random() < 0.5; return { x: side ? 46 : w - 46, y: 175 + Math.random() * (h - 300) }; } if (part === 3 && stage === 5) { const side = Math.random() < 0.5; return { x: side ? 46 : w - 46, y: 245 + Math.random() * (h - 396) }; } if (part === 2 && stage === 3) { const pr = Math.min(w, h) * 0.34; const dir = Math.floor(Math.random() * 4); const jitter = (Math.random() - 0.5) * 26; if (dir === 0) return { x: w * 0.5 + jitter, y: 112 + Math.random() * Math.max(24, h * 0.5 - pr - 112) }; if (dir === 1) return { x: w * 0.5 + jitter, y: h - 112 - Math.random() * Math.max(24, h * 0.5 - pr - 112) }; if (dir === 2) return { x: 42 + Math.random() * Math.max(24, w * 0.5 - pr - 42), y: h * 0.5 + jitter }; return { x: w - 42 - Math.random() * Math.max(24, w * 0.5 - pr - 42), y: h * 0.5 + jitter }; } const edge = Math.floor(Math.random() * 4); if (edge === 0) return { x: pad, y: 140 + Math.random() * (h - 250) }; if (edge === 1) return { x: w - pad, y: 140 + Math.random() * (h - 250) }; if (edge === 2) return { x: 90 + Math.random() * (w - 180), y: 125 }; return { x: 90 + Math.random() * (w - 180), y: h - 115 }; }
function spawnEnemy() { const effectivePart = state.debugBgPart ? state.debugBgPart : (state.isMarathon ? (state.wave > 40 ? 3 : state.wave > 20 ? 2 : 1) : (selectedArc ? selectedArc.id : 1)); const roll = Math.random(); const isSniper = roll < (state.isMarathon && state.wave > 20 ? 0.17 : 0.14); const archetype = isSniper ? "sniper" : (roll < 0.58 ? "brawler" : roll < 0.82 ? "rusher" : "heavy"); const factionMap = { 1: { brawler: (Math.random() < 0.5 ? "p1_ripper" : "p1_thug"), rusher: (Math.random() < 0.45 ? "p1_noble" : "p1_pack_zombie"), heavy: (Math.random() < 0.45 ? "p1_exec" : (Math.random() < 0.5 ? "p1_gargoyle" : "p1_knight")), sniper: (Math.random() < 0.34 ? "p1_ogre_sniper" : (Math.random() < 0.5 ? "p1_sniper" : "p1_vamp_sniper")) }, 2: { brawler: "p2_cyborg", rusher: "p2_vampire", heavy: "p2_construct", sniper: "p2_sniper" }, 3: { brawler: "p3_assassin", rusher: "p3_stand_rush", heavy: "p3_enforcer", sniper: "p3_sniper" } }; const _stNum = state.debugBgStage || ((((state.wave - 1) % 20) + 1) >= 20 ? 5 : (((state.wave - 1) % 20) + 1) >= 16 ? 4 : (((state.wave - 1) % 20) + 1) >= 11 ? 3 : (((state.wave - 1) % 20) + 1) >= 6 ? 2 : 1); const faction = effectivePart === 1 ? pickPart1StageFaction(_stNum, archetype) : (effectivePart === 2 && typeof pickPart2StageFaction === "function") ? pickPart2StageFaction(_stNum, archetype) : (effectivePart === 3 && typeof pickPart3StageFaction === "function") ? pickPart3StageFaction(_stNum, archetype) : (effectivePart === 5 && typeof pickPart5StageFaction === "function") ? pickPart5StageFaction(_stNum, archetype) : (effectivePart === 4 && typeof pickPart4StageFaction === "function") ? pickPart4StageFaction(_stNum, archetype) : (factionMap[effectivePart] || factionMap[1])[archetype]; const localW = ((state.wave - 1) % 20) + 1; const curStage = state.debugBgStage || ((((state.wave - 1) % 20) + 1) >= 20 ? 5 : (((state.wave - 1) % 20) + 1) >= 16 ? 4 : (((state.wave - 1) % 20) + 1) >= 11 ? 3 : (((state.wave - 1) % 20) + 1) >= 6 ? 2 : 1); const spPt = (effectivePart === 2 && curStage === 5) ? { x: canvas.width * 0.5 + Math.cos(roll * 96.8) * canvas.width * (archetype === "sniper" ? 0.415 : 0.31), y: canvas.height * 0.5 + Math.sin(roll * 96.8) * canvas.height * (archetype === "sniper" ? 0.335 : 0.23) } : (getStageSpawnPoint((effectivePart === 4 || effectivePart === 5) ? 1 : effectivePart, curStage, canvas.width, canvas.height) || { x: canvas.width * 0.5, y: canvas.height - 150 }); let x = Math.max(45, Math.min(canvas.width - 45, spPt.x)), y = Math.max((effectivePart === 4 || effectivePart === 5) ? 296 : 125, Math.min(canvas.height - 140, spPt.y)); const sagaPartMult = !state.isMarathon ? 1 : (state.wave > 50 ? 2.85 : state.wave > 40 ? 2.35 : state.wave > 30 ? 1.85 : state.wave > 20 ? 1.45 : state.wave > 10 ? 1.2 : 1); const scale = (1 + (state.wave - 1) * (state.isMarathon ? 0.18 : 0.11)) * sagaPartMult; const dmgScale = (1 + (state.wave - 1) * (state.isMarathon ? 0.115 : 0.09)) * (state.isMarathon && state.wave > 20 ? (state.wave > 40 ? 1.96 : 1.3) : 1); const partColors = ["#7f1d1d", "#9a3412", "#312e81"]; const baseHp = archetype === "heavy" ? 120 : archetype === "rusher" ? 72 : archetype === "sniper" ? 58 : 84; const baseSpd = archetype === "rusher" ? 215 : archetype === "heavy" ? 132 : archetype === "sniper" ? 196 : 176; const baseRad = archetype === "heavy" ? 21 : archetype === "sniper" ? 16 : 18; const initOrbit = Math.atan2(y - canvas.height * 0.5, x - canvas.width * 0.5); var _eDiff = (typeof getJojoDifficulty === "function") ? getJojoDifficulty() : { hp: 1, dmg: 1 }; var _eDiff = (typeof getJojoDifficulty === "function") ? getJojoDifficulty() : { hp: 1, dmg: 1 }; state.enemies.push({ x, y, r: baseRad, hp: Math.round(baseHp * scale), maxHp: Math.round(baseHp * scale), dmg: Math.round(_eDiff.dmg * (isSniper ? 12 : archetype === "heavy" ? 19 : 15) * dmgScale), speed: baseSpd * (state.isMarathon && state.wave > 20 ? 1.15 : 1), type: isSniper ? "sniper" : "grunt", archetype, faction, partId: effectivePart, color: partColors[effectivePart - 1] || "#7f1d1d", attackCd: (isSniper ? (1.75 + Math.random() * 0.7) : (1.15 + Math.random() * 0.6)) * (state.isMarathon && state.wave > 30 ? 0.8 : 1), stun: 0, burnTimer: 0, burnDmg: 0, vx: 0, vy: 0, patrolDir: Math.random() < 0.5 ? 1 : -1, orbitAngle: initOrbit, orbitDir: Math.random() < 0.5 ? 1 : -1, strafeTimer: 0, strafeDir: 1, animPhase: Math.random() * 6.28 }); state.waveSpawnedFoes++; }

function spawnBoss(b) {
  // Super-hard Boss multipliers for Full Saga Mode (Part 2 = 2.2x HP / 1.45x DMG, Part 3 = 3.8x HP / 1.9x DMG)
  const hpMult = 1.35 * (!state.isMarathon ? 1 : (selectedArc.id === 4 ? 4.6 : selectedArc.id === 3 ? 3.8 : selectedArc.id === 2 ? 2.2 : 1.15));
  const dmgMult = 1.2 * (!state.isMarathon ? 1 : (selectedArc.id === 4 ? 2.15 : selectedArc.id === 3 ? 1.9 : selectedArc.id === 2 ? 1.45 : 1.1));
  const spdMult = !state.isMarathon ? 1 : (selectedArc.id === 4 ? 1.22 : selectedArc.id === 3 ? 1.18 : selectedArc.id === 2 ? 1.1 : 1);

  var _eDiff = (typeof getJojoDifficulty === "function") ? getJojoDifficulty() : { hp: 1, dmg: 1 }; var _eDiff = (typeof getJojoDifficulty === "function") ? getJojoDifficulty() : { hp: 1, dmg: 1 }; state.enemies.push({
    x: canvas.width / 2, y: b.weapon === "dummy" ? (canvas.height / 2) : 155, r: Math.round((b.isFinal ? 34 : 28) * (b.id === "p1_10" ? 1.5 : 1)),
    hp: Math.round(b.hp * hpMult), maxHp: Math.round(b.hp * hpMult),
    dmg: Math.round(b.dmg * dmgMult), speed: Math.round(b.speed * spdMult),
    type: "boss", name: (state.isMarathon ? "[SAGA] " : "") + b.name,
    color: b.color, weapon: b.weapon, isFinal: !!b.isFinal,
    attackCd: 1.0, breakawayCd: 3.5, comboHitsTaken: 0, comboResetTimer: 0,
    stun: 0, burnTimer: 0, burnDmg: 0, vx: 0, vy: 0, phase: 1, superArmor: 0
  });
}

function triggerBossHyperArmor(en) {
  const p = state.player;
  en.breakawayCd = 3.8;
  en.comboHitsTaken = 0;
  en.stun = 0; en.iceBlockTimer = 0;
  en.superArmor = 3.0;
  en.windup = 0.25;
  en.queuedMove = { id: "nova_blast", label: "HYPER ARMOR COUNTER!", windup: 0.25 };
  state.shake = 10;
  state.effects.push({ type: "ring", x: en.x, y: en.y, r: 196, color: "#facc15", life: 0.45, maxLife: 0.45 });
  addFloater(en.x, en.y - en.r - 24, "HYPER ARMOR!", "#facc15");
  if (p && Math.hypot(p.x - en.x, p.y - en.y) <= 196 + p.r) {
    const pushAng = Math.atan2(p.y - en.y, p.x - en.x);
    p.x = Math.max(24, Math.min(canvas.width - 24, p.x + Math.cos(pushAng) * 95));
    p.y = Math.max(100, Math.min(canvas.height - 95, p.y + Math.sin(pushAng) * 95));
  }
}

function damageEnemy(en, amount, crit = false, knockback = 0, angle = 0) {
  if (!en || en.hp <= 0) return;
  if (en.voidTimer && en.voidTimer > 0) { addFloater(en.x, en.y - 24, "VOID ERASED!", "#a855f7"); return; }
  let scaledAmt = amount; if (knockback > 0 && state.stats && state.stats.kbDmgMult > 1) scaledAmt *= state.stats.kbDmgMult;
  if (en.type === "boss") {
    if (state.player && state.player.barrageTimer > 0) scaledAmt *= 0.96;
    if (en.phase === 2) scaledAmt *= 0.85;
  }
  const finalDmg = Math.max(1, Math.round(scaledAmt));
  if (en.superArmor > 0) { en.stun = 0; en.iceBlockTimer = 0; en.stunTimer = 0; en.hitstun = 0; }
  if (en.type === "boss" && en.hp - finalDmg > 0) {
    const nowMs = performance.now();
    if (!en._burstStart || nowMs - en._burstStart > 2800) { en._burstStart = nowMs; en._burstAcc = 0; }
    en._burstAcc += finalDmg;
    if (en._burstAcc >= (en.maxHp || 1000) * 0.35 && (!en._burstCd || nowMs - en._burstCd > 9600)) {
      en._burstCd = nowMs; en._burstAcc = 0; en.stun = 0; en.iceBlockTimer = 0; en.superArmor = Math.max(en.superArmor || 0, 1.4);
      state.shake = Math.max(state.shake || 0, 14);
      state.effects.push({ type: "water_ripple", x: en.x, y: en.y, r: 210, color: "#facc15", life: 0.45, maxLife: 0.45 });
      if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= 220) {
        const ba = Math.atan2(state.player.y - en.y, state.player.x - en.x);
        state.player.kbVx = Math.cos(ba) * 960; state.player.kbVy = Math.sin(ba) * 960;
        state.player.invuln = Math.max(state.player.invuln || 0, 0.55);
      }
      addFloater(en.x, en.y - 44, "AWAKENING SHOCKWAVE!!", "#facc15");
    }
  }
  en.hp -= finalDmg; if (en.weapon === "killerqueen_boss" && en.hp <= 0 && !en._ambFinished) { en.hp = 1; en.stun = 9.9; if (typeof triggerKiraAmbulanceDefeat === "function") triggerKiraAmbulanceDefeat(en); }
  if (typeof state !== "undefined") { state.dmgLog = state.dmgLog || []; state.dmgLog.push({ t: performance.now(), d: finalDmg }); }
  if (en.iceBlockTimer > 0 && en.iceBlockHp > 0) { en.iceBlockHp -= finalDmg; if (en.iceBlockHp <= 0) { en.iceBlockTimer = 0; en.iceBlockHp = 0; en.stun = 0.25; const shatterDmg = Math.round(en.iceBlockMaxHp * 0.85); en.hp -= shatterDmg; if (typeof state !== "undefined") { state.dmgLog = state.dmgLog || []; state.dmgLog.push({ t: performance.now(), d: shatterDmg }); } HFTFAudio.playSFX("m1_heavy"); state.shake = 10; state.effects.push({ type: "ring", x: en.x, y: en.y, r: 95, color: "#38bdf8", life: 0.35, maxLife: 0.35 }); for (let sh = 0; sh < 8; sh++) { const sa = (sh / 8) * Math.PI * 2; state.effects.push({ type: "sp_mach_ring", x: en.x + Math.cos(sa) * 32, y: en.y + Math.sin(sa) * 32, angle: sa, r: 22, color: "#bae6fd", life: 0.28, maxLife: 0.28 }); } addFloater(en.x, en.y - 38, "ICE SHATTER! " + shatterDmg, "#7dd3fc"); } }
  en._floaterSlot = ((en._floaterSlot || 0) + 1) % 8; const fOffX = ((en._floaterSlot % 4) - 1.5) * 18 + (Math.random() - 0.5) * 6; const fOffY = Math.floor(en._floaterSlot / 4) * 16; addFloater(en.x + fOffX, en.y - en.r - fOffY, (crit ? "CRIT " : "") + finalDmg, crit ? "#facc15" : "#fff");

  if (state.stats.lifeSteal > 0) {
    const lsStacks = Math.floor(state.stats.lifeSteal);
    const lsRem = state.stats.lifeSteal - lsStacks;
    for (let i = 0; i < lsStacks; i++) healPlayer(finalDmg);
    if (lsRem > 0) healPlayer(finalDmg * lsRem);
  }
  if (state.player && (!state.player.ultLock || state.player.ultLock <= 0)) {
    if (!window._noUltGain) { const _uBase = (state.player && state.player.barrageTimer > 0) ? 0.38 : 1.8; state.player.ult = Math.min(100, state.player.ult + (_uBase * (state.stats.ultChargeMult || 1))); }
  }

  // Anti-Infinite Combo Hyper-Armor check for Mini-Bosses & Final Bosses
  if (en.type === "boss" && en.stun > 0) { const _nowS = performance.now(); const _repS = (_nowS - (en._lastBossStun || 0)) < 9600; const _capS = _repS ? 0.96 : 1.35; if (en.stun > _capS) en.stun = _capS; if (!en._stunStamped) { en._stunStamped = true; en._lastBossStun = _nowS; } } else if (en.type === "boss") { en._stunStamped = false; } if(typeof triggerCosmeticFinisher === "function") window.triggerCosmeticFinisher(en, finalDmg, crit, !!(en && (en.hp + finalDmg) > 0)); if(state.player && (state.player.charId==="dio" || state.player.charId==="shadow_dio") && finalDmg >= 75 && !window._dioDonutCleave){ window._dioDonutCleave = true; (state.enemies||new Array()).forEach(oe => { if(oe && oe !== en && oe.hp > 0 && Math.hypot(oe.x - en.x, oe.y - en.y) <= 85) damageEnemy(oe, Math.round(finalDmg * 0.65), false, 140, Math.atan2(oe.y - en.y, oe.x - en.x)); }); window._dioDonutCleave = false; } if (en.type === "boss" && en.superArmor <= 0) {
    en.comboHitsTaken = (en.comboHitsTaken || 0) + 1;
    en.comboResetTimer = 1.2;
    if (en.breakawayCd <= 0 && (en.comboHitsTaken >= 3 || en.stun > 0 || en.iceBlockTimer > 0)) {
      triggerBossHyperArmor(en);
    }
  }

  if (knockback > 0 && en.superArmor <= 0) {
    const mult = en.type === "boss" ? 0.18 : 1;
    en.vx += Math.cos(angle) * knockback * mult;
    en.vy += Math.sin(angle) * knockback * mult;
  }

  if (typeof onMetaEnemyHit === "function") onMetaEnemyHit(en, finalDmg); if (typeof onJosephP3M1Hit === "function" && state.player && state.player.standExtend > 0) onJosephP3M1Hit(en, state.player.comboStep || 1, finalDmg); if (typeof onJosukeEnemyHit === "function") onJosukeEnemyHit(en, state.player ? (state.player.comboStep || 1) : 1, finalDmg, !!(state.player && state.player.standExtend > 0)); if (typeof onJotaroP4EnemyHit === "function") onJotaroP4EnemyHit(en, finalDmg, !!(state.player && state.player.standExtend > 0)); if (typeof onJotaroP3EnemyHit === "function") onJotaroP3EnemyHit(en, finalDmg, !!(state.player && state.player.standExtend > 0)); if (typeof onDioP1EnemyHit === "function") onDioP1EnemyHit(en, finalDmg, !!(state.player && state.player.standExtend > 0)); if (typeof onKiraEnemyHit === "function") onKiraEnemyHit(en, state.player ? (state.player.comboStep || 1) : 1, finalDmg, !!(state.player && state.player.standExtend > 0)); if (en.hp <= 0) { if (en.weapon === "killerqueen_boss" && typeof triggerKiraAmbulanceDefeat === "function") triggerKiraAmbulanceDefeat(en);
    state.kills++;
    const isBossDrop = !!(en.boss || en.type === "boss"); const reward = isBossDrop ? (85 + state.wave * 6) : (5 + Math.floor(state.wave * 1.1)); if (isBossDrop && state.effects) { for (let c = 0; c < 14; c++) { const ca = (c / 14) * 6.283; state.effects.push({ type: "ring", x: en.x + Math.cos(ca)*18, y: en.y + Math.sin(ca)*18, r: 4, maxR: 26, color: "#facc15", life: 0.45, maxLife: 0.45 }); } }
    state.lira += reward;
    addFloater(en.x, en.y - 28, "+" + reward + " \u2022", "#f59e0b");
  }
}

function performPrimaryAttack() { if (state.player && state.player.barrageTimer > 0) { state.player.barrageTimer = 0; state.player.standExtend = 0; state.player.wasBarraging = false; state.player._suppressBarrageKb = 0.35; } if (state.bossTimeStopTimer > 0) return;
  const p = state.player;
  if (!p || p.attackCd > 0 || p.barrageTimer > 0 || p.windupTask) return;

  p.comboStep = (p.comboStep % 3) + 1;
  p.comboTimer = (p.comboStep === 3) ? 1.35 : 0.95; if (typeof onDioP3PrimaryAttack === "function") onDioP3PrimaryAttack(p, p.comboStep === 3);
  const isThird = p.comboStep === 3;
  p.standExtend = isThird ? 0.44 : 0.30;
  HFTFAudio.playSFX(isThird ? "m1_heavy" : "m1", selectedChar.id);
  const _adm = 1 + Math.max(0, ((state.stats && state.stats.speedMult ? state.stats.speedMult : 1) - 1) * 0.5); p.attackCd = (isThird ? 0.52 : 0.23) / _adm;

  const _jSword = (selectedChar.id === "jonathan" && typeof isJonathanSwordActive === "function" && isJonathanSwordActive()); const range = selectedChar.id === "jonathan" ? (_jSword ? ((state.stats.uniques && state.stats.uniques.jonathan_swordmaster) ? 146 : 116) : 92) : selectedChar.id === "polnareff" ? ((typeof isPolnareffBladeActive === "function" && isPolnareffBladeActive()) ? (isThird ? 148 : 132) : ((state.stats.uniques && state.stats.uniques.polnareff_unshackled) ? 196 : 88)) : selectedChar.id === "joseph_p3" ? (isThird ? 152 : 138) : selectedChar.id === "joseph" ? 118 : 90;
  const coneWidth = selectedChar.id === "jonathan" ? 1.45 : 1.15;
  const { dmg, crit } = calcDamage(selectedChar.baseDmg * (isThird ? 1.6 : 1.0));

  if (selectedChar.id === "giorno" && typeof onGiornoM1Swing === "function") onGiornoM1Swing(p, p.comboStep || 1, range); if (selectedChar.id === "diavolo" && typeof onDiavoloM1Swing === "function" && onDiavoloM1Swing(p, p.comboStep || 1, range)) return; if (selectedChar.id === "kira" && typeof onKiraM1Swing === "function") onKiraM1Swing(p, p.comboStep || 1, range); if (selectedChar.id === "koichi" && typeof onKoichiM1Swing === "function" && onKoichiM1Swing(p, p.comboStep || 1, range)) return; if (selectedChar.id === "ringo" && typeof onRingoM1Swing === "function" && onRingoM1Swing(p)) return; if (selectedChar.id === "josuke" && typeof tryJosukeSniperM1 === "function" && tryJosukeSniperM1(p)) return; if (selectedChar.id === "josuke" && typeof onJosukeM1Swing === "function") onJosukeM1Swing(p, p.comboStep || 1, range); if (selectedChar.id === "joseph_p3") {
    state.effects.push({ type: "vine_whip", x: p.x, y: p.y, angle: p.angle, dir: p.comboStep % 2 === 0 ? -1 : 1, r: range, heavy: isThird, color: "#e879f9", life: 0.24, maxLife: 0.24 });
  } else if (selectedChar.id === "kars") {
    state.effects.push({ type: "light_blade", x: p.x, y: p.y, angle: p.angle, dir: p.comboStep % 2 === 0 ? -1 : 1, r: range, heavy: isThird, color: "#cbd5e1", life: 0.24, maxLife: 0.24 });
  } else if (selectedChar.id === "jonathan" && state.stats.uniques && state.stats.uniques.jonathan_sun) { state.effects.push({ type: "flame_breathing_m1", x: p.x, y: p.y, angle: p.angle, dir: p.comboStep % 2 === 0 ? 1 : -1, r: range * 1.18, heavy: isThird, life: 0.25, maxLife: 0.25 }); } else if (selectedChar.id === "jonathan") { state.effects.push({ type: (typeof isThird !== "undefined" && isThird) ? "sun_ripple_thrust" : "sun_ripple_slash", x: p.x, y: p.y, angle: (typeof lockedAngle !== "undefined" ? lockedAngle : p.angle), dir: (p.comboStep === 1 ? -1 : 1), r: (typeof r !== "undefined" ? r : range * 1.15), life: 0.28, maxLife: 0.28 });
    state.effects.push({ type: "sword_slash", x: p.x, y: p.y, angle: p.angle, dir: p.comboStep % 2 === 0 ? -1 : 1, r: range, heavy: isThird, color: "#fbbf24", life: 0.22, maxLife: 0.22 });
  } else {
    if (isThird && typeof isShadowDioSelected === "function" && isShadowDioSelected()) p._shDioStandFinisherTimer = 0.26; const isFistFighter = (selectedChar.id === "jotaro" || (selectedChar.id === "dio" && (!(typeof isShadowDioSelected === "function" && isShadowDioSelected()) || isThird)) || selectedChar.id === "josuke" || selectedChar.id === "giorno" || selectedChar.id === "dio_p1" || (selectedChar.id === "jonathan" && !_jSword)); const m1Side = (p.comboStep === 1) ? -1 : 1; const standFwd = selectedChar.id === "dio_p1" ? 34 : 96; const perpA = p.angle + Math.PI / 2; const vfxX = isFistFighter ? (p.x + Math.cos(p.angle) * standFwd + Math.cos(perpA) * (m1Side * 18)) : p.x; const vfxY = isFistFighter ? (p.y + Math.sin(p.angle) * standFwd + Math.sin(perpA) * (m1Side * 18)) : p.y; state.effects.push({ type: isFistFighter ? "stand_m1_strike" : "stand_punch", x: vfxX, y: vfxY, angle: p.angle, dir: m1Side, r: isFistFighter ? (isThird ? 96 : 44) : range, heavy: isThird, color: (typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? "#c084fc" : selectedChar.standColor, life: isThird ? 0.28 : 0.22, maxLife: isThird ? 0.28 : 0.22 }); if (_jSword) { state.effects.push({ type: "sword_slash", x: p.x, y: p.y, angle: p.angle, dir: p.comboStep % 2 === 0 ? 1 : -1, r: range * 1.22, heavy: true, color: "#facc15", life: 0.24, maxLife: 0.24 }); state.effects.push({ type: "ring", x: p.x + Math.cos(p.angle) * (range * 0.7), y: p.y + Math.sin(p.angle) * (range * 0.7), r: 44, color: "#fde047", life: 0.20, maxLife: 0.20 }); } if (selectedChar.id === "jotaro" || selectedChar.id === "dio" || selectedChar.id === "polnareff") { state.effects.push({ type: "sp_mach_ring", x: vfxX + Math.cos(p.angle) * 14, y: vfxY + Math.sin(p.angle) * 14, angle: p.angle, r: isThird ? 42 : 26, color: isThird ? "#facc15" : "#a855f7", life: 0.20, maxLife: 0.20 }); }
  }

  state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
    const dx = en.x - p.x, dy = en.y - p.y;
    const dist = Math.hypot(dx, dy);
    const diff = Math.atan2(Math.sin(Math.atan2(dy, dx) - p.angle), Math.cos(Math.atan2(dy, dx) - p.angle));
    if (dist <= range + en.r && Math.abs(diff) <= coneWidth) {
      const _jBladeMult = (_jSword && state.stats.uniques && state.stats.uniques.jonathan_swordmaster) ? 1.35 : (_jSword ? 1.18 : 1); damageEnemy(en, Math.round(dmg * _jBladeMult), crit, isThird ? 820 : 95, p.angle);
      if (selectedChar.id === "dio_p1") { const vKing = !!(state.stats.uniques && state.stats.uniques.dio1_king); healPlayer(Math.max(1, Math.round(dmg * (vKing ? 0.20 : 0.08)))); } if (selectedChar.id === "jonathan" && state.stats.uniques && state.stats.uniques.jonathan_sun) { en.burnTimer = Math.max(en.burnTimer || 0, 3.2); en.burnDmg = Math.max(en.burnDmg || 0, Math.round(dmg * 0.48 * (state.stats.burnMult || 1))); state.effects.push({ type: "flame_breathing_hit", x: en.x, y: en.y, angle: p.angle, r: isThird ? 58 : 42, life: 0.26, maxLife: 0.26 }); }
      if (isThird && en.superArmor <= 0) { en.stun = Math.max(en.stun, 0.55); state.shake = 9; }
    }
  });
}

function useSkill(key) { if (key === "V" && typeof tryJotaroP4TimeSnap === "function" && tryJotaroP4TimeSnap()) return; if (state.player && state.player.talonPinTimer > 0) return; if (key !== "Z" && state.player && state.player.barrageTimer > 0) { state.player.barrageTimer = 0; state.player.standExtend = 0; state.player._suppressBarrageKb = 0.35; }
  const p = state.player;
  if (!p || state.mode !== "playing") return; if (p.windupTask || (key !== "R" && p.cds[key] > 0 && p.cds[key] <= 0.22)) { p.skillBuffer = { key, expires: performance.now() + 220 }; return; } if (key !== "R" && p.cds[key] > 0) return;
  const sk = selectedChar.skills[key];
  const uq = state.stats.uniques || {};

  if (selectedChar && selectedChar.id === "giorno" && key === "C" && typeof window.tryGiornoSecondC === "function" && window.tryGiornoSecondC()) return; if (selectedChar && selectedChar.id === "diavolo" && key === "C" && typeof window.tryDiavoloOverdriveC === "function" && window.tryDiavoloOverdriveC()) return;
  // Josuke Two-Press Piercing Restoration Wall on C (Upgraded by Masonry Expansion & Unbreakable Fortress)
  if (selectedChar.id === "josuke" && key === "C" && state.wallObj && state.wallObj.life > 0) {
    const w = state.wallObj;
    state.wallObj = null;
    p.standExtend = 0.55;
    state.shake = 10;
    const { dmg, crit } = calcDamage(sk.dmg * (uq.josuke_fortress ? 1.96 : 1.35), true);
    const rockCount = (uq.josuke_fortress ? 14 : 5) + state.stats.extraProj;
    addFloater(w.x, w.y - 24, uq.josuke_fortress ? "FORTRESS SHATTER!" : "DORARARA SHATTER!", "#f472b6");
    for (let i = 0; i < rockCount; i++) {
      const a = p.angle + (i - (rockCount - 1) / 2) * 0.11;
      state.projectiles.push({
        fromPlayer: true, shape: "rock", pierce: uq.josuke_fortress ? 3 : 2, hitIds: [],
        x: w.x + Math.cos(a) * 18, y: w.y + Math.sin(a) * 18,
        vx: Math.cos(a) * 960, vy: Math.sin(a) * 960, r: 12, dmg: Math.round(dmg * 0.58), crit, color: "#94a3b8", life: 1.25
      });
    }
    return;
  }

  if (selectedChar && selectedChar.id === "jonathan" && typeof handleJonathanSkill === "function") { if (handleJonathanSkill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "joseph" && typeof handleJosephP2Skill === "function") { if (handleJosephP2Skill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "dio" && (key === "X" || key === "C") && typeof handleShadowDioSkill === "function" && handleShadowDioSkill(key, sk, p, p.angle)) return; if (selectedChar && selectedChar.id === "dio" && (key === "X" || key === "C") && typeof handleDioP3Skill === "function") { if (handleDioP3Skill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "polnareff" && typeof handlePolnareffSkill === "function") { if (handlePolnareffSkill(key, sk, p.angle)) return; } if (selectedChar && selectedChar.id === "caesar" && typeof handleCaesarSkill === "function") { if (handleCaesarSkill(key, sk, p.angle)) return; } if (selectedChar && selectedChar.id === "joseph_p3" && typeof handleJosephP3Skill === "function") { if (handleJosephP3Skill(key, sk, p.angle)) return; } if (selectedChar && selectedChar.id === "josuke" && typeof handleJosukeSkill === "function") { if (handleJosukeSkill(key, sk, p.angle)) return; } if (selectedChar && selectedChar.id === "giorno" && typeof handleGiornoSkill === "function") { if (handleGiornoSkill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "diavolo" && typeof handleDiavoloSkill === "function") { if (handleDiavoloSkill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "diavolo" && typeof handleDiavoloSkill === "function") { if (handleDiavoloSkill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "kira" && typeof handleKiraSkill === "function") { if (handleKiraSkill(key, sk, p.angle)) return; } if (selectedChar && selectedChar.id === "koichi" && typeof handleKoichiSkill === "function") { if (handleKoichiSkill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "dio_p1" && typeof handleDioP1Skill === "function") { if (handleDioP1Skill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "ringo" && typeof handleRingoSkill === "function") { if (handleRingoSkill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "jotaro") { if (typeof handleJotaroP4Skill === "function" && handleJotaroP4Skill(key, sk, p, p.angle)) return; if (typeof handleJotaroP3Skill === "function" && handleJotaroP3Skill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "giorno" && key === "R" && typeof handleGiornoSkill === "function") { handleGiornoSkill("R", sk, p, p.angle); return; } if (key === "R") {
    if (p.ult < 100) return;
    p.ult = 0;
    if (selectedChar && selectedChar.id === "polnareff" && typeof handlePolnareffSkill === "function") { handlePolnareffSkill("R", sk, p.angle); return; } if (selectedChar && selectedChar.id === "caesar" && typeof handleCaesarSkill === "function") { handleCaesarSkill("R", sk, p.angle); return; } if (selectedChar && selectedChar.id === "joseph_p3" && typeof handleJosephP3Skill === "function") { handleJosephP3Skill("R", sk, p.angle); return; } if (selectedChar && selectedChar.id === "josuke" && typeof handleJosukeSkill === "function") { handleJosukeSkill("R", sk, p.angle); return; } if (selectedChar && selectedChar.id === "giorno" && typeof handleGiornoSkill === "function") { if (handleGiornoSkill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "diavolo" && typeof handleDiavoloSkill === "function") { if (handleDiavoloSkill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "diavolo" && typeof handleDiavoloSkill === "function") { if (handleDiavoloSkill(key, sk, p, p.angle)) return; } if (selectedChar && selectedChar.id === "kira" && typeof handleKiraSkill === "function") { handleKiraSkill("R", sk, p.angle); return; } if (selectedChar && selectedChar.id === "koichi" && typeof handleKoichiSkill === "function") { handleKoichiSkill("R", sk, p, p.angle); return; } if (selectedChar && selectedChar.id === "jonathan" && typeof activateJonathanPluckUlt === "function") { activateJonathanPluckUlt(p); return; } if (selectedChar && selectedChar.id === "joseph" && typeof activateJosephBiplaneUlt === "function") { activateJosephBiplaneUlt(p); return; }
    p.ultLock = 1.6;
    p.invuln = 1.5; p.standExtend = 1.5; state.shake = 15;
    const { dmg, crit } = calcDamage(sk.dmg, false, true);
    const uRadMult = state.stats.ultRadiusMult || 1;

    if (selectedChar.id === "kars") { HFTFAudio.playSFX("beam"); const ajaExt = (state.stats.uniques && state.stats.uniques.kars_aja) ? 1.0 : 0; p.ultLock = 2.25 + ajaExt; p.invuln = 2.35 + ajaExt; p.wingTimer = 2.45 + ajaExt; p.ajaMaskTimer = 2.45 + ajaExt; p.apexBeamTimer = 2.25 + ajaExt; p.apexBeamTick = 0; p.apexBeamAngle = Math.atan2(mouse.y - p.y, mouse.x - p.x); p.angle = p.apexBeamAngle; state.shake = 14; addFloater(p.x, p.y - 40, "100x APEX HAMON RAY!!", "#facc15"); return; }
    if (selectedChar.id === "jotaro") { let target = null, bestD = 240; state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp > 0) { const dx = en.x - p.x, dy = en.y - p.y; const d = Math.hypot(dx, dy); const angDiff = Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - p.angle), Math.cos(Math.atan2(dy, dx) - p.angle))); if (d <= bestD && angDiff <= 0.85) { bestD = d; target = en; } } }); if (!target) { state.ult = Math.max(state.ult || 0, 96); p.ultLock = 0.25; addFloater(p.x, p.y - 34, "GRAB MISSED! (+96% ULT)", "#94a3b8"); state.effects.push({ type: "sp_mach_ring", x: p.x + Math.cos(p.angle) * 55, y: p.y + Math.sin(p.angle) * 55, angle: p.angle, r: 48, color: "#96748b", life: 0.25, maxLife: 0.25 }); return; } const grabAng = Math.atan2(target.y - p.y, target.x - p.x); p.angle = grabAng; p.x = target.x - Math.cos(grabAng) * (target.r + 36); p.y = target.y - Math.sin(grabAng) * (target.r + 36); p.ultLock = 1.75; p.invuln = 1.85; p.standExtend = 1.75; target.stun = 1.85; target.vx = 0; target.vy = 0; const { dmg, crit } = calcDamage(sk.dmg, false, true); p.spBeatdown = { target, angle: grabAng, timer: 1.55, tick: 0, hits: 0, isOH: !!(state.stats.uniques && state.stats.uniques.jotaro_oh), totalHits: (state.stats.uniques && state.stats.uniques.jotaro_oh) ? 22 : 14, hitDmg: Math.max(4, Math.round(dmg * 0.58)), finDmg: Math.round(dmg * 4.2), crit }; if (p.spBeatdown.isOH) p.cds.C = 0; HFTFAudio.playSFX("m1_heavy"); state.shake = 12; state.effects.push({ type: "ring", x: target.x, y: target.y, r: 75, color: "#facc15", life: 0.32, maxLife: 0.32 }); addFloater(target.x, target.y - 36, "ORA BEATDOWN LOCK!", "#facc15"); return; }
    if (sk.type === "ult_drop" && selectedChar.id === "dio" && state.timeStopTimer > 0 && (!state.timeStopZone || Math.hypot(mouse.x - state.timeStopZone.x, mouse.y - state.timeStopZone.y) <= state.timeStopZone.r)) { if (!state.debugInfCd && (p.stam || 0) < 55) { p.ult = 100; p.ultLock = 0; addFloater(p.x, p.y - 28, "NEED 55 STAMINA!", "#ef4444"); return; } if (!state.debugInfCd) p.stam -= 55; p.ultLock = 0; p.invuln = 0.25; spawnDioRoadRoller(mouse.x, mouse.y); return; } if (sk.type === "ult_drop") {
      HFTFAudio.playSFX("drop");
      const maxDropRange = 320;
      const distToMouse = Math.hypot(mouse.x - p.x, mouse.y - p.y);
      const dropAng = Math.atan2(mouse.y - p.y, mouse.x - p.x);
      const clampedDist = Math.min(maxDropRange, distToMouse);
      const dropX = p.x + Math.cos(dropAng) * clampedDist;
      const dropY = p.y + Math.sin(dropAng) * clampedDist;

      const isTanker = !!uq.dio_tanker; 
      const blastR = (isTanker ? 245 : 175) * uRadMult; state.effects.push({ type: isTanker ? "tanker_slam" : "roller_slam", x: dropX, y: dropY, r: blastR, color: isTanker ? "#f97316" : "#facc15", life: 1.05, maxLife: 1.05 });
      state.effects.push({ type: "drop", x: dropX, y: dropY, r: blastR, secret: isTanker, life: 1.15, maxLife: 1.15 });
      if (isTanker) addFloater(dropX, dropY - 45, "AN OIL TANKER FOR YOU!!", "#fb923c");
      state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
        if (Math.hypot(en.x - dropX, en.y - dropY) <= blastR + en.r) {
          damageEnemy(en, dmg, crit, 520, Math.atan2(en.y - dropY, en.x - dropX));
          if (en.superArmor <= 0) en.stun = Math.max(en.stun, 1.6);
          if (isTanker) { en.burnTimer = 4.0; en.burnDmg = Math.round(dmg * 0.16); }
        }
      });
    } else if (uq.jonathan_blade && selectedChar.id === "jonathan") {
      addFloater(p.x, p.y - 36, "LUCK & PLUCK AWAKENED!", "#facc15");
      for (let i = -2; i <= 2; i++) {
        const a = p.angle + i * 0.18;
        state.projectiles.push({
          fromPlayer: true, shape: "pluck_hamon_sword", hamonInfused: true, pierce: 99, hitIds: new Array(),
          x: p.x + Math.cos(a) * 32, y: p.y + Math.sin(a) * 32,
          vx: Math.cos(a) * 960, vy: Math.sin(a) * 960, r: Math.round(22 * uRadMult), dmg: Math.round(dmg * 6.5), crit, color: "#fde047", life: 1.4
      });
      }
    } else if (sk.type === "ult_vampire") { if (!uq.dio1_zombiemaster) { HFTFAudio.playSFX("beam"); const isKing = !!uq.dio1_king; const swDur = isKing ? 0.58 : 1.0; p.ultLock = swDur + 0.05; p.invuln = swDur + 0.15; p.dioRipper396 = { timer: swDur, duration: swDur, tick: 0, tickRate: isKing ? 0.045 : 0.08, startAngle: p.angle, curAngle: p.angle, dmg: Math.max(8, Math.round(dmg * (isKing ? 0.35 : 0.24))), crit, uMult: uRadMult }; state.shake = 14; addFloater(p.x, p.y - 40, isKing ? "VAMPIRE KING: OVERDRIVE 396\u2022 RIPPER!!" : "396\u2022 SPACE RIPPER ANNIHILATION!!", "#ef4444"); } else { HFTFAudio.playSFX("m1_heavy"); p.invuln = Math.max(p.invuln || 0, 0.55); p.standExtend = 0.45; state.shake = 10; } if (uq.dio1_zombiemaster) { const bAng = p.angle; const sxB = Math.max(45, Math.min(canvas.width - 45, p.x - Math.cos(bAng) * 185)); const syB = Math.max(115, Math.min(canvas.height - 110, p.y - Math.sin(bAng) * 185)); const txB = Math.max(45, Math.min(canvas.width - 45, p.x + Math.cos(bAng) * 155)); const tyB = Math.max(115, Math.min(canvas.height - 110, p.y + Math.sin(bAng) * 155)); state.allies.push({ isKnight: true, isBruford: true, ghoulType: 0, x: sxB, y: syB, vx: 0, vy: 0, r: 22, hp: Math.round(p.maxHp * 2.6), maxHp: Math.round(p.maxHp * 2.6), dmg: Math.round(dmg * 0.42), speed: 305, angle: bAng, attackCd: 0, life: 45.0, chargeTask: { sx: sxB, sy: syB, tx: txB, ty: tyB, timer: 0.34, dur: 0.34, angle: bAng, slashDmg: Math.round(dmg * 1.15) } }); addFloater(p.x, p.y - 58, "ZOMBIE MASTER: BRUFORD VANGUARD CHARGE!", "#38bdf8"); }
    } else if (sk.type === "ult_kars") {
      // Ultimate Kars [R]: Apex of Evolution (Unfurls wings + 12 piercing golden blades + solar burst)
      p.wingTimer = 2.5;
      const kRad = 296 * uRadMult;
      state.effects.push({ type: "ring", x: p.x, y: p.y, r: kRad, color: "#fde047", life: 0.7, maxLife: 0.7 });
      for (let i = 0; i < 12; i++) {
        const a = p.angle + (i / 12) * Math.PI * 2;
        state.projectiles.push({
          fromPlayer: true, shape: "feather", pierce: 4, hitIds: [],
          x: p.x + Math.cos(a) * 28, y: p.y + Math.sin(a) * 28,
          vx: Math.cos(a) * 960, vy: Math.sin(a) * 960, r: 10, dmg: Math.round(dmg * 0.7), crit, color: "#fde047", life: 1.4
        });
      }
      state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
        if (Math.hypot(en.x - p.x, en.y - p.y) <= kRad + en.r) damageEnemy(en, Math.round(dmg * 1.1), crit, 496, Math.atan2(en.y - p.y, en.x - p.x));
      });

    } else if (sk.type === "ult_counter") {
      const cRad = 295 * uRadMult;
      state.effects.push({ type: "vine_web", x: p.x, y: p.y, r: cRad, color: "#e879f9", life: 0.85, maxLife: 0.85 });
      state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
        if (Math.hypot(en.x - p.x, en.y - p.y) <= cRad + en.r) {
          damageEnemy(en, dmg, crit, 440, Math.atan2(en.y - p.y, en.x - p.x));
          if (en.superArmor <= 0) en.stun = Math.max(en.stun, 1.8);
        }
      });
    } else {
      const bRad = 235 * uRadMult;
      p.barrageTimer = 1.35 + Math.min(1.35, state.stats.barrageBonus * 0.85);
      if (selectedChar.id === "josuke") healPlayer(35);
      state.effects.push({ type: "ring", x: p.x, y: p.y, r: bRad, color: (typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? "#c084fc" : selectedChar.standColor, life: 0.96, maxLife: 0.96 });
      state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
        if (Math.hypot(en.x - p.x, en.y - p.y) <= bRad + en.r) damageEnemy(en, dmg * 5, crit, 496, Math.atan2(en.y - p.y, en.x - p.x));
      });
    }
    return;
  }


  if (sk.type === "timestop") { if (selectedChar.id === "jotaro" && uq.jotaro_oh) { if (p.cds.V > 0 || p.stam < sk.stam) return; state.tsAiming = false; p.stam -= sk.stam; p.cds.V = sk.cd * (1 - state.stats.cdr); p.cds.Z = 0; p.cds.X = 0; p.standExtend = 0.96; const { dmg, crit } = calcDamage((sk.dmg || selectedChar.skills.C.dmg || 42) * 0.85, true); p.spOverHeavenRain = { remaining: 8 + ((state.stats.jotVRank || 0) * 3), tick: 0, cx: mouse.x, cy: mouse.y, dmg, crit }; HFTFAudio.playSFX("beam"); state.shake = 12; addFloater(p.x, p.y - 36, "OVER HEAVEN: REALITY LIGHTNING!", "#38bdf8"); return; }
    if (p.cds.V > 0) return;
    if (!state.tsAiming) { if (p.stam >= sk.stam) state.tsAiming = true; return; }
    state.tsAiming = false; p.stam -= sk.stam; p.cds.V = sk.cd * (1 - state.stats.cdr);
    const radius = 195 * state.stats.vRadiusMult;
    state.timeStopTimer = 3.2 + state.stats.tsBonus;
    const maxTsR = 320 * (state.stats.vRadiusMult || 1), tdx = mouse.x - p.x, tdy = mouse.y - p.y, td = Math.hypot(tdx, tdy), tsX = td > maxTsR ? p.x + (tdx / td) * maxTsR : mouse.x, tsY = td > maxTsR ? p.y + (tdy / td) * maxTsR : mouse.y; state.timeStopZone = { x: tsX, y: tsY, r: radius };
    state.shake = 12;
    HFTFAudio.playSFX("timestop");

    const isOH = !!uq.jotaro_oh && selectedChar.id === "jotaro";
    if (isOH) {
      p.cds.Z = 0; p.cds.X = 0;
      addFloater(p.x, p.y - 36, "STAR PLATINUM: OVER HEAVEN!", "#38bdf8");
    }
    state.effects.push({ type: "ring", x: tsX, y: tsY, r: radius, color: isOH ? "#38bdf8" : "#facc15", life: 0.7, maxLife: 0.7 });
    const { dmg, crit } = calcDamage(sk.dmg + (isOH ? 110 : 0), true);
    state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
      if (Math.hypot(en.x - tsX, en.y - tsY) <= radius + en.r) {
        damageEnemy(en, dmg, crit, 0, 0);
        if (isOH) state.effects.push({ type: "hamon_bolt", x1: mouse.x, y1: mouse.y, x2: en.x, y2: en.y, color: "#38bdf8", life: 0.45, maxLife: 0.45 });
      }
    });
    return;
  }

  if (p.cds[key] > 0 || p.stam < sk.stam) return;
  p.stam -= sk.stam; p.cds[key] = sk.cd * (1 - state.stats.cdr);
  const windupTime = sk.windup || 0.25;
   if (!(selectedChar.id === "dio" && (key === "X" || key === "C"))) { p.standExtend = windupTime + 0.55; } else { p.dioSelfCastTimer = windupTime + 0.42; p.dioSelfCastType = key; }
  p.windupTask = { key, timer: windupTime, maxTimer: windupTime, angle: p.angle };
  addFloater(p.x, p.y - 34, sk.name.toUpperCase() + "!", selectedChar.standColor);
}

function executeSkillAfterWindup(key, lockedAngle) {
  const p = state.player;
  const sk = selectedChar.skills[key];
  const uq = state.stats.uniques || {};
  const { dmg, crit } = calcDamage(sk.dmg, true);
  state.shake = 6;

  if (selectedChar.id === "kars" && key === "X") { HFTFAudio.playSFX("beam"); p.wingTimer = Math.max(p.wingTimer || 0, 0.55); const count = 7 + (state.stats.extraProj || 0); const spread = 0.13; for (let i = 0; i < count; i++) { const fa = lockedAngle + (i - (count - 1) / 2) * spread; state.projectiles.push({ fromPlayer: true, shape: "black_feather", pierce: 2, hitIds: new Array(), homing: !!uq.kars_piranha, x: p.x + Math.cos(fa) * 28, y: p.y + Math.sin(fa) * 28, vx: Math.cos(fa) * 960, vy: Math.sin(fa) * 960, r: 10, dmg: Math.round(dmg * 0.42), crit, color: "#f8fafc", life: 1.4 }); } return; } if (selectedChar.id === "kars" && key === "C") { HFTFAudio.playSFX("beam"); p.invuln = Math.max(p.invuln || 0, 0.48); p.standExtend = 0.45; const maxKarsLegs = 1 + (state.stats.karsBonusDashes || 0); const karsDashSpd = 900 * (1 + (state.stats.karsBonusDashes || 0) * 0.10); p.karsDashTask = { leg: 0, maxLegs: maxKarsLegs, dashSpd: karsDashSpd, timer: 0.15, pause: 0, angle: lockedAngle, dmg: Math.round(dmg * 0.85), crit, hitIds: new Array() }; state.effects.push({ type: "light_blade", x: p.x + Math.cos(lockedAngle) * 44, y: p.y + Math.sin(lockedAngle) * 44, angle: lockedAngle, dir: 1, r: 95 * (state.stats.aoeScale || 1), color: "#cbd5e1", life: 0.26, maxLife: 0.26 }); state.effects.push({ type: "kars_maelstrom", x: p.x, y: p.y, angle: lockedAngle, r: 85, life: 0.30, maxLife: 0.30 }); return; }
  if (selectedChar.id === "kars" && key === "V") { HFTFAudio.playSFX("beam"); p.wingTimer = 1.25; const hasHamonU = !!(uq.kars_piranha || uq.kars_hamon); const isSolar = !!uq.kars_hamon; const total = (isSolar ? 10 : 6) + (state.stats.extraProj || 0); if (isSolar) addFloater(p.x, p.y - 34, "SUN-CONQUERING SWARM!", "#fb923c"); for (let b = 0; b < total; b++) { const isRat = (b % 2 === 1); const ba = lockedAngle + (b - (total - 1) / 2) * (isSolar ? 0.15 : 0.20); state.projectiles.push({ fromPlayer: true, shape: isRat ? "bio_rat" : "bio_piranha", noHamon: !hasHamonU, hamonInfused: hasHamonU, solarExplode: isSolar, pierce: 1, hitIds: new Array(), zigTimer: 0.14 + (b * 0.025), zigDir: b % 4 === 0 ? 1 : -1, baseAng: ba, x: p.x + Math.cos(ba) * 32, y: p.y + Math.sin(ba) * 32, vx: Math.cos(ba) * (isRat ? 496 : 540), vy: Math.sin(ba) * (isRat ? 496 : 540), r: 14, dmg: Math.round(dmg * 0.42), crit, color: isSolar ? "#fb923c" : "#38bdf8", life: 2.25 }); } return; }
  if (selectedChar.id === "jotaro" && key === "C") { let target = null, bestD = 296; state.effects.push({ type: "ring", x: p.x, y: p.y, r: 296, maxR: 296, color: "rgba(196,85,247,0.45)", life: 0.32, maxLife: 0.32 }); state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= 296) { const d = Math.hypot(en.x - mouse.x, en.y - mouse.y); if (d < bestD) { bestD = d; target = en; } } }); if (!target) { state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp > 0) { const d = Math.hypot(en.x - p.x, en.y - p.y); if (d < 296 && d < bestD) { bestD = d; target = en; } } }); } const oldX = p.x, oldY = p.y; let strikeAng = lockedAngle; if (target) { const behindAng = target.angle + Math.PI; const destX = Math.max(40, Math.min(canvas.width - 40, target.x + Math.cos(behindAng) * (target.r + 34))); const destY = Math.max(110, Math.min(canvas.height - 105, target.y + Math.sin(behindAng) * (target.r + 34))); p.x = destX; p.y = destY; strikeAng = Math.atan2(target.y - p.y, target.x - p.x); p.angle = strikeAng; } else { p.x = Math.max(40, Math.min(canvas.width - 40, p.x + Math.cos(lockedAngle) * 180)); p.y = Math.max(110, Math.min(canvas.height - 105, p.y + Math.sin(lockedAngle) * 180)); } p.invuln = Math.max(p.invuln || 0, 0.45); p.standExtend = 0.45; state.shake = 14; HFTFAudio.playSFX("timestop"); p.spTimeWarpCleanTimer = 0.5; state.effects.push({ type: "sp_time_warp", x: oldX, y: oldY, tx: p.x, ty: p.y, r: 78, life: 0.42, maxLife: 0.42 }); state.effects.push({ type: "sp_time_warp", x: p.x, y: p.y, tx: p.x, ty: p.y, r: 95, life: 0.46, maxLife: 0.46 }); const slamX = p.x + Math.cos(strikeAng) * 52, slamY = p.y + Math.sin(strikeAng) * 52; const slamR = 115 * (state.stats.aoeScale || 1); state.effects.push({ type: "sp_crusher_slam", x: slamX, y: slamY, angle: strikeAng, r: slamR, life: 0.45, maxLife: 0.45 }); state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp > 0 && Math.hypot(en.x - slamX, en.y - slamY) <= slamR + en.r) { damageEnemy(en, Math.round(dmg * 1.15), crit, 920, strikeAng); if (en.superArmor <= 0) en.stun = Math.max(en.stun || 0, 0.95); state.spHitDistortTimer = 0.30; } }); if (state.stats.uniques && state.stats.uniques.jotaro_meteor) { p.spMeteorChain = { remaining: 2, step: 1, timer: 0.28, target, dmg, crit }; } addFloater(p.x, p.y - 36, "STAR CRUSHER!", "#a855f7"); return; }
  if (sk.type === "barrage") {
    p.barrageTimer = 1.2 + Math.min(1.25, state.stats.barrageBonus * 0.85);
    p.standExtend = p.barrageTimer;
  } else if (selectedChar.id === "josuke" && key === "C") {
    const isFortress = !!uq.josuke_fortress;
    const wx = p.x + Math.cos(lockedAngle) * 58, wy = p.y + Math.sin(lockedAngle) * 58;
    state.wallObj = { x: wx, y: wy, angle: lockedAngle, life: isFortress ? 10.0 : 8.0, maxLife: 10.0, scale: state.stats.wallScale * (isFortress ? 1.4 : 1) };
    if (isFortress) { healPlayer(25); addFloater(p.x, p.y - 36, "+25 HP FORTRESS!", "#4ade80"); }
    state.effects.push({ type: "ring", x: wx, y: wy, r: 75, color: "#f472b6", life: 0.35, maxLife: 0.35 });
    addFloater(wx, wy - 28, "PRESS [C] TO LAUNCH!", "#f472b6");
    state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
      if (Math.hypot(en.x - wx, en.y - wy) <= 75 + en.r) {
        damageEnemy(en, Math.round(dmg * 0.6), crit, 296, lockedAngle);
        if (en.superArmor <= 0) en.stun = Math.max(en.stun, 0.7);
      }
    });
  } else if (uq.jonathan_sun && selectedChar.id === "jonathan" && key === "X") {
    // UNIQUE: Scarlet Sun Inferno (396\u2022 solar blast + double Hamon Burn!)
    const r = 195 * state.stats.aoeScale;
    p.standExtend = 0.45; p.skillSwingTimer = 0.42; state.effects.push({ type: "flame_breathing_slash", x: p.x, y: p.y, angle: lockedAngle, r, life: 0.46, maxLife: 0.46 });
    state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
      if (Math.hypot(en.x - p.x, en.y - p.y) <= r + en.r) {
        damageEnemy(en, Math.round(dmg * 1.25), crit, 380, Math.atan2(en.y - p.y, en.x - p.x));
        en.burnTimer = 4.0;
        en.burnDmg = Math.round(dmg * 0.55 * state.stats.burnMult);
      }
    });
  } else if (uq.jotaro_meteor && selectedChar.id === "jotaro" && key === "C") {
    // UNIQUE: Star Breaker Meteor (3 cascading shockwaves forward!)
    for (let step = 1; step <= 3; step++) {
      const mx = p.x + Math.cos(lockedAngle) * (step * 78), my = p.y + Math.sin(lockedAngle) * (step * 78);
      state.effects.push({ type: "ring", x: mx, y: my, r: 95, color: "#a855f7", life: 0.4 + step * 0.1, maxLife: 0.7 });
      state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
        if (Math.hypot(en.x - mx, en.y - my) <= 95 + en.r) {
          damageEnemy(en, Math.round(dmg * 0.96), crit, 320, lockedAngle);
          if (en.superArmor <= 0) en.stun = Math.max(en.stun, 0.8);
        }
      });
    }
  } else if (sk.type === "cone" || sk.type === "aoe_front") {
    const _jConeBoost = (selectedChar.id === "jonathan" && uq.jonathan_blade) ? 1.30 : 1; const r = (sk.type === "cone" ? 196 : selectedChar.id === "joseph" ? 196 : 135) * state.stats.aoeScale * _jConeBoost;
    p._bloodDrainDone = false; if (selectedChar.id === "dio_p1") { p._noVehDeflect = 0.7; if (state.stats.tsVehKinetic && state.trafficVehicles) { state.trafficVehicles.forEach(v => { if (!v.isRoadRoller && Math.hypot(v.x - p.x, v.y - p.y) <= 230 && Math.abs(Math.atan2(Math.sin(Math.atan2(v.y - p.y, v.x - p.x) - p.angle), Math.cos(Math.atan2(v.y - p.y, v.x - p.x) - p.angle))) <= 1.05) { v.iceTimer = 3.0; v.deflected = false; v.vy = 0; state.effects.push({ type: "ring", x: v.x, y: v.y, r: 12, maxR: v.hw + 18, color: "#38bdf8", life: 0.25, maxLife: 0.25 }); addFloater(v.x, v.y - 26, "VEHICLE FROZEN!", "#38bdf8"); } }); } } if (selectedChar.id === "dio_p1" && state.stats.tsPropKinetic && state.props) { state.props.forEach(pr => { if (pr.hp > 0 && Math.hypot(pr.x - p.x, pr.y - p.y) <= 185 && Math.abs(Math.atan2(Math.sin(Math.atan2(pr.y - p.y, pr.x - p.x) - p.angle), Math.cos(Math.atan2(pr.y - p.y, pr.x - p.x) - p.angle))) <= 0.85) { pr.iceTimer = 3.0; pr.vx = 0; pr.vy = 0; pr.vrot = 0; state.effects.push({ type: "ring", x: pr.x, y: pr.y, r: 8, maxR: pr.r + 18, color: "#38bdf8", life: 0.25, maxLife: 0.25 }); addFloater(pr.x, pr.y - 22, "PROP FROZEN!", "#38bdf8"); } }); } const fxType = ((selectedChar.id === "dio" && !(typeof isShadowDioSelected === "function" && isShadowDioSelected())) || selectedChar.id === "dio_p1") ? "ice_cone" : selectedChar.id === "jonathan" ? "fire_slash" : selectedChar.id === "joseph" ? "hermit_slash" : "ground_slam";
    state.effects.push({ type: fxType, x: p.x, y: p.y, angle: lockedAngle, r, color: (typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? "#c084fc" : selectedChar.standColor, life: 0.45, maxLife: 0.45 }); if (selectedChar.id === "jonathan" && fxType === "fire_slash") { p.standExtend = 0.45; p.skillSwingTimer = 0.38; }
    state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
      const dx = en.x - p.x, dy = en.y - p.y;
      if (Math.hypot(dx, dy) <= r + en.r && Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - lockedAngle), Math.cos(Math.atan2(dy, dx) - lockedAngle))) <= 1.25) {
        const _jSkMult = (selectedChar.id === "jonathan" && uq.jonathan_blade) ? 1.35 : 1; damageEnemy(en, Math.round(dmg * _jSkMult), crit, 350, lockedAngle);
        if (en.superArmor <= 0) en.stun = Math.max(en.stun, 0.75 + (selectedChar.id === "joseph" ? state.stats.tsBonus : 0));
        if (selectedChar.id === "dio_p1" || selectedChar.id === "dio") { en.iceBlockTimer = (en.type === "boss" ? 3.2 : 4.2) + (state.stats.tsBonus || 0); en.iceBlockMaxHp = Math.max(45, Math.round(dmg * 1.45)); en.iceBlockHp = en.iceBlockMaxHp; if (en.weapon !== "dummy") en.stun = Math.max(en.stun || 0, en.iceBlockTimer); addFloater(en.x, en.y - 32, "VAPORIZATION FROZEN!", "#38bdf8"); if (selectedChar.id === "dio_p1" && state.stats.uniques && state.stats.uniques.dio1_king && !p._bloodDrainDone && en.hp > 0) { p._bloodDrainDone = true; const gAng = Math.atan2(en.y - p.y, en.x - p.x); p.angle = gAng; p.ultLock = 0.86; p.invuln = 0.96; p.standExtend = 0.84; p.dioBloodDrainGrab = { target: en, timer: 0.80, tick: 0, angle: gAng, tickDmg: Math.max(8, Math.round(dmg * 0.36)), throwDmg: Math.round(dmg * 1.15), crit: true }; HFTFAudio.playSFX("m1_heavy", "dio_p1"); state.shake = 9; addFloater(en.x, en.y - 48, "VAMPIRE KING: BLOOD DRAIN GRAB!", "#ef4444"); } } if (selectedChar.id === "jonathan" && state.stats.uniques && state.stats.uniques.jonathan_sun) { state.effects.push({ type: "flame_breathing_m1", x: p.x, y: p.y, angle: p.angle, dir: p.comboStep % 2 === 0 ? 1 : -1, r: range * 1.18, heavy: isThird, life: 0.25, maxLife: 0.25 }); } else if (selectedChar.id === "jonathan") { state.effects.push({ type: (typeof isThird !== "undefined" && isThird) ? "sun_ripple_thrust" : "sun_ripple_slash", x: p.x, y: p.y, angle: (typeof lockedAngle !== "undefined" ? lockedAngle : p.angle), dir: (p.comboStep === 1 ? -1 : 1), r: (typeof r !== "undefined" ? r : range * 1.15), life: 0.28, maxLife: 0.28 });
          en.burnTimer = 3.0;
          en.burnDmg = Math.round(dmg * (selectedArc.id <= 2 ? 0.35 : 0.22) * state.stats.burnMult);
        }
      }
    });
  } else if (sk.type === "dash_strike") {
    const ox = p.x, oy = p.y;
    p.x = Math.max(30, Math.min(canvas.width - 30, p.x + Math.cos(lockedAngle) * 155));
    p.y = Math.max(100, Math.min(canvas.height - 95, p.y + Math.sin(lockedAngle) * 155));
    p.invuln = 0.4;
    state.effects.push({ type: "hamon_bolt", x1: ox, y1: oy, x2: p.x, y2: p.y, color: "#fbbf24", life: 0.42, maxLife: 0.42 });
    state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
      if (Math.hypot(en.x - p.x, en.y - p.y) <= 105 + en.r) {
        damageEnemy(en, dmg, crit, 380, lockedAngle);
        if (en.superArmor <= 0) en.stun = Math.max(en.stun, 0.8);
      }
    });
  } else if (sk.type === "snare") {
    // Joseph [C]: Hermit Vine Snare (Directional forward thorny vine lash that pulls & roots foes!)
    const lashLen = 290 * state.stats.aoeScale;
    const endX = p.x + Math.cos(lockedAngle) * lashLen;
    const endY = p.y + Math.sin(lockedAngle) * lashLen;
    state.effects.push({ type: "vine_lash", x1: p.x, y1: p.y, x2: endX, y2: endY, color: "#e879f9", life: 0.45, maxLife: 0.45 });
    if (uq.joseph_secret && selectedChar.id === "joseph") {
      p.invuln = Math.max(p.invuln, 2.5);
      p.secretSpeedTimer = 2.0;
      addFloater(p.x, p.y - 36, "SECRET JOESTAR TECHNIQUE!", "#38bdf8");
    }
    state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
      const t = Math.max(0, Math.min(1, ((en.x - p.x) * (endX - p.x) + (en.y - p.y) * (endY - p.y)) / (lashLen * lashLen)));
      const px = p.x + t * (endX - p.x), py = p.y + t * (endY - p.y);
      if (Math.hypot(en.x - px, en.y - py) <= en.r + 48) {
        damageEnemy(en, dmg, crit, -340, lockedAngle);
        if (en.superArmor <= 0) en.stun = Math.max(en.stun, 1.45 + state.stats.tsBonus * 0.4);
      }
    });
  } else if (sk.type === "ring") {
    // Joseph [V] (Overdrive Vine Cage) | Jonathan [V] (Sendo Hamon Wave) | Josuke [V] (Restoration Beatdown)
    const rad = 185 * state.stats.vRadiusMult;
    const isReq = uq.josuke_requiem && selectedChar.id === "josuke";
    const fxType = selectedChar.id === "joseph" ? "vine_cage" : selectedChar.id === "jonathan" ? "water_wave" : "ground_slam";
    state.effects.push({ type: fxType, x: p.x, y: p.y, r: rad, color: (typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? "#c084fc" : selectedChar.standColor, life: 0.55, maxLife: 0.55 });
    if (selectedChar.id === "josuke") {
      healPlayer(isReq ? 55 : 22);
      if (isReq) addFloater(p.x, p.y - 36, "RESTORATION REQUIEM +45 HP!", "#f472b6");
    }
    const hitMult = isReq ? 1.55 : 1.0;
    state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
      if (Math.hypot(en.x - p.x, en.y - p.y) <= rad + en.r) {
        damageEnemy(en, Math.round(dmg * hitMult), crit, 400, Math.atan2(en.y - p.y, en.x - p.x));
        if (en.superArmor <= 0) en.stun = Math.max(en.stun, 1.25 + state.stats.tsBonus * 0.4);
      }
    });
  } else if (sk.type === "line") { if (selectedChar.id === "jotaro") { state.effects.push({ type: "sp_star_finger", x: p.x, y: p.y, angle: lockedAngle, len: 270 * (state.stats.aoeScale || 1), life: 0.34, maxLife: 0.34 }); }
    HFTFAudio.playSFX("beam");
    const lineLen = selectedChar.id === "josuke" ? 480 : 315;
    const offsets = (state.stats.twinLine && selectedChar.id === "jotaro") ? [-0.10, 0.10] : new Array(1).fill(0);
    offsets.forEach(off => {
      const a = lockedAngle + off;
      const endX = p.x + Math.cos(a) * lineLen, endY = p.y + Math.sin(a) * lineLen;
      const fxType = selectedChar.id === "josuke" ? "bearing_shot" : "star_finger";
      state.effects.push({ type: fxType, x1: p.x, y1: p.y, x2: endX, y2: endY, color: (typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? "#c084fc" : selectedChar.standColor, life: 0.42, maxLife: 0.42 });
      state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
        const t = Math.max(0, Math.min(1, ((en.x - p.x) * (endX - p.x) + (en.y - p.y) * (endY - p.y)) / (lineLen * lineLen)));
        const px = p.x + t * (endX - p.x), py = p.y + t * (endY - p.y);
        if (Math.hypot(en.x - px, en.y - py) <= en.r + 26) {
          damageEnemy(en, dmg, crit, 280, a);
          if (en.superArmor <= 0) en.stun = Math.max(en.stun, 1.0);
        }
      });
    });
  } else if (sk.type === "stingy_eyes") {
    // Dio Brando [X]: Space Ripper Stingy Eyes (Twin or Quad crimson lasers)
    HFTFAudio.playSFX("beam");
    const angles = uq.dio1_stingy ? [-0.15, -0.05, 0.05, 0.15] : [-0.04, 0.04];
    angles.forEach(off => {
      const a = lockedAngle + off;
      const ex = p.x + Math.cos(a) * 960, ey = p.y + Math.sin(a) * 960;
      state.effects.push({ type: "stingy_beam", x1: p.x, y1: p.y, x2: ex, y2: ey, color: "#ef4444", life: 0.36, maxLife: 0.36 });
      state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
        const t = Math.max(0, Math.min(1, ((en.x - p.x) * (ex - p.x) + (en.y - p.y) * (ey - p.y)) / 270400));
        if (Math.hypot(en.x - (p.x + t * (ex - p.x)), en.y - (p.y + t * (ey - p.y))) <= en.r + 18) {
          damageEnemy(en, Math.round(dmg * 0.75), crit, 220, a);
          if (uq.dio1_stingy) healPlayer(3);
        }
      });
    });
  } else if (sk.type === "summon_zombies") {
    // Dio Brando [V]: Zombie Rise (Summons 2+ allied undead minions to hunt enemies!)
    const count = 2 + state.stats.extraProj;
    const isKnight = !!uq.dio1_zombiemaster;
    addFloater(p.x, p.y - 34, isKnight ? "FORTIFIED ZOMBIE KNIGHTS!" : "ZOMBIES RISE!", isKnight ? "#38bdf8" : "#dc2966");
    for (let i = 0; i < count; i++) {
      const a = lockedAngle + (i - (count - 1) / 2) * 0.55;
      state.allies.push({ ghoulType: (state.allies.length + i) % 3,
        x: p.x + Math.cos(a) * 48, y: p.y + Math.sin(a) * 48,
        r: isKnight ? 19 : 15,
        hp: isKnight ? 296 : 120, maxHp: isKnight ? 296 : 120,
        dmg: Math.round(dmg * (isKnight ? 1.5 : 1.0) * state.stats.aoeScale),
        speed: isKnight ? 255 : 210,
        isKnight, attackCd: 0.4, life: 16.0, maxLife: 16.0
      });
    }
  } else if (sk.type === "blade_whirlwind") {
    // Ultimate Kars [C]: Light-Mode Saw Whirlwind (Spins, shreds nearby foes, & deflects enemy bullets!)
    const spinR = 145 * state.stats.aoeScale;
    p.spinTimer = 0.45;
    p.invuln = Math.max(p.invuln, 0.35);
    state.effects.push({ type: "ring", x: p.x, y: p.y, r: spinR, color: "#fde047", life: 0.45, maxLife: 0.45 });
    state.effects.push({ type: "sword_slash", x: p.x, y: p.y, angle: lockedAngle, dir: 1, r: spinR * 0.9, heavy: true, color: "#e2e8f0", life: 0.35, maxLife: 0.35 });
    state.effects.push({ type: "sword_slash", x: p.x, y: p.y, angle: lockedAngle + Math.PI, dir: -1, r: spinR * 0.9, heavy: true, color: "#fde047", life: 0.35, maxLife: 0.35 });
    state.projectiles.forEach(pr => {
     if (pr.spawnToxicPool && pr.life <= 0.03) { pr.spawnToxicPool = false; state.effects.push({ type: "toxic_pool", x: pr.x, y: pr.y, r: 96, dmg: Math.round(pr.dmg * 0.45), tick: 0, life: 3.5, maxLife: 3.5 }); }
      if (!pr.fromPlayer && Math.hypot(pr.x - p.x, pr.y - p.y) <= spinR + pr.r) pr.life = 0;
    });
    state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
      if (Math.hypot(en.x - p.x, en.y - p.y) <= spinR + en.r) {
        damageEnemy(en, dmg, crit, 340, Math.atan2(en.y - p.y, en.x - p.x));
        if (en.superArmor <= 0) en.stun = Math.max(en.stun, 0.75 + (selectedChar.id === "joseph" ? state.stats.tsBonus : 0));
      }
    });
  } else if (sk.type === "bio_swarm") {
    // Ultimate Kars [V]: Ultimate Bio-Swarm (6 or 10 homing mutant piranhas & squirrels!)
    const isSolar = !!uq.kars_hamon;
    const count = (isSolar ? 10 : 6) + state.stats.extraProj;
    addFloater(p.x, p.y - 34, isSolar ? "SUN-CONQUERING SWARM!" : "BIO-MUTATION SWARM!", isSolar ? "#fb923c" : "#fde047");
    for (let i = 0; i < count; i++) {
      const a = lockedAngle + (i - (count - 1) / 2) * 0.24;
      state.projectiles.push({
        fromPlayer: true, shape: "critter", homing: true, pierce: 2, solarBurst: isSolar, hitIds: [],
        x: p.x + Math.cos(a) * 30, y: p.y + Math.sin(a) * 30,
        vx: Math.cos(a) * 480, vy: Math.sin(a) * 480,
        r: 11, dmg, crit, color: isSolar ? "#f97316" : "#a855f7", life: 2.2
      });
    }

  } else if (sk.type === "feather_volley") {
    // Ultimate Kars [X]: Feather Scale Volley (5+ piercing golden razor feathers / homing piranhas)
    const count = 5 + state.stats.extraProj;
    const isPiranha = !!uq.kars_piranha;
    for (let i = 0; i < count; i++) {
      const a = lockedAngle + (i - (count - 1) / 2) * 0.14;
      state.projectiles.push({
        fromPlayer: true, shape: "feather", pierce: 3, homing: isPiranha, hitIds: [],
        x: p.x + Math.cos(a) * 28, y: p.y + Math.sin(a) * 28,
        vx: Math.cos(a) * 960, vy: Math.sin(a) * 960, r: 10,
        dmg, crit, color: isPiranha ? "#f43f5e" : "#fde047", life: 1.5
      });
    }

  } else if (sk.type === "fan_knives" || sk.type === "projectile") {
    const isClacker = sk.type === "projectile";
    if (isClacker && uq.joseph_aja && selectedChar.id === "joseph") {
      // UNIQUE: Red Stone of Aja solar laser beams alongside Clackers!
      for (let b = -1; b <= 1; b += 2) {
        const ba = lockedAngle + b * 0.08;
        const ex = p.x + Math.cos(ba) * 396, ey = p.y + Math.sin(ba) * 396;
        state.effects.push({ type: "stingy_beam", x1: p.x, y1: p.y, x2: ex, y2: ey, color: "#f43f5e", life: 0.35, maxLife: 0.35 });
        state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
          const t = Math.max(0, Math.min(1, ((en.x - p.x) * (ex - p.x) + (en.y - p.y) * (ey - p.y)) / (396 * 396)));
          if (Math.hypot(en.x - (p.x + t * (ex - p.x)), en.y - (p.y + t * (ey - p.y))) <= en.r + 18) damageEnemy(en, Math.round(dmg * 0.9), crit, 200, ba);
        });
      }
    }
    if (!isClacker && selectedChar.id === "dio" && state.timeStopTimer > 0) { const tsSpamMult = Math.max(0.22, 0.75 - (state.stats.dioTsKnifeSpam || 0) * 0.22); p.cds.X *= tsSpamMult; addFloater(p.x, p.y - 30, "CHECKMATE VOLLEY!", "#facc15"); } const isVampKnives = !isClacker && !!uq.dio_knives && selectedChar.id === "dio";
    const count = isVampKnives ? 14 : (isClacker ? 1 : 5) + state.stats.extraProj;
    for (let i = 0; i < count; i++) {
      const a = lockedAngle + (i - (count - 1) / 2) * (isVampKnives ? 0.09 : isClacker ? 0.22 : 0.14);
      state.projectiles.push({
        fromPlayer: true, shape: isClacker ? "clacker" : "knife", boomerang: isClacker,
        pierce: isVampKnives ? 3 : 0, hitIds: [],
        x: p.x + Math.cos(a) * 26, y: p.y + Math.sin(a) * 26,
        vx: Math.cos(a) * (isVampKnives ? 996 : 850), vy: Math.sin(a) * (isVampKnives ? 996 : 850),
        r: isClacker ? 24 : 7, dmg: isClacker ? Math.round(dmg * 1.85) : dmg, crit, color: isClacker ? "#c084fc" : "#facc15", life: isClacker ? 1.55 : 1.35
      });
    }
  }
}




/* ==========================================================================
   SHOP, PAUSE & HUD UPDATES
   ========================================================================== */
function triggerTestBossMove(moveIdx, forceP2) {
  const boss = state.enemies.find(e => e.type === "boss" && e.hp > 0);
  if (!boss || !state.player) return;
  if (forceP2) {
    boss.phase = boss.phase === 2 ? 1 : 2;
    if (boss.phase === 2 && boss.hp > boss.maxHp * 0.45) boss.hp = Math.round(boss.maxHp * 0.45);
    addFloater(boss.x, boss.y - 44, "TEST PHASE " + boss.phase, "#facc15");
    syncBossTestToolbar();
    return;
  }
  const pool = getBossMoveset(boss);
  const uniqueMoves = [];
  const seen = new Set();
  pool.forEach(m => { if (!seen.has(m.id)) { seen.add(m.id); uniqueMoves.push(m); } });
  const chosen = uniqueMoves[moveIdx];
  if (!chosen) return;
  boss.activeMove = null;
  boss.attackCd = 0;
  boss.queuedMove = chosen;
  boss.windup = chosen.windup;
  boss.angle = Math.atan2(state.player.y - boss.y, state.player.x - boss.x);
  addFloater(boss.x, boss.y - boss.r - 22, "[TEST] " + chosen.label, "#38bdf8");
}

function grantTestCard(cardId) {
  const card = UPGRADE_POOL.find(c => c.id === cardId);
  if (!card || !state.stats) return;
  state.upgradeCounts = state.upgradeCounts || {};
  state.upgradeCounts[card.id] = (state.upgradeCounts[card.id] || 0) + 1;
  state.ownedUpgrades = state.ownedUpgrades || []; state.ownedUpgrades.push(card.name);
  card.apply(state.stats);
  if (state.player && state.player.cbTimer > 0) { state.player.cbTimer -= dt; state.player.x = Math.max(36, Math.min(canvas.width - 36, state.player.x + state.player.cbVx * dt)); state.player.y = Math.max(108, Math.min(canvas.height - 102, state.player.y + state.player.cbVy * dt)); } if (state.player) {
    const newMaxHp = getPlayerMaxHp();
    const newMaxStam = getPlayerMaxStam();
    const hpDiff = Math.max(0, newMaxHp - state.player.maxHp);
    state.player.maxHp = newMaxHp;
    state.player.hp = Math.min(newMaxHp, state.player.hp + hpDiff);
    state.player.maxStam = newMaxStam;
    state.player.stam = Math.min(newMaxStam, state.player.stam);
  }
  HFTFAudio.playSFX("buy");
  addFloater(canvas.width / 2, 110, "ADDED: " + card.name, "#4ade80");
  const modal = document.getElementById("test-card-picker");
  if (modal) openCardPickerModal();
}

function openCardPickerModal() {
  let modal = document.getElementById("test-card-picker");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "test-card-picker";
    modal.style.cssText = "position:fixed;inset:0;z-index:10000;background:rgba(2,6,23,0.82);display:flex;align-items:center;justify-content:center;font-family:sans-serif;";
    document.body.appendChild(modal);
  }
  modal.style.display = "flex";
  state.upgradeCounts = state.upgradeCounts || {};
  const rarCols = { common: "#94a3b8", uncommon: "#22c55e", rare: "#38bdf8", epic: "#c084fc", legendary: "#facc15", unique: "#f43f5e" };
  const charId = selectedChar ? selectedChar.id : "";
  const cards = UPGRADE_POOL.filter(c => !c.char || (c.char === charId && (c.evoReq === undefined || c.evoReq === (typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved(charId)))));
  let gridHtml = cards.map(c => {
    const cnt = state.upgradeCounts[c.id] || 0;
    const col = rarCols[c.rarity] || "#facc15";
    const maxed = (c.unique && cnt >= 1) || (c.maxCount && cnt >= c.maxCount);
    return `<div style="background:#0f172a;border:1.5px solid ${col};border-radius:8px;padding:9px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span style="font-size:10px;font-weight:800;text-transform:uppercase;color:${col}">${c.rarity}${c.char ? " • " + c.char.toUpperCase() : ""}</span>
          <span style="font-size:11px;font-weight:700;color:#4ade80">Owned: ${cnt}${c.maxCount ? "/" + c.maxCount : c.unique ? "/1" : ""}</span>
        </div>
        <div style="font-weight:800;font-size:13px;color:#f8fafc;margin-top:2px;">${c.name}</div>
        <div style="font-size:11px;color:#cbd5e1;margin-top:3px;line-height:1.3;">${c.desc}</div>
      </div>
      <button onclick="grantTestCard('${c.id}')" ${maxed ? "disabled" : ""} style="padding:5px 8px;border:none;border-radius:6px;font-weight:800;font-size:11px;cursor:${maxed ? "not-allowed" : "pointer"};background:${maxed ? "#334155" : col};color:${maxed ? "#94a3b8" : "#090d16"}">${maxed ? "MAXED" : "+ ADD TO CHARACTER"}</button>
    </div>`;
  }).join("");
  modal.innerHTML = `<div style="background:#1e293b;border:2px solid #f59e0b;border-radius:12px;width:min(920px,92vw);max-height:82vh;display:flex;flex-direction:column;padding:14px;box-shadow:0 12px 35px rgba(0,0,0,0.8);">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <span style="font-weight:900;font-size:16px;color:#facc15;">TESTER CARD INJECTOR (${selectedChar ? selectedChar.name.toUpperCase() : "FIGHTER"})</span>
      <button onclick="document.getElementById('test-card-picker').style.display='none'" style="padding:5px 12px;border:none;border-radius:6px;background:#dc2966;color:#fff;font-weight:800;cursor:pointer;">CLOSE</button>
    </div>
    <div style="overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:9px;padding-right:4px;">${gridHtml}</div>
  </div>`;
}
function jumpToTestWave(wNum) { const target = Math.max(1, Math.min(999, parseInt(wNum, 10) || 1)); state.bossArenaTarget = null; state.debugBgStage = 0; state.propStageKey = ""; if (state.debugBgPart && STORY_ARCS[state.debugBgPart - 1]) { selectedArc = STORY_ARCS[state.debugBgPart - 1]; state.isMarathon = false; } beginWave(target, true); syncBossTestToolbar(); addFloater(canvas.width * 0.5, 110, "JUMPED TO P" + (selectedArc ? selectedArc.id : 1) + " WAVE " + target, "#38bdf8"); }
function syncBossTestToolbar() {
  let bar = document.getElementById("boss-test-toolbar");
  if (!bar) {
    bar = document.createElement("div"); bar.id = "boss-test-toolbar"; bar.style.cssText = "position:fixed;top:104px;left:14px;z-index:9999;display:none;flex-direction:column;align-items:stretch;gap:5px;background:rgba(15,23,42,0.93);border:1.5px solid #f59e0b;border-radius:10px;padding:8px;font-family:sans-serif;box-shadow:0 8px 24px rgba(0,0,0,0.72);width:210px;max-height:76vh;overflow-y:auto;cursor:grab;user-select:none;"; document.body.appendChild(bar); let dragging = false, offX = 0, offY = 0; bar.addEventListener("pointerdown", e => { if (e.target.tagName === "BUTTON") return; dragging = true; const r = bar.getBoundingClientRect(); bar.style.transform = "none"; bar.style.left = r.left + "px"; bar.style.top = r.top + "px"; offX = e.clientX - r.left; offY = e.clientY - r.top; bar.style.cursor = "grabbing"; bar.setPointerCapture(e.pointerId); }); bar.addEventListener("pointermove", e => { if (!dragging) return; const nx = Math.max(4, Math.min(window.innerWidth - bar.offsetWidth - 4, e.clientX - offX)); const ny = Math.max(4, Math.min(window.innerHeight - bar.offsetHeight - 4, e.clientY - offY)); bar.style.left = nx + "px"; bar.style.top = ny + "px"; }); bar.addEventListener("pointerup", e => { dragging = false; bar.style.cursor = "grab"; });
  }
  const show = state.isBossArena && (state.mode === "playing" || state.mode === "shop");
  bar.style.display = show ? "flex" : "none";
  if (!show) return;
  const boss = state.enemies.find(e => e.type === "boss" && e.hp > 0);
  const sig = (state.testPanelMin ? "m" : "o") + "_" + (state.testPanelScale || 1) + "_" + (state.testGod ? "1" : "0") + (state.testInfCd ? "1" : "0") + "_bgp" + (state.debugBgPart || 0) + "_bg" + (state.debugBgStage || 0) + "_w" + (state.wave || 1) + "_" + (boss ? boss.id + "_p" + boss.phase : "none");
  if (bar.dataset.sig === sig) return;
  bar.dataset.sig = sig;
  let html = `<span style="color:#f59e0b;font-weight:900;font-size:12px;padding:0 4px;letter-spacing:1px" title="Drag panel" style="color:#f59e0b;font-weight:900;font-size:11px;text-align:center;">⋮⋮ BOSS TEST PANEL ⋮⋮</span><div style="display:flex;gap:4px;"><button onmousedown="event.stopPropagation()" onclick="const sz=[0.8,1,1.25];state.testPanelScale=sz[(sz.indexOf(state.testPanelScale||1)+1)%3];syncBossTestToolbar()" style="flex:1;padding:3px 6px;border:1px solid #f59e0b;border-radius:5px;background:#1e293b;color:#fde047;font-weight:800;font-size:10px;cursor:pointer">SIZE: ${(state.testPanelScale||1)<1?"SMALL":(state.testPanelScale||1)>1?"LARGE":"MED"}</button><button onmousedown="event.stopPropagation()" onclick="state.testPanelMin=!state.testPanelMin;syncBossTestToolbar()" style="flex:1;padding:3px 6px;border:1px solid #f59e0b;border-radius:5px;background:#1e293b;color:#fde047;font-weight:800;font-size:10px;cursor:pointer">${state.testPanelMin?"EXPAND [+]":"MINIMIZE [-]"}</button></div><button onclick="forceTestBossComboBreak()" style="padding:5px 9px;border:1px solid #facc15;border-radius:6px;color:#fef08a;font-weight:900;font-size:11px;cursor:pointer;background:#854d0e">COMBO BREAK</button><button id="tb-god" onclick="state.testGod=!state.testGod;syncBossTestToolbar()" style="padding:5px 9px;border:none;border-radius:6px;color:#fff;font-weight:700;font-size:11px;cursor:pointer;background:${state.testGod ? "#15803d" : "#1e293b"}">${state.testGod ? "GOD: ON" : "GOD: OFF"}</button>`;
  html += `<button id="tb-cd" onclick="state.testInfCd=!state.testInfCd;syncBossTestToolbar()" style="padding:5px 9px;border:none;border-radius:6px;color:#fff;font-weight:700;font-size:11px;cursor:pointer;background:${state.testInfCd ? "#0396a1" : "#1e293b"}">${state.testInfCd ? "0 CD / INF: ON" : "0 CD / INF: OFF"}</button>`; html += `<button onclick="if(state.player){state.player.hp=state.player.maxHp;state.player.stam=state.player.maxStam;state.player.ult=100;addFloater(state.player.x,state.player.y-28,'FULL HEAL!','#4ade80');}" style="padding:5px 9px;border:none;border-radius:6px;color:#fff;font-weight:700;font-size:11px;cursor:pointer;background:#196534">HEAL</button>`; html += `<button onclick="state.lira+=500;if(state.mode==='shop')renderShop();addFloater(canvas.width/2,90,'+500 LIRA','#facc15');" style="padding:5px 9px;border:none;border-radius:6px;color:#0f172a;font-weight:700;font-size:11px;cursor:pointer;background:#facc15">+500 LIRA</button><button id="tb-shop" onclick="openShop()" style="padding:5px 9px;border:none;border-radius:6px;color:#fff;font-weight:700;font-size:11px;cursor:pointer;background:#7c3aed">SHOP</button><button id="tb-enemy-idx" onclick="toggleEnemyIndexModal()" style="padding:5px 9px;border:none;border-radius:6px;color:#fff;font-weight:700;font-size:11px;cursor:pointer;background:#b45309">ENEMY INDEX</button><button id="tb-cards" onclick="openCardPickerModal()" style="padding:5px 9px;border:none;border-radius:6px;color:#fff;font-weight:700;font-size:11px;cursor:pointer;background:#059969">CARDS</button><button onclick="openFeedbackBacklogModal()" style="padding:5px 9px;border:1px solid #38bdf8;border-radius:6px;color:#e0f2fe;font-weight:700;font-size:11px;cursor:pointer;background:#0396a1">BACKLOG</button><button onclick="state.debugBgPart=((state.debugBgPart||0)+1)%6;state.debugBgStage=state.debugBgPart?1:0;state.propStageKey='';syncBossTestToolbar()" style="padding:5px 9px;border:1px solid #a855f7;border-radius:6px;color:#f3e8ff;font-weight:700;font-size:11px;cursor:pointer;background:#6b21a8">BG PART: ${state.debugBgPart ? "P" + state.debugBgPart : "AUTO"}</button><button onclick="state.debugBgStage=((state.debugBgStage||0)+1)%6;state.propStageKey='';syncBossTestToolbar()" style="padding:5px 9px;border:1px solid #fdba74;border-radius:6px;color:#ffedd5;font-weight:700;font-size:11px;cursor:pointer;background:#c2410c">BG STAGE: ${state.debugBgStage ? "S" + state.debugBgStage : "AUTO"}</button><button onclick="jumpToTestWave((state.wave||1)-1)" style="padding:5px 7px;border:1px solid #f59e0b;border-radius:6px 0 0 6px;color:#fef08a;font-weight:900;font-size:11px;cursor:pointer;background:#78350f" title="Previous Wave">◀</button><button onclick="const v=prompt(\x27Enter wave number (1-96):\x27, state.wave||1); if(v!==null) jumpToTestWave(v);" style="padding:5px 8px;border-top:1px solid #f59e0b;border-bottom:1px solid #f59e0b;border-left:none;border-right:none;border-radius:0;color:#fef08a;font-weight:700;font-size:11px;cursor:pointer;background:#92400e" title="Click to enter exact wave">WAVE: W${state.wave || 1}</button><button onclick="jumpToTestWave((state.wave||1)+1)" style="padding:5px 7px;border:1px solid #f59e0b;border-radius:0 6px 6px 0;color:#fef08a;font-weight:900;font-size:11px;cursor:pointer;background:#78350f" title="Next Wave">▶</button>`;
  if (boss) {
    html += `<button onclick="triggerTestBossMove(0,true)" style="padding:5px 9px;border:1px solid #facc15;border-radius:6px;color:#facc15;font-weight:700;font-size:11px;cursor:pointer;background:#27272a">PHASE: ${boss.phase}</button>`;
    const pool = getBossMoveset(boss);
    const uniqueMoves = [];
    const seen = new Set();
    pool.forEach(m => { if (!seen.has(m.id)) { seen.add(m.id); uniqueMoves.push(m); } });
    uniqueMoves.forEach((m, idx) => {
      html += `<button onclick="triggerTestBossMove(${idx},false)" style="padding:5px 9px;border:1px solid #38bdf8;border-radius:6px;color:#e0f2fe;font-weight:700;font-size:11px;cursor:pointer;background:#0c4a6e" title="Trigger ${m.label}">${idx + 1}. ${m.label}</button>`;
    });
  }
  bar.innerHTML = html; applyBossPanelSize(bar);
}
function openShop() {
  syncBossTestToolbar();
  HFTFAudio.setTrack("shop");
  HFTFAudio.playSFX("buy");
  state.mode = "shop"; state.rerollCost = 12 + Math.floor(Math.max(0, (state.wave || 1) - 1) * 1.5); rollShopCards();
  hideAllScreens(); document.getElementById("screen-shop").classList.remove("hidden"); renderShop();
}

function rollShopCards() {
  const w = state.wave;
  const weights = {
    common: Math.max(18, 52 - w * 2),
    uncommon: 26,
    rare: 12 + Math.min(12, w),
    epic: w >= 3 ? (6 + Math.min(10, w)) : 2,
    legendary: w >= 5 ? (4 + Math.min(8, Math.floor(w * 0.5))) : 1,
    unique: w >= 6 ? (3 + Math.min(5, Math.floor(w * 0.3))) : 1
  };
  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
  const usedInRoll = new Set();

  const _slotCnt = (typeof getArrowShopData === "function" && (getArrowShopData().shop.mastery.fifthSlot > 0 && getArrowShopData().shop.masteryEnabled.fifthSlot !== false)) ? 5 : 4; for (let i = 0; i < _slotCnt; i++) {
    if (state.lockedSlots[i] && state.shopOffers[i]) {
      usedInRoll.add(state.shopOffers[i].id);
      continue;
    }

    let chosen = null;
    for (let attempt = 0; attempt < 12; attempt++) {
      let roll = Math.random() * totalWeight, chosenRarity = "common";
      for (const [rar, wt] of Object.entries(weights)) {
        if ((roll -= wt) <= 0) { chosenRarity = rar; break; }
      }
      const _wv = (state && state.wave) || 1; if (_wv < 2 && chosenRarity !== "common") chosenRarity = "common"; else if (_wv < 3 && (chosenRarity === "epic" || chosenRarity === "legendary" || chosenRarity === "unique")) chosenRarity = "uncommon"; else if (_wv < 4 && (chosenRarity === "legendary" || chosenRarity === "unique")) chosenRarity = "epic"; const pool = UPGRADE_POOL.filter(u => {
        if (u.rarity !== chosenRarity) return false;
        if (u.char && u.char !== selectedChar.id) return false; if (u.char && u.evoReq !== undefined && u.evoReq !== (typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved(selectedChar.id))) return false;
        if (u.chars && !u.chars.includes(selectedChar.id)) return false;
     if (u.unique && ((state.upgradeCounts[u.id] || 0) >= 1 || state.ownedUniqueIds.size >= 1 || usedInRoll.has(u.id))) return false;
        const count = state.upgradeCounts[u.id] || 0;
        const pending = usedInRoll.has(u.id) ? 1 : 0;
        if (u.maxCount && (count + pending) >= u.maxCount) return false;
        if ((u.id === "u_cdr" || u.id === "r_cdr") && state.stats.cdr >= 0.55) return false;
        if (u.id === "r_crit" && state.stats.critChance >= 0.75) return false;
        return true;
      });
      if (pool.length > 0) {
        chosen = pool[Math.floor(Math.random() * pool.length)];
        break;
      }
    }
    if (!chosen) chosen = UPGRADE_POOL[0];
    usedInRoll.add(chosen.id);
    const _pScale = 1 + Math.max(0, (state.wave || 1) - 1) * 0.045 + (state.ownedUpgrades ? state.ownedUpgrades.length : 0) * 0.025; state.shopOffers[i] = { ...chosen, cost: Math.round((chosen.cost || 80) * _pScale / 5) * 5, bought: false };
  }
}

function rerollShop() {
  if (state.lira < state.rerollCost) return;
  state.lira -= state.rerollCost;
  state.rerollCost += 6 + Math.floor((state.wave || 1) * 0.25);
  rollShopCards();
  renderShop();
}

function renderShop() {
  document.getElementById("shop-lira").textContent = state.lira + " \u2022";
  const rerollBtn = document.getElementById("btn-reroll");
  rerollBtn.textContent = "Reroll (" + state.rerollCost + " \u2022)";
  rerollBtn.disabled = state.lira < state.rerollCost;

  const rarityColors = {
    common: "#94a3b8", uncommon: "#4ade80", rare: "#38bdf8",
    epic: "#c084fc", legendary: "#fb923c", unique: "#f43f5e"
  };

  const box = document.getElementById("shop-cards");
  box.innerHTML = "";
  state.shopOffers.forEach((card, idx) => {
    if (!card) return;
    const locked = state.lockedSlots[idx];
    const blockedUnique = !!(card.unique && ((state.upgradeCounts[card.id] || 0) >= 1 || (state.ownedUniqueIds && state.ownedUniqueIds.size >= 1))); const canBuy = !card.bought && !blockedUnique && state.lira >= card.cost;
    const ownedCount = state.upgradeCounts[card.id] || 0;
    const capTag = card.maxCount ? (" (" + ownedCount + "/" + card.maxCount + ")") : "";

    box.appendChild(el("div", { className: "shop-card rarity-" + card.rarity }, [
      el("div", {}, [
        el("div", {
          className: "tag-rarity",
          style: "color:" + (rarityColors[card.rarity] || "#fff"),
          text: card.rarity.toUpperCase() + (card.unique ? " (1-TIME)" : capTag) + (locked ? " \u2022 LOCKED" : "")
        }),
        el("h4", { text: card.name }),
        el("p", { text: card.desc })
      ]),
      el("div", { className: "card-actions" }, [
        el("button", {
          className: "gold sm",
          style: "flex:1;" + (canBuy ? "" : "opacity:0.42;cursor:not-allowed;filter:grayscale(0.6);"),
          text: card.bought ? "OWNED" : ("Buy " + card.cost + " \u2022"),
          onClick: () => {
            if (!canBuy || (card.unique && ((state.upgradeCounts[card.id] || 0) >= 1 || (state.ownedUniqueIds && state.ownedUniqueIds.size >= 1)))) return;
            state.lira -= card.cost;
            card.bought = true;
            state.lockedSlots[idx] = false;
            if (card.unique) state.ownedUniqueIds.add(card.id);if (card.unique) state.lockedSlots = [false, false, false, false];
            state.upgradeCounts[card.id] = (state.upgradeCounts[card.id] || 0) + 1;
            card.apply(state.stats);
            state.ownedUpgrades.push(card.name);
            renderShop();
          }
        }),
        el("button", {
          className: "secondary sm",
          text: locked ? "Unlock" : "Lock",
          onClick: () => { state.lockedSlots[idx] = !state.lockedSlots[idx]; renderShop(); }
        })
      ])
    ]));
  });
}


function togglePause() {
  if (state.mode === "playing") { state.mode = "paused"; document.getElementById("screen-pause").classList.remove("hidden"); renderPauseStats(); }
  else if (state.mode === "paused") { state.mode = "playing"; document.getElementById("screen-pause").classList.add("hidden"); }
}

function removeArenaUpgrade(name) { if (!state.isBossArena || !state.ownedUpgrades) return; const idx = state.ownedUpgrades.lastIndexOf(name); if (idx === -1) return; const kept = state.ownedUpgrades.slice(); kept.splice(idx, 1); resetStats(); kept.forEach(n => { const c = UPGRADE_POOL.find(u => u.name === n); if (c) { state.upgradeCounts[c.id] = (state.upgradeCounts[c.id] || 0) + 1; state.ownedUpgrades.push(c.name); c.apply(state.stats); } }); if (state.player && state.player.cbTimer > 0) { state.player.cbTimer -= dt; state.player.x = Math.max(36, Math.min(canvas.width - 36, state.player.x + state.player.cbVx * dt)); state.player.y = Math.max(108, Math.min(canvas.height - 102, state.player.y + state.player.cbVy * dt)); } if (state.player) { state.player.maxHp = getPlayerMaxHp(); state.player.hp = Math.min(state.player.maxHp, state.player.hp); state.player.maxStam = getPlayerMaxStam(); state.player.stam = Math.min(state.player.maxStam, state.player.stam); } HFTFAudio.playSFX("buy"); renderPauseStats(); }
function renderPauseStats() {
  const s = state.stats;
  const rows = [
    ["Max HP", getPlayerMaxHp(), "Base " + selectedChar.maxHp + " + " + s.bonusHp + " bonus HP. Full heal after each wave."],
    ["Max Stamina", getPlayerMaxStam(), "Used by Dash [Space], Block [F], and Skills [Z/X/C/V]."],
    ["Move Speed", Math.round(selectedChar.speed * (s.speedMult || 1)) + " (" + Math.round((s.speedMult || 1) * 100) + "%)", "Base " + selectedChar.speed + " px/s \u00d7 " + Math.round((s.speedMult || 1) * 100) + "% speed multiplier."], ["Attack & Dash Speed", Math.round((1 + Math.max(0, ((s.speedMult || 1) - 1) * 0.5)) * 100) + "%", "Scales at 50% of bonus Move Speed (speeds up M1s, Barrages & Dash cooldown)."],
    ["Damage Multiplier", Math.round(s.dmgMult * 100) + "%", "Multiplies M1 combo and all character abilities."],
    ["Skill Damage", Math.round(s.skillDmgMult * 100) + "%", "Extra multiplier applied to Z, X, C, V, and R abilities."],
    ["Life Steal", Math.round(s.lifeSteal * 100) + "%" + (s.lifeSteal > 1 ? " (" + (Math.floor(s.lifeSteal) + (s.lifeSteal % 1 > 0 ? 1 : 0)) + "x Instances)" : ""), "Restores HP equal to a percentage of damage dealt."],
    ["HP Regen", s.hpRegen.toFixed(1) + " / sec" + (s.hpRegen > 100 ? " (" + (Math.floor(s.hpRegen / 100) + (s.hpRegen % 100 > 0 ? 1 : 0)) + "x Instances)" : ""), "Passive health restored every second during combat."],
    ["Cooldown Reduction", Math.round(s.cdr * 100) + "%" + (s.cdr >= 0.55 ? " (MAX)" : ""), "Reduces cooldown timers on Z, X, C, and V (Capped at 55%)."],
    ["Critical Chance", Math.round(s.critChance * 100) + "%" + (s.critChance >= 0.75 ? " (MAX)" : ""), "Chance for any hit to deal 200% critical damage (Capped at 75%)."]
  ];
  const statBox = document.getElementById("pause-stats"); statBox.innerHTML = "";
  rows.forEach(([label, val, tip]) => {
    const r = el("div", { className: "stat-row" }, [el("span", { text: label }), el("strong", { text: String(val) })]);
    r.addEventListener("mouseenter", () => { document.getElementById("stat-tooltip").textContent = tip; });
    statBox.appendChild(r);
  });
  const upBox = document.getElementById("pause-upgrades"); upBox.innerHTML = "";
  if (state.ownedUpgrades.length === 0) upBox.appendChild(el("p", { style: "color:var(--muted);font-size:0.85rem", text: "No upgrades purchased yet." }));
  else { const counts = {}; state.ownedUpgrades.forEach(n => counts[n] = (counts[n] || 0) + 1); const upTip = document.getElementById("upgrade-tooltip"); if (upTip) upTip.textContent = "Hover over any upgrade above to inspect its exact buff & stack effect."; const rarCols = { common: "#94a3b8", uncommon: "#22c55e", rare: "#38bdf8", epic: "#c084fc", legendary: "#facc15", unique: "#f43f5e" }; Object.keys(counts).forEach(name => { const cnt = counts[name]; const card = UPGRADE_POOL.find(c => c.name === name); const col = card ? (rarCols[card.rarity] || "#facc15") : "#facc15"; const pill = el("span", { className: "upgrade-pill", style: "cursor:pointer;color:" + col + ";border:1.5px solid " + col + ";background:" + col + "1f;transition:transform 0.12s,box-shadow 0.12s;", text: name + (cnt > 1 ? (" (x" + cnt + ")") : "") + (state.isBossArena ? "  \u2715" : "") }); if (state.isBossArena) { pill.title = "Click to remove 1 stack (Boss Arena)"; pill.addEventListener("click", () => removeArenaUpgrade(name)); } pill.addEventListener("mouseenter", () => { pill.style.transform = "translateY(-1px)"; pill.style.boxShadow = "0 0 10px " + col + "96"; if (upTip) { upTip.style.borderColor = col; upTip.textContent = (card ? ("[" + card.rarity.toUpperCase() + (cnt > 1 ? " • STACK x" + cnt : "") + "] " + card.desc) : name) + (state.isBossArena ? "  (Click badge to remove 1 stack)" : ""); } }); pill.addEventListener("mouseleave", () => { pill.style.transform = ""; pill.style.boxShadow = ""; }); upBox.appendChild(pill); }); }
}

function updateHUD() {
  const p = state.player;
  if (!p) return;
  const cache = window._hudCache || (window._hudCache = { els: {}, vals: {}, slots: null });
  const getE = id => cache.els[id] || (cache.els[id] = document.getElementById(id));
  const setT = (id, v) => { if (cache.vals[id] !== v) { const e = getE(id); if (e) { e.textContent = v; cache.vals[id] = v; } } };
  const setW = (id, v) => { const k = id + "_w"; if (cache.vals[k] !== v) { const e = getE(id); if (e) { e.style.width = v; cache.vals[k] = v; } } };

  setT("hud-wave-badge", (state.isBossArena ? "BOSS ARENA" : state.isMarathon ? ("FULL SAGA \u2022 PART " + selectedArc.id) : ("PART " + selectedArc.id)) + " \u2022 WAVE " + state.wave + " / " + state.maxWaves);

  const ultBar = getE("bar-ult");
  if (ultBar) {
    let dpsEl = getE("hud-dps-meter");
    if (!dpsEl) {
      const anchor = ultBar.parentElement || ultBar;
      dpsEl = document.createElement("div");
      dpsEl.id = "hud-dps-meter";
      dpsEl.style.cssText = "margin-top:6px;display:inline-flex;align-items:center;gap:8px;padding:3px 10px;border-radius:6px;background:rgba(15,23,42,0.82);border:1px solid rgba(250,204,21,0.45);font-size:11px;font-weight:800;letter-spacing:0.8px;color:#fde047;text-shadow:0 0 8px rgba(250,204,21,0.35);pointer-events:none;";
      anchor.insertAdjacentElement("afterend", dpsEl);
      cache.els["hud-dps-meter"] = dpsEl;
    }
    const nowMs = performance.now(), log = state.dmgLog || (state.dmgLog = new Array());
    while (log.length > 0 && (nowMs - log[0].t) > 3000) log.shift();
    let sum3s = 0;
    for (let i = 0; i < log.length; i++) sum3s += log[i].d;
    const curDps = Math.round(sum3s / 3.0);
    if (curDps > (state.peakDps || 0)) state.peakDps = curDps;
    if (log.length === 0) state.peakDps = 0;
    setT("hud-dps-meter", "DPS: " + curDps.toLocaleString() + (state.peakDps > 0 ? ("  \u2022  PEAK: " + state.peakDps.toLocaleString()) : ""));
  }

  const hpPct = Math.max(0, Math.round((p.hp / p.maxHp) * 100));
  setW("bar-hp", hpPct + "%");
  setT("txt-hp", "HP " + Math.ceil(p.hp) + " / " + p.maxHp);
  setT("hud-vitality", hpPct + "%");

  const stamPct = Math.max(0, Math.round((p.stam / p.maxStam) * 100));
  setW("bar-stam", stamPct + "%");
  setT("txt-stam", "STAMINA " + Math.floor(p.stam) + " / " + p.maxStam);

  const ultPct = Math.floor(p.ult);
  setW("bar-ult", ultPct + "%");
  setT("txt-ult", ultPct >= 100 ? "ULTIMATE [R] READY!" : ("ULTIMATE [R] " + ultPct + "%"));

  const remaining = Math.max(0, (state.waveTotalFoes - state.waveSpawnedFoes) + state.enemies.length);
  setT("txt-foes", "FOES REMAINING: " + remaining);
  setW("bar-foes", Math.min(100, Math.round((remaining / Math.max(1, state.waveTotalFoes)) * 100)) + "%");

  const boss = state.enemies.find(e => e.type === "boss");
  const bossHud = getE("boss-hud");
  if (boss) {
    if (cache.vals.bVis !== true && bossHud) { bossHud.classList.remove("hidden"); cache.vals.bVis = true; }
    setT("txt-boss-name", boss.name.toUpperCase() + (boss.superArmor > 0 ? " [SUPER ARMOR]" : ""));
    setW("bar-boss", Math.max(0, (boss.hp / boss.maxHp) * 100) + "%");
    setT("txt-boss-hp", Math.max(0, Math.ceil(boss.hp)) + " / " + boss.maxHp);
  } else if (cache.vals.bVis !== false && bossHud) {
    bossHud.classList.add("hidden"); cache.vals.bVis = false;
  }

  setT("hud-char-name", selectedChar.name);
  setT("hud-arc-name", selectedArc.name);
  setT("hud-lira", state.lira + " \u2022");
  setT("hud-kills", String(state.kills));

  const skillBar = getE("skill-bar");
  if (!skillBar) return;
  const keysList = new Array("Z", "X", "C", "V", "R");
  if (!cache.slots || skillBar.children.length !== 5) {
    skillBar.innerHTML = "";
    cache.slots = {};
    keysList.forEach(k => {
      const kEl = el("div", { className: "skill-key", text: "[" + k + "]" });
      const nEl = el("div", { className: "skill-name", text: "" });
      const mEl = el("div", { className: "skill-meta", text: "" });
      const sEl = el("div", { className: "skill-state", text: "" });
      const root = el("div", { className: "skill-slot" }, new Array(kEl, nEl, mEl, sEl));
      skillBar.appendChild(root);
      cache.slots[k] = { root: root, nEl: nEl, mEl: mEl, sEl: sEl, cls: "", n: "", m: "", s: "" };
    });
  }
  keysList.forEach(k => {
    const sk = selectedChar.skills[k], sl = cache.slots[k];
    const isUlt = k === "R", cd = isUlt ? 0 : p.cds[k];
    const ready = isUlt ? p.ult >= 100 : (cd <= 0 && p.stam >= sk.stam);
    const cls = "skill-slot" + (isUlt ? " ult" : "") + (ready ? " ready" : " on-cd");
    const meta = "DMG " + getSkillDamage(k) + (isUlt ? "" : " \u2022 " + sk.stam + " ST");
    const stLbl = isUlt ? (ready ? "READY!" : Math.floor(p.ult) + "%") : (cd > 0 ? cd.toFixed(1) + "s" : (state.tsAiming && k === "V" ? "PRESS V!" : "READY"));
    if (sl.cls !== cls) { sl.root.className = cls; sl.cls = cls; }
    if (sl.n !== sk.name) { sl.nEl.textContent = sk.name; sl.n = sk.name; }
    if (sl.m !== meta) { sl.mEl.textContent = meta; sl.m = meta; }
    if (sl.s !== stLbl) { sl.sEl.textContent = stLbl; sl.s = stLbl; }
  });
}
function update(dt) { dt = Math.min(Math.max(dt || 0, 0), 0.05); if (state.effects && state.effects.length > 140) state.effects.splice(0, state.effects.length - 140); if (state.floaters && state.floaters.length > 96) state.floaters.splice(0, state.floaters.length - 96); if (state.projectiles && state.projectiles.length > 180) state.projectiles.splice(0, state.projectiles.length - 180);
  if (state.mode !== "countdown") { const cdEl = document.getElementById("countdown-overlay"); if (cdEl && !cdEl.classList.contains("hidden")) cdEl.classList.add("hidden"); } if (state.mode === "countdown") {
    state.countdown -= dt;
    const cdEl = document.getElementById("countdown-overlay");
    if (state.countdown <= 0) { cdEl.classList.add("hidden"); state.mode = "playing"; }
    else { cdEl.textContent = String(Math.ceil(state.countdown)); }
    return;
  }
  if (state.mode !== "playing") return;

  const p = state.player;
  p.angle = Math.atan2(mouse.y - p.y, mouse.x - p.x);
  if (typeof tuneTrafficVehicles === 'function') tuneTrafficVehicles(dt);
  if (state.player && Math.max(state.player.barrageTimer||0, state.player.barrage||0, state.player.oraTimer||0) <= 0.05) state.player._barrageHold = false;
  if (typeof stepJonathanMoves === 'function') stepJonathanMoves(dt);
  if (typeof stepGiorno === 'function') stepGiorno(dt); if (typeof stepDiavolo === 'function') stepDiavolo(dt); if (typeof stepJosephP2 === 'function') stepJosephP2(dt); if (typeof stepDioP3 === 'function') stepDioP3(dt); if (typeof stepShadowDio === 'function') stepShadowDio(dt); if (typeof stepPolnareff === "function") stepPolnareff(dt); if (typeof stepJosephP3 === "function") stepJosephP3(dt); if (typeof stepJosuke === "function") stepJosuke(dt); if (typeof stepJotaroP4 === "function") stepJotaroP4(dt); if (typeof stepJotaroP3 === "function") stepJotaroP3(dt); if (typeof stepDioP1 === "function") stepDioP1(dt); (state.enemies || new Array()).forEach(e => { if (e && e.type === "boss") { if (e.superArmor > 0) { e.stun = 0; e.iceBlockTimer = 0; } else if ((e.breakawayCd || 0) <= 0 && (e.stun > 0 || e.iceBlockTimer > 0) && typeof triggerBossHyperArmor === "function") { triggerBossHyperArmor(e); } } }); if (typeof stepKira === "function") stepKira(dt); if (typeof stepCaesar === "function") stepCaesar(dt); if (typeof stepKoichi === "function") stepKoichi(dt); if (typeof stepRingo === "function") stepRingo(dt);
  if (typeof applyStandArrowRunBonuses === 'function') applyStandArrowRunBonuses();
  if (typeof stepAndDrawArrowAuras === 'function') stepAndDrawArrowAuras(null, dt);
  if (typeof stepStraizoAndNYStage === 'function') stepStraizoAndNYStage(dt);
  if (typeof stepSantanaBoss === 'function') stepSantanaBoss(dt);
  if (typeof stepEsidisiBoss === 'function') stepEsidisiBoss(dt);
  if (typeof stepWamuuBoss === 'function') stepWamuuBoss(dt);
  if (typeof stepBossDio === 'function') stepBossDio(dt); if (typeof stepPart5Enemies === 'function') stepPart5Enemies(dt);
    if (typeof applyUniversalThirdM1Knockback === 'function') applyUniversalThirdM1Knockback(dt);
  if (typeof stepStraizoAndNYStage === 'function') stepStraizoAndNYStage(dt);
  if (typeof stepSantanaBoss === 'function') stepSantanaBoss(dt);
  if (typeof stepEsidisiBoss === 'function') stepEsidisiBoss(dt);
  if (typeof stepWamuuBoss === 'function') stepWamuuBoss(dt);
  if (typeof stepBossDio === 'function') stepBossDio(dt); if (typeof stepPart5Enemies === 'function') stepPart5Enemies(dt);
  if (Math.hypot(p.kbVx || 0, p.kbVy || 0) > 18) { p.x += p.kbVx * dt; p.y += p.kbVy * dt; p.kbVx *= Math.pow(0.045, dt); p.kbVy *= Math.pow(0.045, dt); if (typeof applyStageBoundaries === "function") applyStageBoundaries(p, false); if (((selectedArc && selectedArc.id === 4) || (state && state.debugBgPart === 4)) && p) { const _p4st = (typeof getCurrentBgStageInfo === "function" ? getCurrentBgStageInfo().stage : 1); const _minY4 = (_p4st === 2 ? 48 : _p4st === 3 ? 98 : _p4st === 4 ? 36 : _p4st === 5 ? 146 : 244), _minX4 = (_p4st === 2 ? 38 : (_p4st === 3 || _p4st === 4) ? 36 : 196); if (p.y < _minY4) p.y = _minY4; if (p.x < _minX4) p.x = _minX4; }
  if (state.props) {
    state.props.forEach(pr => {
      if (!pr || pr.hp <= 0 || !pr.isKineticVeh) return;
      if (p && (p.barrageTimer > 0 || p.isBarraging) && Math.hypot(p.x + Math.cos(p.angle || 0) * 52 - pr.x, p.y + Math.sin(p.angle || 0) * 52 - pr.y) < pr.r + 52) {
        pr._kTick = (pr._kTick || 0) + dt;
        if (pr._kTick >= 0.14) { pr._kTick = 0; pr.kineticHits = Math.min(18, (pr.kineticHits || 0) + 1); pr.col = "#facc15"; state.effects.push({ type: "ring", x: pr.x, y: pr.y, r: 16, maxR: pr.r + 22, color: "#facc15", life: 0.22, maxLife: 0.22 }); addFloater(pr.x, pr.y - 28, "KINETIC x" + pr.kineticHits + "!", "#facc15"); }
      }
      if (p && p.standExtend > 0 && !pr.launched && Math.hypot(p.x + Math.cos(p.angle || 0) * 46 - pr.x, p.y + Math.sin(p.angle || 0) * 46 - pr.y) < pr.r + 48) {
        pr.launched = true; const la = p.angle || 0, spd = 796 + (pr.kineticHits || 0) * 28;
        pr.vx = Math.cos(la) * spd; pr.vy = Math.sin(la) * spd; pr.rot = la;
        HFTFAudio.playSFX("m1_heavy"); state.shake = Math.max(state.shake || 0, 11);
        addFloater(pr.x, pr.y - 30, "1938 SEDAN LAUNCH!!", "#facc15");
      }
      if (pr.launched) {
        pr.x += pr.vx * dt; pr.y += pr.vy * dt; if (pr.shape === "kira_stray_bubble") { if (state.player) { const _ba = Math.atan2(state.player.y - pr.y, state.player.x - pr.x); pr.vx += Math.cos(_ba) * 420 * dt; pr.vy += Math.sin(_ba) * 420 * dt; } if ((pr.life <= 0.04 || (state.player && Math.hypot(state.player.x - pr.x, state.player.y - pr.y) <= (pr.r || 16) + (state.player.r || 16))) && !pr._det) { pr._det = true; pr.life = 0; if (typeof window.spawnKiraBossExplosion === "function") window.spawnKiraBossExplosion(pr.x, pr.y, pr.blastRad || 124, "#6ee7b7"); if (state.player && Math.hypot(state.player.x - pr.x, state.player.y - pr.y) <= (pr.blastRad || 108) + (state.player.r || 16)) { if (typeof hurtPlayer === "function") hurtPlayer(pr.dmg || 48); const _ka = Math.atan2(state.player.y - pr.y, state.player.x - pr.x); state.player.kbVx = Math.cos(_ka) * 780; state.player.kbVy = Math.sin(_ka) * 780; } } }
        (state.enemies || []).forEach(en => {
          if (en && en.hp > 0 && Math.hypot(en.x - pr.x, en.y - pr.y) <= pr.r + (en.r || 18)) {
            const kd = 85 + (pr.kineticHits || 0) * 24;
            damageEnemy(en, kd, true, 960, pr.rot); en.stun = Math.max(en.stun || 0, 1.3);
            pr.hp = 0; shatterProp(pr);
          }
        });
        if (pr.hp > 0 && (pr.x <= 96 || pr.x >= canvas.width - 96 || pr.y <= 130 || pr.y >= canvas.height - 125)) {
          pr.hp = 0; shatterProp(pr);
        }
      }
    });
  } if (typeof spawnDashTrailVfx === "function") spawnDashTrailVfx(p); } else { p.kbVx = 0; p.kbVy = 0; }

  if (p.windupTask) {
    p.windupTask.timer -= dt;
    if (p.windupTask.timer <= 0) {
      const done = p.windupTask;
      p.windupTask = null;
      executeSkillAfterWindup(done.key, done.angle);
    }
  }

  if (state.stats.hpRegen > 0) {
    const regStacks = Math.floor(state.stats.hpRegen / 100);
    const regRem = state.stats.hpRegen - regStacks * 100;
    for (let i = 0; i < regStacks; i++) healPlayer(100 * dt);
    if (regRem > 0) healPlayer(regRem * dt);
  }
  p.stam = Math.min(p.maxStam, p.stam + (p.blocking ? -16 : 12 * state.stats.stamRegenMult) * dt);
  if (p.stam <= 0) { p.stam = 0; p.blocking = false; }

  if (typeof syncBossTestToolbar === 'function') syncBossTestToolbar();
  if (state.isBossArena && state.testInfCd) {
    p.stam = p.maxStam; p.ult = 100; p.attackCd = 0; p.dashCd = 0;
    Object.keys(p.cds).forEach(k => p.cds[k] = 0);
  }
   if (p.chillTimer > 0) p.chillTimer = Math.max(0, p.chillTimer - dt); if (p.talonPinTimer > 0) { p.talonPinTimer = Math.max(0, p.talonPinTimer - dt); p.vx = 0; p.vy = 0; } p.attackCd = Math.max(0, p.attackCd - dt * (p.chillTimer > 0 ? 0.96 : 1));
  p.dashGhostCd = (p.dashGhostCd || 0) - dt; if (p.dashTimer > 0 && p.dashGhostCd <= 0) { p.dashGhostCd = 0.036; spawnDashTrailVfx(p); } p.dashTimer = Math.max(0, p.dashTimer - dt);
  p.dashCd = Math.max(0, p.dashCd - dt);
  p.invuln = Math.max(0, p.invuln - dt); p.ultLock = Math.max(0, (p.ultLock || 0) - dt);
  p.wingTimer = Math.max(0, (p.wingTimer || 0) - dt);
  p.spinTimer = Math.max(0, (p.spinTimer || 0) - dt);
  p.standExtend = Math.max(0, p.standExtend - dt); p.skillSwingTimer = Math.max(0, (p.skillSwingTimer || 0) - dt);
  if (p.comboTimer > 0) { p.comboTimer -= dt; if (p.comboTimer <= 0) p.comboStep = 0; }
  ["Z", "X", "C", "V"].forEach(k => { p.cds[k] = Math.max(0, p.cds[k] - dt); });

  if (state.timeStopTimer > 0) state.timeStopTimer = Math.max(0, state.timeStopTimer - dt);
  state.bossTimeStopTimer = Math.max(0, (state.bossTimeStopTimer || 0) - dt);
  if (state.player && state.player.talonPinTimer > 0) { state.player.stun = 0.25; state.player.x = state.player.pinX; state.player.y = state.player.pinY; state.player.vx = 0; state.player.vy = 0; } if (state.bossTimeStopTimer > 0 && state.player) {
    const dioBoss = state.enemies.find(e => e.type === "boss" && e.weapon === "theworld");
    if (dioBoss && !dioBoss._rollerSeq) {
      dioBoss.tsKnifeTick = (dioBoss.tsKnifeTick || 0) - dt;
      if (dioBoss.tsKnifeTick <= 0) {
        dioBoss.tsKnifeTick = 0.24;
        const baseA = Math.atan2(state.player.y - dioBoss.y, state.player.x - dioBoss.x);
        const ka = baseA + (Math.random() - 0.5) * 0.36;
        const spawnDist = 52 + Math.random() * 35;
        state.projectiles.push({
          fromPlayer: false, shape: "knife", suspendedInBossTs: true,
          x: dioBoss.x + Math.cos(ka) * spawnDist, y: dioBoss.y + Math.sin(ka) * spawnDist,
          vx: Math.cos(ka) * 796, vy: Math.sin(ka) * 796,
          r: 7, dmg: Math.round(dioBoss.dmg * 0.28), color: "#facc15", life: 3.4
        });
      }
    }
  }
  if (state.player && state.player.talonPinTimer > 0) { state.player.stun = 0.25; state.player.x = state.player.pinX; state.player.y = state.player.pinY; state.player.vx = 0; state.player.vy = 0; } if (state.bossTimeStopTimer > 0 && state.player) state.player.stun = Math.max(state.player.stun || 0, state.bossTimeStopTimer);
  if (p && p.stun > 0 && !(state.bossTimeStopTimer > 0)) p.stun = Math.max(0, p.stun - dt); if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 30);
  if (p.dioBloodDrainGrab) { const dg = p.dioBloodDrainGrab; const tg = dg.target; if (!tg || tg.hp <= 0) { p.dioBloodDrainGrab = null; p.ultLock = 0; } else { dg.timer -= dt; dg.tick -= dt; tg.vx = 0; tg.vy = 0; if (tg.weapon !== "dummy") tg.stun = Math.max(tg.stun || 0, 0.35); p.x = Math.max(36, Math.min(canvas.width - 36, tg.x - Math.cos(dg.angle) * (tg.r + 18))); p.y = Math.max(106, Math.min(canvas.height - 100, tg.y - Math.sin(dg.angle) * (tg.r + 18))); p.angle = dg.angle; p.standExtend = 0.45; if (dg.tick <= 0 && dg.timer > 0.08) { dg.tick = 0.17; tg.bloodFlashTimer = 0.13; damageEnemy(tg, dg.tickDmg, dg.crit, 0, dg.angle); healPlayer(12); p.ult = Math.min(100, (p.ult || 0) + 4.5); HFTFAudio.playSFX("barrage", "dio_p1"); state.shake = 6; state.effects.push({ type: "ring", x: tg.x, y: tg.y, r: tg.r + 28, color: "#ef4444", life: 0.22, maxLife: 0.22 }); state.effects.push({ type: "barrage_hit", charId: "dio_p1", x: tg.x + (Math.random() - 0.5) * 24, y: tg.y + (Math.random() - 0.5) * 24, tx: p.x, ty: p.y, angle: dg.angle + Math.PI, heavy: true, color: "#dc2966", life: 0.20, maxLife: 0.20 }); addFloater(tg.x, tg.y - 36, "+12 HP DRAIN!", "#f43f5e"); } if (dg.timer <= 0) { p.dioBloodDrainGrab = null; p.ultLock = 0; HFTFAudio.playSFX("m1_heavy", "dio_p1"); state.shake = 13; damageEnemy(tg, dg.throwDmg, true, 980, dg.angle); if (tg.superArmor <= 0 && tg.weapon !== "dummy") tg.stun = Math.max(tg.stun || 0, 0.75); state.effects.push({ type: "stand_m1_strike", x: tg.x, y: tg.y, angle: dg.angle, dir: 1, r: 78, heavy: true, color: "#ef4444", life: 0.30, maxLife: 0.30 }); state.effects.push({ type: "ring", x: tg.x, y: tg.y, r: 105, color: "#dc2966", life: 0.34, maxLife: 0.34 }); addFloater(tg.x, tg.y - 44, "WRYYYYY! THROWN!", "#ef4444"); } } }
  if (p.kiraImpaleLunge) { const kl = p.kiraImpaleLunge; const ca = Math.cos(kl.ang), sa = Math.sin(kl.ang); if (kl.pinned && kl.pinned.hp > 0) { kl.holdT = (kl.holdT || 0) + dt; const en = kl.pinned; en.x = Math.max(44, Math.min(canvas.width - 44, p.x + ca * 46)); en.y = Math.max(108, Math.min(canvas.height - 108, p.y + sa * 46)); en.stun = Math.max(en.stun || 0, 0.35); if (typeof window.syncKqImpale === "function") window.syncKqImpale(en, "hold", kl.ang, kl.dmg); p.vx = 0; p.vy = 0; p.kbVx = 0; p.kbVy = 0; if (kl.holdT >= 0.44) { const fDmg = Math.round((kl.dmg || 85) * 0.96 * (1 + (state.stats?.kiraXRank || 0) * 0.35)); if (typeof damageEnemy === "function") damageEnemy(en, fDmg, true, 960, kl.ang); else en.hp -= fDmg; state.effects.push({ type: "ring", x: en.x, y: en.y, r: 10, maxR: 58, color: "#f472b6", life: 0.25, maxLife: 0.25 }); if (typeof window.syncKqImpale === "function") window.syncKqImpale(en, "finish", kl.ang, kl.dmg); if (typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy"); p.kiraImpaleLunge = null; } } else { kl.t += dt; const hitEn = (state.enemies || []).find(en => en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= (en.r || 16) + 52); if (hitEn) { kl.pinned = hitEn; hitEn.blocking = false; if (typeof window.syncKqImpale === "function") window.syncKqImpale(hitEn, "hit", kl.ang, kl.dmg); const pDmg = Math.round((kl.dmg || 85) * 0.45); if (typeof damageEnemy === "function") damageEnemy(hitEn, pDmg, true, 0, kl.ang); else hitEn.hp -= pDmg; hitEn.stun = Math.max(hitEn.stun || 0, 0.55); state.effects.push({ type: "ring", x: hitEn.x, y: hitEn.y, r: 8, maxR: 44, color: "#facc15", life: 0.22, maxLife: 0.22 }); if (typeof addFloater === "function") addFloater(hitEn.x, hitEn.y - 34, "IMPALED!", "#f472b6"); if (typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy"); p.vx = 0; p.vy = 0; p.kbVx = 0; p.kbVy = 0; } else if (kl.t >= kl.dur) { p.kiraImpaleLunge = null; p.vx = 0; p.vy = 0; p.kbVx = 0; p.kbVy = 0; } else { p.x = Math.max(30, Math.min(canvas.width - 30, p.x + ca * kl.spd * dt)); p.y = Math.max(100, Math.min(canvas.height - 95, p.y + sa * kl.spd * dt)); } } } if (p.karsDashTask) { const kd = p.karsDashTask; if (kd.pause > 0) { kd.pause -= dt; if (kd.pause <= 0) { kd.leg++; kd.timer = 0.15; kd.hitIds = new Array(); kd.angle = Math.atan2(mouse.y - p.y, mouse.x - p.x); p.angle = kd.angle; p.standExtend = 0.32; HFTFAudio.playSFX("beam"); state.effects.push({ type: "light_blade", x: p.x + Math.cos(kd.angle) * 44, y: p.y + Math.sin(kd.angle) * 44, angle: kd.angle, dir: -1, r: 95 * (state.stats.aoeScale || 1), color: "#cbd5e1", life: 0.26, maxLife: 0.26 }); state.effects.push({ type: "kars_maelstrom", x: p.x, y: p.y, angle: kd.angle, r: 85, life: 0.30, maxLife: 0.30 }); } } else { kd.timer -= dt; p.x = Math.max(30, Math.min(canvas.width - 30, p.x + Math.cos(kd.angle) * (kd.dashSpd || 900) * dt)); p.y = Math.max(100, Math.min(canvas.height - 95, p.y + Math.sin(kd.angle) * (kd.dashSpd || 900) * dt)); const hitR = 88 * (state.stats.aoeScale || 1); state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (!kd.hitIds.includes(en) && Math.hypot(en.x - p.x, en.y - p.y) <= hitR + en.r) { kd.hitIds.push(en); damageEnemy(en, kd.dmg, kd.crit, 240, kd.angle); } }); if (kd.timer <= 0) { if (kd.leg < (kd.maxLegs || 1)) { kd.pause = 0.08; p.invuln = Math.max(p.invuln || 0, 0.30); } else { p.karsDashTask = null; } } } }
  if (p.ajaMaskTimer > 0) p.ajaMaskTimer = Math.max(0, p.ajaMaskTimer - dt); if (p.apexBeamTimer > 0) { p.apexBeamTimer -= dt; p.apexBeamTick -= dt; const wantA = Math.atan2(mouse.y - p.y, mouse.x - p.x); const diff = Math.atan2(Math.sin(wantA - p.apexBeamAngle), Math.cos(wantA - p.apexBeamAngle)); p.apexBeamAngle += Math.max(-3.4 * dt, Math.min(3.4 * dt, diff)); p.angle = p.apexBeamAngle; state.shake = Math.max(state.shake || 0, 5); if (p.apexBeamTick <= 0) { p.apexBeamTick = 0.11; const { dmg, crit } = calcDamage(selectedChar.skills.R.dmg * 0.145, false, true); const beamLen = 920, beamHalfW = 34 * (state.stats.ultRadiusMult || 1); const cosA = Math.cos(p.apexBeamAngle), sinA = Math.sin(p.apexBeamAngle); state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp <= 0) return; const dx = en.x - p.x, dy = en.y - p.y; const along = dx * cosA + dy * sinA; const perp = Math.abs(-dx * sinA + dy * cosA); if (along >= -10 && along <= beamLen && perp <= beamHalfW + en.r) { damageEnemy(en, dmg, crit, 96, p.apexBeamAngle); en.burnTimer = Math.max(en.burnTimer || 0, 3.0); en.burnDmg = Math.max(en.burnDmg || 0, Math.round(dmg * 0.35)); } }); } }
  if (p.spOverHeavenRain) { const lr = p.spOverHeavenRain; lr.tick -= dt; if (lr.tick <= 0 && lr.remaining > 0) { lr.tick = 0.11; lr.remaining--; let tx = lr.cx + (Math.random() - 0.5) * 190, ty = lr.cy + (Math.random() - 0.5) * 190; const live = state.enemies.filter(e => e.hp > 0 && Math.hypot(e.x - lr.cx, e.y - lr.cy) <= 280); if (live.length > 0) { const pick = live[lr.remaining % live.length]; tx = pick.x + (Math.random() - 0.5) * 36; ty = pick.y + (Math.random() - 0.5) * 36; } const blastR = 105 * (state.stats.aoeScale || 1) * (1 + (state.stats.jotVRank || 0) * 0.22); HFTFAudio.playSFX("m1_heavy", "jotaro"); state.shake = 9; state.effects.push({ type: "lightning", x1: tx + (Math.random() - 0.5) * 70, y1: ty - 340, x2: tx, y2: ty, color: "#38bdf8", life: 0.36, maxLife: 0.36 }); state.effects.push({ type: "sp_crusher_slam", x: tx, y: ty, angle: 0, r: blastR, life: 0.32, maxLife: 0.32 }); state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp > 0 && Math.hypot(en.x - tx, en.y - ty) <= blastR + en.r) { damageEnemy(en, lr.dmg, lr.crit, 240, Math.atan2(en.y - ty, en.x - tx)); if (en.superArmor <= 0) en.stun = Math.max(en.stun || 0, 0.55); } }); } if (lr.remaining <= 0) p.spOverHeavenRain = null; }
  if (p.spMeteorChain) { p.spMeteorChain.timer -= dt; if (p.spMeteorChain.timer <= 0) { const mc = p.spMeteorChain; const flankSide = (mc.step % 2 === 1) ? 1 : -1; mc.step++; mc.remaining--; mc.timer = 0.28; let t2 = (mc.target && mc.target.hp > 0) ? mc.target : null; if (!t2) { let b2 = 960; state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp > 0) { const d = Math.hypot(en.x - p.x, en.y - p.y); if (d < b2) { b2 = d; t2 = en; } } }); } const oldX2 = p.x, oldY2 = p.y; let sAng2 = p.angle; if (t2) { const bAng2 = t2.angle + Math.PI + flankSide * 1.15; p.x = Math.max(40, Math.min(canvas.width - 40, t2.x + Math.cos(bAng2) * (t2.r + 36))); p.y = Math.max(110, Math.min(canvas.height - 105, t2.y + Math.sin(bAng2) * (t2.r + 36))); sAng2 = Math.atan2(t2.y - p.y, t2.x - p.x); p.angle = sAng2; } p.invuln = Math.max(p.invuln || 0, 0.45); p.standExtend = 0.45; p.spTimeWarpCleanTimer = 0.5; state.spHitDistortTimer = 0.30; HFTFAudio.playSFX("timestop"); state.effects.push({ type: "sp_time_warp", x: oldX2, y: oldY2, tx: p.x, ty: p.y, r: 85, life: 0.40, maxLife: 0.40 }); const sx2 = p.x + Math.cos(sAng2) * 52, sy2 = p.y + Math.sin(sAng2) * 52; const sr2 = 115 * (state.stats.aoeScale || 1); state.effects.push({ type: "sp_crusher_slam", x: sx2, y: sy2, angle: sAng2, r: sr2, life: 0.42, maxLife: 0.42 }); state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp > 0 && Math.hypot(en.x - sx2, en.y - sy2) <= sr2 + en.r) { damageEnemy(en, Math.round(mc.dmg * 0.95), mc.crit, 940, sAng2); if (en.superArmor <= 0) en.stun = Math.max(en.stun || 0, 1.05); } }); if (mc.remaining <= 0) { p.spAutoStarFinger = { phase: "windup", timer: 0.32, tick: 0, target: t2, angle: sAng2, dmg: mc.dmg, crit: mc.crit }; p.spMeteorChain = null; } } } if (p.spAutoStarFinger) { const sf = p.spAutoStarFinger; sf.timer -= dt; const aimAng = (sf.target && sf.target.hp > 0) ? Math.atan2(sf.target.y - p.y, sf.target.x - p.x) : sf.angle; sf.angle = aimAng; p.angle = aimAng; if (sf.phase === "windup") { p.standExtend = 0.96; p.invuln = Math.max(p.invuln || 0, 0.2); sf.tick -= dt; if (sf.tick <= 0) { sf.tick = 0.08; const tipX = p.x + Math.cos(aimAng) * 52, tipY = p.y + Math.sin(aimAng) * 52; state.effects.push({ type: "ring", x: tipX, y: tipY, r: 36 * Math.max(0.25, sf.timer / 0.32), color: "#facc15", life: 0.14, maxLife: 0.14 }); state.effects.push({ type: "sp_mach_ring", x: tipX, y: tipY, angle: aimAng, r: 32, color: "#a855f7", life: 0.14, maxLife: 0.14 }); } if (sf.timer <= 0) { p.spAutoStarFinger = null; p.standExtend = 0.96; const sfLen = 480 * (state.stats.aoeScale || 1); HFTFAudio.playSFX("beam"); state.shake = 14; state.effects.push({ type: "sp_star_finger", x: p.x, y: p.y, angle: aimAng, len: sfLen, isGiant: true, life: 0.48, maxLife: 0.48 }); state.effects.push({ type: "sp_mach_ring", x: p.x + Math.cos(aimAng) * 54, y: p.y + Math.sin(aimAng) * 54, angle: aimAng, r: 96, color: "#facc15", life: 0.32, maxLife: 0.32 }); state.effects.push({ type: "sp_mach_ring", x: p.x + Math.cos(aimAng) * 92, y: p.y + Math.sin(aimAng) * 92, angle: aimAng, r: 48, color: "#38bdf8", life: 0.30, maxLife: 0.30 }); const cosF = Math.cos(aimAng), sinF = Math.sin(aimAng); state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp <= 0) return; const dx = en.x - p.x, dy = en.y - p.y; const along = dx * cosF + dy * sinF; const perp = Math.abs(-dx * sinF + dy * cosF); if (along >= 0 && along <= sfLen && perp <= 46 + en.r) { damageEnemy(en, Math.round(sf.dmg * 2.5), true, 596, aimAng); if (en.superArmor <= 0) en.stun = Math.max(en.stun || 0, 1.45); state.effects.push({ type: "sp_crusher_slam", x: en.x, y: en.y, angle: aimAng, r: 95, life: 0.36, maxLife: 0.36 }); } }); addFloater(p.x, p.y - 36, "STAR FINGER FINISHER!!", "#facc15"); } } }
  state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.iceBlockTimer > 0) { en.iceBlockTimer = Math.max(0, en.iceBlockTimer - dt); en.vx = 0; en.vy = 0; if (en.iceBlockTimer <= 0) en.iceBlockHp = 0; } }); if (p.dioRipper396) { const dr = p.dioRipper396; dr.timer -= dt; dr.tick -= dt; const prog396 = Math.max(0, Math.min(1, 1 - (dr.timer / dr.duration))); dr.curAngle = dr.startAngle + prog396 * Math.PI * 2; p.angle = dr.curAngle; state.shake = Math.max(state.shake || 0, 6); if (dr.tick <= 0) { dr.tick = dr.tickRate || 0.08; const bLen = 880, bHalfW = 36 * (dr.uMult || 1); const cosD = Math.cos(dr.curAngle), sinD = Math.sin(dr.curAngle); state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp <= 0) return; const dx = en.x - p.x, dy = en.y - p.y; const along = dx * cosD + dy * sinD; const perp = Math.abs(-dx * sinD + dy * cosD); if (along >= -10 && along <= bLen && perp <= bHalfW + en.r) { damageEnemy(en, dr.dmg, dr.crit, 95, dr.curAngle); healPlayer(Math.max(1, Math.round(dr.dmg * 0.08))); } }); } if (dr.timer <= 0) { p.dioRipper396 = null; p.ultLock = 0; } }
  if (p.spBeatdown) { const bd = p.spBeatdown; const tg = bd.target; if (!tg || tg.hp <= 0) { p.spBeatdown = null; p.ultLock = 0; } else { bd.timer -= dt; bd.tick -= dt; tg.stun = Math.max(tg.stun || 0, 0.35); tg.vx = 0; tg.vy = 0; p.x = tg.x - Math.cos(bd.angle) * (tg.r + 36); p.y = tg.y - Math.sin(bd.angle) * (tg.r + 36); p.angle = bd.angle; p.standExtend = 0.35; if (bd.tick <= 0 && bd.hits < bd.totalHits) { bd.tick = bd.isOH ? 0.055 : 0.085; bd.hits++; if (bd.isOH) { state.effects.push({ type: "lightning", x1: tg.x + (Math.random() - 0.5) * 40, y1: tg.y - 196, x2: tg.x, y2: tg.y, color: ((typeof selectedChar !== "undefined" && selectedChar && selectedChar.color) ? selectedChar.color : "#38bdf8"), life: 0.25, maxLife: 0.22 }); } const side = bd.hits % 2 === 0 ? 1 : -1; const perp = bd.angle + Math.PI / 2; const ox = Math.cos(perp) * (side * 14), oy = Math.sin(perp) * (side * 14); HFTFAudio.playSFX("barrage", "jotaro"); state.shake = 7; damageEnemy(tg, bd.hitDmg, bd.crit, 0, bd.angle); state.effects.push({ type: "barrage_hit", charId: "jotaro", x: p.x + Math.cos(bd.angle) * 28 + ox, y: p.y + Math.sin(bd.angle) * 28 + oy, tx: tg.x + ox * 0.6, ty: tg.y + oy * 0.6, angle: bd.angle, heavy: false, color: bd.hits % 3 === 0 ? "#facc15" : "#8b5cf6", life: 0.16, maxLife: 0.16 }); state.effects.push({ type: "sp_mach_ring", x: tg.x + ox * 0.5, y: tg.y + oy * 0.5, angle: bd.angle, r: 30 + (bd.hits % 3) * 6, color: bd.hits % 2 === 0 ? "#facc15" : "#a855f7", life: 0.16, maxLife: 0.16 }); if (bd.hits % 2 === 1) addFloater(tg.x + (Math.random() - 0.5) * 34, tg.y - 24 - (bd.hits % 3) * 10, "ORA!", "#facc15"); } if (bd.timer <= 0 || bd.hits >= bd.totalHits && bd.tick <= -0.05) { HFTFAudio.playSFX("m1_heavy", "jotaro"); state.shake = 9; tg.stun = 0.9; damageEnemy(tg, bd.finDmg, true, 1100, bd.angle); state.effects.push({ type: "sp_crusher_slam", x: tg.x, y: tg.y, angle: bd.angle, r: 155 * (state.stats.ultRadiusMult || 1), life: 0.55, maxLife: 0.55 }); state.effects.push({ type: "sp_time_warp", x: tg.x, y: tg.y, tx: tg.x, ty: tg.y, r: 140, life: 0.45, maxLife: 0.45 }); addFloater(tg.x, tg.y - 42, "ORAAA!!", "#fde047"); p.spBeatdown = null; p.ultLock = 0; } } }
  if (state.spHitDistortTimer > 0) { state.spHitDistortTimer = Math.max(0, state.spHitDistortTimer - dt); } if (p.spTimeWarpCleanTimer > 0) { p.spTimeWarpCleanTimer -= dt; if (p.spTimeWarpCleanTimer <= 0) { state.effects = state.effects.filter(ef => ef.type !== "sp_time_warp" && ef.type !== "sp_crusher_slam"); } }
  if (p.barrageTimer > 0) { p.wasBarraging = true; } else if (p.wasBarraging) { p.wasBarraging = false; if (keys["KeyZ"]) { const { dmg, crit } = calcDamage(selectedChar.skills.Z.dmg * (1 + Math.min(1.15, ((state.stats.barrageDmgMult || 1) - 1) * 0.72)) * 2.15 * Math.min(2.1, state.stats.finisherMult || 1), true); const finRange = 105 * (state.stats.aoeScale || 1); HFTFAudio.playSFX("m1_heavy", selectedChar.id); state.shake = 12; p.standExtend = 0.34; state.effects.push({ type: selectedChar.id === "kars" ? "light_blade" : selectedChar.id === "jonathan" ? "sword_slash" : selectedChar.id === "joseph" ? "vine_whip" : "stand_punch", x: p.x, y: p.y, angle: p.angle, dir: 1, r: finRange, heavy: true, color: (typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? "#c084fc" : selectedChar.standColor, life: 0.25, maxLife: 0.25 }); state.effects.push({ type: "ring", x: p.x + Math.cos(p.angle) * (finRange * 0.96), y: p.y + Math.sin(p.angle) * (finRange * 0.96), r: 52, color: (typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? "#c084fc" : selectedChar.standColor, life: 0.24, maxLife: 0.24 }); state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp <= 0) return; const dx = en.x - p.x, dy = en.y - p.y; const d = Math.hypot(dx, dy); const angDiff = Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - p.angle), Math.cos(Math.atan2(dy, dx) - p.angle))); if (d <= finRange + en.r && angDiff <= 1.2) { damageEnemy(en, dmg, crit, Math.round(1050 * (state.stats.finisherMult || 1)), p.angle); if (en.superArmor <= 0) en.stun = Math.max(en.stun || 0, 0.45); } }); } } if (p.barrageTimer > 0) {
    p.barrageTimer -= dt;
    p.barrageTick -= dt * Math.min(1.15, 1 + Math.max(0, ((state.stats && state.stats.speedMult ? state.stats.speedMult : 1) - 1) * 0.25));
    if (p.barrageTick <= 0) {
      p.barrageTick = (selectedChar.id === "kars" || selectedChar.id === "dio_p1") ? 0.045 : 0.082;
      const isLast = p.barrageTimer <= 0.1;
      HFTFAudio.playSFX(isLast ? "m1_heavy" : "barrage", selectedChar.id);
      const { dmg, crit } = calcDamage(selectedChar.skills.Z.dmg * 0.72 * (1 + Math.min(1.15, ((state.stats.barrageDmgMult || 1) - 1) * 0.72)) * ((selectedChar.id === "kars" || selectedChar.id === "dio_p1") ? 0.54 : 1), true);
      const bx = p.x + Math.cos(p.angle) * 72, by = p.y + Math.sin(p.angle) * 72;

      const spread = (Math.random() - 0.5) * 54;
      const perpX = -Math.sin(p.angle) * spread, perpY = Math.cos(p.angle) * spread;
      state.effects.push({
        type: (typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? "stand_punch" : "barrage_hit", r: 46 + Math.random() * 24, ox: p.x + perpX * 0.85, oy: p.y + perpY * 0.85, color: "#c084fc", charId: selectedChar.id,
        x: p.x + Math.cos(p.angle) * ((typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? 20 : 38) + perpX, y: p.y + Math.sin(p.angle) * ((typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? 20 : 38) + perpY,
        tx: bx + perpX * 1.25, ty: by + perpY * 1.25,
        angle: p.angle + ((typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? (Math.random() - 0.5) * 0.46 : 0), heavy: isLast, color: (typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? "#c084fc" : selectedChar.standColor, life: 0.18, maxLife: 0.18
      });

      if (selectedChar.id === "dio_p1" && state.stats.uniques && state.stats.uniques.dio1_king) { state.effects.push({ type: "zombie_bruford_slash", x: p.x, y: p.y, angle: p.angle + (Math.random() - 0.5) * 0.35, dir: Math.random() < 0.5 ? 1 : -1, r: isLast ? 112 : 92, life: 0.16, maxLife: 0.16 }); if (Math.random() < 0.45) state.effects.push({ type: "ring", x: bx + perpX, y: by + perpY, r: isLast ? 96 : 38, color: "#ef4444", life: 0.18, maxLife: 0.18 }); }
      if (Math.random() < 0.38) {
        const cry = selectedChar.id === "jotaro" ? "ORA!" : selectedChar.id === "dio" ? "MUDA!" : selectedChar.id === "josuke" ? "DORA!" : selectedChar.id === "joseph" ? "SNAP!" : "HAMON!";
        addFloater(bx + perpX, by + perpY - 18, cry, selectedChar.standColor);
      }

      state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
        if (Math.hypot(en.x - bx, en.y - by) <= 76 + en.r) {
          damageEnemy(en, dmg, crit, isLast ? 390 : 18, p.angle); if (selectedChar.id === "dio_p1" && state.stats.uniques && state.stats.uniques.dio1_king) healPlayer(Math.max(1, Math.round(dmg * 0.18)));
          en.stun = Math.max(en.stun, 0.28);
          if (isLast) state.shake = 7;
        }
      });

      if (state.stats.deflectBarrage) {
        state.projectiles = state.projectiles.filter(pr => pr.fromPlayer || Math.hypot(pr.x - bx, pr.y - by) > 85);
      }
    }
  }

  let mx = 0, my = 0;
  if (keys["KeyW"] || keys["ArrowUp"]) my -= 1;
  if (keys["KeyS"] || keys["ArrowDown"]) my += 1;
  if (keys["KeyA"] || keys["ArrowLeft"]) mx -= 1;
  if (keys["KeyD"] || keys["ArrowRight"]) mx += 1;
  if ((mx !== 0 || my !== 0) && !(state.bossTimeStopTimer > 0) && !(p.stun > 0)) {
    const len = Math.hypot(mx, my);
    const spd = selectedChar.speed * state.stats.speedMult * (p.dashTimer > 0 ? 2.8 : p.blocking ? 0.45 : 1);
    p.x = Math.max(24, Math.min(canvas.width - 24, p.x + (mx / len) * spd * dt));
    p.y = Math.max(100, Math.min(canvas.height - 95, p.y + (my / len) * spd * dt));
  }

  if (state.waveSpawnedFoes < state.waveTotalFoes) {
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      spawnEnemy();
      state.spawnTimer = Math.max(state.isMarathon ? 0.35 : 0.55, 1.5 - state.wave * 0.03);
    }
  }

    state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
    const frozen = state.timeStopTimer > 0 && state.timeStopZone &&
      Math.hypot(en.x - state.timeStopZone.x, en.y - state.timeStopZone.y) <= state.timeStopZone.r + en.r;

    en.x += en.vx * dt; en.y += en.vy * dt;
    en.vx *= 0.86; en.vy *= 0.86;
    en.x = Math.max(32, Math.min(canvas.width - 32, en.x));
    en.y = Math.max(105, Math.min(canvas.height - 100, en.y));

    if (frozen) return;
    if (en.stun > 0) { en.stun -= dt; en.windup = 0; en.activeMove = null; return; }
    if (en.superArmor > 0) en.superArmor -= dt;
    if (en.comboResetTimer > 0) { en.comboResetTimer -= dt; if (en.comboResetTimer <= 0) en.comboHitsTaken = 0; }
    if (en.burnTimer > 0) {
        en.burnTimer -= dt; en.hp -= (en.burnDmg || 8) * dt; en._burnFxT = (en._burnFxT || 0) - dt;
        if (en._burnFxT <= 0) { en._burnFxT = 0.18; state.effects.push({ type: "ring", x: en.x + (Math.random()-0.5)*14, y: en.y - 6, r: 4, maxR: 16, color: "#f97316", life: 0.28, maxLife: 0.28 }); }
        if (en.hp <= 0) damageEnemy(en, 1);
      }
      if (en.bleedTimer > 0) {
        en.bleedTimer -= dt; en.hp -= (en.bleedDmg || 8) * dt; en._bleedFxT = (en._bleedFxT || 0) - dt;
        if (en._bleedFxT <= 0) { en._bleedFxT = 0.24; state.effects.push({ type: "ring", x: en.x + (Math.random()-0.5)*16, y: en.y + 6, r: 4, maxR: 15, color: "#ef4444", life: 0.26, maxLife: 0.26 }); }
        if (en.hp <= 0) damageEnemy(en, 1);
      }
      if (en.poisonTimer > 0) {
        en.poisonTimer -= dt; en.hp -= (en.poisonDmg || 8) * dt; en._poisFxT = (en._poisFxT || 0) - dt;
        if (en._poisFxT <= 0) { en._poisFxT = 0.22; state.effects.push({ type: "ring", x: en.x + (Math.random()-0.5)*16, y: en.y - 8, r: 4, maxR: 16, color: "#a855f7", life: 0.3, maxLife: 0.3 }); }
        if (en.hp <= 0) damageEnemy(en, 1);
      }
    const aimSlow = state.tsAiming ? 0.25 : 1.0;
    if (en.standExtend > 0) en.standExtend = Math.max(0, en.standExtend - dt);

    const dx = p.x - en.x, dy = p.y - en.y;
    const dist = Math.hypot(dx, dy);
    const ang = Math.atan2(dy, dx);
    if (!en.windup && !en.activeMove) if (en.dbmDiveCd > 0) en.dbmDiveCd -= dt; if (en.dbmState && tickDbmDiveState(en, dt)) return; if (en.wofState && tickWofState(en, dt)) return; if (typeof tickPart4EnemyAI === "function" && tickPart4EnemyAI(en, dt, ang, dist)) return; en.angle = ang;
    en.attackCd = Math.max(0, en.attackCd - dt);

    // 1. RANGED ENEMIES (Part 1/2 Vampires fire Space Ripper Stingy Eyes; Part 3 pilots Gun/Turret Stand)
    if (en.type === "sniper") {
      en.y += en.patrolDir * en.speed * 0.72 * dt;
      if (en.y < 196 || en.y > canvas.height - 175) en.patrolDir *= -1;

      if (en.windup > 0) {
        en.windup -= dt;
        en.standExtend = 0.3;
        if (en.windup <= 0) {
          en.attackCd = 2.6;
          if ((typeof firePart5SniperProjectile === "function" && firePart5SniperProjectile(en)) || (typeof firePart4SniperProjectile === "function" && firePart4SniperProjectile(en)) || (typeof firePart2And3SniperProjectile === "function" && firePart2And3SniperProjectile(en))) { /* custom stage sniper projectile */ } else if (en.faction === "p1_ogre_sniper") { HFTFAudio.playSFX("beam"); state.effects.push({ type: "ring", x: en.x + Math.cos(en.angle) * 24, y: en.y + Math.sin(en.angle) * 24, r: 4, maxR: 22, color: "#fb923c", life: 0.2, maxLife: 0.2 }); state.projectiles.push({ fromPlayer: false, shape: "flintlock_pellet", x: en.x + Math.cos(en.angle) * 26, y: en.y + Math.sin(en.angle) * 26, vx: Math.cos(en.angle) * 840, vy: Math.sin(en.angle) * 840, r: 5, dmg: en.dmg, color: "#cbd5e1", life: 0.95 }); } else if (en.faction === "p1_sniper") { HFTFAudio.playSFX("beam"); state.projectiles.push({ fromPlayer: false, shape: "crossbow_bolt", x: en.x + Math.cos(en.angle) * 26, y: en.y + Math.sin(en.angle) * 26, vx: Math.cos(en.angle) * 896, vy: Math.sin(en.angle) * 896, r: 6, dmg: en.dmg, color: "#e2e8f0", life: 1.1 }); } else if (selectedArc.id === 1 || selectedArc.id === 2) {
            // Space Ripper Stingy Eyes (High-pressure piercing vampire eye laser)
            const ex = en.x + Math.cos(en.angle) * 520, ey = en.y + Math.sin(en.angle) * 520;
            state.effects.push({ type: "stingy_beam", x1: en.x, y1: en.y, x2: ex, y2: ey, color: "#ef4444", life: 0.32, maxLife: 0.32 });
            const t = Math.max(0, Math.min(1, ((p.x - en.x) * (ex - en.x) + (p.y - en.y) * (ey - en.y)) / 270400));
            if (Math.hypot(p.x - (en.x + t * (ex - en.x)), p.y - (en.y + t * (ey - en.y))) <= p.r + 14) hurtPlayer(en.dmg);
          } else {
            // Part 3 Stand Pilot fires twin Stand energy bolts
            for (let s = -1; s <= 1; s += 2) {
              const a = en.angle + s * 0.08;
              state.projectiles.push({ fromPlayer: false, shape: "bolt", x: en.x + Math.cos(a) * 38, y: en.y + Math.sin(a) * 38, vx: Math.cos(a) * 390, vy: Math.sin(a) * 390, r: 6, dmg: Math.round(en.dmg * 0.75), color: "#c084fc", life: 2.8 });
            }
          }
        }
      } else if (en.attackCd <= 0 && !en.activeMove && !(en.windup > 0)) {
        en.windup = 0.96;
        if (en.dbmDiveCd > 0) en.dbmDiveCd -= dt; if (en.dbmState && tickDbmDiveState(en, dt)) return; if (en.wofState && tickWofState(en, dt)) return; if (typeof tickPart4EnemyAI === "function" && tickPart4EnemyAI(en, dt, ang, dist)) return; en.angle = ang;
      }
      return;
    }

    // 2. MELEE ENEMIES (Part 3 pilots a Stand forward to punch; Part 1/2 Zombies/Vampires lunge)
    if (en.type === "grunt") {
      if (en.windup > 0) {
        en.windup -= dt;
        en.standExtend = 0.35;
        if (en.windup <= 0) {
          en.attackCd = 1.45;
          en.vx = Math.cos(en.angle) * 290;
          en.vy = Math.sin(en.angle) * 290;
          const reach = selectedArc.id === 3 ? 72 : 52;
          state.effects.push({ type: "slash", x: en.x, y: en.y, angle: en.angle, r: reach, heavy: false, color: selectedArc.id === 3 ? "#a855f7" : "#ef4444", life: 0.2, maxLife: 0.2 });
          if (Math.hypot(p.x - en.x, p.y - en.y) <= reach + p.r) hurtPlayer(en.dmg);
        }
      } else if (dist > (selectedArc.id === 3 ? 96 : 48) + p.r) {
        if (en.dbmDiveCd > 0) en.dbmDiveCd -= dt; if (en.dbmState && tickDbmDiveState(en, dt)) return; if (en.wofState && tickWofState(en, dt)) return; if (typeof tickPart4EnemyAI === "function" && tickPart4EnemyAI(en, dt, ang, dist)) return; en.angle = ang;
        en.x += Math.cos(ang) * en.speed * dt;
        en.y += Math.sin(ang) * en.speed * dt;
      } else if (en.attackCd <= 0 && !en.activeMove && !(en.windup > 0)) {
        en.windup = 0.42;
        if (en.dbmDiveCd > 0) en.dbmDiveCd -= dt; if (en.dbmState && tickDbmDiveState(en, dt)) return; if (en.wofState && tickWofState(en, dt)) return; if (typeof tickPart4EnemyAI === "function" && tickPart4EnemyAI(en, dt, ang, dist)) return; en.angle = ang;
      }
      return;
    }
    // 3. BOSS MOVESET STATE MACHINE (Tactical Spacing -> Windup -> Signature Move -> Recovery)
    if (en.type === "boss") { if (en.weapon === "dummy") { en.hp = en.maxHp; en.vx *= 0.88; en.vy *= 0.88; en.x = Math.max(40, Math.min(canvas.width - 40, en.x + en.vx * dt)); en.y = Math.max(110, Math.min(canvas.height - 105, en.y + en.vy * dt)); return; }
      if (en.hp < en.maxHp * 0.5 && en.phase === 1) {
        en.phase = 2; en.speed *= 1.15; en.superArmor = 2.4; if (en.weapon === "theworld") en.r = Math.round(en.r * 1.22);
        state.effects.push({ type: "ring", x: en.x, y: en.y, r: 175, color: "#f59e0b", life: 0.6, maxLife: 0.6 });
        addFloater(en.x, en.y - 46, "PHASE 2: FULL POWER!", "#facc15");
        HFTFAudio.playSFX("boss_warn");
        HFTFAudio.setTrack("boss" + selectedArc.id, true);
      }

      // Cooldown-based Superarmor Breakaway when cornered
      en.breakawayCd -= dt;
      if (en.breakawayCd <= 0 && dist < 105 && !en.windup && !en.activeMove) {
        en.breakawayCd = 8.5; en.superArmor = 1.8;
        en.vx = -Math.cos(ang) * 496; en.vy = -Math.sin(ang) * 496;
        state.effects.push({ type: "ring", x: en.x, y: en.y, r: 130, color: "#ef4444", life: 0.4, maxLife: 0.4 });
        addFloater(en.x, en.y - 38, "BREAKAWAY!", "#ef4444");
      }

      // Active multi-frame move execution (Void Sphere, Geb water blade, or MUDA/Blade Rush)
      if (en.activeMove) {
        en.activeMove.timer -= dt;
        en.standExtend = 0.3;
        if (en.activeMove.kind === "car_ram") {
          en.x += Math.cos(en.activeMove.angle) * 780 * dt;
          en.y += Math.sin(en.activeMove.angle) * 780 * dt;
          en.activeMove.skidTick = (en.activeMove.skidTick || 0) - dt;
          if (en.activeMove.skidTick <= 0) {
            en.activeMove.skidTick = 0.035;
            state.effects.push({ type: "tire_mark", x: en.x, y: en.y, angle: en.activeMove.angle, life: 2.2, maxLife: 2.2 });
          }
          if (Math.hypot(p.x - en.x, p.y - en.y) <= en.r + p.r + 6) {
            hurtPlayer(Math.round(en.dmg * 1.15));
            p.x += Math.cos(en.activeMove.angle) * 75;
            p.y += Math.sin(en.activeMove.angle) * 75;
            en.activeMove.timer = 0;
          }
        } else if (en.activeMove.kind === "void_zigzag") {
          en.invuln = 0.2; let moveA = en.activeMove.angle; if (en.activeMove.zigzag) { en.activeMove.zigTick -= dt; if (en.activeMove.zigTick <= 0) { en.activeMove.zigTick = 0.26; en.activeMove.zigDir *= -1; } moveA = en.activeMove.angle + en.activeMove.zigDir * 0.72; }
          en.x += Math.cos(moveA) * 960 * dt;
          en.y += Math.sin(moveA) * 960 * dt;
          if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= en.r + state.player.r) hurtPlayer(Math.round(en.dmg * 0.85));
        } else if (en.activeMove.kind === "tarkus_lunge") { en.x += Math.cos(en.activeMove.angle) * 796 * dt; en.y += Math.sin(en.activeMove.angle) * 796 * dt; if (!en.activeMove.hit && Math.hypot(p.x - en.x, p.y - en.y) <= en.r + 95 + p.r) { en.activeMove.hit = true; hurtPlayer(Math.round(en.dmg * 1.25)); p.x = Math.max(30, Math.min(canvas.width - 30, p.x + Math.cos(en.activeMove.angle) * 85)); p.y = Math.max(100, Math.min(canvas.height - 95, p.y + Math.sin(en.activeMove.angle) * 85)); } } else if (en.activeMove.kind === "bruford_pursuit") {
          en.activeMove.elapsed = (en.activeMove.elapsed || 0) + dt;
          if (en.activeMove.elapsed < 0.96) {
            // Stage 1 (0.0s - 0.96s): Starts slow & steadily accelerates while homing onto the player
            const chaseAng = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : en.activeMove.angle;
            en.activeMove.angle = chaseAng;
            en.angle = chaseAng;
            const rampSpd = 180 + (en.activeMove.elapsed / 0.96) * 296;
            en.x += Math.cos(chaseAng) * rampSpd * dt;
            en.y += Math.sin(chaseAng) * rampSpd * dt; emitBrufordPursuitVfx(en, 1, chaseAng);
          } else {
            // Stage 2 (0.96s+): Stops homing, locks straight trajectory & bursts at 780 px/s!
            en.activeMove.locked = true;
            const dashAng = en.activeMove.angle;
            en.angle = dashAng;
            en.x += Math.cos(dashAng) * 780 * dt;
            en.activeMove.timer = Math.max(en.activeMove.timer, 0.45); en.y += Math.sin(dashAng) * 780 * dt; emitBrufordPursuitVfx(en, 2, dashAng); const hitProp = state.props && state.props.find(pr => pr.hp > 0 && Math.hypot(pr.x - en.x, pr.y - en.y) <= en.r + (pr.r || 24)); if (hitProp) { hitProp.hp = 0; hitProp.destroyed = true; if (typeof shatterProp === "function") shatterProp(hitProp); triggerBrufordCrashImpact(en); }
            // Wall-crash check if Bruford misses the player and slams into any arena boundary!
            if (en.x <= 42 || en.x >= canvas.width - 42 || en.y <= 112 || en.y >= canvas.height - 105) {
              en.activeMove.timer = 0;
              en.superArmor = 0;
              en.stun = 0.95;
              state.shake = 14;
              HFTFAudio.playSFX("ult_drop");
              state.effects.push({ type: "water_ripple", x: en.x, y: en.y, r: 95, color: "#96a5fa", life: 0.4, maxLife: 0.4 });
              addFloater(en.x, en.y - 34, "WALL CRASH! STUNNED!", "#38bdf8");
            }
          }
          const distToP = state.player ? Math.hypot(state.player.x - en.x, state.player.y - en.y) : 999;
          if (en.activeMove.timer > 0 && !en.activeMove.swung && distToP <= en.r + state.player.r + 22) {
            en.activeMove.swung = true;
            en.activeMove.timer = 0;
            en.standExtend = 0.45;
            state.shake = 10;
            const hitAng = en.activeMove.angle;
            state.effects.push({ type: "pluck_slash", x: en.x, y: en.y, angle: hitAng, r: en.r + 96, life: 0.36, maxLife: 0.36 });
            hurtPlayer(Math.round(en.dmg * 1.2));
            state.player.x = Math.max(30, Math.min(canvas.width - 30, state.player.x + Math.cos(hitAng) * 80));
            state.player.y = Math.max(100, Math.min(canvas.height - 95, state.player.y + Math.sin(hitAng) * 80));
          }
        } else if (en.activeMove.kind === "bruford_cyclone") {
          en.x += Math.cos(en.activeMove.angle) * 410 * dt;
          en.y += Math.sin(en.activeMove.angle) * 410 * dt;
          en.activeMove.tick -= dt;
          if (en.activeMove.tick <= 0) {
            en.activeMove.tick = 0.16;
            state.effects.push({ type: "bruford_vortex", x: en.x, y: en.y, r: en.r + 118, life: 0.22, maxLife: 0.22 });
            if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= en.r + 118 + state.player.r) {
              hurtPlayer(Math.round(en.dmg * 0.42));
            }
          }
        } else if (en.activeMove.kind === "wang_lunge") { if (en.activeMove.timer <= 0.03 && en.activeMove.chain > 0) { en.activeMove.chain = 0; en.activeMove.timer = 0.28; en.activeMove.hit = false; en.activeMove.angle = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : en.activeMove.angle; en.angle = en.activeMove.angle; en.standExtend = 0.45; HFTFAudio.playSFX("beam"); state.effects.push({ type: "venom_slash", x: en.x, y: en.y, angle: en.activeMove.angle, r: en.r + 96, life: 0.30, maxLife: 0.30 }); } en.x += Math.cos(en.activeMove.angle) * 960 * dt; en.y += Math.sin(en.activeMove.angle) * 960 * dt; if (Math.random() < 0.96) state.effects.push({ type: "ring", x: en.x, y: en.y, r: 8, maxR: 34, color: "#84cc16", life: 0.22, maxLife: 0.22 }); if (!en.activeMove.hit && Math.hypot(p.x - en.x, p.y - en.y) <= en.r + 75 + p.r) { en.activeMove.hit = true; hurtPlayer(Math.round(en.dmg * 0.95)); p.x = Math.max(30, Math.min(canvas.width - 30, p.x + Math.cos(en.activeMove.angle) * 80)); p.y = Math.max(100, Math.min(canvas.height - 95, p.y + Math.sin(en.activeMove.angle) * 80)); } } else if (en.activeMove.kind === "dio1_blood_grab") {
          const gAng = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : en.activeMove.angle;
          en.angle = gAng;
          en.standExtend = 0.45;
          en.x += Math.cos(gAng) * 960 * dt;
          en.y += Math.sin(gAng) * 960 * dt;
          if (!en.activeMove.grabbed && state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= en.r + state.player.r + 24) {
            en.activeMove.grabbed = true;
            en.activeMove.timer = 0;
            state.shake = 14;
            HFTFAudio.playSFX("ult_drop");
            // Hold player right in front of Dio's fangs & drain blood
            state.player.x = Math.max(35, Math.min(canvas.width - 35, en.x + Math.cos(gAng) * 34));
            state.player.y = Math.max(105, Math.min(canvas.height - 100, en.y + Math.sin(gAng) * 34));
            state.player.stun = Math.max(state.player.stun || 0, 0.72);
            const drainDmg = Math.round(en.dmg * 1.05);
            hurtPlayer(drainDmg);
            en.hp = Math.min(en.maxHp, en.hp + 120);
            state.effects.push({ type: "water_ripple", x: state.player.x, y: state.player.y, r: 85, color: "#ef4444", life: 0.4, maxLife: 0.4 });
            addFloater(en.x, en.y - 38, "BLOOD DRAINED! +120 HP", "#ef4444");
            // Immediately combo into point-blank VAPORIZING FREEZE!
            en.queuedMove = { id: "dio1_freeze_cone", label: "VAPORIZING FREEZE!", windup: 0.28 };
            en.windup = 0.28;
            en.attackCd = 1.96;
          }
        } else if (en.activeMove.kind === "dio1_rush") {
          const rAng = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : en.activeMove.angle;
          en.angle = rAng;
          en.standExtend = 0.35;
          en.x += Math.cos(rAng) * 540 * dt;
          en.y += Math.sin(rAng) * 540 * dt;
          en.activeMove.tick -= dt;
          if (en.activeMove.tick <= 0) {
            en.activeMove.tick = 0.16;
            state.effects.push({ type: "slash", x: en.x + Math.cos(rAng) * 28, y: en.y + Math.sin(rAng) * 28, angle: rAng, r: 96, heavy: false, color: "#ef4444", life: 0.18, maxLife: 0.18 });
            if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= en.r + 58 + state.player.r) {
              const hitDmg = Math.round(en.dmg * 0.42);
              hurtPlayer(hitDmg);
              en.hp = Math.min(en.maxHp, en.hp + Math.round(hitDmg * 1.4));
              addFloater(en.x, en.y - 32, "+" + Math.round(hitDmg * 1.4) + " LIFESTEAL", "#f87171");
            }
          }
        } else if (en.activeMove.kind === "santana_saw") {
          en.x += Math.cos(en.activeMove.angle) * 960 * dt;
          en.y += Math.sin(en.activeMove.angle) * 960 * dt; if (Math.random() < 0.96) state.effects.push({ type: "ring", x: en.x, y: en.y, r: 8, maxR: 34, color: "#84cc16", life: 0.22, maxLife: 0.22 });
          en.activeMove.tick -= dt;
          if (en.activeMove.tick <= 0) {
            en.activeMove.tick = 0.15;
            state.effects.push({ type: "tarkus_slash", x: en.x, y: en.y, angle: performance.now() * 0.03, r: en.r + 58, life: 0.18, maxLife: 0.18 });
            if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= en.r + 54 + state.player.r) {
              hurtPlayer(Math.round(en.dmg * 0.52));
              state.player.x = Math.max(30, Math.min(canvas.width - 30, state.player.x + Math.cos(en.activeMove.angle) * 45));
              state.player.y = Math.max(100, Math.min(canvas.height - 95, state.player.y + Math.sin(en.activeMove.angle) * 45));
            }
          }
        } else if (en.activeMove.kind === "santana_ambush") {
          const flankAng = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) + 0.35 : en.activeMove.angle;
          en.angle = flankAng;
          en.x += Math.cos(flankAng) * 520 * dt;
          en.y += Math.sin(flankAng) * 520 * dt;
          if (!en.activeMove.slashed && en.activeMove.timer <= dt * 1.6) {
            en.activeMove.slashed = true;
            en.standExtend = 0.45;
            const sAng = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : en.angle;
            en.angle = sAng;
            state.shake = 9;
            state.effects.push({ type: "tarkus_slash", x: en.x, y: en.y, angle: sAng, r: en.r + 88, life: 0.32, maxLife: 0.32 });
            if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= en.r + 88 + state.player.r) {
              hurtPlayer(Math.round(en.dmg * 1.05));
            }
          }
        } else if (en.activeMove.kind === "esidisi_spin") { en.activeMove.spinAng = (en.activeMove.spinAng || 0) + 16 * dt; en.angle = en.activeMove.spinAng; en.activeMove.tick -= dt; if (en.activeMove.tick <= 0) { en.activeMove.tick = 0.14; const throwAng = en.activeMove.spinAng; const flightTime = 0.36; const dist = 135 + Math.random() * 110; const lx = Math.max(75, Math.min(canvas.width - 75, en.x + Math.cos(throwAng) * dist)); const ly = Math.max(140, Math.min(canvas.height - 130, en.y + Math.sin(throwAng) * dist)); state.projectiles.push({ fromPlayer: false, shape: "boiling_glob", landX: lx, landY: ly, spawnBoilPool: true, x: en.x + Math.cos(throwAng) * 26, y: en.y + Math.sin(throwAng) * 26, vx: (lx - en.x) / flightTime, vy: (ly - en.y) / flightTime, r: 9, dmg: Math.round(en.dmg * 0.45), color: "#f97316", life: flightTime }); } } else if (en.activeMove.kind === "esidisi_leap") { if (state.player && state.player.cbTimer > 0) { state.player.cbTimer -= dt; state.player.x = Math.max(36, Math.min(canvas.width - 36, state.player.x + state.player.cbVx * dt)); state.player.y = Math.max(108, Math.min(canvas.height - 102, state.player.y + state.player.cbVy * dt)); } if (state.player) { en.angle = Math.atan2(state.player.y - en.y, state.player.x - en.x); en.activeMove.targetX += (state.player.x - en.activeMove.targetX) * Math.min(1, 7.5 * dt); en.activeMove.targetY += (state.player.y - en.activeMove.targetY) * Math.min(1, 7.5 * dt); if (en.activeMove.warnFx) { en.activeMove.warnFx.x = en.activeMove.targetX; en.activeMove.warnFx.y = en.activeMove.targetY; } } const prog = 1 - Math.max(0, en.activeMove.timer / en.activeMove.total); en.x = en.activeMove.startX + (en.activeMove.targetX - en.activeMove.startX) * prog; en.y = en.activeMove.startY + (en.activeMove.targetY - en.activeMove.startY) * prog; en.leapTimer = Math.max(0, en.activeMove.timer); if (!en.activeMove.landed && en.activeMove.timer <= dt * 1.4) { en.activeMove.landed = true; en.leapTimer = 0; state.shake = 14; HFTFAudio.playSFX("ult_drop"); state.effects.push({ type: "water_ripple", x: en.x, y: en.y, r: 95, color: "#ef4444", life: 0.42, maxLife: 0.42 }); if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= 95 + state.player.r) { const gAng = Math.atan2(state.player.y - en.y, state.player.x - en.x); en.angle = gAng; state.player.x = Math.max(35, Math.min(canvas.width - 35, en.x + Math.cos(gAng) * 34)); state.player.y = Math.max(105, Math.min(canvas.height - 100, en.y + Math.sin(gAng) * 34)); state.player.stun = Math.max(state.player.stun || 0, 0.85); state.player.burnTimer = Math.max(state.player.burnTimer || 0, 3.5); state.player.burnDmg = Math.max(state.player.burnDmg || 0, Math.round(en.dmg * 0.18)); addFloater(en.x, en.y - 40, "VEIN NEEDLE IMPALE x5!", "#ef4444"); for (let s = -2; s <= 2; s++) { const sa = gAng + s * 0.14; state.effects.push({ type: "vein_needle", x1: en.x + Math.cos(sa) * 16, y1: en.y + Math.sin(sa) * 16, x2: state.player.x + Math.cos(sa) * 28, y2: state.player.y + Math.sin(sa) * 28, life: 0.45, maxLife: 0.45 }); } hurtPlayer(Math.round(en.dmg * 1.25)); } } } else if (en.activeMove.kind === "wamuu_sandstorm") { const sAng = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : en.activeMove.angle; en.angle = sAng; en.activeMove.tick -= dt; if (en.activeMove.tick <= 0) { en.activeMove.tick = 0.09; const perp = sAng + Math.PI / 2; [-1, 1].forEach((side, idx) => { const streamAng = sAng + side * 0.05; const sx = en.x + Math.cos(sAng) * 30 + Math.cos(perp) * (side * 13); const sy = en.y + Math.sin(sAng) * 30 + Math.sin(perp) * (side * 13); state.projectiles.push({ fromPlayer: false, shape: "sandstorm_swirl", windKnockback: 46, streamAngle: streamAng, spinDir: side, x: sx, y: sy, vx: Math.cos(streamAng) * 960, vy: Math.sin(streamAng) * 960, r: 26, dmg: Math.round(en.dmg * 0.36), color: "#34d399", life: 0.95 }); }); } } else if (en.activeMove.kind === "wamuu_wind_dash") { const prevX = en.x, prevY = en.y; en.x += Math.cos(en.activeMove.angle) * 780 * dt; en.y += Math.sin(en.activeMove.angle) * 780 * dt; en.activeMove.tick -= dt; if (en.activeMove.tick <= 0) { en.activeMove.tick = 0.03; state.effects.push({ type: "wind_trail", x: prevX, y: prevY, angle: en.activeMove.angle, r: en.r + 36, life: 0.34, maxLife: 0.34 }); } if (!en.activeMove.hit && state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= en.r + 58 + state.player.r) { en.activeMove.hit = true; hurtPlayer(Math.round(en.dmg * 1.1)); state.player.x = Math.max(30, Math.min(canvas.width - 30, state.player.x + Math.cos(en.activeMove.angle) * 95)); state.player.y = Math.max(100, Math.min(canvas.height - 95, state.player.y + Math.sin(en.activeMove.angle) * 95)); } } else if (en.activeMove.kind === "wamuu_gale") {
          en.x += Math.cos(en.activeMove.angle) * 596 * dt;
          en.y += Math.sin(en.activeMove.angle) * 596 * dt;
          // Deflect incoming player projectiles inside Wamuu's Gale Barrier!
          state.projectiles.forEach(pr => { if (pr.fromPlayer && Math.hypot(pr.x - en.x, pr.y - en.y) <= en.r + 75) pr.life = 0; });
          en.activeMove.tick -= dt;
          if (en.activeMove.tick <= 0) {
            en.activeMove.tick = 0.14;
            state.effects.push({ type: "gale_shroud", x: en.x, y: en.y, r: en.r + 118, life: 0.20, maxLife: 0.20 });
            if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= en.r + 118 + state.player.r) {
              hurtPlayer(Math.round(en.dmg * 0.48));
              state.player.x = Math.max(30, Math.min(canvas.width - 30, state.player.x + Math.cos(en.activeMove.angle) * 55));
              state.player.y = Math.max(100, Math.min(canvas.height - 95, state.player.y + Math.sin(en.activeMove.angle) * 55));
            }
          }
        } else if (en.activeMove.kind === "kars_triple_dash") { if (en.activeMove.spinPause > 0) { en.activeMove.spinPause -= dt; en.angle += 38 * dt; if (en.activeMove.spinPause <= 0) { en.activeMove.leg++; en.activeMove.legTimer = 0.36; en.activeMove.hitThisLeg = false; const toP = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : en.angle; en.activeMove.angle = toP + (en.activeMove.leg === 1 ? 0.08 : -0.08); en.angle = en.activeMove.angle; HFTFAudio.playSFX("beam"); state.effects.push({ type: "light_blade", x: en.x + Math.cos(en.angle) * 55, y: en.y + Math.sin(en.angle) * 55, angle: en.angle, dir: en.activeMove.leg % 2 === 0 ? 1 : -1, r: en.r + 105, life: 0.34, maxLife: 0.34 }); state.effects.push({ type: "kars_maelstrom", x: en.x, y: en.y, angle: en.angle, r: en.r + 110, life: 0.40, maxLife: 0.40 }); } } else { en.activeMove.legTimer -= dt; en.activeMove.vfxTick -= dt; en.x += Math.cos(en.activeMove.angle) * 1180 * dt; en.y += Math.sin(en.activeMove.angle) * 1180 * dt; if (en.activeMove.vfxTick <= 0) { en.activeMove.vfxTick = 0.055; state.effects.push({ type: "kars_maelstrom", x: en.x, y: en.y, angle: en.activeMove.angle, r: en.r + 74, life: 0.28, maxLife: 0.28 }); } if (!en.activeMove.hitThisLeg && state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= en.r + 118 + state.player.r) { en.activeMove.hitThisLeg = true; hurtPlayer(Math.round(en.dmg * 0.72)); } if (en.activeMove.legTimer <= 0) { if (en.activeMove.leg < 2) { en.activeMove.spinPause = 0.16; HFTFAudio.playSFX("beam"); state.shake = 10; state.effects.push({ type: "kars_maelstrom", x: en.x, y: en.y, angle: en.angle, r: en.r + 125, life: 0.44, maxLife: 0.44 }); if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= en.r + 120 + state.player.r) hurtPlayer(Math.round(en.dmg * 0.96)); } else { en.activeMove.timer = 0; en.standExtend = 0; } } } } else if (en.activeMove.kind === "kars_sky_swoop") { en.activeMove.stageTimer -= dt; if (en.activeMove.stage === "rise") { if (state.player) en.angle = Math.atan2(state.player.y - en.y, state.player.x - en.x); if (en.activeMove.stageTimer <= 0) { en.activeMove.stage = "swoop"; en.activeMove.passAge = 0; en.activeMove.hitPass = false; en.activeMove.angle = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : en.angle; en.angle = en.activeMove.angle; HFTFAudio.playSFX("beam"); } } else if (en.activeMove.stage === "swoop") { en.activeMove.passAge = (en.activeMove.passAge || 0) + dt; if (state.player && !en.activeMove.hitPass) { const wantA = Math.atan2(state.player.y - en.y, state.player.x - en.x); const diff = Math.atan2(Math.sin(wantA - en.activeMove.angle), Math.cos(wantA - en.activeMove.angle)); en.activeMove.angle += Math.max(-3.8 * dt, Math.min(3.8 * dt, diff)); } en.angle = en.activeMove.angle; en.x += Math.cos(en.activeMove.angle) * 920 * dt; en.y += Math.sin(en.activeMove.angle) * 920 * dt; if (!en.activeMove.hitPass && state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= en.r + 96 + state.player.r) { en.activeMove.hitPass = true; state.shake = 14; hurtPlayer(Math.round(en.dmg * 0.90)); state.effects.push({ type: "light_blade", x: state.player.x, y: state.player.y, angle: en.activeMove.angle, dir: 1, r: 85, life: 0.28, maxLife: 0.28 }); addFloater(state.player.x, state.player.y - 30, "TALON PLUCK! (" + (en.activeMove.passCount + 1) + "/4)", "#38bdf8"); } const hitEdge = en.activeMove.passAge > 0.20 && (en.x <= 46 || en.x >= canvas.width - 46 || en.y <= 116 || en.y >= canvas.height - 106); if (hitEdge || en.activeMove.passAge >= 1.25) { en.activeMove.passCount++; if (en.activeMove.passCount < 4) { en.activeMove.stage = "turn"; en.activeMove.stageTimer = 0.24; const wantA = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : (en.activeMove.angle + Math.PI); const diff = Math.atan2(Math.sin(wantA - en.activeMove.angle), Math.cos(wantA - en.activeMove.angle)); en.activeMove.bankDir = diff >= 0 ? 1 : -1; } else { en.activeMove.timer = 0; en.invuln = 0; en.standExtend = 0; } } } else if (en.activeMove.stage === "turn") { en.activeMove.angle += en.activeMove.bankDir * 11.5 * dt; en.angle = en.activeMove.angle; en.x = Math.max(44, Math.min(canvas.width - 44, en.x + Math.cos(en.activeMove.angle) * 240 * dt)); en.y = Math.max(114, Math.min(canvas.height - 104, en.y + Math.sin(en.activeMove.angle) * 240 * dt)); if (en.activeMove.stageTimer <= 0) { en.activeMove.stage = "swoop"; en.activeMove.passAge = 0; en.activeMove.hitPass = false; en.activeMove.angle = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : en.activeMove.angle; en.angle = en.activeMove.angle; HFTFAudio.playSFX("beam"); } } } else if (en.activeMove.kind === "rush") {
          en.x += Math.cos(en.activeMove.angle) * 580 * dt;
          en.y += Math.sin(en.activeMove.angle) * 580 * dt;
          en.activeMove.tick -= dt;
          if (en.activeMove.tick <= 0) {
            en.activeMove.tick = 0.16;
            const bx = en.x + Math.cos(en.activeMove.angle) * 58, by = en.y + Math.sin(en.activeMove.angle) * 58;
            state.effects.push({ type: "barrage_hit", charId: "dio", x: en.x, y: en.y, tx: bx, ty: by, angle: en.activeMove.angle, heavy: false, color: en.color, life: 0.16, maxLife: 0.16 });
            if (Math.hypot(p.x - bx, p.y - by) <= 55 + p.r) hurtPlayer(Math.round(en.dmg * 0.45));
          }
        }
        if (en.activeMove.timer <= 0) { en.activeMove = null; en.attackCd = en.phase === 2 ? 1.35 : 1.85; }
        return;
      }

      // Telegraphed Windup Phase before executing chosen move
      if (en.windup > 0) {
        en.windup -= dt;
        en.standExtend = 0.4;
        if (en.windup <= 0) {
          executeBossMove(en, p);
          en.attackCd = en.phase === 2 ? 1.2 : 1.7;
        }
        return;
      }

      // Tactical Movement
      const regTick = window.getRegisteredBoss && window.getRegisteredBoss(en); if (regTick && regTick.tick && regTick.tick(en, ang, dist, dt)) return;
      if (en.dbmDiveCd > 0) en.dbmDiveCd -= dt; if (en.dbmState && tickDbmDiveState(en, dt)) return; if (en.wofState && tickWofState(en, dt)) return; if (typeof tickPart4EnemyAI === "function" && tickPart4EnemyAI(en, dt, ang, dist)) return; en.angle = ang;
      if (en._donutSeq || en._offscreen) { en.vx = 0; en.vy = 0; return; } if (en.weapon === "car") { updateWheelOfFortuneAI(en, ang, dist, dt); return; } if (en.weapon === "cream") { const r = en.hp / (en.maxHp || 1); if (r <= 0.5 && !en.vcP2_50) { en.vcP2_50 = true; execVanillaIcePhase2(en, ang, 1); } else if (r <= 0.3 && !en.vcP2_30) { en.vcP2_30 = true; execVanillaIcePhase2(en, ang, 2); } else if (r <= 0.15 && !en.vcP2_15) { en.vcP2_15 = true; execVanillaIcePhase2(en, ang, 3); } if (en.vcState === "neutral") { en.superArmor = 0; } else { en.stun = 0; en.iceBlockTimer = 0; en.stunTimer = 0; en.hitstun = 0; } if (en.vcHitCd > 0) en.vcHitCd = Math.max(0, en.vcHitCd - dt); if (en.vcAmbushCd > 0) en.vcAmbushCd = Math.max(0, en.vcAmbushCd - dt); if (tickVanillaIceMove(en, dt)) return; if (updateVanillaIceSearchAI(en, state.player, dt)) { en.windup = 0; return; } } if (en.weapon === "horus" && en.horusStreetFreezeCd > 0) en.horusStreetFreezeCd = Math.max(0, en.horusStreetFreezeCd - dt); if (en.weapon === "horus" && en.talonHoldTimer > 0) { en.talonHoldTimer = Math.max(0, en.talonHoldTimer - dt); return; } if (en.weapon === "horus" && tickHorusFrostCone(en, dt)) return; if (en.weapon === "horus" && tickHorusStreetBeam(en, dt)) return; const idealDist = (en.weapon === "water" || en.weapon === "ice" || en.weapon === "horus") ? 285 : 185;
      const strafeDir = Math.sin(performance.now() * 0.002 + en.r) > 0 ? 1 : -1;
      const moveAng = dist > idealDist + 40 ? ang : dist < idealDist - 40 ? ang + Math.PI : ang + (Math.PI / 2) * strafeDir;
      en.x += Math.cos(moveAng) * en.speed * 0.85 * dt;
      en.y += Math.sin(moveAng) * en.speed * 0.85 * dt;

      // Pick next signature move when ready
      if (en.attackCd <= 0 && !en.activeMove && !(en.windup > 0)) {
        const pool = getBossMoveset(en);
        const chosen = pool[Math.floor(Math.random() * pool.length)];
        en.queuedMove = chosen;
        en.windup = chosen.windup;
        if (en.dbmDiveCd > 0) en.dbmDiveCd -= dt; if (en.dbmState && tickDbmDiveState(en, dt)) return; if (en.wofState && tickWofState(en, dt)) return; if (typeof tickPart4EnemyAI === "function" && tickPart4EnemyAI(en, dt, ang, dist)) return; en.angle = ang;
        addFloater(en.x, en.y - en.r - 22, chosen.label, "#fbbf24");
      }
    }
  });

  state.enemies = state.enemies.filter(e => e.hp > 0);


  // Dio Brando Allied Zombie / Dark Knight Minions (with Anti-Stacking Separation)
  if (state.allies && state.allies.length > 0) {
    state.allies.forEach((al, idx) => {
      al.life -= dt;
      if (al.chargeTask) { const ct = al.chargeTask; ct.timer -= dt; const pr = Math.max(0, Math.min(1, 1 - ct.timer / ct.dur)); al.x = ct.sx + (ct.tx - ct.sx) * pr; al.y = ct.sy + (ct.ty - ct.sy) * pr; al.angle = ct.angle; al.attackCd = 0.75; if (ct.timer <= 0) { al.chargeTask = null; HFTFAudio.playSFX("m1_heavy"); state.shake = 12; const slR = 145; state.effects.push({ type: "sword_slash", x: al.x, y: al.y, angle: ct.angle, dir: 1, r: slR, heavy: true, color: "#38bdf8", life: 0.34, maxLife: 0.34 }); state.effects.push({ type: "ring", x: al.x + Math.cos(ct.angle) * 45, y: al.y + Math.sin(ct.angle) * 45, r: slR * 0.85, color: "#a855f7", life: 0.32, maxLife: 0.32 }); state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp <= 0) return; const dx = en.x - al.x, dy = en.y - al.y; if (Math.hypot(dx, dy) <= slR + en.r) { window._noUltGain = true; try { damageEnemy(en, ct.slashDmg, true, 880, ct.angle); } finally { window._noUltGain = false; } if (en.superArmor <= 0) en.stun = Math.max(en.stun || 0, 0.85); } }); addFloater(al.x, al.y - 34, "DANSE MACABRE CLEAVE!", "#38bdf8"); } return; }
      al.attackCd = Math.max(0, al.attackCd - dt); if (al.swingTimer > 0) al.swingTimer = Math.max(0, al.swingTimer - dt);
      let nearest = null, bestD = 9999;
      state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
        const d = Math.hypot(en.x - al.x, en.y - al.y);
        if (d < bestD) { bestD = d; nearest = en; }
      });

      // Push apart from other summoned zombies so they never overlap into one stack
      let sepX = 0, sepY = 0;
      state.allies.forEach((other, oIdx) => {
        if (idx === oIdx) return;
        const dx = al.x - other.x, dy = al.y - other.y;
        const dist = Math.hypot(dx, dy);
        const minDist = al.r + other.r + 16;
        if (dist < minDist) {
          const pushAng = dist > 0.01 ? Math.atan2(dy, dx) : (idx * 1.5);
          const pushForce = (minDist - dist) * 6.5;
          sepX += Math.cos(pushAng) * pushForce;
          sepY += Math.sin(pushAng) * pushForce;
        }
      });

      if (nearest) {
        const ang = Math.atan2(nearest.y - al.y, nearest.x - al.x);
        al.angle = ang;
        if (bestD > al.r + nearest.r + 8) {
          al.x += (Math.cos(ang) * al.speed + sepX) * dt;
          al.y += (Math.sin(ang) * al.speed + sepY) * dt;
        } else {
          al.x += sepX * dt;
          al.y += sepY * dt;
          if (al.attackCd <= 0) {
            al.attackCd = 0.85;
            window._noUltGain = true; try { damageEnemy(nearest, al.dmg, false, 110, ang); } finally { window._noUltGain = false; }
            state.effects.push({ type: "slash", x: al.x, y: al.y, angle: ang, r: al.r + 18, heavy: false, color: "#dc2966", life: 0.16, maxLife: 0.16 });
          }
        }
      } else {
        al.x += sepX * dt;
        al.y += sepY * dt;
      }

      if (al.life <= 0) addFloater(al.x, al.y - 18, "UNDEAD FADED", "#94a3b8");
    });
    state.allies = state.allies.filter(al => al.life > 0 && al.hp > 0);
  }


    if (state.wallObj) {
    state.wallObj.life -= dt;
    if (state.wallObj.life <= 0) state.wallObj = null;
  }

  state.projectiles.forEach(pr => {
     if (pr.spawnToxicPool && pr.life <= 0.03) { pr.spawnToxicPool = false; state.effects.push({ type: "toxic_pool", x: pr.x, y: pr.y, r: 96, dmg: Math.round(pr.dmg * 0.45), tick: 0, life: 3.5, maxLife: 3.5 }); }
    const frozen = (!pr.fromPlayer || pr.shape === "knife") && state.timeStopTimer > 0 && state.timeStopZone && Math.hypot(pr.x - state.timeStopZone.x, pr.y - state.timeStopZone.y) <= state.timeStopZone.r; if (frozen) return;
    if (pr.reelingPlayer && pr.flailOwner) {
      const own = pr.flailOwner;
      if (!own || own.hp <= 0 || !state.player) { pr.life = 0; return; }
      const ra = Math.atan2(own.y - state.player.y, own.x - state.player.x);
      const reelSpd = 740;
      state.player.x = Math.max(30, Math.min(canvas.width - 30, state.player.x + Math.cos(ra) * reelSpd * dt));
      state.player.y = Math.max(100, Math.min(canvas.height - 95, state.player.y + Math.sin(ra) * reelSpd * dt));
      pr.x = state.player.x; pr.y = state.player.y;
      pr.vx = Math.cos(ra) * reelSpd; pr.vy = Math.sin(ra) * reelSpd;
      if (Math.hypot(own.x - state.player.x, own.y - state.player.y) <= own.r + state.player.r + 18) { pr.life = 0; own.queuedMove = { id: "tarkus_cleave", label: "TITANIC EXECUTIONER CLEAVE!", windup: 0.38 }; own.windup = 0.38; own.attackCd = 1.45; }
      return;
    }
    if (pr.flailOwner && pr.life <= 0.75) { const own = pr.flailOwner; if (!own || own.hp <= 0) { pr.life = 0; return; } const ra = Math.atan2(own.y - pr.y, own.x - pr.x); pr.vx = Math.cos(ra) * 960; pr.vy = Math.sin(ra) * 960; if (Math.hypot(own.x - pr.x, own.y - pr.y) <= own.r + 20) { pr.life = 0; return; } }
    if (pr.veinHoming && pr.life <= 0.03) { state.effects.push({ type: "water_ripple", x: pr.x, y: pr.y, r: 22, color: "#ef4444", life: 0.2, maxLife: 0.2 }); pr.life = 0; return; } if (pr.veinHoming && state.player && pr.life > 0.35) { if (pr.arcTimer > 0) { pr.arcTimer -= dt; const curA = Math.atan2(pr.vy, pr.vx) + pr.turnDir * 6.8 * dt; pr.vx = Math.cos(curA) * 430; pr.vy = Math.sin(curA) * 430; } else { const wantA = Math.atan2(state.player.y - pr.y, state.player.x - pr.x); const curA = Math.atan2(pr.vy, pr.vx); const diff = Math.atan2(Math.sin(wantA - curA), Math.cos(wantA - curA)); const nextA = curA + Math.max(-4.8 * dt, Math.min(4.8 * dt, diff)); pr.vx = Math.cos(nextA) * 495; pr.vy = Math.sin(nextA) * 495; } }
    if (pr.shape === "sandstorm_swirl" && pr.streamAngle !== undefined) { pr.helixAge = (pr.helixAge || 0) + dt; const perp = pr.streamAngle + Math.PI / 2; const weave = Math.cos(pr.helixAge * 18) * 340 * (pr.spinDir || 1); pr.vx = Math.cos(pr.streamAngle) * 960 + Math.cos(perp) * weave; pr.vy = Math.sin(pr.streamAngle) * 960 + Math.sin(perp) * weave; }
    if (pr.shape === "barnacle" && state.player) { const wantA = Math.atan2(state.player.y - pr.y, state.player.x - pr.x), curA = Math.atan2(pr.vy, pr.vx), diff = Math.atan2(Math.sin(wantA - curA), Math.cos(wantA - curA)), nextA = curA + Math.max(-2.1 * dt, Math.min(2.1 * dt, diff)); pr.vx = Math.cos(nextA) * 496; pr.vy = Math.sin(nextA) * 496; } if (pr.shape === "bio_piranha") { pr.zigTimer = (pr.zigTimer || 0) - dt; if (pr.zigTimer <= 0) { pr.zigTimer = 0.22; pr.zigDir = -(pr.zigDir || 1); } const za = (pr.baseAng || 0) + (pr.zigDir || 1) * 0.96; pr.vx = Math.cos(za) * 530; pr.vy = Math.sin(za) * 530; } if (pr.shape === "bio_rat" && pr.life > 0.25) { pr.ratAge = (pr.ratAge || 0) + dt; let tx = null, ty = null; if (pr.fromPlayer) { let bestD = 540; state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp > 0 && (!pr.hitIds || !pr.hitIds.includes(en))) { const d = Math.hypot(en.x - pr.x, en.y - pr.y); if (d < bestD) { bestD = d; tx = en.x; ty = en.y; } } }); } else if (state.player && state.player.cbTimer > 0) { state.player.cbTimer -= dt; state.player.x = Math.max(36, Math.min(canvas.width - 36, state.player.x + state.player.cbVx * dt)); state.player.y = Math.max(108, Math.min(canvas.height - 102, state.player.y + state.player.cbVy * dt)); } if (state.player) { tx = state.player.x; ty = state.player.y; } if (tx !== null) { const wantA = Math.atan2(ty - pr.y, tx - pr.x); const curA = Math.atan2(pr.vy, pr.vx); const diff = Math.atan2(Math.sin(wantA - curA), Math.cos(wantA - curA)); const nextA = curA + Math.max(-6.0 * dt, Math.min(6.0 * dt, diff)); const chargeSpd = Math.min(700, 430 + pr.ratAge * 270); pr.vx = Math.cos(nextA) * chargeSpd; pr.vy = Math.sin(nextA) * chargeSpd; } } if (pr.karsHoming && state.player && pr.life > 0.45) { const wantA = Math.atan2(state.player.y - pr.y, state.player.x - pr.x); const curA = Math.atan2(pr.vy, pr.vx); const diff = Math.atan2(Math.sin(wantA - curA), Math.cos(wantA - curA)); const nextA = curA + Math.max(-3.6 * dt, Math.min(3.6 * dt, diff)); pr.vx = Math.cos(nextA) * 580; pr.vy = Math.sin(nextA) * 580; }
    if (pr.homing && pr.fromPlayer) {
      let target = null, bestD = 380;
      state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
        if (pr.hitIds && pr.hitIds.includes(en)) return;
        const d = Math.hypot(en.x - pr.x, en.y - pr.y);
        if (d < bestD) { bestD = d; target = en; }
      });
      if (target) {
        const hAng = Math.atan2(target.y - pr.y, target.x - pr.x);
        pr.vx += Math.cos(hAng) * 1900 * dt;
        pr.vy += Math.sin(hAng) * 1900 * dt;
      }
    }

    if (pr.boomerang && pr.life < 0.85) {
      const backAng = Math.atan2(p.y - pr.y, p.x - pr.x);
      pr.vx += Math.cos(backAng) * 1450 * dt;
      pr.vy += Math.sin(backAng) * 1450 * dt;
    }

    if (pr.suspendedInBossTs && state.bossTimeStopTimer > 0) return; let prevX = pr.x, prevY = pr.y; if (!pr._spawnChecked) { pr._spawnChecked = true; if (pr.fromPlayer && p) { prevX = p.x; prevY = p.y; } else { const spd = Math.hypot(pr.vx, pr.vy); if (spd > 1) { prevX = pr.x - (pr.vx / spd) * 44; prevY = pr.y - (pr.vy / spd) * 44; } } } if (pr.trackChain && state.player && !pr.retracting) { const ta = Math.atan2(state.player.y - pr.y, state.player.x - pr.x), ca = Math.atan2(pr.vy, pr.vx), spd = Math.hypot(pr.vx, pr.vy), df = Math.atan2(Math.sin(ta - ca), Math.cos(ta - ca)), na = ca + Math.max(-2.35 * dt, Math.min(2.35 * dt, df)); pr.vx = Math.cos(na) * spd; pr.vy = Math.sin(na) * spd; } const _pDt = pr.fromPlayer ? (dt * getPlayerAtkSpd()) : dt; pr.x += pr.vx * _pDt; pr.y += pr.vy * _pDt; if (pr.shape === "kira_stray_bubble") { if (state.player) { const _ba = Math.atan2(state.player.y - pr.y, state.player.x - pr.x); pr.vx += Math.cos(_ba) * 420 * dt; pr.vy += Math.sin(_ba) * 420 * dt; } if ((pr.life <= 0.04 || (state.player && Math.hypot(state.player.x - pr.x, state.player.y - pr.y) <= (pr.r || 16) + (state.player.r || 16))) && !pr._det) { pr._det = true; pr.life = 0; if (typeof window.spawnKiraBossExplosion === "function") window.spawnKiraBossExplosion(pr.x, pr.y, pr.blastRad || 124, "#6ee7b7"); if (state.player && Math.hypot(state.player.x - pr.x, state.player.y - pr.y) <= (pr.blastRad || 108) + (state.player.r || 16)) { if (typeof hurtPlayer === "function") hurtPlayer(pr.dmg || 48); const _ka = Math.atan2(state.player.y - pr.y, state.player.x - pr.x); state.player.kbVx = Math.cos(_ka) * 780; state.player.kbVy = Math.sin(_ka) * 780; } } } pr.life -= dt; if (pr.spawnBoilPool && pr.life <= 0.02) { pr.spawnBoilPool = false; const px = pr.landX || pr.x, py = pr.landY || pr.y; state.effects.push({ type: "toxic_pool", isBoilingBlood: true, x: px, y: py, r: 78, dmg: Math.round(pr.dmg * 0.96), tick: 0, life: 5.0, maxLife: 5.0 }); }

    // Josuke's Restoration Wall blocks enemy projectiles!
    if (!pr.fromPlayer && state.wallObj && Math.hypot(pr.x - state.wallObj.x, pr.y - state.wallObj.y) <= 44 + pr.r) {
      pr.life = 0;
      addFloater(state.wallObj.x, state.wallObj.y - 16, "BLOCKED!", "#f472b6");
      return;
    }

    if (pr.fromPlayer) {
   state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
     const _dx = pr.x - prevX, _dy = pr.y - prevY, _l2 = _dx * _dx + _dy * _dy, _t = _l2 > 0.0001 ? Math.max(0, Math.min(1, ((en.x - prevX) * _dx + (en.y - prevY) * _dy) / _l2)) : 1, _nx = prevX + _dx * _t, _ny = prevY + _dy * _t; if (pr.life > 0 && Math.hypot(en.x - _nx, en.y - _ny) <= en.r + pr.r) {
       if (pr.hitIds && pr.hitIds.includes(en)) return;
       if (pr.hitIds) pr.hitIds.push(en);
       damageEnemy(en, pr.dmg, pr.crit, 120, Math.atan2(pr.vy, pr.vx)); if (pr.hamonInfused) { en.burnTimer = Math.max(en.burnTimer || 0, 2.8); en.burnDmg = Math.max(en.burnDmg || 0, Math.round(pr.dmg * 0.40 * (state.stats.burnMult || 1))); } if (pr.solarExplode) { state.effects.push({ type: "ring", x: pr.x, y: pr.y, r: 78, color: "#fb923c", life: 0.30, maxLife: 0.30 }); state.enemies.forEach(e2 => { if (e2 !== en && e2.hp > 0 && Math.hypot(e2.x - pr.x, e2.y - pr.y) <= 78 + e2.r) { damageEnemy(e2, Math.round(pr.dmg * 0.55), pr.crit, 180, Math.atan2(e2.y - pr.y, e2.x - pr.x)); e2.burnTimer = Math.max(e2.burnTimer || 0, 2.8); e2.burnDmg = Math.max(e2.burnDmg || 0, Math.round(pr.dmg * 0.35 * (state.stats.burnMult || 1))); } }); }
       if (pr.pierce && pr.pierce > 0) { pr.pierce--; }
       else if (!pr.boomerang) { pr.life = 0; }
     }
   });
  } else if (pr.life > 0 && !pr.reelingPlayer) { const _pdx = pr.x - prevX, _pdy = pr.y - prevY, _pl2 = _pdx * _pdx + _pdy * _pdy, _pt = _pl2 > 0.0001 ? Math.max(0, Math.min(1, ((p.x - prevX) * _pdx + (p.y - prevY) * _pdy) / _pl2)) : 1, _pnx = prevX + _pdx * _pt, _pny = prevY + _pdy * _pt; if (Math.hypot(p.x - _pnx, p.y - _pny) <= p.r + pr.r) { hurtPlayer(pr.dmg, true); if (pr.hamonInfused) { p.burnTimer = Math.max(p.burnTimer || 0, 2.2); p.burnDmg = Math.max(p.burnDmg || 0, Math.round(pr.dmg * 0.25)); } if (pr.windKnockback) { const ka = pr.streamAngle || Math.atan2(pr.vy, pr.vx); p.x = Math.max(30, Math.min(canvas.width - 30, p.x + Math.cos(ka) * pr.windKnockback)); p.y = Math.max(100, Math.min(canvas.height - 95, p.y + Math.sin(ka) * pr.windKnockback)); } if (pr.pullPlayer && pr.owner && pr.owner.hp > 0) { pr.reelingPlayer = true; pr.life = 0.96; addFloater(p.x, p.y - 26, "CHAINED!", "#94a3b8"); } else { pr.life = 0; } } }

  });
  state.projectiles.forEach(pr => updateIronChainReturn(pr)); state.projectiles.forEach(pr => { if (pr.spawnBoilPool && (pr.life <= 0 || pr.x <= 0 || pr.x >= canvas.width || pr.y <= 0 || pr.y >= canvas.height)) { pr.spawnBoilPool = false; state.effects.push({ type: "toxic_pool", isBoilingBlood: true, x: Math.max(50, Math.min(canvas.width - 50, pr.x)), y: Math.max(120, Math.min(canvas.height - 110, pr.y)), r: 78, dmg: Math.round(pr.dmg * 0.96), tick: 0, life: 5.0, maxLife: 5.0 }); } }); state.projectiles = state.projectiles.filter(pr => pr.life > 0 && pr.x > 0 && pr.x < canvas.width && pr.y > 0 && pr.y < canvas.height); if (typeof updateProps === "function") updateProps(dt); updateBrufordHairSnare(dt); resolveNpcSeparation(); updateTrafficHazards(dt);

  state.effects.forEach(ef => { if (ef.type === "horus_pincer") { ef.life -= 0.016; drawHorusPincerIcicles(ctx, ef, Math.max(0, ef.life / (ef.maxLife || 1))); return; }

    ef.life -= dt;

if (ef.type === "wof_gas_trail") drawWofGasTrail(ctx, ef); if (ef.type === "dash_ghost") { drawDashGhost(ctx, ef); } if (ef.type === "wof_gas_trail") tickWofGasTrail(ef, dt); if (ef.type === "dbm_whirlpool") { if (state.player && state.player.cbTimer > 0) { state.player.cbTimer -= dt; state.player.x = Math.max(36, Math.min(canvas.width - 36, state.player.x + state.player.cbVx * dt)); state.player.y = Math.max(108, Math.min(canvas.height - 102, state.player.y + state.player.cbVy * dt)); } (state.frozenRoadZones || []).forEach((fz, idx) => { fz.life -= 0.016; if (fz.life <= 0) { state.frozenRoadZones.splice(idx, 1); return; } const a = Math.min(1, fz.life); ctx.save(); ctx.globalAlpha = a * 0.85; drawRidgedGlacierRoad(ctx, fz); ctx.restore(); }); drawTrafficHazards(ctx); (state.enemies || []).forEach(e => { if (e && e.weapon === "cream") drawVanillaIceSpeechBubble(ctx, e); if (e && e.weapon === "horus") { drawHorusStreetBeam(ctx, e); drawHorusFrostBreathCone(ctx, e); } }); if (state.player && state.player.brufordSnaredBy) drawPlayerHairSnareWrap(ctx, state.player); if (state.player) { const dx = ef.x - state.player.x, dy = ef.y - state.player.y, d = Math.hypot(dx, dy); if (d < ef.r + 96 && d > 4) { const pull = d < ef.r ? 310 : 195, a = Math.atan2(dy, dx), tang = a + 1.35; state.player.x += (Math.cos(a) * pull + Math.cos(tang) * (d < ef.r ? 185 : 40)) * dt; state.player.y += (Math.sin(a) * pull + Math.sin(tang) * (d < ef.r ? 185 : 40)) * dt; } ef.tick = (ef.tick || 0) - dt; if (d < ef.r && ef.tick <= 0) { ef.tick = 0.45; hurtPlayer(ef.dmg); } } state.projectiles.forEach(pr => { if (pr.shape === "barnacle" && pr.life > 0) { const pd = Math.hypot(pr.x - ef.x, pr.y - ef.y); if (pd < ef.r + 12) { const oa = Math.atan2(pr.y - ef.y, pr.x - ef.x) + 2.6 * dt, orad = Math.max(12, Math.min(ef.r - 8, pd) - 42 * dt); pr.x = ef.x + Math.cos(oa) * orad; pr.y = ef.y + Math.sin(oa) * orad; pr.vx = -Math.sin(oa) * 420; pr.vy = Math.cos(oa) * 420; pr.life = Math.max(pr.life, 0.35); } } }); } if (typeof tickAngeloVFX === "function") tickAngeloVFX(ef, typeof dt !== "undefined" ? dt : 0.016); if (ef.type === "toxic_pool") { ef.tick = (ef.tick || 0) - dt; if (ef.tick <= 0) { ef.tick = 0.45; if (state.player && Math.hypot(state.player.x - ef.x, state.player.y - ef.y) <= ef.r + state.player.r * 0.7) hurtPlayer(ef.dmg); } }
    if (ef.type === "roller_warn" && ef.life <= 0 && !ef.detonated) {
      ef.detonated = true;
      state.shake = 18;
      HFTFAudio.playSFX("ult_drop");

      state.effects.push({ type: "roller_slam", x: ef.x, y: ef.y, r: ef.r, color: "#facc15", life: 0.75, maxLife: 0.75 });
      state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: ef.r * 1.25, color: "#ef4444", life: 0.5, maxLife: 0.5 });
      if (state.player && Math.hypot(state.player.x - ef.x, state.player.y - ef.y) <= ef.r + state.player.r) {
        hurtPlayer(ef.dmg);
      }
    }

if (ef.type === "wof_gas_trail") drawWofGasTrail(ctx, ef); if (ef.type === "dash_ghost") { drawDashGhost(ctx, ef); } if (ef.type === "wof_gas_trail") tickWofGasTrail(ef, dt); if (ef.type === "dbm_whirlpool") { if (state.player && state.player.cbTimer > 0) { state.player.cbTimer -= dt; state.player.x = Math.max(36, Math.min(canvas.width - 36, state.player.x + state.player.cbVx * dt)); state.player.y = Math.max(108, Math.min(canvas.height - 102, state.player.y + state.player.cbVy * dt)); } (state.frozenRoadZones || []).forEach((fz, idx) => { fz.life -= 0.016; if (fz.life <= 0) { state.frozenRoadZones.splice(idx, 1); return; } const a = Math.min(1, fz.life); ctx.save(); ctx.globalAlpha = a * 0.85; drawRidgedGlacierRoad(ctx, fz); ctx.restore(); }); drawTrafficHazards(ctx); (state.enemies || []).forEach(e => { if (e && e.weapon === "cream") drawVanillaIceSpeechBubble(ctx, e); if (e && e.weapon === "horus") { drawHorusStreetBeam(ctx, e); drawHorusFrostBreathCone(ctx, e); } }); if (state.player && state.player.brufordSnaredBy) drawPlayerHairSnareWrap(ctx, state.player); if (state.player) { const dx = ef.x - state.player.x, dy = ef.y - state.player.y, d = Math.hypot(dx, dy); if (d < ef.r + 96 && d > 4) { const pull = d < ef.r ? 310 : 195, a = Math.atan2(dy, dx), tang = a + 1.35; state.player.x += (Math.cos(a) * pull + Math.cos(tang) * (d < ef.r ? 185 : 40)) * dt; state.player.y += (Math.sin(a) * pull + Math.sin(tang) * (d < ef.r ? 185 : 40)) * dt; } ef.tick = (ef.tick || 0) - dt; if (d < ef.r && ef.tick <= 0) { ef.tick = 0.45; hurtPlayer(ef.dmg); } } state.projectiles.forEach(pr => { if (pr.shape === "barnacle" && pr.life > 0) { const pd = Math.hypot(pr.x - ef.x, pr.y - ef.y); if (pd < ef.r + 12) { const oa = Math.atan2(pr.y - ef.y, pr.x - ef.x) + 2.6 * dt, orad = Math.max(12, Math.min(ef.r - 8, pd) - 42 * dt); pr.x = ef.x + Math.cos(oa) * orad; pr.y = ef.y + Math.sin(oa) * orad; pr.vx = -Math.sin(oa) * 420; pr.vy = Math.cos(oa) * 420; pr.life = Math.max(pr.life, 0.35); } } }); } if (typeof tickAngeloVFX === "function") tickAngeloVFX(ef, typeof dt !== "undefined" ? dt : 0.016); if (ef.type === "toxic_pool") { ef.tick = (ef.tick || 0) - dt; if (ef.tick <= 0) { ef.tick = 0.45; if (state.player && Math.hypot(state.player.x - ef.x, state.player.y - ef.y) <= ef.r + state.player.r * 0.7) hurtPlayer(ef.dmg); } }
    if (ef.type === "roller_warn" && ef.life <= 0 && !ef.detonated) { ef.detonated = true; state.shake = 18; HFTFAudio.playSFX("ult_drop"); state.effects.push({ type: "roller_slam", x: ef.x, y: ef.y, r: ef.r, color: "#facc15", life: 0.85, maxLife: 0.85 }); state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: ef.r * 1.25, color: "#ef4444", life: 0.5, maxLife: 0.5 }); if (state.player && Math.hypot(state.player.x - ef.x, state.player.y - ef.y) <= ef.r + state.player.r) hurtPlayer(ef.dmg); } if (ef.type === "meteor_warn" && ef.life <= 0 && !ef.detonated) {
      ef.detonated = true;
      state.shake = 12;
      HFTFAudio.playSFX("ult_drop");
      state.effects.push({ type: "water_ripple", x: ef.x, y: ef.y, r: ef.r, color: "#38bdf8", life: 0.45, maxLife: 0.45 });
      if (state.player && Math.hypot(state.player.x - ef.x, state.player.y - ef.y) <= ef.r + state.player.r) {
        hurtPlayer(ef.dmg);
      }
      for (let k = 0; k < 6; k++) {
        const sa = (k / 6) * Math.PI * 2;
        state.projectiles.push({ fromPlayer: false, shape: "knife", x: ef.x, y: ef.y, vx: Math.cos(sa) * 380, vy: Math.sin(sa) * 380, r: 7, dmg: Math.round(ef.dmg * 0.5), color: "#7dd3fc", life: 1.4 });
      }
    }
  });
  state.effects = state.effects.filter(ef => ef.life > 0);
  if(typeof window.drawTopRequiemHalo==="function") window.drawTopRequiemHalo(ctx, state.player); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = "900 16px sans-serif"; ctx.textAlign = "center"; state.floaters.forEach(fl => { fl.y -= 35 * dt; fl.life -= dt; });
  state.floaters = state.floaters.filter(fl => fl.life > 0);

  state.projectiles.forEach(pr => updateIronChainReturn(pr)); state.projectiles.forEach(pr => { if (pr.spawnBoilPool && (pr.life <= 0 || pr.x <= 0 || pr.x >= canvas.width || pr.y <= 0 || pr.y >= canvas.height)) { pr.spawnBoilPool = false; state.effects.push({ type: "toxic_pool", isBoilingBlood: true, x: Math.max(50, Math.min(canvas.width - 50, pr.x)), y: Math.max(120, Math.min(canvas.height - 110, pr.y)), r: 78, dmg: Math.round(pr.dmg * 0.96), tick: 0, life: 5.0, maxLife: 5.0 }); } }); state.projectiles = state.projectiles.filter(pr => pr.life > 0 && pr.x > 0 && pr.x < canvas.width && pr.y > 0 && pr.y < canvas.height); if (typeof updateProps === "function") updateProps(dt); updateBrufordHairSnare(dt); resolveNpcSeparation(); updateTrafficHazards(dt);

  state.effects.forEach(ef => { if (ef.type === "horus_pincer") { ef.life -= 0.016; drawHorusPincerIcicles(ctx, ef, Math.max(0, ef.life / (ef.maxLife || 1))); return; }

    ef.life -= dt;

if (ef.type === "wof_gas_trail") drawWofGasTrail(ctx, ef); if (ef.type === "dash_ghost") { drawDashGhost(ctx, ef); } if (ef.type === "wof_gas_trail") tickWofGasTrail(ef, dt); if (ef.type === "dbm_whirlpool") { if (state.player && state.player.cbTimer > 0) { state.player.cbTimer -= dt; state.player.x = Math.max(36, Math.min(canvas.width - 36, state.player.x + state.player.cbVx * dt)); state.player.y = Math.max(108, Math.min(canvas.height - 102, state.player.y + state.player.cbVy * dt)); } (state.frozenRoadZones || []).forEach((fz, idx) => { fz.life -= 0.016; if (fz.life <= 0) { state.frozenRoadZones.splice(idx, 1); return; } const a = Math.min(1, fz.life); ctx.save(); ctx.globalAlpha = a * 0.85; drawRidgedGlacierRoad(ctx, fz); ctx.restore(); }); drawTrafficHazards(ctx); (state.enemies || []).forEach(e => { if (e && e.weapon === "cream") drawVanillaIceSpeechBubble(ctx, e); if (e && e.weapon === "horus") { drawHorusStreetBeam(ctx, e); drawHorusFrostBreathCone(ctx, e); } }); if (state.player && state.player.brufordSnaredBy) drawPlayerHairSnareWrap(ctx, state.player); if (state.player) { const dx = ef.x - state.player.x, dy = ef.y - state.player.y, d = Math.hypot(dx, dy); if (d < ef.r + 96 && d > 4) { const pull = d < ef.r ? 310 : 195, a = Math.atan2(dy, dx), tang = a + 1.35; state.player.x += (Math.cos(a) * pull + Math.cos(tang) * (d < ef.r ? 185 : 40)) * dt; state.player.y += (Math.sin(a) * pull + Math.sin(tang) * (d < ef.r ? 185 : 40)) * dt; } ef.tick = (ef.tick || 0) - dt; if (d < ef.r && ef.tick <= 0) { ef.tick = 0.45; hurtPlayer(ef.dmg); } } state.projectiles.forEach(pr => { if (pr.shape === "barnacle" && pr.life > 0) { const pd = Math.hypot(pr.x - ef.x, pr.y - ef.y); if (pd < ef.r + 12) { const oa = Math.atan2(pr.y - ef.y, pr.x - ef.x) + 2.6 * dt, orad = Math.max(12, Math.min(ef.r - 8, pd) - 42 * dt); pr.x = ef.x + Math.cos(oa) * orad; pr.y = ef.y + Math.sin(oa) * orad; pr.vx = -Math.sin(oa) * 420; pr.vy = Math.cos(oa) * 420; pr.life = Math.max(pr.life, 0.35); } } }); } if (typeof tickAngeloVFX === "function") tickAngeloVFX(ef, typeof dt !== "undefined" ? dt : 0.016); if (ef.type === "toxic_pool") { ef.tick = (ef.tick || 0) - dt; if (ef.tick <= 0) { ef.tick = 0.45; if (state.player && Math.hypot(state.player.x - ef.x, state.player.y - ef.y) <= ef.r + state.player.r * 0.7) hurtPlayer(ef.dmg); } }
    if (ef.type === "roller_warn" && ef.life <= 0 && !ef.detonated) {
      ef.detonated = true;
      state.shake = 18;
      HFTFAudio.playSFX("ult_drop");

      state.effects.push({ type: "roller_slam", x: ef.x, y: ef.y, r: ef.r, color: "#facc15", life: 0.75, maxLife: 0.75 });
      state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: ef.r * 1.25, color: "#ef4444", life: 0.5, maxLife: 0.5 });
      if (state.player && Math.hypot(state.player.x - ef.x, state.player.y - ef.y) <= ef.r + state.player.r) {
        hurtPlayer(ef.dmg);
      }
    }

if (ef.type === "wof_gas_trail") drawWofGasTrail(ctx, ef); if (ef.type === "dash_ghost") { drawDashGhost(ctx, ef); } if (ef.type === "wof_gas_trail") tickWofGasTrail(ef, dt); if (ef.type === "dbm_whirlpool") { if (state.player && state.player.cbTimer > 0) { state.player.cbTimer -= dt; state.player.x = Math.max(36, Math.min(canvas.width - 36, state.player.x + state.player.cbVx * dt)); state.player.y = Math.max(108, Math.min(canvas.height - 102, state.player.y + state.player.cbVy * dt)); } (state.frozenRoadZones || []).forEach((fz, idx) => { fz.life -= 0.016; if (fz.life <= 0) { state.frozenRoadZones.splice(idx, 1); return; } const a = Math.min(1, fz.life); ctx.save(); ctx.globalAlpha = a * 0.85; drawRidgedGlacierRoad(ctx, fz); ctx.restore(); }); drawTrafficHazards(ctx); (state.enemies || []).forEach(e => { if (e && e.weapon === "cream") drawVanillaIceSpeechBubble(ctx, e); if (e && e.weapon === "horus") { drawHorusStreetBeam(ctx, e); drawHorusFrostBreathCone(ctx, e); } }); if (state.player && state.player.brufordSnaredBy) drawPlayerHairSnareWrap(ctx, state.player); if (state.player) { const dx = ef.x - state.player.x, dy = ef.y - state.player.y, d = Math.hypot(dx, dy); if (d < ef.r + 96 && d > 4) { const pull = d < ef.r ? 310 : 195, a = Math.atan2(dy, dx), tang = a + 1.35; state.player.x += (Math.cos(a) * pull + Math.cos(tang) * (d < ef.r ? 185 : 40)) * dt; state.player.y += (Math.sin(a) * pull + Math.sin(tang) * (d < ef.r ? 185 : 40)) * dt; } ef.tick = (ef.tick || 0) - dt; if (d < ef.r && ef.tick <= 0) { ef.tick = 0.45; hurtPlayer(ef.dmg); } } state.projectiles.forEach(pr => { if (pr.shape === "barnacle" && pr.life > 0) { const pd = Math.hypot(pr.x - ef.x, pr.y - ef.y); if (pd < ef.r + 12) { const oa = Math.atan2(pr.y - ef.y, pr.x - ef.x) + 2.6 * dt, orad = Math.max(12, Math.min(ef.r - 8, pd) - 42 * dt); pr.x = ef.x + Math.cos(oa) * orad; pr.y = ef.y + Math.sin(oa) * orad; pr.vx = -Math.sin(oa) * 420; pr.vy = Math.cos(oa) * 420; pr.life = Math.max(pr.life, 0.35); } } }); } if (typeof tickAngeloVFX === "function") tickAngeloVFX(ef, typeof dt !== "undefined" ? dt : 0.016); if (ef.type === "toxic_pool") { ef.tick = (ef.tick || 0) - dt; if (ef.tick <= 0) { ef.tick = 0.45; if (state.player && Math.hypot(state.player.x - ef.x, state.player.y - ef.y) <= ef.r + state.player.r * 0.7) hurtPlayer(ef.dmg); } }
    if (ef.type === "roller_warn" && ef.life <= 0 && !ef.detonated) { ef.detonated = true; state.shake = 18; HFTFAudio.playSFX("ult_drop"); state.effects.push({ type: "roller_slam", x: ef.x, y: ef.y, r: ef.r, color: "#facc15", life: 0.85, maxLife: 0.85 }); state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: ef.r * 1.25, color: "#ef4444", life: 0.5, maxLife: 0.5 }); if (state.player && Math.hypot(state.player.x - ef.x, state.player.y - ef.y) <= ef.r + state.player.r) hurtPlayer(ef.dmg); } if (ef.type === "meteor_warn" && ef.life <= 0 && !ef.detonated) {
      ef.detonated = true;
      state.shake = 12;
      HFTFAudio.playSFX("ult_drop");
      state.effects.push({ type: "water_ripple", x: ef.x, y: ef.y, r: ef.r, color: "#38bdf8", life: 0.45, maxLife: 0.45 });
      if (state.player && Math.hypot(state.player.x - ef.x, state.player.y - ef.y) <= ef.r + state.player.r) {
        hurtPlayer(ef.dmg);
      }
      for (let k = 0; k < 6; k++) {
        const sa = (k / 6) * Math.PI * 2;
        state.projectiles.push({ fromPlayer: false, shape: "knife", x: ef.x, y: ef.y, vx: Math.cos(sa) * 380, vy: Math.sin(sa) * 380, r: 7, dmg: Math.round(ef.dmg * 0.5), color: "#7dd3fc", life: 1.4 });
      }
    }
  });
  state.effects = state.effects.filter(ef => ef.life > 0);
  if(typeof window.drawTopRequiemHalo==="function") window.drawTopRequiemHalo(ctx, state.player); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = "900 16px sans-serif"; ctx.textAlign = "center"; state.floaters.forEach(fl => { fl.y -= 35 * dt; fl.life -= dt; });
  state.floaters = state.floaters.filter(fl => fl.life > 0);

  if (state.waveSpawnedFoes >= state.waveTotalFoes && state.enemies.length === 0) {
    if (typeof JoJoEvolutions !== "undefined" && selectedChar && selectedChar.id === "jotaro" && !JoJoEvolutions.isEvolved("jotaro") && selectedArc && (selectedArc.id === 3 || selectedArc.id === "all" || selectedArc.id === "saga") && (state.wave >= 20 || (state.isBossArena && state.bossArenaWeapon === "theworld"))) { JoJoEvolutions.addProgress("jotaro", 1); }
    if (state.isBossArena) { endGame(true); return; }
    if (state.wave >= state.maxWaves) { endGame(true); return; }
    if (!state.shopTransitionTimer || state.shopTransitionTimer <= 0) {
      state.shopTransitionTimer = 1.6;
      HFTFAudio.playSFX("buy");
      addFloater(canvas.width / 2, canvas.height / 2 - 40, "WAVE " + state.wave + " CLEARED!", "#facc15");
    } else {
      state.shopTransitionTimer -= dt;
      if (state.shopTransitionTimer <= 0) {
        state.shopTransitionTimer = 0;
        openShop();
      }
    }
  }

  updateHUD();
}
function getBossMoveset(en) {
  const w = en.weapon;
  if (w === "white_album" && typeof getGhiaccioMoves === "function") return getGhiaccioMoves(en); if (w === "metallica" && typeof getRisottoMoves === "function") return getRisottoMoves(en); if (w === "king_crimson" && typeof getDiavoloMoves === "function") return getDiavoloMoves(en); if ((w === "pesci_beach_boy" || w === "prosciutto_grateful_dead") && typeof getPesciDuoMoves === "function") return getPesciDuoMoves(en); if (w === "black_sabbath" && typeof getBlackSabbathMoves === "function") return getBlackSabbathMoves(en); if (w === "aqua_necklace" && typeof getAngeloMoves === "function") return getAngeloMoves(en); if (w === "badcompany" && typeof getKeichoMoves === "function") return getKeichoMoves(en); if (w === "rhcp" && typeof getAkiraMoves === "function") return getAkiraMoves(en); if (w === "heavensdoor" && typeof getRohanMoves === "function") return getRohanMoves(en); if (w === "killerqueen_boss" && typeof getKiraBossMoves === "function") return getKiraBossMoves(en); if (w === "wind" && typeof getWamuuMoves === "function") return getWamuuMoves(en); if (w === "wind") { return [{ id: "wamuu_sandstorm", label: "DIVINE SANDSTORM!", windup: 0.72 }, { id: "wamuu_wind_dash", label: "WIND JET PROPULSION DASH!", windup: 0.96 }, { id: "wamuu_gale_dash", label: "WARRIOR'S GALE CYCLONE!", windup: 0.58 }]; }
  if (w === "flame" && typeof getEsidisiMoves === "function") return getEsidisiMoves(en); if (w === "flame") { return [{ id: "esidisi_homing_needles", label: "ERRATIC BLAZE: HOMING VEIN NEEDLES!", windup: 0.58 }, { id: "esidisi_spin_blood", label: "500°C BOILING BLOOD CYCLONE!", windup: 0.55 }, { id: "esidisi_leap_grab", label: "FLAME-MODE LEAP GRAB: VEIN STAB!", windup: 0.96 }]; }
  if (w === "straizo" && typeof getStraizoMoves === "function") return getStraizoMoves(en); if (w === "blades" && typeof getSantanaMoves === "function") return getSantanaMoves(en); if (w === "blades") { return [{ id: "santana_saw_rush", label: "RIB-BLADE SAW RUSH!", windup: 0.55 }, { id: "santana_bone_bullets", label: "HIGH-VELOCITY BONE BULLETS!", windup: 0.50 }, { id: "santana_contort_ambush", label: "CONTORTION AMBUSH SLASH!", windup: 0.58 }]; }
  if (w === "claws") { return [{ id: "wang_vials", label: "CORROSIVE ALCHEMY VIALS!", windup: 0.96 }, { id: "wang_vials", label: "CORROSIVE ALCHEMY VIALS!", windup: 0.96 }, { id: "wang_summon", label: "UNDEAD SERVANT RISE!", windup: 0.96 }, { id: "wang_claw_retreat", label: "VENOMOUS CLAW LUNGE!", windup: 0.45 }]; }
  if (w === "hair") { return [{ id: "bruford_pursuit", label: "PLUCK: RELENTLESS PURSUIT!", windup: 0.70 }, { id: "bruford_pursuit", label: "PLUCK: RELENTLESS PURSUIT!", windup: 0.70 }, { id: "bruford_hair_snare", label: "DANSE MACABRE: HAIR SNARE!", windup: 0.52 }, { id: "bruford_cyclone", label: "DANSE MACABRE: BLADE CYCLONE!", windup: 0.58 }]; }
  if (w === "greatsword") { return [{ id: "tarkus_lunge", label: "EXECUTIONER LUNGE CLEAVE!", windup: 0.80 }, { id: "tarkus_flail", label: "HELL HEAVEN SPIKED FLAIL!", windup: 0.55 }, { id: "tarkus_flail", label: "HELL HEAVEN SPIKED FLAIL!", windup: 0.55 }, { id: "tarkus_cleave", label: "TITANIC EXECUTIONER CLEAVE!", windup: 0.70 }]; }
    if (w === "vampire") {
    if (en.phase === 2) {
      return [
        { id: "dio1_blood_grab", label: "BLOOD-DRAIN GRAB LUNGE!", windup: 0.50 },
        { id: "dio1_blood_grab", label: "BLOOD-DRAIN GRAB LUNGE!", windup: 0.50 },
        { id: "dio1_ripper_rush", label: "VAMPIRIC RIPPER RUSH!", windup: 0.45 },
        { id: "dio1_freeze_cone", label: "VAPORIZING FREEZE!", windup: 0.50 },
        { id: "dio1_summon_knights", label: "CHARISMA OF EVIL: UNDEAD RISE!", windup: 0.96 }];
  
    }
    return [
      { id: "dio1_stingy_eyes", label: "SPACE RIPPER STINGY EYES!", windup: 0.96 },
      { id: "dio1_freeze_cone", label: "VAPORIZING FREEZE!", windup: 0.55 },
      { id: "dio1_ripper_rush", label: "VAMPIRIC RIPPER RUSH!", windup: 0.48 }];

  }

  if (w === "theworld" && typeof getBossDioMoves === "function") return getBossDioMoves(en); if (w === "theworld") {
    const pool = [{ id: "stingy_eyes", label: "SPACE RIPPER STINGY EYES!", windup: 0.96 }, { id: "stand_rush", label: "MUDA MUDA DASH RUSH!", windup: 0.45 }];
    if (Math.random() < 0.45) pool.push({ id: "boss_timestop", label: "THE WORLD: STOP TIME!", windup: 0.85 });
    if (en.phase === 2 && Math.random() < 0.55) pool.push({ id: "road_roller", label: "ROADA ROLLA DA!!", windup: 0.75 });
    return pool;


  }
  if (w === "car") {
    return [
      { id: "wof_ram", label: "WHEEL OF FORTUNE: SUPERSONIC MAP-CUT RAM!", windup: 1.25 }, { id: "wof_gas", label: "HIGH-PRESSURE GASOLINE!", windup: 0.46 }, { id: "wof_cliff", label: "CLIFFSIDE WALL-CLIMB SMASH!", windup: 0.58 }, { id: "wof_burnout", label: "SCORCHING DONUT BURNOUT!", windup: 0.96 }]; 
      
      

  }
  if (w === "bluemoon") { const mv = [{ id: "dbm_barnacles", label: "DARK BLUE MOON: RAZOR BARNACLES!", windup: 0.48 }, { id: "dbm_cyclone", label: "DARK BLUE MOON: SCALY CYCLONE!", windup: 1.15 }]; if (!(en && en.dbmDiveCd > 0)) mv.push({ id: "dbm_dive", label: "DEEP-SEA AMBUSH DIVE!", windup: 0.96 }); return mv; } if (w === "horus") {
    return [
      { id: "icicle_volley", label: "HORUS: ICICLE BARRAGE!", windup: 0.52 },
      { id: "horus_frost_cone", label: "HORUS: PERMAFROST CONE!", windup: 0.56 },
      { id: "horus_talon_pincer", label: "TALON PIN: CRYO PINCER!", windup: 0.96 }].concat((en && en.horusStreetFreezeCd > 0) ? [] : [{ id: "horus_car_freeze", label: "HORUS: GLACIER STREET FREEZE!", windup: 0.58 }])

  }
  if (w === "void" || w === "cream") {
    return [
      { id: "void_spiral_carve", label: "CREAM: PILLAR-SHATTER VOID SPIRAL!", windup: 0.52 },
      { id: "void_ricochet_blitz", label: "VOID ERASURE: RICOCHET BALL!", windup: 0.55 }, { id: "void_blind_ambush", label: "DARK SPACE: BLIND-SPOT AMBUSH!", windup: 0.55 },
      { id: "void_vampire_combo", label: "VAMPIRIC THROAT-GRAB & SUCKER PUNCH!", windup: 0.48 }];

  }
  if (false && w === "water") {
    return [
      { id: "geb_slash", label: "GEB: WATER BLADE LUNGE!", windup: 0.50 },
      { id: "radial_fan", label: "DESERT GEYSER VOLLEY!", windup: 0.55 },
      { id: "nova_blast", label: "HYDRO SURGE!", windup: 0.50 }];

  }
    if (w === "lightblade") { const pool = [{ id: "kars_light_dash", label: "BRILLIANT BONE BLADE: TRIPLE DASH!", windup: 0.55 }, { id: "kars_feather_volley", label: "WING-STORM RAZOR FEATHERS!", windup: 0.50 }, { id: "kars_bio_swarm", label: "HAMON BIO-SWARM: PIRANHAS & RATS!", windup: 0.55 }]; if (en.phase === 2) { pool.unshift({ id: "kars_sky_swoop", label: "APEX WINGED PREDATOR: SKY SWOOP!", windup: 0.96 }); pool.unshift({ id: "kars_sky_swoop", label: "APEX WINGED PREDATOR: SKY SWOOP!", windup: 0.96 }); } return pool; }







  return [
    { id: "heavy_lunge", label: "CRUSHING OVERHEAD LUNGE!", windup: 0.48 },
    { id: "radial_fan", label: "SIGNATURE BARRAGE VOLLEY!", windup: 0.55 },
    { id: "nova_blast", label: "SHOCKWAVE SLAM!", windup: 0.52 }
  ];
}

function executeBossMove(en, p) {
  const m = en.queuedMove;
  if (!m) return;
  const ang = en.angle;
  en.standExtend = 0.75;

  if (m.id === "stingy_eyes") {
    HFTFAudio.playSFX("beam");
    // Twin piercing Space Ripper Stingy Eyes beams
    state.shake = 8;
    for (let s = -1; s <= 1; s += 2) {
      const a = ang + s * 0.04;
      const ex = en.x + Math.cos(a) * 960, ey = en.y + Math.sin(a) * 960;
      state.effects.push({ type: "stingy_beam", x1: en.x, y1: en.y, x2: ex, y2: ey, color: "#ef4444", life: 0.38, maxLife: 0.38 });
      const t = Math.max(0, Math.min(1, ((p.x - en.x) * (ex - en.x) + (p.y - en.y) * (ey - en.y)) / 270400));
      if (Math.hypot(p.x - (en.x + t * (ex - en.x)), p.y - (en.y + t * (ey - en.y))) <= p.r + 14) hurtPlayer(Math.round(en.dmg * 1.1));
    }
  } else if (m.id === "ts_knives") {
    // DIO stops time briefly and surrounds the player with converging knives!
    state.shake = 10;
    state.effects.push({ type: "ring", x: p.x, y: p.y, r: 175, color: "#facc15", life: 0.96, maxLife: 0.96 });
    const count = en.phase === 2 ? 10 : 7;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const kx = p.x + Math.cos(a) * 196, ky = p.y + Math.sin(a) * 196;
      state.projectiles.push({ fromPlayer: false, shape: "knife", x: kx, y: ky, vx: -Math.cos(a) * 245, vy: -Math.sin(a) * 245, r: 7, dmg: Math.round(en.dmg * 0.7), color: "#f8fafc", life: 1.8 });
    }
  } else if (m.id === "tarkus_lunge") {
    HFTFAudio.playSFX("beam");
    state.shake = 10;
    en.standExtend = 0.48;
    en.superArmor = 0.75;
    en.activeMove = { kind: "tarkus_lunge", angle: ang, timer: 0.36, hit: false };
    state.effects.push({ type: "tarkus_slash", x: en.x + Math.cos(ang) * 55, y: en.y + Math.sin(ang) * 55, angle: ang, r: en.r + 115, life: 0.40, maxLife: 0.40 });
  } else if (m.id === "tarkus_flail") {
    HFTFAudio.playSFX("beam");
    state.projectiles.push({
      fromPlayer: false, shape: "iron_chain", pullPlayer: true, trackChain: true, flailOwner: en, owner: en,
      x: en.x + Math.cos(ang) * 38, y: en.y + Math.sin(ang) * 38,
      vx: Math.cos(ang) * 940, vy: Math.sin(ang) * 940,
      r: 14, dmg: Math.round(en.dmg * 0.75), color: "#94a3b8", life: 1.45
    });
  } else if (m.id === "tarkus_cleave") {
    state.shake = 9;
    en.standExtend = 0.48;
    state.effects.push({ type: "tarkus_slash", x: en.x, y: en.y, angle: ang, r: en.r + 105, life: 0.38, maxLife: 0.38 });
    if (Math.hypot(p.x - en.x, p.y - en.y) <= en.r + 105 + p.r && Math.abs(Math.atan2(Math.sin(ang - Math.atan2(p.y - en.y, p.x - en.x)), Math.cos(ang - Math.atan2(p.y - en.y, p.x - en.x)))) <= 1.35) {
      hurtPlayer(Math.round(en.dmg * 1.2));
    }
  } else if (m.id === "bruford_pursuit") {
    HFTFAudio.playSFX("beam");
    en.superArmor = 1.15;
    en.attackCd = Math.max(en.attackCd || 0, 2.85); en.activeMove = { kind: "bruford_pursuit", angle: ang, timer: 1.35, elapsed: 0, locked: false, swung: false };
  } else if (m.id === "bruford_hair_snare") { en.attackCd = Math.max(en.attackCd || 0, 2.75);
    HFTFAudio.playSFX("beam");
    const lashLen = 596;
    const ex = en.x + Math.cos(ang) * lashLen, ey = en.y + Math.sin(ang) * lashLen;
    state.effects.push({ type: "bruford_hair_lash", owner: en, x1: en.x, y1: en.y, x2: ex, y2: ey, life: 0.52, maxLife: 0.52 });
    const tProj = Math.max(0, Math.min(1, ((p.x - en.x) * (ex - en.x) + (p.y - en.y) * (ey - en.y)) / (lashLen * lashLen)));
    const cx = en.x + tProj * (ex - en.x), cy = en.y + tProj * (ey - en.y);
    if (Math.hypot(p.x - cx, p.y - cy) <= p.r + 24) {
      hurtPlayer(Math.round(en.dmg * 0.85));
      p.stun = Math.max(p.stun || 0, 0.75);
      p.brufordSnaredBy = en; p.snareX = p.x; p.snareY = p.y; p.snareHold = 2.0; p.snareSwing = 0; en.snareCastX = en.x; en.snareCastY = en.y; en.attackCd = 3.2; en.windup = 0; en.activeMove = null; p.snareHold = undefined; en.attackCd = 2.4; en.windup = 0; en.activeMove = null; p.snareX = p.x; p.snareY = p.y; p.snareHold = 0.55; p.snareSwing = 0; en.attackCd = 1.96; en.windup = 0; en.activeMove = null; addFloater(p.x, p.y - 26, "HAIR SNARED!", "#a855f7");
    }
  } else if (m.id === "bruford_cyclone") { en.attackCd = Math.max(en.attackCd || 0, 2.75);
    HFTFAudio.playSFX("beam");
    en.superArmor = 0.75;
    en.activeMove = { kind: "bruford_cyclone", angle: ang, timer: 0.96, tick: 0 }; } else if (m.id === "bruford_cleave" || en.weapon === "hair") { en.attackCd = Math.max(en.attackCd || 0, 2.55); en.standExtend = 0.44; en.maxStandExtend = 0.44; en._forceSwing = 0.44; HFTFAudio.playSFX("m1_heavy"); state.effects.push({ type: "pluck_slash", x: en.x, y: en.y, angle: ang, r: en.r + 78, life: 0.36, maxLife: 0.36 }); if (Math.hypot(p.x - en.x, p.y - en.y) <= en.r + 82 + p.r) hurtPlayer(Math.round(en.dmg * 1.05));
  } else if (m.id === "wang_vials") {
    HFTFAudio.playSFX("beam");
    for (let v = -1; v <= 1; v++) {
      const va = ang + v * 0.24;
      const throwDist = Math.min(340, Math.max(150, Math.hypot(p.x - en.x, p.y - en.y))) + v * 28;
      state.projectiles.push({
        fromPlayer: false, shape: "alchemy_vial", spawnToxicPool: true,
        x: en.x + Math.cos(va) * 32, y: en.y + Math.sin(va) * 32,
        vx: Math.cos(va) * (throwDist / 0.55), vy: Math.sin(va) * (throwDist / 0.55),
        r: 10, dmg: Math.round(en.dmg * 0.96), color: "#a3e965", life: 0.55
      });
    }
  } else if (m.id === "wang_summon") {
    HFTFAudio.playSFX("boss_warn");
    const activeZombies = state.enemies.filter(e => e.isWangMinion && e.hp > 0).length;
    const toSpawn = Math.max(0, Math.min(2, 6 - activeZombies));
    state.effects.push({ type: "water_ripple", x: en.x, y: en.y, r: 120, color: "#a855f7", life: 0.5, maxLife: 0.5 });
    for (let z = 0; z < toSpawn; z++) {
      const sa = ang + (z === 0 ? -0.95 : 0.95);
      const zx = Math.max(55, Math.min(canvas.width - 55, en.x + Math.cos(sa) * 80));
      const zy = Math.max(125, Math.min(canvas.height - 115, en.y + Math.sin(sa) * 80));
      const zHp = Math.max(180, Math.round(en.maxHp * 0.10));
      var _eDiff = (typeof getJojoDifficulty === "function") ? getJojoDifficulty() : { hp: 1, dmg: 1 }; var _eDiff = (typeof getJojoDifficulty === "function") ? getJojoDifficulty() : { hp: 1, dmg: 1 }; state.enemies.push({
        type: "grunt", faction: "p1_ghoul", isWangMinion: true, noStand: true, name: "Whan Chan Zombie",
        x: zx, y: zy, vx: 0, vy: 0, r: 18, hp: zHp, maxHp: zHp,
        dmg: Math.round(en.dmg * 0.45), speed: 225, color: "#4d7c0f",
        angle: ang, stun: 0, attackCd: 0.55, windup: 0, maxWindup: 0.4,
        superArmor: 0, hitFlash: 0, burnTimer: 0, burnDmg: 0
      });
    }
  } else if (m.id === "wang_claw_retreat") {
    HFTFAudio.playSFX("beam");
    en.standExtend = 0.55;
    en.superArmor = 0.45;
    en.activeMove = { kind: "wang_lunge", angle: ang, timer: 0.26, hit: false, chain: 1 }; state.effects.push({ type: "venom_slash", x: en.x, y: en.y, angle: ang, r: en.r + 96, life: 0.30, maxLife: 0.30 });
    state.effects.push({ type: "venom_slash", x: en.x + Math.cos(ang) * 45, y: en.y + Math.sin(ang) * 45, angle: ang, r: en.r + 80, life: 0.36, maxLife: 0.36 });
  } else if (m.id === "dio1_blood_grab") {
    HFTFAudio.playSFX("beam");
    en.superArmor = 1.05;
    en.activeMove = { kind: "dio1_blood_grab", angle: ang, timer: 0.95, grabbed: false };
  } else if (m.id === "dio1_stingy_eyes") {
    HFTFAudio.playSFX("beam");
    state.shake = 10;
    const beamOffsets = en.phase === 2 ? [-0.14, -0.045, 0.045, 0.14] : [-0.045, 0.045];
    beamOffsets.forEach(off => {
      const a = ang + off;
      const ex = en.x + Math.cos(a) * 960, ey = en.y + Math.sin(a) * 960;
      state.effects.push({ type: "stingy_beam", x1: en.x + Math.cos(a) * 18, y1: en.y + Math.sin(a) * 18, x2: ex, y2: ey, life: 0.34, maxLife: 0.34 });
      const tProj = Math.max(0, Math.min(1, ((p.x - en.x) * (ex - en.x) + (p.y - en.y) * (ey - en.y)) / 270400));
      const cx = en.x + tProj * (ex - en.x), cy = en.y + tProj * (ey - en.y);
      if (Math.hypot(p.x - cx, p.y - cy) <= p.r + 16) {
        hurtPlayer(Math.round(en.dmg * (en.phase === 2 ? 0.96 : 0.85)));
      }
    });
  } else if (m.id === "dio1_freeze_cone") {
    HFTFAudio.playSFX("beam");
    en.standExtend = 0.50;
    const coneR = 195;
    state.effects.push({ type: "ice_cone", x: en.x, y: en.y, angle: ang, r: coneR, color: "#38bdf8", life: 0.45, maxLife: 0.45 });
    const dx = p.x - en.x, dy = p.y - en.y;
    if (Math.hypot(dx, dy) <= coneR + p.r && Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - ang), Math.cos(Math.atan2(dy, dx) - ang))) <= 0.85) {
      hurtPlayer(Math.round(en.dmg * 0.95));
      p.stun = Math.max(p.stun || 0, 1.05);
      addFloater(p.x, p.y - 28, "FROZEN SOLID!", "#38bdf8");
    }
  } else if (m.id === "dio1_ripper_rush") {
    HFTFAudio.playSFX("beam");
    en.superArmor = 0.80;
    en.activeMove = { kind: "dio1_rush", angle: ang, timer: 0.72, tick: 0 };
  } else if (m.id === "dio1_summon_knights") {
    HFTFAudio.playSFX("boss_warn");
    const activeKnights = state.enemies.filter(e => e.isWangMinion && e.hp > 0).length;
    const toSpawn = Math.max(0, Math.min(2, 4 - activeKnights));
    state.effects.push({ type: "water_ripple", x: en.x, y: en.y, r: 130, color: "#dc2966", life: 0.5, maxLife: 0.5 });
    for (let z = 0; z < toSpawn; z++) {
      const sa = ang + (z === 0 ? -0.9 : 0.9);
      const zx = Math.max(55, Math.min(canvas.width - 55, en.x + Math.cos(sa) * 85));
      const zy = Math.max(125, Math.min(canvas.height - 115, en.y + Math.sin(sa) * 85));
      const kHp = Math.max(240, Math.round(en.maxHp * 0.09));
      var _eDiff = (typeof getJojoDifficulty === "function") ? getJojoDifficulty() : { hp: 1, dmg: 1 }; var _eDiff = (typeof getJojoDifficulty === "function") ? getJojoDifficulty() : { hp: 1, dmg: 1 }; state.enemies.push({
        type: "grunt", faction: "p1_ghoul", isWangMinion: true, noStand: true, name: "Undead Knight",
        x: zx, y: zy, vx: 0, vy: 0, r: 19, hp: kHp, maxHp: kHp,
        dmg: Math.round(en.dmg * 0.45), speed: 230, color: "#4c1d95",
        angle: ang, stun: 0, attackCd: 0.5, windup: 0, maxWindup: 0.4,
        superArmor: 0, hitFlash: 0, burnTimer: 0, burnDmg: 0
      });
    }
  } else if (m.id && m.id.startsWith("straizo_") && typeof execStraizoMove === "function") { execStraizoMove(en, m, ang); } else if (m.id && m.id.startsWith("santana_") && typeof execSantanaMove === "function") { execSantanaMove(en, m, ang); } else if (m.id === "santana_saw_rush") {
    HFTFAudio.playSFX("beam");
    en.superArmor = 0.70;
    en.standExtend = 0.96;
    en.activeMove = { kind: "santana_saw", angle: ang, timer: 0.96, tick: 0 };
  } else if (m.id && m.id.startsWith("santana_") && typeof execSantanaMove === "function") { execSantanaMove(en, m, ang); } else if (m.id === "santana_bone_bullets") {
    HFTFAudio.playSFX("beam");
    en.standExtend = 0.42;
    for (let b = 0; b < 4; b++) {
      const ba = ang + (b - 1.5) * 0.13;
      state.projectiles.push({
        fromPlayer: false, shape: "bone_bullet",
        x: en.x + Math.cos(ba) * 32, y: en.y + Math.sin(ba) * 32,
        vx: Math.cos(ba) * 960, vy: Math.sin(ba) * 960,
        r: 7, dmg: Math.round(en.dmg * 0.58), color: "#f8fafc", life: 1.5
      });
    }
  } else if (m.id === "santana_contort_ambush") {
    HFTFAudio.playSFX("boss_warn");
    en.invuln = 0.45;
    en.activeMove = { kind: "santana_ambush", angle: ang, timer: 0.42, slashed: false };
  } else if (m.id && m.id.startsWith("esidisi_") && typeof execEsidisiMove === "function") { execEsidisiMove(en, m, ang); } else if (m.id === "esidisi_homing_needles") { HFTFAudio.playSFX("beam"); en.standExtend = 0.55; state.shake = 8; [-1, 1].forEach(side => { [0, 1].forEach(idx => { const backAng = ang + side * (2.25 + idx * 0.35); state.projectiles.push({ fromPlayer: false, shape: "vein_needle_proj", veinHoming: true, arcTimer: 0.24, turnDir: -side, x: en.x + Math.cos(backAng) * 26, y: en.y + Math.sin(backAng) * 26, vx: Math.cos(backAng) * 390, vy: Math.sin(backAng) * 390, r: 8, dmg: Math.round(en.dmg * 0.96), color: "#ef4444", life: 1.5 }); }); }); const centerBack = ang + Math.PI; state.projectiles.push({ fromPlayer: false, shape: "vein_needle_proj", veinHoming: true, arcTimer: 0.26, turnDir: 1, x: en.x + Math.cos(centerBack) * 26, y: en.y + Math.sin(centerBack) * 26, vx: Math.cos(centerBack) * 390, vy: Math.sin(centerBack) * 390, r: 8, dmg: Math.round(en.dmg * 0.96), color: "#ef4444", life: 1.5 }); } else if (m.id === "esidisi_spin_blood") { HFTFAudio.playSFX("ult_drop"); en.superArmor = 1.25; en.standExtend = 1.25; en.activeMove = { kind: "esidisi_spin", angle: ang, timer: 1.25, tick: 0, spinAng: 0 }; } else if (m.id === "esidisi_leap_grab") { HFTFAudio.playSFX("boss_warn"); en.superArmor = 1.1; en.invuln = 0.96; en.leapTimer = 0.96; en.leapMax = 0.96; const tx = Math.max(55, Math.min(canvas.width - 55, p.x)); const ty = Math.max(125, Math.min(canvas.height - 115, p.y)); const warnObj = { type: "stomp_warn", x: tx, y: ty, r: 95, dmg: 0, color: "#ef4444", life: 0.96, maxLife: 0.96, detonated: true }; en.activeMove = { kind: "esidisi_leap", startX: en.x, startY: en.y, targetX: tx, targetY: ty, timer: 0.96, total: 0.96, landed: false, warnFx: warnObj }; state.effects.push(warnObj);
  } else if (m.id && m.id.startsWith("wamuu_") && typeof execWamuuMove === "function") { execWamuuMove(en, m, ang); } else if (m.id === "wamuu_sandstorm") {
    HFTFAudio.playSFX("beam");
    state.shake = 14;
    en.standExtend = 0.70;
    const beamLen = 520, beamHalfW = 96;
    const ex = en.x + Math.cos(ang) * beamLen, ey = en.y + Math.sin(ang) * beamLen;
    state.effects.push({ type: "divine_sandstorm", x1: en.x + Math.cos(ang) * 28, y1: en.y + Math.sin(ang) * 28, x2: ex, y2: ey, angle: ang, r: beamHalfW, life: 0.52, maxLife: 0.52 });
    const tProj = Math.max(0, Math.min(1, ((p.x - en.x) * (ex - en.x) + (p.y - en.y) * (ey - en.y)) / (beamLen * beamLen)));
    const cx = en.x + tProj * (ex - en.x), cy = en.y + tProj * (ey - en.y);
    if (Math.hypot(p.x - cx, p.y - cy) <= beamHalfW + p.r) {
      hurtPlayer(Math.round(en.dmg * 1.15));
      p.x = Math.max(30, Math.min(canvas.width - 30, p.x + Math.cos(ang) * 115));
      p.y = Math.max(100, Math.min(canvas.height - 95, p.y + Math.sin(ang) * 115));
    }
  } else if (m.id === "wamuu_wind_dash") { HFTFAudio.playSFX("beam"); state.shake = 11; en.superArmor = 0.96; en.standExtend = 0.50; en.activeMove = { kind: "wamuu_wind_dash", angle: ang, timer: 0.44, hit: false, tick: 0 };
  } else if (m.id === "wamuu_gale_dash") {
    HFTFAudio.playSFX("beam");
    en.superArmor = 0.85;
    en.standExtend = 0.75;
    en.activeMove = { kind: "wamuu_gale", angle: ang, timer: 0.72, tick: 0 };
  } else if (m.id === "kars_light_dash") { HFTFAudio.playSFX("beam"); state.shake = 12; en.superArmor = 1.55; en.standExtend = 1.55; en.activeMove = { kind: "kars_triple_dash", angle: ang, timer: 1.45, legTimer: 0.36, leg: 0, spinPause: 0, vfxTick: 0, hitThisLeg: false }; state.effects.push({ type: "kars_maelstrom", x: en.x, y: en.y, angle: ang, r: en.r + 95, life: 0.38, maxLife: 0.38 }); state.effects.push({ type: "light_blade", x: en.x + Math.cos(ang) * 50, y: en.y + Math.sin(ang) * 50, angle: ang, dir: 1, r: en.r + 95, life: 0.32, maxLife: 0.32 }); } else if (m.id === "kars_feather_volley") { HFTFAudio.playSFX("beam"); en.standExtend = 0.55; for (let f = -3; f <= 3; f++) { const fa = ang + f * 0.14; state.projectiles.push({ fromPlayer: false, shape: "black_feather", karsHoming: true, x: en.x + Math.cos(fa) * 34, y: en.y + Math.sin(fa) * 34, vx: Math.cos(fa) * 960, vy: Math.sin(fa) * 960, r: 9, dmg: Math.round(en.dmg * 0.96), color: "#f8fafc", life: 1.75 }); } } else if (m.id === "kars_bio_swarm") { HFTFAudio.playSFX("boss_warn"); en.standExtend = 0.55; for (let b = 0; b < 6; b++) { const isRat = (b % 2 === 1); const ba = ang + (b - 2.5) * 0.24; state.projectiles.push({ fromPlayer: false, shape: isRat ? "bio_rat" : "bio_piranha", hamonInfused: true, zigTimer: 0.14 + (b * 0.03), zigDir: b % 4 === 0 ? 1 : -1, baseAng: ba, x: en.x + Math.cos(ba) * 38, y: en.y + Math.sin(ba) * 38, vx: Math.cos(ba) * (isRat ? 440 : 520), vy: Math.sin(ba) * (isRat ? 440 : 520), r: 13, dmg: Math.round(en.dmg * 0.96), color: "#facc15", life: 2.25 }); } } else if (m.id === "kars_sky_swoop") { HFTFAudio.playSFX("boss_warn"); en.superArmor = 5.5; en.invuln = 5.5; en.standExtend = 5.5; const dAng = Math.atan2(p.y - en.y, p.x - en.x); en.activeMove = { kind: "kars_sky_swoop", stage: "rise", angle: dAng, timer: 5.5, stageTimer: 0.35, passCount: 0, hitPass: false, bankDir: 1, passAge: 0 }; addFloater(en.x, en.y - 44, "SKY PREDATOR FORM!", "#38bdf8");
  } else if (m.id === "road_roller") {
    HFTFAudio.playSFX("boss_warn");
    en.invuln = Math.max(en.invuln || 0, 1.15);
    state.effects.push({
      type: "roller_warn", x: p.x, y: p.y, r: 145,
      dmg: Math.round(en.dmg * 1.35), color: "#facc15",
      life: 1.15, maxLife: 1.15, detonated: false, owner: en
    });
  } else if (m.id && m.id.startsWith("dio_") && typeof execBossDioMove === "function") { execBossDioMove(en, m, ang); } else if (m.id === "boss_timestop") { HFTFAudio.playSFX("timestop"); state.shake = 14; state.bossTimeStopTimer = 1.85; en.tsKnifeTick = 0; state.timeStopZone = { x: en.x, y: en.y, r: 950 }; state.effects.push({ type: "ring", x: en.x, y: en.y, r: 950, color: "#facc15", life: 0.9, maxLife: 0.9 }); p.stun = Math.max(p.stun || 0, 1.85); en.standExtend = 0.85; } else if (m.id === "stand_rush") {
    en.activeMove = { kind: "rush", angle: ang, timer: 0.95, tick: 0 };
    en.superArmor = 0.95;
  } else if (m.id === "overdrive_ram") {
    en.activeMove = { kind: "car_ram", angle: en.angle, timer: 0.96, skidTick: 0 };
    en.superArmor = 0.85;
    state.effects.push({ type: "ring", x: en.x, y: en.y, r: 75, color: "#ef4444", life: 0.35, maxLife: 0.35 });
  } else if (m.id === "gas_spray") {
    for (let g = -2; g <= 2; g++) {
      const ga = ang + g * 0.14;
      state.projectiles.push({ fromPlayer: false, x: en.x + Math.cos(ga) * 32, y: en.y + Math.sin(ga) * 32, vx: Math.cos(ga) * 450, vy: Math.sin(ga) * 450, r: 7, dmg: Math.round(en.dmg * 0.96), color: "#f97316", life: 1.8 });
    }
  } else if (m.id && m.id.startsWith("wof_")) { execWheelOfFortuneMove(en, m, ang, state.player ? Math.hypot(state.player.x - en.x, state.player.y - en.y) : 200); } else if (m.id && m.id.startsWith("bs_") && typeof execBlackSabbathMove === "function") { execBlackSabbathMove(en, m, ang, state.player ? Math.hypot(state.player.x - en.x, state.player.y - en.y) : 200); } else if (m.id && m.id.startsWith("p5b_") && typeof execPart5BossMove === "function") { execPart5BossMove(en, m, ang, state.player ? Math.hypot(state.player.x - en.x, state.player.y - en.y) : 200); } else if (m.id && m.id.startsWith("angelo_") && typeof execAngeloMove === "function") { execAngeloMove(en, m, ang, state.player ? Math.hypot(state.player.x - en.x, state.player.y - en.y) : 200); } else if (m.id && m.id.startsWith("keicho_") && typeof execKeichoMove === "function") { execKeichoMove(en, m, ang, state.player ? Math.hypot(state.player.x - en.x, state.player.y - en.y) : 200); } else if (m.id && m.id.startsWith("akira_") && typeof execAkiraMove === "function") { execAkiraMove(en, m, ang, state.player ? Math.hypot(state.player.x - en.x, state.player.y - en.y) : 200); } else if (m.id && m.id.startsWith("rohan_") && typeof execRohanMove === "function") { execRohanMove(en, m, ang, state.player ? Math.hypot(state.player.x - en.x, state.player.y - en.y) : 200); } else if (m.id && m.id.startsWith("kira_") && typeof execKiraBossMove === "function") { execKiraBossMove(en, m, ang, state.player ? Math.hypot(state.player.x - en.x, state.player.y - en.y) : 200); } else if (m.id && m.id.startsWith("dbm_")) { execDarkBlueMoonMove(en, m, ang, state.player ? Math.hypot(state.player.x - en.x, state.player.y - en.y) : 200); } else if (m.id === "horus_car_freeze") { execHorusCarFreeze(en); } else if (m.id === "horus_frost_cone") { execHorusFrostCone(en, ang); } else if (m.id === "horus_talon_pincer") { execHorusTalonPincer(en); } else if (m.id === "icicle_volley") {
    const cnt = en.phase === 2 ? 7 : 5;
    for (let s = 0; s < cnt; s++) {
      const sa = ang + (s - (cnt - 1) / 2) * 0.15;
      state.projectiles.push({ fromPlayer: false, shape: "icicle", x: en.x + Math.cos(ang) * 42 + Math.cos(sa) * 14, y: en.y + Math.sin(ang) * 42 + Math.sin(sa) * 14, vx: Math.cos(sa) * 490, vy: Math.sin(sa) * 490, r: 8, dmg: Math.round(en.dmg * 0.7), color: "#7dd3fc", life: 2.0 });
    }
  } else if (m.id === "giant_icicle") {
    HFTFAudio.playSFX("beam");
    state.shake = 7;
    state.projectiles.push({
      fromPlayer: false, shape: "giant_icicle",
      x: en.x + Math.cos(ang) * 34, y: en.y + Math.sin(ang) * 34,
      vx: Math.cos(ang) * 960, vy: Math.sin(ang) * 960,
      r: 22, dmg: Math.round(en.dmg * 1.25), color: "#38bdf8", life: 2.2
    });
  } else if (m.id === "glacier_drop") {
    state.effects.push({ type: "meteor_warn", x: p.x, y: p.y, r: 125, dmg: Math.round(en.dmg * 1.15), color: "#38bdf8", life: 1.05, maxLife: 1.05, detonated: false });


  } else if (m.id && m.id.startsWith("void_")) { execVanillaIceMove(en, m, ang); } else if (false && m.id === "void_sphere") {
    en.activeMove = { kind: "void_zigzag", angle: ang, timer: 0.95, zigzag: false }; en.superArmor = en.weapon === "cream" ? 0 : 1.0;
  } else if (m.id === "void_ambush") { state.effects.push({ type: "ring", x: en.x, y: en.y, r: 75, color: "#9333ea", life: 0.35, maxLife: 0.35 }); en.x = Math.max(40, Math.min(canvas.width - 40, p.x - Math.cos(p.angle) * 72)); en.y = Math.max(110, Math.min(canvas.height - 105, p.y - Math.sin(p.angle) * 72)); const sa = Math.atan2(p.y - en.y, p.x - en.x); en.angle = sa; en.standExtend = 0.96; state.shake = 9; state.effects.push({ type: "slash", x: en.x, y: en.y, angle: sa, r: en.r + 75, heavy: true, color: "#a855f7", life: 0.35, maxLife: 0.35 }); if (Math.hypot(p.x - en.x, p.y - en.y) <= en.r + 105 + p.r) hurtPlayer(Math.round(en.dmg * 1.15)); } else if (m.id === "void_zigzag_rush") { en.activeMove = { kind: "void_zigzag", angle: ang, timer: 1.45, zigzag: true, zigTick: 0.26, zigDir: 1 }; en.superArmor = en.weapon === "cream" ? 0 : 1.5;
  } else if (m.id === "heavy_lunge" || m.id === "geb_slash") {
    en.superArmor = 0.75;
    en.vx = Math.cos(ang) * 580; en.vy = Math.sin(ang) * 580;
    state.effects.push({ type: "slash", x: en.x, y: en.y, angle: ang, r: en.r + 96, heavy: true, color: en.color, life: 0.32, maxLife: 0.32 });
    if (Math.hypot(p.x - en.x, p.y - en.y) <= en.r + 95 + p.r) hurtPlayer(Math.round(en.dmg * 1.15));
  } else if (m.id === "freeze_nova" || m.id === "nova_blast") {
    const rad = 196;
    state.effects.push({ type: m.id === "freeze_nova" ? "ice_cone" : "ring", x: en.x, y: en.y, angle: ang, r: rad, color: "#38bdf8", life: 0.5, maxLife: 0.5 });
    if (Math.hypot(p.x - en.x, p.y - en.y) <= rad + p.r) hurtPlayer(en.dmg);
  } else {
    const shots = en.phase === 2 ? 9 : 6;
    const shape = en.weapon === "theworld" ? "knife" : "bolt";
    for (let i = 0; i < shots; i++) {
      const a = ang + (i - (shots - 1) / 2) * 0.22;
      state.projectiles.push({ fromPlayer: false, shape, x: en.x, y: en.y, vx: Math.cos(a) * 375, vy: Math.sin(a) * 375, r: 8, dmg: Math.round(en.dmg * 0.8), color: "#fbbf24", life: 3.0 });
    }
  }
}

window.tryActivePlayerCounter = function(rawDmg, isProj){ const pl = state && state.player; if(!pl) return false; let hit = false; if(typeof window._tryJosephP2Counter === "function" && window._tryJosephP2Counter(pl, isProj)) hit = true; else if(typeof window._tryJosephP3Counter === "function" && window._tryJosephP3Counter(pl, isProj)) hit = true; else if(typeof window._tryRingoCounter === "function" && window._tryRingoCounter(pl, isProj)) hit = true; if(hit && isProj){ (state.projectiles || new Array()).forEach(pr => { if(pr && !pr.fromPlayer && Math.hypot(pr.x - pl.x, pr.y - pl.y) <= 64) pr.life = 0; }); (state.enemyProjectiles || new Array()).forEach(pr => { if(pr && Math.hypot(pr.x - pl.x, pr.y - pl.y) <= 64) pr.life = 0; }); } if(hit){ pl.stun = 0; pl.kbVx = 0; pl.kbVy = 0; pl.cbTimer = 0; (state.enemies || new Array()).forEach(b => { if(b){ b._bsBeatdown = 0; b._bsHijack = null; b._bsTether = null; b._pesciSnag = null; b._pesciRoam = null; } }); } return hit; }; window.hurtPlayer = hurtPlayer; function hurtPlayer(rawDmg, isProjectileHit = false) { if (state && state.player && typeof window.tryActivePlayerCounter === "function" && window.tryActivePlayerCounter(rawDmg, isProjectileHit)) return; if (state.isBossArena && state.testGod) return;
  const p = state.player;
  if (!p || p.dashTimer > 0 || p.ultLock > 0 || p.karsDashTask || (p.invuln > 0)) return;

  // Perfect Block (Parry) if pressed within 0.28s of impact!
  if (p.blocking && p.blockStartTime && (performance.now() - p.blockStartTime) <= 280) {
    p.invuln = 0.45;
    p.stam = Math.min(p.maxStam, p.stam + 18);
    p.ult = Math.min(100, p.ult + 12);
    state.shake = 6;
    state.effects.push({ type: "ring", x: p.x, y: p.y, r: 85, color: "#38bdf8", life: 0.3, maxLife: 0.3 });
    addFloater(p.x, p.y - 28, "PERFECT PARRY! +18 ST", "#38bdf8");
    state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
      if (en.superArmor <= 0 && Math.hypot(en.x - p.x, en.y - p.y) <= 95 + en.r) en.stun = Math.max(en.stun, 0.75);
    });
    return;
  }

  const dmg = p.blocking ? Math.round(rawDmg * 0.25) : rawDmg;
  if (p.blocking) p.stam = Math.max(0, p.stam - 10);
  p.hp -= dmg; p.invuln = 0.35; state.shake = 7;
  addFloater(p.x, p.y - 25, (p.blocking ? "BLOCK -" : "-") + dmg, p.blocking ? "#38bdf8" : "#ef4444");
  if (p.hp <= 0 && selectedChar && selectedChar.id === "ringo" && typeof tryRingoFatalRewind === "function" && tryRingoFatalRewind(p)) return; if (p.hp <= 0 && typeof window.tryTriggerGerDeathCheat === "function" && window.tryTriggerGerDeathCheat(p)) return;
  if (p.hp <= 0) { if ((state.revives || 0) > 0) { state.revives--; p.hp = 1; p.invuln = Math.max(p.invuln || 0, 2.0); state.shake = Math.max(state.shake || 0, 16); state.effects.push({ type: "water_ripple", x: p.x, y: p.y, r: 180, color: "#facc15", life: 0.55, maxLife: 0.55 }); state.enemies.forEach(en => { if (en && en.hp > 0 && Math.hypot(en.x - p.x, en.y - p.y) <= 220) { const ka = Math.atan2(en.y - p.y, en.x - p.x); en.kbVx = Math.cos(ka) * 960; en.kbVy = Math.sin(ka) * 960; en.stun = Math.max(en.stun || 0, 1.4); } }); if (typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop"); addFloater(p.x, p.y - 42, "JOESTAR BIRTHMARK REVIVAL!!", "#facc15"); return; } p.hp = 0; endGame(false); }
}

function endGame(victory) { if (victory && typeof awardVictoryCurrency === "function") awardVictoryCurrency();
  state.mode = "gameover";
  hideAllScreens();
  document.getElementById("screen-end").classList.remove("hidden");
  document.getElementById("end-title").textContent = victory ? "STAND PROUD \u2022 VICTORY!" : "RETIRED!";
  document.getElementById("end-summary").textContent =
    selectedChar.name + " \u2022 Wave " + state.wave + " \u2022 Defeated Foes: " + state.kills + " \u2022 Lira Earned: " + state.lira + " \u2022";
}


function hideAllScreens() {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  if (typeof syncBossTestToolbar === "function") syncBossTestToolbar();
}

function returnToMenu() {
  state.mode = "menu";
  state.isBossArena = false;
  if (typeof syncBossTestToolbar === "function") syncBossTestToolbar();
  hideAllScreens();
  document.getElementById("screen-menu").classList.remove("hidden");
  if (typeof HFTFAudio !== "undefined" && HFTFAudio.setTrack) HFTFAudio.setTrack("menu");
}
/* ==========================================================================
   CHIBI VECTOR SPRITE RENDERER & UPGRADED SKILL VFX
   ========================================================================== */
function drawRealisticFeatherProjectile(ctx, isDark) {
  ctx.save();
  ctx.shadowColor = isDark ? "#38bdf8" : "#facc15";
  ctx.shadowBlur = 10;
  // 1. Sharp pointed quill tip (+x) charging forward at the target!
  ctx.strokeStyle = isDark ? "#e2e8f0" : "#fef08a";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(20, 0);
  ctx.quadraticCurveTo(4, -0.8, -18, -1.8);
  ctx.stroke();
  // 2. Broad, gently curved rounded feather vane trailing behind (-x)
  ctx.fillStyle = isDark ? "#0f172a" : "#f8fafc";
  ctx.strokeStyle = isDark ? "#020967" : "#1e293b"; ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(9, 0);
  ctx.quadraticCurveTo(-2, -8.5, -15, -7);
  ctx.quadraticCurveTo(-21, -4.5, -20, -1);
  ctx.quadraticCurveTo(-19, 3.5, -13, 4.5);
  ctx.quadraticCurveTo(-1, 5.5, 9, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // 3. Fluffy downy barbs at the base of the vane (near the quill)
  ctx.strokeStyle = isDark ? "rgba(203, 213, 225, 0.96)" : "rgba(255, 255, 255, 0.85)";
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(7, -1); ctx.lineTo(10, -5);
  ctx.moveTo(5, -1.5); ctx.lineTo(7, -6.5);
  ctx.moveTo(7, 1); ctx.lineTo(10, 4.5);
  ctx.moveTo(5, 1.5); ctx.lineTo(6, 5.5);
  ctx.stroke();
  // 4. Central rachis shaft running through the vane
  ctx.strokeStyle = isDark ? "#cbd5e1" : "#eab308";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(16, 0);
  ctx.quadraticCurveTo(0, -0.8, -18, -1.5);
  ctx.stroke();
  ctx.restore();
}
function drawDetailedKarsModel(ctx, wingOpen, isAttacking, swingPhase, scale, twistActive, strikeSide, ajaMaskActive) {
  ctx.save();
  ctx.scale(scale || 1, scale || 1);
  // Alternating torso-twist slash rotation (enabled for Playable Kars only!)
  if (twistActive && isAttacking) {
    ctx.rotate(Math.sin(swingPhase || performance.now() * 0.028) * 0.44);
  }
  // Sleek Raven-Black Feathered Bird Wings Mounted on Back & Sweeping Backward
  if (wingOpen) {
    const flap = Math.sin(performance.now() * 0.012) * 5;
    [-1, 1].forEach(side => {
      ctx.save();
      ctx.translate(-10, side * 10);
      ctx.scale(-1, side);
      // Outer Primary Flight Feathers (7 overlapping fanned black feathers sweeping back)
      for (let f = 0; f < 7; f++) {
        const fAng = 0.28 + f * 0.16 + flap * 0.012;
        const fLen = 48 - f * 3.4;
        ctx.save();
        ctx.rotate(fAng);
        ctx.fillStyle = f % 2 === 0 ? "#090d16" : "#1e293b";
        ctx.strokeStyle = "#475596";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, -3.5);
        ctx.quadraticCurveTo(fLen * 0.96, -4.5, fLen, 0);
        ctx.quadraticCurveTo(fLen * 0.96, 4.5, 0, 3.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Central feather quill shaft
        ctx.strokeStyle = "#96748b";
        ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(fLen - 4, 0); ctx.stroke();
        ctx.restore();
      }
      // Upper Wing Covert Arch (dark obsidian secondary plumage)
      ctx.fillStyle = "#020967";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(2, -2);
      ctx.quadraticCurveTo(-8, 18 + flap * 0.4, -24, 24 + flap * 0.4);
      ctx.quadraticCurveTo(-12, 10, 0, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
  }
  const isBarrageAnim = (twistActive && isAttacking && swingPhase < 0); const activeSide = strikeSide || 1; const windT = (!isBarrageAnim && twistActive && isAttacking) ? Math.min(1, swingPhase / 0.38) : 0; const slashT = (!isBarrageAnim && twistActive && isAttacking && swingPhase > 0.38) ? ((swingPhase - 0.38) / 0.96) : 0; [-1, 1].forEach(side => { const isMain = !isBarrageAnim && twistActive && isAttacking && (side === activeSide); let armAngle = 0, reach = isAttacking ? 10 : 6, chestPull = 0; if (twistActive && isAttacking && swingPhase === -3) { reach = side === 1 ? 26 : 6; armAngle = side === 1 ? -0.18 : 0.25; chestPull = side === 1 ? -4 : 0; } else if (twistActive && isAttacking && swingPhase === -2) { const bPulse = Math.sin(performance.now() * 0.042 + (side === 1 ? 0 : Math.PI)); const ext = Math.max(0, bPulse); reach = 8 + ext * 18; armAngle = -side * (0.14 * ext); chestPull = -side * (2 * ext); } else if (isMain) {
      if (swingPhase <= 0.38) {
        // Coils arm forward & tucks forearm blade across Kars's chest
        armAngle = -side * (0.95 * windT);
        reach = 6 + 11 * windT;
        chestPull = -side * (11 * windT);
      } else {
        // Whips arm & blade from chest-tuck outward across the front slash arc!
        armAngle = -side * 0.95 + side * (1.85 * slashT);
        reach = 17 - 4 * slashT;
        chestPull = -side * 11 * (1 - slashT);
      }
    }
    ctx.save();
    ctx.translate(4, side * 22 + chestPull);
    ctx.rotate(armAngle);
    // Muscular bronze arm & fist
    ctx.fillStyle = "#d6b08c";
    ctx.beginPath(); ctx.roundRect(-6, -3.2, 11 + reach, 6.5, 3.5); ctx.fill();
    ctx.fillStyle = "#c59b74";
    ctx.beginPath(); ctx.arc(5 + reach, 0, 4.2, 0, Math.PI * 2); ctx.fill();
    // Dark-Steel Wrist Bracer + Silver Medallion
    const wx = 1 + reach * 0.96;
    ctx.fillStyle = "#1f242d"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.4;
    ctx.fillRect(wx - 4, -4, 9, 8); ctx.strokeRect(wx - 4, -4, 9, 8);
    ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(wx + 0.5, 0, 2.2, 0, Math.PI * 2); ctx.stroke();
    // Detailed Reverted Light-Mode Bone Blade
    ctx.save();
    ctx.translate(wx + 1, side * 3.5);
    ctx.scale(1, side);
    if (isMain && swingPhase > 0.38) ctx.rotate(-0.95 * slashT);
    ctx.shadowColor = isAttacking ? "#38bdf8" : "#e2e8f0";
    ctx.shadowBlur = isAttacking ? 18 : 6;
    if (isAttacking) {
      ctx.strokeStyle = "rgba(125, 211, 252, 0.85)"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(4, 0); ctx.quadraticCurveTo(-15, 22, -37, 13); ctx.stroke();
    }
    ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(3, 0); ctx.quadraticCurveTo(-15, 21, -36, 12); ctx.quadraticCurveTo(-17, 11, -3, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(0, 1.5); ctx.quadraticCurveTo(-14, 15, -30, 10); ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    [[-8, 9], [-16, 14], [-24, 15]].forEach(([tx, ty]) => {
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx - 2, ty + 3.5); ctx.lineTo(tx - 4.5, ty + 0.5); ctx.closePath(); ctx.fill();
    });
    ctx.restore();
    ctx.restore();
  });
  // Sculpted Muscular Bronze-Tan Pillar Man Torso + Abdominal Shading
  ctx.fillStyle = "#d6b08c"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(-14, -23, 28, 46, 9); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#9c724c"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(4, -15); ctx.lineTo(4, 15); ctx.moveTo(-6, 0); ctx.lineTo(10, 0); ctx.stroke();
  // Draped Black Cowl Scarf across Upper Chest
  ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#3f3f46"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.roundRect(1, -23, 11, 46, 5); ctx.fill(); ctx.stroke();
  // Purple Waist Sash + Silver-Ring Hip Medallions
  ctx.fillStyle = "#4c1d95";
  ctx.fillRect(-13, -19, 6, 38);
  ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(-10, -15, 2.8, 0, Math.PI * 2); ctx.arc(-10, 15, 2.8, 0, Math.PI * 2); ctx.stroke();
  // Wild Cascading Wine-Plum Wavy Hair
  for (let h = -3; h <= 3; h++) {
    const wave = Math.sin(performance.now() * 0.007 + h * 1.1) * 7;
    ctx.fillStyle = h % 2 === 0 ? "#581c3c" : "#3b0724";
    ctx.strokeStyle = "#180410"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-1, h * 3.5); ctx.quadraticCurveTo(-22, h * 10 + wave, -42, h * 8 - wave); ctx.lineTo(-10, h * 1.8);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // Bronze-Tan Face, Wine-Plum Hair Crown, Silver-Horned Forehead Tiara & Gold Earrings
  ctx.fillStyle = "#c59b74";
  ctx.beginPath(); ctx.arc(3, 0, 11.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#4c1532";
  ctx.beginPath(); ctx.arc(1, 0, 11.5, 1.35, 4.93); ctx.fill();
  ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(4, 0, 11.2, -0.85, 0.85); ctx.stroke();
  ctx.fillStyle = "#f8fafc";
  ctx.beginPath(); ctx.moveTo(13, -2); ctx.lineTo(20, 0); ctx.lineTo(13, 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#facc15";
  ctx.beginPath(); ctx.arc(3, -12.5, 2.3, 0, Math.PI * 2); ctx.arc(3, 12.5, 2.3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function drawKarsSprite(ctx, ultActive, swingAngle, scale = 1) { const kProg = Math.min(1, Math.abs(swingAngle || 0) / 1.45); const kSide = (state.player && state.player.comboStep ? (state.player.comboStep % 2 === 0 ? 1 : -1) : 1); drawDetailedKarsModel(ctx, ultActive, kProg > 0.02, kProg, scale, true, kSide); return;
  ctx.save();
  ctx.scale(scale, scale);

  // Golden-White Angel Wings (during Ultimate, Barrage, or Boss Phase 2)
  if (hasWings) {
    ctx.fillStyle = "rgba(254, 249, 195, 0.90)";
    ctx.shadowColor = "#facc15"; ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.moveTo(-4, -12); ctx.quadraticCurveTo(-38, -96, -52, -22); ctx.lineTo(-14, -8);
    ctx.moveTo(-4, 12); ctx.quadraticCurveTo(-38, 96, -52, 22); ctx.lineTo(-14, 8);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  // Muscular Bare Shoulders & Black Scarf/Loincloth Trim
  ctx.fillStyle = "#d97706";
  ctx.beginPath(); ctx.roundRect(-12, -22, 24, 44, 10); ctx.fill();
  ctx.fillStyle = "#090d16";
  ctx.fillRect(-13, -14, 10, 28);

  // Dual Dark Wrist Bracers + Curved Backward-Sweeping Silver Arm-Blades (Both Arms!)
  [-1, 1].forEach(side => {
    ctx.save();
    ctx.translate(10, side * 21);
    ctx.rotate(swingAngle * 0.55);

    // Studded Dark Wrist Bracer
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(-5, -4, 11, 8, 2); ctx.fill(); ctx.stroke();

    // Curved Backward-Sweeping Metallic Blade
    ctx.fillStyle = "#cbd5e1";
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 1.2;
    ctx.shadowColor = "#fde047";
    ctx.shadowBlur = Math.abs(swingAngle) > 0.05 ? 12 : 3;
    ctx.beginPath();
    ctx.moveTo(2, side * 2);
    ctx.quadraticCurveTo(10, side * 24, -18, side * 32);
    ctx.quadraticCurveTo(-4, side * 20, -3, side * 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // Flowing Wavy Dark-Purple Hair Tendrils Fanning Behind Head
  ctx.fillStyle = "#3b0796";
  for (let h = -2; h <= 2; h++) {
    ctx.beginPath();
    ctx.moveTo(-2, h * 4);
    ctx.quadraticCurveTo(-22, h * 11, -38, h * 9 + (h % 2 === 0 ? 4 : -4));
    ctx.quadraticCurveTo(-20, h * 6, -2, h * 2);
    ctx.fill();
  }

  // Head + Spiked Silver Forehead Headband
  ctx.beginPath(); ctx.arc(2, 0, 11, 0, Math.PI * 2); ctx.fillStyle = "#3b0796"; ctx.fill();
  ctx.fillStyle = "#e2e8f0";
  ctx.beginPath();
  ctx.moveTo(8, -9); ctx.lineTo(14, -5); ctx.lineTo(11, 0); ctx.lineTo(14, 5); ctx.lineTo(8, 9);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawOilTankerSprite(ctx, x, y, sc) { ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(-0.18); ctx.shadowColor = "#f97316"; ctx.shadowBlur = 24; ctx.fillStyle = "#1e293b"; ctx.fillRect(-54, -22, 134, 8); [[-42, -23], [-22, -23], [48, -23], [96, -23], [-76, -15]].forEach(([wx, wy]) => { ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(wx, wy, wx < -96 ? 7.5 : 9.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.arc(wx, wy, 4.2, 0, Math.PI * 2); ctx.fill(); }); ctx.fillStyle = "#991b1b"; ctx.strokeStyle = "#1c0a03"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.roundRect(-88, -14, 34, 38, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#f472b6"; ctx.fillRect(-89, -14, 7, 14); ctx.fillStyle = "#1e293b"; ctx.fillRect(-82, 4, 10, 12); ctx.fillRect(-96, 4, 10, 12); const tg = ctx.createLinearGradient(-52, -16, -52, 28); tg.addColorStop(0, "#96748b"); tg.addColorStop(0.35, "#cbd5e1"); tg.addColorStop(0.75, "#94a3b8"); tg.addColorStop(1, "#475596"); ctx.fillStyle = tg; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.roundRect(-52, -16, 138, 44, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(-48, -4); ctx.lineTo(74, -12); ctx.lineTo(74, -4); ctx.lineTo(-48, 3); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#dc2966"; ctx.beginPath(); ctx.moveTo(-46, 3); ctx.lineTo(14, -1); ctx.lineTo(22, -5); ctx.lineTo(96, -8); ctx.lineTo(96, 6); ctx.lineTo(59, 6); ctx.lineTo(59, -3); ctx.lineTo(22, -1); ctx.lineTo(14, 3); ctx.lineTo(-46, 7); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(14, -15); ctx.lineTo(14, 27); ctx.stroke(); ctx.restore(); }
function drawHeavySlamImpact(ctx, x, y, r, alpha, isTanker) {
  const impProg = Math.max(0, Math.min(1, 1 - alpha));
  const rad = (r || 196) * (0.45 + impProg * 0.72);
  ctx.save();
  ctx.translate(x, y);

  // 1. Dark Scorched Ground Crater Shadow
  ctx.fillStyle = isTanker ? ("rgba(124, 45, 18, " + (0.48 * alpha) + ")") : ("rgba(15, 23, 42, " + (0.46 * alpha) + ")");
  ctx.beginPath();
  ctx.ellipse(0, 8, rad * 0.92, rad * 0.96, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. Jagged Tectonic Ground Fissure Cracks radiating outward
  for (let c = 0; c < 10; c++) {
    const ca = (c / 10) * Math.PI * 2 + 0.25;
    const len1 = rad * 0.48;
    const len2 = rad * 1.05;
    ctx.strokeStyle = c % 2 === 0 ? "#090d16" : (isTanker ? "#fb923c" : "#facc15");
    ctx.lineWidth = (c % 2 === 0 ? 4.5 : 2.8) * alpha;
    ctx.beginPath();
    ctx.moveTo(Math.cos(ca) * 18, Math.sin(ca) * 14);
    ctx.lineTo(Math.cos(ca + 0.12) * len1, Math.sin(ca + 0.12) * (len1 * 0.75));
    ctx.lineTo(Math.cos(ca - 0.08) * len2, Math.sin(ca - 0.08) * (len2 * 0.75));
    ctx.stroke();
  }

  // 3. Expanding Heavy Shockwave Rings (Golden-Amber for Road Roller, Fiery Orange-Red for Oil Tanker)
  ctx.shadowColor = isTanker ? "#f97316" : "#facc15";
  ctx.shadowBlur = 24;
  ctx.strokeStyle = isTanker ? "#ef4444" : "#facc15";
  ctx.lineWidth = 7 * alpha;
  ctx.beginPath();
  ctx.ellipse(0, 6, rad * 1.12, rad * 0.78, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#fef08a";
  ctx.lineWidth = 3.5 * alpha;
  ctx.beginPath();
  ctx.ellipse(0, 6, rad * 0.82, rad * 0.56, 0, 0, Math.PI * 2);
  ctx.stroke();

  // 4. Billowing Ground Dust & Smoke Plumes around Perimeter
  for (let d = 0; d < 12; d++) {
    const da = (d / 12) * Math.PI * 2 + impProg * 0.4;
    const dist = rad * (0.96 + impProg * 0.35);
    const px = Math.cos(da) * dist;
    const py = Math.sin(da) * (dist * 0.7) + 4;
    const puffR = (16 + (d % 3) * 6) * alpha;
    ctx.fillStyle = isTanker ? ("rgba(251, 146, 96, " + (0.45 * alpha) + ")") : ("rgba(148, 196, 184, " + (0.42 * alpha) + ")");
    ctx.beginPath();
    ctx.arc(px, py, puffR, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. Flying Asphalt & Rock Debris Chunks launching upward & outward
  for (let k = 0; k < 14; k++) {
    const ka = (k / 14) * Math.PI * 2 + 0.5;
    const flyDist = rad * (0.35 + impProg * 0.95);
    const arcLift = Math.sin(impProg * Math.PI) * (34 + (k % 4) * 12);
    const rx = Math.cos(ka) * flyDist;
    const ry = Math.sin(ka) * (flyDist * 0.72) - arcLift;
    ctx.fillStyle = k % 3 === 0 ? (isTanker ? "#fb923c" : "#facc15") : "#334155";
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(rx - 5, ry - 4, 10, 8, 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}
function drawRoadRollerSprite(ctx, x, y, sc) { ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(-0.08); ctx.shadowColor = "#facc15"; ctx.shadowBlur = 22; const fg = ctx.createRadialGradient(-52, 16, 3, -52, 18, 24); fg.addColorStop(0, "#96748b"); fg.addColorStop(0.6, "#334155"); fg.addColorStop(1, "#0f172a"); ctx.fillStyle = fg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(-52, 18, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); const rg = ctx.createRadialGradient(44, 12, 4, 44, 14, 32); rg.addColorStop(0, "#96748b"); rg.addColorStop(0.6, "#334155"); rg.addColorStop(1, "#0f172a"); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(44, 14, 30, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-82, 10); ctx.lineTo(-82, -8); ctx.lineTo(-96, -22); ctx.lineTo(-22, -22); ctx.lineTo(-22, 6); ctx.lineTo(-6, 6); ctx.lineTo(-6, 18); ctx.lineTo(-26, 18); ctx.lineTo(-26, 10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.moveTo(-76, -6); ctx.lineTo(-96, -18); ctx.lineTo(-50, -18); ctx.lineTo(-96, -6); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.roundRect(-72, -3, 30, 14, 3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(-52, 18, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.moveTo(-8, 6); ctx.lineTo(12, 6); ctx.lineTo(12, -12); ctx.lineTo(17, -12); ctx.lineTo(17, 10); ctx.lineTo(-8, 10); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-14, 6); ctx.lineTo(-19, -8); ctx.moveTo(-24, -10); ctx.lineTo(-14, -6); ctx.stroke(); ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-12, 6, 28, 22, 3); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3.0; ctx.beginPath(); ctx.moveTo(28, -14); ctx.lineTo(34, -36); ctx.lineTo(56, -34); ctx.lineTo(96, -14); ctx.moveTo(42, -35); ctx.lineTo(48, -14); ctx.stroke(); ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(18, 6); ctx.lineTo(18, -16); ctx.lineTo(74, -16); ctx.lineTo(86, 6); ctx.lineTo(88, 26); ctx.lineTo(78, 26); ctx.lineTo(72, 10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.moveTo(42, 6); ctx.lineTo(70, 2); ctx.lineTo(76, 22); ctx.lineTo(96, 24); ctx.lineTo(56, 12); ctx.lineTo(42, 14); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function playTimeStopClockTick(isSecondHand = true) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!window._spvClockCtx) window._spvClockCtx = new AC();
    const ac = window._spvClockCtx;
    if (ac.state === "suspended") ac.resume();
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(isSecondHand ? 1150 : 820, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.045);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  } catch (e) {}
}

function drawFrozenClockDome(ctx, zx, zy, zr, isBossTs) {
  ctx.save();
  ctx.translate(zx, zy);

  // 1. Inverted Temporal Hue Dome Fill
  const domeGrad = ctx.createRadialGradient(0, 0, zr * 0.12, 0, 0, zr);
  domeGrad.addColorStop(0, isBossTs ? "rgba(88, 28, 135, 0.28)" : "rgba(30, 27, 75, 0.26)");
  domeGrad.addColorStop(0.75, "rgba(76, 29, 149, 0.22)");
  domeGrad.addColorStop(1, "rgba(250, 204, 21, 0.34)");
  ctx.fillStyle = domeGrad;
  ctx.beginPath();
  ctx.arc(0, 0, zr, 0, Math.PI * 2);
  ctx.fill();

  // 2. Outer Ornate Golden Clock Bezel & Inner Gear Ring
  ctx.shadowColor = "#facc15";
  ctx.shadowBlur = 18;
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, zr, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(254, 240, 138, 0.96)";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, zr * 0.88, 0, Math.PI * 2);
  ctx.arc(0, 0, zr * 0.22, 0, Math.PI * 2);
  ctx.stroke();

  // 3. 12-Hour Clock Tick Marks & Roman Numeral Dial Markers around the Perimeter
  for (let h = 0; h < 12; h++) {
    const ha = (h / 12) * Math.PI * 2 - Math.PI / 2;
    const isCardinal = (h % 3 === 0);
    const rIn = zr * (isCardinal ? 0.78 : 0.83);
    const rOut = zr * 0.96;
    ctx.strokeStyle = isCardinal ? "#fef08a" : "rgba(250, 204, 21, 0.75)";
    ctx.lineWidth = isCardinal ? 3.5 : 2.0;
    ctx.beginPath();
    ctx.moveTo(Math.cos(ha) * rIn, Math.sin(ha) * rIn);
    ctx.lineTo(Math.cos(ha) * rOut, Math.sin(ha) * rOut);
    ctx.stroke();
  }

  // 4. Frozen Clock Hands (Stopped Dead in Time!)
  const frozenMinAng = -Math.PI / 3;
  const frozenHrAng = Math.PI * 0.72;
  ctx.strokeStyle = "#fef08a";
  ctx.lineCap = "round";
  // Minute hand
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(-Math.cos(frozenMinAng) * 14, -Math.sin(frozenMinAng) * 14);
  ctx.lineTo(Math.cos(frozenMinAng) * (zr * 0.74), Math.sin(frozenMinAng) * (zr * 0.74));
  ctx.stroke();
  // Hour hand
  ctx.lineWidth = 5.8;
  ctx.beginPath();
  ctx.moveTo(-Math.cos(frozenHrAng) * 10, -Math.sin(frozenHrAng) * 10);
  ctx.lineTo(Math.cos(frozenHrAng) * (zr * 0.48), Math.sin(frozenHrAng) * (zr * 0.48));
  ctx.stroke();
  // Central golden clock pin
  ctx.fillStyle = "#facc15";
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1e1b4b";
  ctx.beginPath();
  ctx.arc(0, 0, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
function getM1PunchOffsets(standExtend, barraging, pulse, baseReach = 6, maxJab = 30, maxHeavy = 46) {
  if (barraging) return { l: baseReach + 10 + pulse * 17, r: baseReach + 10 - pulse * 17 };
  if (standExtend <= 0) return { l: baseReach, r: baseReach };
  const step = (typeof state !== "undefined" && state.player) ? (state.player.comboStep || 1) : 1;
  if (step === 1) {
    const p1 = Math.sin(Math.min(1, standExtend / 0.30) * Math.PI);
    return { l: baseReach + p1 * maxJab, r: Math.max(-4, baseReach - 6) };
  }
  if (step === 2) {
    const p2 = Math.sin(Math.min(1, standExtend / 0.30) * Math.PI);
    return { l: Math.max(-4, baseReach - 6), r: baseReach + p2 * (maxJab + 2) };
  }
  const prog3 = Math.max(0, Math.min(1, 1 - standExtend / 0.44));
  const r3 = prog3 < 0.32 ? -(prog3 / 0.32) * 18 : Math.sin(Math.min(1, (prog3 - 0.32) / 0.96) * Math.PI) * maxHeavy;
  return { l: Math.max(-4, baseReach - 7), r: baseReach + r3 };
}
function drawTheWorldStand(ctx, sx, sy, angle, barraging, standExtend, pulse, scale = 1) {
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(angle + (barraging ? pulse * 0.14 : 0));
  ctx.scale(scale, scale);
  ctx.globalAlpha = (standExtend > 0 || barraging) ? 0.97 : 0.84;
  ctx.shadowColor = "#facc15";
  ctx.shadowBlur = barraging ? 26 : 16;
  const isShadowD = (typeof isShadowDioSelected === "function" && isShadowDioSelected());
  if (barraging && !isShadowD) {
    const ph = performance.now() * 0.022;
    [-1, 1].forEach(side => {
      const sw = Math.sin(ph + side * 1.1) * 4.5, yOff = side * 8.5;
      ctx.save(); ctx.translate(-8, yOff); ctx.rotate(side * -0.18 + sw * 0.03);
      ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-9, -4.4, 10, 8.8, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(-19 + sw * 0.3, -3.8, 11, 7.6, 3.2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ca8a04"; ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(-25 + sw * 0.4, -4.0, 7.5, 8.0, 2.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.arc(-9, 0, 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
  }
  const isDonutPose = (typeof isDioP3DonutImpaling === "function" && isDioP3DonutImpaling() && scale === 1.0); const isPunching = (barraging || standExtend > 0 || isDonutPose);
  const _m1 = getM1PunchOffsets(standExtend, barraging, pulse, 6, 30, 46); const leftReach = _m1.l, rightReach = _m1.r;

  if (isDonutPose) { ctx.save(); ctx.rotate(-0.55); }
  // 1. Twin Silver Oxygen Cylinders on Back
  ctx.fillStyle = "#cbd5e1";
  ctx.strokeStyle = "#475596";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-18, -13, 9, 10, 4);
  ctx.roundRect(-18, 3, 9, 10, 4);
  ctx.fill();
  ctx.stroke();

  // 2. Sculpted Dark Olive-Slate Core Torso + Lemon-Gold Pectoral & Segmented Rib Armor Plates
  ctx.fillStyle = "#29602b";
  ctx.strokeStyle = "#111815";
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.roundRect(-13, -22, 26, 44, 8);
  ctx.fill();
  ctx.stroke();

  // Lemon-gold segmented rib straps & chest armor plates
  const armorGrad = ctx.createLinearGradient(-12, 0, 14, 0);
  armorGrad.addColorStop(0, "#ca8a04");
  armorGrad.addColorStop(0.5, "#facc15");
  armorGrad.addColorStop(1, "#fef08a");
  ctx.fillStyle = armorGrad;
  ctx.strokeStyle = "#713f12";
  ctx.lineWidth = 1.4;
  // Twin lemon-gold chest plates
  ctx.beginPath();
  ctx.roundRect(1, -15, 11, 13.5, 4);
  ctx.roundRect(1, 1.5, 11, 13.5, 4);
  ctx.fill();
  ctx.stroke();
  // Segmented golden rib plates wrapping the sides
  [-1, 1].forEach(side => {
    for (let seg = 0; seg < 3; seg++) {
      ctx.beginPath();
      ctx.roundRect(-11 + seg * 4, side * 15.5 - 3, 3.6, 6, 1.5);
      ctx.fill();
      ctx.stroke();
    }
  });
  // Olive-gold belt & heart motif at waist
  ctx.fillStyle = "#857431";
  ctx.beginPath();
  ctx.arc(-8, 0, 4.2, 0, Math.PI * 2);
  ctx.fill();

  if (isDonutPose) ctx.restore();
  // 3. Dark Olive-Slate Biceps, Wide Lemon-Gold Forearm Guards with Spiral-Clock Plates & Gold Knuckle Studs
  [[-1, leftReach], [1, rightReach]].forEach(([side, reach]) => { if (isDonutPose) { ctx.save(); if (side === -1) { ctx.translate(-6, -26); ctx.rotate(0.18); reach = 6; } else { ctx.translate(2, 0); reach = 14; } }
    const ay = isDonutPose ? 0 : (side * 21.5);
    // Dark olive-slate muscular bicep
    ctx.fillStyle = "#29602b"; ctx.strokeStyle = "#111815"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-4, ay - 4, 11 + reach * 0.4, 8, 3.8); ctx.fill(); ctx.stroke();
    // Wide lemon-gold armored forearm gauntlet with dark cutout
    const gx = 4 + reach * 0.42;
    ctx.fillStyle = "#fef08a"; ctx.strokeStyle = "#854d0e"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(gx, ay - 5.2, 11 + reach * 0.55, 10.4, 3.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#29602b";
    ctx.beginPath(); ctx.arc(gx + 3, ay, 2.5, 0, Math.PI * 2); ctx.fill();
    // Spiral-clock emblem disc on backhand + dark olive-slate fist + 4 gold knuckle studs
    const fx = gx + 12 + reach * 0.55;
    ctx.fillStyle = "#29602b"; ctx.strokeStyle = "#111815"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(fx, ay, isPunching ? 5.6 : 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fef08a";
    ctx.beginPath(); ctx.arc(fx - 1, ay, 3.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#facc15";
    ctx.fillRect(fx + 3.2, ay - 3.4, 2.2, 6.8); if (isDonutPose) ctx.restore();
  });

  if (isDonutPose) { ctx.save(); ctx.rotate(-0.55); }
  // 4. Segmented Lemon-Gold Shoulder-to-Collar Harness Pads
  [-1, 1].forEach(side => {
    const py = side * 20;
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-8, py - 5.5, 17, 11, 4.5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-2, py - 4.5); ctx.lineTo(-2, py + 4.5); ctx.moveTo(4, py - 4.5); ctx.lineTo(4, py + 4.5); ctx.stroke();
  });

  if (isDonutPose) ctx.restore();
  // 5. Tall Flat-Topped Triangular Pharaoh Cowl + Ridged Side Tubes & Dark Olive-Slate Face
  ctx.fillStyle = "#29602b";
  ctx.beginPath(); ctx.arc(6.5, 0, 9.2, 0, Math.PI * 2); ctx.fill();
  // Ridged golden side-tubes beside the jaw
  ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.2;
  ctx.fillRect(-1, -10.5, 7, 3.2);
  ctx.fillRect(-1, 7.3, 7, 3.2);
  // Concave-backed flared golden Pharaoh crown matching top-down reference
  const crownGrad = ctx.createRadialGradient(1, 0, 1.5, 2, 0, 14);
  crownGrad.addColorStop(0, "#a19607");
  crownGrad.addColorStop(0.42, "#eab308");
  crownGrad.addColorStop(0.85, "#facc15");
  crownGrad.addColorStop(1, "#fef08a");
  ctx.fillStyle = crownGrad; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(15.5, 0);
  ctx.quadraticCurveTo(9, -11.5, -8.5, -13.5);
  ctx.quadraticCurveTo(-3.5, 0, -8.5, 13.5);
  ctx.quadraticCurveTo(9, 11.5, 15.5, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Golden V-shaped brow guard & nose bridge
  ctx.fillStyle = "#ca8a04";
  ctx.beginPath(); ctx.moveTo(15.5, 0); ctx.lineTo(7.5, -5.5); ctx.lineTo(9.5, 0); ctx.lineTo(7.5, 5.5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(10.2, -4.5, 3.2, 2.2);
  ctx.fillRect(10.2, 2.3, 3.2, 2.2);

  ctx.restore();
}

function drawOverHeavenLightningStrike(ctx, ef, alpha) {
  const prog = Math.max(0, Math.min(1, 1 - alpha));
  const strikeFrac = Math.min(1, prog * 3.8);
  const dx = ef.x2 - ef.x1, dy = ef.y2 - ef.y1;
  const curEndX = ef.x1 + dx * strikeFrac;
  const curEndY = ef.y1 + dy * strikeFrac;
  const seed = ((ef.x2 * 13 + ef.y2 * 7) % 100) / 100;

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // 1. Skyward Reality-Rift Portal at top of bolt
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 24;
  ctx.fillStyle = "rgba(14, 196, 233, " + (0.45 * alpha) + ")";
  ctx.beginPath(); ctx.ellipse(ef.x1, ef.y1, 34 * alpha, 11 * alpha, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#fef08a";
  ctx.lineWidth = 2.5 * alpha;
  ctx.beginPath(); ctx.ellipse(ef.x1, ef.y1, 24 * alpha, 7 * alpha, 0, 0, Math.PI * 2); ctx.stroke();

  // 2. Jagged Main Lightning Bolt Spine (deterministic per-bolt kink + rapid flicker)
  const segs = 9;
  const pts = [{ x: ef.x1, y: ef.y1 }];
  for (let s = 1; s < segs; s++) {
    const f = (s / segs) * strikeFrac;
    const jitter = Math.sin(s * 2.7 + seed * 18 + performance.now() * 0.04) * 24;
    pts.push({ x: ef.x1 + dx * f + jitter, y: ef.y1 + dy * f });
  }
  pts.push({ x: curEndX, y: curEndY });

  // Outer celestial cyan aura
  ctx.strokeStyle = "rgba(56, 189, 248, " + (0.72 * alpha) + ")";
  ctx.lineWidth = 18 * alpha;
  ctx.beginPath(); pts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)); ctx.stroke();

  // Mid golden-amber Over Heaven core
  ctx.strokeStyle = "rgba(250, 204, 21, " + (0.92 * alpha) + ")";
  ctx.lineWidth = 9 * alpha;
  ctx.beginPath(); pts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)); ctx.stroke();

  // Inner white-hot plasma filament
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3.8 * alpha;
  ctx.beginPath(); pts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)); ctx.stroke();

  // 3. Forked Side Lightning Branches
  [2, 4, 6].forEach((idx, bIdx) => {
    if (pts[idx]) {
      const side = bIdx % 2 === 0 ? 1 : -1;
      const bx1 = pts[idx].x + side * 22, by1 = pts[idx].y + 28;
      const bx2 = bx1 + side * 18, by2 = by1 + 24;
      ctx.strokeStyle = "rgba(125, 211, 252, " + (0.8 * alpha) + ")";
      ctx.lineWidth = 3.5 * alpha;
      ctx.beginPath(); ctx.moveTo(pts[idx].x, pts[idx].y); ctx.lineTo(bx1, by1); ctx.lineTo(bx2, by2); ctx.stroke();
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 1.5 * alpha;
      ctx.stroke();
    }
  });

  // 4. Electrified Ground Impact Flash & Jagged Surface Arcs once bolt reaches target
  if (strikeFrac >= 0.85) {
    const impR = (38 + prog * 46);
    ctx.fillStyle = "rgba(254, 240, 138, " + (0.96 * alpha) + ")";
    ctx.beginPath(); ctx.arc(ef.x2, ef.y2, 24 * alpha, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4 * alpha;
    ctx.beginPath(); ctx.arc(ef.x2, ef.y2, impR, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 6; k++) {
      const ka = (k / 6) * Math.PI * 2 + seed * 6;
      const midX = ef.x2 + Math.cos(ka + 0.25) * (impR * 0.55);
      const midY = ef.y2 + Math.sin(ka + 0.25) * (impR * 0.55);
      const endX = ef.x2 + Math.cos(ka) * (impR * 1.15);
      const endY = ef.y2 + Math.sin(ka) * (impR * 1.15);
      ctx.strokeStyle = k % 2 === 0 ? "#fef08a" : "#7dd3fc";
      ctx.lineWidth = 2.5 * alpha;
      ctx.beginPath(); ctx.moveTo(ef.x2, ef.y2); ctx.lineTo(midX, midY); ctx.lineTo(endX, endY); ctx.stroke();
    }
  }

  ctx.restore();
}

function drawFortifiedZombieKnightModel(ctx, armReach) {
  const rch = armReach || 8, wv = Math.sin(performance.now() * 0.01) * 4;
  ctx.save(); ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(-2, 3, 21, 19, 0, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-4, -15); ctx.quadraticCurveTo(-22, -19 + wv, -31, -11 + wv); ctx.lineTo(-29, 11 - wv); ctx.quadraticCurveTo(-20, 17 - wv, -4, 15); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#334155"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(-2, -19, 12 + rch * 0.4, 8.5, 3.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(10 + rch * 0.4, -23); ctx.lineTo(17 + rch * 0.4, -18); ctx.lineTo(16 + rch * 0.4, -5); ctx.lineTo(9 + rch * 0.4, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#475596"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(-1, 10.5, 13 + rch, 8.8, 3.8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#475596"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(15 + rch, 12.5); ctx.lineTo(39 + rch, 13.5); ctx.lineTo(44 + rch, 15); ctx.lineTo(39 + rch, 16.5); ctx.lineTo(15 + rch, 17.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#facc15"; ctx.fillRect(13 + rch, 10.5, 3.2, 9);
  const bg = ctx.createLinearGradient(-11, -16, 12, 16); bg.addColorStop(0, "#96748b"); bg.addColorStop(0.5, "#334155"); bg.addColorStop(1, "#1e293b");
  ctx.fillStyle = bg; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(-11, -16.5, 22, 33, 8); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-2, -7); ctx.lineTo(6, 0); ctx.lineTo(-2, 7); ctx.stroke();
  new Array(-1, 1).forEach(sd => { ctx.fillStyle = "#475596"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(-1, sd * 16.5, 6.8, 5.2, 0, 0, 6.283); ctx.fill(); ctx.stroke(); });
  ctx.fillStyle = "#334155"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(4, 0, 8.8, 8.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.moveTo(2, -8); ctx.lineTo(-4, -14); ctx.lineTo(6, -7); ctx.moveTo(2, 8); ctx.lineTo(-4, 14); ctx.lineTo(6, 7); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#38bdf8"; ctx.fillRect(7.5, -4.5, 3.2, 9); ctx.restore();
}
function drawTarkusAllyModel(ctx, armReach) {
  const rch = armReach || 10; ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.beginPath(); ctx.ellipse(-2, 4, 27, 25, 0, 0, 6.283); ctx.fill();
  new Array(-1, 1).forEach(sd => {
    const wy = sd * 21.5, ext = sd > 0 ? rch : rch * 0.96;
    ctx.fillStyle = "#a19607"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-3, wy - 5.8, 14 + ext * 0.5, 11.6, 5); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(8 + ext * 0.5, wy - 5.0, 12 + ext * 0.5, 10.0, 4.2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(10 + ext * 0.4, wy - 5); ctx.lineTo(14 + ext * 0.4, wy + 5); ctx.stroke();
    ctx.fillStyle = "#27272a"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(20 + ext, wy, 5.4, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.roundRect(-14, -21, 28, 42, 10); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#27272a"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(-10, -18); ctx.lineTo(10, 18); ctx.moveTo(-10, 18); ctx.lineTo(10, -18); ctx.stroke();
  ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.7;
  ctx.beginPath(); ctx.moveTo(22 + rch, 15); ctx.lineTo(58 + rch, 17); ctx.lineTo(96 + rch, 21); ctx.lineTo(58 + rch, 25); ctx.lineTo(22 + rch, 27); ctx.closePath(); ctx.fill(); ctx.stroke();
  new Array(-1, 1).forEach(sd => { ctx.fillStyle = "#334155"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(-2, sd * 21.5, 8.5, 6.8, 0, 0, 6.283); ctx.fill(); ctx.stroke(); });
  ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(5, 0, 10.5, 9.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.moveTo(3, -9.5); ctx.lineTo(-5, -18); ctx.lineTo(8, -8); ctx.moveTo(3, 9.5); ctx.lineTo(-5, 18); ctx.lineTo(8, 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(10.5, -3.5, 2.2, 0, 6.283); ctx.arc(10.5, 3.5, 2.2, 0, 6.283); ctx.fill(); ctx.restore();
}
function drawPart3DioModel(ctx, standExtend, barraging, isPhase2 = false) {
  const isDioSelf = (typeof state !== "undefined" && state.player && state.player.dioSelfCastTimer > 0); const armFwd = (standExtend > 0 || barraging || isDioSelf) ? 16 : 5;
  const jacketCol = isPhase2 ? "#1e1b4b" : "#eab308";

  // 1. Golden-Yellow Jacket Sleeves (or Muscular Tan Arms in Phase 2) + Coiled Golden-Green Forearm Bands & Hands
  const _ka = (typeof getDioP3KnifeAnim === "function") ? getDioP3KnifeAnim() : null;
  [[-1, armFwd], [1, armFwd]].forEach(([side, baseReach]) => {
    let reach = baseReach, rot = 0;
    if (_ka) {
      if (side === 1) {
        rot = _ka.t < 0.30 ? Math.min(1.25, (_ka.t / 0.16) * 1.25) : (_ka.t < 0.46 ? 1.25 - ((_ka.t - 0.30) / 0.16) * 1.95 : -0.70 * Math.max(0, 1 - (_ka.t - 0.46) / 0.25));
      } else {
        rot = _ka.t < 0.56 ? -Math.min(1.25, (_ka.t / 0.16) * 1.25) : (_ka.t < 0.72 ? -1.25 + ((_ka.t - 0.56) / 0.16) * 1.95 : 0.70 * Math.max(0, 1 - (_ka.t - 0.72) / 0.12));
      }
      reach = 11;
    }
    ctx.save(); ctx.translate(-2, side * 19.5); ctx.rotate(rot);
    ctx.fillStyle = isPhase2 ? "#fed7aa" : "#eab308";
    ctx.strokeStyle = isPhase2 ? "#9a3412" : "#713f12";
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-3, -4.4, 14 + reach, 8.8, 4); ctx.fill(); ctx.stroke();
    for (let b = 0; b < 3; b++) {
      ctx.fillStyle = b % 2 === 0 ? "#16a34a" : "#facc15";
      ctx.fillRect(4 + reach + b * 2.2, -4.2, 1.8, 8.4);
    }
    ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(12 + reach, 0, 4.4, 0, Math.PI * 2); ctx.fill();
    if (typeof drawDioP3HandProps === "function") drawDioP3HandProps(ctx, side, reach);
    ctx.restore();
  });

  // 2. Emerald-Green Heart Belt & Trailing Green Hip Straps
  ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-6, -16); ctx.quadraticCurveTo(-18, -22, -26, -15);
  ctx.moveTo(-6, 16); ctx.quadraticCurveTo(-18, 22, -26, 15);
  ctx.stroke();

  // 3. Cropped Golden-Yellow Jacket + Jet-Black Sleeveless High-Neck Bodysuit + Studded Black Choker
  // Cropped golden jacket outer shell & broad sculpted shoulders
  if (!isPhase2) {
    const jGrad = ctx.createLinearGradient(-12, 0, 12, 0);
    jGrad.addColorStop(0, "#ca8a04");
    jGrad.addColorStop(0.55, "#eab308");
    jGrad.addColorStop(1, "#facc15");
    ctx.fillStyle = jGrad; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-11, -21, 22, 42, 8); ctx.fill(); ctx.stroke();
    // Sculpted golden shoulder pads
    ctx.fillStyle = "#facc15";
    ctx.beginPath(); ctx.arc(-2, -19.5, 6.8, 0, Math.PI * 2); ctx.arc(-2, 19.5, 6.8, 0, Math.PI * 2); ctx.fill(); } else { ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#9a3412"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-11, -20, 22, 40, 8); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(-1, -18.5, 6.5, 0, Math.PI * 2); ctx.arc(-1, 18.5, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-10, -14, 21, 28, 6); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-9, -12); ctx.lineTo(9, -12); ctx.moveTo(-9, 12); ctx.lineTo(9, 12); ctx.stroke();
  }
  // Jet-black high-neck sleeveless bodysuit center panel
  ctx.fillStyle = "#090d16";
  ctx.beginPath(); ctx.roundRect(-10, -10.5, 21, 21, 5); ctx.fill();
  // Studded black choker collar with golden studs
  ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(4, 0, 10.2, -1.2, 1.2); ctx.stroke();
  ctx.fillStyle = "#facc15";
  [-0.75, -0.25, 0.25, 0.75].forEach(sa => {
    ctx.beginPath(); ctx.arc(4 + Math.cos(sa) * 10.2, Math.sin(sa) * 10.2, 1.3, 0, Math.PI * 2); ctx.fill();
  });
  // Emerald-green heart buckle at waist
  ctx.fillStyle = "#16a34a";
  ctx.beginPath(); ctx.arc(-8.5, 0, 3.8, 0, Math.PI * 2); ctx.fill();

  // 4. Head + Wild Spiky Golden-Blonde Hair + Green Headband with Central Green Heart Crest
  ctx.fillStyle = "#fed7aa";
  ctx.beginPath(); ctx.arc(5.5, 0, 8.8, 0, Math.PI * 2); ctx.fill();
  // Wild spiky golden-blonde locks sweeping back & framing face
  ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#a19607"; ctx.lineWidth = 1.2;
  for (let s = -4; s <= 4; s++) {
    const sa = Math.PI + s * 0.34;
    const spikeLen = (s % 2 === 0) ? 18.5 : 15.5;
    ctx.beginPath();
    ctx.moveTo(2 + Math.cos(sa - 0.22) * 8.5, Math.sin(sa - 0.22) * 8.5);
    ctx.lineTo(2 + Math.cos(sa) * spikeLen, Math.sin(sa) * spikeLen);
    ctx.lineTo(2 + Math.cos(sa + 0.22) * 8.5, Math.sin(sa + 0.22) * 8.5);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = "#fde047";
  ctx.beginPath(); ctx.arc(3.5, 0, 9.2, 1.35, 4.93); ctx.fill();
  // Signature emerald-green headband & central green heart emblem on forehead
  ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.arc(5.2, 0, 8.9, -1.15, 1.15); ctx.stroke();
  ctx.fillStyle = "#22c55e"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.arc(13.2, -1.6, 2.0, 0, Math.PI * 2); ctx.arc(13.2, 1.6, 2.0, 0, Math.PI * 2);
  ctx.moveTo(14.0, -3.2); ctx.lineTo(10.6, 0); ctx.lineTo(14.0, 3.2);
  ctx.fill(); ctx.stroke();
}
window.drawSteelBearingProjectile = function(ctx, x, y, ang, sc = 1.0, frozen = false, accent = "#38bdf8") {
  const t = performance.now() * 0.018;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(sc, sc);
  if (frozen) {
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 15 + Math.sin(t) * 2, 0, 6.283); ctx.stroke();
    ctx.setLineDash([5, 5]); ctx.strokeStyle = "rgba(56,189,248,0.96)"; ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(185, 0); ctx.stroke(); ctx.setLineDash([]);
  } else {
    const wg = ctx.createLinearGradient(-96, 0, 6, 0); wg.addColorStop(0, "rgba(56,189,248,0)"); wg.addColorStop(0.96, accent); wg.addColorStop(1, "#ffffff");
    ctx.strokeStyle = wg; ctx.lineWidth = 6.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-96, 0); ctx.lineTo(4, 0); ctx.stroke();
    [-1, 1].forEach(sd => { ctx.strokeStyle = "rgba(224,242,254,0.96)"; ctx.lineWidth = 1.5; ctx.beginPath(); for (let s = 0; s <= 10; s++) { const px = -s * 5.4, py = Math.sin(t * 1.6 + s * 0.85) * 5.2 * sd * (1 - s * 0.06); if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke(); });
    ctx.strokeStyle = "rgba(255,255,255,0.78)"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.moveTo(-9, -12); ctx.lineTo(9.5, 0); ctx.lineTo(-9, 12); ctx.stroke();
  }
  const bg = ctx.createRadialGradient(-2.4, -2.4, 0.8, 0, 0, 7.2);
  bg.addColorStop(0, "#ffffff"); bg.addColorStop(0.38, "#e2e8f0"); bg.addColorStop(0.76, "#96748b"); bg.addColorStop(1, "#1e293b");
  ctx.fillStyle = bg; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, 0, 6.8, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = accent; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(0, 0, 7.6, -1.1, 1.1); ctx.stroke();
  ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(-2.2, -2.2, 1.9, 0, 6.283); ctx.fill();
  ctx.restore();
};
function drawJotaroModel(ctx, standExtend, barraging) {
  const isP4 = (typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved("jotaro")); const _ja = (isP4 && typeof state !== "undefined" && state && state.player && state.player._jp4Anim) ? state.player._jp4Anim : null;
  
  const isRes = (_ja && _ja.type === "resume"), resSnap = (isRes && _ja.t < 0.24);
  const coatWave = Math.sin(performance.now() * (isRes ? 0.026 : 0.009)) * (isRes ? 10.5 : 5); if (_ja && _ja.type === "gut") ctx.translate(6, 0); const armFwd = (_ja && _ja.type === "gut") ? 18 : ((standExtend > 0 || barraging) ? 9 : 4);
  ctx.fillStyle = isP4 ? "#c084fc" : "#d6d3d1";
  ctx.beginPath();
  ctx.moveTo(-4, -17); ctx.quadraticCurveTo(-22, -23 + coatWave * 0.5, -34, -14 + coatWave);
  ctx.lineTo(-27, 0); ctx.lineTo(-34, 14 - coatWave);
  ctx.quadraticCurveTo(-22, 23 - coatWave * 0.5, -4, 17);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = isP4 ? "#f8fafc" : "#171717"; ctx.strokeStyle = isP4 ? "#475596" : "#090d16"; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-3, -15); ctx.quadraticCurveTo(-20, -21 + coatWave * 0.5, -31, -12 + coatWave);
  ctx.lineTo(-28, 0); ctx.lineTo(-31, 12 - coatWave);
  ctx.quadraticCurveTo(-20, 21 - coatWave * 0.5, -3, 15);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  const _ka = (typeof getDioP3KnifeAnim === "function") ? getDioP3KnifeAnim() : null;
  const armL = _ka ? (_ka.t < 0.56 ? -6 : (_ka.t < 0.74 ? 22 : 7)) : armFwd;
  const armR = isRes ? (resSnap ? 19 : -3) : ((_ja && _ja.type === "cap") ? -5 : (_ka ? (_ka.t < 0.30 ? -6 : (_ka.t < 0.48 ? 22 : 7)) : armFwd));
  new Array(new Array(-1, armL), new Array(1, armR)).forEach(([side, reach]) => {
    const ay = (side === 1 && isRes && !resSnap) ? 10.5 : (side * 20.5);
    ctx.fillStyle = isP4 ? "#f1f5f9" : "#1c1917"; ctx.strokeStyle = isP4 ? "#475596" : "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-5, ay - 4.4, 13 + reach, 8.8, 4); ctx.fill(); ctx.stroke();
    if (isP4) {
      ctx.fillStyle = "#fde047"; ctx.fillRect(3.5 + reach, ay - 4.0, 4.2, 8.0);
      ctx.fillStyle = "#7c3aed"; ctx.fillRect(5.2 + reach, ay - 3.8, 2.0, 7.6);
    } else {
      ctx.fillStyle = "#facc15";
      ctx.beginPath(); ctx.arc(3 + reach, ay + side * 2.2, 1.3, 0, Math.PI * 2); ctx.arc(6 + reach, ay + side * 2.2, 1.3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#fed7aa";
    ctx.beginPath(); ctx.arc(10 + reach, ay, 4.4, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = isP4 ? "#f8fafc" : "#171717"; ctx.strokeStyle = isP4 ? "#475596" : "#090d16"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(-12, -21, 24, 42, 7.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = isP4 ? "#e2e8f0" : "#296966";
  ctx.beginPath(); ctx.arc(-2, -19, 7.2, 0, Math.PI * 2); ctx.arc(-2, 19, 7.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = isP4 ? "#0f172a" : "#6b7296";
  ctx.beginPath(); ctx.moveTo(11, -7.5); ctx.lineTo(11, 7.5); ctx.lineTo(1, 5); ctx.lineTo(1, -5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = isP4 ? "#7c3aed" : "#e7e5e4";
  ctx.beginPath(); ctx.moveTo(10, 5); ctx.lineTo(3, 13); ctx.lineTo(0, 10); ctx.lineTo(8, 3); ctx.closePath(); ctx.fill();
  if (isP4) {
    ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#7c3aed"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(7.5, 0, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(9, -6.5); ctx.quadraticCurveTo(13.5, -2.5, 9.5, 1.5); ctx.stroke();
    ctx.fillStyle = "#fde047";
    new Array(new Array(10.5, -5.5), new Array(12.0, -3.2), new Array(11.8, -0.8), new Array(10.2, 1.2)).forEach(([cx, cy]) => {
      ctx.beginPath(); ctx.arc(cx, cy, 1.6, 0, Math.PI * 2); ctx.fill();
    });
  }
  ctx.fillStyle = "#facc15";
  ctx.beginPath(); ctx.arc(10.5, -10.5, 1.5, 0, Math.PI * 2); ctx.arc(10.5, -7.8, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#fed7aa";
  ctx.beginPath(); ctx.arc(5.5, 0, 8.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = isP4 ? "#f8fafc" : "#090d16"; ctx.strokeStyle = isP4 ? "#475596" : "#296966"; ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(11, -9.5); ctx.lineTo(-4, -10.5); ctx.lineTo(-14, -8); ctx.lineTo(-10, -3); ctx.lineTo(-15, 0); ctx.lineTo(-10, 3); ctx.lineTo(-14, 8); ctx.lineTo(-4, 10.5); ctx.lineTo(11, 9.5);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  if (isP4) {
    ctx.fillStyle = "#1e293b";
    ctx.beginPath(); ctx.moveTo(-7, -7); ctx.lineTo(-14, -8); ctx.lineTo(-10, -3); ctx.lineTo(-15, 0); ctx.lineTo(-10, 3); ctx.lineTo(-14, 8); ctx.lineTo(-7, 7); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = isP4 ? "#f1f5f9" : "#171717";
  ctx.beginPath(); ctx.ellipse(11.5, 0, 5.2, 8.2, 0, -Math.PI * 0.48, Math.PI * 0.48); ctx.fill();
  ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.arc(10.5, -4.2, 2.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillRect(8.8, 1.8, 3.6, 3.6);
}
function drawJosukeModel(ctx, standExtend, barraging) {
  const armFwd = (standExtend > 0 || barraging) ? 9 : 4;
  // 1. Midnight-Purple Gakuran Sleeves, Golden Wrist Cuffs & Hands
  const _ka = (typeof getDioP3KnifeAnim === "function") ? getDioP3KnifeAnim() : null; const armL = _ka ? (_ka.t < 0.56 ? -6 : (_ka.t < 0.74 ? 22 : 7)) : armFwd; const armR = _ka ? (_ka.t < 0.30 ? -6 : (_ka.t < 0.48 ? 22 : 7)) : armFwd; [[-1, armL], [1, armR]].forEach(([side, reach]) => {
    const ay = side * 20;
    ctx.fillStyle = "#1e1b4b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-5, ay - 4.2, 13 + reach, 8.4, 4); ctx.fill(); ctx.stroke();
    // Signature golden-amber wrist cuff band
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(5 + reach, ay - 4.0, 3.2, 8.0);
    // Hand
    ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(10 + reach, ay, 4.4, 0, Math.PI * 2); ctx.fill(); 
  });

  // 2. Deep Midnight-Purple Gakuran School Coat Torso
  const coatGrad = ctx.createLinearGradient(-12, 0, 12, 0);
  coatGrad.addColorStop(0, "#0f0c29");
  coatGrad.addColorStop(0.55, "#1e1b4b");
  coatGrad.addColorStop(1, "#312e81");
  ctx.fillStyle = coatGrad; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(-12, -20, 24, 40, 7); ctx.fill(); ctx.stroke();

  // Open White-Lined Collar Lapels & Golden-Yellow Zippered Inner Shirt
  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.moveTo(11, -11); ctx.lineTo(11, 11); ctx.lineTo(1, 7); ctx.lineTo(-1, 0); ctx.lineTo(1, -7);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#facc15";
  ctx.beginPath();
  ctx.moveTo(10, -7.5); ctx.lineTo(10, 7.5); ctx.lineTo(2, 5); ctx.lineTo(1, 0); ctx.lineTo(2, -5);
  ctx.closePath();
  ctx.fill();
  // Twin vertical zipper tracks on yellow shirt
  ctx.strokeStyle = "#a19607"; ctx.lineWidth = 1.1; ctx.setLineDash([1.5, 1.5]);
  ctx.beginPath(); ctx.moveTo(2, -4.5); ctx.lineTo(9, -5.5); ctx.moveTo(2, 4.5); ctx.lineTo(9, 5.5); ctx.stroke();
  ctx.setLineDash([]);

  // 3. Signature Gold Emblems: Peace-Sign Pin (Right Lapel), Large Heart Pin (Left Lapel), & Twin Collar Hearts
  // Right chest golden circular Peace-Sign emblem
  ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.arc(6.5, -13.5, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2.5, -13.5); ctx.lineTo(10.5, -13.5); ctx.moveTo(6.5, -13.5); ctx.lineTo(3.8, -16.2); ctx.moveTo(6.5, -13.5); ctx.lineTo(3.8, -10.8); ctx.stroke();
  // Left chest large golden Heart emblem
  ctx.fillStyle = "#facc15";
  ctx.beginPath();
  ctx.arc(7.5, 11.8, 2.5, 0, Math.PI * 2); ctx.arc(7.5, 15.2, 2.5, 0, Math.PI * 2);
  ctx.moveTo(8.5, 9.5); ctx.lineTo(3.2, 13.5); ctx.lineTo(8.5, 17.5);
  ctx.fill(); ctx.stroke();
  // Twin small golden hearts on high right collar
  ctx.fillStyle = "#fde047";
  ctx.beginPath(); ctx.arc(10.5, -8.5, 1.4, 0, Math.PI * 2); ctx.arc(10.5, -5.8, 1.4, 0, Math.PI * 2); ctx.fill();

  // 4. Head + Sculpted Dark Indigo-Purple Pompadour with Violet Sheen & Nape Point
  ctx.fillStyle = "#fed7aa";
  ctx.beginPath(); ctx.arc(4.5, 0, 8.8, 0, Math.PI * 2); ctx.fill();
  // Back hair & sharp nape spike
  ctx.fillStyle = "#090d16";
  ctx.beginPath();
  ctx.moveTo(2, -9.2); ctx.lineTo(-10, -7); ctx.lineTo(-13.5, -3); ctx.lineTo(-10, 0); ctx.lineTo(-10, 7); ctx.lineTo(2, 9.2);
  ctx.closePath();
  ctx.fill();
  // Sculpted rounded pompadour sweeping forward over forehead with violet highlight
  const pompGrad = ctx.createLinearGradient(-4, 0, 17, 0);
  pompGrad.addColorStop(0, "#090d16");
  pompGrad.addColorStop(0.6, "#1e1b4b");
  pompGrad.addColorStop(1, "#4c1d95");
  ctx.fillStyle = pompGrad; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(6.5, 0, 10.5, 7.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Subtle violet pompadour sheen ridges
  ctx.strokeStyle = "#7c3aed"; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(1, -3.5); ctx.quadraticCurveTo(8, -4.5, 14, -2); ctx.moveTo(1, 3.5); ctx.quadraticCurveTo(8, 4.5, 14, 2); ctx.stroke();
}
function drawKiraModel(ctx, standExtend, barraging) {
  ctx.save();
  const isKos = (typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved("kira"));
  const p0 = (typeof state !== "undefined") ? state.player : null;
  const ka = (isKos && p0 && p0._kosAnim) ? p0._kosAnim : null;
  const isThumb = ka && ka.type === "thumb";
  const isSmash = ka && ka.type === "smash";
  const isClick = ka && ka.type === "click";
  const smashDip = isSmash ? Math.cos(((ka.t * 3.6) % 1) * Math.PI * 2) : 0;
  if (isSmash) {
    ctx.translate(smashDip > 0 ? 5 : -2, 0);
    ctx.scale(smashDip > 0 ? 1.08 : 0.96, smashDip > 0 ? 0.92 : 1.04);
  }
  new Array(-1, 1).forEach(side => {
    const ay = side * (isSmash ? 14.5 : 19.5);
    ctx.save(); ctx.translate(0, ay);
    if (isThumb && side === 1) {
      ctx.rotate(-0.18);
      ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-2, -4.0, 18, 8.0, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7c3aed"; ctx.fillRect(12, -3.8, 3.6, 7.6);
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(18.5, 0, 4.2, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(17.5, -8.5, 3.4, 7.5, 1.6); ctx.fill(); ctx.stroke();
    } else if (isThumb && side === -1) {
      ctx.rotate(0.28);
      ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-2, -4.0, 14, 8.0, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(11, -3.5, 7.5, 7.0, 2); ctx.fill(); ctx.stroke();
    } else if (isSmash && side === 1) {
      const reach = smashDip > 0 ? 22 : 14;
      ctx.rotate(-0.22);
      ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-2, -4.4, reach, 8.8, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7c3aed"; ctx.fillRect(reach - 4, -4.0, 3.5, 8.0);
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(reach + 3.2, -1.5, 4.8, 0, 6.283); ctx.fill(); ctx.stroke();
    } else if (isSmash && side === -1) {
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(4, -5.0, 12, 9.5, 4.5); ctx.fill(); ctx.stroke();
      ctx.rotate(0.42);
      ctx.fillStyle = "#f1f5f9"; ctx.beginPath(); ctx.roundRect(-1, -3.8, 12, 7.6, 3.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(12.2, 1.5, 4.0, 0, 6.283); ctx.fill(); ctx.stroke();
    } else if (isClick && side === 1) {
      ctx.rotate(-0.12);
      ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-2, -4.2, 16, 8.4, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(16.5, 0, 4.4, 0, 6.283); ctx.fill(); ctx.stroke();
      
    } else {
      const ag = ctx.createLinearGradient(-2, 0, 13, 0);
      ag.addColorStop(0, isKos ? "#cbd5e1" : "#96a5fa"); ag.addColorStop(1, isKos ? "#f8fafc" : "#dbeafe");
      ctx.fillStyle = ag; ctx.strokeStyle = isKos ? "#334155" : "#1e3a8a"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-3, -4.2, 13, 8.4, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = isKos ? "#7c3aed" : "#22c55e"; ctx.strokeStyle = isKos ? "#3b0796" : "#14532d"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(7.5, -4.0, 3.8, 8.0, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(13.2, 0, 4.0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  });
  if (isThumb) {
    ctx.save();
    ctx.strokeStyle = "rgba(110,231,183,0.82)"; ctx.lineWidth = 1.8; ctx.setLineDash(new Array(6, 5));
    ctx.beginPath(); ctx.moveTo(19, 10); ctx.lineTo(250, 0); ctx.moveTo(19, -8); ctx.lineTo(250, 0); ctx.stroke();
    ctx.setLineDash(new Array());
    ctx.strokeStyle = "rgba(250,204,21,0.9)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(19, 10, 18, -0.35, 0.35); ctx.stroke();
    ctx.restore();
  }
  const coatGrad = ctx.createLinearGradient(-12, 0, 12, 0);
  if (isKos) { coatGrad.addColorStop(0, "#cbd5e1"); coatGrad.addColorStop(0.55, "#f1f5f9"); coatGrad.addColorStop(1, "#ffffff"); }
  else { coatGrad.addColorStop(0, "#96a5fa"); coatGrad.addColorStop(0.55, "#bfdbfe"); coatGrad.addColorStop(1, "#eff6ff"); }
  ctx.fillStyle = coatGrad; ctx.strokeStyle = isKos ? "#334155" : "#1e3a8a"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(-12, -20, 24, 40, 7.5); ctx.fill(); ctx.stroke();
  new Array(-1, 1).forEach(sd => {
    ctx.fillStyle = isKos ? "#e2e8f0" : "#93c5fd"; ctx.strokeStyle = isKos ? "#475596" : "#1e40af"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(-1, sd * 17.5, 6.2, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = isKos ? "#16a34a" : "#1e293b";
    ctx.beginPath(); ctx.arc(4.5, sd * 10.5, 1.5, 0, 6.283); ctx.arc(-1.5, sd * 11.5, 1.5, 0, 6.283); ctx.fill();
  });
  ctx.fillStyle = isKos ? "#7c3aed" : "#dbeafe"; ctx.strokeStyle = isKos ? "#3b0796" : "#1e40af"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(11, -11.5); ctx.lineTo(11, 11.5); ctx.lineTo(1, 7.5); ctx.lineTo(-1, 0); ctx.lineTo(1, -7.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = isKos ? "#15803d" : "#22c55e";
  ctx.beginPath(); ctx.moveTo(10.5, -7.5); ctx.lineTo(10.5, 7.5); ctx.lineTo(2, 5); ctx.lineTo(1, 0); ctx.lineTo(2, -5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = isKos ? "#14532d" : "#090d16";
  ctx.beginPath(); ctx.moveTo(2.5, -1.8); ctx.lineTo(10.5, -1.2); ctx.lineTo(10.5, 1.2); ctx.lineTo(2.5, 1.8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#facc15";
  ctx.beginPath(); ctx.arc(5.5, 0, 1.2, 0, 6.283); ctx.arc(8.5, 0, 1.2, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(isSmash ? 8.0 : 5.5, 0, 8.6, 0, 6.283); ctx.fill(); ctx.stroke();
  const hairGrad = ctx.createLinearGradient(-11, 0, 9, 0);
  if (isKos) { hairGrad.addColorStop(0, "#cbd5e1"); hairGrad.addColorStop(0.5, "#f8fafc"); hairGrad.addColorStop(1, "#ffffff"); }
  else { hairGrad.addColorStop(0, "#ca8a04"); hairGrad.addColorStop(0.5, "#eab308"); hairGrad.addColorStop(1, "#fef08a"); }
  ctx.fillStyle = hairGrad; ctx.strokeStyle = isKos ? "#0f172a" : "#713f12"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(8.5, 0); ctx.quadraticCurveTo(7.2, -3.6, 8.8, -6.8); ctx.quadraticCurveTo(3.5, -10.8, -6.5, -9.2);
  ctx.lineTo(-10.5, -6.2); ctx.lineTo(-9.2, -2.5); ctx.lineTo(-11.5, 0); ctx.lineTo(-9.2, 2.5); ctx.lineTo(-10.5, 6.2); ctx.lineTo(-6.5, 9.2);
  ctx.quadraticCurveTo(3.5, 10.8, 8.8, 6.8); ctx.quadraticCurveTo(7.2, 3.6, 8.5, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = isKos ? "#0f172a" : "#a19607"; ctx.lineWidth = isKos ? 1.8 : 1.1;
  ctx.beginPath(); ctx.moveTo(6.2, -4.5); ctx.quadraticCurveTo(0, -6.5, -7.8, -5.2); ctx.moveTo(6.8, 0); ctx.lineTo(-9.2, 0); ctx.moveTo(6.2, 4.5); ctx.quadraticCurveTo(0, 6.5, -7.8, 5.2); ctx.stroke();
  ctx.fillStyle = isKos ? "#f8fafc" : "#fde047"; ctx.strokeStyle = isKos ? "#0f172a" : "#713f12"; ctx.lineWidth = 1.2;
  new Array(new Array(6.2, -6.2, 12.0, -4.2, 5.5, -3.2), new Array(7.2, -1.8, 13.4, 0.0, 7.2, 1.8), new Array(6.2, 6.2, 12.0, 4.2, 5.5, 3.2)).forEach(b => {
    ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[2], b[3]); ctx.lineTo(b[4], b[5]); ctx.closePath(); ctx.fill(); ctx.stroke();
  });
  ctx.restore();
}
function drawKillerQueenStand(ctx, sx, sy, angle, barraging, standExtend, pulse, scale = 1.0) {
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(angle + (barraging ? pulse * 0.14 : 0));
  ctx.scale(scale, scale);
  ctx.globalAlpha = (standExtend > 0 || barraging) ? 0.97 : 0.92;
  ctx.shadowColor = "#f472b6";
  ctx.shadowBlur = barraging ? 24 : 14;
  if (barraging) {
    const ph = performance.now() * 0.022;
    [-1, 1].forEach(side => {
      const sw = Math.sin(ph + side * 1.1) * 4.5, yOff = side * 7.5;
      ctx.save(); ctx.translate(-7, yOff); ctx.rotate(side * -0.18 + sw * 0.03);
      ctx.fillStyle = "#f9a8d4"; ctx.strokeStyle = "#831843"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-8, -4.0, 9, 8.0, 3.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(-17 + sw * 0.3, -3.5, 10, 7.0, 3.0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(-8, 0, 3.4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
  }
  const _m1 = getM1PunchOffsets(standExtend, barraging, pulse, 4, 24, 38);
  const leftReach = _m1.l, rightReach = _m1.r;
  // 1. Sleek, Athletic Pastel-Pink Torso (Tapered back so zero hunchback!)
  const kqGrad = ctx.createLinearGradient(-10, 0, 12, 0);
  kqGrad.addColorStop(0, "#f472b6"); kqGrad.addColorStop(0.5, "#fbcfe8"); kqGrad.addColorStop(1, "#fdf2f8");
  ctx.fillStyle = kqGrad; ctx.strokeStyle = "#831843"; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(8, -16.5);
  ctx.quadraticCurveTo(12, 0, 8, 16.5);
  ctx.lineTo(-7, 13.5);
  ctx.quadraticCurveTo(-10, 0, -7, -13.5);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // Sculpted pectoral plates & collarbone line
  ctx.fillStyle = "#fdf2f8"; ctx.strokeStyle = "#db2777"; ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(1, -13.5, 8.5, 12, 3.5);
  ctx.roundRect(1, 1.5, 8.5, 12, 3.5);
  ctx.fill(); ctx.stroke();
  // Slim black & gold skull belt tucked cleanly at waist
  ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.roundRect(-8.5, -11, 3.5, 22, 1.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(-6.8, 0, 3.0, 0, Math.PI * 2); ctx.fill();
  // 2. Athletic Pastel-Pink Arms + Gold Sunburst Shoulder Emblems + Studded Black Leather Gloves
  [[-1, leftReach], [1, rightReach]].forEach(([side, reach]) => {
    const ay = side * 17.5;
    ctx.save(); ctx.translate(0, ay);
    ctx.fillStyle = kqGrad; ctx.strokeStyle = "#831843"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(0, -4.0, 11 + reach, 8.0, 3.8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#52525b"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.roundRect(5 + reach, -4.2, 8.5, 8.4, 2.8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(8.2 + reach, 0, 2.0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e2e8f0";
    new Array(-2.2, 0, 2.2).forEach(ky => { ctx.beginPath(); ctx.arc(12.2 + reach, ky, 0.9, 0, Math.PI * 2); ctx.fill(); });
    // Sleek rounded shoulder with gold sunburst medallion
    ctx.fillStyle = "#fbcfe8"; ctx.strokeStyle = "#831843"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(-1, 0, 6.0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.arc(-1, 0, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  });
  // 3. Bird's-Eye Sculpted Cat-Eared Head (Upright Ears Seen From Above)
  ctx.fillStyle = "#fdf2f8"; ctx.strokeStyle = "#831843"; ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.ellipse(4.5, 0, 9.2, 7.8, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  // Two upright cat ears viewed from directly above on left & right temples
  new Array(-1, 1).forEach(sd => {
    ctx.save(); ctx.translate(3.0, sd * 6.8); ctx.rotate(sd * 0.22);
    ctx.fillStyle = "#fbcfe8"; ctx.strokeStyle = "#831843"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(4.2, 0);
    ctx.lineTo(-3.8, -sd * 2.6);
    ctx.lineTo(-5.2, sd * 1.4);
    ctx.lineTo(1.8, sd * 2.8);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Dark inner ear cavity facing forward-upward
    ctx.fillStyle = "#9d174d";
    ctx.beginPath();
    ctx.moveTo(2.8, sd * 0.3);
    ctx.lineTo(-2.4, -sd * 1.2);
    ctx.lineTo(-1.8, sd * 1.3);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  });
  // Sleek forward-facing feline eyes with vertical slit pupils
  ctx.fillStyle = "#db2777";
  ctx.beginPath(); ctx.ellipse(10.0, -3.1, 2.2, 1.4, -0.2, 0, Math.PI * 2); ctx.ellipse(10.0, 3.1, 2.2, 1.4, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#18181b";
  ctx.fillRect(9.7, -4.1, 0.7, 2.0); ctx.fillRect(9.7, 2.1, 0.7, 2.0);
  ctx.restore();
}
function drawCrazyDiamondStand(ctx, sx, sy, angle, barraging, standExtend, pulse, scale = 1.0) {
  ctx.save();
  ctx.translate(sx - Math.cos(angle) * 10, sy - Math.sin(angle) * 10);
  ctx.rotate(angle + (barraging ? pulse * 0.14 : 0));
  ctx.scale(scale, scale);
  ctx.globalAlpha = (standExtend > 0 || barraging) ? 0.97 : 0.84;
  ctx.shadowColor = "#f472b6";
  ctx.shadowBlur = barraging ? 26 : 16;
  if (barraging) {
    const ph = performance.now() * 0.022;
    [-1, 1].forEach(side => {
      const sw = Math.sin(ph + side * 1.1) * 4.5, yOff = side * 8.5;
      ctx.save(); ctx.translate(-8, yOff); ctx.rotate(side * -0.18 + sw * 0.03);
      ctx.fillStyle = "#db2777"; ctx.strokeStyle = "#831843"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-9, -4.4, 10, 8.8, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(-19 + sw * 0.3, -3.8, 11, 7.6, 3.2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#bae6fd"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(-25 + sw * 0.4, -4.0, 7.5, 8.0, 2.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7dd3fc"; ctx.beginPath(); ctx.arc(-9, 0, 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
  }
  const isDonutPose = (typeof isDioP3DonutImpaling === "function" && isDioP3DonutImpaling() && scale === 1.0); const isPunching = (barraging || standExtend > 0 || isDonutPose);
  const _m1 = getM1PunchOffsets(standExtend, barraging, pulse, 6, 30, 46);
  const leftReach = _m1.l, rightReach = _m1.r;

  // 1. Sculpted Rose-Pink Core Torso + Ice-Blue Segmented Chest & Heart Plates
  const pinkGrad = ctx.createLinearGradient(-14, 0, 14, 0);
  pinkGrad.addColorStop(0, "#9d174d");
  pinkGrad.addColorStop(0.55, "#db2777");
  pinkGrad.addColorStop(1, "#f472b6");
  ctx.fillStyle = pinkGrad;
  ctx.strokeStyle = "#500724";
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.roundRect(-13, -22, 26, 44, 8);
  ctx.fill();
  ctx.stroke();

  // Twin Glossy Ice-Blue Pectoral Armor Plates
  const iceGrad = ctx.createLinearGradient(-4, 0, 14, 0);
  iceGrad.addColorStop(0, "#7dd3fc");
  iceGrad.addColorStop(0.5, "#bae6fd");
  iceGrad.addColorStop(1, "#f0f9ff");
  ctx.fillStyle = iceGrad;
  ctx.strokeStyle = "#0396a1";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(1, -16, 11.5, 14.5, 4.5);
  ctx.roundRect(1, 1.5, 11.5, 14.5, 4.5);
  ctx.fill();
  ctx.stroke();

  // Central Ice-Blue Heart Emblem on Sternum & Slate-Blue Heart at Waist
  ctx.fillStyle = "#bae6fd";
  ctx.beginPath();
  ctx.arc(3.5, -2.5, 3.3, 0, Math.PI * 2);
  ctx.arc(3.5, 2.5, 3.3, 0, Math.PI * 2);
  ctx.moveTo(4, -5.5); ctx.lineTo(-2.5, 0); ctx.lineTo(4, 5.5);
  ctx.fill();
  ctx.fillStyle = "#96748b";
  ctx.beginPath();
  ctx.arc(-8.5, 0, 4.2, 0, Math.PI * 2);
  ctx.fill();

  // 2. Rose-Pink Muscular Arms + Ice-Blue Forearm Plates, Ribbed Cuffs & Silver-Plated Fists
  [[-1, leftReach], [1, rightReach]].forEach(([side, reach]) => { if (isDonutPose) { ctx.save(); if (side === -1) { ctx.translate(-6, -26); ctx.rotate(0.18); reach = 6; } else { ctx.translate(2, 0); reach = 14; } }
    const ay = isDonutPose ? 0 : (side * 21.5);
    // Rose-pink bicep with ice-blue outer armor strip
    ctx.fillStyle = "#db2777"; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-4, ay - 4.2, 11 + reach * 0.4, 8.4, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#bae6fd";
    ctx.fillRect(-1, ay + side * 1.5 - 1.4, 8 + reach * 0.35, 2.8);

    // Glossy ice-blue forearm armor + ribbed white wrist cuff
    const gx = 4 + reach * 0.42;
    ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(gx, ay - 4.8, 10 + reach * 0.55, 9.6, 3.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(gx + 8.5 + reach * 0.55, ay - 4.4, 2.8, 8.8);

    // Rose-pink fist with silver-blue backhand armor plate & dark knuckle studs
    const fx = gx + 12.5 + reach * 0.55;
    ctx.fillStyle = "#db2777"; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(fx, ay, isPunching ? 5.5 : 4.7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#bae6fd";
    ctx.beginPath(); ctx.arc(fx - 0.8, ay, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#334155";
    ctx.fillRect(fx + 3.0, ay - 3.4, 2.2, 6.8);
  });

  // 3. Spiked Ice-Blue Shoulder Pauldrons & Flexible Collar Tubes
  [-1, 1].forEach(side => {
    const py = side * 20.5;
    ctx.fillStyle = "#bae6fd"; ctx.strokeStyle = "#0396a1"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-8, py - 5.8, 17, 11.6, 5); ctx.fill(); ctx.stroke();
    // Signature shoulder armor spike
    ctx.fillStyle = "#e0f2fe";
    ctx.beginPath();
    ctx.moveTo(-2, py + side * 4.5);
    ctx.lineTo(-5, py + side * 10.5);
    ctx.lineTo(3, py + side * 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Flexible metallic collar cables
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-1, py * 0.72);
    ctx.quadraticCurveTo(3, py * 0.45, 6, py * 0.35);
    ctx.stroke();
  });

  // 4. Flat-Topped Heart-Shaped Ice-Blue Helmet + Slate Faceplate & Glowing Pink Eyes
  ctx.fillStyle = "#334155";
  ctx.beginPath(); ctx.arc(7.5, 0, 8.8, 0, Math.PI * 2); ctx.fill();

  // Heart-shaped flat-topped ice-blue crown
  ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#0396a1"; ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(15.5, 0);
  ctx.quadraticCurveTo(10, -12.5, -2.5, -12.5);
  ctx.quadraticCurveTo(-8.5, -12.5, -8.5, -5.5);
  ctx.quadraticCurveTo(-8.5, -1.5, -4.5, 0);
  ctx.quadraticCurveTo(-8.5, 1.5, -8.5, 5.5);
  ctx.quadraticCurveTo(-8.5, 12.5, -2.5, 12.5);
  ctx.quadraticCurveTo(10, 12.5, 15.5, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Central nasal guard & glowing magenta-pink eyes
  ctx.fillStyle = "#7dd3fc";
  ctx.beginPath(); ctx.moveTo(15.5, 0); ctx.lineTo(8, -4.2); ctx.lineTo(9.8, 0); ctx.lineTo(8, 4.2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#f43f5e";
  ctx.fillRect(10.5, -4.4, 3.2, 2.2);
  ctx.fillRect(10.5, 2.2, 3.2, 2.2);

  ctx.restore();
}
function drawStarPlatinumStand(ctx, sx, sy, angle, barraging, standExtend, pulse, scale = 1.0) {
  const isP4 = (typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved("jotaro"));
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(angle + (barraging ? pulse * 0.14 : 0)); ctx.scale(scale, scale); ctx.globalAlpha = (standExtend > 0 || barraging) ? 0.96 : 0.80; ctx.shadowColor = isP4 ? "#38bdf8" : "#8b5cf6"; ctx.shadowBlur = barraging ? 24 : 15;
  const isDonutPose = (typeof isDioP3DonutImpaling === "function" && isDioP3DonutImpaling() && scale === 1.0);
  const isPunching = (barraging || standExtend > 0 || isDonutPose);
  const _bp = window._spBeatPose; if (_bp && _bp.tRot) ctx.rotate(_bp.tRot); const _m1 = getM1PunchOffsets(standExtend, barraging, pulse, 6, 30, 46); const lPunch = _bp ? _bp.lExt : _m1.l, rPunch = _bp ? _bp.rExt : _m1.r;
  const clothWave = Math.sin(performance.now() * 0.01) * 4;
  ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = isP4 ? "#7c3aed" : "#94a3b8"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-10, -14); ctx.quadraticCurveTo(-24, -18 + clothWave, -32, -8 + clothWave); ctx.lineTo(-27, 0); ctx.lineTo(-32, 8 - clothWave); ctx.quadraticCurveTo(-24, 18 - clothWave, -10, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  const bodyGrad = ctx.createLinearGradient(-16, 0, 14, 0);
  if (isP4) { bodyGrad.addColorStop(0, "#7dd3fc"); bodyGrad.addColorStop(0.55, "#38bdf8"); bodyGrad.addColorStop(1, "#c084fc"); }
  else { bodyGrad.addColorStop(0, "#4c1d95"); bodyGrad.addColorStop(0.55, "#6d28d9"); bodyGrad.addColorStop(1, "#818cf8"); }
  ctx.fillStyle = bodyGrad; ctx.strokeStyle = isP4 ? "#581c87" : "#1e1b4b"; ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.roundRect(-13, -21, 25, 42, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#facc15"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(4, -15); ctx.quadraticCurveTo(-2, -10, -9, -12); ctx.moveTo(4, 15); ctx.quadraticCurveTo(-2, 10, -9, 12); ctx.moveTo(-2, -7); ctx.lineTo(-2, 7); ctx.stroke();
  new Array(-1, 1).forEach(side => { ctx.fillStyle = isP4 ? "#f8fafc" : "#fcbd5e"; ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(-9, side * 15, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
  new Array(new Array(-1, lPunch), new Array(1, rPunch)).forEach(([side, reach]) => {
    const ay = side * 21; ctx.save(); if (_bp) { const aRot = side < 0 ? (_bp.lRot || 0) : (_bp.rRot || 0); if (aRot) { ctx.translate(-2, ay); ctx.rotate(aRot); ctx.translate(2, -ay); } }
    ctx.fillStyle = isP4 ? "#c084fc" : "#6d28d9"; ctx.strokeStyle = isP4 ? "#581c87" : "#1e1b4b"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-4, ay - 3.8, 12 + reach * 0.45, 7.6, 3.8); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, ay); ctx.lineTo(7 + reach * 0.4, ay); ctx.stroke();
    const gx = 5 + reach * 0.42;
    ctx.fillStyle = isP4 ? "#f8fafc" : "#18181b"; ctx.strokeStyle = isP4 ? "#eab308" : "#3f3f46"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(gx, ay - 4.2, 9 + reach * 0.52, 8.4, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.fillRect(gx + 7 + reach * 0.52, ay - 4, 2.2, 8);
    const fx = gx + 10 + reach * 0.52; ctx.fillStyle = isP4 ? "#38bdf8" : "#9696f1"; ctx.beginPath(); ctx.arc(fx, ay, isPunching ? 5.2 : 4.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#facc15"; ctx.fillRect(fx + 2.5, ay - 3, 2, 6); ctx.restore();
  });
  new Array(-1, 1).forEach(side => {
    const py = side * 20;
    ctx.fillStyle = isP4 ? "#f8fafc" : "#eab308"; ctx.strokeStyle = isP4 ? "#eab308" : "#713f12"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-7, py - 5.5, 16, 11, 4); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = isP4 ? "#eab308" : "#fef08a"; ctx.lineWidth = 1.2; ctx.strokeRect(-4, py - 3.2, 10, 6.4);
  });
  ctx.fillStyle = isP4 ? "#1e293b" : "#dc2966"; ctx.strokeStyle = isP4 ? "#090d16" : "#7f1d1d"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-2, -15, 9, 30, 4.5); ctx.fill(); ctx.stroke();
  for (let h = -3; h <= 3; h++) { const wave = Math.sin(performance.now() * 0.009 + h * 1.1) * 5; ctx.fillStyle = isP4 ? (h % 2 === 0 ? "#0f172a" : "#334155") : (h % 2 === 0 ? "#090d16" : "#1e1b4b"); ctx.beginPath(); ctx.moveTo(2, h * 3); ctx.quadraticCurveTo(-14, h * 8 + wave, -28, h * 6.5 - wave); ctx.lineTo(-6, h * 1.5); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = isP4 ? "#c084fc" : "#9696f1"; ctx.beginPath(); ctx.arc(7, 0, 9.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(5, 0, 9.5, 1.4, 4.88); ctx.fill();
  ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.0; ctx.beginPath(); ctx.arc(7.5, 0, 9.2, -0.95, 0.95); ctx.stroke();
  ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(16.5, 0, 2.2, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function drawChibiFighter(ctx, charId, x, y, angle, standExtend, blocking, windupProgress, barraging) {
  const pulse = barraging ? Math.sin(performance.now() * 0.055) : 0;
  const comboDir = (state.player && state.player.comboStep % 2 === 0) ? -1 : 1;
  const spinRot = (state.player && state.player.spinTimer > 0) ? (state.player.spinTimer * 28) : 0;
  const _jProg = standExtend > 0 ? (1 - Math.max(0, Math.min(1, standExtend / 0.30))) : 0; const bladeSwing = barraging ? (pulse * 1.15) : (standExtend > 0 ? (comboDir * (-1.45 + _jProg * 2.90)) : 0);
  const standDist = barraging ? (56 + Math.abs(pulse) * 10) : (standExtend > 0 ? 48 : 26);
  const standAngle = (standExtend > 0 || barraging) ? angle : angle - 2.45;
  const sx = x + Math.cos(standAngle) * standDist;
  const sy = y + Math.sin(standAngle) * standDist;

  // Telegraphed Windup Charge Ring
  if (windupProgress > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 24 + windupProgress * 32, 0, Math.PI * 2);
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3.5;
    ctx.setLineDash([7, 4]);
    ctx.stroke();
    ctx.restore();
  }

  // Sculpted Humanoid Stands (Star Platinum, The World, Crazy Diamond)
   if (charId === "dio") {
    if (typeof isShadowDioSelected === "function" && isShadowDioSelected() && typeof drawShadowTheWorldStand === "function") drawShadowTheWorldStand(ctx, state.player ? state.player.x : sx, state.player ? state.player.y : sy, angle, barraging, standExtend, pulse, 1.0); else { const _isDonut = (typeof isDioP3DonutImpaling === "function" && isDioP3DonutImpaling()); const _wx = _isDonut ? ((state.player ? state.player.x : sx) + Math.cos(angle) * 34) : (sx - Math.cos(angle) * 14); const _wy = _isDonut ? ((state.player ? state.player.y : sy) + Math.sin(angle) * 34) : (sy - Math.sin(angle) * 14); drawTheWorldStand(ctx, _wx, _wy, angle, barraging, standExtend, pulse, 1.0, _isDonut); }
  } else if (charId === "jotaro") { if (!(window._jp4PoseActive > 0)) drawStarPlatinumStand(ctx, sx, sy, angle, barraging, standExtend, pulse, 1.0); } else if (charId === "giorno" && typeof drawGoldExperienceStand === "function") { drawGoldExperienceStand(ctx, sx, sy, angle, barraging, standExtend, pulse, 1.0); } else if (charId === "diavolo" && typeof drawKingCrimsonStand === "function") { drawKingCrimsonStand(ctx, sx, sy, angle, barraging, standExtend, pulse, 1.0); } else if (charId === "josuke") { drawCrazyDiamondStand(ctx, sx, sy, angle, barraging, standExtend, pulse, 1.0); } else if (charId === "kira") { const _kqImp = (typeof isKiraImpaling === "function" && isKiraImpaling()); drawKillerQueenStand(ctx, _kqImp ? (x + Math.cos(angle) * 26) : (sx - Math.cos(angle) * 10), _kqImp ? (y + Math.sin(angle) * 26) : (sy - Math.sin(angle) * 10), angle, barraging, _kqImp ? 0.3 : standExtend, pulse, 1.0); }

  

  // Sculpted Canon Bird's-Eye View User Body & Weapons
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  if (charId !== "diavolo" && typeof drawFighterLegs === "function") drawFighterLegs(ctx, charId, standExtend, (charId === "polnareff" ? barraging : false), windupProgress);

  const coatCol = charId === "jotaro" ? "#1e1b4b" : charId === "dio" ? "#ca8a04" : charId === "dio_p1" ? "#581c87" : charId === "kars" ? "#d97706" : charId === "giorno" ? "#be185d" : charId === "josuke" ? "#1e3a8a" : charId === "joseph" ? "#78350f" : "#1d4ed8";
  const hairCol = (charId === "dio" || charId === "dio_p1") ? "#fde047" : charId === "kars" ? "#3b0796" : charId === "joseph" ? "#451a03" : charId === "jonathan" ? "#1e3a8a" : "#090d16";
  const accentCol = charId === "josuke" ? "#ec4899" : charId === "dio" ? "#16a34a" : charId === "dio_p1" ? "#ef4444" : charId === "kars" ? "#facc15" : "#facc15";

  if (charId === "polnareff" && typeof drawPolnareffModel === "function") { drawPolnareffModel(ctx, standExtend, barraging, pulse); } else if (charId === "caesar" && typeof drawCaesarModel === "function") { drawCaesarModel(ctx, standExtend, barraging, pulse); } else if (charId === "joseph_p3" && typeof drawJosephP3Model === "function") { drawJosephP3Model(ctx, standExtend, barraging, pulse); return; } else if (charId === "joseph" && typeof drawPart2JosephModel === "function") { const _jm1 = getM1PunchOffsets(standExtend, barraging, pulse, 5, 28, 40); drawPart2JosephModel(ctx, _jm1.l, _jm1.r, barraging, standExtend); } else if (charId === "dio") { if (typeof isShadowDioSelected === "function" && isShadowDioSelected() && typeof drawShadowDioModel === "function") drawShadowDioModel(ctx, standExtend, barraging); else drawPart3DioModel(ctx, standExtend, barraging, (typeof isDioP3GreatestHigh === "function" && isDioP3GreatestHigh())); } else if (charId === "jotaro") { drawJotaroModel(ctx, standExtend, barraging); } else if (charId === "josuke") { drawJosukeModel(ctx, standExtend, barraging); } else if (charId === "giorno" && typeof drawGiornoModel === "function") { drawGiornoModel(ctx, standExtend, barraging, pulse); } else if (charId === "diavolo" && typeof drawDiavoloModel === "function") { drawDiavoloModel(ctx, standExtend, barraging, pulse); } else if (charId === "kira") { drawKiraModel(ctx, standExtend, barraging); } else if (charId === "koichi" && typeof drawKoichiModel === "function") { drawKoichiModel(ctx, standExtend, barraging, pulse); } else if (charId === "ringo" && typeof drawRingoCharModel === "function") { drawRingoCharModel(ctx, standExtend, barraging, pulse); } else if (charId === "dio_p1") { const isGrabbing = !!(state.player && state.player.dioBloodDrainGrab); const _m1 = getM1PunchOffsets(standExtend, barraging, pulse, 5, 28, 40); const lPunch = isGrabbing ? 16 : _m1.l, rPunch = isGrabbing ? 16 : _m1.r; drawDioBrandoModel(ctx, lPunch, rPunch, barraging, standExtend); } else if (charId === "kars") { const mProg = (standExtend > 0 && !barraging) ? (1 - Math.max(0, Math.min(1, standExtend / 0.30))) : 0; const kSide = (state.player && state.player.comboStep ? (state.player.comboStep % 2 === 0 ? 1 : -1) : 1); const isApexBeam = !!(state.player && state.player.apexBeamTimer > 0); const hasAjaMask = !!(state.player && state.player.ajaMaskTimer > 0); drawDetailedKarsModel(ctx, (state.player && state.player.wingTimer > 0) || barraging, isApexBeam || mProg > 0.01 || barraging, isApexBeam ? -3 : (barraging ? -2 : mProg), 1.0, true, kSide, hasAjaMask);
  } else {
    // Flowing Capes, Coats & Scarves Behind User
    if (charId === "jotaro") {
      ctx.fillStyle = "#17153b";
      ctx.beginPath(); ctx.moveTo(-4, -15); ctx.lineTo(-27, -19); ctx.lineTo(-22, 0); ctx.lineTo(-27, 19); ctx.lineTo(-4, 15); ctx.closePath(); ctx.fill();
    } else if (charId === "dio_p1") {
      ctx.fillStyle = "#991b1b";
      ctx.beginPath(); ctx.moveTo(-4, -16); ctx.quadraticCurveTo(-24, -22, -32, -12); ctx.lineTo(-28, 0); ctx.lineTo(-32, 12); ctx.quadraticCurveTo(-24, 22, -4, 16); ctx.closePath(); ctx.fill();
    } else if (charId === "joseph_p3") {
      ctx.strokeStyle = "#06b6d4"; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(-4, -8); ctx.quadraticCurveTo(-20, -18, -30, -10); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-4, 8); ctx.quadraticCurveTo(-20, 18, -30, 10); ctx.stroke();
    }

    // Left & Right Arms (Animated M1 Punches & Barrage Flurry for Weaponless Fighters like Dio Brando!)
    const isWeaponless = (charId === "dio_p1");
    const isStandUser = (charId === "jotaro" || charId === "dio" || charId === "josuke");
    const _jSwordOn = (charId === "jonathan" && typeof isJonathanSwordActive === "function" && isJonathanSwordActive()); const _isBoxer = isWeaponless || (charId === "jonathan" && !_jSwordOn) || charId === "joseph"; const _cStep = state.player ? (state.player.comboStep || 1) : 1; const _extProg = standExtend > 0 ? Math.sin(Math.min(1, standExtend / 0.30) * Math.PI) : 0; const lPunch = (_isBoxer && barraging) ? (12 + pulse * 14) : (_isBoxer && standExtend > 0) ? (_cStep === 1 ? (5 + _extProg * 24) : _cStep === 3 ? (5 + _extProg * 18) : 2) : (isStandUser && standExtend > 0) ? 10 : 5; const rPunch = (_isBoxer && barraging) ? (12 - pulse * 14) : (_isBoxer && standExtend > 0) ? (_cStep === 2 ? (5 + _extProg * 24) : _cStep === 3 ? (5 + _extProg * 26) : 2) : (charId === "jonathan" || charId === "joseph") ? 9 : (isStandUser && standExtend > 0) ? 10 : 5;
    const fistCol = charId === "dio_p1" ? "#fca5a5" : (charId === "jotaro" || charId === "josuke") ? "#e2e8f0" : "#fed7aa";

    // Left Arm + Fist
    ctx.fillStyle = coatCol;
    ctx.beginPath(); ctx.roundRect(-4, -24, 10 + lPunch, 7.5, 4); ctx.fill();
    ctx.fillStyle = fistCol;
    ctx.beginPath(); ctx.arc(6 + lPunch, -20.2, (isWeaponless && (barraging || standExtend > 0)) ? 5.5 : 4.5, 0, Math.PI * 2); ctx.fill();

    // Right Arm + Fist (Full-Arc Kars-Style Sword Swing for Jonathan)
    if (_jSwordOn && (standExtend > 0 || barraging)) { const _step = state.player ? (state.player.comboStep || 1) : 1; const _pr = barraging ? (0.5 + pulse * 0.5) : Math.max(0, Math.min(1, 1 - standExtend / (_step === 3 ? 0.52 : 0.23))); let armA = 0, bladeA = 0, thrustFwd = 0, arcStart = 0, arcEnd = 0, ccw = false; if (barraging) { const tPulse = Math.sin(performance.now() * 0.096); armA = tPulse * 0.16; bladeA = -armA * 0.7; thrustFwd = 14 + Math.abs(tPulse) * 20; } else if (_step === 1) { const s1 = _pr < 0.32 ? (_pr / 0.32) * -1.15 : (-1.15 + ((_pr - 0.32) / 0.96) * 2.45); armA = s1 * 0.75; bladeA = s1 * 0.96; arcStart = -1.15; arcEnd = s1; ccw = false; } else if (_step === 2) { const s2 = _pr < 0.30 ? (1.30 + (_pr / 0.30) * 0.55) : (1.85 - ((_pr - 0.30) / 0.70) * 3.15); armA = s2 * 0.75; bladeA = s2 * 0.96; arcStart = 1.85; arcEnd = s2; ccw = true; } else { const s3 = _pr < 0.28 ? -(_pr / 0.28) * 8 : (-8 + Math.sin(Math.min(1, (_pr - 0.28) / 0.72) * Math.PI) * 34); armA = -0.38 * (1 - _pr * 0.6); bladeA = -armA * 0.85; thrustFwd = s3; } ctx.save(); ctx.translate(2 + thrustFwd * 0.45, 18 - (thrustFwd > 0 ? thrustFwd * 0.25 : 0)); ctx.rotate(armA); drawJonathanStyledArm(ctx, -2, 0, 17 + thrustFwd * 0.55); ctx.translate(16 + thrustFwd * 0.55, 0); ctx.rotate(bladeA); ctx.fillStyle = "#78350f"; ctx.fillRect(-6, -2, 7, 4); const isFlame = !!(state.stats && state.stats.uniques && state.stats.uniques.jonathan_sun); const isAwk = !!(state.stats && state.stats.uniques && state.stats.uniques.jonathan_blade); ctx.fillStyle = isAwk ? "#facc15" : "#f59e0b"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.roundRect(1, isAwk ? -9.5 : -6.5, isAwk ? 5.5 : 4.5, isAwk ? 19 : 13, 2); ctx.fill(); if (isAwk) ctx.stroke(); const bLen = isAwk ? 54 : 44, bTip = isAwk ? 96 : 50, bHalfW = isAwk ? 3.8 : 2.6; ctx.fillStyle = isFlame ? "#fb923c" : isAwk ? "#fef08a" : "#fef9c3"; ctx.shadowColor = isFlame ? "#f97316" : isAwk ? "#facc15" : "#f59e0b"; ctx.shadowBlur = isAwk ? 26 : 20; ctx.beginPath(); ctx.moveTo(5.5, -bHalfW); ctx.lineTo(bLen, -bHalfW); ctx.lineTo(bTip, 0); ctx.lineTo(bLen, bHalfW); ctx.lineTo(5.5, bHalfW); ctx.closePath(); ctx.fill(); if (isAwk) { ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(bLen - 2, 0); ctx.stroke(); } if (_step !== 3 && !barraging) { ctx.strokeStyle = isFlame ? "rgba(249,115,22,0.55)" : "rgba(253,224,71,0.50)"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(-16, 0, 56, arcStart * 0.85, arcEnd * 0.85, ccw); ctx.stroke(); } else if (thrustFwd > 6 || barraging) { ctx.strokeStyle = isFlame ? "#f97316" : "#fde047"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(52, 0); ctx.lineTo(52 + thrustFwd * 0.9, 0); ctx.stroke(); } ctx.restore(); } else {
    ctx.fillStyle = coatCol;
    ctx.beginPath(); ctx.roundRect(-4, 16.5, 10 + rPunch, 7.5, 4); ctx.fill();
    ctx.fillStyle = fistCol;
    ctx.beginPath(); ctx.arc(6 + rPunch, 20.2, (isWeaponless && (barraging || standExtend > 0)) ? 5.5 : 4.5, 0, Math.PI * 2); ctx.fill();

    // Crimson Vampire Claws on Dio Brando's Fists
    if (charId === "dio_p1") {
      ctx.fillStyle = "#ef4444";
      ctx.beginPath(); ctx.moveTo(13 + lPunch, -20.2); ctx.lineTo(9 + lPunch, -23); ctx.lineTo(9 + lPunch, -17.4); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(13 + rPunch, 20.2); ctx.lineTo(9 + rPunch, 17.4); ctx.lineTo(9 + rPunch, 23); ctx.closePath(); ctx.fill();
    }

    }
    if (charId === "jonathan") { drawJonathanBodyLayer(ctx, lPunch, rPunch); } else { // Torso & Canon Outfit
    ctx.fillStyle = coatCol;
    ctx.beginPath();
    ctx.roundRect(-12, -20, 24, 40, 8);
    ctx.fill();
    ctx.strokeStyle = accentCol;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Outfit-Specific Collar, Pauldrons & Chest Details
    if (charId === "jonathan") {
      ctx.fillStyle = "#78350f";
      ctx.beginPath(); ctx.arc(-2, -19, 7, 0, Math.PI * 2); ctx.arc(-2, 19, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-6, -15); ctx.lineTo(6, 15); ctx.stroke();
    } else if (charId === "joseph_p3") {
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(2, 0, 13, -1.5, 1.5); ctx.stroke();
      ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, 13.5, 1.6, 4.7); ctx.stroke();
    } else if (charId === "jotaro") {
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(7, -6); ctx.quadraticCurveTo(12, -3, 8, 0); ctx.stroke();
    } else if (charId === "dio") {
      ctx.fillStyle = "#090d16";
      ctx.fillRect(3, -8, 8, 16);
      ctx.fillStyle = "#16a34a";
      ctx.beginPath(); ctx.arc(0, -19, 5, 0, Math.PI * 2); ctx.arc(0, 19, 5, 0, Math.PI * 2); ctx.fill();
    }

    // Head Base & Character-Specific Hair, Hats & Headbands
    ctx.beginPath();
    ctx.arc(2, 0, 11.5, 0, Math.PI * 2);
    ctx.fillStyle = hairCol;
    ctx.fill();

    } if (charId === "jotaro") {
      // Jotaro's Signature Torn-Back Student Cap, Peak Visor & Twin Gold Pins
      ctx.fillStyle = "#1e1b4b";
      ctx.beginPath(); ctx.arc(2, 0, 12.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#090d16";
      ctx.beginPath(); ctx.arc(10, 0, 7.5, -1.15, 1.15); ctx.fill();
      ctx.fillStyle = "#facc15";
      ctx.beginPath(); ctx.arc(7, -4.5, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(6, 2.5, 3.5, 3.5);
    } else if (charId === "joseph_p3") {
      // Joseph's Brown Fedora Hat & Band
      ctx.fillStyle = "#78350f";
      ctx.beginPath(); ctx.arc(2, 0, 14.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(2, 0, 11, 0, Math.PI * 2); ctx.stroke();
    } else if (charId === "dio") {
      // DIO's Spiky Golden Hair & Green Heart Headband
      ctx.fillStyle = "#16a34a";
      ctx.beginPath(); ctx.arc(12.5, 0, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fed7aa";
      ctx.beginPath(); ctx.arc(8.5, 0, 5.5, -1.2, 1.2); ctx.fill();
    } else if (charId === "jonathan") {
      // Jonathan's Royal-Blue Hair Locks & Sunlight Face
      ctx.fillStyle = "#1e3a8a";
      ctx.beginPath(); ctx.moveTo(-4, -10); ctx.lineTo(-15, -5); ctx.lineTo(-12, 0); ctx.lineTo(-15, 5); ctx.lineTo(-4, 10); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#fed7aa";
      ctx.beginPath(); ctx.arc(8.5, 0, 6.2, -1.25, 1.25); ctx.fill();
    }

    // Jonathan's Idle Luck & Pluck Broadsword (Hidden during active M1/Barrage swing which draws its own sweeping sword)
    if (_jSwordOn && standExtend <= 0 && !barraging) {
      ctx.save();
      ctx.translate(6 + rPunch, 20.2);
      ctx.rotate(-0.35);
      ctx.fillStyle = "#78350f";
      ctx.fillRect(-6, -2, 7, 4);
      const isFlame = !!(state.stats && state.stats.uniques && state.stats.uniques.jonathan_sun);
      const isAwk = !!(state.stats && state.stats.uniques && state.stats.uniques.jonathan_blade);
      ctx.fillStyle = isAwk ? "#facc15" : "#f59e0b";
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(1, isAwk ? -9.5 : -6.5, isAwk ? 5.5 : 4.5, isAwk ? 19 : 13, 2);
      ctx.fill();
      if (isAwk) ctx.stroke();
      const bLen = isAwk ? 54 : 44, bTip = isAwk ? 96 : 50, bHalfW = isAwk ? 3.8 : 2.6;
      ctx.fillStyle = isFlame ? "#fb923c" : isAwk ? "#fef08a" : "#fef9c3";
      ctx.shadowColor = isFlame ? "#f97316" : isAwk ? "#facc15" : "#f59e0b";
      ctx.shadowBlur = isAwk ? 24 : 8;
      ctx.beginPath();
      ctx.moveTo(5.5, -bHalfW); ctx.lineTo(bLen, -bHalfW); ctx.lineTo(bTip, 0); ctx.lineTo(bLen, bHalfW); ctx.lineTo(5.5, bHalfW);
      ctx.closePath();
      ctx.fill();
      if (isAwk) {
        ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(bLen - 2, 0); ctx.stroke();
      }
      ctx.restore();
    }
    if (charId === "joseph_p3") {
      ctx.save();
      const active = (standExtend > 0 || barraging);
      ctx.shadowColor = "#c026d3";
      ctx.shadowBlur = active ? 22 : 12;
      if (!active) {
        for (let strand = 0; strand < 6; strand++) {
          const phase = strand * 1.05;
          ctx.strokeStyle = strand % 2 === 0 ? "#a21caf" : "#e879f9";
          ctx.lineWidth = strand % 2 === 0 ? 3.2 : 2.2;
          ctx.beginPath();
          for (let step = 0; step <= 8; step++) {
            const u = step / 8;
            const vx = 2 + u * 16;
            const vy = 13 + Math.sin(u * Math.PI * 3.5 + phase) * 5.5;
            if (step === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
          }
          ctx.stroke();
        }
        const brushX = 18.5, brushY = 14;
        for (let loop = 0; loop < 7; loop++) {
          const la = (loop / 7) * Math.PI * 2 + 0.3;
          const rx = brushX + Math.cos(la) * 4.5, ry = brushY + Math.sin(la) * 4.5;
          ctx.strokeStyle = loop % 2 === 0 ? "#89698f" : "#d946ef";
          ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.ellipse(rx, ry, 7.5, 4.2, la, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = "#f0abfc";
          ctx.beginPath();
          ctx.moveTo(rx + Math.cos(la) * 9.5, ry + Math.sin(la) * 9.5);
          ctx.lineTo(rx + Math.cos(la - 0.35) * 5, ry + Math.sin(la - 0.35) * 5);
          ctx.lineTo(rx + Math.cos(la + 0.35) * 5, ry + Math.sin(la + 0.35) * 5);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#fef08a";
        ctx.beginPath(); ctx.arc(21.5, 11, 2.2, 0, Math.PI * 2); ctx.arc(14.5, 18, 1.8, 0, Math.PI * 2); ctx.fill();
      } else {
        const reach = barraging ? (58 + Math.abs(pulse) * 26) : (48 + standExtend * 55);
        for (let tIdx = 0; tIdx < 4; tIdx++) {
          const spread = (tIdx - 1.5) * 0.14 + (barraging ? pulse * 0.12 * (tIdx % 2 === 0 ? 1 : -1) : 0);
          const waveAmp = (tIdx % 2 === 0 ? 1 : -1) * (barraging ? 11 : 8);
          const startX = 18, startY = 12 - tIdx * 3;
          const tipX = startX + Math.cos(spread) * reach;
          const tipY = startY * 0.35 + Math.sin(spread) * reach;
          const cp1x = startX + (tipX - startX) * 0.35, cp1y = startY + waveAmp;
          const cp2x = startX + (tipX - startX) * 0.72, cp2y = tipY - waveAmp;
          ctx.strokeStyle = tIdx % 2 === 0 ? "#a21caf" : "#e879f9";
          ctx.lineWidth = tIdx % 2 === 0 ? 3.8 : 2.8;
          ctx.beginPath(); ctx.moveTo(startX, startY); ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, tipX, tipY); ctx.stroke();
          ctx.fillStyle = "#fef08a";
          ctx.beginPath(); ctx.arc(tipX, tipY, 2.5, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  if (blocking) {
    ctx.beginPath();
    ctx.arc(0, 0, 29, -0.95, 0.95);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  ctx.restore();
}

function drawHumanoidArms(ctx, halfW, halfH, sleeveCol, handCol, reach) {
  const r = reach || 5;
  // Left Arm + Fist
  ctx.fillStyle = sleeveCol;
  ctx.beginPath(); ctx.roundRect(-4, -halfH - 5, 10 + r, 6.5, 3.5); ctx.fill();
  ctx.fillStyle = handCol;
  ctx.beginPath(); ctx.arc(6 + r, -halfH - 1.8, 4.2, 0, Math.PI * 2); ctx.fill();
  // Right Arm + Fist
  ctx.fillStyle = sleeveCol;
  ctx.beginPath(); ctx.roundRect(-4, halfH - 1.5, 10 + r, 6.5, 3.5); ctx.fill();
  ctx.fillStyle = handCol;
  ctx.beginPath(); ctx.arc(6 + r, halfH + 1.8, 4.2, 0, Math.PI * 2); ctx.fill();
}
function drawGenericSpiritStand(ctx, reach, ph, primaryCol, trimCol, eyeCol, scale = 0.82) {
  ctx.save();
  const isAct = reach > 8; ctx.translate(isAct ? (16 + reach * 0.45) : -18, isAct ? -8 : -16);
  ctx.scale(scale, scale);
  ctx.globalAlpha = 0.84;
  ctx.shadowColor = primaryCol;
  ctx.shadowBlur = 16;
  const wave = Math.sin(ph * 1.6) * 4;
  ctx.fillStyle = primaryCol;
  ctx.beginPath();
  ctx.moveTo(-6, -12); ctx.quadraticCurveTo(-22, -10 + wave, -30, 0); ctx.quadraticCurveTo(-22, 10 - wave, -6, 12);
  ctx.closePath(); ctx.fill();
  const pL = Math.sin(ph * 2.4) * 5, pR = -Math.sin(ph * 2.4) * 5;
  ctx.fillStyle = primaryCol; ctx.strokeStyle = trimCol; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.roundRect(-2, -18, 12 + pL, 6.5, 3); ctx.roundRect(-2, 11.5, 12 + pR, 6.5, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = trimCol;
  ctx.beginPath(); ctx.arc(11 + pL, -14.8, 3.6, 0, Math.PI * 2); ctx.arc(11 + pR, 14.8, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = primaryCol; ctx.strokeStyle = trimCol; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(-9, -15, 18, 30, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = trimCol;
  ctx.beginPath(); ctx.arc(-1, -15, 4.5, 0, Math.PI * 2); ctx.arc(-1, 15, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = primaryCol;
  ctx.beginPath(); ctx.arc(3, 0, 8.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = eyeCol;
  ctx.beginPath(); ctx.arc(8.5, -2.8, 1.4, 0, Math.PI * 2); ctx.arc(8.5, 2.8, 1.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawPersonBase(ctx, skin, coat, shirt, hair, stride, lReach, rReach, hatType = "hair") {
  // Golden Wind Articulated Humanoid Standard (Striding Boots + 2-Segment Limbs Under Shoulders!)
  new Array({x:stride * 1.35, y:-10.5}, {x:-stride * 1.35, y:10.5}).forEach(lg => {
    ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(lg.x - 7.5, lg.y - 4.3, 15, 8.6, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.ellipse(lg.x + 7.2, lg.y, 5.2, 3.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  new Array({sd:-1, rch:lReach}, {sd:1, rch:rReach}).forEach(am => {
    const sy = am.sd * 17.8, ex = 8 + am.rch * 0.4, ey = am.sd * 18.5;
    const hx = 15 + am.rch, hy = am.sd * (12.5 - Math.max(0, am.rch - 4) * 0.45);
    ctx.lineCap = "round"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 11.0;
    ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.strokeStyle = coat; ctx.lineWidth = 7.8; ctx.stroke();
    ctx.fillStyle = skin; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(hx, hy, 4.1, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  ctx.fillStyle = coat; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.roundRect(-12, -20.5, 24, 41, 8); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-2, -18.8, 7.4, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-2, 18.8, 7.4, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = shirt; ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(11.5, 0); ctx.lineTo(0, 7); ctx.closePath(); ctx.fill();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(5.5, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
  if (hatType === "cap") {
    ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.ellipse(9.8, 0, 4.5, 6.8, 0, -1.3, 1.3); ctx.fill();
    ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(3.6, 0, 7.6, 8.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  } else if (hatType === "hood") {
    ctx.fillStyle = coat; ctx.beginPath(); ctx.arc(3.8, 0, 9.4, 0.55, 5.73); ctx.fill(); ctx.stroke();
  } else if (typeof window.drawRandomJoJoNpcHair === "function") {
    window.drawRandomJoJoNpcHair(ctx, { _jojoHairId: Math.abs(Math.round((lReach + rReach) * 7)) % 10, _jojoHairPal: 0 }, { headX:5.5, headR:8.8, c1:hair, forceHair:true });
  }
}

function drawFactionEnemyModel(ctx, en) {
  const f = en.faction || (en.type === "sniper" ? "p1_sniper" : "p1_thug");
  const ph = (en.animPhase || 0) + performance.now() * 0.004;
  const stride = Math.sin(ph) * 4.5;
  const sw = en.windup > 0 ? -0.95 : (en.standExtend > 0 ? 1.05 : 0);
  const rec = en.recoilTimer > 0 ? -5 : 0;

  if (typeof drawPart2And3NpcModel === "function" && drawPart2And3NpcModel(ctx, en)) { } else if (f === "p1_thug") {
    drawPersonBase(ctx, "#fed7aa", "#78350f", "#e2e8f0", "#292524", stride, 3 + stride, 4 - stride, "cap");
    ctx.save(); ctx.translate(10, 16); ctx.rotate(sw);
    ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(20, 0); ctx.lineTo(0, 2); ctx.closePath(); ctx.fill();
    ctx.restore();
  } else if (f === "p1_pack_zombie") { drawExactPhotoZombie(ctx, "#fed7aa", "#14532d", "#84cc16", en.standExtend > 0 ? 10 : 3); } else if (f === "p1_ghoul") { if (en.isWangMinion) { ctx.shadowColor = "#84cc16"; ctx.shadowBlur = 14; if (Math.random() < 0.22) state.effects.push({ type: "ring", x: en.x, y: en.y, r: 6, maxR: 22, color: "#84cc16", life: 0.24, maxLife: 0.24 }); }
    const lunge = en.standExtend > 0 ? 10 : 2;
    drawExactPhotoZombie(ctx, "#fed7aa", "#14532d", "#84cc16", en.standExtend > 0 ? 10 : 3); return;
    ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.0;
    [-16, 16].forEach(cy => { ctx.beginPath(); ctx.moveTo(11 + lunge, cy - 2.2); ctx.lineTo(20 + lunge, cy); ctx.lineTo(11 + lunge, cy + 2.2); ctx.stroke(); });
  } else if (f === "p1_ripper" || f === "p1_exec" || f === "p1_noble" || f === "p1_gargoyle") { if (f === "p1_exec") { drawWindknightExec(ctx, en.standExtend > 0 ? 11 : 3, en.windup || 0, en.standExtend || 0); return; } if (en.hairStyle === undefined) en.hairStyle = Math.floor(Math.random() * 4); drawPart1NewEnemies(ctx, f, en.standExtend > 0 ? 11 : 3, en.hairStyle); return; } else if (f === "p1_knight") { if (typeof drawFortifiedZombieKnightModel === "function") { drawFortifiedZombieKnightModel(ctx, en.standExtend > 0 ? 14 : 6); return; }
    drawPersonBase(ctx, "#cbd5e1", "#334155", "#475596", "#96748b", stride * 0.7, 3, 5, "hood");
    ctx.save(); ctx.translate(11, 17); ctx.rotate(sw);
    ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(0, -2.5); ctx.lineTo(28, 0); ctx.lineTo(0, 2.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  } else if (f === "p1_sniper" || f === "p1_ogre_sniper" || f === "p1_vamp_sniper") { drawPart1Snipers(ctx, f, rec); return; } else if (f === "p1_sniper") {
    drawPersonBase(ctx, "#f1c27d", "#1e1b4b", "#312e81", "#0f172a", stride * 0.6, 6 + rec, 6 + rec, "hood");
    ctx.fillStyle = "#78350f"; ctx.fillRect(6 + rec, -2.5, 22, 5);
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(21 + rec, -11); ctx.quadraticCurveTo(26 + rec, 0, 21 + rec, 11); ctx.stroke();
  } else if (typeof drawPart2And3NpcModel === "function" && drawPart2And3NpcModel(ctx, en)) { } else if (f === "p2_cyborg") {
    drawPersonBase(ctx, "#e0ac96", "#3f9612", "#1a2e05", "#fde047", stride, 4 + stride, 3 - stride, "hair");
    ctx.fillStyle = "#94a3b8"; ctx.fillRect(4 + stride, -19, 15, 5.5);
    ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(20 + stride, -16.2, 2.8, 0, Math.PI * 2); ctx.fill();
  } else if (f === "p2_vampire") {
    const spin = en.standExtend > 0 ? Math.sin(ph * 2) * 0.7 : 0;
    ctx.save(); ctx.rotate(spin);
    drawPersonBase(ctx, "#d8b4fe", "#581c87", "#3b0796", "#f8fafc", stride, 5, 5, "hair");
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath(); ctx.moveTo(4, -20); ctx.lineTo(22, -16); ctx.lineTo(6, -14); ctx.moveTo(4, 20); ctx.lineTo(22, 16); ctx.lineTo(6, 14); ctx.fill();
    ctx.restore();
  } else if (f === "p2_construct") {
    drawPersonBase(ctx, "#c96962", "#78350f", "#451a03", "#9a3412", stride * 0.7, 5 + stride, 5 - stride, "hair");
    ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(3, 0, 10.5, -0.9, 0.9); ctx.stroke();
  } else if (f === "p2_sniper") {
    drawPersonBase(ctx, "#fed7aa", "#1e293b", "#0f172a", "#cbd5e1", stride * 0.6, 5 + rec, 5 + rec, "cap");
    ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(17 + rec, -16.5, 2.6, 0, Math.PI * 2); ctx.arc(17 + rec, 16.5, 2.6, 0, Math.PI * 2); ctx.fill();
  } else if (f === "p3_assassin") {
    const dashO = en.standExtend > 0 ? 8 : 2;
    drawPersonBase(ctx, "#fed7aa", "#7f1d1d", "#1e1b4b", "#090d16", stride, dashO, dashO, "hair");
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath(); ctx.moveTo(10 + dashO, -16); ctx.lineTo(24 + dashO, -12.5); ctx.lineTo(10 + dashO, -11.5); ctx.moveTo(10 + dashO, 16); ctx.lineTo(24 + dashO, 12.5); ctx.lineTo(10 + dashO, 11.5); ctx.fill();
  } else if (f === "p3_stand_rush") {
    const sReach = (en.windup > 0 || en.standExtend > 0) ? 20 : 0;
    drawGenericSpiritStand(ctx, sReach, ph, "#9333ea", "#e9d5ff", "#facc15", 0.78);
    drawPersonBase(ctx, "#fed7aa", "#1e1b4b", "#e2e8f0", "#312e81", stride, 3, 4, "hair");
  } else if (f === "p3_enforcer") {
    const sReach = (en.windup > 0 || en.standExtend > 0) ? 18 : 0;
    drawGenericSpiritStand(ctx, sReach, ph, "#eab308", "#fef08a", "#38bdf8", 0.86);
    drawPersonBase(ctx, "#c96962", "#1e293b", "#475596", "#0f172a", stride * 0.8, 4, 4, "hair");
  } else {
    const sReach = (en.windup > 0 || en.standExtend > 0) ? 22 : 0; drawGenericSpiritStand(ctx, sReach, ph, "#ef4444", "#fef08a", "#38bdf8", 0.78); drawPersonBase(ctx, "#f1c27d", "#312e81", "#e0e7ff", "#1e1b4b", stride * 0.6, 3, 4, "hair");
  }
}
function getCurrentBgStageInfo() { const bossEn = (typeof state !== "undefined" && state.enemies) ? state.enemies.find(en => en.type === "boss") : null; const rawWave = (bossEn && bossEn.wave) ? bossEn.wave : ((typeof state !== "undefined" && state.isBossArena && state.bossArenaTarget) ? (state.bossArenaTarget.wave || 5) : ((typeof state !== "undefined" ? state.wave : 1) || 1)); const effPart = (typeof state !== "undefined" && state.debugBgPart) ? state.debugBgPart : ((bossEn && bossEn.part) ? bossEn.part : ((typeof state !== "undefined" && state.isMarathon) ? (rawWave > 40 ? 3 : rawWave > 20 ? 2 : 1) : (selectedArc ? selectedArc.id : 1))); const localWave = ((rawWave - 1) % 20) + 1; const stage = (typeof state !== "undefined" && state.debugBgStage) ? state.debugBgStage : (localWave >= 20 ? 5 : localWave >= 16 ? 4 : localWave >= 11 ? 3 : localWave >= 6 ? 2 : 1); return { part: effPart, stage }; } function spawnPropObj(kind, x, y, isFixed) { const specs = { gas_lamp: { r: 17, hp: 75, mass: 999, col: "#facc15", mat: "fire" }, market_cart: { r: 28, hp: 145, mass: 4.5, col: "#92400e", mat: "wood" }, tombstone: { r: 25, hp: 110, mass: 999, col: "#96748b", mat: "stone" }, moss_boulder: { r: 26, hp: 196, mass: 999, col: "#57534e", mat: "stone" }, sarcophagus: { r: 26, hp: 155, mass: 5.0, col: "#7e22ce", mat: "stone" }, chain_pillar: { r: 22, hp: 175, mass: 999, col: "#475596", mat: "stone" }, balustrade_pedestal: { r: 18, hp: 90, mass: 999, col: "#cbd5e1", mat: "stone" }, brass_candelabra: { r: 16, hp: 96, mass: 2.2, col: "#fbbf24", mat: "fire" }, dio_throne: { r: 32, hp: 250, mass: 999, col: "#dc2966", mat: "throne" }, gold_column: { r: 22, hp: 180, mass: 999, col: "#eab308", mat: "stone" }, oak_barrel: { r: 16, hp: 55, mass: 1.0, col: "#b45309", mat: "wood" }, wood_crate: { r: 18, hp: 96, mass: 1.4, col: "#92400e", mat: "wood" }, ritual_brazier: { r: 16, hp: 96, mass: 1.2, col: "#f97316", mat: "fire" }, clay_urn: { r: 14, hp: 40, mass: 0.85, col: "#d97706", mat: "ceramic" }, fire_hydrant: { r: 15, hp: 55, mass: 999, col: "#dc2966", mat: "metal" }, uv_lamp: { r: 17, hp: 96, mass: 999, col: "#c084fc", mat: "metal" }, bunker_console: { r: 24, hp: 115, mass: 999, col: "#38bdf8", mat: "metal" }, steel_ammo_crate: { r: 19, hp: 80, mass: 1.8, col: "#4d5d2a", mat: "metal" }, ny_newsstand: { r: 22, hp: 75, mass: 2.2, col: "#78350f", mat: "wood" }, ny_sedan: { r: 42, hp: 210, mass: 5.5, col: "#18181b", mat: "metal" }, aztec_totem: { r: 23, hp: 196, mass: 999, col: "#d97706", mat: "stone" }, venice_gondola: { r: 28, hp: 130, mass: 3.5, color: "#0284c7", mat: "wood" }, striped_pole: { r: 14, hp: 70, mass: 999, col: "#ef4444", mat: "wood" }, hamon_pillar: { r: 22, hp: 150, mass: 999, col: "#facc15", mat: "hamon" }, chariot_wheel: { r: 22, hp: 105, mass: 2.4, col: "#b45309", mat: "wood" }, ice_crystal: { r: 21, hp: 85, mass: 999, col: "#38bdf8", mat: "ice" }, obsidian_spire: { r: 23, hp: 175, mass: 999, col: "#ef4444", mat: "stone" }, magma_vent: { r: 20, hp: 95, mass: 999, col: "#f97316", mat: "fire" }, cairo_lamp_pillar: { r: 21, hp: 196, mass: 999, col: "#facc15", mat: "metal" }, cairo_transformer: { r: 22, hp: 95, mass: 999, col: "#38bdf8", mat: "metal" }, cairo_water_main: { r: 21, hp: 90, mass: 999, col: "#0284c7", mat: "metal" }, morioh_vending: { r: 24, hp: 130, mass: 5.5, col: "#38bdf8", mat: "metal" }, morioh_bench: { r: 22, hp: 85, mass: 2.2, col: "#d97706", mat: "wood" }, owson_bin: { r: 17, hp: 96, mass: 1.4, col: "#10b981", mat: "metal" }, morioh_taxi: { r: 36, hp: 195, mass: 5.5, col: "#15803d", mat: "metal" }, morioh_bus: { r: 46, hp: 280, mass: 7.5, col: "#fef9c3", mat: "metal" }, morioh_cafe_table: { r: 13, hp: 55, mass: 1.1, col: "#fef3c7", mat: "wood" }, morioh_shrub: { r: 19, hp: 90, mass: 999, col: "#1e1b4b", mat: "wood" }, morioh_lamp: { r: 10, hp: 70, mass: 999, col: "#fef9c3", mat: "metal" } }; const sp = specs[kind] || specs.wood_crate; return { kind, x, y, r: sp.r, hp: Math.round(sp.hp * 2.6), maxHp: Math.round(sp.hp * 2.6), mass: sp.mass, fixed: !!isFixed, col: sp.col, mat: sp.mat, vx: 0, vy: 0, rot: (Math.random() - 0.5) * 0.35, vrot: 0, hitFlash: 0 }; } function initStageProps(part, stage) { state.props = []; state.propDebris = []; state.propStageKey = part + "_" + stage; if (part === 5 && typeof initPart5StageProps === "function") { initPart5StageProps(stage); return; } if (part === 4 && typeof initPart4StageProps === "function") { initPart4StageProps(stage); return; } if (part === 5 && typeof initPart5StageProps === "function") { initPart5StageProps(stage); return; } if (part === 4 && typeof initPart4StageProps === "function") { initPart4StageProps(stage); return; } if (part === 2) { const w = canvas.width, h = canvas.height; if (stage === 1) { [[150, 196], [w - 150, 196], [150, h - 196], [w - 150, h - 196]].forEach(([x, y]) => state.props.push(spawnPropObj("fire_hydrant", x, y, false))); [[w*0.5 - 175, 136], [w*0.5 + 175, 136], [w*0.5 - 175, h - 136], [w*0.5 + 175, h - 136]].forEach(([x, y]) => state.props.push(spawnPropObj("ny_newsstand", x, y, false))); const s1 = spawnPropObj("ny_sedan", 285, 184, false); s1.rot = 0; s1.isKineticVeh = true; const s2 = spawnPropObj("ny_sedan", w - 285, h - 184, false); s2.rot = Math.PI; s2.isKineticVeh = true; state.props.push(s1, s2); } else if (false) { [[135, 196], [w - 135, 196], [135, h - 196], [w - 135, h - 196]].forEach(([x, y]) => state.props.push(spawnPropObj("aztec_totem", x, y, true))); [[235, 220], [w - 235, 220], [235, h - 220], [w - 235, h - 220]].forEach(([x, y], i) => state.props.push(spawnPropObj(i % 2 === 0 ? "ritual_brazier" : "clay_urn", x, y, false))); } else if (stage === 2) { [[175, 112], [w - 175, 112], [175, h - 112], [w - 175, h - 112]].forEach(([x, y]) => state.props.push(spawnPropObj("venice_gondola", x, y, true))); [[115, 152], [w - 115, 152], [115, h - 152], [w - 115, h - 152]].forEach(([x, y]) => state.props.push(spawnPropObj("striped_pole", x, y, true))); [[220, 215], [w - 220, 215], [220, h - 215], [w - 220, h - 215]].forEach(([x, y], i) => state.props.push(spawnPropObj(i % 2 === 0 ? "oak_barrel" : "clay_urn", x, y, false))); } else if (stage === 3) {  ctx.fillStyle = "#0a0f18"; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = "rgba(30,41,59,0.55)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.44, 0, Math.PI * 2); ctx.stroke(); [[-0.96, -2.46], [0.96, 2.46]].forEach(([a1, a2]) => { [a1, a2].forEach(ang => { ctx.save(); ctx.translate(w * 0.5, h * 0.5); ctx.rotate(ang); ctx.fillStyle = "#452715"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2; ctx.fillRect(145, -18, 296, 36); ctx.strokeRect(145, -18, 296, 36); ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.6; for (let bx = 152; bx < 400; bx += 11) { ctx.beginPath(); ctx.moveTo(bx, -21); ctx.lineTo(bx, 21); ctx.stroke(); } ctx.restore(); }); }); const pr = Math.min(w, h) * 0.34; ctx.save(); ctx.translate(w * 0.5, h * 0.5); ctx.beginPath(); ctx.arc(0, 0, pr, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = "#6e5f4b"; ctx.fillRect(-pr, -pr, pr * 2, pr * 2); for (let y = -pr; y < pr; y += 26) { for (let x = -pr; x < pr; x += 26) { ctx.fillStyle = ((Math.floor((x + pr) / 26) + Math.floor((y + pr) / 26)) % 2 === 0) ? "#7d6d57" : "#5e503f"; ctx.fillRect(x, y, 24, 24); } } ctx.restore(); ctx.strokeStyle = "#a89882"; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, pr, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#292524"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, pr + 4, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#d6c3a5"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } else if (stage === 4) { const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 25, w * 0.5, h * 0.5, w * 0.96); bg.addColorStop(0, "#2d2538"); bg.addColorStop(0.55, "#171826"); bg.addColorStop(1, "#0b0c14"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 36; i++) { const rx = ((i * 193) % (w - 80)) + 40, ry = ((i * 131) % (h - 200)) + 105; ctx.fillStyle = "rgba(30,32,48,0.45)"; ctx.beginPath(); ctx.ellipse(rx, ry, 46, 18, (i % 4) * 0.35, 0, Math.PI * 2); ctx.fill(); } const cr = Math.min(w, h) * 0.36; [[-0.35, 0.35], [0.96, 1.35], [1.96, 2.35], [2.96, 3.35]].forEach(([sA, eA]) => { ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, cr, sA, eA); ctx.stroke(); ctx.strokeStyle = "#44403c"; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, cr, sA + 0.03, eA - 0.03); ctx.stroke(); for (let wa = sA + 0.12; wa < eA - 0.1; wa += 0.16) { ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(w * 0.5 + Math.cos(wa) * cr, h * 0.5 + Math.sin(wa) * cr, 2.4, 0, Math.PI * 2); ctx.fill(); } }); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, cr * 0.96, 0, Math.PI * 2); ctx.stroke(); const fg = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, 96); fg.addColorStop(0, "rgba(254,240,138,0.96)"); fg.addColorStop(0.5, "rgba(249,115,22,0.28)"); fg.addColorStop(1, "rgba(249,115,22,0)"); ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, 96, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } else { ctx.fillStyle = "#293824"; ctx.fillRect(0, 0, w, h); const rimG = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.56); rimG.addColorStop(0, "#4a382e"); rimG.addColorStop(0.96, "#965244"); rimG.addColorStop(1, "#544136"); ctx.fillStyle = rimG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.47, h * 0.39, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#d6c0b2"; ctx.lineWidth = 6; ctx.stroke(); for (let r = 0; r < 32; r++) { const a = (r / 32) * 6.283; ctx.strokeStyle = r % 2 === 0 ? "rgba(18,12,9,0.96)" : "rgba(185,152,132,0.34)"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.29); ctx.lineTo(w * 0.5 + Math.cos(a + 0.04) * w * 0.46, h * 0.5 + Math.sin(a + 0.04) * h * 0.38); ctx.stroke(); } const pitG = ctx.createLinearGradient(w * 0.25, 0, w * 0.78, 0); pitG.addColorStop(0, "#5c473b"); pitG.addColorStop(0.52, "#3b2c24"); pitG.addColorStop(1, "#1c1411"); ctx.fillStyle = pitG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.37, h * 0.29, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#291e18"; ctx.lineWidth = 4; ctx.stroke(); for (let tIdx = 1; tIdx <= 3; tIdx++) { ctx.strokeStyle = `rgba(28, 20, 17, ${0.22 + tIdx * 0.08})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * (0.37 - tIdx * 0.05), h * (0.29 - tIdx * 0.04), 0, 0, Math.PI * 2); ctx.stroke(); } for (let i = 0; i < 48; i++) { const gx = ((i * 196) % (w - 140)) + 70, gy = ((i * 113) % (h - 240)) + 120; ctx.fillStyle = i % 2 === 0 ? "rgba(140,114,98,0.22)" : "rgba(24,17,14,0.28)"; ctx.beginPath(); ctx.arc(gx, gy, 3 + (i % 4), 0, Math.PI * 2); ctx.fill(); } ctx.strokeStyle = "#d97706"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } ctx.restore(); } }
function applyStageBoundaries(ent, isEnemy) { if (ent) { const _bi = getCurrentBgStageInfo(); if (_bi && _bi.part === 5 && _bi.stage === 1) { const _pd5 = (ent.r || 16) + 2; if (ent.y - _pd5 < 294) ent.y = 294 + _pd5; if (ent.y + _pd5 > canvas.height - 95) ent.y = canvas.height - 95 - _pd5; } else if (_bi && _bi.part === 5 && typeof applyPart5StageCollision === "function") { applyPart5StageCollision(ent, _bi.stage); } if (_bi && _bi.part === 4) { const _pd = (ent.r || 16) + 2, _mY4 = (_bi.stage === 2 ? 48 : _bi.stage === 3 ? 98 : _bi.stage === 4 ? 36 : _bi.stage === 5 ? 128 : 242), _mX4 = (_bi.stage === 2 ? 38 : (_bi.stage === 3 || _bi.stage === 4) ? 36 : 196); if (ent.y - _pd < _mY4) { ent.y = _mY4 + _pd; if (ent.kbVy < 0) ent.kbVy = 0; } if (ent.x - _pd < _mX4) { ent.x = _mX4 + _pd; if (ent.kbVx < 0) ent.kbVx = 0; } if (_bi.stage === 2 && typeof applyPart4Stage2Collision === "function") applyPart4Stage2Collision(ent); if (_bi.stage === 3) { const _p4Sea = Math.round((canvas.width || 1396) * 0.78) - 22 - _pd; if (ent.x > _p4Sea) ent.x = _p4Sea; } if (_bi.stage === 4 && typeof applyPart4Stage4Collision === "function") applyPart4Stage4Collision(ent); if (_bi.stage === 5 && typeof applyPart4Stage5Collision === "function") applyPart4Stage5Collision(ent); if (typeof pushOutPart4RectProps === "function") pushOutPart4RectProps(ent); } } if (isEnemy && ent && ent.weapon === "cream" && ent.vcMove && ent.vcMove.kind === "p2_annihilate" && ent.vcMove.phase === "arena_spiral") return; if (!ent) return; const info = getCurrentBgStageInfo(); const w = canvas.width, h = canvas.height; const steerAround = (obsX, obsY) => { if (!isEnemy || !state.player) return; const toP = Math.atan2(state.player.y - ent.y, state.player.x - ent.x); const away = Math.atan2(ent.y - obsY, ent.x - obsX); const t1 = away + Math.PI * 0.5, t2 = away - Math.PI * 0.5; const choose = Math.abs(Math.atan2(Math.sin(t1 - toP), Math.cos(t1 - toP))) < Math.abs(Math.atan2(Math.sin(t2 - toP), Math.cos(t2 - toP))) ? t1 : t2; ent.x += Math.cos(choose) * (ent.speed || 196) * 0.022; ent.y += Math.sin(choose) * (ent.speed || 196) * 0.022; }; if (info.part === 3 && info.stage === 2) { const pad = (ent.r || 16) + 2; if (ent.y + pad > h - 150) ent.y = h - 150 - pad; } if (info.part === 3 && info.stage === 3) { const pad = (ent.r || 16) + 2; if (ent.y - pad < 124) ent.y = 124 + pad; if (ent.y + pad > h - 124) ent.y = h - 124 - pad; } if (info.part === 3 && info.stage === 5) { const pad = (ent.r || 16) + 4; if (ent.x < 56 + pad) ent.x = 56 + pad; if (ent.x > w - 56 - pad) ent.x = w - 56 - pad; if (ent.y < 118 + pad) ent.y = 118 + pad; if (ent.y > h - 110 - pad) ent.y = h - 110 - pad; } if (isEnemy && ent.wofOnCliff) return; if (info.part === 3 && info.stage === 1 && !(isEnemy && ent.dbmState)) { blockShipCargoHatch(ent, w, h); const pad = (ent.r || 16) + 4; const bowX = w * 0.27 + pad, bowY = h * 0.5; const dyN = Math.abs(ent.y - bowY) / Math.max(1, h * 0.5 - 104); const minX = bowX + Math.pow(Math.min(1.4, dyN), 1.6) * (w * 0.52); if (ent.x < minX) ent.x = minX; } if (info.part === 3 && info.stage === 2) { const pad = (ent.r || 16) + 4; if (ent.x < w * 0.16 + pad) ent.x = w * 0.16 + pad; if (ent.x > w * 0.74 - pad) ent.x = w * 0.74 - pad; } if (info.part === 3 && info.stage === 3) { const pad = (ent.r || 16) + 4; const wallY = ent.x >= w * 0.52 ? (h * 0.58 + 4) : (h * 0.43 + 4); if (ent.y - pad < wallY) ent.y = wallY + pad; } if (info.part === 3 && info.stage === 4 && !(isEnemy && ent.weapon === "cream" && (ent.vcMove || ent.vcState === "void_ball"))) { const pad = (ent.r || 16) + 2; const inOpening = (state.erasedWallZones || []).some(z => Math.hypot(ent.x - z.x, ent.y - z.y) <= z.r - 6) || Math.abs(ent.y - h * 0.34) <= (42 - pad) || Math.abs(ent.y - h * 0.96) <= (42 - pad); if (!inOpening) { const cols = new Array(w * 0.25, w * 0.75); cols.forEach(cx => { if (Math.abs(ent.x - cx) < 16 + pad) { ent.x = ent.x < cx ? (cx - 16 - pad) : (cx + 16 + pad); steerAround(cx, ent.y); } }); } } if (info.part === 3 && info.stage === 5) { const pad = (ent.r || 16) + 4; if (ent.y - pad < 210) ent.y = 210 + pad; } if (info.part === 2 && info.stage === 2) {
    const cx = w * 0.5, pad = (ent.r || 16) + 4, alcR = 178 + pad;
    const adx = ent.x - cx, ady = ent.y - 92, ad = Math.hypot(adx, ady);
    if (ad < alcR && ent.y > 92) { const k = alcR / (ad || 1); ent.x = cx + adx * k; ent.y = 92 + ady * k; steerAround(cx, 92); }
    if (ent.y - pad < 246) {
      if (ent.x - pad < 136) { ent.x = 136 + pad; steerAround(80, 175); }
      if (ent.x + pad > w - 136) { ent.x = w - 136 - pad; steerAround(w - 80, 175); }
    }
    if (Math.abs(ent.x - cx) < 96 + pad && ent.y + pad > h - 118) { ent.y = h - 118 - pad; steerAround(cx, h - 104); }
  }
  if (info.part === 2 && info.stage === 5) applyCraterRules(ent, isEnemy, w, h); if (isEnemy && ent.wofOnCliff) return; if (info.part === 3 && info.stage === 1 && !(isEnemy && ent.dbmState)) blockShipCargoHatch(ent, w, h); if (info.part === 1 && info.stage === 1) { const pad = (ent.r || 16) + 2; if (ent.y - pad < 146 && ent.x - pad < 18 + w * 0.36) ent.y = 146 + pad; if (ent.y - pad < 156 && ent.x + pad > w * 0.54) ent.y = 156 + pad; } if (info.part === 1 && info.stage === 5) { const pad = (ent.r || 16) + 4; const rx1 = w * 0.14 + pad, rx2 = w * 0.86 - pad, ry1 = 216 + pad, ry2 = h - 106 - pad; if (ent.x < rx1) ent.x = rx1; if (ent.x > rx2) ent.x = rx2; if (ent.y < ry1) ent.y = ry1; if (ent.y > ry2) ent.y = ry2; } if (info.part === 2 && info.stage === 4) { const cx = w * 0.5, cy = h * 0.5, cr = Math.min(w, h) * 0.36, pad = (ent.r || 16) + 20; const dx = ent.x - cx, dy = ent.y - cy, d = Math.hypot(dx, dy), ang = Math.atan2(dy, dx); for (let seg = 0; seg < 4; seg++) { const midA = seg * 1.57; const diff = Math.abs(Math.atan2(Math.sin(ang - midA), Math.cos(ang - midA))); if (diff <= 0.40 && Math.abs(d - cr) < pad && d > 0.01) { const pushR = d < cr ? (cr - pad) : (cr + pad); ent.x = cx + (dx / d) * pushR; ent.y = cy + (dy / d) * pushR; steerAround(cx + Math.cos(ang) * cr, cy + Math.sin(ang) * cr); } } } if (info.part === 2 && info.stage === 3) { const cx = w * 0.5, cy = h * 0.5, pr = Math.min(w, h) * 0.34, pad = (ent.r || 16) + 4, bw = 32; const dx = ent.x - cx, dy = ent.y - cy, d = Math.hypot(dx, dy); const onVBridge = Math.abs(dx) <= bw; const onHBridge = Math.abs(dy) <= bw; if (d > pr - pad && !onVBridge && !onHBridge) { const cVx = cx + Math.max(-bw, Math.min(bw, dx)), cVy = ent.y; const dV = Math.hypot(ent.x - cVx, ent.y - cVy); const cHx = ent.x, cHy = cy + Math.max(-bw, Math.min(bw, dy)); const dH = Math.hypot(ent.x - cHx, ent.y - cHy); const cCx = cx + (dx / (d || 1)) * (pr - pad), cCy = cy + (dy / (d || 1)) * (pr - pad); const dC = Math.hypot(ent.x - cCx, ent.y - cCy); if (dC <= dV && dC <= dH) { ent.x = cCx; ent.y = cCy; } else if (dV <= dH) { ent.x = cVx; ent.y = cVy; } else { ent.x = cHx; ent.y = cHy; } } } if (isEnemy && state.props) { state.props.forEach(pr => { if (pr.hp > 0 && pr.mass >= 50) { const pdx = ent.x - pr.x, pdy = ent.y - pr.y, pd = Math.hypot(pdx, pdy); if (pd < pr.r + (ent.r || 16) + 4 && pd > 0.01) { ent.x = pr.x + (pdx / pd) * (pr.r + (ent.r || 16) + 4); ent.y = pr.y + (pdy / pd) * (pr.r + (ent.r || 16) + 4); steerAround(pr.x, pr.y); } } }); } } function shatterProp(pr) { if (pr.kind === "fire_hydrant" && typeof triggerStraizoHydrantGeyser === "function") triggerStraizoHydrantGeyser(pr.x, pr.y); if (pr.kind === "uv_lamp" && typeof triggerBunkerUVField === "function") triggerBunkerUVField(pr.x, pr.y); if (pr.kind === "bunker_console") { state.shake = Math.max(state.shake || 0, 14); state.effects.push({ type: "water_ripple", x: pr.x, y: pr.y, r: 150, color: "#38bdf8", life: 0.45, maxLife: 0.45 }); state.enemies.forEach(en => { if (en && en.hp > 0 && Math.hypot(en.x - pr.x, en.y - pr.y) <= 155) { damageEnemy(en, 75, true, 420, Math.atan2(en.y - pr.y, en.x - pr.x)); en.stun = Math.max(en.stun || 0, 1.45); } }); addFloater(pr.x, pr.y - 32, "GENERATOR ARC OVERLOAD!!", "#38bdf8"); }     if (pr.kind === "morioh_port_transformer") {
      if (typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
      state.shake = Math.max(state.shake || 0, 12);
      state.effects.push({ type: "ring", x: pr.x, y: pr.y, r: 10, maxR: 158, color: "#facc15", life: 0.34, maxLife: 0.34 });
      state.effects.push({ type: "ring", x: pr.x, y: pr.y, r: 6, maxR: 112, color: "#38bdf8", life: 0.26, maxLife: 0.26 });
      if (typeof addFloater === "function") addFloater(pr.x, pr.y - 24, "HIGH-VOLTAGE EMP!", "#facc15");
      (state.enemies || []).forEach(e2 => {
        if (e2 && e2.hp > 0 && Math.hypot(e2.x - pr.x, e2.y - pr.y) <= 158 + (e2.r || 16)) {
          e2.stun = Math.max(e2.stun || 0, 1.6);
          if (typeof damageEnemy === "function") damageEnemy(e2, e2.faction === "p4_rhcp_spark" ? 196 : 85, false, 180, Math.atan2(e2.y - pr.y, e2.x - pr.x));
        }
      });
    }
    if (pr.kind === "ny_sedan") { state.shake = Math.max(state.shake || 0, 15); state.effects.push({ type: "water_ripple", x: pr.x, y: pr.y, r: 145, color: "#f97316", life: 0.48, maxLife: 0.48 }); state.enemies.forEach(en => { if (en && en.hp > 0 && Math.hypot(en.x - pr.x, en.y - pr.y) <= 150) { const ka = Math.atan2(en.y - pr.y, en.x - pr.x); damageEnemy(en, 95, true, 540, ka); en.burnTimer = Math.max(en.burnTimer || 0, 3.5); en.burnDmg = Math.max(en.burnDmg || 0, 12); } }); addFloater(pr.x, pr.y - 34, "1938 SEDAN FUEL EXPLOSION!!", "#f97316"); } if (pr.kind === "sarcophagus" || pr.kind === "tombstone") { const info = getCurrentBgStageInfo(); const vPart = info.part === 2 ? 2 : 1; const vFac = vPart === 2 ? "p2_vampire" : "p1_ghoul"; const scale = 1 + ((state.wave || 1) - 1) * 0.25; var _eDiff = (typeof getJojoDifficulty === "function") ? getJojoDifficulty() : { hp: 1, dmg: 1 }; var _eDiff = (typeof getJojoDifficulty === "function") ? getJojoDifficulty() : { hp: 1, dmg: 1 }; state.enemies.push({ x: pr.x, y: pr.y, r: 18, hp: Math.round(105 * scale), maxHp: Math.round(105 * scale), dmg: Math.round(23 * scale), speed: 215, type: "grunt", archetype: "rusher", faction: vFac, partId: vPart, color: vPart === 2 ? "#9a3412" : "#7f1d1d", attackCd: 0.9, stun: 0.2, burnTimer: 0, burnDmg: 0, vx: 0, vy: 0, patrolDir: 1, orbitAngle: 0, orbitDir: 1, strafeTimer: 0, strafeDir: 1, animPhase: 0 }); addFloater(pr.x, pr.y - 24, "VAMPIRE AWAKENS!", "#c084fc"); } HFTFAudio.playSFX("parry"); state.shake = Math.max(state.shake || 0, 6); state.effects.push({ type: "ring", x: pr.x, y: pr.y, r: pr.r * 2.4, color: pr.col || "#facc15", life: 0.3, maxLife: 0.3 }); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.random() * 0.4; const spd = 95 + Math.random() * 175; state.propDebris.push({ x: pr.x, y: pr.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, rot: Math.random() * 6, vrot: (Math.random() - 0.5) * 16, size: 5 + Math.random() * 5, col: pr.col || "#facc15", life: 0.55, maxLife: 0.55 }); } } function updateProps(dt) {
  const info = getCurrentBgStageInfo();
  const key = info.part + "_" + info.stage + "_w" + (state.wave || 1);
  if (state.propStageKey !== key || !state.props || (info.part === 4 && !state.props.some(pr => pr && pr.kind && pr.kind.startsWith("morioh_"))) || (info.part === 5 && !state.props.some(pr => pr && pr.kind && pr.kind.startsWith("p5_")))) { initStageProps(info.part, info.stage); state.propStageKey = key; }
  const p = state.player;
  applyStageBoundaries(p, false); if (((selectedArc && selectedArc.id === 4) || (state && state.debugBgPart === 4)) && p) { const _p4st = (typeof getCurrentBgStageInfo === "function" ? getCurrentBgStageInfo().stage : 1); const _minY4 = (_p4st === 2 ? 48 : _p4st === 3 ? 98 : _p4st === 4 ? 36 : _p4st === 5 ? 146 : 244), _minX4 = (_p4st === 2 ? 38 : (_p4st === 3 || _p4st === 4) ? 36 : 196); if (p.y < _minY4) p.y = _minY4; if (p.x < _minX4) p.x = _minX4; }
  if (state.props) {
    state.props.forEach(pr => {
      if (!pr || pr.hp <= 0 || !pr.isKineticVeh) return;
      if (p && (p.barrageTimer > 0 || p.isBarraging) && Math.hypot(p.x + Math.cos(p.angle || 0) * 52 - pr.x, p.y + Math.sin(p.angle || 0) * 52 - pr.y) < pr.r + 52) {
        pr._kTick = (pr._kTick || 0) + dt;
        if (pr._kTick >= 0.14) { pr._kTick = 0; pr.kineticHits = Math.min(18, (pr.kineticHits || 0) + 1); pr.col = "#facc15"; state.effects.push({ type: "ring", x: pr.x, y: pr.y, r: 16, maxR: pr.r + 22, color: "#facc15", life: 0.22, maxLife: 0.22 }); addFloater(pr.x, pr.y - 28, "KINETIC x" + pr.kineticHits + "!", "#facc15"); }
      }
      if (p && p.standExtend > 0 && !pr.launched && Math.hypot(p.x + Math.cos(p.angle || 0) * 46 - pr.x, p.y + Math.sin(p.angle || 0) * 46 - pr.y) < pr.r + 48) {
        pr.launched = true; const la = p.angle || 0, spd = 796 + (pr.kineticHits || 0) * 28;
        pr.vx = Math.cos(la) * spd; pr.vy = Math.sin(la) * spd; pr.rot = la;
        HFTFAudio.playSFX("m1_heavy"); state.shake = Math.max(state.shake || 0, 11);
        addFloater(pr.x, pr.y - 30, "1938 SEDAN LAUNCH!!", "#facc15");
      }
      if (pr.launched) {
        pr.x += pr.vx * dt; pr.y += pr.vy * dt; if (pr.shape === "kira_stray_bubble") { if (state.player) { const _ba = Math.atan2(state.player.y - pr.y, state.player.x - pr.x); pr.vx += Math.cos(_ba) * 420 * dt; pr.vy += Math.sin(_ba) * 420 * dt; } if ((pr.life <= 0.04 || (state.player && Math.hypot(state.player.x - pr.x, state.player.y - pr.y) <= (pr.r || 16) + (state.player.r || 16))) && !pr._det) { pr._det = true; pr.life = 0; if (typeof window.spawnKiraBossExplosion === "function") window.spawnKiraBossExplosion(pr.x, pr.y, pr.blastRad || 124, "#6ee7b7"); if (state.player && Math.hypot(state.player.x - pr.x, state.player.y - pr.y) <= (pr.blastRad || 108) + (state.player.r || 16)) { if (typeof hurtPlayer === "function") hurtPlayer(pr.dmg || 48); const _ka = Math.atan2(state.player.y - pr.y, state.player.x - pr.x); state.player.kbVx = Math.cos(_ka) * 780; state.player.kbVy = Math.sin(_ka) * 780; } } }
        (state.enemies || []).forEach(en => {
          if (en && en.hp > 0 && Math.hypot(en.x - pr.x, en.y - pr.y) <= pr.r + (en.r || 18)) {
            const kd = 85 + (pr.kineticHits || 0) * 24;
            damageEnemy(en, kd, true, 960, pr.rot); en.stun = Math.max(en.stun || 0, 1.3);
            pr.hp = 0; shatterProp(pr);
          }
        });
        if (pr.hp > 0 && (pr.x <= 96 || pr.x >= canvas.width - 96 || pr.y <= 130 || pr.y >= canvas.height - 125)) {
          pr.hp = 0; shatterProp(pr);
        }
      }
    });
  }
  if (info.part === 2 && info.stage === 4) {
    state.bonfireTick = (state.bonfireTick || 0) - dt;
    if (state.bonfireTick <= 0) {
      state.bonfireTick = 0.45;
      const bx = canvas.width * 0.5, by = canvas.height * 0.5;
      if (p && Math.hypot(p.x - bx, p.y - by) <= 28 + p.r) { hurtPlayer(8); p.burnTimer = Math.max(p.burnTimer || 0, 1.8); p.burnDmg = Math.max(p.burnDmg || 0, 4); }
      state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp > 0 && Math.hypot(en.x - bx, en.y - by) <= 28 + en.r) { damageEnemy(en, 12, false, 80, Math.atan2(en.y - by, en.x - bx)); en.burnTimer = Math.max(en.burnTimer || 0, 2.0); } });
    }
  }
  state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return; if (en.hp > 0) applyStageBoundaries(en, true); });
  if (!state.props) return;
  const tsActive = ((state.timeStopTimer > 0 || (state.bossTimeStopTimer && state.bossTimeStopTimer > 0)) && state.timeStopZone);
  state.props.forEach(pr => {
    if (pr.hp <= 0 && !tsActive) return;
    const inTs = !!(tsActive && Math.hypot(pr.x - state.timeStopZone.x, pr.y - state.timeStopZone.y) <= state.timeStopZone.r);
    if (!inTs && (pr.tsStoredDmg > 0 || Math.hypot(pr.tsStoredVx || 0, pr.tsStoredVy || 0) > 1)) {
      const mag = Math.hypot(pr.tsStoredVx || 0, pr.tsStoredVy || 0);
      const lAng = mag > 1 ? Math.atan2(pr.tsStoredVy, pr.tsStoredVx) : (p ? p.angle : 0);
      const lSpd = Math.min(1380, Math.max(780, mag * 1.15));
      pr.vx = Math.cos(lAng) * lSpd;
      pr.vy = Math.sin(lAng) * lSpd;
      pr.vrot = (Math.random() < 0.5 ? 1 : -1) * 14;
      pr.tsAirborne = 1.35;
      pr.tsChargeRatio = Math.max(0.25, Math.min(1, pr.tsCharge || 0.35)); pr.tsImpactDmg = Math.round(48 + (pr.tsStoredDmg || 0) * 1.35);
      state.effects.push({ type: "ring", x: pr.x, y: pr.y, r: pr.r * 2.4, color: "#facc15", life: 0.30, maxLife: 0.30 });
      pr.tsStoredDmg = 0; pr.tsStoredVx = 0; pr.tsStoredVy = 0; pr.tsCharge = 0;
    }
    if (pr.hitFlash > 0) pr.hitFlash = Math.max(0, pr.hitFlash - dt);
    if (pr.iceTimer > 0) { pr.iceTimer -= dt; if (pr.iceTimer <= 0) { pr.iceTimer = 0; state.effects.push({ type: "ring", x: pr.x, y: pr.y, r: 10, maxR: pr.r + 28, color: "#7dd3fc", life: 0.28, maxLife: 0.28 }); if (state.stats.tsPropKinetic && (pr.tsStoredDmg || 0) > 0) { pr.tsAirborne = 0.85; pr.tsImpactDmg = Math.max(96, Math.round(pr.tsStoredDmg)); pr.tsChargeRatio = pr.tsCharge || 1; pr.vx = (pr.tsStoredVx || Math.cos(p ? p.angle : 0) * 960); pr.vy = (pr.tsStoredVy || Math.sin(p ? p.angle : 0) * 960); pr.vrot = 14; pr.tsStoredDmg = 0; pr.tsStoredVx = 0; pr.tsStoredVy = 0; pr.tsCharge = 0; addFloater(pr.x, pr.y - 26, "ICE SHATTER LAUNCH!", "#38bdf8"); } } } if (!inTs && !(pr.iceTimer > 0) && (pr.tsAirborne > 0 || !pr.fixed || pr.mass < 50)) {
      pr.x += (pr.vx || 0) * dt; pr.y += (pr.vy || 0) * dt; pr.rot = (pr.rot || 0) + (pr.vrot || 0) * dt;
      if (pr.tsAirborne > 0) {
        pr.tsAirborne -= dt;
        const minX = 36 + pr.r, maxX = canvas.width - 36 - pr.r, minY = 108 + pr.r, maxY = canvas.height - 106 - pr.r;
        let hitEnemy = false;
        state.enemies.forEach(en => { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
          if (!hitEnemy && en.hp > 0 && Math.hypot(en.x - pr.x, en.y - pr.y) <= pr.r + en.r + 6) {
            hitEnemy = true;
            const finalPropDmg = (en.type === "boss") ? Math.max(15, Math.round((en.maxHp / 12) * (pr.tsChargeRatio || 1))) : (pr.tsImpactDmg || 75); damageEnemy(en, finalPropDmg, true, 396, Math.atan2(pr.vy, pr.vx));
            addFloater(en.x, en.y - 26, "TIME-STOP LAUNCH! -" + finalPropDmg, "#facc15");
          }
        });
        if (hitEnemy || pr.tsAirborne <= 0 || pr.x <= minX || pr.x >= maxX || pr.y <= minY || pr.y >= maxY) {
          pr.x = Math.max(minX, Math.min(maxX, pr.x)); pr.y = Math.max(minY, Math.min(maxY, pr.y));
          pr.hp = 0; shatterProp(pr); return;
        }
      } else {
        pr.vx = (pr.vx || 0) * Math.pow(0.06, dt); pr.vy = (pr.vy || 0) * Math.pow(0.06, dt); pr.vrot = (pr.vrot || 0) * Math.pow(0.05, dt);
        pr.x = Math.max(34 + pr.r, Math.min(canvas.width - 34 - pr.r, pr.x));
        pr.y = Math.max(106 + pr.r, Math.min(canvas.height - 104 - pr.r, pr.y));
      }
    }
    if (p) {
      const dx = pr.x - p.x, dy = pr.y - p.y, d = Math.hypot(dx, dy);
      if (d < pr.r + p.r && d > 0.01) {
        const nx = dx / d, ny = dy / d, ov = (pr.r + p.r) - d;
        if (inTs || pr.iceTimer > 0 || pr.mass >= 50) { p.x -= nx * ov; p.y -= ny * ov; }
        else { pr.x += nx * ov * 0.96; pr.y += ny * ov * 0.96; p.x -= nx * ov * 0.35; p.y -= ny * ov * 0.35; pr.vx = (pr.vx || 0) + nx * 130; pr.vy = (pr.vy || 0) + ny * 130; }
      }
      if ((p.standExtend > 0 || p.barrageTimer > 0 || p.dashTimer > 0) && d <= pr.r + p.r + 58) {
        const angDiff = Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - p.angle), Math.cos(Math.atan2(dy, dx) - p.angle)));
        if (angDiff <= 1.15 || p.dashTimer > 0) {
          pr.hitFlash = 0.1;
          if ((inTs || pr.iceTimer > 0) && state.stats.tsPropKinetic) {
            pr.tsStoredDmg = (pr.tsStoredDmg || 0) + (p.barrageTimer > 0 ? 120 : 170) * dt;
            pr.tsCharge = Math.min(1, (pr.tsCharge || 0) + 1.45 * dt);
            if (pr.mass < 50) { pr.tsStoredVx = (pr.tsStoredVx || 0) + Math.cos(p.angle) * 1960 * dt; pr.tsStoredVy = (pr.tsStoredVy || 0) + Math.sin(p.angle) * 1960 * dt; }
          } else {
            pr.hp -= (p.barrageTimer > 0 ? 95 : 140) * dt;
            if (pr.mass < 50) { pr.vx = (pr.vx || 0) + Math.cos(p.angle) * 440 * dt; pr.vy = (pr.vy || 0) + Math.sin(p.angle) * 440 * dt; pr.vrot = (pr.vrot || 0) + 6 * dt; }
          }
        }
      }
    }
    state.projectiles.forEach(pj => {
      if (pj.life > 0 && Math.hypot(pj.x - pr.x, pj.y - pr.y) <= pr.r + (pj.r || 6)) {
        pr.hitFlash = 0.12;
        const pa = Math.atan2(pj.vy || 0, pj.vx || 1);
        if ((inTs || pr.iceTimer > 0) && state.stats.tsPropKinetic) {
          pr.tsStoredDmg = (pr.tsStoredDmg || 0) + Math.max(18, pj.dmg || 22);
          pr.tsCharge = Math.min(1, (pr.tsCharge || 0) + 0.35);
          if (pr.mass < 50) { pr.tsStoredVx = (pr.tsStoredVx || 0) + Math.cos(pa) * 520; pr.tsStoredVy = (pr.tsStoredVy || 0) + Math.sin(pa) * 520; }
        } else {
          pr.hp -= Math.max(18, pj.dmg || 22);
          if (pr.mass < 50) { pr.vx = (pr.vx || 0) + Math.cos(pa) * 220; pr.vy = (pr.vy || 0) + Math.sin(pa) * 220; }
        }
        if (!pj.pierce) pj.life = 0;
      }
    });
    if (!inTs && !(pr.iceTimer > 0) && pr.hp <= 0) shatterProp(pr);
  });
  state.props = state.props.filter(pr => pr.hp > 0);
  if (state.propDebris) {
    const _bgI = getCurrentBgStageInfo(); if (_bgI.part === 3 && _bgI.stage === 2) drawCanyonLayeredCliff(ctx, canvas.width, canvas.height); (state.frozenRoadZones || []).forEach((fz, idx) => { fz.life -= 0.016; if (fz.life <= 0) { state.frozenRoadZones.splice(idx, 1); return; } const a = Math.min(1, fz.life); ctx.save(); ctx.globalAlpha = a * 0.85; drawRidgedGlacierRoad(ctx, fz); ctx.restore(); }); drawTrafficHazards(ctx); (state.enemies || []).forEach(e => { if (e && e.weapon === "cream") drawVanillaIceSpeechBubble(ctx, e); if (e && e.weapon === "horus") { drawHorusStreetBeam(ctx, e); drawHorusFrostBreathCone(ctx, e); } }); if (state.player && state.player.brufordSnaredBy) drawPlayerHairSnareWrap(ctx, state.player); state.propDebris.forEach(db => { db.x += db.vx * dt; db.y += db.vy * dt; db.rot += db.vrot * dt; db.life -= dt; });
    state.propDebris = state.propDebris.filter(db => db.life > 0);
  }
}
function drawProps(ctx) { if (!state.props) return; const now = performance.now() * 0.001; state.props.forEach(pr => { if (pr.hp <= 0) return; ctx.save(); ctx.translate(pr.x, pr.y); if (!pr.hw) { ctx.fillStyle = "rgba(9,13,22,0.52)"; ctx.beginPath(); ctx.ellipse(6, 8, pr.r * 1.08, pr.r * 0.84, 0.15, 0, Math.PI * 2); ctx.fill(); } const k = pr.kind; if (k === "ny_sedan") {
      ctx.rotate(pr.rot || 0);
      if ((pr.kineticHits || 0) > 0) { ctx.shadowColor = "#facc15"; ctx.shadowBlur = 16; }
      const hlG = ctx.createLinearGradient(58, 0, 125, 0); hlG.addColorStop(0, "rgba(254,240,138,0.34)"); hlG.addColorStop(1, "rgba(254,240,138,0)"); ctx.fillStyle = hlG;
      ctx.beginPath(); ctx.moveTo(58, -14); ctx.lineTo(125, -30); ctx.lineTo(125, -2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(58, 14); ctx.lineTo(125, 2); ctx.lineTo(125, 30); ctx.closePath(); ctx.fill();
      [[34, -27], [34, 27], [-34, -27], [-34, 27]].forEach(([wx, wy]) => { ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(wx - 13, wy - 4.5, 26, 9, 3); ctx.fill(); ctx.stroke(); });
      ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-52, -26, 104, 52, 16); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#27272a"; ctx.strokeStyle = (pr.kineticHits || 0) > 0 ? "#facc15" : "#090d16"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-50, -20, 102, 40, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(50, -14, 4, 28); ctx.fillStyle = "#0f172a"; ctx.fillRect(6, -15, 11, 30); ctx.fillRect(-16, -18, 18, 4); ctx.fillRect(-38, -18, 18, 4); ctx.fillRect(-16, 14, 18, 4); ctx.fillRect(-38, 14, 18, 4);
      ctx.fillStyle = "#e2e8f0"; ctx.fillRect(57, -21, 3.5, 42); ctx.fillRect(-57, -20, 3.5, 40);
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(54, -14, 4.5, 0, Math.PI * 2); ctx.arc(54, 14, 4.5, 0, Math.PI * 2); ctx.fill();
    } else if (k === "fire_hydrant") {
      ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 13.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(-16, -3.5, 32, 7); ctx.strokeRect(-16, -3.5, 32, 7); ctx.fillRect(-3.5, -16, 7, 32); ctx.strokeRect(-3.5, -16, 7, 32);
      ctx.fillStyle = "#dc2966"; ctx.beginPath(); ctx.arc(0, 0, 10.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(0, 0, 4.2, 0, Math.PI * 2); ctx.fill();
    } else if (k === "ny_newsstand") {
      ctx.fillStyle = "#451a03"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-24, -14, 48, 28, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.fillRect(-19, -9, 16, 12); ctx.fillRect(3, -9, 16, 12);
      for(let s = 0; s < 6; s++){ ctx.fillStyle = s % 2 === 0 ? "#15803d" : "#facc15"; ctx.fillRect(-23 + s * 7.6, 3, 7.6, 9); }
    } else if (k === "uv_lamp") {
      for(let leg = 0; leg < 3; leg++){ const la = (leg / 3) * Math.PI * 2 + 0.5; ctx.strokeStyle = "#334155"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(la)*16, Math.sin(la)*16); ctx.stroke(); }
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d8b4fe"; ctx.beginPath(); ctx.arc(0, 0, 8.5, 0, Math.PI * 2); ctx.fill();
    } else if (k === "bunker_console") {
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-26, -15, 52, 30, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#052e16"; ctx.fillRect(-20, -10, 22, 13); ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-18, -3); ctx.lineTo(-14, -7); ctx.lineTo(-10, -1); ctx.lineTo(-5, -8); ctx.lineTo(0, -3); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(10, -4, 4, 0, Math.PI * 2); ctx.arc(20, -4, 4, 0, Math.PI * 2); ctx.fill();
    } else if (k === "steel_ammo_crate") {
      ctx.fillStyle = "#4d5d2a"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-19, -14, 38, 28, 4); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#1a200d"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-19, -5); ctx.lineTo(19, -5); ctx.moveTo(-19, 5); ctx.lineTo(19, 5); ctx.stroke();
      ctx.fillStyle = "#eab308"; ctx.fillRect(-16, -12, 4, 4); ctx.fillRect(12, -12, 4, 4); ctx.fillRect(-16, 8, 4, 4); ctx.fillRect(12, 8, 4, 4);
    } else if (k === "cairo_lamp_pillar") {
      const pulse = Math.sin(now * 4 + pr.x) * 0.5 + 0.5;
      const lg = ctx.createRadialGradient(0, 0, 4, 0, 0, 56); lg.addColorStop(0, "rgba(253,224,71,0.45)"); lg.addColorStop(1, "rgba(253,224,71,0)");
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1c1917"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#78350f"; ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 11.5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(0, 0, 6.5 + pulse * 1.1, 0, Math.PI * 2); ctx.fill();
    } else if (k === "cairo_transformer") {
      const pulse = Math.sin(now * 6 + pr.x) * 0.5 + 0.5;
      const sg = ctx.createLinearGradient(-20, -18, 20, 18); sg.addColorStop(0, "#475596"); sg.addColorStop(0.5, "#1e293b"); sg.addColorStop(1, "#0f172a");
      ctx.fillStyle = sg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.roundRect(-21, -17, 42, 34, 6); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(-18, -14, 36, 28, 4); ctx.stroke();
      ctx.fillStyle = "#090d16"; for (let vy = -10; vy <= 10; vy += 5) ctx.fillRect(-15, vy - 1.2, 12, 2.4);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-10, -20); ctx.lineTo(0, -24 + pulse * 3); ctx.lineTo(10, -20); ctx.stroke();
      ctx.fillStyle = "#0284c7"; ctx.beginPath(); ctx.arc(6, 0, 8.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#bae6fd"; ctx.beginPath(); ctx.arc(6, 0, 4.5 + pulse * 1.4, 0, Math.PI * 2); ctx.fill();
    } else if (typeof drawPart5Prop === "function" && drawPart5Prop(ctx, pr)) { } else if (typeof drawPart4Prop === "function" && drawPart4Prop(ctx, pr)) { } else if (k === "cairo_water_main") {
      const wg = ctx.createRadialGradient(-6, -6, 3, 0, 0, 22); wg.addColorStop(0, "#7dd3fc"); wg.addColorStop(0.55, "#0284c7"); wg.addColorStop(1, "#0c4a6e");
      ctx.fillStyle = wg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 16.5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#e0f2fe"; ctx.fillRect(-13, -7, 4, 14);
      ctx.strokeStyle = "#dc2966"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(0, 0, 8.5, 0, Math.PI * 2); ctx.stroke();
      for (let sp = 0; sp < 4; sp++) { const sa = (sp / 4) * Math.PI + now * 0.4; ctx.beginPath(); ctx.moveTo(Math.cos(sa) * -8.5, Math.sin(sa) * -8.5); ctx.lineTo(Math.cos(sa) * 8.5, Math.sin(sa) * 8.5); ctx.stroke(); }
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
    } else if (k === "gas_lamp") { const g = ctx.createRadialGradient(0, 0, 3, 0, 0, 50); g.addColorStop(0, "rgba(253,224,71,0.5)"); g.addColorStop(1, "rgba(253,224,71,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 50, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#96748b"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(0, 0, 7 + Math.sin(now * 8) * 0.9, 0, Math.PI * 2); ctx.fill(); } else if (k === "market_cart") { ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.roundRect(-26, -18, 52, 36, 5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#92400e"; ctx.fillRect(-21, -14, 19, 28); ctx.fillRect(2, -14, 19, 28); ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.ellipse(-2, -3, 19, 8, 0.12, 0, Math.PI * 2); ctx.fill(); } else if (k === "tombstone") { ctx.fillStyle = "#396314"; ctx.beginPath(); ctx.ellipse(0, 18, 22, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#96748b"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.roundRect(-16, -22, 32, 36, 12); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, 4); ctx.moveTo(-7, -7); ctx.lineTo(7, -7); ctx.stroke(); } else if (k === "moss_boulder") { ctx.fillStyle = "#44403c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(0, 0, 25, 20, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#3f9612"; ctx.beginPath(); ctx.ellipse(-6, -6, 14, 8, -0.2, 0, Math.PI * 2); ctx.fill(); } else if (k === "sarcophagus") { ctx.fillStyle = "#1e1b4b"; ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.roundRect(-17, -24, 34, 48, 8); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(0, 16); ctx.moveTo(-9, -6); ctx.lineTo(9, -6); ctx.stroke(); } else if (k === "dio_throne") { ctx.fillStyle = "#450a0a"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.roundRect(-29, -24, 58, 48, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#991b1b"; ctx.beginPath(); ctx.roundRect(-20, -13, 40, 30, 6); ctx.fill(); } else if (k === "oak_barrel") { ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.stroke(); } else if (k === "ritual_brazier" || k === "brass_candelabra") { ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = k === "ritual_brazier" ? "#f97316" : "#fef08a"; ctx.beginPath(); ctx.arc(0, 0, 7.5 + Math.sin(now * 9) * 1.2, 0, Math.PI * 2); ctx.fill(); } else if (k === "wood_crate") { ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 2.2; ctx.fillRect(-16, -16, 32, 32); ctx.strokeRect(-16, -16, 32, 32); ctx.beginPath(); ctx.moveTo(-16, -16); ctx.lineTo(16, 16); ctx.moveTo(16, -16); ctx.lineTo(-16, 16); ctx.stroke(); } else { ctx.fillStyle = pr.col || "#96748b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, 0, pr.r - 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); } if (pr.iceTimer > 0) { const ir = pr.r + 5; ctx.fillStyle = "rgba(56,189,248,0.42)"; ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-ir, -ir, ir * 2, ir * 2, 6); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-ir + 4, -ir + 6); ctx.lineTo(ir - 6, ir - 4); ctx.stroke(); } if (pr.hp < pr.maxHp) { ctx.fillStyle = "rgba(0,0,0,0.75)"; ctx.fillRect(-15, -pr.r - 10, 30, 4); ctx.fillStyle = "#facc15"; ctx.fillRect(-15, -pr.r - 10, 30 * Math.max(0, pr.hp / pr.maxHp), 4); } ctx.restore(); }); if (state.propDebris) { const _bgI = getCurrentBgStageInfo(); if (_bgI.part === 3 && _bgI.stage === 2) drawCanyonLayeredCliff(ctx, canvas.width, canvas.height); (state.frozenRoadZones || []).forEach((fz, idx) => { fz.life -= 0.016; if (fz.life <= 0) { state.frozenRoadZones.splice(idx, 1); return; } const a = Math.min(1, fz.life); ctx.save(); ctx.globalAlpha = a * 0.85; drawRidgedGlacierRoad(ctx, fz); ctx.restore(); }); drawTrafficHazards(ctx); (state.enemies || []).forEach(e => { if (e && e.weapon === "cream") drawVanillaIceSpeechBubble(ctx, e); if (e && e.weapon === "horus") { drawHorusStreetBeam(ctx, e); drawHorusFrostBreathCone(ctx, e); } }); if (state.player && state.player.brufordSnaredBy) drawPlayerHairSnareWrap(ctx, state.player); state.propDebris.forEach(db => { ctx.save(); ctx.globalAlpha = Math.max(0, db.life / db.maxLife); ctx.translate(db.x, db.y); ctx.rotate(db.rot); ctx.fillStyle = db.col; ctx.fillRect(-db.size * 0.5, -db.size * 0.5, db.size, db.size); ctx.restore(); }); } } function drawPart2StageBackground(ctx, w, h, stage, t) { ctx.save(); if (stage === 1 && typeof drawNewYorkStreetStage === "function") { drawNewYorkStreetStage(ctx, w, h, t); return; } if (stage === 1) { const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.96); bg.addColorStop(0, "#3d1f0e"); bg.addColorStop(1, "#190b04"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); for (let y = 90; y < h - 88; y += 46) { const off = (Math.floor(y / 46) % 2) * 40; for (let x = 16; x < w - 16; x += 80) { const sh = ((x * 5 + y * 11) % 3) * 4; ctx.fillStyle = `rgb(${50 + sh}, ${27 + sh}, ${13 + sh})`; ctx.fillRect(x + off, y, 78, 44); ctx.strokeStyle = "rgba(15,8,4,0.6)"; ctx.lineWidth = 1.4; ctx.strokeRect(x + off, y, 78, 44); } } ctx.fillStyle = "#2b196a"; ctx.fillRect(18, 90, w - 36, 44); ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2.2; ctx.strokeRect(18, 90, w - 36, 44); for (let fx = 34; fx < w - 34; fx += 44) { ctx.strokeStyle = "rgba(245,158,11,0.38)"; ctx.lineWidth = 2; ctx.strokeRect(fx, 98, 28, 26); ctx.strokeRect(fx + 6, 104, 16, 14); } ctx.save(); ctx.translate(w * 0.5, h * 0.52); for (let tier = 0; tier < 3; tier++) { const sz = 175 - tier * 34; ctx.fillStyle = tier % 2 === 0 ? "rgba(96,26,3,0.55)" : "rgba(92,38,8,0.6)"; ctx.strokeStyle = "rgba(245,158,11,0.38)"; ctx.lineWidth = 2.5; ctx.fillRect(-sz, -sz * 0.7, sz * 2, sz * 1.4); ctx.strokeRect(-sz, -sz * 0.7, sz * 2, sz * 1.4); } ctx.strokeStyle = "rgba(250,204,21,0.48)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.stroke(); for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 52, Math.sin(a) * 52); ctx.lineTo(Math.cos(a) * 74, Math.sin(a) * 74); ctx.stroke(); } ctx.fillStyle = "#292524"; ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, 24, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#10b981"; ctx.beginPath(); ctx.arc(-8, -6, 3.5, 0, Math.PI * 2); ctx.arc(8, -6, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.restore(); const torches = new Array(75, w - 75); torches.forEach((tx, idx) => { const g = ctx.createRadialGradient(tx, 146, 3, tx, 146, 84); g.addColorStop(0, "rgba(251,146,96,0.52)"); g.addColorStop(1, "rgba(251,146,96,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(tx, 146, 84, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(tx, 146, 4.5 + Math.sin(t * 7 + idx) * 0.8, 0, Math.PI * 2); ctx.fill(); }); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
  } else if (stage === 2) {
    if (typeof drawGermanBunkerStage === "function") { drawGermanBunkerStage(ctx, w, h, t); ctx.restore(); return; }
  } else if (stage === 3) { 
    ctx.fillStyle = "#0a0f18"; ctx.fillRect(0, 0, w, h); const pr = Math.min(w, h) * 0.34;
    ctx.fillStyle = "#6e5f4b"; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, pr, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#d6c3a5"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
  } else if (stage === 4) {
    ctx.fillStyle = "#171826"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
  } else {
    ctx.fillStyle = "#293824"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#d97706"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
  }
  ctx.restore();
}
function initStageProps(part, stage) {
  state.props = []; state.propDebris = []; state.propStageKey = part + "_" + stage; if (part === 5 && typeof initPart5StageProps === "function") { initPart5StageProps(stage); return; } if (part === 4 && typeof initPart4StageProps === "function") { initPart4StageProps(stage); return; }
  const w = canvas.width, h = canvas.height;
  const add = (k, x, y, fx) => state.props.push(spawnPropObj(k, x, y, fx));
  if (part === 1) {
    if (stage === 1) { add("gas_lamp", 120, 175, true); add("gas_lamp", w - 120, 175, true); add("market_cart", w * 0.30, h - 196, false); add("oak_barrel", w * 0.96, h - 196, false); add("wood_crate", w * 0.74, 210, false); }
    else if (stage === 2) { add("tombstone", 196, 190, true); add("tombstone", w - 196, 190, true); add("tombstone", 180, h - 180, true); add("tombstone", w - 180, h - 180, true); add("moss_boulder", w * 0.5, 190, true); add("sarcophagus", w * 0.32, h * 0.5, false); add("sarcophagus", w * 0.96, h * 0.5, false); }
    else if (stage === 3) { add("gas_lamp", 130, 196, true); add("gas_lamp", w - 130, 196, true); add("chain_pillar", w * 0.30, h * 0.42, true); add("chain_pillar", w * 0.70, h * 0.42, true); add("oak_barrel", 220, h - 196, false); add("wood_crate", w - 220, h - 196, false); }
    else if (stage === 4) { add("balustrade_pedestal", w * 0.28, 175, true); add("balustrade_pedestal", w * 0.72, 175, true); add("brass_candelabra", 150, h - 196, false); add("brass_candelabra", w - 150, h - 196, false); }
    else { add("dio_throne", w * 0.5, 250, true); add("gold_column", w * 0.26, 275, true); add("gold_column", w * 0.74, 275, true); add("gold_column", w * 0.26, h - 155, true); add("gold_column", w * 0.74, h - 155, true); add("brass_candelabra", w * 0.36, 255, false); add("brass_candelabra", w * 0.96, 255, false); }
  } else if (part === 2) {
    if (stage === 1) {
      add("fire_hydrant", 150, 196, false); add("fire_hydrant", w - 150, 196, false); add("fire_hydrant", 150, h - 196, false); add("fire_hydrant", w - 150, h - 196, false);
      add("ny_newsstand", w * 0.5 - 175, 136, false); add("ny_newsstand", w * 0.5 + 175, 136, false); add("ny_newsstand", w * 0.5 - 175, h - 136, false); add("ny_newsstand", w * 0.5 + 175, h - 136, false);
      const s1 = spawnPropObj("ny_sedan", 285, 184, false); s1.rot = 0; s1.isKineticVeh = true; const s2 = spawnPropObj("ny_sedan", w - 285, h - 184, false); s2.rot = Math.PI; s2.isKineticVeh = true; state.props.push(s1, s2);
    } else if (stage === 2) {
      add("uv_lamp", 185, 275, false); add("uv_lamp", w - 185, 275, false); add("uv_lamp", 185, h - 175, false); add("uv_lamp", w - 185, h - 175, false);
      add("bunker_console", 296, h - 145, true); add("bunker_console", w - 296, h - 145, true);
      add("steel_ammo_crate", w * 0.5 - 215, 225, false); add("steel_ammo_crate", w * 0.5 + 215, 225, false);
      add("steel_ammo_crate", w * 0.5 - 196, h - 185, false); add("steel_ammo_crate", w * 0.5 + 196, h - 185, false);
    } else if (stage === 3) { 
      add("hamon_pillar", w * 0.5 - 125, h * 0.5 - 75, true); add("hamon_pillar", w * 0.5 + 125, h * 0.5 - 75, true); add("hamon_pillar", w * 0.5 - 125, h * 0.5 + 75, true); add("hamon_pillar", w * 0.5 + 125, h * 0.5 + 75, true);
      add("oak_barrel", w * 0.5 - 96, h * 0.5, false); add("oak_barrel", w * 0.5 + 96, h * 0.5, false);
    } else if (stage === 4) {
      add("moss_boulder", 150, 170, true); add("moss_boulder", w - 150, 170, true); add("moss_boulder", 150, h - 170, true); add("moss_boulder", w - 150, h - 170, true);
      add("ritual_brazier", w * 0.34, 196, false); add("ritual_brazier", w * 0.96, 196, false);
      add("chariot_wheel", w * 0.25, h * 0.5, true); add("chariot_wheel", w * 0.75, h * 0.5, true);
    } else {
      add("moss_boulder", 155, 175, true); add("moss_boulder", w - 155, 175, true); add("moss_boulder", 155, h - 175, true); add("moss_boulder", w - 155, h - 175, true);
      add("clay_urn", w * 0.4, 195, false); add("clay_urn", w * 0.6, 195, false);
    }
  } else if (part === 3) {
    if (stage === 1) { add("ship_bollard", w * 0.52, h * 0.5 - 96, true); add("ship_bollard", w * 0.52, h * 0.5 + 96, true); add("ship_bollard", w * 0.88, h * 0.5 - 125, true); add("ship_bollard", w * 0.88, h * 0.5 + 125, true); add("oak_barrel", w * 0.96, h * 0.5 - 78, false); add("wood_crate", w * 0.96, h * 0.5 + 78, false); add("oak_barrel", w * 0.76, h * 0.5 + 95, false); add("wood_crate", w * 0.84, h * 0.5 - 75, false); }
    else if (stage === 2) { add("service_sign", w * 0.23, 196, true); add("moss_boulder", w * 0.21, h - 196, true); add("moss_boulder", w * 0.96, 196, true); add("moss_boulder", w * 0.96, h - 196, true); add("moss_boulder", w * 0.96, h * 0.5, true); add("wall_lantern", w * 0.25, 215, true); add("wood_crate", w * 0.36, 210, false); add("oak_barrel", w * 0.42, 235, false); add("wood_crate", w * 0.58, h - 205, false); add("oak_barrel", w * 0.52, h - 225, false); }
    else if (stage === 3) { add("gate_pillar", w * 0.52 + 6, h * 0.58 - 6, true); add("gate_pillar", w - 42, h * 0.58 - 6, true); add("wall_lantern", 120, h * 0.43 + 18, true); add("wall_lantern", w * 0.36, h * 0.43 + 18, true); add("clay_urn", 220, h - 196, false); add("clay_urn", w - 220, h - 196, false); }
    else if (stage === 4) { add("egypt_statue", w * 0.13, h * 0.34, true); add("egypt_statue", w * 0.13, h * 0.96, true); add("egypt_statue", w * 0.87, h * 0.34, true); add("egypt_statue", w * 0.87, h * 0.96, true); add("wall_lantern", w * 0.34, 145, true); add("wall_lantern", w * 0.96, 145, true); add("wall_lantern", w * 0.34, h - 145, true); add("wall_lantern", w * 0.96, h - 145, true); add("clay_urn", w * 0.38, 220, false); add("clay_urn", w * 0.96, 220, false); add("clay_urn", w * 0.38, h - 220, false); add("clay_urn", w * 0.96, h - 220, false); }
    else { add("cairo_lamp_pillar", 140, 296, true); add("cairo_lamp_pillar", w - 140, 296, true); add("cairo_lamp_pillar", 140, h - 196, true); add("cairo_lamp_pillar", w - 140, h - 196, true); add("cairo_transformer", w * 0.32, 245, false); add("cairo_transformer", w * 0.96, 245, false); add("cairo_water_main", 240, h - 180, false); add("cairo_water_main", w - 240, h - 180, false); }
  }
}
function drawPart1StageBackground(ctx, w, h, stage, t) { ctx.save(); if (stage === 1) { const bg = ctx.createLinearGradient(0, 90, 0, h - 90); bg.addColorStop(0, "#14202c"); bg.addColorStop(1, "#1e2f40"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); for (let y = 90; y < h - 85; y += 36) { const off = (Math.floor(y / 36) % 2) * 28; for (let x = 16; x < w - 16; x += 56) { const shade = ((x * 7 + y * 13) % 3) * 4; ctx.fillStyle = `rgb(${28 + shade}, ${42 + shade}, ${58 + shade})`; ctx.fillRect(x + off, y, 54, 34); ctx.strokeStyle = "rgba(15,23,42,0.55)"; ctx.lineWidth = 1.2; ctx.strokeRect(x + off, y, 54, 34); } } const snowG = ctx.createRadialGradient(w * 0.52, h * 0.58, 20, w * 0.52, h * 0.58, w * 0.42); snowG.addColorStop(0, "rgba(226,232,240,0.34)"); snowG.addColorStop(0.96, "rgba(148,196,184,0.18)"); snowG.addColorStop(1, "rgba(148,196,184,0)"); ctx.fillStyle = snowG; ctx.fillRect(18, 90, w - 36, h - 180); const bldgs = new Array(new Array(18, 90, w * 0.36, 56), new Array(w * 0.54, 90, w * 0.46 - 18, 96)); bldgs.forEach(b => { const bx = b[0], by = b[1], bw = b[2], bh = b[3]; ctx.fillStyle = "#193226"; ctx.fillRect(bx, by, bw, bh); ctx.strokeStyle = "rgba(10,20,15,0.6)"; ctx.lineWidth = 1; for (let my = by + 12; my < by + bh; my += 12) { ctx.beginPath(); ctx.moveTo(bx, my); ctx.lineTo(bx + bw, my); ctx.stroke(); } ctx.fillStyle = "#273967"; ctx.fillRect(bx - 2, by, bw + 4, 14); ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.ellipse(bx + bw * 0.5, by + 6, bw * 0.48, 6, 0, 0, Math.PI * 2); ctx.fill(); }); const ax = w * 0.21; ctx.fillStyle = "rgba(9,13,22,0.72)"; ctx.beginPath(); ctx.arc(ax, 146, 48, Math.PI, 0); ctx.fill(); ctx.strokeStyle = "#2b4c3b"; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(ax, 146, 50, Math.PI, 0); ctx.stroke(); const wins = new Array(w * 0.96, w * 0.76, w * 0.89); wins.forEach(wx => { ctx.fillStyle = "#fef08a"; ctx.fillRect(wx - 10, 114, 20, 24); ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2; ctx.strokeRect(wx - 10, 114, 20, 24); }); if (stage === 2) drawCanyonLayeredCliff(ctx, w, h); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } else if (stage === 2) { const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.96); bg.addColorStop(0, "#1f3020"); bg.addColorStop(1, "#0f1911"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 48; i++) { const gx = ((i * 173) % (w - 70)) + 35, gy = ((i * 119) % (h - 195)) + 100; ctx.fillStyle = i % 2 === 0 ? "rgba(42,96,44,0.46)" : "rgba(18,30,20,0.52)"; ctx.beginPath(); ctx.ellipse(gx, gy, 46, 22, (i % 4) * 0.35, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#3f9612"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(gx - 4, gy); ctx.lineTo(gx - 7, gy - 8); ctx.moveTo(gx + 2, gy); ctx.lineTo(gx + 5, gy - 7); ctx.stroke(); } ctx.strokeStyle = "rgba(96,96,96,0.34)"; ctx.lineWidth = 28; ctx.beginPath(); ctx.moveTo(24, h * 0.52); ctx.quadraticCurveTo(w * 0.5, h * 0.44, w - 24, h * 0.52); ctx.stroke(); const cliffs = new Array(new Array(18, 90, w - 36, 38), new Array(18, h - 124, w - 36, 34)); cliffs.forEach(c => { ctx.fillStyle = "#292524"; ctx.fillRect(c[0], c[1], c[2], c[3]); ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2; ctx.strokeRect(c[0], c[1], c[2], c[3]); for (let rx = c[0] + 18; rx < c[0] + c[2] - 18; rx += 46) { ctx.fillStyle = "#3f3a36"; ctx.beginPath(); ctx.ellipse(rx, c[1] + c[3] * 0.5, 22, 12, 0.15, 0, Math.PI * 2); ctx.fill(); } }); const mist = ctx.createLinearGradient(0, 125, 0, 210); mist.addColorStop(0, "rgba(49,46,129,0.36)"); mist.addColorStop(1, "rgba(49,46,129,0)"); ctx.fillStyle = mist; ctx.fillRect(18, 125, w - 36, 85); ctx.strokeStyle = "#9696f1"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } else if (stage === 3) {  const floorG = ctx.createLinearGradient(18, 0, w - 18, 0); floorG.addColorStop(0, "#140a21"); floorG.addColorStop(0.5, "#24133d"); floorG.addColorStop(1, "#140a21"); ctx.fillStyle = floorG; ctx.fillRect(0, 0, w, h); for (let y = 132; y < h - 132; y += 52) { const off = (Math.floor(y / 52) % 2) * 34; for (let x = 18; x < w - 18; x += 96) { ctx.fillStyle = ((Math.floor(x / 96) + Math.floor(y / 52)) % 2 === 0) ? "rgba(38,20,96,0.96)" : "rgba(26,13,44,0.96)"; ctx.fillRect(x + off, y, 96, 50); ctx.strokeStyle = "rgba(196,85,247,0.22)"; ctx.lineWidth = 1.3; ctx.strokeRect(x + off, y, 96, 50); } } const cWalls = new Array(90, h - 134); cWalls.forEach((wy, side) => { ctx.fillStyle = "#1c122b"; ctx.fillRect(18, wy, w - 36, 44); ctx.strokeStyle = "#581c87"; ctx.lineWidth = 2; ctx.strokeRect(18, wy, w - 36, 44); for (let nx = 75; nx < w - 75; nx += 140) { ctx.fillStyle = "#090510"; ctx.beginPath(); ctx.roundRect(nx - 22, wy + 8, 44, 28, 12); ctx.fill(); ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 1.6; ctx.stroke(); } }); for (let ax = 110; ax <= w - 110; ax += 155) { ctx.strokeStyle = "rgba(9,5,16,0.72)"; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(ax, 134); ctx.quadraticCurveTo(ax + 26, h * 0.5, ax, h - 134); ctx.stroke(); const torches = new Array(136, h - 136); torches.forEach((ty, sIdx) => { const fy = ty + (sIdx === 0 ? 18 : -18); const g = ctx.createRadialGradient(ax, fy, 2, ax, fy, 56); g.addColorStop(0, "rgba(216,180,254,0.96)"); g.addColorStop(1, "rgba(196,85,247,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ax, fy, 56, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(ax, fy, 3.8 + Math.sin(t * 8 + ax) * 0.7, 0, Math.PI * 2); ctx.fill(); }); } ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } else if (stage === 4) { ctx.fillStyle = "#170a1a"; ctx.fillRect(0, 0, w, h); const steps = 12, sy = 124, sh = h - 248, stepW = (w - 36) / steps; for (let i = 0; i < steps; i++) { const sx = 18 + i * stepW; const treadG = ctx.createLinearGradient(sx, 0, sx + stepW, 0); treadG.addColorStop(0, "#381c40"); treadG.addColorStop(0.84, "#29622b"); treadG.addColorStop(1, "#0d0960"); ctx.fillStyle = treadG; ctx.fillRect(sx, sy, stepW, sh); const carpG = ctx.createLinearGradient(sx, 0, sx + stepW, 0); carpG.addColorStop(0, "#991b1b"); carpG.addColorStop(0.84, "#7f1d1d"); carpG.addColorStop(1, "#450a0a"); ctx.fillStyle = carpG; ctx.fillRect(sx, h * 0.34, stepW, h * 0.32); ctx.fillStyle = "#f59e0b"; ctx.fillRect(sx, h * 0.34, stepW, 3); ctx.fillRect(sx, h * 0.96 - 3, stepW, 3); ctx.fillStyle = "#fbbf24"; ctx.fillRect(sx + stepW - 4, h * 0.33, 3, h * 0.34); } const rails = new Array(106, h - 106); rails.forEach(by => { ctx.fillStyle = "#334155"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.fillRect(18, by - 14, w - 36, 28); ctx.strokeRect(18, by - 14, w - 36, 28); for (let px = 96; px <= w - 96; px += 110) { ctx.fillStyle = "#475596"; ctx.beginPath(); ctx.arc(px, by, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); } }); for (let b = 0; b < 3; b++) { const bx = w * (0.28 + b * 0.22); const beam = ctx.createLinearGradient(bx, 124, bx + 90, h - 124); beam.addColorStop(0, "rgba(254,240,138,0.14)"); beam.addColorStop(1, "rgba(239,96,96,0)"); ctx.fillStyle = beam; ctx.beginPath(); ctx.moveTo(bx, 124); ctx.lineTo(bx + 70, 124); ctx.lineTo(bx + 150, h - 124); ctx.lineTo(bx + 80, h - 124); ctx.closePath(); ctx.fill(); } ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } else { ctx.fillStyle = "#0e0964"; ctx.fillRect(0, 0, w, h); const rx = w * 0.14, rw = w * 0.72, wallTop = 90, wallBot = 215, rh = h - 320; const wallG = ctx.createLinearGradient(0, wallTop, 0, wallBot); wallG.addColorStop(0, "#24170e"); wallG.addColorStop(1, "#396315"); ctx.fillStyle = wallG; ctx.fillRect(rx, wallTop, rw, wallBot - wallTop); ctx.strokeStyle = "#d97706"; ctx.lineWidth = 4; ctx.strokeRect(rx, wallTop, rw, wallBot - wallTop); const archW = rw * 0.27, archH = 104, archY = wallBot - archH; const archOffsets = new Array(-1, 0, 1); archOffsets.forEach(idx => { const ax = w * 0.5 + idx * (rw * 0.31); ctx.save(); ctx.beginPath(); ctx.moveTo(ax - archW * 0.5, wallBot); ctx.lineTo(ax - archW * 0.5, archY + archW * 0.45); ctx.arc(ax, archY + archW * 0.45, archW * 0.5, Math.PI, 0, false); ctx.lineTo(ax + archW * 0.5, wallBot); ctx.closePath(); ctx.clip(); const bFloor = ctx.createLinearGradient(0, archY, 0, wallBot); bFloor.addColorStop(0, "#191224"); bFloor.addColorStop(0.55, "#2b2038"); bFloor.addColorStop(1, "#1e1969"); ctx.fillStyle = bFloor; ctx.fillRect(ax - archW * 0.5, archY, archW, archH); ctx.strokeStyle = "rgba(148,196,184,0.18)"; ctx.lineWidth = 1.2; for (let by = archY + 18; by < wallBot; by += 20) { ctx.beginPath(); ctx.moveTo(ax - archW * 0.5, by); ctx.lineTo(ax + archW * 0.5, by); ctx.stroke(); } for (let bx = ax - archW * 0.4; bx < ax + archW * 0.45; bx += 26) { ctx.beginPath(); ctx.moveTo(bx, archY); ctx.lineTo(bx, wallBot); ctx.stroke(); } ctx.fillStyle = "#475596"; ctx.fillRect(ax - archW * 0.5, archY + 16, archW, 10); ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.6; for (let rx0 = ax - archW * 0.44; rx0 < ax + archW * 0.44; rx0 += 14) { ctx.strokeRect(rx0, archY + 18, 8, 6); } const archSh = ctx.createLinearGradient(0, archY, 0, archY + 42); archSh.addColorStop(0, "rgba(6,4,12,0.88)"); archSh.addColorStop(1, "rgba(6,4,12,0)"); ctx.fillStyle = archSh; ctx.fillRect(ax - archW * 0.5, archY, archW, 42); const bSh2 = ctx.createLinearGradient(0, wallBot - 22, 0, wallBot); bSh2.addColorStop(0, "rgba(6,4,12,0)"); bSh2.addColorStop(1, "rgba(6,4,12,0.75)"); ctx.fillStyle = bSh2; ctx.fillRect(ax - archW * 0.5, wallBot - 22, archW, 22); ctx.restore(); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ax - archW * 0.5, wallBot); ctx.lineTo(ax - archW * 0.5, archY + archW * 0.45); ctx.arc(ax, archY + archW * 0.45, archW * 0.5, Math.PI, 0, false); ctx.lineTo(ax + archW * 0.5, wallBot); ctx.stroke(); }); const floorG = ctx.createLinearGradient(0, wallBot, 0, wallBot + rh); floorG.addColorStop(0, "#2d1960"); floorG.addColorStop(1, "#190b1f"); ctx.fillStyle = floorG; ctx.fillRect(rx, wallBot, rw, rh); ctx.save(); ctx.beginPath(); ctx.rect(rx, wallBot, rw, rh); ctx.clip(); ctx.strokeStyle = "rgba(217,119,6,0.25)"; ctx.lineWidth = 1.5; for (let d = -rh; d < rw + rh; d += 56) { ctx.beginPath(); ctx.moveTo(rx + d, wallBot); ctx.lineTo(rx + d + rh, wallBot + rh); ctx.moveTo(rx + d, wallBot); ctx.lineTo(rx + d - rh, wallBot + rh); ctx.stroke(); } ctx.fillStyle = "rgba(127,29,29,0.42)"; ctx.fillRect(w * 0.5 - 75, wallBot, 150, rh); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2; ctx.strokeRect(w * 0.5 - 70, wallBot, 140, rh); ctx.restore(); ctx.strokeStyle = "#d97706"; ctx.lineWidth = 5; ctx.strokeRect(rx, wallBot, rw, rh); const topRoomSh = ctx.createLinearGradient(0, wallBot, 0, wallBot + 34); topRoomSh.addColorStop(0, "rgba(6,4,12,0.78)"); topRoomSh.addColorStop(1, "rgba(6,4,12,0)"); ctx.fillStyle = topRoomSh; ctx.fillRect(rx + 2, wallBot + 2, rw - 4, 34); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); ctx.restore(); } }
function drawPart2StageBackground(ctx, w, h, stage, t) { ctx.save(); if (stage === 1 && typeof drawNewYorkStreetStage === "function") { drawNewYorkStreetStage(ctx, w, h, t); return; } if (stage === 1) { const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.96); bg.addColorStop(0, "#3d1f0e"); bg.addColorStop(1, "#190b04"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); for (let y = 90; y < h - 88; y += 46) { const off = (Math.floor(y / 46) % 2) * 40; for (let x = 16; x < w - 16; x += 80) { const sh = ((x * 5 + y * 11) % 3) * 4; ctx.fillStyle = `rgb(${50 + sh}, ${27 + sh}, ${13 + sh})`; ctx.fillRect(x + off, y, 78, 44); ctx.strokeStyle = "rgba(15,8,4,0.6)"; ctx.lineWidth = 1.4; ctx.strokeRect(x + off, y, 78, 44); } } ctx.fillStyle = "#2b196a"; ctx.fillRect(18, 90, w - 36, 44); ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2.2; ctx.strokeRect(18, 90, w - 36, 44); for (let fx = 34; fx < w - 34; fx += 44) { ctx.strokeStyle = "rgba(245,158,11,0.38)"; ctx.lineWidth = 2; ctx.strokeRect(fx, 98, 28, 26); ctx.strokeRect(fx + 6, 104, 16, 14); } ctx.save(); ctx.translate(w * 0.5, h * 0.52); for (let tier = 0; tier < 3; tier++) { const sz = 175 - tier * 34; ctx.fillStyle = tier % 2 === 0 ? "rgba(96,26,3,0.55)" : "rgba(92,38,8,0.6)"; ctx.strokeStyle = "rgba(245,158,11,0.38)"; ctx.lineWidth = 2.5; ctx.fillRect(-sz, -sz * 0.7, sz * 2, sz * 1.4); ctx.strokeRect(-sz, -sz * 0.7, sz * 2, sz * 1.4); } ctx.strokeStyle = "rgba(250,204,21,0.48)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.stroke(); for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 52, Math.sin(a) * 52); ctx.lineTo(Math.cos(a) * 74, Math.sin(a) * 74); ctx.stroke(); } ctx.fillStyle = "#292524"; ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, 24, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#10b981"; ctx.beginPath(); ctx.arc(-8, -6, 3.5, 0, Math.PI * 2); ctx.arc(8, -6, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.restore(); const torches = new Array(75, w - 75); torches.forEach((tx, idx) => { const g = ctx.createRadialGradient(tx, 146, 3, tx, 146, 84); g.addColorStop(0, "rgba(251,146,96,0.52)"); g.addColorStop(1, "rgba(251,146,96,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(tx, 146, 84, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(tx, 146, 4.5 + Math.sin(t * 7 + idx) * 0.8, 0, Math.PI * 2); ctx.fill(); }); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } else if (stage === 2) { if (typeof drawGermanBunkerStage === "function") { drawGermanBunkerStage(ctx, w, h, performance.now() * 0.001); return; } ctx.fillStyle = "#196038"; ctx.fillRect(0, 0, w, h); for (let y = 138; y < h - 132; y += 46) { const off = (Math.floor(y / 46) % 2) * 38; for (let x = 18; x < w - 18; x += 76) { const alt = (Math.floor(x / 76) + Math.floor(y / 46)) % 2 === 0; ctx.fillStyle = alt ? "#1f424d" : "#18353e"; ctx.fillRect(x + off, y, 74, 44); ctx.strokeStyle = "rgba(186,230,253,0.18)"; ctx.lineWidth = 1.2; ctx.strokeRect(x + off, y, 74, 44); } } ctx.fillStyle = "#451a03"; ctx.fillRect(18, 90, w - 36, 30); ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2; ctx.strokeRect(18, 90, w - 36, 30); for (let wx = 75; wx < w - 96; wx += 95) { ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.roundRect(wx - 9, 96, 18, 18, 8); ctx.fill(); } const canals = new Array(120, h - 134); canals.forEach((wy, idx) => { const wg = ctx.createLinearGradient(0, wy, 0, wy + 42); wg.addColorStop(0, "#0396a1"); wg.addColorStop(0.5, "#0284c7"); wg.addColorStop(1, "#0c4a6e"); ctx.fillStyle = wg; ctx.fillRect(18, wy, w - 36, 42); ctx.strokeStyle = "rgba(224,242,254,0.45)"; ctx.lineWidth = 1.6; for (let rx = 40; rx < w - 50; rx += 88) { const sh = Math.sin(t * 3 + rx + idx) * 7; ctx.beginPath(); ctx.moveTo(rx + sh, wy + 14); ctx.lineTo(rx + 36 + sh, wy + 14); ctx.moveTo(rx + 16 - sh, wy + 28); ctx.lineTo(rx + 52 - sh, wy + 28); ctx.stroke(); } }); ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#475596"; ctx.lineWidth = 2; ctx.fillRect(w * 0.5 - 96, 114, 128, 56); ctx.strokeRect(w * 0.5 - 96, 114, 128, 56); for (let st = 122; st < 196; st += 11) { ctx.beginPath(); ctx.moveTo(w * 0.5 - 96, st); ctx.lineTo(w * 0.5 + 96, st); ctx.stroke(); } ctx.strokeStyle = "rgba(56,189,248,0.36)"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.53, 108, 0, Math.PI * 2); ctx.stroke(); if (stage === 2) drawCanyonLayeredCliff(ctx, w, h); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } else if (stage === 3) {  const abyss = ctx.createRadialGradient(w * 0.5, h * 0.5, 96, w * 0.5, h * 0.5, Math.max(w, h) * 0.6); abyss.addColorStop(0, "#19602e"); abyss.addColorStop(0.55, "#0b101a"); abyss.addColorStop(1, "#05080f"); ctx.fillStyle = abyss; ctx.fillRect(0, 0, w, h); for (let ar = 1; ar <= 3; ar++) { ctx.strokeStyle = "rgba(51,96,85," + (0.35 - ar * 0.08) + ")"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * (0.36 + ar * 0.06), 0, Math.PI * 2); ctx.stroke(); } const pr = Math.min(w, h) * 0.34; const brAngles = new Array(0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5); brAngles.forEach(ang => { ctx.save(); ctx.translate(w * 0.5, h * 0.5); ctx.rotate(ang); const bLen = Math.max(w, h); ctx.fillStyle = "rgba(0,0,0,0.72)"; ctx.fillRect(pr - 8, -32, bLen, 94); ctx.fillStyle = "#3b2111"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.4; ctx.fillRect(pr - 10, -44, bLen, 88); ctx.strokeRect(pr - 10, -44, bLen, 88); ctx.fillStyle = "#5c3419"; ctx.fillRect(pr - 10, -48, bLen, 7); ctx.fillRect(pr - 10, 41, bLen, 7); ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.8; for (let bx = pr; bx < pr + bLen; bx += 14) { ctx.beginPath(); ctx.moveTo(bx, -41); ctx.lineTo(bx, 41); ctx.stroke(); } const endSh = ctx.createLinearGradient(pr, 0, pr + 96, 0); endSh.addColorStop(0, "rgba(0,0,0,0.58)"); endSh.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = endSh; ctx.fillRect(pr - 8, -44, 96, 88); ctx.restore(); }); const towerSh = ctx.createRadialGradient(w * 0.5 + 14, h * 0.5 + 22, pr * 0.72, w * 0.5 + 14, h * 0.5 + 22, pr + 58); towerSh.addColorStop(0, "rgba(0,0,0,0.92)"); towerSh.addColorStop(0.55, "rgba(0,0,0,0.96)"); towerSh.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = towerSh; ctx.beginPath(); ctx.arc(w * 0.5 + 14, h * 0.5 + 22, pr + 58, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#2b251e"; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5 + 26, pr * 0.99, pr * 0.95, 0, 0, Math.PI); ctx.fill(); ctx.save(); ctx.translate(w * 0.5, h * 0.5); ctx.beginPath(); ctx.arc(0, 0, pr, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = "#6e5f4b"; ctx.fillRect(-pr, -pr, pr * 2, pr * 2); for (let y = -pr; y < pr; y += 26) { for (let x = -pr; x < pr; x += 26) { ctx.fillStyle = ((Math.floor((x + pr) / 26) + Math.floor((y + pr) / 26)) % 2 === 0) ? "#82715b" : "#5e503f"; ctx.fillRect(x, y, 24, 24); ctx.strokeStyle = "rgba(28,25,23,0.45)"; ctx.lineWidth = 1.2; ctx.strokeRect(x, y, 24, 24); } } ctx.restore(); ctx.strokeStyle = "#b8a892"; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, pr, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#292524"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, pr + 4, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#d6c3a5"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } else if (stage === 4) { const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 30, w * 0.5, h * 0.5, w * 0.96); bg.addColorStop(0, "#382c3a"); bg.addColorStop(0.55, "#1f1d29"); bg.addColorStop(1, "#0d0e17"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 85; i++) { const rx = ((i * 193) % (w - 50)) + 25, ry = ((i * 131) % (h - 185)) + 95; const rw = 24 + (i % 6) * 10, rh = 12 + (i % 5) * 6; ctx.fillStyle = i % 3 === 0 ? "rgba(75,70,96,0.46)" : i % 3 === 1 ? "rgba(44,40,38,0.52)" : "rgba(98,92,86,0.32)"; ctx.beginPath(); ctx.ellipse(rx, ry, rw, rh, (i % 5) * 0.4, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "rgba(12,10,9,0.5)"; ctx.lineWidth = 1.2; ctx.stroke(); } for (let c = 0; c < 26; c++) { const cx0 = ((c * 239) % (w - 90)) + 45, cy0 = ((c * 157) % (h - 210)) + 105; ctx.strokeStyle = "rgba(15,13,12,0.96)"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(cx0 - 20, cy0 - 7); ctx.lineTo(cx0, cy0 + 5); ctx.lineTo(cx0 + 24, cy0 - 6); ctx.stroke(); } const cr = Math.min(w, h) * 0.36; for (let seg = 0; seg < 4; seg++) { const sA = seg * 1.57 - 0.38, eA = seg * 1.57 + 0.38; ctx.strokeStyle = "rgba(9,11,18,0.82)"; ctx.lineWidth = 40; ctx.beginPath(); ctx.arc(w * 0.5 + 8, h * 0.5 + 10, cr + 2, sA, eA); ctx.stroke(); ctx.strokeStyle = "#292524"; ctx.lineWidth = 35; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, cr, sA, eA); ctx.stroke(); ctx.strokeStyle = "#57534e"; ctx.lineWidth = 24; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, cr - 2, sA + 0.02, eA - 0.02); ctx.stroke(); ctx.strokeStyle = "#a8a29e"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, cr - 12, sA + 0.03, eA - 0.03); ctx.stroke(); for (let wa = sA + 0.07; wa <= eA - 0.06; wa += 0.11) { const px = w * 0.5 + Math.cos(wa) * (cr - 2), py = h * 0.5 + Math.sin(wa) * (cr - 2); ctx.fillStyle = "#1c1917"; ctx.beginPath(); ctx.arc(px, py, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(px, py, 2.8, 0, Math.PI * 2); ctx.fill(); } } const midR = cr * 0.57, bandW = cr * 0.11; ctx.strokeStyle = "rgba(12,10,9,0.75)"; ctx.lineWidth = bandW + 6; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, midR, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "rgba(96,96,96,0.55)"; ctx.lineWidth = bandW; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, midR, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "rgba(196,196,158,0.32)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, cr * 0.965, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, cr * 0.515, 0, Math.PI * 2); ctx.stroke(); for (let r = 0; r < 24; r++) { const ra = (r / 24) * Math.PI * 2; ctx.strokeStyle = "rgba(12,10,9,0.96)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w * 0.5 + Math.cos(ra) * cr * 0.515, h * 0.5 + Math.sin(ra) * cr * 0.515); ctx.lineTo(w * 0.5 + Math.cos(ra) * cr * 0.965, h * 0.5 + Math.sin(ra) * cr * 0.965); ctx.stroke(); ctx.strokeStyle = "rgba(245,158,11,0.22)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(w * 0.5 + Math.cos(ra + 0.02) * cr * 0.52, h * 0.5 + Math.sin(ra + 0.02) * cr * 0.52); ctx.lineTo(w * 0.5 + Math.cos(ra + 0.02) * cr * 0.96, h * 0.5 + Math.sin(ra + 0.02) * cr * 0.96); ctx.stroke(); } const flk = 1 + Math.sin(t * 11) * 0.14; const fg = ctx.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, 105 * flk); fg.addColorStop(0, "rgba(254,240,138,0.82)"); fg.addColorStop(0.45, "rgba(249,115,22,0.38)"); fg.addColorStop(1, "rgba(249,115,22,0)"); ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, 105 * flk, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#44403c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); for (let fl = 0; fl < 8; fl++) { const fa = t * 5.5 + (fl / 8) * Math.PI * 2; const fr = 9 + Math.sin(t * 14 + fl) * 4.5; ctx.fillStyle = fl % 2 === 0 ? "#f97316" : "#facc15"; ctx.beginPath(); ctx.arc(w * 0.5 + Math.cos(fa) * 7, h * 0.5 + Math.sin(fa) * 7, fr, 0, Math.PI * 2); ctx.fill(); } ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, 8 * flk, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } else { const vegG = ctx.createLinearGradient(0, 90, 0, h - 90); vegG.addColorStop(0, "#2f4729"); vegG.addColorStop(1, "#22331d"); ctx.fillStyle = vegG; ctx.fillRect(0, 0, w, h); for (let v = 0; v < 26; v++) { const vx = ((v * 211) % (w - 96)) + 30, vy = ((v * 149) % (h - 190)) + 95; ctx.fillStyle = v % 2 === 0 ? "rgba(96,98,18,0.45)" : "rgba(20,42,18,0.45)"; ctx.beginPath(); ctx.ellipse(vx, vy, 58, 26, (v % 3) * 0.4, 0, Math.PI * 2); ctx.fill(); } const rimG = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.56); rimG.addColorStop(0, "#594336"); rimG.addColorStop(0.96, "#785e4e"); rimG.addColorStop(1, "#5c473b"); ctx.fillStyle = rimG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.48, h * 0.40, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#9c806e"; ctx.lineWidth = 7; ctx.stroke(); for (let g = 0; g < 36; g++) { const ga = (g / 36) * Math.PI * 2; ctx.strokeStyle = g % 2 === 0 ? "rgba(41,30,24,0.42)" : "rgba(156,128,110,0.28)"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(w * 0.5 + Math.cos(ga) * w * 0.37, h * 0.5 + Math.sin(ga) * h * 0.29); ctx.lineTo(w * 0.5 + Math.cos(ga) * w * 0.47, h * 0.5 + Math.sin(ga) * h * 0.39); ctx.stroke(); } const pitG = ctx.createLinearGradient(w * 0.24, 0, w * 0.78, 0); pitG.addColorStop(0, "#964c3f"); pitG.addColorStop(0.5, "#3d2d25"); pitG.addColorStop(1, "#1a120f"); ctx.fillStyle = pitG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.37, h * 0.29, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#291e18"; ctx.lineWidth = 4.5; ctx.stroke(); for (let tIdx = 1; tIdx <= 4; tIdx++) { ctx.strokeStyle = "rgba(24, 17, 14, " + (0.22 + tIdx * 0.08) + ")"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * (0.37 - tIdx * 0.045), h * (0.29 - tIdx * 0.036), 0, 0, Math.PI * 2); ctx.stroke(); } for (let i = 0; i < 54; i++) { const gx = ((i * 196) % (w - 140)) + 70, gy = ((i * 113) % (h - 240)) + 120; ctx.fillStyle = i % 2 === 0 ? "rgba(156,128,110,0.24)" : "rgba(24,17,14,0.32)"; ctx.beginPath(); ctx.arc(gx, gy, 3 + (i % 4), 0, Math.PI * 2); ctx.fill(); } ctx.strokeStyle = "#d97706"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } ctx.restore(); }
function drawPart3StageBackground(ctx, w, h, stage, t) {  ctx.save(); if (stage === 1) {
    const seaG = ctx.createRadialGradient(w * 0.18, h * 0.35, 20, w * 0.25, h * 0.5, w * 0.96);
    seaG.addColorStop(0, "#38bdf8"); seaG.addColorStop(0.45, "#0284c7"); seaG.addColorStop(1, "#0c4a6e");
    ctx.fillStyle = seaG; ctx.fillRect(18, 90, w - 36, h - 180);
    for (let c = 0; c < 22; c++) {
      const cx = 26 + ((c * 97 + t * 32) % (w * 0.42)), cy = 98 + ((c * 96 + t * 14) % (h - 196));
      const cg = ctx.createLinearGradient(cx, cy, cx + 96, cy - 36);
      cg.addColorStop(0, "rgba(224,242,254,0)"); cg.addColorStop(0.5, "rgba(224,242,254,0.44)"); cg.addColorStop(1, "rgba(224,242,254,0)");
      ctx.strokeStyle = cg; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 96, cy - 36); ctx.stroke();
    }
    const bowX = w * 0.27, bowY = h * 0.5;
    ctx.strokeStyle = "rgba(186,230,253,0.55)"; ctx.lineWidth = 22;
    ctx.beginPath(); ctx.moveTo(w - 18, 92); ctx.quadraticCurveTo(bowX - 34, bowY - 144, bowX - 16, bowY); ctx.quadraticCurveTo(bowX - 34, bowY + 144, w - 18, h - 92); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.92)"; ctx.lineWidth = 11;
    ctx.beginPath(); ctx.moveTo(w - 18, 94); ctx.quadraticCurveTo(bowX - 24, bowY - 138, bowX - 6, bowY); ctx.quadraticCurveTo(bowX - 24, bowY + 138, w - 18, h - 94); ctx.stroke();
    ctx.fillStyle = "#b91c1c"; ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(bowX + 16, bowY - 13); ctx.lineTo(22, bowY - 5); ctx.lineTo(22, bowY + 5); ctx.lineTo(bowX + 16, bowY + 13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(15,23,42,0.96)"; ctx.lineWidth = 1.5;
    for (let n = 0; n < 6; n++) { const nx = 34 + n * 24; ctx.beginPath(); ctx.moveTo(nx, bowY); ctx.lineTo(bowX + 55, bowY - 118); ctx.moveTo(nx, bowY); ctx.lineTo(bowX + 55, bowY + 118); ctx.stroke(); }
    ctx.save();
    ctx.beginPath(); ctx.moveTo(w - 18, 100); ctx.quadraticCurveTo(bowX - 12, bowY - 132, bowX + 4, bowY); ctx.quadraticCurveTo(bowX - 12, bowY + 132, w - 18, h - 100); ctx.closePath(); ctx.clip();
    ctx.fillStyle = "#7c5336"; ctx.fillRect(bowX, 90, w - bowX, h - 180);
    for (let y = 96; y < h - 96; y += 18) {
      const sh = (Math.floor(y / 18) % 3) * 5;
      ctx.fillStyle = `rgb(${118 + sh}, ${80 + sh}, ${52 + sh})`; ctx.fillRect(bowX, y, w - bowX, 16);
      ctx.strokeStyle = "rgba(32,18,8,0.96)"; ctx.lineWidth = 1.2; ctx.strokeRect(bowX, y, w - bowX, 16);
      const off = (Math.floor(y / 18) % 2) * 96;
      for (let px = bowX + 40; px < w - 20; px += 120) { ctx.beginPath(); ctx.moveTo(px + off, y); ctx.lineTo(px + off, y + 16); ctx.stroke(); }
    }
    const deckSh = ctx.createRadialGradient(w * 0.96, bowY, 40, w * 0.96, bowY, w * 0.45);
    deckSh.addColorStop(0, "rgba(0,0,0,0)"); deckSh.addColorStop(1, "rgba(15,10,5,0.45)");
    ctx.fillStyle = deckSh; ctx.fillRect(bowX, 90, w - bowX, h - 180);
    ctx.fillStyle = "rgba(9,13,22,0.58)"; ctx.fillRect(w * 0.96 + 8, bowY - 78, 86, 58);
    ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 2.6;
    ctx.fillRect(w * 0.96, bowY - 84, 84, 54); ctx.strokeRect(w * 0.96, bowY - 84, 84, 54);
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(w * 0.96 + 6, bowY - 78, 72, 42);
    for (let ph = 0; ph < 3; ph++) { ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(w * 0.96 + 18 + ph * 24, bowY - 57, 4.5, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = "#d97706"; ctx.lineWidth = 3;
    for (let cr = 1; cr <= 3; cr++) { ctx.beginPath(); ctx.arc(w * 0.42, bowY - 42, cr * 4, 0, Math.PI * 2); ctx.stroke(); }
    ctx.fillStyle = "rgba(9,13,22,0.55)"; ctx.beginPath(); ctx.ellipse(w * 0.80 + 18, bowY - 30, 32, 10, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#dc2966"; ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(w * 0.80, bowY - 36, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(w - 18, 100); ctx.quadraticCurveTo(bowX - 12, bowY - 132, bowX + 4, bowY); ctx.quadraticCurveTo(bowX - 12, bowY + 132, w - 18, h - 100); ctx.stroke();
    for (let lb = -1; lb <= 1; lb += 2) {
      const lx = bowX + 95, ly = bowY + lb * 96;
      ctx.strokeStyle = "#dc2966"; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(lx, ly, 8.5, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(lx, ly, 8.5, 0, 1.5); ctx.stroke();
    }
    if (stage === 2) drawCanyonLayeredCliff(ctx, w, h); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
  } else if (stage === 2) { 
    const slopeG = ctx.createLinearGradient(18, 0, w * 0.34, 0);
    slopeG.addColorStop(0, "#396022"); slopeG.addColorStop(1, "#5c963d");
    ctx.fillStyle = slopeG; ctx.fillRect(18, 90, w * 0.32, h - 180);
    for (let g = 0; g < 55; g++) {
      const gx = 24 + ((g * 73) % (w * 0.26)), gy = 98 + ((g * 113) % (h - 196));
      ctx.fillStyle = g % 3 === 0 ? "#2d396c" : g % 3 === 1 ? "#4d5934" : "#71804c";
      ctx.beginPath(); ctx.ellipse(gx, gy, 28 + (g % 4) * 6, 13 + (g % 3) * 4, 0.25, 0, Math.PI * 2); ctx.fill();
    }
    const roadG = ctx.createLinearGradient(w * 0.24, 0, w * 0.76, 0);
    roadG.addColorStop(0, "#baa962"); roadG.addColorStop(0.5, "#dfd0b2"); roadG.addColorStop(1, "#b09b76");
    ctx.fillStyle = roadG;
    ctx.beginPath(); ctx.moveTo(w * 0.25, 90); ctx.quadraticCurveTo(w * 0.33, h * 0.5, w * 0.22, h - 90); ctx.lineTo(w * 0.75, h - 90); ctx.quadraticCurveTo(w * 0.80, h * 0.5, w * 0.71, 90); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(107,88,96,0.42)"; ctx.lineWidth = 5;
    [-1, 1].forEach(rut => {
      ctx.beginPath(); ctx.moveTo(w * 0.48 + rut * 42, 90); ctx.quadraticCurveTo(w * 0.53 + rut * 42, h * 0.5, w * 0.46 + rut * 42, h - 90); ctx.stroke();
    });
    for (let pb = 0; pb < 75; pb++) {
      const px = w * 0.26 + ((pb * 149) % (w * 0.46)), py = 96 + ((pb * 97) % (h - 192));
      ctx.fillStyle = pb % 2 === 0 ? "rgba(92,74,48,0.48)" : "rgba(255,250,240,0.35)";
      ctx.beginPath(); ctx.ellipse(px, py, 5 + (pb % 4), 3 + (pb % 3), pb * 0.4, 0, Math.PI * 2); ctx.fill();
    }
    const cliffSh = ctx.createLinearGradient(w * 0.54, 0, w * 0.75, 0);
    cliffSh.addColorStop(0, "rgba(28,18,10,0)"); cliffSh.addColorStop(1, "rgba(28,18,10,0.52)");
    ctx.fillStyle = cliffSh; ctx.fillRect(w * 0.54, 90, w * 0.21, h - 180);
    const cliffG = ctx.createLinearGradient(w * 0.73, 0, w - 18, 0);
    cliffG.addColorStop(0, "#8c6b4d"); cliffG.addColorStop(0.45, "#964832"); cliffG.addColorStop(1, "#396518");
    ctx.fillStyle = cliffG; ctx.fillRect(w * 0.74, 90, w * 0.26 - 18, h - 180);
    for (let cy = 98; cy < h - 96; cy += 26) {
      ctx.strokeStyle = cy % 52 === 0 ? "rgba(24,15,9,0.72)" : "rgba(180,145,110,0.28)"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(w * 0.74, cy); ctx.lineTo(w * 0.85, cy + 12); ctx.lineTo(w - 18, cy + 6); ctx.stroke();
    }
    ctx.strokeStyle = "#d97706"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
  } else if (stage === 3) {  const midY = h * 0.43, ghX = w * 0.52, ghW = w * 0.24, alcX = w * 0.52, alcY = h * 0.58; ctx.fillStyle = "#5c411e"; ctx.fillRect(18, 90, w - 36, 72); for (let ry = 92; ry < 196; ry += 22) { for (let rx = 18; rx < w - 18; rx += 46) { ctx.strokeStyle = "rgba(28,18,8,0.45)"; ctx.lineWidth = 1.2; ctx.strokeRect(rx, ry, 44, 20); } } ctx.fillStyle = "#b88d4c"; ctx.fillRect(18, 152, w - 36, 12); const gGrad = ctx.createLinearGradient(0, 196, 0, midY - 24); gGrad.addColorStop(0, "#14532d"); gGrad.addColorStop(1, "#196534"); ctx.fillStyle = gGrad; ctx.fillRect(18, 196, ghX - 18, Math.max(10, midY - 188)); ctx.fillStyle = "#78716c"; ctx.fillRect(ghX * 0.44, 196, 30, Math.max(10, midY - 188)); for (let px = 48; px < ghX - 24; px += 76) { if (Math.abs(px - ghX * 0.46) < 30) continue; const cy = (196 + midY - 24) * 0.5; ctx.fillStyle = "#15803d"; ctx.beginPath(); ctx.arc(px, cy, 20, 0, 6.283); ctx.fill(); ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(px + 9, cy + 4, 12, 0, 6.283); ctx.fill(); } const rx = ghX + ghW, rw = w - rx - 18, rh = Math.max(10, midY - 188); ctx.fillStyle = "rgba(8,6,10,0.96)"; ctx.fillRect(rx + 6, 172, rw - 6, rh); ctx.fillStyle = "#9c7238"; ctx.strokeStyle = "#291c0d"; ctx.lineWidth = 2.6; ctx.fillRect(rx, 196, rw, rh); ctx.strokeRect(rx, 196, rw, rh); ctx.fillStyle = "#6e4e24"; ctx.fillRect(rx + 12, 176, rw - 24, rh - 24); ctx.strokeRect(rx + 12, 176, rw - 24, rh - 24); ctx.strokeStyle = "rgba(28,18,8,0.42)"; ctx.lineWidth = 1.2; for (let ry = 192; ry < 196 + rh - 12; ry += 18) { ctx.beginPath(); ctx.moveTo(rx + 12, ry); ctx.lineTo(rx + rw - 12, ry); ctx.stroke(); } for (let tx = rx + 34; tx < rx + rw - 14; tx += 28) { ctx.beginPath(); ctx.moveTo(tx, 176); ctx.lineTo(tx, 196 + rh - 12); ctx.stroke(); } ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(rx + rw * 0.35, 196 + rh * 0.45, 16, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#57534e"; ctx.fillRect(rx + rw * 0.96, 196 + rh * 0.32, 34, 24); ctx.strokeRect(rx + rw * 0.96, 196 + rh * 0.32, 34, 24); for (let pl = 28; pl < ghX - 16; pl += 26) { ctx.fillStyle = "#096e3b"; ctx.beginPath(); ctx.arc(pl, 174, 15, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#15803d"; ctx.beginPath(); ctx.arc(pl - 3, 171, 10, 0, Math.PI * 2); ctx.fill(); } ctx.fillStyle = "#44403c"; ctx.fillRect(18, midY - 24, w - 36, h - 90 - (midY - 24)); for (let y = midY - 22; y < h - 92; y += 34) { const off = (Math.floor(y / 34) % 2) * 32; for (let x = 18; x < w - 18; x += 96) { const sh = ((x * 3 + y * 7) % 3) * 6; ctx.fillStyle = `rgb(${74 + sh}, ${96 + sh}, ${96 + sh})`; ctx.fillRect(x + off, y, 96, 32); ctx.strokeStyle = "rgba(15,12,10,0.96)"; ctx.lineWidth = 1.4; ctx.strokeRect(x + off, y, 96, 32); } } const swY1 = midY + 76, swY2 = alcY + 54; ctx.save(); ctx.beginPath(); ctx.moveTo(18, midY - 24); ctx.lineTo(w - 18, midY - 24); ctx.lineTo(w - 18, swY2); ctx.lineTo(alcX + 24, swY2); ctx.quadraticCurveTo(alcX - 18, swY2, alcX - 24, swY1); ctx.lineTo(18, swY1); ctx.closePath(); ctx.fillStyle = "#6e9696"; ctx.fill(); ctx.clip(); for (let y = midY - 22; y < swY2 + 10; y += 34) { for (let x = 18; x < w - 18; x += 48) { const sh = ((x * 3 + y * 7) % 3) * 6; ctx.fillStyle = `rgb(${112 + sh}, ${106 + sh}, ${100 + sh})`; ctx.fillRect(x, y, 46, 32); ctx.strokeStyle = "rgba(28,25,23,0.58)"; ctx.lineWidth = 1.4; ctx.strokeRect(x, y, 46, 32); } } ctx.restore(); ctx.strokeStyle = "#a8a29e"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(18, swY1); ctx.lineTo(alcX - 24, swY1); ctx.quadraticCurveTo(alcX - 18, swY2, alcX + 24, swY2); ctx.lineTo(w - 18, swY2); ctx.stroke(); ctx.fillStyle = "#7c4a2d"; ctx.strokeStyle = "#29196c"; ctx.lineWidth = 2.4; ctx.fillRect(18, midY - 30, ghX - 18, 30); ctx.strokeRect(18, midY - 30, ghX - 18, 30); for (let bx = 22; bx < ghX - 10; bx += 22) { ctx.fillStyle = "#f8fafc"; ctx.fillRect(bx, midY - 40, 12, 12); ctx.strokeRect(bx, midY - 40, 12, 12); } ctx.fillStyle = "#3f3a36"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(alcX, midY); ctx.quadraticCurveTo(alcX + 12, alcY, alcX + 58, alcY); ctx.lineTo(w - 75, alcY); ctx.quadraticCurveTo(w - 28, alcY, w - 18, midY - 12); ctx.lineTo(w - 18, midY - 30); ctx.quadraticCurveTo(w - 38, alcY - 16, w - 78, alcY - 16); ctx.lineTo(alcX + 96, alcY - 16); ctx.quadraticCurveTo(alcX + 24, alcY - 16, alcX + 16, midY); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.2; for (let gx = alcX + 96; gx < w - 38; gx += 14) { const gy = gx < alcX + 96 ? (midY + ((gx - alcX) / 96) * (alcY - midY - 16)) : (gx > w - 78 ? (alcY - 16 - ((gx - (w - 78)) / 96) * (alcY - midY - 4)) : (alcY - 16)); ctx.beginPath(); ctx.moveTo(gx, gy - 18); ctx.lineTo(gx, gy + 2); ctx.stroke(); } const ghY = 114, ghH = midY - 98; ctx.fillStyle = "rgba(8,6,10,0.96)"; ctx.fillRect(ghX + 8, ghY + 10, ghW, ghH); ctx.fillStyle = "#9c7238"; ctx.strokeStyle = "#291c0d"; ctx.lineWidth = 2.6; ctx.fillRect(ghX, ghY, ghW, ghH); ctx.strokeRect(ghX, ghY, ghW, ghH); ctx.fillStyle = "#6e4e24"; ctx.fillRect(ghX + 12, ghY + 12, ghW - 24, ghH - 24); ctx.strokeRect(ghX + 12, ghY + 12, ghW - 24, ghH - 24); ctx.strokeStyle = "rgba(28,18,8,0.42)"; ctx.lineWidth = 1.2; for (let ry = ghY + 26; ry < ghY + ghH - 14; ry += 18) { ctx.beginPath(); ctx.moveTo(ghX + 12, ry); ctx.lineTo(ghX + ghW - 12, ry); ctx.stroke(); } for (let rx = ghX + 34; rx < ghX + ghW - 14; rx += 28) { ctx.beginPath(); ctx.moveTo(rx, ghY + 12); ctx.lineTo(rx, ghY + ghH - 12); ctx.stroke(); } const dX = ghX + ghW * 0.28, dW = ghW * 0.44, dY = ghY + ghH - 4; ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2; ctx.fillRect(dX - 4, dY, dW + 8, 16); ctx.strokeRect(dX - 4, dY, dW + 8, 16); ctx.fillStyle = "#451a03"; ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.2; ctx.save(); ctx.translate(dX, dY + 12); ctx.rotate(0.55); ctx.fillRect(0, 0, dW * 0.48, 7); ctx.strokeRect(0, 0, dW * 0.48, 7); ctx.restore(); ctx.save(); ctx.translate(dX + dW, dY + 12); ctx.rotate(-0.55); ctx.fillRect(-dW * 0.48, 0, dW * 0.48, 7); ctx.strokeRect(-dW * 0.48, 0, dW * 0.48, 7); ctx.restore(); ctx.fillStyle = "#57534e"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.2; ctx.fillRect(alcX - 4, midY - 34, 14, 34); ctx.strokeRect(alcX - 4, midY - 34, 14, 34); ctx.fillRect(alcX + 46, alcY - 24, 14, 26); ctx.strokeRect(alcX + 46, alcY - 24, 14, 26); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(alcX + 8, midY - 12); ctx.lineTo(alcX + 44, midY + 16); ctx.moveTo(alcX + 8, midY - 26); ctx.lineTo(alcX + 44, midY + 2); ctx.moveTo(alcX + 52, alcY - 14); ctx.lineTo(alcX + 26, alcY - 40); ctx.moveTo(alcX + 52, alcY - 26); ctx.lineTo(alcX + 26, alcY - 52); ctx.stroke(); for (let gb = 1; gb <= 4; gb++) { const t1 = gb / 5, gx1 = alcX + 8 + t1 * 36, gy1 = midY - 12 + t1 * 28; ctx.beginPath(); ctx.moveTo(gx1, gy1 - 16); ctx.lineTo(gx1, gy1 + 2); ctx.stroke(); const gx2 = alcX + 52 - t1 * 26, gy2 = alcY - 14 - t1 * 26; ctx.beginPath(); ctx.moveTo(gx2, gy2 - 14); ctx.lineTo(gx2, gy2 + 2); ctx.stroke(); } if (stage === 2) drawCanyonLayeredCliff(ctx, w, h); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180); } else if (stage === 4) {
    const floorG = ctx.createLinearGradient(0, 90, 0, h - 90);
    floorG.addColorStop(0, "#1c2421"); floorG.addColorStop(0.5, "#29602c"); floorG.addColorStop(1, "#18201d");
    ctx.fillStyle = floorG; ctx.fillRect(18, 90, w - 36, h - 180);
    for (let y = 90; y < h - 90; y += 44) {
      const off = (Math.floor(y / 44) % 2) * 38;
      for (let x = 18; x < w - 18; x += 76) {
        const sh = ((x * 5 + y * 9) % 3) * 4;
        ctx.fillStyle = `rgb(${34 + sh}, ${44 + sh}, ${40 + sh})`; ctx.fillRect(x + off, y, 74, 42);
        ctx.strokeStyle = "rgba(10,15,14,0.96)"; ctx.lineWidth = 1.4; ctx.strokeRect(x + off, y, 74, 42);
      }
    }
    const sunG = ctx.createLinearGradient(w - 50, 96, w * 0.28, h - 90);
    sunG.addColorStop(0, "rgba(254,240,138,0.28)"); sunG.addColorStop(0.6, "rgba(253,224,71,0.10)"); sunG.addColorStop(1, "rgba(254,240,138,0)");
    ctx.fillStyle = sunG; ctx.beginPath(); ctx.moveTo(w - 140, 90); ctx.lineTo(w - 18, 90); ctx.lineTo(w * 0.72, h - 90); ctx.lineTo(w * 0.28, h - 90); ctx.closePath(); ctx.fill();
    const colXs = new Array(w * 0.25, w * 0.75);
    colXs.forEach(cx => {
      ctx.fillStyle = "rgba(8,10,9,0.96)"; ctx.fillRect(cx + 14, 90, 16, h - 180);
      const segs = new Array(new Array(90, h * 0.34 - 44), new Array(h * 0.34 + 44, h * 0.96 - 44), new Array(h * 0.96 + 44, h - 90));
      segs.forEach(sg => {
        const sy = sg[0], sh = sg[1] - sg[0];
        ctx.fillStyle = "#7c6c46"; ctx.strokeStyle = "#292214"; ctx.lineWidth = 2.4;
        ctx.fillRect(cx - 16, sy, 32, sh); ctx.strokeRect(cx - 16, sy, 32, sh);
        ctx.fillStyle = "#996356"; ctx.fillRect(cx - 14, sy + 2, 8, sh - 4);
        ctx.strokeStyle = "rgba(32,26,14,0.48)"; ctx.lineWidth = 1.2;
        for (let by = sy + 14; by < sy + sh - 10; by += 22) { ctx.beginPath(); ctx.moveTo(cx - 16, by); ctx.lineTo(cx + 16, by); ctx.stroke(); }
        ctx.fillStyle = "#2d2968"; ctx.beginPath(); ctx.ellipse(cx + 2, sy + sh * 0.35, 4, 10, 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#14120c"; ctx.beginPath(); ctx.arc(cx, sy + sh * 0.5, 4.5, 0, Math.PI * 2); ctx.fill();
      });
      const openings = new Array(h * 0.34, h * 0.96);
      openings.forEach(oy => {
        ctx.fillStyle = "rgba(254,240,138,0.15)"; ctx.fillRect(cx - 14, oy - 42, 28, 84);
        ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(cx - 18, oy - 44); ctx.lineTo(cx + 18, oy - 44); ctx.moveTo(cx - 18, oy + 44); ctx.lineTo(cx + 18, oy + 44); ctx.stroke();
        ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(cx - 16, oy - 40); ctx.lineTo(cx + 16, oy - 40); ctx.moveTo(cx - 16, oy + 40); ctx.lineTo(cx + 16, oy + 40); ctx.stroke();
      });
    });
    ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
  } else {
    const paraY = 212;
    const skyG = ctx.createLinearGradient(0, 90, 0, paraY);
    skyG.addColorStop(0, "#120e07"); skyG.addColorStop(0.55, "#296d10"); skyG.addColorStop(1, "#3b2e1b");
    ctx.fillStyle = skyG; ctx.fillRect(18, 90, w - 36, paraY - 90);
    for (let cl = 0; cl < 8; cl++) {
      ctx.fillStyle = "rgba(96,53,34,0.34)";
      ctx.beginPath(); ctx.ellipse(96 + cl * 150, 114 + (cl % 2) * 18, 76, 14, 0, 0, Math.PI * 2); ctx.fill();
    }
    const bgBlds = new Array(new Array(w * 0.23, 136, w * 0.10, 76), new Array(w * 0.42, 128, w * 0.12, 84), new Array(w * 0.71, 134, w * 0.08, 78));
    bgBlds.forEach(bb => {
      ctx.fillStyle = "#2b2115"; ctx.strokeStyle = "#17110b"; ctx.lineWidth = 1.6;
      ctx.fillRect(bb[0], bb[1], bb[2], bb[3]); ctx.strokeRect(bb[0], bb[1], bb[2], bb[3]);
      ctx.fillStyle = "rgba(250,204,21,0.28)";
      for (let wy = bb[1] + 12; wy < paraY - 14; wy += 18) { ctx.fillRect(bb[0] + 12, wy, 8, 10); ctx.fillRect(bb[0] + bb[2] - 20, wy, 8, 10); }
    });
    const mX = w * 0.48;
    ctx.fillStyle = "#3a2c1c"; ctx.fillRect(mX - 6, 106, 12, 34);
    ctx.beginPath(); ctx.arc(mX, 106, 7, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#6b1d24"; ctx.strokeStyle = "#2b090d"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(18, 172); ctx.lineTo(34, 142); ctx.lineTo(w * 0.21, 142); ctx.lineTo(w * 0.23, 172); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(43,9,13,0.55)"; ctx.lineWidth = 1.3;
    for (let tx = 36; tx < w * 0.21; tx += 14) { ctx.beginPath(); ctx.moveTo(tx, 142); ctx.lineTo(tx - 4, 172); ctx.stroke(); }
    ctx.fillStyle = "#450a0a"; ctx.fillRect(w * 0.08, 150, 14, 14); ctx.fillStyle = "#fef08a"; ctx.fillRect(w * 0.08 + 3, 153, 8, 9);
    ctx.fillStyle = "#6e5538"; ctx.strokeStyle = "#291d11"; ctx.lineWidth = 2;
    ctx.fillRect(18, 172, w * 0.21, paraY - 172); ctx.strokeRect(18, 172, w * 0.21, paraY - 172);
    ctx.fillStyle = "#8c6d49"; ctx.fillRect(18, 172, w * 0.21, 6);
    for (let wx = 42; wx < w * 0.20; wx += 36) {
      ctx.fillStyle = "#291d11"; ctx.beginPath(); ctx.roundRect(wx - 9, 182, 18, 22, 9); ctx.fill();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.roundRect(wx - 6, 185, 12, 17, 6); ctx.fill();
      ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(wx, 185); ctx.lineTo(wx, 202); ctx.moveTo(wx - 6, 193); ctx.lineTo(wx + 6, 193); ctx.stroke();
    }
    const ctX = w * 0.35;
    ctx.fillStyle = "#964a2e"; ctx.strokeStyle = "#24190e"; ctx.lineWidth = 2.2;
    ctx.fillRect(ctX - 42, 150, 84, paraY - 150); ctx.strokeRect(ctX - 42, 150, 84, paraY - 150);
    ctx.fillStyle = "#8c6b45"; ctx.fillRect(ctX - 46, 146, 92, 7); ctx.strokeRect(ctX - 46, 146, 92, 7);
    ctx.fillStyle = "#7c5e3c"; ctx.fillRect(ctX - 30, 118, 96, 28); ctx.strokeRect(ctX - 30, 118, 96, 28);
    ctx.fillStyle = "#9c784e"; ctx.fillRect(ctX - 34, 115, 96, 5);
    ctx.fillStyle = "#0f796e"; ctx.beginPath(); ctx.moveTo(ctX - 34, 115); ctx.lineTo(ctX, 92); ctx.lineTo(ctX + 34, 115); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#14b8a6"; ctx.beginPath(); ctx.moveTo(ctX - 18, 115); ctx.lineTo(ctX, 92); ctx.lineTo(ctX + 4, 115); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(ctX, 90, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fef9c3"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(ctX, 132, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(ctX, 132); ctx.lineTo(ctX, 124); ctx.moveTo(ctX, 132); ctx.lineTo(ctX + 6, 132); ctx.stroke();
    [-16, 16].forEach(ox => {
      ctx.fillStyle = "#291d11"; ctx.beginPath(); ctx.roundRect(ctX + ox - 8, 196, 16, 24, 8); ctx.fill();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.roundRect(ctX + ox - 5, 196, 10, 19, 5); ctx.fill();
    });
    const b2X = w * 0.54, b2W = w * 0.20;
    ctx.fillStyle = "#115e59"; ctx.strokeStyle = "#042f2e"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(b2X - 4, 146); ctx.lineTo(b2X + 16, 126); ctx.lineTo(b2X + b2W - 16, 126); ctx.lineTo(b2X + b2W + 4, 146); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8c6b45"; ctx.strokeStyle = "#291d11"; ctx.fillRect(b2X, 146, b2W, paraY - 146); ctx.strokeRect(b2X, 146, b2W, paraY - 146);
    ctx.fillStyle = "#a96054"; ctx.fillRect(b2X, 174, b2W, 4);
    for (let wx = b2X + 20; wx < b2X + b2W - 12; wx += 32) {
      ctx.fillStyle = "#291d11"; ctx.beginPath(); ctx.roundRect(wx - 8, 153, 16, 18, 8); ctx.fill();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.roundRect(wx - 5, 155, 10, 14, 5); ctx.fill();
      ctx.fillStyle = "#291d11"; ctx.beginPath(); ctx.roundRect(wx - 8, 180, 16, 22, 8); ctx.fill();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.roundRect(wx - 5, 182, 10, 18, 5); ctx.fill();
    }
    const b3X = w * 0.76, b3W = w - 18 - b3X;
    ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#2b090d"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(b3X - 4, 196); ctx.lineTo(b3X + 18, 142); ctx.lineTo(w - 18, 142); ctx.lineTo(w - 18, 196); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#334155"; ctx.fillRect(b3X, 196, b3W, paraY - 196); ctx.strokeRect(b3X, 196, b3W, paraY - 196);
    ctx.fillStyle = "#94a3b8"; ctx.fillRect(b3X, 196, b3W, 6);
    for (let wx = b3X + 26; wx < w - 34; wx += 44) {
      ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.roundRect(wx - 11, 176, 22, 28, 11); ctx.fill();
      ctx.fillStyle = wx % 88 === 0 ? "#090d16" : "#fef08a";
      ctx.beginPath(); ctx.roundRect(wx - 8, 179, 16, 23, 8); ctx.fill();
    }
    ctx.fillStyle = "#5c4128"; ctx.strokeStyle = "#291b0e"; ctx.lineWidth = 2;
    ctx.fillRect(18, paraY - 8, w - 36, 14); ctx.strokeRect(18, paraY - 8, w - 36, 14);
    for (let cr = 22; cr < w - 24; cr += 26) {
      ctx.fillStyle = "#7c5836"; ctx.fillRect(cr, paraY - 16, 14, 10); ctx.strokeRect(cr, paraY - 16, 14, 10);
    }
    const roofG = ctx.createLinearGradient(0, paraY + 6, 0, h - 90);
    roofG.addColorStop(0, "#7c5334"); roofG.addColorStop(0.55, "#96452b"); roofG.addColorStop(1, "#523520");
    ctx.fillStyle = roofG; ctx.fillRect(18, paraY + 6, w - 36, h - 96 - paraY);
    for (let y = paraY + 6; y < h - 90; y += 52) {
      for (let x = 18; x < w - 18; x += 96) {
        const sh = ((x * 5 + y * 7) % 3) * 4;
        ctx.fillStyle = `rgb(${114 + sh}, ${76 + sh}, ${48 + sh})`; ctx.fillRect(x, y, 96, 50);
        ctx.strokeStyle = "rgba(28,18,10,0.96)"; ctx.lineWidth = 1.6; ctx.strokeRect(x, y, 96, 50);
      }
    }
    const paraSh = ctx.createLinearGradient(0, paraY + 6, 0, paraY + 46);
    paraSh.addColorStop(0, "rgba(12,8,4,0.75)"); paraSh.addColorStop(1, "rgba(12,8,4,0)");
    ctx.fillStyle = paraSh; ctx.fillRect(18, paraY + 6, w - 36, 40);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
  }
  ctx.restore();
}
(function(){
  const _sbDesc = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, "shadowBlur");
  if(_sbDesc && _sbDesc.set){
    Object.defineProperty(CanvasRenderingContext2D.prototype, "shadowBlur", {
      get: _sbDesc.get,
      set: function(v){
        if(document.hidden || (typeof state !== "undefined" && state && state.mode !== "playing")){ _sbDesc.set.call(this, 0); return; }
        _sbDesc.set.call(this, v > 8 ? 8 : v);
      }
    });
  }
})();
let _bgCacheCvs = null, _bgCacheKey = "", _bgCacheTs = 0;
function drawArenaBackground(ctx, w, h, arcId) {
  const mode = typeof state !== "undefined" && state ? state.mode : "menu";
  const rawWave = (typeof state !== "undefined" && state ? state.wave : 1) || 1;
  const part = (typeof state !== "undefined" && state && state.debugBgPart) ? state.debugBgPart : ((typeof state !== "undefined" && state && state.isBossArena && state.bossArenaTarget && state.bossArenaTarget.part) ? state.bossArenaTarget.part : ((typeof state !== "undefined" && state && state.isMarathon) ? (rawWave > 40 ? 3 : rawWave > 20 ? 2 : 1) : arcId));
  const stg = (typeof state !== "undefined" && state && state.debugBgStage) ? state.debugBgStage : (rawWave >= 20 ? 5 : rawWave >= 16 ? 4 : rawWave >= 11 ? 3 : rawWave >= 6 ? 2 : 1);
  const key = `${mode}_${part}_${stg}_${w}x${h}`;
  const now = performance.now();
  if(!_bgCacheCvs){ _bgCacheCvs = document.createElement("canvas"); }
  if(_bgCacheKey !== key || (now - _bgCacheTs) > (mode === "playing" ? 250 : 1000)){
    _bgCacheKey = key; _bgCacheTs = now;
    if(_bgCacheCvs.width !== w) _bgCacheCvs.width = w;
    if(_bgCacheCvs.height !== h) _bgCacheCvs.height = h;
    const bctx = _bgCacheCvs.getContext("2d", { alpha: false });
    _drawArenaBackgroundRaw(bctx, w, h, arcId);
  }
  ctx.drawImage(_bgCacheCvs, 0, 0);
}
function _drawArenaBackgroundRaw(ctx, w, h, arcId) { ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h); if (typeof state !== "undefined" && (state.mode === "menu" || !state.player)) { state.debugBgPart = 0; state.debugBgStage = 0; state.props = []; state.propStageKey = ""; drawPart1StageBackground(ctx, w, h, 1, performance.now() * 0.001); return; } const t = performance.now() * 0.001; const bossEn = (typeof state !== "undefined" && state.enemies) ? state.enemies.find(en => en.type === "boss") : null; const rawWave = (bossEn && bossEn.wave) ? bossEn.wave : ((typeof state !== "undefined" && state.isBossArena && state.bossArenaTarget) ? (state.bossArenaTarget.wave || 5) : ((typeof state !== "undefined" ? state.wave : 1) || 1)); const effPart = (typeof state !== "undefined" && state.debugBgPart) ? state.debugBgPart : ((bossEn && bossEn.part) ? bossEn.part : ((typeof state !== "undefined" && state.isMarathon) ? (rawWave > 40 ? 3 : rawWave > 20 ? 2 : 1) : ((typeof state !== "undefined" && state.isBossArena && state.bossArenaTarget && state.bossArenaTarget.part) ? state.bossArenaTarget.part : arcId))); const localWave = ((rawWave - 1) % 20) + 1; const stage = (typeof state !== "undefined" && state.debugBgStage) ? state.debugBgStage : (localWave >= 20 ? 5 : localWave >= 16 ? 4 : localWave >= 11 ? 3 : localWave >= 6 ? 2 : 1); if ((effPart === 5 || (typeof state !== "undefined" && state.isBossArena && state.bossArenaTarget && state.bossArenaTarget.part === 5)) && typeof drawPart5Background === "function") { drawPart5Background(ctx, w, h, stage, t); return; } if ((effPart === 4 || (typeof state !== "undefined" && state.isBossArena && state.bossArenaTarget && state.bossArenaTarget.part === 4)) && typeof drawPart4Background === "function") { drawPart4Background(ctx, w, h, stage, t); return; } if (effPart === 1) { drawPart1StageBackground(ctx, w, h, stage, t); return; } if (effPart === 2 && stage === 5) { drawMountainVolcanoCrater(ctx, w, h, t); return; } if (effPart === 2) { drawPart2StageBackground(ctx, w, h, stage, t); return; } drawPart3StageBackground(ctx, w, h, stage, t); }

window.drawEnemyForCutscene = function(c, tgt, x, y, ang, sc, atkF){
  if(!tgt || typeof window._drawOneGameEnemy !== "function") return false;
  const fk = Object.assign({}, tgt);
  fk.x = 0; fk.y = 0; fk.angle = ang; fk.hp = fk.maxHp || 100;
  fk.standExtend = atkF > 0.05 ? Math.min(1, atkF * 1.3) : 0;
  fk.burnTimer = 0; fk.bleedTimer = 0; fk.poisonTimer = 0;
  fk.stun = 0; fk.iceBlockTimer = 0; fk.bloodFlashTimer = 0; fk.windup = 0;
  const sd0 = c._sd || 0;
  c.save(); c.translate(x, y); c.scale(sc, sc);
  window._drawOneGameEnemy(fk);
  let guard = 16;
  while((c._sd || 0) > sd0 && guard-- > 0) c.restore();
  return true;
};function draw() { if (document.hidden) return; if (window._unwindCtx) window._unwindCtx(ctx); if (state.effects && state.effects.length > 120) state.effects.splice(0, state.effects.length - 120); if (state.particles && state.particles.length > 196) state.particles.splice(0, state.particles.length - 196); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; if (state.shake > 10) state.shake = 10;
  ctx.save();
  if (state.shake > 0) ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);

   drawArenaBackground(ctx, canvas.width, canvas.height, selectedArc.id); if (typeof getCurrentBgStageInfo === "function") { const _g4i = getCurrentBgStageInfo(); if (_g4i.part === 4 && _g4i.stage === 4 && typeof tickAndDrawGhostAlleyHands === "function") tickAndDrawGhostAlleyHands(ctx, canvas.width, canvas.height, performance.now() * 0.001); } if (typeof drawProps === "function" && state.mode !== "menu" && state.player) { drawErasedWallCavities(ctx); ctx.save(); applyMansionWallFloorClip(ctx); drawVoidFloorScars(ctx); drawVoidCraters(ctx); ctx.restore(); drawProps(ctx); }

  if (!state.player) { ctx.restore(); return; }
  const p = state.player;

  if (typeof tickAndDrawAttachedCheapTrick === "function") tickAndDrawAttachedCheapTrick(ctx);
        if ((state.timeStopTimer > 0 && state.timeStopZone) || (state.bossTimeStopTimer && state.bossTimeStopTimer > 0 && state.timeStopZone)) { drawFrozenClockDome(ctx, state.timeStopZone.x, state.timeStopZone.y, state.timeStopZone.r, !!(state.bossTimeStopTimer > 0)); }

  const _chId = (typeof selectedChar !== "undefined" && selectedChar) ? selectedChar.id : "";
  const _kMap = (typeof keys !== "undefined") ? keys : {};
  const _pCds = (p && p.cds) ? p.cds : {};
  if ((_chId === "dio" || _chId === "jotaro") && (_kMap["KeyC"] || p._aimingStarCrusher) && !(_pCds.C > 0)) {
    const maxCr = 296 * (1 + ((state.stats && state.stats.aoeScale) || 0));
    const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
    const tx = d > maxCr ? p.x + (dx / d) * maxCr : mouse.x, ty = d > maxCr ? p.y + (dy / d) * maxCr : mouse.y;
    ctx.save(); ctx.setLineDash([7, 6]);
    ctx.strokeStyle = _chId === "dio" ? "rgba(239,96,96,0.75)" : "rgba(192,132,252,0.75)"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(p.x, p.y, maxCr, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.beginPath(); ctx.arc(tx, ty, 38, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  if (state.tsAiming || ((_chId === "dio" || _chId === "jotaro") && _kMap["KeyV"] && !(_pCds.V > 0))) {
    const r = 195 * ((state.stats && state.stats.vRadiusMult) || 1), maxTs = 320 * ((state.stats && state.stats.vRadiusMult) || 1);
    const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
    const tx = d > maxTs ? p.x + (dx / d) * maxTs : mouse.x, ty = d > maxTs ? p.y + (dy / d) * maxTs : mouse.y;
    ctx.save(); ctx.setLineDash([8, 6]);
    ctx.strokeStyle = "rgba(250, 204, 21, 0.55)"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(p.x, p.y, maxTs, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  if (p.talonPinTimer > 0) { ctx.save(); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.5; [-1, 1].forEach(sd => { ctx.beginPath(); ctx.arc(p.x + sd * 12, p.y, 10, sd === -1 ? -1.1 : 2.0, sd === -1 ? 1.1 : 4.2); ctx.stroke(); }); ctx.restore(); } if (p.chillTimer > 0) { ctx.save(); ctx.strokeStyle = "rgba(56,189,248,0.85)"; ctx.fillStyle = "rgba(186,230,253,0.22)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p.x, p.y, (p.r || 16) + 9, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.restore(); } if (selectedChar.id === "dio" && p.ult >= 100) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(p.x, p.y, 320, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(251, 146, 96, 0.32)";
    ctx.setLineDash([8, 6]);
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  if (typeof drawJotaroP4VFX === 'function') drawJotaroP4VFX(ctx); if (typeof drawJotaroP3VFX === 'function') drawJotaroP3VFX(ctx); if (typeof drawDioP1VFX === 'function') drawDioP1VFX(ctx); if (typeof drawJonathanCustomVFX === 'function') drawJonathanCustomVFX(ctx);
  if (typeof drawJosephP2VFX === 'function') drawJosephP2VFX(ctx); if (typeof drawDioP3VFX === 'function') drawDioP3VFX(ctx); if (typeof drawShadowDioVFX === 'function') drawShadowDioVFX(ctx); if (typeof drawPolnareffVFX === "function") drawPolnareffVFX(ctx); if (typeof drawJosephP3VFX === "function") drawJosephP3VFX(ctx); if (typeof drawJosukeVFX === "function") drawJosukeVFX(ctx); if (typeof drawGiornoVFX === "function") drawGiornoVFX(ctx); if (typeof drawKiraVFX === "function") drawKiraVFX(ctx); if (typeof drawCaesarVFX === "function") drawCaesarVFX(ctx); if (typeof drawKoichiVFX === "function") drawKoichiVFX(ctx); if (typeof drawRingoVFX === "function") drawRingoVFX(ctx);
  if (typeof stepAndDrawArrowAuras === 'function') stepAndDrawArrowAuras(ctx, 0);
  if (typeof drawStraizoAndNYVFX === 'function') drawStraizoAndNYVFX(ctx);
  if (typeof drawSantanaVFX === 'function') drawSantanaVFX(ctx);
  if (typeof drawEsidisiVFX === 'function') drawEsidisiVFX(ctx);
  if (typeof drawWamuuVFX === 'function') drawWamuuVFX(ctx);
  if (typeof drawBossDioVFX === 'function') drawBossDioVFX(ctx); if (typeof drawDiavoloVFX === "function") drawDiavoloVFX(ctx);
  state.effects.forEach(ef => { if (ef.type === "horus_pincer") { ef.life -= 0.016; drawHorusPincerIcicles(ctx, ef, Math.max(0, ef.life / (ef.maxLife || 1))); return; }

    if (ef.x !== undefined && ef.x2 === undefined && ef.tx === undefined && ef.ex === undefined) { const _pad = (ef.maxR || ef.r || 220) + 140; if (ef.x < -_pad || ef.x > canvas.width + _pad || ef.y < -_pad || ef.y > canvas.height + _pad) return; } const alpha = Math.max(0, ef.life / ef.maxLife);
    const progress = 1 - alpha;
    if (typeof drawAngeloVFX === "function" && drawAngeloVFX(ctx, ef)) return; if (typeof drawKeichoVFX === "function" && drawKeichoVFX(ctx, ef)) return; if (typeof tickAndDrawRhcpVFX === "function" && tickAndDrawRhcpVFX(ctx, ef)) return; if (typeof tickAndDrawRohanVFX === "function" && tickAndDrawRohanVFX(ctx, ef)) return; if (typeof tickAndDrawKiraBossVFX === "function" && tickAndDrawKiraBossVFX(ctx, ef)) return; if (ef.type === "roller_warn") { ctx.save(); ctx.globalAlpha = 0.88; ctx.fillStyle = "rgba(234, 179, 8, 0.24)"; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4; ctx.setLineDash([10, 6]); ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); const fallY = Math.pow(Math.max(0, alpha), 1.35) * 596; const sc = 1.05 + Math.max(0, alpha) * 0.5; drawRoadRollerSprite(ctx, ef.x, ef.y - fallY, sc); ctx.restore(); return; } else if (ef.type === "roller_slam") { const fallY = Math.pow(Math.max(0, alpha - 0.58) / 0.42, 1.4) * 520; if (fallY > 6) { ctx.save(); const sc = 1.08 + Math.max(0, alpha - 0.58) * 0.96; drawRoadRollerSprite(ctx, ef.x, ef.y - fallY, sc); ctx.restore(); return; } drawGroundedRollerSlam(ctx, ef, alpha); } else if (false) { const fallY = Math.pow(Math.max(0, alpha - 0.55) / 0.45, 1.4) * 420; if (fallY <= 25) drawHeavySlamImpact(ctx, ef.x, ef.y, ef.r || 175, alpha, false); drawRoadRollerSprite(ctx, ef.x, ef.y - fallY, 1.08 + Math.max(0, alpha - 0.55) * 0.6); ctx.restore(); return; } else if (ef.type === "tanker_slam") { const fallY = Math.pow(Math.max(0, alpha - 0.55) / 0.45, 1.4) * 440; if (fallY <= 25) drawHeavySlamImpact(ctx, ef.x, ef.y, ef.r || 195, alpha, true); drawOilTankerSprite(ctx, ef.x, ef.y - fallY, 1.15 + Math.max(0, alpha - 0.55) * 0.6); ctx.restore(); return; }
    ctx.save();
    ctx.globalAlpha = alpha;
    if (ef.type === "lightning") { drawOverHeavenLightningStrike(ctx, ef, alpha); ctx.restore(); return; }
    if (ef.type === "wof_gas_trail") drawWofGasTrail(ctx, ef); if (ef.type === "dash_ghost") { drawDashGhost(ctx, ef); } if (ef.type === "dbm_whirlpool") { drawDbmWhirlpool(ctx, ef); } if (ef.type === "zombie_bruford_slash") { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); ctx.scale(1, ef.dir || 1); const r0 = ef.r * (0.74 + progress * 0.30); ctx.shadowColor = "#9333ea"; ctx.shadowBlur = 18; ctx.lineCap = "round"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 18 * alpha; ctx.beginPath(); ctx.arc(0, 0, r0, -1.18, 1.18); ctx.stroke(); ctx.strokeStyle = "#7e22ce"; ctx.lineWidth = 11 * alpha; ctx.beginPath(); ctx.arc(0, 0, r0 * 0.97, -1.10, 1.10); ctx.stroke(); ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4.2 * alpha; ctx.beginPath(); ctx.arc(0, 0, r0 * 0.94, -0.95, 0.95); ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1; return; } if (ef.type === "zombie_bruford_thrust") { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 22; const reach = ef.r * (0.96 + progress * 0.55); drawJonathanZoomArm(ctx, reach, alpha); ctx.strokeStyle = "#581c87"; ctx.lineWidth = 10 * alpha; ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(reach, 0); ctx.stroke(); ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4 * alpha; ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(reach + 10, 0); ctx.stroke(); for (let rIdx = 0; rIdx < 3; rIdx++) { const dist = 38 + rIdx * 26 + progress * 20; const radY = (14 + rIdx * 7) * (0.7 + progress * 0.5); ctx.strokeStyle = rIdx === 0 ? "#ef4444" : "#9333ea"; ctx.lineWidth = (3.2 - rIdx * 0.5) * alpha; ctx.beginPath(); ctx.ellipse(dist, 0, radY * 0.36, radY, 0, 0, Math.PI * 2); ctx.stroke(); } ctx.restore(); ctx.globalAlpha = 1; return; }
    if (ef.type === "sun_ripple_slash") { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); ctx.scale(1, ef.dir || 1); ctx.shadowColor = "#f59e0b"; ctx.shadowBlur = 18; const baseR = ef.r * (0.72 + progress * 0.34); for (let w = 0; w < 3; w++) { const rw = baseR - w * 14; if (rw <= 12) continue; ctx.strokeStyle = w === 0 ? "#fef08a" : (w === 1 ? "#facc15" : "#f59e0b"); ctx.lineWidth = (5.5 - w * 1.2) * alpha; ctx.beginPath(); ctx.arc(0, 0, rw, -1.15 + w * 0.12, 1.15 - w * 0.12); ctx.stroke(); } for (let k = -2; k <= 2; k++) { const ra = k * 0.42; const rx = Math.cos(ra) * (baseR * 0.85), ry = Math.sin(ra) * (baseR * 0.85); ctx.strokeStyle = "rgba(254, 240, 138, " + (0.85 * alpha) + ")"; ctx.lineWidth = 2.2 * alpha; ctx.beginPath(); ctx.ellipse(rx, ry, (8 + progress * 16), (4 + progress * 8), ra, 0, Math.PI * 2); ctx.stroke(); } ctx.restore(); ctx.globalAlpha = 1; return; } if (ef.type === "sun_ripple_thrust") { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); ctx.shadowColor = "#f59e0b"; ctx.shadowBlur = 22; const reach = ef.r * (0.96 + progress * 0.55); drawJonathanZoomArm(ctx, reach, alpha); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 6 * alpha; ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(reach, 0); ctx.stroke(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.6 * alpha; ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(reach + 8, 0); ctx.stroke(); for (let rIdx = 0; rIdx < 3; rIdx++) { const dist = 42 + rIdx * 28 + progress * 22; const radY = (14 + rIdx * 8) * (0.7 + progress * 0.55); ctx.strokeStyle = rIdx === 0 ? "#fef08a" : "#facc15"; ctx.lineWidth = (3.4 - rIdx * 0.6) * alpha; ctx.beginPath(); ctx.ellipse(dist, 0, radY * 0.38, radY, 0, 0, Math.PI * 2); ctx.stroke(); } ctx.restore(); ctx.globalAlpha = 1; return; }
    if (ef.type === "flame_breathing_hit") { ctx.save(); ctx.translate(ef.x, ef.y); const hr = ef.r * (0.55 + progress * 0.96); ctx.shadowColor = "#f97316"; ctx.shadowBlur = 20; ctx.strokeStyle = "#dc2966"; ctx.lineWidth = 7 * alpha; ctx.beginPath(); ctx.arc(0, 0, hr, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 3 * alpha; ctx.beginPath(); ctx.arc(0, 0, hr * 0.72, 0, Math.PI * 2); ctx.stroke(); for (let s = 0; s < 6; s++) { const sa = (ef.angle || 0) + (s / 6) * Math.PI * 2 + progress * 2.5; ctx.strokeStyle = s % 2 === 0 ? "#f97316" : "#fef08a"; ctx.lineWidth = 3 * alpha; ctx.beginPath(); ctx.moveTo(Math.cos(sa) * (hr * 0.4), Math.sin(sa) * (hr * 0.4)); ctx.lineTo(Math.cos(sa + 0.25) * (hr * 1.25), Math.sin(sa + 0.25) * (hr * 1.25)); ctx.stroke(); } ctx.restore(); ctx.globalAlpha = 1; return; } if (ef.type === "flame_breathing_m1") { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); ctx.scale(1, ef.dir || 1); const arcSpan = ef.heavy ? 1.45 : 1.18; const r0 = ef.r * (0.78 + progress * 0.26); ctx.shadowColor = "#f97316"; ctx.shadowBlur = 22; ctx.lineCap = "round"; ctx.strokeStyle = "#dc2966"; ctx.lineWidth = (ef.heavy ? 22 : 16) * alpha; ctx.beginPath(); ctx.arc(0, 0, r0, -arcSpan, arcSpan); ctx.stroke(); ctx.strokeStyle = "#f97316"; ctx.lineWidth = (ef.heavy ? 13 : 9.5) * alpha; ctx.beginPath(); ctx.arc(0, 0, r0 * 0.96, -arcSpan * 0.92, arcSpan * 0.92); ctx.stroke(); ctx.strokeStyle = "#fef08a"; ctx.lineWidth = (ef.heavy ? 5 : 3.5) * alpha; ctx.beginPath(); ctx.arc(0, 0, r0 * 0.93, -arcSpan * 0.80, arcSpan * 0.80); ctx.stroke(); for (let k = -3; k <= 3; k++) { const ea = k * (arcSpan / 3.2) + progress * 0.35; const er = r0 + 8 + Math.abs(k) * 3; ctx.fillStyle = k % 2 === 0 ? "#fef08a" : "#fb923c"; ctx.beginPath(); ctx.arc(Math.cos(ea) * er, Math.sin(ea) * er, (ef.heavy ? 3.8 : 2.8) * alpha, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); ctx.globalAlpha = 1; return; }
    if (ef.type === "flame_breathing_slash") { ctx.save(); ctx.translate(ef.x, ef.y); const spin = (ef.angle || 0) + progress * 4.2; ctx.shadowColor = "#f97316"; ctx.shadowBlur = 20; for (let w = 0; w < 3; w++) { const a0 = spin + w * 2.09; const rW = ef.r * (0.76 + w * 0.11) * (0.96 + progress * 0.42); ctx.strokeStyle = "#dc2966"; ctx.lineWidth = (15 - w * 2) * alpha; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(0, 0, rW, a0, a0 + 2.35); ctx.stroke(); ctx.strokeStyle = "#f97316"; ctx.lineWidth = (9 - w * 1.5) * alpha; ctx.beginPath(); ctx.arc(0, 0, rW * 0.97, a0 + 0.15, a0 + 2.15); ctx.stroke(); ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 3.5 * alpha; ctx.beginPath(); ctx.arc(0, 0, rW * 0.94, a0 + 0.35, a0 + 1.85); ctx.stroke(); } for (let em = 0; em < 10; em++) { const ea = spin * 1.3 + (em / 10) * Math.PI * 2; const ed = ef.r * (0.55 + ((em % 3) * 0.22)) * (0.7 + progress * 0.45); ctx.fillStyle = em % 2 === 0 ? "#fef08a" : "#fb923c"; ctx.beginPath(); ctx.arc(Math.cos(ea) * ed, Math.sin(ea) * ed, 3.2 * alpha, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); ctx.globalAlpha = 1; return; }
    if (ef.type === "stand_m1_strike") { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); const reach = ef.r * (0.55 + progress * 0.96); ctx.shadowColor = ef.color; ctx.shadowBlur = ef.heavy ? 24 : 14; ctx.lineCap = "round"; for (let s = -1; s <= 1; s++) { const sy = s * (ef.heavy ? 9 : 6); const len = reach * (s === 0 ? 1.15 : 0.85); ctx.strokeStyle = s === 0 ? "#ffffff" : ef.color; ctx.lineWidth = (s === 0 ? (ef.heavy ? 5.5 : 3.5) : 2.5) * alpha; ctx.beginPath(); ctx.moveTo(-18, sy); ctx.lineTo(len, sy * 0.4); ctx.stroke(); } const tipX = reach * 0.92; ctx.strokeStyle = ef.heavy ? "#fef08a" : "#ffffff"; ctx.lineWidth = (ef.heavy ? 5 : 3.2) * alpha; ctx.beginPath(); ctx.arc(tipX - 10, 0, ef.heavy ? 26 : 18, -0.95, 0.95); ctx.stroke(); ctx.strokeStyle = ef.color; ctx.lineWidth = (ef.heavy ? 4 : 2.5) * alpha; ctx.beginPath(); ctx.ellipse(tipX, 0, (ef.heavy ? 12 : 8) * (0.6 + progress * 0.6), (ef.heavy ? 32 : 22) * (0.6 + progress * 0.6), 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1; return; }
    if (ef.type === "sp_time_warp") { ctx.translate(ef.x, ef.y); const expR = ef.r * (0.45 + progress * 0.75); ctx.shadowColor = "#a855f7"; ctx.shadowBlur = 24; ctx.fillStyle = "rgba(30, 27, 75, " + (0.42 * alpha) + ")"; ctx.beginPath(); ctx.arc(0, 0, expR, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4 * alpha; ctx.beginPath(); ctx.arc(-3, 0, expR, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.5 * alpha; ctx.beginPath(); ctx.arc(3, 0, expR * 0.92, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 2.5 * alpha; for (let f = 0; f < 8; f++) { const fa = (f / 8) * Math.PI * 2 + progress * 1.4; ctx.beginPath(); ctx.moveTo(Math.cos(fa) * (expR * 0.25), Math.sin(fa) * (expR * 0.25)); ctx.lineTo(Math.cos(fa + 0.18) * (expR * 1.08), Math.sin(fa + 0.18) * (expR * 1.08)); ctx.stroke(); } const clkA = progress * Math.PI * 3; ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 3 * alpha; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(clkA) * (expR * 0.96), Math.sin(clkA) * (expR * 0.96)); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(-clkA * 0.5) * (expR * 0.42), Math.sin(-clkA * 0.5) * (expR * 0.42)); ctx.stroke(); if (ef.tx !== undefined && (ef.tx !== ef.x || ef.ty !== ef.y)) { ctx.strokeStyle = "rgba(196, 85, 247, " + (0.96 * alpha) + ")"; ctx.lineWidth = 8 * alpha; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(ef.tx - ef.x, ef.ty - ef.y); ctx.stroke(); } ctx.restore(); ctx.globalAlpha = 1; return; } if (ef.type === "sp_crusher_slam") { ctx.save(); ctx.translate(ef.x, ef.y); const curR = ef.r * (0.35 + progress * 0.72); ctx.shadowColor = "#8b5cf6"; ctx.shadowBlur = 24; ctx.fillStyle = "rgba(109, 40, 217, " + (0.28 * alpha) + ")"; ctx.beginPath(); ctx.arc(0, 0, curR, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 6 * alpha; ctx.beginPath(); ctx.arc(0, 0, curR, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 3.5 * alpha; ctx.beginPath(); ctx.arc(0, 0, curR * 0.72, 0, Math.PI * 2); ctx.stroke(); for (let cr = 0; cr < 7; cr++) { const ca = (ef.angle || 0) + (cr - 3) * 0.48; ctx.strokeStyle = cr % 2 === 0 ? "#fef08a" : "#e879f9"; ctx.lineWidth = 3 * alpha; ctx.beginPath(); ctx.moveTo(Math.cos(ca) * 12, Math.sin(ca) * 12); ctx.lineTo(Math.cos(ca + 0.1) * (curR * 0.55), Math.sin(ca + 0.1) * (curR * 0.55)); ctx.lineTo(Math.cos(ca - 0.08) * (curR * 0.96), Math.sin(ca - 0.08) * (curR * 0.96)); ctx.stroke(); } ctx.restore(); ctx.globalAlpha = 1; return; } if (ef.type === "sp_star_finger") { const gScale = ef.isGiant ? 2.4 : 1; ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); const reach = (ef.len || 296) * Math.min(1, progress * 2.4); ctx.shadowColor = "#facc15"; ctx.shadowBlur = 22; ctx.strokeStyle = "rgba(139, 92, 246, " + (0.75 * alpha) + ")"; ctx.lineWidth = 16 * alpha; ctx.beginPath(); ctx.moveTo(28, 0); ctx.lineTo(reach, 0); ctx.stroke(); ctx.strokeStyle = "#facc15"; ctx.lineWidth = (8 * gScale) * alpha; ctx.beginPath(); ctx.moveTo(28, 0); ctx.lineTo(reach + 10, 0); ctx.stroke(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = (3.5 * gScale) * alpha; ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(reach + 14, 0); ctx.stroke(); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3 * alpha; ctx.beginPath(); ctx.ellipse(58, 0, 10, 26 * alpha, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1; return; } if (ef.type === "sp_mach_ring") { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle || 0); ctx.shadowColor = ef.color || "#a855f7"; ctx.shadowBlur = 14; ctx.strokeStyle = ef.color || "#a855f7"; ctx.lineWidth = 3.5 * alpha; ctx.beginPath(); ctx.ellipse(0, 0, (ef.r * 0.35) * (0.6 + progress * 0.6), ef.r * (0.6 + progress * 0.6), 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1; return; }
    if (ef.type === "kars_line_afterimage") { const dx = ef.tx - ef.x, dy = ef.ty - ef.y; ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 14; ctx.strokeStyle = "rgba(125, 211, 252, " + (0.96 * alpha) + ")"; ctx.lineWidth = 7 * alpha; ctx.beginPath(); ctx.moveTo(ef.x, ef.y); ctx.lineTo(ef.tx, ef.ty); ctx.stroke(); ctx.strokeStyle = "rgba(248, 250, 252, " + (0.9 * alpha) + ")"; ctx.lineWidth = 2.5 * alpha; ctx.beginPath(); ctx.moveTo(ef.x, ef.y); ctx.lineTo(ef.tx, ef.ty); ctx.stroke(); for (let g = 1; g <= 3; g++) { const tPos = g / 3.5; const gx = ef.x + dx * tPos, gy = ef.y + dy * tPos; ctx.save(); ctx.translate(gx, gy); ctx.rotate(ef.angle); ctx.globalAlpha = (0.38 - g * 0.08) * alpha; ctx.fillStyle = g % 2 === 0 ? "#38bdf8" : "#c084fc"; ctx.beginPath(); ctx.roundRect(-11, -18, 22, 36, 8); ctx.fill(); ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(4, -18); ctx.quadraticCurveTo(-12, -36, -28, -28); ctx.moveTo(4, 18); ctx.quadraticCurveTo(-12, 36, -28, 28); ctx.stroke(); ctx.restore(); } ctx.restore(); return; }
    if (ef.type === "kars_agility_streak") { ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 14; for (let s = 0; s < 4; s++) { const yOff = ((s - 1.5) * 18) + (Math.random() - 0.5) * 8; const xStart = -15 + Math.random() * 25; const xEnd = xStart + 96 + Math.random() * 45; ctx.strokeStyle = s % 2 === 0 ? "#f8fafc" : "#7dd3fc"; ctx.lineWidth = (3.2 - s * 0.4) * alpha; ctx.beginPath(); ctx.moveTo(xStart, yOff); ctx.lineTo(xEnd, yOff + (ef.dir || 1) * 6); ctx.stroke(); } ctx.restore(); return; } if (ef.type === "kars_afterimage") { ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); ctx.globalAlpha = 0.34 * alpha; ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(-14, -22, 28, 44, 10); ctx.fill(); ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(4, -24); ctx.quadraticCurveTo(-14, -44, -34, -35); ctx.moveTo(4, 24); ctx.quadraticCurveTo(-14, 44, -34, 35); ctx.stroke(); ctx.restore(); return; }
    if (ef.type === "kars_maelstrom") { ctx.translate(ef.x, ef.y); ctx.shadowColor = "#7dd3fc"; ctx.shadowBlur = 22; const slashCount = 6; for (let s = 0; s < slashCount; s++) { ctx.save(); const dir = s % 2 === 0 ? 1 : -1; const sAng = (ef.angle || 0) + (s / slashCount) * Math.PI * 2 + performance.now() * 0.024 * dir; const rad = ef.r - (s % 3) * 14; ctx.rotate(sAng); ctx.scale(1, dir); ctx.fillStyle = "rgba(30, 41, 59, " + (0.74 * alpha) + ")"; ctx.beginPath(); ctx.arc(0, 0, rad + 5, -0.82, 0.82); ctx.arc(-9, 0, Math.max(10, rad - 15), 0.82, -0.82, true); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 8.5 * alpha; ctx.beginPath(); ctx.arc(0, 0, rad, -0.78, 0.78); ctx.stroke(); ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 4.5 * alpha; ctx.beginPath(); ctx.arc(0, 0, rad + 4, -0.75, 0.75); ctx.stroke(); ctx.strokeStyle = "rgba(125, 211, 252, 0.88)"; ctx.lineWidth = 2.2 * alpha; ctx.beginPath(); ctx.arc(0, 0, rad + 7, -0.70, 0.70); ctx.stroke(); ctx.restore(); } ctx.restore(); return; }
    if (ef.type === "light_blade") { ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); const dir = ef.dir || 1; ctx.scale(1, dir); ctx.shadowColor = "#7dd3fc"; ctx.shadowBlur = 20; ctx.fillStyle = "rgba(30, 41, 59, " + (0.72 * alpha) + ")"; ctx.beginPath(); ctx.arc(0, 0, ef.r + 6, -0.82, 0.82); ctx.arc(-10, 0, Math.max(10, ef.r - 16), 0.82, -0.82, true); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 10 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r + 1, -0.78, 0.78); ctx.stroke(); ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 5.5 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r + 5, -0.76, 0.76); ctx.stroke(); ctx.strokeStyle = "rgba(125, 211, 252, 0.85)"; ctx.lineWidth = 2.5 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r + 9, -0.72, 0.72); ctx.stroke(); ctx.fillStyle = "#f8fafc"; for (let sp = -2; sp <= 2; sp++) { const sa = sp * 0.26 + progress * 0.22; ctx.beginPath(); ctx.arc(Math.cos(sa) * (ef.r + 11), Math.sin(sa) * (ef.r + 11), 2.4 * alpha, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); return; } if (ef.type === "wind_trail") { ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle || 0); ctx.shadowColor = "#10b981"; ctx.shadowBlur = 18; [-28, -14, 0, 14, 28].forEach((wy, idx) => { ctx.strokeStyle = idx === 2 ? "#f0fdf4" : idx % 2 === 1 ? "#6ee7b7" : "#059969"; ctx.lineWidth = (idx === 2 ? 7 : 4.5) * alpha; ctx.beginPath(); ctx.moveTo(-96 * (1.25 - alpha), wy); ctx.quadraticCurveTo(-22, wy + Math.sin(performance.now() * 0.035 + idx) * 10, 16, wy); ctx.stroke(); }); ctx.strokeStyle = "#ecfdf5"; ctx.lineWidth = 3.5 * alpha; ctx.beginPath(); ctx.moveTo(-10, -32); ctx.lineTo(14, 0); ctx.lineTo(-10, 32); ctx.stroke(); ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.arc(-28, -18, 3.5, 0, Math.PI * 2); ctx.arc(-36, 16, 3, 0, Math.PI * 2); ctx.fill(); ctx.restore(); return; } if (ef.type === "gale_shroud") { ctx.translate(ef.x, ef.y); ctx.shadowColor = "#10b981"; ctx.shadowBlur = 26; for (let k = 0; k < 6; k++) { const dir = k % 2 === 0 ? 1 : -1; const rot = performance.now() * 0.036 * dir + k * 0.85; const rad = (ef.r + 8) - k * 12; ctx.strokeStyle = k % 3 === 0 ? "#059969" : k % 3 === 1 ? "#34d399" : "#f0fdf4"; ctx.lineWidth = (8.5 - k * 0.95) * alpha; ctx.beginPath(); ctx.arc(0, 0, rad, rot, rot + Math.PI * 1.96); ctx.stroke(); } ctx.strokeStyle = "#ecfdf5"; ctx.lineWidth = 3 * alpha; for (let s = 0; s < 5; s++) { const sa = performance.now() * 0.02 + (s / 5) * Math.PI * 2; ctx.beginPath(); ctx.arc(0, 0, ef.r + 12, sa, sa + 0.55); ctx.stroke(); } ctx.fillStyle = "#1e293b"; for (let d = 0; d < 10; d++) { const da = (d / 10) * Math.PI * 2 + performance.now() * 0.028; const dr = ef.r * (0.4 + (d % 3) * 0.25); ctx.beginPath(); ctx.arc(Math.cos(da) * dr, Math.sin(da) * dr, 4.2, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); return; } if (ef.type === "divine_sandstorm") { const ang = Math.atan2(ef.y2 - ef.y1, ef.x2 - ef.x1), len = Math.hypot(ef.x2 - ef.x1, ef.y2 - ef.y1); ctx.translate(ef.x1, ef.y1); ctx.rotate(ang); ctx.shadowColor = "#10b981"; ctx.shadowBlur = 24; [-28, 28].forEach((sideY, idx) => { const dir = idx === 0 ? 1 : -1; for (let s = 0; s < 4; s++) { const r = 48 - s * 9; const rot = performance.now() * 0.025 * dir + s * 1.1; ctx.strokeStyle = s === 0 ? "#059969" : s === 1 ? "#34d399" : "#ecfdf5"; ctx.lineWidth = (7 - s * 1.2) * alpha; ctx.beginPath(); ctx.arc(16, sideY, r, rot, rot + Math.PI * 1.55); ctx.stroke(); } }); const grad = ctx.createLinearGradient(0, -ef.r, 0, ef.r); grad.addColorStop(0, "rgba(16, 185, 129, 0)"); grad.addColorStop(0.5, "rgba(110, 231, 183, " + (0.50 * alpha) + ")"); grad.addColorStop(1, "rgba(16, 185, 129, 0)"); ctx.fillStyle = grad; ctx.fillRect(10, -ef.r, len, ef.r * 2); for (let r = 40; r < len; r += 44) { ctx.strokeStyle = "#34d399"; ctx.lineWidth = 4.5 * alpha; ctx.beginPath(); ctx.ellipse(r, Math.sin(performance.now() * 0.03 + r) * 12, 14, ef.r * 0.85, 0, 0, Math.PI * 2); ctx.stroke(); } ctx.fillStyle = "#334155"; for (let d = 0; d < 10; d++) { const dx = 20 + ((d * 53 + performance.now() * 0.4) % len); const dy = Math.sin(d * 2.3) * (ef.r * 0.85); ctx.beginPath(); ctx.moveTo(dx, dy - 4); ctx.lineTo(dx + 6, dy + 2); ctx.lineTo(dx - 3, dy + 5); ctx.closePath(); ctx.fill(); } ctx.restore(); return; } if (ef.type === "gale_vortex") { ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle || 0); ctx.shadowColor = "#10b981"; ctx.shadowBlur = 22; [-28, 28].forEach((sideY, idx) => { const dir = idx === 0 ? 1 : -1; for (let k = 0; k < 4; k++) { const rot = performance.now() * 0.028 * dir + k * 1.1; ctx.strokeStyle = k === 0 ? "#059969" : k === 1 ? "#34d399" : "#ecfdf5"; ctx.lineWidth = (7 - k * 1.1) * alpha; ctx.beginPath(); ctx.arc(0, sideY, (ef.r * 0.74) - k * 9, rot, rot + Math.PI * 1.5); ctx.stroke(); } }); ctx.fillStyle = "#334155"; for (let d = 0; d < 8; d++) { const da = (d / 8) * Math.PI * 2 + performance.now() * 0.015; const dr = ef.r * (0.45 + (d % 3) * 0.22); ctx.beginPath(); ctx.arc(Math.cos(da) * dr, Math.sin(da) * dr, 4, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); return; }
    ctx.shadowColor = ef.color || "#facc15";
    ctx.shadowBlur = 18;

if (ef.type === "toxic_pool" && !ef.isBoilingBlood) { drawToxicAcidPool(ctx, ef, alpha); } else if (typeof tickAngeloVFX === "function") tickAngeloVFX(ef, typeof dt !== "undefined" ? dt : 0.016); if (ef.type === "toxic_pool") { ctx.save(); ctx.globalAlpha = Math.min(0.85, alpha * 1.4); ctx.fillStyle = ef.isBoilingBlood ? "rgba(220, 38, 38, 0.38)" : "rgba(132, 204, 22, 0.30)"; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = ef.isBoilingBlood ? "#f97316" : "#a855f7"; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = ef.isBoilingBlood ? "#fef08a" : "#bef296"; const bOff = Math.sin(performance.now() * 0.008 + ef.x) * 14; ctx.beginPath(); ctx.arc(ef.x + bOff, ef.y - 10, 5, 0, Math.PI * 2); ctx.arc(ef.x - bOff * 0.8, ef.y + 14, 4, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } else if (ef.type === "venom_slash") { drawWangClawSlash(ctx, ef, alpha); } else if (false) { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); ctx.shadowColor = "#84cc16"; ctx.shadowBlur = 16; ctx.strokeStyle = "#96a30d"; ctx.lineWidth = 14 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r, -1.15, 1.15); ctx.stroke(); ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 6 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r + 3, -1.1, 1.1); ctx.stroke(); ctx.restore(); } else if (ef.type === "pluck_slash") { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); ctx.shadowColor = "#7e22ce"; ctx.shadowBlur = 20; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 22 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r - 3, -1.3, 1.3); ctx.stroke(); ctx.strokeStyle = "#7e22ce"; ctx.lineWidth = 13 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r, -1.25, 1.25); ctx.stroke(); ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 5 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r + 3, -1.2, 1.2); ctx.stroke(); ctx.restore(); } else if (ef.type === "bruford_hair_lash") { drawBrufordHairLash(ctx, ef, progress, alpha); } else if (false) { const perp = Math.atan2(ef.y2 - ef.y1, ef.x2 - ef.x1) + Math.PI / 2; ctx.shadowColor = "#1d4ed8"; ctx.shadowBlur = 12; for (let s = -1; s <= 1; s++) { ctx.strokeStyle = s === 0 ? "#96a5fa" : "#090d16"; ctx.lineWidth = s === 0 ? 3.5 * alpha : 5 * alpha; ctx.beginPath(); for (let step = 0; step <= 12; step++) { const u = step / 12; const bx = ef.x1 + (ef.x2 - ef.x1) * u, by = ef.y1 + (ef.y2 - ef.y1) * u; const wv = Math.sin(u * Math.PI * 4 + s) * 10; const px = bx + Math.cos(perp) * wv, py = by + Math.sin(perp) * wv; if (step === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke(); } } else if (ef.type === "horus_pincer") { drawHorusPincerIcicles(ctx, ef, alpha); } else if (ef.type === "vehicle_explosion") { drawVehicleExplosionVfx(ctx, ef, alpha); } else if (ef.type === "bruford_vortex") { drawBrufordVortex(ctx, ef, alpha); } else if (false) { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(performance.now() * 0.025); ctx.strokeStyle = "#090d16"; ctx.lineWidth = 6 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r, 0, Math.PI * 1.4); ctx.stroke(); ctx.strokeStyle = "#9333ea"; ctx.lineWidth = 5 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r * 0.85, Math.PI * 0.4, Math.PI * 1.9); ctx.stroke(); ctx.restore(); } else if (ef.type === "tarkus_slash") { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 22; drawTarkusRiggedSlash(ctx, ef.r, -1.35, 1.35, alpha); for (let s = -2; s <= 2; s++) { const sa = s * 0.52, r1 = ef.r * 0.72, r2 = ef.r + 16 * progress; ctx.strokeStyle = s % 2 === 0 ? "#ef4444" : "#fef08a"; ctx.lineWidth = 2.4 * alpha; ctx.beginPath(); ctx.moveTo(Math.cos(sa) * r1, Math.sin(sa) * r1); ctx.lineTo(Math.cos(sa) * r2, Math.sin(sa) * r2); ctx.stroke(); } ctx.restore(); } else if (ef.type === "water_wave") { const curR = ef.r * (0.25 + progress * 0.85); ctx.shadowColor = "#06b6d4"; ctx.shadowBlur = 22; ctx.fillStyle = "rgba(6, 182, 212, " + (0.18 * alpha) + ")"; ctx.beginPath(); ctx.arc(ef.x, ef.y, curR, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 10 * alpha; ctx.beginPath(); ctx.arc(ef.x, ef.y, curR, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4.5 * alpha; ctx.beginPath(); ctx.arc(ef.x, ef.y, curR * 0.82, 0, Math.PI * 2); ctx.stroke(); for (let s = 0; s < 10; s++) { const sa = (s / 10) * Math.PI * 2 + progress * 1.4; ctx.strokeStyle = "#fef9c3"; ctx.lineWidth = 2.5 * alpha; ctx.beginPath(); ctx.moveTo(ef.x + Math.cos(sa) * (curR * 0.55), ef.y + Math.sin(sa) * (curR * 0.55)); ctx.lineTo(ef.x + Math.cos(sa) * (curR + 10), ef.y + Math.sin(sa) * (curR + 10)); ctx.stroke(); } } else if (ef.type === "hermit_slash") { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); ctx.shadowColor = "#c026d3"; ctx.shadowBlur = 20; for (let s = 0; s < 3; s++) { const radOff = ef.r - s * 14; ctx.strokeStyle = s === 1 ? "#f0abfc" : "#a21caf"; ctx.lineWidth = s === 0 ? 7 * alpha : 4 * alpha; ctx.beginPath(); ctx.arc(0, 0, radOff, -1.25, 1.25); ctx.stroke(); } for (let k = -4; k <= 4; k++) { const ta = k * 0.28; const tx = Math.cos(ta) * (ef.r + 12), ty = Math.sin(ta) * (ef.r + 12); ctx.fillStyle = "#f0abfc"; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(Math.cos(ta - 0.08) * ef.r, Math.sin(ta - 0.08) * ef.r); ctx.lineTo(Math.cos(ta + 0.08) * ef.r, Math.sin(ta + 0.08) * ef.r); ctx.closePath(); ctx.fill(); if (k % 2 === 0) { ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(Math.cos(ta) * (ef.r - 6), Math.sin(ta) * (ef.r - 6), 4 * alpha, 0, Math.PI * 2); ctx.fill(); } } ctx.restore(); } else if (ef.type === "vine_whip") {
      ctx.translate(p.x, p.y);
      ctx.rotate(ef.angle);
      ctx.shadowColor = "#c026d3"; ctx.shadowBlur = 16;
      for (let s = 0; s < 2; s++) {
        const mul = s === 0 ? 1 : -0.96;
        ctx.strokeStyle = s === 0 ? "#a21caf" : "#f0abfc";
        ctx.lineWidth = s === 0 ? (ef.heavy ? 6.5 : 4.5) : 2.5;
        ctx.beginPath();
        ctx.moveTo(10, 12);
        const c1x = ef.r * 0.4, c1y = ef.dir * 46 * (1 - progress) * mul;
        const c2x = ef.r * 0.75, c2y = -ef.dir * 38 * mul;
        ctx.bezierCurveTo(c1x, c1y, c2x, c2y, ef.r, ef.dir * 10);
        ctx.stroke();
        if (s === 0) {
          ctx.fillStyle = "#f0abfc";
          [0.32, 0.56, 0.78].forEach((u, idx) => {
            const tx = 10 + ef.r * u, ty = Math.sin(u * Math.PI * 2) * 18 * ef.dir;
            const side = idx % 2 === 0 ? 1 : -1;
            ctx.beginPath(); ctx.moveTo(tx, ty + side * 9); ctx.lineTo(tx - 4, ty); ctx.lineTo(tx + 4, ty); ctx.closePath(); ctx.fill();
          });
        }
      }
      ctx.fillStyle = "#fef08a";
      ctx.beginPath(); ctx.arc(ef.r, ef.dir * 10, 4 * alpha, 0, Math.PI * 2); ctx.fill();
    } else if (ef.type === "sword_slash") {
      ctx.beginPath();
      ctx.arc(p.x, p.y, ef.r, ef.angle - 1.15, ef.angle + 1.15);
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = ef.heavy ? 20 : 12;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(p.x, p.y, ef.r * 0.94, ef.angle - 1.0, ef.angle + 1.0);
      ctx.strokeStyle = "#fef9c3";
      ctx.lineWidth = 4;
      ctx.stroke();
    } else if (ef.type === "stand_punch") {
      const reach = 26 + progress * (ef.r - 12);
      const px = (ef.ox !== undefined ? ef.ox : p.x) + Math.cos(ef.angle) * reach, py = (ef.oy !== undefined ? ef.oy : p.y) + Math.sin(ef.angle) * reach;
      ctx.save(); ctx.translate(px, py); ctx.rotate(ef.angle);
      const isSh = (typeof isShadowDioSelected === "function" && isShadowDioSelected());
      const cMain = isSh ? "#c084fc" : (ef.color || "#facc15"), cEdge = isSh ? "#ef4444" : "#ffffff";
      // Tapered anime speed-cone wake behind the fist
      const wg = ctx.createLinearGradient(-46, 0, 10, 0);
      wg.addColorStop(0, "rgba(0,0,0,0)"); wg.addColorStop(1, cMain);
      ctx.fillStyle = cMain; ctx.globalAlpha = alpha * 0.55;
      ctx.beginPath(); ctx.moveTo(-46, -4); ctx.lineTo(6, ef.heavy ? -22 : -14); ctx.lineTo(6, ef.heavy ? 22 : 14); ctx.lineTo(-46, 4); ctx.closePath(); ctx.fill();
      // Razor-sharp crescent shockwave arc in front of fist
      ctx.globalAlpha = alpha; ctx.shadowColor = cMain; ctx.shadowBlur = 14; ctx.strokeStyle = cMain; ctx.lineWidth = ef.heavy ? 9 : 6.5;
      ctx.beginPath(); ctx.arc(-4, 0, ef.heavy ? 32 : 21, -0.95, 0.95); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = ef.heavy ? 4 : 2.6;
      ctx.beginPath(); ctx.arc(4, 0, ef.heavy ? 24 : 15, -0.85, 0.85); ctx.stroke();
      ctx.restore();
    } else if (ef.type === "vine_web") {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(ef.x, ef.y);
        ctx.quadraticCurveTo(ef.x + Math.cos(a + 0.3) * ef.r * 0.5, ef.y + Math.sin(a + 0.3) * ef.r * 0.5, ef.x + Math.cos(a) * ef.r, ef.y + Math.sin(a) * ef.r);
        ctx.strokeStyle = "#d946ef";
        ctx.lineWidth = 4;
      ctx.stroke();
    }
  } else if (ef.type === "vine_lash") {
      // Joseph [C]: Coiling directional purple thorny vine lash
      ctx.strokeStyle = "#e879f9";
      ctx.shadowColor = "#c084fc";
      ctx.shadowBlur = 14;
      ctx.lineWidth = 4;
      for (let strand = -1; strand <= 1; strand += 2) {
        ctx.beginPath();
        for (let s = 0; s <= 12; s++) {
          const t = s / 12;
          const bx = ef.x1 + (ef.x2 - ef.x1) * t;
          const by = ef.y1 + (ef.y2 - ef.y1) * t;
          const perpAng = Math.atan2(ef.y2 - ef.y1, ef.x2 - ef.x1) + Math.PI / 2;
          const wave = Math.sin(t * Math.PI * 4) * 14 * strand;
          const px = bx + Math.cos(perpAng) * wave;
          const py = by + Math.sin(perpAng) * wave;
          if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    } else if (ef.type === "vine_cage") {
      const curR = ef.r * (1.15 - alpha * 0.2);
      ctx.strokeStyle = "#e879f9";
      ctx.shadowColor = "#c084fc";
      ctx.shadowBlur = 16;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(ef.x, ef.y, curR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ef.x, ef.y, curR * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      for (let k = 0; k < 10; k++) {
        const a1 = (k / 10) * Math.PI * 2 + alpha * 2;
        const a2 = a1 + 0.75;
        ctx.beginPath();
        ctx.moveTo(ef.x + Math.cos(a1) * curR * 0.5, ef.y + Math.sin(a1) * curR * 0.5);
        ctx.lineTo(ef.x + Math.cos(a2) * curR, ef.y + Math.sin(a2) * curR);
        ctx.stroke();
      }
    } else if (ef.type === "ice_cone") {
      ctx.fillStyle = "rgba(125, 211, 252, 0.35)";
      ctx.beginPath();
      ctx.moveTo(ef.x, ef.y);
      ctx.arc(ef.x, ef.y, ef.r, ef.angle - 0.85, ef.angle + 0.85);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (ef.type === "fire_slash") {
      // Jonathan [C] Scarlet Overdrive: Blazing crimson-gold Hamon blade crescent + solar lightning arcs
      ctx.shadowColor = "#f97316"; ctx.shadowBlur = 24;
      ctx.fillStyle = "rgba(234, 88, 12, 0.28)";
      ctx.beginPath(); ctx.moveTo(ef.x, ef.y); ctx.arc(ef.x, ef.y, ef.r, ef.angle - 1.25, ef.angle + 1.25); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, ef.angle - 1.25, ef.angle + 1.25);
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 18 * alpha; ctx.stroke();
      ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r * 0.88, ef.angle - 1.2, ef.angle + 1.2);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 10 * alpha; ctx.stroke();
      ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r * 0.96, ef.angle - 1.15, ef.angle + 1.15);
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.5 * alpha; ctx.stroke();
      for (let sp = -3; sp <= 3; sp++) {
        const sa = ef.angle + sp * 0.36;
        ctx.fillStyle = "#fef08a";
        ctx.beginPath(); ctx.arc(ef.x + Math.cos(sa) * (ef.r + 8), ef.y + Math.sin(sa) * (ef.r + 8), 4 * alpha, 0, Math.PI * 2); ctx.fill();
      }
    } else if (ef.type === "ground_slam") {
      ctx.beginPath();
      ctx.arc(ef.x, ef.y, ef.r, ef.angle - 1.15, ef.angle + 1.15);
      ctx.strokeStyle = ef.type === "fire_slash" ? "#f97316" : "#a855f7";
      ctx.lineWidth = 22 * alpha;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ef.x, ef.y, ef.r * 0.85, ef.angle - 0.9, ef.angle + 0.9);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 5 * alpha;
      ctx.stroke();
    }
    else if (ef.type === "water_ripple" || ef.type === "dora_burst" || ef.type === "ring") {
      ctx.beginPath();
      ctx.arc(ef.x, ef.y, ef.r * (0.45 + progress * 0.96), 0, Math.PI * 2);
      ctx.strokeStyle = ef.type === "water_ripple" ? "#38bdf8" : ef.color;
      ctx.lineWidth = 8 * alpha;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ef.x, ef.y, ef.r * (0.3 + progress * 0.55), 0, Math.PI * 2);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3 * alpha;
      ctx.stroke();
    } else if (ef.type === "barrage_hit") {
      const cx = ef.x + (ef.tx - ef.x) * progress, cy = ef.y + (ef.ty - ef.y) * progress;
      if (ef.charId === "joseph") { ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(ef.tx, ef.ty, ef.heavy ? 6 : 3.5, 0, Math.PI * 2); ctx.fill(); } else if (false) {
        ctx.beginPath(); ctx.moveTo(ef.x, ef.y);
        ctx.quadraticCurveTo((ef.x + cx) * 0.5, (ef.y + cy) * 0.5 + 18, cx, cy);
        ctx.strokeStyle = "#e879f9"; ctx.lineWidth = ef.heavy ? 6 : 3.5; ctx.stroke();
      } else if (ef.charId === "jonathan") {
        ctx.beginPath(); ctx.arc(cx, cy, ef.heavy ? 24 : 13, 0, Math.PI * 2);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.5; ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(ef.x, ef.y); ctx.lineTo(cx, cy);
        ctx.strokeStyle = ef.color; ctx.lineWidth = ef.heavy ? 10 : 5; ctx.stroke();
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(cx, cy, ef.heavy ? 13 : 8, 0, Math.PI * 2); ctx.fill();
      }
    } else if (ef.type === "stingy_beam") {
      // Pressurized Magenta-Pink Liquid Jets with Spiral Rings (Reference-Accurate!)
      const dx = ef.x2 - ef.x1, dy = ef.y2 - ef.y1;
      const dist = Math.hypot(dx, dy) || 1;
      const bAng = Math.atan2(dy, dx);
      ctx.save();
      ctx.translate(ef.x1, ef.y1);
      ctx.rotate(bAng);
      ctx.shadowColor = "#e879f9";
      ctx.shadowBlur = 22;
      // Outer glowing magenta fluid beam
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dist, 0);
      ctx.strokeStyle = "#d946ef"; ctx.lineWidth = 18 * alpha; ctx.stroke();
      // White-hot pressurized center core
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dist, 0);
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 6 * alpha; ctx.stroke();
      // Coiling spiral liquid rings along the jet
      ctx.strokeStyle = "rgba(253, 244, 255, 0.85)";
      ctx.lineWidth = 2.2 * alpha;
      for (let rx = 24; rx < dist - 14; rx += 22) {
        ctx.beginPath();
        ctx.ellipse(rx, 0, 5, 10 * alpha, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    } else if (ef.type === "star_finger" || ef.type === "bearing_shot" || ef.type === "hamon_bolt" || ef.type === "beam") {
      ctx.beginPath(); ctx.moveTo(ef.x1, ef.y1); ctx.lineTo(ef.x2, ef.y2);
      ctx.strokeStyle = ef.type === "bearing_shot" ? "#f472b6" : ef.color;
      ctx.lineWidth = ef.type === "bearing_shot" ? 8 * alpha : 16 * alpha; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ef.x1, ef.y1); ctx.lineTo(ef.x2, ef.y2);
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 4 * alpha; ctx.stroke();
    } else if (ef.type === "drop") {
      ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, Math.PI * 2);
      ctx.fillStyle = ef.secret ? "rgba(249, 115, 22, 0.55)" : "rgba(234, 179, 8, 0.45)"; ctx.fill();
      ctx.strokeStyle = ef.secret ? "#fb923c" : "#ffffff"; ctx.lineWidth = 4; ctx.stroke();
      if (ef.secret) {
        ctx.fillStyle = "#ea580c"; ctx.beginPath(); ctx.roundRect(ef.x - 96, ef.y - 26, 106, 52, 18); ctx.fill();
        ctx.fillStyle = "#facc15"; ctx.fillRect(ef.x + 38, ef.y - 20, 26, 40);
        ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 3; ctx.strokeRect(ef.x - 54, ef.y - 24, 78, 48);
      } else {
        ctx.fillStyle = "#eab308"; ctx.fillRect(ef.x - 58, ef.y - 28, 116, 56);
      }
    }
    ctx.restore();
  });

   window._drawOneGameEnemy = function(en) { if (typeof dt !== "undefined" && state.player && state.player.brufordSnaredBy === en) return;
    const ang = en.angle || 0;
    ctx.save();
    ctx.translate(en.x, en.y);

    // Telegraphed Aim Line for Space Ripper Stingy Eyes & Sniper Lasers
    if (en.windup > 0 && ((en.type === "sniper" && selectedArc.id !== 3) || (en.queuedMove && en.queuedMove.id === "stingy_eyes"))) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(ang) * 580, Math.sin(ang) * 580);
      ctx.strokeStyle = "rgba(239, 96, 96, 0.55)";
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.restore();
    }

    window.drawJoJoStatusVFX(ctx, en);
      // Telegraphed Attack Windup Ring
    if (en.windup > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, en.r + 14 + en.windup * 18, 0, Math.PI * 2);
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 3;
      ctx.setLineDash([5, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Superarmor Aura
    if (en.superArmor > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, en.r + 8, 0, Math.PI * 2);
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }

    // Piloted Enemy & Boss Stands (The World, Cream, Geb, Horus, or Part 3 Enemy Stands)
    const hasStand = (en.type !== "boss" && !en.faction && selectedArc.id === 3) || (en.type === "boss" && ["void", "water"].includes(en.weapon));
    if (hasStand) {
      const sDist = en.standExtend > 0 ? (en.r + 32) : (en.r + 12);
      const sAng = en.standExtend > 0 ? ang : ang - 2.35;
      const sx = Math.cos(sAng) * sDist, sy = Math.sin(sAng) * sDist;
      const sCol = en.weapon === "theworld" ? "#eab308" : en.weapon === "void" ? "#7e22ce" : en.weapon === "water" ? "#0284c7" : en.weapon === "ice" ? "#38bdf8" : "#a855f7";

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(ang);
      ctx.globalAlpha = en.standExtend > 0 ? 0.95 : 0.72;
      ctx.shadowColor = sCol;
      ctx.shadowBlur = 16;

      if (en.weapon === "water") {
        // Geb slashing liquid water claw
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.moveTo(18, 0); ctx.lineTo(-10, -14); ctx.lineTo(-4, 0); ctx.lineTo(-10, 14);
        ctx.closePath(); ctx.fill();
      } else if (en.weapon === "ice") {
        // Horus skeletal ice-falcon Stand
        ctx.fillStyle = "#bae6fd";
        ctx.beginPath();
        ctx.moveTo(16, 0); ctx.lineTo(-10, -22); ctx.lineTo(-4, 0); ctx.lineTo(-10, 22);
        ctx.closePath(); ctx.fill();
      } else if (!en.noStand && !en.isWangMinion) {
        // Humanoid Stand (The World with twin cylinders, Cream hooded skull, or Part 3 Stand)
        ctx.fillStyle = sCol;
        ctx.beginPath();
        ctx.roundRect(-10, -19, 20, 38, 7);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(2, 0, 10.5, 0, Math.PI * 2);
        ctx.fill();
        if (en.weapon === "theworld") {
          ctx.fillStyle = "#cbd5e1";
          ctx.fillRect(-14, -12, 7, 8);
          ctx.fillRect(-14, 4, 7, 8);
        } else if (en.weapon === "void") {
          ctx.fillStyle = "#f8fafc";
          ctx.fillRect(5, -5, 5, 10);
        }
      }
      ctx.restore();
    }

    // Vanilla Ice Cream Void Sphere Transformation
    if (en.activeMove && en.activeMove.kind === "void_zigzag") {
      ctx.beginPath();
      ctx.arc(0, 0, en.r + 12, 0, Math.PI * 2);
      ctx.fillStyle = "#090d16";
      ctx.fill();
      ctx.strokeStyle = "#a855f7";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();
      return;
    }    // Sculpted Enemy & Boss Chibi Bodies
    ctx.save();
    ctx.rotate(ang);

         if (typeof drawPart5EnemyModel === "function" && drawPart5EnemyModel(ctx, en)) { } else if (typeof drawPart4Stage2Enemy === "function" && drawPart4Stage2Enemy(ctx, en)) { } else if (typeof drawPart4EnemyModel === "function" && drawPart4EnemyModel(ctx, en)) { } else if (en.isWangMinion) { drawDetailedAlchemicalZombie(ctx, en, Math.sin(performance.now() * 0.012) * 3); } else if (en.noStand) {
      // Pure Undead Alchemical Zombie (No Stand, Faces Player!)
      ctx.fillStyle = "#396314";
      ctx.strokeStyle = "#a3e965";
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(-11, -16, 22, 32, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#84cc16";
      ctx.fillRect(6, -15, 11, 5);
      ctx.fillRect(6, 10, 11, 5);
      ctx.fillStyle = "#cbd5e1";
      ctx.beginPath(); ctx.arc(2, 0, 9.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#a855f7";
      ctx.fillRect(7, -3.5, 2.5, 2); ctx.fillRect(7, 1.5, 2.5, 2);
    } else if (en.type === "boss") { if (en.weapon === "dummy") { ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-6, -24, 12, 48, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#d97706"; ctx.beginPath(); ctx.roundRect(-13, -15, 26, 30, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(4, 0, 8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(4, 0, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(4, 0, 2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#fde96a"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(2, 0, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore(); ctx.restore(); return; }
      const bSwing = en.standExtend > 0 ? Math.sin(performance.now() * 0.04) * 0.85 : 0;

                    if (en.weapon === "lightblade") { if (en.activeMove && en.activeMove.kind === "kars_sky_swoop") { ctx.save(); const airScale = en.activeMove.stage === "rise" ? (1.28 + (1 - en.activeMove.stageTimer / 0.35) * 0.25) : 1.48; ctx.scale(airScale, airScale); ctx.fillStyle = "rgba(0, 0, 0, 0.30)"; ctx.beginPath(); ctx.ellipse(-18, 24, 36, 18, 0, 0, Math.PI * 2); ctx.fill(); const flap = Math.sin(performance.now() * 0.025) * 6; [-1, 1].forEach(side => { ctx.save(); ctx.translate(-4, side * 11); ctx.scale(1, side); for (let f = 0; f < 8; f++) { const fAng = 0.96 + f * 0.16 + flap * 0.012; const fLen = 58 - f * 3.5; ctx.save(); ctx.rotate(fAng); ctx.fillStyle = f % 2 === 0 ? "#090d16" : "#1e293b"; ctx.strokeStyle = "#475596"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, -3.8); ctx.quadraticCurveTo(fLen * 0.96, -4.8, fLen, 0); ctx.quadraticCurveTo(fLen * 0.96, 4.8, 0, 3.8); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#96748b"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(fLen - 4, 0); ctx.stroke(); ctx.restore(); } ctx.fillStyle = "#020967"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(4, -2); ctx.quadraticCurveTo(10, 22 + flap * 0.4, -14, 30 + flap * 0.4); ctx.quadraticCurveTo(-8, 12, -2, 4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }); [-1, 1].forEach(side => { const ly = side * 6.5; const stride = side === 1 ? -4 : 0; ctx.fillStyle = "#d6b08c"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(-24 + stride, ly - 3.5, 18, 7, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#2e1096"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.roundRect(-40 + stride, ly - 3.2, 18, 6.4, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(-22 + stride, ly, 3.6, 0, Math.PI * 2); ctx.fill(); }); ctx.fillStyle = "#d6b08c"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(-10, -13, 28, 26, 8); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#9c724c"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(10, 0); ctx.moveTo(2, -9); ctx.lineTo(2, 9); ctx.stroke(); ctx.fillStyle = "#581c87"; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 1.4; ctx.fillRect(-10, -13, 7, 26); ctx.strokeRect(-10, -13, 7, 26); ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(-6.5, 0, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#4c1d95"; ctx.beginPath(); ctx.roundRect(7, -14, 10, 28, 4); ctx.fill(); [-1, 1].forEach(side => { const ay = side * 14; ctx.fillStyle = "#d6b08c"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(12, ay - 3, 22, 6, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#2e1096"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.2; ctx.fillRect(22, ay - 3.2, 8, 6.4); ctx.strokeRect(22, ay - 3.2, 8, 6.4); ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(26, ay, 1.8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#c59b74"; ctx.beginPath(); ctx.arc(35, ay, 3.8, 0, Math.PI * 2); ctx.fill(); }); for (let h = -3; h <= 3; h++) { const wave = Math.sin(performance.now() * 0.012 + h) * 8; ctx.fillStyle = h % 2 === 0 ? "#89698f" : "#3b0724"; ctx.strokeStyle = "#180410"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(14, h * 3); ctx.quadraticCurveTo(-8, h * 11 + wave, -36, h * 9 - wave); ctx.lineTo(4, h * 1.5); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.fillStyle = "#c59b74"; ctx.beginPath(); ctx.arc(17, 0, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#3b0724"; ctx.beginPath(); ctx.arc(15, 0, 9.5, 1.35, 4.93); ctx.fill(); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(18, 0, 9.2, -0.85, 0.85); ctx.stroke(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(25, -1.8); ctx.lineTo(31, 0); ctx.lineTo(25, 1.8); ctx.closePath(); ctx.fill(); ctx.restore(); } else { drawDetailedKarsModel(ctx, en.phase === 2 || en.standExtend > 0, en.standExtend > 0, 0, en.phase === 2 ? 1.42 : 1.32, false); }
      } else if (en.weapon === "white_album" && typeof drawGhiaccioBossModel === "function") { drawGhiaccioBossModel(ctx, en, false); } else if (en.weapon === "metallica" && typeof drawRisottoBossModel === "function") { drawRisottoBossModel(ctx, en, false); } else if (en.weapon === "king_crimson" && typeof drawDiavoloBossModel === "function") { drawDiavoloBossModel(ctx, en, false); } else if (en.weapon === "pesci_beach_boy" && typeof drawPesciBossModel === "function") { drawPesciBossModel(ctx, en, false); } else if (en.weapon === "prosciutto_grateful_dead" && typeof drawProsciuttoBossModel === "function") { drawProsciuttoBossModel(ctx, en, false); } else if (en.weapon === "black_sabbath" && typeof drawBlackSabbathBossModel === "function") { drawBlackSabbathBossModel(ctx, en, false); } else if (en.weapon === "aqua_necklace" && typeof drawAngeloBossModel === "function") { drawAngeloBossModel(ctx, en, false); } else if (en.weapon === "badcompany" && typeof drawKeichoBossModel === "function") { drawKeichoBossModel(ctx, en, false); } else if (en.weapon === "rhcp" && typeof drawRhcpBossModel === "function") { if (typeof tickAndDrawAkiraShipState === "function") tickAndDrawAkiraShipState(ctx, en); if ((en.akiraKnockedTimer || 0) <= 0) drawRhcpBossModel(ctx, en, false); } else if (en.weapon === "heavensdoor" && typeof drawRohanBossModel === "function") { drawRohanBossModel(ctx, en, false); } else if (en.weapon === "killerqueen_boss" && typeof drawKiraBtdBossModel === "function") { if (en.hp <= 0 && typeof triggerKiraAmbulanceDefeat === "function") triggerKiraAmbulanceDefeat(en); drawKiraBtdBossModel(ctx, en, false); } else if (en.weapon === "bluemoon") { if (en.dbmScale) ctx.scale(en.dbmScale, en.dbmScale); if (en.submerged) { ctx.globalAlpha = 0.48; } drawTennilleDarkBlueMoonModel(ctx, en, false); } else if (en.weapon === "car") {
        drawWheelOfFortuneModel(ctx, en); } else if (false) { // WAVE 5 OLD
        ctx.fillStyle = "#7f1d1d";
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(-34, -20, 96, 40, 9); ctx.fill(); ctx.stroke();
        // Black Racing Stripes & Windshield
        ctx.fillStyle = "#090d16";
        ctx.fillRect(-26, -11, 52, 6);
        ctx.fillRect(-26, 5, 52, 6);
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(4, -14, 10, 28);
        // Chrome V8 Supercharger Engine on Hood + Spiked Tires
        ctx.fillStyle = "#cbd5e1";
        ctx.fillRect(16, -7, 13, 14);
        ctx.fillStyle = "#1e293b";
        [[-22, -23], [20, -23], [-22, 18], [20, 18]].forEach(([wx, wy]) => ctx.fillRect(wx, wy, 13, 5));
        // Glowing Yellow Headlights
        ctx.fillStyle = "#fef08a";
        ctx.shadowColor = "#facc15"; ctx.shadowBlur = 12;
        ctx.fillRect(32, -16, 4, 7); ctx.fillRect(32, 9, 4, 7);
        ctx.shadowBlur = 0;
      } else if (en.weapon === "greatsword") {
        drawTarkusUpdatedModel(ctx, en); } else if (false) { // WAVE 5: TARKUS OLD
        let swing = 0; if (en.windup > 0) swing = -1.85; else if (en.standExtend > 0) swing = -1.85 * (en.standExtend / 0.50);
        // Tattered crimson cape
        ctx.fillStyle = "#7f1d1d";
        ctx.beginPath(); ctx.moveTo(-6, -22); ctx.lineTo(-34, -26); ctx.lineTo(-28, 0); ctx.lineTo(-34, 26); ctx.lineTo(-6, 22); ctx.closePath(); ctx.fill();
        // Dangling iron chains from gauntlets
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(6, -24); ctx.lineTo(-12, -32); ctx.moveTo(6, 24); ctx.lineTo(-12, 32); ctx.stroke();
        drawHumanoidArms(ctx, 16, 25, "#1e293b", "#94a3b8", en.standExtend > 0 ? 12 : 6);
        // Massive dark-iron knight armor torso & spiked pauldrons
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#96748b"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(-16, -25, 32, 50, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#0f172a";
        ctx.beginPath(); ctx.arc(0, -24, 9, 0, Math.PI * 2); ctx.arc(0, 24, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Horned dark-iron helmet
        ctx.fillStyle = "#334155";
        ctx.beginPath(); ctx.arc(4, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath(); ctx.moveTo(4, -13); ctx.lineTo(14, -22); ctx.lineTo(10, -11); ctx.moveTo(4, 13); ctx.lineTo(14, 22); ctx.lineTo(10, 11); ctx.fill();
        // Massive Two-Handed Executioner Greatsword
        ctx.save();
        ctx.translate(10, 18);
        ctx.rotate(swing - 0.35);
        ctx.fillStyle = "#475596"; ctx.fillRect(0, -8, 6, 16);
        ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(6, -5); ctx.lineTo(56, -5); ctx.lineTo(96, 0); ctx.lineTo(56, 5); ctx.lineTo(6, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      } else if (en.weapon === "horus") { drawPetShopAndHorusModel(ctx, en); } else if (false) {
        // WAVE 10: PET SHOP (Reference-Accurate Falcon) & HORUS (Full Sculpted Skeletal Ice Stand)
        const flap = Math.sin(performance.now() * 0.015) * 6;
        const flare = en.standExtend > 0 ? 1.18 : 1.0;

        // 1. SCULPTED STAND HORUS (Skeletal Ice Pterosaur/Bird Construct)
        ctx.save();
        ctx.translate(en.standExtend > 0 ? 22 : -18, -24);
        ctx.scale(flare, flare);
        ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 18;
        // Jagged Skeletal Ice Wings
        ctx.fillStyle = "rgba(186, 230, 253, 0.88)";
        ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(4, -4); ctx.lineTo(-8, -28 + flap * 0.5); ctx.lineTo(-18, -20); ctx.lineTo(-10, -8); ctx.lineTo(-22, -12); ctx.lineTo(-6, -2);
        ctx.moveTo(4, 4); ctx.lineTo(-8, 28 - flap * 0.5); ctx.lineTo(-18, 20); ctx.lineTo(-10, 8); ctx.lineTo(-22, 12); ctx.lineTo(-6, 2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Ribbed Ice Spine & Torso Cage
        ctx.fillStyle = "#7dd3fc";
        ctx.beginPath(); ctx.ellipse(-2, 0, 12, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 2;
        for (let r = -6; r <= 4; r += 5) { ctx.beginPath(); ctx.moveTo(r, -6); ctx.lineTo(r, 6); ctx.stroke(); }
        // Elongated Bird-Skull Head, Jagged Ice Beak & Glowing Red Eye
        ctx.fillStyle = "#e0f2fe";
        ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(6, -6); ctx.lineTo(2, 0); ctx.lineTo(6, 6); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#ef4444"; ctx.fillRect(10, -3, 3, 2); ctx.fillRect(10, 1, 3, 2);
        ctx.restore();

        // 2. PET SHOP (Dark-Brown & Tan Falcon, Magenta Scarf, Silver Heart Helmet + Purple Plume)
        // Trailing Magenta Scarf Ribbons
        ctx.strokeStyle = "#c026d3"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(-4, -8); ctx.quadraticCurveTo(-24, -22 - flap * 0.4, -38, -12); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-4, 8); ctx.quadraticCurveTo(-24, 22 + flap * 0.4, -38, 12); ctx.stroke();

        // Layered Dark-Brown Peregrine Falcon Wings with Tan Scallop Trim
        ctx.fillStyle = "#451a03"; ctx.strokeStyle = "#d6c3a5"; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(6, -7); ctx.quadraticCurveTo(-8, -44 + flap, -26, -34 + flap); ctx.lineTo(-12, -7);
        ctx.moveTo(6, 7); ctx.quadraticCurveTo(-8, 44 - flap, -26, 34 - flap); ctx.lineTo(-12, 7);
        ctx.fill(); ctx.stroke();

        // Falcon Tail & Tan/Brown Torso + Chest Chain
        ctx.fillStyle = "#d6c3a5";
        ctx.beginPath(); ctx.ellipse(-1, 0, 17, 10, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(14, 2); ctx.stroke();

        // Wrapped Magenta Neck Scarf
        ctx.strokeStyle = "#d946ef"; ctx.lineWidth = 5.5;
        ctx.beginPath(); ctx.arc(4, 0, 11, -1.7, 1.7); ctx.stroke();

        // Golden Hooked Falcon Beak
        ctx.fillStyle = "#eab308";
        ctx.beginPath(); ctx.moveTo(15, -4); ctx.lineTo(25, 0); ctx.lineTo(15, 4); ctx.closePath(); ctx.fill();

        // Silver Aviator Helmet + Side Ear-Pods + Gold Heart Brow + Purple Plume
        ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#475596"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(6, 0, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(5, -10, 4, 0, Math.PI * 2); ctx.arc(5, 10, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Gold Heart Crest on Front of Helmet
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(13, 0, 3.2, 0, Math.PI * 2); ctx.fill();
        // Dark-Purple Helmet Plume
        ctx.fillStyle = "#581c87";
        ctx.beginPath(); ctx.moveTo(3, 0); ctx.lineTo(-11, -4); ctx.lineTo(-9, 0); ctx.lineTo(-11, 4); ctx.closePath(); ctx.fill();
      } else if (window.getRegisteredBoss && window.getRegisteredBoss(en) && window.getRegisteredBoss(en).draw) { window.getRegisteredBoss(en).draw(ctx, en); } else if (en.weapon === "cream") { const r = en.hp / (en.maxHp || 1); if (r <= 0.5 && !en.vcP2_50) { en.vcP2_50 = true; execVanillaIcePhase2(en, ang, 1); } else if (r <= 0.3 && !en.vcP2_30) { en.vcP2_30 = true; execVanillaIcePhase2(en, ang, 2); } else if (r <= 0.15 && !en.vcP2_15) { en.vcP2_15 = true; execVanillaIcePhase2(en, ang, 3); } if (en.vcState === "neutral") { en.superArmor = 0; } else { en.stun = 0; en.iceBlockTimer = 0; en.stunTimer = 0; en.hitstun = 0; } drawVanillaIceAndCreamModel(ctx, en); } else if (false) {
        // WAVE 15: VANILLA ICE & CREAM (Skull-Crowned Void Stand + Vanilla Ice)
        // Cream Hovering Over Shoulder
        ctx.save();
        ctx.translate(-22, -20);
        ctx.fillStyle = "#6b21a8";
        ctx.shadowColor = "#a855f7"; ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
        // Cream's White Skull Face & Horns
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath(); ctx.arc(4, 0, 9, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(2, -9); ctx.lineTo(10, -16); ctx.lineTo(7, -7); ctx.fill();
        ctx.beginPath(); ctx.moveTo(2, 9); ctx.lineTo(10, 16); ctx.lineTo(7, 7); ctx.fill();
        ctx.restore();
        drawHumanoidArms(ctx, 13, 22, "#0f172a", "#e2e8f0", en.standExtend > 0 ? 14 : 6);
        // Vanilla Ice Torso + Purple Heart Trim + Flowing Brown Hair
        ctx.fillStyle = "#0f172a";
        ctx.beginPath(); ctx.roundRect(-13, -22, 26, 44, 9); ctx.fill();
        ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.fillStyle = "#451a03";
        for (let h = -2; h <= 2; h++) {
          ctx.beginPath(); ctx.moveTo(-2, h * 4); ctx.quadraticCurveTo(-20, h * 9, -32, h * 7); ctx.lineTo(-4, h * 2); ctx.fill();
        }
        ctx.beginPath(); ctx.arc(2, 0, 11, 0, Math.PI * 2); ctx.fillStyle = "#451a03"; ctx.fill();
      } else if (en.weapon === "theworld" && !en._offscreen) { ctx.save(); ctx.scale(en.phase === 2 ? 1.38 : 1.26, en.phase === 2 ? 1.38 : 1.26); const isDioP2 = en.phase === 2; const wOff = (en._worldRushDist && en._worldRushDist > 0) ? (18 + en._worldRushDist) : (en.standExtend > 0 ? 28 : -22); drawTheWorldStand(ctx, wOff, -14, 0, !!en._isBarraging, en.standExtend, Math.sin(performance.now() * 0.05), 0.86); drawPart3DioModel(ctx, en.standExtend, false, isDioP2); ctx.restore(); } else if (en.weapon === "theworld" && en._offscreen) { ctx.globalAlpha = 0;

      } else if (en.weapon === "wind" && typeof drawWamuuModel === "function") { const bSc = en.phase === 2 ? 1.34 : 1.26; ctx.save(); ctx.scale(bSc, bSc); drawWamuuModel(ctx, en); ctx.restore(); } else if (en.weapon === "wind") {
        // WAVE 15 PART 2: WAMUU (Reference-Accurate Spiked Harness, Gold Bracers/Collar, Blue Corset & Light-Blue Headdress!)
        const isGale = en.activeMove && en.activeMove.kind === "wamuu_gale";
        if (isGale) ctx.rotate(performance.now() * 0.035);
        const armReach = en.standExtend > 0 ? 15 : 6;

        // Muscular Warm-Tan Pillar Man Arms + Gold Bicep Bands + Gold Forearm Bracers + Royal-Blue Gloves
        drawHumanoidArms(ctx, 15, 24, "#d6a372", "#1d4ed8", armReach);
        ctx.fillStyle = "#eab308";
        ctx.fillRect(-1, -26.5, 4, 6.5); ctx.fillRect(-1, 20, 4, 6.5);
        ctx.fillRect(3 + armReach * 0.4, -26.5, 7 + armReach * 0.5, 6.5);
        ctx.fillRect(3 + armReach * 0.4, 20, 7 + armReach * 0.5, 6.5);

        // Counter-Rotating Emerald Wind Spirals Orbiting Wamuu's Left & Right Arms (Expands into Twin Cyclones during Divine Sandstorm!)
        const isSandstorm = en.activeMove && en.activeMove.kind === "wamuu_sandstorm";
        const wSpin = performance.now() * (isSandstorm ? 0.038 : 0.02);
        [-23.5, 23.5].forEach((armY, idx) => {
          const dir = idx === 0 ? -1 : 1;
          const layers = isSandstorm ? 4 : 1;
          for (let l = 0; l < layers; l++) {
            const rad = isSandstorm ? (34 - l * 6.5) : 9;
            ctx.strokeStyle = !isSandstorm ? "#86efac" : l === 0 ? "#059969" : l === 1 ? "#34d399" : "#ecfdf5";
            ctx.lineWidth = isSandstorm ? (5.2 - l * 0.8) : 2.6;
            ctx.beginPath();
            ctx.arc(8 + armReach, armY, rad, wSpin * dir + l * 1.1, wSpin * dir + l * 1.1 + Math.PI * 1.55);
            ctx.stroke();
          }
          if (isSandstorm) {
            ctx.fillStyle = "#1e293b";
            const ra = wSpin * dir * 1.3;
            ctx.beginPath(); ctx.arc(8 + armReach + Math.cos(ra) * 28, armY + Math.sin(ra) * 28, 3.2, 0, Math.PI * 2); ctx.fill();
          }
        });

        // Muscular Warm-Tan Torso + Royal-Blue Abdominal Corset
        ctx.fillStyle = "#d6a372"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-14, -23, 28, 46, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#1e3a8a";
        ctx.beginPath(); ctx.roundRect(-13, -17, 13, 34, 5); ctx.fill();

        // Spiked Dark-Navy Shoulder Straps + Chunky Gold Beaded Collar Necklace
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(-6, -23, 18, 5); ctx.fillRect(-6, 18, 18, 5);
        ctx.fillStyle = "#facc15";
        [[-4, -26], [2, -26], [8, -26], [-4, 26], [2, 26], [8, 26]].forEach(([sx, sy]) => {
          ctx.beginPath(); ctx.arc(sx, sy, 2.5, 0, Math.PI * 2); ctx.fill();
        });
        [-12, -6, 0, 6, 12].forEach(by => {
          ctx.beginPath(); ctx.arc(10, by, 3.2, 0, Math.PI * 2); ctx.fill();
        });

        // Draped Light-Blue Cloth Headdress + Gold Antennae + Long Gold Earrings
        ctx.fillStyle = "#7dd3fc"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(2, -13); ctx.lineTo(-15, -18); ctx.lineTo(-18, 0); ctx.lineTo(-15, 18); ctx.lineTo(2, 13);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Tan Face + Dark Headband + 4 Gold Antennae + Gold Earrings
        ctx.fillStyle = "#c89296";
        ctx.beginPath(); ctx.arc(3, 0, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#1e3a8a";
        ctx.fillRect(4, -10.5, 4, 21);
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.8;
        [-6, -2, 2, 6].forEach(ay => {
          ctx.beginPath(); ctx.moveTo(8, ay); ctx.lineTo(15, ay * 1.35); ctx.stroke();
        });
        ctx.fillStyle = "#facc15";
        ctx.fillRect(2, -14.5, 3, 4); ctx.fillRect(2, 10.5, 3, 4);
      } else if (en.weapon === "flame" && typeof drawEsidisiModel === "function") { const bSc = en.phase === 2 ? 1.34 : 1.26; ctx.save(); ctx.scale(bSc, bSc); drawEsidisiModel(ctx, en); ctx.restore(); } else if (en.weapon === "flame") {
        // WAVE 10 PART 2: ESIDISI (ACDC • Reference-Accurate Spiked Copper Pauldrons, Striped Turban, White Hair Tuft & Gold Earrings!)
        if (en.leapTimer && en.leapTimer > 0) { const jArc = Math.sin((1 - en.leapTimer / (en.leapMax || 0.96)) * Math.PI); ctx.translate(0, -jArc * 46); ctx.scale(1 + jArc * 0.45, 1 + jArc * 0.45); }
        const armReach = en.standExtend > 0 ? 14 : 6;

        // Muscular tan Pillar Man arms + dark-purple wrist cuffs (clean hands, no fingertip needles!)
        drawHumanoidArms(ctx, 15, 24, "#b0855b", "#9c7046", armReach);
        ctx.fillStyle = "#4c1d95";
        ctx.fillRect(2 + armReach, -26.5, 5, 6.5);
        ctx.fillRect(2 + armReach, 20, 5, 6.5);

        // Muscular Tan Pillar Man Torso + Gold-Studded Belt
        ctx.fillStyle = "#b0855b"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-14, -23, 28, 46, 9); ctx.fill(); ctx.stroke();
        // Laced dark chest straps & studded gold waist band
        ctx.strokeStyle = "#3b0796"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-4, -14); ctx.lineTo(-4, 14); ctx.stroke();
        ctx.fillStyle = "#eab308";
        ctx.fillRect(-13, -21, 5, 42);

        // Twin Copper-Orange Chest Plates & Spiked Shoulder Pauldrons
        ctx.fillStyle = "#c2410c"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(6, -11, 7.5, 0, Math.PI * 2); ctx.arc(6, 11, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, -24, 9, 0, Math.PI * 2); ctx.arc(0, 24, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Spikes on copper shoulder pauldrons
        ctx.fillStyle = "#f8fafc";
        [[-4, -31], [4, -31], [-4, 31], [4, 31]].forEach(([sx, sy]) => {
          ctx.beginPath(); ctx.arc(sx, sy, 2.2, 0, Math.PI * 2); ctx.fill();
        });

        // White hair tuft at back + Purple-and-Copper Striped Turban Headdress + Gold Hoop Earrings
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath(); ctx.arc(-11, 0, 8.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#9c7046";
        ctx.beginPath(); ctx.arc(3, 0, 11.5, 0, Math.PI * 2); ctx.fill();
        // Striped purple & copper turban cap
        ctx.fillStyle = "#4c1d95"; ctx.strokeStyle = "#ea580c"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(1, 0, 11.5, 1.15, 5.13); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#c2410c"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(-6, -8); ctx.lineTo(-2, 8); ctx.moveTo(-10, -5); ctx.lineTo(-7, 5); ctx.stroke();
        // Gold hoop earrings
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(3, -12.5, 3.2, 0, Math.PI * 2); ctx.arc(3, 12.5, 3.2, 0, Math.PI * 2); ctx.stroke();
      } else if (en.weapon === "straizo" && typeof drawStraizoModel === "function") { const bSc = en.phase === 2 ? 1.32 : 1.24; ctx.save(); ctx.scale(bSc, bSc); drawStraizoModel(ctx, en); ctx.restore(); } else if (en.weapon === "blades" && typeof drawSantanaModel === "function") { const bSc = en.phase === 2 ? 1.34 : 1.26; ctx.save(); ctx.scale(bSc, bSc); drawSantanaModel(ctx, en); ctx.restore(); } else if (en.weapon === "blades") {
        // WAVE 5 PART 2: SANTANA (Reference-Accurate Muscular Olive-Tan Pillar Man + Flowing Auburn Hair + Rib-Blades!)
        const isSaw = en.activeMove && en.activeMove.kind === "santana_saw";
        const isAmbush = en.activeMove && en.activeMove.kind === "santana_ambush";
        if (isSaw) ctx.rotate(performance.now() * 0.032);
        if (isAmbush) ctx.globalAlpha = 0.48;
        const attacking = (isSaw || en.standExtend > 0);

        // Broad, heavily muscled olive-tan Pillar Man arms & shoulders
        drawHumanoidArms(ctx, 15, 24, "#a39396", "#8c7b4d", en.standExtend > 0 ? 14 : 6);
        ctx.fillStyle = "#8c7b4d"; ctx.strokeStyle = "#4a4126"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(0, -23, 8, 0, Math.PI * 2); ctx.arc(0, 23, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Jagged Ivory Rib-Blades (tucked close at rest, flaring outward during Rib-Blade attacks!)
        if (attacking) {
          ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.5;
          [-1, 1].forEach(side => {
            [-10, 0, 10].forEach(rx => {
              ctx.beginPath();
              ctx.moveTo(rx - 3, side * 18);
              ctx.lineTo(rx + 5, side * 36);
              ctx.lineTo(rx + 6, side * 18);
              ctx.closePath(); ctx.fill(); ctx.stroke();
            });
          });
        }

        // Sculpted Muscular Olive-Tan Torso + Pillar Man Waist Wrap & Teal Spiral Hip Clasp
        ctx.fillStyle = "#a39396"; ctx.strokeStyle = "#4a4126"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-14, -23, 28, 46, 9); ctx.fill(); ctx.stroke();
        // Pectoral & abdominal muscle line shading
        ctx.strokeStyle = "#71963e"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(4, -18); ctx.lineTo(4, 18); ctx.moveTo(-8, 0); ctx.lineTo(10, 0); ctx.stroke();
        // Olive-grey waist sash + signature teal spiral hip ornament
        ctx.fillStyle = "#57534e";
        ctx.fillRect(-13, -21, 7, 42);
        ctx.fillStyle = "#06b6d4"; ctx.strokeStyle = "#ecfeff"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(-9, 17, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Wild Flowing Auburn-Red Hair Swept Behind + Tiny Pillar-Man Horns
        ctx.fillStyle = "#9a3412"; ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 1.5;
        for (let h = -2; h <= 2; h++) {
          const wave = Math.sin(performance.now() * 0.007 + h) * 4;
          ctx.beginPath();
          ctx.moveTo(-2, h * 4);
          ctx.quadraticCurveTo(-18, h * 8 + wave, -32, h * 5 - wave);
          ctx.lineTo(-8, h * 2);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        // Olive-tan head + auburn hair crown + twin small horns
        ctx.fillStyle = "#8c7b4d";
        ctx.beginPath(); ctx.arc(3, 0, 11.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#9a3412";
        ctx.beginPath(); ctx.arc(1, 0, 11.5, 1.3, 4.98); ctx.fill();
        ctx.fillStyle = "#e7e5e4";
        ctx.beginPath(); ctx.moveTo(9, -5); ctx.lineTo(14, -7); ctx.lineTo(10, -2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(9, 5); ctx.lineTo(14, 7); ctx.lineTo(10, 2); ctx.fill();
        ctx.globalAlpha = 1.0;
      } else if (en.weapon === "vampire") { const bScale = en.phase === 2 ? 1.38 : 1.28; ctx.save(); ctx.scale(bScale, bScale); if (en.phase === 2) { ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 18; } const isBarr = !!(en.activeMove && en.activeMove.kind === "barrage"); const bPulse = isBarr ? Math.sin(performance.now() * 0.055) : 0; const lReach = isBarr ? (14 + bPulse * 14) : (en.standExtend > 0 ? 22 : 5); const rReach = isBarr ? (14 - bPulse * 14) : (en.standExtend > 0 ? 18 : 5); drawDioBrandoModel(ctx, lReach, rReach, isBarr, en.standExtend); ctx.restore();

      } else if (en.weapon === "claws") { drawWangChanUpdatedModel(ctx, en); } else if (false) {
        // WAVE 15: WANG CHAN (Manga-Accurate Golden-Yellow Rose Tunic, Spiked Silver Hair, & Fu Manchu Mustache!)
        const clawReach = en.standExtend > 0 ? 16 : 6;
        // Golden-yellow Chinese silk tunic with dark border trim
        ctx.fillStyle = "#ca8a04";
        ctx.strokeStyle = "#422006";
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(-13, -21, 26, 42, 8); ctx.fill(); ctx.stroke();

        // Traditional center placket & horizontal frog-button clasps
        ctx.strokeStyle = "#713f12"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(4, -18); ctx.lineTo(4, 18); ctx.stroke();
        [-11, -4, 4, 11].forEach(fy => {
          ctx.beginPath(); ctx.moveTo(1, fy); ctx.lineTo(7, fy); ctx.stroke();
        });

        // Dark floral rose clusters on shoulders & chest
        ctx.fillStyle = "#1c1917";
        [[-5, -13], [0, -16], [-6, -6], [-5, 13], [0, 16], [-6, 6]].forEach(([rx, ry]) => {
          ctx.beginPath(); ctx.arc(rx, ry, 3.2, 0, Math.PI * 2); ctx.fill();
        });

        // Wang Chan's golden-sleeved arms + venom-dripping claws aligned directly to the hands!
        const wArmReach = en.standExtend > 0 ? 16 : 6;
        drawHumanoidArms(ctx, 13, 21, "#ca8a04", "#d6d3d1", wArmReach);
        ctx.fillStyle = "#bef296"; ctx.shadowColor = "#84cc16"; ctx.shadowBlur = 10;
        [-22.8, 22.8].forEach(side => {
          ctx.beginPath();
          ctx.moveTo(8 + wArmReach, side);
          ctx.lineTo(20 + wArmReach, side - 3);
          ctx.lineTo(18 + wArmReach, side);
          ctx.lineTo(20 + wArmReach, side + 3);
          ctx.closePath(); ctx.fill();
        });
        ctx.shadowBlur = 0;

        // Pale weathered face + spiked swept-back silver-white hair
        ctx.fillStyle = "#d6d3d1";
        ctx.beginPath(); ctx.arc(3, 0, 11.5, 0, Math.PI * 2); ctx.fill();
        // Spiked silver-white hair crown swept backward
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "#475596"; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-2, -11);
        ctx.lineTo(-16, -9); ctx.lineTo(-12, -5);
        ctx.lineTo(-20, -2); ctx.lineTo(-14, 0);
        ctx.lineTo(-20, 2); ctx.lineTo(-12, 5);
        ctx.lineTo(-16, 9); ctx.lineTo(-2, 11);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Long sweeping black eyebrows & drooping Fu Manchu mustache
        ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(9, -3); ctx.quadraticCurveTo(8, -10, 4, -13);
        ctx.moveTo(9, 3); ctx.quadraticCurveTo(8, 10, 4, 13);
        ctx.stroke();
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(13, -1); ctx.quadraticCurveTo(11, -7, 6, -8);
        ctx.moveTo(13, 1); ctx.quadraticCurveTo(11, 7, 6, 8);
        ctx.stroke();
      } else if (en.weapon === "hair") {
        // WAVE 10: BRUFORD (Upgraded to Latest Multi-Layered Bruford Model!)
        const isCyclone = en.activeMove && en.activeMove.kind === "bruford_cyclone";
        if (isCyclone) ctx.rotate(performance.now() * 0.028);
        const swing = en.windup > 0 ? -1.35 : en.standExtend > 0 ? Math.sin((1 - en.standExtend / 0.45) * Math.PI) * 1.55 : 0;
        ctx.save();
        ctx.scale(1.18, 1.18);
        drawBrufordAllyModel(ctx, en.standExtend > 0 ? 15 : 8, en.windup > 0, swing - 0.30);
        ctx.restore();
      } else if (en.weapon === "greatsword") {
        let swing = 0;
        if (en.windup > 0) {
          swing = -1.85; // Cocks executioner greatsword far back behind his shoulder during windup!
        } else if (en.standExtend > 0) {
          swing = -1.85 * (en.standExtend / 0.50); // Sweeps from cocked-back position forward to original guard stance!
        }
        ctx.fillStyle = "#7f1d1d"; ctx.beginPath(); ctx.moveTo(-6, -22); ctx.lineTo(-34, -26); ctx.lineTo(-28, 0); ctx.lineTo(-34, 26); ctx.lineTo(-6, 22); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(6, -24); ctx.lineTo(-12, -32); ctx.moveTo(6, 24); ctx.lineTo(-12, 32); ctx.stroke();
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#96748b"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(-16, -25, 32, 50, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(0, -24, 9, 0, Math.PI * 2); ctx.arc(0, 24, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.arc(4, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.moveTo(4, -13); ctx.lineTo(14, -22); ctx.lineTo(10, -11); ctx.moveTo(4, 13); ctx.lineTo(14, 22); ctx.lineTo(10, 11); ctx.fill();
        ctx.save(); ctx.translate(10, 18); ctx.rotate(swing - 0.35);
        ctx.fillStyle = "#475596"; ctx.fillRect(0, -8, 6, 16);
        ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(6, -5); ctx.lineTo(56, -5); ctx.lineTo(96, 0); ctx.lineTo(56, 5); ctx.lineTo(6, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      } else {
        // Part 1 & Part 2 Bosses
        drawHumanoidArms(ctx, en.r * 0.96, en.r * 1.05, en.color, en.weapon === "vampire" ? "#fca5a5" : "#d97706", en.standExtend > 0 ? 15 : 6);
        if (en.weapon === "hair") {
          ctx.strokeStyle = "#090d16"; ctx.lineWidth = 4;
          for (let h = -1; h <= 1; h++) {
            ctx.beginPath(); ctx.moveTo(-8, h * 8); ctx.quadraticCurveTo(-28, h * 22, -42, h * 10); ctx.stroke();
          }
        }
        ctx.fillStyle = en.color;
        ctx.beginPath(); ctx.roundRect(-en.r * 0.96, -en.r * 1.05, en.r * 1.3, en.r * 2.1, 10); ctx.fill();
        ctx.strokeStyle = en.isFinal ? "#facc15" : "#ffffff"; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(2, 0, en.r * 0.55, 0, Math.PI * 2);
        ctx.fillStyle = en.weapon === "vampire" ? "#fde047" : "#1e293b"; ctx.fill();

        if (false) {


        } else if (en.weapon === "wind" && typeof drawWamuuModel === "function") { const bSc = en.phase === 2 ? 1.34 : 1.26; ctx.save(); ctx.scale(bSc, bSc); drawWamuuModel(ctx, en); ctx.restore(); } else if (en.weapon === "wind") {
        // WAVE 15 PART 2: WAMUU (Reference-Accurate Spiked Harness, Gold Bracers/Collar, Blue Corset & Light-Blue Headdress!)
        const isGale = en.activeMove && en.activeMove.kind === "wamuu_gale";
        if (isGale) ctx.rotate(performance.now() * 0.035);
        const armReach = en.standExtend > 0 ? 15 : 6;

        // Muscular Warm-Tan Pillar Man Arms + Gold Bicep Bands + Gold Forearm Bracers + Royal-Blue Gloves
        drawHumanoidArms(ctx, 15, 24, "#d6a372", "#1d4ed8", armReach);
        ctx.fillStyle = "#eab308";
        ctx.fillRect(-1, -26.5, 4, 6.5); ctx.fillRect(-1, 20, 4, 6.5);
        ctx.fillRect(3 + armReach * 0.4, -26.5, 7 + armReach * 0.5, 6.5);
        ctx.fillRect(3 + armReach * 0.4, 20, 7 + armReach * 0.5, 6.5);

        // Counter-Rotating Emerald Wind Spirals Orbiting Wamuu's Left & Right Arms (Expands into Twin Cyclones during Divine Sandstorm!)
        const isSandstorm = en.activeMove && en.activeMove.kind === "wamuu_sandstorm";
        const wSpin = performance.now() * (isSandstorm ? 0.038 : 0.02);
        [-23.5, 23.5].forEach((armY, idx) => {
          const dir = idx === 0 ? -1 : 1;
          const layers = isSandstorm ? 4 : 1;
          for (let l = 0; l < layers; l++) {
            const rad = isSandstorm ? (34 - l * 6.5) : 9;
            ctx.strokeStyle = !isSandstorm ? "#86efac" : l === 0 ? "#059969" : l === 1 ? "#34d399" : "#ecfdf5";
            ctx.lineWidth = isSandstorm ? (5.2 - l * 0.8) : 2.6;
            ctx.beginPath();
            ctx.arc(8 + armReach, armY, rad, wSpin * dir + l * 1.1, wSpin * dir + l * 1.1 + Math.PI * 1.55);
            ctx.stroke();
          }
          if (isSandstorm) {
            ctx.fillStyle = "#1e293b";
            const ra = wSpin * dir * 1.3;
            ctx.beginPath(); ctx.arc(8 + armReach + Math.cos(ra) * 28, armY + Math.sin(ra) * 28, 3.2, 0, Math.PI * 2); ctx.fill();
          }
        });

        // Muscular Warm-Tan Torso + Royal-Blue Abdominal Corset
        ctx.fillStyle = "#d6a372"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-14, -23, 28, 46, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#1e3a8a";
        ctx.beginPath(); ctx.roundRect(-13, -17, 13, 34, 5); ctx.fill();

        // Spiked Dark-Navy Shoulder Straps + Chunky Gold Beaded Collar Necklace
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(-6, -23, 18, 5); ctx.fillRect(-6, 18, 18, 5);
        ctx.fillStyle = "#facc15";
        [[-4, -26], [2, -26], [8, -26], [-4, 26], [2, 26], [8, 26]].forEach(([sx, sy]) => {
          ctx.beginPath(); ctx.arc(sx, sy, 2.5, 0, Math.PI * 2); ctx.fill();
        });
        [-12, -6, 0, 6, 12].forEach(by => {
          ctx.beginPath(); ctx.arc(10, by, 3.2, 0, Math.PI * 2); ctx.fill();
        });

        // Draped Light-Blue Cloth Headdress + Gold Antennae + Long Gold Earrings
        ctx.fillStyle = "#7dd3fc"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(2, -13); ctx.lineTo(-15, -18); ctx.lineTo(-18, 0); ctx.lineTo(-15, 18); ctx.lineTo(2, 13);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Tan Face + Dark Headband + 4 Gold Antennae + Gold Earrings
        ctx.fillStyle = "#c89296";
        ctx.beginPath(); ctx.arc(3, 0, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#1e3a8a";
        ctx.fillRect(4, -10.5, 4, 21);
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.8;
        [-6, -2, 2, 6].forEach(ay => {
          ctx.beginPath(); ctx.moveTo(8, ay); ctx.lineTo(15, ay * 1.35); ctx.stroke();
        });
        ctx.fillStyle = "#facc15";
        ctx.fillRect(2, -14.5, 3, 4); ctx.fillRect(2, 10.5, 3, 4);
      } else if (en.weapon === "flame" && typeof drawEsidisiModel === "function") { const bSc = en.phase === 2 ? 1.34 : 1.26; ctx.save(); ctx.scale(bSc, bSc); drawEsidisiModel(ctx, en); ctx.restore(); } else if (en.weapon === "flame") {
        if (en.leapTimer && en.leapTimer > 0) { const jArc = Math.sin((1 - en.leapTimer / (en.leapMax || 0.96)) * Math.PI); ctx.translate(0, -jArc * 46); ctx.scale(1 + jArc * 0.45, 1 + jArc * 0.45); }
        // WAVE 10 PART 2: ESIDISI (ACDC • Bronze Pillar Man, Horned Headdress, 500C Glowing Veins & Needle Vessels!)
        const boiling = (en.standExtend > 0 || en.windup > 0);
        const armReach = en.standExtend > 0 ? 15 : 6;
        drawHumanoidArms(ctx, 14, 23, "#b45309", "#92400e", armReach);

        // Elongated crimson blood-vessel needles extending from Esidisi's fingertips when attacking
        if (boiling) {
          ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.5;
          ctx.shadowColor = "#f97316"; ctx.shadowBlur = 12;
          [-24.8, 24.8].forEach(side => {
            for (let v = -1; v <= 1; v++) {
              ctx.beginPath();
              ctx.moveTo(8 + armReach, side);
              ctx.lineTo(26 + armReach, side + v * 6);
              ctx.stroke();
            }
          });
          ctx.shadowBlur = 0;
        }

        // Towering Bronze Pillar Man Torso
        ctx.fillStyle = "#b45309"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-14, -23, 28, 46, 9); ctx.fill(); ctx.stroke();

        // Pulsing 500C Molten-Crimson Veins across Chest & Shoulders
        ctx.strokeStyle = boiling ? "#fef08a" : "#ef4444";
        ctx.lineWidth = boiling ? 2.6 : 1.8;
        ctx.beginPath();
        ctx.moveTo(-6, -18); ctx.lineTo(4, -6); ctx.lineTo(10, -16);
        ctx.moveTo(-6, 18); ctx.lineTo(4, 6); ctx.lineTo(10, 16);
        ctx.moveTo(-8, 0); ctx.lineTo(8, 0);
        ctx.stroke();

        // Horned Dark-Crimson Headdress & Bronze Head
        ctx.fillStyle = "#92400e";
        ctx.beginPath(); ctx.arc(3, 0, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(2, -11); ctx.lineTo(15, -20); ctx.lineTo(9, -9);
        ctx.moveTo(2, 11); ctx.lineTo(15, 20); ctx.lineTo(9, 9);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(10, -4, 3.2, 2.2); ctx.fillRect(10, 1.8, 3.2, 2.2);
      } else if (en.weapon === "straizo" && typeof drawStraizoModel === "function") { const bSc = en.phase === 2 ? 1.32 : 1.24; ctx.save(); ctx.scale(bSc, bSc); drawStraizoModel(ctx, en); ctx.restore(); } else if (en.weapon === "blades" && typeof drawSantanaModel === "function") { const bSc = en.phase === 2 ? 1.34 : 1.26; ctx.save(); ctx.scale(bSc, bSc); drawSantanaModel(ctx, en); ctx.restore(); } else if (en.weapon === "blades") {
          [-1, 1].forEach(side => {
            ctx.save(); ctx.translate(en.r * 0.25, side * en.r * 0.85); ctx.rotate(bSwing * 0.7);
            ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, -2, en.r * 0.95, 4); ctx.restore();
          });
        } else if (en.weapon === "wind" && typeof drawWamuuModel === "function") { const bSc = en.phase === 2 ? 1.34 : 1.26; ctx.save(); ctx.scale(bSc, bSc); drawWamuuModel(ctx, en); ctx.restore(); } else if (en.weapon === "wind") {
          ctx.strokeStyle = "#86efac"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(en.r * 0.6, -en.r * 0.7, 9, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(en.r * 0.6, en.r * 0.7, 9, 0, Math.PI * 2); ctx.stroke();
        } else if (en.weapon === "wind" && typeof drawWamuuModel === "function") { const bSc = en.phase === 2 ? 1.34 : 1.26; ctx.save(); ctx.scale(bSc, bSc); drawWamuuModel(ctx, en); ctx.restore(); } else if (en.weapon === "wind") {
        // WAVE 15 PART 2: WAMUU (Reference-Accurate Spiked Harness, Gold Bracers/Collar, Blue Corset & Light-Blue Headdress!)
        const isGale = en.activeMove && en.activeMove.kind === "wamuu_gale";
        if (isGale) ctx.rotate(performance.now() * 0.035);
        const armReach = en.standExtend > 0 ? 15 : 6;

        // Muscular Warm-Tan Pillar Man Arms + Gold Bicep Bands + Gold Forearm Bracers + Royal-Blue Gloves
        drawHumanoidArms(ctx, 15, 24, "#d6a372", "#1d4ed8", armReach);
        ctx.fillStyle = "#eab308";
        ctx.fillRect(-1, -26.5, 4, 6.5); ctx.fillRect(-1, 20, 4, 6.5);
        ctx.fillRect(3 + armReach * 0.4, -26.5, 7 + armReach * 0.5, 6.5);
        ctx.fillRect(3 + armReach * 0.4, 20, 7 + armReach * 0.5, 6.5);

        // Counter-Rotating Emerald Wind Spirals Orbiting Wamuu's Left & Right Arms (Expands into Twin Cyclones during Divine Sandstorm!)
        const isSandstorm = en.activeMove && en.activeMove.kind === "wamuu_sandstorm";
        const wSpin = performance.now() * (isSandstorm ? 0.038 : 0.02);
        [-23.5, 23.5].forEach((armY, idx) => {
          const dir = idx === 0 ? -1 : 1;
          const layers = isSandstorm ? 4 : 1;
          for (let l = 0; l < layers; l++) {
            const rad = isSandstorm ? (34 - l * 6.5) : 9;
            ctx.strokeStyle = !isSandstorm ? "#86efac" : l === 0 ? "#059969" : l === 1 ? "#34d399" : "#ecfdf5";
            ctx.lineWidth = isSandstorm ? (5.2 - l * 0.8) : 2.6;
            ctx.beginPath();
            ctx.arc(8 + armReach, armY, rad, wSpin * dir + l * 1.1, wSpin * dir + l * 1.1 + Math.PI * 1.55);
            ctx.stroke();
          }
          if (isSandstorm) {
            ctx.fillStyle = "#1e293b";
            const ra = wSpin * dir * 1.3;
            ctx.beginPath(); ctx.arc(8 + armReach + Math.cos(ra) * 28, armY + Math.sin(ra) * 28, 3.2, 0, Math.PI * 2); ctx.fill();
          }
        });

        // Muscular Warm-Tan Torso + Royal-Blue Abdominal Corset
        ctx.fillStyle = "#d6a372"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-14, -23, 28, 46, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#1e3a8a";
        ctx.beginPath(); ctx.roundRect(-13, -17, 13, 34, 5); ctx.fill();

        // Spiked Dark-Navy Shoulder Straps + Chunky Gold Beaded Collar Necklace
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(-6, -23, 18, 5); ctx.fillRect(-6, 18, 18, 5);
        ctx.fillStyle = "#facc15";
        [[-4, -26], [2, -26], [8, -26], [-4, 26], [2, 26], [8, 26]].forEach(([sx, sy]) => {
          ctx.beginPath(); ctx.arc(sx, sy, 2.5, 0, Math.PI * 2); ctx.fill();
        });
        [-12, -6, 0, 6, 12].forEach(by => {
          ctx.beginPath(); ctx.arc(10, by, 3.2, 0, Math.PI * 2); ctx.fill();
        });

        // Draped Light-Blue Cloth Headdress + Gold Antennae + Long Gold Earrings
        ctx.fillStyle = "#7dd3fc"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(2, -13); ctx.lineTo(-15, -18); ctx.lineTo(-18, 0); ctx.lineTo(-15, 18); ctx.lineTo(2, 13);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Tan Face + Dark Headband + 4 Gold Antennae + Gold Earrings
        ctx.fillStyle = "#c89296";
        ctx.beginPath(); ctx.arc(3, 0, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#1e3a8a";
        ctx.fillRect(4, -10.5, 4, 21);
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.8;
        [-6, -2, 2, 6].forEach(ay => {
          ctx.beginPath(); ctx.moveTo(8, ay); ctx.lineTo(15, ay * 1.35); ctx.stroke();
        });
        ctx.fillStyle = "#facc15";
        ctx.fillRect(2, -14.5, 3, 4); ctx.fillRect(2, 10.5, 3, 4);
      } else if (en.weapon === "flame" && typeof drawEsidisiModel === "function") { const bSc = en.phase === 2 ? 1.34 : 1.26; ctx.save(); ctx.scale(bSc, bSc); drawEsidisiModel(ctx, en); ctx.restore(); } else if (en.weapon === "flame") {
        if (en.leapTimer && en.leapTimer > 0) { const jArc = Math.sin((1 - en.leapTimer / (en.leapMax || 0.96)) * Math.PI); ctx.translate(0, -jArc * 46); ctx.scale(1 + jArc * 0.45, 1 + jArc * 0.45); }
        // WAVE 10 PART 2: ESIDISI (ACDC • Bronze Pillar Man, Horned Headdress, 500C Glowing Veins & Needle Vessels!)
        const boiling = (en.standExtend > 0 || en.windup > 0);
        const armReach = en.standExtend > 0 ? 15 : 6;
        drawHumanoidArms(ctx, 14, 23, "#b45309", "#92400e", armReach);

        // Elongated crimson blood-vessel needles extending from Esidisi's fingertips when attacking
        if (boiling) {
          ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.5;
          ctx.shadowColor = "#f97316"; ctx.shadowBlur = 12;
          [-24.8, 24.8].forEach(side => {
            for (let v = -1; v <= 1; v++) {
              ctx.beginPath();
              ctx.moveTo(8 + armReach, side);
              ctx.lineTo(26 + armReach, side + v * 6);
              ctx.stroke();
            }
          });
          ctx.shadowBlur = 0;
        }

        // Towering Bronze Pillar Man Torso
        ctx.fillStyle = "#b45309"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-14, -23, 28, 46, 9); ctx.fill(); ctx.stroke();

        // Pulsing 500C Molten-Crimson Veins across Chest & Shoulders
        ctx.strokeStyle = boiling ? "#fef08a" : "#ef4444";
        ctx.lineWidth = boiling ? 2.6 : 1.8;
        ctx.beginPath();
        ctx.moveTo(-6, -18); ctx.lineTo(4, -6); ctx.lineTo(10, -16);
        ctx.moveTo(-6, 18); ctx.lineTo(4, 6); ctx.lineTo(10, 16);
        ctx.moveTo(-8, 0); ctx.lineTo(8, 0);
        ctx.stroke();

        // Horned Dark-Crimson Headdress & Bronze Head
        ctx.fillStyle = "#92400e";
        ctx.beginPath(); ctx.arc(3, 0, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(2, -11); ctx.lineTo(15, -20); ctx.lineTo(9, -9);
        ctx.moveTo(2, 11); ctx.lineTo(15, 20); ctx.lineTo(9, 9);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(10, -4, 3.2, 2.2); ctx.fillRect(10, 1.8, 3.2, 2.2);
      } else if (en.weapon === "straizo" && typeof drawStraizoModel === "function") { const bSc = en.phase === 2 ? 1.32 : 1.24; ctx.save(); ctx.scale(bSc, bSc); drawStraizoModel(ctx, en); ctx.restore(); } else if (en.weapon === "blades" && typeof drawSantanaModel === "function") { const bSc = en.phase === 2 ? 1.34 : 1.26; ctx.save(); ctx.scale(bSc, bSc); drawSantanaModel(ctx, en); ctx.restore(); } else if (en.weapon === "blades") {
        // WAVE 5 PART 2: SANTANA (Terracotta-Bronze Pillar Man + Jagged Ivory Rib-Blades!)
        const isSaw = en.activeMove && en.activeMove.kind === "santana_saw";
        const isAmbush = en.activeMove && en.activeMove.kind === "santana_ambush";
        if (isSaw) ctx.rotate(performance.now() * 0.032);
        if (isAmbush) ctx.globalAlpha = 0.48;
        const ribFlare = (isSaw || en.standExtend > 0) ? 1.35 : 1.0;

        // Sculpted terracotta-bronze arms
        drawHumanoidArms(ctx, 13, 21, "#9a3412", "#c2410c", en.standExtend > 0 ? 12 : 6);

        // 6 Jagged Ivory Rib-Blades jutting from torso & forearms
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.5;
        [-1, 1].forEach(side => {
          [-10, 0, 10].forEach(rx => {
            ctx.beginPath();
            ctx.moveTo(rx - 3, side * 16);
            ctx.lineTo(rx + 4, side * (29 * ribFlare));
            ctx.lineTo(rx + 6, side * 16);
            ctx.closePath(); ctx.fill(); ctx.stroke();
          });
        });

        // Muscular Terracotta Pillar Man Torso
        ctx.fillStyle = "#9a3412"; ctx.strokeStyle = "#fdba74"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-13, -21, 26, 42, 8); ctx.fill(); ctx.stroke();

        // Wild swept crimson-brown hair & bronze head
        ctx.fillStyle = "#450a0a";
        ctx.beginPath(); ctx.arc(2, 0, 11.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-4, -10); ctx.lineTo(-18, -6); ctx.lineTo(-14, 0); ctx.lineTo(-18, 6); ctx.lineTo(-4, 10); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(10, -4, 3, 2.2); ctx.fillRect(10, 1.8, 3, 2.2);
        ctx.globalAlpha = 1.0;
      } else if (en.weapon === "vampire") {
          ctx.fillStyle = "#ef4444";
          ctx.fillRect(en.r * 0.35, -5, 4, 3); ctx.fillRect(en.r * 0.35, 2, 4, 3);
        }
      }

    } else { drawFactionEnemyModel(ctx, en); }
    ctx.restore();

    const bw = en.r * 2.2;
    ctx.fillStyle = "#000";
    ctx.fillRect(-bw / 2, -en.r - 12, bw, 5);
    ctx.fillStyle = en.type === "boss" ? "#f59e0b" : "#ef4444";
    ctx.fillRect(-bw / 2, -en.r - 12, bw * Math.max(0, en.hp / en.maxHp), 5);
    ctx.restore();
  }; state.enemies.forEach(en => window._drawOneGameEnemy(en));

  // Render Dio Brando Allied Zombie / Dark Knight Minions
   // Render Dio Brando Allied Zombie / Dark Knight Minions + Lifespan/HP Bar
  if (state.allies && state.allies.length > 0) {
    state.allies.forEach(al => { ctx.save(); ctx.translate(al.x, al.y); ctx.rotate(al.angle || 0); const gt = al.ghoulType || 0; const armReach = al.attackCd > 0.55 ? 16 : 9; if (al.isBruford) { let bSwing = null, bThrust = 0; if (al.swingTimer > 0) { const st = al.swingStep || 1; const dur = st === 3 ? 0.42 : 0.28; const pr = Math.max(0, Math.min(1, 1 - al.swingTimer / dur)); if (st === 1) { bSwing = pr < 0.32 ? (pr / 0.32) * -1.15 : (-1.15 + ((pr - 0.32) / 0.96) * 2.45); } else if (st === 2) { bSwing = pr < 0.30 ? (1.30 + (pr / 0.30) * 0.55) : (1.85 - ((pr - 0.30) / 0.70) * 3.15); } else { bSwing = -0.22; bThrust = pr < 0.28 ? -(pr / 0.28) * 8 : (-8 + Math.sin(Math.min(1, (pr - 0.28) / 0.72) * Math.PI) * 32); } } drawBrufordAllyModel(ctx, armReach + bThrust, !!al.chargeTask, bSwing); } else if (al._isTarkus && typeof drawTarkusUpdatedModel === "function") { drawTarkusUpdatedModel(ctx, al); } else if (al.isKnight) { drawFortifiedZombieKnightModel(ctx, armReach); } else if (true) { drawDetailedDioZombieAlly(ctx, gt, armReach); } else if (gt === 0) { ctx.fillStyle = "#96a30d"; ctx.strokeStyle = "#396314"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(-2, -17, 10 + armReach, 6, 3); ctx.roundRect(-2, 11, 8 + armReach * 0.7, 6, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#57534e"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-10, -15, 20, 30, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#84cc16"; ctx.beginPath(); ctx.arc(3, 0, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#3f9612"; ctx.beginPath(); ctx.arc(1, 0, 9.5, 1.5, 4.78); ctx.fill(); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(9, -3, 1.8, 0, Math.PI * 2); ctx.arc(9, 3, 1.8, 0, Math.PI * 2); ctx.fill(); } else if (gt === 1) { ctx.fillStyle = "#96748b"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(-2, -18, 9 + armReach * 0.8, 6.5, 3); ctx.roundRect(-2, 11.5, 11 + armReach, 6.5, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#581c87"; ctx.strokeStyle = "#3b0796"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-11, -16, 21, 32, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(10, -3); ctx.lineTo(4, 0); ctx.lineTo(10, 3); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.arc(3.5, 0, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(1.5, 0, 9.5, 1.45, 4.83); ctx.fill(); ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(9.5, -3.2, 1.8, 0, Math.PI * 2); ctx.arc(9.5, 3.2, 1.8, 0, Math.PI * 2); ctx.fill(); } else { ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#475596"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(-1, -16, 11 + armReach, 5.5, 3); ctx.roundRect(-1, 10.5, 11 + armReach, 5.5, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#334155"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-10, -14, 19, 28, 7); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.moveTo(-6, -13); ctx.lineTo(5, 13); ctx.moveTo(5, -13); ctx.lineTo(-6, 13); ctx.stroke(); ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(3.5, 0, 9.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#e879f9"; ctx.beginPath(); ctx.arc(9, -3, 1.9, 0, Math.PI * 2); ctx.arc(9, 3, 1.9, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); return;
      ctx.save();
      ctx.translate(al.x, al.y);
      ctx.save();
      ctx.rotate(al.angle || 0);
      ctx.fillStyle = al.isKnight ? "#1e3a8a" : "#4d7c0f";
      ctx.beginPath(); ctx.roundRect(-al.r * 0.7, -al.r, al.r * 1.4, al.r * 2, 6); ctx.fill();
      ctx.strokeStyle = "#dc2966"; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(2, 0, al.r * 0.55, 0, Math.PI * 2); ctx.fillStyle = "#1e293b"; ctx.fill();
      ctx.restore();

      // Clear Allied Zombie Lifespan/Health Bar
      const bw = Math.max(28, al.r * 2.2), hpR = al.maxHp > 0 ? Math.max(0, Math.min(1, al.hp / al.maxHp)) : 1, lfR = al.maxLife > 0 ? Math.max(0, Math.min(1, al.life / al.maxLife)) : 1, ratio = Math.min(hpR, lfR); ctx.fillStyle = "rgba(9,13,22,0.88)"; ctx.fillRect(-bw / 2 - 1, -al.r - 13, bw + 2, 6); ctx.fillStyle = ratio > 0.5 ? (al.isKnight ? "#38bdf8" : "#4ade80") : (ratio > 0.25 ? "#facc15" : "#ef4444"); ctx.fillRect(-bw / 2, -al.r - 12, bw * ratio, 4);
      ctx.restore();
    });
  }


  if (state.wallObj && state.wallObj.life > 0) {
    const ws = state.wallObj.scale || 1;
    ctx.save();
    ctx.translate(state.wallObj.x, state.wallObj.y);
    ctx.rotate(state.wallObj.angle);
    ctx.shadowColor = "#f472b6";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#96748b";
    ctx.beginPath();
    ctx.roundRect(-10, -44 * ws, 20, 88 * ws, 6);
    ctx.fill();
    ctx.strokeStyle = "#f472b6";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  if (state.player && state.player.dioRipper396) { const pl = state.player; const dr = pl.dioRipper396; const bAng = dr.curAngle; const uMult = dr.uMult || 1; const pulseW = Math.sin(performance.now() * 0.055) * 6; const sx = pl.x + Math.cos(bAng) * 24, sy = pl.y + Math.sin(bAng) * 24; const ex = pl.x + Math.cos(bAng) * 880, ey = pl.y + Math.sin(bAng) * 880; ctx.save(); ctx.lineCap = "round"; ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 32; ctx.strokeStyle = "rgba(185, 28, 28, 0.42)"; ctx.lineWidth = (96 + pulseW) * uMult; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.strokeStyle = "rgba(244, 96, 94, 0.85)"; ctx.lineWidth = (38 + pulseW * 0.7) * uMult; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = (16 + pulseW * 0.4) * uMult; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.fillStyle = "#fecdd3"; ctx.beginPath(); ctx.arc(sx, sy, (22 + pulseW * 0.5) * uMult, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(sx, sy, 9 * uMult, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  if (state.player && state.player.apexBeamTimer > 0) { const pl = state.player; const bAng = pl.apexBeamAngle; const uMult = state.stats.ultRadiusMult || 1; const pulseW = Math.sin(performance.now() * 0.05) * 6; const startX = pl.x + Math.cos(bAng) * 34, startY = pl.y + Math.sin(bAng) * 34; const endX = pl.x + Math.cos(bAng) * 920, endY = pl.y + Math.sin(bAng) * 920; ctx.save(); ctx.lineCap = "round"; ctx.shadowColor = "#f59e0b"; ctx.shadowBlur = 32; ctx.strokeStyle = "rgba(239, 96, 96, 0.38)"; ctx.lineWidth = (96 + pulseW) * uMult; ctx.beginPath(); ctx.moveTo(startX, startY); ctx.lineTo(endX, endY); ctx.stroke(); ctx.strokeStyle = "rgba(250, 204, 21, 0.82)"; ctx.lineWidth = (38 + pulseW * 0.7) * uMult; ctx.beginPath(); ctx.moveTo(startX, startY); ctx.lineTo(endX, endY); ctx.stroke(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = (16 + pulseW * 0.4) * uMult; ctx.beginPath(); ctx.moveTo(startX, startY); ctx.lineTo(endX, endY); ctx.stroke(); ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(startX, startY, (24 + pulseW * 0.5) * uMult, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(startX, startY, 10 * uMult, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  state.projectiles.forEach(pr => {
     if (pr.spawnToxicPool && pr.life <= 0.03) { pr.spawnToxicPool = false; state.effects.push({ type: "toxic_pool", x: pr.x, y: pr.y, r: 96, dmg: Math.round(pr.dmg * 0.45), tick: 0, life: 3.5, maxLife: 3.5 }); }
    ctx.save();
    ctx.translate(pr.x, pr.y);
    ctx.rotate(Math.atan2(pr.vy, pr.vx));
    if (pr.shape === "kira_stray_bubble") { const bg = ctx.createRadialGradient(-4, -4, 2, 0, 0, pr.r || 16); bg.addColorStop(0, "rgba(236,253,245,0.88)"); bg.addColorStop(0.55, "rgba(110,231,183,0.42)"); bg.addColorStop(0.88, "rgba(16,185,129,0.72)"); bg.addColorStop(1, "rgba(244,114,182,0.55)"); ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, 0, pr.r || 16, 0, 6.283); ctx.fill(); ctx.strokeStyle = "rgba(236,253,245,0.9)"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.beginPath(); ctx.ellipse(-5, -5, 4, 2.2, -0.6, 0, 6.283); ctx.fill(); } else if (pr.shape === "rohan_gpen_nib") { ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-10, -4); ctx.lineTo(12, 0); ctx.lineTo(-10, 4); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(2, 0, 1.8, 0, 6.283); ctx.fill(); } else if (pr.shape === "rohan_manga_page") { ctx.rotate(performance.now() * 0.018); ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4; ctx.fillRect(-8, -11, 16, 22); ctx.strokeRect(-8, -11, 16, 22); ctx.fillStyle = "#334155"; ctx.fillRect(-5, -7, 10, 5); ctx.fillRect(-5, 1, 10, 6); } else if (pr.shape === "rhcp_lightning_bolt") {
          const ltG = ctx.createLinearGradient(-26, 0, 14, 0);
          ltG.addColorStop(0, "rgba(250,204,21,0)"); ltG.addColorStop(0.6, "rgba(250,204,21,0.85)"); ltG.addColorStop(1, "#ffffff");
          ctx.strokeStyle = ltG; ctx.lineWidth = 4.2; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-14, -5); ctx.lineTo(-4, 5); ctx.lineTo(6, -4); ctx.lineTo(15, 0); ctx.stroke();
          ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(13, 0, 3.5, 0, 6.283); ctx.fill();
        } else if (pr.shape === "port_chain_ball") {
          const spA = performance.now() * 0.022;
          ctx.strokeStyle = "#334155"; ctx.lineWidth = 4.2; ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(0, 0); ctx.stroke();
          ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.2; ctx.setLineDash(new Array(4.5, 2.5)); ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(0, 0); ctx.stroke(); ctx.setLineDash(new Array());
          ctx.rotate(spA);
          ctx.fillStyle = "#475596"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
          for (let sp = 0; sp < 8; sp++) {
            const sa = (sp / 8) * 6.283;
            ctx.beginPath(); ctx.moveTo(Math.cos(sa - 0.25)*8, Math.sin(sa - 0.25)*8); ctx.lineTo(Math.cos(sa)*14.5, Math.sin(sa)*14.5); ctx.lineTo(Math.cos(sa + 0.25)*8, Math.sin(sa + 0.25)*8); ctx.closePath(); ctx.fill(); ctx.stroke();
          }
          const bg = ctx.createRadialGradient(-3, -3, 1.5, 0, 0, 9.5); bg.addColorStop(0, "#cbd5e1"); bg.addColorStop(0.55, "#475596"); bg.addColorStop(1, "#0f172a");
          ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, 0, 9.5, 0, 6.283); ctx.fill(); ctx.stroke();
        } else if (pr.shape === "bc_tracer_bullet") {
          const trG = ctx.createLinearGradient(-38, 0, 12, 0);
          trG.addColorStop(0, "rgba(250,204,21,0)"); trG.addColorStop(0.55, "rgba(250,204,21,0.48)"); trG.addColorStop(1, "rgba(254,249,195,0.95)");
          ctx.fillStyle = trG; ctx.beginPath(); ctx.moveTo(-38, -2.6); ctx.lineTo(6, -1.6); ctx.lineTo(6, 1.6); ctx.lineTo(-38, 2.6); ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.roundRect(-9, -2.6, 11, 5.2, 1.2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#713f12"; ctx.fillRect(-7.5, -2.6, 1.8, 5.2);
          const tipG = ctx.createLinearGradient(2, -2.6, 13, 2.6);
          tipG.addColorStop(0, "#ea580c"); tipG.addColorStop(0.5, "#fb923c"); tipG.addColorStop(1, "#ffffff");
          ctx.fillStyle = tipG; ctx.beginPath(); ctx.moveTo(2, -2.6); ctx.quadraticCurveTo(9, -2.2, 13.5, 0); ctx.quadraticCurveTo(9, 2.2, 2, 2.6); ctx.closePath(); ctx.fill();
        } else if (pr.shape === "bc_hellfire_missile") {
          const flk = 14 + Math.sin(performance.now() * 0.08) * 5;
          const exG = ctx.createLinearGradient(-14 - flk, 0, -10, 0);
          exG.addColorStop(0, "rgba(249,115,22,0)"); exG.addColorStop(0.5, "rgba(249,115,22,0.75)"); exG.addColorStop(1, "#fef08a");
          ctx.fillStyle = exG; ctx.beginPath(); ctx.moveTo(-10, -3.5); ctx.lineTo(-14 - flk, 0); ctx.lineTo(-10, 3.5); ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(-11, -3.5); ctx.lineTo(-15, -8); ctx.lineTo(-7, -3.5); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-11, 3.5); ctx.lineTo(-15, 8); ctx.lineTo(-7, 3.5); ctx.closePath(); ctx.fill(); ctx.stroke();
          const msG = ctx.createLinearGradient(-12, -4, 14, 4);
          msG.addColorStop(0, "#396314"); msG.addColorStop(0.5, "#96a30d"); msG.addColorStop(1, "#1a2e05");
          ctx.fillStyle = msG; ctx.beginPath(); ctx.roundRect(-12, -3.6, 21, 7.2, 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#facc15"; ctx.fillRect(4, -3.6, 2.8, 7.2);
          ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(9, -3.6); ctx.quadraticCurveTo(15, -2.5, 18, 0); ctx.quadraticCurveTo(15, 2.5, 9, 3.6); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (pr.shape === "bc_tank_shell") {
          const shT = ctx.createLinearGradient(-34, 0, 10, 0);
          shT.addColorStop(0, "rgba(249,115,22,0)"); shT.addColorStop(0.6, "rgba(251,146,96,0.55)"); shT.addColorStop(1, "rgba(254,240,138,0.92)");
          ctx.fillStyle = shT; ctx.beginPath(); ctx.moveTo(-34, -5.5); ctx.lineTo(4, -4); ctx.lineTo(4, 4); ctx.lineTo(-34, 5.5); ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#475596"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.roundRect(-11, -4.6, 16, 9.2, 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#facc15"; ctx.fillRect(1, -4.6, 3.5, 9.2);
          ctx.fillStyle = "#dc2966"; ctx.beginPath(); ctx.moveTo(5, -4.6); ctx.quadraticCurveTo(13, -3.2, 17, 0); ctx.quadraticCurveTo(13, 3.2, 5, 4.6); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (pr.shape === "angelo_hydro_lance") { const r = pr.r || 9; const wg = ctx.createLinearGradient(-r * 3.8, 0, r * 2.2, 0); wg.addColorStop(0, "rgba(2,132,199,0)"); wg.addColorStop(0.5, "rgba(56,189,248,0.75)"); wg.addColorStop(1, "#ffffff"); ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(r * 2.4, 0); ctx.lineTo(-r * 0.4, -r * 0.95); ctx.lineTo(-r * 3.8, 0); ctx.lineTo(-r * 0.4, r * 0.95); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-r * 2.6, 0); ctx.lineTo(r * 2.2, 0); ctx.stroke(); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(r * 1.1, 0, r * 0.34, 0, Math.PI * 2); ctx.fill(); } else if (pr.shape === "black_feather") { drawRealisticFeatherProjectile(ctx, true); } else if (pr.shape === "pluck_hamon_sword") { ctx.save(); ctx.scale(1.85, 1.85); ctx.shadowColor = "#f59e0b"; ctx.shadowBlur = 22; ctx.fillStyle = "#78350f"; ctx.fillRect(-16, -2.2, 8, 4.4); ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.0; ctx.fillRect(-8, -7.5, 5, 15); ctx.strokeRect(-8, -7.5, 5, 15); const bGrad = ctx.createLinearGradient(-3, 0, 44, 0); bGrad.addColorStop(0, "#facc15"); bGrad.addColorStop(0.55, "#fef08a"); bGrad.addColorStop(1, "#ffffff"); ctx.fillStyle = bGrad; ctx.beginPath(); ctx.moveTo(-3, -3.2); ctx.lineTo(36, -3.2); ctx.lineTo(44, 0); ctx.lineTo(36, 3.2); ctx.lineTo(-3, 3.2); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 1.3; ctx.stroke(); const hs = Math.sin(performance.now() * 0.05) * 3.5; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-6, -8); ctx.lineTo(14, -10 - hs); ctx.lineTo(34, -5 + hs); ctx.moveTo(-6, 8); ctx.lineTo(14, 10 + hs); ctx.lineTo(34, 5 - hs); ctx.stroke(); ctx.restore(); } else if (pr.shape === "barnacle") { ctx.restore(); drawBarnacleProjectile(ctx, pr); ctx.save(); } else if (pr.shape === "bio_piranha") { const chomp = Math.abs(Math.sin(performance.now() * 0.035)) * 0.55; const wag = Math.sin(performance.now() * 0.04) * 4; ctx.shadowColor = pr.noHamon ? "#38bdf8" : "#facc15"; ctx.shadowBlur = pr.noHamon ? 6 : 16; ctx.fillStyle = "#0396a1"; ctx.strokeStyle = pr.noHamon ? "#e2e8f0" : "#fef08a"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-23, -8 + wag); ctx.lineTo(-18, wag * 0.5); ctx.lineTo(-23, 8 + wag); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-1, -8); ctx.lineTo(-7, -14); ctx.lineTo(3, -8); ctx.moveTo(-1, 8); ctx.lineTo(-7, 14); ctx.lineTo(3, 8); ctx.fill(); ctx.fillStyle = "#0284c7"; ctx.beginPath(); ctx.ellipse(-1, 0, 14, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#dc2966"; ctx.beginPath(); ctx.ellipse(2, 0, 8, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(14, -2.5); ctx.lineTo(6, -7.5 - chomp * 4); ctx.lineTo(8, -1); ctx.moveTo(14, 2.5); ctx.lineTo(6, 7.5 + chomp * 4); ctx.lineTo(8, 1); ctx.fill(); ctx.fillStyle = pr.noHamon ? "#f8fafc" : "#fef08a"; ctx.beginPath(); ctx.arc(7, -4, 2, 0, Math.PI * 2); ctx.arc(7, 4, 2, 0, Math.PI * 2); ctx.fill(); if (!pr.noHamon) { ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.3; const hs = Math.sin(performance.now() * 0.05) * 3.5; ctx.beginPath(); ctx.moveTo(12, -8); ctx.lineTo(0, -12 - hs); ctx.lineTo(-12, -9 + hs); ctx.moveTo(12, 8); ctx.lineTo(0, 12 + hs); ctx.lineTo(-12, 9 - hs); ctx.stroke(); } } else if (pr.shape === "bio_rat") { const tailWag = Math.sin(performance.now() * 0.038) * 6.5; ctx.shadowColor = pr.noHamon ? "#94a3b8" : "#facc15"; ctx.shadowBlur = pr.noHamon ? 6 : 16; ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-21, tailWag, -29, -tailWag * 0.85); ctx.stroke(); ctx.fillStyle = "#475596"; ctx.strokeStyle = pr.noHamon ? "#e2e8f0" : "#fef08a"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(-2, 0, 12, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.ellipse(-3, 0, 7, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#96748b"; ctx.beginPath(); ctx.moveTo(7, -5); ctx.lineTo(17, 0); ctx.lineTo(7, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(5, -7, 3.8, 0, Math.PI * 2); ctx.arc(5, 7, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fb7185"; ctx.beginPath(); ctx.arc(17.5, 0, 2.2, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.0; ctx.beginPath(); ctx.moveTo(14, -2); ctx.lineTo(18, -7); ctx.moveTo(14, 2); ctx.lineTo(18, 7); ctx.stroke(); ctx.fillStyle = pr.noHamon ? "#f8fafc" : "#fef08a"; ctx.beginPath(); ctx.arc(10, -2.8, 1.8, 0, Math.PI * 2); ctx.arc(10, 2.8, 1.8, 0, Math.PI * 2); ctx.fill(); if (!pr.noHamon) { ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.4; const hs = Math.sin(performance.now() * 0.05) * 4; ctx.beginPath(); ctx.moveTo(15, -6); ctx.lineTo(3, -11 - hs); ctx.lineTo(-10, -8 + hs); ctx.moveTo(15, 6); ctx.lineTo(3, 11 + hs); ctx.lineTo(-10, 8 - hs); ctx.stroke(); } } else if (pr.shape === "razor_feather") { ctx.shadowColor = "#facc15"; ctx.shadowBlur = 12; ctx.fillStyle = "#fef9c3"; ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-10, -4.5); ctx.lineTo(-6, 0); ctx.lineTo(-10, 4.5); ctx.closePath(); ctx.fill(); ctx.stroke(); } else if (pr.shape === "sandstorm_swirl") { ctx.rotate(performance.now() * 0.045 * (pr.spinDir || 1)); ctx.shadowColor = "#10b981"; ctx.shadowBlur = 26; ctx.fillStyle = "rgba(16, 185, 129, 0.24)"; ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.fill(); for (let k = 0; k < 5; k++) { const rad = 40 - k * 6.2; ctx.strokeStyle = k % 2 === 0 ? "#34d399" : "#ecfdf5"; ctx.lineWidth = 8.5 - k * 1.1; ctx.beginPath(); ctx.arc(0, 0, rad, k * 1.1, k * 1.1 + Math.PI * 1.6); ctx.stroke(); } ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(22, -8, 4, 0, Math.PI * 2); ctx.arc(-18, 14, 3.5, 0, Math.PI * 2); ctx.fill(); } else if (pr.shape === "wind_crescent") { ctx.shadowColor = "#4ade80"; ctx.shadowBlur = 20; ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(-18, 0, 58, -1.15, 1.15); ctx.stroke(); ctx.strokeStyle = "#f0fdf4"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(-14, 0, 58, -1.05, 1.05); ctx.stroke(); } else if (pr.shape === "boiling_glob") { ctx.shadowColor = "#f97316"; ctx.shadowBlur = 14; ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(-2, -2, 4, 0, Math.PI * 2); ctx.fill(); } else if (pr.shape === "vein_needle_proj") { ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 12; ctx.strokeStyle = "#dc2966"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.stroke(); ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(12, 0); ctx.stroke(); } else if (pr.shape === "bone_bullet") {
      // Spinning Curved Ivory Rib-Bone Projectile
      ctx.rotate(performance.now() * 0.025);
      ctx.shadowColor = "#f8fafc";
      ctx.shadowBlur = 10;
      ctx.strokeStyle = "#475596";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 6, 13, -2.35, -0.78);
      ctx.stroke();
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(0, 6, 13, -2.35, -0.78);
      ctx.stroke();
      // Rounded rib-joint cartilage knobs on both ends
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.arc(-9.2, -3.2, 3.2, 0, Math.PI * 2);
      ctx.arc(9.2, -3.2, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (pr.shape === "alchemy_vial") { ctx.rotate(performance.now() * 0.024); ctx.shadowColor = "#84cc16"; ctx.shadowBlur = 14; ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.arc(0, 2, 8.5, 0, 6.283); ctx.fill(); ctx.fillStyle = "#84cc16"; ctx.beginPath(); ctx.arc(0, 2.5, 6.8, 0, 6.283); ctx.fill(); ctx.fillStyle = "#e2e8f0"; ctx.fillRect(-2.5, -9, 5, 5); ctx.fillStyle = "#7e22ce"; ctx.fillRect(-3.2, -12, 6.4, 3.5); ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(0, 2, 8.5, 0, 6.283); ctx.stroke(); } else if (pr.shape === "icicle") { ctx.rotate(Math.atan2(pr.vy, pr.vx)); ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 10; const ig = ctx.createLinearGradient(-16, 0, 18, 0); ig.addColorStop(0, "#0284c7"); ig.addColorStop(0.55, "#7dd3fc"); ig.addColorStop(1, "#f8fafc"); ctx.fillStyle = ig; ctx.strokeStyle = "#0c4a6e"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-16, -4.5); ctx.lineTo(18, 0); ctx.lineTo(-16, 4.5); ctx.lineTo(-11, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); } else if (pr.shape === "harpoon_bolt") { ctx.save(); ctx.translate(pr.x, pr.y); ctx.rotate(Math.atan2(pr.vy, pr.vx)); ctx.fillStyle = "#78350f"; ctx.fillRect(-16, -2, 22, 4); ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(6, -5); ctx.lineTo(18, 0); ctx.lineTo(6, 5); ctx.lineTo(9, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } else if (pr.shape === "crossbow_bolt") { ctx.rotate(Math.atan2(pr.vy, pr.vx)); ctx.fillStyle = "#78350f"; ctx.fillRect(-14, -1.6, 22, 3.2); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(-15, -4.5); ctx.lineTo(-9, -1.6); ctx.lineTo(-9, 1.6); ctx.lineTo(-15, 4.5); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(8, -4.2); ctx.lineTo(18, 0); ctx.lineTo(8, 4.2); ctx.closePath(); ctx.fill(); } else if (pr.shape === "flintlock_pellet") { ctx.rotate(Math.atan2(pr.vy, pr.vx)); ctx.fillStyle = "rgba(251,146,96,0.45)"; ctx.fillRect(-16, -2, 16, 4); ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(0, 0, 4.2, 0, 6.283); ctx.fill(); ctx.stroke(); } else if (pr.shape === "iron_chain") {
      // Draw continuous iron chain tether stretching back to Tarkus!
      if (pr.owner && pr.owner.hp > 0) {
        ctx.save();
        ctx.rotate(-Math.atan2(pr.vy, pr.vx));
        ctx.translate(-pr.x, -pr.y);
        const dx = pr.x - pr.owner.x, dy = pr.y - pr.owner.y;
        const dist = Math.hypot(dx, dy) || 1;
        const cAng = Math.atan2(dy, dx);
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
        for (let step = 22; step < dist - 12; step += 13) {
          const lx = pr.owner.x + Math.cos(cAng) * step;
          const ly = pr.owner.y + Math.sin(cAng) * step;
          ctx.beginPath(); ctx.ellipse(lx, ly, 6.5, 3.5, cAng, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
      }
      // Heavy Spiked Iron Flail Ball (Spins in flight + boomerangs back to Tarkus!)
      ctx.rotate(performance.now() * 0.02);
      ctx.shadowColor = "#94a3b8"; ctx.shadowBlur = 14;
      const fg = ctx.createRadialGradient(-3, -3, 2, 0, 0, 12);
      fg.addColorStop(0, "#cbd5e1"); fg.addColorStop(0.5, "#475596"); fg.addColorStop(1, "#0f172a");
      ctx.fillStyle = fg;
      ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = "#e2e8f0";
      for (let sp = 0; sp < 8; sp++) {
        const sa = (sp / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(sa) * 18, Math.sin(sa) * 18);
        ctx.lineTo(Math.cos(sa - 0.22) * 11, Math.sin(sa - 0.22) * 11);
        ctx.lineTo(Math.cos(sa + 0.22) * 11, Math.sin(sa + 0.22) * 11);
        ctx.closePath(); ctx.fill();
      }
    } else if (pr.shape === "giant_icicle") {
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 18;
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.moveTo(36, 0); ctx.lineTo(-22, -14); ctx.lineTo(-14, 0); ctx.lineTo(-22, 14); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#e0f2fe";
      ctx.beginPath();
      ctx.moveTo(30, 0); ctx.lineTo(-14, -7); ctx.lineTo(-10, 0); ctx.lineTo(-14, 7); ctx.closePath();
      ctx.fill();
    } else if (pr.shape === "barnacle") { drawBarnacleProjectile(ctx, pr); } else if ((pr.shape === "santana_rib" || pr.shape === "santana_bone") && typeof drawSantanaBoneProjectile === "function") { drawSantanaBoneProjectile(ctx, pr); } else if (pr.shape === "vein_needle" && typeof drawEsidisiVeinProjectile === "function") { drawEsidisiVeinProjectile(ctx, pr); } else if (pr.shape === "knife") {
      const isCrimson = pr.color === "#f43f5e";
      const isGold = pr.color === "#facc15";
      ctx.shadowColor = isCrimson ? "#f43f5e" : isGold ? "#facc15" : "#e2e8f0";
      ctx.shadowBlur = 10;

      // Motion streak behind throwing knife
      ctx.fillStyle = isCrimson ? "rgba(244, 96, 94, 0.28)" : isGold ? "rgba(250, 204, 21, 0.32)" : "rgba(226, 232, 240, 0.25)";
      ctx.beginPath();
      ctx.moveTo(-14, -2.5); ctx.lineTo(-34, 0); ctx.lineTo(-14, 2.5); ctx.closePath();
      ctx.fill();

      // Upper beveled blade edge
      ctx.fillStyle = isCrimson ? "#fda4af" : "#f8fafc";
      ctx.beginPath();
      ctx.moveTo(19, 0); ctx.lineTo(-3, -4.2); ctx.lineTo(-3, 0); ctx.closePath();
      ctx.fill();

      // Lower shaded blade bevel
      ctx.fillStyle = isCrimson ? "#e11d48" : "#94a3b8";
      ctx.beginPath();
      ctx.moveTo(19, 0); ctx.lineTo(-3, 4.2); ctx.lineTo(-3, 0); ctx.closePath();
      ctx.fill();

      // Crossguard & dark wrapped grip
      ctx.fillStyle = isGold ? "#ca8a04" : "#334155";
      ctx.fillRect(-5, -5.5, 2.5, 11);
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(-13, -2.2, 8, 4.4);

      // Throwing-knife ring pommel
      ctx.strokeStyle = isGold ? "#facc15" : "#cbd5e1";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(-15, 0, 2.4, 0, Math.PI * 2);
      ctx.stroke();
            } else if (pr.shape === "clacker") {
      // Single Unified Pair of Clackers Connected by a Long String + Center Purple Star
      const spin = performance.now() * 0.024;
      ctx.rotate(spin);
      ctx.shadowColor = "#c026d3";
      ctx.shadowBlur = 16;

      // Continuous taut string connecting the two clacker balls through the center star
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-19, 8);
      ctx.lineTo(0, -5);
      ctx.lineTo(19, 8);
      ctx.stroke();

      // The two connected clacker balls at opposite ends of the string
      [[-19, 8], [19, 8]].forEach(([bx, by]) => {
        const bg = ctx.createRadialGradient(bx - 3, by - 3, 2, bx, by, 9.5);
        bg.addColorStop(0, "#f5d0fe");
        bg.addColorStop(0.45, "#a21caf");
        bg.addColorStop(1, "#4a044e");
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(bx, by, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#f0abfc";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });

      // Purple 5-point star emblem centered on the string between both clackers
      ctx.save();
      ctx.translate(0, -5);
      ctx.fillStyle = "#9333ea";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let pt = 0; pt < 10; pt++) {
        const rad = pt % 2 === 0 ? 7.5 : 3.2;
        const sa = (pt / 10) * Math.PI * 2 - Math.PI / 2;
        const sx = Math.cos(sa) * rad, sy = Math.sin(sa) * rad;
        if (pt === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, pr.r, 0, Math.PI * 2);
      ctx.fillStyle = pr.color;
      ctx.fill();
    }
    ctx.restore();
  });


  const windupRatio = p.windupTask ? (p.windupTask.timer / p.windupTask.maxTimer) : 0;
  if (typeof drawJosukeTowerBase === "function") drawJosukeTowerBase(ctx); const _j4Tw = (selectedChar.id === "josuke" && typeof getJosukeTowerOffset === "function") ? getJosukeTowerOffset() : null; drawChibiFighter(ctx, selectedChar.id, p.x, p.y + (_j4Tw ? _j4Tw.liftY : 0), p.angle, p.standExtend, p.blocking, windupRatio, p.barrageTimer > 0);

  ctx.font = "900 15px Segoe UI, sans-serif";
  ctx.textAlign = "center";
  if(typeof window.drawTopRequiemHalo==="function") window.drawTopRequiemHalo(ctx, state.player); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = "900 16px sans-serif"; ctx.textAlign = "center"; state.floaters.forEach(fl => {
    ctx.globalAlpha = Math.max(0, fl.life);
    ctx.fillStyle = fl.color;
    ctx.fillText(fl.text, fl.x, fl.y);
  });
  ctx.globalAlpha = 1;
  if (state.shopTransitionTimer && state.shopTransitionTimer > 0) {
    ctx.save();
    ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
    ctx.fillRect(0, canvas.height * 0.5 - 52, canvas.width, 104);
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3;
    ctx.strokeRect(-4, canvas.height * 0.5 - 52, canvas.width + 8, 104);
    ctx.font = "900 38px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#facc15";
    ctx.fillText("WAVE " + state.wave + " CLEARED!", canvas.width * 0.5, canvas.height * 0.5 + 4);
    ctx.font = "700 15px Segoe UI, sans-serif";
    ctx.fillStyle = "#e2e8f0";
    ctx.fillText("OPENING SPEEDWAGON SHOP...", canvas.width * 0.5, canvas.height * 0.5 + 30);
    ctx.restore();
  }

  ctx.restore();
}

window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
window.addEventListener("mousedown", e => {
  if (e.button === 0 && state.mode === "playing") performPrimaryAttack();
});
window.addEventListener("keydown", e => {
  keys[e.code] = true;
  if (e.code === "Escape" && (state.mode === "playing" || state.mode === "paused")) { togglePause(); return; }
  if (state.mode !== "playing") return;
  const p = state.player;
  if (e.repeat) return;
  if (e.code === "Space" && p.dashCd <= 0 && p.stam >= 18) { if (p.barrageTimer > 0) { p.barrageTimer = 0; p.standExtend = 0; } p.stam -= 18; p.dashTimer = 0.18; p.dashCd = (0.85 * ((state.stats && state.stats.dashCdMult) || 1)) / (1 + Math.max(0, ((state.stats && state.stats.speedMult ? state.stats.speedMult : 1) - 1) * 0.5)); p.invuln = Math.max(p.invuln || 0, 0.33); HFTFAudio.playSFX("dash"); triggerDirectionalDash(p); if(typeof onPolnareffDash === "function") onPolnareffDash(p.x, p.y, p.angle); }
  if (e.code === "KeyF" && p.stam > 5) { if (!p.blocking) p.blockStartTime = performance.now(); p.blocking = true; }
  if (e.repeat && (e.code === "KeyZ" || e.code === "KeyX" || e.code === "KeyC" || e.code === "KeyV" || e.code === "KeyR")) return; if (e.code === "KeyZ") useSkill("Z");
  if (e.code === "KeyX") useSkill("X");
  if (e.code === "KeyC") useSkill("C");
  if (e.code === "KeyV") useSkill("V");
  if (e.code === "KeyR") useSkill("R");
});
window.addEventListener("keyup", e => {
  keys[e.code] = false;
  if (e.code === "KeyF" && state.player) state.player.blocking = false;
  if (e.code === "KeyZ" && state.player && state.player.barrageTimer > 0) { state.player.barrageTimer = 0; state.player.standExtend = 0; state.player.wasBarraging = false; state.player._suppressBarrageKb = 0.35; }
});

buildUI();
document.title = "Stand Proud, JoJo"; (function showInitialTitleScreen() {  const ov = document.createElement("div"); ov.id = "screen-title"; ov.style.cssText = "position:fixed;inset:0;z-index:10050;background:radial-gradient(circle at 50% 42%, #2e1096 0%, #0f172a 96%, #020967 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-family:sans-serif;padding:24px;user-select:none;"; ov.innerHTML = `<div style="letter-spacing:6px;font-size:13px;font-weight:800;color:#38bdf8;text-transform:uppercase;margin-bottom:10px;text-shadow:0 0 12px rgba(56,189,248,0.6);">JOJO'S BIZARRE ADVENTURE • TOP-DOWN ARENA RPG</div><h1 style="margin:0;font-size:clamp(38px,6.5vw,74px);font-weight:900;letter-spacing:3px;text-transform:uppercase;background:linear-gradient(180deg,#fef08a 0%,#f59e0b 55%,#ea580c 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 6px 22px rgba(245,158,11,0.45));">STAND PROUD, JOJO</h1><div style="width:min(420px,75vw);height:3px;background:linear-gradient(90deg,transparent,#facc15,#a855f7,transparent);margin:18px 0 26px;"></div><button id="spv-start-btn" style="padding:14px 42px;font-size:18px;font-weight:900;letter-spacing:3px;color:#090d16;background:linear-gradient(135deg,#fde047,#f59e0b);border:2px solid #fef08a;border-radius:10px;cursor:pointer;box-shadow:0 0 28px rgba(250,204,21,0.55);transition:transform 0.14s;">PRESS START</button><div style="margin-top:14px;font-size:12px;color:#94a3b8;letter-spacing:1.5px;">CLICK OR PRESS ENTER TO ENTER THE ARENA</div>`; document.body.appendChild(ov); const dismiss = () => { if (!ov.parentNode) return; sessionStorage.setItem("spv_title_seen", "1"); ov.style.transition = "opacity 0.28s ease"; ov.style.opacity = "0"; if (typeof HFTFAudio !== "undefined" && HFTFAudio.playSFX) HFTFAudio.playSFX("buy"); setTimeout(() => ov.remove(), 290); window.removeEventListener("keydown", onKey); }; const onKey = e => { if (e.code === "Enter" || e.code === "Space") { e.preventDefault(); dismiss(); } }; document.getElementById("spv-start-btn").addEventListener("click", dismiss); window.addEventListener("keydown", onKey); })();
renderMenuSelectors();

let lastTime = performance.now();
const _origDraw = typeof draw === 'function' ? draw : null; if (_origDraw) { draw = function() { _origDraw.apply(this, arguments); if (typeof drawVehicleDirectionArrows === 'function') drawVehicleDirectionArrows(ctx);
  if (typeof drawAbilityMaxRangeRings === 'function') drawAbilityMaxRangeRings(ctx); if (typeof drawAbilityMaxRangeRings === 'function') drawAbilityMaxRangeRings(ctx);
  if (typeof drawCustomCrosshair === 'function') drawCustomCrosshair(ctx); }; }
function loop(now) {
  if (document.hidden) { lastTime = now; requestAnimationFrame(loop); return; }
  const rawDt = Math.max(0.0001, (now - lastTime) / 1000);
  const dt = Math.min(0.033, rawDt);
  lastTime = now;
  const t0 = performance.now();
  if (typeof state !== "undefined" && state.mode === "paused") {
    if (!window._pSkip || (++window._pSkip % 4 === 0)) { window._pSkip = 1; draw(); }
  } else {
    update(dt);
    draw(); if (typeof drawRingoCutscene === "function") drawRingoCutscene(ctx);
  }
  const cpuMs = performance.now() - t0;
  if (!window._fpsKeyBound) { window._fpsKeyBound = true; window.addEventListener("keydown", e => { if (e.shiftKey && e.code === "KeyP") { window._showFpsHud = !window._showFpsHud; if (window._fpsMon && window._fpsMon.el) window._fpsMon.el.style.display = window._showFpsHud ? "block" : "none"; } }); } const fm = window._fpsMon || (window._fpsMon = { f: 0, acc: 0, cpu: 0, worst: 0, last: now, el: null });
  fm.f++; fm.acc += rawDt; fm.cpu += cpuMs;
  if (rawDt > fm.worst && rawDt < 0.5) fm.worst = rawDt;
  if ((now - fm.last) >= 250) { if (!window._showFpsHud) { fm.f = 0; fm.acc = 0; fm.cpu = 0; fm.worst = 0; fm.last = now; requestAnimationFrame(loop); return; }
    if (!fm.el) {
      const d = document.createElement("div");
      d.id = "jojo-fps-counter";
      d.style.cssText = "display:" + (window._showFpsHud ? "block" : "none") + ";position:fixed;top:8px;right:12px;z-index:100000;padding:4px 10px;border-radius:6px;background:rgba(9,13,22,0.88);border:1px solid rgba(74,222,128,0.45);font:800 11px monospace;letter-spacing:0.5px;pointer-events:none;user-select:none;";
      document.body.appendChild(d);
      fm.el = d;
    }
    const avgFps = Math.round(fm.f / Math.max(0.001, fm.acc));
    const lowFps = fm.worst > 0 ? Math.round(1 / fm.worst) : avgFps;
    const avgCpu = (fm.cpu / fm.f).toFixed(1);
    const fxCnt = (typeof state !== "undefined" && state.effects) ? state.effects.length : 0;
    const enCnt = (typeof state !== "undefined" && state.enemies) ? state.enemies.length : 0;
    const col = avgFps >= 55 ? "#4ade80" : (avgFps >= 38 ? "#facc15" : "#f87171");
    fm.el.style.color = col;
    fm.el.style.borderColor = col;
    fm.el.textContent = "FPS: " + avgFps + " (LOW " + lowFps + ") | CPU: " + avgCpu + "ms | FX: " + fxCnt + " EN: " + enCnt;
    fm.f = 0; fm.acc = 0; fm.cpu = 0; fm.worst = 0; fm.last = now;
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

function applyCraterRules(ent, isEnemy, w, h) {
  const pad = (ent.r || 16) + 4, cx = w * 0.5, cy = h * 0.5, rx = w * 0.37 - pad, ry = h * 0.29 - pad;
  const fly = isEnemy && ent.type === "boss" && (!!ent.activeMove || (ent.dashTimer && ent.dashTimer > 0) || ent.isFlying);
  const snp = isEnemy && (ent.archetype === "sniper" || ent.faction === "p2_sniper");
  if (!fly && !snp) {
    const nx = (ent.x - cx) / rx, ny = (ent.y - cy) / ry, d = Math.hypot(nx, ny);
    if (d > 1) { ent.x = cx + (nx / d) * rx; ent.y = cy + (ny / d) * ry; }
  }
}

function drawDetailedVolcanicCrater(ctx, w, h, t) {
  ctx.fillStyle = "#22331d"; ctx.fillRect(0, 0, w, h);
  for (let g = 0; g < 96; g++) {
    const gx = 26 + ((g * 196) % (w - 52)), gy = 98 + ((g * 113) % (h - 196));
    ctx.fillStyle = g % 2 === 0 ? "#192965" : "#2f4728";
    ctx.beginPath(); ctx.ellipse(gx, gy, 20 + (g % 4) * 5, 10 + (g % 3) * 3, 0.25, 0, 6.283); ctx.fill();
  }
  ctx.fillStyle = "rgba(9,14,8,0.96)";
  ctx.beginPath(); ctx.ellipse(w * 0.5 + 12, h * 0.5 + 15, w * 0.475, h * 0.395, 0, 0, 6.283); ctx.fill();
  const outG = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.52);
  outG.addColorStop(0, "#cdb4a3"); outG.addColorStop(0.55, "#785f50"); outG.addColorStop(1, "#3b2d25");
  ctx.fillStyle = outG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.496, h * 0.385, 0, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "#e2cfc3"; ctx.lineWidth = 4; ctx.stroke();
  const wallG = ctx.createLinearGradient(w * 0.2, h * 0.2, w * 0.8, h * 0.8);
  wallG.addColorStop(0, "#2e221c"); wallG.addColorStop(0.5, "#594337"); wallG.addColorStop(1, "#8c6f5e");
  ctx.fillStyle = wallG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.45, h * 0.37, 0, 0, 6.283); ctx.fill();
  for (let r = 0; r < 40; r++) {
    const a = (r / 40) * 6.283;
    ctx.strokeStyle = r % 2 === 0 ? "rgba(15,10,8,0.96)" : "rgba(214,192,178,0.38)";
    ctx.lineWidth = r % 3 === 0 ? 3 : 1.8;
    ctx.beginPath(); ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.29);
    ctx.lineTo(w * 0.5 + Math.cos(a + 0.03) * w * 0.455, h * 0.5 + Math.sin(a + 0.03) * h * 0.375); ctx.stroke();
  }
  const pitG = ctx.createLinearGradient(w * 0.22, h * 0.24, w * 0.78, h * 0.76);
  pitG.addColorStop(0, "#140f0c"); pitG.addColorStop(0.45, "#296c17"); pitG.addColorStop(1, "#3d2e26");
  ctx.fillStyle = pitG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.37, h * 0.29, 0, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "#0f0a08"; ctx.lineWidth = 5; ctx.stroke();
  for (let tIdx = 1; tIdx <= 3; tIdx++) {
    ctx.strokeStyle = "rgba(12,8,6," + (0.28 + tIdx * 0.08) + ")"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * (0.37 - tIdx * 0.096), h * (0.29 - tIdx * 0.052), 0, 0, 6.283); ctx.stroke();
  }
  ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
}

function drawVulcanoIslandCrater(ctx, w, h, t) {
  const seaG = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.36, w * 0.5, h * 0.5, w * 0.96);
  seaG.addColorStop(0, "#0396a1"); seaG.addColorStop(0.55, "#0284c7"); seaG.addColorStop(1, "#082f49");
  ctx.fillStyle = seaG; ctx.fillRect(18, 90, w - 36, h - 180);
  ctx.strokeStyle = "rgba(224,242,254,0.35)"; ctx.lineWidth = 2;
  for (let wv = 0; wv < 24; wv++) {
    const wx = 30 + ((wv * 137 + t * 22) % (w - 85)), wy = 102 + ((wv * 89) % (h - 204));
    ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 28, wy); ctx.stroke();
  }
  ctx.fillStyle = "#1c1917"; ctx.beginPath();
  for (let i = 0; i <= 48; i++) {
    const a = (i / 48) * 6.283, jag = 0.94 + Math.sin(i * 3.7) * 0.05 + Math.cos(i * 7.1) * 0.03;
    const px = w * 0.5 + Math.cos(a) * w * 0.49 * jag, py = h * 0.5 + Math.sin(a) * h * 0.42 * jag;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
  for (let r = 0; r < 44; r++) {
    const a = (r / 44) * 6.283;
    ctx.strokeStyle = r % 3 === 0 ? "rgba(214,197,196,0.52)" : r % 2 === 0 ? "rgba(120,104,84,0.45)" : "rgba(12,10,9,0.75)";
    ctx.lineWidth = r % 3 === 0 ? 4.5 : 3;
    ctx.beginPath(); ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.29);
    ctx.lineTo(w * 0.5 + Math.cos(a + 0.05) * w * 0.48, h * 0.5 + Math.sin(a + 0.05) * h * 0.41); ctx.stroke();
  }
  const cliffG = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.25, w * 0.5, h * 0.5, Math.max(w, h) * 0.44);
  cliffG.addColorStop(0, "#140d0a"); cliffG.addColorStop(0.72, "#291d18"); cliffG.addColorStop(1, "#57473c");
  ctx.fillStyle = cliffG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.42, h * 0.34, 0, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "#d6c5a9"; ctx.lineWidth = 3.5; ctx.stroke();
  const pitG = ctx.createRadialGradient(w * 0.5, h * 0.5, 25, w * 0.5, h * 0.5, w * 0.37);
  pitG.addColorStop(0, "#2b140e"); pitG.addColorStop(0.55, "#170d0a"); pitG.addColorStop(1, "#090965");
  ctx.fillStyle = pitG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.37, h * 0.29, 0, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "#090965"; ctx.lineWidth = 5; ctx.stroke();
  for (let lv = 0; lv < 7; lv++) {
    const la = lv * 0.9 + 0.3;
    ctx.strokeStyle = "rgba(249,115,22," + (0.32 + Math.sin(t * 3 + lv) * 0.14) + ")"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(w * 0.5 + Math.cos(la) * 35, h * 0.5 + Math.sin(la) * 24);
    ctx.quadraticCurveTo(w * 0.5 + Math.cos(la + 0.4) * w * 0.18, h * 0.5 + Math.sin(la - 0.3) * h * 0.14, w * 0.5 + Math.cos(la + 0.2) * w * 0.31, h * 0.5 + Math.sin(la + 0.2) * h * 0.23); ctx.stroke();
  }
  ctx.strokeStyle = "#f97316"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
}

function drawUltraDetailedVolcano(ctx, w, h, t) {
  const seaG = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.34, w * 0.5, h * 0.5, w * 0.96);
  seaG.addColorStop(0, "#0ea5e9"); seaG.addColorStop(0.42, "#0284c7"); seaG.addColorStop(0.78, "#0396a1"); seaG.addColorStop(1, "#082f49");
  ctx.fillStyle = seaG; ctx.fillRect(18, 90, w - 36, h - 180);
  for (let c = 0; c < 34; c++) {
    const wx = 26 + ((c * 137 + t * 24) % (w - 75)), wy = 98 + ((c * 83) % (h - 196));
    ctx.strokeStyle = c % 3 === 0 ? "rgba(224,242,254,0.45)" : "rgba(125,211,252,0.24)"; ctx.lineWidth = c % 3 === 0 ? 2.4 : 1.4;
    ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 16, wy - 3, wx + 32, wy); ctx.stroke();
  }
  ctx.fillStyle = "rgba(15,38,58,0.55)";
  ctx.beginPath(); ctx.moveTo(w - 140, 128); ctx.quadraticCurveTo(w - 85, 102, w - 32, 124); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(32, h - 122); ctx.quadraticCurveTo(88, h - 102, 145, h - 126); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(240,249,255,0.96)"; ctx.lineWidth = 9; ctx.beginPath();
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * 6.283, jag = 0.93 + Math.sin(i * 4.3) * 0.05 + Math.cos(i * 9.1) * 0.025;
    const px = w * 0.5 + Math.cos(a) * w * 0.495 * jag, py = h * 0.5 + Math.sin(a) * h * 0.425 * jag;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.stroke();
  const mtnG = ctx.createLinearGradient(w * 0.15, h * 0.2, w * 0.85, h * 0.8);
  mtnG.addColorStop(0, "#171412"); mtnG.addColorStop(0.48, "#292320"); mtnG.addColorStop(1, "#4a3f37");
  ctx.fillStyle = mtnG; ctx.fill();
  for (let r = 0; r < 96; r++) {
    const a = (r / 96) * 6.283, lit = Math.cos(a - 0.96) > 0;
    ctx.strokeStyle = r % 4 === 0 ? "rgba(226,210,181,0.58)" : lit ? "rgba(148,128,104,0.42)" : "rgba(10,8,7,0.78)";
    ctx.lineWidth = r % 4 === 0 ? 4.2 : 2.6;
    ctx.beginPath(); ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.29);
    ctx.lineTo(w * 0.5 + Math.cos(a + 0.04) * w * 0.485, h * 0.5 + Math.sin(a + 0.04) * h * 0.415); ctx.stroke();
  }
  const cliffG = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.24, w * 0.5, h * 0.5, Math.max(w, h) * 0.44);
  cliffG.addColorStop(0, "#120b09"); cliffG.addColorStop(0.96, "#2b1e19"); cliffG.addColorStop(1, "#965144");
  ctx.fillStyle = cliffG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.425, h * 0.345, 0, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "#e7d8be"; ctx.lineWidth = 3.8; ctx.stroke();
  ctx.strokeStyle = "rgba(10,7,6,0.72)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.398, h * 0.318, 0, 0, 6.283); ctx.stroke();
  const pitG = ctx.createRadialGradient(w * 0.5, h * 0.5, 18, w * 0.5, h * 0.5, w * 0.37);
  pitG.addColorStop(0, "#3b170e"); pitG.addColorStop(0.45, "#1c0f0c"); pitG.addColorStop(1, "#090965");
  ctx.fillStyle = pitG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.37, h * 0.29, 0, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "#080504"; ctx.lineWidth = 5; ctx.stroke();
  for (let lv = 0; lv < 11; lv++) {
    const la = lv * 0.57 + 0.2, pulse = 0.35 + Math.sin(t * 3.4 + lv) * 0.16;
    ctx.strokeStyle = "rgba(239,96,96," + pulse + ")"; ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.moveTo(w * 0.5 + Math.cos(la) * 28, h * 0.5 + Math.sin(la) * 20);
    ctx.quadraticCurveTo(w * 0.5 + Math.cos(la + 0.35) * w * 0.19, h * 0.5 + Math.sin(la - 0.25) * h * 0.15, w * 0.5 + Math.cos(la + 0.15) * w * 0.33, h * 0.5 + Math.sin(la + 0.15) * h * 0.25); ctx.stroke();
    ctx.strokeStyle = "rgba(254,240,138," + (pulse * 0.85) + ")"; ctx.lineWidth = 1.4; ctx.stroke();
  }
  for (let em = 0; em < 18; em++) {
    const ex = w * 0.5 + Math.cos(em * 2.1 + t * 0.7) * (w * 0.28 * ((em % 5) / 4)), ey = h * 0.5 + Math.sin(em * 1.7 - t * 0.9) * (h * 0.21 * ((em % 4) / 3));
    ctx.fillStyle = "rgba(251,146,96," + (0.45 + Math.sin(t * 5 + em) * 0.3) + ")";
    ctx.beginPath(); ctx.arc(ex, ey, 2.2, 0, 6.283); ctx.fill();
  }
  ctx.strokeStyle = "#f97316"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
}

function drawMountainVolcanoCrater(ctx, w, h, t) {
  const mtnG = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.32, w * 0.5, h * 0.5, w * 0.96);
  mtnG.addColorStop(0, "#4a3f37"); mtnG.addColorStop(0.55, "#292320"); mtnG.addColorStop(1, "#14110f");
  ctx.fillStyle = mtnG; ctx.fillRect(18, 90, w - 36, h - 180);
  for (let r = 0; r < 96; r++) {
    const a = (r / 96) * 6.283, lit = Math.cos(a - 0.96) > 0;
    ctx.strokeStyle = r % 5 === 0 ? "rgba(226,210,181,0.55)" : lit ? "rgba(148,128,104,0.40)" : "rgba(10,8,7,0.82)";
    ctx.lineWidth = r % 5 === 0 ? 4.4 : 2.8;
    ctx.beginPath(); ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.29);
    ctx.lineTo(w * 0.5 + Math.cos(a + 0.04) * w * 0.96, h * 0.5 + Math.sin(a + 0.04) * h * 0.58); ctx.stroke();
  }
  for (let sc = 0; sc < 42; sc++) {
    const sa = sc * 1.43, dist = 1.04 + (sc % 5) * 0.09;
    const sx = w * 0.5 + Math.cos(sa) * w * 0.44 * dist, sy = h * 0.5 + Math.sin(sa) * h * 0.36 * dist;
    if (sx > 28 && sx < w - 28 && sy > 100 && sy < h - 100) {
      ctx.fillStyle = sc % 2 === 0 ? "#1c1917" : "#57473c";
      ctx.beginPath(); ctx.ellipse(sx, sy, 12 + (sc % 4) * 4, 7 + (sc % 3) * 3, sa, 0, 6.283); ctx.fill();
    }
  }
  const cliffG = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.24, w * 0.5, h * 0.5, Math.max(w, h) * 0.44);
  cliffG.addColorStop(0, "#120b09"); cliffG.addColorStop(0.96, "#2b1e19"); cliffG.addColorStop(1, "#965144");
  ctx.fillStyle = cliffG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.425, h * 0.345, 0, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "#e7d8be"; ctx.lineWidth = 3.8; ctx.stroke();
  ctx.strokeStyle = "rgba(10,7,6,0.75)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.398, h * 0.318, 0, 0, 6.283); ctx.stroke();
  const pitG = ctx.createRadialGradient(w * 0.5, h * 0.5, 18, w * 0.5, h * 0.5, w * 0.37);
  pitG.addColorStop(0, "#3b170e"); pitG.addColorStop(0.45, "#1c0f0c"); pitG.addColorStop(1, "#090965");
  ctx.fillStyle = pitG; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.5, w * 0.37, h * 0.29, 0, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "#080504"; ctx.lineWidth = 5; ctx.stroke();
  for (let lv = 0; lv < 11; lv++) {
    const la = lv * 0.57 + 0.2, pulse = 0.35 + Math.sin(t * 3.4 + lv) * 0.16;
    ctx.strokeStyle = "rgba(239,96,96," + pulse + ")"; ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.moveTo(w * 0.5 + Math.cos(la) * 28, h * 0.5 + Math.sin(la) * 20);
    ctx.quadraticCurveTo(w * 0.5 + Math.cos(la + 0.35) * w * 0.19, h * 0.5 + Math.sin(la - 0.25) * h * 0.15, w * 0.5 + Math.cos(la + 0.15) * w * 0.33, h * 0.5 + Math.sin(la + 0.15) * h * 0.25); ctx.stroke();
    ctx.strokeStyle = "rgba(254,240,138," + (pulse * 0.85) + ")"; ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.strokeStyle = "#f97316"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
}

function drawTennilleDarkBlueMoonModel(ctx, en, isPortrait) {
  const t = performance.now() * 0.006, ext = (!isPortrait && en && en.standExtend > 0) ? 14 : 0;
  ctx.save(); ctx.translate(-14 - ext * 0.5, -18 - Math.sin(t) * 3);
  ctx.strokeStyle = "rgba(56,189,248,0.55)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, 21 + Math.sin(t * 1.4) * 2, 0, 6.283); ctx.stroke();
  ctx.fillStyle = "#0396a1"; ctx.strokeStyle = "#082f49"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(-22, -16); ctx.lineTo(-14, -5); ctx.moveTo(-6, 12); ctx.lineTo(-22, 16); ctx.lineTo(-14, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#0284c7"; ctx.beginPath(); ctx.roundRect(-12, -18, 24, 36, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#0c4a6e"; ctx.beginPath(); ctx.arc(2, 0, 11, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fb7185"; ctx.beginPath(); ctx.ellipse(7, 0, 6, 7.5, 0, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(6, -3.2, 1.5, 0, 6.283); ctx.arc(6, 3.2, 1.5, 0, 6.283); ctx.arc(9.5, -2.5, 1.3, 0, 6.283); ctx.arc(9.5, 2.5, 1.3, 0, 6.283); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.translate(isPortrait ? 8 : 0, isPortrait ? 10 : 0);
  drawHumanoidArms(ctx, 13, 21, "#d6a372", "#1e293b", ext);
  ctx.fillStyle = "#1e3a8a"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(-13, -21, 26, 42, 9); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#dc2966"; ctx.beginPath(); ctx.moveTo(7, -10); ctx.lineTo(15, 0); ctx.lineTo(7, 10); ctx.lineTo(3, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#d6a372"; ctx.beginPath(); ctx.arc(3, 0, 10.5, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(2, 0, 11.5, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(6, 0, 10.5, -1.05, 1.05); ctx.fill();
  ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(10, 0, 2.2, 0, 6.283); ctx.fill();
  ctx.restore();
}
function execDarkBlueMoonMove(en, m, ang, dist) { if (m.id === "dbm_dive") { startDbmOverboardBarrage(en); return; } if (m.id === "dbm_barnacles") { for (let b = 0; b < 2; b++) { setTimeout(() => { if (!en || en.hp <= 0) return; const ba = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : ang; for (let i = -3; i <= 3; i++) { const a = ba + i * 0.24 + (b - 0.5) * 0.12; state.projectiles.push({ fromPlayer: false, shape: "barnacle", x: en.x + Math.cos(a) * 26, y: en.y + Math.sin(a) * 26, vx: Math.cos(a) * (496 + b * 55), vy: Math.sin(a) * (496 + b * 55), r: 7.5, dmg: Math.round(en.dmg * 0.6), color: "#38bdf8", homing: 1.5, life: 1.85 }); } state.effects.push({ type: "ring", x: en.x, y: en.y, r: 16, maxR: 88, color: "#0284c7", life: 0.3, maxLife: 0.3 }); }, b * 240); } return; }
  if (m.id === "dbm_barnacles") {
    for (let i = -3; i <= 3; i++) {
      const a = ang + i * 0.16;
      state.projectiles.push({ x: en.x + Math.cos(a) * 28, y: en.y + Math.sin(a) * 28, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, r: 7, dmg: Math.round(en.dmg * 0.96), color: "#38bdf8", fromPlayer: false, shape: "knife", life: 1.6 });
    }
    state.effects.push({ type: "ring", x: en.x, y: en.y, r: 16, maxR: 78, color: "#0284c7", life: 0.28, maxLife: 0.28 });
  } else if (m.id === "dbm_cyclone") { spawnDbmWhirlpool(en, ang); return; } else if (m.id === "dbm_cyclone_old") {
    state.effects.push({ type: "ring", x: en.x, y: en.y, r: 22, maxR: 196, col: "#38bdf8", life: 0.45, maxLife: 0.45 });
    if (state.player && dist < 175) {
      hurtPlayer(Math.round(en.dmg * 0.85));
    }
  } else if (m.id === "dbm_dive") {
    en.x += Math.cos(ang) * Math.min(dist, 220); en.y += Math.sin(ang) * Math.min(dist, 220);
    state.effects.push({ type: "ring", x: en.x, y: en.y, r: 18, maxR: 135, color: "#0ea5e9", life: 0.38, maxLife: 0.38 });
    if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) < 120) hurtPlayer(Math.round(en.dmg * 1.1));
  }
}

function runDbmDiveSequence(en) {
  const p = state.player, w = canvas.width, h = canvas.height;
  en.submerged = true; en.invuln = 1.25;
  const seaX = Math.max(48, en.x - 130), seaY = en.y;
  state.effects.push({ type: "ring", x: seaX, y: seaY, r: 14, maxR: 95, color: "#38bdf8", life: 0.45, maxLife: 0.45 });
  setTimeout(() => {
    if (!en || en.hp <= 0) return;
    const tx = p ? Math.max(w * 0.34, Math.min(w - 56, p.x)) : w * 0.96, ty = p ? p.y : h * 0.5;
    state.effects.push({ type: "ring", x: tx, y: ty, r: 90, maxR: 12, color: "#facc15", life: 0.52, maxLife: 0.52 });
    setTimeout(() => {
      if (!en || en.hp <= 0) return;
      en.submerged = false; en.invuln = 0; en.x = tx; en.y = ty;
      HFTFAudio.playSFX("beam"); state.shake = 8;
      state.effects.push({ type: "ring", x: tx, y: ty, r: 16, maxR: 155, color: "#0ea5e9", life: 0.45, maxLife: 0.45 });
      if (state.player && Math.hypot(state.player.x - tx, state.player.y - ty) < 115) hurtPlayer(Math.round(en.dmg * 1.15));
      const baseA = state.player ? Math.atan2(state.player.y - ty, state.player.x - tx) : 0;
      for (let i = 0; i < 6; i++) {
        const arcOff = (i - 2.5) * 0.38, a = baseA + arcOff;
        state.projectiles.push({ fromPlayer: false, shape: "knife", x: tx + Math.cos(a) * 24, y: ty + Math.sin(a) * 24, vx: Math.cos(a) * 410, vy: Math.sin(a) * 410, r: 8, dmg: Math.round(en.dmg * 0.96), color: "#38bdf8", homing: 2.4, life: 2.1 });
      }
    }, 520);
  }, 480);
}

function tickDbmDiveState(en, dt) {
  const st = en.dbmState; if (!st) return false;
  st.t += dt; const w = canvas.width, h = canvas.height;
  if (st.phase === "run_to_edge") {
    const dx = st.edgeX - en.x, dy = st.edgeY - en.y, d = Math.hypot(dx, dy);
    if (en.stunTimer > 0 || (st.startHp - en.hp) >= 75) { en.dbmState = null; en.stunTimer = Math.max(en.stunTimer || 0, 0.85); addFloater(en.x, en.y - 32, "DIVE INTERRUPTED!", "#38bdf8"); state.effects.push({ type: "ring", x: en.x, y: en.y, r: 16, maxR: 95, color: "#facc15", life: 0.35, maxLife: 0.35 }); return true; }
    if (d > 18 && st.t < 2.2) { en.angle = Math.atan2(dy, dx); en.x += Math.cos(en.angle) * 285 * dt; en.y += Math.sin(en.angle) * 285 * dt; if (Math.random() < 0.35) state.effects.push({ type: "ring", x: en.x, y: en.y, r: 10, maxR: 38, color: "#facc15", life: 0.22, maxLife: 0.22 }); return true; }
    st.phase = "leap_out"; st.t = 0; st.sx = en.x; st.sy = en.y; en.invuln = 3.1; return true;
  }
  if (st.phase === "leap_out") {
    const p = Math.min(1, st.t / 0.45);
    en.x = st.sx + (st.wx - st.sx) * p; en.y = st.sy + (st.wy - st.sy) * p - Math.sin(p * 3.14159) * 96;
    en.dbmScale = 1 + Math.sin(p * 3.14159) * 0.45;
    if (p >= 1) {
      st.phase = "in_water"; st.t = 0; en.dbmScale = 0.85; en.submerged = true;
      state.effects.push({ type: "ring", x: en.x, y: en.y, r: 16, maxR: 115, color: "#e0f2fe", life: 0.48, maxLife: 0.48 });
      state.effects.push({ type: "ring", x: en.x, y: en.y, r: 10, maxR: 75, color: "#38bdf8", life: 0.38, maxLife: 0.38 });
    }
  } else if (st.phase === "in_water") {
    en.x = st.wx + Math.sin(st.t * 4) * 16; en.y = st.wy + Math.sin(st.t * 2.4) * (h * 0.24);
    if (Math.random() < 0.45) state.effects.push({ type: "ring", x: en.x, y: en.y, r: 14, maxR: 54, color: "#38bdf8", life: 0.32, maxLife: 0.32 });
    const nextSalvo = Math.floor(st.t / 0.42);
    if (nextSalvo > st.salvo && st.salvo < 5) {
      st.salvo = nextSalvo;
      const colX = w * (0.38 + st.salvo * 0.11);
      for (let r = -2; r <= 2; r++) {
        const sy = en.y + r * 42, ty = h * 0.5 + r * 105, a = Math.atan2(ty - sy, colX - en.x), spd = 390 + (r + 2) * 38;
        state.projectiles.push({ fromPlayer: false, shape: "barnacle", x: en.x + 24, y: sy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: 8, dmg: Math.round(en.dmg * 0.58), color: "#38bdf8", homing: 1.6, life: 2.2 });
      }
      state.effects.push({ type: "ring", x: colX, y: h * 0.5, r: 14, maxR: 92, color: "#0ea5e9", life: 0.35, maxLife: 0.35 });
    }
    if (st.t >= 2.35) { st.phase = "leap_in"; st.t = 0; st.sx = en.x; st.sy = en.y; st.dx = state.player ? Math.max(w * 0.36, Math.min(w - 56, state.player.x)) : w * 0.55; st.dy = state.player ? state.player.y : h * 0.5; en.submerged = false; }
  } else if (st.phase === "leap_in") {
    const p = Math.min(1, st.t / 0.42);
    en.x = st.sx + (st.dx - st.sx) * p; en.y = st.sy + (st.dy - st.sy) * p - Math.sin(p * 3.14159) * 96;
    en.dbmScale = 1 + Math.sin(p * 3.14159) * 0.45;
    if (p >= 1) { en.dbmScale = 1; en.invuln = 0; en.dbmState = null; HFTFAudio.playSFX("beam"); state.shake = 12; state.effects.push({ type: "ring", x: en.x, y: en.y, r: 18, maxR: 155, color: "#0ea5e9", life: 0.45, maxLife: 0.45 }); if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) <= 125) hurtPlayer(Math.round(en.dmg * 1.1)); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; state.projectiles.push({ fromPlayer: false, shape: "barnacle", x: en.x + Math.cos(a) * 24, y: en.y + Math.sin(a) * 24, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, r: 8, dmg: Math.round(en.dmg * 0.55), color: "#38bdf8", homing: 1.5, life: 1.9 }); } }
  }
  return true;
}

function startDbmOverboardBarrage(en) {
  if (en.dbmDiveCd && en.dbmDiveCd > 0) { execDarkBlueMoonMove(en, { id: "dbm_barnacles" }, en.angle || 0, 200); return; }
  const w = canvas.width, h = canvas.height;
  en.dbmDiveCd = 7.5;
  en.dbmState = { phase: "run_to_edge", t: 0, edgeX: w * 0.35, edgeY: h * 0.5, startHp: en.hp, wx: w * 0.15, wy: h * 0.5, salvo: 0 };
  addFloater(en.x, en.y - 34, "HEADING FOR THE RAILING! INTERRUPT HIM!", "#facc15");
}

function drawBarnacleProjectile(ctx, pr) {
  const spin = performance.now() * 0.022 + (pr.x + pr.y) * 0.03;
  ctx.save(); ctx.translate(pr.x, pr.y);
  ctx.strokeStyle = "rgba(56,189,248,0.45)"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-(pr.vx || 0) * 0.045, -(pr.vy || 0) * 0.045); ctx.stroke();
  ctx.rotate(spin);
  ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#0396a1"; ctx.lineWidth = 1.6;
  for (let i = 0; i < 6; i++) {
    ctx.rotate(1.0472);
    ctx.beginPath(); ctx.moveTo(5, -2.5); ctx.lineTo(13.5, 0); ctx.lineTo(5, 2.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  const shG = ctx.createRadialGradient(-2, -2, 1, 0, 0, 8.5);
  shG.addColorStop(0, "#bae6fd"); shG.addColorStop(0.55, "#0284c7"); shG.addColorStop(1, "#082f49");
  ctx.fillStyle = shG; ctx.beginPath(); ctx.arc(0, 0, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fb7185"; ctx.beginPath(); ctx.arc(0, 0, 3.2, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(0, 0, 1.3, 0, 6.283); ctx.fill();
  ctx.restore();
}
function spawnDbmWhirlpool(en, ang) {
  const vx = en.x + Math.cos(ang) * 115, vy = en.y + Math.sin(ang) * 115;
  const wp = { type: "dbm_whirlpool", x: vx, y: vy, r: 155, dmg: Math.round(en.dmg * 0.36), tick: 0, life: 4.8, maxLife: 4.8, owner: en };
  state.effects.push(wp);
  for (let b = 0; b < 6; b++) {
    setTimeout(() => {
      if (!en || en.hp <= 0 || wp.life <= 0.25) return;
      const ba = Math.atan2(wp.y - en.y, wp.x - en.x) + (b - 2.5) * 0.14;
      state.projectiles.push({ fromPlayer: false, shape: "barnacle", x: en.x + Math.cos(ba) * 26, y: en.y + Math.sin(ba) * 26, vx: Math.cos(ba) * 235, vy: Math.sin(ba) * 235, r: 8, dmg: Math.round(en.dmg * 0.50), color: "#38bdf8", life: 4.8 });
    }, 280 + b * 380);
  }
}
function drawDbmWhirlpool(ctx, ef) {
  const t = performance.now() * 0.0055, al = Math.min(1, ef.life * 2.5);
  ctx.save(); ctx.translate(ef.x, ef.y); ctx.globalAlpha = al;
  const g = ctx.createRadialGradient(0, 0, 8, 0, 0, ef.r);
  g.addColorStop(0, "rgba(8,47,73,0.85)"); g.addColorStop(0.55, "rgba(2,132,199,0.52)"); g.addColorStop(1, "rgba(56,189,248,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, ef.r, 0, 6.283); ctx.fill();
  for (let k = 0; k < 5; k++) {
    const rad = ef.r * (0.25 + k * 0.16), dir = k % 2 === 0 ? 1 : -1;
    ctx.strokeStyle = k % 2 === 0 ? "#e0f2fe" : "#38bdf8"; ctx.lineWidth = 4.5 - k * 0.5;
    ctx.beginPath(); ctx.arc(0, 0, rad, t * dir + k, t * dir + k + 4.4); ctx.stroke();
  }
  ctx.restore();
}

function spawnDashTrailVfx(p) {
  const col = (typeof isShadowDioSelected === "function" && isShadowDioSelected()) ? "#c084fc" : ((typeof selectedChar !== "undefined" && selectedChar && selectedChar.color) ? selectedChar.color : "#38bdf8");
  const mAng = (p.dashDirAngle !== undefined) ? p.dashDirAngle : (p.angle || 0);
  state.effects.push({ type: "dash_ghost", x: p.x, y: p.y, r: p.r || 16, angle: mAng, color: col, life: 0.28, maxLife: 0.28 });
}
function drawDashGhost(ctx, ef) {
  const a = Math.max(0, ef.life / ef.maxLife), col = ef.color || "#38bdf8";
  ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle || 0);
  ctx.globalAlpha = a * 0.96;
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(-6, 0, ef.r * 1.15, ef.r * 0.78, 0, 0, 6.283); ctx.fill();
  for (let s = -3; s <= 3; s++) {
    const sy = s * 5.2, len = 46 + (3 - Math.abs(s)) * 9;
    ctx.strokeStyle = s === 0 ? "#ffffff" : col; ctx.lineWidth = s === 0 ? 3.2 : 2.2;
    ctx.beginPath(); ctx.moveTo(-ef.r - len * a, sy); ctx.lineTo(4 - Math.abs(s) * 3, sy * 0.85); ctx.stroke();
  }
  ctx.restore();
}
function triggerDirectionalDash(p) {
  let mx = 0, my = 0;
  if (typeof keys !== "undefined") {
    if (keys["KeyW"] || keys["ArrowUp"]) my -= 1;
    if (keys["KeyS"] || keys["ArrowDown"]) my += 1;
    if (keys["KeyA"] || keys["ArrowLeft"]) mx -= 1;
    if (keys["KeyD"] || keys["ArrowRight"]) mx += 1;
  }
  const fAng = p.angle || 0;
  const mAng = (mx !== 0 || my !== 0) ? Math.atan2(my, mx) : fAng;
  const rel = Math.atan2(Math.sin(mAng - fAng), Math.cos(mAng - fAng));
  const absRel = Math.abs(rel);
  p.dashDirAngle = mAng;
  p.dashStyle = absRel >= 2.35 ? "back" : absRel >= 0.78 ? (rel > 0 ? "side_right" : "side_left") : "forward";
  const col = (typeof selectedChar !== "undefined" && selectedChar && selectedChar.color) ? selectedChar.color : "#38bdf8";
  state.effects.push({ type: "ring", x: p.x, y: p.y, r: 10, maxR: 96, color: col, life: 0.24, maxLife: 0.24 });
  if (p.dashStyle !== "forward") addFloater(p.x, p.y - 26, p.dashStyle === "back" ? "BACK DASH!" : "SIDE STEP!", col);
  spawnDashTrailVfx(p);
}
function applyDirectionalDashPose(ctx, p) {
  if (!p || p.dashTimer <= 0 || !p.dashStyle) return;
  const t = Math.sin((p.dashTimer / 0.18) * 3.14159);
  if (p.dashStyle === "back") { ctx.scale(1 + t * 0.14, 1 + t * 0.14); ctx.translate(-t * 5, 0); }
  else if (p.dashStyle === "side_left") { ctx.rotate(-t * 0.34); ctx.translate(0, -t * 4); }
  else if (p.dashStyle === "side_right") { ctx.rotate(t * 0.34); ctx.translate(0, t * 4); }
  else { ctx.scale(1 + t * 0.12, 1 - t * 0.08); }
}

function blockShipCargoHatch(ent, w, h) {
  const pad = (ent.r || 16) + 2, x1 = w * 0.96 - 42 - pad, x2 = w * 0.96 + 42 + pad, y1 = h * 0.445 - 24 - pad, y2 = h * 0.445 + 24 + pad;
  if (ent.x > x1 && ent.x < x2 && ent.y > y1 && ent.y < y2) {
    const dl = ent.x - x1, dr = x2 - ent.x, dt = ent.y - y1, db = y2 - ent.y, m = Math.min(dl, dr, dt, db);
    if (m === dl) ent.x = x1; else if (m === dr) ent.x = x2; else if (m === dt) ent.y = y1; else ent.y = y2;
  }
}










function drawWheelOfFortuneModel(ctx, en) { 
  const t = performance.now() * 0.016;
  ctx.save();
  const wSc = 1.7 * ((en && en.wofJumpScale) ? en.wofJumpScale : 1); ctx.scale(wSc, wSc);
  for (let fm = 0; fm < 12; fm++) {
    const ph = ((t * 0.14 + fm * 0.083) % 1), fx = -20 - ph * 38 + Math.sin(fm * 2.1 + t * 0.4) * 14, fy = Math.sin(fm * 1.7) * 19 + Math.cos(t * 0.5 + fm) * 7;
    ctx.fillStyle = fm % 2 === 0 ? "rgba(192,38,211," + ((1 - ph) * 0.36) + ")" : "rgba(244,114,182," + ((1 - ph) * 0.28) + ")";
    ctx.beginPath(); ctx.arc(fx, fy, 7 + ph * 12, 0, 6.283); ctx.fill();
  }
  [-11, 11].forEach(ey => {
    const fl = 15 + Math.sin(t * 2.8 + ey) * 5; ctx.fillStyle = "#ea580c";
    ctx.beginPath(); ctx.moveTo(-37, ey - 3.2); ctx.lineTo(-37 - fl, ey); ctx.lineTo(-37, ey + 3.2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.moveTo(-37, ey - 1.4); ctx.lineTo(-37 - fl * 0.55, ey); ctx.lineTo(-37, ey + 1.4); ctx.closePath(); ctx.fill();
  });
  [[-22, -25], [19, -25], [-22, 19], [19, 19]].forEach(([wx, wy]) => {
    ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(wx - 8.5, wy, 17, 6.8, 2.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f8fafc"; [-5, 0, 5].forEach(tx => { ctx.beginPath(); ctx.moveTo(wx + tx - 1.8, wy + (wy < 0 ? 0 : 6.8)); ctx.lineTo(wx + tx, wy + (wy < 0 ? -6.2 : 13)); ctx.lineTo(wx + tx + 1.8, wy + (wy < 0 ? 0 : 6.8)); ctx.fill(); });
  });
  [-1, 1].forEach(sd => {
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(22, sd * 10); ctx.lineTo(39, sd * 18); ctx.stroke();
    ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(27, sd * 15); ctx.lineTo(49, sd * 25.5); ctx.lineTo(42, sd * 14); ctx.lineTo(53, sd * 17.5); ctx.lineTo(39, sd * 7); ctx.lineTo(29, sd * 9); ctx.closePath(); ctx.fill(); ctx.stroke();
  });
  const bodyG = ctx.createLinearGradient(-39, -21, 39, 21);
  bodyG.addColorStop(0, "#1f0406"); bodyG.addColorStop(0.32, "#6e1b20"); bodyG.addColorStop(0.96, "#b93842"); bodyG.addColorStop(1, "#3d0b0e");
  ctx.fillStyle = bodyG; ctx.strokeStyle = "#140304"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-39, -18); ctx.lineTo(-21, -22); ctx.quadraticCurveTo(0, -19, 17, -22); ctx.lineTo(36, -15); ctx.lineTo(39, 0); ctx.lineTo(36, 15); ctx.lineTo(17, 22); ctx.quadraticCurveTo(0, 19, -21, 22); ctx.lineTo(-39, 18); ctx.lineTo(-33, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(254,205,211,0.45)"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-34, -15); ctx.lineTo(-18, -18.5); ctx.moveTo(14, -18.5); ctx.lineTo(32, -13); ctx.moveTo(-34, 15); ctx.lineTo(-18, 18.5); ctx.moveTo(14, 18.5); ctx.lineTo(32, 13); ctx.stroke();
  ctx.fillStyle = "#4d1115"; ctx.strokeStyle = "#fda4af"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(-15, -14, 25, 28, 5.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.roundRect(3, -10.5, 6.5, 21, 2.5); ctx.fill(); ctx.stroke();
  [-1, 1].forEach(sd => {
    ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(9, sd * 10.5); ctx.lineTo(24, sd * 15.5); ctx.lineTo(35, sd * 6); ctx.stroke();
    ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(27, sd * 11.8, 4.6, 2.9, 0.35 * sd, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(28, sd * 11.8, 1.5, 0, 6.283); ctx.fill();
  });
  ctx.fillStyle = "#f8fafc"; [-10, -3, 4, 15, 22, 29].forEach(sx => { ctx.beginPath(); ctx.moveTo(sx - 3.2, -3.5); ctx.lineTo(sx + 4.2, 0); ctx.lineTo(sx - 3.2, 3.5); ctx.closePath(); ctx.fill(); });
  ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(36.5, 0, 3.2, 0, 6.283); ctx.fill();
  ctx.save(); ctx.translate(-2, -13); ctx.scale(0.58, 0.58); ctx.rotate(-0.42 + Math.sin(t * 0.45) * 0.12);
  ctx.fillStyle = "#b07d4f"; ctx.strokeStyle = "#291507"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(0, -6.5, 7.2, 9.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#e2b487"; ctx.beginPath(); ctx.ellipse(1.5, -15, 6.6, 9.2, 0.18, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.3; ctx.fillRect(-3.8, -23, 10.8, 6.5); ctx.strokeRect(-3.8, -23, 10.8, 6.5);
  ctx.restore();
  ctx.restore();
}

function execWheelOfFortuneMove(en, m, ang, dist) {
  const w = canvas.width, h = canvas.height;
  if (m.id === "wof_ram") {
    en.wofState = { kind: "ram", t: 0, ang: ang, fireTick: 0 }; en.superArmor = 1.2;
    state.effects.push({ type: "slash", x: en.x, y: en.y, angle: ang, r: 220, heavy: true, color: "#ef4444", life: 0.35, maxLife: 0.35 });
  } else if (m.id === "wof_gas") { en.wofState = { kind: "gas_burnout", t: 0, fireTick: 0, side: (en.y > canvas.height * 0.5 ? -1 : 1) }; en.superArmor = 1.75; return; } else if (false) {
    for (let g = -2; g <= 2; g++) {
      const ga = ang + g * 0.16;
      state.projectiles.push({ fromPlayer: false, shape: "boiling_glob", x: en.x + Math.cos(ga) * 38, y: en.y + Math.sin(ga) * 38, vx: Math.cos(ga) * 480, vy: Math.sin(ga) * 480, r: 8, dmg: Math.round(en.dmg * 0.96), color: "#f97316", spawnBoilPool: true, life: 1.45 });
    }
  } else if (m.id === "wof_cliff") {
    const tx = state.player ? state.player.x : w * 0.5, ty = state.player ? state.player.y : h * 0.5;
    en.wofState = { kind: "cliff", t: 0, sx: en.x, sy: en.y, wx: w - 235, wy: ty, tx: tx, ty: ty }; en.invuln = 2.55;
  } else if (m.id === "wof_burnout") {
    en.wofState = { kind: "burnout", t: 0, spinAng: ang, tick: 0, sparkTick: 0 }; en.superArmor = 2.2;
    addFloater(en.x, en.y - 36, "SCORCHING DONUT BURNOUT!", "#f97316");
  }
}
function tickWofState(en, dt) {
  const st = en.wofState; if (!st) return false;
  st.t += dt;
  if (st.kind === "gas_burnout") { runWofGasBurnout(en, st, dt); return true; } if (st.kind === "ram") { runWofSupersonicRam(en, st, dt); return true; } else if (false) {
    en.angle = st.ang; en.x += Math.cos(st.ang) * 1150 * dt; en.y += Math.sin(st.ang) * 1150 * dt;
    const lx = rx + px * 1.15, ly = ry + py * 1.15, rrx = rx - px * 1.15, rry = ry - py * 1.15; if (!st.trailL) { st.trailL = { type: "wof_gas_trail", pts: [{ x: lx, y: ly }], dmg: Math.round(en.dmg * 0.34), tick: 0, life: 4.2, maxLife: 4.2 }; st.trailR = { type: "wof_gas_trail", pts: [{ x: rrx, y: rry }], dmg: Math.round(en.dmg * 0.34), tick: 0, life: 4.2, maxLife: 4.2 }; state.effects.push(st.trailL, st.trailR); } st.fireTick += dt; if (st.fireTick >= 0.04) { st.fireTick = 0; st.trailL.pts.push({ x: lx, y: ly }); st.trailR.pts.push({ x: rrx, y: rry }); st.trailL.life = 4.2; st.trailR.life = 4.2; }
    if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) < 58 && !st.hit) { st.hit = true; hurtPlayer(Math.round(en.dmg * 1.2)); }
    if (st.t >= 0.72) en.wofState = null;
  } else if (st.kind === "cliff") { runWofCliffClimb(en, st, dt); return true; } else if (false) {
    if (st.t < 0.52) {
      const p = st.t / 0.52; en.x = st.sx + (st.wx - st.sx) * p; en.y = st.sy + (st.wy - st.sy) * p; en.wofJumpScale = 1 + Math.sin(p * 3.14159) * 0.35;
    } else {
      const p = Math.min(1, (st.t - 0.52) / 0.52); en.x = st.wx + (st.tx - st.wx) * p; en.y = st.wy + (st.ty - st.wy) * p; en.wofJumpScale = 1 + Math.sin(p * 3.14159) * 0.52;
      if (p >= 1) { en.wofJumpScale = 1; en.invuln = 0; en.wofState = null; state.shake = 10; state.effects.push({ type: "ring", x: en.x, y: en.y, r: 18, maxR: 135, color: "#f97316", life: 0.38, maxLife: 0.38 }); if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) < 115) hurtPlayer(Math.round(en.dmg * 1.2)); }
    }
  } else if (st.kind === "burnout") { runWof396Donut(en, st, dt); return true; } else if (false) {
    st.spinAng += 14.0 * dt; en.angle = st.spinAng;
    en.x += Math.cos(st.spinAng) * 145 * dt; en.y += Math.sin(st.spinAng) * 145 * dt;
    st.sparkTick += dt; if (st.sparkTick >= 0.14) { st.sparkTick = 0; const sa = st.spinAng + 3.14159; state.projectiles.push({ fromPlayer: false, shape: "boiling_glob", x: en.x + Math.cos(sa) * 32, y: en.y + Math.sin(sa) * 32, vx: Math.cos(sa) * 400, vy: Math.sin(sa) * 400, r: 7, dmg: Math.round(en.dmg * 0.52), color: "#facc15", life: 1.3 }); state.effects.push({ type: "ring", x: en.x, y: en.y, r: 24, maxR: 98, color: "#d6c3a5", life: 0.32, maxLife: 0.32 }); }
    st.tick += dt; if (st.tick >= 0.45 && state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) < 92) { st.tick = 0; hurtPlayer(Math.round(en.dmg * 0.96)); }
    if (st.t >= 2.15) { state.effects.push({ type: "toxic_pool", isBoilingBlood: true, x: en.x, y: en.y, r: 78, dmg: Math.round(en.dmg * 0.45), tick: 0, life: 4.0, maxLife: 4.0 }); en.wofState = null; }
  }
  return true;
}





function drawWheelOfFortuneCliffSideModel(ctx, en) {
  const t = performance.now() * 0.022, tilt = en.wofClimbTilt !== undefined ? en.wofClimbTilt : 1;
  ctx.save(); ctx.rotate(-(en.angle || 0) - 1.5708); ctx.scale(0.88 + tilt * 0.14, 0.88 + tilt * 0.14);
  for (let fm = 0; fm < 10; fm++) {
    const ph = ((t * 0.16 + fm * 0.1) % 1);
    ctx.fillStyle = "rgba(192,38,211," + ((1 - ph) * 0.38) + ")";
    ctx.beginPath(); ctx.arc(-28 - ph * 28, -4 + Math.sin(fm * 2) * 14, 7 + ph * 11, 0, 6.283); ctx.fill();
  }
  const bG = ctx.createLinearGradient(0, -18, 0, 14);
  bG.addColorStop(0, "#b93842"); bG.addColorStop(0.5, "#6e1b20"); bG.addColorStop(1, "#240968");
  ctx.fillStyle = bG; ctx.strokeStyle = "#140304"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-42, 11); ctx.lineTo(-40, -6); ctx.lineTo(-22, -8); ctx.quadraticCurveTo(-8, -19, 8, -17); ctx.quadraticCurveTo(22, -11, 38, -4); ctx.lineTo(42, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-11, -14); ctx.lineTo(6, -14); ctx.lineTo(15, -6); ctx.lineTo(-13, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(6, -13); ctx.lineTo(24, -6); ctx.lineTo(36, 4); ctx.stroke();
  ctx.fillStyle = "#f8fafc"; [-9, -2, 5, 20, 27, 34].forEach(sx => { ctx.beginPath(); ctx.moveTo(sx - 3, sx < 10 ? -16 : -5); ctx.lineTo(sx, sx < 10 ? -24 : -13); ctx.lineTo(sx + 3, sx < 10 ? -16 : -5); ctx.fill(); });
  [-23, 22].forEach(wx => {
    ctx.save(); ctx.translate(wx, 12); ctx.rotate(t * 2.2);
    ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 11, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f8fafc"; for (let sp = 0; sp < 8; sp++) { ctx.rotate(0.785); ctx.beginPath(); ctx.moveTo(-1.8, -11); ctx.lineTo(0, -16); ctx.lineTo(1.8, -11); ctx.fill(); }
    ctx.restore();
  });
  ctx.fillStyle = "#b07d4f"; ctx.strokeStyle = "#291507"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(-5, -9, 10, 4.8, 0.25, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.restore();
}



function drawCanyonLayeredCliff(ctx, w, h) {
  const x0 = w * 0.745;
  ctx.save();
  ctx.fillStyle = "rgba(24,14,8,0.38)"; ctx.fillRect(x0 - 14, 0, 16, h);
  const bands = [
    { x: x0, kind: "wall" },
    { x: w * 0.79, kind: "land" },
    { x: w * 0.835, kind: "wall" },
    { x: w * 0.88, kind: "land" },
    { x: w * 0.925, kind: "wall" },
    { x: w * 0.996, kind: "land" }
  ];
  bands.forEach((b, idx) => {
    ctx.save(); ctx.beginPath(); ctx.moveTo(b.x, 0);
    for (let y = 0; y <= h; y += 28) ctx.lineTo(b.x + Math.sin(y * 0.032 + idx * 0.9) * 11, y);
    ctx.lineTo(w, h); ctx.lineTo(w, 0); ctx.closePath();
    if (b.kind === "wall") {
      ctx.fillStyle = "#7a543c"; ctx.fill(); ctx.clip();
      ctx.strokeStyle = "#593b28"; ctx.lineWidth = 2;
      for (let sy = 8; sy < h; sy += 16) { ctx.beginPath(); ctx.moveTo(b.x - 16, sy); ctx.lineTo(w, sy); ctx.stroke(); }
    } else {
      ctx.fillStyle = "#996296"; ctx.fill(); ctx.clip();
      ctx.fillStyle = "rgba(96,53,36,0.28)";
      for (let py = 22 + idx * 11; py < h; py += 58) { ctx.beginPath(); ctx.ellipse(b.x + 14, py, 6, 4, 0.3, 0, 6.283); ctx.fill(); }
    }
    ctx.restore();
    ctx.strokeStyle = b.kind === "wall" ? "#a87b5d" : "#4a3322"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(b.x, 0);
    for (let y = 0; y <= h; y += 28) ctx.lineTo(b.x + Math.sin(y * 0.032 + idx * 0.9) * 11, y);
    ctx.stroke();
  });
  ctx.restore();
}


function runWofCliffClimb(en, st, dt) {
  const w = canvas.width, seamX = w * 0.745;
  en.wofOnCliff = (st.t >= 0.55 && st.t < 2.38);
  if (!st.ledgeX) { const ledges = [w * 0.818, w * 0.905, w * 0.972]; st.ledgeX = ledges[Math.floor(Math.random() * ledges.length)]; }
  if (st.t < 0.55) {
    const p = st.t / 0.55; en.angle = Math.atan2(st.wy - st.sy, seamX - st.sx);
    en.x = st.sx + (seamX - st.sx) * p; en.y = st.sy + (st.wy - st.sy) * p; en.wofJumpScale = 1;
  } else if (st.t < 0.9) {
    const p = (st.t - 0.55) / 0.35; en.x = seamX + (st.ledgeX - seamX) * p; en.y = st.wy;
    en.wofJumpScale = 1 + Math.sin(p * 3.14159) * 0.38 + p * 0.16;
  } else if (st.t < 1.95) {
    if (!st.revSfx) { st.revSfx = true; HFTFAudio.playSFX("dash"); }
    en.x = st.ledgeX + (Math.random() - 0.5) * 6; en.y = st.wy + (Math.random() - 0.5) * 6; en.wofJumpScale = 1.18;
    if (state.player && state.player.cbTimer > 0) { state.player.cbTimer -= dt; state.player.x = Math.max(36, Math.min(canvas.width - 36, state.player.x + state.player.cbVx * dt)); state.player.y = Math.max(108, Math.min(canvas.height - 102, state.player.y + state.player.cbVy * dt)); } if (state.player) { st.tx = state.player.x; st.ty = state.player.y; }
    en.angle = Math.atan2(st.ty - en.y, st.tx - en.x);
    state.effects.push({ type: "ring", x: en.x - Math.cos(en.angle) * 28, y: en.y - Math.sin(en.angle) * 28, r: 10, maxR: 52, color: Math.random() < 0.5 ? "#f97316" : "#facc15", life: 0.28, maxLife: 0.28 });
    if (Math.random() < 0.96) state.effects.push({ type: "ring", x: st.tx, y: st.ty, r: 95, maxR: 14, color: "#ef4444", life: 0.24, maxLife: 0.24 });
  } else if (!st.landed) {
    const p = Math.min(1, (st.t - 1.95) / 0.43);
    en.angle = Math.atan2(st.ty - st.wy, st.tx - st.ledgeX);
    en.x = st.ledgeX + (st.tx - st.ledgeX) * p; en.y = st.wy + (st.ty - st.wy) * p; en.wofJumpScale = 1.18 + Math.sin(p * 3.14159) * 0.58;
    state.effects.push({ type: "ring", x: en.x - Math.cos(en.angle) * 30, y: en.y - Math.sin(en.angle) * 30, r: 14, maxR: 58, color: "#f97316", life: 0.26, maxLife: 0.26 });
    state.effects.push({ type: "ring", x: en.x - Math.cos(en.angle) * 22, y: en.y - Math.sin(en.angle) * 22, r: 8, maxR: 36, color: "#fef08a", life: 0.2, maxLife: 0.2 });
    if (p >= 1) {
      st.landed = true; st.landT = st.t; en.wofJumpScale = 1; en.invuln = 0; state.shake = 18; HFTFAudio.playSFX("ult_drop");
      [175, 130, 88].forEach((mr, i) => state.effects.push({ type: "ring", x: en.x, y: en.y, r: 18, maxR: mr, color: ["#ef4444", "#f97316", "#facc15"][i], life: 0.48 - i * 0.06, maxLife: 0.48 - i * 0.06 }));
      state.effects.push({ type: "toxic_pool", isBoilingBlood: true, x: en.x, y: en.y, r: 96, dmg: Math.round(en.dmg * 0.45), tick: 0, life: 3.5, maxLife: 3.5 });
      if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) < 122) { hurtPlayer(Math.round(en.dmg * 1.25)); en.wofState = null; }
      else { st.missed = true; st.skidAng = en.angle; }
    }
  } else if (st.missed) {
    const mt = st.t - st.landT;
    if (mt < 0.42) {
      en.x += Math.cos(st.skidAng) * 430 * dt; en.y += Math.sin(st.skidAng) * 430 * dt;
      state.effects.push({ type: "ring", x: en.x - Math.cos(en.angle) * 24, y: en.y - Math.sin(en.angle) * 24, r: 8, maxR: 34, color: "#d6c3a5", life: 0.24, maxLife: 0.24 });
    } else if (mt < 0.88) {
      const targetA = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : 3.14159;
      const diff = Math.atan2(Math.sin(targetA - en.angle), Math.cos(targetA - en.angle));
      en.angle += Math.max(-8.5 * dt, Math.min(8.5 * dt, diff));
      en.x += Math.cos(en.angle) * 240 * dt; en.y += Math.sin(en.angle) * 240 * dt;
      if (Math.random() < 0.5) state.effects.push({ type: "ring", x: en.x, y: en.y, r: 10, maxR: 38, color: "#d6c3a5", life: 0.24, maxLife: 0.24 });
    } else { en.wofState = null; en.attackCd = 0.12; }
  }
}

function runWofSupersonicRam(en, st, dt) {
  if (st.t < 0.96) {
    en.angle = st.ang; en.x += Math.cos(st.ang) * 1180 * dt; en.y += Math.sin(st.ang) * 1180 * dt;
    const rx = en.x - Math.cos(st.ang) * 24, ry = en.y - Math.sin(st.ang) * 24, px = -Math.sin(st.ang) * 14, py = Math.cos(st.ang) * 14;
    state.effects.push({ type: "ring", x: rx + px, y: ry + py, r: 6, maxR: 32, color: "#d6c3a5", life: 0.28, maxLife: 0.28 });
    state.effects.push({ type: "ring", x: rx - px, y: ry - py, r: 6, maxR: 32, color: "#f97316", life: 0.26, maxLife: 0.26 });
    const lx = rx + px * 1.15, ly = ry + py * 1.15, rrx = rx - px * 1.15, rry = ry - py * 1.15; if (!st.trailL) { st.trailL = { type: "wof_gas_trail", pts: [{ x: lx, y: ly }], dmg: Math.round(en.dmg * 0.34), tick: 0, life: 4.2, maxLife: 4.2 }; st.trailR = { type: "wof_gas_trail", pts: [{ x: rrx, y: rry }], dmg: Math.round(en.dmg * 0.34), tick: 0, life: 4.2, maxLife: 4.2 }; state.effects.push(st.trailL, st.trailR); } st.fireTick += dt; if (st.fireTick >= 0.04) { st.fireTick = 0; st.trailL.pts.push({ x: lx, y: ly }); st.trailR.pts.push({ x: rrx, y: rry }); st.trailL.life = 4.2; st.trailR.life = 4.2; }
    if (state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) < 58 && !st.hit) { st.hit = true; hurtPlayer(Math.round(en.dmg * 1.2)); }
  } else if (st.t < 1.18) {
    if (!st.jSfx) { st.jSfx = true; HFTFAudio.playSFX("dash"); }
    const targetA = state.player ? Math.atan2(state.player.y - en.y, state.player.x - en.x) : st.ang + 3.14159;
    const diff = Math.atan2(Math.sin(targetA - en.angle), Math.cos(targetA - en.angle));
    en.angle += Math.max(-9.0 * dt, Math.min(9.0 * dt, diff));
    en.x += Math.cos(en.angle) * 296 * dt; en.y += Math.sin(en.angle) * 296 * dt;
    state.effects.push({ type: "ring", x: en.x - Math.cos(en.angle) * 22, y: en.y - Math.sin(en.angle) * 22, r: 10, maxR: 42, color: "#cbd5e1", life: 0.26, maxLife: 0.26 });
  } else { en.wofState = null; en.attackCd = 0.12; }
}

function tickWofGasTrail(ef, dt) {
  if (!ef.pts || ef.pts.length < 2 || !state.player) return;
  ef.tick = (ef.tick || 0) - dt; if (ef.tick > 0) return;
  for (let i = 1; i < ef.pts.length; i++) {
    const a = ef.pts[i - 1], b = ef.pts[i], dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy || 1;
    const u = Math.max(0, Math.min(1, ((state.player.x - a.x) * dx + (state.player.y - a.y) * dy) / l2));
    if (Math.hypot(state.player.x - (a.x + u * dx), state.player.y - (a.y + u * dy)) < 16) { ef.tick = 0.35; hurtPlayer(ef.dmg); break; }
  }
}
function drawWofGasTrail(ctx, ef) {
  if (!ef.pts || ef.pts.length < 2) return;
  const t = performance.now() * 0.025, al = Math.min(1, ef.life * 1.8);
  ctx.save(); ctx.globalAlpha = al; ctx.lineCap = "round"; ctx.lineJoin = "miter";
  ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 15;
  ctx.beginPath(); ef.pts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)); ctx.stroke();
  ctx.strokeStyle = "#dc2966"; ctx.lineWidth = 11; ctx.stroke();
  ctx.strokeStyle = "#f97316"; ctx.lineWidth = 6; ctx.stroke();
  ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.5; ctx.stroke();
  for (let i = 1; i < ef.pts.length; i++) {
    const a = ef.pts[i - 1], b = ef.pts[i], ang = Math.atan2(b.y - a.y, b.x - a.x), nx = -Math.sin(ang), ny = Math.cos(ang);
    const jag = Math.sin(t + i * 2.5) * 7 + (i % 2 === 0 ? 6 : -6);
    ctx.fillStyle = i % 2 === 0 ? "#f97316" : "#facc15";
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo((a.x + b.x) * 0.5 + nx * jag, (a.y + b.y) * 0.5 + ny * jag); ctx.lineTo(b.x, b.y); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function runWofGasBurnout(en, st, dt) {
  const rearA = state.player ? Math.atan2(en.y - state.player.y, en.x - state.player.x) : (en.angle || 0);
  if (st.t < 0.55) {
    if (!st.sSfx) { st.sSfx = true; HFTFAudio.playSFX("dash"); }
    const driftA = rearA + st.side * 1.45;
    en.x += Math.cos(driftA) * 320 * dt; en.y += Math.sin(driftA) * 320 * dt;
    const diff = Math.atan2(Math.sin(rearA - en.angle), Math.cos(rearA - en.angle));
    en.angle += diff * Math.min(1, 9.5 * dt);
    state.effects.push({ type: "ring", x: en.x, y: en.y, r: 8, maxR: 34, color: "#d6c3a5", life: 0.24, maxLife: 0.24 });
  } else if (st.t < 1.75) {
    en.angle = rearA; en.x += (Math.random() - 0.5) * 4; en.y += (Math.random() - 0.5) * 4;
    st.fireTick += dt;
    if (st.fireTick >= 0.16) {
      st.fireTick = 0; const shootA = rearA + 3.14159, rx = en.x + Math.cos(shootA) * 34, ry = en.y + Math.sin(shootA) * 34;
      state.effects.push({ type: "ring", x: rx, y: ry, r: 10, maxR: 48, color: "#92400e", life: 0.28, maxLife: 0.28 });
      for (let k = -1; k <= 1; k++) {
        const a = shootA + k * 0.22 + (Math.random() - 0.5) * 0.12, isDirt = (k === 0 && Math.random() < 0.45);
        state.projectiles.push({ fromPlayer: false, shape: "boiling_glob", x: rx, y: ry, vx: Math.cos(a) * (isDirt ? 390 : 485), vy: Math.sin(a) * (isDirt ? 390 : 485), r: isDirt ? 9 : 7, dmg: Math.round(en.dmg * (isDirt ? 0.45 : 0.58)), color: isDirt ? "#78350f" : "#f97316", spawnBoilPool: !isDirt, life: 1.45 });
      }
    }
  } else { en.wofState = null; en.attackCd = 0.18; }
}

function runWof396Donut(en, st, dt) {
  if (!st.init396) { st.init396 = true; st.cx = en.x + Math.cos(st.spinAng + 1.57) * 115; st.cy = en.y + Math.sin(st.spinAng + 1.57) * 115; st.oa = Math.atan2(en.y - st.cy, en.x - st.cx); HFTFAudio.playSFX("dash"); }
  st.oa += 4.35 * dt; en.x = st.cx + Math.cos(st.oa) * 115; en.y = st.cy + Math.sin(st.oa) * 115;
  en.angle = st.oa + 1.85;
  const rx = en.x - Math.cos(en.angle) * 24, ry = en.y - Math.sin(en.angle) * 24, px = -Math.sin(en.angle) * 16, py = Math.cos(en.angle) * 16;
  if (!st.trailL) { st.trailL = { type: "wof_gas_trail", pts: [{ x: rx + px, y: ry + py }], dmg: Math.round(en.dmg * 0.36), tick: 0, life: 4.2, maxLife: 4.2 }; st.trailR = { type: "wof_gas_trail", pts: [{ x: rx - px, y: ry - py }], dmg: Math.round(en.dmg * 0.36), tick: 0, life: 4.2, maxLife: 4.2 }; state.effects.push(st.trailL, st.trailR); }
  st.sparkTick += dt; if (st.sparkTick >= 0.05) { st.sparkTick = 0; st.trailL.pts.push({ x: rx + px, y: ry + py }); st.trailR.pts.push({ x: rx - px, y: ry - py }); state.effects.push({ type: "ring", x: rx, y: ry, r: 10, maxR: 42, color: "#d6c3a5", life: 0.25, maxLife: 0.25 }); }
  st.tick += dt; if (st.tick >= 0.3 && state.player && Math.hypot(state.player.x - en.x, state.player.y - en.y) < 96) { st.tick = 0; hurtPlayer(Math.round(en.dmg * 1.1)); state.shake = 12; }
  if (st.t >= 1.5) { en.wofState = null; en.attackCd = 0.2; }
}





function updateWheelOfFortuneAI(en, ang, dist, dt) { if (en.r < 44) en.r = 44;
  const diff = Math.atan2(Math.sin(ang - (en.angle || 0)), Math.cos(ang - (en.angle || 0)));
  en.angle = (en.angle || 0) + Math.max(-3.4 * dt, Math.min(3.4 * dt, diff));
  if (en.wofWindup > 0) {
    en.wofWindup -= dt;
    if (en.wofWindup <= 0 && en.wofPending) { const mv = en.wofPending; en.wofPending = null; execWheelOfFortuneMove(en, mv, ang, dist); }
    return;
  }
  if (!en.wofState && en.attackCd <= 0 && !state.testManualMoves) {
    const mvs = [{ id: "wof_ram", label: "WHEEL OF FORTUNE: SUPERSONIC MAP-CUT RAM!", windup: 1.1 }, { id: "wof_gas", label: "HIGH-PRESSURE GASOLINE!", windup: 0.45 }, { id: "wof_cliff", label: "CLIFFSIDE WALL-CLIMB SMASH!", windup: 0.55 }, { id: "wof_burnout", label: "SCORCHING DONUT BURNOUT!", windup: 0.6 }];
    const mv = mvs[Math.floor(Math.random() * 4)]; en.wofPending = mv; en.wofWindup = mv.windup; en.attackCd = 1.96; addFloater(en.x, en.y - 34, mv.label, "#f97316");
  }
}



function applyComboBreakLaunch(p, en) {
  if (!p) return;
  if (typeof state !== "undefined") state.combo = 0;
  p.barrageTimer = 0; p.standExtend = 0; p.windupTask = null;
  const pushAng = Math.atan2(p.y - en.y, p.x - en.x);
  p.cbVx = Math.cos(pushAng) * 920; p.cbVy = Math.sin(pushAng) * 920; p.cbTimer = 0.26;
  p.invuln = Math.max(p.invuln || 0, 0.28);
  HFTFAudio.playSFX("ult_drop");
  [225, 196, 105].forEach((mr, i) => state.effects.push({ type: "ring", x: en.x, y: en.y, r: 16, maxR: mr, color: i === 0 ? "#facc15" : (i === 1 ? "#f97316" : "#ffffff"), life: 0.44 - i * 0.06, maxLife: 0.44 - i * 0.06 }));
  addFloater(p.x, p.y - 26, "SHOCKWAVE KNOCKBACK!", "#facc15");
}

function forceTestBossComboBreak() {
  const b = (typeof state !== "undefined" && state.enemies) ? state.enemies.find(e => e.type === "boss" && e.hp > 0) : null;
  if (!b) return;
  b.breakawayCd = 7.0; b.comboHitsTaken = 0; b.stun = 0; b.superArmor = 0; b.wofState = null; b.dbmState = null;
  state.shake = 14;
  addFloater(b.x, b.y - (b.r || 24) - 24, "COMBO BREAK COUNTER!", "#facc15");
  if (state.player) applyComboBreakLaunch(state.player, b);
  const mvBtn = document.querySelector('#boss-test-toolbar button[onclick*="triggerManualBossMove"], #boss-test-toolbar button[onclick*="BossMove"]');
  if (mvBtn) mvBtn.click();
}






function drawDioBrandoModel(ctx, lReach, rReach, isBarr, standExtend) {
  const _dp = window._dio1Pose, isWry = !!(_dp && _dp.wryyy), cb = (_dp && _dp.cape) ? 2.1 : 1.0, t = performance.now() * (0.012 * cb), wv = Math.sin(t) * (4.5 * cb);
  ctx.save(); if (_dp && _dp.tRot) ctx.rotate(_dp.tRot); if (_dp && _dp.kick !== undefined) { ctx.save(); ctx.rotate(_dp.kick); ctx.fillStyle = "#1e1b4b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.roundRect(2, -4, 24, 9.5, 4.2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(22, -4.5); ctx.lineTo(35, -3.5); ctx.quadraticCurveTo(39, -7, 36, -9); ctx.lineTo(32, -5.5); ctx.lineTo(34, 4.5); ctx.lineTo(22, 4.8); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = "rgba(0,0,0,0.42)"; ctx.beginPath(); ctx.ellipse(isWry ? -9 : -3, 4, 24, 22, 0, 0, 6.283); ctx.fill();
  if (isWry) { ctx.translate(-7, 0); ctx.scale(1.10, 0.94); }
  const cG = ctx.createLinearGradient(-4, 0, -35, 0); cG.addColorStop(0, "#5b21b6"); cG.addColorStop(0.55, "#7c3aed"); cG.addColorStop(1, "#3b0796");
  ctx.fillStyle = cG; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-4, -18); ctx.quadraticCurveTo(-20, -22 + wv * 0.6, -36, -16 + wv); ctx.quadraticCurveTo(-29, 0, -35, 15 - wv); ctx.quadraticCurveTo(-19, 21 - wv * 0.6, -4, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
  new Array(-1, 1).forEach(sd => {
    const rch = _dp ? (sd < 0 ? _dp.lExt : _dp.rExt) : (sd < 0 ? (lReach || 5) : (rReach || 5)), wy = sd * 18.5, aRot = _dp ? (sd < 0 ? (_dp.lRot || 0) : (_dp.rRot || 0)) : 0;
    ctx.save(); if (aRot) { ctx.translate(-2, wy); ctx.rotate(aRot); ctx.translate(2, -wy); }
    ctx.fillStyle = "#9f1239"; ctx.strokeStyle = "#4c0519"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.roundRect(-1, wy - 5.2, 12 + rch, 10.4, 4.8); ctx.fill(); ctx.stroke();
    if (!(_dp && _dp.buried && sd > 0)) { ctx.fillStyle = (_dp && _dp.frost) ? "#bae6fd" : "#f8fafc"; ctx.fillRect(9 + rch, wy - 4.6, 4.8, 9.2); ctx.fillStyle = (_dp && _dp.frost) ? "#e0f2fe" : (isWry && sd > 0 ? "#fecaca" : "#fef3c7"); ctx.strokeStyle = (_dp && _dp.frost) ? "#0284c7" : (isWry ? "#dc2966" : "#78350f"); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(16 + rch, wy, 4.8, 0, 6.283); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  });
  const vG = ctx.createLinearGradient(-11, -18, 12, 18);
  vG.addColorStop(0, "#1c120e"); vG.addColorStop(0.5, "#3f2a21"); vG.addColorStop(1, "#1c120e");
  ctx.fillStyle = vG; ctx.strokeStyle = "#0f0907"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-11, -18, 23, 36, 9); ctx.fill(); ctx.stroke();
  [-1, 1].forEach(sd => {
    const shG = ctx.createRadialGradient(2, sd * 16.5, 2, 1, sd * 16.5, 11);
    shG.addColorStop(0, "#be123c"); shG.addColorStop(1, "#701a3c");
    ctx.fillStyle = shG; ctx.strokeStyle = "#4c0519"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(1, sd * 16.5, 11, 8.2, sd * 0.18, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  ctx.fillStyle = "#d6b384"; ctx.fillRect(5, -4, 6, 8);
  ctx.fillStyle = "#dc2966"; ctx.beginPath(); ctx.arc(7.5, 0, 3.2, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#facc15"; [-7, -1, 5].forEach(bx => { ctx.beginPath(); ctx.arc(bx, -8.2, 2.1, 0, 6.283); ctx.arc(bx, 8.2, 2.1, 0, 6.283); ctx.fill(); });
  ctx.fillStyle = "#6d28d9"; ctx.strokeStyle = "#2e1096"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.ellipse(1, 0, 10, 14.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fef3c7"; ctx.beginPath(); ctx.arc(5.5, 0, 7.5, 0, 6.283); ctx.fill(); ctx.fillStyle = "#ef4444"; ctx.fillRect(9.2, -3.5, 2.6, 2.2); ctx.fillRect(9.2, 1.3, 2.6, 2.2); ctx.fillStyle = "#fca5a5"; ctx.fillRect(10.2, -3.0, 1.1, 1.1); ctx.fillRect(10.2, 1.8, 1.1, 1.1); ctx.fillStyle = "#e6c79c"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.0; ctx.beginPath(); ctx.moveTo(11.5, -1.3); ctx.lineTo(14.5, 0); ctx.lineTo(11.5, 1.3); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let p = -2; p <= 2; p++) {
    const pw = Math.sin(t * 1.1 + p) * 2.4; ctx.fillStyle = p % 2 === 0 ? "#fde047" : "#eab308"; ctx.strokeStyle = "#854d0e"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-4, p * 2.6); ctx.quadraticCurveTo(-15, p * 5.2 + wv * 0.5 + pw, -26, p * 4 + wv * 0.85 - pw); ctx.lineTo(-9, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  for (let h = -4; h <= 4; h++) {
    const lkW = Math.sin(t * 0.9 + h) * 1.4; ctx.fillStyle = h % 2 === 0 ? "#fde047" : "#eab308"; ctx.strokeStyle = "#854d0e"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(8, h * 1.8); ctx.quadraticCurveTo(0, h * 3.8 + lkW, -11, h * 3.1 - lkW); ctx.lineTo(2, h * 0.9); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

function drawJonathanBodyLayer(ctx, lPunch, rPunch) { ctx.save(); const tG = ctx.createLinearGradient(-12, -20, 12, 20); tG.addColorStop(0, "#1e3a8a"); tG.addColorStop(0.5, "#2596eb"); tG.addColorStop(1, "#1d4ed8"); ctx.fillStyle = tG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-12, -20, 24, 40, 8.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "rgba(191,219,254,0.45)"; ctx.fillRect(-10, -2.5, 22, 5); [-1, 1].forEach(sd => { ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#291206"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.ellipse(0, sd * 18.5, 10.5, 8.2, sd * 0.15, 0, 6.283); ctx.fill(); ctx.stroke(); }); ctx.fillStyle = "#e2b487"; ctx.beginPath(); ctx.arc(5, 0, 7.4, 0, 6.283); ctx.fill(); for (let h = -4; h <= 4; h++) { ctx.fillStyle = h % 2 === 0 ? "#1d4ed8" : "#1e3a8a"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(8, h * 1.8); ctx.quadraticCurveTo(-1, h * 3.9, -12, h * 3.1); ctx.lineTo(1, h * 0.9); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.restore(); }

function drawJonathanZoomArm(ctx, reach, alpha) { ctx.save(); ctx.globalAlpha = alpha; const gEnd = Math.max(46, reach - 14), armG = ctx.createLinearGradient(16, -8, gEnd, 8); armG.addColorStop(0, "#b88456"); armG.addColorStop(0.5, "#e2b487"); armG.addColorStop(1, "#cfa072"); ctx.fillStyle = armG; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(16, -6.5, gEnd - 16, 13, 6); ctx.fill(); ctx.stroke(); const fStart = Math.max(26, gEnd - 30); ctx.fillStyle = "#7c3f1d"; ctx.strokeStyle = "#291206"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(fStart, -7.2, gEnd - fStart, 14.4, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#c27c48"; ctx.fillRect(fStart - 2, -8, 6.5, 16); ctx.strokeRect(fStart - 2, -8, 6.5, 16); ctx.fillStyle = "#3b1d0e"; ctx.beginPath(); ctx.roundRect(gEnd - 2, -6.8, 12, 13.6, 3.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#facc15"; [-4.5, -1.5, 1.5, 4.5].forEach(sy => { ctx.beginPath(); ctx.arc(gEnd + 6.5, sy, 1.45, 0, 6.283); ctx.fill(); }); ctx.fillStyle = "#e2b487"; ctx.beginPath(); ctx.roundRect(gEnd + 9, -5.5, 6, 11, 2.5); ctx.fill(); ctx.restore(); }

function drawJonathanStyledArm(ctx, x0, y0, len) { ctx.save(); const armG = ctx.createLinearGradient(x0, y0 - 5, x0 + len, y0 + 5); armG.addColorStop(0, "#b88456"); armG.addColorStop(0.5, "#e2b487"); armG.addColorStop(1, "#cfa072"); ctx.fillStyle = armG; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.roundRect(x0, y0 - 4.4, len, 8.8, 4.2); ctx.fill(); ctx.stroke(); const gLen = Math.min(len * 0.52, 13), gx = x0 + len - gLen; ctx.fillStyle = "#7c3f1d"; ctx.beginPath(); ctx.roundRect(gx, y0 - 4.8, gLen, 9.6, 2.8); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#c27c48"; ctx.fillRect(gx - 1.5, y0 - 5.3, 3.6, 10.6); ctx.fillStyle = "#3b1d0e"; ctx.beginPath(); ctx.roundRect(x0 + len - 2, y0 - 4.6, 7.5, 9.2, 2.6); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#facc15"; [-2.8, -0.9, 1.0, 2.9].forEach(sy => { ctx.beginPath(); ctx.arc(x0 + len + 2.8, y0 + sy, 1.05, 0, 6.283); ctx.fill(); }); ctx.fillStyle = "#e2b487"; ctx.beginPath(); ctx.roundRect(x0 + len + 4.5, y0 - 3.6, 3.5, 7.2, 1.8); ctx.fill(); ctx.restore(); }



function drawTarkusUpdatedModel(ctx, en) { const t = performance.now() * 0.008, stride = Math.sin(t * 1.4) * 3.5; if (en) { const act = (en.standExtend > 0 || (en.activeMove && en.activeMove.timer > 0)); if (act && !en._tkSw) { en._tkSw = true; en._tkStep = ((en._tkStep || 0) % 3) + 1; } else if (!act) { en._tkSw = false; } } const step = (en && en._tkStep) || 1, pr = (en && en.standExtend > 0) ? Math.max(0, Math.min(1, 1 - en.standExtend / 0.36)) : ((en && en.activeMove && en.activeMove.timer > 0) ? Math.max(0, Math.min(1, 1 - en.activeMove.timer / 0.36)) : 0); let swing = 0, thrust = 0, arcS = 0, arcE = 0, ccw = false; if (en && en.windup > 0) { swing = step === 2 ? 1.55 : -1.55; } else if (pr > 0.01) { if (step === 1) { swing = -1.35 + Math.sin(Math.min(1, pr * 1.35) * 1.5708) * 2.96; arcS = -1.35; arcE = swing; } else if (step === 2) { swing = 1.96 - Math.sin(Math.min(1, pr * 1.35) * 1.5708) * 2.95; arcS = 1.96; arcE = swing; ccw = true; } else { swing = -0.35 * (1 - pr); thrust = Math.sin(pr * 3.14159) * 32; } } ctx.save(); ctx.scale(1.22, 1.22); ctx.fillStyle = "rgba(0,0,0,0.48)"; ctx.beginPath(); ctx.ellipse(-2, 4, 24, 28, 0, 0, 6.283); ctx.fill(); ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#2b0505"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-9, -17); ctx.quadraticCurveTo(-29, -11 + Math.sin(t) * 3, -34, 0); ctx.quadraticCurveTo(-29, 11 - Math.sin(t) * 3, -9, 17); ctx.closePath(); ctx.fill(); ctx.stroke(); const wyL = -21.5 - stride * 0.4; ctx.fillStyle = "#d8b384"; ctx.strokeStyle = "#291507"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-2, wyL - 4.5, 16, 9, 4.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(10, wyL - 4.8, 7.5, 9.6, 2.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#e2b487"; ctx.beginPath(); ctx.arc(19.5, wyL, 4.2, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#334155"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(-11, -18, 22, 36, 8); ctx.fill(); ctx.stroke(); const cG = ctx.createLinearGradient(-8, -15, 12, 15); cG.addColorStop(0, "#5c2b14"); cG.addColorStop(0.5, "#b89634"); cG.addColorStop(1, "#6e3418"); ctx.fillStyle = cG; ctx.strokeStyle = "#291206"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(-8, -15, 19, 30, 6); ctx.fill(); ctx.stroke(); [-1, 1].forEach(sd => { ctx.fillStyle = cG; ctx.strokeStyle = "#1c0a03"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(-1, sd * 18.5, 10.5, 7.2, sd * 0.15, 0, 6.283); ctx.fill(); ctx.stroke(); }); ctx.fillStyle = "#9a4e26"; ctx.strokeStyle = "#1c0a03"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(1, 0, 10.2, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#cbd5e1"; ctx.fillRect(-6, -2.2, 14, 4.4); [-1, 1].forEach(sd => { ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(1, sd * 9.5); ctx.quadraticCurveTo(-5, sd * 21.5, 8, sd * 23.5); ctx.quadraticCurveTo(2, sd * 15, 5, sd * 9.5); ctx.closePath(); ctx.fill(); ctx.stroke(); }); ctx.save(); ctx.translate(1 + thrust * 0.55, 20.5 - thrust * 0.2); ctx.rotate(0.35 + swing); ctx.fillStyle = "#d8b384"; ctx.strokeStyle = "#291507"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-2, -4.5, 16, 9, 4.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(9, -4.8, 7.5, 9.6, 2.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#78350f"; ctx.fillRect(14, -2.2, 7, 4.4); ctx.fillStyle = "#475596"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6; ctx.fillRect(20, -11, 5, 22); ctx.strokeRect(20, -11, 5, 22); ctx.fillStyle = "#e2b487"; ctx.beginPath(); ctx.arc(17.5, 0, 4.6, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(25, -5.5); ctx.lineTo(71, -3.5); ctx.lineTo(81, 0); ctx.lineTo(71, 3.5); ctx.lineTo(25, 5.5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#334155"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(27, 0); ctx.lineTo(96, 0); ctx.stroke(); if (pr > 0.05 && step !== 3) { drawTarkusRiggedSlash(ctx, 74, arcS * 0.85, arcE * 0.85, 0.92); } else if (thrust > 6) { ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(79, 0); ctx.lineTo(79 + thrust, 0); ctx.stroke(); } ctx.restore(); ctx.restore(); }

function drawTarkusRiggedSlash(ctx, r, a0, a1, alpha) { const steps = 16, dir = a1 >= a0 ? 1 : -1, span = Math.abs(a1 - a0); if (span < 0.05) return; ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = "rgba(127,29,29,0.55)"; ctx.beginPath(); for (let i = 0; i <= steps; i++) { const t = i / steps, a = a0 + dir * span * t, w = Math.sin(t * 3.14159) * 22 + (i % 2 === 0 ? 7 : -3), rr = r + w * 0.96; i === 0 ? ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } for (let i = steps; i >= 0; i--) { const t = i / steps, a = a0 + dir * span * t, rr = r - Math.sin(t * 3.14159) * 14; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); for (let i = 0; i <= steps; i++) { const t = i / steps, a = a0 + dir * span * t, rr = r + Math.sin(t * 3.14159) * 6 + (i % 2 === 0 ? 4 : -1); i === 0 ? ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } for (let i = steps; i >= 0; i--) { const t = i / steps, a = a0 + dir * span * t, rr = r - Math.sin(t * 3.14159) * 4; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); }

function updateIronChainReturn(pr) { if (pr.shape !== "iron_chain" || pr.reelingPlayer || !pr.owner || pr.owner.hp <= 0) return; const dOwn = Math.hypot(pr.owner.x - pr.x, pr.owner.y - pr.y); if (!pr.retracting && (dOwn > 380 || pr.life < 0.78 || pr.x <= 24 || pr.x >= canvas.width - 24 || pr.y <= 96 || pr.y >= canvas.height - 118)) { pr.retracting = true; pr.life = 0.78; } if (pr.retracting) { if (dOwn < 36) { pr.life = 0; return; } const ra = Math.atan2(pr.owner.y - pr.y, pr.owner.x - pr.x); pr.vx = Math.cos(ra) * 980; pr.vy = Math.sin(ra) * 980; pr.x = Math.max(8, Math.min(canvas.width - 8, pr.x)); pr.y = Math.max(8, Math.min(canvas.height - 8, pr.y)); } }








function drawBrufordHairLash(ctx, ef, progress, alpha) { const bx = ef.owner ? (ef.owner.x - Math.cos(ef.owner.angle || 0) * 14) : ef.x1, by = ef.owner ? (ef.owner.y - Math.sin(ef.owner.angle || 0) * 14) : ef.y1, ext = Math.min(1, progress * 2.4), tx = bx + (ef.x2 - bx) * ext, ty = by + (ef.y2 - by) * ext, perp = Math.atan2(ty - by, tx - bx) + 1.5708, t = performance.now() * 0.025; ctx.save(); ctx.globalAlpha = Math.min(1, alpha * 1.4); ctx.shadowColor = "#7e22ce"; ctx.shadowBlur = 16; for (let s = -3; s <= 3; s++) { ctx.strokeStyle = s % 2 === 0 ? "#090d16" : "#3b0796"; ctx.lineWidth = (5.4 - Math.abs(s) * 0.5) * Math.max(0.45, alpha); ctx.beginPath(); for (let st = 0; st <= 14; st++) { const u = st / 14, arch = Math.sin(u * 3.14159) * (s * 14), wv = Math.sin(u * 9.42 - t + s * 1.3) * (8 * (1 - u * 0.45)), px = bx + (tx - bx) * u + Math.cos(perp) * (arch + wv + s * 2.5), py = by + (ty - by) * u + Math.sin(perp) * (arch + wv + s * 2.5); st === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); } ctx.stroke(); } ctx.restore(); } function drawPlayerHairSnareWrap(ctx, p) { const b = p && p.brufordSnaredBy; if (!b) return; if (b.hp <= 0 || b.windup > 0 || b.activeMove) { p.brufordSnaredBy = null; return; } const t = performance.now() * 0.015, bx = b.x - Math.cos(b.angle || 0) * 14, by = b.y - Math.sin(b.angle || 0) * 14; ctx.save(); ctx.shadowColor = "#7e22ce"; ctx.shadowBlur = 14; [-1, 1].forEach(sd => { ctx.strokeStyle = sd < 0 ? "#090d16" : "#3b0796"; ctx.lineWidth = 4.2; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo((bx + p.x) * 0.5, (by + p.y) * 0.5 + sd * 24 + Math.sin(t) * 6, p.x, p.y); ctx.stroke(); }); for (let c = 0; c < 4; c++) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(c * 0.78 + t * 0.35); ctx.strokeStyle = c % 2 === 0 ? "#090d16" : "#581c87"; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.ellipse(0, 0, 21, 11, 0, 0, 6.283); ctx.stroke(); ctx.restore(); } ctx.restore(); }


function drawPlayerHairSnareWrap(ctx, p) { const b = p && p.brufordSnaredBy; if (!b) return; if (b.hp <= 0) { p.brufordSnaredBy = null; p.stun = 0; p.hitstun = 0; return; } if (p.snareX === undefined) { p.snareX = p.x; p.snareY = p.y; } p.x = p.snareX; p.y = p.snareY; p.stun = 0.18; p.hitstun = 0.18; const ang = Math.atan2(p.y - b.y, p.x - b.x), d = Math.hypot(p.x - b.x, p.y - b.y); b.angle = ang; if (d > b.r + p.r + 34) { b.x += Math.cos(ang) * 340 * 0.016; b.y += Math.sin(ang) * 340 * 0.016; } else { p.brufordSnaredBy = null; p.snareX = undefined; p.stun = 0; p.hitstun = 0; b.standExtend = 0.36; state.shake = 12; HFTFAudio.playSFX("m1_heavy"); state.effects.push({ type: "pluck_slash", x: b.x, y: b.y, angle: ang, r: b.r + 78, life: 0.36, maxLife: 0.36 }); hurtPlayer(Math.round(b.dmg * 1.15)); addFloater(p.x, p.y - 28, "SNARE BROKEN!", "#a855f7"); return; } const t = performance.now() * 0.015, bx = b.x - Math.cos(ang) * 14, by = b.y - Math.sin(ang) * 14; ctx.save(); ctx.shadowColor = "#7e22ce"; ctx.shadowBlur = 14; [-1, 1].forEach(sd => { ctx.strokeStyle = sd < 0 ? "#090d16" : "#3b0796"; ctx.lineWidth = 4.2; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo((bx + p.x) * 0.5, (by + p.y) * 0.5 + sd * 24 + Math.sin(t) * 6, p.x, p.y); ctx.stroke(); }); for (let c = 0; c < 4; c++) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(c * 0.78 + t * 0.35); ctx.strokeStyle = c % 2 === 0 ? "#090d16" : "#581c87"; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.ellipse(0, 0, 21, 11, 0, 0, 6.283); ctx.stroke(); ctx.restore(); } ctx.restore(); }











function emitBrufordPursuitVfx(en, stage, ang) { const bx = en.x - Math.cos(ang) * 18, by = en.y - Math.sin(ang) * 18; if (stage === 1) { if (Math.random() < 0.55) state.effects.push({ type: "ring", x: en.x, y: en.y, r: 52, maxR: 12, color: "#a855f7", life: 0.22, maxLife: 0.22 }); if (Math.random() < 0.45 && state.propDebris) state.propDebris.push({ x: bx, y: by, vx: -Math.cos(ang) * 95 + (Math.random() - 0.5) * 70, vy: -Math.sin(ang) * 95 + (Math.random() - 0.5) * 70, r: 4.5, color: "#92400e", life: 0.32, maxLife: 0.32 }); } else { if (Math.random() < 0.96) state.effects.push({ type: "ring", x: bx, y: by, r: 8, maxR: 34, color: "#7e22ce", life: 0.2, maxLife: 0.2 }); if (state.propDebris) for (let d = 0; d < 2; d++) state.propDebris.push({ x: bx + (Math.random() - 0.5) * 18, y: by + (Math.random() - 0.5) * 18, vx: -Math.cos(ang) * (150 + Math.random() * 110) + (Math.random() - 0.5) * 130, vy: -Math.sin(ang) * (150 + Math.random() * 110) + (Math.random() - 0.5) * 130, r: 4 + Math.random() * 3.5, color: d === 0 ? "#92400e" : "#d6b384", life: 0.38, maxLife: 0.38 }); } } function triggerBrufordCrashImpact(en) { en.activeMove.timer = 0; en.superArmor = 0; en.stun = 0.95; state.shake = 18; HFTFAudio.playSFX("ult_drop"); [125, 85, 48].forEach((mr, i) => state.effects.push({ type: "ring", x: en.x, y: en.y, r: 14, maxR: mr, color: i === 0 ? "#a855f7" : (i === 1 ? "#e2e8f0" : "#78350f"), life: 0.42 - i * 0.05, maxLife: 0.42 - i * 0.05 })); if (state.propDebris) for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283 + Math.random() * 0.3, s = 140 + Math.random() * 210; state.propDebris.push({ x: en.x, y: en.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 4 + Math.random() * 4, color: i % 3 === 0 ? "#96748b" : (i % 3 === 1 ? "#92400e" : "#a855f7"), life: 0.5, maxLife: 0.5 }); } addFloater(en.x, en.y - 34, "WALL CRASH! STUNNED!", "#a855f7"); }



window.addEventListener("keydown", e => { if (e.key !== "F8" || typeof canvas === "undefined") return; const frames = [], grab = () => { const c = document.createElement("canvas"); c.width = 480; c.height = 300; const cx2 = c.getContext("2d"); cx2.drawImage(canvas, 0, 0, 480, 300); const b = (state.enemies || []).find(e => e && e.hp > 0); const p = state.player || {}; const hud = `W${state.wave||1} | HP:${b?Math.round(b.hp)+"/"+b.maxHp:"-"} | ST:${b?(b.vcState||b.weapon||"-"):"-"} | MV:${b&&b.vcMove?(b.vcMove.kind+":"+(b.vcMove.phase||"")):"-"} | PSTUN:${(p.stun||0).toFixed(1)} | KB:${Math.round(Math.hypot(p.kbVx||0,p.kbVy||0))}`; cx2.fillStyle = "rgba(9,13,22,0.82)"; cx2.fillRect(4, 278, 472, 18); cx2.fillStyle = "#38bdf8"; cx2.font = "bold 10px monospace"; cx2.fillText(hud, 8, 290); frames.push(c); if (frames.length < 4) setTimeout(grab, 130); else { const out = document.createElement("canvas"); out.width = 996; out.height = 960; const g = out.getContext("2d"); frames.forEach((f, i) => g.drawImage(f, (i % 2) * 480, Math.floor(i / 2) * 300)); const a = document.createElement("a"); const url = out.toDataURL("image/jpeg", 0.78); saveFeedbackToBacklog(url); } }; grab(); });

function drawBrufordAllyModel(ctx, armReach, isCharging, customSwing) { const t = performance.now() * 0.012, hw = Math.sin(t) * 4.5, bObj = (typeof state !== "undefined" && state.enemies) ? state.enemies.find(e => e.weapon === "hair" && e.hp > 0) : null, ext = bObj ? (bObj.standExtend || 0) : 0, wnd = bObj ? (bObj.windup || 0) : 0, maxE = (bObj && bObj.maxStandExtend) ? bObj.maxStandExtend : 0.44, prog = ext > 0 ? Math.min(1, Math.max(0, 1 - ext / maxE)) : 0, dynSw = ext > 0 ? (-1.96 + Math.sin(Math.min(1, prog * 1.25) * 1.5708) * 3.10) : ((wnd > 0 && bObj && bObj.queuedMove && bObj.queuedMove.id !== "bruford_hair_snare") ? -1.96 : null), autoSw = isCharging ? -1.55 : (armReach > 11 ? (-1.55 + Math.sin(Math.min(1, Math.max(0, (armReach - 9) / 7)) * 3.14159) * 2.90) : -0.35), sw = dynSw !== null ? dynSw : (customSwing !== null ? customSwing : autoSw); ctx.save(); ctx.scale(1.18, 1.18); ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(-2, 4, 24, 24, 0, 0, 6.283); ctx.fill(); for (let h = -6; h <= 6; h++) { const w1 = Math.sin(t * 1.1 + h * 0.8) * 5, w2 = Math.cos(t * 0.9 - h * 0.7) * 5.5; ctx.fillStyle = h % 2 === 0 ? "#090d16" : "#1e293b"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, h * 2.2); ctx.bezierCurveTo(-14, h * 5.4 + w1, -26, h * 6.2 - w2, -37, h * 4 + w1); ctx.quadraticCurveTo(-20, h * 2.1, -6, h * 0.9); ctx.closePath(); ctx.fill(); ctx.stroke(); } [-1, 1].forEach(sd => { const wy = sd * 19.5; ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(-1, wy - 4.5, 16, 9, 4.2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#0f172a"; ctx.fillRect(10, wy - 4.7, 5.5, 9.4); ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(17.5, wy, 4.1, 0, 6.283); ctx.fill(); ctx.stroke(); }); const tG = ctx.createLinearGradient(-11, -17, 12, 17); tG.addColorStop(0, "#1e1b4b"); tG.addColorStop(0.55, "#4c1d95"); tG.addColorStop(1, "#312e81"); ctx.fillStyle = tG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.roundRect(-11, -17, 22, 34, 8.5); ctx.fill(); ctx.stroke(); [-1, 1].forEach(sd => { const pG = ctx.createRadialGradient(2, sd * 18, 2, 0, sd * 18, 12); pG.addColorStop(0, "#96748b"); pG.addColorStop(0.6, "#1e293b"); pG.addColorStop(1, "#090d16"); ctx.fillStyle = pG; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(-1, sd * 18, 11.5, 8.2, sd * 0.14, 0, 6.283); ctx.fill(); ctx.stroke(); }); ctx.strokeStyle = "#78350f"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-8, -15); ctx.lineTo(9, 6); ctx.stroke(); ctx.fillStyle = "#facc15"; [-4, 0, 4].forEach(s => { ctx.beginPath(); ctx.arc(s, s * 1.1 - 4, 1.5, 0, 6.283); ctx.fill(); }); ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(5.5, 0, 6.8, 0, 6.283); ctx.fill(); for (let c = -4; c <= 4; c++) { const cw = Math.sin(t * 1.2 + c) * 1.8; ctx.fillStyle = c % 2 === 0 ? "#090d16" : "#1e293b"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(7, c * 1.5); ctx.bezierCurveTo(1, c * 3.8 + cw, -6, c * 4.4 - cw, -14, c * 3.2 + cw); ctx.quadraticCurveTo(-4, c * 1.6, 2, c * 0.7); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.1; ctx.beginPath(); ctx.moveTo(7.5, -5.2); ctx.lineTo(10, -2.2); ctx.lineTo(8, 0); ctx.lineTo(10, 2.2); ctx.lineTo(7.5, 5.2); ctx.stroke();  ctx.save(); ctx.translate(4, 0); ctx.rotate(sw); ctx.strokeStyle = "#090d16"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, -3); ctx.quadraticCurveTo(8, -12 + hw * 0.35, 25, 0); ctx.stroke(); ctx.fillStyle = "#78350f"; ctx.fillRect(21, -2, 7, 4); ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.roundRect(28, -8.5, 5, 17, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.moveTo(33, -3.5); ctx.lineTo(75, -3.5); ctx.lineTo(83, 0); ctx.lineTo(75, 3.5); ctx.lineTo(33, 3.5); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(35, 0); ctx.lineTo(73, 0); ctx.stroke(); ctx.restore(); ctx.restore(); }

function updateBrufordHairSnare(dt) { const p = state.player, b = p && p.brufordSnaredBy; if (!b) return; b.invisTimer = 0; b.submerged = false; b.alpha = 1; b.queuedMove = null; b.pendingMove = null; if (b.hp <= 0) { p.brufordSnaredBy = null; p.snareInit = false; p.stun = 0; p.hitstun = 0; return; } if (!p.snareInit) { p.snareInit = true; p.snareX = p.x; p.snareY = p.y; p.snareHold = 2.96; p.snareCharge = 0; p.snareCharging = false; p.snareImpact = 0; b.snareCastX = Math.max(96, Math.min(canvas.width - 96, b.x || p.x)); b.snareCastY = Math.max(115, Math.min(canvas.height - 115, b.y || p.y)); } p.x = p.snareX; p.y = p.snareY; p.stun = 0.25; p.hitstun = 0.25; const ang = Math.atan2(p.y - b.y, p.x - b.x), d = Math.hypot(p.x - b.x, p.y - b.y); b.angle = ang; b.attackCd = 2.96; if (p.snareHold > 0) { b.x = b.snareCastX; b.y = b.snareCastY; b.windup = 0; b.activeMove = null; p.snareHold -= dt; return; } if (!p.snareCharging) { p.snareCharging = true; p.snareCharge = 0.45; HFTFAudio.playSFX("dash"); } if (p.snareCharge > 0) { p.snareCharge -= dt; b.windup = 0.45; b.queuedMove = { id: "bruford_snare_cleave" }; if (Math.random() < 0.5) state.effects.push({ type: "ring", x: b.x, y: b.y, r: 58, maxR: 12, color: "#a855f7", life: 0.24, maxLife: 0.24 }); return; } if (d > b.r + p.r + 42 && !p.snareImpact) { b.x += Math.cos(ang) * 900 * dt; b.y += Math.sin(ang) * 900 * dt; b.windup = 0.2; b.queuedMove = { id: "bruford_snare_cleave" }; if (Math.random() < 0.55) state.effects.push({ type: "ring", x: b.x, y: b.y, r: 10, maxR: 44, color: "#7e22ce", life: 0.22, maxLife: 0.22 }); return; } if (!p.snareImpact) { p.snareImpact = 0.14; b.windup = 0; b.standExtend = 0.36; b.maxStandExtend = 0.36; return; } b.standExtend = Math.max(0, (b.standExtend || 0) - dt); p.snareImpact -= dt; if (p.snareImpact > 0) return; p.brufordSnaredBy = null; p.snareInit = false; p.snareImpact = 0; p.stun = 0; p.hitstun = 0; b.activeMove = null; b.queuedMove = null; b.pendingMove = null; b.attackCd = 2.96; state.shake = 12; HFTFAudio.playSFX("m1_heavy"); state.effects.push({ type: "pluck_slash", x: b.x, y: b.y, angle: ang, r: b.r + 78, life: 0.36, maxLife: 0.36 }); hurtPlayer(Math.round(b.dmg * 1.15)); addFloater(p.x, p.y - 28, "SNARE BROKEN!", "#a855f7"); }

function drawBrufordVortex(ctx, ef, alpha) { const t = performance.now() * 0.025; ctx.save(); ctx.translate(ef.x, ef.y); ctx.shadowColor = "#7e22ce"; ctx.shadowBlur = 22; ctx.fillStyle = "rgba(88,28,135," + (0.20 * alpha) + ")"; ctx.beginPath(); ctx.arc(0, 0, ef.r, 0, 6.283); ctx.fill(); ctx.rotate(t); ctx.strokeStyle = "#090d16"; ctx.lineWidth = 10 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r * 0.94, 0, 4.7); ctx.stroke(); ctx.strokeStyle = "#9333ea"; ctx.lineWidth = 6 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r * 0.82, 1.1, 5.8); ctx.stroke(); ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 3.5 * alpha; ctx.beginPath(); ctx.arc(0, 0, ef.r, -0.8, 1.8); ctx.stroke(); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; ctx.strokeStyle = k % 2 === 0 ? "#090d16" : "#a855f7"; ctx.lineWidth = 3.2 * alpha; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 18, Math.sin(a) * 18); ctx.quadraticCurveTo(Math.cos(a + 0.5) * (ef.r * 0.96), Math.sin(a + 0.5) * (ef.r * 0.96), Math.cos(a + 0.95) * (ef.r + 12), Math.sin(a + 0.95) * (ef.r + 12)); ctx.stroke(); } ctx.restore(); }

function drawWangChanUpdatedModel(ctx, en) { const t = performance.now() * 0.01, isVialWind = !!(en && en.windup > 0 && en.queuedMove && en.queuedMove.id === "wang_vials"), isThrow = !!(en && en.standExtend > 0), wReach = isThrow ? 17 : (isVialWind ? 4 : 6); ctx.save(); ctx.fillStyle = "rgba(0,0,0,0.42)"; ctx.beginPath(); ctx.ellipse(-2, 4, 22, 24, 0, 0, 6.283); ctx.fill(); [-1, 1].forEach(sd => { ctx.save(); ctx.translate(2, sd * 20); ctx.rotate(isVialWind ? sd * -0.75 : (isThrow ? sd * 0.45 : 0)); ctx.fillStyle = "#ca8a04"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-2, -4.8, 12 + wReach, 9.6, 4.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#d6d3d1"; ctx.beginPath(); ctx.arc(11 + wReach, 0, 4.6, 0, 6.283); ctx.fill(); ctx.stroke(); if (isVialWind) { ctx.shadowColor = "#84cc16"; ctx.shadowBlur = 12; ctx.fillStyle = "#84cc16"; ctx.beginPath(); ctx.arc(15 + wReach, 0, 5.2, 0, 6.283); ctx.fill(); ctx.fillStyle = "#a855f7"; ctx.fillRect(19 + wReach, -2.2, 3.5, 4.4); ctx.shadowBlur = 0; } ctx.restore(); }); const tG = ctx.createLinearGradient(-13, -21, 13, 21); tG.addColorStop(0, "#854d0e"); tG.addColorStop(0.5, "#eab308"); tG.addColorStop(1, "#a19607"); ctx.fillStyle = tG; ctx.strokeStyle = "#422006"; ctx.lineWidth = 2.1; ctx.beginPath(); ctx.roundRect(-13, -21, 26, 42, 8.5); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#422006"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(4, -18); ctx.lineTo(4, 18); ctx.stroke(); [-11, -4, 4, 11].forEach(fy => { ctx.beginPath(); ctx.moveTo(1, fy); ctx.lineTo(7, fy); ctx.stroke(); }); ctx.fillStyle = "#1c1917"; [[-5, -14], [0, -17], [-6, -7], [-5, 14], [0, 17], [-6, 7]].forEach(([rx, ry]) => { ctx.beginPath(); ctx.arc(rx, ry, 3.4, 0, 6.283); ctx.fill(); }); ctx.fillStyle = "#d6d3d1"; ctx.beginPath(); ctx.arc(4, 0, 9.5, 0, 6.283); ctx.fill(); for (let h = -4; h <= 4; h++) { ctx.fillStyle = h % 2 === 0 ? "#f8fafc" : "#cbd5e1"; ctx.strokeStyle = "#475596"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(6, h * 2.1); ctx.lineTo(-14 - Math.abs(h), h * 3.8); ctx.lineTo(-1, h * 1.1); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.2; [-1, 1].forEach(sd => { ctx.beginPath(); ctx.moveTo(11, sd * 2.5); ctx.quadraticCurveTo(14, sd * 8, 9, sd * 13); ctx.stroke(); }); ctx.restore(); }

function drawToxicAcidPool(ctx, ef, alpha) { const t = performance.now() * 0.008; ctx.save(); ctx.globalAlpha = Math.min(0.92, alpha * 1.45); ctx.shadowColor = "#84cc16"; ctx.shadowBlur = 18; const g = ctx.createRadialGradient(ef.x, ef.y, 8, ef.x, ef.y, ef.r); g.addColorStop(0, "rgba(190,242,100,0.52)"); g.addColorStop(0.96, "rgba(101,196,13,0.38)"); g.addColorStop(1, "rgba(54,83,20,0.08)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, 6.283); ctx.fill(); ctx.strokeStyle = "#bef296"; ctx.lineWidth = 2.6; ctx.stroke(); for (let b = 0; b < 7; b++) { const ba = b * 0.9 + t * 0.25, bd = ef.r * (0.2 + ((b * 0.13) % 0.96)), br = 3.5 + Math.abs(Math.sin(t + b * 1.4)) * 5.5; ctx.fillStyle = b % 2 === 0 ? "rgba(217,249,157,0.75)" : "rgba(196,230,53,0.6)"; ctx.beginPath(); ctx.arc(ef.x + Math.cos(ba) * bd, ef.y + Math.sin(ba) * bd, br, 0, 6.283); ctx.fill(); } ctx.restore(); } function drawWangZombieModel(ctx, en) { const rch = en.standExtend > 0 ? 14 : 6; ctx.save(); [-1, 1].forEach(sd => { ctx.fillStyle = "#96a30d"; ctx.strokeStyle = "#1a2e05"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(0, sd * 14 - 3.8, 11 + rch, 7.6, 3.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#bef296"; ctx.beginPath(); ctx.arc(12 + rch, sd * 14, 3.6, 0, 6.283); ctx.fill(); }); ctx.fillStyle = "#1c1917"; ctx.strokeStyle = "#396314"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(-10, -14, 20, 28, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#96a30d"; ctx.beginPath(); ctx.arc(4, 0, 8, 0, 6.283); ctx.fill(); ctx.fillStyle = "#ef4444"; ctx.fillRect(7.5, -3.5, 2.5, 2); ctx.fillRect(7.5, 1.5, 2.5, 2); ctx.restore(); }

function drawWangClawSlash(ctx, ef, alpha) { ctx.save(); ctx.translate(ef.x, ef.y); ctx.rotate(ef.angle); ctx.shadowColor = "#84cc16"; ctx.shadowBlur = 18; [-11, 0, 11].forEach((off, idx) => { ctx.strokeStyle = idx === 1 ? "#fef08a" : "#84cc16"; ctx.lineWidth = (idx === 1 ? 5.5 : 4) * alpha; ctx.beginPath(); ctx.arc(off * 0.4, off * 0.7, ef.r + idx * 3, -1.1, 1.1); ctx.stroke(); }); ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 3 * alpha; ctx.beginPath(); ctx.arc(-6, 0, ef.r * 0.86, -1.0, 1.0); ctx.stroke(); ctx.restore(); }



function drawDetailedDioZombieAlly(ctx, gt, armReach) {
  const rch = armReach || 8, wv = Math.sin(performance.now() * 0.011) * 3.5, isRip = gt === 1, isChim = gt === 2;
  const skin = isRip ? "#e2e8f0" : (isChim ? "#96748b" : "#86efac"), darkSkin = isRip ? "#94a3b8" : (isChim ? "#334155" : "#15803d");
  ctx.save(); ctx.fillStyle = "rgba(0,0,0,0.42)"; ctx.beginPath(); ctx.ellipse(-1, 3, 18, 16, 0, 0, 6.283); ctx.fill();
  if (isRip) { ctx.fillStyle = "#9f1239"; ctx.beginPath(); ctx.moveTo(-4, -10); ctx.quadraticCurveTo(-20, -14 + wv, -28, -6 + wv); ctx.lineTo(-24, 5 - wv); ctx.closePath(); ctx.fill(); }
  new Array(-1, 1).forEach(sd => {
    const wy = sd * 14.5, ext = sd > 0 ? rch : rch * 0.75;
    ctx.fillStyle = skin; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(-2, wy - 4.2, 10 + ext * 0.5, 8.4, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(6 + ext * 0.5, wy - 3.6, 9 + ext * 0.5, 7.2, 3.4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = darkSkin; ctx.beginPath(); ctx.arc(15 + ext, wy, 4.0, 0, 6.283); ctx.fill(); ctx.stroke();
    if (isRip) { ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#475596"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(17 + ext, wy - 1.5); ctx.quadraticCurveTo(26 + ext, wy - 4, 31 + ext, wy - 1); ctx.lineTo(17 + ext, wy + 1.5); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else { ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 1.4; new Array(-2.5, 0, 2.5).forEach(fy => { ctx.beginPath(); ctx.moveTo(18 + ext, wy + fy); ctx.lineTo(23 + ext, wy + fy * 1.25); ctx.stroke(); }); }
  });
  ctx.fillStyle = isRip ? "#1e1b4b" : (isChim ? "#3b0796" : "#27272a"); ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
  ctx.beginPath(); ctx.roundRect(-10, -14.5, 20, 29, 7.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(2, 0, 6.5, 9.5, 0, 0, 6.283); ctx.fill();
  ctx.strokeStyle = darkSkin; ctx.lineWidth = 1.3; new Array(-5, 0, 5).forEach(ry => { ctx.beginPath(); ctx.moveTo(-2, ry); ctx.lineTo(6, ry); ctx.stroke(); });
  new Array(-1, 1).forEach(sd => { ctx.fillStyle = darkSkin; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(-1, sd * 14, 5.5, 4.4, 0, 0, 6.283); ctx.fill(); ctx.stroke(); });
  ctx.fillStyle = skin; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(4.5, 0, 8.2, 7.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = isRip ? "#090d16" : (isChim ? "#4c1d95" : "#14532d");
  ctx.beginPath(); ctx.moveTo(2, -7.5); ctx.lineTo(-7, -11); ctx.lineTo(-9, -4); ctx.lineTo(-11, 0); ctx.lineTo(-9, 4); ctx.lineTo(-7, 11); ctx.lineTo(2, 7.5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = isChim ? "#facc15" : "#ef4444"; ctx.beginPath(); ctx.arc(8.5, -2.8, 1.8, 0, 6.283); ctx.arc(8.5, 2.8, 1.8, 0, 6.283); ctx.fill();
  ctx.restore();
}function drawDetailedAlchemicalZombie(ctx, en, stride) { drawExactPhotoZombie(ctx, "#84cc16", "#14532d", "#bef296", en.standExtend > 0 ? 11 : 4); }

function drawDetailedAlchemicalZombie(ctx, en, stride) { ctx.save(); ctx.shadowColor = "#84cc16"; ctx.shadowBlur = 16; drawExactPhotoZombie(ctx, "#a3e965", "#1a2e05", "#d9f99d", en.standExtend > 0 ? 11 : 4); ctx.fillStyle = "rgba(132,204,22,0.45)"; ctx.beginPath(); ctx.roundRect(-14, -14, 14, 28, 6); ctx.fill(); ctx.restore(); }

function toggleEnemyIndexModal() { let m = document.getElementById("enemy-index-modal"); if (m) { m.remove(); return; } m = document.createElement("div"); m.id = "enemy-index-modal"; m.style.cssText = "position:fixed;inset:40px;background:rgba(15,23,42,0.96);border:2px solid #facc15;border-radius:12px;z-index:9990;padding:18px;overflow-y:auto;color:#f8fafc;font-family:sans-serif;"; const list = [["Part 1 Brawler","p1_thug","grunt",125,23,176,"#7f1d1d"],["Part 1 Pack Zombie","p1_pack_zombie","grunt",105,23,215,"#396314"],["Whan Chan Zombie","wang_zombie","grunt",215,20,225,"#4d7c0f"],["Part 1 Knight","p1_knight","grunt",175,29,132,"#7f1d1d"],["Ogre Street Sniper","p1_ogre_sniper","sniper",90,20,175,"#581c87"],["Windknight Sniper","p1_sniper","sniper",115,24,155,"#334155"],["Vampire Sniper","p1_vamp_sniper","sniper",95,22,185,"#7f1d1d"],["Ogre Street Ripper","p1_ripper","grunt",125,24,185,"#7f1d1d"],["Windknight Executioner","p1_exec","grunt",185,31,128,"#450a0a"],["Dio Vampire Noble","p1_noble","grunt",115,25,220,"#581c87"],["Gothic Gargoyle Fiend","p1_gargoyle","grunt",170,28,145,"#475596"],["P2 Bunker Cyborg","p2_bunker_cyborg","grunt",125,23,180,"#3f9612"],["P2 UV Marksman","p2_uv_sniper","sniper",95,21,196,"#3f9612"],["P2 Colosseum Vampire","p2_colosseum_vamp","grunt",110,24,215,"#4c1d95"],["P2 Pillar Golem","p2_pillar_golem","grunt",180,29,134,"#57534e"],["P3 Cairo Assassin","p3_cairo_assassin","grunt",125,23,180,"#1e1b4b"],["P3 Stand Brawler","p3_stand_brawler","grunt",110,24,215,"#312e81"],["P3 Stand Bodyguard","p3_stand_guard","grunt",180,29,134,"#312e81"],["P3 Rooftop Sniper","p3_rooftop_sniper","sniper",95,21,196,"#1e1b4b"],["P2 NYPD Mobster","p2_mobster","grunt",115,22,180,"#1e293b"],["P2 Corrupt Cop","p2_corrupt_cop","grunt",105,23,215,"#1d4ed8"],["P2 Enforcer Bruiser","p2_enforcer_bruiser","grunt",170,28,136,"#334155"],["P2 Corrupt Detective","p2_corrupt_detective","sniper",95,21,196,"#78350f"],["P2 UV Trooper","p2_uv_trooper","grunt",110,23,215,"#3f9612"],["P2 Heavy Mech","p2_heavy_mech","grunt",185,30,132,"#475596"],["P2 Pillar Cultist","p2_pillar_cultist","grunt",120,23,180,"#7f1d1d"],["P2 Stone Guardian","p2_stone_guardian","grunt",180,29,130,"#57534e"],["P2 Bone Thrower","p2_bone_thrower","sniper",95,22,196,"#4c1d95"],["P2 Chariot Gladiator","p2_chariot_gladiator","grunt",130,25,185,"#b45309"],["P2 Chained Prisoner","p2_spike_zombie","grunt",115,24,220,"#374151"],["P2 Crossbow Vampire","p2_crossbow_vamp","sniper",100,23,170,"#3b0796"],["P2 Wired Beck","p2_wired_beck","grunt",135,26,215,"#18181b"],["P2 Stone-Mask Brute","p2_masked_brute","grunt",195,32,135,"#581c87"],["P2 Space Ripper Vamp","p2_stingy_vamp","sniper",105,25,172,"#311042"],["P3 Freighter Deckhand","p3_deckhand","grunt",115,22,180,"#1e3a8a"],["P3 Barnacle Diver","p3_barnacle_diver","grunt",105,23,218,"#0f172a"],["P3 Bosun Brute","p3_bosun_brute","grunt",175,29,134,"#172554"],["P3 Harpoon Marksman","p3_harpooner","sniper",95,22,196,"#196e96"],["P3 Desert Raider","p3_desert_raider","grunt",120,23,182,"#92400e"],["P3 Road Biker Scout","p3_biker_scout","grunt",105,24,225,"#090d16"],["P3 Canyon Enforcer","p3_road_enforcer","grunt",180,29,134,"#78350f"],["P3 Emperor Gunner","p3_hol_gunner","sniper",98,23,170,"#7c2d12"],["P3 Mansion Butler","p3_mansion_butler","grunt",125,24,185,"#18181b"],["P3 Flesh-Bud Zealot","p3_fleshbud_zealot","grunt",110,25,225,"#1e1b4b"],["P3 Gargoyle Knight","p3_gargoyle_knight","grunt",185,30,134,"#3b0796"],["P3 Illusion Occultist","p3_illusion_mage","sniper",100,24,170,"#581c87"],["P3 Cairo Night Vamp","p3_night_vamp","grunt",135,26,188,"#090d16"],["P3 Knife Dancer","p3_knife_dancer","grunt",115,26,228,"#991b1b"],["P3 World Acolyte","p3_world_acolyte","grunt",195,32,136,"#ca8a04"],["P3 Escort Gunner","p3_senator_gunner","sniper",105,25,172,"#1e293b"],["Morioh High Delinquent","p4_delinquent","grunt",112,22,176,"#7c3aed"],["Harvest Coin Swarmer","p4_harvest_scout","grunt",78,18,226,"#eab308"],["Surface Mannequin","p4_surface_puppet","grunt",188,29,136,"#d97706"],["Bug-Eaten Ratt","p4_rat_dart","sniper",94,23,196,"#ec4899"],["Bad Company Infantry","p4_bc_infantry","sniper",115,24,175,"#15803d"],["Bad Company M1 Tank","p4_bc_tank","grunt",240,34,115,"#3f9612"],["Bad Company Apache","p4_bc_apache","grunt",135,26,220,"#396314"],["Bad Company Paratrooper","p4_bc_para","grunt",145,25,185,"#4d7c0f"],["RHCP Conduit Spark","p4_rhcp_spark","grunt",105,24,248,"#facc15"],["Dockyard Stand Bruiser","p4_port_thug","grunt",158,28,178,"#ea580c"],["Harbor Container Sniper","p4_port_spotter","sniper",122,27,196,"#0284c7"],["Cheap Trick","p4_cheap_trick","grunt",999,25,285,"#b08996"],["Curious Morioh Passerby","p4_alley_voyeur","grunt",148,24,192,"#0d9488"],["Heaven's Door Thrall","p4_manga_inker","sniper",118,26,172,"#f8fafc"],["Restless Alley Wraith","p4_alley_spirit","grunt",112,25,238,"#a855f7"],["P5-S1 Passione Switchblade Rusher","p5_switchblade","grunt",118,23,192,"#312e81"],["P5-S1 Passione Street Gunman","p5_gunman","sniper",96,24,150,"#7f1d1d"],["P5-S1 Passione Caporegime Bruiser","p5_caporegime","grunt",215,34,126,"#78350f"],["P5-S1 Black Sabbath Shadow Wisp","p5_shadow_wisp","grunt",92,21,214,"#4c1d95"],["P5-S2 FS Express Baton Guard","p5_train_guard","grunt",136,25,188,"#065f46"],["P5-S2 Grateful Dead Aged Passenger","p5_aged_husk","grunt",112,23,212,"#64748b"],["P5-S2 Passione Corridor Silencer","p5_aisle_silencer","sniper",108,27,154,"#a89984"],["P5-S2 Passione Heavy Railway Enforcer","p5_railway_brute","grunt",245,38,130,"#881337"],["P5-S3 Passione Canal Enforcer","p5_canal_enforcer","grunt",148,27,192,"#1e293b"],["P5-S3 Disguised Passione Hitman","p5_lagoon_sniper","sniper",118,29,156,"#7f1d1d"],["P5-S3 La Squadra Cryo-Saboteur","p5_cryo_brute","grunt",265,40,132,"#0284c7"],["P5-S3 White Album Rime Construct","p5_rime_shard","grunt",116,25,226,"#38bdf8"],["P5-S4 Metallica Scalpel Colony","p5_metallica_colony","sniper",128,30,158,"#94a3b8"],["P5-S4 Amalgamated Metallica Brute","p5_metallica_golem","grunt",295,43,136,"#64748b"],["P5-S4 Metallica Razor-Swarm","p5_razor_skitter","grunt",124,27,232,"#cbd5e1"],["P5-S4 Passione Sardinia Guard","p5_sardinia_guard","grunt",162,29,196,"#1e1b4b"]]; m.innerHTML = "<div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:12px\"><b style=\"color:#facc15;font-size:18px\">WAVE ENEMY & GRUNT TESTER INDEX (Press F9 to Close)</b><button onclick=\"toggleEnemyIndexModal()\" style=\"background:#ef4444;color:#fff;border:none;padding:6px 12px;border-radius:6px;cursor:pointer\">X</button></div><div id=\"ei-grid\" style=\"display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px\"></div>"; document.body.appendChild(m); const g = document.getElementById("ei-grid"); list.forEach(([nm,fac,tp,hp,dm,sp,col]) => { const card = document.createElement("div"); card.style.cssText = "background:#1e293b;border:1px solid #475596;border-radius:8px;padding:10px;display:flex;align-items:center;gap:10px;"; const cv = document.createElement("canvas"); cv.width = 96; cv.height = 96; cv.style.cssText = "width:96px;height:96px;flex-shrink:0;background:#0f172a;border-radius:6px;"; const c2 = cv.getContext("2d"); c2.translate(32, 32); if (typeof drawPart2And3NpcModel === "function" && drawPart2And3NpcModel(c2, { faction: fac, r: 18, animPhase: 0 })) { /* custom preview */ } else if (fac === "wang_zombie") drawDetailedAlchemicalZombie(c2, { standExtend: 0 }, 0); else if (fac.startsWith("p5_") && typeof drawPart5EnemyModel === "function") { drawPart5EnemyModel(c2, { faction: fac, r: 18, animPhase: 0, attackCd: 1 }); } else if (fac.startsWith("p4_") && typeof drawPart4EnemyModel === "function") { drawPart4EnemyModel(c2, { faction: fac, r: 18, animPhase: 0, attackCd: 1 }); } else if (fac === "p1_pack_zombie") drawExactPhotoZombie(c2, "#fed7aa", "#14532d", "#84cc16", 4); else if (fac === "p1_knight" && typeof drawFortifiedZombieKnightModel === "function") drawFortifiedZombieKnightModel(c2, 6); else if (fac === "p1_ripper" || fac === "p1_exec" || fac === "p1_noble" || fac === "p1_gargoyle") if (fac === "p1_exec") drawWindknightExec(c2, 4, 0, 0); else drawPart1NewEnemies(c2, fac, 4, ["p1_ripper","p1_exec","p1_noble","p1_gargoyle"].indexOf(fac)); else if (fac === "p1_ghoul") drawExactPhotoZombie(c2, "#fed7aa", "#14532d", "#84cc16", 4); else if (typeof drawPersonBase === "function") { const pm = { p1_thug: ["#fed7aa","#78350f","#e2e8f0","#292524","cap"], p1_knight: ["#cbd5e1","#334155","#475596","#96748b","hood"], p1_sniper: ["#f1c27d","#1e1b4b","#312e81","#0f172a","hood"], p2_cyborg: ["#e0ac96","#3f9612","#1a2e05","#fde047","hair"], p2_vampire: ["#d8b4fe","#581c87","#3b0796","#f8fafc","hair"], p2_construct: ["#c96962","#78350f","#451a03","#9a3412","hair"], p2_sniper: ["#fed7aa","#1e293b","#0f172a","#cbd5e1","cap"], p3_assassin: ["#fed7aa","#7f1d1d","#1e1b4b","#090d16","hair"], p3_stand_rush: ["#fed7aa","#1e1b4b","#e2e8f0","#312e81","hair"], p3_enforcer: ["#c96962","#1e293b","#475596","#0f172a","hair"], p3_sniper: ["#f1c27d","#312e81","#e0e7ff","#1e1b4b","hair"] }[fac] || ["#fed7aa","#78350f","#e2e8f0","#292524","cap"]; drawPersonBase(c2, pm[0], pm[1], pm[2], pm[3], 0, fac.includes("sniper") ? 6 : 3, fac.includes("sniper") ? 6 : 3, pm[4]); if (fac === "p1_sniper" || fac === "p1_ogre_sniper" || fac === "p1_vamp_sniper") { drawPart1Snipers(c2, fac, 2); } else if (false) { c2.fillStyle = "#78350f"; c2.fillRect(6, -2.5, 22, 5); c2.strokeStyle = "#cbd5e1"; c2.lineWidth = 1.8; c2.beginPath(); c2.moveTo(21, -11); c2.quadraticCurveTo(26, 0, 21, 11); c2.stroke(); } else if (fac === "p2_sniper" || fac === "p3_sniper") { c2.fillStyle = "#0f172a"; c2.fillRect(6, -2, 26, 4); c2.fillStyle = "#38bdf8"; c2.fillRect(14, -3.5, 6, 2); } } card.appendChild(cv); const info = document.createElement("div"); info.innerHTML = "<div style=\"font-weight:bold;color:#fde047\">" + nm + "</div><div style=\"font-size:11px;color:#94a3b8\">" + fac + " | HP:" + hp + " DMG:" + dm + "</div>"; const btn = document.createElement("button"); btn.textContent = "SPAWN"; btn.style.cssText = "margin-top:5px;background:#22c55e;color:#052e16;font-weight:bold;border:none;padding:4px 8px;border-radius:4px;cursor:pointer;"; btn.onclick = () => { if (typeof state !== "undefined" && state.enemies && typeof canvas !== "undefined") var _eDiff = (typeof getJojoDifficulty === "function") ? getJojoDifficulty() : { hp: 1, dmg: 1 }; var _eDiff = (typeof getJojoDifficulty === "function") ? getJojoDifficulty() : { hp: 1, dmg: 1 }; state.enemies.push({ x: canvas.width * 0.5 + (Math.random() - 0.5) * 140, y: canvas.height * 0.35, r: 17, hp: hp, maxHp: hp, dmg: dm, speed: sp, type: tp, name: nm, isWangMinion: fac === "wang_zombie", faction: fac === "wang_zombie" ? "p1_ghoul" : fac, color: col, attackCd: 1, stun: 0, burnTimer: 0, burnDmg: 0, vx: 0, vy: 0, patrolDir: 1, orbitAngle: 0, orbitDir: 1, strafeTimer: 0, strafeDir: 1, animPhase: 0 }); }; info.appendChild(btn); card.appendChild(info); g.appendChild(card); }); } 


function drawExactPhotoZombie(ctx, skin, vest, chest, armReach) {
  const sprd = armReach > 5 ? 9 : 16, shamble = Math.sin(performance.now() * 0.007) * 5.5;
  new Array({x:shamble, y:-10.5}, {x:-shamble, y:10.5}).forEach(lg => {
    ctx.fillStyle = "#1c1917"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(lg.x - 7.5, lg.y - 4.3, 15, 8.6, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.ellipse(lg.x + 7.2, lg.y, 5.2, 3.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  new Array(-1, 1).forEach(sd => {
    const rch = armReach * (sd === 1 ? 1 : 0.92), sy = sd * 18.2;
    const ex = 9 + rch * 0.4, ey = sd * (sprd + 4), hx = 17 + rch, hy = sd * (sprd * 0.55);
    ctx.lineCap = "round"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 10.6;
    ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.strokeStyle = skin; ctx.lineWidth = 7.4; ctx.stroke();
    ctx.fillStyle = "#84cc16"; ctx.fillRect(ex + 2, ey * 0.7 - 3, 2.5, 6);
    ctx.fillStyle = skin; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(hx, hy, 4.2, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(hx + 3, hy - 3); ctx.lineTo(hx + 9, hy); ctx.lineTo(hx + 3, hy + 3); ctx.closePath(); ctx.fill();
  });
  ctx.fillStyle = vest; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.roundRect(-12, -20.5, 24, 41, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.arc(-2, -18.8, 7.4, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-2, 18.8, 7.4, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = chest; ctx.beginPath(); ctx.ellipse(4, 0, 7.5, 10, 0, 0, 6.283); ctx.fill();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(5.5, 0, 8.6, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ef4444"; ctx.fillRect(10.5, -4.2, 2.4, 2.4); ctx.fillRect(10.5, 1.8, 2.4, 2.4);
  ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.arc(3.2, 0, 8.8, 0.75, 5.53); ctx.fill();
} function drawDetailedAlchemicalZombie(ctx, en, stride) { ctx.save(); ctx.shadowColor = "#84cc16"; ctx.shadowBlur = 16; drawExactPhotoZombie(ctx, "#a3e965", "#1a2e05", "#d9f99d", en.standExtend > 0 ? 11 : 4); ctx.fillStyle = "rgba(132,204,22,0.5)"; ctx.beginPath(); ctx.roundRect(-14, -14, 14, 28, 6); ctx.fill(); ctx.restore(); }

function drawPart1NewEnemies(ctx, f, reach) { if (f === "p1_ripper") { [-1, 1].forEach(sd => { ctx.fillStyle = "#18181b"; ctx.beginPath(); ctx.roundRect(-1, sd * 15 - 4, 12 + reach, 8, 3.5); ctx.fill(); ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(11 + reach, sd * 15 - 2.2); ctx.lineTo(25 + reach, sd * 15); ctx.lineTo(11 + reach, sd * 15 + 2.2); ctx.closePath(); ctx.fill(); }); ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(-11, -16, 22, 32, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(4, 0, 8, 0, 6.283); ctx.fill(); ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(1, 0, 7.6, 1.3, 4.98); ctx.fill(); } else if (f === "p1_exec") { ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-13, -19, 26, 38, 8); ctx.fill(); ctx.stroke(); [-1, 1].forEach(sd => { ctx.fillStyle = "#450a0a"; ctx.beginPath(); ctx.ellipse(0, sd * 18, 10, 7, 0, 0, 6.283); ctx.fill(); ctx.stroke(); }); ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(3, 0, 9.5, 0, 6.283); ctx.fill(); ctx.fillStyle = "#78350f"; ctx.fillRect(10 + reach * 0.4, -22, 4, 44); ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(12 + reach * 0.4, 19, 10, -1.1, 1.1); ctx.fill(); ctx.stroke(); } else if (f === "p1_noble") { ctx.fillStyle = "#3b0796"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-8, -16); ctx.lineTo(-24, 0); ctx.lineTo(-8, 16); ctx.closePath(); ctx.fill(); ctx.stroke(); [-1, 1].forEach(sd => { ctx.fillStyle = "#4c1d95"; ctx.beginPath(); ctx.roundRect(0, sd * 15 - 4, 12 + reach, 8, 4); ctx.fill(); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(13 + reach, sd * 15 - 2.5); ctx.lineTo(21 + reach, sd * 15); ctx.lineTo(13 + reach, sd * 15 + 2.5); ctx.closePath(); ctx.fill(); }); ctx.fillStyle = "#581c87"; ctx.beginPath(); ctx.roundRect(-10, -15, 20, 30, 7); ctx.fill(); ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(4, 0, 8.2, 0, 6.283); ctx.fill(); ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(1, 0, 7.8, 1.4, 4.88); ctx.fill(); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(9, -3, 1.6, 0, 6.283); ctx.arc(9, 3, 1.6, 0, 6.283); ctx.fill(); } else if (f === "p1_gargoyle") { [-1, 1].forEach(sd => { ctx.fillStyle = "#334155"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-4, sd * 10); ctx.quadraticCurveTo(-18, sd * 30, -28, sd * 18); ctx.lineTo(-10, sd * 6); ctx.closePath(); ctx.fill(); ctx.stroke(); }); ctx.fillStyle = "#475596"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-12, -16, 24, 32, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#96748b"; ctx.beginPath(); ctx.arc(5, 0, 8.8, 0, 6.283); ctx.fill(); ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(10, -3.2, 1.8, 0, 6.283); ctx.arc(10, 3.2, 1.8, 0, 6.283); ctx.fill(); } }

 function drawPart1NewEnemies(ctx, f, reach, hs) { const st = hs !== undefined ? hs : 0; if (f === "p1_ripper") { [-1, 1].forEach(sd => { ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(-1, sd * 16 - 4, 12 + reach, 8, 3.8); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(12 + reach, sd * 16, 3.6, 0, 6.283); ctx.fill(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(13 + reach, sd * 16 - 2.3); ctx.lineTo(27 + reach, sd * 16); ctx.lineTo(13 + reach, sd * 16 + 2.3); ctx.closePath(); ctx.fill(); ctx.stroke(); }); const g = ctx.createLinearGradient(-11, -16, 11, 16); g.addColorStop(0, "#450a0a"); g.addColorStop(0.5, "#991b1b"); g.addColorStop(1, "#450a0a"); ctx.fillStyle = g; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.roundRect(-11, -16, 22, 32, 7.5); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#78350f"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-8, -14); ctx.lineTo(8, 14); ctx.moveTo(-8, 14); ctx.lineTo(8, -14); ctx.stroke(); ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, 6.283); ctx.fill(); ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(4, 0, 8.2, 0, 6.283); ctx.fill(); drawPresetJoJoHair(ctx, st, "#090d16", "#292524"); } else if (f === "p1_exec") { [-1, 1].forEach(sd => { ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(0, sd * 18 - 4.5, 13 + reach * 0.5, 9, 4); ctx.fill(); ctx.stroke(); }); const g = ctx.createLinearGradient(-13, -19, 13, 19); g.addColorStop(0, "#0f172a"); g.addColorStop(0.5, "#334155"); g.addColorStop(1, "#1e293b"); ctx.fillStyle = g; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.1; ctx.beginPath(); ctx.roundRect(-13, -19, 26, 38, 8); ctx.fill(); ctx.stroke(); [-1, 1].forEach(sd => { ctx.fillStyle = "#7f1d1d"; ctx.beginPath(); ctx.ellipse(-1, sd * 18, 10.5, 7.5, sd * 0.15, 0, 6.283); ctx.fill(); ctx.stroke(); }); ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(4, 0, 9, 0, 6.283); ctx.fill(); drawPresetJoJoHair(ctx, st, "#1e293b", "#475596"); ctx.fillStyle = "#78350f"; ctx.fillRect(11 + reach * 0.5, -24, 4.5, 48); [-1, 1].forEach(sd => { ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(13 + reach * 0.5, sd * 20, 10.5, -1.05, 1.05); ctx.fill(); ctx.stroke(); }); } else if (f === "p1_noble") { ctx.fillStyle = "#3b0796"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-8, -17); ctx.quadraticCurveTo(-24, -8, -28, 0); ctx.quadraticCurveTo(-24, 8, -8, 17); ctx.closePath(); ctx.fill(); ctx.stroke(); [-1, 1].forEach(sd => { ctx.fillStyle = "#581c87"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(0, sd * 16 - 4, 12 + reach, 8, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(13 + reach, sd * 16 - 2.6); ctx.lineTo(22 + reach, sd * 16); ctx.lineTo(13 + reach, sd * 16 + 2.6); ctx.closePath(); ctx.fill(); }); const g = ctx.createLinearGradient(-10, -15, 11, 15); g.addColorStop(0, "#3b0796"); g.addColorStop(0.5, "#7e22ce"); g.addColorStop(1, "#4c1d95"); ctx.fillStyle = g; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(-10, -15, 20, 30, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.ellipse(7, 0, 3.5, 5.5, 0, 0, 6.283); ctx.fill(); ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(4, 0, 8.4, 0, 6.283); ctx.fill(); drawPresetJoJoHair(ctx, st, "#facc15", "#fef08a"); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(9.5, -3, 1.6, 0, 6.283); ctx.arc(9.5, 3, 1.6, 0, 6.283); ctx.fill(); } else if (f === "p1_gargoyle") { [-1, 1].forEach(sd => { ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(-4, sd * 11); ctx.quadraticCurveTo(-18, sd * 33, -31, sd * 19); ctx.quadraticCurveTo(-21, sd * 16, -16, sd * 21); ctx.lineTo(-10, sd * 6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#96748b"; ctx.beginPath(); ctx.roundRect(1, sd * 16 - 4.2, 13 + reach, 8.4, 4); ctx.fill(); ctx.stroke(); }); const g = ctx.createLinearGradient(-12, -16, 12, 16); g.addColorStop(0, "#334155"); g.addColorStop(0.5, "#96748b"); g.addColorStop(1, "#334155"); ctx.fillStyle = g; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-12, -16, 24, 32, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#96748b"; ctx.beginPath(); ctx.arc(5, 0, 8.8, 0, 6.283); ctx.fill(); drawPresetJoJoHair(ctx, st, "#1e293b", "#475596"); [-1, 1].forEach(sd => { ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.moveTo(4, sd * 7); ctx.quadraticCurveTo(0, sd * 16, 10, sd * 17); ctx.closePath(); ctx.fill(); }); ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(10.5, -3.2, 1.8, 0, 6.283); ctx.arc(10.5, 3.2, 1.8, 0, 6.283); ctx.fill(); } }

function drawPresetJoJoHair(ctx, st, c1, c2) { const p = st % 4; ctx.save(); ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(2.5, 0, 8.8, 0.95, 5.33); ctx.fill(); if (p === 0) { for (let h = -4; h <= 4; h++) { ctx.fillStyle = h % 2 === 0 ? c1 : c2; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(6.5, h * 1.7); ctx.lineTo(-15 - Math.abs(h) * 1.3, h * 3.4); ctx.lineTo(-1, h * 0.9); ctx.closePath(); ctx.fill(); ctx.stroke(); } } else if (p === 1) { ctx.fillStyle = c1; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 0, 13, 8.6, 0, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = c2; ctx.beginPath(); ctx.ellipse(4, 0, 8.5, 4.8, 0, 0, 6.283); ctx.fill(); } else if (p === 2) { for (let h = -4; h <= 4; h++) { ctx.fillStyle = h % 2 === 0 ? c1 : c2; ctx.beginPath(); ctx.moveTo(6.5, h * 1.6); ctx.bezierCurveTo(-5, h * 4.6, -13, h * 2.8, -20, h * 4.2); ctx.lineTo(-1, h * 0.8); ctx.closePath(); ctx.fill(); } } else { [-1, 1].forEach(sd => { ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(3, sd * 2); ctx.quadraticCurveTo(8, sd * 8, 11.5, sd * 4.5); ctx.lineTo(6, 0); ctx.closePath(); ctx.fill(); }); for (let h = -3; h <= 3; h++) { ctx.fillStyle = h % 2 === 0 ? c1 : c2; ctx.beginPath(); ctx.moveTo(5, h * 1.9); ctx.lineTo(-12, h * 3.2); ctx.lineTo(0, h * 1); ctx.closePath(); ctx.fill(); } } ctx.restore(); }

function resolveNpcSeparation() { const clampPos = o => { o.x = Math.max(36, Math.min(canvas.width - 36, o.x)); o.y = Math.max(106, Math.min(canvas.height - 102, o.y)); }; const es = state.enemies || []; for (let i = 0; i < es.length; i++) { const a = es[i]; if (!a || a.hp <= 0) continue; for (let j = i + 1; j < es.length; j++) { const b = es[j]; if (!b || b.hp <= 0) continue; let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); const minD = (a.r || 17) + (b.r || 17) + 4; if (d < minD) { if (d < 0.01) { dx = 1; dy = 0; d = 1; } const ov = (minD - d) * 0.5, wa = a.type === "boss" ? 0.25 : 0.5, wb = b.type === "boss" ? 0.25 : 0.5, nx = dx / d, ny = dy / d; a.x -= nx * ov * wa * 2; a.y -= ny * ov * wa * 2; b.x += nx * ov * wb * 2; b.y += ny * ov * wb * 2; clampPos(a); clampPos(b); } } } const al = state.allies || []; for (let i = 0; i < al.length; i++) { const a = al[i]; if (!a || a.hp <= 0) continue; for (let j = i + 1; j < al.length; j++) { const b = al[j]; if (!b || b.hp <= 0) continue; let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); const minD = (a.r || 16) + (b.r || 16) + 4; if (d < minD) { if (d < 0.01) { dx = 1; dy = 0; d = 1; } const ov = (minD - d) * 0.5, nx = dx / d, ny = dy / d; a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov; clampPos(a); clampPos(b); } } } }





function drawWindknightExec(ctx, reach, wnd, ext) { const prog = ext > 0 ? Math.min(1, Math.max(0, 1 - ext / 0.35)) : 0, sw = ext > 0 ? (-1.45 + Math.sin(Math.min(1, prog * 1.25) * 1.5708) * 2.90) : (wnd > 0 ? -1.45 : -0.35); ctx.save(); ctx.fillStyle = "#450a0a"; ctx.strokeStyle = "#1c0a03"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-10, -18); ctx.quadraticCurveTo(-26, -9, -29, 0); ctx.quadraticCurveTo(-26, 9, -10, 18); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#7f1d1d"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-12, -7); ctx.lineTo(-26, -3); ctx.moveTo(-12, 7); ctx.lineTo(-26, 3); ctx.stroke(); ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(-2, -20, 16, 8.4, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#1e293b"; ctx.fillRect(8, -20.2, 6, 8.8); const g = ctx.createLinearGradient(-13, -19, 13, 19); g.addColorStop(0, "#0f172a"); g.addColorStop(0.5, "#475596"); g.addColorStop(1, "#1e293b"); ctx.fillStyle = g; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.1; ctx.beginPath(); ctx.roundRect(-13, -19, 26, 38, 8); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.3; [-8, 0, 8].forEach(ry => { ctx.beginPath(); ctx.moveTo(-9, ry); ctx.lineTo(9, ry); ctx.stroke(); }); [-1, 1].forEach(sd => { ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.ellipse(-1, sd * 18.5, 11.5, 8, sd * 0.15, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.ellipse(-3, sd * 18.5, 7.2, 5, sd * 0.15, 0, 6.283); ctx.stroke(); }); ctx.save(); ctx.translate(2, 16); ctx.rotate(sw); ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(-3, -4.2, 23, 8.4, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#1e293b"; ctx.fillRect(13, -4.4, 6, 8.8); ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#291206"; ctx.lineWidth = 1.6; ctx.fillRect(-10, -2.6, 52, 5.2); ctx.strokeRect(-10, -2.6, 52, 5.2); ctx.fillStyle = "#facc15"; ctx.fillRect(-12, -3.2, 3, 6.4); ctx.fillStyle = "#1e293b"; ctx.fillRect(30, -3.5, 9, 7); const aG = ctx.createLinearGradient(22, 0, 48, 24); aG.addColorStop(0, "#475596"); aG.addColorStop(0.96, "#cbd5e1"); aG.addColorStop(1, "#f8fafc"); ctx.fillStyle = aG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(21, 2); ctx.quadraticCurveTo(36, 24, 52, 2); ctx.lineTo(41, -1.5); ctx.lineTo(31, -1.5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#991b1b"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(26, 4); ctx.quadraticCurveTo(36, 16, 46, 4); ctx.stroke(); if (ext > 0 && sw > -1.3) { ctx.strokeStyle = "rgba(239,96,96,0.45)"; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, 44, -1.45, sw, false); ctx.stroke(); } ctx.restore(); const hG = ctx.createLinearGradient(-4, -9, 13, 9); hG.addColorStop(0, "#1e293b"); hG.addColorStop(0.5, "#cbd5e1"); hG.addColorStop(1, "#334155"); ctx.fillStyle = hG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(4, 0, 10, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#94a3b8"; ctx.fillRect(-4, -1.6, 15, 3.2); ctx.fillStyle = "#090d16"; ctx.fillRect(8, -5.8, 3.2, 11.6); ctx.fillStyle = "#ef4444"; ctx.fillRect(8.5, -4.2, 2.2, 2.6); ctx.fillRect(8.5, 1.6, 2.2, 2.6); ctx.restore(); }


function drawPart1Snipers(ctx, f, rec) { if (f === "p1_ogre_sniper") { [-1, 1].forEach(sd => { const r = sd === 1 ? rec : 0; ctx.fillStyle = "#475596"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(-1, sd * 15.5 - 4, 13 + r, 8, 3.8); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(13 + r, sd * 15.5, 3.6, 0, 6.283); ctx.fill(); ctx.stroke(); }); ctx.fillStyle = "#581c87"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(-11, -16, 22, 32, 7.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.roundRect(-7, -14, 15, 28, 5); ctx.fill(); ctx.fillStyle = "#e879f9"; ctx.beginPath(); ctx.ellipse(7, 0, 3.2, 5, 0, 0, 6.283); ctx.fill(); ctx.fillStyle = "#78350f"; ctx.fillRect(12 + rec, 13, 8, 4.5); ctx.fillStyle = "#cbd5e1"; ctx.fillRect(18 + rec, 13.8, 12, 3); ctx.fillStyle = "#facc15"; ctx.fillRect(16 + rec, 12.5, 3, 2); ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(4, 0, 8.2, 0, 6.283); ctx.fill(); drawPresetJoJoHair(ctx, 1, "#1c1917", "#44403c"); } else if (f === "p1_vamp_sniper") { [-1, 1].forEach(sd => { ctx.fillStyle = "#4c1d95"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(-1, sd * 15.5 - 4, 13, 8, 3.8); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(13, sd * 15.5, 3.6, 0, 6.283); ctx.fill(); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(15, sd * 15.5 - 2.2); ctx.lineTo(22, sd * 15.5); ctx.lineTo(15, sd * 15.5 + 2.2); ctx.closePath(); ctx.fill(); }); ctx.fillStyle = "#3b0796"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-11, -16, 22, 32, 7.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(4, 0, 8.4, 0, 6.283); ctx.fill(); drawPresetJoJoHair(ctx, 2, "#facc15", "#fef08a"); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(9.5, -3.2, 2, 0, 6.283); ctx.arc(9.5, 3.2, 2, 0, 6.283); ctx.fill(); } else { [-1, 1].forEach(sd => { ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(-1, sd * 15.5 - 4, 14 + rec, 8, 3.8); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#1e293b"; ctx.fillRect(9 + rec, sd * 15.5 - 4.2, 4.5, 8.4); }); const g = ctx.createLinearGradient(-11, -17, 11, 17); g.addColorStop(0, "#0f172a"); g.addColorStop(0.5, "#475596"); g.addColorStop(1, "#1e293b"); ctx.fillStyle = g; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.roundRect(-11, -17, 22, 34, 7.5); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.2; [-7, 0, 7].forEach(ry => { ctx.beginPath(); ctx.moveTo(-7, ry); ctx.lineTo(7, ry); ctx.stroke(); }); [-1, 1].forEach(sd => { ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(-1, sd * 16.5, 9.5, 6.8, sd * 0.14, 0, 6.283); ctx.fill(); ctx.stroke(); }); ctx.fillStyle = "#78350f"; ctx.fillRect(6 + rec, -2.6, 24, 5.2); ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(22 + rec, -13); ctx.quadraticCurveTo(28 + rec, 0, 22 + rec, 13); ctx.stroke(); ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(22 + rec, -13); ctx.lineTo(13 + rec, 0); ctx.lineTo(22 + rec, 13); ctx.stroke(); ctx.fillStyle = "#f8fafc"; ctx.fillRect(14 + rec, -1, 18, 2); const hG = ctx.createLinearGradient(-3, -8, 12, 8); hG.addColorStop(0, "#1e293b"); hG.addColorStop(0.5, "#cbd5e1"); hG.addColorStop(1, "#334155"); ctx.fillStyle = hG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.arc(4, 0, 9, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#94a3b8"; ctx.fillRect(-3, -1.4, 13, 2.8); } }

function pickPart1StageFaction(st, arch) { const r = Math.random(); if (st <= 1) return arch === "sniper" ? "p1_ogre_sniper" : (arch === "rusher" ? (r < 0.25 ? "p1_pack_zombie" : "p1_ripper") : (r < 0.55 ? "p1_thug" : "p1_ripper")); if (st === 2) return arch === "sniper" ? (r < 0.96 ? "p1_vamp_sniper" : "p1_ogre_sniper") : (arch === "rusher" ? (r < 0.55 ? "p1_pack_zombie" : "p1_noble") : (r < 0.6 ? "p1_noble" : "p1_pack_zombie")); if (st === 3) return arch === "sniper" ? "p1_sniper" : (arch === "heavy" ? (r < 0.5 ? "p1_exec" : "p1_knight") : (r < 0.5 ? "p1_pack_zombie" : "p1_knight")); return arch === "sniper" ? (r < 0.7 ? "p1_vamp_sniper" : "p1_sniper") : (arch === "heavy" ? (r < 0.55 ? "p1_gargoyle" : "p1_exec") : (r < 0.6 ? "p1_noble" : "p1_gargoyle")); }

 function updateTrafficHazards(dt) { state.trafficVehicles = state.trafficVehicles || []; const info = typeof getCurrentBgStageInfo === "function" ? getCurrentBgStageInfo() : { part: 1, stage: 1 }; const allowWagon = (info.part === 1 && (info.stage === 1 || info.stage === 3)); if (allowWagon && state.mode === "playing" && !state.isBossArena) { state.trafficTimer = (state.trafficTimer || 7) - dt; if (state.trafficTimer <= 0) { state.trafficTimer = 9 + Math.random() * 6; spawnTrafficVehicle("wagon"); } } for (let i = state.trafficVehicles.length - 1; i >= 0; i--) { const v = state.trafficVehicles[i]; if (v.hitCd > 0) v.hitCd -= dt; if (v.telegraph > 0) { v.telegraph -= dt; continue; } v.y += v.dir * v.speed * dt; const hitBox = (o, r) => o && Math.abs(o.x - v.x) < v.hw + r && Math.abs(o.y - v.y) < v.hh + r; if (state.player && hitBox(state.player, state.player.r || 16)) { const push = state.player.x >= v.x ? 1 : -1; state.player.x = Math.max(36, Math.min(canvas.width - 36, v.x + push * (v.hw + (state.player.r || 16) + 6))); if (v.hitCd <= 0) { v.hitCd = 0.96; state.shake = 10; hurtPlayer(26); addFloater(state.player.x, state.player.y - 24, "WAGON IMPACT!", "#facc15"); } } (state.enemies || []).forEach(en => { if (en && en.hp > 0 && hitBox(en, en.r || 17)) { const push = en.x >= v.x ? 1 : -1; en.x = Math.max(36, Math.min(canvas.width - 36, v.x + push * (v.hw + (en.r || 17) + 6))); en.stun = Math.max(en.stun || 0, 0.45); } }); if ((v.dir === 1 && v.y > canvas.height + 140) || (v.dir === -1 && v.y < -140)) state.trafficVehicles.splice(i, 1); } } function drawTrafficHazards(ctx) {
  const cw = canvas.clientWidth || 1280;
  (state.trafficVehicles || []).forEach(v => {
    ctx.save();
    if (v.telegraph > 0) {
      const wx = v.dir === 1 ? 54 : cw - 54;
      ctx.strokeStyle = "rgba(250,204,21,0.55)"; ctx.lineWidth = 3; ctx.setLineDash([12, 10]);
      ctx.beginPath(); ctx.moveTo(36, v.y - v.hh); ctx.lineTo(cw - 36, v.y - v.hh); ctx.moveTo(36, v.y + v.hh); ctx.lineTo(cw - 36, v.y + v.hh); ctx.stroke();
      ctx.setLineDash([]); ctx.fillStyle = "rgba(239,96,96,0.9)"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(wx, v.y, 17, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = "900 17px sans-serif"; ctx.textAlign = "center"; ctx.fillText(v.dir === 1 ? ">" : "<", wx, v.y + 6);
      ctx.restore(); return;
    }
    ctx.translate(v.x, v.y); ctx.rotate((v.spinAngle || 0) + (v.isParkedSedan && !v.deflected ? (v.dir < 0 ? Math.PI : 0) : Math.atan2(v.vy || 0, v.dir * (v.speed || 1))));
    if (v.kind === "ny_sedan") {
      if ((v.kineticHits || 0) > 0) { ctx.shadowColor = "#facc15"; ctx.shadowBlur = 16; }
      const hlG = ctx.createLinearGradient(58, 0, 125, 0);
      hlG.addColorStop(0, "rgba(254,240,138,0.34)"); hlG.addColorStop(1, "rgba(254,240,138,0)");
      ctx.fillStyle = hlG;
      ctx.beginPath(); ctx.moveTo(58, -14); ctx.lineTo(125, -30); ctx.lineTo(125, -2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(58, 14); ctx.lineTo(125, 2); ctx.lineTo(125, 30); ctx.closePath(); ctx.fill();
      [[34, -27], [34, 27], [-34, -27], [-34, 27]].forEach(([wx, wy]) => {
        ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(wx - 13, wy - 4.5, 26, 9, 3); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(wx - 7, wy); ctx.lineTo(wx + 7, wy); ctx.stroke();
      });
      ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-52, -26, 104, 52, 16); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-22, -25); ctx.lineTo(18, -25); ctx.moveTo(-22, 25); ctx.lineTo(18, 25); ctx.stroke();
      const bodyG = ctx.createLinearGradient(-50, -21, 52, 21);
      bodyG.addColorStop(0, "#18181b"); bodyG.addColorStop(0.45, "#27272a"); bodyG.addColorStop(1, "#090d16");
      ctx.fillStyle = bodyG; ctx.strokeStyle = (v.kineticHits || 0) > 0 ? "#facc15" : "#090d16"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(-50, -20, 102, 40, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(50, -14, 4, 28);
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(52, 0); ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#96748b"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(6, -15, 11, 30, 3); ctx.fill(); ctx.stroke();
      ctx.fillRect(-16, -18, 18, 4); ctx.fillRect(-38, -18, 18, 4); ctx.fillRect(-16, 14, 18, 4); ctx.fillRect(-38, 14, 18, 4);
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
      ctx.fillRect(57, -21, 3.5, 42); ctx.strokeRect(57, -21, 3.5, 42); ctx.fillRect(-57, -20, 3.5, 40); ctx.strokeRect(-57, -20, 3.5, 40);
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(54, -14, 4.5, 0, Math.PI * 2); ctx.arc(54, 14, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore(); return;
    } ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.beginPath(); ctx.roundRect(-24, -48, 48, 98, 10); ctx.fill(); ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#291206"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 34, 11, 19, 0, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#090d16"; ctx.fillRect(-2, 16, 4, 24); ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-10, 8); ctx.lineTo(-8, 28); ctx.moveTo(10, 8); ctx.lineTo(8, 28); ctx.stroke(); [-1, 1].forEach(sx => [-26, 2].forEach(wy => { ctx.fillStyle = "#1c1917"; ctx.fillRect(sx * 21 - 3, wy - 7, 6, 14); })); ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#291206"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-20, -44, 40, 54, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.roundRect(-17, -40, 34, 44, 6); ctx.fill(); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.5; [-28, -16, -4].forEach(ry => { ctx.beginPath(); ctx.moveTo(-17, ry); ctx.lineTo(17, ry); ctx.stroke(); }); ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(-15, 11, 3.2, 0, 6.283); ctx.arc(15, 11, 3.2, 0, 6.283); ctx.fill(); ctx.restore(); }); }

 function updateTrafficHazards(dt) { state.trafficVehicles = state.trafficVehicles || []; const info = typeof getCurrentBgStageInfo === "function" ? getCurrentBgStageInfo() : { part: 1, stage: 1 }; const allowWagon = (info.part === 1 && (info.stage === 1 || info.stage === 3)); if (allowWagon && state.mode === "playing" && !state.isBossArena) { state.trafficTimer = (state.trafficTimer || 7) - dt; if (state.trafficTimer <= 0) { state.trafficTimer = 9 + Math.random() * 6; spawnTrafficVehicle("wagon"); } } for (let i = state.trafficVehicles.length - 1; i >= 0; i--) { const v = state.trafficVehicles[i]; if (v.hitCd > 0) v.hitCd -= dt; if (v.deflectCd > 0) v.deflectCd -= dt; if (v.tsHitCd > 0) v.tsHitCd -= dt; if (v.isRoadRoller && !((state.timeStopTimer > 0) && (!state.timeStopZone || Math.hypot(v.x - state.timeStopZone.x, v.y - state.timeStopZone.y) <= state.timeStopZone.r))) { detonateTrafficVehicle(v); state.trafficVehicles.splice(i, 1); continue; } if (state.player && state.player._noVehDeflect > 0) state.player._noVehDeflect = Math.max(0, state.player._noVehDeflect - dt); if (v.heldByHorus || v.thrownByHorus) v.iceTimer = 2.0; if (v.iceTimer > 0) { v.iceTimer = Math.max(0, v.iceTimer - dt); if (v.iceTimer <= 0 && v.horusFrozen) { v.horusFrozen = false; for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283; state.projectiles.push({ fromPlayer: false, shape: "knife", x: v.x + Math.cos(a) * 28, y: v.y + Math.sin(a) * 28, vx: Math.cos(a) * 440, vy: Math.sin(a) * 440, r: 8, dmg: 28, color: "#38bdf8", life: 1.6 }); } state.effects.push({ type: "ring", x: v.x, y: v.y, r: 16, maxR: 135, color: "#38bdf8", life: 0.4, maxLife: 0.4 }); } } const tsActive = ((state.timeStopTimer > 0 || state.bossTimeStopTimer > 0) && (!state.timeStopZone || Math.hypot(v.x - state.timeStopZone.x, v.y - state.timeStopZone.y) <= state.timeStopZone.r)) || (v.iceTimer > 0); if (!tsActive) { if (v.kind === "car" && !v.horusFrozen && !v.heldByHorus && !v.thrownByHorus && (state.frozenRoadZones || []).length > 0 && v.x >= canvas.width * 0.16 && v.x <= canvas.width * 0.84) { v.horusFrozen = true; v.iceTimer = 5.5; v.vy = (Math.random() < 0.5 ? -1 : 1) * 110; v.spinAngle = v.dir * 0.48; addFloater(v.x, v.y - 24, "ICE SKID!", "#7dd3fc"); } if (!v.isRoadRoller && !v.isParkedSedan && (v.kineticHits || 0) > 0) { detonateTrafficVehicle(v); state.trafficVehicles.splice(i, 1); continue; } if (v.telegraph > 0) { v.telegraph -= dt; continue; } v.x += v.dir * v.speed * dt; v.y += (v.vy || 0) * dt; } if (v.horusFrozen && state.player && (state.player.standExtend > 0 || state.player.barrageTimer > 0 || state.player.isBarraging) && Math.hypot(state.player.x + Math.cos(state.player.angle || 0) * 52 - v.x, state.player.y + Math.sin(state.player.angle || 0) * 52 - v.y) < v.hw + 52) { v.horusFrozen = false; v.iceTimer = 0; v.kineticDmg = 45; detonateTrafficVehicle(v); state.trafficVehicles.splice(i, 1); continue; } if (state.player && (state.player.barrageTimer > 0 || state.player.isBarraging) && Math.hypot(state.player.x + Math.cos(state.player.angle || 0) * 52 - v.x, state.player.y + Math.sin(state.player.angle || 0) * 52 - v.y) < v.hw + 52) stackTrafficKinetic(v); if (state.player && state.player.standExtend > 0 && Math.hypot(state.player.x + Math.cos(state.player.angle || 0) * 44 - v.x, state.player.y + Math.sin(state.player.angle || 0) * 44 - v.y) < v.hw + 46) deflectTrafficVehicle(v, state.player.y); if (v.deflected && !v.thrownByHorus) { const bx = v.x, by = v.y, tmp = { x: v.x, y: v.y, r: v.hh }; if (typeof applyStageBoundaries === "function") applyStageBoundaries(tmp, false); if (Math.hypot(tmp.x - bx, tmp.y - by) > 1.5 || v.y <= 112 || v.y >= canvas.height - 106 || v.x <= 42 || v.x >= canvas.width - 42) { detonateTrafficVehicle(v); state.trafficVehicles.splice(i, 1); continue; } } const hitBox = (o, r) => o && Math.abs(o.x - v.x) < v.hw + r && Math.abs(o.y - v.y) < v.hh + r; if (state.player && hitBox(state.player, state.player.r || 16)) { const push = state.player.y >= v.y ? 1 : -1; state.player.y = Math.max(106, Math.min(canvas.height - 102, v.y + push * (v.hh + (state.player.r || 16) + 6))); if (v.hitCd <= 0) { v.hitCd = 0.96; state.shake = 10; hurtPlayer(26); addFloater(state.player.x, state.player.y - 24, "WAGON IMPACT!", "#facc15"); } } (state.enemies || []).forEach(en => { if (en && en.hp > 0 && hitBox(en, en.r || 17)) { const push = en.y >= v.y ? 1 : -1; en.y = Math.max(106, Math.min(canvas.height - 102, v.y + push * (v.hh + (en.r || 17) + 6))); en.stun = Math.max(en.stun || 0, 0.45); } }); if ((v.dir === 1 && v.x > canvas.width + 170) || (v.dir === -1 && v.x < -170)) state.trafficVehicles.splice(i, 1); } } function drawTrafficHazards(ctx) { const cw = canvas.clientWidth || 1280; (state.trafficVehicles || new Array()).forEach(v => { ctx.save(); if (v.telegraph > 0) { const wx = v.dir === 1 ? 54 : cw - 54; ctx.strokeStyle = "rgba(250,204,21,0.55)"; ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(36, v.y - v.hh); ctx.lineTo(cw - 36, v.y - v.hh); ctx.moveTo(36, v.y + v.hh); ctx.lineTo(cw - 36, v.y + v.hh); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = "rgba(239,96,96,0.9)"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(wx, v.y, 17, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fff"; ctx.font = "900 17px sans-serif"; ctx.textAlign = "center"; ctx.fillText(v.dir === 1 ? ">" : "<", wx, v.y + 6); ctx.restore(); return; } ctx.translate(v.x, v.y); ctx.rotate((v.spinAngle || 0) + (v.isParkedSedan && !v.deflected ? (v.dir < 0 ? Math.PI : 0) : Math.atan2(v.vy || 0, v.dir * (v.speed || 1))));
    if (v.kind === "ny_sedan") {
      if ((v.kineticHits || 0) > 0) { ctx.shadowColor = "#facc15"; ctx.shadowBlur = 16; }
      const hlG = ctx.createLinearGradient(58, 0, 125, 0);
      hlG.addColorStop(0, "rgba(254,240,138,0.34)"); hlG.addColorStop(1, "rgba(254,240,138,0)");
      ctx.fillStyle = hlG;
      ctx.beginPath(); ctx.moveTo(58, -14); ctx.lineTo(125, -30); ctx.lineTo(125, -2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(58, 14); ctx.lineTo(125, 2); ctx.lineTo(125, 30); ctx.closePath(); ctx.fill();
      [[34, -27], [34, 27], [-34, -27], [-34, 27]].forEach(([wx, wy]) => {
        ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(wx - 13, wy - 4.5, 26, 9, 3); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(wx - 7, wy); ctx.lineTo(wx + 7, wy); ctx.stroke();
      });
      ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-52, -26, 104, 52, 16); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-22, -25); ctx.lineTo(18, -25); ctx.moveTo(-22, 25); ctx.lineTo(18, 25); ctx.stroke();
      const bodyG = ctx.createLinearGradient(-50, -21, 52, 21);
      bodyG.addColorStop(0, "#18181b"); bodyG.addColorStop(0.45, "#27272a"); bodyG.addColorStop(1, "#090d16");
      ctx.fillStyle = bodyG; ctx.strokeStyle = (v.kineticHits || 0) > 0 ? "#facc15" : "#090d16"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(-50, -20, 102, 40, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(50, -14, 4, 28);
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(52, 0); ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#96748b"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(6, -15, 11, 30, 3); ctx.fill(); ctx.stroke();
      ctx.fillRect(-16, -18, 18, 4); ctx.fillRect(-38, -18, 18, 4); ctx.fillRect(-16, 14, 18, 4); ctx.fillRect(-38, 14, 18, 4);
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
      ctx.fillRect(57, -21, 3.5, 42); ctx.strokeRect(57, -21, 3.5, 42); ctx.fillRect(-57, -20, 3.5, 40); ctx.strokeRect(-57, -20, 3.5, 40);
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(54, -14, 4.5, 0, Math.PI * 2); ctx.arc(54, 14, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore(); return;
    } ctx.scale(1.38, 1.38); ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.beginPath(); ctx.roundRect(-48, -24, 98, 48, 10); ctx.fill(); ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#291206"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(34, 0, 19, 11, 0, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#090d16"; ctx.fillRect(16, -2, 24, 4); ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(8, -10); ctx.lineTo(28, -8); ctx.moveTo(8, 10); ctx.lineTo(28, 8); ctx.stroke(); [-1, 1].forEach(sy => [-26, 2].forEach(wx => { ctx.fillStyle = "#1c1917"; ctx.fillRect(wx - 7, sy * 21 - 3, 14, 6); })); ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#291206"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-44, -20, 54, 40, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.roundRect(-40, -17, 44, 34, 6); ctx.fill(); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.5; [-28, -16, -4].forEach(rx => { ctx.beginPath(); ctx.moveTo(rx, -17); ctx.lineTo(rx, 17); ctx.stroke(); }); ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(11, -15, 3.2, 0, 6.283); ctx.arc(11, 15, 3.2, 0, 6.283); ctx.fill(); ctx.restore(); }); }

function triggerTrafficImpact(o, v, isPlayer) { const push = o.y >= v.y ? 1 : -1; o.y = Math.max(106, Math.min(canvas.height - 102, v.y + push * (v.hh + (o.r || 16) + 18))); o.x = Math.max(36, Math.min(canvas.width - 36, o.x + v.dir * 42)); o.hitstun = 0.45; o.stun = 0.45; state.effects.push({ type: "ring", x: o.x, y: o.y, r: 10, maxR: 58, color: "#facc15", life: 0.34, maxLife: 0.34 }); if (state.propDebris) for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283 + Math.random() * 0.4, s = 120 + Math.random() * 196; state.propDebris.push({ x: o.x, y: o.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 4, color: v.kind === "car" ? "#ef4444" : "#92400e", life: 0.4, maxLife: 0.4 }); } if (isPlayer) { state.shake = 14; HFTFAudio.playSFX("ult_drop"); hurtPlayer(26); addFloater(o.x, o.y - 26, v.kind === "car" ? "CAR IMPACT!" : "WAGON IMPACT!", "#facc15"); } else { o.hp -= 35; addFloater(o.x, o.y - 22, "RUN OVER!", "#facc15"); } } function updateTrafficHazards(dt) { state.trafficVehicles = state.trafficVehicles || []; const info = typeof getCurrentBgStageInfo === "function" ? getCurrentBgStageInfo() : { part: 1, stage: 1 }; const allowWagon = (info.part === 1 && (info.stage === 1 || info.stage === 3)), allowCar = (info.part === 3 && info.stage === 3); if (!allowWagon && !allowCar) { state.trafficVehicles = []; return; } if ((allowWagon || allowCar) && state.mode === "playing") { state.trafficTimer = (state.trafficTimer || 7) - dt; if (state.trafficTimer <= 0) { state.trafficTimer = 9 + Math.random() * 6; if (allowCar) { [-1, 1].forEach(d => { const cnt = Math.random() < 0.5 ? 1 : (Math.random() < 0.7 ? 2 : 3); for (let c = 0; c < cnt; c++) { spawnTrafficVehicle("car", d); const last = state.trafficVehicles[state.trafficVehicles.length - 1]; if (last) { const gap = 250 + Math.random() * 90; last.x -= d * gap * c; last.telegraph = 0.8 + c * 0.55; } } }); } else { spawnTrafficVehicle("wagon"); } } } for (let i = state.trafficVehicles.length - 1; i >= 0; i--) { const v = state.trafficVehicles[i]; if (v.hitCd > 0) v.hitCd -= dt; if (v.deflectCd > 0) v.deflectCd -= dt; if (v.tsHitCd > 0) v.tsHitCd -= dt; if (v.isRoadRoller && !((state.timeStopTimer > 0) && (!state.timeStopZone || Math.hypot(v.x - state.timeStopZone.x, v.y - state.timeStopZone.y) <= state.timeStopZone.r))) { detonateTrafficVehicle(v); state.trafficVehicles.splice(i, 1); continue; } if (state.player && state.player._noVehDeflect > 0) state.player._noVehDeflect = Math.max(0, state.player._noVehDeflect - dt); if (v.heldByHorus || v.thrownByHorus) v.iceTimer = 2.0; if (v.iceTimer > 0) { v.iceTimer = Math.max(0, v.iceTimer - dt); if (v.iceTimer <= 0 && v.horusFrozen) { v.horusFrozen = false; for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283; state.projectiles.push({ fromPlayer: false, shape: "knife", x: v.x + Math.cos(a) * 28, y: v.y + Math.sin(a) * 28, vx: Math.cos(a) * 440, vy: Math.sin(a) * 440, r: 8, dmg: 28, color: "#38bdf8", life: 1.6 }); } state.effects.push({ type: "ring", x: v.x, y: v.y, r: 16, maxR: 135, color: "#38bdf8", life: 0.4, maxLife: 0.4 }); } } const tsActive = ((state.timeStopTimer > 0 || state.bossTimeStopTimer > 0) && (!state.timeStopZone || Math.hypot(v.x - state.timeStopZone.x, v.y - state.timeStopZone.y) <= state.timeStopZone.r)) || (v.iceTimer > 0); if (!tsActive) { if (v.kind === "car" && !v.horusFrozen && !v.heldByHorus && !v.thrownByHorus && (state.frozenRoadZones || []).length > 0 && v.x >= canvas.width * 0.16 && v.x <= canvas.width * 0.84) { v.horusFrozen = true; v.iceTimer = 5.5; v.vy = (Math.random() < 0.5 ? -1 : 1) * 110; v.spinAngle = v.dir * 0.48; addFloater(v.x, v.y - 24, "ICE SKID!", "#7dd3fc"); } if (!v.isRoadRoller && !v.isParkedSedan && (v.kineticHits || 0) > 0) { detonateTrafficVehicle(v); state.trafficVehicles.splice(i, 1); continue; } if (v.telegraph > 0) { v.telegraph -= dt; continue; } v.x += v.dir * v.speed * dt; v.y += (v.vy || 0) * dt; } if (v.horusFrozen && state.player && (state.player.standExtend > 0 || state.player.barrageTimer > 0 || state.player.isBarraging) && Math.hypot(state.player.x + Math.cos(state.player.angle || 0) * 52 - v.x, state.player.y + Math.sin(state.player.angle || 0) * 52 - v.y) < v.hw + 52) { v.horusFrozen = false; v.iceTimer = 0; v.kineticDmg = 45; detonateTrafficVehicle(v); state.trafficVehicles.splice(i, 1); continue; } if (state.player && (state.player.barrageTimer > 0 || state.player.isBarraging) && Math.hypot(state.player.x + Math.cos(state.player.angle || 0) * 52 - v.x, state.player.y + Math.sin(state.player.angle || 0) * 52 - v.y) < v.hw + 52) stackTrafficKinetic(v); if (state.player && state.player.standExtend > 0 && Math.hypot(state.player.x + Math.cos(state.player.angle || 0) * 44 - v.x, state.player.y + Math.sin(state.player.angle || 0) * 44 - v.y) < v.hw + 46) deflectTrafficVehicle(v, state.player.y); if (v.deflected && !v.thrownByHorus) { const bx = v.x, by = v.y, tmp = { x: v.x, y: v.y, r: v.hh }; if (typeof applyStageBoundaries === "function") applyStageBoundaries(tmp, false); if (Math.hypot(tmp.x - bx, tmp.y - by) > 1.5 || v.y <= 112 || v.y >= canvas.height - 106 || v.x <= 42 || v.x >= canvas.width - 42) { detonateTrafficVehicle(v); state.trafficVehicles.splice(i, 1); continue; } } const hitBox = (o, r) => o && Math.abs(o.x - v.x) < v.hw + r && Math.abs(o.y - v.y) < v.hh + r; if (tickHorusVehicleCarry(v, dt)) { if (v.thrownByHorus) { if (state.player && hitBox(state.player, state.player.r || 16)) { triggerTrafficImpact(state.player, v, true); detonateHorusIceCar(v); state.trafficVehicles.splice(i, 1); continue; } if (v.y <= 98 || v.y >= canvas.height - 118 || v.x <= 26 || v.x >= canvas.width - 26) { detonateHorusIceCar(v); state.trafficVehicles.splice(i, 1); continue; } } continue; } if (!tsActive && state.player && hitBox(state.player, state.player.r || 16) && v.hitCd <= 0) { v.hitCd = 0.7; triggerTrafficImpact(state.player, v, true); } else if (false) { v.hitCd = 0.7; triggerTrafficImpact(state.player, v, true); } (state.enemies || []).forEach(en => { if (en && en.hp > 0 && en.weapon !== "horus" && hitBox(en, en.r || 17) && !(en.stun > 0.3)) triggerTrafficImpact(en, v, false); }); if (v.thrownByHorus && (v.y < 85 || v.y > canvas.height - 85 || v.x < 28 || v.x > canvas.width - 28)) { detonateHorusIceCar(v); state.trafficVehicles.splice(i, 1); continue; } if ((v.dir === 1 && v.x > canvas.width + 180) || (v.dir === -1 && v.x < -180)) state.trafficVehicles.splice(i, 1); } } function drawTrafficHazards(ctx) { if(typeof window.drawTopRequiemHalo==="function") window.drawTopRequiemHalo(ctx, state.player); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const t = performance.now() * 0.015; (state.trafficVehicles || []).forEach(v => { ctx.save(); if (v.telegraph > 0) { ctx.strokeStyle = "rgba(250,204,21,0.5)"; ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(36, v.y - v.hh); ctx.lineTo(canvas.width - 36, v.y - v.hh); ctx.moveTo(36, v.y + v.hh); ctx.lineTo(canvas.width - 36, v.y + v.hh); ctx.stroke(); ctx.restore(); return; } ctx.translate(v.x, v.y); ctx.rotate((v.spinAngle || 0) + (v.isParkedSedan && !v.deflected ? (v.dir < 0 ? Math.PI : 0) : Math.atan2(v.vy || 0, v.dir * (v.speed || 1))));
    if (v.kind === "ny_sedan") {
      if ((v.kineticHits || 0) > 0) { ctx.shadowColor = "#facc15"; ctx.shadowBlur = 16; }
      const hlG = ctx.createLinearGradient(58, 0, 125, 0);
      hlG.addColorStop(0, "rgba(254,240,138,0.34)"); hlG.addColorStop(1, "rgba(254,240,138,0)");
      ctx.fillStyle = hlG;
      ctx.beginPath(); ctx.moveTo(58, -14); ctx.lineTo(125, -30); ctx.lineTo(125, -2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(58, 14); ctx.lineTo(125, 2); ctx.lineTo(125, 30); ctx.closePath(); ctx.fill();
      [[34, -27], [34, 27], [-34, -27], [-34, 27]].forEach(([wx, wy]) => {
        ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(wx - 13, wy - 4.5, 26, 9, 3); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(wx - 7, wy); ctx.lineTo(wx + 7, wy); ctx.stroke();
      });
      ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-52, -26, 104, 52, 16); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-22, -25); ctx.lineTo(18, -25); ctx.moveTo(-22, 25); ctx.lineTo(18, 25); ctx.stroke();
      const bodyG = ctx.createLinearGradient(-50, -21, 52, 21);
      bodyG.addColorStop(0, "#18181b"); bodyG.addColorStop(0.45, "#27272a"); bodyG.addColorStop(1, "#090d16");
      ctx.fillStyle = bodyG; ctx.strokeStyle = (v.kineticHits || 0) > 0 ? "#facc15" : "#090d16"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(-50, -20, 102, 40, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(50, -14, 4, 28);
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(52, 0); ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#96748b"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(6, -15, 11, 30, 3); ctx.fill(); ctx.stroke();
      ctx.fillRect(-16, -18, 18, 4); ctx.fillRect(-38, -18, 18, 4); ctx.fillRect(-16, 14, 18, 4); ctx.fillRect(-38, 14, 18, 4);
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
      ctx.fillRect(57, -21, 3.5, 42); ctx.strokeRect(57, -21, 3.5, 42); ctx.fillRect(-57, -20, 3.5, 40); ctx.strokeRect(-57, -20, 3.5, 40);
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(54, -14, 4.5, 0, Math.PI * 2); ctx.arc(54, 14, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore(); return;
    } ctx.scale(1.38, 1.38); ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.beginPath(); ctx.roundRect(-48, -24, 98, 48, 10); ctx.fill(); if (v.kind === "road_roller") { if (v.dropTimer > 0) { v.dropTimer = Math.max(0, v.dropTimer - 0.016); ctx.translate(0, -Math.pow(v.dropTimer / 0.48, 1.4) * 520); } drawBirdEyeRoadRoller(ctx, v); } else if (false) { ctx.save(); ctx.scale(1.18, 1.18); ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.roundRect(-48, -32, 98, 96, 8); ctx.fill(); [-1, 1].forEach(sy => { ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-45, sy * 23 - 6, 24, 12, 3); ctx.fill(); ctx.stroke(); }); const dG = ctx.createLinearGradient(20, -32, 46, 32); dG.addColorStop(0, "#475596"); dG.addColorStop(0.35, "#e2e8f0"); dG.addColorStop(0.7, "#94a3b8"); dG.addColorStop(1, "#334155"); ctx.fillStyle = dG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(22, -31, 22, 96, 4); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.2; [-20, -10, 0, 10, 20].forEach(ry => { ctx.beginPath(); ctx.moveTo(22, ry); ctx.lineTo(44, ry); ctx.stroke(); }); ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(12, -22); ctx.lineTo(25, -32); ctx.moveTo(12, 22); ctx.lineTo(25, 32); ctx.stroke(); const bG = ctx.createLinearGradient(-42, -20, 18, 20); bG.addColorStop(0, "#a19607"); bG.addColorStop(0.5, "#facc15"); bG.addColorStop(1, "#ca8a04"); ctx.fillStyle = bG; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-42, -19, 58, 38, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(-36, -15, 24, 30, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(8, -11, 4.2, 0, 6.283); ctx.fill(); ctx.fillStyle = "#fef08a"; ctx.font = "bold 11px sans-serif"; ctx.fillText("+" + (v.kineticDmg || 0), -33, 4); ctx.restore(); } else if (v.kind === "car") { [-1, 1].forEach(sy => [-28, 24].forEach(wx => { ctx.fillStyle = "#090d16"; ctx.fillRect(wx - 7, sy * 21 - 3, 14, 6); })); const cG = ctx.createLinearGradient(-46, -20, 46, 20); cG.addColorStop(0, "#1e3a8a"); cG.addColorStop(0.5, "#2596eb"); cG.addColorStop(1, "#1d4ed8"); ctx.fillStyle = cG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-46, -20, 92, 40, 9); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(10, -15, 14, 30, 4); ctx.roundRect(-34, -15, 10, 30, 3); ctx.fill(); ctx.fillStyle = "#cbd5e1"; ctx.fillRect(-48, -18, 3, 36); ctx.fillRect(45, -18, 3, 36); ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(46, -13, 3.2, 0, 6.283); ctx.arc(46, 13, 3.2, 0, 6.283); ctx.fill(); } else { drawDetailedDraftHorse(ctx, t); [-1, 1].forEach(sy => [-28, 2].forEach(wx => { ctx.fillStyle = "#1c1917"; ctx.fillRect(wx - 8, sy * 21 - 3.5, 16, 7); })); ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#291206"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-45, -20, 56, 40, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.roundRect(-41, -17, 45, 34, 6); ctx.fill(); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.6; [-30, -18, -6].forEach(rx => { ctx.beginPath(); ctx.moveTo(rx, -17); ctx.lineTo(rx, 17); ctx.stroke(); }); ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(11, -15, 3.4, 0, 6.283); ctx.arc(11, 15, 3.4, 0, 6.283); ctx.fill(); } if (v.iceTimer > 0) drawFrozenCarGlacier(ctx); ctx.restore(); }); }


function detonateTrafficVehicle(v) { const R = 196; state.shake = 22; HFTFAudio.playSFX("ult_drop"); [R, R * 0.96, R * 0.38].forEach((mr, i) => state.effects.push({ type: "ring", x: v.x, y: v.y, r: 16, maxR: mr, color: i === 0 ? "#ef4444" : (i === 1 ? "#f97316" : "#fef08a"), life: 0.48 - i * 0.06, maxLife: 0.48 - i * 0.06 })); if (state.propDebris) for (let i = 0; i < 18; i++) { const a = (i / 18) * 6.283 + Math.random() * 0.3, s = 196 + Math.random() * 240; state.propDebris.push({ x: v.x, y: v.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 4.5 + Math.random() * 4, color: i % 2 === 0 ? "#f97316" : "#1e293b", life: 0.55, maxLife: 0.55 }); } addFloater(v.x, v.y - 32, "VEHICLE EXPLOSION!", "#f97316"); (state.enemies || []).forEach(en => { if (en && en.hp > 0 && Math.hypot(en.x - v.x, en.y - v.y) <= R + (en.r || 17)) { en.hp -= (baseD + bonusD); en.stun = 0.75; en.burnTimer = 2.5; en.burnDmg = 14; addFloater(en.x, en.y - 24, "-" + (baseD + bonusD) + (v.isRoadRoller ? " ROADA ROLLA!" : " BOOM!"), "#fb923c"); } }); if (state.player && Math.hypot(state.player.x - v.x, state.player.y - v.y) <= R + (state.player.r || 16)) hurtPlayer(55); } function stackTrafficKinetic(v) { const vFrozen = (state.timeStopTimer > 0 && (!state.timeStopZone || Math.hypot(v.x - state.timeStopZone.x, v.y - state.timeStopZone.y) <= state.timeStopZone.r)) || (v.iceTimer > 0); if (!vFrozen || (!v.isRoadRoller && !state.stats.tsVehKinetic) ||  v.tsHitCd > 0) return; v.tsHitCd = 0.09; const cap = v.isRoadRoller ? 196 : 70; if ((v.kineticDmg || 0) >= cap) { addFloater(v.x, v.y - 28, "MAX KINETIC (" + cap + ")!", "#facc15"); return; } v.kineticHits = (v.kineticHits || 0) + 1; v.kineticDmg = Math.min(cap, (v.kineticDmg || 0) + (v.isRoadRoller ? 16 : 10)); v.deflected = true; state.shake = 6; HFTFAudio.playSFX("m1_heavy"); state.effects.push({ type: "ring", x: v.x, y: v.y, r: 12, maxR: 50, color: "#facc15", life: 0.2, maxLife: 0.2 }); addFloater(v.x, v.y - 28, "BARRAGE +" + v.kineticDmg + "/" + cap + "!", "#facc15"); } function deflectTrafficVehicle(v, srcY) { if (state.timeStopTimer > 0 || v.iceTimer > 0 || (state.player && state.player._noVehDeflect > 0) || v.isRoadRoller || v.deflectCd > 0) return; v.deflectCd = 0.28; const push = v.y >= srcY ? 1 : -1; v.vy = (v.vy || 0) + push * 396; v.deflected = true; state.shake = 8; HFTFAudio.playSFX("m1_heavy"); state.effects.push({ type: "ring", x: v.x, y: v.y, r: 10, maxR: 46, color: "#38bdf8", life: 0.25, maxLife: 0.25 }); addFloater(v.x, v.y - 26, "DEFLECTED!", "#38bdf8"); }

function drawVehicleExplosionVfx(ctx, ef, alpha) { const prog = 1 - alpha, R = ef.r * (0.35 + Math.sin(Math.min(1, prog * 1.4) * 1.5708) * 0.75); ctx.save(); ctx.translate(ef.x, ef.y); ctx.fillStyle = "rgba(9,13,22," + (0.45 * alpha) + ")"; ctx.beginPath(); ctx.arc(0, 0, ef.r * 0.92, 0, 6.283); ctx.fill(); for (let s = 0; s < 8; s++) { const a = s * 0.785 + prog * 0.6, d = R * (0.38 + (s % 2) * 0.22); ctx.fillStyle = "rgba(30,41,59," + (0.96 * alpha) + ")"; ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, 26 + prog * 28, 0, 6.283); ctx.fill(); } ctx.shadowColor = "#f97316"; ctx.shadowBlur = 28; const g = ctx.createRadialGradient(0, 0, 6, 0, 0, R); g.addColorStop(0, "rgba(254,249,195," + alpha + ")"); g.addColorStop(0.35, "rgba(251,146,96," + (0.92 * alpha) + ")"); g.addColorStop(0.7, "rgba(220,38,38," + (0.96 * alpha) + ")"); g.addColorStop(1, "rgba(127,29,29,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.283); ctx.fill(); for (let f = 0; f < 6; f++) { const fa = f * 1.047 - prog * 0.9, fd = R * 0.45; ctx.fillStyle = "rgba(253,224,71," + (0.75 * alpha) + ")"; ctx.beginPath(); ctx.arc(Math.cos(fa) * fd, Math.sin(fa) * fd, (18 + (f % 3) * 8) * alpha, 0, 6.283); ctx.fill(); } ctx.restore(); } function detonateTrafficVehicle(v) { const bonusD = v.kineticDmg || 0, R = (v.isRoadRoller ? 215 : 175) + bonusD * 0.45, baseD = v.isRoadRoller ? 96 : 95; state.shake = 26; HFTFAudio.playSFX("ult_drop"); state.effects.push({ type: "vehicle_explosion", x: v.x, y: v.y, r: R, life: 0.96, maxLife: 0.96 }); [R * 1.15, R * 0.85, R * 0.55].forEach((mr, i) => state.effects.push({ type: "ring", x: v.x, y: v.y, r: 18, maxR: mr, color: i === 0 ? "#fef08a" : (i === 1 ? "#f97316" : "#ef4444"), life: 0.55 - i * 0.06, maxLife: 0.55 - i * 0.06 })); if (state.propDebris) for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.283 + Math.random() * 0.25, s = 180 + Math.random() * 280; state.propDebris.push({ x: v.x, y: v.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 4.5 + Math.random() * 5, color: i % 3 === 0 ? "#fef08a" : (i % 3 === 1 ? "#f97316" : "#1e293b"), life: 0.96, maxLife: 0.96 }); } addFloater(v.x, v.y - 34, "VEHICLE EXPLOSION!", "#f97316"); (state.enemies || []).forEach(en => { if (en && en.hp > 0 && Math.hypot(en.x - v.x, en.y - v.y) <= R + (en.r || 17)) { en.hp -= (baseD + bonusD); en.stun = 0.75; en.burnTimer = 2.5; en.burnDmg = 14; addFloater(en.x, en.y - 24, "-" + (baseD + bonusD) + (v.isRoadRoller ? " ROADA ROLLA!" : " BOOM!"), "#fb923c"); } }); if (state.player && Math.hypot(state.player.x - v.x, state.player.y - v.y) <= R + (state.player.r || 16)) hurtPlayer(55); }






function drawPart3Stage3BackdropFill(ctx, w, h) { const inf = typeof getCurrentBgStageInfo === "function" ? getCurrentBgStageInfo() : { part: 1, stage: 1 }; if (inf.part !== 3 || inf.stage !== 3) return; const mx = w * 0.458, fy = h * 0.43 - 10, g = ctx.createLinearGradient(0, 196, 0, fy); g.addColorStop(0, "#14532d"); g.addColorStop(1, "#15803d"); ctx.fillStyle = g; ctx.fillRect(18, 196, mx - 18, Math.max(20, fy - 196)); ctx.fillStyle = "#78716c"; ctx.fillRect(mx * 0.42, 196, 32, Math.max(20, fy - 196)); ctx.fillStyle = "#57534e"; ctx.fillRect(mx - 10, 196, 12, Math.max(20, fy - 196)); for (let px = 46; px < mx - 24; px += 76) { if (Math.abs(px - mx * 0.44) < 32) continue; const cy = (196 + fy) * 0.5; ctx.fillStyle = "#196534"; ctx.beginPath(); ctx.arc(px, cy, 22, 0, 6.283); ctx.fill(); ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(px + 10, cy + 5, 13, 0, 6.283); ctx.fill(); } const rx = w * 0.72, ry = h * 0.58 - 6, rw = w - rx - 18, rh = Math.max(20, ry - 196), rG = ctx.createLinearGradient(rx, 196, w, ry); rG.addColorStop(0, "#713f12"); rG.addColorStop(0.5, "#854d0e"); rG.addColorStop(1, "#713f12"); ctx.fillStyle = rG; ctx.fillRect(rx, 196, rw, rh); ctx.strokeStyle = "#422006"; ctx.lineWidth = 4; ctx.strokeRect(rx + 2, 196, rw - 4, rh - 4); ctx.strokeStyle = "rgba(28,25,23,0.45)"; ctx.lineWidth = 1.2; for (let tx = rx + 22; tx < w - 18; tx += 22) { ctx.beginPath(); ctx.moveTo(tx, 196); ctx.lineTo(tx, ry - 2); ctx.stroke(); } for (let ty = 184; ty < ry - 4; ty += 22) { ctx.beginPath(); ctx.moveTo(rx + 2, ty); ctx.lineTo(w - 20, ty); ctx.stroke(); } ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(rx + rw * 0.32, 196 + rh * 0.36, 18, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#57534e"; ctx.fillRect(rx + rw * 0.96, 196 + rh * 0.25, 38, 28); ctx.strokeRect(rx + rw * 0.96, 196 + rh * 0.25, 38, 28); ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(rx + rw * 0.48, 196 + rh * 0.72, 14, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#b45309"; ctx.beginPath(); ctx.arc(rx + rw * 0.76, 196 + rh * 0.74, 8, 0, 6.283); ctx.fill(); }

function spawnDioRoadRoller(tx, ty) { state.trafficVehicles = state.trafficVehicles || []; state.trafficVehicles.push({ kind: "road_roller", x: tx, y: ty, dir: 0, speed: 0, vy: 0, hw: 58, hh: 44, telegraph: 0, hitCd: 0, deflectCd: 0, kineticDmg: 0, kineticHits: 0, isRoadRoller: true, dropTimer: 0.48 }); state.shake = 18; HFTFAudio.playSFX("ult_drop"); addFloater(tx, ty - 42, "ROADA ROLLA DA!! HIT IT IN TIME STOP!", "#facc15"); }


function drawBirdEyeRoadRoller(ctx, v) { ctx.save(); ctx.scale(1.22, 1.22); [-34, 30].forEach(dx => { const dG = ctx.createLinearGradient(dx - 13, -30, dx + 13, 30); dG.addColorStop(0, "#475596"); dG.addColorStop(0.4, "#cbd5e1"); dG.addColorStop(0.75, "#96748b"); dG.addColorStop(1, "#334155"); ctx.fillStyle = dG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(dx - 13, -30, 26, 96, 4); ctx.fill(); ctx.stroke(); }); ctx.fillStyle = "#ca8a04"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-16, -16, 32, 32, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.roundRect(10, -22, 34, 44, 5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fde047"; ctx.fillRect(14, -18, 22, 36); ctx.strokeRect(14, -18, 22, 36); ctx.fillStyle = "#1e293b"; ctx.fillRect(20, -14, 11, 8); ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.2; [23, 27].forEach(vx => { ctx.beginPath(); ctx.moveTo(vx, -14); ctx.lineTo(vx, -6); ctx.stroke(); }); ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-45, -22, 33, 44, 5); ctx.fill(); ctx.stroke(); [-12, 0, 12].forEach(hy => { ctx.fillStyle = "#fde047"; ctx.fillRect(-41, hy - 5, 24, 10); ctx.strokeRect(-41, hy - 5, 24, 10); }); [-1, 1].forEach(sy => { ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(16, sy * 22 - 3.5, 22, 7, 3); ctx.roundRect(-41, sy * 22 - 3.5, 22, 7, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(30, sy * 22, 2.2, 0, 6.283); ctx.arc(-34, sy * 22, 2.2, 0, 6.283); ctx.fill(); }); ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.roundRect(-9, -10, 11, 20, 3); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(6, 0, 5, 0, 6.283); ctx.stroke(); ctx.strokeStyle = "#090d16"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-16, -20); ctx.lineTo(-16, 20); ctx.moveTo(-16, -13); ctx.lineTo(-36, -13); ctx.moveTo(-16, 0); ctx.lineTo(-36, 0); ctx.moveTo(-16, 13); ctx.lineTo(-36, 13); ctx.stroke(); ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.6; ctx.stroke(); if (v.kineticDmg > 0) { ctx.fillStyle = "#fef08a"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.6; ctx.font = "bold 11px sans-serif"; ctx.strokeText("+" + v.kineticDmg, -42, 4); ctx.fillText("+" + v.kineticDmg, -42, 4); } ctx.restore(); }

function drawGroundedRollerSlam(ctx, ef, alpha) { const sc = 1 + Math.pow(alpha, 2) * 0.28, cr = 92 * (1.15 - alpha * 0.25); ctx.save(); ctx.translate(ef.x, ef.y); ctx.fillStyle = "rgba(15,23,42," + (0.48 * alpha) + ")"; ctx.beginPath(); ctx.ellipse(0, 8, cr, cr * 0.72, 0, 0, 6.283); ctx.fill(); ctx.strokeStyle = "rgba(250,204,21," + (0.96 * alpha) + ")"; ctx.lineWidth = 3 * alpha; ctx.stroke(); ctx.strokeStyle = "rgba(15,23,42," + (0.7 * alpha) + ")"; ctx.lineWidth = 2.2; for (let k = 0; k < 8; k++) { const a = k * 0.785 + 0.2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 28, Math.sin(a) * 22); ctx.lineTo(Math.cos(a) * cr * 0.95, Math.sin(a) * cr * 0.7); ctx.stroke(); } ctx.scale(sc, sc); drawBirdEyeRoadRoller(ctx, { kineticDmg: 0 }); ctx.restore(); }

function applyBossPanelSize(tb) { if (!tb) return; const sc = state.testPanelScale || 1; tb.style.transformOrigin = "top left"; tb.style.transform = "scale(" + sc + ")"; const kids = Array.from(tb.children); for (let i = 2; i < kids.length; i++) kids[i].style.display = state.testPanelMin ? "none" : ""; }

function drawDetailedDraftHorse(ctx, t) { const ph = t * 1.8, st1 = Math.sin(ph) * 6.5, st2 = -st1, bob = Math.cos(ph * 2) * 1.4, sw = Math.sin(ph) * 3.2; ctx.save(); [[-1, st1, st2], [1, st2, st1]].forEach(([sy, fOff, bOff]) => { ctx.fillStyle = "#4a2c18"; ctx.strokeStyle = "#1c1008"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(16 + bOff, sy * 9.5 - 2.6, 10, 5.2, 2.4); ctx.roundRect(35 + fOff, sy * 9 - 2.5, 11, 5, 2.4); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#1c1917"; ctx.fillRect(23 + bOff, sy * 9.5 - 2.5, 3, 5); ctx.fillRect(43 + fOff, sy * 9 - 2.5, 3, 5); }); ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(8, -11); ctx.lineTo(38, -8); ctx.moveTo(8, 11); ctx.lineTo(38, 8); ctx.stroke(); [[-1.6, "#1c1008", 3.6], [0, "#29170d", 2.4], [1.6, "#1c1008", 3]].forEach(([oy, col, lw]) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(15, oy * 0.4); ctx.quadraticCurveTo(7, oy + sw * 0.7, -1, oy + sw * 1.3); ctx.stroke(); }); const bG = ctx.createLinearGradient(13, -12, 46, 12); bG.addColorStop(0, "#4a2c18"); bG.addColorStop(0.5, "#85583a"); bG.addColorStop(1, "#5c3a21"); ctx.fillStyle = bG; ctx.strokeStyle = "#1c1008"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(14, 0); ctx.bezierCurveTo(14, -12.5, 24, -12, 28, -9.5); ctx.bezierCurveTo(33, -11.5, 42, -10.5, 45, -5.5); ctx.lineTo(45, 5.5); ctx.bezierCurveTo(42, 10.5, 33, 11.5, 28, 9.5); ctx.bezierCurveTo(24, 12, 14, 12.5, 14, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#6b442a"; ctx.strokeStyle = "#1c1008"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(42, -5.8); ctx.lineTo(52 + bob, -5.2); ctx.lineTo(96 + bob, -3.4); ctx.quadraticCurveTo(96 + bob, 0, 96 + bob, 3.4); ctx.lineTo(52 + bob, 5.2); ctx.lineTo(42, 5.8); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#29170d"; ctx.beginPath(); ctx.ellipse(96.5 + bob, 0, 2.6, 3.3, 0, 0, 6.283); ctx.fill(); [-1, 1].forEach(sy => { ctx.fillStyle = "#5c3a21"; ctx.beginPath(); ctx.moveTo(49 + bob, sy * 4.8); ctx.lineTo(47 + bob, sy * 9.5); ctx.lineTo(52.5 + bob, sy * 5.2); ctx.closePath(); ctx.fill(); ctx.stroke(); }); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(39, -9); ctx.quadraticCurveTo(42, 0, 39, 9); ctx.stroke(); ctx.strokeStyle = "#1c1008"; ctx.lineWidth = 3.8; ctx.beginPath(); ctx.moveTo(31, 0); ctx.quadraticCurveTo(40, sw * 0.25, 50 + bob, 0); ctx.stroke(); ctx.restore(); }

 function execHorusCarFreeze(en) { en.horusStreetFreezeCd = 14.0; state.trafficVehicles = state.trafficVehicles || []; let target = state.trafficVehicles.find(v => v.kind === "car" && v.x > 96 && v.x < canvas.width - 96); if (!target) { const dir = Math.random() < 0.5 ? 1 : -1; target = { kind: "car", x: canvas.width * (0.35 + Math.random() * 0.3), y: canvas.height * 0.78, dir, speed: 330, hw: 72, hh: 34, telegraph: 0, hitCd: 0, deflectCd: 0 }; state.trafficVehicles.push(target); } target.iceTimer = 3.2; target.horusFrozen = true; target.deflected = false; target.vy = 0; HFTFAudio.playSFX("beam"); state.effects.push({ type: "ring", x: target.x, y: target.y, r: 16, maxR: 115, color: "#38bdf8", life: 0.4, maxLife: 0.4 }); addFloater(target.x, target.y - 34, "HORUS: CRYO-CAR TRAP! SMASH IT!", "#38bdf8"); }

function drawPetShopAndHorusModel(ctx, en) { const t = performance.now(), flap = Math.sin(t * 0.016) * 8, ext = en && (en.standExtend > 0 || (en.windup || 0) > 0 || en.horusCone || en.horusBeamAnim); ctx.save(); if (en && en.horusOverPincer) { ctx.rotate(-(en.angle || 0)); ctx.translate(0, -56); ctx.rotate(Math.PI * 0.5); } else { ctx.translate(ext ? 34 : -22, ext ? -4 : -28); } ctx.scale(ext ? 1.18 : 1.04, ext ? 1.18 : 1.04); ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 20; for (let i = -4; i <= 4; i++) { const a = Math.PI + i * 0.24 + Math.sin(t * 0.008 + i) * 0.07, len = 26 + Math.abs(i) * 2.2; ctx.strokeStyle = i % 2 === 0 ? "#e0f2fe" : "#38bdf8"; ctx.lineWidth = 3.2 - Math.abs(i) * 0.25; ctx.beginPath(); ctx.moveTo(-4, i * 2); ctx.quadraticCurveTo(-15, i * 6.5, -4 + Math.cos(a) * len, i * 9.5); ctx.stroke(); } const bG = ctx.createLinearGradient(-14, -10, 18, 10); bG.addColorStop(0, "#78716c"); bG.addColorStop(0.45, "#f5f5f4"); bG.addColorStop(1, "#a8a29e"); ctx.fillStyle = bG; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.ellipse(0, 0, 15, 8.5, 0, 0, 6.283); ctx.fill(); ctx.stroke(); [-6, -1, 4].forEach(rx => { ctx.fillStyle = "#e7e5e4"; ctx.fillRect(rx - 1.8, -12.5, 3.6, 25); ctx.strokeRect(rx - 1.8, -12.5, 3.6, 25); }); const iG = ctx.createLinearGradient(4, -18, 22, 18); iG.addColorStop(0, "#0284c7"); iG.addColorStop(0.5, "#bae6fd"); iG.addColorStop(1, "#f8fafc"); ctx.fillStyle = iG; ctx.beginPath(); ctx.moveTo(5, -10); ctx.lineTo(21, -18); ctx.lineTo(12, -6); ctx.moveTo(5, 10); ctx.lineTo(21, 18); ctx.lineTo(12, 6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = bG; ctx.beginPath(); ctx.moveTo(28, 0); ctx.lineTo(10, -8); ctx.lineTo(5, 0); ctx.lineTo(10, 8); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(15, -3.2, 2.2, 0, 6.283); ctx.arc(15, 3.2, 2.2, 0, 6.283); ctx.fill(); ctx.restore(); ctx.save(); [-1, 1].forEach(sd => { ctx.strokeStyle = "#a21caf"; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.moveTo(-2, sd * 7); ctx.quadraticCurveTo(-22, sd * (23 - flap * 0.4), -40, sd * 12); ctx.stroke(); ctx.strokeStyle = "#f0abfc"; ctx.lineWidth = 2; ctx.stroke(); const wG = ctx.createLinearGradient(6, 0, -28, sd * 44); wG.addColorStop(0, "#5c4033"); wG.addColorStop(1, "#27170e"); ctx.fillStyle = wG; ctx.strokeStyle = "#1c1008"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.moveTo(7, sd * 7); ctx.quadraticCurveTo(-6, sd * (45 - flap), -29, sd * (34 - flap * 0.85)); ctx.lineTo(-13, sd * 7); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(5, sd * 7); ctx.quadraticCurveTo(-4, sd * (26 - flap * 0.5), -16, sd * (19 - flap * 0.4)); ctx.lineTo(-9, sd * 7); ctx.closePath(); ctx.fill(); }); ctx.fillStyle = "#5c4033"; ctx.strokeStyle = "#1c1008"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.ellipse(-2, 0, 15, 10, 0, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#d946ef"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(4, 0, 10, -1.75, 1.75); ctx.stroke(); [-0.36, 0, 0.36].forEach(pa => { ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(2, 0); ctx.quadraticCurveTo(-11, pa * 28, -24, pa * 36); ctx.stroke(); }); ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.moveTo(14, -3.8); ctx.lineTo(25, 0); ctx.lineTo(14, 3.8); ctx.closePath(); ctx.fill(); ctx.stroke(); const hG = ctx.createRadialGradient(5, 0, 1, 5, 0, 9); hG.addColorStop(0, "#f8fafc"); hG.addColorStop(1, "#96748b"); ctx.fillStyle = hG; ctx.beginPath(); ctx.arc(5, 0, 8.6, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(9.5, 0, 3.4, 0, 6.283); ctx.fill(); ctx.restore(); } function execHorusCarFreeze(en) { en.horusStreetFreezeCd = 14.0; state.trafficVehicles = state.trafficVehicles || []; state.frozenRoadZones = state.frozenRoadZones || []; let target = state.trafficVehicles.find(v => v.kind === "car" && v.x > 96 && v.x < canvas.width - 96); if (!target) { const dir = Math.random() < 0.5 ? 1 : -1; target = { kind: "car", x: canvas.width * (0.35 + Math.random() * 0.3), y: canvas.height * 0.78, dir, speed: 330, hw: 72, hh: 34, telegraph: 0, hitCd: 0, deflectCd: 0 }; state.trafficVehicles.push(target); } target.iceTimer = 3.6; target.horusFrozen = true; target.deflected = false; target.vy = 0; state.frozenRoadZones.push({ x: target.x, y: target.y, w: 296, h: 86, life: 5.5, maxLife: 5.5 }); HFTFAudio.playSFX("beam"); state.shake = 10; state.effects.push({ type: "stingy_beam", x1: en.x, y1: en.y, x2: target.x, y2: target.y, color: "#38bdf8", life: 0.38, maxLife: 0.38 }); state.effects.push({ type: "ring", x: target.x, y: target.y, r: 18, maxR: 135, color: "#bae6fd", life: 0.45, maxLife: 0.45 }); addFloater(target.x, target.y - 36, "HORUS: GLACIER ROAD TRAP! SMASH CAR!", "#38bdf8"); }

function execHorusCarFreeze(en) { en.horusStreetFreezeCd = 14.0; en.horusBeamAnim = { t: 0, sx: en.x, sy: en.y, tx: canvas.width * 0.5, ty: canvas.height * 0.44, fired: false }; en.invuln = 1.45; addFloater(en.x, en.y - 34, "HORUS: GLACIER STREET FREEZE!", "#38bdf8"); } function tickHorusStreetBeam(en, dt) { const st = en && en.horusBeamAnim; if (!st) return false; st.t += dt; en.standExtend = 0.4; if (st.t < 0.45) { const p = st.t / 0.45; en.x = st.sx + (st.tx - st.sx) * p; en.y = st.sy + (st.ty - st.sy) * p; return true; } en.x = st.tx; en.y = st.ty; en.angle = Math.PI * 0.5; if (!st.fired) { st.fired = true; const ry = canvas.height * 0.76, rh = Math.max(120, canvas.height * 0.25); HFTFAudio.playSFX("beam"); state.shake = 14; state.frozenRoadZones = [{ x: canvas.width * 0.5, y: ry, w: canvas.width - 36, h: rh, life: 12.5, maxLife: 12.5 }]; state.trafficVehicles = state.trafficVehicles || []; const cars = state.trafficVehicles.filter(v => v.kind === "car" && v.x >= canvas.width * 0.14 && v.x <= canvas.width * 0.86 && v.y >= canvas.height * 0.96); cars.forEach(c => { c.iceTimer = 8.5; c.horusFrozen = true; c.deflected = false; c.vy = 0; }); if (state.player && Math.abs(state.player.y - ry) < 52) hurtPlayer(Math.round(en.dmg * 0.85)); } if (st.t >= 1.35) { en.invuln = 0; en.horusBeamAnim = null; en.horusThrowStart = performance.now(); triggerHorusCarThrow(en); } return true; } function drawHorusStreetBeam(ctx, en) { const st = en && en.horusBeamAnim; if (!st || st.t < 0.45) return; const prog = Math.min(1, (st.t - 0.45) / 0.9), bx = canvas.width * (0.12 + prog * 0.76), by = canvas.height * 0.78; ctx.save(); ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 24; ctx.strokeStyle = "rgba(56,189,248,0.55)"; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(en.x, en.y + 16); ctx.lineTo(bx, by); ctx.stroke(); ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 12; ctx.stroke(); ctx.fillStyle = "#bae6fd"; ctx.beginPath(); ctx.arc(bx, by, 28, 0, 6.283); ctx.fill(); ctx.restore(); }

function spawnTrafficVehicle(kind, dir) { const isCar = kind === "car", d = dir || (Math.random() < 0.5 ? 1 : -1), laneY = isCar ? (d === -1 ? canvas.height * 0.71 : canvas.height * 0.82) : canvas.height * (0.28 + Math.random() * 0.44); state.trafficVehicles = state.trafficVehicles || []; state.trafficVehicles.push({ kind: kind || "wagon", x: d === 1 ? -140 : canvas.width + 140, y: laneY, dir: d, speed: isCar ? 340 : 330, hw: 72, hh: 34, telegraph: 1.0, hitCd: 0, deflectCd: 0 }); } function drawRidgedGlacierRoad(ctx, fz) { const a = Math.min(1, fz.life), x1 = fz.x - fz.w * 0.5, x2 = fz.x + fz.w * 0.5, y1 = fz.y - fz.h * 0.5, y2 = fz.y + fz.h * 0.5; ctx.save(); ctx.globalAlpha = a * 0.92; const fg = ctx.createLinearGradient(0, y1, 0, y2); fg.addColorStop(0, "#0284c7"); fg.addColorStop(0.5, "#7dd3fc"); fg.addColorStop(1, "#0396a1"); ctx.fillStyle = fg; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x1, y1 + 8); for (let tx = x1 + 24; tx < x2; tx += 36) ctx.lineTo(tx, y1 + ((tx / 36) % 2 === 0 ? -9 : 6)); ctx.lineTo(x2, y1 + 8); ctx.lineTo(x2, y2 - 6); for (let tx = x2 - 24; tx > x1; tx -= 36) ctx.lineTo(tx, y2 + ((tx / 36) % 2 === 0 ? 8 : -5)); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "rgba(248,250,252,0.7)"; ctx.lineWidth = 1.6; for (let cx = x1 + 40; cx < x2 - 30; cx += 95) { ctx.beginPath(); ctx.moveTo(cx, y1 + 10); ctx.lineTo(cx + 28, (y1 + y2) * 0.5); ctx.lineTo(cx - 12, y2 - 10); ctx.stroke(); } ctx.restore(); } function drawFrozenCarGlacier(ctx) { ctx.save(); ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 16; const ig = ctx.createLinearGradient(-56, -32, 56, 32); ig.addColorStop(0, "rgba(2,132,199,0.96)"); ig.addColorStop(0.5, "rgba(186,230,253,0.52)"); ig.addColorStop(1, "rgba(248,250,252,0.96)"); ctx.fillStyle = ig; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-58, 0); ctx.lineTo(-46, -26); ctx.lineTo(-18, -32); ctx.lineTo(12, -28); ctx.lineTo(48, -24); ctx.lineTo(96, 0); ctx.lineTo(48, 24); ctx.lineTo(12, 28); ctx.lineTo(-18, 32); ctx.lineTo(-46, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-36, -20); ctx.lineTo(0, 0); ctx.lineTo(36, 18); ctx.moveTo(-24, 18); ctx.lineTo(18, -16); ctx.stroke(); ctx.restore(); }

function triggerHorusCarThrow(en) { if ((en.stun || 0) > 0 || (en.stunTimer || 0) > 0) return false; if (en.horusThrowStart && (performance.now() - en.horusThrowStart) >= 8000) { en.horusThrowStart = 0; en.attackCd = 0.25; return false; } state.trafficVehicles = state.trafficVehicles || []; const car = state.trafficVehicles.find(v => v.kind === "car" && (v.horusFrozen || v.iceTimer > 0) && !v.heldByHorus && !v.thrownByHorus); if (!car) return false; car.heldByHorus = en; car.holdTimer = 0.95; car.iceTimer = Math.max(car.iceTimer || 0, 3.5); addFloater(en.x, en.y - 38, "HORUS: GLACIER CAR THROW!", "#38bdf8"); HFTFAudio.playSFX("beam"); return true; } function tickHorusVehicleCarry(v, dt) { if (v.heldByHorus) { const en = v.heldByHorus; if (!en || en.hp <= 0 || (en.stun || 0) > 0 || (en.stunTimer || 0) > 0) { v.heldByHorus = null; return false; } v.holdTimer -= dt; v.x = en.x; v.y = en.y - 44; if (v.holdTimer <= 0) { v.heldByHorus = null; v.thrownByHorus = true; v.deflected = true; const a = state.player ? Math.atan2(state.player.y - v.y, state.player.x - v.x) : Math.PI * 0.5; v.dir = Math.cos(a) >= 0 ? 1 : -1; v.speed = Math.abs(Math.cos(a)) * 960 || 12; v.vy = Math.sin(a) * 960; HFTFAudio.playSFX("ult_drop"); state.shake = 12; } return true; } return false; }

function detonateHorusIceCar(v) { const R = 196; state.shake = 18; HFTFAudio.playSFX("beam"); [R * 1.1, R * 0.75, R * 0.45].forEach((mr, i) => state.effects.push({ type: "ring", x: v.x, y: v.y, r: 16, maxR: mr, color: i === 0 ? "#f8fafc" : (i === 1 ? "#38bdf8" : "#0284c7"), life: 0.48 - i * 0.05, maxLife: 0.48 - i * 0.05 })); for (let k = 0; k < 10; k++) { const a = (k / 10) * 6.283; state.projectiles.push({ fromPlayer: false, shape: "icicle", x: v.x + Math.cos(a) * 24, y: v.y + Math.sin(a) * 24, vx: Math.cos(a) * 470, vy: Math.sin(a) * 470, r: 8, dmg: 30, color: "#7dd3fc", life: 1.7 }); } if (state.propDebris) for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283 + Math.random() * 0.25, s = 170 + Math.random() * 250; state.propDebris.push({ x: v.x, y: v.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 4.5 + Math.random() * 4.5, color: i % 2 === 0 ? "#f8fafc" : "#38bdf8", life: 0.6, maxLife: 0.6 }); } addFloater(v.x, v.y - 32, "GLACIER SHATTER!", "#38bdf8"); if (state.player && Math.hypot(state.player.x - v.x, state.player.y - v.y) <= R + (state.player.r || 16)) hurtPlayer(42); }

function tickHorusVehicleCarry(v, dt) { if (v.heldByHorus) { const en = v.heldByHorus; if (!en || en.hp <= 0 || (en.stun || 0) > 0 || (en.stunTimer || 0) > 0) { v.heldByHorus = null; return false; } v.holdTimer -= dt; v.x = en.x; v.y = en.y - 44; if (v.holdTimer <= 0) { v.heldByHorus = null; v.thrownByHorus = true; v.deflected = true; const a = state.player ? Math.atan2(state.player.y - v.y, state.player.x - v.x) : Math.PI * 0.5; v.throwVx = Math.cos(a) * 960; v.throwVy = Math.sin(a) * 960; v.dir = v.throwVx >= 0 ? 1 : -1; v.speed = Math.abs(v.throwVx) || 1; v.vy = v.throwVy; HFTFAudio.playSFX("ult_drop"); state.shake = 12; setTimeout(() => { if (en && en.hp > 0) triggerHorusCarThrow(en); }, 750); } return true; } if (v.thrownByHorus) { v.x += (v.throwVx || 0) * dt; v.y += (v.throwVy || 0) * dt; return true; } return false; }


 function drawVehicleDirectionArrows(ctx) { const tvs = state.trafficVehicles; if (!Array.isArray(tvs) || !tvs.length) return; const pulse = 0.96 + 0.35 * Math.sin(performance.now() * 0.014); tvs.forEach(v => { if (!v || v.isRoadRoller || (v.iceTimer || 0) > 0) return; const sp = Math.hypot(v.vx || 0, v.vy || 0); if (sp < 8) return; const ang = Math.atan2(v.vy || 0, v.vx || 0), off = (v.hw || 38) + 22; let ax = v.x + Math.cos(ang) * off, ay = v.y + Math.sin(ang) * off; ax = Math.max(26, Math.min(canvas.width - 26, ax)); ay = Math.max(108, Math.min(canvas.height - 104, ay)); ctx.save(); ctx.translate(ax, ay); ctx.rotate(ang); ctx.globalAlpha = pulse; ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(-9, -12); ctx.lineTo(-4, 0); ctx.lineTo(-9, 12); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(-7, -9); ctx.lineTo(-3, 0); ctx.lineTo(-7, 9); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }); }

 function drawVehicleDirectionArrows(ctx) { const tvs = state.trafficVehicles; if (!Array.isArray(tvs) || !tvs.length) return; const pulse = 0.96 + 0.35 * Math.sin(performance.now() * 0.014); tvs.forEach(v => { if (!v || v.isRoadRoller || (v.iceTimer || 0) > 0) return; const vx = v.vx || 0, vy = v.vy || (v.dir ? v.dir * (v.speed || 180) : 0); if (Math.hypot(vx, vy) < 5) return; const ang = Math.atan2(vy, vx), off = Math.max(v.hw || 34, v.hh || 34) + 22; let ax = Math.max(28, Math.min(canvas.width - 28, v.x + Math.cos(ang) * off)), ay = Math.max(108, Math.min(canvas.height - 104, v.y + Math.sin(ang) * off)); ctx.save(); ctx.translate(ax, ay); ctx.rotate(ang); ctx.globalAlpha = pulse; ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-10, -13); ctx.lineTo(-4, 0); ctx.lineTo(-10, 13); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(-8, -10); ctx.lineTo(-3, 0); ctx.lineTo(-8, 10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }); }

 function drawVehicleDirectionArrows(ctx) { const tvs = state.trafficVehicles; if (!Array.isArray(tvs) || !tvs.length) return; const pulse = 0.55 + 0.45 * Math.sin(performance.now() * 0.02); tvs.forEach(v => { if (!v || v.isRoadRoller || (v.iceTimer || 0) > 0) return; const offLeft = v.x < 42, offRight = v.x > canvas.width - 42, offTop = v.y < 104, offBot = v.y > canvas.height - 118; if (!((v._warnT || 0) > 0 || offLeft || offRight || offTop || offBot)) return; const vx = typeof v.vx === "number" && v.vx !== 0 ? v.vx : (typeof v.speed === "number" && !v.vy ? (v.dir || 1) * v.speed : 0); const vy = typeof v.vy === "number" ? v.vy : 0; const ang = Math.hypot(vx, vy) > 1 ? Math.atan2(vy, vx) : (offRight ? Math.PI : (offLeft ? 0 : (offBot ? -1.5708 : 1.5708))); const ax = Math.max(38, Math.min(canvas.width - 38, v.x)); const ay = Math.max(114, Math.min(canvas.height - 108, v.y)); ctx.save(); ctx.translate(ax, ay); ctx.globalAlpha = pulse; ctx.fillStyle = "rgba(127,29,29,0.9)"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.rotate(ang); ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(-7, -10); ctx.lineTo(-3, 0); ctx.lineTo(-7, 10); ctx.closePath(); ctx.fill(); ctx.restore(); }); }


function tuneTrafficVehicles(dt) { const tvs = state.trafficVehicles; const isP1 = (state.arc === "p1" || state.arc === 1 || (!state.isBossArena && (state.wave || 1) <= 5)); if (isP1 && typeof state.trafficTimer === "number" && state.trafficTimer > 0 && state.trafficTimer < 4.5 && !state._p1TimerExtended) { state.trafficTimer += 4.2; state._p1TimerExtended = true; } if (!Array.isArray(tvs)) return; for (let i = tvs.length - 1; i >= 0; i--) { const v = tvs[i]; if (!v || v.isRoadRoller) continue; if (!v._tuned) { v._tuned = true; v._warnT = 0.9; state._p1TimerExtended = false; if (isP1) { if (typeof v.vx === "number") v.vx *= 0.42; if (typeof v.vy === "number") v.vy *= 0.42; if (typeof v.speed === "number") v.speed *= 0.42; v._wagonScale = 1.45; if (typeof v.hw === "number") v.hw = Math.round(v.hw * 1.45); if (typeof v.hh === "number") v.hh = Math.round(v.hh * 1.45); } } if (v._warnT > 0) { v._warnT -= (dt || 0.016); const sp = Math.hypot(v.vx || 0, v.vy || 0); if (sp > 0) { const a = Math.atan2(v.vy || 0, v.vx || 0); v.x -= Math.cos(a) * sp * (dt || 0.016); v.y -= Math.sin(a) * sp * (dt || 0.016); } else if (typeof v.speed === "number") { v.x -= (v.dir || 1) * v.speed * (dt || 0.016); } } } }





window.addEventListener("keydown", function(ev) { const p = window.state && state.player; if (!p || state.screen !== "playing") return; const k = (ev.key || "").toLowerCase(); if (k !== "e" && k !== "z") return; const bRem = Math.max(p.barrageTimer || 0, p.barrage || 0, p.oraTimer || 0); if (bRem > 0.12 && (!p._barrageStartMs || performance.now() - p._barrageStartMs > 220)) { p.barrageTimer = 0; p.barrage = 0; p.oraTimer = 0; p._barrageHold = false; p._barrageStartMs = 0; p._barrageCanceled = true; p._suppressBarrageKb = 0.25; addFloater(p.x, p.y - 32, "BARRAGE CANCELED", "#94a3b8"); ev.stopImmediatePropagation(); } else if (bRem <= 0.12) { p._barrageHold = true; p._barrageCanceled = false; p._barrageStartMs = performance.now(); } }, true); window.addEventListener("keyup", function(ev) { const p = window.state && state.player; const k = (ev.key || "").toLowerCase(); if (p && (k === "e" || k === "z") && p._barrageHold) { ev.stopImmediatePropagation(); } }, true);

function applyUniversalThirdM1Knockback(dt) { const p = state.player; if (!p || !Array.isArray(state.enemies)) return; if ((p._suppressBarrageKb || 0) > 0) p._suppressBarrageKb = Math.max(0, p._suppressBarrageKb - dt); const bRem = Math.max(p.barrageTimer || 0, p.barrage || 0, p.oraTimer || 0); const isBarrageEnd = (p._prevBarrage > 0 && bRem <= 0.14 && !(p._suppressBarrageKb > 0)); p._prevBarrage = bRem; state.enemies.forEach(en => { if (!en || !(en.hp > 0)) return; const _inTs = (state.timeStopTimer > 0 && state.timeStopZone && Math.hypot(en.x - state.timeStopZone.x, en.y - state.timeStopZone.y) <= state.timeStopZone.r + (en.r || 16)); if (_inTs || (p._suppressBarrageKb || 0) > 0) { en.kbVx = 0; en.kbVy = 0; en._prevM1Hp = en.hp; return; } if (Math.hypot(en.kbVx || 0, en.kbVy || 0) > 18) { en.x += en.kbVx * dt; en.y += en.kbVy * dt; en.kbVx *= Math.pow(0.035, dt); en.kbVy *= Math.pow(0.035, dt); if (typeof applyStageBoundaries === "function") applyStageBoundaries(en, true); } else { en.kbVx = 0; en.kbVy = 0; } const hitThisTick = (en._prevM1Hp !== undefined && en.hp < en._prevM1Hp); const thirdM1 = hitThisTick && p.attackCd > 0 && (p.comboStep === 0 || p.comboStep === 3); const barrageFin = isBarrageEnd && (hitThisTick || Math.hypot(en.x - p.x, en.y - p.y) <= 135); if (thirdM1 || barrageFin) { const ka = Math.atan2(en.y - p.y, en.x - p.x); en.kbVx = Math.cos(ka) * (barrageFin ? 796 : 960); en.kbVy = Math.sin(ka) * (barrageFin ? 796 : 960); const bonusStun = (barrageFin ? 0.28 : 0.24) + 0.25; en.hitstun = Math.max(en.hitstun || 0, bonusStun); en.stun = Math.max(en.stun || 0, bonusStun); en.stunTimer = Math.max(en.stunTimer || 0, bonusStun); state.shake = Math.max(state.shake || 0, barrageFin ? 8 : 6); if (barrageFin) HFTFAudio.playSFX("m1_heavy"); state.effects.push({ type: "ring", x: en.x, y: en.y, r: 10, maxR: barrageFin ? 96 : 52, color: barrageFin ? "#f8fafc" : "#facc15", life: 0.26, maxLife: 0.26 }); } else if ((en.kbVx || 0) !== 0 && !en._kbStunAdded && ((en.stun || 0) > 0 || (en.hitstun || 0) > 0)) { en._kbStunAdded = true; en.stun = (en.stun || 0) + 0.25; en.stunTimer = (en.stunTimer || 0) + 0.25; en.hitstun = (en.hitstun || 0) + 0.25; } if (Math.hypot(en.kbVx || 0, en.kbVy || 0) <= 18) en._kbStunAdded = false; en._prevM1Hp = en.hp; }); }

window.addEventListener("keydown", function(ev) { const p = window.state && state.player; if (!p || state.mode !== "playing") return; const k = (ev.key || "").toLowerCase(); if (k !== "e" && k !== "z") return; const bRem = Math.max(p.barrageTimer || 0, p.barrage || 0, p.oraTimer || 0); if (bRem > 0.12 && (!p._barrageStartMs || performance.now() - p._barrageStartMs > 220)) { p.barrageTimer = 0; p.barrage = 0; p.oraTimer = 0; p.standExtend = 0; p.wasBarraging = false; p._barrageHold = false; p._barrageCanceled = true; p._suppressBarrageKb = 0.35; p._barrageStartMs = 0; addFloater(p.x, p.y - 32, "BARRAGE CANCELED", "#94a3b8"); ev.preventDefault(); ev.stopImmediatePropagation(); } else if (bRem <= 0.12) { p._barrageHold = true; p._barrageCanceled = false; p._suppressBarrageKb = 0; p._barrageStartMs = performance.now(); } }, true); window.addEventListener("keyup", function(ev) { const p = window.state && state.player; const k = (ev.key || "").toLowerCase(); if (p && (k === "e" || k === "z") && p._barrageHold) { ev.preventDefault(); ev.stopImmediatePropagation(); } }, true);



window.addEventListener("keydown", function(ev) { const p = window.state && state.player; if (!p || state.mode !== "playing") return; if (false && (ev.code === "KeyC" || (ev.key || "").toLowerCase() === "c") && typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "jotaro" && !(typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved("jotaro")) && !(p.cds && p.cds.C > 0) && (p.stam || 0) >= 28 && !p._crusherReleasing) { if (false) p._aimingStarCrusher = true; ev.preventDefault(); ev.stopImmediatePropagation(); } }, true); window.addEventListener("keyup", function(ev) { const p = window.state && state.player; if (!p) return; if ((ev.code === "KeyC" || (ev.key || "").toLowerCase() === "c") && p._aimingStarCrusher) { p._aimingStarCrusher = false; p._crusherReleasing = true; try { if (typeof useSkill === "function") useSkill("C"); } finally { p._crusherReleasing = false; } ev.preventDefault(); ev.stopImmediatePropagation(); } }, true); function _unusedDrawAbilityMaxRangeRings(ctx) { if (typeof state === "undefined" || state.mode !== "playing" || !state.player) return; const p = state.player, k = typeof keys !== "undefined" ? keys : {}; const chId = typeof selectedChar !== "undefined" && selectedChar ? selectedChar.id : ""; const mx = typeof mouse !== "undefined" ? mouse.x : p.x, my = typeof mouse !== "undefined" ? mouse.y : p.y; if (chId === "jotaro" && (p._aimingStarCrusher || k["KeyC"]) && !(p.cds && p.cds.C > 0)) { const maxCr = 296, dx = mx - p.x, dy = my - p.y, d = Math.hypot(dx, dy), tx = d > maxCr ? p.x + (dx / d) * maxCr : mx, ty = d > maxCr ? p.y + (dy / d) * maxCr : my; ctx.save(); ctx.strokeStyle = "rgba(192,132,252,0.85)"; ctx.lineWidth = 2.4; ctx.setLineDash([7, 6]); ctx.beginPath(); ctx.arc(p.x, p.y, maxCr, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(tx, ty); ctx.stroke(); ctx.beginPath(); ctx.arc(tx, ty, 38, 0, 6.283); ctx.stroke(); ctx.restore(); } if ((chId === "jotaro" || chId === "dio") && (state.tsAiming || k["KeyV"]) && !(p.cds && p.cds.V > 0)) { const maxTs = 320 * (state.stats && state.stats.vRadiusMult ? state.stats.vRadiusMult : 1), dx = mx - p.x, dy = my - p.y, d = Math.hypot(dx, dy), tx = d > maxTs ? p.x + (dx / d) * maxTs : mx, ty = d > maxTs ? p.y + (dy / d) * maxTs : my; ctx.save(); ctx.strokeStyle = "rgba(250,204,21,0.85)"; ctx.lineWidth = 2.4; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.arc(p.x, p.y, maxTs, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(tx, ty); ctx.stroke(); ctx.restore(); } }



















































































































































































































































































































































































