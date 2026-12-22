## v12.9.0 - OLD JOSEPH REWORK & ARMORY OVERHAUL (Dec 22, 2026)
- **Old Joseph Joestar (Part 3 — Hermit Purple):** Rebuilt from the ground up in characters/joseph_p3.js (22 Stand Arrows) with a sculpted top-down model, flexible S-curve thorny bullwhip M1s + Grapple Haymaker, Z Thorny Vine Flurry, X Hermit Grapple Overdrive Throw & Side-Profile Dropkick, C Hamon Vine Snare, V Hermit Divination, and R steerable **1934 Cadillac V-16 Convertible**.
- **Old Joseph Legendaries & Uniques:** Added 4 Skill Legendaries and 2 build-defining Uniques (**Living Hamon Tesla Web** & **Stardust Roadtrip Overdrive**).
- **Stand Arrow Armory Overhaul:** Rebalanced all 6 Starting Run Relics, added Rank 5 Mastery milestones + **Tarot Resonance**, and added the **Vampire's Cursed Night (2.5x)** Challenge Contract.
- **Performance & Bug Fixes:** Added offscreen stage background caching, shadowBlur cap, hidden-tab sleep, and fixed incoming vehicle lane warning badges.
## v12.8.2 - SHOP ECONOMY & PRICE SCALING HOTFIX (Dec 21, 2026)
- Added progressive wave and owned-upgrade Lira price scaling (+4.5% per wave and +2.5% per owned upgrade) across all Tarot shop cards.
- Scaled shop reroll starting cost and per-reroll increments progressively by wave across all modes.
## v12.8.1 - SAGA & JOSEPH PART 2 HOTFIX (Dec 21, 2026)
- Fixed Full Saga Part 1 Stage 2 (Waves 6–10) rendering the German Bunker Laboratory instead of **Windknight's Lot Zombie Graveyard**.
- Fixed stale stage props and market carts bleeding across Saga stage transitions.
- Separated **Joseph Joestar (Part 2)** and **Old Joseph (Part 3)** Skill Legendaries so Part 2 Joseph properly rolls Clacker Boomerang, Chicago Overdrive, Ripple Tripwire, and Your Next Line Is upgrades.
- Tightened late-Saga (Waves 20–60) HP and damage scaling across every 10-wave bracket.
## v12.8 - SILVER CHARIOT & ANUBIS ECHO (Dec 21, 2026)
- Added unlockable fighter **Jean Pierre Polnareff & Silver Chariot** (24 Stand Arrows) with a dynamic **Sword-On vs. Sword-Off** kit: fencing thrusts / bare-knuckle martial M1s, Hora Hora Rush [Z], wall-ricocheting Shooting Star blade launch & magnetic recall [X], Million Pricks: Flash Perforation / 360-deg Acrobatic Cyclone [C], Chariot Parry & Blade-Catch Riposte [V], and Armor Off: Afterimage Waltz [R].
- Added **4 Polnareff Skill Legendaries** ([Z], [X], [C], [V]) and **2 Uniques**: **Unshackled Fencer** (impales target with a pulsing needle-turret blade until death + 170px air-palms & vault-dash Cyclone) and **Phantom Waltz** (dashes spawn Afterimage Clones executing full Sword-On/Off [C] combos, with 0 CD & 12.5s duration during Armor Off).
- Added unlockable Heritage for the Future Echo Skin **Anubis Polnareff** (18 Stand Arrows) featuring dual-wielded Anubis scimitar + rapier, Two-Step Phase Cleave [C], Counter-Learning Parry [V], Cursed Poison [X], and Possessed Armor Off [R].
- Unified global DoT & status visuals across **Burn**, **Bleed**, **Cursed Poison** (orbiting stack orbs), and **Stun** effects.
## v11.6 — Dec 18, 2026
- Reworked Joseph Joestar (Part 2) with Battle Tendency reference model, articulated shoulders & arms, Clacker Boomerang Volley [Z], two-handed Tommy Gun Overdrive [X], walk-to-stretch Hamon Tripwire [C], Your Next Line Is... Counter [V], and 1938 Biplane Strafe [R]
- Added Part 2 Joseph Skill Legendaries & Uniques (Red Stone of Aja — Solar Prism & Secret Joestar Technique: NIGERUNDAYO!!)
- Temporarily disabled Old Joseph (Part 3) and Josuke Higashikata (Part 4 Update) on the character select screen

# JoJo-RPG Changelog

## v11.5 (Dec 18, 2026)
- updated all 5 Jonathan Skill Legendaries ([Z], [X], [C], [V], [R]) and both Uniques (Scarlet Overdrive Juggernaut & Heir of Luck & Pluck) so every passive, wave, dual fire-ring, projectile-deflect bolt & Zeppeli co-attack works live with his reworked moveset

## v11.3 (Dec 18, 2026)
- reworked Jonathan Joestar with a bare-handed Hamon fisticuff base moveset (Sunlight Yellow OD, Zoom Punch, Scarlet Overdrive, Turquoise Blue OD) and temporary Luck & Pluck sword form on [R]
- added 2 new full-kit Uniques (Scarlet Overdrive Juggernaut & Heir of Luck & Pluck) plus 5 reworked skill Legendaries ([Z], [X], [C], [V], [R])

## v11.2 (Dec 18, 2026)
- rebalanced wave scaling so regular wave vampires and snipers no longer overwhelm you by Wave 8 (cut sniper spawn rate to 14%, lowered grunt HP/damage scaling, and slowed sniper shots)
- buffed actual bosses (+35% HP, +20% DMG) so boss fights are the true threat
- gated Tester Tools (Boss Arena & Bug Backlog) behind Dev Mode so public GitHub players get the clean release

## v11.1 (Dec 18, 2026)
- added permanent Stand Arrows victory currency earned whenever you beat a full Part Arc (+3) or Full Saga (+10)
- added persistent Stand Arrows & Wins counter badge on the main menu

## v11.0 (Dec 18, 2026)
- added automatic player save data (save_system.js) so refreshing or closing the page preserves your wave, fighter, upgrades, stats, and Lira
- added a CONTINUE RUN banner on the main menu to jump right back into your saved run

## v10.9 (Dec 18, 2026)
- added an always-on Golden Stand Arrow cursor that tracks pointer & touch events across Chromebooks, phones, and desktop
- added Custom Keybind Settings (KEYBINDS button) so you can remap M1, Barrage, Skills, Time Stop, Dash & Block
- lowered Common shop card prices to 16-18 Lira and fixed Boss Lira drops so bosses actually drop big Lira bounties

## v10.8 (Dec 16, 2026)
- added Heritage-for-the-Future arcade combat HUD with live fighter mini-portrait, slanted HP/Stamina gauges, bottom skill keycap dock, and top boss HP bar with phase markers
- created dedicated cards/card_models.js module for custom Tarot upgrade card illustrations
- improved Part 1 wagon spawns with incoming edge warning arrows & scaled wagons to 1.45x

## v10.5 (Dec 16, 2026)
- split all bosses into clean Part 1, Part 2, and Part 3 folders so adding new bosses and moves is way faster
- fixed pet shop (horus) frost cone visuals and talon cryo pincer after the file split
- added auto-updating changelog and version tracker

## v10.4 (Dec 15, 2026)
- finished full vanilla ice & cream rework (void erasure spiral, ricochet aim-dash, blind-spot ambush into throat-grab + cream sucker punch, and phase 2 spiral erasure of doom at 50%, 30%, and 15% hp)
- fixed player knockback physics globally so heavy hits actually send you flying
- upgraded F8 bug clip tool with live telemetry HUD and hooked up the player bug inbox




