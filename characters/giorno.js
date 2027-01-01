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
      if(p.stam != null) p.stam = Math.min(typeof getPlayerMaxStam === "function" ? getPlayerMaxStam() : 126, p.stam + 4);
    }
  };
  window.handleGiornoSkill = function(key, sk, p, ang){
    if(!p || !isGiornoSel() || _ge.muda7) return false;
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    if(key === "Z"){
      const rk = st.l_giorno_z || 0;
      _ge.rush = { t:0, maxT:1.25 + m(rk, 0.22), hitT:0, ang:ang, dmg:Math.max(2, Math.round(m(p.dmg || 16, 0.19))) };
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
        r.hitT = 0.095; const ca = Math.cos(r.ang), sa = Math.sin(r.ang), hx = p.x + m(ca, 52), hy = p.y + m(sa, 52);
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("barrage"); }catch(e){} }
        if(state.effects) state.effects.push({ type:"barrage_hit", x:p.x + m(ca, 24), y:p.y + m(sa, 24), tx:hx, ty:hy, angle:r.ang, heavy:false, color:"#facc15", life:0.15, maxLife:0.15 });
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= 58) dealGeHit(e, Math.round(m(r.dmg, dMult)), 0.12, 45, r.ang); });
      }
      if(r.t >= r.maxT){
        const hx = p.x + m(Math.cos(r.ang), 58), hy = p.y + m(Math.sin(r.ang), 58);
        spawnGePetals(hx, hy, 14, 240); state.shake = Math.max(state.shake || 0, 12);
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= 72) dealGeHit(e, Math.round(m(16, dMult)), 0.35, 320, r.ang); });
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
            const tickDmg = Math.max(2, Math.round(m(isWry ? 2.4 : 1.8, dMult)));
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
    const rL = m(_m1.l, 0.56); drawGe4ToneArm(ctx, -1, -18.2, 4.8 + m(rL, 0.35), -19.0, 12.2 + rL, -12.5);
    const rR = m(_m1.r, 0.56); drawGe4ToneArm(ctx, -1, 18.2,  4.8 + m(rR, 0.35), 19.0,  12.2 + rR, 12.5);
    if(isBarr){
      ctx.globalAlpha = 0.45;
      new Array(-1, 1).forEach(g => { const r2 = 8 + m(Math.sin(m(t, 56) + g), 7); drawGe4ToneArm(ctx, 1, m(g, 14.5), 9, m(g, 13.5), 15 + r2, m(g, 5.5)); });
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


// === GIORNO KIT V3: ORIGINAL BARRAGE, VISIBLE TIGHT M1 VFX, NO COBRA TELEPORT, ANIMATED TREE VAULT & CENTERED 7-PAGE ===
  const _ge3 = { cobras:new Array(), snares:new Map(), perch:null, mountT:0, dive:null, lotusFx:new Array(), zOff:0 };
  window.onGiornoM1Swing = function(p, step, range){
    if(!p || !isGiornoSel()) return;
    if(_ge3.perch){ triggerGeTreeVaultOff(p, p.angle || 0); return; }
    const a = p.angle || 0, hx = p.x + m(Math.cos(a), 48), hy = p.y + m(Math.sin(a), 48);
    spawnGePetals(hx, hy, step === 3 ? 8 : 4, step === 3 ? 95 : 65);
    if(step === 3 && _ge.petalCd <= 0){
      _ge.petalCd = 3.5;
      if(p.stam != null) p.stam = Math.min(typeof getPlayerMaxStam === "function" ? getPlayerMaxStam() : 126, p.stam + 5);
    }
  };
  function triggerGeTreeVaultOff(p, ang){
    if(!_ge3.perch || !p) return;
    const tr = _ge3.perch; _ge3.perch = null;
    _ge3.dive = { t:0, maxT:0.46, ang:ang, sx:tr.x, sy:tr.y, tx:tr.x + m(Math.cos(ang), 165), ty:tr.y + m(Math.sin(ang), 165), landed:false };
    p.invuln = 0.52;
    if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("hit_light"); }catch(e){} }
    if(typeof addFloater === "function") addFloater(p.x, p.y - 62, "CANOPY VAULT SLAM!!", "#fde047");
  }
  window.handleGiornoSkill = function(key, sk, p, ang){
    if(!p || !isGiornoSel() || _ge.muda7) return false;
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    if(_ge3.perch && key === "C"){ triggerGeTreeVaultOff(p, ang); return false; }
    if(_ge3.perch && (key === "Z" || key === "X" || key === "V")) triggerGeTreeVaultOff(p, ang);
    if(key === "Z"){
      const rk = st.l_giorno_z || 0;
      _ge.rush = { t:0, maxT:1.25 + m(rk, 0.22), hitT:0, ang:ang, dmg:Math.max(2, Math.round(m(p.dmg || 16, 0.19))) };
      p.barrageTimer = _ge.rush.maxT; return true;
    }
    if(key === "X"){
      const rk = st.l_giorno_x || 0;
      new Array(-0.20, 0, 0.20).forEach(off => {
        _ge3.cobras.push({ x:p.x + m(Math.cos(ang + off), 24), y:p.y + m(Math.sin(ang + off), 24), ang:ang + off, spd:590, dmg:24 + m(rk, 7), rk:rk, life:1.15 });
      });
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
      if(typeof addFloater === "function") addFloater(p.x, p.y - 38, "BRICK VIPER SNARE!", "#eab308");
      return true;
    }
    if(key === "C"){
      const rk = st.l_giorno_c || 0, trObj = { x:p.x, y:p.y, t:0, growT:0.52, maxT:4.6 + m(rk, 0.5), hit1:false, pulseCd:1.15, rk:rk, prop:null };
      _ge.trees.push(trObj); _ge3.perch = trObj; _ge3.mountT = 0; p.invuln = 0.55;
      if(typeof addFloater === "function") addFloater(p.x, p.y - 48, "OVERGROWN TREE!", "#4ade80"); return true;
    }
    if(key === "V"){
      const rk = st.l_giorno_v || 0, kMap = (typeof keys !== "undefined" && keys) ? keys : {};
      const moving = !!(kMap.KeyW || kMap.KeyA || kMap.KeyS || kMap.KeyD || kMap.ArrowUp || kMap.ArrowDown || kMap.ArrowLeft || kMap.ArrowRight) || Math.hypot(p.vx || 0, p.vy || 0) > 20;
      if(!moving){ _ge.graft = { t:0, maxT:0.48, ox:p.x, oy:p.y, heal:20 + m(rk, 6) }; if(typeof addFloater === "function") addFloater(p.x, p.y - 40, "LADYBUG VITAL SYNTHESIS!", "#2dd4bf"); }
      else { _ge.palm = { t:0, maxT:0.32, ang:ang, hit:false, rk:rk, bonus:(st.uq_giorno_lifeshot ? 1.5 : 0) }; if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } }
      return true;
    }
    if(key === "R"){
      if((p.ult || 0) < 100) return false;
      p.ult = 0; const has7 = !!(st.uq_giorno_7page);
      _ge.muda7 = { t:0, grabT:0.54, maxT:(has7 ? 6.90 : 6.30), ang:ang, target:null, hitT:0, page:1, wryDone:false, finished:false, has7:has7 };
      if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "GOLD EXPERIENCE!!", "#fde047"); return true;
    }
    return false;
  };
  const _ge3BaseStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    for(let i = _ge3.lotusFx.length - 1; i >= 0; i--){ _ge3.lotusFx[i].t += sDt; if(_ge3.lotusFx[i].t >= _ge3.lotusFx[i].maxT) _ge3.lotusFx.splice(i, 1); }
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player){ _ge3.zOff = 0; if(_ge3BaseStep) _ge3BaseStep(sDt); return; }
    const p = state.player, ens = state.enemies || new Array(), dMult = (state.stats && state.stats.dmgMult) || 1;
    // 1. Place GE M1 Slash Arcs Cleanly Out Front at Fist Reach (`56px`, Visible & Not Overshooting!)
    _ge.petals.forEach(pt => { if(pt.maxL > 0.36){ pt.life = Math.min(pt.life, 0.32); pt.maxL = 0.32; } });
    (state.effects || new Array()).forEach(ef => {
      if(ef && ef.type === "stand_m1_strike" && !ef._geClamped && Math.hypot(ef.x - p.x, ef.y - p.y) <= 95){
        ef._geClamped = true; ef.r = Math.min(ef.r || 54, 54);
        const a = ef.angle != null ? ef.angle : (p.angle || 0);
        ef.x = p.x + m(Math.cos(a), 36); ef.y = p.y + m(Math.sin(a), 36);
        ef.tx = p.x + m(Math.cos(a), 58); ef.ty = p.y + m(Math.sin(a), 58);
      }
    });
    // 2. Step [V] Graft / Soul-Sever Palm Before Base Stepper
    if(_ge.graft){
      const gr = _ge.graft; gr.t += sDt; p.x = gr.ox; p.y = gr.oy; p.vx = 0; p.vy = 0; p.invuln = Math.max(p.invuln || 0, 0.12);
      if(gr.t >= gr.maxT){
        if(typeof healPlayer === "function") healPlayer(gr.heal); else p.hp = Math.min(typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120, p.hp + gr.heal);
        p._kcBleedT = 0; p.bleedTimer = 0; _ge3.lotusFx.push({ x:p.x, y:p.y, col:"#2dd4bf", r:110, t:0, maxT:0.45 });
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= 108) dealGeHit(e, Math.round(m(16, dMult)), 0.40, 280, Math.atan2(e.y - p.y, e.x - p.x)); });
        if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "+" + gr.heal + " HP VITAL SYNTHESIS!", "#2dd4bf");
        _ge.graft = null;
      }
    }
    const svGraft = _ge.graft; _ge.graft = null;
    if(_ge.palm){
      const pm = _ge.palm; pm.t += sDt; p.invuln = Math.max(p.invuln || 0, 0.15);
      p.x += m(Math.cos(pm.ang), m(500, sDt)); p.y += m(Math.sin(pm.ang), m(500, sDt));
      if(!pm.hit){
        const hitE = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= 68);
        if(hitE){
          pm.hit = true; state.shake = 20; _ge3.lotusFx.push({ x:hitE.x, y:hitE.y, col:"#fde047", r:94, t:0, maxT:0.40 });
          dealGeHit(hitE, Math.round(m(74 + m(pm.rk, 18), dMult)), 0.55, 180, pm.ang);
          _ge.souls.set(hitE, { t:3.5 + pm.bonus, maxT:3.5 + pm.bonus, sx:hitE.x + m(Math.cos(pm.ang), 48), sy:hitE.y + m(Math.sin(pm.ang), 48), lastHp:hitE.hp });
          if(typeof healPlayer === "function") healPlayer(10);
          if(typeof addFloater === "function") addFloater(hitE.x, hitE.y - 46, "SOUL SEVERED (+30% DMG)!!", "#fde047");
        }
      }
      if(pm.t >= pm.maxT) _ge.palm = null;
    }
    const svPalm = _ge.palm; _ge.palm = null;
    // 3. Animated Tree Growth (`0.52s`), Ride-Up Elevation (`zOff`), & High Parabolic Vault-Off Dive!
    for(let i = _ge.trees.length - 1; i >= 0; i--){
      const tr = _ge.trees[i]; tr.t += sDt;
      if(!tr.hit1 && tr.t >= 0.22){
        tr.hit1 = true; state.shake = 22; _ge3.lotusFx.push({ x:tr.x, y:tr.y, col:"#fde047", r:152, t:0, maxT:0.48 });
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - tr.x, e.y - tr.y) <= 152) dealGeHit(e, Math.round(m(38 + m(tr.rk, 10), dMult)), 1.05, 410, Math.atan2(e.y - tr.y, e.x - tr.x)); });
        if(state.props){ tr.prop = { kind:"ge_life_tree", x:tr.x, y:tr.y, r:32, hp:260, maxHp:260, mass:99, col:"#b45309", mat:"wood", vx:0, vy:0, rot:0, hitFlash:0, isFixed:true }; state.props.push(tr.prop); }
      }
      tr.pulseCd -= sDt;
      if(tr.hit1 && tr.pulseCd <= 0){
        tr.pulseCd = 1.15; _ge3.lotusFx.push({ x:tr.x, y:tr.y, col:"#4ade80", r:140, t:0, maxT:0.35 });
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - tr.x, e.y - tr.y) <= 140) dealGeHit(e, Math.round(m(14 + m(tr.rk, 4), dMult)), 0.25, 110, Math.atan2(e.y - tr.y, e.x - tr.x)); });
      }
      if(tr.t >= tr.maxT){ if(_ge3.perch === tr) _ge3.perch = null; if(tr.prop && state.props){ const ix = state.props.indexOf(tr.prop); if(ix >= 0) state.props.splice(ix, 1); } _ge.trees.splice(i, 1); }
    }
    _ge3.zOff = 0;
    if(_ge3.perch){
      const tr = _ge3.perch, kMap = (typeof keys !== "undefined" && keys) ? keys : {};
      _ge3.mountT += sDt; const mk = Math.min(1, _ge3.mountT / 0.48);
      _ge3.zOff = m(38, 1 - Math.pow(1 - mk, 3)) + m(Math.sin(m(_ge3.mountT, 4)), 2.5);
      p.x = tr.x; p.y = tr.y; p.vx = 0; p.vy = 0; p.invuln = 0.25;
      if((p.dashTimer || 0) > 0 || kMap.Space){ p.dashTimer = 0; triggerGeTreeVaultOff(p, p.angle || 0); }
    }
    if(_ge3.dive){
      const dv = _ge3.dive; dv.t += sDt; p.invuln = 0.25;
      const k = Math.min(1, dv.t / dv.maxT);
      p.x = dv.sx + m(dv.tx - dv.sx, k); p.y = dv.sy + m(dv.ty - dv.sy, k);
      _ge3.zOff = m(1 - k, 38) + m(Math.sin(m(k, 3.1416)), 54);
      if(dv.t >= dv.maxT && !dv.landed){
        dv.landed = true; _ge3.zOff = 0; state.shake = 24; _ge3.lotusFx.push({ x:p.x, y:p.y, col:"#fde047", r:132, t:0, maxT:0.44 });
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= 128) dealGeHit(e, Math.round(m(34, dMult)), 0.70, 390, Math.atan2(e.y - p.y, e.x - p.x)); });
        _ge3.dive = null;
      }
    }
    // 4. Non-Teleporting Homing Cobras (`Vine-Root + Constricting Crush Burst — Giorno Stays Put!`)
    for(let i = _ge3.cobras.length - 1; i >= 0; i--){
      const cb = _ge3.cobras[i]; cb.life -= sDt;
      let near = null, bd = 340; ens.forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - cb.x, e.y - cb.y); if(d < bd){ bd = d; near = e; } } });
      if(near){ const ta = Math.atan2(near.y - cb.y, near.x - cb.x); let df = ta - cb.ang; while(df > 3.1416) df -= 6.2832; while(df < -3.1416) df += 6.2832; cb.ang += m(df, Math.min(1, m(8, sDt))); }
      cb.x += m(Math.cos(cb.ang), m(cb.spd, sDt)); cb.y += m(Math.sin(cb.ang), m(cb.spd, sDt));
      const hitC = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - cb.x, e.y - cb.y) <= (e.r || 18) + 20);
      if(hitC){
        dealGeHit(hitC, Math.round(m(cb.dmg, dMult)), 1.25, 40, cb.ang);
        _ge3.snares.set(hitC, { t:1.35, crushDone:false, dmg:Math.round(m(18 + m(cb.rk, 5), dMult)) });
        _ge3.lotusFx.push({ x:hitC.x, y:hitC.y, col:"#4ade80", r:64, t:0, maxT:0.32 }); cb.life = 0;
      }
      if(cb.life <= 0) _ge3.cobras.splice(i, 1);
    }
    _ge3.snares.forEach((sn, en) => {
      if(!en || en.hp <= 0){ _ge3.snares.delete(en); return; }
      sn.t -= sDt; en.vx = 0; en.vy = 0;
      if(!sn.crushDone && sn.t <= 0.45){ sn.crushDone = true; dealGeHit(en, sn.dmg, 0.35, 0, 0); _ge3.lotusFx.push({ x:en.x, y:en.y, col:"#fde047", r:72, t:0, maxT:0.30 }); }
      if(sn.t <= 0) _ge3.snares.delete(en);
    });
    _ge.souls.forEach((sl, en) => {
      if(!en || en.hp <= 0) return;
      if(sl.lastHp != null && en.hp < sl.lastHp){ en.hp = Math.max(1, en.hp - Math.max(2, Math.round(m(sl.lastHp - en.hp, 0.30)))); _ge3.lotusFx.push({ x:sl.sx || en.x, y:sl.sy || en.y, col:"#fde047", r:46, t:0, maxT:0.25 }); }
      sl.lastHp = en.hp;
    });
    const svTrees = _ge.trees.splice(0, _ge.trees.length);
    if(_ge3BaseStep) _ge3BaseStep(sDt);
    // Center 7-Page Muda Target Cleanly in Front of Gold Experience's Fists (`68px` Spacing)!
    if(_ge.muda7 && _ge.muda7.target && !_ge.muda7.finished){
      const md = _ge.muda7, tg = md.target;
      tg.x = p.x + m(Math.cos(md.ang), 86); tg.y = p.y + m(Math.sin(md.ang), 86);
    }
    svTrees.forEach(x => _ge.trees.push(x)); _ge.graft = svGraft; _ge.palm = svPalm;
  };
  function drawAnimatedGeTree(ctx, tr, t, isPerched){
    const gk = Math.min(1, tr.t / (tr.growT || 0.52)), ease = 1 - Math.pow(1 - gk, 3);
    ctx.save(); ctx.translate(tr.x, tr.y);
    // Stage 1: Cracking Golden Root Ring (`0.00 .. 0.25`)
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = m(3.2, 1 - gk * 0.5);
    ctx.beginPath(); ctx.ellipse(0, 4, m(68, ease), m(42, ease), 0, 0, 6.283); ctx.stroke();
    ctx.fillStyle = "rgba(9,13,22,0.44)"; ctx.beginPath(); ctx.ellipse(8, 12, m(68, ease), m(44, ease), 0, 0, 6.283); ctx.fill();
    for(let r = 0; r < 7; r++){
      const rk = Math.max(0, Math.min(1, (gk - m(r, 0.04)) / 0.55)), ra = m(r, 0.8976) + 0.25, rl = m(58 + m(r % 2, 14), rk);
      if(rl <= 1) continue;
      ctx.strokeStyle = "#451a03"; ctx.lineWidth = 10; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(m(Math.cos(ra + 0.22), m(rl, 0.55)), m(Math.sin(ra + 0.22), m(rl, 0.55)), m(Math.cos(ra), rl), m(Math.sin(ra), m(rl, 0.82))); ctx.stroke();
      ctx.strokeStyle = "#b45309"; ctx.lineWidth = 6.2; ctx.stroke();
    }
    // Stage 2: Rising Twisted Trunk & Staggered Unfurling Boughs (`0.15 .. 1.00`)
    const tk = Math.max(0.1, Math.min(1, (gk - 0.08) / 0.65)), liftY = m(-(1 - tk), 24);
    ctx.save(); ctx.translate(0, liftY); ctx.scale(tk, tk);
    ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, 0, 25, 0, 6.283); ctx.fill(); ctx.stroke();
    new Array({x:-26,y:-14,r:26,c:"#14532d"},{x:27,y:-12,r:25,c:"#15803d"},{x:-20,y:18,r:24,c:"#14532d"},{x:22,y:17,r:24,c:"#15803d"},{x:0,y:-24,r:25,c:"#16a34a"},{x:0,y:22,r:23,c:"#16a34a"},{x:0,y:-2,r:30,c:"#22c55e"}).forEach((lf, li) => {
      const lk = Math.max(0, Math.min(1, (gk - 0.22 - m(li, 0.06)) / 0.42)); if(lk <= 0.02) return;
      ctx.fillStyle = lf.c; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(lf.x, lf.y, m(lf.r, lk), 0, 6.283); ctx.fill(); ctx.stroke();
    });
    if(gk > 0.65){
      new Array({x:-22,y:-16},{x:24,y:-10},{x:-14,y:19},{x:18,y:15},{x:2,y:-24}).forEach(fl => { ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(fl.x, fl.y, 4.2, 0, 6.283); ctx.fill(); ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(fl.x, fl.y, 1.8, 0, 6.283); ctx.fill(); });
    }
    ctx.restore();
    if(isPerched){
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.2; ctx.setLineDash(new Array(10, 6));
      ctx.beginPath(); ctx.arc(0, -34, 38 + m(Math.sin(m(t, 8)), 3), 0, 6.283); ctx.stroke(); ctx.setLineDash(new Array());
      ctx.fillStyle = "#fef08a"; ctx.font = "900 8px 'Press Start 2P', monospace"; ctx.textAlign = "center";
      ctx.fillText("[SPACE / C / M1] VAULT SLAM!", 0, -82);
    }
    ctx.restore();
  }
  const _ge3BaseModel = window.drawGiornoModel;
  window.drawGiornoModel = function(ctx, standExtend, barraging, pulse){
    ctx.save();
    if(_ge3.zOff > 0.5 && typeof state !== "undefined" && state && state.player){
      const a = state.player.angle || 0, z = _ge3.zOff;
      // Draw Ground/Canopy Shadow Beneath Airborne/Perched Giorno, Then Shift Giorno Visually Up in World -Y!
      ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.beginPath(); ctx.ellipse(0, 0, Math.max(8, 18 - m(z, 0.14)), Math.max(6, 14 - m(z, 0.10)), 0, 0, 6.283); ctx.fill();
      ctx.translate(-m(Math.sin(a), z), -m(Math.cos(a), z));
      const sc = 1 + m(z, 0.0032); ctx.scale(sc, sc);
      if(_ge3.dive) ctx.rotate(0.28);
    }
    if(_ge3BaseModel) _ge3BaseModel(ctx, standExtend, barraging, pulse);
    ctx.restore();
  };
  const _ge3BaseStand = window.drawGoldExperienceStand;
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const z = _ge3.zOff || 0, diveBoost = _ge3.dive ? 0.85 : standExtend;
    if(_ge3BaseStand) _ge3BaseStand(ctx, sx, sy - z, angle, barraging, diveBoost, pulse, scale);
  };
  const _ge3BaseVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    ctx.save();
    _ge.trees.forEach(tr => drawAnimatedGeTree(ctx, tr, t, _ge3.perch === tr));
    _ge3.lotusFx.forEach(fx => { const k = fx.t / fx.maxT, inv = Math.max(0, 1 - k), rad = m(fx.r, 0.25 + m(k, 0.75)); ctx.save(); ctx.translate(fx.x, fx.y); ctx.globalAlpha = inv; ctx.strokeStyle = fx.col; ctx.lineWidth = m(4.5, inv); ctx.beginPath(); ctx.arc(0, 0, rad, 0, 6.283); ctx.stroke(); ctx.restore(); });
    _ge3.cobras.forEach(cb => {
      ctx.save(); ctx.translate(cb.x, cb.y); ctx.rotate(cb.ang); ctx.strokeStyle = "#15803d"; ctx.lineWidth = 6.5; ctx.lineCap = "round"; ctx.beginPath();
      for(let s = -26; s <= 8; s += 6){ ctx.lineTo(s, m(Math.sin(m(t, 24) + m(s, 0.35)), 5)); }
      ctx.stroke(); ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.ellipse(8, 0, 6.5, 9.2, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.ellipse(12, 0, 5.5, 4.2, 0, 0, 6.283); ctx.fill(); ctx.restore();
    });
    _ge3.snares.forEach((sn, en) => { if(en && en.hp > 0){ ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.ellipse(en.x, en.y, (en.r || 18) + 6, 10, 0, 0, 6.283); ctx.stroke(); } });
    if(_ge.graft){
      const k = _ge.graft.t / _ge.graft.maxT;
      for(let b = 0; b < 3; b++){ const ba = m(t, 7) + m(b, 2.094); drawGePurpleBug(ctx, p.x + m(Math.cos(ba), 28), p.y + m(Math.sin(ba), 22), 4.2, 3.4, ba + 1.57); }
      ctx.fillStyle = "#090d16"; ctx.fillRect(p.x - 32, p.y - 46, 64, 8); ctx.fillStyle = "#2dd4bf"; ctx.fillRect(p.x - 31, p.y - 45, m(62, k), 6);
    }
    _ge.souls.forEach((sl, en) => {
      if(!en || en.hp <= 0 || sl.sx == null) return;
      ctx.save(); ctx.strokeStyle = "rgba(253,224,71,0.75)"; ctx.lineWidth = 2.2; ctx.setLineDash(new Array(6, 5)); ctx.beginPath(); ctx.moveTo(en.x, en.y); ctx.lineTo(sl.sx, sl.sy); ctx.stroke(); ctx.setLineDash(new Array());
      ctx.globalAlpha = 0.68; ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(sl.sx - 10, sl.sy - 15, 20, 30, 7); ctx.fill(); ctx.stroke(); ctx.restore();
    });
    // Centered 216px 7-Page Muda Plaque Positioned Cleanly Over the Clash Midpoint!
    const svMuda = _ge.muda7;
    if(svMuda && svMuda.target){
      const mx = p.x + m(Math.cos(svMuda.ang), 34), my = p.y + m(Math.sin(svMuda.ang), 34);
      const g = ctx.createRadialGradient(mx, my, 8, mx, my, 130); g.addColorStop(0, "rgba(253,224,71,0.34)"); g.addColorStop(1, "rgba(236,72,153,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, 130, 0, 6.283); ctx.fill();
      ctx.fillStyle = "rgba(9,13,22,0.92)"; ctx.fillRect(mx - 108, my - 76, 216, 26);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.strokeRect(mx - 108, my - 76, 216, 26);
      ctx.fillStyle = (svMuda.page >= 4 && svMuda.page <= 5) ? "#4ade80" : "#fde047";
      ctx.font = "900 10px 'Press Start 2P', monospace"; ctx.textAlign = "center";
      ctx.fillText("PAGE " + svMuda.page + " / 7 MUDA!", mx, my - 59);
      _ge.muda7 = null;
    }
    ctx.restore();
    const svT = _ge.trees.splice(0, _ge.trees.length), svS = new Map(_ge.souls); _ge.souls.clear();
    if(_ge3BaseVfx) _ge3BaseVfx(ctx);
    svT.forEach(x => _ge.trees.push(x)); svS.forEach((v, k) => _ge.souls.set(k, v)); if(svMuda) _ge.muda7 = svMuda;
  };

// === TIGHT HOP-OFF METEOR PUNCH POSE & BRICK-VIPER ENSNARE (`image_uqkhag.png`) ===
  const _ge4PrevStand = window.drawGoldExperienceStand;
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    if(_ge3.dive && typeof state !== "undefined" && state && state.player){
      const p = state.player, dv = _ge3.dive, k = Math.min(1, dv.t / dv.maxT), z = _ge3.zOff || 0;
      // Lock GE Tightly 18px In Front of Airborne Giorno & Animate Overhead Coil -> Downward Meteor Fist Smash!
      const lx = p.x + m(Math.cos(angle), 18), ly = p.y + m(Math.sin(angle), 18) - z;
      const slamExt = k < 0.42 ? 0.05 : 1.0, tilt = k < 0.42 ? -0.28 : 0.38;
      ctx.save();
      if(k >= 0.42){
        ctx.strokeStyle = "rgba(253,224,71,0.75)"; ctx.lineWidth = 3.2;
        for(let s = -1; s <= 1; s++){ ctx.beginPath(); ctx.moveTo(lx + m(s, 10), ly - 24); ctx.lineTo(lx + m(Math.cos(angle), 28) + m(s, 8), ly + 18); ctx.stroke(); }
      }
      if(_ge3BaseStand) _ge3BaseStand(ctx, lx, ly, angle + tilt, false, slamExt, pulse, scale);
      if(k >= 0.42){
        const fx = lx + m(Math.cos(angle), 26), fy = ly + m(Math.sin(angle), 26) + 8;
        const fg = ctx.createRadialGradient(fx, fy, 2, fx, fy, 22);
        fg.addColorStop(0, "rgba(255,255,255,0.90)"); fg.addColorStop(0.5, "rgba(250,204,21,0.65)"); fg.addColorStop(1, "rgba(245,158,11,0)");
        ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(fx, fy, 22, 0, 6.283); ctx.fill();
      }
      ctx.restore();
      return;
    }
    if(_ge4PrevStand) _ge4PrevStand(ctx, sx, sy, angle, barraging, standExtend, pulse, scale);
  };
  function drawBrickViper(ctx, x, y, ang, t){
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.lineCap = "round";
    // Terracotta Brick Transmutation Dust & Sinuous Tan-Ochre Viper Body (`#d6b37c` + `#291505` Outline)
    ctx.strokeStyle = "#291505"; ctx.lineWidth = 8.6; ctx.beginPath();
    for(let s = -28; s <= 10; s += 5){ const wy = m(Math.sin(m(t, 22) + m(s, 0.34)), 5.2); if(s === -28) ctx.moveTo(s, wy); else ctx.lineTo(s, wy); }
    ctx.stroke();
    ctx.strokeStyle = "#d6b37c"; ctx.lineWidth = 5.8; ctx.stroke();
    // Dark Espresso-Brown Saddle Blotches Along Back (`Matching image_uqkhag.png 1:1!`)
    ctx.fillStyle = "#451a03";
    for(let s = -24; s <= 6; s += 6){
      const wy = m(Math.sin(m(t, 22) + m(s, 0.34)), 5.2);
      ctx.beginPath(); ctx.ellipse(s, wy, 2.3, 3.0, 0, 0, 6.283); ctx.fill();
    }
    // Triangular Pit-Viper Asp Head, Dark Eye-Stripe, Amber Slit Eyes & Forked Red Tongue!
    ctx.fillStyle = "#c29b61"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(6, -5.0); ctx.lineTo(17, -1.8); ctx.lineTo(18.5, 0); ctx.lineTo(17, 1.8); ctx.lineTo(6, 5.0); ctx.lineTo(4, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(7, -3.5); ctx.lineTo(14, -1.8); ctx.moveTo(7, 3.5); ctx.lineTo(14, 1.8); ctx.stroke();
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(12.5, -2.4, 1.2, 0, 6.283); ctx.arc(12.5, 2.4, 1.2, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(18.5, 0); ctx.lineTo(23, -2.2); ctx.moveTo(18.5, 0); ctx.lineTo(23, 2.2); ctx.stroke();
    ctx.restore();
  }
  function drawCoiledViperSnare(ctx, en, sn, t){
    if(!en || en.hp <= 0) return;
    const rad = (en.r || 18) + 5, sq = 1 - m(Math.max(0, 1.35 - sn.t), 0.10);
    ctx.save(); ctx.translate(en.x, en.y);
    // Crumbling Terracotta Brick Chunks & Golden Transmutation Halo At Base
    ctx.strokeStyle = "rgba(250,204,21,0.45)"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.ellipse(0, 10, m(rad, 1.15), 8, 0, 0, 6.283); ctx.stroke();
    for(let b = 0; b < 4; b++){ const ba = m(b, 1.57) + 0.4; ctx.fillStyle = "#b45309"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.1; ctx.fillRect(m(Math.cos(ba), rad) - 3, 8 + m(Math.sin(ba), 5), 6, 4); }
    // 3 Layered Constricting Tan-and-Espresso Banded Snake Coils + Biting Viper Head!
    new Array(-9, -1, 7).forEach((cy, ci) => {
      const rx = m(rad, sq) - m(ci === 1 ? -1.5 : 1, 1), tilt = m(ci - 1, 0.16) + m(Math.sin(m(t, 12) + ci), 0.06);
      ctx.save(); ctx.translate(0, cy); ctx.rotate(tilt);
      ctx.strokeStyle = "#291505"; ctx.lineWidth = 7.4; ctx.beginPath(); ctx.ellipse(0, 0, rx, 7.2, 0, -0.2, 3.35); ctx.stroke();
      ctx.strokeStyle = "#d6b37c"; ctx.lineWidth = 4.8; ctx.stroke();
      ctx.strokeStyle = "#451a03"; ctx.lineWidth = 4.6; ctx.setLineDash(new Array(4, 5)); ctx.lineDashOffset = -m(t, 18);
      ctx.beginPath(); ctx.ellipse(0, 0, rx, 7.2, 0, -0.1, 3.25); ctx.stroke(); ctx.setLineDash(new Array());
      ctx.restore();
    });
    const hx = m(rad, 0.72), hy = -11 + m(Math.sin(m(t, 14)), 2);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(2.65);
    ctx.fillStyle = "#c29b61"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-4, -4.2); ctx.lineTo(7, 0); ctx.lineTo(-4, 4.2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(2, -1.8, 1.1, 0, 6.283); ctx.arc(2, 1.8, 1.1, 0, 6.283); ctx.fill();
    ctx.restore(); ctx.restore();
  }
  const _ge4PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    // Shift Any 7-Page Muda Barrage Hit Bursts Directly Onto the Pinned Target (`86px`) & Raise Banner Above WRYYYY!
    if(_ge.muda7 && _ge.muda7.target){
      const tg = _ge.muda7.target, ca = Math.cos(_ge.muda7.ang), sa = Math.sin(_ge.muda7.ang);
      tg.x = p.x + m(ca, 86); tg.y = p.y + m(sa, 86);
      (state.effects || new Array()).forEach(ef => {
        if(ef && ef.type === "barrage_hit" && !ef._ge7Fixed){
          ef._ge7Fixed = true; ef.x = p.x + m(ca, 52); ef.y = p.y + m(sa, 52); ef.tx = tg.x; ef.ty = tg.y;
        }
      });
    }
    const svC = _ge3.cobras.splice(0, _ge3.cobras.length), svSn = new Map(_ge3.snares); _ge3.snares.clear();
    const svMd = _ge.muda7; _ge.muda7 = null;
    if(_ge4PrevVfx) _ge4PrevVfx(ctx);
    svC.forEach(x => _ge3.cobras.push(x)); svSn.forEach((v, k) => _ge3.snares.set(k, v)); _ge.muda7 = svMd;
    ctx.save();
    _ge3.cobras.forEach(cb => drawBrickViper(ctx, cb.x, cb.y, cb.ang, t));
    _ge3.snares.forEach((sn, en) => drawCoiledViperSnare(ctx, en, sn, t));
    if(svMd && svMd.target){
      const mx = p.x + m(Math.cos(svMd.ang), 44), my = p.y + m(Math.sin(svMd.ang), 44);
      const g = ctx.createRadialGradient(mx, my, 8, mx, my, 135); g.addColorStop(0, "rgba(253,224,71,0.34)"); g.addColorStop(1, "rgba(236,72,153,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, 135, 0, 6.283); ctx.fill();
      ctx.fillStyle = "rgba(9,13,22,0.94)"; ctx.fillRect(mx - 110, my - 96, 220, 26);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.strokeRect(mx - 110, my - 96, 220, 26);
      ctx.fillStyle = (svMd.page >= 4 && svMd.page <= 5) ? "#4ade80" : "#fde047";
      ctx.font = "900 10px 'Press Start 2P', monospace"; ctx.textAlign = "center";
      ctx.fillText("PAGE " + svMd.page + " / 7 MUDA!", mx, my - 79);
    }
    ctx.restore();
  };
  if(typeof CHARACTERS !== "undefined" && CHARACTERS.giorno){
    CHARACTERS.giorno.skills.X.name = "Brick-Viper Snare";
    CHARACTERS.giorno.skills.X.desc = "Transmutes floor bricks into homing banded Vipers that coil & crush enemies!";
  }

// === ETHEREAL ENEMY-COLORED FLAME-WISP SOUL & HIGH-IMPACT SOUL-PUNCH VFX ===
  const _ge5 = { ghosts:new Array(), cones:new Array(), sparks:new Array(), ribbons:new Array() };
  const _ge5PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    for(let i = _ge5.ghosts.length - 1; i >= 0; i--){ _ge5.ghosts[i].t += sDt; if(_ge5.ghosts[i].t >= _ge5.ghosts[i].maxT) _ge5.ghosts.splice(i, 1); }
    for(let i = _ge5.cones.length - 1; i >= 0; i--){ _ge5.cones[i].t += sDt; if(_ge5.cones[i].t >= _ge5.cones[i].maxT) _ge5.cones.splice(i, 1); }
    for(let i = _ge5.ribbons.length - 1; i >= 0; i--){ _ge5.ribbons[i].t += sDt; if(_ge5.ribbons[i].t >= _ge5.ribbons[i].maxT) _ge5.ribbons.splice(i, 1); }
    for(let i = _ge5.sparks.length - 1; i >= 0; i--){ const sp = _ge5.sparks[i]; sp.x += m(sp.vx, sDt); sp.y += m(sp.vy, sDt); sp.vy -= m(38, sDt); sp.life -= sDt; if(sp.life <= 0) _ge5.sparks.splice(i, 1); }
    // Intercept Moving [V] Soul-Punch For Golden Wind Trail, Contact Hit-Stop & Animated Soul Rip!
    if(isGiornoSel() && typeof state !== "undefined" && state && state.player && _ge.palm){
      const p = state.player, pm = _ge.palm, ens = state.enemies || new Array(), dMult = (state.stats && state.stats.dmgMult) || 1;
      if(!pm._v5){ pm._v5 = true; pm.maxT = 0.44; pm.stopT = 0; pm.ghCd = 0; _ge5.ribbons.push({ x:p.x, y:p.y, ang:pm.ang, t:0, maxT:0.36 }); }
      pm.t += sDt; p.invuln = Math.max(p.invuln || 0, 0.18); p.standExtend = 0.95;
      if(pm.stopT > 0){ pm.stopT -= sDt; p.vx = 0; p.vy = 0; }
      else if(!pm.hit){
        p.x += m(Math.cos(pm.ang), m(560, sDt)); p.y += m(Math.sin(pm.ang), m(560, sDt));
        pm.ghCd -= sDt;
        if(pm.ghCd <= 0){ pm.ghCd = 0.045; _ge5.ghosts.push({ x:p.x, y:p.y, ang:pm.ang, t:0, maxT:0.24 }); }
        const hitE = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= 72);
        if(hitE){
          pm.hit = true; pm.stopT = 0.11; state.shake = 28;
          const eCol = hitE.color || "#fde047", ca = Math.cos(pm.ang), sa = Math.sin(pm.ang);
          if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
          if(state.effects) state.effects.push({ type:"sp_mach_ring", x:hitE.x, y:hitE.y, angle:pm.ang, r:74, color:"#fde047", life:0.30, maxLife:0.30 });
          _ge5.cones.push({ x:hitE.x, y:hitE.y, ang:pm.ang, col:eCol, t:0, maxT:0.42 });
          _ge3.lotusFx.push({ x:hitE.x, y:hitE.y, col:eCol, r:112, t:0, maxT:0.44 });
          for(let k = 0; k < 16; k++){
            const ka = pm.ang + m((Math.random() - 0.5), 1.15), kv = 180 + m(Math.random(), 240);
            _ge5.sparks.push({ x:hitE.x, y:hitE.y, vx:m(Math.cos(ka), kv), vy:m(Math.sin(ka), kv), r:3.2 + m(Math.random(), 3), col:(k % 3 === 0 ? "#fde047" : eCol), life:0.52, maxL:0.52 });
          }
          dealGeHit(hitE, Math.round(m(36 + m(pm.rk, 10), dMult)), 0.55, 190, pm.ang);
          _ge.souls.set(hitE, { t:3.6 + pm.bonus, maxT:3.6 + pm.bonus, ejectT:0, ang:pm.ang, col:eCol, sx:hitE.x, sy:hitE.y, pulseT:0.3, lastHp:hitE.hp });
          if(typeof healPlayer === "function") healPlayer(10);
          if(typeof addFloater === "function") addFloater(hitE.x, hitE.y - 48, "SOUL PUNCHED OUT (+30% DMG)!!", "#fde047");
        }
      }
      const keepPm = pm.t < pm.maxT ? pm : null;
      _ge.palm = null;
      if(_ge5PrevStep) _ge5PrevStep(sDt);
      _ge.palm = keepPm;
    } else {
      if(_ge5PrevStep) _ge5PrevStep(sDt);
    }
    // Smoothly Slide Newly Ejected Flame-Wisp Souls Out the Back of the Enemy (`0px -> 64px` Deceleration) & Emit Embers!
    _ge.souls.forEach((sl, en) => {
      if(!en || en.hp <= 0) return;
      if(sl.col == null) sl.col = en.color || "#fde047";
      sl.ejectT = Math.min(0.28, (sl.ejectT != null ? sl.ejectT : 0.28) + sDt);
      const ek = 1 - Math.pow(1 - (sl.ejectT / 0.28), 3), dist = m(64, ek), a = sl.ang != null ? sl.ang : 0;
      sl.sx = en.x + m(Math.cos(a), dist); sl.sy = en.y + m(Math.sin(a), dist);
      if((sl.pulseT || 0) > 0) sl.pulseT = Math.max(0, sl.pulseT - sDt);
      if(Math.random() < 0.35){
        _ge5.sparks.push({ x:sl.sx + m((Math.random() - 0.5), 22), y:sl.sy + m((Math.random() - 0.5), 18), vx:m((Math.random() - 0.5), 26), vy:-32 - m(Math.random(), 28), r:2.4 + m(Math.random(), 2.2), col:sl.col, life:0.45, maxL:0.45 });
      }
    });
  };
  function drawEtherealSoulFlame(ctx, en, sl, t){
    if(!en || en.hp <= 0 || sl.sx == null) return;
    const baseR = m(en.r || 19, 1.42), col = sl.col || en.color || "#fde047";
    const fade = Math.min(1, sl.t / 0.45), bx = sl.sx, by = sl.sy + m(Math.sin(m(t, 5.5)), 4);
    ctx.save();
    // 1. Wavering Spectral Umbilical Flame-Cord Linking Physical Body -> Severed Soul Wisp!
    ctx.globalAlpha = m(0.62, fade); ctx.strokeStyle = col; ctx.lineWidth = 4.2;
    const mx = m(en.x + bx, 0.5) + m(Math.sin(m(t, 9)), 8), my = m(en.y + by, 0.5) - 10 + m(Math.cos(m(t, 9)), 6);
    ctx.beginPath(); ctx.moveTo(en.x, en.y); ctx.quadraticCurveTo(mx, my, bx, by); ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.stroke();
    // 2. Scaled-Up Animated Multi-Tongue Ethereal Flame Wisp (`Same Color as Enemy + Hot-White Inner Core!`)
    ctx.translate(bx, by);
    ctx.shadowColor = col; ctx.shadowBlur = 22;
    ctx.globalAlpha = m(0.32, fade); ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(0, -4, m(baseR, 1.32), 0, 6.283); ctx.fill();
    // Undulating Outer Enemy-Colored Spirit-Flame Crown (7 Dancing Flame Tongues Rising Upward!)
    ctx.globalAlpha = m(0.74, fade); ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, m(baseR, 0.85));
    ctx.quadraticCurveTo(m(baseR, 1.08), m(baseR, 0.55), m(baseR, 0.92), -m(baseR, 0.15));
    for(let f = 3; f >= -3; f--){
      const fx = m(f, m(baseR, 0.28)), sway = m(Math.sin(m(t, 11) + m(f, 1.3)), 5.5);
      const tipH = -m(baseR, 1.45 - m(Math.abs(f), 0.18)) + m(Math.cos(m(t, 13) + f), 5);
      ctx.quadraticCurveTo(fx + sway + m(baseR, 0.14), m(tipH, 0.45), fx + sway, tipH);
    }
    ctx.quadraticCurveTo(-m(baseR, 1.08), m(baseR, 0.55), 0, m(baseR, 0.85));
    ctx.closePath(); ctx.fill();
    // Inner Bright White-Gold Spirit Core Wisp + Glowing Spectral Eyes!
    ctx.globalAlpha = m(0.86, fade); ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(0, m(baseR, 0.46));
    ctx.quadraticCurveTo(m(baseR, 0.52), m(baseR, 0.22), m(baseR, 0.34), -m(baseR, 0.35));
    ctx.quadraticCurveTo(m(Math.sin(m(t, 12)), 4), -m(baseR, 0.98), -m(baseR, 0.34), -m(baseR, 0.35));
    ctx.quadraticCurveTo(-m(baseR, 0.52), m(baseR, 0.22), 0, m(baseR, 0.46));
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(-m(baseR, 0.18), -2, 2.2, 3.6, -0.15, 0, 6.283); ctx.ellipse(m(baseR, 0.18), -2, 2.2, 3.6, 0.15, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  const _ge5PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    const svSouls = new Map(_ge.souls); _ge.souls.clear();
    if(_ge5PrevVfx) _ge5PrevVfx(ctx);
    svSouls.forEach((v, k) => _ge.souls.set(k, v));
    ctx.save();
    // 1. Soul-Punch Dash Afterimages, Helical Golden Wind Stream, Lunge Fist Flare & Through-Back Astral Blast Cone!
    _ge5.ghosts.forEach(gh => {
      const inv = 1 - gh.t / gh.maxT; ctx.save(); ctx.translate(gh.x, gh.y); ctx.rotate(gh.ang);
      ctx.globalAlpha = m(0.42, inv); ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.ellipse(12, 0, 22, 14, 0, 0, 6.283); ctx.fill(); ctx.restore();
    });
    _ge5.ribbons.forEach(rb => {
      const k = rb.t / rb.maxT, inv = 1 - k; ctx.save(); ctx.translate(rb.x, rb.y); ctx.rotate(rb.ang);
      ctx.globalAlpha = inv; ctx.strokeStyle = "#fde047"; ctx.lineWidth = m(3.2, inv);
      new Array(-1, 1).forEach(sd => {
        ctx.beginPath();
        for(let x = 0; x <= 145; x += 14){ const wy = m(sd, m(Math.sin(m(x, 0.06) - m(t, 28)), 16)); if(x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy); }
        ctx.stroke();
      });
      ctx.restore();
    });
    if(_ge.palm && !_ge.palm.hit){
      const a = _ge.palm.ang, fx = p.x + m(Math.cos(a), 36), fy = p.y + m(Math.sin(a), 36);
      const fg = ctx.createRadialGradient(fx, fy, 2, fx, fy, 28);
      fg.addColorStop(0, "#ffffff"); fg.addColorStop(0.45, "rgba(253,224,71,0.85)"); fg.addColorStop(1, "rgba(245,158,11,0)");
      ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(fx, fy, 28, 0, 6.283); ctx.fill();
    }
    _ge5.cones.forEach(cn => {
      const k = cn.t / cn.maxT, inv = 1 - k, len = 45 + m(k, 85), sp = 18 + m(k, 38);
      ctx.save(); ctx.translate(cn.x, cn.y); ctx.rotate(cn.ang); ctx.globalAlpha = m(0.82, inv);
      const cg = ctx.createLinearGradient(0, 0, len, 0); cg.addColorStop(0, "#ffffff"); cg.addColorStop(0.4, cn.col); cg.addColorStop(1, "rgba(253,224,71,0)");
      ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(4, -6); ctx.lineTo(len, -sp); ctx.lineTo(m(len, 1.12), 0); ctx.lineTo(len, sp); ctx.lineTo(4, 6); ctx.closePath(); ctx.fill();
      ctx.restore();
    });
    _ge5.sparks.forEach(sp => {
      ctx.save(); ctx.globalAlpha = Math.max(0, sp.life / sp.maxL); ctx.fillStyle = sp.col;
      ctx.shadowColor = sp.col; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.r, 0, 6.283); ctx.fill(); ctx.restore();
    });
    // 2. Render Scaled-Up Enemy-Colored Animated Ethereal Flame-Wisp Souls!
    _ge.souls.forEach((sl, en) => drawEtherealSoulFlame(ctx, en, sl, t));
    ctx.restore();
  };

// === DEADLY 7-PAGE MUDA KNOCKOUT COIL, HIGH-VELOCITY RAGDOLL LAUNCH & WALL CRASH ===
  const _geLaunches = new Array();
  const _ge6PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    // Intercept Final 0.55s of 7-Page Muda For a 0.32s Sun-Fist Coil -> Lethal Ragdoll Knockout!
    if(isGiornoSel() && typeof state !== "undefined" && state && state.player && _ge.muda7 && _ge.muda7.target){
      const p = state.player, md = _ge.muda7, tg = md.target, dMult = (state.stats && state.stats.dmgMult) || 1;
      const bt = md.t - md.grabT, bDur = md.maxT - md.grabT - 0.55;
      if(bt >= bDur - 0.02 && !md._koDone){
        md.finished = true; md.page = 7; p.barrageTimer = 0;
        const ca = Math.cos(md.ang), sa = Math.sin(md.ang);
        if(!md._koCoilT){
          md._koCoilT = 0.001;
          if(typeof addFloater === "function") addFloater(p.x, p.y - 56, "MUDA...!!", "#ffffff");
        } else {
          md._koCoilT += sDt;
        }
        if(md._koCoilT < 0.32){
          p.standExtend = -0.35;
          if(tg && tg.hp > 0){ tg.x = p.x + m(ca, 84); tg.y = p.y + m(sa, 84); tg.vx = 0; tg.vy = 0; tg.stun = 0.6; }
        } else {
          md._koDone = true; p.standExtend = 1.15; state.shake = 48;
          if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
          const ix = p.x + m(ca, 76), iy = p.y + m(sa, 76);
          spawnGePetals(ix, iy, 44, 480);
          _ge5.cones.push({ x:ix, y:iy, ang:md.ang, col:"#fde047", t:0, maxT:0.52 });
          _ge3.lotusFx.push({ x:ix, y:iy, col:"#ffffff", r:165, t:0, maxT:0.48 });
          if(state.effects){
            state.effects.push({ type:"sp_mach_ring", x:ix, y:iy, angle:md.ang, r:110, color:"#fde047", life:0.38, maxLife:0.38 });
            state.effects.push({ type:"stand_m1_strike", x:p.x + m(ca, 44), y:p.y + m(sa, 44), tx:ix + m(ca, 36), ty:iy + m(sa, 36), angle:md.ang, dir:1, r:92, heavy:true, color:"#fde047", life:0.34, maxLife:0.34 });
          }
          if(tg && tg.hp > 0){
            const koDmg = Math.round(m(md.has7 ? 115 : 95, dMult));
            dealGeHit(tg, koDmg, 1.55, 1350, md.ang);
            _geLaunches.push({ en:tg, vx:m(ca, 1480), vy:m(sa, 1480), ang:md.ang, t:0, maxT:0.48, trailCd:0, crashed:false, dMult:dMult });
          }
          if(typeof addFloater === "function") addFloater(ix, iy - 54, "7-PAGE KNOCKOUT!!", "#fde047");
        }
      }
    }
    if(_ge6PrevStep) _ge6PrevStep(sDt);
    // Step High-Velocity Ragdoll Flight, Shock-Ring Wake & Arena Wall-Crash Slam!
    const w = typeof canvas !== "undefined" ? canvas.width : 1280, h = typeof canvas !== "undefined" ? canvas.height : 720;
    for(let i = _geLaunches.length - 1; i >= 0; i--){
      const ln = _geLaunches[i], en = ln.en; ln.t += sDt;
      if(!en || en.hp <= 0 || ln.t >= ln.maxT){ _geLaunches.splice(i, 1); continue; }
      const damp = 1 - (ln.t / ln.maxT);
      const nx = en.x + m(m(ln.vx, damp), sDt), ny = en.y + m(m(ln.vy, damp), sDt);
      en.x = Math.max(44, Math.min(w - 44, nx)); en.y = Math.max(66, Math.min(h - 110, ny));
      ln.trailCd -= sDt;
      if(ln.trailCd <= 0){ ln.trailCd = 0.065; _ge3.lotusFx.push({ x:en.x, y:en.y, col:"#fde047", r:52, t:0, maxT:0.26 }); }
      if(!ln.crashed && (nx <= 44 || nx >= w - 44 || ny <= 66 || ny >= h - 110)){
        ln.crashed = true; state.shake = Math.max(state.shake || 0, 32);
        _ge3.lotusFx.push({ x:en.x, y:en.y, col:"#4ade80", r:128, t:0, maxT:0.42 });
        dealGeHit(en, Math.round(m(38, ln.dMult)), 1.2, 0, ln.ang);
        if(typeof addFloater === "function") addFloater(en.x, en.y - 42, "WALL CRASH!!", "#fde047");
        ln.t = ln.maxT;
      }
    }
  };
  const _ge6PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(_ge6PrevVfx) _ge6PrevVfx(ctx);
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player || !_ge.muda7) return;
    const md = _ge.muda7;
    if(md._koCoilT && !md._koDone){
      const p = state.player, k = Math.min(1, md._koCoilT / 0.32), a = md.ang;
      const fx = p.x + m(Math.cos(a), 34), fy = p.y + m(Math.sin(a), 34);
      ctx.save();
      const g = ctx.createRadialGradient(fx, fy, 2, fx, fy, 18 + m(k, 32));
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.5, "rgba(253,224,71,0.90)"); g.addColorStop(1, "rgba(245,158,11,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, fy, 18 + m(k, 32), 0, 6.283); ctx.fill();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(fx, fy, m(1 - k, 68) + 14, 0, 6.283); ctx.stroke();
      ctx.restore();
    }
  };

// === GIORNO LEGENDARY SKILL EXPANSIONS (Z VINE PILLARS, X VIPER BROOD/VENOM, C PERCH REGEN/METEOR, V ARMOR/BUGS/RESONANCE) ===
  const _geLeg = { vines:new Array(), bugs:new Array(), armorT:0, armorRed:0, armorHp:null, perchHealCd:0.5 };
  const _ge7PrevSkill = window.handleGiornoSkill;
  window.handleGiornoSkill = function(key, sk, p, ang){
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    if(key === "X" && isGiornoSel() && p && !_ge.muda7){
      if(_ge3.perch) triggerGeTreeVaultOff(p, ang);
      const rk = st.l_giorno_x || 0, total = 3 + rk;
      for(let i = 0; i < total; i++){
        const off = m(i - m(total - 1, 0.5), 0.17);
        _ge3.cobras.push({ x:p.x + m(Math.cos(ang + off), 24), y:p.y + m(Math.sin(ang + off), 24), ang:ang + off, spd:590 + m(rk, 25), dmg:24 + m(rk, 7), rk:rk, life:1.25 });
      }
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
      if(typeof addFloater === "function") addFloater(p.x, p.y - 38, "BRICK-VIPER BROOD (" + total + ")!", "#eab308");
      return true;
    }
    const ok = _ge7PrevSkill ? _ge7PrevSkill(key, sk, p, ang) : false;
    if(ok && key === "Z" && _ge.rush){
      const rk = st.l_giorno_z || 0;
      _ge.rush.dmg = Math.max(4, Math.round(m(_ge.rush.dmg, 1 + m(rk, 0.15))));
      _ge.rush._legRk = rk;
    }
    return ok;
  };
  const _ge7PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    const p = (typeof state !== "undefined" && state) ? state.player : null;
    const ens = (typeof state !== "undefined" && state && state.enemies) ? state.enemies : new Array();
    const dMult = (st && st.dmgMult) || 1;
    const hadRush = (_ge.rush && _ge.rush._legRk > 0) ? { ang:_ge.rush.ang, rk:_ge.rush._legRk } : null;
    const hadGraft = _ge.graft ? true : false;
    const hadDive = (_ge3.dive && !_ge3.dive.landed) ? { ang:_ge3.dive.ang } : null;
    if(_ge7PrevStep) _ge7PrevStep(sDt);
    if(!isGiornoSel() || !p) return;
    // 1. [Z] Legendary: Cascading Golden Vine Pillars Erupt Forward on Rush Finisher!
    if(hadRush && !_ge.rush){
      for(let v = 1; v <= hadRush.rk; v++){
        _geLeg.vines.push({ x:p.x + m(Math.cos(hadRush.ang), 56 + m(v, 52)), y:p.y + m(Math.sin(hadRush.ang), 56 + m(v, 52)), delay:m(v - 1, 0.11), t:0, maxT:0.55, hit:false, dmg:Math.round(m(24 + m(hadRush.rk, 6), dMult)) });
      }
    }
    for(let i = _geLeg.vines.length - 1; i >= 0; i--){
      const vn = _geLeg.vines[i]; if(vn.delay > 0){ vn.delay -= sDt; continue; }
      vn.t += sDt;
      if(!vn.hit){
        vn.hit = true; _ge3.lotusFx.push({ x:vn.x, y:vn.y, col:"#4ade80", r:64, t:0, maxT:0.34 });
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - vn.x, e.y - vn.y) <= 62) dealGeHit(e, vn.dmg, 0.45, 220, Math.atan2(e.y - vn.y, e.x - vn.x)); });
      }
      if(vn.t >= vn.maxT) _geLeg.vines.splice(i, 1);
    }
    // 2. [X] Legendary: Longer Constriction & Neurotoxin Venom Ticks!
    const xRk = st.l_giorno_x || 0;
    if(xRk > 0){
      _ge3.snares.forEach((sn, en) => {
        if(!sn._xBoosted){ sn._xBoosted = true; sn.t += m(xRk, 0.30); sn.venCd = 0.38; }
        sn.venCd -= sDt;
        if(sn.venCd <= 0 && en && en.hp > 0){
          sn.venCd = 0.38; dealGeHit(en, Math.round(m(7 + m(xRk, 4), dMult)), 0.1, 0, 0);
          if(typeof addFloater === "function") addFloater(en.x, en.y - 28, "VENOM!", "#a3e635");
        }
      });
    }
    // 3. [C] Legendary: Perched Canopy Regen + Supercharged Meteor Vault Slam!
    const cRk = st.l_giorno_c || 0;
    if(cRk > 0 && _ge3.perch){
      _geLeg.perchHealCd -= sDt;
      if(_geLeg.perchHealCd <= 0){
        _geLeg.perchHealCd = 0.85; const hAmt = 3 + m(cRk, 2);
        if(typeof healPlayer === "function") healPlayer(hAmt); else p.hp = Math.min(typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120, p.hp + hAmt);
        spawnGePetals(p.x, p.y - 28, 5, 80);
      }
    }
    if(cRk > 0 && hadDive && !_ge3.dive){
      const exR = 128 + m(cRk, 26), exDmg = Math.round(m(m(cRk, 26), dMult));
      _ge3.lotusFx.push({ x:p.x, y:p.y, col:"#4ade80", r:exR, t:0, maxT:0.46 });
      ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= exR) dealGeHit(e, exDmg, 0.4, 240, Math.atan2(e.y - p.y, e.x - p.x)); });
    }
    // 4. [V] Legendary: 4s Golden Life-Armor + Stinging Ladybugs (Still) & Boosted Soul Duration/Resonance (Moving)!
    const vRk = st.l_giorno_v || 0;
    if(vRk > 0 && hadGraft && !_ge.graft){
      _geLeg.armorT = 4.0; _geLeg.armorRed = 0.10 + m(vRk, 0.08); _geLeg.armorHp = p.hp;
      for(let b = 0; b < vRk; b++){
        const ba = m(b, 2.094); _geLeg.bugs.push({ x:p.x + m(Math.cos(ba), 20), y:p.y + m(Math.sin(ba), 20), ang:ba, dmg:Math.round(m(24 + m(vRk, 6), dMult)), life:2.2 });
      }
    }
    if(_geLeg.armorT > 0){
      _geLeg.armorT = Math.max(0, _geLeg.armorT - sDt);
      if(_geLeg.armorHp != null && p.hp < _geLeg.armorHp){ p.hp = Math.min(_geLeg.armorHp, p.hp + Math.max(1, Math.round(m(_geLeg.armorHp - p.hp, _geLeg.armorRed)))); }
      _geLeg.armorHp = p.hp;
    }
    for(let i = _geLeg.bugs.length - 1; i >= 0; i--){
      const bg = _geLeg.bugs[i]; bg.life -= sDt;
      let near = null, bd = 360; ens.forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - bg.x, e.y - bg.y); if(d < bd){ bd = d; near = e; } } });
      if(near){ bg.ang = Math.atan2(near.y - bg.y, near.x - bg.x); }
      bg.x += m(Math.cos(bg.ang), m(460, sDt)); bg.y += m(Math.sin(bg.ang), m(460, sDt));
      const hitB = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - bg.x, e.y - bg.y) <= (e.r || 18) + 14);
      if(hitB){ dealGeHit(hitB, bg.dmg, 0.35, 120, bg.ang); _ge3.lotusFx.push({ x:bg.x, y:bg.y, col:"#2dd4bf", r:48, t:0, maxT:0.28 }); bg.life = 0; }
      if(bg.life <= 0) _geLeg.bugs.splice(i, 1);
    }
    if(vRk > 0){
      _ge.souls.forEach((sl, en) => {
        if(!sl._vBoosted){ sl._vBoosted = true; sl.t += m(vRk, 0.70); sl.maxT += m(vRk, 0.70); sl._resLast = en.hp; }
        if(sl._resLast != null && en && en.hp > 0 && en.hp < sl._resLast){
          en.hp = Math.max(1, en.hp - Math.max(1, Math.round(m(sl._resLast - en.hp, m(vRk, 0.08)))));
        }
        if(en) sl._resLast = en.hp;
      });
    }
  };
  const _ge7PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(_ge7PrevVfx) _ge7PrevVfx(ctx);
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    ctx.save();
    _geLeg.vines.forEach(vn => {
      if(vn.delay > 0) return;
      const k = Math.min(1, vn.t / 0.16), inv = 1 - Math.max(0, (vn.t - 0.32) / 0.23);
      ctx.save(); ctx.translate(vn.x, vn.y); ctx.globalAlpha = Math.max(0, inv);
      ctx.strokeStyle = "#15803d"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-6, 8); ctx.quadraticCurveTo(8, -m(18, k), 0, -m(36, k)); ctx.stroke();
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(0, -m(36, k), 5, 0, 6.283); ctx.fill(); ctx.restore();
    });
    _geLeg.bugs.forEach(bg => drawGePurpleBug(ctx, bg.x, bg.y, 4.6, 3.8, bg.ang));
    if(_geLeg.armorT > 0){
      ctx.strokeStyle = "rgba(45,212,191,0.65)"; ctx.lineWidth = 2.4; ctx.setLineDash(new Array(8, 6));
      ctx.beginPath(); ctx.arc(p.x, p.y, 28 + m(Math.sin(m(t, 10)), 2), 0, 6.283); ctx.stroke(); ctx.setLineDash(new Array());
    }
    ctx.restore();
  };

// === GIORNO UNIQUES: SAVANNA LION [C], UPROOTED TREE KICK/THROW, DEADLY M1 & 3-PAGE KICK BARRAGE [R] ===
  const _geUq = { lions:new Array(), logs:new Array(), claws:new Array(), kicking7:false };
  function tryKickNearbyGeTree(p, ang){
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    if(!st.uq_giorno_7page || _ge3.perch || !_ge.trees.length) return false;
    const idx = _ge.trees.findIndex(tr => tr && Math.hypot(tr.x - p.x, tr.y - p.y) <= 86);
    if(idx < 0) return false;
    const tr = _ge.trees[idx];
    if(tr.prop && state.props){ const pi = state.props.indexOf(tr.prop); if(pi >= 0) state.props.splice(pi, 1); }
    _ge.trees.splice(idx, 1);
    const dMult = st.dmgMult || 1;
    _geUq.logs.push({ x:tr.x, y:tr.y, ang:ang, spd:920, rot:ang, hitSet:new Set(), dmg:Math.round(m(118, dMult)), life:0.95 });
    state.shake = 22; p.standExtend = 1.0;
    if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
    if(typeof addFloater === "function") addFloater(tr.x, tr.y - 46, "TIMBER KICK!!", "#fde047");
    return true;
  }
  const _ge8PrevM1 = window.onGiornoM1Swing;
  window.onGiornoM1Swing = function(p, step, range){
    if(_ge8PrevM1) _ge8PrevM1(p, step, range);
    if(!p || !isGiornoSel() || typeof state === "undefined" || !state) return;
    const a = p.angle || 0, st = state.stats || {};
    if(tryKickNearbyGeTree(p, a)) return;
    if(false && st.uq_giorno_7page){
      const hx = p.x + m(Math.cos(a), 54), hy = p.y + m(Math.sin(a), 54), bonus = Math.max(3, Math.round(m(p.dmg || 16, m(0.25, st.dmgMult || 1))));
      (state.enemies || new Array()).forEach(e => {
        if(e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= 58){
          dealGeHit(e, step === 3 ? m(bonus, 2) : bonus, step === 3 ? 0.25 : 0, step === 3 ? 180 : 0, a);
        }
      });
      if(step === 3) _ge3.lotusFx.push({ x:hx, y:hy, col:"#fde047", r:58, t:0, maxT:0.25 });
    }
  };
  const _ge8PrevSkill = window.handleGiornoSkill;
  window.handleGiornoSkill = function(key, sk, p, ang){
    if(!p || !isGiornoSel() || _ge.muda7) return false;
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    if(key === "C" && !_ge3.perch && tryKickNearbyGeTree(p, ang)) return false;
    // Unique 1 (`uq_giorno_lifeshot`): [C] Summons a Deadly Animated Savanna Lion (Or Commands Active Lion Pounce)!
    if(key === "C" && st.uq_giorno_lifeshot){
      if(_geUq.lions.length > 0){
        const ln = _geUq.lions[0]; ln.pounceT = 0.36; ln.ang = ang;
        if(typeof addFloater === "function") addFloater(ln.x, ln.y - 36, "APEX POUNCE!!", "#fde047");
        return false;
      }
      const rk = st.l_giorno_c || 0, sx = p.x + m(Math.cos(ang), 52), sy = p.y + m(Math.sin(ang), 52);
      _geUq.lions.push({ x:sx, y:sy, ang:ang, phase:0, pounceT:0.32, atkCd:0.1, roarCd:1.8, rk:rk, life:7.5 + m(rk, 0.8), maxL:7.5 + m(rk, 0.8) });
      _ge3.lotusFx.push({ x:sx, y:sy, col:"#f59e0b", r:135, t:0, maxT:0.42 }); state.shake = 20;
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
      if(typeof addFloater === "function") addFloater(sx, sy - 44, "SAVANNA KING LION!!", "#fde047");
      return true;
    }
    const ok = _ge8PrevSkill ? _ge8PrevSkill(key, sk, p, ang) : false;
    if(ok && key === "R" && _ge.muda7 && st.uq_giorno_7page){
      _ge.muda7.maxT = 8.65; _ge.muda7._kickMode = true;
    }
    return ok;
  };
  const _ge8PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    for(let i = _geUq.claws.length - 1; i >= 0; i--){ _geUq.claws[i].t += sDt; if(_geUq.claws[i].t >= _geUq.claws[i].maxT) _geUq.claws.splice(i, 1); }
    const p = (typeof state !== "undefined" && state) ? state.player : null;
    const ens = (typeof state !== "undefined" && state && state.enemies) ? state.enemies : new Array();
    const dMult = (typeof state !== "undefined" && state && state.stats && state.stats.dmgMult) || 1;
    const w = typeof canvas !== "undefined" ? canvas.width : 1280, h = typeof canvas !== "undefined" ? canvas.height : 720;
    // 1. Intercept Pages 8-10 (`3-Page Kick Barrage`) on [R] Before the Page-7 Knockout Coil Fires!
    _geUq.kicking7 = false;
    if(isGiornoSel() && p && _ge.muda7 && _ge.muda7.target && _ge.muda7._kickMode){
      const md = _ge.muda7, tg = md.target, bt = md.t - md.grabT;
      const fistEnd = 5.20, kickEnd = 7.55;
      if(bt >= fistEnd && bt < kickEnd){
        _geUq.kicking7 = true; md.t += sDt; p.invuln = 0.35; p.barrageTimer = 0.25;
        const ca = Math.cos(md.ang), sa = Math.sin(md.ang);
        p.x = md.ox; p.y = md.oy; p.vx = 0; p.vy = 0; p.angle = md.ang;
        md.page = Math.min(10, 8 + Math.floor(m((bt - fistEnd) / (kickEnd - fistEnd), 3)));
        if(!md._kickStarted){
          md._kickStarted = true; state.shake = 28;
          if(typeof addFloater === "function") addFloater(p.x, p.y - 56, "3-PAGE KICK BARRAGE!!", "#fb923c");
        }
        if(tg && tg.hp > 0){
          tg.x = p.x + m(ca, 86); tg.y = p.y + m(sa, 86); tg.vx = 0; tg.vy = 0; tg.stun = 0.4;
          md.hitT -= sDt;
          if(md.hitT <= 0){
            md.hitT = 0.044; state.shake = Math.max(state.shake || 0, 16);
            if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("barrage"); }catch(e){} }
            const off = m((Math.random() - 0.5), 28);
            _geUq.claws.push({ x:tg.x, y:tg.y + off, ang:md.ang + m((Math.random() - 0.5), 0.5), col:"#fde047", t:0, maxT:0.16 });
            const kDmg = Math.max(3, Math.round(m(5.2, dMult)));
            if(tg.hp > kDmg + 5) dealGeHit(tg, kDmg, 0.25, 0, md.ang);
          }
        }
        return;
      } else if(bt < fistEnd){
        // Keep Pages 1-7 Scaled Across `0 .. 5.20s` Before Kicks Start at `5.20s`!
        md._customPage = Math.min(7, Math.max(1, Math.floor(m(bt / fistEnd, 7)) + 1));
      } else {
        md._customPage = 10;
      }
    }
    if(_ge8PrevStep) _ge8PrevStep(sDt);
    if(_ge.muda7 && _ge.muda7._customPage) _ge.muda7.page = _ge.muda7._customPage;
    if(!isGiornoSel() || !p) return;
    // 2. Step Deadly Animated Hunting Golden Lion (Gallop Chase, Elevated Pounce-Maul & Savanna Roar)!
    for(let i = _geUq.lions.length - 1; i >= 0; i--){
      const ln = _geUq.lions[i]; ln.life -= sDt; ln.phase += m(sDt, 18); ln.atkCd -= sDt; ln.roarCd -= sDt;
      let near = null, bd = 9999;
      ens.forEach(e => { if(e && e.hp > 0 && e.faction !== "p5_sard_frog"){ const d = Math.hypot(e.x - ln.x, e.y - ln.y); if(d < bd){ bd = d; near = e; } } });
      if(near){
        const ta = Math.atan2(near.y - ln.y, near.x - ln.x);
        let df = ta - ln.ang; while(df > 3.1416) df -= 6.2832; while(df < -3.1416) df += 6.2832;
        ln.ang += m(df, Math.min(1, m(10, sDt)));
        const spd = ln.pounceT > 0 ? 640 : 345;
        if(bd > 28){ ln.x += m(Math.cos(ln.ang), m(spd, sDt)); ln.y += m(Math.sin(ln.ang), m(spd, sDt)); }
        if(ln.pounceT <= 0 && bd > 75 && bd < 210 && ln.atkCd <= 0){ ln.pounceT = 0.34; }
        if(bd <= 54 && ln.atkCd <= 0){
          ln.atkCd = 0.85; state.shake = Math.max(state.shake || 0, 8);
          if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
          _geUq.claws.push({ x:near.x, y:near.y, ang:ln.ang, col:"#f59e0b", t:0, maxT:0.24 });
          dealGeHit(near, Math.round(m(22 + m(ln.rk, 5), dMult)), 0.22, 120, ln.ang);
        }
        if(ln.roarCd <= 0 && bd <= 145){
          ln.roarCd = 3.20; state.shake = Math.max(state.shake || 0, 10);
          _ge3.lotusFx.push({ x:ln.x, y:ln.y, col:"#fde047", r:145, t:0, maxT:0.42 });
          ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - ln.x, e.y - ln.y) <= 145) dealGeHit(e, Math.round(m(16 + m(ln.rk, 4), dMult)), 0.55, 200, Math.atan2(e.y - ln.y, e.x - ln.x)); });
          if(typeof addFloater === "function") addFloater(ln.x, ln.y - 36, "LION ROAR!!", "#fde047");
        }
      }
      if(ln.pounceT > 0) ln.pounceT = Math.max(0, ln.pounceT - sDt);
      if(ln.life <= 0){ spawnGePetals(ln.x, ln.y, 18, 220); _geUq.lions.splice(i, 1); }
    }
    // 3. Step Spinning Uprooted Golden-Bark Tree Projectile (`Timber Kick`)!
    for(let i = _geUq.logs.length - 1; i >= 0; i--){
      const lg = _geUq.logs[i]; lg.life -= sDt; lg.rot += m(15, sDt);
      lg.x += m(Math.cos(lg.ang), m(lg.spd, sDt)); lg.y += m(Math.sin(lg.ang), m(lg.spd, sDt));
      ens.forEach(e => {
        if(e && e.hp > 0 && Math.hypot(e.x - lg.x, e.y - lg.y) <= (e.r || 18) + 46){
          e.x += m(Math.cos(lg.ang), m(lg.spd * 0.85, sDt)); e.y += m(Math.sin(lg.ang), m(lg.spd * 0.85, sDt));
          if(!lg.hitSet.has(e)){ lg.hitSet.add(e); dealGeHit(e, lg.dmg, 0.95, 520, lg.ang); _ge3.lotusFx.push({ x:e.x, y:e.y, col:"#fde047", r:84, t:0, maxT:0.32 }); }
        }
      });
      if(lg.x < 48 || lg.x > w - 48 || lg.y < 68 || lg.y > h - 108 || lg.life <= 0){
        state.shake = Math.max(state.shake || 0, 26); _ge3.lotusFx.push({ x:lg.x, y:lg.y, col:"#4ade80", r:148, t:0, maxT:0.45 });
        spawnGePetals(lg.x, lg.y, 26, 320);
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - lg.x, e.y - lg.y) <= 140) dealGeHit(e, Math.round(m(lg.dmg, 0.55)), 0.75, 420, Math.atan2(e.y - lg.y, e.x - lg.x)); });
        _geUq.logs.splice(i, 1);
      }
    }
  };
  function drawAnimatedGeLion(ctx, ln, t){
    const z = ln.pounceT > 0 ? m(Math.sin(m(ln.pounceT / 0.34, 3.1416)), 26) : 0;
    const st = Math.sin(ln.phase), fade = Math.min(1, ln.life / 0.4);
    ctx.save(); ctx.translate(ln.x, ln.y); ctx.globalAlpha = fade;
    ctx.fillStyle = "rgba(9,13,22,0.40)"; ctx.beginPath(); ctx.ellipse(0, 8, 28, 16, ln.ang, 0, 6.283); ctx.fill();
    ctx.translate(0, -z); ctx.rotate(ln.ang); ctx.scale(1.16, 1.16);
    // Whipping Golden Lion Tail + Tuft
    const tw = m(Math.sin(m(t, 9)), 7);
    ctx.strokeStyle = "#b45309"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-28, tw, -34, m(tw, 1.3)); ctx.stroke();
    ctx.fillStyle = "#78350f"; ctx.beginPath(); ctx.ellipse(-35, m(tw, 1.3), 4.5, 2.8, 0, 0, 6.283); ctx.fill();
    // 4 Articulated Galloping Lion Paws (Front & Hind Alternating Stride!)
    new Array({x:11,y:-11,s:st},{x:11,y:11,s:-st},{x:-12,y:-10,s:-st},{x:-12,y:10,s:st}).forEach(lg => {
      const ox = m(lg.s, 7.5);
      ctx.fillStyle = "#d97706"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(lg.x + ox - 5, lg.y - 3.4, 11, 6.8, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.fillRect(lg.x + ox + 4.5, lg.y - 2.4, 2.2, 1.4); ctx.fillRect(lg.x + ox + 4.5, lg.y + 1.0, 2.2, 1.4);
    });
    // Muscular Tawny-Gold Spine & Haunches
    const bg = ctx.createLinearGradient(-18, 0, 14, 0); bg.addColorStop(0, "#ca8a04"); bg.addColorStop(0.6, "#facc15"); bg.addColorStop(1, "#fde047");
    ctx.fillStyle = bg; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(-3, 0, 18, 10.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    // Billowing Spiky Mahogany-Amber Lion Mane Collar!
    ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    for(let k = 0; k < 14; k++){
      const ka = m(k / 14, 6.283), r = (k % 2 === 0) ? 16.5 : 12.2;
      const mx = 8 + m(Math.cos(ka), m(r, 0.88)), my = m(Math.sin(ka), r);
      if(k === 0) ctx.moveTo(mx, my); else ctx.lineTo(mx, my);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Sculpted Lion Head, Rounded Ears, Snout, Emerald Life-Eyes & White Fangs!
    ctx.fillStyle = "#eab308";
    new Array(-1, 1).forEach(sd => { ctx.beginPath(); ctx.arc(9, m(sd, 9.2), 3.4, 0, 6.283); ctx.fill(); ctx.stroke(); });
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.ellipse(14, 0, 8.8, 7.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.ellipse(19.5, 0, 4.4, 4.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#291505"; ctx.beginPath(); ctx.arc(22.5, 0, 1.8, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(15.5, -3.5, 1.6, 0, 6.283); ctx.arc(15.5, 3.5, 1.6, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  const _ge8PrevStand = window.drawGoldExperienceStand;
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    // During Pages 8-10 3-Page Kick Barrage, Animate High-Speed Golden Stand Legs & Pointed Boots Whipping Out Front!
    if(_geUq.kicking7){
      if(_ge8PrevStand) _ge8PrevStand(ctx, sx, sy, angle, false, 0.15, pulse, scale);
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(angle);
      for(let k = 0; k < 4; k++){
        const ph = m(t, 44) + m(k, 1.57), ext = 16 + m(Math.max(0, Math.sin(ph)), 26), lat = m(Math.cos(ph), 13);
        ctx.globalAlpha = k === 0 ? 0.95 : 0.52;
        ctx.strokeStyle = "#291505"; ctx.lineWidth = 10.5; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(2, m(lat, 0.4)); ctx.lineTo(ext, lat); ctx.stroke();
        ctx.strokeStyle = k % 2 === 0 ? "#ede0b0" : "#c25e0e"; ctx.lineWidth = 7.6; ctx.stroke();
        ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(ext - 2, lat - 4.5); ctx.lineTo(ext + 11, lat); ctx.lineTo(ext - 2, lat + 4.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
      return;
    }
    if(_ge8PrevStand) _ge8PrevStand(ctx, sx, sy, angle, barraging, standExtend, pulse, scale);
  };
  const _ge8PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    const svMd = (_ge.muda7 && _ge.muda7._kickMode) ? _ge.muda7 : null;
    if(svMd) _ge.muda7 = null;
    if(_ge8PrevVfx) _ge8PrevVfx(ctx);
    if(svMd) _ge.muda7 = svMd;
    ctx.save();
    _geUq.lions.forEach(ln => drawAnimatedGeLion(ctx, ln, t));
    _geUq.logs.forEach(lg => {
      ctx.save(); ctx.translate(lg.x, lg.y); ctx.rotate(lg.rot);
      ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.roundRect(-44, -14, 88, 28, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(28, -10, 18, 0, 6.283); ctx.arc(34, 6, 17, 0, 6.283); ctx.arc(20, 10, 16, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    _geUq.claws.forEach(cl => {
      const inv = 1 - cl.t / cl.maxT; ctx.save(); ctx.translate(cl.x, cl.y); ctx.rotate(cl.ang); ctx.globalAlpha = inv;
      ctx.strokeStyle = cl.col; ctx.lineWidth = m(4.2, inv);
      new Array(-6, 0, 6).forEach(cy => { ctx.beginPath(); ctx.arc(-8, cy, 24, -0.7, 0.7); ctx.stroke(); });
      ctx.restore();
    });
    if(svMd && svMd.target){
      const mx = p.x + m(Math.cos(svMd.ang), 44), my = p.y + m(Math.sin(svMd.ang), 44);
      const g = ctx.createRadialGradient(mx, my, 8, mx, my, 138); g.addColorStop(0, "rgba(253,224,71,0.36)"); g.addColorStop(1, "rgba(236,72,153,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, 138, 0, 6.283); ctx.fill();
      ctx.fillStyle = "rgba(9,13,22,0.94)"; ctx.fillRect(mx - 118, my - 96, 236, 26);
      ctx.strokeStyle = svMd.page >= 8 ? "#fb923c" : "#facc15"; ctx.lineWidth = 2.2; ctx.strokeRect(mx - 118, my - 96, 236, 26);
      ctx.fillStyle = svMd.page >= 8 ? "#fdba74" : ((svMd.page >= 4 && svMd.page <= 5) ? "#4ade80" : "#fde047");
      ctx.font = "900 10px 'Press Start 2P', monospace"; ctx.textAlign = "center";
      ctx.fillText("PAGE " + svMd.page + " / 10 " + (svMd.page >= 8 ? "KICKS!" : "MUDA!"), mx, my - 79);
    }
    ctx.restore();
  };

// === FULL GOLDEN MENAGERIE UNIQUE: PIRANHAS (M1/Z) + SCORPIONS (X) + LION (C) + MONARCHS (V) ===
  const _geZoo = { piranhas:new Array(), scorpions:new Array(), monarchs:new Array() };
  function tryLatchPiranha(x, y, radius){
    return;
    const hitE = (state.enemies || new Array()).find(e => e && e.hp > 0 && e.faction !== "p5_sard_frog" && Math.hypot(e.x - x, e.y - y) <= radius);
    if(hitE && _geZoo.piranhas.filter(pr => pr.en === hitE).length < 2){
      _geZoo.piranhas.push({ en:hitE, offA:m(Math.random(), 6.283), biteCd:0.15, life:1.85 });
    }
  }
  const _ge9PrevM1 = window.onGiornoM1Swing;
  window.onGiornoM1Swing = function(p, step, range){
    if(_ge9PrevM1) _ge9PrevM1(p, step, range);
    if(p && isGiornoSel() && step === 3){
      const a = p.angle || 0;
      tryLatchPiranha(p.x + m(Math.cos(a), 56), p.y + m(Math.sin(a), 56), 66);
    }
  };
  const _ge9PrevSkill = window.handleGiornoSkill;
  window.handleGiornoSkill = function(key, sk, p, ang){
    const ok = _ge9PrevSkill ? _ge9PrevSkill(key, sk, p, ang) : false;
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    if(ok && p && isGiornoSel() && st.uq_giorno_lifeshot){
      if(key === "X"){
        new Array(-0.32, 0.32).forEach(off => {
          _geZoo.scorpions.push({ x:p.x + m(Math.cos(ang + off), 22), y:p.y + m(Math.sin(ang + off), 22), ang:ang + off, phase:0, life:2.1 });
        });
      } else if(key === "V"){
        for(let b = 0; b < 3; b++){
          _geZoo.monarchs.push({ x:p.x, y:p.y, orbA:m(b, 2.094), t:0, diving:false, tx:0, ty:0, life:5.5 });
        }
      }
    }
    return ok;
  };
  const _ge9PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    const hadRush = (_ge.rush && typeof state !== "undefined" && state && state.stats && state.stats.uq_giorno_lifeshot) ? _ge.rush.ang : null;
    if(_ge9PrevStep) _ge9PrevStep(sDt);
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, ens = state.enemies || new Array(), dMult = (state.stats && state.stats.dmgMult) || 1;
    if(hadRush !== null && !_ge.rush) tryLatchPiranha(p.x + m(Math.cos(hadRush), 62), p.y + m(Math.sin(hadRush), 62), 82);
    // 1. Step Latching Snapping Piranhas (4 Rapid Bleed Bites!)
    for(let i = _geZoo.piranhas.length - 1; i >= 0; i--){
      const pr = _geZoo.piranhas[i]; pr.life -= sDt; pr.biteCd -= sDt;
      if(!pr.en || pr.en.hp <= 0 || pr.life <= 0){ _geZoo.piranhas.splice(i, 1); continue; }
      if(pr.biteCd <= 0){
        pr.biteCd = 0.42; dealGeHit(pr.en, Math.round(m(11, dMult)), 0.08, 0, 0);
        spawnGePetals(pr.en.x, pr.en.y, 3, 70);
      }
    }
    // 2. Step Scuttling Golden Scorpions (Armor-Piercing Tail-Sting Burst!)
    for(let i = _geZoo.scorpions.length - 1; i >= 0; i--){
      const sc = _geZoo.scorpions[i]; sc.life -= sDt; sc.phase += m(sDt, 26);
      let near = null, bd = 360; ens.forEach(e => { if(e && e.hp > 0 && e.faction !== "p5_sard_frog"){ const d = Math.hypot(e.x - sc.x, e.y - sc.y); if(d < bd){ bd = d; near = e; } } });
      if(near){ const ta = Math.atan2(near.y - sc.y, near.x - sc.x); let df = ta - sc.ang; while(df > 3.1416) df -= 6.2832; while(df < -3.1416) df += 6.2832; sc.ang += m(df, Math.min(1, m(10, sDt))); }
      sc.x += m(Math.cos(sc.ang), m(510, sDt)); sc.y += m(Math.sin(sc.ang), m(510, sDt));
      const hitS = ens.find(e => e && e.hp > 0 && e.faction !== "p5_sard_frog" && Math.hypot(e.x - sc.x, e.y - sc.y) <= (e.r || 18) + 16);
      if(hitS){
        dealGeHit(hitS, Math.round(m(36, dMult)), 0.55, 150, sc.ang);
        _ge3.lotusFx.push({ x:hitS.x, y:hitS.y, col:"#f59e0b", r:58, t:0, maxT:0.28 });
        if(typeof addFloater === "function") addFloater(hitS.x, hitS.y - 34, "SCORPION STING!", "#fbbf24");
        sc.life = 0;
      }
      if(sc.life <= 0) _geZoo.scorpions.splice(i, 1);
    }
    // 3. Step Orbiting -> Homing Golden Monarch Butterflies!
    for(let i = _geZoo.monarchs.length - 1; i >= 0; i--){
      const mn = _geZoo.monarchs[i]; mn.life -= sDt; mn.t += sDt; mn.orbA += m(sDt, 3.8);
      let near = null, bd = 270;
      if(mn.t > 0.45){ ens.forEach(e => { if(e && e.hp > 0 && e.faction !== "p5_sard_frog"){ const d = Math.hypot(e.x - mn.x, e.y - mn.y); if(d < bd){ bd = d; near = e; } } }); }
      if(near){
        const ma = Math.atan2(near.y - mn.y, near.x - mn.x);
        mn.x += m(Math.cos(ma), m(440, sDt)); mn.y += m(Math.sin(ma), m(440, sDt));
        if(bd <= (near.r || 18) + 14){
          dealGeHit(near, Math.max(2, Math.round(m(7, dMult))), 0.12, 60, ma);
          _ge3.lotusFx.push({ x:mn.x, y:mn.y, col:"#fde047", r:46, t:0, maxT:0.26 });
          spawnGePetals(mn.x, mn.y, 6, 120); mn.life = 0;
        }
      } else {
        mn.x = p.x + m(Math.cos(mn.orbA), 34); mn.y = p.y + m(Math.sin(mn.orbA), 28) - 8;
      }
      if(mn.life <= 0) _geZoo.monarchs.splice(i, 1);
    }
  };
  const _ge9PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(_ge9PrevVfx) _ge9PrevVfx(ctx);
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player) return;
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    ctx.save();
    // Draw Latching Snapping Piranhas
    _geZoo.piranhas.forEach(pr => {
      if(!pr.en || pr.en.hp <= 0) return;
      const r = (pr.en.r || 18) + 4, px = pr.en.x + m(Math.cos(pr.offA), r), py = pr.en.y + m(Math.sin(pr.offA), r);
      const jaw = m(Math.abs(Math.sin(m(t, 18))), 0.35);
      ctx.save(); ctx.translate(px, py); ctx.rotate(pr.offA + 3.1416);
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(-16, -5); ctx.lineTo(-16, 5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#0d9488"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(-3, 0, 8.5, 5.8, 0, jaw, 6.283 - jaw); ctx.lineTo(-1, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(-2, 3.2, 3.2, 0, 3.14); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.fillRect(3, -2.5, 2, 1.5); ctx.fillRect(3, 1.0, 2, 1.5);
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(1.5, -2.2, 1.2, 0, 6.283); ctx.fill();
      ctx.restore();
    });
    // Draw Scuttling Golden Scorpions (6 Legs, Twin Pincers & Curved Stinger Tail!)
    _geZoo.scorpions.forEach(sc => {
      ctx.save(); ctx.translate(sc.x, sc.y); ctx.rotate(sc.ang);
      ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.6;
      for(let l = -1; l <= 1; l++){
        const wg = m(Math.sin(sc.phase + l), 2.5);
        ctx.beginPath(); ctx.moveTo(m(l, 4), -4); ctx.lineTo(m(l, 4) + wg, -10); ctx.moveTo(m(l, 4), 4); ctx.lineTo(m(l, 4) - wg, 10); ctx.stroke();
      }
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.5;
      new Array(-1, 1).forEach(sd => { ctx.beginPath(); ctx.arc(10, m(sd, 5.5), 3.2, 0, 6.283); ctx.fill(); ctx.stroke(); });
      ctx.beginPath(); ctx.ellipse(1, 0, 7.5, 4.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#d97706"; ctx.lineWidth = 3.0; ctx.beginPath(); ctx.moveTo(-6, 0); ctx.quadraticCurveTo(-13, -7, -4, -9); ctx.stroke();
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(-3.5, -9, 1.8, 0, 6.283); ctx.fill();
      ctx.restore();
    });
    // Draw Flapping Golden-Orange Monarch Butterflies!
    _geZoo.monarchs.forEach(mn => {
      const flap = 0.35 + m(Math.abs(Math.sin(m(t, 18) + mn.orbA)), 0.75);
      ctx.save(); ctx.translate(mn.x, mn.y); ctx.rotate(mn.orbA);
      new Array(-1, 1).forEach(sd => {
        ctx.fillStyle = "#fb923c"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(1.5, m(sd, m(5.5, flap)), 4.6, m(4.2, flap), m(sd, 0.25), 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(2, m(sd, m(5.5, flap)), 1.5, 0, 6.283); ctx.fill();
      });
      ctx.fillStyle = "#090d16"; ctx.fillRect(-3.5, -1, 7, 2);
      ctx.restore();
    });
    ctx.restore();
  };

// === PERSISTENT SCUTTLING SCORPIONS ON [X] & SIDE-PIVOTED UNDER-TORSO KICK BARRAGE ===
  const _ge10PrevSkill = window.handleGiornoSkill;
  window.handleGiornoSkill = function(key, sk, p, ang){
    const ok = _ge10PrevSkill ? _ge10PrevSkill(key, sk, p, ang) : false;
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    if(key === "X" && p && isGiornoSel() && st.uq_giorno_lifeshot){
      _geZoo.scorpions.length = 0;
      new Array(-0.68, 0.68).forEach(off => {
        const sa = ang + off;
        _geZoo.scorpions.push({ x:p.x + m(Math.cos(sa), 30), y:p.y + m(Math.sin(sa), 30), ang:sa, phase:0, armT:0.20, stingCd:0, stings:3, life:99, realLife:3.6 });
      });
      if(typeof addFloater === "function") addFloater(p.x, p.y - 52, "GOLDEN SCORPIONS!", "#fbbf24");
    }
    return ok;
  };
  const _ge10PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    // Stash Persistent Scorpions Before Old 1-Frame Suicide Stepper Runs, Then Step Properly Here!
    const mySc = _geZoo.scorpions.filter(s => s.realLife !== undefined);
    _geZoo.scorpions.length = 0;
    if(_ge10PrevStep) _ge10PrevStep(sDt);
    _geZoo.scorpions.length = 0;
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player) return;
    const ens = state.enemies || new Array(), dMult = (state.stats && state.stats.dmgMult) || 1;
    for(let i = mySc.length - 1; i >= 0; i--){
      const sc = mySc[i]; sc.realLife -= sDt; sc.phase += m(sDt, 24);
      if(sc.armT > 0) sc.armT -= sDt;
      if(sc.stingCd > 0) sc.stingCd -= sDt;
      let near = null, bd = 440;
      ens.forEach(e => { if(e && e.hp > 0 && e.faction !== "p5_sard_frog"){ const d = Math.hypot(e.x - sc.x, e.y - sc.y); if(d < bd){ bd = d; near = e; } } });
      if(near && sc.armT <= 0){
        const ta = Math.atan2(near.y - sc.y, near.x - sc.x);
        let df = ta - sc.ang; while(df > 3.1416) df -= 6.2832; while(df < -3.1416) df += 6.2832;
        sc.ang += m(df, Math.min(1, m(8.5, sDt)));
      }
      const spd = sc.armT > 0 ? 220 : (near && bd <= 28 ? 40 : 275);
      sc.x += m(Math.cos(sc.ang), m(spd, sDt)); sc.y += m(Math.sin(sc.ang), m(spd, sDt));
      if(sc.armT <= 0 && sc.stingCd <= 0 && near && bd <= (near.r || 18) + 18){
        sc.stingCd = 0.65; sc.stings--;
        dealGeHit(near, Math.round(m(16, dMult)), 0.30, 80, sc.ang);
        _ge3.lotusFx.push({ x:sc.x, y:sc.y, col:"#fbbf24", r:46, t:0, maxT:0.24 });
        if(typeof addFloater === "function") addFloater(near.x, near.y - 32, "SCORPION STING!", "#fbbf24");
      }
      if(sc.realLife > 0 && sc.stings > 0) _geZoo.scorpions.push(sc);
    }
  };
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    if(_geUq.kicking7){
      // 1. Draw Articulated Kicking Legs FIRST (`Underneath` GE's Torso From the Hip Socket — Zero Chest/Head Overlap!)
      const recoil = m(Math.sin(m(t, 38)), 0.11), bodyAng = angle - 0.58 + recoil;
      const kElapsed = (_ge.muda7 ? Math.max(0, (_ge.muda7.t - _ge.muda7.grabT) - 5.20) : 0.2), stepK = Math.min(1, kElapsed / 0.16), backDist = 4 + m(20, stepK); const pl = (typeof state !== "undefined" && state) ? state.player : null; const px = (inMiniKick && pl) ? (pl.x + m(Math.cos(angle), 30)) : (sx - m(Math.cos(angle), backDist)); const py = (inMiniKick && pl) ? (pl.y + m(Math.sin(angle), 30)) : (sy - m(Math.sin(angle), backDist));
      ctx.save(); ctx.translate(px, py); ctx.rotate(angle);
      // Planted Rear Support Leg Under Back Hip
      ctx.strokeStyle = "#291505"; ctx.lineWidth = 9.6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-4, -8); ctx.lineTo(-14, -17); ctx.stroke();
      ctx.strokeStyle = "#ede0b0"; ctx.lineWidth = 6.8; ctx.stroke();
      // Rapid Whipping Side-Kick Flurry Fanning Out From Under the Pelvis Toward Target!
      for(let k = 3; k >= 0; k--){
        const ph = m(t, 44) + m(k, 1.45), thrust = Math.max(0, Math.sin(ph));
        const fan = m(Math.cos(ph), 0.34), reach = 15 + m(thrust, 27);
        const kx = 4 + m(Math.cos(fan), m(reach, 0.48)), ky = 7 + m(Math.sin(fan), m(reach, 0.48));
        const fx = 6 + m(Math.cos(fan), reach), fy = 5 + m(Math.sin(fan), m(reach, 0.85));
        ctx.globalAlpha = k === 0 ? 0.96 : 0.42;
        if(thrust > 0.55){
          ctx.strokeStyle = "rgba(253,224,71,0.55)"; ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.arc(6, 5, reach + 4, fan - 0.38, fan + 0.25); ctx.stroke();
        }
        // Champagne Thigh -> Maroon Knee Band -> Burnt-Copper Shin Guard -> Pointed Golden Boot!
        ctx.strokeStyle = "#291505"; ctx.lineWidth = 10.4; ctx.beginPath(); ctx.moveTo(-2, 7); ctx.lineTo(kx, ky); ctx.stroke();
        ctx.strokeStyle = "#ede0b0"; ctx.lineWidth = 7.4; ctx.stroke();
        ctx.strokeStyle = "#291505"; ctx.lineWidth = 9.8; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
        ctx.strokeStyle = "#c25e0e"; ctx.lineWidth = 6.8; ctx.stroke();
        ctx.fillStyle = "#9f1239"; ctx.beginPath(); ctx.arc(kx, ky, 3.6, 0, 6.283); ctx.fill();
        ctx.save(); ctx.translate(fx, fy); ctx.rotate(fan);
        ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(-2, -4.2); ctx.lineTo(10.5, 0.5); ctx.lineTo(-2, 4.2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
      // 2. Draw Gold Experience's Body ON TOP, Pivoted `-0.58 rad` (~33°) Sideways With Chambered Guard Arms!
      if(_ge4PrevStand) _ge4PrevStand(ctx, px, py, bodyAng, false, -0.15, pulse, scale);
      return;
    }
    if(_ge4PrevStand) _ge4PrevStand(ctx, sx, sy, angle, barraging, standExtend, pulse, scale);
  };
  const _ge10PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    const svSc = _geZoo.scorpions.splice(0, _geZoo.scorpions.length);
    if(_ge10PrevVfx) _ge10PrevVfx(ctx);
    svSc.forEach(x => _geZoo.scorpions.push(x));
    if(!isGiornoSel() || !svSc.length) return;
    ctx.save();
    svSc.forEach(sc => {
      ctx.save(); ctx.translate(sc.x, sc.y); ctx.rotate(sc.ang); ctx.scale(1.30, 1.30);
      ctx.shadowColor = "#fbbf24"; ctx.shadowBlur = 8;
      ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.7;
      for(let l = -1; l <= 1; l++){
        const wg = m(Math.sin(sc.phase + l), 2.8);
        ctx.beginPath(); ctx.moveTo(m(l, 4), -4); ctx.lineTo(m(l, 4) + wg, -10.5); ctx.moveTo(m(l, 4), 4); ctx.lineTo(m(l, 4) - wg, 10.5); ctx.stroke();
      }
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.5;
      new Array(-1, 1).forEach(sd => { ctx.beginPath(); ctx.arc(10.5, m(sd, 5.8), 3.4, 0, 6.283); ctx.fill(); ctx.stroke(); });
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.ellipse(1, 0, 8.0, 5.0, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#d97706"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(-6.5, 0); ctx.quadraticCurveTo(-14, -8, -3, -10); ctx.stroke();
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(-2.5, -10, 2.0, 0, 6.283); ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  };

// === STOP HAND-BARRAGE DURING KICKS + M1 HIT-3 5-HIT MINI KICK BARRAGE ===
  _geUq.miniKick = null;
  const _ge11PrevM1 = window.onGiornoM1Swing;
  window.onGiornoM1Swing = function(p, step, range){
    const hadLogs = _geUq.logs.length;
    if(_ge11PrevM1) _ge11PrevM1(p, step, range);
    if(!p || !isGiornoSel() || typeof state === "undefined" || !state) return;
    const st = state.stats || {};
    // Trigger 5-Hit Mini Stand Kick Flurry At End of M1 Chain (`step === 3`) When Not Kicking a Tree!
    if(step === 3 && st.uq_giorno_7page && _geUq.logs.length === hadLogs && !_ge.muda7 && !_ge3.perch){
      _geUq.miniKick = { t:0, hitCd:0.02, hitsLeft:5 + m(st.l_giorno_z || 0, 2), ang:p.angle || 0 };
      if(typeof addFloater === "function") addFloater(p.x, p.y - 38, "KICK FLURRY!", "#fb923c");
    }
  };
  const _ge11PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    if(_ge11PrevStep) _ge11PrevStep(sDt);
    if(!isGiornoSel() || !_geUq.miniKick || typeof state === "undefined" || !state || !state.player){
      if(!isGiornoSel()) _geUq.miniKick = null;
      return;
    }
    const p = state.player, mk = _geUq.miniKick, ens = state.enemies || new Array();
    const dMult = (state.stats && state.stats.dmgMult) || 1;
    mk.t += sDt; mk.ang = p.angle != null ? p.angle : mk.ang; mk.hitCd -= sDt; p.standExtend = 1.0;
    if(mk.hitCd <= 0 && mk.hitsLeft > 0){
      mk.hitsLeft--; mk.hitCd = 0.082;
      const isLast = (mk.hitsLeft === 0), ca = Math.cos(mk.ang), sa = Math.sin(mk.ang);
      const hx = p.x + m(ca, 58), hy = p.y + m(sa, 58);
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX(isLast ? "m1_heavy" : "barrage"); }catch(e){} }
      _geUq.claws.push({ x:hx, y:hy + m((Math.random() - 0.5), 16), ang:mk.ang, col:(isLast ? "#fb923c" : "#fde047"), t:0, maxT:0.16 });
      const kDmg = Math.max(3, Math.round(m(isLast ? 14 : 6, dMult)));
      ens.forEach(e => {
        if(e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= 62){
          dealGeHit(e, kDmg, isLast ? 0.34 : 0.14, isLast ? 360 : 0, mk.ang);
        }
      });
      if(isLast) state.shake = Math.max(state.shake || 0, 12);
    }
    if(mk.hitsLeft <= 0 && mk.hitCd <= -0.06) _geUq.miniKick = null;
  };
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    const inUltKick = !!_geUq.kicking7, inMiniKick = !!(_geUq.miniKick && !inUltKick);
    if(inUltKick || inMiniKick){
      const recoil = m(Math.sin(m(t, 42)), 0.11), bodyAng = angle - 0.58 + recoil;
      let backDist = 6;
      if(inUltKick){
        const kEl = _ge.muda7 ? Math.max(0, (_ge.muda7.t - _ge.muda7.grabT) - 5.20) : 0.2;
        backDist = 4 + m(20, Math.min(1, kEl / 0.16));
      } else {
        backDist = -12;
      }
      const pl = (typeof state !== "undefined" && state) ? state.player : null; const px = (inMiniKick && pl) ? (pl.x + m(Math.cos(angle), 30)) : (sx - m(Math.cos(angle), backDist)); const py = (inMiniKick && pl) ? (pl.y + m(Math.sin(angle), 30)) : (sy - m(Math.sin(angle), backDist));
      ctx.save(); ctx.translate(px, py); ctx.rotate(angle);
      ctx.strokeStyle = "#291505"; ctx.lineWidth = 9.6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-4, -8); ctx.lineTo(-14, -17); ctx.stroke();
      ctx.strokeStyle = "#ede0b0"; ctx.lineWidth = 6.8; ctx.stroke();
      for(let k = 3; k >= 0; k--){
        const ph = m(t, 46) + m(k, 1.45), thrust = Math.max(0, Math.sin(ph));
        const fan = m(Math.cos(ph), 0.34), reach = 15 + m(thrust, 27);
        const kx = 4 + m(Math.cos(fan), m(reach, 0.48)), ky = 7 + m(Math.sin(fan), m(reach, 0.48));
        const fx = 6 + m(Math.cos(fan), reach), fy = 5 + m(Math.sin(fan), m(reach, 0.85));
        ctx.globalAlpha = k === 0 ? 0.96 : 0.42;
        if(thrust > 0.55){
          ctx.strokeStyle = "rgba(253,224,71,0.55)"; ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.arc(6, 5, reach + 4, fan - 0.38, fan + 0.25); ctx.stroke();
        }
        ctx.strokeStyle = "#291505"; ctx.lineWidth = 10.4; ctx.beginPath(); ctx.moveTo(-2, 7); ctx.lineTo(kx, ky); ctx.stroke();
        ctx.strokeStyle = "#ede0b0"; ctx.lineWidth = 7.4; ctx.stroke();
        ctx.strokeStyle = "#291505"; ctx.lineWidth = 9.8; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
        ctx.strokeStyle = "#c25e0e"; ctx.lineWidth = 6.8; ctx.stroke();
        ctx.fillStyle = "#9f1239"; ctx.beginPath(); ctx.arc(kx, ky, 3.6, 0, 6.283); ctx.fill();
        ctx.save(); ctx.translate(fx, fy); ctx.rotate(fan);
        ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(-2, -4.2); ctx.lineTo(10.5, 0.5); ctx.lineTo(-2, 4.2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
      // Temporarily Null `_ge.muda7` So Base `drawGoldExperienceStand` Keeps Hands Chambered (`isBarr = false`)!
      const svMd = _ge.muda7; _ge.muda7 = null;
      if(_ge4PrevStand) _ge4PrevStand(ctx, px, py, bodyAng, false, 0.08, 0, scale);
      _ge.muda7 = svMd;
      return;
    }
    if(_ge4PrevStand) _ge4PrevStand(ctx, sx, sy, angle, barraging, standExtend, pulse, scale);
  };

// === HOLD ENEMY KNOCKBACK UNTIL FINAL HIT OF M1 MINI KICK BARRAGE ===
  const _ge12PrevM1 = window.onGiornoM1Swing;
  window.onGiornoM1Swing = function(p, step, range){
    const snaps = new Array();
    if(p && isGiornoSel() && step === 3 && typeof state !== "undefined" && state && state.stats && state.stats.uq_giorno_7page){
      const a = p.angle || 0, hx = p.x + m(Math.cos(a), 54), hy = p.y + m(Math.sin(a), 54);
      (state.enemies || new Array()).forEach(e => {
        if(e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= 84){
          snaps.push({ en:e, x:e.x, y:e.y });
        }
      });
    }
    if(_ge12PrevM1) _ge12PrevM1(p, step, range);
    if(_geUq.miniKick && snaps.length){
      _geUq.miniKick.held = snaps;
      // Undo Native game.js Hit-3 Immediate Knockback Right After performAttack Finishes!
      setTimeout(() => {
        snaps.forEach(s => {
          if(s.en && s.en.hp > 0){ s.en.x = s.x; s.en.y = s.y; s.en.vx = 0; s.en.vy = 0; s.en.kbVx = 0; s.en.kbVy = 0; }
        });
      }, 0);
    }
  };
  const _ge12PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const mkPre = _geUq.miniKick;
    // Keep Target Anchored Zero-Knockback Through Kicks 1-4 Until Kick 5 Fires!
    if(mkPre && mkPre.held && mkPre.hitsLeft > 1){
      mkPre.held.forEach(s => {
        if(s.en && s.en.hp > 0){ s.en.x = s.x; s.en.y = s.y; s.en.vx = 0; s.en.vy = 0; s.en.kbVx = 0; s.en.kbVy = 0; }
      });
    }
    if(_ge12PrevStep) _ge12PrevStep(dt);
  };

// === GOLDEN MENAGERIE LEGENDARY ACCOMMODATIONS (X SCORPIONS, C LION ROAR/POUNCE, V SIPHON MONARCHS) ===
  const _ge13PrevSkill = window.handleGiornoSkill;
  window.handleGiornoSkill = function(key, sk, p, ang){
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    const cRk = st.l_giorno_c || 0, xRk = st.l_giorno_x || 0, vRk = st.l_giorno_v || 0;
    const hadLion = _geUq.lions.length > 0 ? _geUq.lions[0] : null;
    const prevMonCnt = _geZoo.monarchs.length;
    const ok = _ge13PrevSkill ? _ge13PrevSkill(key, sk, p, ang) : false;
    if(!p || !isGiornoSel() || !st.uq_giorno_lifeshot) return ok;
    // 1. [C] Legendary + Lion: Re-Pressing [C] Apex Pounce Grants Giorno 0.35s Dodge I-Frames & AoE Shockwave Flag!
    if(key === "C" && hadLion && cRk > 0){
      p.invuln = Math.max(p.invuln || 0, 0.35);
      hadLion._apexBurst = m(cRk, 24);
      spawnGePetals(p.x, p.y, 8, 130);
    }
    // 2. [X] Legendary + Scorpions: +1 Sting/Rank, +6 Dmg/Rank & Venom Flag!
    if(key === "X" && xRk > 0){
      _geZoo.scorpions.forEach(sc => {
        if(!sc._legX){ sc._legX = true; sc.stings = 3 + xRk; sc.realLife = 3.6 + m(xRk, 0.55); sc._xBonus = xRk; }
      });
    }
    // 3. [V] Legendary + Monarchs: Spawn +1 Extra Monarch Per Rank (Up to 6) With HP/Stamina Siphon!
    if(key === "V" && ok && vRk > 0 && _geZoo.monarchs.length > prevMonCnt){
      for(let b = 0; b < vRk; b++){
        _geZoo.monarchs.push({ x:p.x, y:p.y, orbA:m(3 + b, 1.047), t:0, diving:false, tx:0, ty:0, life:5.8, _siphon:true });
      }
      _geZoo.monarchs.forEach(mn => { mn._siphon = true; });
    }
    return ok;
  };
  const _ge13PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    const p = (typeof state !== "undefined" && state) ? state.player : null;
    const ens = (typeof state !== "undefined" && state && state.enemies) ? state.enemies : new Array();
    const dMult = (st && st.dmgMult) || 1, cRk = st.l_giorno_c || 0, xRk = st.l_giorno_x || 0, vRk = st.l_giorno_v || 0;
    // Snapshot Active Monarchs & Scorpion Stings Before Step So We Detect Hits Cleanly!
    const preMon = vRk > 0 ? _geZoo.monarchs.slice() : null;
    const preStings = xRk > 0 ? new Map(_geZoo.scorpions.map(s => new Array(s, s.stings))) : null;
    const preRoar = (cRk > 0 && _geUq.lions.length) ? _geUq.lions[0].roarCd : null;
    if(_ge13PrevStep) _ge13PrevStep(sDt);
    if(!isGiornoSel() || !p || !st.uq_giorno_lifeshot) return;
    // [C] Legendary Lion Scaling: +18% Speed/Rank, Faster Maul Rate, Roar Heal (6/9/12 HP) & Apex Pounce Shockwave!
    if(cRk > 0 && _geUq.lions.length){
      const ln = _geUq.lions[0], boost = m(cRk, 0.18);
      ln.x += m(Math.cos(ln.ang), m(m(300, boost), sDt)); ln.y += m(Math.sin(ln.ang), m(m(300, boost), sDt));
      if(ln.atkCd > 0.55) ln.atkCd = Math.max(0.45, ln.atkCd - m(cRk, 0.09));
      if(preRoar !== null && ln.roarCd > preRoar + 1.0){
        const rHeal = 3 + m(cRk, 3);
        if(typeof healPlayer === "function") healPlayer(rHeal); else p.hp = Math.min(typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120, p.hp + rHeal);
        spawnGePetals(p.x, p.y, 10, 140);
        if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "+" + rHeal + " ROAR VITALITY!", "#4ade80");
      }
      if(ln._apexBurst && ln.pounceT <= 0.05){
        const bDmg = Math.round(m(ln._apexBurst, dMult)); ln._apexBurst = 0;
        _ge3.lotusFx.push({ x:ln.x, y:ln.y, col:"#fde047", r:118, t:0, maxT:0.38 });
        ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - ln.x, e.y - ln.y) <= 115) dealGeHit(e, bDmg, 0.45, 240, ln.ang); });
      }
    }
    // [X] Legendary Scorpion Scaling: +6 Dmg/Rank & Apply Neurotoxin Venom Snare On Sting!
    if(preStings){
      preStings.forEach((oldCnt, sc) => {
        if(sc.stings < oldCnt){
          const hitE = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - sc.x, e.y - sc.y) <= (e.r || 18) + 28);
          if(hitE){
            dealGeHit(hitE, Math.round(m(m(xRk, 6), dMult)), 0.1, 0, sc.ang);
            if(!_ge3.snares.has(hitE)) _ge3.snares.set(hitE, { t:1.35, crushDone:true, dmg:0, _xBoosted:true, venCd:0.30 });
          }
        }
      });
    }
    // [V] Legendary Monarch Scaling: Siphon +3 HP & +5 Stamina On Every Monarch Hit!
    if(preMon){
      preMon.forEach(mn => {
        if(mn.life <= 0 && mn.t > 0.45 && mn._siphon){
          if(typeof healPlayer === "function") healPlayer(3); else p.hp = Math.min(typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120, p.hp + 3);
          if(p.stam != null) p.stam = Math.min(typeof getPlayerMaxStam === "function" ? getPlayerMaxStam() : 126, p.stam + 5);
        }
      });
    }
  };

const _ge14PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    if(_ge14PrevStep) _ge14PrevStep(dt);
    if(isGiornoSel() && typeof state !== "undefined" && state && state.player){
      const p = state.player;
      if(_ge.rush){ p.barrageTimer = Math.max(p.barrageTimer || 0, 0.16); p.standExtend = 1.0; }
      if(_geUq.miniKick){ p.standExtend = 1.0; }
    }
  };

// === APPLY PHYSICAL KNOCKBACK SLIDE ON FINAL HIT OF M1 MINI KICK FLURRY ===
  const _ge15PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const mkPre = _geUq.miniKick;
    const preHits = mkPre ? mkPre.hitsLeft : 0;
    const preHeld = (mkPre && mkPre.held) ? mkPre.held.slice() : new Array();
    const preAng = mkPre ? mkPre.ang : 0;
    if(_ge15PrevStep) _ge15PrevStep(dt);
    // Exact Frame Final Kick (`hitsLeft: 1 -> 0`) Lands: Launch Hit Enemies Cleanly Backward!
    if(preHits === 1 && (!_geUq.miniKick || _geUq.miniKick.hitsLeft === 0)){
      if(isGiornoSel() && typeof state !== "undefined" && state && state.player){
        const p = state.player, ang = p.angle != null ? p.angle : preAng;
        const ca = Math.cos(ang), sa = Math.sin(ang), hx = p.x + m(ca, 58), hy = p.y + m(sa, 58);
        const dMult = (state.stats && state.stats.dmgMult) || 1, launched = new Set();
        const pushTarget = e => {
          if(!e || e.hp <= 0 || launched.has(e)) return;
          launched.add(e); e.stun = Math.max(e.stun || 0, 0.36);
          _geLaunches.push({ en:e, vx:m(ca, 760), vy:m(sa, 760), ang:ang, t:0, maxT:0.26, trailCd:0.08, crashed:true, dMult:dMult });
        };
        (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= 72) pushTarget(e); });
        preHeld.forEach(s => { if(s && s.en && s.en.hp > 0 && Math.hypot(s.en.x - p.x, s.en.y - p.y) <= 105) pushTarget(s.en); });
        if(launched.size > 0){
          _ge3.lotusFx.push({ x:hx, y:hy, col:"#fb923c", r:76, t:0, maxT:0.28 });
          if(state.effects) state.effects.push({ type:"sp_mach_ring", x:hx, y:hy, angle:ang, r:54, color:"#fde047", life:0.24, maxLife:0.24 });
        }
      }
    }
  };

// === ENFORCE PROPER STAMINA & COOLDOWNS ON Z/X/C/V + TWO-PRESS [C] DURING COOLDOWN ===
  window.tryGiornoSecondC = function(){
    if(!isGiornoSel() || typeof state === "undefined" || !state || !state.player || _ge.muda7) return false;
    const p = state.player, ang = p.angle || 0;
    if(_ge3.perch){ triggerGeTreeVaultOff(p, ang); return true; }
    if(_geUq.lions.length > 0 && !_geUq.lions[0]._pouncedOnce){
      const ln = _geUq.lions[0]; ln._pouncedOnce = true; ln.pounceT = 0.36; ln.ang = ang;
      const cRk = (state.stats && state.stats.l_giorno_c) || 0;
      if(cRk > 0){ p.invuln = Math.max(p.invuln || 0, 0.35); ln._apexBurst = m(cRk, 24); spawnGePetals(p.x, p.y, 8, 130); }
      if(typeof addFloater === "function") addFloater(ln.x, ln.y - 36, "APEX POUNCE!!", "#fde047");
      return true;
    }
    return false;
  };
  const _ge16PrevSkill = window.handleGiornoSkill;
  window.handleGiornoSkill = function(key, sk, p, ang){
    if(!p || !isGiornoSel() || typeof state === "undefined" || !state) return false;
    const infCd = !!state.debugInfCd, cdMult = (state.stats && state.stats.cdMult) || 1;
    if(key !== "R" && sk){
      if(!infCd && p.cds && (p.cds[key] || 0) > 0) return true;
      const cost = sk.stam || 0;
      if(!infCd && (p.stam || 0) < cost){
        if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "NEED " + cost + " STAMINA!", "#ef4444");
        return true;
      }
      const ok = _ge16PrevSkill ? _ge16PrevSkill(key, sk, p, ang) : false;
      if(ok){
        if(!infCd && p.stam != null) p.stam = Math.max(0, p.stam - cost);
        const cdVal = infCd ? 0.25 : m(sk.cd || 6.0, cdMult);
        if(p.cds) p.cds[key] = cdVal;
        if(p.maxCds) p.maxCds[key] = cdVal;
      }
      return ok;
    }
    return _ge16PrevSkill ? _ge16PrevSkill(key, sk, p, ang) : false;
  };

// === GOLD EXPERIENCE REQUIEM (GER) MODEL & BEETLE REQUIEM ARROW QUEST HOOK ===
  function isGerEvo(){ return typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.isEvolved("giorno"); }
  const _prevReqTrial = window.completeRequiemQuestTrial;
  window.completeRequiemQuestTrial = function(){
    if(_prevReqTrial){ try{ _prevReqTrial.apply(this, arguments); }catch(e){} }
    if(typeof JoJoEvolutions !== "undefined"){ try{ JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
  };
  function drawGerArm(ctx, sx, sy, ex, ey, hx, hy){
    const a1 = Math.atan2(ey - sy, ex - sx), a2 = Math.atan2(hy - ey, hx - ex);
    ctx.save(); ctx.lineCap = "round";
    // Ivory-Platinum Bicep + Amber Oval Medallion
    ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 11.4; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = "#f5f0d6"; ctx.lineWidth = 8.4; ctx.stroke();
    ctx.save(); ctx.translate(m(sx + ex, 0.5), m(sy + ey, 0.5)); ctx.rotate(a1);
    ctx.fillStyle = "#ea580c"; ctx.beginPath(); ctx.ellipse(0, 0, 3.2, 2.0, 0, 0, 6.283); ctx.fill(); ctx.restore();
    // Ivory Forearm + Emerald-Green Slotted Vent Panel (`image_bIZdrh` & `image_R_BpdV`)!
    ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 11.0; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.strokeStyle = "#fefce8"; ctx.lineWidth = 8.0; ctx.stroke();
    ctx.save(); ctx.translate(m(ex + hx, 0.5), m(ey + hy, 0.5)); ctx.rotate(a2);
    ctx.fillStyle = "#16a34a"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.roundRect(-4.2, -2.5, 8.4, 5.0, 2.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1e1b4b"; new Array(-2.2, 0.2, 2.6).forEach(vx => ctx.fillRect(vx, -2.0, 1.0, 4.0));
    ctx.restore();
    // Maroon Elbow Cap + Golden-Amber Hand & Spotted Back-Hand Ladybug!
    ctx.fillStyle = "#9f1239"; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(ex, ey, 4.2, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(a2);
    ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-3.2, -4.4, 9.4, 8.8, 3.0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.arc(0.8, 0, 2.3, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#090d16"; ctx.fillRect(0.2, -1.2, 1.1, 1.1); ctx.fillRect(1.1, 0.3, 1.1, 1.1);
    ctx.restore(); ctx.restore();
  }
  const _gerPrevStand = window.drawGoldExperienceStand;
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    if(!isGerEvo()){ if(_gerPrevStand) _gerPrevStand(ctx, sx, sy, angle, barraging, standExtend, pulse, scale); return; }
    const isBarr = !!(barraging || (_ge.muda7 && _ge.muda7.target && !_ge.muda7.finished));
    const isAct = !!(isBarr || (standExtend || 0) > 0.05);
    const bk = isAct ? 0 : -16, sdOff = isAct ? 0 : -11;
    const nx = sx + m(Math.cos(angle), bk) - m(Math.sin(angle), sdOff), ny = sy + m(Math.sin(angle), bk) + m(Math.cos(angle), sdOff);
    const sc = m(scale || 1.0, 1.07), t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    ctx.save(); ctx.translate(nx, ny); ctx.rotate(angle + (isBarr ? m(pulse || 0, 0.12) : 0)); ctx.scale(sc, sc);
    ctx.shadowColor = "rgba(253,224,71,0.85)"; ctx.shadowBlur = isBarr ? 24 : 14;
    const _m1 = (typeof getM1PunchOffsets === "function") ? getM1PunchOffsets(standExtend, isBarr, pulse || 0, 4, 24, 38) : { l:0, r:m(standExtend || 0, 18) };
    const rL = m(_m1.l, 0.56), rR = m(_m1.r, 0.56);
    drawGerArm(ctx, -1, -18.5, 4.8 + m(rL, 0.35), -19.2, 12.2 + rL, -12.5);
    drawGerArm(ctx, -1, 18.5,  4.8 + m(rR, 0.35), 19.2,  12.2 + rR, 12.5);
    if(isBarr){
      ctx.globalAlpha = 0.45;
      new Array(-1, 1).forEach(g => { const r2 = 8 + m(Math.sin(m(t, 56) + g), 7); drawGerArm(ctx, 1, m(g, 14.5), 9, m(g, 13.5), 15 + r2, m(g, 5.5)); });
      ctx.globalAlpha = 0.98;
    }
    // 1. Royal-Purple Waist Guard, Ivory-Platinum Torso, Purple Chest Shield & Sunken Amber Oval Medallions!
    const tg = ctx.createLinearGradient(-11, 0, 12, 0);
    tg.addColorStop(0, "#cfc49a"); tg.addColorStop(0.55, "#f5f0d6"); tg.addColorStop(1, "#fefce8");
    ctx.fillStyle = "#7e22ce"; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(-6.5, 0, 5.2, 15.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(9.5, -18.5); ctx.quadraticCurveTo(13, 0, 9.5, 18.5); ctx.lineTo(-8, 14.8); ctx.quadraticCurveTo(-11, 0, -8, -14.8); ctx.closePath(); ctx.fill(); ctx.stroke();
    // High Perforated Cowl-Collar Hood Sweeping Behind Neck (`image_bIZdrh` & `image_DMyrUQ`)
    ctx.fillStyle = "#ebe3c0"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(2.5, 0, 13.2, 1.35, 4.93); ctx.stroke();
    // Royal-Purple Pectoral Armor Plate + 4 Sunken Golden-Amber Oval Medallions!
    ctx.fillStyle = "#7e22ce"; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(10.5, -7.2); ctx.quadraticCurveTo(12.2, 0, 10.5, 7.2); ctx.lineTo(2.5, 5.2); ctx.lineTo(2.5, -5.2); ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array({x:5.5,y:-12.2},{x:5.5,y:12.2},{x:0.5,y:-9.2},{x:0.5,y:9.2}).forEach(md => {
      ctx.fillStyle = "#ea580c"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(md.x, md.y, 2.8, 2.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    // Ivory Pauldrons With Amber Oval Medallions
    new Array(-1, 1).forEach(sd => {
      const py = m(sd, 19.2); ctx.fillStyle = "#f5f0d6"; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(-0.5, py, 7.0, 6.0, m(sd, 0.15), 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ea580c"; ctx.beginPath(); ctx.ellipse(0, py, 3.0, 2.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    // 2. Iconic GER Helmet (`image_bkPgZX.png`): Rounded Front Forehead + Purple Arrow Crest, Top Amber Oval & 3 Swept-Back Fins!
    const hg = ctx.createRadialGradient(7, -2, 1.5, 4.5, 0, 14.0);
    hg.addColorStop(0, "#fefce8"); hg.addColorStop(0.55, "#ebe3c0"); hg.addColorStop(1, "#b8a978");
    ctx.fillStyle = hg; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.moveTo(14.5, 0);
    ctx.quadraticCurveTo(14.2, -7.8, 6.8, -9.8);
    ctx.lineTo(-8.8, -8.4); ctx.lineTo(-4.2, -4.8);
    ctx.lineTo(-10.2, -3.2); ctx.lineTo(-5.2, -1.8);
    ctx.lineTo(-12.2, 0);
    ctx.lineTo(-5.2, 1.8); ctx.lineTo(-10.2, 3.2);
    ctx.lineTo(-4.2, 4.8); ctx.lineTo(-8.8, 8.4);
    ctx.lineTo(6.8, 9.8);
    ctx.quadraticCurveTo(14.2, 7.8, 14.5, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Deep Carved Channels Separating the 3 Swept-Back Helmet Fins + Perforation Dashes!
    ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(2.5, -2.5); ctx.lineTo(-9.5, -3.0); ctx.moveTo(2.5, 2.5); ctx.lineTo(-9.5, 3.0); ctx.stroke();
    ctx.fillStyle = "#291505";
    new Array(-1, 1).forEach(sd => { ctx.fillRect(2.0, m(sd, 6.8) - 0.6, 2.0, 1.1); ctx.fillRect(-1.8, m(sd, 7.2) - 0.6, 2.0, 1.1); });
    // Center Crown Sunken Orange-Amber Oval Medallion + Temple Ovals!
    ctx.fillStyle = "#ea580c"; ctx.strokeStyle = "#291505"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(5.2, 0, 3.3, 2.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => { ctx.beginPath(); ctx.ellipse(9.2, m(sd, 5.4), 1.9, 1.3, m(sd, 0.3), 0, 6.283); ctx.fill(); ctx.stroke(); });
    // Forward-Pointing Royal-Purple Stand-Arrow Crest on Front Forehead (`+x`)!
    ctx.fillStyle = "#7e22ce"; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(14.4, 0); ctx.lineTo(9.4, -2.7); ctx.lineTo(10.5, 0); ctx.lineTo(9.4, 2.7); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  };
  if(typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.syncAll) JoJoEvolutions.syncAll();
  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }

// === REQUIEM GIORNO LEVITATION VORTEX & BLACK-GOLD COLLAR-PULL POSE (`image_JuHJMf.png`) ===
  const _gerPebbles = new Array();
  for(let gp = 0; gp < 7; gp++){ _gerPebbles.push({ a:m(gp, 0.8976), r:20 + m(gp % 3, 7), spd:1.4 + m(gp % 2, 0.5), ph:m(gp, 1.1) }); }
  const _gerLevPrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(isGiornoSel() && isGerEvo() && typeof state !== "undefined" && state && state.player){
      const p = state.player, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
      const bob = Math.sin(m(t, 3.4));
      ctx.save();
      // 1. Separated Ground Shadow + Pulsing Golden-Violet Zero-Gravity Ripples Under Hovering Giorno!
      ctx.fillStyle = "rgba(9,13,22,0.42)";
      ctx.beginPath(); ctx.ellipse(p.x, p.y + 6, 17 - m(bob, 2.2), 11 - m(bob, 1.4), 0, 0, 6.283); ctx.fill();
      for(let r = 0; r < 2; r++){
        const rk = (m(t, 0.85) + m(r, 0.5)) % 1, rad = 14 + m(rk, 34);
        ctx.strokeStyle = r === 0 ? "rgba(253,224,71," + m(0.55, 1 - rk) + ")" : "rgba(168,85,247," + m(0.50, 1 - rk) + ")";
        ctx.lineWidth = 2.0; ctx.beginPath(); ctx.ellipse(p.x, p.y + 5, rad, m(rad, 0.62), 0, 0, 6.283); ctx.stroke();
      }
      // 2. Weightless Floating Gravel Pebbles & Golden Spirit Motes Orbiting & Rising Around Giorno!
      _gerPebbles.forEach(pb => {
        const ang = m(t, pb.spd) + pb.a, lift = ((m(t, 0.7) + pb.ph) % 1);
        const px = p.x + m(Math.cos(ang), pb.r), py = p.y + 4 - m(lift, 34) + m(Math.sin(ang), 8);
        ctx.globalAlpha = Math.sin(m(lift, 3.1416));
        ctx.fillStyle = pb.spd > 1.6 ? "#fde047" : "#94a3b8"; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 1.0;
        ctx.beginPath(); ctx.ellipse(px, py, 2.6, 1.8, ang, 0, 6.283); ctx.fill(); ctx.stroke();
      });
      ctx.restore();
    }
    if(_gerLevPrevVfx) _gerLevPrevVfx(ctx);
  };
        const _gerLevPrevModel = window.drawGiornoModel;
  window.drawGiornoModel = function(ctx, standExtend, barraging, pulse){
    if(!isGerEvo()){ if(_gerLevPrevModel) _gerLevPrevModel(ctx, standExtend, barraging, pulse); return; }
    const p = (typeof state !== "undefined" && state) ? state.player : null;
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    const hoverZ = 11.0 + m(Math.sin(m(t, 3.4)), 3.2) + (_ge3.zOff || 0), a = p ? (p.angle || 0) : 0;
    const kMap = (typeof keys !== "undefined" && keys) ? keys : {};
    const moving = !!(kMap.KeyW || kMap.KeyA || kMap.KeyS || kMap.KeyD || kMap.ArrowUp || kMap.ArrowDown || kMap.ArrowLeft || kMap.ArrowRight) || (p && Math.hypot(p.vx || 0, p.vy || 0) > 18);
    const sw = m(Math.sin(m(t, moving ? 9.0 : 4.5)), moving ? 2.2 : 1.1), lean = moving ? 0.09 : 0.02;
    ctx.save(); ctx.translate(-m(Math.sin(a), hoverZ), -m(Math.cos(a), hoverZ)); ctx.scale(1.13, 1.13); ctx.rotate(lean);
    // 1. Both Levitating Legs Visible Beneath Coat (`Left Extended, Right Bent at Knee`)
    ctx.lineCap = "round";
    ctx.strokeStyle = "#500724"; ctx.lineWidth = 8.4; ctx.beginPath(); ctx.moveTo(-7, -8.5); ctx.lineTo(-18.5 - m(sw, 0.8), -10.5); ctx.stroke();
    ctx.strokeStyle = "#db2777"; ctx.lineWidth = 5.8; ctx.stroke();
    ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.ellipse(-21.2 - m(sw, 0.8), -11.0, 4.4, 2.7, -0.18, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#500724"; ctx.lineWidth = 8.4; ctx.beginPath(); ctx.moveTo(-4, 13.0); ctx.lineTo(3.5, 20.5); ctx.lineTo(-10.5, 21.8 - m(sw, 0.6)); ctx.stroke();
    ctx.strokeStyle = "#db2777"; ctx.lineWidth = 5.8; ctx.stroke();
    ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.ellipse(-13.2, 22.0 - m(sw, 0.6), 4.2, 2.6, 0.32, 0, 6.283); ctx.fill();
    // 2. Classic Magenta-Pink & Gold-Trimmed Passione Tailcoat + Braided Golden Pigtail
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.moveTo(-8, -13.2); ctx.quadraticCurveTo(-13.5, -14.2 + m(sw, 0.4), -15.4, -8.5 + m(sw, 0.5)); ctx.lineTo(-12.6, 0); ctx.lineTo(-15.4, 8.5 - m(sw, 0.5)); ctx.quadraticCurveTo(-13.5, 14.2 - m(sw, 0.4), -8, 13.2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#9d174d"; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-7.5, -12.0); ctx.quadraticCurveTo(-12.2, -12.8 + m(sw, 0.4), -13.8, -7.6 + m(sw, 0.5)); ctx.lineTo(-11.2, 0); ctx.lineTo(-13.8, 7.6 - m(sw, 0.5)); ctx.quadraticCurveTo(-12.2, 12.8 - m(sw, 0.4), -7.5, 12.0); ctx.closePath(); ctx.fill(); ctx.stroke();
    for(let b = 2; b >= 0; b--){ ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(-11.2 - m(b, 2.8), m(m(sw, b), 0.35), 2.5 - m(b, 0.3), 0, 6.283); ctx.fill(); ctx.stroke(); }
    // 3. Left Arm (`-y`): Relaxed Naturally at Side When Idle; Sweeps Smoothly Back Only When Moving!
    if(moving){
      ctx.strokeStyle = "#500724"; ctx.lineWidth = 9.6; ctx.beginPath(); ctx.moveTo(-1.5, -17.6); ctx.quadraticCurveTo(-10.5, -19.2, -18.5, -17.6 + m(sw, 0.4)); ctx.stroke();
      ctx.strokeStyle = "#be185d"; ctx.lineWidth = 6.8; ctx.stroke();
      ctx.fillStyle = "#84cc16"; ctx.beginPath(); ctx.arc(-16.2, -18.0 + m(sw, 0.4), 2.8, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(-19.5, -17.4 + m(sw, 0.4), 3.7, 0, 6.283); ctx.fill(); ctx.stroke();
    } else {
      ctx.save(); ctx.translate(-1.2, -18.0); ctx.rotate(0.08);
      ctx.fillStyle = "#be185d"; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(-2.8, -3.9, 14.5, 7.8, 3.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#84cc16"; ctx.fillRect(6.2, -3.6, 3.2, 7.2);
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(12.2, 0, 3.8, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    // 4. Classic Magenta-Pink Torso, Heart Chest Cutout & Spotted Emerald Ladybugs
    const cg = ctx.createLinearGradient(-10.5, 0, 10.5, 0); cg.addColorStop(0, "#831843"); cg.addColorStop(0.55, "#be185d"); cg.addColorStop(1, "#db2777");
    ctx.fillStyle = cg; ctx.strokeStyle = "#500724"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.roundRect(-10.2, -18.3, 20.4, 36.6, 8.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#db2777"; ctx.beginPath(); ctx.arc(-1.5, -16.6, 5.8, 0, 6.283); ctx.arc(-1.5, 16.6, 5.8, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.moveTo(10.2, -9.2); ctx.lineTo(10.2, 9.2); ctx.lineTo(0, 4.8); ctx.lineTo(0, -4.8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.moveTo(9.8, -7.4); ctx.lineTo(9.8, 7.4); ctx.lineTo(1.4, 3.3); ctx.lineTo(1.4, -3.3); ctx.closePath(); ctx.fill();
    new Array(-1, 1).forEach(sd => { ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(4.0, m(sd, 12.0), 2.4, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#090d16"; ctx.fillRect(3.5, m(sd, 12.0) - 0.9, 1.0, 1.0); });
    // 5. Right Arm (`+y`): Holds Heart Collar Rim Through Idle, Movement & M1s!
    const gx = moving ? 10.6 : 10.2, gy = moving ? 5.2 : 6.8;
    ctx.strokeStyle = "#500724"; ctx.lineWidth = 9.8; ctx.beginPath(); ctx.moveTo(-1.0, 17.2); ctx.lineTo(8.6, 19.2); ctx.lineTo(gx, gy + 2.2); ctx.stroke();
    ctx.strokeStyle = "#db2777"; ctx.lineWidth = 7.0; ctx.stroke();
    ctx.fillStyle = "#84cc16"; ctx.beginPath(); ctx.arc(gx - 0.4, gy + 3.2, 2.8, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(gx + 0.4, gy, 3.7, 0, 6.283); ctx.fill(); ctx.stroke();
    // 6. Head, Golden Crown & 3 Front Hollow Hair Donuts
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(5.4, 0, 8.6, 0, 6.283); ctx.fill(); ctx.stroke();
    const hg = ctx.createLinearGradient(-12, 0, 10, 0); hg.addColorStop(0, "#ca8a04"); hg.addColorStop(0.5, "#eab308"); hg.addColorStop(1, "#fef08a");
    ctx.fillStyle = hg; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(8.5, 0); ctx.quadraticCurveTo(7.2, -3.5, 8.8, -6.8); ctx.quadraticCurveTo(3.2, -10.3, -6.4, -8.8); ctx.lineTo(-10.8, -5.8); ctx.lineTo(-9.0, -2.3); ctx.lineTo(-11.8, 0); ctx.lineTo(-9.0, 2.3); ctx.lineTo(-10.8, 5.8); ctx.lineTo(-6.4, 8.8); ctx.quadraticCurveTo(3.2, 10.3, 8.8, 6.8); ctx.quadraticCurveTo(7.2, 3.5, 8.5, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array(-4.7, 0, 4.7).forEach((dy, di) => { const dx = di === 1 ? 10.4 : 9.5; ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(dx, dy, 2.6, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.arc(dx + 0.7, dy, 1.1, 0, 6.283); ctx.fill(); });
    ctx.restore();
  };
  const _gerLevPrevStand = window.drawGoldExperienceStand;
  window.drawGoldExperienceStand = function(ctx, sx, sy, angle, barraging, standExtend, pulse, scale){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    const hLift = isGerEvo() ? (10.5 + m(Math.sin(m(t, 3.4)), 3.2)) : 0;
    if(_gerLevPrevStand) _gerLevPrevStand(ctx, sx, sy - hLift, angle, barraging, standExtend, pulse, scale);
  };
  if(typeof renderMenuSelectors === "function"){ try{ renderMenuSelectors(); }catch(e){} }

// === GOLD EXPERIENCE REQUIEM (GER) MOVESET & INFINITE DEATH LOOP ENGINE ===
  const _ger = { beams:new Array(), rtz:null, waves:new Array(), rewinds:new Array(), loop:null, slashWave:new Array() };
  function triggerGerRtzPulse(p, isCounter, attacker){
    if(!_ger.rtz || !p) return;
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    const dMult = st.dmgMult || 1, cRk = st.l_giorno_c || 0, rad = isCounter ? 155 : 135;
    _ger.rtz = null; p.invuln = Math.max(p.invuln || 0, 0.55); state.shake = Math.max(state.shake || 0, isCounter ? 28 : 18);
    if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
    _ger.waves.push({ x:p.x, y:p.y, r:rad, col:isCounter ? "#a855f7" : "#fde047", t:0, maxT:0.45 });
    // Erase Enemy Projectiles Inside RTZ Nullification Field!
    if(typeof state !== "undefined" && state && Array.isArray(state.projectiles)){
      for(let i = state.projectiles.length - 1; i >= 0; i--){
        const pr = state.projectiles[i];
        if(pr && !pr.isPlayer && Math.hypot((pr.x || 0) - p.x, (pr.y || 0) - p.y) <= rad + 25) state.projectiles.splice(i, 1);
      }
    }
    const baseDmg = isCounter ? (30 + m(cRk, 8)) : (20 + m(cRk, 6));
    (state.enemies || new Array()).forEach(e => {
      if(e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= rad){
        const ba = Math.atan2(e.y - p.y, e.x - p.x);
        dealGeHit(e, Math.round(m(baseDmg, dMult)), isCounter ? 1.55 : 0.65, 340, ba);
        if(isCounter || e === attacker){
          const rx = p.x + m(Math.cos(ba), 125), ry = p.y + m(Math.sin(ba), 125);
          _ger.rewinds.push({ sx:e.x, sy:e.y, ex:rx, ey:ry, col:e.color || "#a855f7", r:e.r || 19, t:0, maxT:0.48 });
          e.x = rx; e.y = ry; e.vx = 0; e.vy = 0;
        }
      }
    });
    if(isCounter){
      const heal = 10 + m(cRk, 3);
      if(typeof healPlayer === "function") healPlayer(heal); else p.hp = Math.min(typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120, p.hp + heal);
      if(typeof addFloater === "function") addFloater(p.x, p.y - 54, "RETURN TO ZERO!!", "#e9d5ff");
    }
  }
  const _ger2Prev2C = window.tryGiornoSecondC;
  window.tryGiornoSecondC = function(){
    if(isGiornoSel() && isGerEvo() && _ger.rtz && typeof state !== "undefined" && state && state.player){
      triggerGerRtzPulse(state.player, false, null); return true;
    }
    return _ger2Prev2C ? _ger2Prev2C() : false;
  };
  const _ger2PrevSkill = window.handleGiornoSkill;
  window.handleGiornoSkill = function(key, sk, p, ang){
    if(!p || !isGiornoSel() || !isGerEvo()) return _ger2PrevSkill ? _ger2PrevSkill(key, sk, p, ang) : false;
    if(_ger.loop) return true;
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    const infCd = !!state.debugInfCd, cdMult = st.cdMult || 1, dMult = st.dmgMult || 1;
    if(key !== "R" && sk){
      if(!infCd && p.cds && (p.cds[key] || 0) > 0) return true;
      const cost = sk.stam || 0;
      if(!infCd && (p.stam || 0) < cost){ if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "NEED " + cost + " STAMINA!", "#ef4444"); return true; }
      if(!infCd && p.stam != null) p.stam = Math.max(0, p.stam - cost);
      const cdVal = infCd ? 0.25 : m(sk.cd || 6.0, cdMult);
      if(p.cds) p.cds[key] = cdVal; if(p.maxCds) p.maxCds[key] = cdVal;
    }
    if(key === "Z"){
      const rk = st.l_giorno_z || 0;
      _ge.rush = { t:0, maxT:1.25 + m(rk, 0.20), hitT:0, ang:ang, dmg:Math.max(3, Math.round(m(p.dmg || 16, m(0.19, 1 + m(rk, 0.15))))), _legRk:rk, _gerZ:true };
      p.barrageTimer = _ge.rush.maxT; return true;
    }
    if(key === "X"){
      const rk = st.l_giorno_x || 0, len = 390, ex = p.x + m(Math.cos(ang), len), ey = p.y + m(Math.sin(ang), len);
      _ger.beams.push({ x1:p.x + m(Math.cos(ang), 24), y1:p.y + m(Math.sin(ang), 24), x2:ex, y2:ey, ang:ang, t:0, maxT:0.36 });
      state.shake = Math.max(state.shake || 0, 18); p.standExtend = 1.0;
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
      let hitSpot = { x:p.x + m(Math.cos(ang), 160), y:p.y + m(Math.sin(ang), 160) };
      (state.enemies || new Array()).forEach(e => {
        if(!e || e.hp <= 0) return;
        const dx = e.x - p.x, dy = e.y - p.y, proj = m(dx, Math.cos(ang)) + m(dy, Math.sin(ang));
        const perp = Math.abs(m(dx, Math.sin(ang)) - m(dy, Math.cos(ang)));
        if(proj >= 0 && proj <= len && perp <= (e.r || 18) + 22){
          hitSpot = { x:e.x, y:e.y };
          dealGeHit(e, Math.round(m(42 + m(rk, 9), dMult)), 0.55, 160, ang);
          if(rk > 0 && !_ge3.snares.has(e)) _ge3.snares.set(e, { t:1.1 + m(rk, 0.25), crushDone:true, dmg:0, _xBoosted:true, venCd:0.35 });
        }
      });
      const scCnt = 2 + rk;
      for(let s = 0; s < scCnt; s++){
        const sa = ang + m(s - m(scCnt - 1, 0.5), 0.55);
        _geZoo.scorpions.push({ x:hitSpot.x, y:hitSpot.y, ang:sa, phase:0, armT:0.12, stingCd:0, stings:3 + rk, life:99, realLife:3.4 + m(rk, 0.4) });
      }
      if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "PEBBLE LIFE-BEAM!!", "#fde047");
      return true;
    }
    if(key === "C"){
      const rk = st.l_giorno_c || 0;
      _ger.rtz = { t:0, maxT:1.45 + m(rk, 0.22), preHp:p.hp };
      p.invuln = Math.max(p.invuln || 0, 0.35);
      if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "ZERO WILLPOWER FIELD", "#c084fc");
      return true;
    }
    if(key === "V"){
      const rk = st.l_giorno_v || 0, wx = p.x + m(Math.cos(ang), 28), wy = p.y + m(Math.sin(ang), 28);
      p.standExtend = 1.0; state.shake = Math.max(state.shake || 0, 18);
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
      _ger.waves.push({ x:wx, y:wy, r:175, col:"#4ade80", t:0, maxT:0.44 });
      let hitCnt = 0;
      (state.enemies || new Array()).forEach(e => {
        if(!e || e.hp <= 0) return;
        const d = Math.hypot(e.x - wx, e.y - wy), ea = Math.atan2(e.y - wy, e.x - wx);
        let df = ea - ang; while(df > 3.1416) df -= 6.2832; while(df < -3.1416) df += 6.2832;
        if(d <= 175 && Math.abs(df) <= 1.15){ hitCnt++; dealGeHit(e, Math.round(m(54 + m(rk, 11), dMult)), 0.60, 260, ang); }
      });
      const heal = 16 + m(rk, 5) + Math.min(16, m(hitCnt, 4));
      if(typeof healPlayer === "function") healPlayer(heal); else p.hp = Math.min(typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120, p.hp + heal);
      p._kcBleedT = 0; p.bleedTimer = 0;
      if(rk > 0){ _geLeg.armorT = 3.8; _geLeg.armorRed = 0.12 + m(rk, 0.08); _geLeg.armorHp = p.hp; }
      if(st.uq_giorno_lifeshot){ for(let b = 0; b < 3 + rk; b++) _geZoo.monarchs.push({ x:p.x, y:p.y, orbA:m(b, 1.25), t:0, diving:false, tx:0, ty:0, life:5.5, _siphon:rk > 0 }); }
      if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "+" + heal + " HP SOVEREIGN WAVE!", "#4ade80");
      return true;
    }
    if(key === "R"){
      if((p.ult || 0) < 100) return false;
      p.ult = 0;
      _ger.loop = { t:0, grabT:0.48, maxT:st.uq_giorno_7page ? 4.85 : 4.15, ang:ang, ox:p.x, oy:p.y, target:null, hitT:0, koDone:false, hasKick:!!st.uq_giorno_7page };
      if(typeof addFloater === "function") addFloater(p.x, p.y - 48, "THIS IS... REQUIEM.", "#fde047");
      return true;
    }
    return false;
  };
  const _ger2PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    for(let i = _ger.beams.length - 1; i >= 0; i--){ _ger.beams[i].t += sDt; if(_ger.beams[i].t >= _ger.beams[i].maxT) _ger.beams.splice(i, 1); }
    for(let i = _ger.waves.length - 1; i >= 0; i--){ _ger.waves[i].t += sDt; if(_ger.waves[i].t >= _ger.waves[i].maxT) _ger.waves.splice(i, 1); }
    for(let i = _ger.rewinds.length - 1; i >= 0; i--){ _ger.rewinds[i].t += sDt; if(_ger.rewinds[i].t >= _ger.rewinds[i].maxT) _ger.rewinds.splice(i, 1); }
    for(let i = _ger.slashWave.length - 1; i >= 0; i--){
      const sw = _ger.slashWave[i]; sw.t += sDt; sw.x += m(Math.cos(sw.ang), m(540, sDt)); sw.y += m(Math.sin(sw.ang), m(540, sDt));
      if(typeof state !== "undefined" && state && state.enemies){ state.enemies.forEach(e => { if(e && e.hp > 0 && !sw.hit.has(e) && Math.hypot(e.x - sw.x, e.y - sw.y) <= (e.r || 18) + 34){ sw.hit.add(e); dealGeHit(e, sw.dmg, 0.45, 220, sw.ang); } }); }
      if(sw.t >= sw.maxT) _ger.slashWave.splice(i, 1);
    }
    const hadGerZ = (_ge.rush && _ge.rush._gerZ) ? { ang:_ge.rush.ang } : null;
    const p = (typeof state !== "undefined" && state) ? state.player : null;
    const ens = (typeof state !== "undefined" && state && state.enemies) ? state.enemies : new Array();
    const dMult = (typeof state !== "undefined" && state && state.stats && state.stats.dmgMult) || 1;
    // Step Return to Zero Counter Field (Auto-Triggers On Enemy Attack, Projectile Entry, or HP Loss!)
    if(isGiornoSel() && isGerEvo() && p && _ger.rtz){
      const rtz = _ger.rtz; rtz.t += sDt;
      if(p.hp < rtz.preHp){ p.hp = rtz.preHp; triggerGerRtzPulse(p, true, null); }
      else {
        const atk = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= (e.r || 18) + 52 && ((e.attackTimer || 0) > 0 || (e.windup || 0) > 0 || (e.state === "attack")));
        const prj = (state.projectiles || new Array()).find(pr => pr && !pr.isPlayer && Math.hypot((pr.x || 0) - p.x, (pr.y || 0) - p.y) <= 105);
        if(atk || prj) triggerGerRtzPulse(p, true, atk || null);
        else if(rtz.t >= rtz.maxT) _ger.rtz = null;
      }
    }
    // Step [R] Infinite Death Loop Cutscene (`image_mvWei5.png` Corridor + Balanced ~210 Ultimate Finisher!)
    if(isGiornoSel() && isGerEvo() && p && _ger.loop){
      const lp = _ger.loop; lp.t += sDt; p.invuln = 0.45; p.vx = 0; p.vy = 0;
      const ca = Math.cos(lp.ang), sa = Math.sin(lp.ang);
      if(!lp.target){
        p.x += m(ca, m(540, sDt)); p.y += m(sa, m(540, sDt)); p.standExtend = 1.0;
        const grab = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= 78);
        if(grab){
          lp.target = grab; lp.ox = p.x; lp.oy = p.y; state.shake = 30;
          if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
          if(typeof addFloater === "function") addFloater(grab.x, grab.y - 58, "YOU WILL NEVER REACH THE TRUTH!!", "#e9d5ff");
        } else if(lp.t >= lp.grabT){ _ger.loop = null; }
      } else {
        const tg = lp.target, finStart = lp.maxT - 0.55;
        p.x = lp.ox; p.y = lp.oy; p.angle = lp.ang;
        if(tg && tg.hp > 0){ tg.x = p.x + m(ca, 84); tg.y = p.y + m(sa, 84); tg.vx = 0; tg.vy = 0; tg.stun = 0.6; }
        if(lp.t < finStart){
          p.barrageTimer = 0.25; p.standExtend = 1.0; lp.hitT -= sDt;
          if(lp.hitT <= 0){
            lp.hitT = 0.056; state.shake = Math.max(state.shake || 0, 18);
            if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("barrage"); }catch(e){} }
            const fDmg = Math.max(2, Math.round(m(1.9, dMult)));
            if(tg && tg.hp > fDmg + 6) dealGeHit(tg, fDmg, 0.25, 0, lp.ang);
          }
        } else if(!lp.koDone){
          lp.koDone = true; p.barrageTimer = 0; p.standExtend = 1.15; state.shake = 46;
          if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
          const ix = p.x + m(ca, 78), iy = p.y + m(sa, 78);
          _ger.waves.push({ x:ix, y:iy, r:175, col:"#ffffff", t:0, maxT:0.50 });
          _ge5.cones.push({ x:ix, y:iy, ang:lp.ang, col:"#fde047", t:0, maxT:0.52 });
          if(tg && tg.hp > 0){
            dealGeHit(tg, Math.round(m(lp.hasKick ? 138 : 118, dMult)), 1.5, 1300, lp.ang);
            _geLaunches.push({ en:tg, vx:m(ca, 1450), vy:m(sa, 1450), ang:lp.ang, t:0, maxT:0.46, trailCd:0, crashed:false, dMult:dMult });
          }
          if(typeof addFloater === "function") addFloater(ix, iy - 54, "INFINITE DEATH LOOP!!", "#fde047");
        }
        if(lp.t >= lp.maxT) _ger.loop = null;
      }
      return;
    }
    if(_ger2PrevStep) _ger2PrevStep(sDt);
    if(hadGerZ && !_ge.rush && p){
      _ger.slashWave.push({ x:p.x + m(Math.cos(hadGerZ.ang), 42), y:p.y + m(Math.sin(hadGerZ.ang), 42), ang:hadGerZ.ang, dmg:Math.round(m(26, dMult)), hit:new Set(), t:0, maxT:0.42 });
    }
  };
  const _ger2PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(_ger2PrevVfx) _ger2PrevVfx(ctx);
    if(!isGiornoSel() || !isGerEvo() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    ctx.save();
    // 1. Cosmic Nebula & 14-Clone Infinite Afterimage Corridor (`image_mvWei5.png`) During [R] Ultimate!
    if(_ger.loop && _ger.loop.target){
      const lp = _ger.loop, tg = lp.target, cw = typeof canvas !== "undefined" ? canvas.width : 1280, ch = typeof canvas !== "undefined" ? canvas.height : 720;
      const ng = ctx.createRadialGradient(tg.x, tg.y, 40, tg.x, tg.y, 520);
      ng.addColorStop(0, "rgba(126,34,206,0.48)"); ng.addColorStop(0.55, "rgba(16,185,129,0.28)"); ng.addColorStop(1, "rgba(9,13,22,0.78)");
      ctx.fillStyle = ng; ctx.fillRect(p.x - cw, p.y - ch, m(cw, 2), m(ch, 2));
      const cAng = lp.ang - 0.55, eCol = tg.color || "#ec4899", er = tg.r || 20;
      for(let c = 13; c >= 1; c--){
        const sc = Math.pow(0.90, c), dist = m(c, 22), cx = tg.x + m(Math.cos(cAng), dist), cy = tg.y + m(Math.sin(cAng), dist) - m(c, 4.5);
        ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.globalAlpha = Math.max(0.18, 0.85 - m(c, 0.05));
        ctx.fillStyle = eCol; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.roundRect(-er, -m(er, 1.3), m(er, 2), m(er, 2.6), 8); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(4, 0, m(er, 0.65), 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = "rgba(9,13,22,0.92)"; ctx.fillRect(tg.x - 115, tg.y - 98, 230, 26);
      ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2.2; ctx.strokeRect(tg.x - 115, tg.y - 98, 230, 26);
      ctx.fillStyle = "#fde047"; ctx.font = "900 10px 'Press Start 2P', monospace"; ctx.textAlign = "center";
      ctx.fillText("WHA-  WHA-  WHA-  0", tg.x, tg.y - 81);
    }
    // 2. Render Pebble Life-Beams, Return to Zero Nullification Dome & Rewind Clones, Sovereign Waves & Uppercut Crescents!
    _ger.beams.forEach(bm => {
      const inv = 1 - bm.t / bm.maxT; ctx.save(); ctx.globalAlpha = inv; ctx.lineCap = "round";
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = m(18, inv); ctx.beginPath(); ctx.moveTo(bm.x1, bm.y1); ctx.lineTo(bm.x2, bm.y2); ctx.stroke();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = m(9, inv); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = m(3.5, inv); ctx.stroke(); ctx.restore();
    });
    if(_ger.rtz){
      const pulseR = 115 + m(Math.sin(m(t, 12)), 5);
      ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2.6; ctx.setLineDash(new Array(10, 6));
      ctx.beginPath(); ctx.arc(p.x, p.y, pulseR, 0, 6.283); ctx.stroke(); ctx.setLineDash(new Array());
      ctx.fillStyle = "rgba(168,85,247,0.14)"; ctx.beginPath(); ctx.arc(p.x, p.y, pulseR, 0, 6.283); ctx.fill();
    }
    _ger.rewinds.forEach(rw => {
      const k = rw.t / rw.maxT;
      for(let e = 0; e < 4; e++){
        const ek = Math.max(0, Math.min(1, k - m(e, 0.08))), ex = rw.sx + m(rw.ex - rw.sx, ek), ey = rw.sy + m(rw.ey - rw.sy, ek);
        ctx.globalAlpha = m(0.55 - m(e, 0.11), 1 - k); ctx.fillStyle = rw.col; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(ex, ey, rw.r, 0, 6.283); ctx.fill(); ctx.stroke();
      }
    });
    _ger.waves.forEach(wv => {
      const k = wv.t / wv.maxT, inv = 1 - k; ctx.save(); ctx.globalAlpha = inv;
      ctx.strokeStyle = wv.col; ctx.lineWidth = m(6, inv); ctx.beginPath(); ctx.arc(wv.x, wv.y, m(wv.r, 0.2 + m(k, 0.8)), 0, 6.283); ctx.stroke(); ctx.restore();
    });
    _ger.slashWave.forEach(sw => {
      ctx.save(); ctx.translate(sw.x, sw.y); ctx.rotate(sw.ang); ctx.strokeStyle = "#fde047"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(-10, 0, 34, -0.9, 0.9); ctx.stroke(); ctx.restore();
    });
    ctx.restore();
  };
  if(typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.syncAll) JoJoEvolutions.syncAll();

// === UPGRADED GER [V] SOVEREIGN LIFE-WAVE: GROUND SLAM, 3-STAGE ROOT/LOTUS CONE & FLYING LIFESTEAL ORBS ===
  const _gerV = { eruptions:new Array(), orbs:new Array(), slamT:0 };
  const _ger3PrevSkill = window.handleGiornoSkill;
  window.handleGiornoSkill = function(key, sk, p, ang){
    const ok = _ger3PrevSkill ? _ger3PrevSkill(key, sk, p, ang) : false;
    if(ok && key === "V" && isGiornoSel() && isGerEvo() && p){
      _gerV.slamT = 0.28;
      const wx = p.x + m(Math.cos(ang), 30), wy = p.y + m(Math.sin(ang), 30);
      // Spawn 3 Cascading Rows of Gnarled Roots, Vines & Blooming Lotus Flowers Across the Forward Cone!
      for(let row = 0; row < 3; row++){
        const dist = 48 + m(row, 48), cnt = 3 + row;
        for(let c = 0; c < cnt; c++){
          const spread = m(c - m(cnt - 1, 0.5), 0.36), a = ang + spread;
          _gerV.eruptions.push({ x:wx + m(Math.cos(a), dist), y:wy + m(Math.sin(a), dist), delay:m(row, 0.08), t:0, maxT:0.62, sz:16 + m(row, 3) });
        }
      }
      // Spawn Flying Green-Gold Life-Siphon Orbs From Each Struck Enemy Back to Giorno!
      (state.enemies || new Array()).forEach(e => {
        if(!e || e.hp <= 0) return;
        const d = Math.hypot(e.x - wx, e.y - wy), ea = Math.atan2(e.y - wy, e.x - wx);
        let df = ea - ang; while(df > 3.1416) df -= 6.2832; while(df < -3.1416) df += 6.2832;
        if(d <= 178 && Math.abs(df) <= 1.18){
          e.stun = Math.max(e.stun || 0, 0.65);
          _gerV.orbs.push({ sx:e.x, sy:e.y, t:0, maxT:0.42 });
        }
      });
    }
    return ok;
  };
  const _ger3PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    if(_gerV.slamT > 0) _gerV.slamT = Math.max(0, _gerV.slamT - sDt);
    for(let i = _gerV.eruptions.length - 1; i >= 0; i--){
      const er = _gerV.eruptions[i]; if(er.delay > 0){ er.delay -= sDt; continue; }
      er.t += sDt; if(er.t >= er.maxT) _gerV.eruptions.splice(i, 1);
    }
    for(let i = _gerV.orbs.length - 1; i >= 0; i--){
      _gerV.orbs[i].t += sDt; if(_gerV.orbs[i].t >= _gerV.orbs[i].maxT) _gerV.orbs.splice(i, 1);
    }
    if(_ger3PrevStep) _ger3PrevStep(sDt);
  };
  const _ger3PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(_ger3PrevVfx) _ger3PrevVfx(ctx);
    if(!isGiornoSel() || !isGerEvo() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player;
    ctx.save();
    // 1. Cascading Gnarled Golden Roots, Emerald Vines & Blooming Lotus Flowers!
    _gerV.eruptions.forEach(er => {
      if(er.delay > 0) return;
      const gk = Math.min(1, er.t / 0.16), inv = 1 - Math.max(0, (er.t - 0.34) / 0.28);
      ctx.save(); ctx.translate(er.x, er.y); ctx.globalAlpha = Math.max(0, inv);
      ctx.strokeStyle = "#b45309"; ctx.lineWidth = 3.2;
      for(let r = 0; r < 3; r++){ const ra = m(r, 2.094) + 0.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(m(Math.cos(ra), m(er.sz, gk)), m(Math.sin(ra), m(er.sz, gk))); ctx.stroke(); }
      ctx.fillStyle = "#22c55e"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(0, -m(10, gk), m(er.sz * 0.68, gk), 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(0, -m(12, gk), m(5.5, gk), 0, 6.283); ctx.fill();
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(0, -m(12, gk), m(2.4, gk), 0, 6.283); ctx.fill();
      ctx.restore();
    });
    // 2. Flying Green-Gold Lifesteal Orbs Arcing From Struck Enemies Into Giorno!
    _gerV.orbs.forEach(ob => {
      const k = ob.t / ob.maxT, ox = ob.sx + m(p.x - ob.sx, k), oy = ob.sy + m(p.y - ob.sy, k) - m(Math.sin(m(k, 3.1416)), 28);
      ctx.fillStyle = "#4ade80"; ctx.shadowColor = "#fde047"; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(ox, oy, 5.2, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(ox, oy, 2.2, 0, 6.283); ctx.fill();
    });
    ctx.restore();
  };

// === GER [C] RETURN TO ZERO REALITY-REWIND CUTSCENE (BREAKS TIMESTOP & BEATDOWNS) + UPGRADED [V] ASTRAL WAVE ===
  const _gerC = { cut:null, shards:new Array(), astralWaves:new Array(), feathers:new Array(), recentHp:null, hpTick:0 };
  function startGerRtzCutscene(p, brokeLock){
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    const dMult = st.dmgMult || 1, cRk = st.l_giorno_c || 0, rad = 220;
    // 1. Nullify Enemy Timestop, Beatdowns, Grabs, Stuns & Projectiles Back to Zero!
    if(typeof state !== "undefined" && state){
      if((state.bossTimeStopTimer || 0) > 0){ state.bossTimeStopTimer = 0; state.bossTimeStopZone = null; } if(state.timeStop > 0 && state.timeStopOwner !== "player"){ state.timeStop = 0; state.timeStopOwner = null; }
      if(Array.isArray(state.projectiles)){
        for(let i = state.projectiles.length - 1; i >= 0; i--){ if(state.projectiles[i] && !state.projectiles[i].isPlayer) state.projectiles.splice(i, 1); }
      }
      state.shake = 34;
    }
    p.stun = 0; p.frozen = false; p.grabbed = false; p.barrageTimer = 0; p._kcBleedT = 0; p.bleedTimer = 0; p.invuln = 1.45;
    if(_gerC.recentHp != null && _gerC.recentHp > p.hp) p.hp = _gerC.recentHp;
    const heal = 14 + m(cRk, 4);
    if(typeof healPlayer === "function") healPlayer(heal); else p.hp = Math.min(typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120, p.hp + heal);
    if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} }
    // 2. Spawn Shattered Reality Prism Shards & 7-Echo Rewind Trails on All Enemies in Range!
    _gerC.shards.length = 0;
    for(let s = 0; s < 18; s++){
      const sa = m(s / 18, 6.283) + m(Math.random(), 0.25), sv = 190 + m(Math.random(), 220);
      _gerC.shards.push({ x:p.x, y:p.y, vx:m(Math.cos(sa), sv), vy:m(Math.sin(sa), sv), rot:sa, sz:10 + m(Math.random(), 10), col:(s % 2 === 0 ? "#fde047" : "#c084fc") });
    }
    const baseDmg = (brokeLock ? 42 : 32) + m(cRk, 9);
    (state.enemies || new Array()).forEach(e => {
      if(!e || e.hp <= 0) return;
      if(Math.hypot(e.x - p.x, e.y - p.y) <= rad || e.grabbing || e.beatdown){
        const ba = Math.atan2(e.y - p.y, e.x - p.x), rx = p.x + m(Math.cos(ba), 155), ry = p.y + m(Math.sin(ba), 155);
        _ger.rewinds.push({ sx:e.x, sy:e.y, ex:rx, ey:ry, col:e.color || "#c084fc", r:e.r || 19, t:0, maxT:0.85 });
        e._kcStalk = null; e._kcDonut = null; e._kcBarr = null; e._kcRubble = null; e._kcPillar = null; e._kcCourt = null; e._kcCourtV3 = null; e._kcImpaling = false; e._kcStandPose = "idle"; e.x = rx; e.y = ry; e.vx = 0; e.vy = 0; e.attackTimer = 0; e.windup = 0;
        dealGeHit(e, Math.round(m(baseDmg, dMult)), 2.0, 260, ba);
      }
    });
    _gerC.cut = { t:0, maxT:1.15, brokeLock:brokeLock };
    if(typeof addFloater === "function") addFloater(p.x, p.y - 62, brokeLock ? "NULLIFIED TO ZERO!!" : "RETURN TO ZERO!!", "#fde047");
  }
  const _ger4PrevSkill = window.handleGiornoSkill;
  window.handleGiornoSkill = function(key, sk, p, ang){
    if(isGiornoSel() && isGerEvo() && p && key === "C"){
      const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
      const infCd = !!state.debugInfCd, cdMult = st.cdMult || 1;
      if(!infCd && p.cds && (p.cds.C || 0) > 0) return true;
      const cost = (sk && sk.stam) || 26;
      if(!infCd && (p.stam || 0) < cost){ if(typeof addFloater === "function") addFloater(p.x, p.y - 34, "NEED " + cost + " STAMINA!", "#ef4444"); return true; }
      if(!infCd && p.stam != null) p.stam = Math.max(0, p.stam - cost);
      const cdVal = infCd ? 0.25 : m((sk && sk.cd) || 15.0, cdMult);
      if(p.cds) p.cds.C = cdVal; if(p.maxCds) p.maxCds.C = cdVal;
      const hasKcMove = (state.enemies || new Array()).some(e => e && (e._kcStalk || e._kcDonut || e._kcBarr || e._kcRubble || e._kcPillar || e._kcCourt || e._kcCourtV3 || e._kcImpaling)); const brokeLock = !!((state.bossTimeStopTimer || 0) > 0 || (state.timeStop > 0 && state.timeStopOwner !== "player") || (p.stun || 0) > 0 || p.frozen || p.grabbed || hasKcMove);
      startGerRtzCutscene(p, brokeLock);
      return true;
    }
    const ok = _ger4PrevSkill ? _ger4PrevSkill(key, sk, p, ang) : false;
    if(ok && key === "V" && isGiornoSel() && isGerEvo() && p){
      _gerV.eruptions.length = 0;
      _gerC.astralWaves.push({ x:p.x + m(Math.cos(ang), 22), y:p.y + m(Math.sin(ang), 22), ang:ang, r:205, t:0, maxT:0.52 });
      for(let f = 0; f < 16; f++){
        const fa = ang + m((Math.random() - 0.5), 1.6), fv = 90 + m(Math.random(), 160);
        _gerC.feathers.push({ x:p.x + m(Math.cos(fa), 24), y:p.y + m(Math.sin(fa), 24), vx:m(Math.cos(fa), fv), vy:m(Math.sin(fa), fv) - 24, rot:fa, life:0.75, maxL:0.75 });
      }
    }
    return ok;
  };
  const _ger4PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    if(isGiornoSel() && isGerEvo() && typeof state !== "undefined" && state && state.player){
      _gerC.hpTick -= sDt;
      if(_gerC.hpTick <= 0){ _gerC.hpTick = 0.55; _gerC.recentHp = state.player.hp; }
    }
    if(_gerC.cut){
      _gerC.cut.t += sDt;
      _gerC.shards.forEach(sh => { sh.x += m(sh.vx, sDt); sh.y += m(sh.vy, sDt); sh.rot += m(5, sDt); });
      if(_gerC.cut.t >= _gerC.cut.maxT) _gerC.cut = null;
    }
    for(let i = _gerC.astralWaves.length - 1; i >= 0; i--){ _gerC.astralWaves[i].t += sDt; if(_gerC.astralWaves[i].t >= _gerC.astralWaves[i].maxT) _gerC.astralWaves.splice(i, 1); }
    for(let i = _gerC.feathers.length - 1; i >= 0; i--){
      const ft = _gerC.feathers[i]; ft.x += m(ft.vx, sDt); ft.y += m(ft.vy, sDt); ft.vy -= m(18, sDt); ft.rot += m(3, sDt); ft.life -= sDt;
      if(ft.life <= 0) _gerC.feathers.splice(i, 1);
    }
    if(_ger4PrevStep) _ger4PrevStep(sDt);
  };
  const _ger4PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(_ger4PrevVfx) _ger4PrevVfx(ctx);
    if(!isGiornoSel() || !isGerEvo() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    ctx.save();
    // 1. [C] RETURN TO ZERO REALITY-REWIND CUTSCENE OVERLAY (`Negative Flash, Reverse Clock Hands, Prism Shards & "0" Banner`)!
    if(_gerC.cut){
      const ct = _gerC.cut, k = ct.t / ct.maxT, inv = 1 - k, cw = typeof canvas !== "undefined" ? canvas.width : 1280, ch = typeof canvas !== "undefined" ? canvas.height : 720;
      const bg = ctx.createRadialGradient(p.x, p.y, 24, p.x, p.y, 480);
      bg.addColorStop(0, "rgba(253,224,71," + m(0.32, inv) + ")"); bg.addColorStop(0.5, "rgba(126,34,206," + m(0.45, inv) + ")"); bg.addColorStop(1, "rgba(9,13,22," + m(0.76, inv) + ")");
      ctx.fillStyle = bg; ctx.fillRect(p.x - cw, p.y - ch, m(cw, 2), m(ch, 2));
      // Counter-Clockwise Rewinding Golden Clock Ring & Reality-Zero Sigils!
      const cRad = 55 + m(k, 165);
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = m(4.2, inv); ctx.beginPath(); ctx.arc(p.x, p.y, cRad, 0, 6.283); ctx.stroke();
      ctx.strokeStyle = "#c084fc"; ctx.lineWidth = m(2.8, inv); ctx.beginPath(); ctx.arc(p.x, p.y, m(cRad, 0.72), 0, 6.283); ctx.stroke();
      new Array(-m(t, 14), -m(t, 22)).forEach((ha, hi) => {
        ctx.strokeStyle = hi === 0 ? "#ffffff" : "#fde047"; ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + m(Math.cos(ha), m(cRad, hi === 0 ? 0.65 : 0.90)), p.y + m(Math.sin(ha), m(cRad, hi === 0 ? 0.65 : 0.90))); ctx.stroke();
      });
      // Flying Fractured Reality Prism Shards
      _gerC.shards.forEach(sh => {
        ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(sh.rot); ctx.globalAlpha = inv;
        ctx.fillStyle = sh.col; ctx.beginPath(); ctx.moveTo(sh.sz, 0); ctx.lineTo(-sh.sz, -m(sh.sz, 0.45)); ctx.lineTo(-m(sh.sz, 0.5), m(sh.sz, 0.55)); ctx.closePath(); ctx.fill();
        ctx.restore();
      });
      // Cinematic "YOU WILL NEVER REACH THAT TRUTH — 0" Plaque
      ctx.globalAlpha = Math.min(1, m(inv, 1.5));
      ctx.fillStyle = "rgba(9,13,22,0.94)"; ctx.fillRect(p.x - 145, p.y - 104, 290, 28);
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.2; ctx.strokeRect(p.x - 145, p.y - 104, 290, 28);
      ctx.fillStyle = "#fde047"; ctx.font = "900 9px 'Press Start 2P', monospace"; ctx.textAlign = "center";
      ctx.fillText("RETURN TO ZERO  [ 0 ]", p.x, p.y - 86);
    }
    // 2. Upgraded [V] Sovereign Life-Wave (`Luminous Golden-Violet & Emerald Astral Wave-Crest + Rising Feathers`)!
    _gerC.astralWaves.forEach(aw => {
      const k = aw.t / aw.maxT, inv = 1 - k, rad = 32 + m(k, aw.r - 32);
      ctx.save(); ctx.translate(aw.x, aw.y); ctx.rotate(aw.ang); ctx.globalAlpha = inv;
      const wg = ctx.createRadialGradient(0, 0, m(rad, 0.35), 0, 0, rad);
      wg.addColorStop(0, "rgba(168,85,247,0)"); wg.addColorStop(0.65, "rgba(74,222,128,0.42)"); wg.addColorStop(0.9, "rgba(253,224,71,0.85)"); wg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, rad, -1.12, 1.12); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = m(5.5, inv); ctx.beginPath(); ctx.arc(0, 0, rad, -1.08, 1.08); ctx.stroke();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = m(9.0, inv); ctx.beginPath(); ctx.arc(0, 0, m(rad, 0.88), -1.02, 1.02); ctx.stroke();
      ctx.restore();
    });
    _gerC.feathers.forEach(ft => {
      ctx.save(); ctx.translate(ft.x, ft.y); ctx.rotate(ft.rot); ctx.globalAlpha = Math.max(0, ft.life / ft.maxL);
      ctx.fillStyle = "#fef08a"; ctx.shadowColor = "#4ade80"; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 2.2, 0, 0, 6.283); ctx.fill(); ctx.restore();
    });
    ctx.restore();
  };

// === REAL ENEMY MODEL AFTERIMAGES (`window._drawOneGameEnemy`) & SPACETIME / COSMIC VFX FOR [C] & [R] ===
  const _gerStars = new Array();
  for(let gs = 0; gs < 64; gs++){
    _gerStars.push({ ox:m(Math.cos(m(gs, 2.39996)), 60 + m(gs, 9.5)), oy:m(Math.sin(m(gs, 2.39996)), 40 + m(gs, 6.2)), r:1.0 + (gs % 3), col:(gs % 4 === 0 ? "#fde047" : (gs % 4 === 1 ? "#c084fc" : (gs % 4 === 2 ? "#34d399" : "#ffffff"))), ph:m(gs, 0.7) });
  }
  let _gerBgCache = null;
  function getGerCosmicBg(w, h){
    if(_gerBgCache && _gerBgCache.width === w && _gerBgCache.height === h) return _gerBgCache;
    if(typeof document === "undefined") return null;
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const c = cv.getContext("2d");
    const ng = c.createRadialGradient(m(w, 0.5), m(h, 0.45), 30, m(w, 0.5), m(h, 0.5), m(w, 0.65));
    ng.addColorStop(0, "rgba(126,34,206,0.42)"); ng.addColorStop(0.5, "rgba(16,185,129,0.24)"); ng.addColorStop(1, "rgba(5,7,14,0.52)");
    c.fillStyle = ng; c.fillRect(0, 0, w, h);
    for(let s = 0; s < 55; s++){
      const sx = (m(s, 197) + 43) % w, sy = (m(s, 131) + 29) % h;
      c.fillStyle = s % 3 === 0 ? "#fde047" : (s % 3 === 1 ? "#c084fc" : "#ffffff");
      c.beginPath(); c.arc(sx, sy, 1.2 + (s % 2), 0, 6.283); c.fill();
    }
    _gerBgCache = cv; return cv;
  }
      function drawFastClone(ctx, en, x, y, sc, alpha){
    if(!en || typeof window._drawOneGameEnemy !== "function") return;
    const ox = en.x, oy = en.y;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.globalAlpha = alpha;
    en.x = 0; en.y = 0;
    try{ window._drawOneGameEnemy(en); }catch(e){}
    en.x = ox; en.y = oy;
    ctx.restore();
  }
  const _ger5PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    const svLoop = _ger.loop; _ger.loop = null;
    const svCut = _gerC.cut; _gerC.cut = null;
    const svRew = _ger.rewinds.splice(0, _ger.rewinds.length);
    if(_ger5PrevVfx) _ger5PrevVfx(ctx);
    _ger.loop = svLoop; _gerC.cut = svCut; svRew.forEach(x => _ger.rewinds.push(x));
    if(!isGiornoSel() || !isGerEvo() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    const cw = typeof canvas !== "undefined" ? canvas.width : 1280, ch = typeof canvas !== "undefined" ? canvas.height : 720;
    ctx.save();
    // 1. [C] RETURN TO ZERO SPACETIME WARP (Zero shadowBlur = Locked 60 FPS!)
    if(svCut){
      const k = svCut.t / svCut.maxT, inv = 1 - k;
      const bg = getGerCosmicBg(cw, ch);
      if(bg){ ctx.globalAlpha = inv; ctx.drawImage(bg, 0, 0); ctx.globalAlpha = 1; }
      ctx.strokeStyle = "rgba(216,180,254," + m(0.65, inv) + ")"; ctx.lineWidth = 1.6;
      for(let g = -3; g <= 3; g++){
        const off = m(g, 64), pinch = m(off, 0.30 + m(k, 0.50));
        ctx.beginPath(); ctx.moveTo(p.x - 260, p.y + off); ctx.quadraticCurveTo(p.x, p.y + pinch, p.x + 260, p.y + off); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p.x + off, p.y - 220); ctx.quadraticCurveTo(p.x + pinch, p.y, p.x + off, p.y + 220); ctx.stroke();
      }
      for(let r = 0; r < 3; r++){
        const rad = 40 + m(r, 48) + m(k, 85);
        ctx.strokeStyle = r % 2 === 0 ? "rgba(253,224,71," + inv + ")" : "rgba(52,211,153," + inv + ")";
        ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, 6.283); ctx.stroke();
      }
      new Array(-m(t, 15), -m(t, 24)).forEach((ha, hi) => {
        ctx.strokeStyle = hi === 0 ? "#ffffff" : "#fde047"; ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + m(Math.cos(ha), hi === 0 ? 90 : 130), p.y + m(Math.sin(ha), hi === 0 ? 90 : 130)); ctx.stroke();
      });
      _gerC.shards.forEach(sh => {
        ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(sh.rot); ctx.globalAlpha = inv;
        ctx.fillStyle = sh.col; ctx.beginPath(); ctx.moveTo(sh.sz, 0); ctx.lineTo(-sh.sz, -m(sh.sz, 0.45)); ctx.lineTo(-m(sh.sz, 0.5), m(sh.sz, 0.55)); ctx.closePath(); ctx.fill(); ctx.restore();
      });
      ctx.globalAlpha = Math.min(1, m(inv, 1.5));
      ctx.fillStyle = "rgba(9,13,22,0.94)"; ctx.fillRect(p.x - 145, p.y - 106, 290, 28);
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.2; ctx.strokeRect(p.x - 145, p.y - 106, 290, 28);
      ctx.fillStyle = "#fde047"; ctx.font = "900 9px 'Press Start 2P', monospace"; ctx.textAlign = "center";
      ctx.fillText("RETURN TO ZERO  [ 0 ]", p.x, p.y - 88);
    }
    svRew.forEach(rw => {
      const k = rw.t / rw.maxT;
      const matchEn = (state.enemies || new Array()).find(x => x && Math.hypot(x.x - rw.ex, x.y - rw.ey) < 48);
      if(matchEn){
        for(let e = 3; e >= 0; e--){
          const ek = Math.max(0, Math.min(1, k - m(e, 0.08))), ex = rw.sx + m(rw.ex - rw.sx, ek), ey = rw.sy + m(rw.ey - rw.sy, ek);
          drawFastClone(ctx, matchEn, ex, ey, 1.0, m(0.75 - m(e, 0.15), 1 - k));
        }
      }
    });
    // 2. [R] INFINITE DEATH LOOP (Cached 60-FPS Cosmic Bg + Guaranteed Visible Giorno, GER, Target & 8 Clones!)
    if(svLoop && svLoop.target){
      const tg = svLoop.target, bg = getGerCosmicBg(cw, ch);
      if(bg) ctx.drawImage(bg, 0, 0);
      const cAng = Math.atan2(m(ch, 0.45) - tg.y, m(cw, 0.5) - tg.x);
      const farX = tg.x + m(Math.cos(cAng), 240), farY = tg.y + m(Math.sin(cAng), 240) - 36;
      ctx.globalAlpha = 0.55; ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 1.8;
      new Array(-30, 30).forEach(off => { ctx.beginPath(); ctx.moveTo(tg.x, tg.y + off); ctx.lineTo(farX, farY + m(off, 0.25)); ctx.stroke(); });
      for(let c = 8; c >= 1; c--){
        const sc = Math.max(0.56, 1 - m(c, 0.052)), dist = m(c, 25), cx = tg.x + m(Math.cos(cAng), dist), cy = tg.y + m(Math.sin(cAng), dist) - m(c, 4.0);
        ctx.globalAlpha = Math.max(0.28, 0.65 - m(c, 0.04)); ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(cx, cy, m(24, sc), 0, 6.283); ctx.stroke();
        drawFastClone(ctx, tg, cx, cy, sc, Math.max(0.45, 0.96 - m(c, 0.055)));
      }
      drawFastClone(ctx, tg, tg.x, tg.y, 1.0, 1.0);
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(svLoop.ang);
      if(typeof window.drawGiornoModel === "function") window.drawGiornoModel(ctx, 1.0, true, Math.sin(m(t, 45)));
      ctx.restore();
      if(typeof window.drawGoldExperienceStand === "function"){
        window.drawGoldExperienceStand(ctx, p.x + m(Math.cos(svLoop.ang), 34), p.y + m(Math.sin(svLoop.ang), 34), svLoop.ang, true, 1.0, Math.sin(m(t, 45)), 1.0);
      }
      const bx = Math.max(130, Math.min(cw - 130, tg.x)), by = Math.max(112, Math.min(tg.y, p.y) + 28);
      ctx.globalAlpha = 1; ctx.fillStyle = "rgba(9,13,22,0.94)"; ctx.fillRect(bx - 118, by - 102, 236, 26);
      ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2.2; ctx.strokeRect(bx - 118, by - 102, 236, 26);
      ctx.fillStyle = "#fde047"; ctx.font = "900 10px 'Press Start 2P', monospace"; ctx.textAlign = "center";
      ctx.fillText("WHA-  WHA-  WHA-  0", bx, by - 85);
    }
    ctx.restore();
  };
  if(typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.syncAll) JoJoEvolutions.syncAll();

// === GOLD EXPERIENCE REQUIEM (GER) 4 BESPOKE LEGENDARY MECHANICS & VFX ===
  const _gerLeg = { lotusOrbs:new Array() };
  const _ger6PrevSkill = window.handleGiornoSkill;
  window.handleGiornoSkill = function(key, sk, p, ang){
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    const ok = _ger6PrevSkill ? _ger6PrevSkill(key, sk, p, ang) : false;
    if(!ok || !p || !isGiornoSel() || !isGerEvo()) return ok;
    const dMult = st.dmgMult || 1, infCd = !!state.debugInfCd, cdMult = st.cdMult || 1;
    // 1. [X] Legendary: Longer Range (+70px/rank), Prism Refraction Chain Lasers & Venom Scorpions!
    const xRk = st.l_giorno_x || 0;
    if(key === "X" && xRk > 0 && _ger.beams.length){
      const bm = _ger.beams[_ger.beams.length - 1], ext = m(xRk, 70), fullLen = 390 + ext;
      bm.x2 = bm.x1 + m(Math.cos(ang), fullLen); bm.y2 = bm.y1 + m(Math.sin(ang), fullLen); bm.maxT = 0.42;
      const ens = state.enemies || new Array(), pierced = new Array();
      ens.forEach(e => {
        if(!e || e.hp <= 0) return;
        const dx = e.x - bm.x1, dy = e.y - bm.y1, proj = m(dx, Math.cos(ang)) + m(dy, Math.sin(ang));
        const perp = Math.abs(m(dx, Math.sin(ang)) - m(dy, Math.cos(ang)));
        if(proj >= 0 && proj <= fullLen && perp <= (e.r || 18) + 26){
          pierced.push(e);
          if(proj > 390) dealGeHit(e, Math.round(m(42 + m(xRk, 9), dMult)), 0.55, 160, ang);
        }
      });
      const hitSet = new Set(pierced);
      pierced.slice(0, 1 + xRk).forEach(src => {
        let nxt = null, bd = 240;
        ens.forEach(t => { if(t && t !== src && !hitSet.has(t) && t.hp > 0){ const d = Math.hypot(t.x - src.x, t.y - src.y); if(d < bd){ bd = d; nxt = t; } } });
        if(!nxt) ens.forEach(t => { if(t && t !== src && t.hp > 0){ const d = Math.hypot(t.x - src.x, t.y - src.y); if(d < bd){ bd = d; nxt = t; } } });
        if(nxt){
          hitSet.add(nxt);
          const ra = Math.atan2(nxt.y - src.y, nxt.x - src.x);
          _ger.beams.push({ x1:src.x, y1:src.y, x2:nxt.x, y2:nxt.y, ang:ra, t:0, maxT:0.42 });
          _ger.waves.push({ x:src.x, y:src.y, r:44, col:"#fde047", t:0, maxT:0.28 });
          dealGeHit(nxt, Math.round(m(24 + m(xRk, 7), dMult)), 0.40, 100, ra);
        }
      });
      _gerZoo.scorpions.forEach(sc => { if(!sc._gerVen){ sc._gerVen = true; sc.stings = 4 + xRk; } });
    }
    // 2. [C] Legendary: -1.5s RTZ CD/rank, +12 Rewind Dmg/rank, +5 Heal/rank & +45px Wider Warp Radius!
    const cRk = st.l_giorno_c || 0;
    if(key === "C" && cRk > 0){
      if(!infCd && p.cds && p.cds.C > 0){ p.cds.C = Math.max(3.5, p.cds.C - m(m(cRk, 1.5), cdMult)); if(p.maxCds) p.maxCds.C = p.cds.C; }
      const exR = 220 + m(cRk, 45);
      (state.enemies || new Array()).forEach(e => {
        if(!e || e.hp <= 0) return;
        const d = Math.hypot(e.x - p.x, e.y - p.y);
        if(d <= exR){
          dealGeHit(e, Math.round(m(m(cRk, 12), dMult)), 0.4, 120, Math.atan2(e.y - p.y, e.x - p.x));
          e._gerSlowT = 2.8;
        }
      });
      const exHeal = m(cRk, 5);
      if(typeof healPlayer === "function") healPlayer(exHeal); else p.hp = Math.min(typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120, p.hp + exHeal);
    }
    // 3. [V] Legendary: Wider Astral Wave (+35px/rank) & Spawn 2/3/4 Orbiting Golden Lotus Orbs!
    const vRk = st.l_giorno_v || 0;
    if(key === "V" && vRk > 0){
      if(_gerC.astralWaves.length) _gerC.astralWaves[_gerC.astralWaves.length - 1].r += m(vRk, 35);
      _gerLeg.lotusOrbs.length = 0;
      const orbCnt = 1 + vRk;
      for(let o = 0; o < orbCnt; o++) _gerLeg.lotusOrbs.push({ a:m(o / orbCnt, 6.283), fireCd:0.45 + m(o, 0.2), life:6.5 });
    }
    return ok;
  };
  const _ger6PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    const hadZ = (_ge.rush && _ge.rush._gerZ) ? { ang:_ge.rush.ang, rk:_ge.rush._legRk || 0 } : null;
    if(_ger6PrevStep) _ger6PrevStep(sDt);
    if(!isGiornoSel() || !isGerEvo() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, ens = state.enemies || new Array(), dMult = (state.stats && state.stats.dmgMult) || 1;
    // [Z] Legendary: Fire Extra Piercing Golden-Violet Crescent Waves On Uppercut!
    if(hadZ && !_ge.rush && hadZ.rk > 0){
      for(let w = 1; w <= hadZ.rk; w++){
        const spread = m(w - m(hadZ.rk + 1, 0.5), 0.26), wa = hadZ.ang + spread;
        _ger.slashWave.push({ x:p.x + m(Math.cos(wa), 48), y:p.y + m(Math.sin(wa), 48), ang:wa, dmg:Math.round(m(26, dMult)), hit:new Set(), t:0, maxT:0.46 });
      }
    }
    // [C] Legendary Post-Stun Causality Slow
    ens.forEach(e => { if(e && e.hp > 0 && (e._gerSlowT || 0) > 0){ e._gerSlowT -= sDt; e.vx = m(e.vx || 0, 0.55); e.vy = m(e.vy || 0, 0.55); } });
    // [V] Legendary Orbiting Golden Lotus Orbs Fire Life-Bolts At Nearby Foes!
    for(let i = _gerLeg.lotusOrbs.length - 1; i >= 0; i--){
      const ob = _gerLeg.lotusOrbs[i]; ob.life -= sDt; ob.a += m(sDt, 3.6); ob.fireCd -= sDt;
      const ox = p.x + m(Math.cos(ob.a), 42), oy = p.y + m(Math.sin(ob.a), 42);
      if(ob.fireCd <= 0){
        const near = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - ox, e.y - oy) <= 230);
        if(near){
          ob.fireCd = 0.95;
          _ger.beams.push({ x1:ox, y1:oy, x2:near.x, y2:near.y, ang:Math.atan2(near.y - oy, near.x - ox), t:0, maxT:0.20 });
          dealGeHit(near, Math.round(m(14, dMult)), 0.15, 50, 0);
        }
      }
      if(ob.life <= 0) _gerLeg.lotusOrbs.splice(i, 1);
    }
  };
  const _ger6PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(_ger6PrevVfx) _ger6PrevVfx(ctx);
    if(!isGiornoSel() || !isGerEvo() || !_gerLeg.lotusOrbs.length || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player;
    ctx.save();
    _gerLeg.lotusOrbs.forEach(ob => {
      const ox = p.x + m(Math.cos(ob.a), 42), oy = p.y + m(Math.sin(ob.a), 42);
      ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(ox, oy, 6.2, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(ox, oy, 2.5, 0, 6.283); ctx.fill();
    });
    ctx.restore();
  };
  if(typeof JoJoEvolutions !== "undefined" && JoJoEvolutions.syncAll) JoJoEvolutions.syncAll();

// === GER UNIQUES: LIVING ARSENAL (`uq_ger_arsenal`) & AUTONOMOUS REQUIEM (`uq_ger_autonomous`) ===
  const _gerUq = { beetles:0, swarm:new Array(), cocoonT:0, detached:null };
  const _ger7PrevM1 = window.onGiornoM1Swing;
  window.onGiornoM1Swing = function(p, step, range){
    if(_ger7PrevM1) _ger7PrevM1(p, step, range);
    if(!p || !isGiornoSel() || !isGerEvo() || step !== 3 || typeof state === "undefined" || !state) return;
    const st = state.stats || {};
    if(st.uq_ger_arsenal && _gerUq.beetles < 6){
      const a = p.angle || 0, hx = p.x + m(Math.cos(a), 54), hy = p.y + m(Math.sin(a), 54);
      const hitAny = (state.enemies || new Array()).some(e => e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= 68);
      if(hitAny){
        _gerUq.beetles = Math.min(6, _gerUq.beetles + 1);
        if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "STAG BEETLE (" + _gerUq.beetles + "/6)", "#4ade80");
      }
    }
  };
    _gerUq.overheal = 0; _gerUq.orbitCd = 0.45;
  function tryTriggerGerDeathCheat(p){
    if(!isGiornoSel() || !isGerEvo() || !p || typeof state === "undefined" || !state) return false;
    const st = state.stats || {};
    if(!st.uq_ger_autonomous || (p.cds && (p.cds.C || 0) > 0)) return false;
    const maxHp = typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120;
    const dMult = st.dmgMult || 1, infCd = !!state.debugInfCd, cdMult = st.cdMult || 1;
    p.hp = Math.max(40, Math.round(m(maxHp, 0.60))); state.gameOver = false;
    const cdVal = infCd ? 0.25 : m(Math.max(6.0, 15.0 - m(st.l_giorno_c || 0, 1.5)), cdMult);
    if(p.cds){ p.cds.C = cdVal; p.cds.Z = 0; p.cds.X = 0; p.cds.V = 0; }
    if(p.maxCds) p.maxCds.C = cdVal;
    startGerRtzCutscene(p, true);
    _gerUq.detached = { x:p.x + 44, y:p.y - 34, ang:p.angle || 0, t:9.0, atkCd:0.15, beamCd:1.1, peelCd:0, barT:1.5 };
    let killer = null, bd = 540;
    (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - p.x, e.y - p.y); if(d < bd){ bd = d; killer = e; } } });
    if(killer) dealGeHit(killer, Math.round(m(220, dMult)), 2.0, 420, Math.atan2(killer.y - p.y, killer.x - p.x));
    if(typeof addFloater === "function") addFloater(p.x, p.y - 72, "ABSOLUTE ZERO: DEATH REVERTED!!", "#fde047");
    return true;
  }
  const _ger7PrevSkill = window.handleGiornoSkill;
  window.handleGiornoSkill = function(key, sk, p, ang){
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    const dMult = st.dmgMult || 1;
    const ok = _ger7PrevSkill ? _ger7PrevSkill(key, sk, p, ang) : false;
    if(!ok || !p || !isGiornoSel() || !isGerEvo()) return ok;
    // 1. Living Arsenal [X]: Tri-Prism 3-Beam Annihilation Railgun (Real Laser Damage on All 3 Beams + Homing Beetles!)
    if(key === "X" && st.uq_ger_arsenal && _gerUq.beetles > 0){
      const cnt = _gerUq.beetles; _gerUq.beetles = 0;
      const len = 460 + m(st.l_giorno_x || 0, 70), ens = state.enemies || new Array();
      new Array(-0.14, 0.14).forEach(off => {
        const ba = ang + off;
        _ger.beams.push({ x1:p.x + m(Math.cos(ba), 24), y1:p.y + m(Math.sin(ba), 24), x2:p.x + m(Math.cos(ba), len), y2:p.y + m(Math.sin(ba), len), ang:ba, t:0, maxT:0.48 });
        ens.forEach(e => {
          if(!e || e.hp <= 0) return;
          const dx = e.x - p.x, dy = e.y - p.y, prj = m(dx, Math.cos(ba)) + m(dy, Math.sin(ba)), prp = Math.abs(m(dx, Math.sin(ba)) - m(dy, Math.cos(ba)));
          if(prj >= 0 && prj <= len && prp <= (e.r || 18) + 26) dealGeHit(e, Math.round(m(32, dMult)), 0.45, 140, ba);
        });
      });
      for(let b = 0; b < cnt; b++){
        const ba = ang + m(b - m(cnt - 1, 0.5), 0.06);
        _gerUq.swarm.push({ x:p.x + m(Math.cos(ba), 28), y:p.y + m(Math.sin(ba), 28), ang:ba, spd:840, dmg:Math.round(m(34, dMult)), healRatio:0, homing:true, life:0.85 });
      }
      state.shake = Math.max(state.shake || 0, 26);
      if(typeof addFloater === "function") addFloater(p.x, p.y - 50, "TRI-PRISM ANNIHILATION (" + cnt + ")!!", "#fde047");
    }
    // 2. Living Arsenal [V]: At 2+ Beetles -> Golden Cocoon Erupts 6+Stack Homing Beetles + 50% True Overheal Shield!
    if(key === "V" && st.uq_ger_arsenal && _gerUq.beetles >= 1){
      const cnt = _gerUq.beetles; _gerUq.beetles = 0; _gerUq.cocoonT = 2.2;
      const total = 6 + cnt;
      for(let b = 0; b < total; b++){
        const ba = m(b / total, 6.283);
        _gerUq.swarm.push({ x:p.x + m(Math.cos(ba), 26), y:p.y + m(Math.sin(ba), 26), ang:ba, spd:640, dmg:Math.round(m(32, dMult)), healRatio:0.50, homing:true, life:3.2 });
      }
      if(typeof addFloater === "function") addFloater(p.x, p.y - 50, "GOLDEN COCOON (" + total + " BEETLES)!!", "#4ade80");
    }
    // 3. Autonomous Requiem [C]: Detaches Sentient God-Stand GER for 9.0s!
    if(key === "C" && st.uq_ger_autonomous){
      _gerUq.detached = { x:p.x + m(Math.cos(ang + 1.1), 46), y:p.y + m(Math.sin(ang + 1.1), 46), ang:ang, t:9.0, atkCd:0.15, beamCd:1.2, peelCd:0, barT:0 };
    }
    // 4. Autonomous Requiem [Z]/[X]: Detached GER Unleashes 170-DPS Pincer Barrage or 55x Crossfire Rail-Beam!
    if(st.uq_ger_autonomous && _gerUq.detached){
      const dtG = _gerUq.detached;
      if(key === "Z"){ dtG.barT = 1.45; }
      if(key === "X"){
        const tx = p.x + m(Math.cos(ang), 260), ty = p.y + m(Math.sin(ang), 260);
        const ba = Math.atan2(ty - dtG.y, tx - dtG.x); dtG.ang = ba;
        _ger.beams.push({ x1:dtG.x, y1:dtG.y, x2:dtG.x + m(Math.cos(ba), 440), y2:dtG.y + m(Math.sin(ba), 440), ang:ba, t:0, maxT:0.44 });
        (state.enemies || new Array()).forEach(e => {
          if(!e || e.hp <= 0) return;
          const dx = e.x - dtG.x, dy = e.y - dtG.y, prj = m(dx, Math.cos(ba)) + m(dy, Math.sin(ba)), prp = Math.abs(m(dx, Math.sin(ba)) - m(dy, Math.cos(ba)));
          if(prj >= 0 && prj <= 440 && prp <= (e.r || 18) + 28) dealGeHit(e, Math.round(m(55, dMult)), 0.55, 160, ba);
        });
      }
    }
    // 5. Autonomous Requiem [R]: Instant Cursor-Blink + Boosted 185x Execution!
    if(key === "R" && st.uq_ger_autonomous && _ger.loop){
      const tx = p.x + m(Math.cos(ang), 240), ty = p.y + m(Math.sin(ang), 240);
      let pick = null, bd = 480;
      (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - tx, e.y - ty); if(d < bd){ bd = d; pick = e; } } });
      if(!pick) (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - p.x, e.y - p.y); if(d < 520){ pick = e; } } });
      if(pick){
        p.x = pick.x - m(Math.cos(ang), 78); p.y = pick.y - m(Math.sin(ang), 78);
        _ger.loop.ox = p.x; _ger.loop.oy = p.y; _ger.loop.target = pick; _ger.loop.t = _ger.loop.grabT; _ger.loop._autoR = true;
        _ger.waves.push({ x:p.x, y:p.y, r:115, col:"#c084fc", t:0, maxT:0.38 });
      }
    }
    return ok;
  };
  const _ger7PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    const p = (typeof state !== "undefined" && state) ? state.player : null;
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    const ens = (typeof state !== "undefined" && state && state.enemies) ? state.enemies : new Array();
    const dMult = st.dmgMult || 1;
    // 1. Trigger Sentient Death-Cheat Reversal If Lethal Hit Landed!
    if(isGiornoSel() && isGerEvo() && p && st.uq_ger_autonomous && (p.hp <= 1 || state.gameOver)){
      tryTriggerGerDeathCheat(p);
    }
    const hadLoopTg = (_ger.loop && _ger.loop.target && st.uq_ger_autonomous) ? _ger.loop.target : null;
    if(_ger.loop && _ger.loop._autoR && _ger.loop.koDone && !_ger.loop._autoKoBoost){
      _ger.loop._autoKoBoost = true;
      if(_ger.loop.target && _ger.loop.target.hp > 0) dealGeHit(_ger.loop.target, Math.round(m(68, dMult)), 1.5, 400, _ger.loop.ang);
    }
    if(_ger7PrevStep) _ger7PrevStep(sDt);
    if(!isGiornoSel() || !isGerEvo() || !p) return;
    if(hadLoopTg && hadLoopTg.hp <= 0){
      if(p.cds) p.cds.C = 0;
      p.ult = Math.min(100, (p.ult || 0) + 50);
      if(typeof addFloater === "function") addFloater(p.x, p.y - 56, "RTZ RESET + 50% ULT!!", "#c084fc");
    }
    // 2. Bullet-to-Beetle Transmutation (< 6 Cap) + Orbiting Beetle Melee Shred!
    if(st.uq_ger_arsenal && _gerUq.beetles < 6 && Array.isArray(state.projectiles)){
      for(let i = state.projectiles.length - 1; i >= 0 && _gerUq.beetles < 6; i--){
        const pr = state.projectiles[i];
        if(pr && pr.fromPlayer === false && Math.hypot((pr.x || 0) - p.x, (pr.y || 0) - p.y) <= 125){
          state.projectiles.splice(i, 1); _gerUq.beetles++;
          _ger.waves.push({ x:pr.x, y:pr.y, r:38, col:"#4ade80", t:0, maxT:0.24 });
          if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "BEETLE (" + _gerUq.beetles + "/6)", "#4ade80");
        }
      }
    }
    if(st.uq_ger_arsenal && _gerUq.beetles > 0){
      _gerUq.orbitCd -= sDt;
      if(_gerUq.orbitCd <= 0){
        _gerUq.orbitCd = 0.45;
        const nearO = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= 58);
        if(nearO) dealGeHit(nearO, Math.round(m(m(12, _gerUq.beetles), dMult)), 0.12, 40, Math.atan2(nearO.y - p.y, nearO.x - p.x));
      }
    }
    if(_gerUq.cocoonT > 0){
      _gerUq.cocoonT = Math.max(0, _gerUq.cocoonT - sDt);
      if(_gerUq.cocoonHp != null && p.hp < _gerUq.cocoonHp){ p.hp = Math.min(_gerUq.cocoonHp, p.hp + Math.round(m(_gerUq.cocoonHp - p.hp, 0.60))); }
      _gerUq.cocoonHp = p.hp;
    }
    // 3. Step Launched Railgun & Cocoon Beetles (True Overheal Shield Above Max HP!)
    const maxHp = typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120;
    for(let i = _gerUq.swarm.length - 1; i >= 0; i--){
      const sb = _gerUq.swarm[i]; sb.life -= sDt;
      if(sb.homing){
        let near = null, bd = 460; ens.forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - sb.x, e.y - sb.y); if(d < bd){ bd = d; near = e; } } });
        if(near) sb.ang = Math.atan2(near.y - sb.y, near.x - sb.x);
      }
      sb.x += m(Math.cos(sb.ang), m(sb.spd, sDt)); sb.y += m(Math.sin(sb.ang), m(sb.spd, sDt));
      const hitE = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - sb.x, e.y - sb.y) <= (e.r || 18) + 20);
      if(hitE){
        dealGeHit(hitE, sb.dmg, 0.55, 150, sb.ang);
        if(sb.healRatio > 0){
          const sh = Math.max(4, Math.round(m(sb.dmg, sb.healRatio)));
          p.hp = Math.min(maxHp + 65, (p.hp || maxHp) + sh); _gerUq.cocoonHp = p.hp;
        }
        _ger.waves.push({ x:sb.x, y:sb.y, r:48, col:"#fde047", t:0, maxT:0.26 }); sb.life = 0;
      }
      if(sb.life <= 0) _gerUq.swarm.splice(i, 1);
    }
    // 4. Step 9s Detached God-Stand GER (`130-DPS` Barrage, Autonomous Life-Beams & Threat Intercept!)
    if(_gerUq.detached){
      const dg = _gerUq.detached; dg.t -= sDt; dg.atkCd -= sDt; dg.beamCd -= sDt;
      if(dg.peelCd > 0) dg.peelCd -= sDt;
      if(dg.barT > 0) dg.barT -= sDt;
      const threat = ens.find(e => e && e.hp > 0 && Math.hypot(e.x - p.x, e.y - p.y) <= (e.r || 18) + 72 && ((e.attackTimer || 0) > 0 || (e.windup || 0) > 0));
      if(threat && dg.peelCd <= 0){
        dg.peelCd = 1.3; const ta = Math.atan2(threat.y - p.y, threat.x - p.x);
        dg.x = p.x + m(Math.cos(ta), 44); dg.y = p.y + m(Math.sin(ta), 44); dg.ang = ta;
        dealGeHit(threat, Math.round(m(38, dMult)), 0.90, 360, ta);
        _ger.waves.push({ x:dg.x, y:dg.y, r:84, col:"#c084fc", t:0, maxT:0.34 });
        if(typeof addFloater === "function") addFloater(dg.x, dg.y - 38, "GER INTERCEPT!", "#e9d5ff");
      } else {
        let near = null, bd = 480; ens.forEach(e => { if(e && e.hp > 0){ const d = Math.hypot(e.x - dg.x, e.y - dg.y); if(d < bd){ bd = d; near = e; } } });
        const gx = near ? (near.x - m(Math.cos(Math.atan2(near.y - dg.y, near.x - dg.x)), 46)) : (p.x + 44);
        const gy = near ? (near.y - m(Math.sin(Math.atan2(near.y - dg.y, near.x - dg.x)), 46)) : (p.y - 34);
        dg.x += m(gx - dg.x, Math.min(1, m(8.5, sDt))); dg.y += m(gy - dg.y, Math.min(1, m(8.5, sDt)));
        if(near) dg.ang = Math.atan2(near.y - dg.y, near.x - dg.x);
        if(near && bd <= 130 && dg.atkCd <= 0){
          dg.atkCd = dg.barT > 0 ? 0.07 : 0.25;
          dealGeHit(near, Math.round(m(dg.barT > 0 ? 12 : 34, dMult)), 0.30, 100, dg.ang);
        }
        if(near && dg.beamCd <= 0){
          dg.beamCd = 1.55; const ba = Math.atan2(near.y - dg.y, near.x - dg.x);
          _ger.beams.push({ x1:dg.x, y1:dg.y, x2:dg.x + m(Math.cos(ba), 360), y2:dg.y + m(Math.sin(ba), 360), ang:ba, t:0, maxT:0.34 });
          dealGeHit(near, Math.round(m(44, dMult)), 0.45, 130, ba);
        }
      }
      if(dg.t <= 0) _gerUq.detached = null;
    }
  };function drawStagBeetle(ctx, x, y, ang, sc){
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(sc, sc);
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(6, -2); ctx.quadraticCurveTo(13, -5, 11, -1); ctx.moveTo(6, 2); ctx.quadraticCurveTo(13, 5, 11, 1); ctx.stroke();
    ctx.fillStyle = "#16a34a"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(-1, 0, 7.2, 4.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fde047"; ctx.fillRect(-5, -0.6, 8, 1.2);
    ctx.restore();
  }
  const _ger7PrevVfx = window.drawGiornoVFX;
  window.drawGiornoVFX = function(ctx){
    if(_ger7PrevVfx) _ger7PrevVfx(ctx);
    if(!isGiornoSel() || !isGerEvo() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    ctx.save();
    for(let b = 0; b < _gerUq.beetles; b++){
      const ba = m(t, 3.2) + m(b / Math.max(1, _gerUq.beetles), 6.283);
      drawStagBeetle(ctx, p.x + m(Math.cos(ba), 34), p.y + m(Math.sin(ba), 34), ba + 1.57, 1.0);
    }
    _gerUq.swarm.forEach(sb => drawStagBeetle(ctx, sb.x, sb.y, sb.ang, 1.2));
    if(_gerUq.cocoonT > 0){
      const k = _gerUq.cocoonT / 0.65; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(p.x, p.y, m(34, 1.4 - m(k, 0.4)), m(44, 1.4 - m(k, 0.4)), 0, 0, 6.283); ctx.stroke();
    }
    if(_gerUq.detached && typeof window.drawGoldExperienceStand === "function"){
      const dg = _gerUq.detached;
      ctx.strokeStyle = "rgba(192,132,252,0.45)"; ctx.lineWidth = 1.5; ctx.setLineDash(new Array(6, 5));
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(dg.x, dg.y); ctx.stroke(); ctx.setLineDash(new Array());
      window.drawGoldExperienceStand(ctx, dg.x, dg.y, dg.ang, dg.barT > 0, 1.0, Math.sin(m(t, 40)), 1.04);
    }
    ctx.restore();
  };

// === LIVING ARSENAL FULL-KIT STAG BEETLE INTERACTIONS (M1, Z, C & R) ===
  _gerUq.zSwarmCd = 0.22; _gerUq.rSwarmCd = 0.38;
  const _ger8PrevM1 = window.onGiornoM1Swing;
  window.onGiornoM1Swing = function(p, step, range){
    if(_ger8PrevM1) _ger8PrevM1(p, step, range);
    if(!p || !isGiornoSel() || !isGerEvo() || typeof state === "undefined" || !state) return;
    const st = state.stats || {}, dMult = st.dmgMult || 1;
    if(st.uq_ger_arsenal && _gerUq.beetles > 0){
      const a = p.angle || 0, hx = p.x + m(Math.cos(a), 56), hy = p.y + m(Math.sin(a), 56);
      const bDmg = Math.round(m(12 + m(_gerUq.beetles, 2), dMult));
      (state.enemies || new Array()).forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= 68) dealGeHit(e, bDmg, 0.14, 50, a); });
    }
  };
  const _ger8PrevSkill = window.handleGiornoSkill;
  window.handleGiornoSkill = function(key, sk, p, ang){
    const ok = _ger8PrevSkill ? _ger8PrevSkill(key, sk, p, ang) : false;
    const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
    if(ok && key === "C" && isGiornoSel() && isGerEvo() && p && st.uq_ger_arsenal){
      _gerUq.beetles = _gerUq.beetles > 0 ? Math.min(6, m(_gerUq.beetles, 2)) : 3;
      const bHeal = m(_gerUq.beetles, 5);
      if(typeof healPlayer === "function") healPlayer(bHeal); else p.hp = Math.min(typeof getPlayerMaxHp === "function" ? getPlayerMaxHp() : 120, p.hp + bHeal);
      if(typeof addFloater === "function") addFloater(p.x, p.y - 52, "SWARM MULTIPLIED (" + _gerUq.beetles + "/6) +" + bHeal + " HP!", "#4ade80");
    }
    return ok;
  };
  const _ger8PrevStep = window.stepGiorno;
  window.stepGiorno = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    if(_ger8PrevStep) _ger8PrevStep(sDt);
    if(!isGiornoSel() || !isGerEvo() || typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, st = state.stats || {}, dMult = st.dmgMult || 1, ens = state.enemies || new Array();
    if(st.uq_ger_arsenal && _gerUq.beetles > 0){
      if(_ge.rush){
        _gerUq.zSwarmCd -= sDt;
        if(_gerUq.zSwarmCd <= 0){
          _gerUq.zSwarmCd = 0.22;
          const a = _ge.rush.ang, hx = p.x + m(Math.cos(a), 64), hy = p.y + m(Math.sin(a), 64);
          const zDmg = Math.round(m(m(_gerUq.beetles, 7), dMult));
          ens.forEach(e => { if(e && e.hp > 0 && Math.hypot(e.x - hx, e.y - hy) <= 74) dealGeHit(e, zDmg, 0.12, 30, a); });
        }
      }
      if(_ger.loop && _ger.loop.target && _ger.loop.target.hp > 0){
        _gerUq.rSwarmCd -= sDt;
        if(_gerUq.rSwarmCd <= 0){
          _gerUq.rSwarmCd = 0.38;
          const rDmg = Math.round(m(m(_gerUq.beetles, 16), dMult));
          if(_ger.loop.target.hp > rDmg + 6) dealGeHit(_ger.loop.target, rDmg, 0.25, 0, _ger.loop.ang);
        }
      }
    }
  };
})();

