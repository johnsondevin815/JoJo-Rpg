(() => {
  const PARTS = new Array(
    { id: "part1", name: "PART I: PHANTOM BLOOD" },
    { id: "part2", name: "PART II: BATTLE TENDENCY" },
    { id: "part3", name: "PART III: STARDUST CRUSADERS" },
    { id: "part4", name: "PART IV: DIAMOND IS UNBREAKABLE" },
  { id: "part5", name: "PART V: GOLDEN WIND" }
  );
  const TIERS = new Array(
    { id: "easy", lbl: "EASY", rim0: "#451a03", rim1: "#b45309",
      rim2: "#f59e0b", hi: "#fde68a", bg: "#1c1008", sym: "#fbbf24" },
    { id: "medium", lbl: "MED", rim0: "#082f49", rim1: "#0284c7",
      rim2: "#38bdf8", hi: "#e0f2fe", bg: "#081a2e", sym: "#7dd3fc" },
    { id: "hard", lbl: "HARD", rim0: "#7f1d1d", rim1: "#eab308",
      rim2: "#fef08a", hi: "#ffffff", bg: "#270a1e", sym: "#f43f5e" }
  );
  const LOCK = { rim0: "#05070e", rim1: "#1e293b", rim2: "#334155",
    hi: "#475569", bg: "#0b0f19", sym: "#1e293b" };

  const _tkMemo = {}; window.bakeJoJoToken = (pid, tidx, unl) => bakeToken(pid, TIERS[tidx || 0], unl !== false); function bakeToken(partId, tierObj, unlocked){ const mk = partId+"_"+tierObj.id+"_"+(unlocked?1:0); if(_tkMemo[mk]) return _tkMemo[mk];
    const pal = unlocked ? tierObj : LOCK;
    const cv = document.createElement("canvas");
    cv.width = 36; cv.height = 36;
    const c = cv.getContext("2d"); c.imageSmoothingEnabled = false;
    const p = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    p(10, 1, 16, 34, pal.rim0); p(1, 10, 34, 16, pal.rim0);
    p(5, 5, 26, 26, pal.rim0); p(3, 7, 30, 22, pal.rim0); p(7, 3, 22, 30, pal.rim0);
    p(10, 2, 16, 32, pal.rim1); p(2, 10, 32, 16, pal.rim1);
    p(6, 6, 24, 24, pal.rim1); p(4, 8, 28, 20, pal.rim1); p(8, 4, 20, 28, pal.rim1);
    p(10, 3, 16, 2, pal.rim2); p(3, 10, 2, 16, pal.rim2);
    p(6, 6, 4, 4, pal.hi); p(11, 2, 14, 1, pal.hi);
    p(10, 7, 16, 22, pal.bg); p(7, 10, 22, 16, pal.bg); p(8, 8, 20, 20, pal.bg);
    if(unlocked && tierObj.id === "hard"){
      p(8, 8, 2, 2, "#c084fc"); p(26, 8, 2, 2, "#c084fc");
      p(8, 26, 2, 2, "#f43f5e"); p(26, 26, 2, 2, "#f43f5e");
    }
    const sc = pal.sym, hi = unlocked ? pal.hi : "#334155", dk = "#05070e";
    if(partId === "part1" || partId === "part2"){
      p(14, 8, 8, 2, sc); p(12, 10, 12, 15, sc); p(13, 25, 10, 2, sc); p(15, 27, 6, 1, sc);
      p(17, 8, 2, 14, hi); p(13, 15, 3, 2, dk); p(20, 15, 3, 2, dk);
      if(unlocked){ p(14, 15, 1, 1, "#ef4444"); p(21, 15, 1, 1, "#ef4444"); }
      p(15, 23, 6, 2, dk); p(15, 23, 1, 4, hi); p(20, 23, 1, 4, hi);
      if(partId === "part1"){
        p(13, 10, 3, 1, dk); p(13, 10, 1, 3, dk); p(13, 12, 2, 1, dk);
        p(12, 18, 2, 1, dk); p(21, 19, 2, 1, dk);
      } else {
        p(16, 9, 4, 5, unlocked ? "#ef4444" : hi); p(17, 14, 2, 1, unlocked ? "#dc2626" : hi);
        if(unlocked){ p(17, 10, 2, 1, "#fef08a"); p(18, 9, 1, 3, "#fef08a"); }
      }
    } else if(partId === "part3"){
      p(14, 9, 8, 1, sc); p(11, 11, 14, 14, sc); p(14, 26, 8, 1, sc);
      p(13, 13, 10, 10, hi); p(14, 13, 1, 5, pal.bg); p(16, 12, 1, 6, pal.bg);
      p(18, 12, 1, 6, pal.bg); p(20, 13, 1, 5, pal.bg); p(12, 17, 2, 3, pal.bg);
    } else if(partId === "part4"){
      p(17, 7, 2, 2, hi); p(17, 27, 2, 2, hi); p(7, 17, 2, 2, hi); p(27, 17, 2, 2, hi);
      p(10, 10, 2, 2, sc); p(24, 10, 2, 2, sc); p(10, 24, 2, 2, sc); p(24, 24, 2, 2, sc);
      p(14, 10, 2, 3, hi); p(20, 10, 2, 3, hi); p(14, 12, 8, 7, sc); p(15, 19, 6, 4, sc);
      p(15, 15, 2, 2, dk); p(19, 15, 2, 2, dk); p(17, 18, 2, 1, dk); p(16, 21, 4, 1, dk);
      p(11, 18, 1, 4, hi); p(12, 21, 2, 2, hi); p(24, 18, 1, 4, hi); p(22, 21, 2, 2, hi);
  } else if(partId === "part5"){
    const gd = hi, rd = unlocked ? (tierObj.id === "hard" ? "#f43f5e" : sc) : sc, bk = dk, sh = unlocked ? (tierObj.id === "medium" ? "#ffffff" : pal.rim2) : hi;
    p(13, 9, 10, 1, gd); p(13, 27, 10, 1, gd);
    p(11, 10, 14, 1, gd); p(11, 26, 14, 1, gd);
    p(10, 11, 16, 15, gd);
    p(11, 11, 14, 3, bk); p(13, 11, 2, 2, rd); p(21, 11, 2, 2, rd); p(17, 12, 2, 1, gd);
    p(11, 14, 14, 1, gd);
    p(11, 15, 14, 11, rd); p(18, 15, 1, 11, gd); p(12, 16, 1, 2, sh);
    p(16, 16, 2, 1, gd); p(19, 16, 2, 1, gd); p(15, 17, 7, 2, gd); p(16, 19, 5, 1, gd);
    p(16, 17, 2, 2, bk); p(19, 17, 2, 2, bk); p(17, 19, 3, 1, bk);
    p(11, 17, 2, 3, bk); p(23, 17, 2, 3, bk);
    p(14, 21, 2, 2, bk); p(20, 21, 2, 2, bk);
    p(13, 24, 2, 2, bk); p(21, 24, 2, 2, bk);
    }
    return (_tkMemo[mk] = cv.toDataURL("image/png"));
  }

  const SKEY = "jojo_part_tokens_v1";
  function loadTokens(){ try{ return JSON.parse(localStorage.getItem(SKEY) || "{}"); }catch(e){ return {}; } }
  function saveTokens(o){ try{ localStorage.setItem(SKEY, JSON.stringify(o)); }catch(e){} }

  function renderTokenRack(){
    const menu = document.getElementById("screen-menu"); if(!menu) return;
    let box = document.getElementById("jojo-token-rack");
    if(!box){
      box = document.createElement("div"); box.id = "jojo-token-rack";
      box.style.cssText = "position:fixed;left:12px;top:52px;z-index:85;" +
        "background:rgba(11,15,29,0.92);border:3px solid #ca8a04;" +
        "box-shadow:4px 4px 0 #05070e,inset 0 0 0 2px #05070e;" +
        "padding:16px 18px;display:flex;flex-direction:column;gap:13px;";
      menu.appendChild(box);
    }
    box.style.display = menu.classList.contains("hidden") ? "none" : "flex";
    const data = loadTokens();
    let html = '<div style="display:flex;justify-content:space-around;' +
      'font-family:\'Press Start 2P\',monospace;font-size:10.5px;' +
      'color:#fde047;letter-spacing:0.5px;padding-bottom:2px;' +
      'border-bottom:1px solid #334155;">' +
      '<span>EASY</span><span>MED</span><span>HARD</span></div>';
    PARTS.forEach(pt => {
      html += '<div style="display:flex;gap:14px;align-items:center;">';
      TIERS.forEach(tr => {
        const k = pt.id + "_" + tr.id, unl = !!data[k];
        const src = bakeToken(pt.id, tr, unl);
        const glow = !unl ? "opacity:0.68;" : (tr.id === "hard" ?
          "filter:drop-shadow(0 0 5px rgba(250,204,21,0.75));" :
          (tr.id === "medium" ? "filter:drop-shadow(0 0 4px rgba(56,189,248,0.55));" : ""));
        const tip = pt.name + " — " + tr.lbl + (unl ? " [UNLOCKED]" : " [LOCKED]");
        html += '<img data-tk="' + k + '" title="' + tip + '" src="' + src +
          '" style="width:54px;height:54px;image-rendering:pixelated;' +
          'cursor:help;' + glow + '" />';
      });
      html += '</div>';
    });
    box.innerHTML = html;
    
  }

  function grantPartToken(){ try{ const diff = (typeof getJojoDifficulty==="function"?getJojoDifficulty().id:"easy")||"easy"; const _ra = (typeof selectedArc!=="undefined"&&selectedArc?selectedArc.id:1); const rawAid = typeof _ra==="number"?("part"+_ra):String(_ra); const aid = rawAid.indexOf("part5")===0 ? "part5" : rawAid; const cur = loadTokens(); if(aid==="saga"||aid==="marathon"){ cur["part1_"+diff]=true; cur["part2_"+diff]=true; cur["part3_"+diff]=true; cur["part4_"+diff]=true; cur["part5_"+diff]=true; } else if(PARTS.some(x=>x.id===aid)){ cur[aid+"_"+diff]=true; } saveTokens(cur); renderTokenRack(); }catch(e){} } setInterval(() => { if(typeof window.awardVictoryCurrency==="function" && !window.awardVictoryCurrency._tokWrapped){ const orig = window.awardVictoryCurrency; window.awardVictoryCurrency = function(){ const pre = typeof state!=="undefined" && state && state._victoryRewarded; const r = orig.apply(this, arguments); if(!pre) grantPartToken(); return r; }; window.awardVictoryCurrency._tokWrapped = true; } }, 300);
  setInterval(renderTokenRack, 500);
})();
















