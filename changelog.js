window.GAME_CHANGELOG = [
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
  document.body.appendChild(b);
});