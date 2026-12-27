(function(){
  const META_KEY = "jojo_meta_profile_v1";
  const DEFAULT_UPG = {
  relics: {}, equippedRelic: null,
  mastery: { vitality: 0, stamina: 0, freeReroll: 0, fifthSlot: 0, tarotRes: 0 },
  masteryEnabled: { vitality: true, stamina: true, freeReroll: true, fifthSlot: true, tarotRes: true },
  auras: {}, equippedAura: null,
  contracts: {}, activeContracts: { bloodOath: false, nightContract: false, heavenTrial: false }
};
window.getArrowShopData = function(){
  let m = {};
  try { m = JSON.parse(localStorage.getItem(META_KEY) || "{}"); } catch(e){}
  m.arrows = m.arrows || 0; m.wins = m.wins || 0; m.sagaWins = m.sagaWins || 0;
  m.shop = Object.assign({}, DEFAULT_UPG, m.shop || {});
  m.shop.relics = Object.assign({}, m.shop.relics);
  m.shop.mastery = Object.assign({}, DEFAULT_UPG.mastery, m.shop.mastery);
  m.shop.masteryEnabled = Object.assign({}, DEFAULT_UPG.masteryEnabled, m.shop.masteryEnabled);
  m.shop.auras = Object.assign({}, m.shop.auras);
  m.shop.contracts = Object.assign({}, m.shop.contracts);
  m.shop.activeContracts = Object.assign({}, DEFAULT_UPG.activeContracts, m.shop.activeContracts);
  return m;
};
window.saveArrowShopData = function(m){
  try { localStorage.setItem(META_KEY, JSON.stringify(m)); } catch(e){}
};
const RELIC_ITEMS = new Array(
  { id: "fedora", name: "Speedwagon's Fedora", cost: 14, desc: "Start with +35 Lira, +10% shop discount & every 5th wave drops a Supply Crate (+15 HP, +20 Lira & +15% speed for 6s)." },
  { id: "aja_shard", name: "Red Stone of Aja Fragment", cost: 22, desc: "+12% Ultimate Charge Rate & casting [R] fires 3 refracted golden solar lasers (45 dmg + 2.5s Burn)." },
  { id: "stone_mask", name: "Stone Mask Shard", cost: 22, desc: "-18 Max HP; defeated enemies drop crimson Blood Orbs (+5 HP, +8 Stamina & +10% dmg for 2s)." },
  { id: "birthmark", name: "Joestar Birthmark Charm", cost: 24, desc: "Once per run, survive a fatal hit at 1 HP with a 180px golden Hamon knockback shockwave & 2.0s invulnerability." },
  { id: "steel_ball", name: "Steel Ball Fragment", cost: 22, desc: "Every 8th hit (6s CD) triggers a Golden Spin Pulse (+18% bonus damage, 0.3s stagger & spiral ring)." },
  { id: "arrow_splinter", name: "Stand Arrow Splinter", cost: 24, desc: "Start Wave 1 with 1 random Rare or Epic Tarot Card unlocked, at -15% Lira earned during Waves 1-5." }
);
const MASTERY_ITEMS = new Array(
  { id: "vitality", name: "Hamon / Stand Vitality", cost: 8, max: 5, desc: "+6 Max HP per rank (up to +30 HP). Rank 5 Milestone: +2 HP/sec recovery when no enemies are near." },
  { id: "stamina", name: "Stamina Conditioning", cost: 8, max: 5, desc: "+5 Max Stamina & +4% Stamina Regen per rank. Rank 5 Milestone: Dashing costs 20% less stamina." },
  { id: "freeReroll", name: "Shop Reroll Voucher", cost: 15, max: 1, desc: "Your first Speedwagon Shop reroll every wave is FREE (0g)." },
  { id: "tarotRes", name: "Tarot Resonance", cost: 14, max: 3, desc: "+3% Rare/Epic/Legendary Tarot odds per rank & +10 bonus Lira when buying out a shop." },
  { id: "fifthSlot", name: "Speedwagon VIP 5th Slot", cost: 35, max: 1, desc: "Unlocks a 5th upgrade card slot in the in-run Speedwagon Shop!" }
);
const FIGHTER_ITEMS = new Array(
  { id: "joseph_p3", name: "FIGHTER: Old Joseph Joestar (Part 3)", cost: 22, desc: "Unlocks Old Joseph (Part 3) & Hermit Purple: Thorny Whip Flurry [Z], Hermit Grapple & Dropkick [X], Hamon Vine Snare [C], Hermit Divination [V] & 1934 Cadillac Roadtrip [R]!" },
  { id: "polnareff", name: "FIGHTER: Jean Pierre Polnareff", cost: 24, desc: "Unlocks Polnareff & Silver Chariot: Hora Rush [Z], Shooting Star [X], Million Pricks [C], Chariot Parry [V] & Armor Off [R]!" },
  { id: "caesar", name: "FIGHTER: Caesar Anthonio Zeppeli", cost: 22, desc: "Unlocks Caesar Zeppeli: Shabon Launcher [Z], Bubble Cutter [X], Bubble Trap [C], Barrier [V] & Lens [R]!" },
  { id: "koichi", name: "FIGHTER: Koichi Hirose (Echoes ACT 0-3)", cost: 22, desc: "Unlocks Koichi Hirose: Evolves from Egg Barrel Roll [ACT 0] -> Sound Imprint [ACT 1] -> Sizzle/Boing/Whoosh [ACT 2] -> THREE FREEZE [ACT 3]!" },
  { id: "ringo", name: "FIGHTER: Ringo Roadagain (Mandom)", cost: 50, desc: "Unlocks Ringo Roadagain: 6-Chamber Western Revolver, Deadeye Ricochets, Quick-Draw Counter, Mandom 6-Second Time Rewind & 'Welcome to the True Man's World' Standoff!" }
);
const SKIN_ITEMS = new Array(
  { id: "anubis_polnareff_echo", name: "ECHO SKIN: Anubis Polnareff (HFTF)", cost: 18, desc: "Unlocks Polnareff's Heritage for the Future Anubis Echo Skin: golden-blonde hair, crimson top, dark-gilded Chariot, back scabbard, dual-wielded Anubis scimitar, Two-Step Phase Cleave [C], Counter-Learning [V] & Cursed Poison [X]!" },
  { id: "shadow_dio_echo", name: "ECHO SKIN: Shadow DIO (HFTF)", cost: 18, desc: "Unlocks DIO's Heritage for the Future Shadow Echo Skin: shirtless HTTF model, 16-FPS fist combos, Shadow Portal Knives [X] & Shadow The World Remote Donut Lunge [C]!" }
);
const AURA_ITEMS = new Array(
  { id: "menacing", name: "Menacing (ゴ ゴ ゴ) Aura", cost: 15, desc: "Floating purple/gold kanji around your fighter when [R] Ultimate is at 100%." },
  { id: "hamon_steps", name: "Hamon Ripple Footsteps", cost: 12, desc: "Golden Hamon ripple rings under your boots while moving or dashing." },
  { id: "vamp_mist", name: "Crimson Vampire Mist Trail", cost: 15, desc: "Dark crimson-gold afterimage rings whenever you dash." }
);
const CONTRACT_ITEMS = new Array(
  { id: "bloodOath", name: "Contract: Pillar Man Blood Oath", cost: 10, desc: "Enemies & Bosses gain +40% HP & +15% Damage. Victory pays 2x Stand Arrows!" },
  { id: "nightContract", name: "Contract: Vampire's Cursed Night", cost: 14, desc: "Enemies move +25% faster, Stamina regen -30% & foes burst on death. Victory pays 2.5x Stand Arrows!" },
  { id: "heavenTrial", name: "Contract: 1-HP Heaven Trial", cost: 20, desc: "Lock Max HP to 1 HP for the ultimate test. Victory pays 3x Stand Arrows!" }
);window.openStandArrowShop = function(){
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
  const me = sh.masteryEnabled || {};
  const vitLv = me.vitality !== false ? (sh.mastery.vitality || 0) : 0;
  const stmLv = me.stamina !== false ? (sh.mastery.stamina || 0) : 0;
  p.maxHp += vitLv * 6; p.hp += vitLv * 6;
  p.maxStam += stmLv * 5; p.stam += stmLv * 5;
  s.stamRegenMult = (s.stamRegenMult || 1) + stmLv * 0.04;
  if(me.freeReroll !== false && sh.mastery.freeReroll > 0) state.rerollCost = 0;
  if(sh.equippedRelic === "fedora"){ state.lira = (state.lira || 0) + 35; s.shopDiscount = (s.shopDiscount || 0) + 0.10; }
  if(sh.equippedRelic === "aja_shard"){ s.ultGainMult = (s.ultGainMult || 1) + 0.12; }
  if(sh.equippedRelic === "stone_mask"){ p.maxHp = Math.max(40, p.maxHp - 18); p.hp = Math.min(p.hp, p.maxHp); }
  if(sh.equippedRelic === "birthmark"){ state.revives = (state.revives || 0) + 1; }
  if(sh.equippedRelic === "arrow_splinter" && typeof UPGRADE_POOL !== "undefined"){
    const cid = typeof selectedChar !== "undefined" && selectedChar ? selectedChar.id : "";
    const pool = UPGRADE_POOL.filter(u => (u.rarity === "rare" || u.rarity === "epic") && (!u.char || u.char === cid));
    if(pool.length > 0){
      const pick = pool[Math.floor(Math.random() * pool.length)];
      pick.apply(s); state.ownedUpgrades.push(pick.id);
      if(typeof addFloater === "function") addFloater(p.x, p.y - 38, "SPLINTER: " + pick.name, "#c084fc");
    }
  }
  if(sh.activeContracts && sh.activeContracts.nightContract){ s.stamRegenMult = Math.max(0.35, (s.stamRegenMult || 1) * 0.7); }
  if(sh.activeContracts && sh.activeContracts.heavenTrial){ p.maxHp = 1; p.hp = 1; }
};
const auraFx = new Array(), metaDrops = new Array(); let auraTick = 0, spinHits = 0, spinCd = 0, maskSurgeT = 0, crateSpeedT = 0, lastCrateWave = 0;
window.onMetaUltCast = function(){
  if(typeof state === "undefined" || !state || !state.player) return;
  const sh = getArrowShopData().shop, p = state.player;
  if(sh.equippedRelic !== "aja_shard") return;
  const dmg = Math.round(45 * (state.stats?.dmgMult || 1));
  const foes = (state.enemies || new Array()).filter(e => e && e.hp > 0).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y)).slice(0, 3);
  foes.forEach(en => {
    if(typeof damageEnemy === "function") damageEnemy(en, dmg, true, 160, Math.atan2(en.y - p.y, en.x - p.x)); else en.hp -= dmg;
    en.burnTimer = Math.max(en.burnTimer || 0, 2.5); en.burnDmg = Math.max(en.burnDmg || 0, Math.round(dmg * 0.25));
    auraFx.push({ kind: "laser", x1: p.x, y1: p.y, x2: en.x, y2: en.y, life: 0.35, maxLife: 0.35 });
  });
  if(foes.length > 0 && typeof addFloater === "function") addFloater(p.x, p.y - 38, "AJA SOLAR REFRACTION!", "#facc15");
};
window.onMetaEnemyHit = function(en, dmg){
  if(typeof state === "undefined" || !state || !state.player || !en) return;
  const sh = getArrowShopData().shop, p = state.player;
  if(sh.equippedRelic === "steel_ball" && spinCd <= 0){
    spinHits++;
    if(spinHits >= 8){
      spinHits = 0; spinCd = 6.0;
      const bonus = Math.max(6, Math.round((dmg || 15) * 0.18));
      en.hp -= bonus; if((en.superArmor || 0) <= 0) en.stun = Math.max(en.stun || 0, 0.3);
      auraFx.push({ kind: "hamon_step", x: en.x, y: en.y, r: 44, life: 0.35, maxLife: 0.35 });
      if(typeof addFloater === "function") addFloater(en.x, en.y - 26, "GOLDEN SPIN +" + bonus, "#facc15");
    }
  }
  if(en.hp <= 0){
    if(sh.equippedRelic === "stone_mask") metaDrops.push({ kind: "orb", x: en.x, y: en.y, life: 4.5 });
    if(sh.activeContracts && sh.activeContracts.nightContract){
      auraFx.push({ kind: "vamp_step", x: en.x, y: en.y, r: 65, life: 0.35, maxLife: 0.35 });
      if(Math.hypot(p.x - en.x, p.y - en.y) <= 68 && (p.invuln || 0) <= 0){ p.hp = Math.max(1, p.hp - Math.round(8 + (state.wave || 1) * 0.8)); }
    }
  }
};
window.stepAndDrawArrowAuras = function(ctx, dt){
  if(typeof state === "undefined" || !state || !state.player || state.mode !== "playing") return;
  const sh = getArrowShopData().shop, p = state.player, me = sh.masteryEnabled || {};
  if(sh.activeContracts && sh.activeContracts.heavenTrial && (p.maxHp !== 1 || p.hp > 1)){ p.maxHp = 1; p.hp = Math.min(1, p.hp); }
  if(dt > 0){
    if(spinCd > 0) spinCd -= dt;
    if(maskSurgeT > 0) maskSurgeT -= dt;
    if(crateSpeedT > 0) crateSpeedT -= dt;
    if(me.vitality !== false && (sh.mastery.vitality || 0) >= 5 && p.hp < p.maxHp){
      const near = (state.enemies || new Array()).some(e => e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) < 260);
      if(!near) p.hp = Math.min(p.maxHp, p.hp + 2.0 * dt);
    }
    if(sh.equippedRelic === "fedora" && (state.wave || 1) % 5 === 0 && lastCrateWave !== state.wave){
      lastCrateWave = state.wave;
      metaDrops.push({ kind: "crate", x: Math.max(80, Math.min(canvas.width - 80, p.x + 70)), y: p.y, life: 12.0 });
    }
    if(sh.activeContracts && sh.activeContracts.nightContract){
      (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0 && !e._ncSpd){ e._ncSpd = true; e.speed = (e.speed || 90) * 1.25; } });
    }
    for(let i = metaDrops.length - 1; i >= 0; i--){
      const d = metaDrops[i]; d.life -= dt;
      if(Math.hypot(p.x - d.x, p.y - d.y) <= 36){
        if(d.kind === "orb"){ p.hp = Math.min(p.maxHp, p.hp + 5); p.stam = Math.min(p.maxStam, p.stam + 8); maskSurgeT = 2.0; if(typeof addFloater === "function") addFloater(p.x, p.y - 28, "+5 HP BLOOD ORB!", "#f43f5e"); }
        else if(d.kind === "crate"){ p.hp = Math.min(p.maxHp, p.hp + 15); state.lira = (state.lira || 0) + 20; crateSpeedT = 6.0; if(typeof addFloater === "function") addFloater(p.x, p.y - 32, "SPEEDWAGON SUPPLY (+15 HP / +20g)!", "#facc15"); }
        metaDrops.splice(i, 1); continue;
      }
      if(d.life <= 0) metaDrops.splice(i, 1);
    }
    if(sh.equippedAura){
      auraTick += dt;
      if(sh.equippedAura === "menacing" && (p.ult || 0) >= 100 && auraTick >= 0.36){ auraTick = 0; auraFx.push({ kind: "menacing", x: p.x + (Math.random()-0.5)*46, y: p.y - 16, life: 0.9, maxLife: 0.9 }); }
      else if(sh.equippedAura === "hamon_steps" && auraTick >= 0.22){ auraTick = 0; auraFx.push({ kind: "hamon_step", x: p.x, y: p.y + 10, r: 22, life: 0.45, maxLife: 0.45 }); }
      else if(sh.equippedAura === "vamp_mist" && (p.dashTimer || 0) > 0 && auraTick >= 0.06){ auraTick = 0; auraFx.push({ kind: "vamp_step", x: p.x, y: p.y, r: 24, life: 0.35, maxLife: 0.35 }); }
    }
  }
  if(!ctx) return;
  metaDrops.forEach(d => {
    ctx.save();
    if(d.kind === "orb"){ ctx.shadowColor = "#f43f5e"; ctx.shadowBlur = 12; ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(d.x, d.y, 7, 0, 6.283); ctx.fill(); ctx.fillStyle = "#fecdd3"; ctx.beginPath(); ctx.arc(d.x - 2, d.y - 2, 2.5, 0, 6.283); ctx.fill(); }
    else { ctx.shadowColor = "#facc15"; ctx.shadowBlur = 12; ctx.fillStyle = "#ca8a04"; ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(d.x - 11, d.y - 9, 22, 18, 4); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  });
  for(let i = auraFx.length - 1; i >= 0; i--){
    const f = auraFx[i]; f.life -= 0.016; if(f.life <= 0){ auraFx.splice(i, 1); continue; }
    const t = 1 - (f.life / f.maxLife); ctx.save(); ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
    if(f.kind === "menacing"){ ctx.fillStyle = "#c084fc"; ctx.font = "900 14px sans-serif"; ctx.fillText("ゴ", f.x, f.y - t * 24); }
    else if(f.kind === "hamon_step"){ ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(f.x, f.y, f.r * (0.4 + t * 0.7), f.r * 0.45 * (0.4 + t * 0.7), 0, 0, 6.283); ctx.stroke(); }
    else if(f.kind === "vamp_step"){ ctx.fillStyle = "rgba(185,28,28,0.45)"; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (1 - t * 0.4), 0, 6.283); ctx.fill(); }
    else if(f.kind === "laser"){ ctx.shadowColor = "#facc15"; ctx.shadowBlur = 16; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 6 * (1 - t); ctx.beginPath(); ctx.moveTo(f.x1, f.y1); ctx.lineTo(f.x2, f.y2); ctx.stroke(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.5 * (1 - t); ctx.beginPath(); ctx.moveTo(f.x1, f.y1); ctx.lineTo(f.x2, f.y2); ctx.stroke(); }
    ctx.restore();
  }
};window.addEventListener("DOMContentLoaded", () => {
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
  window.getJojoDifficulty = function(){ const m = getArrowShopData(), base = DIFF_CFG[m.difficulty] || DIFF_CFG.easy, bo = !!(m.activeContracts && m.activeContracts.bloodOath); return Object.assign({}, base, { hp: base.hp * (bo ? 1.4 : 1), dmg: base.dmg * (bo ? 1.15 : 1) }); };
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











