(function(){
  const m = (a, b) => a * b;
  const _ge = { petals:new Array(), vipers:new Array(), bolts:new Array(), trees:new Array(), souls:new Map(), petalCd:0, rush:null, frog:null, graft:null, palm:null, muda7:null };
  function isGiornoSel(){ return !!(typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "giorno"); }
  function spawnGePetals(x, y, cnt, spd){
    const cols = new Array("#fde047", "#facc15", "#4ade80", "#f472b6");
    for(let i = 0; i < cnt; i++){ const a = m(Math.random(), 6.283), v = m(spd, 0.4 + m(Math.random(), 0.7)); _ge.petals.push({ x:x, y:y, vx:m(Math.cos(a), v), vy:m(Math.sin(a), v), r:3 + m(Math.random(), 2.5), rot:a, col:cols[i % 4], life:0.65, maxL:0.65 }); }
  }
  window.onGiornoM1Swing = function(p, step, range){
    if(!p || !isGiornoSel()) return;
    const a = p.angle || 0, hx = p.x + m(Math.cos(a), 36), hy = p.y + m(Math.sin(a), 36);
    spawnGePetals(hx, hy, step === 3 ? 10 : 4, step === 3 ? 190 : 110);
    if(step === 3 && _ge.petalCd <= 0){
      _ge.petalCd = 3.5;
      if(p.stamina != null) p.stamina = Math.min(typeof getPlayerMaxStam === "function" ? getPlayerMaxStam() : 126, p.stamina + 4);
    }
  };
  window.handleGiornoSkill = function(key, sk, p, ang){
    if(!p || !isGiornoSel() || _ge.muda7) return false;
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    if(key === "Z"){
      const rk = st.l_giorno_z || 0;
      _ge.rush = { t:0, maxT:1.25 + m(rk, 0.22), hitT:0, ang:ang, dmg:Math.max(4, Math.round(m(p.dmg || 16, 0.52))) };
      p.barrageTimer = _ge.rush.maxT; return true;
    }
    if(key === "X"){
      const rk = st.l_giorno_x || 0;
      _ge.frog = { t:0, maxT:1.15 + m(rk, 0.25), startHp:p.hp, reflected:false, rk:rk };
      if(typeof addFloater === "function") addFloater(p.x, p.y - 38, "LIFE-GIVER FROG!", "#4ade80"); return true;
    }
    if(key === "C"){
      const rk = st.l_giorno_c || 0, tx = p.x + m(Math.cos(ang), 76), ty = p.y + m(Math.sin(ang), 76);
      _ge.trees.push({ x:tx, y:ty, t:0, maxT:3.2 + m(rk, 0.5), erupted:false, healCd:0.8, rk:rk, prop:null });
      p.invuln = Math.max(p.invuln || 0, 0.36); return true;
    }
    if(key === "V"){
      const rk = st.l_giorno_v || 0;
      const kMap = (typeof keys !== "undefined" && keys) ? keys : {};
      const keyMove = !!(kMap.KeyW || kMap.KeyA || kMap.KeyS || kMap.KeyD || kMap.ArrowUp || kMap.ArrowDown || kMap.ArrowLeft || kMap.ArrowRight);
      const moving = keyMove || Math.hypot(p.vx || 0, p.vy || 0) > 20;
      if(!moving){
        _ge.graft = { t:0, maxT:0.65, startHp:p.hp, ox:p.x, oy:p.y, heal:17 + m(rk, 5) };
        if(typeof addFloater === "function") addFloater(p.x, p.y - 38, "LADYBUG GRAFT...", "#38bdf8");
      } else {
        _ge.palm = { t:0, maxT:0.32, ang:ang, hit:false, rk:rk, bonus:(st.uq_giorno_lifeshot ? 1.4 : 0) };
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
      }
      return true;
    }
    if(key === "R"){
      if((p.ult || 0) < 100) return false;
      p.ult = 0; const has7 = !!(st.uq_giorno_7page);
      _ge.muda7 = { t:0, grabT:0.52, maxT:(has7 ? 6.85 : 6.25), ang:ang, target:null, hitT:0, page:1, wryDone:false, finished:false, has7:has7 };
      if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "GOLD EXPERIENCE!!", "#fde047"); return true;
    }
    return false;
  };
  function dealGeHit(en, dmg, stunDur, kbF, ang){
    if(!en || en.hp <= 0) return;
    if(typeof damageEnemy === "function") damageEnemy(en, dmg, false, kbF || 0, ang || 0);
    else en.hp = Math.max(0, en.hp - dmg);
    if(stunDur > 0) en.stun = Math.max(en.stun || 0, stunDur);
  }
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    if(_ge.petalCd > 0) _ge.petalCd = Math.max(0, _ge.petalCd - sDt);
    for(let i = _ge.petals.length - 1; i >= 0; i--){ const pt = _ge.petals[i]; pt.x += m(pt.vx, sDt); pt.y += m(pt.vy, sDt); pt.life -= sDt; if(pt.life <= 0) _ge.petals.splice(i, 1); }
    for(let i = _ge.bolts.length - 1; i >= 0; i--){ _ge.bolts[i].t += sDt; if(_ge.bolts[i].t >= _ge.bolts[i].maxT) _ge.bolts.splice(i, 1); }
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, ens = state.enemies || new Array(), dMult = (state.stats && state.stats.dmgMult) || 1;
    // 1. [Z] MUDA MUDA Rush + Sunburst Finisher
    if(_ge.rush){
      const r = _ge.rush; r.t += sDt; r.ang = p.angle || r.ang; r.hitT -= sDt;
      if(r.hitT <= 0){
        r.hitT = 0.085; const ca = Math.cos(r.ang), sa = Math.sin(r.ang), hx = p.x + m(ca, 52), hy = p.y + m(sa, 52);
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("barrage"); }catch(e){} }
        if(state.effects) state.effects.push({ type:"barrage_hit", x:p.x + m(ca, 24), y:p.y + m(sa, 24), tx:hx, ty:hy, angle:r.ang, heavy:false, color:"#facc15", life:0.15, maxLife:0.15 });
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= 58) dealGeHit(e, Math.round(m(r.dmg, dMult)), 0.12, 45, r.ang); });
      }
      if(r.t >= r.maxT){
        const hx = p.x + m(Math.cos(r.ang), 58), hy = p.y + m(Math.sin(r.ang), 58);
        spawnGePetals(hx, hy, 14, 240); state.shake = Math.max(state.shake || 0, 12);
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= 72) dealGeHit(e, Math.round(m(26, dMult)), 0.35, 320, r.ang); });
        _ge.rush = null;
      }
    }
    // 2. [X] Life-Giver Frog Damage-Reflect Counter (Or Viper Lunge If Unhit!)
    if(_ge.frog){
      const fg = _ge.frog; fg.t += sDt;
      const eProj = (state.projectiles || new Array()).find(pr => pr && !pr.fromPlayer && Math.hypot(pr.x - p.x, pr.y - p.y) <= 44);
      if(p.hp < fg.startHp || eProj){
        p.hp = Math.max(p.hp, fg.startHp); p.invuln = 0.55; if(eProj) eProj.life = 0;
        let near = null, bestD = 9999;
        ens.forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - p.x, e.y - p.y); if(d < bestD){ bestD = d; near = e; } } });
        if(near){
          const rDmg = Math.round(m(78 + m(fg.rk, 22), dMult)), ra = Math.atan2(near.y - p.y, near.x - p.x);
          _ge.bolts.push({ x1:p.x, y1:p.y, x2:near.x, y2:near.y, t:0, maxT:0.38 });
          dealGeHit(near, rDmg, 1.35, 420, ra); state.shake = 18;
          if(typeof addFloater === "function") addFloater(near.x, near.y - 42, "LIFE REFLECTED! -" + rDmg, "#fde047");
        }
        _ge.frog = null;
      } else if(fg.t >= fg.maxT){
        const a = p.angle || 0;
        _ge.vipers.push({ x:p.x + m(Math.cos(a), 24), y:p.y + m(Math.sin(a), 24), ang:a, spd:480, dmg:Math.round(m(44 + m(fg.rk, 12), dMult)), life:2.2 });
        _ge.frog = null;
      }
    }
    // 3. [C] Overgrown Tree Eruption & [V] Stationary Heal vs. Moving Life-Shot Palm!
    for(let i = _ge.trees.length - 1; i >= 0; i--){
      const tr = _ge.trees[i]; tr.t += sDt;
      if(!tr.erupted && tr.t >= 0.16){
        tr.erupted = true; state.shake = 16; spawnGePetals(tr.x, tr.y, 18, 260);
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - tr.x, e.y - tr.y) <= 104) dealGeHit(e, Math.round(m(56 + m(tr.rk, 14), dMult)), 0.95, 380, Math.atan2(e.y - tr.y, e.x - tr.x)); });
        if(state.props){ tr.prop = { kind:"ge_life_tree", x:tr.x, y:tr.y, r:28, hp:160, maxHp:160, mass:99, col:"#16a34a", mat:"wood", vx:0, vy:0, rot:0, hitFlash:0, isFixed:true }; state.props.push(tr.prop); }
      }
      if(tr.rk > 0 && Math.hypot(p.x - tr.x, p.y - tr.y) <= 115){ tr.healCd -= sDt; if(tr.healCd <= 0){ tr.healCd = 0.9; if(typeof healPlayer === "function") healPlayer(3 + tr.rk); else p.hp = Math.min(typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120, p.hp + 3 + tr.rk); } }
      if(tr.t >= tr.maxT){ if(tr.prop && state.props){ const idx = state.props.indexOf(tr.prop); if(idx >= 0) state.props.splice(idx, 1); } _ge.trees.splice(i, 1); }
    }
    if(_ge.graft){
      const gr = _ge.graft; gr.t += sDt; p.x = gr.ox; p.y = gr.oy; p.vx = 0; p.vy = 0;
      if(p.hp < gr.startHp){ if(typeof addFloater === "function") addFloater(p.x, p.y - 38, "GRAFT INTERRUPTED!", "#ef4444"); _ge.graft = null; }
      else if(gr.t >= gr.maxT){
        if(typeof healPlayer === "function") healPlayer(gr.heal); else p.hp = Math.min(typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120, p.hp + gr.heal);
        p._kcBleedT = 0; p.bleedTimer = 0; spawnGePetals(p.x, p.y, 14, 180);
        if(typeof addFloater === "function") addFloater(p.x, p.y - 40, "+" + gr.heal + " LADYBUG GRAFT!", "#4ade80");
        _ge.graft = null;
      }
    }
    if(_ge.palm){
      const pm = _ge.palm; pm.t += sDt;
      p.x += m(Math.cos(pm.ang), m(440, sDt)); p.y += m(Math.sin(pm.ang), m(440, sDt));
      if(!pm.hit){
        const hitE = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= 58);
        if(hitE){
          pm.hit = true; dealGeHit(hitE, Math.round(m(50 + m(pm.rk, 12), dMult)), 0.35, 220, pm.ang);
          _ge.souls.set(hitE, { t:2.6 + pm.bonus, maxT:2.6 + pm.bonus, ox:hitE.x, oy:hitE.y });
          if(typeof healPlayer === "function") healPlayer(8); else p.hp = Math.min(typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120, p.hp + 8);
          spawnGePetals(hitE.x, hitE.y, 16, 220);
          if(typeof addFloater === "function") addFloater(hitE.x, hitE.y - 42, "SENSORY OVERLOAD!!", "#fde047");
        }
      }
      if(pm.t >= pm.maxT) _ge.palm = null;
    }
    // Step Homing Vipers & Out-of-Body Sensory-Overload Souls!
    for(let i = _ge.vipers.length - 1; i >= 0; i--){
      const vp = _ge.vipers[i]; vp.life -= sDt;
      let near = null, bd = 420; ens.forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - vp.x, e.y - vp.y); if(d < bd){ bd = d; near = e; } } });
      if(near){ const ta = Math.atan2(near.y - vp.y, near.x - vp.x); let df = ta - vp.ang; while(df > 3.1416) df -= 6.2832; while(df < -3.1416) df += 6.2832; vp.ang += m(df, Math.min(1, m(7, sDt))); }
      vp.x += m(Math.cos(vp.ang), m(vp.spd, sDt)); vp.y += m(Math.sin(vp.ang), m(vp.spd, sDt));
      const hitV = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - vp.x, e.y - vp.y) <= (e.r || 18) + 16);
      if(hitV){ dealGeHit(hitV, vp.dmg, 0.30, 140, vp.ang); spawnGePetals(vp.x, vp.y, 10, 180); vp.life = 0; }
      if(vp.life <= 0) _ge.vipers.splice(i, 1);
    }
    _ge.souls.forEach((sl, en) => {
      if(!en || en.hp <= 0){ _ge.souls.delete(en); return; }
      sl.t -= sDt; en.vx = m(en.vx || 0, 0.74); en.vy = m(en.vy || 0, 0.74);
      if(sl.t <= 0) _ge.souls.delete(en);
    });
    // 4. [R] ULTIMATE: FULL ~6.5-SECOND 7-PAGE MUDA BEATDOWN ("MUDA -> WRYYYYYY -> SUNBURST FINISHER")!
    if(_ge.muda7){
      const md = _ge.muda7; md.t += sDt; p.invuln = 0.35;
      if(!md.target){
        if(md.t < md.grabT){
          p.x += m(Math.cos(md.ang), m(560, sDt)); p.y += m(Math.sin(md.ang), m(560, sDt));
          const got = ens.find(e => e && e.hp > 0 && e.faction !== "p5_sard_frog" && Math.hypot(e.x - p.x, e.y - p.y) <= 74);
          if(got){ md.target = got; md.t = md.grabT; md.ox = p.x; md.oy = p.y; _ge.souls.set(got, { t:7.0, maxT:7.0, ox:got.x, oy:got.y }); state.shake = 18; if(typeof addFloater === "function") addFloater(got.x, got.y - 48, "7-PAGE MUDA!!", "#fde047"); }
        } else { _ge.muda7 = null; }
      } else {
        const tg = md.target, ca = Math.cos(md.ang), sa = Math.sin(md.ang);
        p.x = md.ox; p.y = md.oy; p.vx = 0; p.vy = 0; p.angle = md.ang;
        const bt = md.t - md.grabT, bDur = md.maxT - md.grabT - 0.55;
        md.page = Math.min(7, Math.max(1, Math.floor(m(bt / Math.max(0.5, bDur), 6)) + 1));
        const isWry = (bt >= 1.95 && bt < 3.95);
        if(isWry && !md.wryDone){ md.wryDone = true; state.shake = 26; spawnGePetals(p.x, p.y, 28, 320); if(typeof addFloater === "function") addFloater(p.x, p.y - 54, "WRYYYYYYYYYY!!", "#4ade80"); }
        if(tg && tg.hp > 0 && bt < bDur){
          tg.x = p.x + m(ca, 54); tg.y = p.y + m(sa, 54); tg.vx = 0; tg.vy = 0; tg.stun = 0.4; tg.attackCd = 2.0;
          p.barrageTimer = 0.2; md.hitT -= sDt;
          const rate = isWry ? 0.046 : (bt >= 3.95 ? 0.038 : 0.078);
          if(md.hitT <= 0){
            md.hitT = rate; state.shake = Math.max(state.shake || 0, isWry ? 14 : 8);
            if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("barrage"); }catch(e){} }
            const off = m((Math.random() - 0.5), 26), ox = m(-sa, off), oy = m(ca, off);
            if(state.effects) state.effects.push({ type:"barrage_hit", x:p.x + m(ca, 24) + ox, y:p.y + m(sa, 24) + oy, tx:tg.x + ox, ty:tg.y + oy, angle:md.ang, heavy:isWry, color:(isWry ? "#4ade80" : "#facc15"), life:0.15, maxLife:0.15 });
            const tickDmg = Math.max(2, Math.round(m(isWry ? 4.2 : 3.2, dMult)));
            if(tg.hp > tickDmg + 5) dealGeHit(tg, tickDmg, 0.25, 0, md.ang);
          }
        } else if(!md.finished){
          md.finished = true; md.page = 7; state.shake = 36;
          if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
          spawnGePetals(p.x + m(ca, 54), p.y + m(sa, 54), 38, 420);
          if(state.effects) state.effects.push({ type:"sp_mach_ring", x:p.x + m(ca, 48), y:p.y + m(sa, 48), angle:md.ang, r:86, color:"#fde047", life:0.35, maxLife:0.35 });
          if(tg && tg.hp > 0){
            dealGeHit(tg, Math.round(m(96, dMult)), 1.1, 960, md.ang);
            tg.x += m(ca, 110); tg.y += m(sa, 110);
          }
          if(typeof addFloater === "function") addFloater(p.x, p.y - 54, "PAGE 7: MUDA FINISHER!!", "#fde047");
        }
        if(md.t >= md.maxT) _ge.muda7 = null;
      }
    }
  };
  function drawGeArm(ctx, sx, sy, ex, ey, hx, hy){
    const a1 = Math.atan2(ey - sy, ex - sx), a2 = Math.atan2(hy - ey, hx - ex);
    ctx.save(); ctx.lineCap = "round";
    new Array({x1:sx,y1:sy,x2:ex,y2:ey,w:8.6,a:a1},{x1:ex,y1:ey,x2:hx,y2:hy,w:7.8,a:a2}).forEach(sg => {
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = sg.w + 3.0; ctx.beginPath(); ctx.moveTo(sg.x1, sg.y1); ctx.lineTo(sg.x2, sg.y2); ctx.stroke();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = sg.w; ctx.stroke();
      ctx.save(); ctx.translate(m(sg.x1 + sg.x2, 0.5), m(sg.y1 + sg.y2, 0.5)); ctx.rotate(sg.a);
      ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-4, -3); ctx.lineTo(4, 3); ctx.moveTo(-4, 3); ctx.lineTo(4, -3); ctx.stroke();
      ctx.restore();
    });
    ctx.fillStyle = "#fef08a"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx, hy, 4.6, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#9333ea"; ctx.beginPath(); ctx.arc(hx + 1, hy, 2.2, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(angle); ctx.scale(scale || 1, scale || 1);
    const isBarr = !!(barraging || (_ge.muda7 && _ge.muda7.target && !_ge.muda7.finished));
    const p1 = isBarr ? m(Math.sin(m(t, 52)), 13) : m(standExtend || 0, 14);
    drawGeArm(ctx, -1, -19, 9, -20, 21 - (isBarr ? p1 : 0), -10);
    drawGeArm(ctx, -1, 19,  9, 20,  21 + p1, 10);
    if(isBarr){
      ctx.globalAlpha = 0.45;
      for(let g = -1; g <= 1; g += 2){ drawGeArm(ctx, 2, m(g, 15), 16, m(g, 14), 32 + m(Math.cos(m(t, 64) + g), 8), m(g, 5)); }
      ctx.globalAlpha = 1;
    }
    // Burnished-Gold Torso, Umber Harness Straps, Scalloped Amber Wing-Pauldrons & Ladybug Emblems!
    ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.roundRect(-11.5, -19, 23, 38, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.roundRect(-6.5, -13, 13, 26, 5); ctx.fill();
    ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.moveTo(-8,-15); ctx.lineTo(9,15); ctx.moveTo(-8,15); ctx.lineTo(9,-15); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      const py = m(sd, 19.5); ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(-1, py, 8.2, 6.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(-6, py); ctx.lineTo(-14, m(py, 1.25)); ctx.lineTo(-4, m(py, 1.15)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#9333ea"; ctx.beginPath(); ctx.arc(0, py, 3.0, 0, 6.283); ctx.fill();
    });
    // Winged Tear-Ridge Crown Helmet & Glowing Golden-Emerald Stand Eyes!
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(6, 0, 9.0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(13, -3.2); ctx.lineTo(15, 0); ctx.lineTo(13, 3.2); ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.moveTo(3, m(sd, 7.5)); ctx.lineTo(-4, m(sd, 13.5)); ctx.lineTo(8, m(sd, 8.5)); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(11.6, -3.6, 1.9, 0, 6.283); ctx.arc(11.6, 3.6, 1.9, 0, 6.283); ctx.fill();
    ctx.restore();
  };
  // === ANIME-ACCURATE GOLD EXPERIENCE (`image_x2JMIt.png`) & GIORNO (`image_XrWWM_.png`) ===
  function drawAnimeGeArm(ctx, sx, sy, ex, ey, hx, hy){
    const a1 = Math.atan2(ey - sy, ex - sx), a2 = Math.atan2(hy - ey, hx - ex);
    ctx.save(); ctx.lineCap = "round";
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 11.4; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = "#fde68a"; ctx.lineWidth = 8.4; ctx.stroke();
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 10.8; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 7.8; ctx.stroke();
    ctx.fillStyle = "#991b1b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(ex, ey, 4.0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(hx, hy, 4.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7e22ce"; ctx.beginPath(); ctx.arc(hx + 0.8, hy, 2.5, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#090d16"; ctx.fillRect(hx + 0.4, hy - 1.2, 1.1, 1.1); ctx.fillRect(hx + 1.2, hy + 0.3, 1.1, 1.1);
    ctx.restore();
  }
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(angle); ctx.scale(scale || 1, scale || 1);
    const isBarr = !!(barraging || (_ge.muda7 && _ge.muda7.target && !_ge.muda7.finished));
    const p1 = isBarr ? m(Math.sin(m(t, 52)), 13) : m(standExtend || 0, 14);
    drawAnimeGeArm(ctx, -1, -19.5, 9, -20.5, 21 - (isBarr ? p1 : 0), -10);
    drawAnimeGeArm(ctx, -1, 19.5,  9, 20.5,  21 + p1, 10);
    if(isBarr){
      ctx.globalAlpha = 0.46;
      new Array(-1, 1).forEach(g => drawAnimeGeArm(ctx, 2, m(g, 15), 16, m(g, 14), 32 + m(Math.cos(m(t, 64) + g), 8), m(g, 5)));
      ctx.globalAlpha = 1;
    }
    // Champagne-Gold Abdomen, White Hip-Loops, Perforated Amber Chest-Bib, Purple Ladybugs & White Spiral Wings!
    new Array(-1, 1).forEach(sd => { ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(-7, m(sd, 15), 7, 0.4, 2.7); ctx.stroke(); });
    ctx.fillStyle = "#fde68a"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.roundRect(-11.5, -18.5, 23, 37, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(-5.5, -19.5, 17, 39, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#451a03"; new Array(-13, -7, 7, 13).forEach(py => { ctx.fillRect(1, py, 4, 1.4); ctx.fillRect(6, py, 3.5, 1.4); });
    new Array(-9.5, 9.5).forEach(ly => { ctx.fillStyle = "#7e22ce"; ctx.beginPath(); ctx.ellipse(2, ly, 3.8, 3.2, 0, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#090d16"; ctx.fillRect(1.5, ly - 1.5, 1.3, 1.3); ctx.fillRect(2.5, ly + 0.4, 1.3, 1.3); });
    new Array(-1, 1).forEach(sd => {
      const wy = m(sd, 20); ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.moveTo(2, wy); ctx.quadraticCurveTo(-8, m(wy, 1.38), -15, m(wy, 1.25)); ctx.quadraticCurveTo(-6, m(wy, 0.92), 2, wy); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, wy, 4.2, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    // Scarab Dome Helmet With Curling Brow Scrolls, Silver Tear-Pipes, Magenta Compound Eyes & Purple Chin-Gem!
    ctx.fillStyle = "#fde68a"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.arc(6.5, 0, 9.2, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.5;
    new Array(-1, 1).forEach(sd => { ctx.beginPath(); ctx.arc(5, m(sd, 4.2), 2.5, 0, 5.2); ctx.stroke(); });
    ctx.fillStyle = "#c026d3"; ctx.beginPath(); ctx.ellipse(12.0, -3.6, 1.8, 2.8, 0.3, 0, 6.283); ctx.ellipse(12.0, 3.6, 1.8, 2.8, -0.3, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#7e22ce"; ctx.beginPath(); ctx.arc(14.8, 0, 1.8, 0, 6.283); ctx.fill();
    ctx.restore();
  };
  function drawGiornoSuitArm(ctx, sx, sy, ex, ey, hx, hy){
    ctx.save(); ctx.lineCap = "round";
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 11.0; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.strokeStyle = "#db2777"; ctx.lineWidth = 8.0; ctx.stroke();
    ctx.fillStyle = "#84cc16"; ctx.beginPath(); ctx.arc(hx - 2, hy, 4.0, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#f1c27d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx, hy, 4.2, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  window.drawGiornoModel = function(ctx, standExtend, barraging, pulse){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000, sw = Math.sin(m(t, 4.2));
    ctx.save();
    // Braided 4-Segment Golden Ponytail Swaying Behind Collar (`image_XrWWM_.png`!)
    for(let b = 3; b >= 0; b--){
      ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(-11 - m(b, 4.2), m(sw, b) * 0.8, 3.8 - m(b, 0.4), 0, 6.283); ctx.fill(); ctx.stroke();
    }
    const wry = !!(_ge.muda7 && _ge.muda7.t >= 2.45 && _ge.muda7.t < 4.50);
    let lEx = 9, lEy = -19, lHx = 17, lHy = -11, rEx = 9, rEy = 19, rHx = 17, rHy = 11;
    if(_ge.frog){ lEx = 13; lEy = -11; lHx = 22; lHy = -3; rEx = 13; rEy = 11; rHx = 22; rHy = 3; }
    else if(_ge.graft){ rEx = 12; rEy = 14; rHx = 9; rHy = 2; }
    else if(_ge.palm){ rEx = 16; rEy = 10; rHx = 29; rHy = 1; }
    else if(wry){ lEx = -8; lEy = -22; lHx = -13; lHy = -25; rEx = -8; rEy = 22; rHx = -13; rHy = 25; }
    drawGiornoSuitArm(ctx, -1, -18.5, lEx, lEy, lHx, lHy);
    drawGiornoSuitArm(ctx, -1, 18.5,  rEx, rEy, rHx, rHy);
    // Orchid-Pink Passione Coat, Gold-Studded Heart Chest Window, 3 Teal Ladybugs & Gold Swirl-Wing Collar!
    ctx.fillStyle = "#db2777"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.roundRect(-11.5, -19.5, 23, 39, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f1c27d"; ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-1, 0); ctx.quadraticCurveTo(8, -9, 11.5, -3); ctx.lineTo(10, 0); ctx.lineTo(11.5, 3); ctx.quadraticCurveTo(8, 9, -1, 0); ctx.fill(); ctx.stroke();
    new Array({x:3,y:-12},{x:3,y:12},{x:-6,y:0}).forEach(lb => {
      ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(lb.x, lb.y, 3.3, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#090d16"; ctx.fillRect(lb.x - 1, lb.y - 1.5, 1.2, 1.2); ctx.fillRect(lb.x + 0.5, lb.y + 0.3, 1.2, 1.2);
    });
    new Array(-1, 1).forEach(sd => { ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(1, m(sd, 9) - 2.5, 7, 5, 2); ctx.fill(); ctx.stroke(); });
    // Head, Swept Spiky Golden Crown, Emerald Eyes & Iconic 3 Hollow-Center Golden Hair Donuts!
    ctx.fillStyle = "#f1c27d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(6, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fde047"; ctx.beginPath();
    ctx.moveTo(9, -8); ctx.lineTo(-4, -12); ctx.lineTo(-12, -8); ctx.lineTo(-9, -2); ctx.lineTo(-14, 0); ctx.lineTo(-9, 2); ctx.lineTo(-12, 8); ctx.lineTo(-4, 12); ctx.lineTo(9, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#10b981"; ctx.fillRect(11.2, -4.3, 2.2, 2.2); ctx.fillRect(11.2, 2.1, 2.2, 2.2);
    new Array(-5.4, 0, 5.4).forEach((dy, di) => {
      const dx = di === 1 ? 10.8 : 9.8;
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(dx, dy, 3.2, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(dx + 0.8, dy, 1.35, 0, 6.283); ctx.fill();
    });
    if(_ge.frog){
      ctx.fillStyle = "#22c55e"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(25, 0, 7.5, 6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(29, -2.5, 1.7, 0, 6.283); ctx.arc(29, 2.5, 1.7, 0, 6.283); ctx.fill();
    }
    ctx.restore();
  };
  function drawGeTreeSprite(ctx, x, y, k, t){
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = "rgba(9,13,22,0.38)"; ctx.beginPath(); ctx.ellipse(5, 8, 34, 22, 0, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#92400e"; ctx.lineWidth = 7;
    for(let r = 0; r < 4; r++){ const ra = m(r, 1.5708) + 0.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(m(Math.cos(ra), 16), m(Math.sin(ra), 16), m(Math.cos(ra), 28), m(Math.sin(ra), 24)); ctx.stroke(); }
    ctx.fillStyle = "#b45309"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 15, 0, 6.283); ctx.fill(); ctx.stroke();
    new Array({x:-12,y:-8,r:18,c:"#15803d"},{x:13,y:-6,r:17,c:"#16a34a"},{x:0,y:10,r:17,c:"#15803d"},{x:0,y:-2,r:20,c:"#22c55e"}).forEach(lf => {
      ctx.fillStyle = lf.c; ctx.beginPath(); ctx.arc(lf.x, lf.y, lf.r, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    new Array({x:-10,y:-10},{x:11,y:-4},{x:-3,y:9},{x:6,y:-13}).forEach(fl => { ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(fl.x, fl.y, 3.2, 0, 6.283); ctx.fill(); ctx.fillStyle = "#fde047"; ctx.fillRect(fl.x - 1, fl.y - 1, 2, 2); });
    ctx.restore();
  }
  const _gePrevP5Prop = window.drawPart5Prop;
  window.drawPart5Prop = function(ctx, pr){
    if(pr && pr.kind === "ge_life_tree"){ drawGeTreeSprite(ctx, 0, 0, 1.0, 0); return true; }
    return _gePrevP5Prop ? _gePrevP5Prop(ctx, pr) : false;
  };
  window.drawGiornoVFX = function(ctx){
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    ctx.save();
    _ge.trees.forEach(tr => { const k = Math.min(1, tr.t / 0.20); drawGeTreeSprite(ctx, tr.x, tr.y, k, t); });
    if(_ge.frog){
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.6; ctx.setLineDash(new Array(10, 6));
      ctx.beginPath(); ctx.arc(p.x, p.y, 36 + m(Math.sin(m(t, 12)), 3), 0, 6.283); ctx.stroke(); ctx.setLineDash(new Array());
    }
    if(_ge.graft){
      const k = _ge.graft.t / _ge.graft.maxT; ctx.fillStyle = "#090d16"; ctx.fillRect(p.x - 30, p.y - 44, 60, 7);
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(p.x - 29, p.y - 43, m(58, k), 5);
    }
    _ge.vipers.forEach(vp => {
      ctx.save(); ctx.translate(vp.x, vp.y); ctx.rotate(vp.ang); ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 5; ctx.beginPath();
      for(let s = -18; s <= 10; s += 7){ ctx.lineTo(s, m(Math.sin(m(t, 22) + s), 4)); }
      ctx.stroke(); ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(12, 0, 4.2, 0, 6.283); ctx.fill(); ctx.restore();
    });
    _ge.bolts.forEach(b => {
      const inv = 1 - b.t / b.maxT; ctx.strokeStyle = "rgba(253,224,71," + inv + ")"; ctx.lineWidth = m(7, inv);
      ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(m(b.x1 + b.x2, 0.5) + 16, m(b.y1 + b.y2, 0.5) - 16); ctx.lineTo(b.x2, b.y2); ctx.stroke();
    });
    _ge.souls.forEach((sl, en) => {
      if(!en || en.hp <= 0) return;
      ctx.save(); ctx.globalAlpha = 0.42; ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(en.x - 16, en.y - 14, en.r || 18, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.restore();
    });
    _ge.petals.forEach(pt => {
      ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot + m(t, 6)); ctx.globalAlpha = Math.max(0, pt.life / pt.maxL);
      ctx.fillStyle = pt.col; ctx.beginPath(); ctx.ellipse(0, 0, pt.r, m(pt.r, 0.55), 0, 0, 6.283); ctx.fill(); ctx.restore();
    });
    if(_ge.muda7 && _ge.muda7.target){
      const md = _ge.muda7, g = ctx.createRadialGradient(p.x, p.y, 8, p.x, p.y, 125);
      g.addColorStop(0, "rgba(253,224,71,0.34)"); g.addColorStop(1, "rgba(236,72,153,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, 125, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#090d16"; ctx.fillRect(p.x - 66, p.y - 68, 132, 22); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(p.x - 66, p.y - 68, 132, 22);
      ctx.fillStyle = md.page >= 4 && md.page <= 5 ? "#4ade80" : "#fde047"; ctx.font = "900 10px 'Press Start 2P', monospace"; ctx.textAlign = "center";
      ctx.fillText("PAGE " + md.page + " / 7 MUDA!", p.x, p.y - 53);
    }
    ctx.restore();
  };
  if(typeof renderMenuSelectors === 'function'){ try{ renderMenuSelectors(); }catch(e){} }

// === CANONICAL BIRD'S-EYE ANATOMY OVERHAUL (MATCHING KIRA & KILLER QUEEN TEMPLATE) ===
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const sc = scale || 1.0, isBarr = !!(barraging || (_ge.muda7 && _ge.muda7.target && !_ge.muda7.finished));
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(angle + (isBarr ? m(pulse || 0, 0.14) : 0)); ctx.scale(sc, sc);
    ctx.globalAlpha = (standExtend > 0 || isBarr) ? 0.97 : 0.92;
    ctx.shadowColor = "#facc15"; ctx.shadowBlur = isBarr ? 24 : 14;
    if(isBarr){
      const ph = m(typeof performance !== "undefined" ? performance.now() : Date.now(), 0.022);
      new Array(-1, 1).forEach(sd => {
        const sw = m(Math.sin(ph + m(sd, 1.1)), 4.5);
        ctx.save(); ctx.translate(-7, m(sd, 7.5)); ctx.rotate(m(sd, -0.18) + m(sw, 0.03));
        ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(-8, -4.0, 9, 8.0, 3.8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(-17 + m(sw, 0.3), -3.5, 10, 7.0, 3.0); ctx.fill(); ctx.stroke();
        ctx.restore();
      });
    }
    const _m1 = (typeof getM1PunchOffsets === "function") ? getM1PunchOffsets(standExtend, isBarr, pulse || 0, 4, 24, 38) : { l:0, r:m(standExtend || 0, 18) };
    // 1. Sleek Tapered Athletic Champagne-Gold Torso + Perforated Amber Yoke & Purple Ladybugs (`image_x2JMIt.png`)
    const geGrad = ctx.createLinearGradient(-10, 0, 12, 0);
    geGrad.addColorStop(0, "#eab308"); geGrad.addColorStop(0.5, "#fde68a"); geGrad.addColorStop(1, "#fef9c3");
    ctx.fillStyle = geGrad; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(8, -16.5); ctx.quadraticCurveTo(12, 0, 8, 16.5); ctx.lineTo(-7, 13.5); ctx.quadraticCurveTo(-10, 0, -7, -13.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.roundRect(0.5, -14.0, 9.0, 12.2, 3.5); ctx.roundRect(0.5, 1.8, 9.0, 12.2, 3.5); ctx.fill(); ctx.stroke();
    new Array(-7.5, 7.5).forEach(ly => { ctx.fillStyle = "#7e22ce"; ctx.strokeStyle = "#3b0764"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(4.2, ly, 2.7, 0, 6.283); ctx.fill(); ctx.stroke(); });
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.roundRect(-8.5, -11.5, 3.2, 23, 1.5); ctx.fill(); ctx.stroke();
    // 2. Capsule Arms, Amber Gauntlets, Purple Back-Hand Ladybugs, Knuckle Studs & Winged Shoulder Caps!
    new Array({sd:-1, rch:_m1.l}, {sd:1, rch:_m1.r}).forEach(a => {
      ctx.save(); ctx.translate(0, m(a.sd, 17.5));
      ctx.fillStyle = geGrad; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(0, -4.0, 11 + a.rch, 8.0, 3.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(5 + a.rch, -4.2, 8.5, 8.4, 2.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7e22ce"; ctx.beginPath(); ctx.arc(8.4 + a.rch, 0, 2.2, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#c084fc"; new Array(-2.2, 0, 2.2).forEach(ky => { ctx.beginPath(); ctx.arc(12.2 + a.rch, ky, 0.9, 0, 6.283); ctx.fill(); });
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(-1, 0, 6.0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(1, m(a.sd, 2)); ctx.lineTo(-9, m(a.sd, 7.5)); ctx.lineTo(-4, m(a.sd, 1.5)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    // 3. Bird's-Eye Scarab-Crown Head With Curling Brow Scrolls & Magenta Visor Rim!
    ctx.fillStyle = "#fef9c3"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(4.5, 0, 9.2, 7.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.roundRect(-2.5, -2.0, 12.5, 4.0, 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.3;
    new Array(-1, 1).forEach(sd => { ctx.beginPath(); ctx.arc(4.2, m(sd, 4.4), 2.1, 0.3, 5.0); ctx.stroke(); });
    ctx.fillStyle = "#c026d3"; ctx.beginPath(); ctx.arc(11.8, -3.2, 1.5, 0, 6.283); ctx.arc(11.8, 3.2, 1.5, 0, 6.283); ctx.fill();
    ctx.restore();
  };
  window.drawGiornoModel = function(ctx, standExtend, barraging, pulse){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000, sw = Math.sin(m(t, 4.0));
    const wry = !!(_ge.muda7 && _ge.muda7.t >= 2.45 && _ge.muda7.t < 4.50);
    ctx.save();
    // 1. Braided Golden Pigtail Tucked Cleanly Behind Collar (`x = -11 .. -18`)
    for(let b = 2; b >= 0; b--){
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(-11.8 - m(b, 3.2), m(sw, b) * 0.6, 2.9 - m(b, 0.35), 0, 6.283); ctx.fill(); ctx.stroke();
    }
    // 2. Capsule Suit Sleeves, Lime-Emerald Cuffs & Peach Hands at Exact `side * 19.5` Shoulder Width!
    new Array(-1, 1).forEach(side => {
      ctx.save(); ctx.translate(0, m(side, 19.5));
      let rot = 0, len = 13.5;
      if(_ge.frog){ rot = m(side, -0.34); len = 17.5; }
      else if(_ge.graft && side === 1){ rot = -0.52; len = 14.5; }
      else if(_ge.palm && side === 1){ rot = -0.14; len = 21.0; }
      else if(wry){ rot = m(side, 0.35); len = 15.0; }
      ctx.rotate(rot);
      const ag = ctx.createLinearGradient(-2, 0, len, 0); ag.addColorStop(0, "#be185d"); ag.addColorStop(1, "#f472b6");
      ctx.fillStyle = ag; ctx.strokeStyle = "#701a75"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-3, -4.2, len, 8.4, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#84cc16"; ctx.strokeStyle = "#365314"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(len - 5.8, -4.0, 3.6, 8.0, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(len + 0.2, 0, 4.0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    if(_ge.frog){
      ctx.fillStyle = "#22c55e"; ctx.strokeStyle = "#14532d"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(19.5, 0, 6.8, 5.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(23.2, -2.2, 1.5, 0, 6.283); ctx.arc(23.2, 2.2, 1.5, 0, 6.283); ctx.fill();
    }
    // 3. Tailored Coat (`roundRect(-12,-20,24,40,7.5)`), Shoulder Caps (`y = ±17.5`), Heart Cutout & Teal Ladybugs!
    const cg = ctx.createLinearGradient(-12, 0, 12, 0);
    cg.addColorStop(0, "#9d174d"); cg.addColorStop(0.55, "#db2777"); cg.addColorStop(1, "#f472b6");
    ctx.fillStyle = cg; ctx.strokeStyle = "#701a75"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-12, -20, 24, 40, 7.5); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#701a75"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(-1, m(sd, 17.5), 6.2, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(4.2, m(sd, 11.8), 2.7, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#090d16"; ctx.fillRect(3.7, m(sd, 11.8) - 1.0, 1.1, 1.1);
    });
    // Open Gold-Trimmed Heart Chest Window + Gold Wing-Collar Tabs (`image_XrWWM_.png`)!
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#d97706"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(7.5, -8.2, 11.2, -2.8); ctx.lineTo(10.0, 0); ctx.lineTo(11.2, 2.8); ctx.quadraticCurveTo(7.5, 8.2, 0, 0); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => { ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(2.0, m(sd, 8.6) - 2.0, 5.8, 4.0, 1.5); ctx.fill(); ctx.stroke(); });
    // 4. Centered Bird's-Eye Head (`5.5, 0, r=8.6`), Curved Golden Crown Strands & 3 Front Hollow Hair Donuts!
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(5.5, 0, 8.6, 0, 6.283); ctx.fill(); ctx.stroke();
    const hg = ctx.createLinearGradient(-11, 0, 10, 0);
    hg.addColorStop(0, "#ca8a04"); hg.addColorStop(0.5, "#eab308"); hg.addColorStop(1, "#fef08a");
    ctx.fillStyle = hg; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(8.5, 0); ctx.quadraticCurveTo(7.2, -3.6, 8.8, -6.8); ctx.quadraticCurveTo(3.5, -10.6, -6.5, -9.0);
    ctx.lineTo(-10.5, -6.0); ctx.lineTo(-9.0, -2.4); ctx.lineTo(-11.4, 0); ctx.lineTo(-9.0, 2.4); ctx.lineTo(-10.5, 6.0); ctx.lineTo(-6.5, 9.0);
    ctx.quadraticCurveTo(3.5, 10.6, 8.8, 6.8); ctx.quadraticCurveTo(7.2, 3.6, 8.5, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#a16207"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(6.0, -4.4); ctx.quadraticCurveTo(0, -6.4, -7.6, -5.0); ctx.moveTo(6.5, 0); ctx.lineTo(-9.0, 0); ctx.moveTo(6.0, 4.4); ctx.quadraticCurveTo(0, 6.4, -7.6, 5.0); ctx.stroke();
    new Array(-4.8, 0, 4.8).forEach((dy, di) => {
      const dx = di === 1 ? 10.4 : 9.5;
      ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(dx, dy, 2.7, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.arc(dx + 0.7, dy, 1.15, 0, 6.283); ctx.fill();
    });
    ctx.restore();
  };
  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }

// === PROPORTION PASS: LEAN V-TAPERED GIORNO & BROADER MUSCULAR GOLD EXPERIENCE ===
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const sc = m(scale || 1.0, 1.08), isBarr = !!(barraging || (_ge.muda7 && _ge.muda7.target && !_ge.muda7.finished));
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(angle + (isBarr ? m(pulse || 0, 0.14) : 0)); ctx.scale(sc, sc);
    ctx.globalAlpha = (standExtend > 0 || isBarr) ? 0.98 : 0.94;
    ctx.shadowColor = "#facc15"; ctx.shadowBlur = isBarr ? 24 : 15;
    if(isBarr){
      const ph = m(typeof performance !== "undefined" ? performance.now() : Date.now(), 0.022);
      new Array(-1, 1).forEach(sd => {
        const sw = m(Math.sin(ph + m(sd, 1.1)), 4.5);
        ctx.save(); ctx.translate(-8, m(sd, 8.5)); ctx.rotate(m(sd, -0.18) + m(sw, 0.03));
        ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(-9, -4.4, 10, 8.8, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(-18 + m(sw, 0.3), -3.8, 11, 7.6, 3.2); ctx.fill(); ctx.stroke();
        ctx.restore();
      });
    }
    const _m1 = (typeof getM1PunchOffsets === "function") ? getM1PunchOffsets(standExtend, isBarr, pulse || 0, 4, 24, 38) : { l:0, r:m(standExtend || 0, 18) };
    // 1. Broad Muscular Stand Torso (Full Chest-to-Back Depth + Wide Lats + Side Hip-Loops!)
    const geGrad = ctx.createLinearGradient(-12, 0, 13, 0);
    geGrad.addColorStop(0, "#ca8a04"); geGrad.addColorStop(0.45, "#facc15"); geGrad.addColorStop(1, "#fef9c3");
    new Array(-1, 1).forEach(sd => {
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(-6.5, m(sd, 16.5), 5.5, m(sd > 0 ? 0.2 : 3.4, 1), m(sd > 0 ? 2.6 : 5.9, 1)); ctx.stroke();
    });
    ctx.fillStyle = geGrad; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(10.5, -18.5); ctx.quadraticCurveTo(14.5, 0, 10.5, 18.5);
    ctx.lineTo(-8.5, 16.0); ctx.quadraticCurveTo(-12.5, 0, -8.5, -16.0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Sculpted Amber Chest-Yoke Armor, Dorsal Muscle Ridge & Twin Purple Ladybugs
    ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-2.0, -16.5, 12.0, 14.8, 4.2); ctx.roundRect(-2.0, 1.7, 12.0, 14.8, 4.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fde68a"; ctx.beginPath(); ctx.ellipse(-6.5, 0, 3.6, 10.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    new Array(-8.8, 8.8).forEach(ly => {
      ctx.fillStyle = "#7e22ce"; ctx.strokeStyle = "#3b0764"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(4.5, ly, 3.1, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    // 2. Thicker Muscular Arms (`y = ±19.2`), Broad Amber Pauldrons & Prominent White Spiral Wings!
    new Array({sd:-1, rch:_m1.l}, {sd:1, rch:_m1.r}).forEach(a => {
      ctx.save(); ctx.translate(0, m(a.sd, 19.2));
      ctx.fillStyle = geGrad; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-1, -4.6, 12.5 + a.rch, 9.2, 4.2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(5.5 + a.rch, -4.8, 9.5, 9.6, 3.2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7e22ce"; ctx.beginPath(); ctx.arc(9.4 + a.rch, 0, 2.5, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#c084fc"; new Array(-2.4, 0, 2.4).forEach(ky => { ctx.beginPath(); ctx.arc(13.6 + a.rch, ky, 1.0, 0, 6.283); ctx.fill(); });
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(-0.5, 0, 7.2, 6.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(2, m(a.sd, 2)); ctx.quadraticCurveTo(-5, m(a.sd, 10), -11.5, m(a.sd, 8.5)); ctx.lineTo(-4.5, m(a.sd, 1.5)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    // 3. Proportional Scarab-Crown Head
    ctx.fillStyle = "#fef9c3"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(5.2, 0, 9.8, 8.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.roundRect(-2.5, -2.2, 13.5, 4.4, 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.3;
    new Array(-1, 1).forEach(sd => { ctx.beginPath(); ctx.arc(4.8, m(sd, 4.6), 2.2, 0.3, 5.0); ctx.stroke(); });
    ctx.fillStyle = "#c026d3"; ctx.beginPath(); ctx.arc(12.8, -3.4, 1.6, 0, 6.283); ctx.arc(12.8, 3.4, 1.6, 0, 6.283); ctx.fill();
    ctx.restore();
  };
  window.drawGiornoModel = function(ctx, standExtend, barraging, pulse){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000, sw = Math.sin(m(t, 4.0));
    const wry = !!(_ge.muda7 && _ge.muda7.t >= 2.45 && _ge.muda7.t < 4.50);
    ctx.save();
    // 1. Slim Braided Golden Pigtail Behind Collar
    for(let b = 2; b >= 0; b--){
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(-9.8 - m(b, 3.0), m(sw, b) * 0.5, 2.5 - m(b, 0.3), 0, 6.283); ctx.fill(); ctx.stroke();
    }
    // 2. Lean Sleeves at `side * 15.6` (Instead of Chubby 19.5!)
    new Array(-1, 1).forEach(side => {
      ctx.save(); ctx.translate(0, m(side, 15.6));
      let rot = m(side, -0.06), len = 13.0;
      if(_ge.frog){ rot = m(side, -0.32); len = 16.5; }
      else if(_ge.graft && side === 1){ rot = -0.52; len = 13.5; }
      else if(_ge.palm && side === 1){ rot = -0.14; len = 19.5; }
      else if(wry){ rot = m(side, 0.35); len = 14.0; }
      ctx.rotate(rot);
      const ag = ctx.createLinearGradient(-2, 0, len, 0); ag.addColorStop(0, "#be185d"); ag.addColorStop(1, "#f472b6");
      ctx.fillStyle = ag; ctx.strokeStyle = "#701a75"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-2.5, -3.5, len, 7.0, 3.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#84cc16"; ctx.strokeStyle = "#365314"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.roundRect(len - 5.2, -3.3, 3.2, 6.6, 1.6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(len + 0.2, 0, 3.4, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    if(_ge.frog){
      ctx.fillStyle = "#22c55e"; ctx.strokeStyle = "#14532d"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(18.0, 0, 6.4, 4.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(21.5, -2.0, 1.4, 0, 6.283); ctx.arc(21.5, 2.0, 1.4, 0, 6.283); ctx.fill();
    }
    // 3. Slim V-Tapered Teenage Passione Coat (`18.5px` Depth x `30px` Span Tapering Back to a Trim Waist!)
    const cg = ctx.createLinearGradient(-9.5, 0, 9.5, 0);
    cg.addColorStop(0, "#9d174d"); cg.addColorStop(0.55, "#db2777"); cg.addColorStop(1, "#f472b6");
    ctx.fillStyle = cg; ctx.strokeStyle = "#701a75"; ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(8.2, -15.2); ctx.quadraticCurveTo(10.5, 0, 8.2, 15.2);
    ctx.lineTo(-7.8, 12.0); ctx.quadraticCurveTo(-9.8, 0, -7.8, -12.0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#701a75"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(-0.5, m(sd, 14.2), 4.8, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.arc(3.6, m(sd, 9.6), 2.3, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#090d16"; ctx.fillRect(3.2, m(sd, 9.6) - 0.9, 1.0, 1.0);
    });
    // Trim Heart Chest Window & Standing Gold Wing-Collar Tabs
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#d97706"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0.5, 0); ctx.quadraticCurveTo(6.5, -6.8, 9.6, -2.4); ctx.lineTo(8.6, 0); ctx.lineTo(9.6, 2.4); ctx.quadraticCurveTo(6.5, 6.8, 0.5, 0); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => { ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.roundRect(1.8, m(sd, 7.2) - 1.7, 5.0, 3.4, 1.4); ctx.fill(); ctx.stroke(); });
    // 4. Sleeker Proportional Head (`4.8, 0, r=7.8`) & 3 Compact Front Hair Donuts!
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(4.8, 0, 7.8, 0, 6.283); ctx.fill(); ctx.stroke();
    const hg = ctx.createLinearGradient(-9.5, 0, 9.0, 0);
    hg.addColorStop(0, "#ca8a04"); hg.addColorStop(0.5, "#eab308"); hg.addColorStop(1, "#fef08a");
    ctx.fillStyle = hg; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(7.6, 0); ctx.quadraticCurveTo(6.4, -3.2, 7.8, -6.0); ctx.quadraticCurveTo(3.0, -9.4, -5.8, -8.0);
    ctx.lineTo(-9.4, -5.2); ctx.lineTo(-8.0, -2.0); ctx.lineTo(-10.2, 0); ctx.lineTo(-8.0, 2.0); ctx.lineTo(-9.4, 5.2); ctx.lineTo(-5.8, 8.0);
    ctx.quadraticCurveTo(3.0, 9.4, 7.8, 6.0); ctx.quadraticCurveTo(6.4, 3.2, 7.6, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#a16207"; ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.moveTo(5.2, -3.8); ctx.quadraticCurveTo(0, -5.6, -6.8, -4.4); ctx.moveTo(5.8, 0); ctx.lineTo(-8.0, 0); ctx.moveTo(5.2, 3.8); ctx.quadraticCurveTo(0, 5.6, -6.8, 4.4); ctx.stroke();
    new Array(-4.3, 0, 4.3).forEach((dy, di) => {
      const dx = di === 1 ? 9.4 : 8.6;
      ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(dx, dy, 2.4, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.arc(dx + 0.6, dy, 1.0, 0, 6.283); ctx.fill();
    });
    ctx.restore();
  };
  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }

// === STANDARD FULL-SIZE FIGHTER PROPORTIONS FOR GIORNO (ATHLETIC V-TAPER, NOT SHRUNK) ===
  window.drawGiornoModel = function(ctx, standExtend, barraging, pulse){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000, sw = Math.sin(m(t, 4.0));
    const wry = !!(_ge.muda7 && _ge.muda7.t >= 2.45 && _ge.muda7.t < 4.50);
    ctx.save();
    for(let b = 2; b >= 0; b--){
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(-11.4 - m(b, 3.2), m(m(sw, b), 0.6), 2.9 - m(b, 0.35), 0, 6.283); ctx.fill(); ctx.stroke();
    }
    // Standard Fighter Arm Span (`side * 18.8`) & Full `8.2px` Sleeves/Hands Matching Kira & Ringo!
    new Array(-1, 1).forEach(side => {
      ctx.save(); ctx.translate(0, m(side, 18.8));
      let rot = 0, len = 13.5;
      if(_ge.frog){ rot = m(side, -0.34); len = 17.5; }
      else if(_ge.graft && side === 1){ rot = -0.52; len = 14.5; }
      else if(_ge.palm && side === 1){ rot = -0.14; len = 21.0; }
      else if(wry){ rot = m(side, 0.35); len = 15.0; }
      ctx.rotate(rot);
      const ag = ctx.createLinearGradient(-2, 0, len, 0); ag.addColorStop(0, "#9d174d"); ag.addColorStop(1, "#db2777");
      ctx.fillStyle = ag; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-3, -4.1, len, 8.2, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#84cc16"; ctx.strokeStyle = "#365314"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(len - 5.6, -3.9, 3.6, 7.8, 1.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(len + 0.2, 0, 4.0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    if(_ge.frog){
      ctx.fillStyle = "#22c55e"; ctx.strokeStyle = "#14532d"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(19.5, 0, 6.8, 5.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(23.2, -2.2, 1.5, 0, 6.283); ctx.arc(23.2, 2.2, 1.5, 0, 6.283); ctx.fill();
    }
    // Full-Size Athletic Tapered Coat (`±18.5` Broad Shoulders -> `±14.2` Trim Back, Zero Puffy Pink Shoulder Circles!)
    const cg = ctx.createLinearGradient(-11, 0, 11, 0);
    cg.addColorStop(0, "#831843"); cg.addColorStop(0.55, "#be185d"); cg.addColorStop(1, "#ec4899");
    ctx.fillStyle = cg; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(9.2, -18.5); ctx.quadraticCurveTo(11.8, 0, 9.2, 18.5);
    ctx.lineTo(-8.8, 14.2); ctx.quadraticCurveTo(-11.2, 0, -8.8, -14.2);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(4.2, m(sd, 11.4), 2.6, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#090d16"; ctx.fillRect(3.7, m(sd, 11.4) - 1.0, 1.1, 1.1);
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(2.0, m(sd, 8.2) - 2.0, 5.6, 4.0, 1.5); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#d97706"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(0.5, 0); ctx.quadraticCurveTo(7.2, -7.2, 10.6, -2.5); ctx.lineTo(9.5, 0); ctx.lineTo(10.6, 2.5); ctx.quadraticCurveTo(7.2, 7.2, 0.5, 0); ctx.fill(); ctx.stroke();
    // Full Standard `r = 8.6` Fighter Head & Hair Crown + 3 Front Golden Hair Donuts!
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(5.5, 0, 8.6, 0, 6.283); ctx.fill(); ctx.stroke();
    const hg = ctx.createLinearGradient(-11, 0, 10, 0);
    hg.addColorStop(0, "#ca8a04"); hg.addColorStop(0.5, "#eab308"); hg.addColorStop(1, "#fef08a");
    ctx.fillStyle = hg; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(8.5, 0); ctx.quadraticCurveTo(7.2, -3.6, 8.8, -6.8); ctx.quadraticCurveTo(3.5, -10.6, -6.5, -9.0);
    ctx.lineTo(-10.5, -6.0); ctx.lineTo(-9.0, -2.4); ctx.lineTo(-11.4, 0); ctx.lineTo(-9.0, 2.4); ctx.lineTo(-10.5, 6.0); ctx.lineTo(-6.5, 9.0);
    ctx.quadraticCurveTo(3.5, 10.6, 8.8, 6.8); ctx.quadraticCurveTo(7.2, 3.6, 8.5, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#a16207"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(6.0, -4.4); ctx.quadraticCurveTo(0, -6.4, -7.6, -5.0); ctx.moveTo(6.5, 0); ctx.lineTo(-9.0, 0); ctx.moveTo(6.0, 4.4); ctx.quadraticCurveTo(0, 6.4, -7.6, 5.0); ctx.stroke();
    new Array(-4.8, 0, 4.8).forEach((dy, di) => {
      const dx = di === 1 ? 10.4 : 9.5;
      ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(dx, dy, 2.7, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.arc(dx + 0.7, dy, 1.15, 0, 6.283); ctx.fill();
    });
    ctx.restore();
  };
  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }

// === EXACT KILLER-QUEEN SCALE GE & RINGO-ANATOMY GIORNO ===
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const sc = scale || 1.0, isBarr = !!(barraging || (_ge.muda7 && _ge.muda7.target && !_ge.muda7.finished));
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(angle + (isBarr ? m(pulse || 0, 0.14) : 0)); ctx.scale(sc, sc);
    ctx.globalAlpha = (standExtend > 0 || isBarr) ? 0.97 : 0.92;
    ctx.shadowColor = "#facc15"; ctx.shadowBlur = isBarr ? 24 : 14;
    if(isBarr){
      const ph = m(typeof performance !== "undefined" ? performance.now() : Date.now(), 0.022);
      new Array(-1, 1).forEach(sd => {
        const sw = m(Math.sin(ph + m(sd, 1.1)), 4.5);
        ctx.save(); ctx.translate(-7, m(sd, 7.5)); ctx.rotate(m(sd, -0.18) + m(sw, 0.03));
        ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(-8, -4.0, 9, 8.0, 3.8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(-17 + m(sw, 0.3), -3.5, 10, 7.0, 3.0); ctx.fill(); ctx.stroke();
        ctx.restore();
      });
    }
    const _m1 = (typeof getM1PunchOffsets === "function") ? getM1PunchOffsets(standExtend, isBarr, pulse || 0, 4, 24, 38) : { l:0, r:m(standExtend || 0, 18) };
    // Exact Killer Queen Torso Dimensions (`8, ±16.5` -> `-7, ±13.5`) + Dark Bronze Belt
    const geGrad = ctx.createLinearGradient(-10, 0, 12, 0);
    geGrad.addColorStop(0, "#ca8a04"); geGrad.addColorStop(0.5, "#fde047"); geGrad.addColorStop(1, "#fef9c3");
    ctx.fillStyle = geGrad; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(8, -16.5); ctx.quadraticCurveTo(12, 0, 8, 16.5); ctx.lineTo(-7, 13.5); ctx.quadraticCurveTo(-10, 0, -7, -13.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.roundRect(1, -13.5, 8.5, 12, 3.5); ctx.roundRect(1, 1.5, 8.5, 12, 3.5); ctx.fill(); ctx.stroke();
    new Array(-7.5, 7.5).forEach(ly => { ctx.fillStyle = "#7e22ce"; ctx.beginPath(); ctx.arc(4.8, ly, 2.4, 0, 6.283); ctx.fill(); });
    ctx.fillStyle = "#451a03"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.roundRect(-8.5, -11, 3.5, 22, 1.5); ctx.fill(); ctx.stroke();
    // Exact Killer Queen `side * 17.5` Arms (`8.0px` Width), Inward Guard Angle & `r = 6.0` Shoulders!
    new Array({sd:-1, rch:_m1.l}, {sd:1, rch:_m1.r}).forEach(a => {
      ctx.save(); ctx.translate(0, m(a.sd, 17.5));
      if(a.rch <= 0.5 && !isBarr) ctx.rotate(m(a.sd, -0.14));
      ctx.fillStyle = geGrad; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(0, -4.0, 11 + a.rch, 8.0, 3.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(5 + a.rch, -4.2, 8.5, 8.4, 2.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7e22ce"; ctx.beginPath(); ctx.arc(8.4 + a.rch, 0, 2.1, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#e9d5ff"; new Array(-2.2, 0, 2.2).forEach(ky => { ctx.beginPath(); ctx.arc(12.2 + a.rch, ky, 0.9, 0, 6.283); ctx.fill(); });
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(-1, 0, 6.0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(-2, m(a.sd, 1)); ctx.lineTo(-8.5, m(a.sd, 3.2)); ctx.lineTo(-5, m(a.sd, -1.5)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    ctx.fillStyle = "#fef9c3"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(4.5, 0, 9.2, 7.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.roundRect(-2.5, -1.8, 12.2, 3.6, 1.8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#c026d3"; ctx.beginPath(); ctx.arc(11.8, -3.2, 1.5, 0, 6.283); ctx.arc(11.8, 3.2, 1.5, 0, 6.283); ctx.fill();
    ctx.restore();
  };
  window.drawGiornoModel = function(ctx, standExtend, barraging, pulse){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000, sw = Math.sin(m(t, 4.0));
    const wry = !!(_ge.muda7 && _ge.muda7.t >= 2.45 && _ge.muda7.t < 4.50);
    ctx.save();
    for(let b = 2; b >= 0; b--){
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(-11.0 - m(b, 3.0), m(m(sw, b), 0.55), 2.8 - m(b, 0.35), 0, 6.283); ctx.fill(); ctx.stroke();
    }
    // 1. Natural Inward-Angled Fighter Guard Arms (`rot = side * -0.17` Like Ringo, NO Stiff 0° Pegs!)
    new Array(-1, 1).forEach(side => {
      ctx.save(); ctx.translate(0.5, m(side, 17.6));
      let rot = m(side, -0.17), len = 14.2;
      if(_ge.frog){ rot = m(side, -0.36); len = 17.5; }
      else if(_ge.graft && side === 1){ rot = -0.55; len = 14.5; }
      else if(_ge.palm && side === 1){ rot = -0.10; len = 21.0; }
      else if(wry){ rot = m(side, 0.36); len = 15.0; }
      ctx.rotate(rot);
      const ag = ctx.createLinearGradient(-2, 0, len, 0); ag.addColorStop(0, "#9d174d"); ag.addColorStop(1, "#db2777");
      ctx.fillStyle = ag; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-2.5, -4.0, len, 8.0, 3.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#84cc16"; ctx.strokeStyle = "#365314"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(len - 5.4, -3.8, 3.4, 7.6, 1.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(len + 0.4, 0, 3.9, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    if(_ge.frog){
      ctx.fillStyle = "#22c55e"; ctx.strokeStyle = "#14532d"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(19.5, 0, 6.8, 5.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(23.2, -2.2, 1.5, 0, 6.283); ctx.arc(23.2, 2.2, 1.5, 0, 6.283); ctx.fill();
    }
    // 2. Smooth Rounded Pill Torso (`21x35.5`, Zero Sharp Corners) + Same-Tone Blended Deltoid Caps!
    const cg = ctx.createLinearGradient(-10.5, 0, 10.5, 0);
    cg.addColorStop(0, "#831843"); cg.addColorStop(0.55, "#be185d"); cg.addColorStop(1, "#db2777");
    ctx.fillStyle = cg; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-10.5, -17.8, 21.0, 35.6, 8.5); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      ctx.fillStyle = "#be185d"; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(-0.5, m(sd, 16.0), 5.5, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(3.8, m(sd, 12.2), 2.4, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    // Wide Collar & Heart Chest Window (`y = ±10.4` So It Frames the Head Cleanly From Bird's-Eye View!)
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-0.5, 0); ctx.lineTo(9.8, -10.2); ctx.lineTo(10.6, 0); ctx.lineTo(9.8, 10.2); ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => { ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(2.5, m(sd, 9.6) - 1.8, 6.2, 3.6, 1.4); ctx.fill(); ctx.stroke(); });
    // 3. Centered Head (`5.2, 0, r=8.4`) + Sculpted Golden Crown & 3 Front Hollow Donuts!
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(5.2, 0, 8.4, 0, 6.283); ctx.fill(); ctx.stroke();
    const hg = ctx.createLinearGradient(-10.5, 0, 9.5, 0);
    hg.addColorStop(0, "#ca8a04"); hg.addColorStop(0.5, "#eab308"); hg.addColorStop(1, "#fef08a");
    ctx.fillStyle = hg; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(8.2, 0); ctx.quadraticCurveTo(7.0, -3.5, 8.5, -6.6); ctx.quadraticCurveTo(3.2, -10.2, -6.2, -8.8);
    ctx.lineTo(-10.2, -5.8); ctx.lineTo(-8.8, -2.3); ctx.lineTo(-11.0, 0); ctx.lineTo(-8.8, 2.3); ctx.lineTo(-10.2, 5.8); ctx.lineTo(-6.2, 8.8);
    ctx.quadraticCurveTo(3.2, 10.2, 8.5, 6.6); ctx.quadraticCurveTo(7.0, 3.5, 8.2, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#a16207"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(5.8, -4.2); ctx.quadraticCurveTo(0, -6.0, -7.2, -4.8); ctx.moveTo(6.2, 0); ctx.lineTo(-8.6, 0); ctx.moveTo(5.8, 4.2); ctx.quadraticCurveTo(0, 6.0, -7.2, 4.8); ctx.stroke();
    new Array(-4.6, 0, 4.6).forEach((dy, di) => {
      const dx = di === 1 ? 10.1 : 9.2;
      ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(dx, dy, 2.6, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.arc(dx + 0.7, dy, 1.1, 0, 6.283); ctx.fill();
    });
    ctx.restore();
  };
  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }

// === EXACT JOTARO & DIO ADULT PROPORTIONS FOR GIORNO & GOLD EXPERIENCE ===
  window.drawGiornoModel = function(ctx, standExtend, barraging, pulse){
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    const t = now / 1000, coatWave = m(Math.sin(m(now, 0.009)), 4.2);
    const armFwd = (standExtend > 0 || barraging) ? 10 : 4;
    const wry = !!(_ge.muda7 && _ge.muda7.t >= 2.45 && _ge.muda7.t < 4.50);
    ctx.save();
    // 1. Flowing Magenta-Pink & Gold-Trimmed Passione Tailcoat Skirt Behind Waist (Like Jotaro Lines 3741-3752!)
    ctx.fillStyle = "#facc15"; ctx.beginPath();
    ctx.moveTo(-4, -16); ctx.quadraticCurveTo(-18, -20 + m(coatWave, 0.4), -26, -12 + coatWave);
    ctx.lineTo(-21, 0); ctx.lineTo(-26, 12 - coatWave); ctx.quadraticCurveTo(-18, 20 - m(coatWave, 0.4), -4, 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#9d174d"; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.6; ctx.beginPath();
    ctx.moveTo(-3, -14.5); ctx.quadraticCurveTo(-16, -18.5 + m(coatWave, 0.4), -23.5, -10.5 + coatWave);
    ctx.lineTo(-19, 0); ctx.lineTo(-23.5, 10.5 - coatWave); ctx.quadraticCurveTo(-16, 18.5 - m(coatWave, 0.4), -3, 14.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 2. Full Jotaro/DIO `side * 19.8` Arm Spacing, `8.8px` Sleeves & Unstroked `r = 4.4` Hands!
    new Array(-1, 1).forEach(side => {
      let reach = armFwd, rot = 0;
      if(_ge.frog){ reach = 8; rot = m(side, -0.32); }
      else if(_ge.graft && side === 1){ reach = 5; rot = -0.52; }
      else if(_ge.palm && side === 1){ reach = 14; rot = -0.10; }
      else if(wry){ reach = 6; rot = m(side, 0.35); }
      ctx.save(); ctx.translate(-2, m(side, 19.8)); ctx.rotate(rot);
      ctx.fillStyle = "#be185d"; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-3, -4.4, 13.5 + reach, 8.8, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#84cc16"; ctx.fillRect(4.5 + reach, -4.0, 3.6, 8.0);
      ctx.fillStyle = "#facc15"; ctx.fillRect(8.1 + reach, -3.8, 1.8, 7.6);
      ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(11.2 + reach, 0, 4.4, 0, 6.283); ctx.fill();
      ctx.restore();
    });
    if(_ge.frog){
      ctx.fillStyle = "#22c55e"; ctx.strokeStyle = "#14532d"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(21.5, 0, 7.0, 5.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(25.2, -2.2, 1.5, 0, 6.283); ctx.arc(25.2, 2.2, 1.5, 0, 6.283); ctx.fill();
    }
    // 3. Exact Jotaro/DIO `23 x 42` Torso + Unstroked Soft Shoulder Pads (`arc(-2, ±19, 7.0)` — Zero Bubble Outline!)
    const cg = ctx.createLinearGradient(-12, 0, 12, 0);
    cg.addColorStop(0, "#831843"); cg.addColorStop(0.55, "#be185d"); cg.addColorStop(1, "#db2777");
    ctx.fillStyle = cg; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-11.5, -21, 23, 42, 7.8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.arc(-2, -19, 7.0, 0, 6.283); ctx.arc(-2, 19, 7.0, 0, 6.283); ctx.fill();
    // Crisp Open Heart Chest Panel, Gold Wing-Collar & 2 Teal Ladybug Brooches (Like Jotaro Lines 3775-3780!)
    ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.moveTo(11.5, -9.8); ctx.lineTo(11.5, 9.8); ctx.lineTo(0, 5.2); ctx.lineTo(0, -5.2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.moveTo(11.0, -7.8); ctx.lineTo(11.0, 7.8); ctx.lineTo(1.5, 3.6); ctx.lineTo(1.5, -3.6); ctx.closePath(); ctx.fill();
    new Array(-1, 1).forEach(sd => {
      ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(4.5, m(sd, 13.5), 2.7, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#090d16"; ctx.fillRect(4.0, m(sd, 13.5) - 1.0, 1.1, 1.1);
    });
    // 4. Exact Jotaro/DIO `r = 8.8` Unstroked Head + Spiky Swept Golden Hair (`x = 11 .. -15`) & 3 Front Hair Donuts!
    ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(5.5, 0, 8.8, 0, 6.283); ctx.fill();
    const hg = ctx.createLinearGradient(-15, 0, 11, 0);
    hg.addColorStop(0, "#ca8a04"); hg.addColorStop(0.5, "#eab308"); hg.addColorStop(1, "#fef08a");
    ctx.fillStyle = hg; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(10.5, -9.2); ctx.lineTo(-4, -10.4); ctx.lineTo(-14, -7.8); ctx.lineTo(-10, -3.0); ctx.lineTo(-15.5, 0);
    ctx.lineTo(-10, 3.0); ctx.lineTo(-14, 7.8); ctx.lineTo(-4, 10.4); ctx.lineTo(10.5, 9.2); ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array(-4.8, 0, 4.8).forEach((dy, di) => {
      const dx = di === 1 ? 10.8 : 9.8;
      ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(dx, dy, 2.7, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.arc(dx + 0.7, dy, 1.1, 0, 6.283); ctx.fill();
    });
    ctx.restore();
  };
  const _geAdultPrev = window.drawGoldExperienceStand;
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const isAct = !!(barraging || (standExtend || 0) > 0.05 || (_ge.muda7 && _ge.muda7.target)); const bk = isAct ? 0 : -15, sd = isAct ? 0 : -10; const nx = sx + m(Math.cos(angle), bk) - m(Math.sin(angle), sd), ny = sy + m(Math.sin(angle), bk) + m(Math.cos(angle), sd); if(_geAdultPrev) _geAdultPrev(ctx, nx, ny, angle, barraging, standExtend, pulse, m(scale || 1.0, 1.06));
  };
  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }

// === HIGH-DETAIL ARAKI MANGA GOLD EXPERIENCE SCULPT (LIME-GREEN LADYBUGS, SPIRAL WINGS & SCARAB HELMET) ===
  function drawGeLadybug(ctx, x, y, rx, ry, rot){
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
    ctx.fillStyle = "#65a30d"; ctx.strokeStyle = "#14532d"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#84cc16"; ctx.beginPath(); ctx.ellipse(0.4, -0.4, m(rx, 0.7), m(ry, 0.65), 0, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(-rx, 0); ctx.lineTo(rx, 0); ctx.moveTo(rx, -0.6); ctx.lineTo(rx + 1.8, -1.8); ctx.moveTo(rx, 0.6); ctx.lineTo(rx + 1.8, 1.8); ctx.stroke();
    ctx.fillStyle = "#090d16";
    ctx.beginPath(); ctx.arc(0.4, -m(ry, 0.45), 0.85, 0, 6.283); ctx.arc(-0.8, m(ry, 0.45), 0.85, 0, 6.283); ctx.arc(1.1, m(ry, 0.35), 0.75, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  function drawGeDetailedArm(ctx, sx, sy, ex, ey, hx, hy, sd){
    const a1 = Math.atan2(ey - sy, ex - sx), a2 = Math.atan2(hy - ey, hx - ex);
    ctx.save(); ctx.lineCap = "round";
    // Upper Golden Bicep
    ctx.strokeStyle = "#451a03"; ctx.lineWidth = 11.4; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 8.4; ctx.stroke();
    // Perforated Amber-Orange Forearm Bracer With Dark Vent Dashes!
    ctx.strokeStyle = "#451a03"; ctx.lineWidth = 11.0; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 8.0; ctx.stroke();
    ctx.save(); ctx.translate(m(ex + hx, 0.5), m(ey + hy, 0.5)); ctx.rotate(a2);
    ctx.fillStyle = "#451a03";
    new Array(-3.5, 0, 3.5).forEach(vx => { ctx.fillRect(vx, -2.4, 2.0, 1.1); ctx.fillRect(vx, 1.3, 2.0, 1.1); });
    ctx.restore();
    // Golden Elbow Ring, Hand, Spotted Lime-Green Back-Hand Ladybug & 4 Lime-Green Knuckle Pearls!
    ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(ex, ey, 4.1, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(a2);
    ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-3.2, -4.4, 9.2, 8.8, 3.2); ctx.fill(); ctx.stroke();
    drawGeLadybug(ctx, 0.6, 0, 2.5, 2.1, 0);
    new Array(-3.0, -1.0, 1.0, 3.0).forEach(ky => {
      ctx.fillStyle = "#84cc16"; ctx.strokeStyle = "#14532d"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(5.2, ky, 1.35, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    ctx.restore(); ctx.restore();
  }
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const isBarr = !!(barraging || (_ge.muda7 && _ge.muda7.target && !_ge.muda7.finished));
    const isAct = !!(isBarr || (standExtend || 0) > 0.05);
    const bk = isAct ? 0 : -16, sdOff = isAct ? 0 : -11;
    const nx = sx + m(Math.cos(angle), bk) - m(Math.sin(angle), sdOff), ny = sy + m(Math.sin(angle), bk) + m(Math.cos(angle), sdOff);
    const sc = m(scale || 1.0, 1.06), t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    ctx.save(); ctx.translate(nx, ny); ctx.rotate(angle + (isBarr ? m(pulse || 0, 0.12) : 0)); ctx.scale(sc, sc);
    ctx.globalAlpha = isAct ? 0.98 : 0.95;
    ctx.shadowColor = "#facc15"; ctx.shadowBlur = isBarr ? 22 : 12;
    const _m1 = (typeof getM1PunchOffsets === "function") ? getM1PunchOffsets(standExtend, isBarr, pulse || 0, 4, 24, 38) : { l:0, r:m(standExtend || 0, 18) };
    // 1. 2-Segment Articulated Arms + Barrage Multi-Fist Blur!
    drawGeDetailedArm(ctx, -1, -18.8, 9 + m(_m1.l, 0.35), -20.2, 20.5 + _m1.l, -11.5, -1);
    drawGeDetailedArm(ctx, -1, 18.8,  9 + m(_m1.r, 0.35), 20.2,  20.5 + _m1.r, 11.5,  1);
    if(isBarr){
      ctx.globalAlpha = 0.45;
      new Array(-1, 1).forEach(g => { const r2 = 14 + m(Math.sin(m(t, 56) + g), 10); drawGeDetailedArm(ctx, 1, m(g, 15), 14, m(g, 14), 22 + r2, m(g, 5), g); });
      ctx.globalAlpha = 0.98;
    }
    // 2. Curved Silver Hip-Loops, Sculpted Golden Muscular Torso & Perforated Amber Chest-Yoke + Collar Ring!
    new Array(-1, 1).forEach(sd => {
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(-6, m(sd, 15.5), 5.8, sd > 0 ? 0.3 : 3.4, sd > 0 ? 2.5 : 5.9); ctx.stroke();
    });
    const tg = ctx.createLinearGradient(-11, 0, 12, 0);
    tg.addColorStop(0, "#ca8a04"); tg.addColorStop(0.5, "#facc15"); tg.addColorStop(1, "#fef08a");
    ctx.fillStyle = tg; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.moveTo(9, -18); ctx.quadraticCurveTo(13, 0, 9, 18); ctx.lineTo(-8, 14.5); ctx.quadraticCurveTo(-11, 0, -8, -14.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    // U-Shaped Perforated Amber Chest-Yoke, Vent Dashes & Twin Spotted Lime-Green Chest Ladybugs!
    ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-2.5, -18.5, 12.2, 37.0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.ellipse(-3.5, 0, 4.2, 9.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#451a03";
    new Array(-14, -10, 10, 14).forEach(vy => { ctx.fillRect(0.5, vy, 2.4, 1.1); ctx.fillRect(4.5, vy, 2.4, 1.1); });
    drawGeLadybug(ctx, 4.2, -10.2, 3.4, 2.8, -0.2);
    drawGeLadybug(ctx, 4.2, 10.2,  3.4, 2.8, 0.2);
    // Raised Golden Neck-Collar Ring & Perforated Amber Pauldrons With Coiled Silver-White Spiral Feather-Wings!
    ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(4.8, 0, 10.2, 1.2, 5.08); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      const py = m(sd, 19.2); ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(-0.5, py, 7.2, 6.2, m(sd, 0.15), 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#451a03"; ctx.fillRect(-3, py - 1, 2.2, 1.1); ctx.fillRect(1, py - 1, 2.2, 1.1);
      // 3-Feather Swept Silver Wing + Coiled Ammonite Spiral Volute Base!
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(3, py); ctx.lineTo(-9, py + m(sd, 8.2)); ctx.lineTo(-6, py + m(sd, 3.8)); ctx.lineTo(-11.5, py + m(sd, 4.4)); ctx.lineTo(-3, py - m(sd, 1.5)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(1.5, py + m(sd, 1.2), 3.1, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(1.5, py + m(sd, 1.2), 1.5, 0.4, 4.8); ctx.stroke();
    });
    // 3. Ribbed Scarab Dome Helmet, Curling Ram-Scrolls, Circular Front Disc, Lime-Green Visor & Silver Tear-Pipes!
    const hg = ctx.createRadialGradient(7, -2, 1, 5.5, 0, 10);
    hg.addColorStop(0, "#fef9c3"); hg.addColorStop(0.55, "#facc15"); hg.addColorStop(1, "#ca8a04");
    ctx.fillStyle = hg; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(5.8, 0, 9.6, 8.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(3.2, 0, 7.6, -1.25, 1.25); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      ctx.beginPath(); ctx.arc(5.5, m(sd, 4.5), 2.3, 0.2, 5.1); ctx.stroke();
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(11.5, m(sd, 4.2)); ctx.lineTo(14.5, m(sd, 2.2)); ctx.stroke();
      ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.2;
    });
    ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.ellipse(11.2, 0, 3.0, 3.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#4ade80"; ctx.strokeStyle = "#14532d"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(13.0, -3.5, 1.6, 2.5, 0.35, 0, 6.283); ctx.ellipse(13.0, 3.5, 1.6, 2.5, -0.35, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.restore();
  };
  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }

// === ANIME 4-TONE GOLD EXPERIENCE & OVERHANGING BIRD'S-EYE SCARAB HELMET (NO BUG EYES) ===
  function drawGePurpleBug(ctx, x, y, rx, ry, rot){
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
    ctx.fillStyle = "#6b21a8"; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#a855f7"; ctx.beginPath(); ctx.ellipse(0.4, -0.4, m(rx, 0.65), m(ry, 0.6), 0, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(-rx, 0); ctx.lineTo(rx, 0); ctx.stroke();
    ctx.fillStyle = "#090d16";
    ctx.beginPath(); ctx.arc(0.4, -m(ry, 0.45), 0.85, 0, 6.283); ctx.arc(-0.7, m(ry, 0.45), 0.85, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  function drawGe4ToneArm(ctx, sx, sy, ex, ey, hx, hy){
    const a2 = Math.atan2(hy - ey, hx - ex);
    ctx.save(); ctx.lineCap = "round";
    // Pale Champagne-Gold Bicep -> Deep Copper-Amber Forearm Bracer + Maroon Elbow Band!
    ctx.strokeStyle = "#291505"; ctx.lineWidth = 11.2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = "#ede0b0"; ctx.lineWidth = 8.2; ctx.stroke();
    ctx.strokeStyle = "#291505"; ctx.lineWidth = 10.8; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.strokeStyle = "#c25e0e"; ctx.lineWidth = 7.8; ctx.stroke();
    ctx.save(); ctx.translate(m(ex + hx, 0.5), m(ey + hy, 0.5)); ctx.rotate(a2);
    ctx.fillStyle = "#ede0b0"; ctx.fillRect(-3.5, -1.6, 6.5, 3.2);
    ctx.restore();
    // Crimson-Maroon Elbow Ring (`image_OaMaZ9` & `image_qHsWL_`)!
    ctx.fillStyle = "#9f1239"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(ex, ey, 4.2, 0, 6.283); ctx.fill(); ctx.stroke();
    // Pale Champagne Hand + Royal Purple Back-Hand Ladybug & Purple Knuckle Studs!
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(a2);
    ctx.fillStyle = "#fef3c7"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-3.2, -4.3, 9.0, 8.6, 3.0); ctx.fill(); ctx.stroke();
    drawGePurpleBug(ctx, 0.6, 0, 2.5, 2.1, 0);
    new Array(-2.6, 0, 2.6).forEach(ky => {
      ctx.fillStyle = "#9333ea"; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.arc(5.1, ky, 1.25, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    ctx.restore(); ctx.restore();
  }
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const isBarr = !!(barraging || (_ge.muda7 && _ge.muda7.target && !_ge.muda7.finished));
    const isAct = !!(isBarr || (standExtend || 0) > 0.05);
    const bk = isAct ? 0 : -16, sdOff = isAct ? 0 : -11;
    const nx = sx + m(Math.cos(angle), bk) - m(Math.sin(angle), sdOff), ny = sy + m(Math.sin(angle), bk) + m(Math.cos(angle), sdOff);
    const sc = m(scale || 1.0, 1.05), t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    ctx.save(); ctx.translate(nx, ny); ctx.rotate(angle + (isBarr ? m(pulse || 0, 0.12) : 0)); ctx.scale(sc, sc);
    ctx.globalAlpha = isAct ? 0.98 : 0.95;
    ctx.shadowColor = "rgba(250,204,21,0.65)"; ctx.shadowBlur = isBarr ? 18 : 8;
    const _m1 = (typeof getM1PunchOffsets === "function") ? getM1PunchOffsets(standExtend, isBarr, pulse || 0, 4, 24, 38) : { l:0, r:m(standExtend || 0, 18) };
    drawGe4ToneArm(ctx, -1, -18.8, 9 + m(_m1.l, 0.35), -20.2, 20.5 + _m1.l, -11.5);
    drawGe4ToneArm(ctx, -1, 18.8,  9 + m(_m1.r, 0.35), 20.2,  20.5 + _m1.r, 11.5);
    if(isBarr){
      ctx.globalAlpha = 0.45;
      new Array(-1, 1).forEach(g => { const r2 = 14 + m(Math.sin(m(t, 56) + g), 10); drawGe4ToneArm(ctx, 1, m(g, 15), 14, m(g, 14), 22 + r2, m(g, 5)); });
      ctx.globalAlpha = 0.98;
    }
    // Silver Hip-Loops + Pale Champagne-Gold Lower Back/Torso Contrasted Against Burnt Copper-Amber Chest Yoke!
    new Array(-1, 1).forEach(sd => {
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(-6, m(sd, 15.5), 5.6, sd > 0 ? 0.3 : 3.4, sd > 0 ? 2.5 : 5.9); ctx.stroke();
    });
    const bg = ctx.createLinearGradient(-11, 0, 11, 0);
    bg.addColorStop(0, "#b8a068"); bg.addColorStop(0.55, "#ede0b0"); bg.addColorStop(1, "#fef3c7");
    ctx.fillStyle = bg; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(9, -18); ctx.quadraticCurveTo(12.5, 0, 9, 18); ctx.lineTo(-8, 14.5); ctx.quadraticCurveTo(-11, 0, -8, -14.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Burnt Copper-Amber Perforated Chest-Yoke + Royal Purple Chest Ladybugs!
    ctx.fillStyle = "#c25e0e"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(9.5, -18); ctx.lineTo(9.5, 18); ctx.lineTo(-1.5, 16); ctx.quadraticCurveTo(2.5, 0, -1.5, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#291505";
    new Array(-13.5, -9.5, 9.5, 13.5).forEach(vy => { ctx.fillRect(1.5, vy, 2.4, 1.1); ctx.fillRect(5.2, vy, 2.4, 1.1); });
    drawGePurpleBug(ctx, 4.2, -10.5, 3.4, 2.8, -0.2);
    drawGePurpleBug(ctx, 4.2, 10.5,  3.4, 2.8, 0.2);
    // Copper Shoulder Sleeves & Cool Silver-White Upright Spiral Wings!
    new Array(-1, 1).forEach(sd => {
      const py = m(sd, 19.0); ctx.fillStyle = "#c25e0e"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(-0.5, py, 6.8, 5.8, m(sd, 0.15), 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(3.2, py); ctx.lineTo(-8.5, py + m(sd, 7.2)); ctx.lineTo(-10.5, py + m(sd, 3.4)); ctx.lineTo(-2.5, py - m(sd, 1.5)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(0.8, py + m(sd, 1.2), 1.7, 0.3, 4.9); ctx.stroke();
    });
    // Full Giorno-Scaled Convex Dome Helmet (`23.5 x 22.8px`, Zero Triangle Pinch, Layered Crown & Wide Brow Arch!)
    new Array(-1, 1).forEach(sd => {
      ctx.fillStyle = "#d97706"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(3.5, m(sd, 11.2), 2.4, 1.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    // Lower/Outer Flared Helmet Brim Tier (`Wide Rounded Dome Base`)
    const bg2 = ctx.createRadialGradient(5.0, -2.5, 2.0, 4.5, 0, 13.5);
    bg2.addColorStop(0, "#fef9c3"); bg2.addColorStop(0.55, "#e7cd82"); bg2.addColorStop(1, "#9c7838");
    ctx.fillStyle = bg2; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(15.2, 0);
    ctx.quadraticCurveTo(15.0, -7.8, 9.2, -10.2);
    ctx.quadraticCurveTo(2.0, -12.2, -4.8, -9.6);
    ctx.quadraticCurveTo(-7.4, -5.0, -6.8, 0);
    ctx.quadraticCurveTo(-7.4, 5.0, -4.8, 9.6);
    ctx.quadraticCurveTo(2.0, 12.2, 9.2, 10.2);
    ctx.quadraticCurveTo(15.0, 7.8, 15.2, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Upper Rounded Cranium Cap Seam + Center Crown Seam (`Matching image_cT8g_J.png`)
    ctx.fillStyle = bg2; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(2.8, 0, 8.6, 9.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-5.8, 0); ctx.lineTo(7.4, 0); ctx.stroke();
    // Wide Rounded Front Brow Medallion Plate (`12.2px` Wide Smooth Forehead Cap!)
    const mg = ctx.createLinearGradient(7.2, 0, 15.2, 0);
    mg.addColorStop(0, "#ebd594"); mg.addColorStop(1, "#b68f46");
    ctx.fillStyle = mg; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.65;
    ctx.beginPath();
    ctx.moveTo(14.8, -5.4); ctx.quadraticCurveTo(15.8, 0, 14.8, 5.4);
    ctx.quadraticCurveTo(11.0, 6.4, 8.2, 4.4);
    ctx.quadraticCurveTo(6.8, 0, 8.2, -4.4);
    ctx.quadraticCurveTo(11.0, -6.4, 14.8, -5.4);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Bold Symmetric Forehead Spiral Volutes Flanking the Brow Plate!
    ctx.strokeStyle = "#1c0d02"; ctx.lineWidth = 1.65; ctx.lineCap = "round";
    new Array(-1, 1).forEach(sd => {
      ctx.beginPath();
      ctx.moveTo(9.2, m(sd, 4.6));
      ctx.quadraticCurveTo(6.0, m(sd, 4.8), 5.8, m(sd, 7.0));
      ctx.quadraticCurveTo(5.8, m(sd, 9.0), 8.0, m(sd, 8.8));
      ctx.quadraticCurveTo(9.4, m(sd, 8.4), 8.8, m(sd, 6.8));
      ctx.stroke();
    });
    ctx.restore();
  };
  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }

// === PART 5 LEAN KIRA/POLNAREFF BUILD FOR GIORNO (SLIM TORSO, FULL STATURE, SLIGHT COAT HEM) ===
  window.drawGiornoModel = function(ctx, standExtend, barraging, pulse){
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    const sw = m(Math.sin(m(now, 0.008)), 1.3);
    const armFwd = (standExtend > 0 || barraging) ? 9.5 : 3.2;
    const wry = !!(_ge.muda7 && _ge.muda7.t >= 2.45 && _ge.muda7.t < 4.50);
    ctx.save();
    // 1. Slight Split Passione Jacket Hem (`Only ~4px Past Back Waist, Gold-Piped — Not a Long Part 3 Trenchcoat!`)
    ctx.fillStyle = "#facc15"; ctx.beginPath();
    ctx.moveTo(-8, -13.2); ctx.quadraticCurveTo(-13.5, -14.2 + m(sw, 0.4), -14.8, -8.5 + m(sw, 0.5));
    ctx.lineTo(-12.2, 0); ctx.lineTo(-14.8, 8.5 - m(sw, 0.5)); ctx.quadraticCurveTo(-13.5, 14.2 - m(sw, 0.4), -8, 13.2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#9d174d"; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.4; ctx.beginPath();
    ctx.moveTo(-7.5, -12.0); ctx.quadraticCurveTo(-12.2, -12.8 + m(sw, 0.4), -13.4, -7.6 + m(sw, 0.5));
    ctx.lineTo(-11.0, 0); ctx.lineTo(-13.4, 7.6 - m(sw, 0.5)); ctx.quadraticCurveTo(-12.2, 12.8 - m(sw, 0.4), -7.5, 12.0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Slim Braided Golden Pigtail Resting Over Collar/Back
    for(let b = 2; b >= 0; b--){
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(-11.2 - m(b, 2.8), m(m(sw, b), 0.35), 2.5 - m(b, 0.3), 0, 6.283); ctx.fill(); ctx.stroke();
    }
    // 2. Lean Tailored Part 5 Arms (`y = ±18.0`, `7.8px` Slim Sleeves, Slight Natural Inward Guard!)
    new Array(-1, 1).forEach(side => {
      let reach = armFwd, rot = m(side, -0.09);
      if(_ge.frog){ reach = 7.5; rot = m(side, -0.32); }
      else if(_ge.graft && side === 1){ reach = 4.5; rot = -0.52; }
      else if(_ge.palm && side === 1){ reach = 13.5; rot = -0.10; }
      else if(wry){ reach = 5.5; rot = m(side, 0.34); }
      ctx.save(); ctx.translate(-1.2, m(side, 18.0)); ctx.rotate(rot);
      const ag = ctx.createLinearGradient(-2, 0, 13 + reach, 0); ag.addColorStop(0, "#9d174d"); ag.addColorStop(1, "#db2777");
      ctx.fillStyle = ag; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-2.8, -3.9, 12.8 + reach, 7.8, 3.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#84cc16"; ctx.fillRect(4.4 + reach, -3.6, 3.2, 7.2);
      ctx.fillStyle = "#facc15"; ctx.fillRect(7.6 + reach, -3.5, 1.6, 7.0);
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(10.6 + reach, 0, 3.9, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    if(_ge.frog){
      ctx.fillStyle = "#22c55e"; ctx.strokeStyle = "#14532d"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(20.5, 0, 6.8, 5.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(24.2, -2.1, 1.4, 0, 6.283); ctx.arc(24.2, 2.1, 1.4, 0, 6.283); ctx.fill();
    }
    // 3. Lean Kira-Style Capsule Torso (`20.4 x 36.6` With Gentle Waist Taper & Soft Unstroked Deltoids)
    const cg = ctx.createLinearGradient(-10.5, 0, 10.5, 0);
    cg.addColorStop(0, "#831843"); cg.addColorStop(0.55, "#be185d"); cg.addColorStop(1, "#db2777");
    ctx.fillStyle = cg; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.roundRect(-10.2, -18.3, 20.4, 36.6, 8.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#db2777"; ctx.beginPath(); ctx.arc(-1.5, -16.6, 5.8, 0, 6.283); ctx.arc(-1.5, 16.6, 5.8, 0, 6.283); ctx.fill();
    // Heart Chest Cutout, Gold Wing-Collar & Teal Spotted Ladybug Brooches
    ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.moveTo(10.2, -9.2); ctx.lineTo(10.2, 9.2); ctx.lineTo(0, 4.8); ctx.lineTo(0, -4.8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.moveTo(9.8, -7.4); ctx.lineTo(9.8, 7.4); ctx.lineTo(1.4, 3.3); ctx.lineTo(1.4, -3.3); ctx.closePath(); ctx.fill();
    new Array(-1, 1).forEach(sd => {
      ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(4.0, m(sd, 12.0), 2.4, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#090d16"; ctx.fillRect(3.5, m(sd, 12.0) - 0.9, 1.0, 1.0);
    });
    // 4. Full Adult `r = 8.6` Kira-Scale Head + Sculpted Golden Crown & 3 Front Hollow Donuts!
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(5.4, 0, 8.6, 0, 6.283); ctx.fill(); ctx.stroke();
    const hg = ctx.createLinearGradient(-12, 0, 10, 0);
    hg.addColorStop(0, "#ca8a04"); hg.addColorStop(0.5, "#eab308"); hg.addColorStop(1, "#fef08a");
    ctx.fillStyle = hg; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(8.5, 0); ctx.quadraticCurveTo(7.2, -3.5, 8.8, -6.8); ctx.quadraticCurveTo(3.2, -10.3, -6.4, -8.8);
    ctx.lineTo(-10.8, -5.8); ctx.lineTo(-9.0, -2.3); ctx.lineTo(-11.8, 0); ctx.lineTo(-9.0, 2.3); ctx.lineTo(-10.8, 5.8); ctx.lineTo(-6.4, 8.8);
    ctx.quadraticCurveTo(3.2, 10.3, 8.8, 6.8); ctx.quadraticCurveTo(7.2, 3.5, 8.5, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#a16207"; ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.moveTo(6.0, -4.3); ctx.quadraticCurveTo(0, -6.2, -7.4, -4.8); ctx.moveTo(6.4, 0); ctx.lineTo(-8.8, 0); ctx.moveTo(6.0, 4.3); ctx.quadraticCurveTo(0, 6.2, -7.4, 4.8); ctx.stroke();
    new Array(-4.7, 0, 4.7).forEach((dy, di) => {
      const dx = di === 1 ? 10.4 : 9.5;
      ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(dx, dy, 2.6, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.arc(dx + 0.7, dy, 1.1, 0, 6.283); ctx.fill();
    });
    ctx.restore();
  };
  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }

const _origLeanGiorno = window.drawGiornoModel;
  window.drawGiornoModel = function(ctx, standExtend, barraging, pulse){
    ctx.save(); ctx.scale(1.13, 1.13);
    if(_origLeanGiorno) _origLeanGiorno(ctx, standExtend, barraging, pulse);
    ctx.restore();
  };
  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }
})();




