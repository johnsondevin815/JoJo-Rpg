(() => {
  function bake9Slice(sz, fn){
    const cv = document.createElement("canvas"); cv.width = sz; cv.height = sz;
    const c = cv.getContext("2d"); c.imageSmoothingEnabled = false;
    const p = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    const s4 = (x, y, w, h, col) => {
      p(x, y, w, h, col); p(sz - x - w, y, w, h, col);
      p(x, sz - y - h, w, h, col); p(sz - x - w, sz - y - h, w, h, col);
    };
    fn(c, p, s4, sz);
    return "url(" + cv.toDataURL("image/png") + ")";
  }
  function bakePixelTile(sz, fn){
    const cv = document.createElement("canvas"); cv.width = sz; cv.height = sz;
    const c = cv.getContext("2d"); c.imageSmoothingEnabled = false;
    const p = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    fn(p, sz);
    return "url(" + cv.toDataURL("image/png") + ")";
  }
  function baseBox(p, s4, sz, bg, ink, mid, hi, sh){
    p(2, 2, sz - 4, sz - 4, bg);
    p(2, 0, sz - 4, 2, ink); p(2, sz - 2, sz - 4, 2, ink);
    p(0, 2, 2, sz - 4, ink); p(sz - 2, 2, 2, sz - 4, ink);
    s4(1, 1, 2, 2, ink);
    p(3, 2, sz - 6, 2, hi); p(2, 3, 2, sz - 6, hi);
    p(3, sz - 4, sz - 6, 2, sh); p(sz - 4, 3, 2, sz - 6, sh);
    p(4, 4, sz - 8, 1, mid); p(4, sz - 5, sz - 8, 1, ink);
    p(4, 4, 1, sz - 8, mid); p(sz - 5, 4, 1, sz - 8, ink);
  }
  const TILES = {
    armoryBg: bakePixelTile(32, (p, z) => {
      p(0, 0, z, z, "#0b0f1d");
      p(0, 0, 32, 1, "#161e33"); p(0, 16, 32, 1, "#161e33");
      p(0, 1, 32, 1, "#060811"); p(0, 17, 32, 1, "#060811");
      p(15, 0, 1, 16, "#060811"); p(16, 0, 1, 16, "#161e33");
      p(31, 16, 1, 16, "#060811"); p(0, 16, 1, 16, "#161e33");
      p(6, 7, 3, 3, "#1e1638"); p(7, 8, 1, 1, "#a855f7");
      p(22, 23, 3, 3, "#261d10"); p(23, 24, 1, 1, "#eab308");
    }),
    armoryModalBackdrop: bakePixelTile(24, (p, z) => {
      p(0, 0, z, z, "rgba(5,7,15,0.92)");
      p(0, 0, 12, 12, "rgba(18,12,34,0.92)"); p(12, 12, 12, 12, "rgba(18,12,34,0.92)");
      p(5, 5, 2, 2, "rgba(168,85,247,0.18)"); p(17, 17, 2, 2, "rgba(250,204,21,0.16)");
    })
  };

  const FRAMES = {
    royal: bake9Slice(24, (c, p, s4, z) => {
      baseBox(p, s4, z, "rgba(13,18,32,0.94)", "#060810", "#a16207", "#fef08a", "#b45309");
      s4(2, 2, 5, 5, "#eab308"); s4(2, 2, 3, 3, "#fef9c3"); s4(4, 4, 2, 2, "#a855f7");
    }),
    armoryWindow: bake9Slice(24, (c, p, s4, z) => {
      baseBox(p, s4, z, "rgba(11,15,29,0.72)", "#05070e", "#ca8a04", "#fef08a", "#92400e");
      s4(1, 1, 6, 2, "#facc15"); s4(1, 1, 2, 6, "#facc15"); s4(3, 3, 3, 3, "#a855f7"); s4(4, 4, 2, 2, "#fef9c3");
    }),
    saveBanner: bake9Slice(24, (c, p, s4, z) => {
      baseBox(p, s4, z, "#0c221b", "#040a08", "#059669", "#a7f3d0", "#065f46");
      s4(2, 2, 5, 2, "#facc15"); s4(2, 2, 2, 5, "#facc15"); s4(3, 3, 2, 2, "#34d399");
    }),
    slate: bake9Slice(24, (c, p, s4, z) => {
      baseBox(p, s4, z, "#111827", "#060810", "#334155", "#94a3b8", "#1e293b");
      s4(3, 3, 3, 3, "#475569"); s4(3, 3, 2, 2, "#cbd5e1");
    }),
    joestarGold: bake9Slice(24, (c, p, s4, z) => {
      baseBox(p, s4, z, "#17132a", "#060810", "#ca8a04", "#fef9c3", "#a16207");
      s4(2, 2, 6, 2, "#fef08a"); s4(2, 2, 2, 6, "#fef08a"); s4(3, 3, 3, 3, "#f43f5e"); s4(4, 4, 2, 2, "#fde047");
    }),
    common: bake9Slice(24, (c, p, s4, z) => {
      baseBox(p, s4, z, "#111827", "#060810", "#475569", "#cbd5e1", "#334155"); s4(3, 3, 2, 2, "#e2e8f0");
    }),
    rare: bake9Slice(24, (c, p, s4, z) => {
      baseBox(p, s4, z, "#0c192c", "#050914", "#0284c7", "#bae6fd", "#0369a1");
      s4(2, 2, 5, 5, "#0284c7"); s4(3, 2, 3, 3, "#e0f2fe"); s4(4, 4, 2, 2, "#ffffff");
    }),
    epic: bake9Slice(24, (c, p, s4, z) => {
      baseBox(p, s4, z, "#180d2c", "#070412", "#7e22ce", "#f5d0fe", "#581c87");
      s4(2, 2, 6, 3, "#c084fc"); s4(2, 2, 3, 6, "#a855f7"); s4(4, 4, 2, 2, "#facc15");
    }),
    legendary: bake9Slice(24, (c, p, s4, z) => {
      baseBox(p, s4, z, "#1f1608", "#080502", "#d97706", "#fef9c3", "#92400e");
      s4(1, 1, 6, 2, "#fef08a"); s4(1, 1, 2, 6, "#fef08a"); s4(3, 3, 3, 3, "#f59e0b");
    }),
    unique: bake9Slice(24, (c, p, s4, z) => {
      baseBox(p, s4, z, "#220814", "#090206", "#be123c", "#fecdd3", "#881337");
      s4(1, 1, 6, 3, "#f43f5e"); s4(1, 1, 3, 6, "#e11d48"); s4(2, 2, 3, 3, "#facc15");
    }),
    btnPrimary: bake9Slice(18, (c, p, s4, z) => {
      baseBox(p, s4, z, "#312e81", "#060810", "#4f46e5", "#a5b4fc", "#1e1b4b"); s4(2, 2, 2, 2, "#38bdf8");
    }),
    btnGold: bake9Slice(18, (c, p, s4, z) => {
      baseBox(p, s4, z, "#eab308", "#090d16", "#facc15", "#fef9c3", "#a16207"); s4(2, 2, 2, 2, "#ffffff");
    }),
    btnSaga: bake9Slice(18, (c, p, s4, z) => {
      baseBox(p, s4, z, "#581c87", "#07030d", "#be123c", "#f9a8d4", "#3b0764");
      p(4, 4, z - 8, 5, "#9f1239"); s4(2, 2, 3, 2, "#facc15"); s4(2, 2, 2, 3, "#facc15");
    }),
    btnBoss: bake9Slice(18, (c, p, s4, z) => {
      baseBox(p, s4, z, "#450a0a", "#070202", "#dc2626", "#fca5a5", "#1f0505");
      s4(2, 2, 3, 3, "#facc15"); s4(3, 3, 2, 2, "#ef4444");
    }),
    btnDanger: bake9Slice(18, (c, p, s4, z) => {
      baseBox(p, s4, z, "#7f1d1d", "#070202", "#ef4444", "#fecaca", "#450a0a"); s4(2, 2, 2, 2, "#fde047");
    }),
    btnSec: bake9Slice(18, (c, p, s4, z) => {
      baseBox(p, s4, z, "#1e293b", "#060810", "#334155", "#94a3b8", "#0f172a"); s4(2, 2, 2, 2, "#cbd5e1");
    }),
    hudDock: bake9Slice(24, (c, p, s4, z) => {
      baseBox(p, s4, z, "#0b101d", "#05070e", "#1e293b", "#facc15", "#78350f");
      s4(2, 2, 5, 2, "#38bdf8"); s4(2, 2, 2, 5, "#38bdf8"); s4(4, 4, 2, 2, "#facc15");
    }),
    skillIdle: bake9Slice(18, (c, p, s4, z) => { baseBox(p, s4, z, "#0f172a", "#05070e", "#1e293b", "#475569", "#090d16"); s4(2, 2, 2, 2, "#64748b"); }),
    skillReady: bake9Slice(18, (c, p, s4, z) => { baseBox(p, s4, z, "#0c1e35", "#040812", "#0284c7", "#7dd3fc", "#0369a1"); s4(2, 2, 3, 2, "#e0f2fe"); }),
    skillUlt: bake9Slice(18, (c, p, s4, z) => { baseBox(p, s4, z, "#27102c", "#08030c", "#d97706", "#fef08a", "#be123c"); s4(2, 2, 3, 3, "#f43f5e"); }),
    bossBar: bake9Slice(20, (c, p, s4, z) => { baseBox(p, s4, z, "#1a070d", "#060204", "#991b1b", "#f87171", "#7f1d1d"); s4(2, 2, 4, 2, "#facc15"); })
  };

  function installPixelBorders(){
    let st = document.getElementById("jojo-pixel-borders-css"); if(st) st.remove();
    const rule = (sel, img, sl, bw, ex) => sel + "{border-style:solid !important;border-width:" + bw + " !important;border-image:" + img + " " + sl + " fill / " + bw + " / 0 stretch !important;border-radius:0 !important;outline:none !important;clip-path:none !important;box-sizing:border-box !important;image-rendering:pixelated;" + (ex || "") + "}";
    const css = new Array(
      "canvas, img, .card-box, .modal-box, .char-card, .shop-card, .index-card, .skill-slot, button { image-rendering: pixelated; }",
      "#screen-menu { padding-bottom: 52px !important; }",
      "#screen-menu, #screen-shop, #screen-index, #screen-boss-arena, #screen-end { background-image:" + TILES.armoryModalBackdrop + " !important; background-size:48px 48px !important; background-color:#070913 !important; image-rendering:pixelated !important; }",
      rule(".card-box, .modal-box, #jojo-changelog-modal > div", FRAMES.royal, 8, "10px", "box-shadow:6px 6px 0 #05070e !important;"),
      rule("#jojo-continue-bar, #jojo-vic-reward", FRAMES.saveBanner, 8, "9px", "background:none !important;margin:6px auto 12px auto !important;padding:8px 14px !important;box-shadow:5px 5px 0 #040a08 !important;"),
      rule("#jojo-continue-bar button:first-child", FRAMES.btnGold, 6, "6px", "background:none !important;color:#090d16 !important;"),
      rule("#jojo-continue-bar button:last-child", FRAMES.btnDanger, 6, "6px", "background:none !important;color:#ffffff !important;"),
      rule("#jojo-diff-bar", FRAMES.hudDock, 8, "8px", "background:none !important;max-width:1080px !important;width:96% !important;margin:10px auto 38px auto !important;padding:8px 14px !important;box-shadow:5px 5px 0 #05070e !important;"),
      rule("#jojo-diff-bar button", FRAMES.btnSec, 6, "6px", "background:none !important;color:#f8fafc !important;font-size:10px !important;padding:6px 12px !important;"),
      rule("#jojo-diff-bar button[style*='090d16']", FRAMES.btnGold, 6, "6px", "background:none !important;color:#090d16 !important;"),
      rule("#jojo-meta-badge", FRAMES.joestarGold, 8, "7px", "background:none !important;color:#fef08a !important;box-shadow:4px 4px 0 #05070e !important;"),
      rule("#jojo-changelog-btn", FRAMES.slate, 8, "6px", "background:none !important;bottom:8px !important;left:10px !important;padding:5px 10px !important;z-index:90 !important;box-shadow:3px 3px 0 #05070e !important;"),
      "#jojo-arrow-shop-modal { background-image:" + TILES.armoryModalBackdrop + " !important; background-size:48px 48px !important; image-rendering:pixelated !important; }",
      rule("#jojo-arrow-shop-modal > div", FRAMES.armoryWindow, 8, "12px", "background-image:" + TILES.armoryBg + " !important;background-size:64px 64px !important;background-color:#0b0f1d !important;box-shadow:8px 8px 0 #04060c !important;"),
      rule("#jojo-arrow-shop-modal div[style*='border-radius:9px'], #jojo-arrow-shop-modal div[style*='border-radius: 9px']", FRAMES.epic, 8, "8px", "background:none !important;box-shadow:4px 4px 0 #05070e !important;"),
      rule("#jojo-arrow-shop-modal div[style*='14,42,68']", FRAMES.rare, 8, "8px", "background:none !important;box-shadow:4px 4px 0 #05070e !important;"),
      rule("#jojo-arrow-shop-modal div[style*='22c55e']", FRAMES.saveBanner, 8, "8px", "background:none !important;box-shadow:4px 4px 0 #040a08, 0 0 12px rgba(52,211,153,0.35) !important;"),
      rule("#jojo-arrow-shop-modal span[style*='border-radius:8px'], #jojo-arrow-shop-modal span[style*='border-radius:6px']", FRAMES.joestarGold, 8, "6px", "background:none !important;"),
      rule(".char-card, .select-item, .jojo-portrait-frame", FRAMES.slate, 8, "7px", "box-shadow:4px 4px 0 #05070e !important;"),
      rule(".char-card.active, .char-card.selected, .select-item.active, #jojo-top-portrait", FRAMES.joestarGold, 8, "7px", "box-shadow:4px 4px 0 #05070e, 0 0 12px rgba(250,204,21,0.32) !important;"),
      rule(".shop-card, .index-card, .shop-card.rarity-common, .index-card.rarity-common", FRAMES.common, 8, "9px", "box-shadow:5px 5px 0 #05070e !important;"),
      rule(".shop-card.rarity-rare, .index-card.rarity-rare", FRAMES.rare, 8, "9px", "box-shadow:5px 5px 0 #05070e, 0 0 12px rgba(56,189,248,0.28) !important;"),
      rule(".shop-card.rarity-epic, .index-card.rarity-epic, .tarot-art-stage", FRAMES.epic, 8, "9px", "box-shadow:5px 5px 0 #05070e, 0 0 14px rgba(192,132,252,0.30) !important;"),
      rule(".shop-card.rarity-legendary, .index-card.rarity-legendary", FRAMES.legendary, 8, "9px", "box-shadow:5px 5px 0 #05070e, 0 0 16px rgba(250,204,21,0.35) !important;"),
      rule(".shop-card.rarity-unique, .index-card.rarity-unique, .shop-card.rarity-secret, .index-card.rarity-secret", FRAMES.unique, 8, "10px", "box-shadow:5px 5px 0 #05070e, 0 0 16px rgba(244,63,94,0.38) !important;"),
      rule("button, .hud-top button", FRAMES.btnPrimary, 6, "7px", "background-color:#312e81 !important;color:#ffffff !important;text-shadow:1px 1px 0 #05070e !important;box-shadow:4px 4px 0 #05070e !important;font-family:'Press Start 2P','Chakra Petch',monospace;"),
      rule("button.gold, #spv-start-btn", FRAMES.btnGold, 6, "7px", "background-color:#eab308 !important;color:#090d16 !important;font-weight:900 !important;text-shadow:none !important;box-shadow:4px 4px 0 #05070e !important;"),
      rule("#screen-menu .btn-row > button:nth-child(2), button[style*='9333ea']", FRAMES.btnSaga, 6, "7px", "background:none !important;color:#fef08a !important;text-shadow:2px 2px 0 #090d16 !important;box-shadow:4px 4px 0 #05070e !important;"),
      rule("#btn-boss-review", FRAMES.btnBoss, 6, "7px", "background:none !important;color:#fecaca !important;text-shadow:2px 2px 0 #090d16 !important;box-shadow:4px 4px 0 #05070e !important;"),
      rule("button.secondary", FRAMES.btnSec, 6, "7px", "background-color:#1e293b !important;color:#f8fafc !important;text-shadow:1px 1px 0 #05070e !important;box-shadow:4px 4px 0 #05070e !important;"),
      "button:disabled { opacity: 0.55 !important; filter: grayscale(0.45) !important; cursor: not-allowed !important; }",
      rule("#jojo-arrow-shop-modal button[style*='dc2626']", FRAMES.btnDanger, 6, "6px", "background:none !important;color:#ffffff !important;"),
      rule("#jojo-arrow-shop-modal button[style*='16a34a']", FRAMES.saveBanner, 6, "6px", "background:none !important;color:#ecfdf5 !important;"),
      rule("#jojo-arrow-shop-modal button[style*='facc15']", FRAMES.btnGold, 6, "6px", "background:none !important;color:#090d16 !important;"),
      rule(".hud-top > div:first-child, .hud-top > div:nth-child(2), #hud-dps-meter, .hud-bottom > div:first-child, .hud-bottom > div:last-child, .info-box", FRAMES.hudDock, 8, "8px", "box-shadow:4px 4px 0 #05070e !important;"),
      rule(".skill-slot, .hud-bottom_skill-box, .hud-bottom > div:nth-child(2) > div", FRAMES.skillIdle, 6, "7px", "box-shadow:4px 4px 0 #05070e !important;"),
      rule(".skill-slot.ready, .hud-bottom > div:nth-child(2) > div[style*='38bdf8'], .hud-bottom > div:nth-child(2) > div[style*='cyan']", FRAMES.skillReady, 6, "7px", "box-shadow:4px 4px 0 #05070e, 0 0 10px rgba(56,189,248,0.35) !important;"),
      rule(".skill-slot.ult.ready, .hud-bottom > div:nth-child(2) > div[style*='facc15'], .hud-bottom > div:nth-child(2) > div[style*='f43f5e']", FRAMES.skillUlt, 6, "7px", "box-shadow:4px 4px 0 #05070e, 0 0 14px rgba(250,204,21,0.45) !important;"),
      rule(".jah-boss", FRAMES.bossBar, 6, "8px", "box-shadow:5px 5px 0 #05070e !important;"),
      ".hud-bottom { background:transparent !important; border:none !important; box-shadow:none !important; padding:0 8px 4px !important; }",
      ".hud-bottom > div:first-child, .hud-bottom > div:last-child { padding:6px 10px !important; }",
      "#jojo-top-portrait { width:48px !important; height:48px !important; left:6px !important; }",
      ".hud-top > div:first-child { padding:6px 10px 6px 60px !important; min-width:210px !important; }",
      ".vitals-col { display:flex !important; flex-direction:column !important; gap:4px !important; }",
      ".bar-wrap { position:relative !important; height:16px !important; min-height:16px !important; margin:0 !important; box-sizing:border-box !important; border-radius:0 !important; border:2px solid #05070e !important; box-shadow:inset 0 0 0 1px #475569, 2px 2px 0 #05070e !important; overflow:hidden !important; transform:none !important; }",
      ".bar-text { position:absolute !important; inset:0 !important; display:flex !important; align-items:center !important; justify-content:center !important; line-height:1 !important; font-size:10px !important; font-weight:800 !important; text-shadow:1px 1px 0 #05070e !important; }",
      ".skill-slot, .hud-bottom > div:nth-child(2) > div { padding:4px 7px !important; }",
      ".jah-boss-bg { border-radius:0 !important; border:2px solid #05070e !important; box-shadow:inset 0 0 0 1px #7f1d1d !important; transform:none !important; }",
      ".section-label, .badge, .tag-rarity { border-radius:0 !important; clip-path:none !important; border:2px solid #05070e !important; box-shadow:3px 3px 0 #05070e !important; }",
      "button { font-size: 10.5px; letter-spacing: 0.5px; } button.sm, .hud-top button { font-size: 9px; padding: 5px 9px !important; }"
    ).join("\n");
    st = document.createElement("style"); st.id = "jojo-pixel-borders-css"; st.textContent = css;
    document.head.appendChild(st);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", installPixelBorders);
  else installPixelBorders();
const desc = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
  if(desc && desc.set && !desc.set._scrollPreserved){
    const origSet = desc.set;
    const wrapped = function(val){
      const saved = new Array();
      if(this.scrollTop > 0) saved.push({ el: this, id: this.id, idx: -1, top: this.scrollTop });
      const kids = this.querySelectorAll ? this.querySelectorAll("*") : new Array();
      for(let i = 0; i < kids.length; i++){ if(kids[i].scrollTop > 0) saved.push({ el: kids[i], id: kids[i].id, idx: i, top: kids[i].scrollTop }); }
      origSet.call(this, val);
      if(saved.length){
        const restore = () => {
          const nk = this.querySelectorAll ? this.querySelectorAll("*") : new Array();
          saved.forEach(s => { const t = s.idx === -1 ? this : (s.id ? document.getElementById(s.id) : nk[s.idx]); if(t) t.scrollTop = s.top; });
        };
        restore(); Promise.resolve().then(restore);
      }
    };
    wrapped._scrollPreserved = true;
    Object.defineProperty(Element.prototype, "innerHTML", { get: desc.get, set: wrapped, configurable: true });
  }
const pxBuf = document.createElement("canvas");
  const pxCtx = pxBuf.getContext("2d");
  function startGlobalPixelizer(){
    function tick(){
      requestAnimationFrame(tick);
      const menu = document.getElementById("screen-menu");
      if(menu && !menu.classList.contains("hidden")) return;
      const cv = document.querySelector("canvas");
      if(!cv || cv.id === "jojo-pixel-title-cv" || cv.width < 200 || cv.height < 200) return;
      const w = cv.width, h = cv.height;
      const ph = 864, pw = Math.max(320, Math.round(ph * (w / h)));
      if(pxBuf.width !== pw) pxBuf.width = pw;
      if(pxBuf.height !== ph) pxBuf.height = ph;
      pxCtx.imageSmoothingEnabled = false;
      pxCtx.clearRect(0, 0, pw, ph);
      pxCtx.drawImage(cv, 0, 0, pw, ph);
      const mc = cv.getContext("2d");
      mc.save();
      mc.setTransform(1, 0, 0, 1, 0, 0);
      mc.globalAlpha = 1;
      mc.globalCompositeOperation = "copy";
      mc.imageSmoothingEnabled = false;
      mc.drawImage(pxBuf, 0, 0, pw, ph, 0, 0, w, h);
      mc.restore();
    }
    requestAnimationFrame(tick);
  }
  if(document.readyState === "complete") setTimeout(startGlobalPixelizer, 60);
  else window.addEventListener("load", () => setTimeout(startGlobalPixelizer, 60));
})();





