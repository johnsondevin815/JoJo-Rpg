window.GAME_CHANGELOG = [{ver:"v11.6",date:"Dec 18, 2026",notes:["reworked Joseph Joestar (Part 2) with Battle Tendency reference model (olive crop-tank, exposed abs, fingerless gloves, striped scarf, Caesar headband, articulated deltoid shoulders & arms)","added dual-hand Clacker Boomerang Volley [Z], two-handed Tommy Gun Overdrive + cone finisher + Sticky Grenade [X], walk-to-stretch Hamon Tripwire [C], Your Next Line Is... JoJo pose counter [V], and 1938 Biplane Strafe [R]","added Part 2 Joseph Skill Legendaries & Uniques (Red Stone of Aja Solar Prism & Secret Joestar Technique: NIGERUNDAYO!!)","temporarily struck through Old Joseph (Part 3) and Josuke Higashikata (Part 4 Update) on the main menu"]},{ver:"v11.5",date:"Dec 18, 2026",notes:["updated all 5 Jonathan Skill Legendaries ([Z], [X], [C], [V], [R]) and both Uniques (Scarlet Overdrive Juggernaut & Heir of Luck & Pluck) so every passive, wave, dual fire-ring, projectile-deflect bolt & Zeppeli co-attack works live with his reworked moveset"]},{ver:"v11.4",date:"Dec 18, 2026",notes:["added anticipation windups, forward lunges, fighting-game hitstop freeze-frames & lingering 0.7s-0.9s custom VFX to all 6 of Jonathan's moves"]},{ver:"v11.3",date:"Dec 18, 2026",notes:["reworked Jonathan Joestar with a bare-handed Hamon fisticuff base moveset (Sunlight Yellow OD, Zoom Punch, Scarlet Overdrive, Turquoise Blue OD) and temporary Luck & Pluck sword form on [R]","added 2 new full-kit Uniques (Scarlet Overdrive Juggernaut & Heir of Luck & Pluck) plus 5 reworked skill Legendaries ([Z], [X], [C], [V], [R])"]},{ver:"v11.2",date:"Dec 18, 2026",notes:["rebalanced wave scaling so regular wave vampires and snipers no longer overwhelm you by Wave 8 (cut sniper spawn rate to 14%, lowered grunt HP/damage scaling, and slowed sniper shots)","buffed actual bosses (+35% HP, +20% DMG) so boss fights are the true threat","gated Tester Tools (Boss Arena & Bug Backlog) behind Dev Mode so public GitHub players get the clean release"]},{ver:"v11.1",date:"Dec 18, 2026",notes:["added permanent Stand Arrows victory currency earned whenever you beat a full Part Arc (+3) or Full Saga (+10)","added persistent Stand Arrows & Wins counter badge on the main menu"]},{ver:"v11.0",date:"Dec 18, 2026",notes:["added automatic player save data (save_system.js) so refreshing or closing the page preserves your wave, fighter, upgrades, stats, and Lira","added a CONTINUE RUN banner on the main menu to jump right back into your saved run"]},{ver:"v10.9",date:"Dec 18, 2026",notes:["added an always-on Golden Stand Arrow cursor that tracks pointer & touch events across Chromebooks, phones, and desktop","added Custom Keybind Settings (KEYBINDS button) so you can remap M1, Barrage, Skills, Time Stop, Dash & Block","lowered Common shop card prices to 16-18 Lira and fixed Boss Lira drops so bosses actually drop big Lira bounties"]},{ver:"v10.8",date:"Dec 16, 2026",notes:["added Heritage-for-the-Future arcade combat HUD with live fighter mini-portrait, slanted HP/Stamina gauges, bottom skill keycap dock, and top boss HP bar with phase markers","created dedicated cards/card_models.js module for custom Tarot upgrade card illustrations","improved Part 1 wagon spawns with incoming edge warning arrows & scaled wagons to 1.45x"]},{ver:"v10.7",date:"Dec 16, 2026",notes:["overhauled main menu & panels with JoJo manga halftone frames & Capcom arcade styling","added live animated full-character + full-Stand mini-portraits on fighter cards","upgraded shop & index cards into Tarot Arcana frames with top art/model slots"]},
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