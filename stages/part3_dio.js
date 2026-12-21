(function(){
  const dioFx = new Array(), dioProps = new Array(), dioBloodDrops = new Array();
  let dioBridgeInitWave = -1;
  function initDioBridgeProps(w, h){
    dioProps.length = 0;
    if(false) dioProps.push(
      { kind: "neon_box", x: w * 0.24, y: h * 0.30, r: 22, hp: 90, maxHp: 90 },
      { kind: "neon_box", x: w * 0.76, y: h * 0.70, r: 22, hp: 90, maxHp: 90 },
      { kind: "water_tank", x: w * 0.24, y: h * 0.70, r: 22, hp: 85, maxHp: 85 },
      { kind: "water_tank", x: w * 0.76, y: h * 0.30, r: 22, hp: 85, maxHp: 85 }
    );
  }
  window.getBossDioMoves = function(en){
    const mv = new Array(
      { id: "dio_muda_rush", label: "MUDA MUDA!! THE WORLD BARRAGE & DONUT PUNCH!!", windup: 0.50 },
      { id: "dio_blood_grab", label: "THE WORLD: TELEPORT DONUT EXECUTION!!", windup: 0.45 },
      { id: "dio_checkmate_slam", label: "THE WORLD: CHECKMATE KNIFE VOLLEY!!", windup: 0.50 }
    );
    if(!(en && en._dioTsCd > 0)) mv.push({ id: "boss_timestop", label: "THE WORLD: TOKI WO TOMARE!! (KNIFE ENCIRCLEMENT)", windup: 0.80 });
    if(en && en.phase === 2) mv.push({ id: "dio_road_roller", label: "TOKI WO TOMARE... ROADA ROLLA DA!!", windup: 0.75 });
    return mv;
  };
  window.execBossDioMove = function(en, m, ang){
    if(m.id === "dio_muda_rush"){
      en.activeMove = { kind: "dio_muda_rush", angle: ang, timer: 1.18, tick: 0, donut: false };
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("barrage", "dio_p1");
    } else if(m.id === "dio_blood_grab"){
      en._donutSeq = { timer: 2.75, angle: ang, warped: false, punched: false, grabbed: false, retracted: false, kicked: false, sprayTick: 0 };
      if(state.effects) state.effects.push({ type: "ring", x: en.x, y: en.y, r: 64, color: "#dc2626", life: 0.35, maxLife: 0.35 });
    } else if(m.id === "dio_checkmate_slam"){
      en.activeMove = { kind: "dio_checkmate_slam", angle: ang, timer: 0.42, wave2: false };
      en.standExtend = 0.38;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "dio_p1");
      if(state.effects) state.effects.push({ type: "stand_m1_strike", x: en.x, y: en.y, angle: ang, dir: 1, r: 105, heavy: true, color: "#fbbf24", life: 0.30, maxLife: 0.30 });
      const cnt = en.phase === 2 ? 9 : 7;
      for(let k = 0; k < cnt; k++){
        const ka = ang + (k - (cnt - 1) * 0.5) * 0.13;
        if(state.projectiles) state.projectiles.push({ fromPlayer: false, shape: "knife", x: en.x + Math.cos(ka)*34, y: en.y + Math.sin(ka)*34, vx: Math.cos(ka)*660, vy: Math.sin(ka)*660, r: 8, dmg: Math.round(en.dmg * 0.62), color: "#fbbf24", life: 2.2 });
      }
    } else if(m.id === "dio_road_roller"){
      en._rollerSeq = { phase: "ts_vanish", timer: 1.25, offTimer: 5.0, poundTimer: 1.25, tx: state.player ? state.player.x : en.x, ty: state.player ? state.player.y : en.y, tick: 0, warned: false };
      state.bossTimeStopTimer = 1.25; state.timeStopZone = { x: en.x, y: en.y, r: 980 };
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("timestop");
      if(state.effects) state.effects.push({ type: "ring", x: en.x, y: en.y, r: 950, color: "#facc15", life: 0.9, maxLife: 0.9 });
      if(typeof addFloater === "function") addFloater(en.x, en.y - 46, "TOKI WO TOMARE!!", "#facc15");
    }
  };
  window.stepBossDio = function(dt){
    for(let i = dioBloodDrops.length - 1; i >= 0; i--){
      const b = dioBloodDrops.at(i); b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= 0.93; b.vy *= 0.93;
      if(b.life <= 0) dioBloodDrops.splice(i, 1);
    }
    for(let i = dioFx.length - 1; i >= 0; i--){
      const f = dioFx.at(i); f.life -= dt;
      if(f.kind === "water_pool" && state.enemies){
        state.enemies.forEach(en => { if(en && en.weapon === "theworld" && Math.hypot(en.x - f.x, en.y - f.y) <= f.r) en.x -= (en.vx || 0) * 0.25 * dt; });
      }
      if(f.life <= 0) dioFx.splice(i, 1);
    }
    const dio = (state.enemies || new Array()).find(e => e && e.weapon === "theworld" && e.hp > 0);
    if(state.player && state.player.stun > 0 && !(state.bossTimeStopTimer > 0) && !(dio && dio._donutSeq)){
      state.player.stun = Math.max(0, state.player.stun - dt);
    }
    if(dio){
      if(dio._dioTsCd > 0) dio._dioTsCd = Math.max(0, dio._dioTsCd - dt);
      if(state.projectiles) state.projectiles.forEach(pr => { if(!pr.fromPlayer && pr.shape === "knife") pr.color = "#fbbf24"; });
      const cw = (typeof canvas !== "undefined" ? canvas.width : 1200), ch = (typeof canvas !== "undefined" ? canvas.height : 720);
      if(dioBridgeInitWave !== (state.wave || 20)){ dioBridgeInitWave = state.wave || 20; initDioBridgeProps(cw, ch); }
      if(dio.phase === 2 && !dio._ghAnnounced){
        dio._ghAnnounced = true; state.shake = Math.max(state.shake || 0, 18);
        if(state.effects) state.effects.push({ type: "ring", x: dio.x, y: dio.y, r: 240, color: "#facc15", life: 0.65, maxLife: 0.65 });
        if(typeof addFloater === "function") addFloater(dio.x, dio.y - 52, "THIS IS THE GREATEST HIGH!!", "#facc15");
      }
      if(state.bossTimeStopTimer > 0 && !dio._tsRingSpawned && !dio._rollerSeq && state.player){
        dio._tsRingSpawned = true; dio._dioTsCd = 12.5;
        const kCnt = dio.phase === 2 ? 20 : 14;
        for(let k = 0; k < kCnt; k++){
          const ka = (k / kCnt) * 6.283;
          const kx = Math.max(40, Math.min(cw - 40, state.player.x + Math.cos(ka) * 210));
          const ky = Math.max(115, Math.min(ch - 115, state.player.y + Math.sin(ka) * 210));
          const aim = Math.atan2(state.player.y - ky, state.player.x - kx);
          if(state.projectiles) state.projectiles.push({ fromPlayer: false, suspendedInBossTs: true, shape: "knife", x: kx, y: ky, vx: Math.cos(aim)*650, vy: Math.sin(aim)*650, r: 8, dmg: Math.round(dio.dmg * 0.45), color: "#fbbf24", life: 2.2 });
        }
      } else if(!(state.bossTimeStopTimer > 0)){ dio._tsRingSpawned = false; }
      const mv = dio.activeMove;
      if((!mv || mv.kind !== "dio_muda_rush") && !dio._donutSeq && !dio._rollerSeq){
        dio._isBarraging = false; dio._worldRushDist = Math.max(0, (dio._worldRushDist || 0) - 620 * dt);
      }
      if(mv && mv.kind === "dio_checkmate_slam" && !mv.wave2 && mv.timer <= 0.20){
        mv.wave2 = true;
        for(let k = 0; k < 5; k++){
          const ka = mv.angle + (k - 2) * 0.16;
          if(state.projectiles) state.projectiles.push({ fromPlayer: false, shape: "knife", x: dio.x + Math.cos(ka)*34, y: dio.y + Math.sin(ka)*34, vx: Math.cos(ka)*700, vy: Math.sin(ka)*700, r: 8, dmg: Math.round(dio.dmg * 0.58), color: "#fbbf24", life: 2.2 });
        }
      } else if(mv && mv.kind === "dio_muda_rush"){
        dio.vx = 0; dio.vy = 0; dio.standExtend = 0.42; dio.angle = mv.angle;
        const prog = 1 - Math.max(0, mv.timer / 1.18);
        dio._worldRushDist = prog < 0.58 ? (prog / 0.58) * 185 : (prog < 0.82 ? 185 : Math.max(0, ((1 - prog) / 0.18) * 185));
        dio._isBarraging = prog < 0.58; mv.tick = (mv.tick || 0) + dt;
        const bSc = dio.phase === 2 ? 1.38 : 1.26, fwd = (18 + dio._worldRushDist) * bSc, lat = -14 * bSc; const wx = dio.x + Math.cos(mv.angle) * fwd - Math.sin(mv.angle) * lat, wy = dio.y + Math.sin(mv.angle) * fwd + Math.cos(mv.angle) * lat;
        if(prog < 0.58){
          if(mv.tick >= 0.085){
            mv.tick = 0;
            const px = wx + Math.cos(mv.angle) * 32 + (Math.random() - 0.5) * 34, py = wy + Math.sin(mv.angle) * 32 + (Math.random() - 0.5) * 34;
            if(state.effects) state.effects.push({ type: "barrage_hit", charId: "dio_p1", x: px, y: py, tx: px + Math.cos(mv.angle)*28, ty: py + Math.sin(mv.angle)*28, r: 28, heavy: false, color: "#fbbf24", life: 0.18, maxLife: 0.18 });
            if(state.player && Math.hypot(state.player.x - wx, state.player.y - wy) <= 95 && typeof hurtPlayer === "function"){
              hurtPlayer(Math.round(dio.dmg * 0.28)); state.shake = Math.max(state.shake || 0, 9);
            }
          }
        } else if(prog >= 0.66 && !mv.donut){
          mv.donut = true; dio._isBarraging = false; state.shake = Math.max(state.shake || 0, 20); state.hitstop = Math.max(state.hitstop || 0, 0.075);
          if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "dio_p1");
          if(state.effects){
            state.effects.push({ type: "stand_m1_strike", x: wx, y: wy, angle: mv.angle, dir: 1, r: 110, heavy: true, color: "#fbbf24", life: 0.34, maxLife: 0.34 });
            state.effects.push({ type: "ring", x: wx + Math.cos(mv.angle)*34, y: wy + Math.sin(mv.angle)*34, r: 155, color: "#fbbf24", life: 0.42, maxLife: 0.42 });
          }
          if(state.player && Math.hypot(state.player.x - wx, state.player.y - wy) <= 145 && typeof hurtPlayer === "function"){
            hurtPlayer(Math.round(dio.dmg * 1.25)); state.player.kbVx = Math.cos(mv.angle) * 760; state.player.kbVy = Math.sin(mv.angle) * 760;
            if(typeof addFloater === "function") addFloater(state.player.x, state.player.y - 38, "SHINEI!! DONUT PUNCH!!", "#facc15");
          }
        }
      }

      if(dio._rollerSeq){
        const rs = dio._rollerSeq;
        dio.vx = 0; dio.vy = 0; dio.invuln = Math.max(dio.invuln || 0, 0.25);
        if(rs.phase === "ts_vanish"){
          rs.timer -= dt;
          if(rs.timer <= 0){
            rs.phase = "offscreen"; dio._offscreen = true;
            if(typeof addFloater === "function" && state.player) addFloater(state.player.x, state.player.y - 54, "WHERE DID DIO GO?! (5s)", "#ef4444");
          }
        } else if(rs.phase === "offscreen"){
          rs.offTimer -= dt; dio._offscreen = true;
          if(rs.offTimer > 0.90 && state.player){
            rs.tx = Math.max(115, Math.min(cw - 115, rs.tx + (state.player.x - rs.tx) * 3.4 * dt));
            rs.ty = Math.max(175, Math.min(ch - 145, rs.ty + (state.player.y - rs.ty) * 3.4 * dt));
          } else if(!rs.warned){
            rs.warned = true;
            if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("boss_warn");
            if(typeof addFloater === "function") addFloater(rs.tx, rs.ty - 44, "ROADA ROLLA DA!!", "#facc15");
          }
          dioFx.push({ kind: "roller_shadow", x: rs.tx, y: rs.ty, r: 205, lock: rs.offTimer <= 0.90, prog: 1 - Math.max(0, rs.offTimer / 5.0), life: 0.08, maxLife: 0.08 });
          if(rs.offTimer <= 0){
            rs.phase = "pound"; dio._offscreen = false;
            dio.x = rs.tx; dio.y = Math.max(135, rs.ty - 46); dio.angle = Math.PI * 0.5;
            state.shake = Math.max(state.shake || 0, 26); state.hitstop = Math.max(state.hitstop || 0, 0.12);
            if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
            if(state.effects){
              state.effects.push({ type: "roller_slam", x: rs.tx, y: rs.ty, r: 205, color: "#facc15", life: 1.35, maxLife: 1.35 });
              state.effects.push({ type: "drop", x: rs.tx, y: rs.ty, r: 205, secret: false, life: 1.35, maxLife: 1.35 });
            }
            if(state.player && Math.hypot(state.player.x - rs.tx, state.player.y - rs.ty) <= 205 && typeof hurtPlayer === "function") hurtPlayer(Math.round(dio.dmg * 1.35));
          }
        } else if(rs.phase === "pound"){
          rs.poundTimer -= dt; rs.tick += dt;
          dio._isBarraging = true; dio.standExtend = 0.45; dio._worldRushDist = 28;
          dio.x = rs.tx; dio.y = Math.max(135, rs.ty - 46); dio.angle = Math.PI * 0.5;
          if(rs.tick >= 0.13){
            rs.tick = 0; state.shake = Math.max(state.shake || 0, 12);
            if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("barrage", "dio_p1");
            const bx = rs.tx + (Math.random() - 0.5) * 110, by = rs.ty + (Math.random() - 0.5) * 60;
            if(state.effects){
              state.effects.push({ type: "barrage_hit", charId: "dio_p1", x: bx, y: by, tx: bx, ty: by + 24, r: 30, heavy: true, color: "#facc15", life: 0.22, maxLife: 0.22 });
              state.effects.push({ type: "ring", x: rs.tx, y: rs.ty, r: 205, color: "#f97316", life: 0.28, maxLife: 0.28 });
            }
            if(state.player && Math.hypot(state.player.x - rs.tx, state.player.y - rs.ty) <= 205 && typeof hurtPlayer === "function"){
              hurtPlayer(Math.round(dio.dmg * 0.26));
              const pa = Math.atan2(rs.ty - state.player.y, rs.tx - state.player.x);
              state.player.x += Math.cos(pa) * 18; state.player.y += Math.sin(pa) * 18;
            }
          }
          if(rs.poundTimer <= 0){
            dio._rollerSeq = null; dio._isBarraging = false; dio._worldRushDist = 0;
            state.shake = Math.max(state.shake || 0, 26);
            if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
            if(state.effects) state.effects.push({ type: "ring", x: rs.tx, y: rs.ty, r: 255, color: "#ef4444", life: 0.55, maxLife: 0.55 });
            if(state.player && Math.hypot(state.player.x - rs.tx, state.player.y - rs.ty) <= 235 && typeof hurtPlayer === "function"){
              hurtPlayer(Math.round(dio.dmg * 0.95));
              const ka = Math.atan2(state.player.y - rs.ty, state.player.x - rs.tx);
              state.player.kbVx = Math.cos(ka) * 820; state.player.kbVy = Math.sin(ka) * 820;
              if(typeof addFloater === "function") addFloater(state.player.x, state.player.y - 42, "WRYYYYYY!! CRUSHED!!", "#facc15");
            }
          }
        }
      }
      if(dio._donutSeq){
        const mv = dio._donutSeq; mv.timer -= dt;
        if(mv.timer <= 0){
          dio._donutSeq = null; dio._worldRushDist = 0;
          if(state.player){ state.player.stun = 0; state.player.invuln = Math.max(state.player.invuln || 0, 0.85); }
        } else {
          dio.vx = 0; dio.vy = 0;
          if(!mv.warped && mv.timer <= 2.55 && state.player){
            mv.warped = true; const ba = (state.player.angle || 0) + Math.PI;
            dio.x = Math.max(70, Math.min(cw - 70, state.player.x + Math.cos(ba) * 62));
            dio.y = Math.max(135, Math.min(ch - 135, state.player.y + Math.sin(ba) * 62));
            dio.angle = Math.atan2(state.player.y - dio.y, state.player.x - dio.x);
            if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("dash");
            if(state.effects) state.effects.push({ type: "ring", x: dio.x, y: dio.y, r: 78, color: "#dc2626", life: 0.42, maxLife: 0.42 });
          } else if(mv.warped && !mv.punched && mv.timer > 1.85){
            if(state.player) dio.angle = Math.atan2(state.player.y - dio.y, state.player.x - dio.x);
            const charge = 1 - (mv.timer - 1.85) / 0.70;
            dioFx.push({ kind: "donut_aim", x1: dio.x, y1: dio.y, x2: dio.x + Math.cos(dio.angle)*(90 + charge*45), y2: dio.y + Math.sin(dio.angle)*(90 + charge*45), charge: charge, life: 0.08, maxLife: 0.08 });
          } else if(mv.warped && !mv.punched && mv.timer <= 1.85){
            mv.punched = true; dio.standExtend = 0.75; dio._worldRushDist = 56;
            state.shake = Math.max(state.shake || 0, 26); state.hitstop = Math.max(state.hitstop || 0, 0.14);
            if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("ult_drop");
            if(state.player && !(state.player.invuln > 0) && Math.hypot(state.player.x - dio.x, state.player.y - dio.y) <= 195){
              dio.x = state.player.x - Math.cos(dio.angle) * 62; dio.y = state.player.y - Math.sin(dio.angle) * 62;
              mv.grabbed = true; state.player.stun = 2.75; state.player.vx = 0; state.player.vy = 0;
              dioFx.push({ kind: "blood_puddle", x: state.player.x, y: state.player.y, r: 56, life: 6.5, maxLife: 6.5 });
              if(typeof hurtPlayer === "function"){
                const impaleDmg = Math.round(dio.dmg * 1.22); hurtPlayer(impaleDmg);
                dio.hp = Math.min(dio.maxHp, dio.hp + Math.round(impaleDmg * 2.2));
                if(typeof addFloater === "function") addFloater(state.player.x, state.player.y - 48, "SHINEI!! DONUT IMPALE!! (+" + Math.round(impaleDmg * 2.2) + " HP)", "#ef4444");
              }
            }
          } else if(mv.punched && mv.grabbed && mv.timer > 0.85 && state.player){
            dio._worldRushDist = 56; dio.standExtend = 0.65;
            const pinX = dio.x + Math.cos(dio.angle) * 66, pinY = dio.y + Math.sin(dio.angle) * 66;
            state.player.x = pinX; state.player.y = pinY; state.player.vx = 0; state.player.vy = 0;
            state.player.stun = Math.max(0.15, mv.timer);
            mv.sprayTick = (mv.sprayTick || 0) + dt;
            if(mv.sprayTick >= 0.035){
              mv.sprayTick = 0;
              for(let b = 0; b < 5; b++){
                const sa = dio.angle + (Math.random() - 0.5) * 1.1, spd = 210 + Math.random() * 380;
                dioBloodDrops.push({ x: pinX + Math.cos(dio.angle)*14, y: pinY + Math.sin(dio.angle)*14, vx: Math.cos(sa)*spd, vy: Math.sin(sa)*spd, r: 3.5 + Math.random()*5, life: 0.75, maxLife: 0.75 });
              }
              dioFx.push({ kind: "donut_impale", x1: dio.x, y1: dio.y, x2: pinX + Math.cos(dio.angle)*82, y2: pinY + Math.sin(dio.angle)*82, angle: dio.angle, life: 0.14, maxLife: 0.14 });
            }
          } else if(mv.punched && mv.grabbed && mv.timer <= 0.85 && state.player){
            const retFrac = Math.max(0, (mv.timer - 0.16) / 0.69);
            dio._worldRushDist = 56 * retFrac; dio.standExtend = 0.55 * retFrac;
            state.player.vx = 0; state.player.vy = 0; state.player.stun = Math.max(0.15, mv.timer);
            if(!mv.retracted){
              mv.retracted = true; state.shake = Math.max(state.shake || 0, 16);
              for(let b = 0; b < 20; b++){
                const sa = dio.angle + Math.PI + (Math.random() - 0.5) * 1.6, spd = 140 + Math.random() * 290;
                dioBloodDrops.push({ x: state.player.x, y: state.player.y, vx: Math.cos(sa)*spd, vy: Math.sin(sa)*spd, r: 4 + Math.random()*5, life: 0.90, maxLife: 0.90 });
              }
            }
            if(!mv.kicked && mv.timer <= 0.16){
              mv.kicked = true; dio._worldRushDist = 0; dio.standExtend = 0;
              dio.x += Math.cos(dio.angle) * 24; dio.y += Math.sin(dio.angle) * 24;
              state.shake = Math.max(state.shake || 0, 22); state.hitstop = Math.max(state.hitstop || 0, 0.075);
              if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "dio_p1");
              dioFx.push({ kind: "dio_kick", x: dio.x, y: dio.y, angle: dio.angle, life: 0.34, maxLife: 0.34 });
              if(state.effects) state.effects.push({ type: "stand_m1_strike", x: dio.x, y: dio.y, angle: dio.angle, dir: -1, r: 96, heavy: true, color: "#facc15", life: 0.28, maxLife: 0.28 });
              if(typeof hurtPlayer === "function") hurtPlayer(Math.round(dio.dmg * 0.42));
              state.player.stun = 0; state.player.invuln = Math.max(state.player.invuln || 0, 0.75);
              state.player.kbVx = Math.cos(dio.angle) * 780; state.player.kbVy = Math.sin(dio.angle) * 780;
              for(let b = 0; b < 14; b++){
const sa = dio.angle + (Math.random() - 0.5) * 1.4, spd = 220 + Math.random() * 360;
dioBloodDrops.push({ x: state.player.x, y: state.player.y, vx: Math.cos(sa)*spd, vy: Math.sin(sa)*spd, r: 3.5 + Math.random()*4.5, life: 0.75, maxLife: 0.75 });
}
}
}
}
}
}

    (state.props || new Array()).forEach(pr => { if(pr.kind !== "cairo_transformer" && pr.kind !== "cairo_water_main") return;
      if(pr.hp <= 0) return;
      const now = performance.now() * 0.001, pulse = Math.sin(now * 6 + pr.x) * 0.5 + 0.5;
      ctx.save(); ctx.translate(pr.x, pr.y);
      ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(2, 7, pr.r + 3, pr.r * 0.72, 0, 0, 6.283); ctx.fill();
      if(pr.kind === "cairo_transformer"){
        const sg = ctx.createLinearGradient(-20, -18, 20, 18);
        sg.addColorStop(0, "#475569"); sg.addColorStop(0.5, "#1e293b"); sg.addColorStop(1, "#0f172a");
        ctx.fillStyle = sg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(-21, -17, 42, 34, 6); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(-18, -14, 36, 28, 4); ctx.stroke();
        // Cooling Louver Vents + Brass Corner Rivets
        ctx.fillStyle = "#090d16";
        for(let vy = -10; vy <= 10; vy += 5) ctx.fillRect(-15, vy - 1.2, 12, 2.4);
        ctx.fillStyle = "#facc15";
        new Array(-16, 16).forEach(rx => new Array(-12, 12).forEach(ry => { ctx.beginPath(); ctx.arc(rx, ry, 1.5, 0, 6.283); ctx.fill(); }));
        // Twin Top Ceramic Insulator Coils + Animated Arc
        new Array(-10, 10).forEach(ix => {
          ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
          ctx.fillRect(ix - 3, -23, 6, 6); ctx.strokeRect(ix - 3, -23, 6, 6);
        });
        ctx.strokeStyle = "rgba(56,189,248," + (0.45 + pulse * 0.55) + ")"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(-10, -21); ctx.lineTo(0, -24 + pulse * 3); ctx.lineTo(10, -21); ctx.stroke();
        // Glowing Cyan Plasma Core Lens
        ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 12;
        ctx.fillStyle = "#0284c7"; ctx.beginPath(); ctx.arc(6, 0, 8.5, 0, 6.283); ctx.fill();
        ctx.fillStyle = "#bae6fd"; ctx.beginPath(); ctx.arc(6, 0, 4.5 + pulse * 1.4, 0, 6.283); ctx.fill();
        ctx.shadowBlur = 0;
      } else {
        // 2.5D Pressurized Cairo Water Main Tank with Brass Bands & Crimson Valve Wheel
        const wg = ctx.createRadialGradient(-6, -6, 3, 0, 0, 22);
        wg.addColorStop(0, "#7dd3fc"); wg.addColorStop(0.55, "#0284c7"); wg.addColorStop(1, "#0c4a6e");
        ctx.fillStyle = wg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(0, 0, 21, 0, 6.283); ctx.fill(); ctx.stroke();
        // Twin Riveted Brass Reinforcing Bands + Copper Side Pipe
        ctx.fillStyle = "#b45309"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
        ctx.fillRect(17, -5, 8, 10); ctx.strokeRect(17, -5, 8, 10);
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(0, 0, 16.5, 0, 6.283); ctx.stroke();
        // Glass Sight-Gauge Strip
        ctx.fillStyle = "#e0f2fe"; ctx.fillRect(-13, -7, 4, 14);
        // Crimson 8-Spoke Cast-Iron Shutoff Valve Wheel
        ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(0, 0, 8.5, 0, 6.283); ctx.stroke();
        for(let sp = 0; sp < 4; sp++){
          const sa = (sp / 4) * Math.PI + now * 0.4;
          ctx.beginPath(); ctx.moveTo(Math.cos(sa)*-8.5, Math.sin(sa)*-8.5); ctx.lineTo(Math.cos(sa)*8.5, Math.sin(sa)*8.5); ctx.stroke();
        }
        ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(0, 0, 3, 0, 6.283); ctx.fill();
      }
      if(pr.hp < pr.maxHp){
        ctx.fillStyle = "rgba(0,0,0,0.8)"; ctx.fillRect(-18, -pr.r - 11, 36, 4.5);
        ctx.fillStyle = pr.kind === "neon_box" ? "#facc15" : "#38bdf8";
        ctx.fillRect(-18, -pr.r - 11, 36 * Math.max(0, pr.hp / pr.maxHp), 4.5);
      }
      ctx.restore();
    });
    dioBloodDrops.forEach(b => {
      ctx.save(); ctx.globalAlpha = Math.max(0, b.life / b.maxLife);
      ctx.fillStyle = "#991b1b"; ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 1.25, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 0.75, 0, 6.283); ctx.fill();
      ctx.restore();
    });
    dioFx.forEach(f => {
      const a = Math.max(0, Math.min(0.95, f.life / f.maxLife)); ctx.save(); ctx.globalAlpha = a;
      if(f.kind === "roller_shadow"){
        ctx.fillStyle = f.lock ? "rgba(239,68,68,0.28)" : "rgba(15,23,42,0.38)";
        ctx.beginPath(); ctx.ellipse(f.x, f.y, f.r, f.r * 0.62, 0, 0, 6.283); ctx.fill();
        ctx.strokeStyle = f.lock ? "#ef4444" : "#facc15"; ctx.lineWidth = f.lock ? 4 : 2.5;
        ctx.beginPath(); ctx.ellipse(f.x, f.y, f.r * (0.35 + f.prog * 0.65), f.r * 0.62 * (0.35 + f.prog * 0.65), 0, 0, 6.283); ctx.stroke();
      } else if(f.kind === "water_pool"){
        ctx.fillStyle = "rgba(56,189,248,0.34)"; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      } else if(f.kind === "blood_puddle"){
        const pg = ctx.createRadialGradient(f.x, f.y, 4, f.x, f.y, f.r);
        pg.addColorStop(0, "rgba(127,29,29,0.85)"); pg.addColorStop(0.7, "rgba(185,28,28,0.65)"); pg.addColorStop(1, "rgba(69,10,10,0)");
        ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      } else if(f.kind === "donut_aim"){
        const c = f.charge || 0.5;
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(f.x1, f.y1, 38 * (1.2 - c * 0.6), 0, 6.283); ctx.stroke();
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3 + c * 3; ctx.setLineDash(new Array(8, 6));
        ctx.beginPath(); ctx.moveTo(f.x1, f.y1); ctx.lineTo(f.x2, f.y2); ctx.stroke(); ctx.setLineDash(new Array());
      } else if(f.kind === "dio_kick"){
        ctx.translate(f.x, f.y); ctx.rotate(f.angle);
        ctx.shadowColor = "#facc15"; ctx.shadowBlur = 16;
        ctx.fillStyle = "#16a34a"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(6, -6, 22, 12, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.roundRect(24, -7, 22, 14, 5); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 4 * a; ctx.beginPath(); ctx.arc(16, 0, 44, -0.75, 0.75); ctx.stroke();
      } else if(f.kind === "donut_impale"){
        const fx = f.x2 - Math.cos(f.angle) * 52, fy = f.y2 - Math.sin(f.angle) * 52;
        ctx.save(); ctx.translate(fx, fy); ctx.rotate(f.angle);
        ctx.shadowColor = "#facc15"; ctx.shadowBlur = 18;
        ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-24, -10, 48, 20, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.arc(14, 0, 5.5, 0, 6.283); ctx.fill();
        ctx.restore();
        ctx.save(); ctx.translate(f.x2 - Math.cos(f.angle)*34, f.y2 - Math.sin(f.angle)*34); ctx.rotate(f.angle);
        const cg = ctx.createLinearGradient(0, 0, 74, 0);
        cg.addColorStop(0, "rgba(220,38,38,0.92)"); cg.addColorStop(0.55, "rgba(185,28,28,0.55)"); cg.addColorStop(1, "rgba(127,29,29,0)");
        ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(74, -34); ctx.lineTo(74, 34); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, 0, 20, -1.1, 1.1); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    });
  };
})();
