window.GAME_CHANGELOG = [
  {
    ver: "v15 - PART 5: GOLDEN WIND",
    date: "Jan 1, 2027",
    notes: [
      "NEW PLAYABLE PART & BOSS TRIAL: Added Part 5: Golden Wind (characters/part5_golden_wind.js) with Giorno Giovanna (Gold Experience -> Gold Experience Requiem), Diavolo (King Crimson -> King Crimson Requiem), and the Diavolo boss Requiem Trial.",
      "GIORNO GIOVANNA (GOLD EXPERIENCE): 120 HP, 126 Stamina, 272 speed, 16 base dmg; [Z] MUDA MUDA Rush, [X] Life-Giver Frog shield/Viper lunge, [C] Tree, and [V] Life-Armor / Monarch. Legendaries: Sunburst Vine Finisher, Pit-Viper Brood & Venom, Sanctuary Boughs & Meteor Vault, Dual Life Mastery. Uniques: Golden Menagerie and Timber Kick & 10-Page Kick Rush.",
      "GOLD EXPERIENCE REQUIEM (GER): Added Requiem overhead halo rendering and lethal-hit RTZ cheat-death hook. Legendaries: Sovereign Crescent Overdrive, Prism Refraction & Scorpion Swarm, Causality Collapse, Edenic Over-Life Surge. Uniques: Living Arsenal and Autonomous Requiem.",
      "DIAVOLO (KING CRIMSON): Added Epitaph premonition dodges, [C] Deadly Chop, [R] Time-Erase attacks, custom top-down Diavolo/KC rendering (animated S-wave pink hair, zigzag crown part, emerald wrist bracelets, rib-stripe O-ring torso), and Uniques Epitaph's Absolute Premonition and Crimson King's Court.",
      "KING CRIMSON REQUIEM (KCR): Added evolved Armory Wheel kit (characters/kcr_moveset.js, hotkeys 1-7) with 7 Void Armory weapons (Void Chakrams, Void Great-Lance, Void Scythe, Void Warhammer, Starlight Void Bow, Abyssal Dagger, Void Rift-Claws), [Z] Autonomous Barrage, [C] Wormhole Rift & Yank / Subspace Abduction, [R] Catacomb / Infinite Cathedral Domain, [Z] Sovereign Autonomous Rush, Six-Relic Sovereign (co-wielding + 2.45s Six-Relic Omni-Cataclysm cutscene), and Subspace Predator (Void Rift-Claws + [V] Cathedral Amplification).",
      "BUG FIXES: Cleared p.cds.R so [R] only gates on 100% Ult (or debugInfCd), added claws to vCds tick-down, restored riftScars and clawMaws stepping in stepDiavolo, and fixed the missing comma before apply: on uq_kcr_predator in game.js."
    ]
  },
  {
    ver: "v14.5.2 — HOTFIXES",
    date: "Dec 28, 2026",
    notes: [
      "PART TROPHY RACK VICTORY SYNC: Hooked Part 1–4 & Marathon token unlocks directly into victory reward completion across Easy, Medium, and Hard.",
      "JONATHAN UPGRADE DESCRIPTIONS & VISUAL FIXES: Aligned Jonathan Joestar's [Z]/[X]/[C] Legendary upgrade names and descriptions with his actual moveset and fixed the draft horse snout proportions."
    ]
  },
  {
    ver: "v14.5.1 — BALANCE CHANGE",
    date: "Dec 28, 2026",
    notes: [
      "KIRA & KOSAKU TUNING: Reduced Kira's [X] Donut Impale damage (74 -> 52 base, 32% -> 22% rank scaling) and toned down Kosaku Kawajiri's [C] Head Slam damage (1.25x -> 0.72x per slam, 1.9x -> 1.35x finisher).",
      "DIO & SHADOW DIO DONUT BUFF: Buffed Teleport Donut Impale base damage (58 -> 96) and added an 85px crimson shockwave cleave so it hits surrounding enemies too."
    ]
  },
  {
    ver: "v14.5 — PART TROPHY RACK",
    date: "Dec 28, 2026",
    notes: [
      "4x3 PART TOKEN TROPHY RACK: Added a 36x36 pixel-art Part Trophy Rack to the Main Menu tracking completions across Parts 1–4 (Stone Mask, Red Stone of Aja Mask, Jotaro Gold Palm Crest & Killer Queen Sunburst Skull).",
      "3 ESCALATING DIFFICULTY TIERS: Unlock Hammered Bronze (Easy), Luminous Silver-Sapphire (Medium), and Radiant 24k Gold & Prism (Hard) tokens automatically upon clearing each Part."
    ]
  },
  {
    ver: "v14.4.2 — EVOLUTION & UNIQUE SHOP FIXES",
    date: "Dec 28, 2026",
    notes: [
      "NO MID-RUN EVOLUTION SWAP: Unlocking a character evolution mid-run now unlocks it for the Main Menu between runs instead of abruptly swapping your active skill kit mid-fight.",
      "STRICT 1-COPY UNIQUE CAP: Enforced a hard 1-copy limit on all Unique upgrades across shop rolls, locked slots, and purchases so duplicate Uniques can never stack."
    ]
  },
  {
    ver: "v14.4 — COSMETIC UPDATE",
    date: "Dec 27, 2026",
    notes: [
      "3-SLOT COSMETIC SYSTEM: Equip up to 3 cosmetics simultaneously (1 Fighter Aura + 1 Movement/Dash Trail + 1 Hit/K.O. Finisher) in the Stand Arrow Armory.",
      "7 FIGHTER AURAS & 7 DASH TRAILS: Added Rumble (ドドドド) Pressure, Red Stone of Aja Prism, Top-Layer Golden Requiem Halo, Made in Heaven Arcs, Bird's-Eye Love Train, Purple Haze Toxic Mist, Time-Stop Clockwork Gears, Cached Starlight Afterimages, Silver Chariot Rapier Sparks, Morioh Sakura & Killer Queen Embers.",
      "6 CINEMATIC HIT & K.O. FINISHERS: Added Manga Halftone Burst, Heaven's Door Page Scatter, To Be Continued... Gold Slash, Aimed The Hand Space-Scrape Tear, King Crimson Time-Skip Shards & RETIRED!! Manga Stamp.",
      "RESTORED UNIQUES & SCROLL LOCK: Restored Polnareff's Phantom Waltz + Unshackled Fencer description, Jotaro Part 4's Morioh Hunter's Mark, and scroll-position preservation across all shops & menus."
    ]
  },
  {
    ver: "v14.3.1 — PIXEL UI CONTRAST & MENU TEXTURE",
    date: "Dec 27, 2026",
    notes: [
      "PIXEL BUTTON READABILITY: Added solid high-contrast fills behind 9-slice pixel buttons so BUY, LOCK, REROLL, and PROCEED TO NEXT WAVE buttons are always crisp and readable.",
      "CHECKERED PIXEL BACKDROP: Applied the 24x24 checkered pixel texture across the Main Menu, Speedwagon Shop, Upgrade Index, and End screens."
    ]
  },
  {
    ver: "v14.3 — PIXEL UPGRADE",
    date: "Dec 27, 2026",
    notes: [
      "STAND PROUD, JOJO — 32-BIT PIXEL TITLE SCREEN: Added a pre-baked 640x360 arcade pixel-art clash splash featuring Jotaro, Josuke & Jonathan vs. DIO, Kira & Dio Brando around the Stand-Arrow-pierced Stone Mask.",
      "MULTI-STYLE 9-SLICE PIXEL UI BORDERS: Upgraded all menus, roster cards, 5 upgrade rarity tiers, Full Saga & Boss Review buttons, Saved Run banner, and HUD docks/vitals/skill slots with 21 custom pixel-art frames.",
      "PIXELATED STAND ARROW META-SHOP: Added a custom tiled ancient-armory pixel backdrop and dedicated Relic, Mastery, Fighter & Equipped pixel card borders."
    ]
  },
  {
    ver: "v14.2.1 — BOSS HYPER-ARMOR & STUN FIX",
    date: "Dec 27, 2026",
    notes: [
      "BOSS HYPER-ARMOR STUN NEGATION: Enforced per-frame stun and freeze immunity while Boss Hyper Armor is active, lowered breakaway cooldown from 7.0s to 3.8s (at 3 hits or any stun/freeze), and increased Hyper Armor duration to 3.0s.",
      "JOTARO BEATDOWN ULT FIX: Prevented Jotaro's Beatdown [R] ticks from self-charging Ultimate meter."
    ]
  },
  {
    ver: "v14.2 — WAVE & BOSS SCALING BALANCE",
    date: "Dec 27, 2026",
    notes: [
      "EQUALIZED BOSS HP TIERS (PARTS 1–4): Standardized base boss HP across all four Parts (1,500 Wave 5 / 2,200 Wave 10 / 3,000 Wave 15 / 3,500 Wave 19 / 4,200 Finale).",
      "LATE-WAVE & DIFFICULTY SCALING: Added Wave 10+ boss HP (+8.5%/wave) & damage (+5.5%/wave) scaling, Part 4 Full Saga tier multipliers, and wired Difficulty + Pillar Man Blood Oath (+40% HP / +15% DMG) directly into all boss spawns.",
      "BOSS STUN DIMINISHING RETURNS & DIO BEATDOWN FIX: Capped repeat boss stuns/freezes with immunity windows, made Hyper-Armor shatter ice blocks, and prevented Dio Brando's Beatdown [R] from self-charging Ultimate meter."
    ]
  },
  {
    ver: "v14.1 - HOTFIX & BALANCE",
    date: "Dec 27, 2026",
    notes: [
      "UNIVERSAL ULT GAIN & BARRAGE BALANCE: Made Ultimate charge flat per-hit instead of scaling with raw damage, and tuned barrage and summon Ult gain.",
      "DIO BRANDO (PART 1) TUNING: Fixed M1 claw hitbox and arm animation during Blood-High, capped active zombies at 5 with shorter lifespans and balanced damage, and fixed Zombie Master commands.",
      "RINGO ROADAGAIN FIX: Fixed a bug where dashing granted +2 extra revolver bullets."
    ]
  },
  {
    ver: "v14.0 - JOTARO EVOLUTION, DIO BRANDO & JONATHAN VFX",
    date: "Dec 27, 2026",
    notes: [
      "JOTARO KUJO (PART 3 & PART 4): Added Part 4 Jotaro Stand Arrow Evolution, refreshed Part 3 Jotaro animations & 2.5D VFX, and added Spark of Heaven & Time-Skipped Meteor Uniques.",
      "DIO BRANDO (PART 1) REFRESH: Overhauled Dio Brando with holdable Space Ripper Stingy Eyes, Vaporization Freeze + Ice-Breakers, Carotid Blood-Drain, Undead Legion (Bruford, Tarkus & Knights), and Vampire King / Zombie Master Uniques.",
      "JONATHAN VFX & CLEAN UNIQUE CARDS: Upgraded Jonathan's Hamon & Luck & Pluck 2.5D VFX and simplified all Unique card titles and descriptions."
    ]
  },{
  ver: "v13.0 - PART 4: DIAMOND IS UNBREAKABLE",
  date: "Dec 25, 2026",
  notes: [
    "NEW ARC — PART 4: DIAMOND IS UNBREAKABLE (MORIOH 1999): Fight through 20 Morioh waves & Full Saga stages featuring new Morioh Stand-user factions, bespoke street/alley/estate arenas, and Part 4 boss encounters including Angelo (Aqua Necklace), Red Hot Chili Pepper, Cheap Trick, and Yoshikage Kira!",
    "3 PART 4 FIGHTERS — JOSUKE, YOSHIKAGE KIRA & KOICHI HIROSE: Reworked Josuke Higashikata (Crazy Diamond restoration walls, homing blood-shards & Sniper Tower), added unlockable Yoshikage Kira (Killer Queen primary bombs, 100-Yen coin traps, Sheer Heart Attack & Bites the Dust), and added unlockable Koichi Hirose (4-stage Echoes ACT 0 -> ACT 3 evolution, remote piloting, 6 ordered word combos, 100G cutscene beatdown & ACT-Specialization Ultimates)!",
    "18 NEW PART 4 TAROT UPGRADES: Added full sets of stackable Skill Legendaries ([Z], [X], [C], [V]) and build-defining Uniques for Josuke, Kira, and Koichi — including Koichi's ACT-Adaptive Legendaries & ACT-Lock Custom Ultimates",
    "ARTICULATED FIGHTER LEGS, ENGINE FPS OVERHAUL & BARRAGE BALANCE: Added directional stride leg animations (fighter_legs.js), rewrote HUD & canvas state management for locked high FPS across long runs (Shift+P FPS monitor), tuned Wave 5 Angelo telegraphs, and rebalanced global Stand Barrage scaling across Saga Mode"
  ]
},{ver:"v12.9.0 - OLD JOSEPH REWORK & ARMORY OVERHAUL",date:"Dec 22, 2026",notes:["Reworked Old Joseph (Part 3) into a dedicated fighter (characters/joseph_p3.js, 22 Stand Arrows) with sculpted fedora, white beard, prosthetic hand & animated thorny Hermit Purple brambles","Overhauled Old Joseph moveset: S-curve bullwhip M1s + Grapple Haymaker, Thorny Vine Flurry [Z], Hermit Grapple Overdrive Throw & Side-Profile Dropkick [X], Hamon Vine Snare [C], Hermit Divination [V] & steerable 1934 Cadillac V-16 Convertible [R]","Added 4 Skill Legendaries and 2 Uniques (Living Hamon Tesla Web & Stardust Roadtrip Overdrive) for Old Joseph (Part 3)","Overhauled Stand Arrow Armory with 6 balanced Relics, Rank 5 Mastery milestones, Tarot Resonance & Vampire Cursed Night 2.5x Contract","Added zero-downgrade offscreen background caching, shadowBlur cap, hidden-tab sleep & traffic warning fixes"]},{ver:"v12.8.2 - SHOP ECONOMY & PRICE SCALING HOTFIX",date:"Dec 21, 2026",notes:["Added progressive wave and owned-upgrade Lira price scaling (+4.5% per wave and +2.5% per owned upgrade, rounded to nearest 5) across all Tarot shop cards","Scaled shop reroll starting cost and per-reroll increment progressively by wave across Story, Full Saga, and Endless modes"]},{ver:"v12.8.1 - SAGA & JOSEPH PART 2 HOTFIX",date:"Dec 21, 2026",notes:["Fixed Full Saga Part 1 Stage 2 (Waves 6-10) rendering the German Bunker Laboratory instead of Windknight's Lot Zombie Graveyard","Fixed stale stage props/market carts carrying over across Saga stage transitions","Separated Joseph Joestar (Part 2) and Old Joseph (Part 3) Skill Legendaries so Part 2 Joseph rolls Clacker Boomerang, Chicago Overdrive, Ripple Tripwire & Your Next Line Is upgrades","Rebalanced late-Saga (Waves 20-60) enemy HP and damage scaling across every 10-wave bracket"]},{ver:"v12.8 - SILVER CHARIOT & ANUBIS ECHO",date:"Dec 21, 2026",notes:["Added unlockable fighter Jean Pierre Polnareff & Silver Chariot (24 Stand Arrows) featuring a dynamic Sword-On vs. Sword-Off moveset: 3-hit fencing rapier thrusts / bare-knuckle martial combos, Hora Hora Rush [Z], 2-part wall-ricocheting Shooting Star blade launch & magnetic recall [X], Million Pricks: Flash Perforation / 360-deg Acrobatic Cyclone [C], Chariot Parry & Blade-Catch Riposte [V], and Armor Off: Afterimage Waltz [R]","Added 4 Polnareff Skill Legendaries ([Z], [X], [C], [V]) plus 2 build-defining Uniques: Unshackled Fencer (impales foe with a pulsing needle-turret sword until death + 170px air-palm M1/Z & vault-dash C) and Phantom Waltz (dashes spawn Silver Chariot Afterimage Clones that execute full Sword-On/Off C combos, with 0 CD & 12.5s duration during Armor Off)","Added unlockable Heritage for the Future Echo Skin: Anubis Polnareff (18 Stand Arrows in the Stand Arrow Shop) with golden-blonde hair, crimson top, dark-gilded Silver Chariot, back scabbard, dual-wielded Anubis scimitar, Two-Step Phase Cleave [C], Counter-Learning Parry [V], Cursed Poison [X], and Possessed Armor Off [R]","Unified global DoT & status visuals across Burn, Bleed, Cursed Poison (with orbiting stack orbs), and Hamon/Stun effects, and isolated Polnareff barrage VFX cleanly"]},{ver:"v12.7 - BATTLE TENDENCY BUBBLE MASTER",date:"Dec 21, 2026",notes:["Added unlockable fighter Caesar Zeppeli (22 Stand Arrows) with full Hamon Bubble kit, custom animations, 4 Legendaries, and 2 gameplay-transforming Uniques"]},{ver:"v12.6.1 - HOTFIX",date:"Dec 21, 2026",notes:["Bug fixes and DIO knife nerf"]},{ver:"v12.6 - PLAYABLE DIO REWORK & SHADOW DIO ECHO SKIN",date:"Dec 21, 2026",notes:["Reworked Playable DIO (Part 3) with two-handed 3+3 Checkmate Knife Swipes [X], single-target Teleport Donut Impale & 22% Blood Drain [C] with twisted-torso Stand Donut pose, sky-drop falling Road Roller [R] (normal & Time Stop), and <=50% HP Greatest High outfit shift","Reworked Playable DIO's Legendary & Unique Tarot cards into two build-defining archetypes: Checkmate — Time-Master's Dominion [X/V/M1] and THIS IS THE GREATEST HIGH!! [C/Z/R/M1]","Added unlockable Heritage for the Future Shadow DIO Echo Skin (18 Stand Arrows in the new Player Echo Skins section of the Stand Arrow Shop) with 16-FPS shirtless sprite cadence, Shadow Portal Knives [X], and Remote Shadow The World Donut Lunge [C]","Separated Player Echo Skins from Cosmetic Auras in the Stand Arrow Shop so you can equip a Player Skin and a Cosmetic Aura simultaneously"]},{ver:"v12.5 — BOSS DIO REWORK & STAGE NPC ROSTERS",date:"Dec 20, 2026",notes:["Reworked Boss DIO (The World) & Greatest High Phase 2 on Qasr El Nil Bridge: stationary Teleport Donut Execution with 1s arterial blood spray, slow fist retraction & golden-boot follow-up kick, aligned MUDA MUDA barrage + straight Donut Punch finisher, Time Stop Knife Encirclement, and 4-Act Time Stop Off-Screen Road Roller slam","Upgraded Qasr El Nil Bridge native props into 2.5D Ornate Cairo Lamp Pillars, Neon Transformer Cabinets (EMP stun) & Brass-Banded Water Main Tanks (flood slow)","Added 31 stage-specific Part 2 & Part 3 NPC factions across all 10 stages (Corrupt NYPD Detectives, Chariot Gladiators, Wired Beck, Freighter Sailors, Barnacle Divers, Harpoon Marksmen & DIO Night Guard) with 8 randomized dual-tone JoJo hairstyles & unified JoJo body proportions","Polished bottom combat HUD scale (88%) & prevented enemies from spawning behind the bottom HUD zone"]},{ver:"v12.3 — DIFFICULTY & HUD OVERHAUL",date:"Dec 20, 2026",notes:["Added 3-Tier Difficulty Selection (EASY 1.0x, MEDIUM 1.75x Arrows, HARD 2.75x Arrows) that scales enemy & boss HP/Damage and stacks multiplicatively with Challenge Contracts","Locked Difficulty internally inside each Saved Run (restored automatically on CONTINUE RUN) and added a Saved Run Override confirmation prompt when starting a new run","Redesigned the combat HUD with a centered, translucent 5-column bottom dock (HP, Stamina, Ultimate & all 5 skills) to keep the top corners clear","Rebalanced late-game bosses (Wave 10–20 HP & Damage scaling, 70% Boss Barrage mitigation, Phase 2 15% Defense & 35% Burst Breakaway Shockwave) and fixed Space Ripper Stingy Eyes & Ultimate Kars hitboxes"]},{ver:"v12.2 — THE PART 2 REWORK",date:"Dec 20, 2026",notes:["THE PART 2 REWORK: Rebuilt Battle Tendency Stages 1–4 (1938 NY Street with destructible Model A Sedans, Fire Hydrants & Newsstands; German Underground Bunker with UV Tripod Lamps, Power Consoles & Munitions Crates; Air Supplena Island; Roman Chariot Colosseum)","Reworked Part 2 Bosses #1–#4 with Battle Tendency reference models, articulated shoulders/arms, custom projectiles & Phase 2 forms: Wave 5 Straizo, Wave 10 Santana (Rib-Blades & Bone Bullets), Wave 15 Esidisi (Blood Needles & bubbling 500°C Boiling Blood puddles), and Wave 18 Wamuu (leap-aboard Zombie War Chariot Stampede & 3-stage Atmospheric Rift Tornado)","Added the Stand Arrow Armory & Meta-Shop (Starting Run Relics, multi-rank Bloodline Mastery with individual ON/OFF toggles, Cosmetic Auras & Risk-Reward Challenge Contracts) and fixed victory Win & Stand Arrow payouts","Balanced Part 2 Joseph with higher stamina costs, recalibrated all fighter HP/STM/ATK stat bars, added 50% Attack & Dash Speed scaling from Move Speed buffs, reworked Super Armor into pure stun immunity, added dt sleep-clamp lag protection, and upgraded all Tarot card art & Index layout"]},{ver:"v11.6",date:"Dec 18, 2026",notes:["reworked Joseph Joestar (Part 2) with Battle Tendency reference model (olive crop-tank, exposed abs, fingerless gloves, striped scarf, Caesar headband, articulated deltoid shoulders & arms)","added dual-hand Clacker Boomerang Volley [Z], two-handed Tommy Gun Overdrive + cone finisher + Sticky Grenade [X], walk-to-stretch Hamon Tripwire [C], Your Next Line Is... JoJo pose counter [V], and 1938 Biplane Strafe [R]","added Part 2 Joseph Skill Legendaries & Uniques (Red Stone of Aja Solar Prism & Secret Joestar Technique: NIGERUNDAYO!!)","temporarily struck through Old Joseph (Part 3) and Josuke Higashikata (Part 4 Update) on the main menu"]},{ver:"v11.5",date:"Dec 18, 2026",notes:["updated all 5 Jonathan Skill Legendaries ([Z], [X], [C], [V], [R]) and both Uniques (Scarlet Overdrive Juggernaut & Heir of Luck & Pluck) so every passive, wave, dual fire-ring, projectile-deflect bolt & Zeppeli co-attack works live with his reworked moveset"]},{ver:"v11.4",date:"Dec 18, 2026",notes:["added anticipation windups, forward lunges, fighting-game hitstop freeze-frames & lingering 0.7s-0.9s custom VFX to all 6 of Jonathan's moves"]},{ver:"v11.3",date:"Dec 18, 2026",notes:["reworked Jonathan Joestar with a bare-handed Hamon fisticuff base moveset (Sunlight Yellow OD, Zoom Punch, Scarlet Overdrive, Turquoise Blue OD) and temporary Luck & Pluck sword form on [R]","added 2 new full-kit Uniques (Scarlet Overdrive Juggernaut & Heir of Luck & Pluck) plus 5 reworked skill Legendaries ([Z], [X], [C], [V], [R])"]},{ver:"v11.2",date:"Dec 18, 2026",notes:["rebalanced wave scaling so regular wave vampires and snipers no longer overwhelm you by Wave 8 (cut sniper spawn rate to 14%, lowered grunt HP/damage scaling, and slowed sniper shots)","buffed actual bosses (+35% HP, +20% DMG) so boss fights are the true threat","gated Tester Tools (Boss Arena & Bug Backlog) behind Dev Mode so public GitHub players get the clean release"]},{ver:"v11.1",date:"Dec 18, 2026",notes:["added permanent Stand Arrows victory currency earned whenever you beat a full Part Arc (+3) or Full Saga (+10)","added persistent Stand Arrows & Wins counter badge on the main menu"]},{ver:"v11.0",date:"Dec 18, 2026",notes:["added automatic player save data (save_system.js) so refreshing or closing the page preserves your wave, fighter, upgrades, stats, and Lira","added a CONTINUE RUN banner on the main menu to jump right back into your saved run"]},{ver:"v10.9",date:"Dec 18, 2026",notes:["added an always-on Golden Stand Arrow cursor that tracks pointer & touch events across Chromebooks, phones, and desktop","added Custom Keybind Settings (KEYBINDS button) so you can remap M1, Barrage, Skills, Time Stop, Dash & Block","lowered Common shop card prices to 16-18 Lira and fixed Boss Lira drops so bosses actually drop big Lira bounties"]},{ver:"v10.8",date:"Dec 16, 2026",notes:["added Heritage-for-the-Future arcade combat HUD with live fighter mini-portrait, slanted HP/Stamina gauges, bottom skill keycap dock, and top boss HP bar with phase markers","created dedicated cards/card_models.js module for custom Tarot upgrade card illustrations","improved Part 1 wagon spawns with incoming edge warning arrows & scaled wagons to 1.45x"]},{ver:"v10.7",date:"Dec 16, 2026",notes:["overhauled main menu & panels with JoJo manga halftone frames & Capcom arcade styling","added live animated full-character + full-Stand mini-portraits on fighter cards","upgraded shop & index cards into Tarot Arcana frames with top art/model slots"]},
  {
    ver: "v10.5",
    date: "Dec 16, 2026",
    notes: [
      "split all bosses into clean Part 1, Part 2, and Part 3 folders so adding new bosses and moves is way faster",
      "fixed pet shop (horus) frost cone visuals and talon cryo pincer after the file split",
      "added this auto-updating changelog and version tracker"
    ]
  },
  {
    ver: "v10.4",
    date: "Dec 15, 2026",
    notes: [
      "finished full vanilla ice & cream rework (void erasure spiral, ricochet aim-dash, blind-spot ambush into throat-grab + cream sucker punch, and phase 2 spiral erasure of doom at 50%, 30%, and 15% hp)",
      "fixed player knockback physics globally so heavy hits actually send you flying",
      "upgraded F8 bug clip tool with live telemetry HUD and hooked up the player bug inbox"
    ]
  }
];
function openChangelogModal() {
  let m = document.getElementById("jojo-changelog-modal");
  if (m) { m.remove(); return; }
  m = document.createElement("div");
  m.id = "jojo-changelog-modal";
  m.style.cssText = "position:fixed;inset:0;z-index:10001;background:rgba(9,13,22,0.88);display:flex;align-items:center;justify-content:center;font-family:sans-serif;";
  const html = (window.GAME_CHANGELOG || []).map(c => `<div style="background:#1e293b;border:1px solid #facc15;border-radius:8px;padding:12px;margin-bottom:10px;color:#f8fafc;"><div style="display:flex;justify-content:space-between;margin-bottom:6px;"><b style="color:#facc15;font-size:15px;">${c.ver}</b><span style="color:#94a3b8;font-size:12px;">${c.date}</span></div><ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.5;">${c.notes.map(n => `<li>${n}</li>`).join("")}</ul></div>`).join("");
  m.innerHTML = `<div style="width:540px;max-width:92vw;max-height:80vh;overflow-y:auto;background:#0f172a;border:2px solid #facc15;border-radius:12px;padding:16px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><span style="color:#facc15;font-weight:900;font-size:16px;">PATCH NOTES (${window.GAME_CHANGELOG[0].ver})</span><button onclick="document.getElementById('jojo-changelog-modal').remove()" style="padding:5px 10px;background:#334155;color:#fff;border:none;border-radius:6px;cursor:pointer;">CLOSE</button></div>${html}</div>`;
  document.body.appendChild(m);
}
window.addEventListener("DOMContentLoaded", () => {
  const b = document.createElement("button");
  b.textContent = (window.GAME_CHANGELOG && window.GAME_CHANGELOG[0] ? window.GAME_CHANGELOG[0].ver : "v10.5") + " • CHANGELOG";
  b.onclick = openChangelogModal;
  b.style.cssText = "position:fixed;bottom:10px;left:10px;z-index:9998;background:rgba(15,23,42,0.88);color:#facc15;border:1px solid #facc15;border-radius:6px;padding:4px 9px;font:900 11px sans-serif;cursor:pointer;";
  b.id = "jojo-changelog-btn"; document.body.appendChild(b); setInterval(() => { const hide = typeof state !== "undefined" && (state.mode === "playing" || state.mode === "countdown"); b.style.display = hide ? "none" : "block"; }, 250);
});
















