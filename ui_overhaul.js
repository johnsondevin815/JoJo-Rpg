(function(){ const pcs = new Map(); window.CARD_MODEL_RENDERERS = window.CARD_MODEL_RENDERERS || {}; window.registerCardModel = function(key, fn){ window.CARD_MODEL_RENDERERS[key.toLowerCase()] = fn; }; function drawTarotBackdrop(c, w, h, accent){
    const cx = w * 0.5, cy = h * 0.5;
    const bg = c.createRadialGradient(cx, cy, 6, cx, cy, w * 0.58);
    bg.addColorStop(0, "rgba(49,46,129,0.55)"); bg.addColorStop(0.58, "rgba(15,23,42,0.88)"); bg.addColorStop(1, "rgba(9,13,22,0.98)");
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(250,204,21,0.14)"; c.lineWidth = 1;
    c.beginPath(); c.arc(cx, cy, 38, 0, 6.283); c.moveTo(cx - 56, cy); c.lineTo(cx + 56, cy); c.moveTo(cx, cy - 42); c.lineTo(cx, cy + 42); c.stroke();
    const stars = new Array([22, 20], [w - 22, 20], [22, h - 18], [w - 22, h - 18], [38, cy], [w - 38, cy]);
    stars.forEach(([sx, sy]) => {
      c.fillStyle = accent || "#fde047"; c.beginPath();
      c.moveTo(sx, sy - 3.5); c.lineTo(sx + 1.2, sy - 1.2); c.lineTo(sx + 3.5, sy); c.lineTo(sx + 1.2, sy + 1.2);
      c.lineTo(sx, sy + 3.5); c.lineTo(sx - 1.2, sy + 1.2); c.lineTo(sx - 3.5, sy); c.lineTo(sx - 1.2, sy - 1.2); c.closePath(); c.fill();
    });
    c.strokeStyle = "rgba(250,204,21,0.45)"; c.lineWidth = 1.4; c.strokeRect(4, 4, w - 8, h - 8);
    c.strokeStyle = "rgba(146,64,14,0.65)"; c.lineWidth = 1; c.strokeRect(7, 7, w - 14, h - 14);
  }
  function drawCardArt(cv, title){
    const c = cv.getContext("2d"), w = cv.width, h = cv.height, cx = w * 0.5, cy = h * 0.54, t = (title || "").toLowerCase();
    c.clearRect(0, 0, w, h); c.save();
    drawTarotBackdrop(c, w, h, "#fde047");
    for(const k in window.CARD_MODEL_RENDERERS){
      if(t.includes(k)){ window.CARD_MODEL_RENDERERS[k](c, w, h); c.restore(); return; }
    }
    if(t.includes("time") || t.includes("world")){
      c.strokeStyle = "#facc15"; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, 28, 0, 6.283); c.stroke();
      c.strokeStyle = "#10b981"; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, 21, 0, 6.283); c.stroke();
      for(let g = 0; g < 12; g++){
        const ga = (g / 12) * 6.283; c.strokeStyle = "#fde047"; c.lineWidth = 2.4;
        c.beginPath(); c.moveTo(cx + Math.cos(ga)*25, cy + Math.sin(ga)*25); c.lineTo(cx + Math.cos(ga)*32, cy + Math.sin(ga)*32); c.stroke();
      }
      c.strokeStyle = "#fef08a"; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx, cy - 16); c.moveTo(cx, cy); c.lineTo(cx + 12, cy + 5); c.stroke();
      c.fillStyle = "#10b981"; c.beginPath(); c.arc(cx, cy, 4.5, 0, 6.283); c.fill();
    } else if(t.includes("ripple") || t.includes("hamon") || t.includes("breath") || t.includes("sun")){
      for(let r = 3; r >= 1; r--){
        c.strokeStyle = r === 1 ? "#fef08a" : (r === 2 ? "#facc15" : "rgba(245,158,11,0.55)");
        c.lineWidth = 3.6 - r * 0.6; c.beginPath(); c.ellipse(cx, cy + 8, r * 25, r * 9.5, 0, 0, 6.283); c.stroke();
      }
      const sg = c.createRadialGradient(cx, cy - 5, 3, cx, cy - 5, 30);
      sg.addColorStop(0, "#ffffff"); sg.addColorStop(0.45, "#fde047"); sg.addColorStop(1, "rgba(250,204,21,0)");
      c.fillStyle = sg; c.beginPath(); c.arc(cx, cy - 5, 30, 0, 6.283); c.fill();
      for(let i = 0; i < 16; i++){
        const a = (i / 16) * 6.283, r2 = i % 2 === 0 ? 29 : 21;
        c.strokeStyle = i % 2 === 0 ? "#fef08a" : "#f59e0b"; c.lineWidth = i % 2 === 0 ? 2.2 : 1.4;
        c.beginPath(); c.moveTo(cx + Math.cos(a)*12, cy - 5 + Math.sin(a)*12); c.lineTo(cx + Math.cos(a)*r2, cy - 5 + Math.sin(a)*r2); c.stroke();
      }
      c.fillStyle = "#fef9c3"; c.strokeStyle = "#92400e"; c.lineWidth = 1.6;
      c.beginPath(); c.arc(cx, cy - 5, 11, 0, 6.283); c.fill(); c.stroke();
    } else if(t.includes("precision") || t.includes("barrage") || t.includes("ora") || t.includes("star")){
      const offsets = new Array(-26, 24);
      offsets.forEach((ox, idx) => {
        c.strokeStyle = "rgba(192,132,252,0.65)"; c.lineWidth = 2;
        for(let l = -1; l <= 1; l++){ c.beginPath(); c.moveTo(cx + ox - 36, cy + l * 8 + idx * 4); c.lineTo(cx + ox - 8, cy + l * 8 + idx * 4); c.stroke(); }
        const fg = c.createLinearGradient(cx + ox - 10, cy - 12, cx + ox + 16, cy + 12);
        fg.addColorStop(0, "#6b21a8"); fg.addColorStop(0.5, "#9333ea"); fg.addColorStop(1, "#4c1d95");
        c.fillStyle = fg; c.strokeStyle = "#facc15"; c.lineWidth = 2;
        c.beginPath(); c.roundRect(cx + ox - 10, cy - 12 + idx * 4, 25, 20, 6); c.fill(); c.stroke();
        c.fillStyle = "#fde047";
        for(let kn = -6; kn <= 6; kn += 4){ c.beginPath(); c.arc(cx + ox + 12, cy + kn + idx * 4 - 2, 1.5, 0, 6.283); c.fill(); }
      });
      c.fillStyle = "#facc15"; c.beginPath(); c.arc(cx + 34, cy - 18, 4.5, 0, 6.283); c.fill();
    } else if(t.includes("speed") || t.includes("dash") || t.includes("agil") || t.includes("chariot")){
      c.strokeStyle = "#38bdf8"; c.lineWidth = 2.4; c.beginPath(); c.moveTo(cx - 56, cy + 16); c.lineTo(cx + 52, cy - 16); c.stroke();
      c.strokeStyle = "rgba(125,211,252,0.45)"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(cx - 48, cy + 8); c.lineTo(cx + 42, cy - 20); c.stroke();
      const bG = c.createLinearGradient(cx - 32, cy + 12, cx + 48, cy - 16);
      bG.addColorStop(0, "#94a3b8"); bG.addColorStop(0.5, "#f8fafc"); bG.addColorStop(1, "#cbd5e1");
      c.fillStyle = bG; c.strokeStyle = "#090d16"; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(cx - 32, cy + 11); c.lineTo(cx + 48, cy - 16); c.lineTo(cx - 28, cy + 17); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = "#facc15"; c.strokeStyle = "#422006"; c.lineWidth = 1.6;
      c.beginPath(); c.arc(cx - 32, cy + 14, 10, 0, 6.283); c.fill(); c.stroke();
      c.fillStyle = "#0f172a"; c.beginPath(); c.arc(cx - 32, cy + 14, 4, 0, 6.283); c.fill();
    } else if(t.includes("vamp") || t.includes("blood") || t.includes("ice") || t.includes("regen") || t.includes("hp")){
      const mG = c.createRadialGradient(cx - 4, cy - 6, 4, cx, cy, 28);
      mG.addColorStop(0, "#f1f5f9"); mG.addColorStop(0.6, "#cbd5e1"); mG.addColorStop(1, "#64748b");
      c.fillStyle = mG; c.strokeStyle = "#090d16"; c.lineWidth = 2.2;
      c.beginPath(); c.ellipse(cx, cy, 21, 27, 0, 0, 6.283); c.fill(); c.stroke();
      c.strokeStyle = "#475569"; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(cx - 13, cy - 16); c.lineTo(cx, cy - 5); c.lineTo(cx + 13, cy - 16); c.moveTo(cx, cy - 5); c.lineTo(cx, cy + 14); c.stroke();
      c.fillStyle = "#ef4444"; c.shadowColor = "#ef4444"; c.shadowBlur = 8;
      c.beginPath(); c.ellipse(cx - 8, cy - 3, 4.5, 2.4, -0.2, 0, 6.283); c.ellipse(cx + 8, cy - 3, 4.5, 2.4, 0.2, 0, 6.283); c.fill(); c.shadowBlur = 0;
    } else if(t.includes("spirit") || t.includes("crit") || t.includes("damage") || t.includes("power")){
      const fg = c.createRadialGradient(cx, cy + 6, 4, cx, cy, 38);
      fg.addColorStop(0, "#fef08a"); fg.addColorStop(0.45, "#ef4444"); fg.addColorStop(1, "rgba(126,34,206,0)");
      c.fillStyle = fg; c.beginPath(); c.arc(cx, cy, 36, 0, 6.283); c.fill();
      c.fillStyle = "#10b981"; c.strokeStyle = "#facc15"; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(cx, cy - 22); c.lineTo(cx + 15, cy); c.lineTo(cx, cy + 22); c.lineTo(cx - 15, cy); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = "#a7f3d0"; c.beginPath(); c.moveTo(cx, cy - 13); c.lineTo(cx + 7, cy); c.lineTo(cx, cy + 13); c.lineTo(cx - 7, cy); c.closePath(); c.fill();
    } else {
      c.strokeStyle = "#facc15"; c.lineWidth = 2.4; c.beginPath(); c.arc(cx, cy, 25, 0, 6.283); c.stroke();
      c.fillStyle = "#a855f7"; c.strokeStyle = "#090d16"; c.lineWidth = 2;
      c.beginPath(); c.moveTo(cx, cy - 23); c.lineTo(cx + 15, cy); c.lineTo(cx, cy + 23); c.lineTo(cx - 15, cy); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = "#fef08a"; c.beginPath(); c.arc(cx, cy, 5.5, 0, 6.283); c.fill();
    }
    c.restore();
  }
  function addPortraits(){ const h = document.getElementById("menu-chars"); if(!h || typeof CHARACTERS === "undefined") return; h.querySelectorAll(".char-card").forEach((card, i) => { if(card.dataset.jp === "1") return; const ch = CHARACTERS[i]; if(!ch) return; card.dataset.jp = "1"; const w = document.createElement("div"); w.className = "jojo-char-info"; while(card.firstChild) w.appendChild(card.firstChild); const f = document.createElement("div"); f.className = "jojo-portrait-frame"; const cv = document.createElement("canvas"); cv.width = 108; cv.height = 88; f.appendChild(cv); card.appendChild(f); card.appendChild(w); pcs.set(cv, { ch, card }); }); } function getTarotNum(t){ t = (t||"").toLowerCase(); if(t.includes("time")||t.includes("world")) return "XXI • THE WORLD"; if(t.includes("star")||t.includes("ora")||t.includes("barrage")) return "XVII • THE STAR"; if(t.includes("hamon")||t.includes("sun")||t.includes("ripple")||t.includes("breath")) return "XIX • THE SUN"; if(t.includes("vamp")||t.includes("blood")||t.includes("ice")) return "XV • THE DEVIL"; if(t.includes("hermit")||t.includes("vine")) return "IX • THE HERMIT"; if(t.includes("chariot")||t.includes("speed")||t.includes("dash")||t.includes("spirit")) return "VII • THE CHARIOT"; if(t.includes("magician")||t.includes("fire")) return "I • THE MAGICIAN"; if(t.includes("emerald")||t.includes("hierophant")||t.includes("precision")) return "V • HIEROPHANT"; return "0 • STAND ARCANA"; } function addTarot(){ ["shop-cards","index-list"].forEach(id => { const b = document.getElementById(id); if(!b) return; Array.from(b.children).forEach(c => { if(c.dataset.te === "1" || c.classList.contains("tarot-art-stage")) return; const txt = c.textContent || ""; if(!txt.trim()) return; c.dataset.te = "1"; const s = document.createElement("div"); s.className = "tarot-art-stage"; const num = document.createElement("span"); num.className = "tarot-numeral"; num.textContent = getTarotNum(txt); const cv = document.createElement("canvas"); cv.width = 180; cv.height = 96; cv.style.cssText = "width:100%;height:100%;display:block;"; s.appendChild(num); s.appendChild(cv); const btnRow = c.querySelector(".shop-card-actions, .card-actions, div:last-child"); if(btnRow && btnRow.querySelector("button")) c.insertBefore(s, btnRow); else c.appendChild(s); drawCardArt(cv, txt); }); }); } function tick(){ const m = document.getElementById("screen-menu"); if(m && !m.classList.contains("hidden") && typeof drawChibiFighter === "function"){ const now = performance.now() * 0.003; pcs.forEach((meta, cv) => { if(!cv.isConnected){ pcs.delete(cv); return; } const c = cv.getContext("2d"); c.clearRect(0, 0, cv.width, cv.height); const act = meta.card.classList.contains("active") || meta.card.classList.contains("selected") || meta.card.matches(":hover"); c.save(); c.translate(58, 46 + Math.sin(now + meta.ch.id.length) * 2.2); c.scale(0.66, 0.66); try { drawChibiFighter(c, meta.char.id, 0, 0, -0.18, act ? (0.45 + 0.35 * Math.sin(now * 2.2)) : 0.15, false, 0, act); } catch(e){} c.restore(); }); } requestAnimationFrame(tick); } window.addEventListener("DOMContentLoaded", () => { const r = document.getElementById("ui-root") || document.body; new MutationObserver(() => { if(typeof state !== "undefined" && state && state.mode === "playing") return; addPortraits(); addTarot(); }).observe(r, { childList: true, subtree: true }); setTimeout(() => { addPortraits(); addTarot(); }, 80); requestAnimationFrame(tick); }); })();  (function(){ function ensureTopHud(){
  const ht = document.querySelector("#hud .hud-top");
  if(ht && !ht.dataset.hudFixed){ ht.dataset.hudFixed = "1"; ht.style.cssText += ";display:flex!important;align-items:flex-start!important;"; }
  const botLeft = document.querySelector("#hud .hud-bottom > .info-box:first-child");
  if(botLeft && !botLeft.dataset.flexFixed){ botLeft.dataset.flexFixed = "1"; botLeft.style.cssText += ";display:flex;align-items:center;gap:8px;padding:4px 8px;font-size:11px;"; }
  const botRight = document.querySelector("#hud .hud-bottom > .info-box:last-child");
  if(botRight && !botRight.dataset.flexFixed){ botRight.dataset.flexFixed = "1"; botRight.style.cssText += ";padding:4px 8px;font-size:11px;"; }
  const sb = document.getElementById("skill-bar");
  if(sb && !document.getElementById("jojo-bottom-dock")){
    const dock = document.createElement("div"); dock.id = "jojo-bottom-dock";
    dock.style.cssText = "position:fixed;bottom:8px;left:50%;transform:translateX(-50%) scale(0.88);transform-origin:bottom center;z-index:9990;display:flex;flex-direction:column;gap:4px;width:610px;max-width:64vw;background:rgba(9,13,22,0.42);backdrop-filter:blur(4px);border:1.5px solid rgba(250,204,21,0.42);border-radius:10px;padding:6px 10px;box-shadow:0 4px 16px rgba(0,0,0,0.45);pointer-events:auto;";
    document.getElementById("hud").appendChild(dock);
    new Array("bar-hp", "bar-stam", "bar-ult").forEach((id, idx) => {
      const b = document.getElementById(id);
      if(b && b.parentNode){
        const row = b.parentNode; row.style.width = "100%"; row.style.height = idx === 0 ? "15px" : "12px"; row.style.margin = "0";
        b.style.height = "100%";
        dock.appendChild(row);
      }
    });
    sb.style.cssText += ";margin:2px 0 0 0;width:100%;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;";
    dock.appendChild(sb);
    const vc = document.querySelector("#hud .vitals-col");
    if(vc && !vc.dataset.vcFixed){ vc.dataset.vcFixed = "1"; vc.style.cssText += ";width:auto!important;min-width:0!important;padding:4px 10px!important;"; }
  }
  const topBox = document.querySelector("#hud .hud-bottom > .info-box:first-child"); if(topBox && !document.getElementById("jojo-top-portrait")){ const cv = document.createElement("canvas"); cv.id = "jojo-top-portrait"; cv.width = 64; cv.height = 64; topBox.insertBefore(cv, topBox.firstChild); } if(!document.getElementById("jah-boss")){ const b = document.createElement("div"); b.id = "jah-boss"; b.className = "jah-boss hidden"; b.innerHTML = `<div class="jah-boss-head"><span id="jah-boss-name">BOSS</span><span id="jah-boss-hp">100%</span></div><div class="jah-boss-bg"><div class="jah-boss-fill" id="jah-boss-fill"></div><div class="jah-tick" style="left:50%"></div><div class="jah-tick" style="left:30%"></div><div class="jah-tick" style="left:15%"></div></div>`; document.body.appendChild(b); } } function tickTopHud(){ if(document.hidden){ requestAnimationFrame(tickTopHud); return; } if(!window._topHudMounted){ ensureTopHud(); if(document.getElementById("jojo-top-portrait")) window._topHudMounted = true; } const playing = (typeof state !== "undefined" && state.mode === "playing" && state.player); const cv = document.getElementById("jojo-top-portrait"); const ch = typeof selectedChar !== "undefined" ? selectedChar : null; if(playing && cv && ch && typeof drawChibiFighter === "function"){ const p = state.player, c = cv.getContext("2d"); c.clearRect(0, 0, 64, 64); c.save(); c.translate(34, 34); c.scale(0.46, 0.46); try { drawChibiFighter(c, ch.id, 0, 0, -0.15, (p.barrageTimer > 0 || p.standExtend > 0) ? 0.85 : 0.2, !!p.blocking, 0, p.barrageTimer > 0); } catch(e){} c.restore(); } const bBox = document.getElementById("jah-boss"); if(bBox){ const boss = playing ? (state.enemies || []).find(e => e && e.hp > 0 && e.boss) : null; bBox.classList.toggle("hidden", !boss); if(boss){ const br = Math.max(0, Math.min(1, boss.hp / (boss.maxHp || 1))); document.getElementById("jah-boss-name").textContent = (boss.name || "BOSS").toUpperCase(); document.getElementById("jah-boss-hp").textContent = Math.ceil(boss.hp) + " / " + boss.maxHp; document.getElementById("jah-boss-fill").style.width = (br * 100) + "%"; } } requestAnimationFrame(tickTopHud); } window.addEventListener("DOMContentLoaded", () => requestAnimationFrame(tickTopHud)); })();
