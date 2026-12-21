(function(){
  const META_KEY = "jojo_meta_profile_v1";
  const DEFAULT_UPG = {
    relics: {}, equippedRelic: null,
    mastery: { vitality: 0, stamina: 0, freeReroll: 0, fifthSlot: 0 }, masteryEnabled: { vitality: true, stamina: true, freeReroll: true, fifthSlot: true },
    auras: {}, equippedAura: null,
    contracts: {}, activeContracts: { bloodOath: false, heavenTrial: false }
  };
  window.getArrowShopData = function(){
    let m = {};
    try { m = JSON.parse(localStorage.getItem(META_KEY) || "{}"); } catch(e){}
    m.arrows = m.arrows || 0; m.wins = m.wins || 0; m.sagaWins = m.sagaWins || 0;
    m.shop = Object.assign({}, DEFAULT_UPG, m.shop || {});
    m.shop.relics = Object.assign({}, m.shop.relics);
    m.shop.mastery = Object.assign({}, DEFAULT_UPG.mastery, m.shop.mastery); m.shop.masteryEnabled = Object.assign({}, DEFAULT_UPG.masteryEnabled, m.shop.masteryEnabled);
    m.shop.auras = Object.assign({}, m.shop.auras);
    m.shop.contracts = Object.assign({}, m.shop.contracts);
    m.shop.activeContracts = Object.assign({}, DEFAULT_UPG.activeContracts, m.shop.activeContracts);
    return m;
  };
  window.saveArrowShopData = function(m){
    try { localStorage.setItem(META_KEY, JSON.stringify(m)); } catch(e){}
  };
  const RELIC_ITEMS = new Array(
    { id: "fedora", name: "Speedwagon's Fedora", cost: 12, desc: "Start every run with +45 Lira and +10% Speedwagon Shop discount." },
    { id: "aja_shard", name: "Red Stone of Aja Fragment", cost: 25, desc: "Start every run with +12% Ultimate Charge Rate and +10% Skill Damage." },
    { id: "stone_mask", name: "Stone Mask Shard", cost: 25, desc: "Gain +4% Life Steal on all attacks, at the cost of -12 Max HP." },
    { id: "birthmark", name: "Joestar Birthmark Charm", cost: 30, desc: "Start every run with 1 Free Revival (50% HP + golden Hamon shockwave on fatal hit)." }
  );
  const MASTERY_ITEMS = new Array(
    { id: "vitality", name: "Hamon / Stand Vitality", cost: 8, max: 5, desc: "+8 Max HP per rank (up to +40 Max HP)." },
    { id: "stamina", name: "Stamina Conditioning", cost: 8, max: 5, desc: "+6 Max Stamina & +5% Stamina Regen per rank." },
    { id: "freeReroll", name: "Shop Reroll Voucher", cost: 15, max: 1, desc: "Your first Speedwagon Shop reroll every run is FREE (0g)." },
    { id: "fifthSlot", name: "Speedwagon VIP 5th Slot", cost: 35, max: 1, desc: "Unlocks a 5th upgrade card slot in the in-run Speedwagon Shop!" }
  );
  const FIGHTER_ITEMS = new Array(
  { id: "polnareff", name: "FIGHTER: Jean Pierre Polnareff", cost: 24, desc: "Unlocks Polnareff & Silver Chariot: Hora Rush [Z], Shooting Star [X], Million Pricks [C], Chariot Parry [V] & Armor Off [R]!" },
    { id: "caesar", name: "FIGHTER: Caesar Anthonio Zeppeli", cost: 22,
    desc: "Unlocks Caesar Zeppeli: Shabon Launcher [Z], Bubble Cutter [X], Bubble Trap [C], Barrier [V] & Lens [R]!" }
);
const SKIN_ITEMS = new Array(
  { id: "anubis_polnareff_echo", name: "ECHO SKIN: Anubis Polnareff (HFTF)", cost: 18, desc: "Unlocks Polnareff's Heritage for the Future Anubis Echo Skin: golden-blonde hair, crimson top, dark-gilded Chariot, back scabbard & dual-wielded Anubis scimitar, Two-Step Phase Cleave [C], Counter-Learning [V] & Cursed Poison [X]!" },
    { id: "shadow_dio_echo", name: "ECHO SKIN: Shadow DIO (HFTF)", cost: 18, desc: "Unlocks DIO's Heritage for the Future Shadow Echo Skin: shirtless HFTF model, 16-FPS fist combos, Shadow Portal Knives [X] & Shadow The World Remote Donut Lunge [C]!" }
);
const AURA_ITEMS = new Array(
    { id: "menacing", name: "Menacing (ゴ ゴ ゴ) Aura", cost: 15, desc: "Floating purple/gold kanji around your fighter when [R] Ultimate is at 100%." },
    { id: "hamon_steps", name: "Hamon Ripple Footsteps", cost: 12, desc: "Golden Hamon ripple rings under your boots while moving or dashing." },
    { id: "vamp_mist", name: "Crimson Vampire Mist Trail", cost: 15, desc: "Dark crimson-gold afterimage rings whenever you dash." }
  );
  const CONTRACT_ITEMS = new Array(
    { id: "bloodOath", name: "Contract: Pillar Man Blood Oath", cost: 10, desc: "Enemies & Bosses gain +40% HP & +15% Damage. Victory pays 2x Stand Arrows!" },
    { id: "heavenTrial", name: "Contract: 1-HP Heaven Trial", cost: 20, desc: "Lock Max HP to 1 HP for the ultimate test. Victory pays 3x Stand Arrows!" }
  );  window.openStandArrowShop = function(){
    let modal = document.getElementById("jojo-arrow-shop-modal");
    if(!modal){
      modal = document.createElement("div"); modal.id = "jojo-arrow-shop-modal";
      modal.style.cssText = "position:fixed;inset:0;z-index:10050;background:rgba(5,8,16,0.92);display:flex;align-items:center;justify-content:center;padding:16px;";
      document.body.appendChild(modal);
    }
    modal.style.display = "flex";
    renderStandArrowShop();
  };
  window.renderStandArrowShop = function(){
    const modal = document.getElementById("jojo-arrow-shop-modal"); if(!modal) return;
    const m = getArrowShopData(), sh = m.shop;
    const mkBtn = (txt, bg, col, fn) => `<button onclick="${fn}" style="padding:6px 12px;background:${bg};color:${col};font-weight:900;border:2px solid #090d16;border-radius:6px;cursor:pointer;font-size:12px;">${txt}</button>`;
    let html = `<div style="max-width:960px;width:100%;max-height:88vh;overflow-y:auto;background:linear-gradient(180deg,#0f172a,#090d16);border:3px solid #facc15;border-radius:12px;padding:18px 22px;box-shadow:0 18px 50px rgba(0,0,0,0.85);color:#f8fafc;">`;
    html += `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border-bottom:2px solid rgba(250,204,21,0.3);padding-bottom:12px;margin-bottom:14px;">`;
    html += `<div><h2 style="margin:0;color:#facc15;font-family:'Anton',sans-serif;letter-spacing:1.5px;font-size:24px;">🏹 STAND ARROW ARMORY & META-SHOP</h2><div style="font-size:12px;color:#94a3b8;">Spend Stand Arrows earned from victories on permanent Bloodline Mastery, Relics, Auras & Contracts!</div></div>`;
    html += `<div style="display:flex;align-items:center;gap:12px;"><span style="background:#1e1b4b;border:2px solid #facc15;padding:6px 14px;border-radius:8px;font-weight:900;color:#facc15;font-size:15px;">🏹 ${m.arrows} ARROWS</span>${mkBtn("CLOSE ✕", "#dc2626", "#fff", "document.getElementById('jojo-arrow-shop-modal').style.display='none'")}</div></div>`;
    // Section 1: Starting Run Relics (Equip 1)
    html += `<h3 style="margin:8px 0;color:#38bdf8;font-size:14px;letter-spacing:1px;">1. STARTING RUN RELICS (EQUIP 1 PER RUN)</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-bottom:16px;">`;
    RELIC_ITEMS.forEach(it => {
      const owned = !!sh.relics[it.id], eq = sh.equippedRelic === it.id;
      const btn = owned ? (eq ? mkBtn("EQUIPPED ✓", "#16a34a", "#fff", `jojoArrowAct('unequipRelic','${it.id}')`) : mkBtn("EQUIP", "#2563eb", "#fff", `jojoArrowAct('equipRelic','${it.id}')`)) : mkBtn(`BUY (${it.cost} 🏹)`, m.arrows >= it.cost ? "#facc15" : "#334155", m.arrows >= it.cost ? "#090d16" : "#94a3b8", `jojoArrowAct('buyRelic','${it.id}')`);
      html += `<div style="background:rgba(30,41,59,0.75);border:1.5px solid ${eq ? "#22c55e" : "rgba(148,163,184,0.28)"};border-radius:9px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;"><div><div style="font-weight:900;color:#fde047;font-size:13px;">${it.name}</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:4px;">${it.desc}</div></div><div>${btn}</div></div>`;
    });
    html += `</div>`;
    // Section 2: Permanent Bloodline Mastery
    html += `<h3 style="margin:8px 0;color:#facc15;font-size:14px;letter-spacing:1px;">2. PERMANENT BLOODLINE & STAND MASTERY (ALWAYS ACTIVE)</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-bottom:16px;">`;
    MASTERY_ITEMS.forEach(it => {
      const lv = sh.mastery[it.id] || 0, cost = it.cost + lv * 4, isOn = sh.masteryEnabled[it.id] !== false;
      const upBtn = lv >= it.max ? `<span style="padding:5px 9px;background:#1e293b;color:#facc15;font-weight:900;border-radius:6px;font-size:11px;">MAXED</span>` : mkBtn(`RANK UP (${cost} 🏹)`, m.arrows >= cost ? "#facc15" : "#334155", m.arrows >= cost ? "#090d16" : "#94a3b8", `jojoArrowAct('buyMastery','${it.id}')`);
      const togBtn = lv > 0 ? (isOn ? mkBtn("ON ✓", "#16a34a", "#fff", `jojoArrowAct('toggleMastery','${it.id}')`) : mkBtn("OFF", "#475569", "#e2e8f0", `jojoArrowAct('toggleMastery','${it.id}')`)) : "";
      html += `<div style="background:rgba(30,41,59,0.75);border:1.5px solid ${lv > 0 && isOn ? "rgba(250,204,21,0.55)" : "rgba(148,163,184,0.25)"};border-radius:9px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;"><div><div style="display:flex;justify-content:space-between;font-weight:900;color:#f8fafc;font-size:13px;"><span>${it.name}</span><span style="color:#facc15;">${lv}/${it.max}</span></div><div style="font-size:11.5px;color:#cbd5e1;margin-top:4px;">${it.desc}</div></div><div style="display:flex;gap:6px;flex-wrap:wrap;">${upBtn}${togBtn}</div></div>`;
    });
    html += `</div>`;
        if (!sh.fighters) sh.fighters = {};
    html += `<h3 style="margin:8px 0;color:#38bdf8;font-size:14px;">UNLOCKABLE FIGHTERS</h3>`;
    html += `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin-bottom:16px;">`;
    FIGHTER_ITEMS.forEach(it => {
      const owned = !!sh.fighters[it.id];
      const bCol = m.arrows >= it.cost ? "#facc15" : "#334155";
      const tCol = m.arrows >= it.cost ? "#090d16" : "#94a3b8";
      const btn = owned
        ? mkBtn("UNLOCKED ✔", "#0284c7", "#fff", "")
        : mkBtn(`UNLOCK (${it.cost} 🏹)`, bCol, tCol, `jojoArrowAct('buyFighter','${it.id}')`);
      html += `<div style="background:rgba(14,42,68,0.82);border:1.5px solid #38bdf8;border-radius:9px;padding:10px;">`;
      html += `<div style="font-weight:900;color:#bae6fd;font-size:13px;">${it.name}</div>`;
      html += `<div style="font-size:11.5px;color:#e2e8f0;margin:4px 0 8px;">${it.desc}</div>${btn}</div>`;
    });
    html += `</div>`;
    // Section 3: Player Echo Skins (independent of Cosmetic Auras!)
    if (!sh.skins) sh.skins = {};
    if (sh.auras && sh.auras.shadow_dio_echo && !sh.skins.shadow_dio_echo) { sh.skins.shadow_dio_echo = true; if (sh.equippedAura === "shadow_dio_echo" || window.dioEchoSkin === "shadow") { sh.equippedSkin = "shadow_dio_echo"; sh.equippedAura = null; } saveArrowShopData(m); } if (sh.skins.shadow_dio_echo && window.dioEchoSkin === "shadow" && sh.equippedSkin !== "shadow_dio_echo") { sh.equippedSkin = "shadow_dio_echo"; saveArrowShopData(m); }
    html += `<h3 style="margin:8px 0;color:#f472b6;font-size:14px;letter-spacing:1px;">3. PLAYER ECHO SKINS</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin-bottom:16px;">`;
    SKIN_ITEMS.forEach(it => {
      const owned = !!sh.skins[it.id], eq = sh.equippedSkin === it.id;
      const btn = owned ? (eq ? mkBtn("SKIN ACTIVE ✔", "#db2777", "#fff", `jojoArrowAct('unequipSkin','${it.id}')`) : mkBtn("EQUIP SKIN", "#7e22ce", "#fff", `jojoArrowAct('equipSkin','${it.id}')`)) : mkBtn(`UNLOCK (${it.cost} 🏹)`, m.arrows >= it.cost ? "#facc15" : "#334155", m.arrows >= it.cost ? "#090d16" : "#94a3b8", `jojoArrowAct('buySkin','${it.id}')`);
      html += `<div style="background:rgba(45,18,58,0.78);border:1.5px solid ${eq ? "#f472b6" : "rgba(244,114,182,0.30)"};border-radius:9px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;"><div><div style="font-weight:900;color:#fbcfe8;font-size:13px;">${it.name}</div><div style="font-size:11.5px;color:#e2e8f0;margin-top:4px;">${it.desc}</div></div><div>${btn}</div></div>`;
    });
    html += `</div>`;
    // Section 4: Cosmetic Auras & Visual Flexes
    html += `<h3 style="margin:8px 0;color:#c084fc;font-size:14px;letter-spacing:1px;">4. COSMETIC AURAS & VISUAL FLEXES</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin-bottom:16px;">`;
    AURA_ITEMS.forEach(it => {
      const owned = !!sh.auras[it.id], eq = sh.equippedAura === it.id;
      const btn = owned ? (eq ? mkBtn("ACTIVE ✓", "#9333ea", "#fff", `jojoArrowAct('unequipAura','${it.id}')`) : mkBtn("EQUIP AURA", "#4f46e5", "#fff", `jojoArrowAct('equipAura','${it.id}')`)) : mkBtn(`UNLOCK (${it.cost} 🏹)`, m.arrows >= it.cost ? "#facc15" : "#334155", m.arrows >= it.cost ? "#090d16" : "#94a3b8", `jojoArrowAct('buyAura','${it.id}')`);
      html += `<div style="background:rgba(30,41,59,0.75);border:1.5px solid ${eq ? "#c084fc" : "rgba(148,163,184,0.28)"};border-radius:9px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;"><div><div style="font-weight:900;color:#e9d5ff;font-size:13px;">${it.name}</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:4px;">${it.desc}</div></div><div>${btn}</div></div>`;
    });
    html += `</div>`;
    // Section 4: Challenge Contracts
    html += `<h3 style="margin:8px 0;color:#f87171;font-size:14px;letter-spacing:1px;">5. CHALLENGE CONTRACTS (RISK-REWARD MULTIPLIERS)</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:10px;">`;
    CONTRACT_ITEMS.forEach(it => {
      const owned = !!sh.contracts[it.id], on = !!sh.activeContracts[it.id];
      const btn = owned ? (on ? mkBtn("CONTRACT ACTIVE: ON 🔥", "#dc2626", "#fff", `jojoArrowAct('toggleContract','${it.id}')`) : mkBtn("OFF (CLICK TO ENABLE)", "#334155", "#e2e8f0", `jojoArrowAct('toggleContract','${it.id}')`)) : mkBtn(`UNLOCK (${it.cost} 🏹)`, m.arrows >= it.cost ? "#facc15" : "#334155", m.arrows >= it.cost ? "#090d16" : "#94a3b8", `jojoArrowAct('buyContract','${it.id}')`);
      html += `<div style="background:rgba(69,10,10,0.45);border:1.5px solid ${on ? "#ef4444" : "rgba(248,113,113,0.35)"};border-radius:9px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;"><div><div style="font-weight:900;color:#fca5a5;font-size:13px;">${it.name}</div><div style="font-size:11.5px;color:#e2e8f0;margin-top:4px;">${it.desc}</div></div><div>${btn}</div></div>`;
    });
    html += `</div></div>`;
    modal.innerHTML = html;
  };
  window.jojoArrowAct = function(act, id){
    const m = getArrowShopData(), sh = m.shop;
    if(act === "buyRelic"){ const it = RELIC_ITEMS.find(x => x.id === id); if(!it || m.arrows < it.cost) return; m.arrows -= it.cost; sh.relics[id] = true; sh.equippedRelic = id; }
    else if(act === "equipRelic"){ if(sh.relics[id]) sh.equippedRelic = id; }
    else if(act === "unequipRelic"){ sh.equippedRelic = null; }
    else if(act === "buyMastery"){ const it = MASTERY_ITEMS.find(x => x.id === id); const lv = sh.mastery[id] || 0; const cost = it ? it.cost + lv * 4 : 999; if(!it || lv >= it.max || m.arrows < cost) return; m.arrows -= cost; sh.mastery[id] = lv + 1; sh.masteryEnabled[id] = true; } else if(act === "toggleMastery"){ if((sh.mastery[id] || 0) > 0) sh.masteryEnabled[id] = !(sh.masteryEnabled[id] !== false); }
    else if(act === "buyFighter"){
      const it = FIGHTER_ITEMS.find(x => x.id === id);
      if(!it || m.arrows < it.cost) return;
      m.arrows -= it.cost;
      if(!sh.fighters) sh.fighters = {};
      sh.fighters[id] = true; saveArrowShopData(m);
      if(typeof renderMenuSelectors === "function") renderMenuSelectors();
    }
    else if(act === "buySkin"){ const it = SKIN_ITEMS.find(x => x.id === id); if(!it || m.arrows < it.cost) return; m.arrows -= it.cost; if(!sh.skins) sh.skins = {}; sh.skins[id] = true; sh.equippedSkin = id; if(id === "shadow_dio_echo"){ window.dioEchoSkin = "shadow"; try { localStorage.setItem("jojo_dio_echo_skin", "shadow"); } catch(err){} if(typeof renderMenuSelectors === "function") renderMenuSelectors(); } }
    else if(act === "equipSkin"){ if(sh.skins && sh.skins[id]) sh.equippedSkin = id; if(id === "shadow_dio_echo"){ window.dioEchoSkin = "shadow"; try { localStorage.setItem("jojo_dio_echo_skin", "shadow"); } catch(err){} if(typeof renderMenuSelectors === "function") renderMenuSelectors(); } }
    else if(act === "unequipSkin"){ if(sh.equippedSkin === "shadow_dio_echo"){ window.dioEchoSkin = "gold"; try { localStorage.setItem("jojo_dio_echo_skin", "gold"); } catch(err){} if(typeof renderMenuSelectors === "function") renderMenuSelectors(); } sh.equippedSkin = null; }
    else if(act === "buyAura"){ const it = AURA_ITEMS.find(x => x.id === id); if(!it || m.arrows < it.cost) return; m.arrows -= it.cost; sh.auras[id] = true; sh.equippedAura = id; }
    else if(act === "equipAura"){ if(sh.auras[id]) sh.equippedAura = id; }
    else if(act === "unequipAura"){ sh.equippedAura = null; }
    else if(act === "buyContract"){ const it = CONTRACT_ITEMS.find(x => x.id === id); if(!it || m.arrows < it.cost) return; m.arrows -= it.cost; sh.contracts[id] = true; sh.activeContracts[id] = true; }
    else if(act === "toggleContract"){ if(sh.contracts[id]) sh.activeContracts[id] = !sh.activeContracts[id]; }
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("buy");
    saveArrowShopData(m); renderStandArrowShop();
  };
  window.applyStandArrowRunBonuses = function(){
    if(typeof state === "undefined" || !state || !state.player || state._arrowMetaApplied) return;
    state._arrowMetaApplied = true;
    const sh = getArrowShopData().shop, p = state.player, s = state.stats || {};
    const me = sh.masteryEnabled || {}; const hpBonus = (me.vitality !== false ? (sh.mastery.vitality || 0) : 0) * 8;
    const stmBonus = (me.stamina !== false ? (sh.mastery.stamina || 0) : 0) * 6;
    p.maxHp += hpBonus; p.hp += hpBonus;
    p.maxStam += stmBonus; p.stam += stmBonus;
    s.stamRegenMult = (s.stamRegenMult || 1) + (me.stamina !== false ? (sh.mastery.stamina || 0) : 0) * 0.05;
    if(me.freeReroll !== false && sh.mastery.freeReroll > 0) state.rerollCost = 0;
    if(sh.equippedRelic === "fedora"){ state.lira = (state.lira || 0) + 45; s.shopDiscount = (s.shopDiscount || 0) + 0.10; }
    if(sh.equippedRelic === "aja_shard"){ s.ultGainMult = (s.ultGainMult || 1) + 0.12; s.skillDmgMult = (s.skillDmgMult || 1) + 0.10; }
    if(sh.equippedRelic === "stone_mask"){ s.lifeSteal = (s.lifeSteal || 0) + 0.04; p.maxHp = Math.max(40, p.maxHp - 12); p.hp = Math.min(p.hp, p.maxHp); }
    if(sh.equippedRelic === "birthmark"){ state.revives = (state.revives || 0) + 1; }
    if(sh.activeContracts && sh.activeContracts.heavenTrial){ p.maxHp = 1; p.hp = 1; }
  };
  const auraFx = new Array(); let auraTick = 0;
  window.stepAndDrawArrowAuras = function(ctx, dt){
    if(typeof state === "undefined" || !state || !state.player || state.mode !== "playing") return;
    const sh = getArrowShopData().shop, p = state.player; if(sh.activeContracts && sh.activeContracts.heavenTrial && (p.maxHp !== 1 || p.hp > 1)){ p.maxHp = 1; p.hp = Math.min(1, p.hp); }
    if(dt > 0 && sh.equippedAura){
      auraTick += dt;
      if(sh.equippedAura === "menacing" && (p.ult || 0) >= 100 && auraTick >= 0.36){
        auraTick = 0; auraFx.push({ kind: "menacing", x: p.x + (Math.random()-0.5)*46, y: p.y - 16, life: 0.9, maxLife: 0.9 });
      } else if(sh.equippedAura === "hamon_steps" && auraTick >= 0.22){
        auraTick = 0; auraFx.push({ kind: "hamon_step", x: p.x, y: p.y + 10, r: 22, life: 0.45, maxLife: 0.45 });
      } else if(sh.equippedAura === "vamp_mist" && (p.dashTimer || 0) > 0 && auraTick >= 0.06){
        auraTick = 0; auraFx.push({ kind: "vamp_step", x: p.x, y: p.y, r: 24, life: 0.35, maxLife: 0.35 });
      }
    }
    if(!ctx) return;
    for(let i = auraFx.length - 1; i >= 0; i--){
      const f = auraFx.at(i); f.life -= 0.016; if(f.life <= 0){ auraFx.splice(i, 1); continue; }
      const t = 1 - (f.life / f.maxLife); ctx.save(); ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
      if(f.kind === "menacing"){ ctx.fillStyle = "#c084fc"; ctx.font = "900 14px sans-serif"; ctx.fillText("ゴ", f.x, f.y - t * 24); }
      else if(f.kind === "hamon_step"){ ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(f.x, f.y, f.r * (0.4 + t * 0.7), f.r * 0.45 * (0.4 + t * 0.7), 0, 0, 6.283); ctx.stroke(); }
      else if(f.kind === "vamp_step"){ ctx.fillStyle = "rgba(185,28,28,0.45)"; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (1 - t * 0.4), 0, 6.283); ctx.fill(); }
      ctx.restore();
    }
  };
  window.addEventListener("DOMContentLoaded", () => {
    setInterval(() => {
      const badge = document.getElementById("jojo-meta-badge");
      if(badge && !badge.dataset.shopBound){
        badge.dataset.shopBound = "1"; badge.style.cursor = "pointer";
        badge.title = "Click to open Stand Arrow Armory & Meta-Shop!";
        badge.onclick = openStandArrowShop;
      }
      if(badge && badge.style.display !== "none" && !badge.textContent.includes("SHOP")){
        badge.textContent += "  [OPEN SHOP]";
      }
    }, 350);
  });

  const DIFF_CFG = {
    easy:   { id: "easy",   label: "EASY",   hp: 1.00, dmg: 1.00, arrowMult: 1.00, col: "#22c55e", sub: "1.0x Stats • 1.0x Arrows" },
    medium: { id: "medium", label: "MEDIUM", hp: 1.35, dmg: 1.28, arrowMult: 1.75, col: "#facc15", sub: "1.35x HP / 1.28x DMG • 1.75x Arrows" },
    hard:   { id: "hard",   label: "HARD",   hp: 1.80, dmg: 1.60, arrowMult: 2.75, col: "#ef4444", sub: "1.80x HP / 1.60x DMG • 2.75x Arrows" }
  };
  function isDifficultyLocked(){ return false;
    const menu = document.getElementById("screen-menu");
    if(menu && (menu.textContent || "").includes("SAVED RUN FOUND")) return true;
    for(let i = 0; i < localStorage.length; i++){
      const k = localStorage.key(i) || "";
      if(/save.*run|run.*save|jojo_save/i.test(k) && localStorage.getItem(k)) return true;
    }
    return false;
  }
  window.getJojoDifficulty = function(){
    const m = getArrowShopData();
    return DIFF_CFG[m.difficulty] || DIFF_CFG.easy;
  };
  window.setJojoDifficulty = function(id){
    if(!DIFF_CFG[id]) return;
    if(isDifficultyLocked()){
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("parry");
      renderDifficultyBar();
      return;
    }
    const m = getArrowShopData(); m.difficulty = id; saveArrowShopData(m);
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("buy");
    renderDifficultyBar();
  };
  function renderDifficultyBar(){
    const bar = document.getElementById("jojo-diff-bar"); if(!bar) return;
    const cur = getJojoDifficulty(), locked = isDifficultyLocked();
    bar.dataset.locked = locked ? "1" : "0";
    const lockTag = locked ? ` <span style="background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;border-radius:4px;padding:1px 6px;font-family:sans-serif;font-size:10px;font-weight:900;margin-left:6px;">🔒 LOCKED TO SAVED RUN</span>` : "";
    bar.innerHTML = `<div style="font-family:'Anton',sans-serif;letter-spacing:1.2px;color:#f8fafc;font-size:13px;">DIFFICULTY TIER: <span style="color:${cur.col};">${cur.label}</span> <span style="color:#94a3b8;font-family:sans-serif;font-size:11px;font-weight:700;">(${cur.sub})</span>${lockTag}</div>` +
      `<div style="display:flex;gap:6px;flex-wrap:wrap;">` +
      Object.values(DIFF_CFG).map(d => {
        const act = d.id === cur.id;
        const op = locked && !act ? "opacity:0.38;cursor:not-allowed;" : (locked ? "cursor:not-allowed;" : "cursor:pointer;");
        return `<button onclick="setJojoDifficulty('${d.id}')" style="padding:5px 13px;background:${act ? d.col : "#1e293b"};color:${act ? "#090d16" : "#e2e8f0"};font-weight:900;border:2px solid ${act ? "#090d16" : d.col};border-radius:6px;font-size:12px;${op}">${d.label}</button>`;
      }).join("") + `</div>`;
  }
  window.addEventListener("DOMContentLoaded", () => {
    setInterval(() => {
      const menu = document.getElementById("screen-menu");
      if(!menu || menu.classList.contains("hidden")) return;
      let bar = document.getElementById("jojo-diff-bar");
      if(!bar){
        bar = document.createElement("div"); bar.id = "jojo-diff-bar";
        bar.style.cssText = "max-width:1080px;width:96%;margin:8px auto 10px auto;background:rgba(15,23,42,0.92);border:2px solid rgba(250,204,21,0.45);border-radius:8px;padding:8px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;position:relative;z-index:2;";
        const saveBox = Array.from(menu.children).find(el => (el.textContent || "").includes("SAVED RUN FOUND"));
        if(saveBox && saveBox.nextSibling) menu.insertBefore(bar, saveBox.nextSibling);
        else {
          const actions = menu.querySelector(".menu-actions");
          if(actions && actions.parentElement) actions.parentElement.insertBefore(bar, actions);
          else menu.appendChild(bar);
        }
        renderDifficultyBar();
      } else if((bar.dataset.locked === "1") !== isDifficultyLocked()){
        renderDifficultyBar();
      }
    }, 250);
  });

  function clearSavedRunKeys(){
    const delBtn = Array.from(document.querySelectorAll("#screen-menu button")).find(b => (b.textContent || "").trim().toUpperCase() === "DELETE");
    if(delBtn) delBtn.click();
    for(let i = localStorage.length - 1; i >= 0; i--){
      const k = localStorage.key(i) || "";
      if(/save.*run|run.*save|jojo_save/i.test(k)) localStorage.removeItem(k);
    }
    renderDifficultyBar();
  }
  function openOverrideRunModal(targetBtn){
    let m = document.getElementById("jojo-override-modal");
    if(m) m.remove();
    const saveBox = Array.from(document.querySelectorAll("#screen-menu div")).find(el => (el.textContent || "").includes("SAVED RUN FOUND:"));
    const infoLine = saveBox ? (saveBox.textContent.split("CONTINUE RUN")[0] || "").trim() : "An active saved run was found.";
    m = document.createElement("div"); m.id = "jojo-override-modal";
    m.style.cssText = "position:fixed;inset:0;z-index:10060;background:rgba(5,8,16,0.88);backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;font-family:sans-serif;";
    m.innerHTML = `<div style="width:460px;max-width:92vw;background:#0f172a;border:2.5px solid #facc15;border-radius:12px;padding:20px;box-shadow:0 16px 48px rgba(0,0,0,0.9);text-align:center;">
      <div style="font-family:'Anton',sans-serif;font-size:24px;letter-spacing:1.5px;color:#facc15;margin-bottom:6px;">⚠️ OVERRIDE SAVED RUN?</div>
      <div style="background:rgba(30,41,59,0.85);border:1px solid #ef4444;border-radius:8px;padding:10px;color:#fecaca;font-size:12px;font-weight:800;margin-bottom:12px;">${infoLine}</div>
      <p style="color:#cbd5e1;font-size:13px;line-height:1.45;margin:0 0 16px 0;">Starting a new run will permanently erase your currently saved run progress and Lira.</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
        <button id="jojo-ovr-yes" style="padding:10px 16px;background:linear-gradient(135deg,#dc2626,#991b1b);color:#fff;font-weight:900;border:2px solid #facc15;border-radius:8px;cursor:pointer;font-size:13px;">OVERRIDE & START NEW RUN</button>
        <button id="jojo-ovr-no" style="padding:10px 16px;background:#1e293b;color:#f8fafc;font-weight:900;border:1.5px solid #64748b;border-radius:8px;cursor:pointer;font-size:13px;">KEEP SAVED RUN</button>
      </div>
    </div>`;
    document.body.appendChild(m);
    document.getElementById("jojo-ovr-no").onclick = () => { if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("buy"); m.remove(); };
    document.getElementById("jojo-ovr-yes").onclick = () => {
      m.remove();
      clearSavedRunKeys();
      window._skipSaveOverrideOnce = true;
      targetBtn.click();
      setTimeout(() => { window._skipSaveOverrideOnce = false; }, 100);
    };
  }
  document.addEventListener("click", (e) => {
    if(window._skipSaveOverrideOnce || !e.isTrusted) return;
    const btn = e.target && e.target.closest ? e.target.closest("#screen-menu button") : null;
    if(!btn) return;
    const txt = (btn.textContent || "").trim().toUpperCase();
    if(txt.includes("CONTINUE") || txt === "DELETE" || btn.closest("#jojo-diff-bar")) return;
    if((txt.includes("START") || txt.includes("BEGIN") || txt.includes("SAGA") || txt.includes("PLAY")) && !!localStorage.getItem("jojo_rpg_save_v1")){
      e.preventDefault(); e.stopImmediatePropagation();
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("parry");
      openOverrideRunModal(btn);
    }
  }, true);
})();


