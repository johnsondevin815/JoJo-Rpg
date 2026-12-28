/* ============================================================================
   JOJO-RPG CHARACTER EVOLUTIONS (Part 4 Jotaro & Kosaku Kawajiri Kira)
   ============================================================================ */
window.JoJoEvolutions = (() => {
  const KEY = "jojo_evolutions_v1";
  let data = { jotaro: { prog: 0, unlocked: false, active: false }, kira: { prog: 0, unlocked: false, active: false } };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && p.jotaro) Object.assign(data.jotaro, p.jotaro);
      if (p && p.kira) Object.assign(data.kira, p.kira);
    }
  } catch (e) {}

  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }

  const DEFS = {
    jotaro: {
      goal: 1,
      objText: "Defeat DIO (The World) in Part 3 as Jotaro",
      evoName: "Jotaro Kujo (Part 4)",
      evoStand: "Star Platinum: The World",
      evoColor: "#38bdf8",
      btnEvolve: "EVOLVE: PART 4",
      btnRevert: "REVERT: PART 3"
    },
    kira: {
      goal: 200,
      objText: "Get 200 Bomb Detonation Kills in Real Waves (No Dummy)",
      evoName: "Kosaku Kawajiri",
      evoStand: "Killer Queen: Bites the Dust",
      evoColor: "#f472b6",
      btnEvolve: "EVOLVE: BITES THE DUST",
      btnRevert: "REVERT: KIRA"
    }
  };

  function isEvolved(id) { return !!(data[id] && data[id].unlocked && data[id].active); }

  function addProgress(id, amt = 1) {
    const st = data[id], df = DEFS[id];
    if (!st || !df || st.unlocked) return;
    const prev = st.prog || 0;
    st.prog = Math.min(df.goal, prev + amt);
    if (st.prog < df.goal && Math.floor(st.prog / 25) > Math.floor(prev / 25) && typeof addFloater === "function" && typeof state !== "undefined" && state.player) {
      addFloater(state.player.x, state.player.y - 46, "EVOLUTION QUEST: " + st.prog + "/" + df.goal + " BOMB KILLS", df.evoColor);
    }
    if (st.prog >= df.goal) {
      st.unlocked = true;
      if (typeof state === "undefined" || state.mode === "menu") st.active = true;
      if (typeof addFloater === "function" && typeof state !== "undefined" && state.player) {
        addFloater(state.player.x, state.player.y - 54, "EVOLUTION UNLOCKED (EQUIP ON MENU): " + df.evoName.toUpperCase() + "!!", df.evoColor);
      }
      if (typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("wave");
    }
    save();
  }

  function syncCharDef(id) {
    if (typeof CHARACTERS === "undefined" || !CHARACTERS[id]) return;
    const ch = CHARACTERS[id], ev = isEvolved(id);
    if (!ch._baseSnap) {
      ch._baseSnap = {
        name: ch.name, standName: ch.standName, color: ch.color, accent: ch.accent,
        xName: ch.skills.X.name, cName: ch.skills.C.name, vName: ch.skills.V.name, vCd: ch.skills.V.cd, rName: ch.skills.R.name
      };
    }
    const b = ch._baseSnap;
    if (id === "jotaro") {
      ch.name = ev ? "Jotaro Kujo (Part 4)" : b.name;
      ch.standName = ev ? "Star Platinum: The World" : b.standName;
      ch.color = ev ? "#e0f2fe" : b.color;
      ch.accent = ev ? "#38bdf8" : b.accent;
      ch.skills.X.name = ev ? "Steel Bearing Flick" : b.xName;
      ch.skills.V.cd = ev ? +(b.vCd * 0.80).toFixed(2) : b.vCd;
    } else if (id === "kira") {
      ch.name = ev ? "Kosaku Kawajiri" : b.name;
      ch.standName = ev ? "Killer Queen: Bites the Dust" : b.standName;
      ch.color = ev ? "#f472b6" : b.color;
      ch.accent = ev ? "#e879f9" : b.accent;
      ch.skills.X.name = ev ? "Stray Cat Air-Bubble" : b.xName;
      ch.skills.C.name = ev ? "Skull-Smash Beatdown" : b.cName;
      ch.skills.R.name = ev ? "Bites the Dust" : b.rName;
    }
  }

  function toggle(id) {
    const st = data[id];
    if (!st || !st.unlocked) return;
    st.active = !st.active;
    syncCharDef(id);
    save();
    if (typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("buy");
    if (typeof renderMenuSelectors === "function") renderMenuSelectors();
  }

  function syncAll() { syncCharDef("jotaro"); syncCharDef("kira"); }

  function renderCardControl(ch, el) {
    const df = DEFS[ch.id], st = data[ch.id];
    if (!df || !st) return null;
    if (!st.unlocked) {
      const pct = Math.min(100, Math.round(((st.prog || 0) / df.goal) * 100));
      return el("div", { style: "margin-top:7px;padding:6px 8px;border-radius:7px;background:linear-gradient(90deg,rgba(30,27,75,0.92),rgba(15,23,42,0.95));border:1.5px solid " + df.evoColor + "88;box-shadow:0 0 10px " + df.evoColor + "22;" }, [
        el("div", { style: "display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:3px;" }, [
          el("span", { style: "font-size:10px;font-weight:900;letter-spacing:0.4px;color:" + df.evoColor + ";", text: "EVOLUTION AVAILABLE -> " + df.evoName.toUpperCase() }),
          el("span", { style: "font-size:10px;font-weight:900;padding:1px 6px;border-radius:4px;background:" + df.evoColor + "22;color:" + df.evoColor + ";border:1px solid " + df.evoColor + "55;", text: (st.prog || 0) + " / " + df.goal })
        ]),
        el("div", { style: "font-size:10px;font-weight:700;color:#e2e8f0;margin-bottom:4px;", text: "QUEST: " + df.objText }),
        el("div", { style: "height:6px;border-radius:3px;background:#090d16;overflow:hidden;border:1px solid rgba(255,255,255,0.08);" }, [
          el("div", { style: "width:" + pct + "%;height:100%;background:linear-gradient(90deg,#facc15," + df.evoColor + ");transition:width 0.25s;" })
        ])
      ]);
    }
    const ev = st.active;
    return el("div", { style: "margin-top:7px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:7px;background:linear-gradient(90deg,rgba(30,27,75,0.95),rgba(15,23,42,0.95));border:1.5px solid " + df.evoColor + ";box-shadow:0 0 12px " + df.evoColor + "33;" }, [
      el("div", { style: "display:flex;flex-direction:column;" }, [
        el("span", { style: "font-size:10px;font-weight:900;color:" + df.evoColor + ";", text: ev ? ("EVOLVED: " + df.evoName.toUpperCase()) : ("EVOLUTION UNLOCKED (EQUIP ON MENU): " + df.evoName.toUpperCase()) }),
        el("span", { style: "font-size:9px;font-weight:700;color:#cbd5e1;", text: ev ? "Click button to switch back to Base Form" : "Click button to transform into Evolved Form" })
      ]),
      el("button", {
        style: "padding:4px 10px;border-radius:6px;border:1.5px solid " + df.evoColor + ";background:" + (ev ? "#1e293b" : df.evoColor) + ";color:" + (ev ? df.evoColor : "#090d16") + ";font-size:10px;font-weight:900;cursor:pointer;white-space:nowrap;",
        text: ev ? df.btnRevert : df.btnEvolve,
        onClick: (e) => { e.stopPropagation(); toggle(ch.id); }
      })
    ]);
  }

  return { isEvolved, addProgress, toggle, syncAll, renderCardControl, _data: data, _save: save };
})();







