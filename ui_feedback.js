const PLAYER_BUG_INBOX_URL = "https://google.com";
function saveFeedbackToBacklog(imgUrl) { if (!window.IS_DEV_MODE) return;
  const note = prompt("Tester Feedback Note (saved to Backlog):", "");
  if (note === null) return;
  const list = JSON.parse(localStorage.getItem("jojo_tester_backlog") || "[]");
  list.unshift({ time: new Date().toLocaleString(), wave: state.wave || 1, char: selectedChar ? selectedChar.name : "N/A", note: note || "(No note)", img: imgUrl });
  const trimmed = list.slice(0, 100);
  while (trimmed.length) { try { localStorage.setItem("jojo_tester_backlog", JSON.stringify(trimmed)); break; } catch (err) { trimmed.pop(); } }
  addFloater(canvas.width * 0.5, 95, "SENT TO DEV BACKLOG!", "#38bdf8");
  fetch(PLAYER_BUG_INBOX_URL, { method: "POST", mode: "no-cors", body: JSON.stringify({ wave: state.wave || 1, char: selectedChar ? selectedChar.name : "N/A", note: note || "(No note)", img: imgUrl }) }).catch(() => {});
}
async function fetchPlayerBugInbox() {
  const st = document.getElementById("fb-inbox-status");
  if (st) st.textContent = "Fetching player reports...";
  try {
    const res = await fetch(PLAYER_BUG_INBOX_URL, { redirect: "follow" });
    const remote = await res.json();
    if (!Array.isArray(remote)) { if (st) st.textContent = "Invalid response from inbox."; return; }
    const local = JSON.parse(localStorage.getItem("jojo_tester_backlog") || "[]");
    const map = new Map();
    [...local, ...remote.map(r => ({ ...r, note: "[PLAYER] " + (r.note || "(No note)") }))].forEach(it => map.set((it.time || "") + (it.note || ""), it));
    localStorage.setItem("jojo_tester_backlog", JSON.stringify(Array.from(map.values()).slice(0, 120)));
    openFeedbackBacklogModal(); openFeedbackBacklogModal();
    const st2 = document.getElementById("fb-inbox-status");
    if (st2) st2.textContent = "Loaded " + remote.length + " player report(s) from Google Sheet!";
  } catch (e) { if (st) st.textContent = "Fetch error: " + (e && e.message ? e.message : e); }
}
function openFeedbackBacklogModal() { if (!window.IS_DEV_MODE) return;
  let m = document.getElementById("fb-backlog-modal");
  if (m) { m.remove(); return; }
  const list = JSON.parse(localStorage.getItem("jojo_tester_backlog") || "[]");
  m = document.createElement("div"); m.id = "fb-backlog-modal";
  m.style.cssText = "position:fixed;inset:0;z-index:10000;background:rgba(9,13,22,0.88);display:flex;align-items:center;justify-content:center;font-family:sans-serif;";
  const rows = list.length ? list.map((it, i) => `<div style="background:#1e293b;border:1px solid #38bdf8;border-radius:8px;padding:10px;margin-bottom:10px;color:#f8fafc;"><div style="display:flex;justify-content:space-between;font-size:12px;color:#7dd3fc;margin-bottom:4px;"><b>#${list.length - i} • W${it.wave} (${it.char})</b><span>${it.time}</span></div><div style="font-size:13px;margin-bottom:6px;">${it.note}</div><img src="${it.img}" style="width:100%;max-height:220px;object-fit:contain;border-radius:6px;border:1px solid #334155;"/></div>`).join("") : "<div style=\"color:#94a3b8;padding:20px;text-align:center;\">No feedback clips yet. Press F8 during gameplay to capture a 4-frame clip + note!</div>";
  m.innerHTML = `<div style="width:680px;max-width:92vw;max-height:84vh;overflow-y:auto;background:#0f172a;border:2px solid #f59e0b;border-radius:12px;padding:16px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span style="color:#facc15;font-weight:900;font-size:16px;">TESTER FEEDBACK BACKLOG (${list.length})</span><div><button onclick="fetchPlayerBugInbox()" style="padding:5px 10px;background:#0284c7;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-right:6px;">PLAYER INBOX</button><button onclick="localStorage.removeItem('jojo_tester_backlog');openFeedbackBacklogModal();openFeedbackBacklogModal();" style="padding:5px 10px;background:#991b1b;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-right:6px;">CLEAR ALL</button><button onclick="document.getElementById('fb-backlog-modal').remove()" style="padding:5px 10px;background:#334155;color:#fff;border:none;border-radius:6px;cursor:pointer;">CLOSE</button></div></div><div id="fb-inbox-status" style="font-size:12px;color:#7dd3fc;margin-bottom:10px;min-height:16px;"></div>${rows}</div>`;
  document.body.appendChild(m);
}