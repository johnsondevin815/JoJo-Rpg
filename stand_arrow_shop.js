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
  m.shop.relics = Object.assign({}, m.shop.relics); m.shop.equippedAuras = Object.assign({ aura: null, dash: null, finisher: null }, m.shop.equippedAuras || {}); if(m.shop.equippedAura){ const _leg = AURA_ITEMS.find(x => x.id === m.shop.equippedAura); if(_leg && !m.shop.equippedAuras[_leg.slot]) m.shop.equippedAuras[_leg.slot] = _leg.id; m.shop.equippedAura = null; }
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
  { id: "menacing", slot: "aura", name: "Menacing (ゴゴゴ) Aura", cost: 15, desc: "Floating purple/gold kanji around your fighter when [R] Ultimate is at 100%." },
  { id: "rumble_pressure", slot: "aura", name: "Rumble (ドドドド) Heavy Pressure", cost: 16, desc: "Deep crimson-and-black katakana shockwave glyphs pulsing around your feet in combat." },
  { id: "aja_prism", slot: "aura", name: "Red Stone of Aja Prism", cost: 18, desc: "Orbiting crimson crystals that refract rainbow laser glints around your character." },
  { id: "requiem_halo", slot: "aura", name: "Golden Requiem Halo", cost: 20, desc: "A rotating crown of golden Stand-Arrow light motes whenever you are above 75% HP." },
  { id: "mih_arcs", slot: "aura", name: "Made in Heaven Time-Acceleration Arcs", cost: 22, desc: "Twin celestial white-and-gold orbital clock rings spinning at high speed with starlight trails." },
  { id: "love_train", slot: "aura", name: "Love Train Dimensional Light Curtain", cost: 24, desc: "Shimmering vertical golden beams of divine fortune light framing your fighter with prism glints." },
  { id: "purple_haze", slot: "aura", name: "Purple Haze Toxic Vapor", cost: 20, desc: "Bubbling royal-violet and neon-magenta virus mist clouds with glowing capsule motes." },
  { id: "hamon_steps", slot: "dash", name: "Hamon Ripple Footsteps", cost: 12, desc: "Golden Hamon ripple rings under your boots while moving or dashing." },
  { id: "vamp_mist", slot: "dash", name: "Crimson Vampire Mist Trail", cost: 15, desc: "Dark crimson-gold afterimage rings whenever you dash." },
  { id: "morioh_sakura", slot: "dash", name: "Morioh Cherry Blossoms", cost: 14, desc: "Drifting pink sakura petals and golden sparkles swirling softly as you move." },
  { id: "ts_gears", slot: "dash", name: "Time-Stop Clockwork Gears", cost: 18, desc: "Spawns spinning golden clock gears, sweeping hands, and negative ripples on every dash." },
  { id: "starlight_clones", slot: "dash", name: "Starlight Afterimage Phantoms", cost: 18, desc: "Leaves translucent cyan-and-violet holographic phantoms trailing behind each dash." },
  { id: "chariot_sparks", slot: "dash", name: "Silver Chariot Rapier Sparks", cost: 15, desc: "Scatters sharp metallic silver-blue crescent glints along your dash path." },
  { id: "kq_embers", slot: "dash", name: "Killer Queen Ember Footsteps", cost: 16, desc: "Leaves drifting magenta-and-gold explosive micro-sparks under your boots as you run." },
  { id: "manga_halftone", slot: "finisher", name: "Manga Halftone Comic Burst", cost: 18, desc: "Heavy hits and K.O.s erupt with classic black-and-white comic ink dots and flash lines." },
  { id: "heavens_door", slot: "finisher", name: "Heaven's Door Page Scatter", cost: 18, desc: "Defeating enemies bursts fluttering white manga pages covered in tiny inked script." },
  { id: "tbc_slash", slot: "finisher", name: "To Be Continued... Gold Slash", cost: 22, desc: "Heavy hits slash golden speedlines and K.O.s trigger a dramatic golden arrow banner." },
  { id: "hand_scrape", slot: "finisher", name: "The Hand Space-Scrape Tear", cost: 18, desc: "Rips open an obsidian-and-cyan spatial void tear on heavy hits, tearing twice as wide on K.O.s." },
  { id: "kc_timeskip", slot: "finisher", name: "King Crimson Time-Skip Redaction", cost: 22, desc: "Heavy hits glitch with crimson Epitaph static; K.O.s shatter reality into flying red glass shards." },
  { id: "retired_stamp", slot: "finisher", name: "RETIRED!! Manga Stamp", cost: 20, desc: "K.O.-only spectacle: slams a slanted JoJo RETIRED!! manga stamp with speedlines onto defeated foes." }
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
    html += `<div><h2 style="margin:0;color:#facc15;font-family:'Anton',sans-serif;letter-spacing:1.5px;font-size:24px;"><img src="${window.getStandArrowIconUrl()}" style="width:18px;height:18px;image-rendering:pixelated;vertical-align:-3px;"> STAND ARROW ARMORY & META-SHOP</h2><div style="font-size:12px;color:#94a3b8;">Spend Stand Arrows earned from victories on permanent Bloodline Mastery, Relics, Auras & Contracts!</div></div>`;
    html += `<div style="display:flex;align-items:center;gap:12px;"><span style="background:#1e1b4b;border:2px solid #facc15;padding:6px 14px;border-radius:8px;font-weight:900;color:#facc15;font-size:15px;"><img src="${window.getStandArrowIconUrl()}" style="width:18px;height:18px;image-rendering:pixelated;vertical-align:-3px;"> ${m.arrows} ARROWS</span>${mkBtn("CLOSE ✕", "#dc2626", "#fff", "document.getElementById('jojo-arrow-shop-modal').style.display='none'")}</div></div>`;
    // Section 1: Starting Run Relics (Equip 1)
    html += `<h3 style="margin:8px 0;color:#38bdf8;font-size:14px;letter-spacing:1px;">1. STARTING RUN RELICS (EQUIP 1 PER RUN)</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-bottom:16px;">`;
    RELIC_ITEMS.forEach(it => {
      const owned = !!sh.relics[it.id], eq = sh.equippedRelic === it.id;
      const btn = owned ? (eq ? mkBtn("EQUIPPED ✓", "#16a34a", "#fff", `jojoArrowAct('unequipRelic','${it.id}')`) : mkBtn("EQUIP", "#2563eb", "#fff", `jojoArrowAct('equipRelic','${it.id}')`)) : mkBtn(`BUY (${it.cost} <img src="${window.getStandArrowIconUrl()}" style="width:18px;height:18px;image-rendering:pixelated;vertical-align:-3px;">)`, m.arrows >= it.cost ? "#facc15" : "#334155", m.arrows >= it.cost ? "#090d16" : "#94a3b8", `jojoArrowAct('buyRelic','${it.id}')`);
      html += `<div style="background:rgba(30,41,59,0.75);border:1.5px solid ${eq ? "#22c55e" : "rgba(148,163,184,0.28)"};border-radius:9px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;"><div><div style="font-weight:900;color:#fde047;font-size:13px;">${it.name}</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:4px;">${it.desc}</div></div><div>${btn}</div></div>`;
    });
    html += `</div>`;
    // Section 2: Permanent Bloodline Mastery
    html += `<h3 style="margin:8px 0;color:#facc15;font-size:14px;letter-spacing:1px;">2. PERMANENT BLOODLINE & STAND MASTERY (ALWAYS ACTIVE)</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-bottom:16px;">`;
    MASTERY_ITEMS.forEach(it => {
      const lv = sh.mastery[it.id] || 0, cost = it.cost + lv * 4, isOn = sh.masteryEnabled[it.id] !== false;
      const upBtn = lv >= it.max ? `<span style="padding:5px 9px;background:#1e293b;color:#facc15;font-weight:900;border-radius:6px;font-size:11px;">MAXED</span>` : mkBtn(`RANK UP (${cost} <img src="${window.getStandArrowIconUrl()}" style="width:18px;height:18px;image-rendering:pixelated;vertical-align:-3px;">)`, m.arrows >= cost ? "#facc15" : "#334155", m.arrows >= cost ? "#090d16" : "#94a3b8", `jojoArrowAct('buyMastery','${it.id}')`);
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
        : mkBtn(`UNLOCK (${it.cost} <img src="${window.getStandArrowIconUrl()}" style="width:18px;height:18px;image-rendering:pixelated;vertical-align:-3px;">)`, bCol, tCol, `jojoArrowAct('buyFighter','${it.id}')`);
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
      const btn = owned ? (eq ? mkBtn("SKIN ACTIVE ✔", "#db2777", "#fff", `jojoArrowAct('unequipSkin','${it.id}')`) : mkBtn("EQUIP SKIN", "#7e22ce", "#fff", `jojoArrowAct('equipSkin','${it.id}')`)) : mkBtn(`UNLOCK (${it.cost} <img src="${window.getStandArrowIconUrl()}" style="width:18px;height:18px;image-rendering:pixelated;vertical-align:-3px;">)`, m.arrows >= it.cost ? "#facc15" : "#334155", m.arrows >= it.cost ? "#090d16" : "#94a3b8", `jojoArrowAct('buySkin','${it.id}')`);
      html += `<div style="background:rgba(45,18,58,0.78);border:1.5px solid ${eq ? "#f472b6" : "rgba(244,114,182,0.30)"};border-radius:9px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;"><div><div style="font-weight:900;color:#fbcfe8;font-size:13px;">${it.name}</div><div style="font-size:11.5px;color:#e2e8f0;margin-top:4px;">${it.desc}</div></div><div>${btn}</div></div>`;
    });
    html += `</div>`;
    // Section 4: Cosmetic Auras & Visual Flexes
    const SLOT_META = { aura: { lbl: "FIGHTER AURA", col: "#c084fc" }, dash: { lbl: "MOVEMENT / DASH", col: "#38bdf8" }, finisher: { lbl: "HIT / K.O. FINISHER", col: "#facc15" } };
    html += `<h3 style="margin:8px 0;color:#c084fc;font-size:14px;letter-spacing:1px;">4. COSMETIC AURAS & VISUAL FLEXES <span style="font-size:11px;color:#94a3b8;">(EQUIP 1 PER ACTION SLOT — UP TO 3 ACTIVE)</span></h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin-bottom:16px;">`;
    AURA_ITEMS.forEach(it => {
      const owned = !!sh.auras[it.id], eq = sh.equippedAuras && sh.equippedAuras[it.slot] === it.id;
      const sm = SLOT_META[it.slot] || SLOT_META.aura;
      const btn = owned ? (eq ? mkBtn("ACTIVE ✔", "#9333ea", "#fff", `jojoArrowAct('unequipAura','${it.id}')`) : mkBtn("EQUIP SLOT", "#4f46e5", "#fff", `jojoArrowAct('equipAura','${it.id}')`)) : mkBtn(`UNLOCK (${it.cost} <img src="${window.getStandArrowIconUrl()}" style="width:18px;height:18px;image-rendering:pixelated;vertical-align:-3px;">)`, m.arrows >= it.cost ? "#facc15" : "#334155", m.arrows >= it.cost ? "#090d16" : "#94a3b8", `jojoArrowAct('buyAura','${it.id}')`);
      html += `<div style="background:rgba(30,41,59,0.75);border:1.5px solid ${eq ? "#c084fc" : "rgba(148,163,184,0.28)"};border-radius:9px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;"><div><div style="display:flex;justify-content:space-between;align-items:center;gap:4px;"><span style="font-weight:900;color:#e9d5ff;font-size:13px;">${it.name}</span><span style="font-size:9px;font-weight:900;color:${sm.col};border:1px solid ${sm.col};padding:1px 5px;">${sm.lbl}</span></div><div style="font-size:11.5px;color:#cbd5e1;margin-top:4px;">${it.desc}</div></div><div>${btn}</div></div>`;
    });
    html += `</div>`;
    // Section 4: Challenge Contracts
    html += `<h3 style="margin:8px 0;color:#f87171;font-size:14px;letter-spacing:1px;">5. CHALLENGE CONTRACTS (RISK-REWARD MULTIPLIERS)</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:10px;">`;
    CONTRACT_ITEMS.forEach(it => {
      const owned = !!sh.contracts[it.id], on = !!sh.activeContracts[it.id];
      const btn = owned ? (on ? mkBtn("CONTRACT ACTIVE: ON 🔥", "#dc2626", "#fff", `jojoArrowAct('toggleContract','${it.id}')`) : mkBtn("OFF (CLICK TO ENABLE)", "#334155", "#e2e8f0", `jojoArrowAct('toggleContract','${it.id}')`)) : mkBtn(`UNLOCK (${it.cost} <img src="${window.getStandArrowIconUrl()}" style="width:18px;height:18px;image-rendering:pixelated;vertical-align:-3px;">)`, m.arrows >= it.cost ? "#facc15" : "#334155", m.arrows >= it.cost ? "#090d16" : "#94a3b8", `jojoArrowAct('buyContract','${it.id}')`);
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
    else if(act === "buyAura"){ const it = AURA_ITEMS.find(x => x.id === id); if(!it || m.arrows < it.cost) return; m.arrows -= it.cost; sh.auras[id] = true; sh.equippedAuras[it.slot] = id; }
    else if(act === "equipAura"){ const it = AURA_ITEMS.find(x => x.id === id); if(it && sh.auras[id]) sh.equippedAuras[it.slot] = id; }
    else if(act === "unequipAura"){ const it = AURA_ITEMS.find(x => x.id === id); if(it && sh.equippedAuras[it.slot] === id) sh.equippedAuras[it.slot] = null; }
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
  if(typeof state === "undefined" || !state || !state.player || (state.mode !== "playing" && state.mode !== "boss_arena")) return;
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
    window._dashTick = window._dashTick || 0; const eqS = sh.equippedAuras || {};
    if(eqS.aura){
      auraTick += dt; const eqA = eqS.aura;
      if(eqA === "menacing" && (p.ult || 0) >= 100 && auraTick >= 0.34){ auraTick = 0; auraFx.push({ kind: "menacing", x: p.x + (Math.random()-0.5)*48, y: p.y - 16, life: 0.9, maxLife: 0.9 }); }
      else if(eqA === "rumble_pressure" && auraTick >= 0.30){ auraTick = 0; auraFx.push({ kind: "rumble", x: p.x + (Math.random()-0.5)*52, y: p.y - 8, ang: (Math.random()-0.5)*0.3, life: 0.82, maxLife: 0.82 }); }
      else if(eqA === "aja_prism" && auraTick >= 0.13){ auraTick = 0; const a0 = performance.now()*0.004; auraFx.push({ kind: "aja", x: p.x + Math.cos(a0)*28, y: p.y + Math.sin(a0)*24, a: a0, life: 0.45, maxLife: 0.45 }); }
      window.drawTopRequiemHalo = function(ctx, p){ try { const sh = getArrowShopData().shop || {}; if((sh.equippedAuras||{}).aura !== "requiem_halo") return; if(!p || (p.hp||0) < (p.maxHp||100)*0.75) return; const t0 = performance.now()*0.004; ctx.save(); ctx.translate(p.x, p.y); ctx.strokeStyle="#451a03"; ctx.lineWidth=4.4; ctx.beginPath(); ctx.arc(0,0,24,0,6.283); ctx.stroke(); ctx.strokeStyle="#f59e0b"; ctx.lineWidth=2.4; ctx.stroke(); ctx.strokeStyle="#fef08a"; ctx.lineWidth=1; ctx.stroke(); for(let k=0;k<4;k++){ const a=t0+k*1.5708; ctx.save(); ctx.translate(Math.cos(a)*24,Math.sin(a)*24); ctx.rotate(a); ctx.fillStyle="#f59e0b"; ctx.strokeStyle="#451a03"; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(0,-7.5); ctx.lineTo(6,0); ctx.lineTo(0,7.5); ctx.lineTo(-6,0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle="#fef08a"; ctx.fillRect(-2.5,-2.5,5,5); ctx.fillStyle="#f43f5e"; ctx.fillRect(-1.2,-1.2,2.4,2.4); ctx.restore(); } ctx.restore(); } catch(e){} };
      if(eqA === "mih_arcs" && auraTick >= 0.11){ auraTick = 0; auraFx.push({ kind: "mih_arc", x: p.x, y: p.y, ang: performance.now()*0.011, life: 0.34, maxLife: 0.34 }); }
      else if(eqA === "love_train" && auraTick >= 0.07){ auraTick = 0; for(let l0 = 0; l0 < 2; l0++){ auraFx.push({ kind: "love_curtain", ang: Math.random() * 6.283, r: 26 + Math.random() * 14, len: 12 + Math.random() * 14, core: Math.random() < 0.55, life: 0.48, maxLife: 0.48 }); } }
      else if(eqA === "purple_haze" && auraTick >= 0.055){ auraTick = 0; for(let m0 = 0; m0 < 3; m0++){ auraFx.push({ kind: "ph_vapor", ox: (Math.random()-0.5)*44, oy: 10 + (Math.random()-0.5)*18, vx: (Math.random()-0.5)*34, vy: -14 - Math.random()*18, r: 16 + Math.random()*12, cap: m0 === 0 && Math.random() < 0.65, life: 0.85, maxLife: 0.85 }); } }
    }
    if(eqS.dash){
      window._dashTick += dt; const eqD = eqS.dash, isDashing = (p.dashTimer || 0) > 0;
      if(isDashing && !p._dashCosBurst){
        p._dashCosBurst = true; const ang = p.angle || 0;
        if(eqD === "ts_gears"){ auraFx.push({ kind: "ts_ripple", x: p.x, y: p.y, r: 58, life: 0.55, maxLife: 0.55 }); for(let g = 0; g < 3; g++) auraFx.push({ kind: "ts_gear", x: p.x + Math.cos(ang)*g*26, y: p.y + Math.sin(ang)*g*26, r: 16 - g*2, rot: g*1.1, dir: g%2?1:-1, life: 0.65, maxLife: 0.65 }); }
        else if(eqD === "starlight_clones"){ for(let c0 = 0; c0 < 3; c0++) auraFx.push({ kind: "star_clone", x: p.x + Math.cos(ang)*c0*24, y: p.y + Math.sin(ang)*c0*24, ang: ang, cid: (typeof selectedChar !== "undefined" && selectedChar.id) || "jotaro", hue: c0, life: 0.48 + c0*0.06, maxLife: 0.48 + c0*0.06 }); }
        else if(eqD === "chariot_sparks"){ for(let s0 = 0; s0 < 5; s0++) auraFx.push({ kind: "rapier_spark", x: p.x + Math.cos(ang)*s0*18 + (Math.random()-0.5)*16, y: p.y + Math.sin(ang)*s0*18 + (Math.random()-0.5)*16, ang: ang + (Math.random()-0.5)*0.5, life: 0.42, maxLife: 0.42 }); }
        else if(eqD === "vamp_mist"){ for(let m0 = 0; m0 < 5; m0++) auraFx.push({ kind: "vamp_step", x: p.x + Math.cos(ang)*m0*18 + (Math.random()-0.5)*14, y: p.y + Math.sin(ang)*m0*18 + (Math.random()-0.5)*14, r: 22 - m0*2, life: 0.52, maxLife: 0.52 }); }
        else if(eqD === "hamon_steps") auraFx.push({ kind: "hamon_step", x: p.x, y: p.y + 10, r: 34, life: 0.55, maxLife: 0.55 });
        else if(eqD === "morioh_sakura"){ for(let k0 = 0; k0 < 6; k0++) auraFx.push({ kind: "sakura", x: p.x + (Math.random()-0.5)*36, y: p.y - 16 + (Math.random()-0.5)*20, vx: 22 + Math.random()*24, vy: 18 + Math.random()*18, rot: Math.random()*6.28, life: 1.1, maxLife: 1.1 }); }
        else if(eqD === "kq_embers"){ for(let e0 = 0; e0 < 7; e0++) auraFx.push({ kind: "kq_ember", x: p.x + (Math.random()-0.5)*24, y: p.y + 8, vx: (Math.random()-0.5)*55, vy: -25 - Math.random()*35, life: 0.62, maxLife: 0.62 }); }
      } else if(!isDashing){ p._dashCosBurst = false; }
      if(eqD === "hamon_steps" && window._dashTick >= 0.22){ window._dashTick = 0; auraFx.push({ kind: "hamon_step", x: p.x, y: p.y + 10, r: 22, life: 0.48, maxLife: 0.48 }); }
      else if(eqD === "morioh_sakura" && window._dashTick >= 0.16){ window._dashTick = 0; auraFx.push({ kind: "sakura", x: p.x + (Math.random()-0.5)*44, y: p.y - 24, vx: 18 + Math.random()*16, vy: 22 + Math.random()*14, rot: Math.random()*6.28, life: 1.05, maxLife: 1.05 }); }
      else if(eqD === "kq_embers" && window._dashTick >= 0.12){ window._dashTick = 0; auraFx.push({ kind: "kq_ember", x: p.x + (Math.random()-0.5)*18, y: p.y + 12, vx: (Math.random()-0.5)*32, vy: -20 - Math.random()*24, life: 0.55, maxLife: 0.55 }); }
      else if(isDashing && window._dashTick >= 0.04){ window._dashTick = 0; if(eqD === "ts_gears") auraFx.push({ kind: "ts_gear", x: p.x, y: p.y, r: 15, rot: Math.random()*6.28, dir: 1, life: 0.58, maxLife: 0.58 }); else if(eqD === "starlight_clones") auraFx.push({ kind: "star_clone", x: p.x, y: p.y, ang: p.angle || 0, cid: (typeof selectedChar !== "undefined" && selectedChar.id) || "jotaro", hue: 1, life: 0.44, maxLife: 0.44 }); else if(eqD === "chariot_sparks") auraFx.push({ kind: "rapier_spark", x: p.x, y: p.y, ang: p.angle || 0, life: 0.38, maxLife: 0.38 }); else if(eqD === "vamp_mist") auraFx.push({ kind: "vamp_step", x: p.x, y: p.y, r: 22, life: 0.44, maxLife: 0.44 }); }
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
      else if(f.kind === "rumble"){ ctx.translate(f.x, f.y - t * 18); ctx.rotate(f.ang || 0); ctx.strokeStyle = "#090d16"; ctx.lineWidth = 3; ctx.font = "900 17px sans-serif"; ctx.strokeText("ド", 0, 0); ctx.fillStyle = "#ef4444"; ctx.fillText("ド", 0, 0); ctx.strokeStyle = "rgba(239,68,68,0.5)"; ctx.beginPath(); ctx.ellipse(6, 16, 18 + t * 22, 7 + t * 8, 0, 0, 6.283); ctx.stroke(); }
      else if(f.kind === "aja"){ const cols = new Array("#ef4444","#38bdf8","#facc15","#a855f7"); ctx.strokeStyle = cols[Math.floor(t * 8) % 4]; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(f.x + Math.cos(f.a)*18, f.y + Math.sin(f.a)*18); ctx.stroke(); ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.moveTo(f.x, f.y - 6); ctx.lineTo(f.x + 5, f.y); ctx.lineTo(f.x, f.y + 6); ctx.lineTo(f.x - 5, f.y); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#fecdd3"; ctx.fillRect(f.x - 1, f.y - 2, 2, 2); }
      else if(f.kind === "sakura"){ f.x += f.vx * 0.016; f.y += f.vy * 0.016; f.rot += 0.08; ctx.translate(f.x, f.y); ctx.rotate(f.rot); ctx.fillStyle = "#f9a8d4"; ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.6, 0, 0, 6.283); ctx.fill(); ctx.fillStyle = "#fef08a"; ctx.fillRect(-1, -1, 2, 2); }
      else if(f.kind === "mih_arc"){ ctx.translate(f.x, f.y); ctx.rotate(f.ang); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 27, -0.8, 0.9); ctx.stroke(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, 0, 21, 2.1, 3.8); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(f.ang*1.5)*24, Math.sin(f.ang*1.5)*24); ctx.stroke(); ctx.fillStyle = "#fef08a"; ctx.fillRect(25, -2, 4, 4); }
      else if(f.kind === "love_curtain"){ const cx0 = p ? p.x : 0, cy0 = p ? p.y : 0, rad = (f.r || 30) + t * 6; if(!Number.isFinite(cx0 + cy0 + rad)) return; ctx.save(); ctx.translate(cx0, cy0); ctx.globalCompositeOperation = "lighter"; const halo = ctx.createRadialGradient(0, 0, 14, 0, 0, 42); halo.addColorStop(0, "rgba(250,204,21,0)"); halo.addColorStop(0.65, "rgba(245,158,11,0.14)"); halo.addColorStop(0.88, "rgba(254,240,138,0.28)"); halo.addColorStop(1, "rgba(250,204,21,0)"); ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(0, 0, 42, 0, 6.283); ctx.fill(); ctx.strokeStyle = f.core ? "rgba(255,255,255,0.88)" : "rgba(250,204,21,0.68)"; ctx.lineWidth = f.core ? 2.4 : 3.6; ctx.beginPath(); ctx.arc(0, 0, rad, (f.ang || 0) - 0.35, (f.ang || 0) + 0.35); ctx.stroke(); const rx0 = Math.cos(f.ang || 0) * (rad - 4), ry0 = Math.sin(f.ang || 0) * (rad - 4), rx1 = Math.cos(f.ang || 0) * (rad + (f.len || 14)), ry1 = Math.sin(f.ang || 0) * (rad + (f.len || 14)); ctx.strokeStyle = f.core ? "#ffffff" : "#fde047"; ctx.lineWidth = f.core ? 1.8 : 2.6; ctx.beginPath(); ctx.moveTo(rx0, ry0); ctx.lineTo(rx1, ry1); ctx.stroke(); ctx.fillStyle = "#fef9c3"; ctx.fillRect(rx1 - 1.5, ry1 - 1.5, 3, 3); ctx.restore(); }
      else if(f.kind === "ph_vapor"){ f.ox += f.vx * 0.016; f.oy += f.vy * 0.016; const px0 = (p ? p.x : 0) + f.ox, py0 = (p ? p.y : 0) + f.oy, rad = f.r * (0.8 + t * 0.75); const mg = ctx.createRadialGradient(px0, py0, 1, px0, py0, rad); mg.addColorStop(0, "rgba(217,70,239,0.62)"); mg.addColorStop(0.5, "rgba(126,34,206,0.42)"); mg.addColorStop(1, "rgba(59,7,100,0)"); ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(px0, py0, rad, 0, 6.283); ctx.fill(); if(f.cap){ ctx.fillStyle = "#fae8ff"; ctx.beginPath(); ctx.arc(px0 + 3, py0 - 3, 2.6 * (1 - t * 0.4), 0, 6.283); ctx.fill(); ctx.strokeStyle = "#f0abfc"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(px0 - 3, py0 + 2, 4.5 * (0.5 + t), 0, 6.283); ctx.stroke(); } }
      else if(f.kind === "req_halo"){ const cx0 = p ? p.x : 0, cy0 = p ? p.y : 0, hx = cx0 + (f.ox || 0), hy = cy0 + (f.oy || 0); ctx.save(); ctx.strokeStyle = "#78350f"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx0, cy0, 24, (f.ang || 0) - 0.5, (f.ang || 0) + 0.5); ctx.stroke(); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.2; ctx.stroke(); ctx.translate(hx, hy); ctx.rotate(f.ang || 0); ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -7.5); ctx.lineTo(6, 0); ctx.lineTo(0, 7.5); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fef08a"; ctx.fillRect(-2.5, -2.5, 5, 5); ctx.fillStyle = "#f43f5e"; ctx.fillRect(-1.2, -1.2, 2.4, 2.4); ctx.restore(); }
      else if(f.kind === "ts_ripple"){ ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (0.3 + t * 1.1), 0, 6.283); ctx.stroke(); ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (0.15 + t * 0.75), 0, 6.283); ctx.stroke(); }
      else if(f.kind === "ts_gear"){ ctx.translate(f.x, f.y); ctx.rotate(f.rot + t * 5 * (f.dir || 1)); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, f.r, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, f.r * 0.45, 0, 6.283); ctx.stroke(); for(let g = 0; g < 8; g++){ const ga = g * 0.7854; ctx.fillStyle = "#fef08a"; ctx.fillRect(Math.cos(ga)*(f.r+1) - 2, Math.sin(ga)*(f.r+1) - 2, 4, 4); } ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -f.r * 0.78); ctx.moveTo(0, 0); ctx.lineTo(f.r * 0.55, 0); ctx.stroke(); }
      else if(f.kind === "star_clone"){ const key = (f.cid||"jotaro")+"_"+Math.round((f.ang||0)*6); window._scCache = window._scCache || {}; if(!window._scCache[key]){ const oc = document.createElement("canvas"); oc.width = 76; oc.height = 76; const ox = oc.getContext("2d"); if(typeof drawChibiFighter==="function") try{ drawChibiFighter(ox,f.cid||"jotaro",38,38,f.ang||0,0,false,0,false); }catch(e){} ox.globalCompositeOperation="source-atop"; ox.fillStyle="rgba(56,189,248,0.55)"; ox.fillRect(0,0,76,76); window._scCache[key]=oc; } ctx.save(); ctx.globalAlpha *= 0.65; ctx.drawImage(window._scCache[key], f.x - 38, f.y - 38); ctx.strokeStyle = f.hue%2===0 ? "#38bdf8" : "#c084fc"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(f.x, f.y, 18, 0, 6.283); ctx.stroke(); ctx.restore(); }
      else if(f.kind === "rapier_spark"){ ctx.translate(f.x, f.y); ctx.rotate(f.ang); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(24 + t * 22, 0); ctx.stroke(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(8, 0, 16 + t * 14, -0.75, 0.75); ctx.stroke(); const gx = 24 + t * 22; ctx.fillStyle = "#e0f2fe"; ctx.fillRect(gx - 5, -1, 10, 2); ctx.fillRect(gx - 1, -5, 2, 10); }
      else if(f.kind === "kq_ember"){ f.x += f.vx * 0.016; f.y += f.vy * 0.016; ctx.fillStyle = "rgba(30,27,75,0.45)"; ctx.beginPath(); ctx.arc(f.x - 2, f.y + 3, 5 * (1 - t * 0.5), 0, 6.283); ctx.fill(); ctx.fillStyle = t < 0.45 ? "#f472b6" : "#facc15"; ctx.beginPath(); ctx.arc(f.x, f.y, 4 * (1 - t * 0.4), 0, 6.283); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.fillRect(f.x - 1, f.y - 1, 2, 2); }
      else if(f.kind === "manga_burst"){ ctx.translate(f.x, f.y); const big = f.killed, rad = (big ? 34 : 20) + t * (big ? 68 : 34); if(big){ ctx.strokeStyle = "rgba(9,13,22,0.75)"; ctx.lineWidth = 2.5; for(let r0 = 0; r0 < 20; r0++){ const ra = r0 * 0.31416; ctx.beginPath(); ctx.moveTo(Math.cos(ra)*rad*0.7, Math.sin(ra)*rad*0.7); ctx.lineTo(Math.cos(ra)*(rad+42), Math.sin(ra)*(rad+42)); ctx.stroke(); } } ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 3.5; ctx.beginPath(); const pts = big ? 20 : 14; for(let k = 0; k < pts; k++){ const r1 = k % 2 === 0 ? rad : rad * 0.54, a0 = (k / pts) * 6.283; if(k === 0) ctx.moveTo(Math.cos(a0)*r1, Math.sin(a0)*r1); else ctx.lineTo(Math.cos(a0)*r1, Math.sin(a0)*r1); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#090d16"; for(let dx = -rad*0.48; dx <= rad*0.48; dx += 7){ for(let dy = -rad*0.48; dy <= rad*0.48; dy += 7){ if(dx*dx + dy*dy < rad*rad*0.23) ctx.fillRect(dx - 1.5, dy - 1.5, 3, 3); } } ctx.rotate(-0.14); ctx.font = big ? "900 18px sans-serif" : "900 13px sans-serif"; ctx.textAlign = "center"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 4; const ono = big ? "ドガァァン!!" : "DON!!"; ctx.strokeText(ono, 0, 5); ctx.fillStyle = big ? "#facc15" : "#ffffff"; ctx.fillText(ono, 0, 5); }
      else if(f.kind === "manga_page"){ f.x += f.vx * 0.016; f.y += f.vy * 0.016 + Math.sin(t * 11) * 0.8; f.rot += 0.07; ctx.translate(f.x, f.y); ctx.rotate(f.rot); const w0 = 13, h0 = 17; ctx.fillStyle = "rgba(15,23,42,0.35)"; ctx.fillRect(-w0 + 3, -h0 + 3, w0 * 2, h0 * 2); ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.fillRect(-w0, -h0, w0 * 2, h0 * 2); ctx.strokeRect(-w0, -h0, w0 * 2, h0 * 2); ctx.strokeStyle = "#475569"; ctx.lineWidth = 1; ctx.strokeRect(-w0 + 3, -h0 + 3, w0 * 2 - 6, 11); ctx.strokeRect(-w0 + 3, -h0 + 17, w0 - 4, 13); ctx.strokeRect(1, -h0 + 17, w0 - 4, 13); ctx.fillStyle = "#090d16"; ctx.fillRect(-w0 + 5, -h0 + 6, 12, 1.5); ctx.fillRect(-w0 + 5, -h0 + 10, 9, 1.5); ctx.fillRect(3, -h0 + 20, 2, 8); ctx.fillRect(7, -h0 + 20, 2, 7); ctx.fillStyle = "#facc15"; ctx.fillRect(-w0 - 2, -h0 - 2, 3, 3); }
      else if(f.kind === "tbc_slash_hit"){ ctx.save(); ctx.translate(f.x, f.y); ctx.globalCompositeOperation = "lighter"; for(let s0 = 0; s0 < 6; s0++){ const sa = -0.52 + (s0 - 2.5) * 0.14, sl = 34 + t * 44; ctx.strokeStyle = s0 % 2 === 0 ? "#fef08a" : "#f59e0b"; ctx.lineWidth = s0 % 2 === 0 ? 2.4 : 1.5; ctx.beginPath(); ctx.moveTo(-Math.cos(sa)*sl, -Math.sin(sa)*sl + (s0 - 2.5)*5); ctx.lineTo(Math.cos(sa)*sl, Math.sin(sa)*sl + (s0 - 2.5)*5); ctx.stroke(); } ctx.rotate(-0.52); const len = 58 + t * 42; ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.moveTo(-len, 0); ctx.lineTo(0, -7 * (1 - t)); ctx.lineTo(len, 0); ctx.lineTo(0, 7 * (1 - t)); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.fillRect(-len * 0.8, -1.8, len * 1.6, 3.6); ctx.restore(); }
      else if(f.kind === "tbc_finisher"){ if(t < 0.35){ ctx.save(); ctx.fillStyle = "rgba(180,83,9," + (0.22 * (1 - t / 0.35)).toFixed(2) + ")"; ctx.fillRect(0, 0, 2400, 1600); ctx.restore(); } ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(-0.52); ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.moveTo(-95, 0); ctx.lineTo(0, -8 * (1 - t)); ctx.lineTo(95, 0); ctx.lineTo(0, 8 * (1 - t)); ctx.closePath(); ctx.fill(); ctx.restore(); const sx = f.x + Math.min(0, (t - 0.18) * 140); ctx.translate(sx, f.y - 26 - t * 12); ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.moveTo(-88, -15); ctx.lineTo(66, -15); ctx.lineTo(86, 2); ctx.lineTo(66, 19); ctx.lineTo(-88, 19); ctx.lineTo(-74, 2); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-90, -17); ctx.lineTo(64, -17); ctx.lineTo(84, 0); ctx.lineTo(64, 17); ctx.lineTo(-90, 17); ctx.lineTo(-76, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fef08a"; ctx.font = "900 11px Georgia, serif"; ctx.textAlign = "center"; ctx.fillText("To Be Continued", -6, 4); }
      else if(f.kind === "hand_tear"){ const big = f.killed, r0 = big ? 54 : 34, a0 = -1.25, a1 = -1.25 + 2.5 * Math.min(1, t*1.5), tail = a0 + Math.max(0, (t - 0.25) * 2.6); ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.ang || 0); ctx.lineCap = "round"; ctx.strokeStyle = "#020617"; ctx.lineWidth = big ? 18 : 11; ctx.beginPath(); ctx.arc(-r0*0.45, 0, r0, tail, a1); ctx.stroke(); ctx.strokeStyle = "#0284c7"; ctx.lineWidth = big ? 14 : 8.5; ctx.stroke(); ctx.strokeStyle = "#2dd4bf"; ctx.lineWidth = big ? 7.5 : 4.5; ctx.stroke(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = big ? 3 : 1.8; ctx.stroke(); const tx = -r0*0.45 + Math.cos(a1)*r0, ty = Math.sin(a1)*r0; ctx.fillStyle = "#e0f2fe"; ctx.beginPath(); ctx.arc(tx, ty, big?6:4, 0, 6.283); ctx.fill(); ctx.rotate(-(f.ang || 0)); ctx.font = big ? "900 15px sans-serif" : "900 11px sans-serif"; ctx.strokeStyle = "#082f49"; ctx.lineWidth = 3.5; ctx.strokeText("ガオン!!", 12, -r0*0.45); ctx.fillStyle = "#67e8f9"; ctx.fillText("ガオン!!", 12, -r0*0.45); ctx.restore(); } else if(f.kind === "kc_glitch"){ ctx.save(); ctx.translate(f.x, f.y); ctx.globalCompositeOperation = "lighter"; const cols = new Array("rgba(220,38,38,0.85)","rgba(236,72,153,0.85)","rgba(147,51,234,0.80)"); for(let g=0;g<12;g++){ const gy = -28 + g*5, dir = g%2?1:-1, sx = dir*(18 + t*95), w0 = 85 + (g%3)*35; ctx.fillStyle = cols[g%3]; ctx.fillRect(sx - w0*0.5, gy, w0, 3.2); } ctx.restore(); } else if(f.kind === "kc_crack"){ ctx.save(); ctx.translate(f.x, f.y); ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.5; for(let c=0;c<8;c++){ const ca=c*0.7854, cl = 22 + t*38; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(Math.cos(ca+0.15)*cl*0.5, Math.sin(ca+0.15)*cl*0.5); ctx.lineTo(Math.cos(ca)*cl, Math.sin(ca)*cl); ctx.stroke(); } ctx.restore(); } else if(f.kind === "kc_shard"){ f.vx *= 0.96; f.vy *= 0.96; f.x += f.vx*0.016; f.y += f.vy*0.016; f.rot += f.vr*0.016; ctx.save(); ctx.strokeStyle = "rgba(236,72,153,0.45)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(f.x - f.vx*0.08, f.y - f.vy*0.08); ctx.stroke(); ctx.translate(f.x, f.y); ctx.rotate(f.rot); ctx.fillStyle = "#18040c"; ctx.beginPath(); ctx.moveTo(0, -f.sz); ctx.lineTo(f.sz*0.7, f.sz*0.35); ctx.lineTo(-f.sz*0.55, f.sz*0.85); ctx.closePath(); ctx.fill(); ctx.fillStyle = "rgba(220,38,38,0.88)"; ctx.beginPath(); ctx.moveTo(0, -f.sz); ctx.lineTo(f.sz*0.7, f.sz*0.35); ctx.lineTo(0, f.sz*0.15); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, -f.sz); ctx.lineTo(f.sz*0.7, f.sz*0.35); ctx.lineTo(-f.sz*0.55, f.sz*0.85); ctx.closePath(); ctx.stroke(); ctx.restore(); } else if(f.kind === "retired_stamp"){ const sc0 = t < 0.15 ? (1.6 - t*4) : 1.0; ctx.save(); ctx.translate(f.x, f.y - t*14); if(t < 0.35){ ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 2; for(let k=0;k<12;k++){ const a=k*0.5236; ctx.beginPath(); ctx.moveTo(Math.cos(a)*28,Math.sin(a)*16); ctx.lineTo(Math.cos(a)*68,Math.sin(a)*42); ctx.stroke(); } } ctx.scale(sc0, sc0); ctx.rotate(-0.14); ctx.fillStyle = "#090d16"; ctx.fillRect(-58,-18,120,38); ctx.fillStyle = "#1e1b4b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5; ctx.fillRect(-60,-20,120,38); ctx.strokeRect(-60,-20,120,38); ctx.fillStyle = "#fef08a"; ctx.font = "900 15px sans-serif"; ctx.textAlign = "center"; ctx.fillText("RETIRED!!", 0, 1); ctx.fillStyle = "#f43f5e"; ctx.font = "900 9px sans-serif"; ctx.fillText("再起不能", 0, 13); ctx.restore(); } 
      ctx.restore();
    }
  };window.addEventListener("DOMContentLoaded", () => { setInterval(() => { const badge = document.getElementById("jojo-meta-badge"); if(badge && !badge.dataset.shopBound){ badge.dataset.shopBound = "1"; badge.style.cursor = "pointer"; badge.title = "Click to open Stand Arrow Armory & Meta-Shop!"; badge.onclick = null; } if(badge && badge.style.display !== "none" && !badge.textContent.includes("SHOP")){ badge.textContent += "  [OPEN SHOP]"; } }, 350); });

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
window.triggerCosmeticFinisher = function(en, rawDmg, isCrit, wasAlive){
    try {
      const eq = ((getArrowShopData().shop || {}).equippedAuras || {}).finisher;
      if(!en || !wasAlive || !eq) return;
      const killed = en.hp <= 0, heavy = !!isCrit || (rawDmg || 0) >= 36;
      if(eq === "manga_halftone" && (killed || heavy)) auraFx.push({ kind: "manga_burst", x: en.x, y: en.y, killed: killed, life: killed ? 0.78 : 0.42, maxLife: killed ? 0.78 : 0.42 });
      else if(eq === "heavens_door" && (killed || heavy)){ const cnt = killed ? 12 : 4; for(let p0 = 0; p0 < cnt; p0++) auraFx.push({ kind: "manga_page", x: en.x + (Math.random()-0.5)*22, y: en.y + (Math.random()-0.5)*22, vx: (Math.random()-0.5)*165, vy: -55 - Math.random()*85, rot: Math.random()*6.28, life: 1.2, maxLife: 1.2 }); if(killed && typeof addFloater === "function") addFloater(en.x, en.y - 34, "HEAVEN'S DOOR — WRITTEN IN!", "#facc15"); }
      else if(eq === "tbc_slash" && (killed || heavy)){ if(killed) auraFx.push({ kind: "tbc_finisher", x: en.x, y: en.y - 12, life: 1.5, maxLife: 1.5 }); else auraFx.push({ kind: "tbc_slash_hit", x: en.x, y: en.y, life: 0.36, maxLife: 0.36 }); }
      else if(eq === "hand_scrape" && (killed || heavy)){ const pa = (typeof state!=="undefined"&&state.player)?(state.player.angle||0):0; auraFx.push({ kind: "hand_tear", x: en.x, y: en.y, ang: pa, killed: killed, life: killed ? 0.62 : 0.42, maxLife: killed ? 0.62 : 0.42 }); }
      else if(eq === "kc_timeskip" && (killed || heavy)){ if(killed){ auraFx.push({ kind: "kc_crack", x: en.x, y: en.y, life: 0.75, maxLife: 0.75 }); for(let s0=0;s0<16;s0++){ const sa = (s0/16)*6.283 + (Math.random()-0.5)*0.35, sp = 95 + Math.random()*165; auraFx.push({ kind: "kc_shard", x: en.x, y: en.y, vx: Math.cos(sa)*sp, vy: Math.sin(sa)*sp, rot: Math.random()*6.28, vr: (Math.random()-0.5)*14, sz: 10+Math.random()*11, life: 1.25, maxLife: 1.25 }); } } else auraFx.push({ kind: "kc_glitch", x: en.x, y: en.y, life: 0.44, maxLife: 0.44 }); } else if(eq === "retired_stamp" && killed){ auraFx.push({ kind: "retired_stamp", x: en.x, y: en.y - 12, life: 1.55, maxLife: 1.55 }); }
    } catch(e){}
  };

// === UNIFIED TWO-ROW PIXELATED STAND ARROWS + STONE MASK SHOP BANNER ===
        let _standArrowUrl = null;
  window.getStandArrowIconUrl = function(){
    if(_standArrowUrl) return _standArrowUrl;
    const cv = document.createElement("canvas"); cv.width = 32; cv.height = 32;
    const c = cv.getContext("2d"); c.imageSmoothingEnabled = false;
    const p = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    const dk = "#090d16", sv1 = "#f8fafc", sv2 = "#94a3b8", gd1 = "#fef08a", gd2 = "#facc15", gd3 = "#ca8a04", br = "#713f12";
    // 1. Dark 1px Silhouette Outline (Tip -> Wide Curved Blade -> Twin Barbs -> Collar -> Shaft)
    p(15, 0, 2, 2, dk); p(13, 2, 6, 2, dk); p(11, 4, 10, 2, dk); p(9, 6, 14, 2, dk); p(7, 8, 18, 3, dk); p(5, 11, 22, 6, dk);
    p(6, 17, 4, 3, dk); p(22, 17, 4, 3, dk); p(13, 17, 6, 5, dk); p(14, 22, 4, 9, dk);
    // 2. Razor-Sharp Silver Beveled Outer Cutting Edges & Barb Tips (`image_ZF0A5O.png`)
    p(15, 1, 2, 2, sv1); p(13, 3, 2, 2, sv1); p(17, 3, 2, 2, sv2); p(11, 5, 2, 2, sv1); p(19, 5, 2, 2, sv2);
    p(9, 7, 2, 2, sv1); p(21, 7, 2, 2, sv2); p(7, 9, 2, 3, sv1); p(23, 9, 2, 3, sv2);
    p(6, 12, 2, 5, sv1); p(24, 12, 2, 5, sv2); p(7, 17, 2, 2, sv1); p(23, 17, 2, 2, sv2);
    // 3. 24k Gold Inner Blade Body + Engraved Filigree Swirls + Twin Inner Barbs
    p(15, 3, 2, 14, gd1); p(13, 5, 2, 11, gd1); p(17, 5, 2, 11, gd2); p(11, 7, 2, 8, gd2); p(19, 7, 2, 8, gd3);
    p(9, 9, 2, 7, gd2); p(21, 9, 2, 7, gd3); p(8, 12, 1, 4, gd2); p(23, 12, 1, 4, gd3);
    p(10, 14, 2, 2, gd3); p(20, 14, 2, 2, gd3);
    p(10, 10, 2, 1, br); p(11, 11, 1, 2, br); p(20, 10, 2, 1, br); p(20, 11, 1, 2, br);
    // 4. Iconic Central Clover/Heart Cutout Hole
    p(15, 7, 2, 2, dk); p(14, 8, 4, 2, dk); p(15, 10, 2, 1, dk);
    // 5. Ornate Double-Ring Golden Collar & Bronze-Gold Highlighted Shaft
    p(14, 17, 4, 1, gd1); p(13, 18, 6, 1, gd2); p(14, 19, 4, 1, br); p(13, 20, 6, 1, gd1); p(14, 21, 4, 1, gd3);
    p(15, 22, 1, 8, gd2); p(16, 22, 1, 8, br); p(15, 24, 1, 3, gd1);
    return (_standArrowUrl = cv.toDataURL("image/png"));
  };
  function drawPart1StoneMaskCanvas(cv){
    cv.width = 14; cv.height = 22;
    const c = cv.getContext("2d"); c.imageSmoothingEnabled = false;
    const p = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x - 11, y - 7, w, h); };
    const sc = "#94a3b8", hi = "#f8fafc", dk = "#05070e"; p(13, 7, 10, 2, dk); p(11, 9, 14, 17, dk); p(12, 26, 12, 2, dk); p(14, 28, 8, 1, dk);
    p(14, 8, 8, 2, sc); p(12, 10, 12, 15, sc); p(13, 25, 10, 2, sc); p(15, 27, 6, 1, sc);
    p(17, 8, 2, 14, hi); p(13, 15, 3, 2, dk); p(20, 15, 3, 2, dk);
    p(14, 15, 1, 1, "#ef4444"); p(21, 15, 1, 1, "#ef4444");
    p(15, 23, 6, 2, dk); p(15, 23, 1, 4, hi); p(20, 23, 1, 4, hi);
    p(13, 10, 3, 1, dk); p(13, 10, 1, 3, dk); p(13, 12, 2, 1, dk);
    p(12, 18, 2, 1, dk); p(21, 19, 2, 1, dk);
  }
  window.syncUnifiedShopBadge = function syncUnifiedShopBadge(){
    const badge = document.getElementById("jojo-meta-badge");
    const stray = document.getElementById("jojo-shop-banner");
    if(stray && stray.parentElement !== badge) stray.remove();
    if(!badge || badge.style.display === "none") return;
    const mData = typeof getArrowShopData === "function" ? getArrowShopData() : { arrows:0, wins:0 };
    const aUrl = window.getStandArrowIconUrl(); const cleanHtml = `<img src="${aUrl}" style="width:20px;height:20px;image-rendering:pixelated;vertical-align:-4px;margin-right:6px;">STAND ARROWS: ${mData.arrows || 0}  •  WINS: ${mData.wins || 0}`;
    badge.style.padding = "0"; badge.style.minWidth = "340px"; badge.style.display = "flex"; badge.style.flexDirection = "column"; badge.style.alignItems = "stretch"; badge.style.cursor = "default"; badge.onclick = null;
    let topRow = document.getElementById("jojo-meta-top"), botRow = document.getElementById("jojo-shop-banner");
    if(!topRow || !botRow || topRow.parentElement !== badge){
      badge.innerHTML = "";
      topRow = document.createElement("div"); topRow.id = "jojo-meta-top";
      topRow.style.cssText = "padding:13px 28px;font-size:12px;text-align:center;white-space:nowrap;";
      botRow = document.createElement("div"); botRow.id = "jojo-shop-banner";
      botRow.style.cssText = "display:flex;align-items:center;justify-content:center;gap:16px;padding:13px 28px;border-top:2px solid rgba(250,204,21,0.55);background:rgba(250,204,21,0.08);cursor:pointer;user-select:none;transition:background 0.15s;";
      botRow.onmouseenter = () => { botRow.style.background = "rgba(250,204,21,0.20)"; };
      botRow.onmouseleave = () => { botRow.style.background = "rgba(250,204,21,0.08)"; };
      botRow.onclick = (e) => { e.stopPropagation(); if(typeof window.openStandArrowShop === "function") window.openStandArrowShop(); };
      const cv = document.createElement("canvas"); cv.style.cssText = "width:28px;height:44px;image-rendering:pixelated;flex-shrink:0;"; drawPart1StoneMaskCanvas(cv);
      const lbl = document.createElement("span"); lbl.textContent = "SHOP";
      lbl.style.cssText = "font-family:'Press Start 2P','Anton',monospace;font-size:19px;letter-spacing:4px;color:#fde047;text-shadow:2px 2px 0 #090d16;";
      botRow.appendChild(cv); botRow.appendChild(lbl);
      badge.appendChild(topRow); badge.appendChild(botRow);
    }
    if(topRow.dataset.lastHtml !== cleanHtml){ topRow.dataset.lastHtml = cleanHtml; topRow.innerHTML = cleanHtml; }
  }
  setInterval(syncUnifiedShopBadge, 150);

// === 32x32 PIXEL-ART SPRITE BAKERY FOR EQUIPPED SHOP ITEMS ===
  const _shopSpriteMemo = {};
  window.getShopItemSpriteUrl = function(id){
    if(!id) return null;
    if(_shopSpriteMemo[id]) return _shopSpriteMemo[id];
    const cv = document.createElement("canvas"); cv.width = 32; cv.height = 32;
    const c = cv.getContext("2d"); c.imageSmoothingEnabled = false;
    const p = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    const dk = "#090d16";
    if(id === "aja_shard"){
      // `image_n6cnfv.png`: Silver Crest + Ring, Red Top Orbs, Blue Side Wings, Teal Lower Orbs & Crimson-Amber Shield Jewel!
      p(14, 1, 4, 1, "#cbd5e1"); p(13, 2, 1, 3, "#cbd5e1"); p(18, 2, 1, 3, "#cbd5e1"); p(14, 5, 4, 2, "#e2e8f0");
      p(5, 6, 5, 5, dk); p(22, 6, 5, 5, dk); p(6, 7, 3, 3, "#dc2626"); p(23, 7, 3, 3, "#dc2626"); p(6, 7, 1, 1, "#fca5a5"); p(23, 7, 1, 1, "#fca5a5");
      p(1, 12, 7, 4, dk); p(24, 12, 7, 4, dk); p(2, 13, 5, 2, "#2563eb"); p(25, 13, 5, 2, "#2563eb"); p(3, 13, 2, 1, "#60a5fa"); p(26, 13, 2, 1, "#60a5fa");
      p(5, 16, 4, 4, dk); p(23, 16, 4, 4, dk); p(6, 17, 2, 2, "#0d9488"); p(24, 17, 2, 2, "#0d9488");
      p(9, 7, 14, 14, "#cbd5e1"); p(10, 21, 12, 5, "#94a3b8"); p(12, 26, 8, 3, "#cbd5e1"); p(14, 29, 4, 2, "#94a3b8");
      p(11, 9, 10, 9, "#e11d48"); p(12, 18, 8, 5, "#ea580c"); p(14, 23, 4, 3, "#f59e0b");
      p(12, 10, 2, 2, "#ffffff"); p(15, 14, 2, 4, "#be123c"); p(14, 15, 4, 2, "#be123c");
    } else if(id === "steel_ball"){
      // `image_uX4Rz1.png`: Lime-Emerald Sphere, Raised Hexagonal Face-Plate, Twin Spin Grooves & Ink Shading!
      p(10, 3, 12, 26, dk); p(3, 10, 26, 12, dk); p(6, 6, 20, 20, dk);
      p(10, 4, 12, 24, "#65a30d"); p(4, 10, 24, 12, "#65a30d"); p(7, 7, 18, 18, "#84cc16");
      p(9, 5, 10, 4, "#bef264"); p(18, 18, 8, 8, "#14532d"); p(11, 24, 12, 4, dk); p(24, 13, 4, 11, dk);
      p(8, 10, 8, 11, "#14532d"); p(7, 12, 10, 7, "#14532d");
      p(9, 11, 6, 9, "#d9f99d"); p(8, 13, 8, 5, "#bef264"); p(10, 12, 3, 4, "#f7fee7");
      p(18, 8, 7, 2, "#14532d"); p(19, 7, 5, 1, "#bef264"); p(18, 15, 9, 2, "#14532d"); p(19, 14, 7, 1, "#bef264");
    } else if(id === "birthmark"){
      // `image_okZwMl.png`: Asymmetric Swept-Point Dusty Rose-Magenta Joestar Star!
      const pk1 = "#c875a3", pk2 = "#dc92bc", pk3 = "#a85584";
      p(14, 3, 2, 4, pk2); p(13, 7, 4, 4, pk1); p(12, 11, 8, 5, pk1);
      p(4, 12, 8, 2, pk2); p(8, 14, 6, 2, pk1);
      p(20, 9, 6, 3, pk2); p(19, 12, 8, 3, pk1); p(18, 15, 5, 3, pk3);
      p(11, 16, 4, 5, pk1); p(10, 21, 3, 5, pk3); p(9, 26, 2, 4, pk3);
      p(17, 18, 4, 4, pk1); p(20, 21, 4, 4, pk3);
    } else if(id === "shadow_dio_echo"){
      // `image_8UoqdB.png`: HFTF Pointing Shadow DIO With Spiky Gold Hair, Shadowed Face, Green Pants & Violet Aura!
      p(5, 7, 6, 4, "#e879f9"); p(3, 11, 8, 5, "#a855f7"); p(2, 16, 6, 6, "#6b21a8"); p(8, 14, 5, 5, "#7e22ce");
      p(18, 4, 6, 3, "#fde047"); p(17, 6, 8, 2, "#eab308");
      p(18, 8, 5, 4, "#451a03"); p(20, 9, 2, 1, "#fbbf24");
      p(13, 10, 5, 3, "#f59e0b"); p(11, 9, 3, 2, "#fde68a"); p(15, 11, 2, 2, dk);
      p(16, 12, 7, 5, "#d97706"); p(18, 13, 4, 3, "#fbbf24");
      p(18, 17, 6, 2, "#14532d"); p(17, 19, 7, 6, "#16a34a"); p(20, 25, 4, 4, "#15803d"); p(19, 29, 5, 2, "#fde68a");
    } else if(id === "anubis_polnareff_echo"){
      // `image_h8V2wP.png`: Diagonal Black-Lacquered Scabbard & Ruby-Studded Hilt With Winged Gold Crossguard!
      for(let i = 0; i < 6; i++){ p(27 - i, 3 + i, 3, 3, dk); p(28 - i, 4 + i, 1, 1, "#e11d48"); }
      p(28, 2, 3, 3, "#facc15");
      p(18, 8, 8, 3, "#ca8a04"); p(19, 7, 6, 2, "#fde047"); p(20, 11, 4, 4, "#eab308"); p(21, 9, 2, 2, "#ef4444");
      for(let s = 0; s < 16; s++){ p(19 - s, 12 + s, 3, 3, dk); p(20 - s, 13 + s, 1, 1, "#334155"); }
      p(15, 16, 3, 2, "#facc15"); p(11, 20, 3, 2, "#facc15"); p(3, 28, 3, 3, "#eab308");
    } else if(id === "fedora"){
      p(10, 7, 12, 2, dk); p(8, 9, 16, 8, dk); p(10, 8, 12, 3, "#e2e8f0"); p(9, 11, 14, 5, "#cbd5e1");
      p(9, 14, 14, 3, "#1e293b"); p(2, 17, 28, 4, dk); p(3, 18, 26, 2, "#e2e8f0"); p(5, 20, 22, 1, "#94a3b8");
    } else if(id === "stone_mask"){
      p(11, 5, 10, 2, dk); p(9, 7, 14, 17, dk); p(10, 24, 12, 3, dk); p(12, 27, 8, 1, dk);
      p(12, 6, 8, 2, "#94a3b8"); p(10, 8, 12, 15, "#94a3b8"); p(11, 23, 10, 2, "#94a3b8"); p(13, 25, 6, 1, "#94a3b8");
      p(15, 6, 2, 14, "#ffffff"); p(11, 13, 3, 2, dk); p(18, 13, 3, 2, dk); p(12, 13, 1, 1, "#ef4444"); p(19, 13, 1, 1, "#ef4444");
      p(13, 21, 6, 2, dk); p(13, 21, 1, 4, "#ffffff"); p(18, 21, 1, 4, "#ffffff");
    } else if(id === "arrow_splinter" || id === "requiem_halo"){
      p(15, 1, 2, 2, dk); p(11, 3, 10, 4, dk); p(7, 7, 18, 9, dk); p(13, 16, 6, 14, dk);
      p(15, 2, 2, 14, "#fef08a"); p(12, 5, 3, 10, "#facc15"); p(17, 5, 3, 10, "#eab308"); p(9, 9, 3, 6, "#f8fafc"); p(20, 9, 3, 6, "#cbd5e1");
      p(14, 7, 4, 3, dk); p(13, 17, 6, 2, "#fde047"); p(15, 19, 2, 10, "#ca8a04");
    }
else if(id === "menacing" || id === "rumble_pressure"){
      const c1 = id === "menacing" ? "#c084fc" : "#f43f5e", c2 = id === "menacing" ? "#f3e8ff" : "#fecdd3";
      p(6, 5, 18, 5, dk); p(18, 10, 6, 15, dk); p(6, 21, 18, 5, dk);
      p(7, 6, 16, 3, c1); p(19, 9, 4, 14, c1); p(7, 22, 16, 3, c1); p(8, 6, 14, 1, c2);
      p(25, 4, 2, 5, "#fde047"); p(28, 4, 2, 5, "#fde047");
    } else if(id === "aja_prism"){
      p(14, 3, 4, 4, "#fca5a5"); p(10, 7, 12, 8, "#ef4444"); p(7, 15, 18, 7, "#dc2626"); p(11, 22, 10, 5, "#991b1b");
      p(12, 9, 3, 6, "#ffffff"); p(5, 5, 3, 2, "#fde047"); p(24, 5, 3, 2, "#fde047"); p(4, 24, 3, 2, "#38bdf8"); p(25, 24, 3, 2, "#38bdf8");
    } else if(id === "mih_arcs" || id === "ts_gears"){
      p(10, 4, 12, 24, dk); p(4, 10, 24, 12, dk); p(7, 7, 18, 18, dk);
      p(10, 5, 12, 3, "#fde047"); p(10, 24, 12, 3, "#fde047"); p(5, 10, 3, 12, "#facc15"); p(24, 10, 3, 12, "#facc15");
      p(8, 8, 16, 16, "#1e1b4b"); p(15, 8, 2, 9, "#ffffff"); p(15, 15, 8, 2, "#38bdf8");
    } else if(id === "love_train"){
      p(5, 3, 4, 26, "#ca8a04"); p(10, 2, 5, 28, "#fde047"); p(17, 2, 5, 28, "#fde047"); p(23, 3, 4, 26, "#ca8a04");
      p(11, 4, 2, 24, "#ffffff"); p(19, 4, 2, 24, "#ffffff"); p(8, 12, 16, 8, "rgba(254,240,138,0.55)");
    } else if(id === "purple_haze"){
      p(11, 3, 10, 3, "#fde047"); p(9, 6, 14, 21, dk); p(10, 7, 12, 19, "#9333ea"); p(8, 11, 16, 11, "#a855f7");
      p(11, 9, 3, 3, "#f3e8ff"); p(18, 16, 3, 3, "#f3e8ff"); p(13, 19, 4, 2, "#581c87");
    } else if(id === "hamon_steps"){
      p(7, 7, 18, 4, "#ca8a04"); p(4, 11, 4, 10, "#ca8a04"); p(24, 11, 4, 10, "#ca8a04"); p(7, 21, 18, 4, "#ca8a04");
      p(8, 8, 16, 2, "#fef08a"); p(5, 11, 2, 10, "#fde047"); p(25, 11, 2, 10, "#fde047"); p(8, 22, 16, 2, "#fef08a");
    } else if(id === "vamp_mist"){
      p(6, 10, 12, 8, "#7f1d1d"); p(12, 7, 14, 10, "#991b1b"); p(4, 16, 16, 8, "#450a0a"); p(14, 15, 13, 9, "#b91c1c");
      p(10, 11, 4, 2, "#fca5a5"); p(18, 13, 4, 2, "#fca5a5");
    } else if(id === "morioh_sakura"){
      p(13, 4, 6, 6, "#f472b6"); p(5, 11, 7, 6, "#f9a8d4"); p(20, 11, 7, 6, "#f9a8d4");
      p(8, 19, 6, 7, "#ec4899"); p(18, 19, 6, 7, "#ec4899"); p(13, 12, 6, 6, "#fde047"); p(15, 14, 2, 2, "#ffffff");
    } else if(id === "starlight_clones"){
      p(13, 4, 10, 18, "#38bdf8"); p(15, 6, 6, 5, "#e0f2fe");
      p(7, 9, 10, 18, "#818cf8"); p(9, 11, 6, 5, "#ffffff");
    } else if(id === "chariot_sparks"){
      p(4, 22, 5, 5, "#facc15"); p(8, 18, 5, 4, "#cbd5e1"); p(12, 14, 6, 4, "#e2e8f0"); p(17, 9, 6, 4, "#f8fafc"); p(22, 4, 6, 5, "#ffffff");
      p(10, 8, 3, 2, "#38bdf8"); p(22, 18, 3, 2, "#38bdf8");
    } else if(id === "bloodOath" || id === "nightContract" || id === "heavenTrial"){
      const cc = id === "bloodOath" ? "#ef4444" : (id === "nightContract" ? "#a855f7" : "#fde047");
      const ch = id === "bloodOath" ? "#fca5a5" : (id === "nightContract" ? "#e9d5ff" : "#ffffff");
      p(7, 3, 18, 26, dk); p(8, 4, 16, 24, "#cbd5e1"); p(10, 6, 12, 20, "#1e293b");
      p(12, 8, 8, 3, cc); p(12, 13, 8, 2, ch); p(12, 17, 6, 2, cc); p(19, 21, 3, 3, "#dc2626");
    } else {
      p(8, 6, 16, 20, dk); p(9, 7, 14, 18, "#facc15"); p(13, 11, 6, 10, "#ffffff");
    }
    return (_shopSpriteMemo[id] = cv.toDataURL("image/png"));
  };
  function renderEquippedLoadoutColumn(){
    const badge = document.getElementById("jojo-meta-badge");
    let rack = document.getElementById("jojo-equipped-rack");
    if(!badge || badge.style.display === "none"){ if(rack) rack.style.display = "none"; return; }
    if(!rack){
      rack = document.createElement("div"); rack.id = "jojo-equipped-rack";
      rack.style.cssText = "position:fixed;z-index:9997;display:grid;grid-template-columns:1fr 1fr;gap:8px;box-sizing:border-box;";
      document.body.appendChild(rack);
    }
    const r = badge.getBoundingClientRect();
    if(r.width > 20){
      rack.style.display = "grid";
      rack.style.left = Math.round(r.left) + "px";
      rack.style.top = Math.round(r.bottom + 10) + "px";
      rack.style.width = Math.round(r.width) + "px";
    }
    const mData = typeof getArrowShopData === "function" ? getArrowShopData() : {};
    const sh = mData.shop || {}, aur = sh.equippedAuras || {}, ct = sh.activeContracts || {};
        const findItem = (arr, id) => (Array.isArray(arr) && id) ? arr.find(x => x.id === id) : null;
    const activeCts = new Array("bloodOath", "nightContract", "heavenTrial").filter(k => ct[k]).map(k => findItem(typeof CONTRACT_ITEMS !== "undefined" ? CONTRACT_ITEMS : null, k)).filter(Boolean);
    const ctSlots = activeCts.length ? activeCts.map(it => ({ lbl:"CONTRACT", it:it })) : new Array({ lbl:"CONTRACT", it:null });
    const slots = new Array(
      { lbl:"RELIC", it:findItem(typeof RELIC_ITEMS !== "undefined" ? RELIC_ITEMS : null, sh.equippedRelic) },
      { lbl:"ECHO SKIN", it:findItem(typeof SKIN_ITEMS !== "undefined" ? SKIN_ITEMS : null, sh.equippedSkin) },
      { lbl:"STAND AURA", it:findItem(typeof AURA_ITEMS !== "undefined" ? AURA_ITEMS : null, aur.aura) },
      { lbl:"DASH TRAIL", it:findItem(typeof AURA_ITEMS !== "undefined" ? AURA_ITEMS : null, aur.dash) },
      { lbl:"FINISHER", it:findItem(typeof AURA_ITEMS !== "undefined" ? AURA_ITEMS : null, aur.finisher) }
    ).concat(ctSlots);
    const sig = slots.map(s => s.lbl + ":" + (s.it ? s.it.id : "empty")).join("|");
    if(rack.dataset.sig === sig) return;
    rack.dataset.sig = sig;
    rack.innerHTML = slots.map(s => {
      const eq = !!s.it;
      const cleanName = eq ? s.it.name.replace(/^(ECHO SKIN|AURA|DASH|FINISHER|CONTRACT):\s*/i, "").replace(/\s*\(.*?\)/g, "") : "EMPTY";
      const spUrl = eq ? window.getShopItemSpriteUrl(s.it.id) : null;
      const boxBg = eq ? "linear-gradient(180deg,#2a3142 0%,#1a1f2c 100%)" : "rgba(24,28,38,0.86)";
      const bdr = eq ? "2px solid #cbd5e1" : "2px solid #475569";
      const inner = eq
        ? `<img src="${spUrl}" style="width:32px;height:32px;image-rendering:pixelated;flex-shrink:0;">`
        : `<div style="width:32px;height:32px;border:2px dashed #475569;display:flex;align-items:center;justify-content:center;color:#64748b;font-family:'Press Start 2P',monospace;font-size:10px;flex-shrink:0;">-</div>`;
      return `<div title="${eq ? s.it.name + ' — ' + s.it.desc : s.lbl + ': Empty Slot (Click to open Shop)'}" onclick="if(typeof window.openStandArrowShop==='function')window.openStandArrowShop()" style="display:flex;align-items:center;gap:8px;padding:7px 9px;background:${boxBg};border:${bdr};box-shadow:inset 0 0 0 2px #090d16,3px 3px 0 #05070e;cursor:pointer;min-width:0;">${inner}<div style="min-width:0;flex:1;"><div style="font-family:'Press Start 2P',monospace;font-size:7px;color:#94a3b8;letter-spacing:0.5px;margin-bottom:4px;">${s.lbl}</div><div style="font-family:'Anton',sans-serif;font-size:12px;letter-spacing:0.6px;color:${eq ? "#f8fafc" : "#64748b"};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${cleanName}</div></div></div>`;
    }).join("");
  }
  setInterval(renderEquippedLoadoutColumn, 250);
})();






