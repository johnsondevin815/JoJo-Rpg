(function(){
  window.initPart5StageProps = function(stage){
    if(typeof state === "undefined" || !state || typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, rb = h - 95, gx = w * 0.5;
    state.props = new Array(); state.propDebris = new Array();
    if(stage === 1 || !stage){
      const addP = o => state.props.push(Object.assign({ vx:0, vy:0, rot:0, hitFlash:0, isFixed:false }, o));
      addP({ kind:"p5_barricade", x:gx-104, y:316, r:26, hp:95, maxHp:95, mass:1.6, col:"#ef4444", mat:"wood", rot:-0.12 });
      addP({ kind:"p5_barricade", x:gx+104, y:316, r:26, hp:95, maxHp:95, mass:1.6, col:"#ef4444", mat:"wood", rot:0.12 });
      addP({ kind:"p5_vespa", x:195, y:322, r:24, hp:85, maxHp:85, mass:1.4, col:"#34d399", mat:"metal", rot:0.22 });
      addP({ kind:"p5_vespa", x:w-220, y:324, r:24, hp:85, maxHp:85, mass:1.4, col:"#f43f5e", mat:"metal", rot:-0.20 });
      addP({ kind:"p5_fiat", x:w-350, y:rb-46, r:48, hp:240, maxHp:240, mass:5.8, col:"#1d4ed8", mat:"metal", rot:Math.PI, isKineticVeh:true, kineticHits:0 });
      addP({ kind:"p5_bistro", x:180, y:rb-34, r:28, hp:80, maxHp:80, mass:1.5, col:"#dc2626", mat:"wood" });
      addP({ kind:"p5_bistro", x:340, y:rb-34, r:28, hp:80, maxHp:80, mass:1.5, col:"#15803d", mat:"wood" });
    }
  };
  window.drawPart5Prop = function(ctx, pr){
    if(!pr || !pr.kind || pr.kind.indexOf("p5_") !== 0) return false;
    ctx.save();
    if(pr.hitFlash > 0) ctx.filter = "brightness(1.85)";
    if(pr.kind === "p5_barricade"){
      ctx.fillStyle = "rgba(0,0,0,0.32)"; ctx.fillRect(-32, 5, 64, 9);
      ctx.fillStyle = "#334155"; ctx.fillRect(-27, -11, 5, 22); ctx.fillRect(22, -11, 5, 22);
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2;
      ctx.fillRect(-32, -7, 64, 14); ctx.strokeRect(-32, -7, 64, 14);
      ctx.fillStyle = "#dc2626"; for(let sx=-26;sx<26;sx+=16) ctx.fillRect(sx, -6, 8, 12);
    } else if(pr.kind === "p5_vespa"){
      ctx.fillStyle = "rgba(0,0,0,0.34)"; ctx.beginPath(); ctx.ellipse(2, 6, 30, 13, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.roundRect(-31, -4, 11, 8, 3); ctx.roundRect(19, -4, 11, 8, 3); ctx.fill();
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(-28, 0, 4, 8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pr.col || "#34d399"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-25, -11, 30, 22, 9); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(2, -13, 18, 26, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.28)"; ctx.fillRect(-20, -8, 20, 4);
      ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.roundRect(-18, -7, 22, 14, 5); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(14, -17); ctx.lineTo(14, 17); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(14, -19, 3, 0, 6.283); ctx.arc(14, 19, 3, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(21, 0, 4.5, 0, 6.283); ctx.fill(); ctx.stroke();
    } else if(pr.kind === "p5_fiat"){
      ctx.fillStyle = "rgba(0,0,0,0.42)"; ctx.beginPath(); ctx.roundRect(-72, -32, 148, 70, 16); ctx.fill();
      ctx.fillStyle = "#090d16";
      ctx.fillRect(-50,-36,24,6); ctx.fillRect(26,-36,24,6); ctx.fillRect(-50,30,24,6); ctx.fillRect(26,30,24,6);
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(-73,-26,5,52); ctx.fillRect(68,-26,5,52);
      ctx.fillStyle = pr.kineticHits > 0 ? "#2563eb" : "#1d4ed8";
      ctx.strokeStyle = pr.kineticHits > 0 ? "#facc15" : "#090d16"; ctx.lineWidth = pr.kineticHits > 0 ? 3.2 : 2.4;
      ctx.beginPath(); ctx.roundRect(-70, -32, 140, 64, 14); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1e40af"; ctx.fillRect(16, -37, 6, 7); ctx.fillRect(16, 30, 6, 7);
      ctx.fillStyle = "#f8fafc"; ctx.fillRect(-68, -28, 136, 5); ctx.fillRect(-68, 23, 136, 5); ctx.fillRect(34, -14, 30, 28);
      ctx.strokeStyle = "rgba(15,23,42,0.45)"; ctx.lineWidth = 1.6; ctx.strokeRect(30, -24, 34, 48);
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.roundRect(-42, -26, 74, 52, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(14, -23, 15, 46, 4); ctx.roundRect(-39, -22, 12, 44, 4); ctx.fill();
      ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.roundRect(-24, -23, 36, 46, 5); ctx.fill();
      ctx.fillStyle = "#0f172a"; ctx.fillRect(-8, -17, 10, 34);
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(-7, -15, 8, 13); ctx.fillRect(-7, 2, 8, 13);
      ctx.fillStyle = "#e0f2fe"; ctx.fillRect(-5, -2, 4, 4);
      ctx.fillStyle = "#fef08a"; ctx.fillRect(65,-26,5,11); ctx.fillRect(65,15,5,11);
      ctx.fillStyle = "#ef4444"; ctx.fillRect(-70,-26,5,11); ctx.fillRect(-70,15,5,11);
    } else if(pr.kind === "p5_bistro"){
      ctx.fillStyle = "rgba(0,0,0,0.34)"; ctx.beginPath(); ctx.arc(4, 5, 28, 0, 6.283); ctx.fill();
      for(let k=0;k<8;k++){ ctx.fillStyle = k%2===0 ? (pr.col||"#dc2626") : "#f8fafc"; ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,28,k*0.7854,(k+1)*0.7854); ctx.closePath(); ctx.fill(); }
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0,0,28,0,6.283); ctx.stroke();
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(0,0,4,0,6.283); ctx.fill();
    }
    ctx.restore(); return true;
  };

  window.drawPart5Background = function(ctx, w, h, stage, t){
    ctx.save();
    const sky = ctx.createLinearGradient(0, 0, 0, 74);
    sky.addColorStop(0, "#0284c7"); sky.addColorStop(1, "#7dd3fc");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, 74);
    new Array({x:w*0.16,y:22,r:46},{x:w*0.82,y:18,r:54},{x:w*0.66,y:30,r:34}).forEach(cl => {
      ctx.fillStyle = "#bae6fd"; ctx.beginPath(); ctx.arc(cl.x,cl.y+4,cl.r*0.6,0,6.283); ctx.arc(cl.x+cl.r*0.45,cl.y+6,cl.r*0.45,0,6.283); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(cl.x,cl.y,cl.r*0.6,0,6.283); ctx.arc(cl.x+cl.r*0.42,cl.y+2,cl.r*0.46,0,6.283); ctx.arc(cl.x-cl.r*0.38,cl.y+4,cl.r*0.4,0,6.283); ctx.fill();
    });
    new Array(w*0.20, w*0.24, w*0.75, w*0.79).forEach((tx, idx) => {
      ctx.fillStyle = idx%2 ? "#14532d" : "#166534"; ctx.beginPath(); ctx.ellipse(tx,52,11,34,0,0,6.283); ctx.fill();
      ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.4; ctx.stroke();
    });
    ctx.save(); ctx.font = "900 17px sans-serif";
    new Array("ド","ォ","ォ","ォ","ン").forEach((g, i) => {
      const kx = w*0.27 + i*(w*0.11), ky = 30 + Math.sin(t*2+i)*2.5;
      ctx.strokeStyle = "rgba(15,23,42,0.55)"; ctx.lineWidth = 3.5; ctx.strokeText(g,kx,ky);
      ctx.fillStyle = "rgba(88,28,135,0.48)"; ctx.fillText(g,kx,ky);
    }); ctx.restore();
    const uX = w*0.34, uW = w*0.32, wallTop = 62, wallBot = 252, gx = w*0.5, gw = 104, gh = 132, gy = wallBot - gh, roadBot = h - 95;
    ctx.fillStyle = "#d6c7b2"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 2; ctx.fillRect(uX,8,uW,56); ctx.strokeRect(uX,8,uW,56);
    ctx.fillStyle = "#b8a68e"; ctx.fillRect(uX+uW*0.68,14,uW*0.32,50); ctx.fillStyle = "#9a3412"; ctx.fillRect(uX-4,6,uW+8,5);
    for(let i=0;i<3;i++){ const wx=uX+26+i*(uW*0.21); ctx.fillStyle="#334155"; ctx.beginPath(); ctx.roundRect(wx,20,22,28,10); ctx.fill(); ctx.stroke(); }
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(90,52); ctx.lineTo(w-90,52); ctx.stroke();
    for(let rx=96;rx<w-90;rx+=18){ ctx.beginPath(); ctx.moveTo(rx,52); ctx.lineTo(rx,62); ctx.stroke(); }
    const wg = ctx.createLinearGradient(0,wallTop,0,wallBot); wg.addColorStop(0,"#8c8275"); wg.addColorStop(0.5,"#786f64"); wg.addColorStop(1,"#575049");
    ctx.fillStyle = wg; ctx.fillRect(0,wallTop,w,wallBot-wallTop);
    ctx.fillStyle = "#cbbba4"; ctx.fillRect(0,wallTop,w,14); ctx.strokeStyle = "#292524"; ctx.strokeRect(0,wallTop,w,14);
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.3; for(let wx=122;wx<w-128;wx+=14){ ctx.beginPath(); ctx.arc(wx,wallTop,5,0,6.283); ctx.stroke(); }
    ctx.fillStyle = "rgba(41,37,36,0.24)";
    for(let r=0;r<10;r++){ const by=wallTop+20+r*17, off=(r%2)*15; ctx.fillRect(0,by,w,1.4); for(let bx=off;bx<w;bx+=30) ctx.fillRect(bx,by,1.4,17); }
    new Array({x:235,y:196,c:"#fef3c7"},{x:w-290,y:192,c:"#e2e8f0"}).forEach(ps => { ctx.fillStyle=ps.c; ctx.fillRect(ps.x,ps.y,20,26); ctx.fillStyle="#991b1b"; ctx.fillRect(ps.x+3,ps.y+3,14,5); });
    ctx.fillStyle = "#44403c"; ctx.fillRect(0,wallBot-16,w,16);
    new Array({x:0,w:118,i:0},{x:w-118,w:118,i:1}).forEach(tw => {
      const tg = ctx.createLinearGradient(tw.x,0,tw.x+tw.w,0); tg.addColorStop(0,"#44403c"); tg.addColorStop(0.45,"#9c9284"); tg.addColorStop(1,"#3f3a36");
      ctx.fillStyle = tg; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(tw.x-(tw.i===0?10:0),42,tw.w+10,214,16); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#bfb09c"; ctx.fillRect(tw.x-(tw.i===0?10:0),42,tw.w+10,11); ctx.strokeRect(tw.x-(tw.i===0?10:0),42,tw.w+10,11);
      const sx = tw.x + tw.w*0.46; ctx.fillStyle = "#0f172a"; ctx.fillRect(sx-3,92,6,32); ctx.fillRect(sx-9,104,18,5); ctx.fillRect(sx-3,166,6,28);
    });
    ctx.fillStyle = "#bfb29f"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 2; ctx.fillRect(gx-gw*0.64,gy-14,gw*1.28,gh+14); ctx.strokeRect(gx-gw*0.64,gy-14,gw*1.28,gh+14);
    for(let py=gy+12;py<wallBot-18;py+=18){ ctx.fillStyle="#6b6257"; ctx.fillRect(gx-gw*0.64,py,16,14); ctx.fillRect(gx+gw*0.64-16,py,16,14); }
    ctx.fillStyle = "#e7e5e4"; ctx.fillRect(gx-gw*0.66,wallBot-22,20,22); ctx.fillRect(gx+gw*0.66-20,wallBot-22,20,22);
    ctx.fillStyle = "#15803d"; ctx.beginPath(); ctx.arc(gx,gy+42,40,Math.PI,0); ctx.lineTo(gx+40,wallBot); ctx.lineTo(gx-40,wallBot); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#052e16"; ctx.fillRect(gx-40,gy+42,80,10); ctx.fillStyle = "#166534"; ctx.fillRect(gx-38,gy+52,76,wallBot-(gy+52));
    ctx.strokeStyle = "#052e16"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(gx,gy+52); ctx.lineTo(gx,wallBot); ctx.stroke();
    new Array(gx-95, gx+95).forEach(lx => { ctx.fillStyle="rgba(254,240,138,0.13)"; ctx.beginPath(); ctx.moveTo(lx,gy+16); ctx.lineTo(lx-26,wallBot); ctx.lineTo(lx+26,wallBot); ctx.closePath(); ctx.fill(); ctx.fillStyle="#e2e8f0"; ctx.fillRect(lx-7,gy+8,14,9); });
    ctx.fillStyle = "#8c857b"; ctx.fillRect(0,wallBot,w,40); ctx.fillStyle = "#aba396"; ctx.fillRect(0,288,w,6);
    ctx.strokeStyle = "#292524"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0,252); ctx.lineTo(w,252); ctx.moveTo(0,294); ctx.lineTo(w,294); ctx.stroke();
    const sx0 = gx - 118; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(sx0,282); ctx.lineTo(sx0,176); ctx.moveTo(sx0+18,282); ctx.lineTo(sx0+18,176); ctx.stroke();
    ctx.fillStyle = "#334155"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2; ctx.fillRect(sx0-8,174,34,42); ctx.strokeRect(sx0-8,174,34,42);
    for(let bx=26;bx<w-50;bx+=54){ if(Math.abs((bx+20)-gx)<76) continue; ctx.strokeStyle="#1c1917"; ctx.lineWidth=5.2; ctx.beginPath(); ctx.moveTo(bx,286); ctx.lineTo(bx,263); ctx.lineTo(bx+40,263); ctx.lineTo(bx+40,286); ctx.stroke(); ctx.strokeStyle="#eab308"; ctx.lineWidth=3; ctx.stroke(); }
    const rg = ctx.createLinearGradient(0,294,0,roadBot); rg.addColorStop(0,"#333842"); rg.addColorStop(0.5,"#3f4552"); rg.addColorStop(1,"#2d323b");
    ctx.fillStyle = rg; ctx.fillRect(0,294,w,roadBot-294);
    ctx.fillStyle = "rgba(241,245,249,0.24)"; new Array(96, w-152).forEach(zx => { for(let zy=318;zy<roadBot-24;zy+=26) ctx.fillRect(zx,zy,52,13); });
    new Array(280, w-280).forEach(dx => { ctx.fillStyle="#111827"; ctx.fillRect(dx,296,26,10); });
    ctx.strokeStyle = "rgba(226,232,240,0.5)"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0,306); ctx.lineTo(w,306); ctx.moveTo(0,roadBot-10); ctx.lineTo(w,roadBot-10); ctx.stroke();
    ctx.save(); ctx.setLineDash(new Array(28, 24)); ctx.strokeStyle = "rgba(248,250,252,0.34)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0,(294+roadBot)*0.5); ctx.lineTo(w,(294+roadBot)*0.5); ctx.stroke(); ctx.restore();
    ctx.fillStyle = "rgba(15,12,29,0.44)"; ctx.beginPath(); ctx.moveTo(0,252); ctx.lineTo(w,252); ctx.lineTo(w,352); ctx.lineTo(gx+115,352); ctx.lineTo(gx+65,294); ctx.lineTo(gx-65,294); ctx.lineTo(gx-15,352); ctx.lineTo(0,352); ctx.closePath(); ctx.fill();
    new Array({x:110,y:356},{x:w-110,y:356}).forEach((sp,idx) => { ctx.fillStyle="rgba(12,8,28,0.48)"; ctx.beginPath(); ctx.ellipse(sp.x,sp.y,102,38,0,0,6.283); ctx.fill(); for(let s=0;s<3;s++){ const a=t*1.8+s*2.1+idx; ctx.fillStyle="rgba(88,28,135,0.3)"; ctx.beginPath(); ctx.arc(sp.x+Math.cos(a)*48,sp.y+Math.sin(a)*14,7,0,6.283); ctx.fill(); } });
    const sg = ctx.createLinearGradient(gx-40,252,gx+120,roadBot); sg.addColorStop(0,"rgba(254,240,138,0.22)"); sg.addColorStop(1,"rgba(250,204,21,0.04)");
    ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(gx-55,252); ctx.lineTo(gx+55,252); ctx.lineTo(gx+180,roadBot); ctx.lineTo(gx+20,roadBot); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#9c9488"; ctx.fillRect(0,roadBot,w,8); ctx.fillStyle = "#6b645b"; ctx.fillRect(0,roadBot+8,w,h-roadBot-8);
    ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0,roadBot); ctx.lineTo(w,roadBot); ctx.stroke();
    new Array(240, w-240).forEach(lx => { ctx.fillStyle="rgba(254,240,138,0.14)"; ctx.beginPath(); ctx.arc(lx,roadBot+6,28,0,6.283); ctx.fill(); ctx.fillStyle="#1e293b"; ctx.strokeStyle="#fde047"; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(lx,roadBot+10,6,0,6.283); ctx.fill(); ctx.stroke(); });
    ctx.restore(); return true;
  };

  window.PART5_ENEMY_META = {
    p5_switchblade: { name:"Passione Switchblade Rusher", hp:118, dmg:23, speed:192, r:17, col:"#312e81" },
    p5_gunman:      { name:"Passione Street Gunman",      hp:96,  dmg:24, speed:150, r:17, col:"#7f1d1d" },
    p5_caporegime:  { name:"Passione Caporegime Bruiser", hp:215, dmg:34, speed:126, r:22, col:"#78350f" },
    p5_shadow_wisp: { name:"Black Sabbath Shadow Wisp",   hp:92,  dmg:21, speed:214, r:16, col:"#4c1d95" }
  };
  if(window.PART4_ENEMY_META) Object.assign(window.PART4_ENEMY_META, window.PART5_ENEMY_META);

  window.pickPart5StageFaction = function(st, arch){
    if(st === 1 || !st){
      if(arch === "sniper") return "p5_gunman";
      if(arch === "heavy" || arch === "brute") return "p5_caporegime"; if(arch === "rusher") return Math.random() < 0.55 ? "p5_switchblade" : "p5_shadow_wisp";
      return Math.random() < 0.65 ? "p5_switchblade" : "p5_shadow_wisp";
    }
    return arch === "sniper" ? "p5_gunman" : arch === "brute" ? "p5_caporegime" : "p5_switchblade";
  };
  window.stepPart5Enemies = function(dt){
    if(typeof state === "undefined" || !state || !state.enemies) return;
    state.enemies.forEach(en => {
      if(!en || en.hp <= 0 || !en.faction || en.faction.indexOf("p5_") !== 0) return; if(en.type === "brute"){ en.type = "grunt"; en.archetype = "heavy"; }
      const spd = Math.hypot(en.vx || 0, en.vy || 0);
      en._p5Walk = (en._p5Walk || 0) + dt * (spd > 10 ? 9.5 : 2.8);
      const wNow = (en.windup || 0) + (en.lungeWindup || 0);
      const cdNow = en.attackCd != null ? en.attackCd : 1;
      if((en._prevWind > 0 && wNow <= 0) || (en._prevCd != null && cdNow > en._prevCd + 0.35)){
        en._p5Strike = 0.30;
      }
      if((en.standExtend || 0) > 0 || (en.lungeTimer || 0) > 0) en._p5Strike = Math.max(en._p5Strike || 0, 0.18);
      if((en._p5Strike || 0) > 0) en._p5Strike = Math.max(0, en._p5Strike - dt);
      en._prevWind = wNow; en._prevCd = cdNow;
    });
  };
  function drawP5Limb(ctx, sx, sy, ex, ey, hx, hy, slv, cuff, skin, wU, wF){
    ctx.lineCap = "round"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = wU + 3.2;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = slv; ctx.lineWidth = wU; ctx.stroke();
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = wF + 3.2;
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.strokeStyle = slv; ctx.lineWidth = wF; ctx.stroke();
    const ang = Math.atan2(hy - ey, hx - ex);
    ctx.fillStyle = cuff; ctx.save(); ctx.translate(hx - Math.cos(ang)*3.5, hy - Math.sin(ang)*3.5);
    ctx.rotate(ang); ctx.fillRect(-2.5, -wF*0.5, 4, wF); ctx.restore();
    ctx.fillStyle = skin; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(hx, hy, wF*0.56, 0, 6.283); ctx.fill(); ctx.stroke();
  }
  function drawP5Legs(ctx, wp, sc, col, lng){
    ctx.save(); ctx.scale(sc, sc);
    const sL = Math.sin(wp)*7.5 + lng*5, sR = -Math.sin(wp)*7.5 - lng*4;
    new Array({x:sL,y:-11},{x:sR,y:11}).forEach(lg => {
      ctx.fillStyle = col; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.roundRect(lg.x-8, lg.y-4.6, 16, 9.2, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1c1917"; ctx.beginPath(); ctx.ellipse(lg.x+8, lg.y, 5.6, 3.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  }
  function drawP5Torso(ctx, sc, coat, shCol, lapel, shirt, tie, tw){
    ctx.save(); ctx.scale(sc, sc); ctx.rotate(tw);
    ctx.fillStyle = coat; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.roundRect(-12, -21, 24, 42, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = shCol;
    ctx.beginPath(); ctx.arc(-2, -19.2, 7.6, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-2, 19.2, 7.6, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = shirt; ctx.beginPath(); ctx.moveTo(1,-7.5); ctx.lineTo(12,0); ctx.lineTo(1,7.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = lapel;
    ctx.beginPath(); ctx.moveTo(1,-8); ctx.lineTo(11,-3); ctx.lineTo(3,-13); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(1,8); ctx.lineTo(11,3); ctx.lineTo(3,13); ctx.closePath(); ctx.fill();
    if(tie){ ctx.fillStyle = tie; ctx.beginPath(); ctx.moveTo(2,-2.2); ctx.lineTo(11.8,0); ctx.lineTo(2,2.2); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  window.drawPart5EnemyModel = function(ctx, en){
    const fac = en && en.faction; if(!fac || fac.indexOf("p5_") !== 0) return false;
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    const wp = en._p5Walk != null ? en._p5Walk : (en.animPhase || t * 5);
    const isIdx = (en.x === undefined);
    const wind = !isIdx && ((en.windup || 0) > 0 || (en.attackCd != null && en.attackCd > 0 && en.attackCd < 0.38));
    const strk = isIdx ? 0.65 : ((en._p5Strike || 0) > 0 ? Math.sin((en._p5Strike / 0.30) * 3.1416) : 0);
    ctx.save();
    if(fac === "p5_switchblade"){
      const tw = wind ? -0.34 : strk * 0.40, lng = wind ? -0.5 : strk * 1.3;
      const ex = wind ? -2 : (11 + strk*12), ey = wind ? 22 : (20 - strk*6);
      const hx = wind ? 7 : (19 + strk*18), hy = wind ? 22 : (15 - strk*11);
      drawP5Legs(ctx, wp, 1.0, "#312e81", lng);
      drawP5Limb(ctx, 0, -18, 11-tw*5, -19.5, 17-tw*7, -14, "#4f46e5", "#f8fafc", "#f1c27d", 8.2, 7.2);
      drawP5Limb(ctx, 0, 18, ex, ey, hx, hy, "#4f46e5", "#f8fafc", "#f1c27d", 8.4, 7.4);
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(wind ? 0.42 : -0.10 * (1 - strk));
      ctx.fillStyle = "#1c1917"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-4, -2.8, 11, 5.6, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.fillRect(1, -1.1, 2.2, 2.2);
      ctx.fillStyle = "#e2e8f0"; ctx.fillRect(6.5, -6.5, 2.4, 13); ctx.strokeRect(6.5, -6.5, 2.4, 13);
      ctx.save(); ctx.translate(8.8, 0); ctx.rotate(wind ? 0.35 : 0);
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0,-2.8); ctx.lineTo(15,-1.2); ctx.lineTo(23,0); ctx.lineTo(15,1.2); ctx.lineTo(0,2.8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(21,0); ctx.lineTo(15,1.3); ctx.lineTo(0,2.4); ctx.closePath(); ctx.fill();
      ctx.restore();
      if(strk > 0.15 && !isIdx){ ctx.fillStyle = "rgba(224,242,254,0.58)"; ctx.beginPath(); ctx.moveTo(8,-5); ctx.lineTo(36,0); ctx.lineTo(8,5); ctx.closePath(); ctx.fill(); }
      ctx.restore();
      drawP5Torso(ctx, 1.0, "#4f46e5", "#312e81", "#818cf8", "#f8fafc", "#ef4444", tw);
      ctx.fillStyle = "#f1c27d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(5.5+lng*1.5, 0, 9.0, 0, 6.283); ctx.fill(); ctx.stroke();
      window.drawRandomJoJoNpcHair(ctx, en, { headX:5.5+lng*1.5, headR:9.0 });
    }
    if(fac === "p5_gunman"){
      const kck = (!isIdx && strk > 0.2) ? -4.5 * strk : 0;
      drawP5Legs(ctx, wp, 1.0, "#7f1d1d", 0);
      drawP5Limb(ctx, 0, -18, 14+kck*0.5, -11, 22+kck, -2.5, "#b91c1c", "#fef3c7", "#e8b478", 8.0, 7.0);
      drawP5Limb(ctx, 0, 18, 14+kck*0.5, 11, 22+kck, 2.5, "#b91c1c", "#fef3c7", "#e8b478", 8.0, 7.0);
      ctx.fillStyle = "#334155"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(20+kck, -3, 16, 6, 1.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(22+kck, -2, 13, 2);
      if(kck < -1.5){ ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(39+kck, 0, 6, 0, 6.283); ctx.fill(); }
      drawP5Torso(ctx, 1.0, "#b91c1c", "#7f1d1d", "#fca5a5", "#fef3c7", "#1c1917", 0.05);
      ctx.fillStyle = "#1c1917"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(4.5, 0, 12.5, 13.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.ellipse(4.5, 0, 8.4, 9.0, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#292524"; ctx.beginPath(); ctx.ellipse(4.2, 0, 7.2, 7.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    }
    if(fac === "p5_caporegime"){
      const swP = isIdx ? 0.25 : ((en._p5Strike || 0) > 0 ? (1 - en._p5Strike / 0.30) : 0);
      const p1 = (!isIdx && (en._p5Strike || 0) <= 0) ? 0 : (swP < 0.5 ? Math.sin((swP / 0.5) * 3.1416) : 0);
      const p2 = (!isIdx && (en._p5Strike || 0) <= 0) ? 0 : (swP >= 0.5 ? Math.sin(((swP - 0.5) / 0.5) * 3.1416) : 0);
      const tL = wind ? -3 : (p1 * 15 - p2 * 3), tR = wind ? -4 : (p2 * 16 - p1 * 3);
      const hxL = 16 + tL, hyL = -9 + p1 * 5, hxR = 16 + tR, hyR = 9 - p2 * 5;
      drawP5Legs(ctx, wp, 1.16, "#78350f", strk * 0.6);
      drawP5Limb(ctx, 1, -20.5, 8 + Math.max(-2, tL * 0.35), -17, hxL, hyL, "#b45309", "#fde047", "#e2a76f", 9.8, 8.6);
      drawP5Limb(ctx, 1, 20.5, 8 + Math.max(-2, tR * 0.35), 17, hxR, hyR, "#b45309", "#fde047", "#e2a76f", 10.2, 9.0);
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.5;
      ctx.fillRect(hxL + 2, hyL - 4.2, 4.6, 8.4); ctx.strokeRect(hxL + 2, hyL - 4.2, 4.6, 8.4);
      ctx.fillRect(hxR + 2, hyR - 4.5, 4.8, 9.0); ctx.strokeRect(hxR + 2, hyR - 4.5, 4.8, 9.0);
      drawP5Torso(ctx, 1.16, "#b45309", "#78350f", "#fbbf24", "#1c1917", "#facc15", -p1 * 0.26 + p2 * 0.30);
      ctx.fillStyle = "#e2a76f"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.arc(6, 0, 10.2, 0, 6.283); ctx.fill(); ctx.stroke();
      window.drawRandomJoJoNpcHair(ctx, en, { headX:6, headR:10.2 });
      ctx.fillStyle = "#090d16"; ctx.fillRect(10.5, -7, 3, 14);
    }
    if(fac === "p5_shadow_wisp"){
      const pls = Math.sin(t * 6 + wp) * 2, ext = wind ? -3 : strk * 13;
      ctx.fillStyle = "rgba(10,6,24,0.65)"; ctx.beginPath(); ctx.ellipse(-5, 0, 22, 18, 0, 0, 6.283); ctx.fill();
      for(let k=-2;k<=2;k++){
        const ty = k * 5.2, tx = -25 - (k%2===0?4:0) + Math.sin(t*8+k)*3;
        ctx.fillStyle = k%2===0 ? "#581c87" : "#090d16";
        ctx.beginPath(); ctx.moveTo(-8, ty-3.5); ctx.lineTo(tx, ty); ctx.lineTo(-8, ty+3.5); ctx.closePath(); ctx.fill();
      }
      new Array(-1, 1).forEach(sd => {
        const hx = 13 + ext, hy = sd * (12 - strk*3);
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 6; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(2, sd*13); ctx.lineTo(hx, hy); ctx.stroke();
        ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(hx+2, hy, 4.4, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(hx-2, hy-3); ctx.lineTo(hx-2, hy+3); ctx.stroke();
      });
      ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#05070e"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(-14,-15); ctx.quadraticCurveTo(0,-21,10,-15);
      ctx.lineTo(12,15); ctx.quadraticCurveTo(0,21,-14,15); ctx.quadraticCurveTo(-18,0,-14,-15);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-11,-6); ctx.lineTo(6,-4); ctx.moveTo(-11,6); ctx.lineTo(6,4); ctx.stroke();
      ctx.fillStyle = "#27272a"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(3, 0, 9.5, 13.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.5;
      new Array(-8, -3, 3, 8).forEach(ry => { ctx.beginPath(); ctx.moveTo(-2, ry); ctx.lineTo(8, ry*0.85); ctx.stroke(); });
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.arc(6.5, 0, 7.8, 0, 6.283); ctx.fill(); ctx.stroke();
      new Array(-3.4, 3.4).forEach(ey => {
        ctx.fillStyle = "#a855f7"; ctx.fillRect(9.5, ey-2.2, 3.2, 4.4);
        ctx.fillStyle = "#facc15"; ctx.fillRect(10.2, ey-1.5, 2.6, 3.0);
      });
      ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(3.5, 0, 8.2, 11.5, 0, 0.45, 5.83); ctx.fill(); ctx.stroke();
    }
    ctx.restore(); return true;
  };
  if(typeof BOSS_ROSTER !== "undefined" && !BOSS_ROSTER.some(b => b.id === "p5_5")){
    BOSS_ROSTER.push({ id:"p5_5", part:5, wave:5, name:"Black Sabbath (Polpo's Trial)", hp:1680, dmg:36, speed:218, r:28, color:"#581c87", weapon:"black_sabbath" });
  }
  const _bsFx = new Array(), _bsArrows = new Array();
  let _bsTrial = null, _bsEclipse = null;
  window.getBlackSabbathMoves = function(en){
    return new Array(
      { id:"bs_crow_hop",      label:"NAPLES CROWS: ENCIRCLE & SHADOW CLAW BARRAGE!", windup:0.45 },
      { id:"bs_own_shadow",    label:"YOUR OWN SHADOW: CREEPING SNARE & BEATDOWN!",    windup:0.45 },
      { id:"bs_prison_eclipse",label:"PRISON WALL SHADOW: TWIN-HAND PIN & FOLLOW-UP!",       windup:0.55 },
      { id:"bs_prop_tether",   label:"PROP-SHADOW LURK: SOUL-CHAIN & GUILLOTINE!",     windup:0.48 }
    );
  };
  function startPolpoLighterTrial(en){
    if(!en || en._lighterTrialDone) return;
    const w = typeof canvas !== "undefined" ? canvas.width : 1280, h = typeof canvas !== "undefined" ? canvas.height : 720;
    en._lighterTrialDone = true;
    _bsTrial = { x:w * 0.5, y:Math.round((305 + (h - 105)) * 0.5), t:0, maxT:9.0, r:76, flame:260, maxFlame:260, spawnT:0.4, burnCd:0, boss:en, reignite:0 };
    if(typeof state !== "undefined" && state) state.shake = 10;
  }
  function isBsBusy(en){ return !!(en && ((en._bsBeatdown||0)>0 || en._bsHijack || en._bsCrows || en._bsTether || _bsEclipse || _bsTrial)); }
  window.execBlackSabbathMove = function(en, m, ang, dist){
    if(!en || !m || typeof state === "undefined" || !state.player) return;
    if(isBsBusy(en)){ en.attackCd = 1.6; en.windup = 0; return; }
    en.attackCd = 2.1; en.windup = 0;
    const p = state.player, w = typeof canvas !== "undefined" ? canvas.width : 1280, h = typeof canvas !== "undefined" ? canvas.height : 720;
    if(m.id === "bs_crow_hop"){
      const sX = en.x < w * 0.5 ? -40 : w + 40;
      en._bsCrows = { t:0, circleT:1.65, maxT:2.45, emerged:false, slashIdx:0, pick:Math.floor(Math.random()*3), ang0:Math.random()*6.283, birds:new Array({x:sX,y:210},{x:sX,y:250},{x:sX,y:290}) };
    } else if(m.id === "bs_own_shadow"){
      en._bsHijack = { ox:en.x, oy:en.y, x:p.x, y:p.y, t:0, windT:1.25, chargeT:0, r:78 };
    } else if(m.id === "bs_prison_eclipse"){
      const wx = Math.max(140, Math.min(w - 140, p.x));
      en.x = wx; en.y = 314;
      _bsEclipse = { t:0, reachT:1.45, maxT:2.75, wx:wx, wy:312, tx:p.x, ty:p.y, pinned:false, hitDone:false, boss:en };
    } else if(m.id === "bs_prop_tether"){
      let best = null, bd = 99999;
      (state.props || new Array()).forEach(pr => { if(pr && pr.hp > 0){ const d = Math.hypot(pr.x-p.x, pr.y-p.y); if(d < bd){ bd = d; best = pr; } } });
      en.x = best ? best.x - 24 : Math.max(90, Math.min(w-90, p.x + (en.x < p.x ? -170 : 170)));
      en.y = best ? Math.max(304, best.y + 18) : 318; en._bsTether = { prop:best, t:0, maxT:2.4 };
    }
  };
  function stepBlackSabbath(dt){
    if(typeof state === "undefined" || !state || !state.player) return;
    const p = state.player, w = typeof canvas !== "undefined" ? canvas.width : 1280, h = typeof canvas !== "undefined" ? canvas.height : 720, gx = w * 0.5;
    for(let i = _bsFx.length - 1; i >= 0; i--){ _bsFx[i].t += dt; if(_bsFx[i].t >= _bsFx[i].maxT) _bsFx.splice(i, 1); }
    for(let i = _bsArrows.length - 1; i >= 0; i--){ const ar = _bsArrows[i]; ar.x += ar.vx*dt; ar.y += ar.vy*dt; ar.life -= dt; if(Math.hypot(p.x-ar.x,p.y-ar.y)<=22){ if(typeof hurtPlayer==="function") hurtPlayer(ar.dmg); ar.life=0; } if(ar.life<=0) _bsArrows.splice(i,1); }
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.hp <= 0 || en.weapon !== "black_sabbath") return;
      const spd = Math.hypot(en.vx || 0, en.vy || 0); en._bsWalk = (en._bsWalk || 0) + dt * (spd > 8 ? 11.5 : 3.4);
      const wantOpen = ((en._bsBeatdown||0)>0 || (en._bsCrows && en._bsCrows.emerged) || en._bsTether || _bsEclipse || (en.windup||0)>0) ? 1 : 0;
      en._capeOpen = (en._capeOpen || 0) + (wantOpen - (en._capeOpen || 0)) * Math.min(1, dt * 10);
      if(isBsBusy(en)){ en.attackCd = Math.max(en.attackCd || 0, 1.8); en.windup = 0; }
      if((en._bsBeatdown || 0) > 0){
        const prev = en._bsBeatdown; en._bsBeatdown = Math.max(0, en._bsBeatdown - dt);
        const el = 2.60 - en._bsBeatdown, a = en._bsBdAng || 0; en.vx = 0; en.vy = 0; en.angle = a; en.stun = 0; p.vx = 0; p.vy = 0; p.angle = a + 3.1416;
        const hd = el < 1.55 ? 46 : (el < 2.00 ? 37 : 48 + (el - 2.00) * 190);
        p.x = Math.max(55, Math.min(w-55, en.x + Math.cos(a)*hd)); p.y = Math.max(304, Math.min(h-105, en.y + Math.sin(a)*hd));
        new Array(0.45, 0.70, 0.95, 1.20, 1.45).forEach((ht, idx) => { if((2.60-prev)<ht && el>=ht){ state.shake=8; p.invuln=0; if(typeof hurtPlayer==="function") hurtPlayer(Math.max(4,Math.round((en.dmg||36)*0.15))); p.invuln=0.25; _bsFx.push({kind:"bd_slash",x:p.x,y:p.y,ang:a+(idx%2?0.75:-0.75),t:0,maxT:0.26}); } });
        if((2.60-prev)<2.00 && el>=2.00){ state.shake=22; p.invuln=0; if(typeof hurtPlayer==="function") hurtPlayer(Math.round((en.dmg||36)*0.95)); p.invuln=0.95; _bsFx.push({kind:"bd_pierce",x:p.x,y:p.y,ang:a,t:0,maxT:0.55}); }
        else if(el < 2.00) p.invuln = Math.max(p.invuln || 0, 0.12);
        return;
      }
      if(!en._lighterTrialDone && en.hp <= en.maxHp * 0.50 && !isBsBusy(en)) startPolpoLighterTrial(en);
      if(_bsTrial && _bsTrial.boss === en){
        const tr = _bsTrial; tr.t += dt; tr.spawnT -= dt; tr.burnCd = Math.max(0, tr.burnCd - dt);
        if(Math.hypot(p.x-tr.x,p.y-tr.y)<=(tr.r || 76) && p.stamina!=null) p.stamina = Math.min(p.maxStamina||100, p.stamina + 28*dt);
        if(Math.hypot(en.x-tr.x,en.y-tr.y)<=(tr.r || 76)+18 && tr.burnCd<=0 && tr.flame>0){ tr.burnCd=1.25; en.hp=Math.max(1,en.hp-75); en.stun=1.25; state.shake=14; _bsFx.push({kind:"sunburst",x:tr.x,y:tr.y,t:0,maxT:0.45}); }
        if(tr.spawnT<=0 && tr.flame>0){ tr.spawnT=2.2; if(state.enemies.filter(x=>x&&x.faction==="p5_shadow_wisp"&&x.hp>0).length<3) state.enemies.push({x:(Math.random()<0.5?110:w-110),y:346,r:17,hp:76,maxHp:76,dmg:16,speed:195,type:"grunt",archetype:"rusher",faction:"p5_shadow_wisp",partId:5,color:"#4c1d95",attackCd:1.1,stun:0,vx:0,vy:0,animPhase:0}); }
        state.enemies.forEach(wsp => { if(wsp&&wsp.hp>0&&wsp.faction==="p5_shadow_wisp"&&tr.flame>0){ const d=Math.hypot(tr.x-wsp.x,tr.y-wsp.y)||1; wsp.x+=((tr.x-wsp.x)/d)*135*dt; wsp.y+=((tr.y-wsp.y)/d)*135*dt; if(d<36) tr.flame=Math.max(0,tr.flame-22*dt); } });
        if(tr.flame<=0 && !tr.reignite){ tr.reignite=1; state.shake=20; for(let k=0;k<8;k++){ const ca=k*0.7854; _bsArrows.push({x:tr.x,y:tr.y,vx:Math.cos(ca)*580,vy:Math.sin(ca)*580,ang:ca,dmg:Math.round((en.dmg||36)*0.85),life:1.8}); } }
        if(tr.t >= tr.maxT || tr.reignite) _bsTrial = null;
        return;
      }
      if(en._bsCrows){
        const cr = en._bsCrows; cr.t += dt; en.vx = 0; en.vy = 0;
        for(let i = 0; i < 3; i++){ const a = cr.ang0 + cr.t*7.6 + i*2.0944, tx = Math.max(55, Math.min(w-55, p.x + Math.cos(a)*118)), ty = Math.max(304, Math.min(h-112, p.y + Math.sin(a)*84 - 44)); cr.birds[i].x += (tx - cr.birds[i].x)*Math.min(1,dt*10); cr.birds[i].y += (ty - cr.birds[i].y)*Math.min(1,dt*10); }
        if(cr.t >= cr.circleT && !cr.emerged){ cr.emerged = true; const b = cr.birds[cr.pick]; en.x = b.x; en.y = Math.min(h-106, b.y + 44); en._capeOpen = 1; _bsFx.push({kind:"bs_emerge",x:en.x,y:en.y,t:0,maxT:0.52}); }
        if(cr.emerged){
          const el = cr.t - cr.circleT, target = Math.min(4, Math.floor(el / 0.16) + 1);
          en.angle = Math.atan2(p.y - en.y, p.x - en.x);
          en.x += Math.cos(en.angle) * 190 * dt; en.y += Math.sin(en.angle) * 190 * dt;
          while(cr.slashIdx < target){
            cr.slashIdx++; state.shake = 8;
            const side = cr.slashIdx % 2 === 0 ? 0.55 : -0.55;
            _bsFx.push({kind:"claw_swipe",x:en.x+Math.cos(en.angle)*28,y:en.y+Math.sin(en.angle)*28,ang:en.angle+side,dir:(cr.slashIdx%2===0?1:-1),t:0,maxT:0.38});
            if(Math.hypot(p.x-en.x, p.y-en.y) <= 105 && typeof hurtPlayer === "function") hurtPlayer(Math.max(5, Math.round((en.dmg||36)*0.32)));
          }
        }
        if(cr.t >= cr.maxT) en._bsCrows = null;
        return;
      }
      if(_bsEclipse){
        const ec = _bsEclipse; ec.t += dt; en.vx = 0; en.vy = 0;
        if(ec.t < ec.reachT){
          en.x = ec.wx; en.y = ec.wy;
          if((p.dashTimer || 0) <= 0){ ec.tx += (p.x - ec.tx) * Math.min(1, dt * 4.2); ec.ty += (p.y - ec.ty) * Math.min(1, dt * 4.2); }
          if(Math.abs((p.x - gx) - (p.y - 252) * 0.32) < 66){ en.stun = 1.2; _bsFx.push({kind:"sunburst",x:ec.tx,y:ec.ty,t:0,maxT:0.45}); _bsEclipse = null; }
          return;
        }
        if(!ec.emerged){ ec.emerged = true; _bsFx.push({kind:"bs_emerge",x:ec.wx,y:ec.wy,t:0,maxT:0.52}); } if(!ec.checked){
          ec.checked = true;
          if((p.dashTimer || 0) <= 0 && Math.hypot(p.x - ec.tx, p.y - ec.ty) <= 68){ if(typeof window.tryActivePlayerCounter === "function" && window.tryActivePlayerCounter(en.dmg || 36, false)){ _bsEclipse = null; en.stun = 1.0; return; } ec.pinned = true; state.shake = 12; }
        }
        if(ec.pinned && ec.t < 2.35){ p.vx = 0; p.vy = 0; p.x = ec.tx; p.y = ec.ty; }
        const a = Math.atan2(ec.ty - en.y, ec.tx - en.x); en.angle = a;
        if(Math.hypot(ec.tx - en.x, ec.ty - en.y) > 54){ en.x += Math.cos(a) * 560 * dt; en.y += Math.sin(a) * 560 * dt; }
        else if(!ec.hitDone){
          ec.hitDone = true; state.shake = 18;
          _bsFx.push({kind:"claw_swipe",x:ec.tx,y:ec.ty,ang:a,t:0,maxT:0.35});
          _bsFx.push({kind:"bd_pierce",x:ec.tx,y:ec.ty,ang:a,t:0,maxT:0.45});
          if(Math.hypot(p.x - ec.tx, p.y - ec.ty) <= 86 && typeof hurtPlayer === "function") hurtPlayer(Math.round((en.dmg||36) * (ec.pinned ? 1.25 : 0.80)));
        }
        if(ec.t >= ec.maxT) _bsEclipse = null;
        return;
      }
      if(en._bsHijack){
        const hj = en._bsHijack; hj.t += dt; en.vx = 0; en.vy = 0;
        if((p.dashTimer || 0) <= 0){ hj.x += (p.x - hj.x)*Math.min(1, dt*6.5); hj.y += (p.y - hj.y)*Math.min(1, dt*6.5); }
        if(Math.abs((p.x - gx) - (p.y - 252)*0.32) < 68){ en.stun = 1.3; _bsFx.push({kind:"sunburst",x:hj.x,y:hj.y,t:0,maxT:0.45}); en._bsHijack = null; return; }
        if(hj.t >= hj.windT){
          const ba = Math.atan2(p.y - en.y, p.x - en.x); en.x = Math.max(55, Math.min(w-55, p.x - Math.cos(ba)*44)); en.y = Math.max(304, Math.min(h-106, p.y - Math.sin(ba)*44)); en._bsHijack = null;
          _bsFx.push({kind:"bs_emerge",x:en.x,y:en.y,t:0,maxT:0.52}); if((p.dashTimer || 0) <= 0 && Math.hypot(p.x-hj.x, p.y-hj.y) <= hj.r){ if(typeof window.tryActivePlayerCounter === "function" && window.tryActivePlayerCounter(en.dmg || 36, false)){ en.stun = 1.0; return; } en._bsBeatdown = 2.60; en._bsBdAng = Math.atan2(p.y-en.y, p.x-en.x); en._capeOpen = 1; state.shake = 18; }
        }
        return;
      }
      if(en._bsTether){
        const th = en._bsTether; th.t += dt; en.vx = 0; en.vy = 0; en.angle = Math.atan2(p.y-en.y, p.x-en.x);
        if(th.prop && (th.prop.hp<=0 || !(state.props||new Array()).includes(th.prop))){ en.stun = 2.0; state.shake = 12; en._bsTether = null; return; }
        const dx = en.x - p.x, dy = en.y - p.y, d = Math.hypot(dx, dy) || 1;
        if(d > 380){ en._bsTether = null; return; }
        p.x += (dx/d)*135*dt; p.y += (dy/d)*135*dt;
        if(d <= 56 || th.t >= th.maxT){ if(d <= 92 && typeof hurtPlayer==="function"){ hurtPlayer(Math.round((en.dmg||36)*1.1)); state.shake=12; _bsFx.push({kind:"bd_pierce",x:p.x,y:p.y,ang:en.angle,t:0,maxT:0.45}); } en._bsTether = null; }
      }
    });
  }
  if(!window._bsHooksSet){ window._bsHooksSet = true; const oSt = window.stepPart5Enemies; window.stepPart5Enemies = function(dt){ if(oSt) oSt(dt); stepBlackSabbath(dt); }; }
  function drawTrueShadow(ctx, x, y, rx, ry, a){ if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(rx)||rx<=0) return;
    const g = ctx.createRadialGradient(x, y, rx*0.18, x, y, rx);
    g.addColorStop(0, "rgba(4,5,11," + a + ")"); g.addColorStop(0.72, "rgba(4,5,11," + (a*0.78) + ")"); g.addColorStop(1, "rgba(4,5,11,0)");
    ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / Math.max(1, rx));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.283); ctx.fill(); ctx.restore();
  }
  function drawBsUniqueMechanics(ctx, en, t){
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const w = ctx.canvas.width, h = ctx.canvas.height, p = (typeof state !== "undefined" && state) ? state.player : null;
    if(_bsEclipse){
      const ec = _bsEclipse, k = Math.min(1, ec.t / ec.reachT);
      drawTrueShadow(ctx, ec.wx, ec.wy, 48, 22, 0.88);
      if(ec.pinned) drawTrueShadow(ctx, ec.tx, ec.ty + 8, 44, 24, 0.84);
      new Array(-1, 1).forEach(sd => {
        const sx = ec.wx + sd * 34, cx = (sx + ec.tx) * 0.5 + sd * 88 * (1 - k * 0.45), cy = (ec.wy + ec.ty) * 0.5;
        const hx = sx + (ec.tx + sd * 18 - sx) * k, hy = ec.wy + (ec.ty - ec.wy) * k;
        ctx.strokeStyle = "rgba(4,5,11,0.88)"; ctx.lineWidth = 14; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(sx, ec.wy); ctx.quadraticCurveTo(cx, cy, hx, hy); ctx.stroke();
        ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(hx, hy, 7.5, 0, 6.283); ctx.fill(); ctx.stroke();
        new Array(-0.5, -0.18, 0.18, 0.5).forEach(fa => {
          const ang = Math.atan2(ec.ty - cy, ec.tx - cx) + fa;
          ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + Math.cos(ang) * 11, hy + Math.sin(ang) * 11); ctx.stroke();
        });
      });
    }
    if(_bsTrial){
      const tr = _bsTrial, rem = Math.max(0, tr.maxT - tr.t), pct = tr.flame / (tr.maxFlame || 260);
      const lg = ctx.createRadialGradient(tr.x, tr.y, 10, tr.x, tr.y, (tr.r || 76)); lg.addColorStop(0, "rgba(254,240,138,0.28)"); lg.addColorStop(1, "rgba(250,204,21,0)");
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(tr.x, tr.y, (tr.r || 76), 0, 6.283); ctx.fill();
      ctx.fillStyle = "#ca8a04"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(tr.x-13, tr.y-8, 26, 28, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.roundRect(tr.x-22, tr.y-17, 11, 15, 3); ctx.fill(); ctx.stroke();
      if(tr.flame > 0){ const fl = (22 + pct*24) + Math.sin(t*24)*6; ctx.fillStyle="#f97316"; ctx.beginPath(); ctx.moveTo(tr.x-12,tr.y-8); ctx.quadraticCurveTo(tr.x,tr.y-8-fl*1.3,tr.x+12,tr.y-8); ctx.fill(); ctx.fillStyle="#fef08a"; ctx.beginPath(); ctx.moveTo(tr.x-5,tr.y-8); ctx.quadraticCurveTo(tr.x,tr.y-8-fl*0.8,tr.x+5,tr.y-8); ctx.fill(); }
      ctx.fillStyle = "#090d16"; ctx.fillRect(tr.x-44, tr.y+27, 88, 9); ctx.fillStyle = pct>0.35 ? "#facc15" : "#ef4444"; ctx.fillRect(tr.x-43, tr.y+28, 86*pct, 7);
      ctx.fillStyle = "#fef08a"; ctx.font = "900 10px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.fillText("LIGHTER: " + rem.toFixed(1) + "s", tr.x, tr.y-46);
    }
    if(en && en._bsCrows){ en._bsCrows.birds.forEach((b, idx) => { const flp = Math.sin(t*22+idx)*12; drawTrueShadow(ctx, b.x, b.y + 44, 34, 16, 0.72); ctx.fillStyle="#090d16"; ctx.beginPath(); ctx.ellipse(b.x, b.y, 13, 5.5, 0, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.moveTo(b.x-11, b.y); ctx.lineTo(b.x-23, b.y-5); ctx.lineTo(b.x-21, b.y+5); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(b.x-5, b.y); ctx.quadraticCurveTo(b.x, b.y-18+flp, b.x+9, b.y-2); ctx.quadraticCurveTo(b.x, b.y-7+flp*0.5, b.x-5, b.y); ctx.fill(); ctx.fillStyle="#ef4444"; ctx.fillRect(b.x+7, b.y-2, 2.5, 2.5); }); }
    if(en && en._bsHijack){ const hj = en._bsHijack, k = Math.min(1, hj.t/hj.windT), tx = hj.ox + (hj.x - hj.ox)*k, ty = hj.oy + (hj.y - hj.oy)*k; ctx.strokeStyle = "rgba(4,5,11,0.82)"; ctx.lineWidth = 22; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(hj.ox, hj.oy); ctx.lineTo(tx, ty); ctx.stroke(); drawTrueShadow(ctx, hj.x, hj.y+8, 28 + k*42, 17 + k*24, 0.80); }
    if(en && en._bsTether && p){ const th = en._bsTether; if(th.prop && th.prop.hp > 0) drawTrueShadow(ctx, th.prop.x, th.prop.y+6, (th.prop.r||24)+16, 18, 0.78); for(let lk=1;lk<=7;lk++){ const lx=en.x+(p.x-en.x)*(lk/8), ly=en.y+(p.y-en.y)*(lk/8); ctx.strokeStyle=lk%2?"#1c1917":"#eab308"; ctx.lineWidth=3.2; ctx.beginPath(); ctx.ellipse(lx,ly,6,3.5,Math.atan2(p.y-en.y,p.x-en.x),0,6.283); ctx.stroke(); } }
    if(en && p && (en._bsBeatdown || 0) > 0){ const mx=(en.x+p.x)*0.5, my=(en.y+p.y)*0.5; const rg=ctx.createRadialGradient(mx,my,55,mx,my,310); rg.addColorStop(0,"rgba(0,0,0,0.04)"); rg.addColorStop(1,"rgba(4,5,11,0.72)"); ctx.fillStyle=rg; ctx.fillRect(0,0,w,h); new Array(-1,1).forEach(c=>{ ctx.strokeStyle="rgba(8,10,18,0.88)"; ctx.lineWidth=4.5; ctx.beginPath(); ctx.moveTo(en.x,en.y); ctx.quadraticCurveTo(mx+Math.sin(t*18+c)*16,my+c*24,p.x,p.y); ctx.stroke(); }); }
    _bsFx.forEach(f => {
      const k = f.t / f.maxT, inv = 1 - k; ctx.save(); ctx.translate(f.x, f.y);
      if(f.kind === "bs_emerge"){
        drawTrueShadow(ctx, 0, 6, 48 + k*38, 26 + k*18, 0.85 * inv);
        ctx.strokeStyle = "rgba(8,10,18," + inv + ")"; ctx.lineWidth = 6 * inv;
        ctx.beginPath(); ctx.ellipse(0, 4, 24 + k*64, 14 + k*34, 0, 0, 6.283); ctx.stroke();
        for(let s = 0; s < 7; s++){
          const sa = s * 0.897, sx = Math.cos(sa) * (14 + k*34), sy = Math.sin(sa) * (8 + k*18), sh = (58 + (s%3)*18) * Math.sin(k * 3.1416);
          ctx.fillStyle = "#06070d"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.5 * inv;
          ctx.beginPath(); ctx.moveTo(sx-8, sy+4); ctx.quadraticCurveTo(sx-10, sy-sh*0.6, sx+4, sy-sh); ctx.lineTo(sx+8, sy+4); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        for(let d = 0; d < 8; d++){
          const da = d * 0.7854 + 0.3, dist = 18 + k * 76, dy = Math.sin(da)*dist*0.55 - Math.sin(k*3.1416)*36;
          ctx.fillStyle = d%2===0 ? "#090d16" : "#facc15";
          ctx.beginPath(); ctx.arc(Math.cos(da)*dist, dy, 4.5 * inv, 0, 6.283); ctx.fill();
        }
      } else if(f.kind === "claw_swipe"){
        ctx.rotate(f.ang); const rad = 46 + k * 32, sw = (f.dir || 1) * (-0.95 + k * 1.9);
        new Array(-16, -5.5, 5.5, 16).forEach((cy, idx) => {
          const rOff = rad - Math.abs(idx - 1.5) * 4;
          ctx.strokeStyle = "rgba(5,6,11," + inv + ")"; ctx.lineWidth = 9.5 * inv; ctx.lineCap = "round";
          ctx.beginPath(); ctx.arc(-6, cy, rOff, -0.95, 0.95); ctx.stroke();
          ctx.strokeStyle = idx%2===0 ? "#f8fafc" : "#e9d5ff"; ctx.lineWidth = 4.2 * inv; ctx.stroke();
          ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.6 * inv;
          ctx.beginPath(); ctx.arc(-6, cy, rOff + 2, -0.55, 0.55); ctx.stroke();
        });
        const hx = Math.cos(sw) * (rad - 6) - 6, hy = Math.sin(sw) * (rad - 6);
        ctx.save(); ctx.translate(hx, hy); ctx.rotate(sw + (f.dir||1)*1.35); ctx.globalAlpha = inv * 0.9;
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, 6.283); ctx.fill(); ctx.stroke();
        new Array(-5, -1.7, 1.7, 5).forEach(fy => { ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(4, fy); ctx.lineTo(15, fy*1.25); ctx.stroke(); });
        ctx.restore();
      } else if(f.kind === "bd_slash"){ ctx.rotate(f.ang); ctx.strokeStyle="#f8fafc"; ctx.lineWidth=6*inv; ctx.beginPath(); ctx.arc(0,0,38+k*30,-0.9,0.9); ctx.stroke(); }
      else { ctx.strokeStyle=f.kind==="sunburst"?"#fef08a":"#facc15"; ctx.lineWidth=5*inv; ctx.beginPath(); ctx.arc(0,0,18+k*85,0,6.283); ctx.stroke(); }
      ctx.restore();
    });
    _bsArrows.forEach(ar => { ctx.save(); ctx.translate(ar.x,ar.y); ctx.rotate(ar.ang); ctx.strokeStyle="#92400e"; ctx.lineWidth=3.2; ctx.beginPath(); ctx.moveTo(-18,0); ctx.lineTo(12,0); ctx.stroke(); ctx.fillStyle="#facc15"; ctx.beginPath(); ctx.moveTo(24,0); ctx.lineTo(7,-8); ctx.lineTo(11,0); ctx.lineTo(7,8); ctx.closePath(); ctx.fill(); ctx.restore(); });
    ctx.restore();
  }
  window.drawBlackSabbathBossModel = function(ctx, en, isPortrait){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    if(!isPortrait && en) drawBsUniqueMechanics(ctx, en, t);
    if(!isPortrait && en && (en._bsHijack || (en._bsCrows && !en._bsCrows.emerged) || (_bsEclipse && _bsEclipse.t < _bsEclipse.reachT))) return;
    const wp = (en && en._bsWalk) != null ? en._bsWalk : t * 7, bd = (!isPortrait && en && (en._bsBeatdown || 0) > 0) ? (2.60 - en._bsBeatdown) : -1;
    const op = isPortrait ? 0 : (en && en._capeOpen != null ? en._capeOpen : 0);
    ctx.save();
    if(!isPortrait) drawTrueShadow(ctx, -3, 0, 32, 23, 0.72);
    for(let k=-3;k<=3;k++){ const ty = k * 5.2, tx = -33 - (k%2===0?6:0) + Math.sin(t*7+k)*3.5; ctx.fillStyle=k%2===0?"#581c87":"#065f46"; ctx.beginPath(); ctx.moveTo(-12,ty-4); ctx.lineTo(tx,ty); ctx.lineTo(-12,ty+4); ctx.closePath(); ctx.fill(); }
    new Array(-1, 1).forEach(sd => { const st=(isPortrait||bd>=0)?3:Math.sin(wp+(sd>0?0:3.1416))*8.5, fx=13+st, fy=sd*11.5; ctx.fillStyle="#cbd5e1"; ctx.strokeStyle="#090d16"; ctx.lineWidth=1.6; ctx.beginPath(); ctx.ellipse(fx-3,fy,6.5,3.8,0,0,6.283); ctx.fill(); ctx.stroke(); new Array(-0.46,0,0.46).forEach(ta=>{ const tx=fx+Math.cos(ta)*8.5, ty=fy+Math.sin(ta)*7.5; ctx.strokeStyle="#090d16"; ctx.lineWidth=4.2; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(fx,fy); ctx.lineTo(tx,ty); ctx.stroke(); ctx.strokeStyle="#cbd5e1"; ctx.lineWidth=2.4; ctx.stroke(); ctx.fillStyle="#9333ea"; ctx.beginPath(); ctx.arc(tx+Math.cos(ta)*2.5,ty+Math.sin(ta)*2.3,2.3,0,6.283); ctx.fill(); }); });
    if(op > 0.15){
      const swg = (en && en._bsCrows && en._bsCrows.emerged) ? Math.sin(t*38)*16 : 0;
      new Array(-1, 1).forEach(sd => { let hx = 10 + op*14 + (sd===1?swg:-swg), hy = sd * (12 + op*9); if(bd>=0){ hx=sd===-1?39:(bd<1.55?28+Math.sin(t*36)*12:39); hy=sd===-1?-12:(bd<1.55?8+Math.cos(t*36)*8:12); } ctx.strokeStyle="#e2e8f0"; ctx.lineWidth=8.5; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(2,sd*18); ctx.lineTo(hx,hy); ctx.stroke(); ctx.strokeStyle="#db2777"; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(hx-5,hy-4); ctx.lineTo(hx-5,hy+4); ctx.stroke(); ctx.fillStyle="#f8fafc"; ctx.strokeStyle="#090d16"; ctx.lineWidth=1.7; ctx.beginPath(); ctx.arc(hx+2,hy,bd>=0?7.2:6.2,0,6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle="#facc15"; ctx.beginPath(); ctx.arc(hx+2,hy,2.5,0,6.283); ctx.fill(); });
      ctx.fillStyle="#18181b"; ctx.beginPath(); ctx.ellipse(2,0,10,16,0,0,6.283); ctx.fill();
    }
    new Array(-1, 1).forEach(sd => { const y1 = sd * (19 + op*15), y2 = sd * (10 + op*22), y3 = sd * (19 + op*13); ctx.fillStyle="#0b0f19"; ctx.strokeStyle="#020617"; ctx.lineWidth=2.1; ctx.beginPath(); ctx.moveTo(-18,y1); ctx.quadraticCurveTo(0,y2,14,y3); ctx.lineTo(6,sd*14); ctx.lineTo(-18,sd*12); ctx.closePath(); ctx.fill(); ctx.stroke(); });
    new Array(-6.5, 6.5).forEach(ry => { ctx.fillStyle="#dc2626"; ctx.strokeStyle="#450a0a"; ctx.lineWidth=1.5; ctx.beginPath(); ctx.roundRect(7,ry-3.8,7.5,7.6,2.5); ctx.fill(); ctx.stroke(); ctx.fillStyle="#fca5a5"; ctx.fillRect(9,ry-2,2.4,2.4); });
    ctx.fillStyle="#27272a"; ctx.strokeStyle="#090d16"; ctx.lineWidth=2; ctx.beginPath(); ctx.ellipse(4,0,11.5,17.5,0,0,6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle="#facc15"; ctx.lineWidth=1.8; new Array(-11,-5,5,11).forEach(ry => { const ry2 = ry * 0.85; ctx.beginPath(); ctx.moveTo(-2,ry); ctx.lineTo(10,ry2); ctx.stroke(); });
    new Array(-8, 8).forEach(my => { ctx.fillStyle="#eab308"; ctx.beginPath(); ctx.arc(11,my,3.0,0,6.283); ctx.fill(); });
new Array(-1, 1).forEach(sd => { const h1 = sd * 10, h2 = sd * 16, h3 = sd * 10.5, h4 = sd * 12, h5 = sd * 8; ctx.fillStyle="#eab308"; ctx.strokeStyle="#451a03"; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(5,h1); ctx.quadraticCurveTo(13,h2,16,h3); ctx.quadraticCurveTo(11,h4,5,h5); ctx.closePath(); ctx.fill(); ctx.stroke(); });
ctx.fillStyle="#e2e8f0"; ctx.strokeStyle="#090d16"; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(8,0,9.5,0,6.283); ctx.fill(); ctx.stroke();
if(bd >= 0.35){ const ext = bd<1.98 ? ((bd-0.35)/1.63)*22 : (bd<2.18 ? 44 : 26); ctx.strokeStyle="#92400e"; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(12,0); ctx.lineTo(16+ext,0); ctx.stroke(); ctx.fillStyle="#facc15"; ctx.strokeStyle="#451a03"; ctx.lineWidth=1.7; ctx.beginPath(); ctx.moveTo(28+ext,0); ctx.lineTo(13+ext,-8.5); ctx.lineTo(17+ext,0); ctx.lineTo(13+ext,8.5); ctx.closePath(); ctx.fill(); ctx.stroke(); }
new Array(-4.2, 4.2).forEach(ey => { ctx.fillStyle="#6b21a8"; ctx.fillRect(11,ey-2.8,4.2,5.6); ctx.fillStyle="#facc15"; ctx.fillRect(12,ey-2.0,3.2,4.0); });
ctx.fillStyle="#090d16"; ctx.strokeStyle="#eab308"; ctx.lineWidth=1.6; ctx.beginPath(); ctx.ellipse(3.5,0,11.5,19.5,0,0,6.283); ctx.fill(); ctx.stroke();
for(let b=-3;b<=3;b++){ const bx = 11.5 - Math.abs(b)*1.3, by = b * 5.4; ctx.fillStyle="#facc15"; ctx.beginPath(); ctx.arc(bx,by,1.9,0,6.283); ctx.fill(); }
ctx.restore();
};
  function drawTrainHillWindow(ctx, wx, wy, ww, wh, t, seed, drapeCol){
    ctx.save(); ctx.beginPath(); ctx.roundRect(wx, wy, ww, wh, 7); ctx.clip();
    const sg = ctx.createLinearGradient(0, wy, 0, wy + wh);
    sg.addColorStop(0, "#0284c7"); sg.addColorStop(0.55, "#bae6fd"); sg.addColorStop(1, "#bbf7d0");
    ctx.fillStyle = sg; ctx.fillRect(wx, wy, ww, wh);
    // Distant Apennine Mountains & Scrolling Tuscan Hills + Cypress Silhouettes
    ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.moveTo(wx, wy + wh);
    ctx.lineTo(wx + ww * 0.3, wy + 18); ctx.lineTo(wx + ww * 0.65, wy + 28); ctx.lineTo(wx + ww, wy + 15); ctx.lineTo(wx + ww, wy + wh); ctx.fill();
    ctx.fillStyle = "#4d7c0f"; ctx.beginPath(); ctx.moveTo(wx, wy + wh);
    for(let hx = 0; hx <= ww + 16; hx += 16){
      const ha = (hx + t * 280 + seed * 50) * 0.04;
      ctx.lineTo(wx + hx, wy + wh - 15 - Math.sin(ha) * 7);
    }
    ctx.lineTo(wx + ww, wy + wh); ctx.closePath(); ctx.fill();
    const treeX = wx + ww - ((t * 320 + seed * 67) % (ww + 30)) + 15;
    ctx.fillStyle = "#14532d"; ctx.beginPath(); ctx.ellipse(treeX, wy + wh - 16, 4, 13, 0, 0, 6.283); ctx.fill();
    // Tied Side Window Curtains & Glass Glare Streaks
    ctx.fillStyle = drapeCol || "#7f1d1d";
    ctx.fillRect(wx, wy, 10, wh); ctx.fillRect(wx + ww - 10, wy, 10, wh);
    ctx.fillStyle = "#facc15"; ctx.fillRect(wx, wy + wh * 0.55, 11, 3); ctx.fillRect(wx + ww - 11, wy + wh * 0.55, 11, 3);
    ctx.strokeStyle = "rgba(255,255,255,0.34)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(wx + 18, wy + wh - 4); ctx.lineTo(wx + 44, wy + 6); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.roundRect(wx, wy, ww, wh, 7); ctx.stroke();
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.4; ctx.stroke();
  }

  function drawPart5TrainStage2(ctx, w, h, t){
    ctx.save();
    const gx = w * 0.5, midY = Math.round(h * 0.50);
    const fTop = midY - 144, fBot = midY + 144, wTop = fTop - 106;
    const c1L = 36, c1R = gx - 96, c2L = gx + 96, c2R = w - 36;
    // 1. Tuscan Sky, Distant Villas, Rolling Meadows, Wildflowers & Cypress Groves
    const sky = ctx.createLinearGradient(0, 0, 0, 110);
    sky.addColorStop(0, "#0369a1"); sky.addColorStop(1, "#7dd3fc");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, 110);
    const mg = ctx.createLinearGradient(0, 96, 0, h);
    mg.addColorStop(0, "#3f6212"); mg.addColorStop(0.3, "#4d7c0f"); mg.addColorStop(0.75, "#365314"); mg.addColorStop(1, "#1a2e05");
    ctx.fillStyle = mg; ctx.fillRect(0, 96, w, h - 96);
    // Speeding Grass Swath Streaks & Passing Tuscan Villas / Cypress Clusters / Wildflowers
    ctx.fillStyle = "rgba(163,230,53,0.12)";
    for(let gs = 0; gs < 10; gs++){
      const sx = w - ((t * 780 + gs * 220) % (w + 300)) + 100;
      const sy = (gs % 2 === 0) ? (82 + (gs * 7) % 30) : (fBot + 82 + (gs * 13) % 75);
      ctx.fillRect(sx - 90, sy, 150, 5);
    }
    for(let v = 0; v < 4; v++){
      const vx = w - ((t * 240 + v * 480) % (w + 320)) + 120;
      ctx.fillStyle = "#e7dcc8"; ctx.fillRect(vx, 74, 34, 22);
      ctx.fillStyle = "#9a3412"; ctx.beginPath(); ctx.moveTo(vx - 4, 74); ctx.lineTo(vx + 17, 63); ctx.lineTo(vx + 38, 74); ctx.fill();
      ctx.fillStyle = "#14532d"; ctx.beginPath(); ctx.ellipse(vx - 12, 78, 6, 19, 0, 0, 6.283); ctx.ellipse(vx + 46, 80, 5, 17, 0, 0, 6.283); ctx.fill();
    }
    for(let b = 0; b < 9; b++){
      const bx = w - ((t * 740 + b * 240) % (w + 260)) + 110, by = (b % 2 === 0) ? (fBot + 86) : (fBot + 128);
      ctx.fillStyle = "#14532d"; ctx.beginPath(); ctx.ellipse(bx, by, 34, 15, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#166534"; ctx.beginPath(); ctx.ellipse(bx - 8, by - 4, 22, 10, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = (b % 3 === 0) ? "#facc15" : "#f43f5e"; ctx.fillRect(bx - 12, by - 4, 4, 4); ctx.fillRect(bx + 6, by - 2, 4, 4);
    }

    // 2. Fitted Speckled Granite Ballast Embankment, Spiked Sleepers & Steel Rails
    const trkTop = fTop - 22, trkBot = fBot + 62, trkH = trkBot - trkTop;
    ctx.fillStyle = "#44403c"; ctx.fillRect(0, trkTop - 16, w, trkH + 32);
    ctx.fillStyle = "#57534e"; ctx.fillRect(0, trkTop - 8, w, trkH + 16);
    ctx.fillStyle = "#334155"; ctx.fillRect(0, trkTop, w, trkH);
    const tieOff = (t * 1080) % 34;
    for(let tx = -34 + tieOff; tx < w + 34; tx += 34){
      const rx = w - tx;
      ctx.fillStyle = "#451a03"; ctx.fillRect(rx, trkTop + 10, 15, trkH - 20);
      ctx.fillStyle = "#78350f"; ctx.fillRect(rx + 3, trkTop + 12, 4, trkH - 24);
      ctx.fillStyle = "#1e293b"; ctx.fillRect(rx - 2, trkTop + 26, 19, 10); ctx.fillRect(rx - 2, trkBot - 36, 19, 10);
      ctx.fillStyle = "rgba(226,232,240,0.22)"; ctx.fillRect(rx + 18, trkTop + 6, 4, 4); ctx.fillRect(rx + 22, trkBot - 12, 4, 4);
    }
    new Array(trkTop + 29, trkBot - 33).forEach(ry => {
      ctx.fillStyle = "#090d16"; ctx.fillRect(0, ry + 3, w, 6);
      ctx.fillStyle = "#94a3b8"; ctx.fillRect(0, ry, w, 5);
      ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, ry + 1, w, 2);
    });
    // Trackside Stone KM Posts & Steel Catenary Gantry Masts
    const pX = w - ((t * 860) % (w + 340)) + 150;
    ctx.fillStyle = "#e7e5e4"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.5;
    ctx.fillRect(pX + 140, trkBot + 14, 18, 22); ctx.strokeRect(pX + 140, trkBot + 14, 18, 22);
    ctx.fillStyle = "#1e293b"; ctx.fillRect(pX, wTop - 48, 12, 64); ctx.fillRect(pX, trkBot - 4, 12, 26);
    ctx.fillStyle = "#475569"; ctx.fillRect(pX - 38, wTop - 44, 50, 7);
    // 3. Detailed Bogie Wheel Trucks (Springs/Spokes/Sparks) & Corrugated AC Coach Roofs
    new Array({l:c1L, r:c1R, idx:0}, {l:c2L, r:c2R, idx:1}).forEach(car => {
      const cw = car.r - car.l;
      ctx.fillStyle = "rgba(0,0,0,0.58)"; ctx.fillRect(car.l + 10, fBot + 6, cw, 30);
      new Array(car.l + 68, car.r - 154).forEach(bx => {
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(bx, fBot + 8, 86, 22, 5); ctx.fill(); ctx.stroke();
        new Array(bx + 18, bx + 68).forEach(wx => {
          ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(wx, fBot + 24, 14, 0, 6.283); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(wx, fBot + 24, 8, 0, 6.283); ctx.fill();
          const spA = t * 28; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(wx - Math.cos(spA)*8, fBot + 24 - Math.sin(spA)*8); ctx.lineTo(wx + Math.cos(spA)*8, fBot + 24 + Math.sin(spA)*8); ctx.stroke();
          ctx.fillStyle = "#fef08a"; ctx.fillRect(wx - 16, fBot + 33, 5, 2);
        });
        ctx.fillStyle = "#eab308"; ctx.fillRect(bx + 36, fBot + 11, 14, 12);
      });
      // Sculpted Corrugated Steel Roof + Rooftop HVAC Units & Gold/Emerald Trim
      const rg = ctx.createLinearGradient(0, wTop - 36, 0, wTop);
      rg.addColorStop(0, "#f1f5f9"); rg.addColorStop(0.5, "#94a3b8"); rg.addColorStop(0.82, "#ca8a04"); rg.addColorStop(1, "#15803d");
      ctx.fillStyle = rg; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.roundRect(car.l, wTop - 36, cw, 38, new Array(14, 14, 0, 0)); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(15,23,42,0.25)"; ctx.lineWidth = 1.4;
      for(let ry = wTop - 30; ry < wTop - 8; ry += 6){ ctx.beginPath(); ctx.moveTo(car.l + 10, ry); ctx.lineTo(car.r - 10, ry); ctx.stroke(); }
      new Array(car.l + cw * 0.28, car.l + cw * 0.72).forEach(ax => {
        ctx.fillStyle = "#64748b"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(ax - 28, wTop - 40, 56, 12, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.arc(ax - 12, wTop - 34, 4, 0, 6.283); ctx.arc(ax + 12, wTop - 34, 4, 0, 6.283); ctx.fill();
      });
    });
    // Outer Left & Right Coupled Neighboring Cars + Gangway Bridges (No Coordinates Moved!)
    const egT = midY - 68, egB = midY + 68, egH = egB - egT;
    new Array({gL:10, gR:c1L, cX:-34, cW:44}, {gL:c2R, gR:w - 10, cX:w - 10, cW:44}).forEach(ed => {
      const ew = ed.gR - ed.gL;
      ctx.fillStyle = "#0f172a"; ctx.fillRect(ed.gL, egT - 14, ew, 12); ctx.fillRect(ed.gL, egB + 2, ew, 12);
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(ed.gL, egT - 7); ctx.quadraticCurveTo(ed.gL + ew*0.5, egT - 18, ed.gR, egT - 7); ctx.stroke();
      ctx.strokeStyle = "#eab308"; ctx.beginPath(); ctx.moveTo(ed.gL, egB + 8); ctx.quadraticCurveTo(ed.gL + ew*0.5, egB + 19, ed.gR, egB + 8); ctx.stroke();
      ctx.fillStyle = "#475569"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
      ctx.fillRect(ed.gL, egT, ew, egH); ctx.strokeRect(ed.gL, egT, ew, egH);
      ctx.fillStyle = "#18181b"; ctx.fillRect(ed.gL, egT - 3, 6, egH + 6); ctx.fillRect(ed.gR - 6, egT - 3, 6, egH + 6);
      ctx.fillStyle = "#eab308"; ctx.fillRect(ed.gL + 4, egT, ew - 8, 4); ctx.fillRect(ed.gL + 4, egB - 4, ew - 8, 4);
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(ed.gL, egT + 4); ctx.lineTo(ed.gR, egT + 4); ctx.moveTo(ed.gL, egB - 4); ctx.lineTo(ed.gR, egB - 4); ctx.stroke();
      // Peeking Neighbor Train Car Edge (Roof, Bulkhead & Lower Trim)
      ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fillRect(ed.cX, fBot + 6, ed.cW, 28);
      const erg = ctx.createLinearGradient(0, wTop - 36, 0, wTop);
      erg.addColorStop(0, "#f1f5f9"); erg.addColorStop(0.5, "#94a3b8"); erg.addColorStop(0.82, "#ca8a04"); erg.addColorStop(1, "#15803d");
      ctx.fillStyle = erg; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(ed.cX, wTop - 36, ed.cW, 38, new Array(10, 10, 0, 0)); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#15803d"; ctx.fillRect(ed.cX, wTop, ed.cW, fBot - wTop + 12); ctx.strokeRect(ed.cX, wTop, ed.cW, fBot - wTop + 12);
      ctx.fillStyle = "#eab308"; ctx.fillRect(ed.cX, fBot + 3, ed.cW, 3);
    });

    // 4. Car 1 (Left) — Luxury Compartment Coach (Brass Luggage Racks, Rug & Tufted Emerald Bays)
    const c1W = c1R - c1L;
    ctx.fillStyle = "#dfd2bc"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 2;
    ctx.fillRect(c1L, wTop, c1W, fTop - wTop); ctx.strokeRect(c1L, wTop, c1W, fTop - wTop);
    ctx.fillStyle = "#4c1d24"; ctx.fillRect(c1L, wTop, c1W, 20);
    ctx.fillStyle = "#78350f"; ctx.fillRect(c1L, fTop - 22, c1W, 22);
    ctx.fillStyle = "#d97706"; ctx.fillRect(c1L, fTop - 24, c1W, 3);
    const step1 = Math.max(150, Math.floor((c1W - 56) / 4));
    for(let i = 0; i < 4; i++){
      const dx = c1L + 32 + i * step1;
      ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.roundRect(dx + 22, wTop + 5, 56, 9, 4); ctx.fill();
      drawTrainHillWindow(ctx, dx + 10, wTop + 32, 84, 48, t, i, "#14532d");
      // Brass Overhead Luggage Rack Above Window
      ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2.2;
      ctx.strokeRect(dx + 8, wTop + 23, 88, 6);
      // Brass Wall Sconce Between Windows
      if(i < 3){
        const sx = dx + step1 - 12;
        ctx.fillStyle = "#78350f"; ctx.fillRect(sx - 6, wTop + 42, 12, 22);
        ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(sx, wTop + 47, 5.5, 0, 6.283); ctx.fill();
      }
    }
    // Car 1 Floor + Ornate Center Aisle Runner Carpet + Wood-Trimmed Emerald Velvet Bays
    const fg1 = ctx.createLinearGradient(0, fTop, 0, fBot);
    fg1.addColorStop(0, "#17323a"); fg1.addColorStop(0.5, "#234a54"); fg1.addColorStop(1, "#142c33");
    ctx.fillStyle = fg1; ctx.fillRect(c1L, fTop, c1W, fBot - fTop);
    ctx.strokeStyle = "rgba(15,23,42,0.38)"; ctx.lineWidth = 1.5;
    for(let px = c1L + 48; px < c1R; px += 48){ ctx.beginPath(); ctx.moveTo(px, fTop); ctx.lineTo(px, fBot); ctx.stroke(); }
    // Luxury Burgundy & Gold Center Aisle Runner Rug!
    ctx.fillStyle = "#581c2c"; ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2;
    ctx.fillRect(c1L + 16, midY - 34, c1W - 28, 68); ctx.strokeRect(c1L + 16, midY - 34, c1W - 28, 68);
    for(let rx = c1L + 42; rx < c1R - 30; rx += 46){
      ctx.fillStyle = "rgba(250,204,21,0.28)";
      ctx.beginPath(); ctx.moveTo(rx, midY - 14); ctx.lineTo(rx + 14, midY); ctx.lineTo(rx, midY + 14); ctx.lineTo(rx - 14, midY); ctx.closePath(); ctx.fill();
    }
    for(let i = 0; i < 4; i++){
      const bx = c1L + 28 + i * step1;
      new Array({y:fTop + 4, top:true}, {y:fBot - 56, top:false}).forEach(row => {
        const by = row.y;
        ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.fillRect(bx - 4, by + 4, 118, 52);
        ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.8;
        ctx.fillRect(bx - 6, by, 8, 52); ctx.strokeRect(bx - 6, by, 8, 52);
        ctx.fillRect(bx + 108, by, 8, 52); ctx.strokeRect(bx + 108, by, 8, 52);
        new Array(bx + 4, bx + 62).forEach(cx => {
          ctx.fillStyle = "#15803d"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.roundRect(cx, by + 3, 42, 46, 6); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.roundRect(cx + 5, by + 7, 32, 16, 4); ctx.fill();
          ctx.fillStyle = "#166534"; ctx.fillRect(cx + 5, by + 26, 32, 18);
          ctx.fillStyle = "#052e16"; ctx.beginPath(); ctx.arc(cx + 14, by + 15, 2, 0, 6.283); ctx.arc(cx + 28, by + 15, 2, 0, 6.283); ctx.fill();
        });
        ctx.fillStyle = "#451a03"; ctx.fillRect(bx + 48, by + 8, 12, 36);
        ctx.fillStyle = "#fef3c7"; ctx.fillRect(bx + 50, by + 16, 8, 12);
      });
    }
    // 5. Center Open-Air Coupling Bridge (Pleated Bellows, Coiled Air Hoses & Diamond-Plate)
    const gTop = midY - 68, gBot = midY + 68, gH = gBot - gTop, gW = c2L - c1R;
    ctx.fillStyle = "rgba(0,0,0,0.52)"; ctx.fillRect(c1R - 2, gTop + 10, gW + 4, gH);
    // Heavy Hydraulic Coupler Drawbar & Coiled Red/Yellow Air-Brake Hoses
    ctx.fillStyle = "#0f172a"; ctx.fillRect(c1R, gTop - 16, gW, 14); ctx.fillRect(c1R, gBot + 2, gW, 14);
    ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(c1R + 10, gTop - 8); ctx.quadraticCurveTo(gx, gTop - 22, c2L - 10, gTop - 8); ctx.stroke();
    ctx.strokeStyle = "#eab308"; ctx.beginPath(); ctx.moveTo(c1R + 10, gBot + 9); ctx.quadraticCurveTo(gx, gBot + 23, c2L - 10, gBot + 9); ctx.stroke();
    const dg = ctx.createLinearGradient(0, gTop, 0, gBot);
    dg.addColorStop(0, "#475569"); dg.addColorStop(0.5, "#64748b"); dg.addColorStop(1, "#334155");
    ctx.fillStyle = dg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.6;
    ctx.fillRect(c1R, gTop, gW, gH); ctx.strokeRect(c1R, gTop, gW, gH);
    // Diamond-Plate Rivet Grid & Accordion Rubber Gangway Folds
    ctx.fillStyle = "rgba(226,232,240,0.28)";
    for(let rx = c1R + 28; rx < c2L - 24; rx += 16){
      for(let ry = gTop + 14; ry < gBot - 10; ry += 16) ctx.fillRect(rx, ry, 3, 3);
    }
    new Array(c1R, c2L - 20).forEach(bx => {
      for(let f = 0; f < 4; f++){
        ctx.fillStyle = (f % 2 === 0) ? "#18181b" : "#27272a";
        ctx.fillRect(bx + f * 5, gTop - 4, 5, gH + 8);
      }
    });
    ctx.fillStyle = "#eab308"; ctx.fillRect(c1R + 20, gTop, gW - 40, 5); ctx.fillRect(c1R + 20, gBot - 5, gW - 40, 5);
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(c1R + 20, gTop + 4); ctx.quadraticCurveTo(gx, gTop + 15, c2L - 20, gTop + 4);
    ctx.moveTo(c1R + 20, gBot - 4); ctx.quadraticCurveTo(gx, gBot - 15, c2L - 20, gBot - 4); ctx.stroke();

    // 6. Car 2 (Right) — Panoramic Lounge Booths (Set Tables) & Stocked Club Bar
    const c2W = c2R - c2L, barW = 196, barX = c2R - barW;
    ctx.fillStyle = "#e7dac6"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 2;
    ctx.fillRect(c2L, wTop, c2W, fTop - wTop); ctx.strokeRect(c2L, wTop, c2W, fTop - wTop);
    ctx.fillStyle = "#57534e"; ctx.fillRect(c2L, wTop, c2W, 22);
    ctx.fillStyle = "#5c2d16"; ctx.fillRect(c2L, fTop - 20, c2W, 20);
    // Stocked Walnut Club Bar Back-Wall (Liquor Bottle Shelves, Neon Sign & Map of Italy!)
    ctx.fillStyle = "#3b1706"; ctx.fillRect(barX, wTop, barW, fTop - wTop); ctx.strokeRect(barX, wTop, barW, fTop - wTop);
    ctx.fillStyle = "#14532d"; ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2;
    ctx.fillRect(barX + 14, wTop + 14, 52, 34); ctx.strokeRect(barX + 14, wTop + 14, 52, 34);
    ctx.fillStyle = "#dcfce7"; ctx.font = "700 8px monospace"; ctx.fillText("CLUB", barX + 25, wTop + 29); ctx.fillText("BAR", barX + 28, wTop + 41);
    ctx.fillStyle = "#fef3c7"; ctx.strokeStyle = "#92400e"; ctx.fillRect(barX + 124, wTop + 14, 54, 42); ctx.strokeRect(barX + 124, wTop + 14, 54, 42);
    ctx.strokeStyle = "#15803d"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(barX + 140, wTop + 22); ctx.lineTo(barX + 156, wTop + 42); ctx.lineTo(barX + 162, wTop + 49); ctx.stroke();
    // Glowing Bottle Shelves Behind Bar
    new Array(wTop + 62, wTop + 80).forEach(sy => {
      ctx.fillStyle = "#78350f"; ctx.fillRect(barX + 14, sy + 11, 164, 4);
      for(let b = 0; b < 9; b++){
        ctx.fillStyle = (b % 3 === 0) ? "#22c55e" : (b % 3 === 1 ? "#f59e0b" : "#ef4444");
        ctx.fillRect(barX + 20 + b * 17, sy, 7, 11);
      }
    });
    const step2 = Math.max(148, Math.floor((barX - c2L - 36) / 3));
    for(let i = 0; i < 3; i++){
      const wx = c2L + 28 + i * step2;
      ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.ellipse(wx + 54, wTop + 11, 28, 5.5, 0, 0, 6.283); ctx.fill();
      drawTrainHillWindow(ctx, wx, wTop + 28, 108, 52, t, i + 5, "#831843");
      const sx = wx + 124;
      ctx.fillStyle = "#78350f"; ctx.fillRect(sx - 6, wTop + 40, 12, 24);
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(sx, wTop + 45, 6, 0, 6.283); ctx.fill();
    }
    // Car 2 Floor + Sunbeams + Chrome-Trimmed Magenta Booths With Set Tables + Barstools!
    const fg2 = ctx.createLinearGradient(0, fTop, 0, fBot);
    fg2.addColorStop(0, "#152c34"); fg2.addColorStop(0.5, "#21424d"); fg2.addColorStop(1, "#13262e");
    ctx.fillStyle = fg2; ctx.fillRect(c2L, fTop, c2W, fBot - fTop);
    for(let i = 0; i < 3; i++){
      const wx = c2L + 28 + i * step2;
      ctx.fillStyle = "rgba(254,249,195,0.09)";
      ctx.beginPath(); ctx.moveTo(wx, fTop); ctx.lineTo(wx + 108, fTop); ctx.lineTo(wx + 140, fTop + 130); ctx.lineTo(wx + 32, fTop + 130); ctx.closePath(); ctx.fill();
      new Array(fTop + 4, fBot - 58).forEach(by => {
        ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.fillRect(wx - 4, by + 4, 118, 54);
        ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6;
        ctx.fillRect(wx - 6, by, 7, 54); ctx.strokeRect(wx - 6, by, 7, 54);
        ctx.fillRect(wx + 107, by, 7, 54); ctx.strokeRect(wx + 107, by, 7, 54);
        new Array(wx + 3, wx + 73).forEach(bx => {
          ctx.fillStyle = "#9d174d"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.roundRect(bx, by + 2, 32, 48, 5); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#be185d"; ctx.fillRect(bx + 6, by + 6, 8, 40); ctx.fillRect(bx + 18, by + 6, 8, 40);
        });
        ctx.fillStyle = "#292524"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(wx + 37, by + 6, 34, 40, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#f8fafc"; ctx.fillRect(wx + 42, by + 8, 24, 36);
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(wx + 50, by + 19, 3.5, 0, 6.283); ctx.fill();
        ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(wx + 58, by + 32, 3, 0, 6.283); ctx.fill();
      });
    }
    // Curved Mahogany Club Bar Counter + Padded Crimson Barstools!
    ctx.fillStyle = "#3b1706"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.roundRect(barX + 10, fTop + 8, 166, 46, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#92400e"; ctx.beginPath(); ctx.roundRect(barX + 15, fTop + 12, 156, 28, 6); ctx.fill();
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(barX + 28, fTop + 16, 22, 14);
    for(let s = 0; s < 4; s++){
      const sx = barX + 32 + s * 36;
      ctx.fillStyle = "#be185d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(sx, fTop + 66, 9.5, 0, 6.283); ctx.fill(); ctx.stroke();
    }

    // 7. FS Green/Gold Bulkhead End-Walls & Steel Louvered Vestibule Doors
    new Array(c1L, c1R - 16, c2L, c2R - 16).forEach((wx, idx) => {
      const isLink = (idx === 1 || idx === 2);
      ctx.fillStyle = "#15803d"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.2;
      if(!isLink){ ctx.fillRect(wx, wTop, 16, gTop - wTop); ctx.strokeRect(wx, wTop, 16, gTop - wTop); ctx.fillRect(wx, gBot, 16, fBot - gBot); ctx.strokeRect(wx, gBot, 16, fBot - gBot); ctx.fillStyle = "#94a3b8"; ctx.fillRect(wx, gTop, 16, gH); ctx.strokeRect(wx, gTop, 16, gH); ctx.fillStyle = "#38bdf8"; ctx.fillRect(wx + 3, midY - 22, 10, 18); ctx.fillStyle = "#ef4444"; ctx.fillRect(wx + 5, midY + 8, 6, 6); } else {
        ctx.fillRect(wx, wTop, 16, gTop - wTop); ctx.strokeRect(wx, wTop, 16, gTop - wTop);
        ctx.fillRect(wx, gBot, 16, fBot - gBot); ctx.strokeRect(wx, gBot, 16, fBot - gBot);
        ctx.fillStyle = "#cbd5e1"; ctx.fillRect(wx - 2, gTop - 22, 20, 22); ctx.strokeRect(wx - 2, gTop - 22, 20, 22);
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(wx + 3, gTop - 17, 10, 8);
        ctx.fillStyle = "#334155"; ctx.fillRect(wx + 3, gTop - 6, 10, 4);
      }
    });
    ctx.fillStyle = "#15803d"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.4;
    ctx.fillRect(c1L, fBot, c1W, 12); ctx.strokeRect(c1L, fBot, c1W, 12);
    ctx.fillRect(c2L, fBot, c2W, 12); ctx.strokeRect(c2L, fBot, c2W, 12);
    ctx.fillStyle = "#eab308"; ctx.fillRect(c1L + 2, fBot + 3, c1W - 4, 3); ctx.fillRect(c2L + 2, fBot + 3, c2W - 4, 3);
    ctx.restore();
  }

  const _p5IceCubes = new Array();
  window.spawnP5IceCubes = function(x, y, cnt){
    for(let i = 0; i < (cnt || 3); i++){
      const a = i * 2.094 + Math.random();
      _p5IceCubes.push({ x:x + Math.cos(a)*26, y:y + Math.sin(a)*18, life:14.0 });
    }
  };
  const _origInitP5Props = window.initPart5StageProps;
  window.initPart5StageProps = function(stage){
    if(stage !== 2){ if(_origInitP5Props) _origInitP5Props(stage); return; }
    if(typeof state === "undefined" || !state || typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, midY = Math.round(h * 0.50), gx = w * 0.5;
    state.props = new Array(); state.propDebris = new Array(); _p5IceCubes.length = 0;
    const addP = o => state.props.push(Object.assign({ vx:0, vy:0, rot:0, hitFlash:0, isFixed:false }, o));
    // Car 1: Coco Jumbo Terrarium Table, Kinetic Porter Baggage Cart, Water Cooler & Trunks
    addP({ kind:"p5_turtle_tank", x:115, y:midY - 58, r:26, hp:130, maxHp:130, mass:2.2, col:"#16a34a", mat:"metal" });
    addP({ kind:"p5_porter_cart", x:240, y:midY + 18, r:34, hp:190, maxHp:190, mass:4.6, col:"#d97706", mat:"metal", rot:0, isKineticVeh:true, kineticHits:0 });
    addP({ kind:"p5_water_cooler", x:gx - 135, y:midY - 68, r:22, hp:75, maxHp:75, mass:1.5, col:"#38bdf8", mat:"metal" });
    addP({ kind:"p5_luggage", x:gx - 205, y:midY + 62, r:25, hp:80, maxHp:80, mass:1.5, col:"#78350f", mat:"wood", rot:-0.08 });
    // Car 2: Club Bar Ice Trolley, Espresso & Pastry Cart, Water Cooler & Bar Luggage
    addP({ kind:"p5_water_cooler", x:gx + 138, y:midY + 68, r:22, hp:75, maxHp:75, mass:1.5, col:"#38bdf8", mat:"metal" });
    addP({ kind:"p5_espresso_cart", x:gx + 310, y:midY - 46, r:27, hp:85, maxHp:85, mass:1.7, col:"#92400e", mat:"wood" });
    addP({ kind:"p5_ice_cart", x:w - 195, y:midY + 36, r:30, hp:100, maxHp:100, mass:1.9, col:"#38bdf8", mat:"metal" });
    addP({ kind:"p5_luggage", x:w - 108, y:midY + 64, r:24, hp:80, maxHp:80, mass:1.5, col:"#92400e", mat:"wood", rot:0.12 });
  };
  const _origDrawP5Prop = window.drawPart5Prop;
  window.drawPart5Prop = function(ctx, pr){
    if(pr && pr.kind === "p5_turtle_tank"){
      ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.85)";
      ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.beginPath(); ctx.roundRect(-26, -16, 54, 36, 7); ctx.fill();
      ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-25, -17, 50, 34, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(186,230,253,0.42)"; ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.8;
      ctx.fillRect(-20, -12, 40, 24); ctx.strokeRect(-20, -12, 40, 24);
      // Coco Jumbo the Turtle + Glowing Ruby Stand Key!
      ctx.fillStyle = "#166534"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(7, 0, 4.2, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#14532d"; ctx.beginPath(); ctx.ellipse(-2, 0, 9.5, 7.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.arc(-2, 0, 4.2, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(-2, 0, 2.4, 0, 6.283); ctx.fill();
      ctx.restore(); return true;
    }
    if(pr && pr.kind === "p5_porter_cart"){
      ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.85)";
      ctx.fillStyle = "rgba(0,0,0,0.42)"; ctx.beginPath(); ctx.roundRect(-42, -20, 86, 44, 8); ctx.fill();
      ctx.fillStyle = "#0f172a"; ctx.fillRect(-32,-23,14,4); ctx.fillRect(18,-23,14,4); ctx.fillRect(-32,19,14,4); ctx.fillRect(18,19,14,4);
      ctx.fillStyle = "#451a03"; ctx.strokeStyle = pr.kineticHits > 0 ? "#facc15" : "#d97706"; ctx.lineWidth = pr.kineticHits > 0 ? 3 : 2.2;
      ctx.beginPath(); ctx.roundRect(-40, -20, 80, 40, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#991b1b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-30, -14, 32, 26, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1e3a8a"; ctx.beginPath(); ctx.roundRect(4, -13, 24, 24, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#eab308"; ctx.fillRect(-20, -14, 4, 26); ctx.fillRect(14, -13, 3.5, 24);
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(-40, -16); ctx.lineTo(-40, 16); ctx.moveTo(40, -16); ctx.lineTo(40, 16); ctx.stroke();
      ctx.restore(); return true;
    }
    if(pr && pr.kind === "p5_water_cooler"){
      ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.85)";
      ctx.fillStyle = "rgba(0,0,0,0.34)"; ctx.beginPath(); ctx.arc(2, 4, 20, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-16, -16, 32, 32, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(0, 0, 11.5, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#bae6fd"; ctx.beginPath(); ctx.arc(-3, -3, 4.5, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#ef4444"; ctx.fillRect(12, -6, 4, 4); ctx.fillStyle = "#2563eb"; ctx.fillRect(12, 2, 4, 4);
      ctx.restore(); return true;
    }
    if(pr && pr.kind === "p5_espresso_cart"){
      ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.85)";
      ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.beginPath(); ctx.roundRect(-30, -16, 62, 36, 7); ctx.fill();
      ctx.fillStyle = "#5c2d16"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-28, -17, 56, 34, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef3c7"; ctx.fillRect(-23, -12, 46, 24);
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(-9, 0, 9.5, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.arc(11, -5, 4.5, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(12, 6, 4, 0, 6.283); ctx.fill();
      ctx.restore(); return true;
    }
    if(pr && pr.kind === "p5_ice_cart"){
      ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.85)";
      ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.beginPath(); ctx.roundRect(-34, -18, 70, 40, 8); ctx.fill();
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(-32, -19, 64, 38, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0284c7"; ctx.fillRect(-26, -14, 34, 28); ctx.strokeRect(-26, -14, 34, 28);
      ctx.fillStyle = "#e0f2fe"; ctx.fillRect(-22, -10, 10, 9); ctx.fillRect(-9, -9, 10, 9); ctx.fillRect(-16, 2, 11, 8);
      ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.arc(18, -7, 6, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#15803d"; ctx.beginPath(); ctx.arc(18, 7, 6, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-36, -12); ctx.lineTo(-36, 12); ctx.stroke();
      ctx.restore(); return true;
    }
    if(pr && pr.kind === "p5_luggage"){
      ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.85)";
      ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.roundRect(-27, -15, 56, 34, 6); ctx.fill();
      ctx.fillStyle = pr.col || "#92400e"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(-26, -16, 52, 32, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#eab308"; ctx.fillRect(-15, -16, 5, 32); ctx.fillRect(10, -16, 5, 32);
      ctx.fillStyle = "#fef3c7"; ctx.fillRect(-5, -6, 10, 12);
      ctx.restore(); return true;
    }
    return _origDrawP5Prop ? _origDrawP5Prop(ctx, pr) : false;
  };
  window.applyPart5StageCollision = function(ent, stage){
    if(!ent || typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, pd = (ent.r || 16) + 2;
    if(stage === 2){
      const midY = Math.round(h * 0.50), fTop = midY - 94, fBot = midY + 94, gx = w * 0.5;
      if(ent.x - pd < 54) ent.x = 54 + pd;
      if(ent.x + pd > w - 54) ent.x = w - 54 - pd;
      if(Math.abs(ent.x - gx) < 102){
        if(Math.abs(ent.y - midY) > 64 - pd * 0.45){
          if(Math.abs(ent.x - gx) < 86){
            ent.y = ent.y < midY ? (midY - 64 + pd * 0.45) : (midY + 64 - pd * 0.45);
          } else {
            ent.x = ent.x < gx ? (gx - 102) : (gx + 102);
            if(typeof state === "undefined" || !state || ent !== state.player) ent.y += (midY > ent.y ? 1 : -1) * 2.6;
          }
        }
      } else {
        if(ent.y - pd < fTop) ent.y = fTop + pd;
        if(ent.y + pd > fBot) ent.y = fBot - pd;
      }
    }
  };
  const _prevStepP5All = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_prevStepP5All) _prevStepP5All(dt);
    if(typeof state === "undefined" || !state) return;
    (state.props || new Array()).forEach(pr => {
      if(pr && (pr.kind === "p5_ice_cart" || pr.kind === "p5_water_cooler" || pr.kind === "p5_turtle_tank") && pr.hp < (pr._lastIceHp || pr.maxHp)){
        pr._lastIceHp = pr.hp; window.spawnP5IceCubes(pr.x, pr.y, pr.hp <= 15 ? 3 : 1);
      }
    });
    const p = state.player;
    if(p && (p._p5Chill || 0) > 0) p._p5Chill = Math.max(0, p._p5Chill - dt);
    if(p && typeof canvas !== "undefined" && Math.abs(p.x - canvas.width * 0.5) < 92) p._p5Chill = Math.max(p._p5Chill || 0, 0.8);
    for(let i = _p5IceCubes.length - 1; i >= 0; i--){
      const ic = _p5IceCubes[i]; ic.life -= dt;
      if(p && Math.hypot(p.x - ic.x, p.y - ic.y) <= 28){
        p._p5Chill = 5.5;
        if(p.stamina != null) p.stamina = Math.min(p.maxStamina || 100, p.stamina + 24);
        _p5IceCubes.splice(i, 1); continue;
      }
      if(ic.life <= 0) _p5IceCubes.splice(i, 1);
    }
  };
  const _stage1Bg = window.drawPart5Background;
  window.drawPart5Background = function(ctx, w, h, stage, t){
    if(stage === 2){
      drawPart5TrainStage2(ctx, w, h, t);
      _p5IceCubes.forEach(ic => {
        ctx.save(); ctx.fillStyle = "#bae6fd"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(ic.x - 8, ic.y - 8, 16, 16, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ffffff"; ctx.fillRect(ic.x - 5, ic.y - 5, 5, 5); ctx.restore();
      });
      return;
    }
    if(_stage1Bg) _stage1Bg(ctx, w, h, stage, t);
  };

  Object.assign(window.PART5_ENEMY_META, {
    p5_train_guard:    { name:"FS Express Baton Guard",          hp:136, dmg:25, speed:188, r:17, col:"#065f46" },
    p5_aged_husk:      { name:"Grateful Dead Aged Passenger",    hp:112, dmg:23, speed:212, r:17, col:"#64748b" },
    p5_aisle_silencer: { name:"Passione Corridor Silencer",      hp:108, dmg:27, speed:154, r:17, col:"#a89984" },
    p5_railway_brute:  { name:"Passione Heavy Railway Enforcer", hp:245, dmg:38, speed:130, r:22, col:"#881337" }
  });
  if(window.PART4_ENEMY_META) Object.assign(window.PART4_ENEMY_META, window.PART5_ENEMY_META);

  const _s1PickP5 = window.pickPart5StageFaction;
  window.pickPart5StageFaction = function(st, arch){
    if(st === 2){
      if(arch === "sniper") return "p5_aisle_silencer";
      if(arch === "heavy" || arch === "brute") return "p5_railway_brute";
      if(arch === "rusher") return "p5_aged_husk";
      return Math.random() < 0.60 ? "p5_train_guard" : "p5_aged_husk";
    }
    return _s1PickP5 ? _s1PickP5(st, arch) : "p5_switchblade";
  };

  const _s1StepE = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_s1StepE) _s1StepE(dt);
    if(typeof state === "undefined" || !state || !state.player || !state.enemies) return;
    const p = state.player;
    state.enemies.forEach(en => {
      if(en && en.hp > 0 && en.faction === "p5_aged_husk" && (en._p5Strike || 0) > 0.22){
        if((p._p5Chill || 0) <= 0 && Math.hypot(p.x - en.x, p.y - en.y) <= 52 && p.stamina != null){
          p.stamina = Math.max(0, p.stamina - 14 * dt);
        }
      }
    });
  };

  const _s1DrawP5Enemy = window.drawPart5EnemyModel;
  window.drawPart5EnemyModel = function(ctx, en){
    const fac = en && en.faction;
    if(!fac || (fac !== "p5_train_guard" && fac !== "p5_aged_husk" && fac !== "p5_aisle_silencer" && fac !== "p5_railway_brute")){
      return _s1DrawP5Enemy ? _s1DrawP5Enemy(ctx, en) : false;
    }
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    const wp = en._p5Walk != null ? en._p5Walk : (en.animPhase || t * 5);
    const isIdx = (en.x === undefined);
    const wind = !isIdx && ((en.windup || 0) > 0 || (en.attackCd != null && en.attackCd > 0 && en.attackCd < 0.38));
    const strk = isIdx ? 0.62 : ((en._p5Strike || 0) > 0 ? Math.sin((en._p5Strike / 0.30) * 3.1416) : 0);
    ctx.save();
    if(fac === "p5_train_guard"){
      const swP = isIdx ? 0.42 : ((en._p5Strike || 0) > 0 ? (1 - en._p5Strike / 0.30) : 0);
      const bAng = wind ? 1.18 : ((en._p5Strike || 0) > 0 || isIdx ? (1.18 - swP * 2.25) : 0.34);
      const tw = wind ? -0.36 : (swP * 0.48), rch = 18 + strk * 4;
      const ex = Math.cos(bAng + 0.35) * 13, ey = 14 + Math.sin(bAng + 0.35) * 11;
      const hx = 3 + Math.cos(bAng) * rch, hy = 8 + Math.sin(bAng) * rch;
      drawP5Legs(ctx, wp, 1.0, "#022c22", strk * 0.8);
      drawP5Limb(ctx, 0, -18, 10, -18, 16, -12, "#065f46", "#fbbf24", "#f8fafc", 8.2, 7.2);
      drawP5Limb(ctx, 0, 18, ex, ey, hx, hy, "#065f46", "#fbbf24", "#f8fafc", 8.4, 7.4);
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(bAng - 0.12);
      ctx.fillStyle = "#090d16"; ctx.fillRect(-3, -2.4, 9, 4.8);
      ctx.fillStyle = "#eab308"; ctx.fillRect(5, -4.4, 2.5, 8.8);
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(7.5, -2.0, 21, 4.0, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(28.5, 0, 3.0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
      if(strk > 0.15 && !isIdx){
        ctx.strokeStyle = "rgba(186,230,253,0.72)"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(4, 2, 34, -1.05, 1.05); ctx.stroke();
      }
      drawP5Torso(ctx, 1.0, "#065f46", "#022c22", "#fbbf24", "#f8fafc", "#0f172a", tw);
      ctx.fillStyle = "#eab308"; ctx.fillRect(-1.5, -21, 4, 5.5); ctx.fillRect(-1.5, 15.5, 4, 5.5);
      ctx.fillStyle = "#f1c27d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(5.8, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
      window.drawRandomJoJoNpcHair(ctx, en, { headX:5.5, headR:8.8 });
      ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(10.4, 0, 4.8, 7.2, 0, -1.35, 1.35); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#064e3b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(3.6, 0, 7.6, 8.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(4.8, 0, 6.8, -1.05, 1.05); ctx.stroke();
      ctx.fillStyle = "#047857"; ctx.beginPath(); ctx.ellipse(2.8, 0, 5.2, 5.8, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.moveTo(10.2, -3.2); ctx.lineTo(12.2, 0); ctx.lineTo(10.2, 3.2); ctx.closePath(); ctx.fill();
    } else if(fac === "p5_aged_husk"){
      const swP = isIdx ? 0.25 : ((en._p5Strike || 0) > 0 ? (1 - en._p5Strike / 0.30) : 0);
      const p1 = (!isIdx && (en._p5Strike || 0) <= 0) ? 0 : (swP < 0.5 ? Math.sin((swP / 0.5) * 3.1416) : 0);
      const p2 = (!isIdx && (en._p5Strike || 0) <= 0) ? 0 : (swP >= 0.5 ? Math.sin(((swP - 0.5) / 0.5) * 3.1416) : 0);
      const tL = wind ? -3 : (p1 * 14 - p2 * 3), tR = wind ? -3 : (p2 * 14 - p1 * 3);
      drawP5Legs(ctx, wp * 0.85, 0.96, "#334155", strk * 0.7);
      drawP5Limb(ctx, 1, -17, 8 + Math.max(-2, tL * 0.35), -15, 16 + tL, -8 + p1 * 4, "#475569", "#cbd5e1", "#cbd5e1", 7.4, 6.4);
      drawP5Limb(ctx, 1, 17, 8 + Math.max(-2, tR * 0.35), 15, 16 + tR, 8 - p2 * 4, "#475569", "#cbd5e1", "#cbd5e1", 7.4, 6.4);
      drawP5Torso(ctx, 0.96, "#475569", "#334155", "#94a3b8", "#e2e8f0", null, -p1 * 0.22 + p2 * 0.22);
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(6.5, 0, 8.6, 0, 6.283); ctx.fill(); ctx.stroke();
      window.drawRandomJoJoNpcHair(ctx, en, { headX:6.5, headR:8.6, c1:"#cbd5e1", c2:"#f8fafc", forceHair:true });
    }
    if(fac === "p5_aisle_silencer"){
      const kck = (!isIdx && strk > 0.2) ? -4.5 * strk : 0;
      drawP5Legs(ctx, wp, 1.0, "#292524", 0);
      drawP5Limb(ctx, 0, -18, 14 + kck*0.5, -10.5, 22 + kck, -2.4, "#d6c7b0", "#18181b", "#e8b478", 8.0, 7.0);
      drawP5Limb(ctx, 0, 18, 14 + kck*0.5, 10.5, 22 + kck, 2.4, "#d6c7b0", "#18181b", "#e8b478", 8.0, 7.0);
      // Matte-Black Tactical Pistol + Extended Cylindrical Silencer
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(19 + kck, -2.8, 13, 5.6, 1.4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.roundRect(31 + kck, -2.0, 13, 4.0, 1.5); ctx.fill(); ctx.stroke();
      if(kck < -1.2){
        ctx.fillStyle = "rgba(226,232,240,0.65)"; ctx.beginPath(); ctx.arc(47 + kck, 0, 5.5, 0, 6.283); ctx.fill();
      }
      drawP5Torso(ctx, 1.0, "#d6c7b0", "#a89984", "#f5f5f4", "#18181b", null, 0.05);
      ctx.fillStyle = "#e8b478"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(5.5, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
      window.drawRandomJoJoNpcHair(ctx, en, { headX:5.5, headR:8.8 });
      ctx.fillStyle = "#090d16"; ctx.fillRect(10.5, -5.8, 3.0, 11.6);
    }
    if(fac === "p5_railway_brute"){
      const swP = isIdx ? 0.42 : ((en._p5Strike || 0) > 0 ? (1 - en._p5Strike / 0.30) : 0);
      const wAng = wind ? 1.28 : ((en._p5Strike || 0) > 0 || isIdx ? (1.28 - swP * 2.45) : 0.40);
      const tw = wind ? -0.42 : (swP * 0.55), rch = 21 + strk * 5;
      const ex = 2 + Math.cos(wAng + 0.35) * 15, ey = 16 + Math.sin(wAng + 0.35) * 13;
      const hx = 4 + Math.cos(wAng) * rch, hy = 9 + Math.sin(wAng) * rch;
      drawP5Legs(ctx, wp, 1.18, "#27272a", strk * 0.6);
      drawP5Limb(ctx, 0, -21.5, 11, -20, 18, -13, "#f8fafc", "#451a03", "#451a03", 10.0, 8.8);
      drawP5Limb(ctx, 0, 21.5, ex, ey, hx, hy, "#f8fafc", "#451a03", "#451a03", 10.4, 9.2);
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(wAng - 0.08);
      ctx.fillStyle = "#475569"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.roundRect(-6, -2.6, 28, 5.2, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.arc(23, 0, 7.2, 0.55, 5.73); ctx.fill(); ctx.stroke();
      ctx.restore();
      if(strk > 0.16 && !isIdx){
        ctx.strokeStyle = "rgba(251,191,36,0.72)"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(4, 2, 42, -1.15, 1.15); ctx.stroke();
      }
      drawP5Torso(ctx, 1.18, "#881337", "#4c0519", "#fda4af", "#f8fafc", "#451a03", tw);
      ctx.fillStyle = "#e2a76f"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.arc(6, 0, 10.2, 0, 6.283); ctx.fill(); ctx.stroke();
      window.drawRandomJoJoNpcHair(ctx, en, { headX:6, headR:10.2 });
    }
    ctx.restore(); return true;
  };
  const _hairBag = new Array(), _colBag = new Array();
  const _hairCols = new Array(
    { c0:"#09090b", c1:"#1c1917", c2:"#52525b" }, { c0:"#270e02", c1:"#5c2408", c2:"#b45309" },
    { c0:"#713f12", c1:"#ca8a04", c2:"#fef08a" }, { c0:"#431407", c1:"#9a3412", c2:"#fb923c" },
    { c0:"#0f172a", c1:"#312e81", c2:"#818cf8" }, { c0:"#2c0412", c1:"#881337", c2:"#fb7185" },
    { c0:"#1e293b", c1:"#64748b", c2:"#e2e8f0" }, { c0:"#052e16", c1:"#166534", c2:"#4ade80" }
  );
  function nextFromBag(bag, count){
    if(bag.length === 0){
      for(let i = 0; i < count; i++) bag.push(i);
      for(let i = count - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1)), tmp = bag[i]; bag[i] = bag[j]; bag[j] = tmp;
      }
    }
    return bag.pop();
  }
  window.drawRandomJoJoNpcHair = function(ctx, en, opts){
    const o = opts || {};
    if(en && en._jojoHairId === undefined){
      en._jojoHairId = nextFromBag(_hairBag, 10);
      en._jojoHairPal = nextFromBag(_colBag, _hairCols.length);
    }
    const hs = en ? (en._jojoHairId % 10) : 0;
    const pal = _hairCols[en ? (en._jojoHairPal % _hairCols.length) : 0];
    const c0 = o.forceHair ? "#475569" : pal.c0;
    const c1 = o.forceHair ? o.c1 : pal.c1;
    const c2 = o.forceHair ? (o.c2 || "#ffffff") : pal.c2;
    const hx = o.headX != null ? o.headX : 5.5, hr = o.headR != null ? o.headR : 9.0;
    ctx.save(); ctx.translate(hx, 0); ctx.scale(hr / 9.0, hr / 9.0);
    // Layer 1: Dark Nape Feathering & Sculpted Temple Sideburns
    ctx.fillStyle = c0; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(-2.2, 0, 9.6, 0.58, 5.70); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      const sy = sd * 7.8;
      ctx.fillStyle = c0; ctx.beginPath(); ctx.moveTo(1, sy); ctx.lineTo(5.8, sy * 0.92); ctx.lineTo(2.5, sy * 0.72); ctx.closePath(); ctx.fill();
    });
    // Layer 2: Mid-Tone Crown Volume
    ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(-1.4, 0, 8.9, 0.68, 5.60); ctx.fill(); ctx.stroke();
    if(hs === 0){
      // 0: Layered Josuke Textured Pompadour + Side Wings & Grid Tip
      new Array(-1, 1).forEach(sd => {
        const wy = sd * 9.8;
        ctx.fillStyle = c0; ctx.beginPath(); ctx.moveTo(2, sd * 6); ctx.quadraticCurveTo(-5, wy, -10, sd * 5); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(-4, -6.4); ctx.quadraticCurveTo(11.5, -6.8, 14, 0);
      ctx.quadraticCurveTo(11.5, 6.8, -4, 6.4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = c2; ctx.beginPath(); ctx.ellipse(4.5, -1.2, 6.2, 2.8, -0.08, 0, 6.283); ctx.fill();
      ctx.strokeStyle = c0; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(9, -4.5); ctx.lineTo(12, 3.5); ctx.moveTo(12, -3.5); ctx.lineTo(9, 4.5); ctx.stroke();
    } else if(hs === 1){
      // 1: Giorno 3-Swirl Donut Curls + Woven Back Braid
      for(let b = 0; b < 3; b++){
        const bx = -10.5 - b * 3.4;
        ctx.fillStyle = (b % 2 === 0) ? c1 : c2; ctx.beginPath(); ctx.arc(bx, 0, 2.5 - b * 0.3, 0, 6.283); ctx.fill(); ctx.stroke();
      }
      new Array(-3.9, 0, 3.9).forEach(cy => {
        ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(7.0, cy, 2.9, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = c2; ctx.beginPath(); ctx.arc(7.4, cy - 0.5, 1.5, 0, 6.283); ctx.fill();
        ctx.fillStyle = c0; ctx.beginPath(); ctx.arc(6.8, cy, 0.9, 0, 6.283); ctx.fill();
      });
    } else if(hs === 2){
      // 2: Layered Asymmetric Side-Sweep & Razor-Part Undercut
      ctx.fillStyle = c0; ctx.beginPath(); ctx.arc(-0.5, 5.2, 6.8, 0.3, 2.8); ctx.fill();
      ctx.strokeStyle = "#f1c27d"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(5, 4.5); ctx.lineTo(-6, 6.2); ctx.stroke();
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
      new Array({y:-8.8, x:10.2, c:c1}, {y:-5.8, x:11.4, c:c2}, {y:-2.5, x:9.6, c:c1}).forEach(lk => {
        ctx.fillStyle = lk.c; ctx.beginPath(); ctx.moveTo(-6, lk.y); ctx.quadraticCurveTo(4, lk.y - 1.5, lk.x, lk.y + 7.5);
        ctx.quadraticCurveTo(1, lk.y + 6.5, -6, lk.y + 3); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
    }
    else if(hs === 3){
      // 3: Two-Tiered Shonen Spiky Mane + Framing Brow Spikes
      for(let s = -2; s <= 2; s++){
        const sy = s * 3.8, sx = -15.5 - (2 - Math.abs(s)) * 2.6;
        ctx.fillStyle = c0; ctx.beginPath(); ctx.moveTo(-2, sy - 3.6); ctx.lineTo(sx, sy * 1.35); ctx.lineTo(-2, sy + 3.6); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      for(let s = -2; s <= 2; s++){
        const sy = s * 3.1, sx = -12.5 - (2 - Math.abs(s)) * 2.2;
        ctx.fillStyle = (s % 2 === 0) ? c2 : c1;
        ctx.beginPath(); ctx.moveTo(1, sy - 2.6); ctx.lineTo(sx, sy * 1.15); ctx.lineTo(1, sy + 2.6); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      new Array(-1, 1).forEach(sd => {
        ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(4, sd * 4); ctx.lineTo(10.5, sd * 6.5); ctx.lineTo(2, sd * 7.8); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
    } else if(hs === 4){
      // 4: High-Volume Slicked-Back Passione Mafioso Waves
      ctx.fillStyle = c1; ctx.beginPath(); ctx.ellipse(0.5, 0, 9.6, 8.8, 0, 0.5, 5.78); ctx.fill(); ctx.stroke();
      new Array(-5.4, -2.7, 0, 2.7, 5.4).forEach((ry, idx) => {
        ctx.strokeStyle = (idx % 2 === 0) ? c2 : c0; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(6.2, ry * 0.85); ctx.quadraticCurveTo(-1, ry * 1.18, -9.8, ry * 0.92); ctx.stroke();
      });
    } else if(hs === 5){
      // 5: Voluminous 90s Curtain Bangs + Deep Crown Part
      ctx.strokeStyle = c0; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(6, 0); ctx.stroke();
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
      new Array(-1, 1).forEach(sd => {
        const y1 = sd * 9.8, y2 = sd * 4.5;
        ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(4, 0); ctx.quadraticCurveTo(11, y2, 3.5, y1);
        ctx.quadraticCurveTo(-2, y1 * 0.95, -4, sd * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(4.5, sd * 1); ctx.quadraticCurveTo(8.5, y2, 3.8, sd * 7.4); ctx.lineTo(1.5, sd * 5); ctx.closePath(); ctx.fill();
      });
    } else if(hs === 6){
      // 6: Pulled-Back Hitman Knot + 3-Plume Feathered Ponytail
      ctx.strokeStyle = c2; ctx.lineWidth = 1.3;
      new Array(-4, 0, 4).forEach(ry => { ctx.beginPath(); ctx.moveTo(4, ry); ctx.lineTo(-9.5, ry * 0.3); ctx.stroke(); });
      ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
      ctx.fillRect(-11.8, -2.8, 3.2, 5.6); ctx.strokeRect(-11.8, -2.8, 3.2, 5.6);
      new Array({y:-4.5, c:c0}, {y:4.5, c:c0}, {y:0, c:c1}).forEach(pl => {
        ctx.fillStyle = pl.c; ctx.beginPath(); ctx.moveTo(-11, -2); ctx.quadraticCurveTo(-17, pl.y * 1.4, -22, pl.y * 0.8);
        ctx.quadraticCurveTo(-17, pl.y * 0.3, -11, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = c2; ctx.beginPath(); ctx.ellipse(-16, 0, 3.8, 1.5, 0, 0, 6.283); ctx.fill();
    }
    else if(hs === 7){
      // 7: Multi-Layered Shaggy Wolf-Cut + Tousled Crown Locks
      new Array(-1, 1).forEach(sd => {
        ctx.fillStyle = c0; ctx.beginPath(); ctx.moveTo(0, sd * 6); ctx.lineTo(-12.5, sd * 11.2); ctx.lineTo(-10, sd * 3.5); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(4, sd * 6.5); ctx.lineTo(-6.5, sd * 10.6); ctx.lineTo(-4, sd * 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      new Array(-3.5, 0, 3.5).forEach((cy, idx) => {
        ctx.fillStyle = (idx === 1) ? c2 : c1;
        ctx.beginPath(); ctx.moveTo(2, cy - 2.5); ctx.lineTo(9.8, cy * 0.8); ctx.lineTo(2, cy + 2.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
    } else if(hs === 8){
      // 8: Textured Caesar Crop + Gradient Temple Fade & Double Notch
      ctx.fillStyle = c2; ctx.beginPath(); ctx.arc(0.8, 0, 6.8, 0, 6.283); ctx.fill();
      ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(1.6, 0, 5.2, 0, 6.283); ctx.fill();
      ctx.strokeStyle = c0; ctx.lineWidth = 1.3;
      for(let tx = -3; tx <= 4; tx += 2.3){ ctx.beginPath(); ctx.moveTo(tx, -4); ctx.lineTo(tx + 1.2, 4); ctx.stroke(); }
      ctx.strokeStyle = "#f1c27d"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(3, -8.2); ctx.lineTo(-2, -5.2); ctx.moveTo(1, -8.6); ctx.lineTo(-4, -5.6); ctx.stroke();
    } else {
      // 9: Twin Swept Wing Crests + Highlighted Widow's Peak
      new Array(-1, 1).forEach(sd => {
        ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(5, sd * 4); ctx.quadraticCurveTo(2, sd * 12.2, -9, sd * 10.5);
        ctx.lineTo(-6, sd * 4.5); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(4, sd * 4.5); ctx.lineTo(-5, sd * 9.2); ctx.lineTo(-3, sd * 5.2); ctx.closePath(); ctx.fill();
      });
      ctx.fillStyle = c2; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(1, -3.2); ctx.lineTo(10.8, 0); ctx.lineTo(1, 3.2); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  };

  if(typeof BOSS_ROSTER !== "undefined" && !BOSS_ROSTER.some(b => b.id === "p5_10")){
    BOSS_ROSTER.push({ id:"p5_10", part:5, wave:10, name:"Pesci & Prosciutto (Beach Boy & Grateful Dead)", hp:1100, dmg:18, speed:208, r:23, color:"#16a34a", weapon:"pesci_beach_boy" });
  }
  const _p5Hooks = new Array(), _p5DuoFx = new Array();

  function syncDuoBossTopHud(){
    if(typeof document === "undefined" || typeof state === "undefined" || !state || !state.enemies) return;
    const bar = document.getElementById("bar-boss");
    if(!bar || !bar.parentElement) return;
    const trk = bar.parentElement;
    const pesci = state.enemies.find(e => e && e.weapon === "pesci_beach_boy" && e.hp > 0);
    const pros  = state.enemies.find(e => e && e.weapon === "prosciutto_grateful_dead" && e.hp > 0);
    let wrap = document.getElementById("p5-duo-boss-wrap");
    if(!pesci && !pros){
      if(wrap) wrap.style.display = "none";
      bar.style.opacity = "1"; return;
    }
    if(!wrap){
      wrap = document.createElement("div"); wrap.id = "p5-duo-boss-wrap";
      wrap.style.cssText = "position:absolute;inset:0;display:flex;pointer-events:none;z-index:4;border-radius:inherit;overflow:hidden;";
      wrap.innerHTML = '<div style="width:50%;height:100%;position:relative;border-right:2px solid #facc15;background:rgba(9,13,22,0.75)"><div id="p5-bar-pesci" style="height:100%;width:100%;background:linear-gradient(90deg,#15803d,#ec4899)"></div><span id="p5-txt-pesci" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:900;color:#fff;text-shadow:0 1px 3px #000"></span></div><div style="width:50%;height:100%;position:relative;background:rgba(9,13,22,0.75)"><div id="p5-bar-pros" style="height:100%;width:100%;background:linear-gradient(90deg,#6b21a8,#eab308)"></div><span id="p5-txt-pros" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:900;color:#fff;text-shadow:0 1px 3px #000"></span></div>';
      trk.style.position = "relative"; trk.appendChild(wrap);
    }
    wrap.style.display = "flex"; bar.style.opacity = "0";
    const pPct = pesci ? Math.max(0, (pesci.hp / pesci.maxHp) * 100) : 0;
    const rPct = pros  ? Math.max(0, (pros.hp  / pros.maxHp)  * 100) : 0;
    document.getElementById("p5-bar-pesci").style.width = pPct + "%";
    document.getElementById("p5-bar-pros").style.width  = rPct + "%";
    document.getElementById("p5-txt-pesci").textContent = pesci ? ("PESCI: " + Math.ceil(pesci.hp) + "/" + Math.ceil(pesci.maxHp)) : "PESCI: DEFEATED";
    document.getElementById("p5-txt-pros").textContent  = pros  ? ("PROSCIUTTO: " + Math.ceil(pros.hp) + "/" + Math.ceil(pros.maxHp)) : "PROSCIUTTO: DEFEATED";
    const nm = document.getElementById("txt-boss-name"), hpTxt = document.getElementById("txt-boss-hp");
    if(nm) nm.textContent = "LA SQUADRA DUO — PESCI (50%) & PROSCIUTTO (50%)";
    if(hpTxt) hpTxt.textContent = "";
  }

  window.getPesciDuoMoves = function(en){
    if(en && en.weapon === "prosciutto_grateful_dead"){
      return new Array({ id:"p5b_pros_volley", label:"PROSCIUTTO: GRATEFUL DEAD MIST & PISTOL VOLLEY!", windup:0.48 });
    }
    return new Array(
      { id:"p5b_rod_whack",   label:"BEACH BOY: 2-HIT ROD WHACK & OVERHEAD CRACK!", windup:0.40 },
      { id:"p5b_cast_strike", label:"BEACH BOY: HIGH-SPEED RICOCHET HOOK CAST!",    windup:0.45 },
      { id:"p5b_roam_hook",   label:"BEACH BOY: ROAMING HOOK -> REEL OR BLEED RIP!",windup:0.46 },
      { id:"p5b_pros_volley", label:"[DUO] PROSCIUTTO: FLANKING MIST & GUN VOLLEY!", windup:0.35 }
    );
  };

  window.execPart5BossMove = function(en, m, ang, dist){
    if(!en || !m || typeof state === "undefined" || !state.player) return;
    const p = state.player, a = Math.atan2(p.y - en.y, p.x - en.x);
    if(m.id === "p5b_rod_whack"){
      if(en._pesciWhack || en._pesciRoam || en._pesciSnag) return;
      en.attackCd = 1.65; en._pesciWhack = { t:0, maxT:0.68, hits:0, ang:a };
    } else if(m.id === "p5b_cast_strike"){
      if(en._pesciRoam || en._pesciSnag) return;
      en.attackCd = 1.55; en._rodCastAnim = 0.42;
      _p5Hooks.push({ owner:en, x:en.x + Math.cos(a)*28, y:en.y + Math.sin(a)*28, vx:Math.cos(a)*690, vy:Math.sin(a)*690, bounces:2, dmg:Math.round((en.dmg||36)*0.92), life:2.1 });
    } else if(m.id === "p5b_roam_hook"){
      if(en._pesciRoam || en._pesciSnag) return;
      en.attackCd = 2.4;
      en._pesciRoam = { t:0, maxT:2.9, hx:en.x + Math.cos(a)*54, hy:en.y + Math.sin(a)*54, side:(Math.random()<0.5?1:-1) };
    } else if(m.id === "p5b_pros_volley"){
      const pros = state.enemies.find(e => e && e.weapon === "prosciutto_grateful_dead" && e.hp > 0) || en;
      pros._prosAim = 0.92; pros._prosShots = 3; pros._prosMistSurge = 2.4;
    }
  };
  const _p5MistClouds = new Array(), _p5Bullets = new Array();
  function applyP5PlayerHit(p, dmg, kx, ky, bypassInv){
    if(!p || typeof state === "undefined" || !state) return;
    if(bypassInv){ p.invuln = 0; p.iFrames = 0; }
    const hp0 = p.hp, isGod = !!(state.testGod || state.godMode || p.godMode);
    if(typeof damagePlayer === "function") damagePlayer(dmg);
    else if(typeof hurtPlayer === "function") hurtPlayer(dmg);
    if(!isGod && p.hp >= hp0 && (p.invuln || 0) <= 0){
      if(typeof window.tryActivePlayerCounter === "function" && window.tryActivePlayerCounter(dmg, false)) return; p.hp = Math.max(1, p.hp - dmg); p.invuln = bypassInv ? 0.08 : 0.32;
    }
    p.hitFlash = 0.20;
    p.vx = (p.vx || 0) + kx; p.vy = (p.vy || 0) + ky;
    p.x += kx * 0.045; p.y += ky * 0.045;
  }

  function stepPart5DuoBoss(dt){
    if(typeof state === "undefined" || !state || !state.player || !state.enemies) return;
    syncDuoBossTopHud();
    const p = state.player, w = typeof canvas !== "undefined" ? canvas.width : 1280;
    const h = typeof canvas !== "undefined" ? canvas.height : 720, midY = Math.round(h * 0.50);
    if((p._p5BleedT || 0) > 0){
      p._p5BleedT = Math.max(0, p._p5BleedT - dt); p._p5BleedTick = (p._p5BleedTick || 0) + dt;
      if(p._p5BleedTick >= 0.45){
        p._p5BleedTick = 0; state.shake = Math.max(state.shake || 0, 6);
        applyP5PlayerHit(p, p._p5BleedDmg || 12, 0, 0, true);
        _p5DuoFx.push({ kind:"blood", x:p.x, y:p.y, ang:Math.random() * 6.283, t:0, maxT:0.38 });
      }
    }
    for(let i = _p5DuoFx.length - 1; i >= 0; i--){ _p5DuoFx[i].t += dt; if(_p5DuoFx[i].t >= _p5DuoFx[i].maxT) _p5DuoFx.splice(i, 1); }
    for(let i = _p5Bullets.length - 1; i >= 0; i--){
      const bl = _p5Bullets[i]; bl.x += bl.vx * dt; bl.y += bl.vy * dt; bl.life -= dt;
      if(Math.hypot(p.x - bl.x, p.y - bl.y) <= (p.r || 16) + 9 && (p.dashTimer || 0) <= 0){
        const ba = bl.ang;
        applyP5PlayerHit(p, bl.dmg, Math.cos(ba) * 190, Math.sin(ba) * 190, false);
        _p5DuoFx.push({ kind:"spark", x:bl.x, y:bl.y, ang:ba, t:0, maxT:0.22 }); bl.life = 0;
      }
      if(bl.life <= 0) _p5Bullets.splice(i, 1);
    }
    for(let i = _p5Hooks.length - 1; i >= 0; i--){
      const hk = _p5Hooks[i]; hk.x += hk.vx * dt; hk.y += hk.vy * dt; hk.life -= dt;
      if((hk.y < midY - 88 || hk.y > midY + 88) && hk.bounces > 0){ hk.vy = -hk.vy; hk.bounces--; }
      if((hk.x < 60 || hk.x > w - 60) && hk.bounces > 0){ hk.vx = -hk.vx; hk.bounces--; }
      if(Math.hypot(p.x - hk.x, p.y - hk.y) <= 30 && (p.dashTimer || 0) <= 0){
        const ow = hk.owner || hk, pullA = Math.atan2(ow.y - p.y, ow.x - p.x);
        applyP5PlayerHit(p, hk.dmg, Math.cos(pullA) * 340, Math.sin(pullA) * 340, true);
        state.shake = 10;
        _p5DuoFx.push({ kind:"blood", x:p.x, y:p.y, ang:pullA, t:0, maxT:0.38 }); if(hk.owner) hk.owner._embeddedLineT = 1.45; hk.life = 0;
      }
      if(hk.life <= 0) _p5Hooks.splice(i, 1);
    }
    let inCloud = false;
    for(let i = _p5MistClouds.length - 1; i >= 0; i--){
      const mc = _p5MistClouds[i]; mc.t += dt; mc.x += mc.vx * dt; mc.y += mc.vy * dt;
      const cr = mc.r0 + (mc.r1 - mc.r0) * Math.min(1, mc.t / mc.maxT); mc.curR = cr;
      if(Math.hypot(p.x - mc.x, p.y - mc.y) <= cr) inCloud = true;
      if(mc.t >= mc.maxT) _p5MistClouds.splice(i, 1);
    }
    const pesci = state.enemies.find(e => e && e.weapon === "pesci_beach_boy" && e.hp > 0);
    const pros  = state.enemies.find(e => e && e.weapon === "prosciutto_grateful_dead" && e.hp > 0);
    if(pesci && !pesci._duoSpawned){
      pesci._duoSpawned = true;
      const sx = Math.max(90, Math.min(w - 90, p.x < w * 0.5 ? p.x + 280 : p.x - 280));
      state.enemies.push({
        id:"p5_10b", name:"Prosciutto (The Grateful Dead)", type:"boss", weapon:"prosciutto_grateful_dead",
        partId:5, x:sx, y:midY, r:23, hp:pesci.maxHp, maxHp:pesci.maxHp, dmg:Math.round((pesci.dmg || 36) * 0.85),
        speed:82, color:"#6b21a8", attackCd:2.5, stun:0, vx:0, vy:0, angle:0, _duoPartner:true
      });
    }
    if(pesci){
      const spd = Math.hypot(pesci.vx || 0, pesci.vy || 0), enraged = !pros;
      pesci._p5Walk = (pesci._p5Walk || 0) + dt * (spd > 10 ? 10 : 3);
      if((pesci._rodCastAnim || 0) > 0) pesci._rodCastAnim = Math.max(0, pesci._rodCastAnim - dt);
      let targSw = -0.22 + Math.sin(pesci._p5Walk * 0.5) * 0.06, pullBend = 0;
      if((pesci.windup || 0) > 0) targSw = -1.15;
      if(pesci._pesciWhack){
        const wk = pesci._pesciWhack; wk.maxT = 0.84; wk.t += dt; pesci.attackCd = 1.5; pesci.windup = 0;
        const a = Math.atan2(p.y - pesci.y, p.x - pesci.x); pesci.angle = a;
        pesci.x += Math.cos(a) * 235 * dt; pesci.y += Math.sin(a) * 235 * dt;
        const k = wk.t / wk.maxT;
        if(k < 0.18) targSw = -1.25 * (k / 0.18);
        else if(k < 0.46) targSw = -1.25 + 2.45 * ((k - 0.18) / 0.28);
        else if(k < 0.58) targSw = 1.20;
        else targSw = 1.20 - 2.30 * ((k - 0.58) / 0.42);
        if((wk.hits === 0 && k >= 0.28) || (wk.hits === 1 && k >= 0.68)){
          wk.hits++; state.shake = 11;
          _p5DuoFx.push({ kind:"rod_arc", x:pesci.x, y:pesci.y, ang:a, flip:(wk.hits===2?-1:1), t:0, maxT:0.32 });
          if(Math.hypot(p.x - pesci.x, p.y - pesci.y) <= 124 && (p.dashTimer || 0) <= 0){
            const kb = wk.hits === 2 ? 420 : 240;
            const dHit = Math.round((pesci.dmg || 36) * (wk.hits === 2 ? 0.90 : 0.65));
            applyP5PlayerHit(p, dHit, Math.cos(a) * kb, Math.sin(a) * kb, true);
          }
        }
        if(wk.t >= wk.maxT) pesci._pesciWhack = null;
      } else if((pesci._rodCastAnim || 0) > 0){
        const ck = 1 - (pesci._rodCastAnim / 0.42); targSw = ck < 0.35 ? -1.10 : 0.85;
      } else if(pesci._pesciRoam){
        const rm = pesci._pesciRoam; rm.t += dt; pesci.attackCd = 1.6; pesci.windup = 0;
        const a = Math.atan2(p.y - pesci.y, p.x - pesci.x), orbitA = a + rm.side * 1.15;
        pesci.angle = a; targSw = 0.18; pullBend = 9;
        pesci.x += Math.cos(orbitA) * (enraged ? 215 : 178) * dt;
        pesci.y += Math.sin(orbitA) * (enraged ? 215 : 178) * dt;
        const hdx = p.x - rm.hx, hdy = p.y - rm.hy, hd = Math.hypot(hdx, hdy) || 1;
        const hSpd = enraged ? 420 : 375;
        rm.hx += (hdx / hd) * hSpd * dt; rm.hy += (hdy / hd) * hSpd * dt;
        if(Math.hypot(p.x - rm.hx, p.y - rm.hy) <= 32 && (p.dashTimer || 0) <= 0){
          const distP = Math.hypot(p.x - pesci.x, p.y - pesci.y);
          const mode = (distP > 175 && Math.random() < 0.55) ? "reel" : (Math.random() < 0.58 ? "rip" : "reel");
          pesci._pesciSnag = { mode:mode, t:0, maxT:(mode === "reel" ? 0.82 : 0.62), done:false };
          pesci._pesciRoam = null; state.shake = 12;
          applyP5PlayerHit(p, 8, 0, 0, true);
        } else if(rm.t >= rm.maxT){ pesci._pesciRoam = null; }
      } else if(pesci._pesciSnag){
        const sg = pesci._pesciSnag; sg.t += dt; pesci.vx = 0; pesci.vy = 0; pesci.attackCd = 1.7; pesci.windup = 0;
        const a = Math.atan2(p.y - pesci.y, p.x - pesci.x); pesci.angle = a;
        targSw = sg.mode === "rip" && sg.t >= 0.28 ? -1.35 : 0.38; pullBend = 22;
        if(sg.mode === "reel"){
          const dx = pesci.x - p.x, dy = pesci.y - p.y, d = Math.hypot(dx, dy) || 1;
          p.vx = 0; p.vy = 0;
          if(d > 54){ p.x += (dx / d) * 680 * dt; p.y += (dy / d) * 680 * dt; }
          else if(!sg.done){
            sg.done = true; state.shake = 18; targSw = 1.18;
            _p5DuoFx.push({ kind:"rod_arc", x:pesci.x, y:pesci.y, ang:a, flip:1, t:0, maxT:0.34 });
            applyP5PlayerHit(p, Math.round((pesci.dmg || 36) * 1.15), Math.cos(a) * 440, Math.sin(a) * 440, true);
          }
        } else {
          if(!sg.done){ p.vx *= 0.2; p.vy *= 0.2; }
          if(sg.t >= 0.30 && !sg.done){
            sg.done = true; state.shake = 22;
            const pullA = a + 3.1416;
            applyP5PlayerHit(p, Math.round((pesci.dmg || 36) * 0.72), Math.cos(pullA) * 320, Math.sin(pullA) * 320, true);
            p._p5BleedT = 3.6; p._p5BleedTick = 0.22; p._p5BleedDmg = Math.max(9, Math.round((pesci.dmg || 36) * 0.28));
            for(let b = 0; b < 5; b++){
              _p5DuoFx.push({ kind:"blood", x:p.x, y:p.y, ang:pullA + (b - 2) * 0.35, t:0, maxT:0.48 });
            }
          }
        }
        if(sg.t >= sg.maxT) pesci._pesciSnag = null;
      }
      const prevSw = pesci._rodSw != null ? pesci._rodSw : targSw;
      pesci._rodSw = prevSw + (targSw - prevSw) * Math.min(1, dt * 18);
      const swVel = (pesci._rodSw - prevSw) / Math.max(0.004, dt);
      const accF = -swVel * 3.4 + pullBend * 14 - (pesci._rodFlex || 0) * 58;
      pesci._rodFlexV = ((pesci._rodFlexV || 0) + accF * dt) * Math.max(0, 1 - 8.5 * dt);
      pesci._rodFlex = Math.max(-26, Math.min(26, (pesci._rodFlex || 0) + pesci._rodFlexV * dt));
    }
    if(pros){
      pros.attackCd = 9.0; pros.windup = 0; pros.speed = 78;
      const spd = Math.hypot(pros.vx || 0, pros.vy || 0), solo = !pesci;
      pros._p5Walk = (pros._p5Walk || 0) + dt * (spd > 6 ? 5.2 : 2.0);
      if((pros._prosMistSurge || 0) > 0) pros._prosMistSurge = Math.max(0, pros._prosMistSurge - dt);
      const refAng = pesci ? Math.atan2(pesci.y - p.y, pesci.x - p.x) : (p.angle || 0);
      const keepD = solo ? 185 : 265;
      const tx = Math.max(82, Math.min(w - 82, p.x - Math.cos(refAng) * keepD));
      const ty = Math.max(midY - 80, Math.min(midY + 80, p.y - Math.sin(refAng) * 115));
      if((pros._prosAim || 0) <= 0 && (pros.stun || 0) <= 0){
        const dx = tx - pros.x, dy = ty - pros.y, d = Math.hypot(dx, dy) || 1;
        const mv = d > 28 ? (solo ? 96 : 74) : 0;
        pros.vx = (dx / d) * mv; pros.vy = (dy / d) * mv;
        pros.x += pros.vx * dt; pros.y += pros.vy * dt;
      } else { pros.vx = 0; pros.vy = 0; }
      pros.angle = Math.atan2(p.y - pros.y, p.x - pros.x);
      pros._mistWaveT = (pros._mistWaveT || 0.6) - dt;
      if(pros._mistWaveT <= 0 && _p5MistClouds.length < 7){
        pros._mistWaveT = (pros._prosMistSurge || 0) > 0 ? 0.55 : 1.35;
        const ma = pros.angle + (Math.random() - 0.5) * 0.45;
        _p5MistClouds.push({ x:pros.x + Math.cos(ma) * 22, y:pros.y + Math.sin(ma) * 22, vx:Math.cos(ma) * 88, vy:Math.sin(ma) * 64, r0:36, r1:86, curR:36, t:0, maxT:4.4 });
      }
      const mistR = solo ? 175 : 145; pros._mistR = mistR;
      if((p._p5Chill || 0) > 0){ p._p5Age = 0; }
      else if(inCloud || Math.hypot(p.x - pros.x, p.y - pros.y) <= mistR){
        p._p5Age = Math.min(1.0, (p._p5Age || 0) + dt * 0.40);
        const slw = 0.28 * p._p5Age;
        
        if(p.stamina != null) p.stamina = Math.max(0, p.stamina - 13 * p._p5Age * dt);
      } else { p._p5Age = Math.max(0, (p._p5Age || 0) - dt * 0.25); }
      pros._gunTimer = (pros._gunTimer || 3.0) - dt;
      if(pros._gunTimer <= 0 && (pros._prosAim || 0) <= 0 && (pros.stun || 0) <= 0){
        pros._gunTimer = solo ? 2.4 : 3.8; pros._prosAim = 0.92; pros._prosShots = solo ? 3 : 2;
      }
      if((pros._prosAim || 0) > 0){
        pros._prosAim -= dt;
        if(pros._prosAim <= 0 && (pros._prosShots || 0) > 0){
          pros._prosShots--; pros._gunKick = 0.16;
          const a = pros.angle + (Math.random() - 0.5) * 0.06;
          const bx = pros.x + Math.cos(a) * 34, by = pros.y + Math.sin(a) * 34;
          _p5Bullets.push({ x:bx, y:by, vx:Math.cos(a) * 740, vy:Math.sin(a) * 740, ang:a, dmg:Math.round((pros.dmg || 30) * 0.72), life:1.8 });
          _p5DuoFx.push({ kind:"casing", x:bx, y:by, ang:a + 1.4, t:0, maxT:0.45 });
          if(pros._prosShots > 0) pros._prosAim = 0.20;
        }
      }
      if((pros._gunKick || 0) > 0) pros._gunKick = Math.max(0, pros._gunKick - dt);
    } else if(p._p5Age){ p._p5Age = Math.max(0, p._p5Age - dt * 0.5); }
  }
  if(!window._p5DuoHooked){
    window._p5DuoHooked = true;
    const _preDuoStep = window.stepPart5Enemies;
    window.stepPart5Enemies = function(dt){ if(_preDuoStep) _preDuoStep(dt); stepPart5DuoBoss(dt); };
  }

  function drawDuoWorldVfx(ctx, owner, t){
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const p = (typeof state !== "undefined" && state) ? state.player : null;
    if(owner && owner.weapon === "prosciutto_grateful_dead"){
      _p5MistClouds.forEach(mc => {
        const k = mc.t / mc.maxT, sVal = Math.sin(k * 3.1416), r = mc.curR || 48;
        const alpha = sVal * 0.30, aMid = alpha * 0.55, rIn = r * 0.15;
        if(!Number.isFinite(mc.x) || !Number.isFinite(mc.y) || r <= 1) return;
        const g = ctx.createRadialGradient(mc.x, mc.y, rIn, mc.x, mc.y, r);
        g.addColorStop(0, "rgba(187,247,208," + alpha + ")");
        g.addColorStop(0.65, "rgba(167,243,208," + aMid + ")");
        g.addColorStop(1, "rgba(134,239,172,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mc.x, mc.y, r, 0, 6.283); ctx.fill();
      });
      // Actual Pointed 9mm Brass & Copper-Jacketed Bullet Model + Supersonic Tracer!
      _p5Bullets.forEach(bl => {
        ctx.save(); ctx.translate(bl.x, bl.y); ctx.rotate(bl.ang);
        const tg = ctx.createLinearGradient(-38, 0, 2, 0);
        tg.addColorStop(0, "rgba(253,224,71,0)"); tg.addColorStop(1, "rgba(254,240,138,0.85)");
        ctx.strokeStyle = tg; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(-38, 0); ctx.lineTo(0, 0); ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(2, -5.5); ctx.lineTo(10, 0); ctx.lineTo(2, 5.5); ctx.stroke();
        ctx.fillStyle = "#ca8a04"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
        ctx.fillRect(-7, -2.5, 8, 5); ctx.strokeRect(-7, -2.5, 8, 5);
        ctx.fillStyle = "#ea580c";
        ctx.beginPath(); ctx.moveTo(1, -2.5); ctx.quadraticCurveTo(7.5, -2.2, 10, 0);
        ctx.quadraticCurveTo(7.5, 2.2, 1, 2.5); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fef08a"; ctx.fillRect(-5, -1.3, 6, 1.2);
        ctx.restore();
      });
    }
    if(owner && owner.weapon === "pesci_beach_boy"){
      const oa = owner.angle || 0;
      const tipX = owner._rodTipX != null ? owner._rodTipX : (owner.x + Math.cos(oa) * 60);
      const tipY = owner._rodTipY != null ? owner._rodTipY : (owner.y + Math.sin(oa) * 60);
      _p5Hooks.forEach(hk => {
        ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(tipX, tipY); ctx.lineTo(hk.x, hk.y); ctx.stroke();
        ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(hk.x, hk.y, 7, 0.2, 4.8); ctx.stroke();
        ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.arc(hk.x, hk.y, 3.2, 0, 6.283); ctx.fill();
      });
      if(owner._pesciRoam){
        const rm = owner._pesciRoam, midX = (tipX + rm.hx) * 0.5, midY2 = (tipY + rm.hy) * 0.5 - 16;
        ctx.strokeStyle = "#ec4899"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(tipX, tipY); ctx.quadraticCurveTo(midX, midY2, rm.hx, rm.hy); ctx.stroke();
        ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.arc(rm.hx, rm.hy, 8.5, 0.3, 4.9); ctx.stroke();
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(rm.hx, rm.hy, 3.5, 0, 6.283); ctx.fill();
      }
      if(owner._pesciSnag && p){
        ctx.strokeStyle = owner._pesciSnag.mode === "rip" ? "#ef4444" : "#f472b6"; ctx.lineWidth = 3.6;
        ctx.beginPath(); ctx.moveTo(tipX, tipY); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
      _p5DuoFx.forEach(f => {
        const k = f.t / f.maxT, inv = 1 - k; ctx.save(); ctx.translate(f.x, f.y);
        if(f.kind === "rod_arc"){
          const arcR = 58 + k * 36;
          ctx.rotate(f.ang); ctx.strokeStyle = "#ec4899"; ctx.lineWidth = 7 * inv;
          ctx.beginPath(); ctx.arc(0, 0, arcR, -1.1, 1.1); ctx.stroke();
          ctx.strokeStyle = "#2dd4bf"; ctx.lineWidth = 3 * inv; ctx.stroke();
        } else if(f.kind === "blood"){
          ctx.rotate(f.ang);
          for(let b = -1; b <= 1; b++){
            const bx = 12 + k * 46, sp = 6 + k * 18, br = 5.8 * inv;
            ctx.fillStyle = b === 0 ? "#dc2626" : "#991b1b";
            ctx.beginPath(); ctx.arc(bx, b * sp, br, 0, 6.283); ctx.fill();
          }
        } else if(f.kind === "casing"){
          const cx = Math.cos(f.ang) * (24 * k), cy = Math.sin(f.ang) * (24 * k);
          ctx.translate(cx, cy); ctx.rotate(k * 9);
          ctx.fillStyle = "#eab308"; ctx.fillRect(-3, -1.5, 6, 3);
        } else if(f.kind === "spark"){
          ctx.rotate(f.ang); ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.4 * inv;
          ctx.beginPath(); ctx.moveTo(-10, -8); ctx.lineTo(12, 8); ctx.moveTo(-10, 8); ctx.lineTo(12, -8); ctx.stroke();
        }
        ctx.restore();
      });
    }
    if(p && (p._p5BleedT || 0) > 0 && owner && owner.weapon === "pesci_beach_boy"){
      const pls = Math.sin(t * 16);
      ctx.strokeStyle = "rgba(220,38,38,0.85)"; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.arc(p.x, p.y, 24 + pls * 2, 0, 6.283); ctx.stroke();
      ctx.fillStyle = "#ef4444"; ctx.font = "900 9px monospace"; ctx.textAlign = "center";
      ctx.fillText("BLEEDING!", p.x, p.y - 30);
    }
    if(p && (p._p5Age || 0) > 0.05 && owner && owner.weapon === "prosciutto_grateful_dead"){
      const ageA = 0.24 * p._p5Age;
      ctx.fillStyle = "rgba(163,230,53," + ageA + ")";
      ctx.beginPath(); ctx.arc(p.x, p.y, 26, 0, 6.283); ctx.fill();
    }
    ctx.restore();
  }
  window.drawPesciBossModel = function(ctx, en, isPortrait){
    const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
    const t = nowMs * 0.001;
    if(!isPortrait && en) drawDuoWorldVfx(ctx, en, t);
    const wp = (en && en._p5Walk) != null ? en._p5Walk : (t * 5);
    const sw = (!isPortrait && en && en._rodSw != null) ? en._rodSw : -0.24;
    const flex = (!isPortrait && en && en._rodFlex != null) ? en._rodFlex : -5;
    ctx.save();
    drawP5Legs(ctx, wp, 1.05, "#27272a", sw * 0.25);
    const rAng = sw * 0.88 - 0.12, ca = Math.cos(rAng), sa = Math.sin(rAng);
    const bx = 14 + Math.cos(sw) * 4, by = 6 + Math.sin(sw) * 11;
    const fx = bx + ca * 13, fy = by + sa * 13, sw4 = sw * 4;
    drawP5Limb(ctx, 1, -18.5, 11, -13 + sw4, bx, by, "#e8b478", "#18181b", "#e8b478", 8.4, 7.6);
    drawP5Limb(ctx, 1, 18.5, 13, 14 + sw4, fx, fy, "#e8b478", "#18181b", "#f8fafc", 8.6, 7.8);
    new Array({x:bx - 3, y:by - 2}, {x:fx - 3, y:fy + 2}).forEach(wb => {
      ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.arc(wb.x, wb.y, 2.2, 0, 6.283); ctx.fill();
    });
    ctx.save(); ctx.translate(bx, by); ctx.rotate(rAng);
    ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(-7, -2.2, 11, 4.4, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.arc(4, 4.2, 4.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#0f766e"; ctx.beginPath(); ctx.roundRect(4, -2.6, 17, 5.2, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.fillRect(19.5, -3.6, 3.5, 7.2); ctx.strokeRect(19.5, -3.6, 3.5, 7.2);
    const tipLX = 68, tipLY = flex, ctrlX = 43, ctrlY = flex * 0.36;
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 4.2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(23, 0); ctx.quadraticCurveTo(ctrlX, ctrlY, tipLX, tipLY); ctx.stroke();
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(5, 4); ctx.quadraticCurveTo(ctrlX, ctrlY + 2.5, tipLX, tipLY); ctx.stroke();
    ctx.restore();
    if(!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y)){
      const lxA = ca * 68, lxB = sa * flex, lx = bx + lxA - lxB;
      const lyA = sa * 68, lyB = ca * flex, ly = by + lyA + lyB;
      const ea = en.angle || 0, eca = Math.cos(ea), esa = Math.sin(ea);
      const wxA = eca * lx, wxB = esa * ly, wyA = esa * lx, wyB = eca * ly;
      en._rodTipX = en.x + wxA - wxB; en._rodTipY = en.y + wyA + wyB;
    }
    drawP5Torso(ctx, 1.05, "#c8963e", "#e8b478", "#a16207", "#18181b", null, sw * 0.22);
    ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.arc(8.5, 0, 2.8, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#54343f"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(2.5, 0, 9.8, 15.2, 0, 0.45, 5.83); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e8b478"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(5.8, 0, 9.8, 8.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    new Array(-1.9, -1.1, -0.4, 0.3, 1.0, 1.8, 2.7).forEach((la, idx) => {
      const len = (idx % 2 === 0) ? 14.5 : 11.8, lx = 2.5 - Math.cos(la) * len, ly = Math.sin(la) * len;
      const cx0 = 3 - Math.cos(la) * 5.5, cy1 = ly * 0.45 - 3, cy2 = ly * 0.65 + 2.5;
      ctx.fillStyle = (idx % 2 === 0) ? "#22c55e" : "#15803d";
      ctx.beginPath(); ctx.moveTo(3.5, 0); ctx.quadraticCurveTo(cx0, cy1, lx, ly);
      ctx.quadraticCurveTo(cx0, cy2, 3.5, 0); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  };

  function drawGdEye(ctx, ex, ey, rx, ry, rot){
    ctx.save(); ctx.translate(ex, ey); ctx.rotate(rot || 0);
    ctx.fillStyle = "#bef264"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#14532d"; ctx.beginPath(); ctx.arc(0.3, 0, ry * 0.55, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  function drawGratefulDeadStand(ctx, t, wp){
    const bob = Math.sin(t * 3.8) * 2.5;
    ctx.save(); ctx.translate(-24, -18 + bob);
    new Array(-1, 1).forEach(sd => {
      const swA = t * 5.2 + sd, swB = Math.sin(swA) * 3.5;
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = 3.2; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-8, sd * 3.5); ctx.quadraticCurveTo(-18, sd * 9, -25 + swB, sd * 4.5); ctx.stroke();
      const hy0 = sd * 7.5, hy1 = sd * 11.5, hxEnd = -29 - swB * 0.6, hyEnd = hy1 * 0.92;
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = 5.4;
      ctx.beginPath(); ctx.moveTo(-7, hy0); ctx.quadraticCurveTo(-18, hy1, hxEnd, hyEnd); ctx.stroke();
      ctx.strokeStyle = "#9333ea"; ctx.lineWidth = 3.4; ctx.stroke();
      ctx.fillStyle = "#7e22ce"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(hxEnd - 4, hyEnd - 2.6, 5.5, 5.2, 1.5); ctx.fill(); ctx.stroke();
    });
    new Array(-1, 1).forEach(sd => {
      const ph = wp * 0.75 + (sd < 0 ? 0 : 3.1416), str = Math.sin(ph) * 5.5;
      const sy = sd * 20.5, ex = 8 + str * 0.4, ey = sd * 26.5, wx = 22 + str, wy = sd * 24.5;
      new Array(-0.48, 0, 0.48).forEach(fa => {
        const ang = fa + sd * 0.18, fx = wx + Math.cos(ang) * 11.5, fy = wy + Math.sin(ang) * 10.5;
        ctx.strokeStyle = "#090d16"; ctx.lineWidth = 5.6; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(wx + 1, wy); ctx.lineTo(fx, fy); ctx.stroke();
        ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 3.4; ctx.stroke();
      });
      ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(wx, wy, 5.0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = 11.5; ctx.beginPath(); ctx.moveTo(-1, sy); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 8.2; ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(ex, ey, 4.2, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = 10.8; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(wx - 1, wy); ctx.stroke();
      ctx.strokeStyle = "#dbe4f3"; ctx.lineWidth = 7.6; ctx.stroke();
      drawGdEye(ctx, 3.5, (sy + ey) * 0.5, 3.0, 1.7, sd * 0.35);
      drawGdEye(ctx, (ex + wx) * 0.5, (ey + wy) * 0.5, 3.2, 1.8, -sd * 0.15);
    });
    ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.moveTo(-10, -17); ctx.quadraticCurveTo(2, -21, 11, -15);
    ctx.lineTo(13, 0); ctx.lineTo(11, 15); ctx.quadraticCurveTo(2, 21, -10, 17); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawGdEye(ctx, 5.5, -7.5, 3.4, 1.9, -0.2); drawGdEye(ctx, 5.5, 7.5, 3.4, 1.9, 0.2);
    new Array(-1, 1).forEach(sd => {
      const dy = sd * 19.5;
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.ellipse(0, dy, 8.6, 6.8, sd * 0.15, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7e22ce"; ctx.beginPath(); ctx.arc(0.5, dy + sd * 1.2, 3.4, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#dbe4f3"; ctx.beginPath(); ctx.ellipse(9.5, 0, 10.5, 8.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    drawGdEye(ctx, 7.5, 0, 3.2, 1.6, 0);
    drawGdEye(ctx, 13.5, -4.0, 2.5, 1.4, -0.35); drawGdEye(ctx, 13.5, 4.0, 2.5, 1.4, 0.35);
    ctx.fillStyle = "#9333ea"; ctx.beginPath(); ctx.moveTo(16, -3.4); ctx.quadraticCurveTo(24, 0, 16, 3.4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  window.drawProsciuttoBossModel = function(ctx, en, isPortrait){
    const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
    const t = nowMs * 0.001;
    if(!isPortrait && en) drawDuoWorldVfx(ctx, en, t);
    const wp = (en && en._p5Walk) != null ? en._p5Walk : (t * 3.5);
    const kck = (!isPortrait && en && (en._gunKick || 0) > 0) ? -4.5 : 0;
    ctx.save();
    if(!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y)){
      const mr = en._mistR || 145, mg = ctx.createRadialGradient(0, 0, 20, 0, 0, mr);
      mg.addColorStop(0, "rgba(187,247,208,0.24)"); mg.addColorStop(0.7, "rgba(134,239,172,0.10)"); mg.addColorStop(1, "rgba(134,239,172,0)");
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(0, 0, mr, 0, 6.283); ctx.fill();
      if((en._prosAim || 0) > 0){
        ctx.save(); ctx.setLineDash(new Array(6, 5)); ctx.strokeStyle = "rgba(239,68,68,0.75)"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(32, 0); ctx.lineTo(360, 0); ctx.stroke(); ctx.restore();
      }
    }
    drawGratefulDeadStand(ctx, t, wp);
    const kHalf = kck * 0.5;
    drawP5Legs(ctx, wp, 1.0, "#0f172a", 0);
    drawP5Limb(ctx, 0, -18, 13 + kHalf, -10, 22 + kck, -2.2, "#1e1b4b", "#881337", "#f1c27d", 8.0, 7.0);
    drawP5Limb(ctx, 0, 18, 13 + kHalf, 10, 22 + kck, 2.2, "#1e1b4b", "#881337", "#f1c27d", 8.0, 7.0);
    ctx.fillStyle = "#475569"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(20 + kck, -2.8, 15, 5.6, 1.5); ctx.fill(); ctx.stroke();
    if(kck < -1){ ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(38 + kck, 0, 5.5, 0, 6.283); ctx.fill(); }
    drawP5Torso(ctx, 1.0, "#1e1b4b", "#0f172a", "#64748b", "#881337", "#facc15", 0.04);
    ctx.strokeStyle = "rgba(148,163,184,0.35)"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(-6, -18); ctx.lineTo(-6, 18); ctx.moveTo(0, -18); ctx.lineTo(0, 18); ctx.stroke();
    ctx.fillStyle = "#f1c27d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(5.5, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.arc(3.8, 0, 9.2, 0.55, 5.73); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.6;
    new Array(-4.5, -1.5, 1.5, 4.5).forEach(by => {
      const by0 = by * 0.7;
      ctx.beginPath(); ctx.moveTo(9, by0); ctx.lineTo(-4, by); ctx.stroke();
    });
    ctx.restore();
  };

  const _preHookLineStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_preHookLineStep) _preHookLineStep(dt);
    if(typeof state === "undefined" || !state || !state.enemies || !state.player) return;
    const p = state.player;
    state.enemies.forEach(en => {
      if(!en || en.hp <= 0 || en.weapon !== "pesci_beach_boy") return;
      if((en._embeddedLineT || 0) > 0) en._embeddedLineT = Math.max(0, en._embeddedLineT - dt);
      const lineInPlayer = !!(en._pesciSnag || (en._embeddedLineT || 0) > 0);
      if(lineInPlayer){
        en.angle = Math.atan2(p.y - en.y, p.x - en.x);
        en._rodFlex = (en._rodFlex || 0) + (19 - (en._rodFlex || 0)) * Math.min(1, dt * 14);
      }
    });
  };

  function drawPesciEmbeddedLine(ctx, en, t){
    if(typeof state === "undefined" || !state || !state.player || !en) return;
    const p = state.player;
    const snagged = !!(en._pesciSnag && (!en._pesciSnag.done || en._pesciSnag.mode === "reel"));
    const lodged  = (en._embeddedLineT || 0) > 0;
    if(!snagged && !lodged) return;
    const tipX = en._rodTipX, tipY = en._rodTipY;
    if(!Number.isFinite(tipX) || !Number.isFinite(tipY)) return;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const isRip = !!(en._pesciSnag && en._pesciSnag.mode === "rip");
    const vib = Math.sin(t * 55) * (isRip ? 3.5 : 1.5);
    const mx = (tipX + p.x) * 0.5, my = (tipY + p.y) * 0.5 + vib;
    // Outer Stand Aura Line + Inner Taut Core Connected From Rod Tip Into Player!
    ctx.strokeStyle = isRip ? "rgba(239,68,68,0.85)" : "rgba(236,72,153,0.82)";
    ctx.lineWidth = 4.4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(tipX, tipY); ctx.quadraticCurveTo(mx, my, p.x, p.y); ctx.stroke();
    ctx.strokeStyle = "#fdf2f8"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(tipX, tipY); ctx.quadraticCurveTo(mx, my, p.x, p.y); ctx.stroke();
    // Embedded Barbed Hook & Stand Entry Ring Inside Player Chest
    const ang = Math.atan2(p.y - tipY, p.x - tipX);
    ctx.translate(p.x, p.y); ctx.rotate(ang);
    ctx.fillStyle = "rgba(220,38,38,0.42)"; ctx.strokeStyle = "#ec4899"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(0, 0, 8.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(3, 0); ctx.arc(3, 3.5, 3.5, -1.57, 2.2); ctx.stroke();
    ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(-2, 0, 2.6, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  const _basePesciDraw = window.drawPesciBossModel;
  window.drawPesciBossModel = function(ctx, en, isPortrait){
    if(_basePesciDraw) _basePesciDraw(ctx, en, isPortrait);
    if(!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y)){
      const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
      drawPesciEmbeddedLine(ctx, en, nowMs * 0.001);
    }
  };

  const _prePlantStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(typeof state !== "undefined" && state && state.enemies){
      state.enemies.forEach(e => {
        if(e && e.hp > 0 && e.weapon === "prosciutto_grateful_dead" && e._isPlanted){
          e.x = e._plantX; e.y = e._plantY; e.vx = 0; e.vy = 0;
        }
      });
    }
    if(_prePlantStep) _prePlantStep(dt);
    if(typeof state === "undefined" || !state || !state.enemies) return;
    state.enemies.forEach(e => {
      if(!e || e.hp <= 0 || e.weapon !== "prosciutto_grateful_dead") return;
      const shooting = (e._prosAim || 0) > 0 || (e._prosShots || 0) > 0 || (e._gunKick || 0) > 0;
      if(shooting){
        if(!e._isPlanted){ e._isPlanted = true; e._plantX = e.x; e._plantY = e.y; e._plantWalk = e._p5Walk || 0; }
        e._holdStillT = 0.42;
      } else if((e._holdStillT || 0) > 0){
        e._holdStillT = Math.max(0, e._holdStillT - dt);
        if(e._holdStillT <= 0) e._isPlanted = false;
      } else { e._isPlanted = false; }
      if(e._isPlanted){
        e.x = e._plantX; e.y = e._plantY; e.vx = 0; e.vy = 0; e._p5Walk = e._plantWalk;
      }
    });
  };

  const _baseProsDraw = window.drawProsciuttoBossModel;
  window.drawProsciuttoBossModel = function(ctx, en, isPortrait){
    if(_baseProsDraw) _baseProsDraw(ctx, en, isPortrait);
    if(isPortrait || !en || !en._isPlanted) return;
    const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
    const t = nowMs * 0.001, a = en.angle || 0, ca = Math.cos(a), sa = Math.sin(a);
    const mx = en.x + ca * 35, my = en.y + sa * 35;
    const aim = en._prosAim || 0, locked = (aim > 0 && aim < 0.24) || (en._gunKick || 0) > 0;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    // 1. Braced Stance Ring Under Prosciutto
    ctx.strokeStyle = locked ? "#fef08a" : "#ef4444"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(en.x, en.y, 28, 0, 6.283); ctx.stroke();
    // 2. Full-Car 950px Laser Telegraph + Muzzle Charge Glint + Player-Range Reticle
    if(aim > 0 || (en._prosShots || 0) > 0){
      const endX = mx + ca * 950, endY = my + sa * 950;
      ctx.strokeStyle = locked ? "rgba(254,240,138,0.45)" : "rgba(239,68,68,0.26)";
      ctx.lineWidth = locked ? 9 : 6;
      ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(endX, endY); ctx.stroke();
      if(!locked) ctx.setLineDash(new Array(10, 7));
      ctx.strokeStyle = locked ? "#fef08a" : "#ef4444"; ctx.lineWidth = locked ? 2.8 : 2.2;
      ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(endX, endY); ctx.stroke();
      ctx.setLineDash(new Array());
      // Shrinking Muzzle Charge Ring & Cross-Star
      const rMuz = 6 + aim * 18;
      ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(mx, my, rMuz, 0, 6.283); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(mx - 11, my); ctx.lineTo(mx + 11, my); ctx.moveTo(mx, my - 11); ctx.lineTo(mx, my + 11); ctx.stroke();
      if(typeof state !== "undefined" && state && state.player){
        const p = state.player, d = Math.hypot(p.x - mx, p.y - my);
        const rx = mx + ca * d, ry = my + sa * d;
        ctx.strokeStyle = locked ? "#fef08a" : "#ef4444"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(rx, ry, 16, 0, 6.283); ctx.stroke();
      }
      ctx.fillStyle = locked ? "#fef08a" : "#fca5a5";
      ctx.font = "900 10px 'Press Start 2P', monospace"; ctx.textAlign = "center";
      ctx.fillText(locked ? "FIRE!!" : "! AIMING !", en.x, en.y - 38);
    }
    ctx.restore();
  };

  // --- PROMINENT GRATEFUL DEAD MIST & AGING OVERLAY ---
  const _preAgeStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_preAgeStep) _preAgeStep(dt);
    if(typeof state === "undefined" || !state || !state.player || !state.enemies) return;
    const p = state.player;
    const pros = state.enemies.find(e => e && e.hp > 0 && e.weapon === "prosciutto_grateful_dead");
    if(!pros) return;
    // Spawn Extra Dense Rolling Mist Banks Toward Player & Along Aisle
    pros._denseMistT = (pros._denseMistT || 0.35) - dt;
    if(pros._denseMistT <= 0 && _p5MistClouds.length < 16){
      pros._denseMistT = 0.52;
      const baseA = Math.atan2(p.y - pros.y, p.x - pros.x);
      const spread = (Math.random() - 0.5) * 0.95, a = baseA + spread;
      _p5MistClouds.push({
        x:pros.x + Math.cos(a) * 26, y:pros.y + Math.sin(a) * 20,
        vx:Math.cos(a) * 96, vy:Math.sin(a) * 58,
        r0:48, r1:124, curR:48, seed:Math.random() * 6.283, t:0, maxT:5.2
      });
    }
    // At >= 95% Aging, Apply Steady Wither Chip Damage Until Cooled By Ice / Coupling Wind!
    if((p._p5Age || 0) >= 0.95 && (p._p5Chill || 0) <= 0){
      p._ageWitherTick = (p._ageWitherTick || 0) + dt;
      if(p._ageWitherTick >= 0.75){
        p._ageWitherTick = 0;
        const prevInv = p.invuln || 0; p.invuln = 0;
        if(typeof hurtPlayer === "function") hurtPlayer(4);
        p.invuln = Math.max(prevInv, 0.10);
      }
    } else { p._ageWitherTick = 0; }
  };
  const _preAgeProsDraw = window.drawProsciuttoBossModel;
  window.drawProsciuttoBossModel = function(ctx, en, isPortrait){
    if(!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y)){
      const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
      const t = nowMs * 0.001, mr = (en._mistR || 145) + 28;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      // 1. Prominent Multi-Layered Aura Around Prosciutto & The Grateful Dead
      const ag = ctx.createRadialGradient(en.x, en.y, 14, en.x, en.y, mr);
      ag.addColorStop(0, "rgba(190,242,100,0.42)");
      ag.addColorStop(0.55, "rgba(148,163,184,0.28)");
      ag.addColorStop(1, "rgba(134,239,172,0)");
      ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(en.x, en.y, mr, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "rgba(190,242,100,0.42)"; ctx.lineWidth = 2.2; ctx.setLineDash(new Array(12, 8));
      ctx.beginPath(); ctx.arc(en.x, en.y, mr - 10, t * 0.8, t * 0.8 + 5.8); ctx.stroke(); ctx.setLineDash(new Array());
      // 2. Thick Billowing Multi-Lobe Mist Clouds + Curling Tendrils & Eerie Eye Motes
      _p5MistClouds.forEach(mc => {
        const k = mc.t / mc.maxT, sVal = Math.sin(k * 3.1416), r = mc.curR || 64;
        if(!Number.isFinite(mc.x) || !Number.isFinite(mc.y) || r <= 2) return;
        const aCore = sVal * 0.48, aEdge = sVal * 0.24, sd = mc.seed || 0;
        const g = ctx.createRadialGradient(mc.x, mc.y, r * 0.12, mc.x, mc.y, r);
        g.addColorStop(0, "rgba(217,249,157," + aCore + ")");
        g.addColorStop(0.55, "rgba(148,163,184," + aEdge + ")");
        g.addColorStop(1, "rgba(134,239,172,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mc.x, mc.y, r, 0, 6.283); ctx.fill();
        // Swirling Inner Smoke Tendrils & Flickering Grateful Dead Slit-Eye Mote
        const swA = t * 2.2 + sd, ox = Math.cos(swA) * (r * 0.35), oy = Math.sin(swA) * (r * 0.25);
        ctx.strokeStyle = "rgba(226,232,240," + (sVal * 0.38) + ")"; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.arc(mc.x + ox * 0.3, mc.y + oy * 0.3, r * 0.46, swA, swA + 2.4); ctx.stroke();
        if(sVal > 0.45){
          ctx.fillStyle = "rgba(190,242,100," + (sVal * 0.65) + ")";
          ctx.beginPath(); ctx.ellipse(mc.x - ox * 0.4, mc.y - oy * 0.4, 4.5, 2.2, 0, 0, 6.283); ctx.fill();
        }
      });
      // 3. Dramatic Player Aging Effect (Ashen Shroud, Wither Wisps, Vignette & AGING % Bar!)
      const p = (typeof state !== "undefined" && state) ? state.player : null;
      if(p && (p._p5Chill || 0) > 0){
        ctx.strokeStyle = "rgba(56,189,248,0.85)"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(p.x, p.y, 26, 0, 6.283); ctx.stroke();
        ctx.fillStyle = "#bae6fd"; ctx.font = "900 9px 'Press Start 2P', monospace"; ctx.textAlign = "center";
        ctx.fillText("CHILLED", p.x, p.y - 34);
      } else if(p && (p._p5Age || 0) > 0.04){
        const agPct = Math.min(1, p._p5Age), w = ctx.canvas.width, h = ctx.canvas.height;
        // Screen-Edge Sickly Aging Haze Vignette
        if(agPct > 0.25){
          const vg = ctx.createRadialGradient(w * 0.5, h * 0.5, h * 0.28, w * 0.5, h * 0.5, w * 0.62);
          vg.addColorStop(0, "rgba(0,0,0,0)");
          vg.addColorStop(1, "rgba(132,204,22," + (agPct * 0.26) + ")");
          ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
        }
        // Ashen Grey-Green Wither Shroud & Clockwork Ring On Player
        ctx.fillStyle = "rgba(203,213,225," + (0.45 * agPct) + ")";
        ctx.beginPath(); ctx.arc(p.x, p.y, 21, 0, 6.283); ctx.fill();
        ctx.strokeStyle = agPct > 0.7 ? "#bef264" : "#cbd5e1"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(p.x, p.y, 27, -1.57, -1.57 + 6.283 * agPct); ctx.stroke();
        // Rising White/Grey Aged Vapor Strands Siphoning Off Player
        for(let s = -1; s <= 1; s++){
          const floatY = ((t * 38 + (s + 1) * 11) % 28), wx = p.x + s * 11 + Math.sin(t * 9 + s) * 4;
          ctx.strokeStyle = "rgba(241,245,249," + (0.75 * agPct) + ")"; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(wx, p.y - 6 - floatY); ctx.lineTo(wx, p.y - 16 - floatY); ctx.stroke();
        }
        // Overhead AGING % Meter & Warning Label
        const pctNum = Math.round(agPct * 100);
        ctx.fillStyle = "#090d16"; ctx.fillRect(p.x - 32, p.y - 44, 64, 7);
        ctx.fillStyle = agPct >= 0.8 ? "#ef4444" : "#a3e635";
        ctx.fillRect(p.x - 31, p.y - 43, 62 * agPct, 5);
        ctx.fillStyle = agPct >= 0.8 ? "#fca5a5" : "#d9f99d";
        ctx.font = "900 9px 'Press Start 2P', monospace"; ctx.textAlign = "center";
        ctx.fillText(agPct >= 0.85 ? ("WITHERING " + pctNum + "%!") : ("AGING " + pctNum + "%"), p.x, p.y - 48);
      }
      ctx.restore();
    }
    if(_preAgeProsDraw) _preAgeProsDraw(ctx, en, isPortrait);
  };

  // --- STAGE 3: VENICE CANAL CAUSEWAY & SAN MARCO PIER ---
  function drawPart5VeniceStage3(ctx, w, h, t){
    ctx.save();
    const gx = w * 0.5, pTop = 258, pBot = h - 104, wTop = 196;
    const hasGhiaccio = (typeof state !== "undefined" && state && state.enemies) ? state.enemies.some(e => e && e.hp > 0 && e.weapon === "white_album") : false;
    // 1. Pre-Dawn Venetian Sky, Full Moon & San Marco Lagoon Skyline
    const sky = ctx.createLinearGradient(0, 0, 0, 128);
    sky.addColorStop(0, "#070b19"); sky.addColorStop(0.58, "#172554"); sky.addColorStop(1, "#38bdf8");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, 128);
    ctx.fillStyle = "rgba(254,249,195,0.16)"; ctx.beginPath(); ctx.arc(w * 0.78, 46, 38, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.arc(w * 0.78, 46, 18, 0, 6.283); ctx.fill();
    // Distant Venice Silhouette: Campanile di San Marco, Basilica Domes & Warm Palazzo Windows
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 102, w, 26);
    new Array(110, 260, 440, 740, 960, 1140).forEach((bx, idx) => {
      const bw = 64 + (idx % 3) * 24, bh = 22 + (idx % 2) * 14;
      ctx.fillStyle = "#0f172a"; ctx.fillRect(bx, 106 - bh, bw, bh + 18);
      ctx.fillStyle = "#fde047";
      for(let wx = bx + 10; wx < bx + bw - 10; wx += 16){ ctx.fillRect(wx, 112 - bh, 5, 7); }
    });
    // Iconic Bell Tower (Campanile) & Twin Basilica Domes
    const cxT = gx + 165;
    ctx.fillStyle = "#0b1120"; ctx.fillRect(cxT - 12, 34, 24, 90);
    ctx.beginPath(); ctx.moveTo(cxT - 15, 34); ctx.lineTo(cxT, 12); ctx.lineTo(cxT + 15, 34); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#facc15"; ctx.fillRect(cxT - 6, 38, 12, 10);
    new Array(cxT - 58, cxT + 54).forEach(dx => {
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(dx, 96, 26, 3.1416, 6.283); ctx.fill();
      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(dx, 70); ctx.lineTo(dx, 61); ctx.stroke();
    });
    // 2. Upper Lagoon & Lower Grand Canal Water + Shimmering Moon/Lamp Ripples
    const wg = ctx.createLinearGradient(0, 118, 0, h);
    wg.addColorStop(0, "#082f49"); wg.addColorStop(0.25, "#0c4a6e"); wg.addColorStop(0.8, "#083344"); wg.addColorStop(1, "#041e2b");
    ctx.fillStyle = wg; ctx.fillRect(0, 118, w, h - 118);
    for(let r = 0; r < 18; r++){
      const rx = ((r * 139 + t * 28) % (w + 120)) - 60;
      const ry = (r % 2 === 0) ? (134 + (r * 11) % 52) : (pBot + 26 + (r * 13) % Math.max(24, h - pBot - 36));
      ctx.fillStyle = (r % 3 === 0) ? "rgba(253,224,71,0.24)" : "rgba(125,211,252,0.20)";
      ctx.fillRect(rx, ry, 32 + (r % 4) * 10, 2.5);
    }
    // Floating Rime-Ice Floes Along Canal Edges (Denser When Ghiaccio Is Active!)
    const iceCnt = hasGhiaccio ? 10 : 5;
    for(let ic = 0; ic < iceCnt; ic++){
      const ix = 70 + ic * Math.floor((w - 140) / iceCnt) + Math.sin(t * 1.4 + ic) * 8;
      const iy = (ic % 2 === 0) ? (wTop - 10) : (pBot + 22);
      ctx.fillStyle = "rgba(186,230,253,0.34)"; ctx.strokeStyle = "rgba(224,242,254,0.62)"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(ix - 26, iy); ctx.lineTo(ix - 8, iy - 9); ctx.lineTo(ix + 22, iy - 6); ctx.lineTo(ix + 30, iy + 5); ctx.lineTo(ix - 14, iy + 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // Striped Red-and-White Venetian Bricole Mooring Poles & Bobbing Wooden Gondolas!
    new Array(150, 420, w - 420, w - 150).forEach((px, idx) => {
      const py = (idx % 2 === 0) ? 156 : (pBot + 42);
      ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.fillRect(px - 5, py - 24, 10, 34); ctx.strokeRect(px - 5, py - 24, 10, 34);
      ctx.fillStyle = "#f8fafc"; ctx.fillRect(px - 4, py - 18, 8, 6); ctx.fillRect(px - 4, py - 6, 8, 6);
    });
    new Array(275, w - 295).forEach((gx0, idx) => {
      const bob = Math.sin(t * 2.4 + idx * 2) * 3.5, gy0 = (idx === 0) ? 168 + bob : pBot + 38 - bob;
      ctx.fillStyle = "rgba(0,0,0,0.42)"; ctx.beginPath(); ctx.ellipse(gx0, gy0 + 6, 56, 12, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(gx0 - 58, gy0 - 4); ctx.quadraticCurveTo(gx0, gy0 + 16, gx0 + 58, gy0 - 4);
      ctx.quadraticCurveTo(gx0, gy0 + 5, gx0 - 58, gy0 - 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7f1d1d"; ctx.beginPath(); ctx.roundRect(gx0 - 16, gy0 - 3, 32, 10, 3); ctx.fill();
      ctx.fillStyle = "#eab308"; ctx.fillRect(gx0 + 52, gy0 - 9, 5, 7);
    });
    // 3. 2.5D Carved Istrian-Stone Upper Balustrade Wall, Central Arch Alcove & Gothic Lamps
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(0, pTop - 4, w, 14);
    const stG = ctx.createLinearGradient(0, wTop, 0, pTop);
    stG.addColorStop(0, "#e2e8f0"); stG.addColorStop(0.45, "#cbd5e1"); stG.addColorStop(1, "#94a3b8");
    ctx.fillStyle = stG; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.2;
    ctx.fillRect(0, wTop, w, pTop - wTop); ctx.strokeRect(0, wTop, w, pTop - wTop);
    ctx.fillStyle = "#64748b"; ctx.fillRect(0, pTop - 14, w, 14);
    // Carved Stone Balusters Along Upper Canal Rail
    for(let bx = 28; bx < w - 20; bx += 26){
      if(Math.abs(bx - gx) < 92) continue;
      ctx.fillStyle = "#475569"; ctx.fillRect(bx, wTop + 14, 12, 30);
      ctx.fillStyle = "#f1f5f9"; ctx.beginPath(); ctx.ellipse(bx + 6, wTop + 29, 4.2, 11, 0, 0, 6.283); ctx.fill();
    }
    // Central San Marco Istrian Marble Piazzetta Alcove (Disc Statue Setting!)
    ctx.fillStyle = "#d6d3d1"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 2.2;
    ctx.fillRect(gx - 94, wTop - 12, 188, pTop - wTop + 12); ctx.strokeRect(gx - 94, wTop - 12, 188, pTop - wTop + 12);
    ctx.fillStyle = "#7f1d1d"; ctx.fillRect(gx - 76, wTop - 2, 152, 14);
    ctx.fillStyle = "#facc15"; ctx.font = "900 8px monospace"; ctx.textAlign = "center";
    ctx.fillText("VENEZIA • S. MARCO", gx, wTop + 8);
    // Ornate Gothic Canal Lanterns Along Upper Stone Piers + Warm Golden Reflections
    for(let lx = 110; lx < w - 80; lx += 255){
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2;
      ctx.fillRect(lx - 12, wTop - 8, 24, pTop - wTop + 8); ctx.strokeRect(lx - 12, wTop - 8, 24, pTop - wTop + 8);
      ctx.fillStyle = "#18181b"; ctx.fillRect(lx - 3, wTop - 28, 6, 20);
      ctx.fillStyle = "#fef08a"; ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(lx, wTop - 32, 7.5, 0, 6.283); ctx.fill(); ctx.stroke();
      const lg = ctx.createRadialGradient(lx, pTop + 18, 6, lx, pTop + 18, 78);
      lg.addColorStop(0, "rgba(254,240,138,0.22)"); lg.addColorStop(1, "rgba(254,240,138,0)");
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, pTop + 18, 78, 0, 6.283); ctx.fill();
    }

    // 4. Causeway Asphalt Roadway, Center San Marco Marble Plaza & Wet Puddle Sheen
    const rdH = pBot - pTop, midY = (pTop + pBot) * 0.5;
    const rg = ctx.createLinearGradient(0, pTop, 0, pBot);
    rg.addColorStop(0, "#1e293b"); rg.addColorStop(0.5, "#283548"); rg.addColorStop(1, "#172030");
    ctx.fillStyle = rg; ctx.fillRect(0, pTop, w, rdH);
    // Upper & Lower Istrian Cobblestone Sidewalks
    ctx.fillStyle = "#64748b";
    ctx.fillRect(0, pTop, w, 30); ctx.fillRect(0, pBot - 26, w, 26);
    ctx.strokeStyle = "rgba(15,23,42,0.38)"; ctx.lineWidth = 1.4;
    for(let sx = 0; sx < w; sx += 36){
      ctx.beginPath(); ctx.moveTo(sx, pTop); ctx.lineTo(sx, pTop + 30);
      ctx.moveTo(sx, pBot - 26); ctx.lineTo(sx, pBot); ctx.stroke();
    }
    // Italian Highway Lane Markings (`Ponte della Libertà` Double White/Gold Lines)
    ctx.fillStyle = "#facc15"; ctx.fillRect(0, pTop + 33, w, 3); ctx.fillRect(0, pBot - 29, w, 3);
    ctx.fillStyle = "rgba(248,250,252,0.75)";
    for(let dx = 30; dx < w; dx += 84){
      if(Math.abs(dx + 22 - gx) < 118) continue;
      ctx.fillRect(dx, midY - 2, 44, 4);
    }
    // Central Diamond-Patterned San Marco Marble Plaza Crossing
    ctx.save(); ctx.beginPath(); ctx.rect(gx - 108, pTop + 30, 216, rdH - 56); ctx.clip();
    ctx.fillStyle = "#334155"; ctx.fillRect(gx - 108, pTop + 30, 216, rdH - 56);
    ctx.strokeStyle = "rgba(226,232,240,0.22)"; ctx.lineWidth = 1.6;
    for(let k = -8; k <= 8; k++){
      const ox = gx + k * 34;
      ctx.beginPath(); ctx.moveTo(ox - 120, pTop + 30); ctx.lineTo(ox + 120, pBot - 26);
      ctx.moveTo(ox + 120, pTop + 30); ctx.lineTo(ox - 120, pBot - 26); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.2; ctx.strokeRect(gx - 108, pTop + 30, 216, rdH - 56);
    // Creeping Frost Rime Along Sidewalk Curbs & Road Puddles!
    new Array({x:230, y:midY - 46, rx:48, ry:18}, {x:w - 260, y:midY + 48, rx:54, ry:20}, {x:gx - 260, y:midY + 34, rx:40, ry:15}).forEach(pd => {
      ctx.fillStyle = hasGhiaccio ? "rgba(186,230,253,0.42)" : "rgba(56,189,248,0.18)";
      ctx.strokeStyle = "rgba(186,230,253,0.45)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(pd.x, pd.y, pd.rx, pd.ry, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    });

    // 5. Lower Cutaway Stone Quay Wall, Arched Drain Grates & Iron Mooring Bollards
    ctx.fillStyle = "#475569"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.4;
    ctx.fillRect(0, pBot, w, 20); ctx.strokeRect(0, pBot, w, 20);
    for(let mx = 85; mx < w - 60; mx += 195){
      ctx.fillStyle = "#18181b"; ctx.beginPath(); ctx.arc(mx, pBot + 3, 6.5, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(mx + 96, pBot + 12, 7, 3.1416, 6.283); ctx.fill();
    }
    ctx.restore();
  }
  const _preS3InitProps = window.initPart5StageProps;
  window.initPart5StageProps = function(stage){
    if(stage !== 3){ if(_preS3InitProps) _preS3InitProps(stage); return; }
    if(typeof state === "undefined" || !state || typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, pTop = 258, pBot = h - 104;
    const midY = Math.round((pTop + pBot) * 0.5), gx = w * 0.5;
    state.props = new Array(); state.propDebris = new Array();
    const addP = o => state.props.push(Object.assign({ vx:0, vy:0, rot:0, hitFlash:0, isFixed:false }, o));
    // 4 Full-Scale Launchable Italian Highway Vehicles Across Both Causeway Lanes!
    addP({ kind:"p5_veh_alfa",  x:255,       y:midY + 66, r:56, hp:260, maxHp:260, mass:6.2, col:"#dc2626", mat:"metal", rot:0.03,  isKineticVeh:true, kineticHits:0 });
    addP({ kind:"p5_veh_van",   x:w - 285,   y:midY - 62, r:64, hp:330, maxHp:330, mass:7.5, col:"#f8fafc", mat:"metal", rot:3.11,  isKineticVeh:true, kineticHits:0 });
    addP({ kind:"p5_veh_poliz", x:gx + 265,  y:midY + 68, r:58, hp:280, maxHp:280, mass:6.5, col:"#1e293b", mat:"metal", rot:-0.05, isKineticVeh:true, kineticHits:0 });
    addP({ kind:"p5_veh_taxi",  x:gx - 285,  y:midY - 64, r:52, hp:235, maxHp:235, mass:5.6, col:"#eab308", mat:"metal", rot:3.16,  isKineticVeh:true, kineticHits:0 });
    // Centerpiece San Marco Lion Monument, Warm Braziers & Canal Lamps
    addP({ kind:"p5_lion_statue", x:gx, y:pTop + 52, r:34, hp:280, maxHp:280, mass:8.0, col:"#cbd5e1", mat:"stone", isFixed:true });
    addP({ kind:"p5_brazier", x:gx - 128, y:pBot - 52, r:23, hp:110, maxHp:110, mass:2.4, col:"#f97316", mat:"metal" });
    addP({ kind:"p5_brazier", x:gx + 128, y:pTop + 54, r:23, hp:110, maxHp:110, mass:2.4, col:"#f97316", mat:"metal" });
    addP({ kind:"p5_venice_lamp", x:115, y:pTop + 46, r:20, hp:90, maxHp:90, mass:2.2, col:"#fef08a", mat:"metal" });
    addP({ kind:"p5_venice_lamp", x:w - 115, y:pTop + 46, r:20, hp:90, maxHp:90, mass:2.2, col:"#fef08a", mat:"metal" });
  };

  function drawP5FullVehicle(ctx, pr, t, L, W, bodyCol, roofCol, variant){
    const hL = L * 0.5, hW = W * 0.5;
    ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.85)";
    // Ground Shadow & 4 Rubber Tires + Side Mirrors
    ctx.fillStyle = "rgba(0,0,0,0.48)";
    ctx.beginPath(); ctx.roundRect(-hL - 4, -hW + 4, L + 12, W + 8, 16); ctx.fill();
    ctx.fillStyle = "#090d16";
    new Array(-hL + 22, hL - 48).forEach(wx => {
      ctx.fillRect(wx, -hW - 5, 28, 7); ctx.fillRect(wx, hW - 2, 28, 7);
    });
    ctx.fillStyle = bodyCol; ctx.strokeStyle = pr.kineticHits > 0 ? "#facc15" : "#090d16";
    ctx.lineWidth = pr.kineticHits > 0 ? 3.5 : 2.4;
    ctx.fillRect(hL - 48, -hW - 7, 8, 8); ctx.fillRect(hL - 48, hW - 1, 8, 8);
    // Main Sculpted Chassis + Bumpers + Headlight Beams
    ctx.beginPath(); ctx.roundRect(-hL, -hW, L, W, variant === "van" ? 11 : 16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(hL - 5, -hW + 8, 6, W - 16); ctx.fillRect(-hL - 2, -hW + 8, 5, W - 16);
    ctx.fillStyle = "rgba(254,240,138,0.13)";
    ctx.beginPath(); ctx.moveTo(hL, -hW + 10); ctx.lineTo(hL + 68, -hW - 8); ctx.lineTo(hL + 68, hW + 8); ctx.lineTo(hL, hW - 10); ctx.closePath(); ctx.fill();
    // Hood Panel Seams & Windshield / Cabin Glass / Frost Glaze
    ctx.strokeStyle = "rgba(9,13,22,0.45)"; ctx.lineWidth = 1.6;
    ctx.strokeRect(hL - 44, -hW + 7, 36, W - 14);
    const cabX = variant === "van" ? -hL + 10 : -hL + 26;
    const cabW = variant === "van" ? L - 52 : L - 76;
    ctx.fillStyle = "#0f172a";
    ctx.beginPath(); ctx.roundRect(cabX - 6, -hW + 6, cabW + 18, W - 12, 9); ctx.fill();
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath(); ctx.moveTo(cabX + cabW - 2, -hW + 8); ctx.lineTo(cabX + cabW + 14, -hW + 11);
    ctx.lineTo(cabX + cabW + 14, hW - 11); ctx.lineTo(cabX + cabW - 2, hW - 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#0284c7"; ctx.fillRect(cabX - 4, -hW + 10, 12, W - 20);
    ctx.fillStyle = "rgba(224,242,254,0.62)";
    ctx.beginPath(); ctx.moveTo(cabX + cabW + 2, -hW + 11); ctx.lineTo(cabX + cabW + 12, -hW + 24); ctx.lineTo(cabX + cabW + 3, -hW + 28); ctx.closePath(); ctx.fill();
    // Roof Panel + Variant Details (Alfa Shield / Van Ribs / Carabinieri Lightbar / Taxi Sign)
    ctx.fillStyle = roofCol; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(cabX + 6, -hW + 9, cabW - 10, W - 18, 7); ctx.fill(); ctx.stroke();
    if(variant === "alfa"){
      ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(-hL + 10, -4, L - 18, 8);
      ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(hL + 1, -7); ctx.lineTo(hL - 10, 0); ctx.lineTo(hL + 1, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if(variant === "van"){
      ctx.fillStyle = "#15803d"; ctx.fillRect(-hL + 8, -hW + 3, L - 54, 6); ctx.fillRect(-hL + 8, hW - 9, L - 54, 6);
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2;
      for(let rx = cabX + 18; rx < cabX + cabW - 10; rx += 18){ ctx.beginPath(); ctx.moveTo(rx, -hW + 12); ctx.lineTo(rx, hW - 12); ctx.stroke(); }
    } else if(variant === "poliz"){
      ctx.fillStyle = "#dc2626"; ctx.fillRect(-hL + 6, -hW + 3, L - 14, 4); ctx.fillRect(-hL + 6, hW - 7, L - 14, 4);
      const blink = Math.sin(t * 16) > 0;
      ctx.fillStyle = "#0f172a"; ctx.fillRect(-4, -15, 12, 30);
      ctx.fillStyle = blink ? "#38bdf8" : "#1d4ed8"; ctx.fillRect(-2, -13, 8, 11);
      ctx.fillStyle = blink ? "#1d4ed8" : "#60a5fa"; ctx.fillRect(-2, 2, 8, 11);
    } else if(variant === "taxi"){
      ctx.fillStyle = "#18181b"; ctx.fillRect(-8, -11, 14, 22);
      ctx.fillStyle = "#fef08a"; ctx.fillRect(-6, -9, 10, 18);
    }
    ctx.fillStyle = "#fef08a"; ctx.fillRect(hL - 4, -hW + 9, 5, 12); ctx.fillRect(hL - 4, hW - 21, 5, 12);
    ctx.fillStyle = "#ef4444"; ctx.fillRect(-hL - 2, -hW + 9, 4, 12); ctx.fillRect(-hL - 2, hW - 21, 4, 12);
    ctx.restore();
  }
  const _preS3DrawProp = window.drawPart5Prop;
  window.drawPart5Prop = function(ctx, pr){
    const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
    const t = nowMs * 0.001, k = pr && pr.kind;
    if(k === "p5_veh_alfa" || k === "p5_alfa_car"){ drawP5FullVehicle(ctx, pr, t, 166, 76, "#dc2626", "#991b1b", "alfa"); return true; }
    if(k === "p5_veh_van"){   drawP5FullVehicle(ctx, pr, t, 196, 86, "#f1f5f9", "#e2e8f0", "van");   return true; }
    if(k === "p5_veh_poliz"){ drawP5FullVehicle(ctx, pr, t, 172, 78, "#1e293b", "#f8fafc", "poliz"); return true; }
    if(k === "p5_veh_taxi"){  drawP5FullVehicle(ctx, pr, t, 150, 72, "#eab308", "#ca8a04", "taxi");  return true; }
    if(k === "p5_lion_statue"){
      ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.75)";
      ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.roundRect(-36, -24, 76, 52, 8); ctx.fill();
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.roundRect(-34, -24, 68, 48, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#94a3b8"; ctx.strokeRect(-28, -18, 56, 36);
      ctx.fillStyle = "#ca8a04"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(-2, 0, 19, 11, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      new Array(-1, 1).forEach(sd => {
        const wy1 = sd * 18, wy2 = sd * 8;
        ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.moveTo(-4, sd * 5); ctx.lineTo(-19, wy1); ctx.lineTo(6, wy2); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.arc(15, 0, 8, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(-21, 0, 4, 0, 6.283); ctx.fill();
      ctx.restore(); return true;
    }
    if(k === "p5_brazier"){
      ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.85)";
      const wg = ctx.createRadialGradient(0, 0, 6, 0, 0, 56);
      wg.addColorStop(0, "rgba(251,146,60,0.34)"); wg.addColorStop(1, "rgba(251,146,60,0)");
      ctx.fillStyle = wg; ctx.beginPath(); ctx.arc(0, 0, 56, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, 19, 0, 6.283); ctx.fill(); ctx.stroke();
      const flR = 11 + Math.sin(t * 18) * 2.5;
      ctx.fillStyle = "#ea580c"; ctx.beginPath(); ctx.arc(0, 0, flR, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(0, 0, flR * 0.55, 0, 6.283); ctx.fill();
      ctx.restore(); return true;
    }
    if(k === "p5_venice_lamp"){
      ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.85)";
      ctx.fillStyle = "rgba(254,240,138,0.18)"; ctx.beginPath(); ctx.arc(0, 0, 42, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 15, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore(); return true;
    }
    return _preS3DrawProp ? _preS3DrawProp(ctx, pr) : false;
  };
  const _preS3Col = window.applyPart5StageCollision;
  window.applyPart5StageCollision = function(ent, stage){
    if(stage === 3){
      if(!ent || typeof canvas === "undefined") return;
      const w = canvas.width, h = canvas.height, pd = (ent.r || 16) + 2;
      const pTop = 260, pBot = h - 104;
      if(ent.x - pd < 24) ent.x = 24 + pd;
      if(ent.x + pd > w - 24) ent.x = w - 24 - pd;
      if(ent.y - pd < pTop) ent.y = pTop + pd;
      if(ent.y + pd > pBot) ent.y = pBot - pd;
      return;
    }
    if(_preS3Col) _preS3Col(ent, stage);
  };

  const _preS3Step = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_preS3Step) _preS3Step(dt);
    if(typeof state === "undefined" || !state || !state.player || !state.props) return;
    const p = state.player;
    state.props.forEach(pr => {
      if(pr && pr.hp > 0 && pr.kind === "p5_brazier" && Math.hypot(p.x - pr.x, p.y - pr.y) <= 64){
        p._p5Warm = 2.0;
        if((p._p5Freeze || 0) > 0) p._p5Freeze = Math.max(0, p._p5Freeze - dt * 1.8);
        if(p.stamina != null) p.stamina = Math.min(p.maxStamina || 100, p.stamina + 16 * dt);
      }
    });
    if((p._p5Warm || 0) > 0) p._p5Warm = Math.max(0, p._p5Warm - dt);
  };

  const _preS3Bg = window.drawPart5Background;
  window.drawPart5Background = function(ctx, w, h, stage, t){
    if(stage === 3){ drawPart5VeniceStage3(ctx, w, h, t); return; }
    if(_preS3Bg) _preS3Bg(ctx, w, h, stage, t);
  };

  // --- STAGE 3 ENEMIES & BALUSTRADE CLAMP ---
  Object.assign(window.PART5_ENEMY_META, {
    p5_canal_enforcer: { name:"Passione Canal Enforcer",     hp:148, dmg:27, speed:192, r:17, col:"#1e293b" },
    p5_lagoon_sniper:  { name:"Disguised Passione Hitman",   hp:118, dmg:29, speed:156, r:17, col:"#7f1d1d" },
    p5_cryo_brute:     { name:"La Squadra Cryo-Saboteur",    hp:265, dmg:40, speed:132, r:22, col:"#0284c7" },
    p5_rime_shard:     { name:"White Album Rime Construct",  hp:116, dmg:25, speed:226, r:17, col:"#38bdf8" }
  });
  if(window.PART4_ENEMY_META) Object.assign(window.PART4_ENEMY_META, window.PART5_ENEMY_META);

  const _p5FrostPatches = new Array();
  const _preS3Pick = window.pickPart5StageFaction;
  window.pickPart5StageFaction = function(st, arch){
    if(st === 3){
      if(arch === "sniper") return "p5_lagoon_sniper";
      if(arch === "heavy" || arch === "brute") return "p5_cryo_brute";
      if(arch === "rusher") return "p5_rime_shard";
      return Math.random() < 0.62 ? "p5_canal_enforcer" : "p5_rime_shard";
    }
    return _preS3Pick ? _preS3Pick(st, arch) : "p5_switchblade";
  };

  const _preS3EnStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_preS3EnStep) _preS3EnStep(dt);
    if(typeof state === "undefined" || !state || typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, p = state.player;
    // Clamp Stage 3 Vehicles & Props Against Stone Causeway Balustrades!
    (state.props || new Array()).forEach(pr => {
      if(!pr || !pr.kind || pr.kind.indexOf("p5_veh_") !== 0) return;
      const padY = (pr.r || 48) * 0.52, minY = 260 + padY, maxY = h - 104 - padY;
      if(pr.y < minY){ pr.y = minY; if((pr.vy || 0) < 0){ pr.vy = -pr.vy * 0.42; state.shake = Math.max(state.shake || 0, 8); } }
      if(pr.y > maxY){ pr.y = maxY; if((pr.vy || 0) > 0){ pr.vy = -pr.vy * 0.42; state.shake = Math.max(state.shake || 0, 8); } }
      if(pr.x < 54){ pr.x = 54; if((pr.vx || 0) < 0) pr.vx = -pr.vx * 0.42; }
      if(pr.x > w - 54){ pr.x = w - 54; if((pr.vx || 0) > 0) pr.vx = -pr.vx * 0.42; }
    });
    // Cryo-Saboteur Frost Patch Slam & Chill Drain (Countered by Braziers!)
    (state.enemies || new Array()).forEach(en => {
      if(!en || en.hp <= 0 || en.faction !== "p5_cryo_brute") return;
      if((en._frostCd || 0) > 0) en._frostCd = Math.max(0, en._frostCd - dt);
      if((en._p5Strike || 0) > 0.24 && (en._frostCd || 0) <= 0 && _p5FrostPatches.length < 6){
        en._frostCd = 1.4;
        const a = en.angle || 0;
        _p5FrostPatches.push({ x:en.x + Math.cos(a) * 34, y:en.y + Math.sin(a) * 34, r:48, t:0, maxT:4.2 });
      }
    });
    for(let i = _p5FrostPatches.length - 1; i >= 0; i--){
      const fp = _p5FrostPatches[i]; fp.t += dt;
      if(p && (p._p5Warm || 0) <= 0 && Math.hypot(p.x - fp.x, p.y - fp.y) <= fp.r && p.stamina != null){
        p.stamina = Math.max(0, p.stamina - 15 * dt);
      }
      if(fp.t >= fp.maxT) _p5FrostPatches.splice(i, 1);
    }
  };

  const _preS3FrostBg = window.drawPart5Background;
  window.drawPart5Background = function(ctx, w, h, stage, t){
    if(_preS3FrostBg) _preS3FrostBg(ctx, w, h, stage, t);
    if(stage !== 3) return;
    _p5FrostPatches.forEach(fp => {
      const inv = 1 - (fp.t / fp.maxT), aFill = 0.34 * inv, aEdge = 0.65 * inv;
      ctx.save();
      ctx.fillStyle = "rgba(125,211,252," + aFill + ")";
      ctx.strokeStyle = "rgba(224,242,254," + aEdge + ")"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(fp.x, fp.y, fp.r, fp.r * 0.68, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
  };
  const _preS3DrawEn = window.drawPart5EnemyModel;
  window.drawPart5EnemyModel = function(ctx, en){
    const fac = en && en.faction;
    if(fac !== "p5_canal_enforcer" && fac !== "p5_lagoon_sniper" && fac !== "p5_cryo_brute" && fac !== "p5_rime_shard"){
      return _preS3DrawEn ? _preS3DrawEn(ctx, en) : false;
    }
    const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
    const t = nowMs * 0.001;
    const wp = en._p5Walk != null ? en._p5Walk : (en.animPhase || (t * 5));
    const isIdx = (en.x === undefined);
    const wind = !isIdx && ((en.windup || 0) > 0 || (en.attackCd != null && en.attackCd > 0 && en.attackCd < 0.38));
    const sRaw = (en._p5Strike || 0) / 0.30;
    const strk = isIdx ? 0.62 : ((en._p5Strike || 0) > 0 ? Math.sin(sRaw * 3.1416) : 0);
    ctx.save();
    if(fac === "p5_canal_enforcer"){
      const th = wind ? -8 : (strk * 16), tw = wind ? -0.25 : (strk * 0.32);
      drawP5Legs(ctx, wp, 1.0, "#0f172a", wind ? -0.5 : (strk * 1.3));
      // Left Guide Hand on Forward Shaft + Right Drive Hand on Rear Pole Butt!
      drawP5Limb(ctx, 0, -18, 10, -13, 18 + th * 0.65, -3, "#1e293b", "#cbd5e1", "#f1c27d", 8.2, 7.2);
      drawP5Limb(ctx, 0, 18, 5 + th * 0.4, 19, 10 + th, 9, "#1e293b", "#cbd5e1", "#f1c27d", 8.4, 7.4);
      ctx.save(); ctx.translate(10 + th, 9); ctx.rotate(-0.22);
      ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-8, -2.2, 38, 4.4, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.moveTo(29, -2.8); ctx.lineTo(41, 0); ctx.lineTo(29, 2.8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(28, 5.5, 4.5, -1.2, 2.2); ctx.stroke();
      if(strk > 0.16 && !isIdx){
        ctx.fillStyle = "rgba(186,230,253,0.55)";
        ctx.beginPath(); ctx.moveTo(26, -6); ctx.lineTo(52, 0); ctx.lineTo(26, 6); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      drawP5Torso(ctx, 1.0, "#1e293b", "#0f172a", "#94a3b8", "#f8fafc", "#dc2626", tw);
      ctx.fillStyle = "#f1c27d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(5.5, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
      window.drawRandomJoJoNpcHair(ctx, en, { headX:5.5, headR:8.8 });
    } else if(fac === "p5_lagoon_sniper"){
      const kck = (!isIdx && strk > 0.2) ? (-5.0 * strk) : 0, kHalf = kck * 0.5;
      const sway = isIdx ? 0 : (Math.sin(wp * 0.5) * 1.6);
      drawP5Legs(ctx, wp, 1.0, "#18181b", 0);
      // Flaring Trench Coat Tail & Back Belt (Like P2 Corrupt Detective!)
      ctx.fillStyle = "#3b1f14"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(-7, -13);
      ctx.quadraticCurveTo(-18, -16 + sway, -26, -15 + sway);
      ctx.quadraticCurveTo(-23, 0 + sway, -26, 15 + sway);
      ctx.quadraticCurveTo(-18, 16 + sway, -7, 13);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-25, sway); ctx.lineTo(-13, 0); ctx.stroke();
      ctx.fillStyle = "#1c100b"; ctx.fillRect(-13, -12, 4, 24); ctx.strokeRect(-13, -12, 4, 24);
      ctx.fillStyle = "#eab308"; ctx.fillRect(-12.5, -3, 3, 6);
      // Articulated Trench Sleeves & Concealed Passione Carbine
      drawP5Limb(ctx, 0, -18, 14 + kHalf, -10, 22 + kck, -2.5, "#4a2719", "#7f1d1d", "#090d16", 8.0, 7.0);
      drawP5Limb(ctx, 0, 18, 14 + kHalf, 10, 22 + kck, 2.5, "#4a2719", "#7f1d1d", "#090d16", 8.0, 7.0);
      ctx.fillStyle = "#292524"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(15 + kck, -2.8, 18, 5.6, 1.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#475569"; ctx.fillRect(32 + kck, -1.8, 17, 3.6); ctx.strokeRect(32 + kck, -1.8, 17, 3.6);
      ctx.fillStyle = "#eab308"; ctx.fillRect(21 + kck, -4.2, 8, 2.2);
      if(kck < -1.2){ ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(52 + kck, 0, 5.5, 0, 6.283); ctx.fill(); }
      // Trench Coat Shoulders & Storm-Flap Torso
      drawP5Torso(ctx, 1.0, "#4a2719", "#3b1f14", "#78350f", "#e7e5e4", "#991b1b", 0.05);
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(4, 8.5, 2.0, 0, 6.283); ctx.fill();
      // Head + Layered JoJo Hair + Wide-Brimmed Fedora Hat Worn On Top!
      ctx.fillStyle = "#e8b478"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(5.5, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
      window.drawRandomJoJoNpcHair(ctx, en, { headX:5.5, headR:8.8 });
      ctx.fillStyle = "#3b1f14"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(4.6, 0, 9.8, 10.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#991b1b"; ctx.beginPath(); ctx.arc(4.6, 0, 6.8, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#5c3120"; ctx.beginPath(); ctx.ellipse(4.6, 0, 5.8, 5.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    } else if(fac === "p5_cryo_brute"){
      const swP = isIdx ? 0.42 : ((en._p5Strike || 0) > 0 ? (1 - en._p5Strike / 0.30) : 0);
      const wAng = wind ? 1.28 : ((en._p5Strike || 0) > 0 || isIdx ? (1.28 - swP * 2.45) : 0.40);
      const tw = wind ? -0.42 : (swP * 0.55), rch = 21 + strk * 5;
      const ex = 2 + Math.cos(wAng + 0.35) * 15, ey = 16 + Math.sin(wAng + 0.35) * 13;
      const hx = 4 + Math.cos(wAng) * rch, hy = 9 + Math.sin(wAng) * rch;
      drawP5Legs(ctx, wp, 1.18, "#1e293b", strk * 0.6);
      drawP5Limb(ctx, 0, -21.5, 11, -20, 18, -13, "#334155", "#bae6fd", "#0f172a", 10.0, 8.8);
      drawP5Limb(ctx, 0, 21.5, ex, ey, hx, hy, "#334155", "#bae6fd", "#0f172a", 10.4, 9.2);
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(wAng - 0.08);
      ctx.fillStyle = "#334155"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.roundRect(-6, -2.8, 28, 5.6, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#bae6fd"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(10, -3); ctx.lineTo(17, -9); ctx.lineTo(25, -2); ctx.lineTo(29, 4); ctx.lineTo(18, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      if(strk > 0.16 && !isIdx){
        ctx.strokeStyle = "rgba(186,230,253,0.82)"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(4, 2, 42, -1.15, 1.15); ctx.stroke();
      }
      drawP5Torso(ctx, 1.18, "#334155", "#1e293b", "#bae6fd", "#0c4a6e", "#7dd3fc", tw);
      ctx.fillStyle = "#e2a76f"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.arc(6, 0, 10.2, 0, 6.283); ctx.fill(); ctx.stroke();
      window.drawRandomJoJoNpcHair(ctx, en, { headX:6, headR:10.2 });
    } else if(fac === "p5_rime_shard"){
      const ext = wind ? -4 : (strk * 15), spin = t * 4.5;
      // Twin Skate Frost Wake Trails
      new Array(-9, 9).forEach(sy => {
        ctx.strokeStyle = "rgba(186,230,253,0.55)"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(-26, sy); ctx.lineTo(2, sy); ctx.stroke();
      });
      // Twin Articulated Serrated Glacier-Ice Blades
      new Array(-1, 1).forEach(sd => {
        const by0 = sd * 14, by1 = sd * (8 - strk * 5), bx1 = 26 + ext;
        ctx.fillStyle = "#bae6fd"; ctx.strokeStyle = "#0369a1"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(0, by0 - 4); ctx.lineTo(bx1, by1); ctx.lineTo(2, by0 + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      // Faceted Hexagonal Cryo-Crystal Core + Orbiting Rime Mote
      ctx.save(); ctx.rotate(Math.sin(spin) * 0.12);
      ctx.fillStyle = "#38bdf8"; ctx.strokeStyle = "#0c4a6e"; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for(let hIdx = 0; hIdx < 6; hIdx++){
        const ha = hIdx * 1.0472, rx = Math.cos(ha) * 18, ry = Math.sin(ha) * 15;
        if(hIdx === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f0f9ff"; ctx.beginPath(); ctx.arc(4, 0, 7.5, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#0284c7"; ctx.fillRect(7, -4.5, 3.5, 3); ctx.fillRect(7, 1.5, 3.5, 3);
      ctx.restore();
    }
    ctx.restore(); return true;
  };

  // --- PART 5 CUSTOM SNIPER BULLETS ---
  const _p5NpcBullets = new Array(), _p5Shells = new Array();
  let _lastBulDrawMs = -1;

  function hijackP5SniperList(arr, snipers){
    if(!arr) return;
    for(let i = arr.length - 1; i >= 0; i--){
      const pr = arr[i];
      if(!pr || pr.fromPlayer || pr._p5Checked) continue;
      pr._p5Checked = true;
      let shooter = null, bestD = 75;
      snipers.forEach(s => { const dist = Math.hypot(pr.x - s.x, pr.y - s.y); if(dist < bestD){ bestD = dist; shooter = s; } });
      if(shooter){
        const ang = Math.atan2(pr.vy || 0, pr.vx || 1), spd = Math.hypot(pr.vx || 0, pr.vy || 0) || 680;
        const kind = shooter.faction === "p5_lagoon_sniper" ? "carbine" : (shooter.faction === "p5_aisle_silencer" ? "silenced" : "pistol");
        _p5NpcBullets.push({ x:pr.x, y:pr.y, vx:Math.cos(ang) * spd, vy:Math.sin(ang) * spd, ang:ang, dmg:pr.dmg || shooter.dmg || 27, kind:kind, life:pr.life || 1.9 });
        const sAng = ang + 1.45;
        _p5Shells.push({ x:shooter.x + Math.cos(ang) * 18, y:shooter.y + Math.sin(ang) * 18, vx:Math.cos(sAng) * 75, vy:Math.sin(sAng) * 75, rot:0, life:0.75 });
        arr.splice(i, 1);
      }
    }
  }

  const _preBulStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_preBulStep) _preBulStep(dt);
    if(typeof state === "undefined" || !state) return;
    const snipers = (state.enemies || new Array()).filter(e => e && e.hp > 0 && (e.faction === "p5_lagoon_sniper" || e.faction === "p5_aisle_silencer" || e.faction === "p5_gunman"));
    if(snipers.length > 0){
      hijackP5SniperList(state.projectiles, snipers);
      hijackP5SniperList(state.enemyProjectiles, snipers);
    }
    const p = state.player;
    for(let i = _p5Shells.length - 1; i >= 0; i--){
      const sh = _p5Shells[i]; sh.x += sh.vx * dt; sh.y += sh.vy * dt; sh.vx *= 0.9; sh.vy *= 0.9; sh.rot += 14 * dt; sh.life -= dt;
      if(sh.life <= 0) _p5Shells.splice(i, 1);
    }
    for(let i = _p5NpcBullets.length - 1; i >= 0; i--){
      const b = _p5NpcBullets[i]; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if(p && Math.hypot(p.x - b.x, p.y - b.y) <= (p.r || 16) + 7){
        if(typeof hurtPlayer === "function") hurtPlayer(b.dmg, true);
        _p5NpcBullets.splice(i, 1); continue;
      }
      const hitProp = (state.props || new Array()).find(pr => pr && pr.hp > 0 && Math.hypot(pr.x - b.x, pr.y - b.y) <= (pr.r || 22));
      if(hitProp){ hitProp.hp = Math.max(0, hitProp.hp - 12); hitProp.hitFlash = 0.12; _p5NpcBullets.splice(i, 1); continue; }
      if(b.life <= 0) _p5NpcBullets.splice(i, 1);
    }
  };

  const _preBulDrawEn = window.drawPart5EnemyModel;
  window.drawPart5EnemyModel = function(ctx, en){
    const res = _preBulDrawEn ? _preBulDrawEn(ctx, en) : false;
    const nowMs = typeof performance !== "undefined" ? Math.round(performance.now()) : Date.now();
    if(en && en.x !== undefined && nowMs !== _lastBulDrawMs && (_p5NpcBullets.length > 0 || _p5Shells.length > 0)){
      _lastBulDrawMs = nowMs;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      _p5Shells.forEach(sh => {
        ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(sh.rot);
        ctx.fillStyle = "#eab308"; ctx.fillRect(-3, -1.3, 6, 2.6); ctx.restore();
      });
      _p5NpcBullets.forEach(b => {
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.ang);
        if(b.kind === "scalpel"){ ctx.strokeStyle = "rgba(220,38,38,0.55)"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-32, 0); ctx.lineTo(-4, 0); ctx.stroke(); ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.roundRect(-12, -1.8, 13, 3.6, 1.2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(1, -2.2); ctx.lineTo(15, 0.4); ctx.lineTo(3, 3.2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); return; } const isCarb = (b.kind === "carbine"), isSil = (b.kind === "silenced");
        // Tracer Wake Ribbon
        const trG = ctx.createLinearGradient(-44, 0, 4, 0);
        trG.addColorStop(0, "rgba(0,0,0,0)");
        trG.addColorStop(1, isCarb ? "rgba(56,189,248,0.85)" : (isSil ? "rgba(203,213,225,0.55)" : "rgba(251,191,36,0.80)"));
        ctx.strokeStyle = trG; ctx.lineWidth = isCarb ? 3.6 : 2.8;
        ctx.beginPath(); ctx.moveTo(isCarb ? -46 : -30, 0); ctx.lineTo(2, 0); ctx.stroke();
        // Supersonic Mach Shockwave Cone on Stage 3 Marine Carbine!
        if(isCarb){
          ctx.strokeStyle = "rgba(224,242,254,0.68)"; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(-10, -7.5); ctx.lineTo(13, 0); ctx.lineTo(-10, 7.5); ctx.stroke();
        }
        // Brass Casing Base + Pointed Copper/Steel Ogive Rifle/Pistol Bullet
        ctx.fillStyle = isSil ? "#334155" : "#ca8a04"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.roundRect(-6, -2.3, 7, 4.6, 1); ctx.fill(); ctx.stroke();
        ctx.fillStyle = isCarb ? "#e0f2fe" : (isSil ? "#94a3b8" : "#fb923c");
        ctx.beginPath(); ctx.moveTo(1, -2.3); ctx.quadraticCurveTo(9, -2.0, 13, 0); ctx.quadraticCurveTo(9, 2.0, 1, 2.3); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      });
      ctx.restore();
    }
    return res;
  };

  window.firePart5SniperProjectile = function(en){
    if(!en || !en.faction || en.faction.indexOf("p5_") !== 0) return false;
    const a = en.angle || 0, ca = Math.cos(a), sa = Math.sin(a);
    const kind = en.faction === "p5_metallica_colony" ? "scalpel" : (en.faction === "p5_lagoon_sniper" ? "carbine" : (en.faction === "p5_aisle_silencer" ? "silenced" : "pistol"));
    const spd = kind === "carbine" ? 860 : (kind === "silenced" ? 780 : 740);
    en._p5Strike = 0.30; en.recoilTimer = 0.18;
    if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("hit_light"); }catch(e){} }
    _p5NpcBullets.push({
      x:en.x + ca * 34, y:en.y + sa * 34,
      vx:ca * spd, vy:sa * spd, ang:a,
      dmg:en.dmg || 29, kind:kind, life:1.9
    });
    const sAng = a + 1.45;
    _p5Shells.push({
      x:en.x + ca * 18, y:en.y + sa * 18,
      vx:Math.cos(sAng) * 82, vy:Math.sin(sAng) * 82, rot:0, life:0.80
    });
    return true;
  };

  // --- WAVE 15 BOSS: GHIACCIO ---
  if(typeof BOSS_ROSTER !== "undefined" && !BOSS_ROSTER.some(b => b.id === "p5_15")){
    BOSS_ROSTER.push({ id:"p5_15", part:5, wave:15, name:"Ghiaccio (White Album)", hp:1750, dmg:34, speed:248, r:23, color:"#38bdf8", weapon:"white_album" });
  }
  const _ghSpikes = new Array(), _ghTrails = new Array(), _ghShards = new Array(), _ghFx = new Array();
  const _ghTracks = new Array(), _ghSpray = new Array(), _ghIcebergs = new Array();
  function spawnGhIceBurst(x, y, cnt, spd){
    for(let i = 0; i < cnt; i++){
      const a = (i / cnt) * 6.283 + Math.random() * 0.4, v = spd * (0.6 + Math.random() * 0.6);
      _ghSpray.push({ x:x, y:y, vx:Math.cos(a) * v, vy:Math.sin(a) * v, sz:3.8 + Math.random() * 4.5, life:0.52, maxL:0.52 });
    }
  }
  function pushGhPlayerKb(p, ang, force, dur){
    if(!p) return;
    p._ghKbVx = Math.cos(ang) * force; p._ghKbVy = Math.sin(ang) * force; p._ghKbT = dur;
    p.kbVx = p._ghKbVx; p.kbVy = p._ghKbVy;
  }
  window.getGhiaccioMoves = function(en){
    const mv = new Array(
      { id:"p5b_wa_slalom",  label:"WHITE ALBUM: SLALOM SKATE BLITZ & KNOCKBACK!",  windup:0.40 },
      { id:"p5b_wa_freeze",  label:"WHITE ALBUM: FLASH-FREEZE & CRYO-BARRAGE!",     windup:0.46 },
      { id:"p5b_wa_glacier", label:"ABSOLUTE ZERO: COLOSSAL LAYERED ICEBERG!",      windup:0.52 },
      { id:"p5b_wa_weeps",   label:"[PASSIVE] GENTLY WEEPS (-210C) MIRROR AURA!",   windup:0.28 }
    );
    if(en && (en._ghPhase2 || en.hp <= (en.maxHp || 1750) * 0.50)){
      mv.push({ id:"p5b_wa_phase2", label:"[50% PHASE 2] ABSOLUTE ZERO VENICE MAELSTROM!", windup:0.45 });
    }
    return mv;
  };
  // Gently Weeps (`_ghWeepsT`) is NOT in isGhBusy so Ghiaccio stacks it passively with all other moves!
  function isGhBusy(en){
    return !!(en && (en._ghIntro || en._ghSlalom || en._ghGrab || en._ghGlacier || en._ghPhase2Mael));
  }
  const _preGhExec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, m, ang, dist){
    if(!en || en.weapon !== "white_album"){ if(_preGhExec) _preGhExec(en, m, ang, dist); return; }
    if(!m || typeof state === "undefined" || !state.player) return;
    const p = state.player, a = Math.atan2(p.y - en.y, p.x - en.x), p2 = !!en._ghPhase2;
    if(m.id === "p5b_wa_weeps"){
      en._ghWeepsT = p2 ? 8.0 : 6.5; en._ghWeepsShot = 0.45; en._ghHoldT = 0.40; en._ghHoldX = en.x; en._ghHoldY = en.y; en.attackCd = 0.55; en.windup = 0;
      state.shake = 10; _ghFx.push({ kind:"cryo_pillar", x:en.x, y:en.y, t:0, maxT:0.45 });
      if(typeof addFloater === "function") addFloater(en.x, en.y - 42, "GENTLY WEEPS (-210C)!!", "#bae6fd");
      return;
    }
    if(isGhBusy(en) && m.id !== "p5b_wa_phase2"){ en.attackCd = 1.1; en.windup = 0; return; }
    en.attackCd = p2 ? 1.40 : 1.75; en.windup = 0;
    if(m.id === "p5b_wa_phase2"){ if(!en._ghPhase2 && en.hp > en.maxHp * 0.50) return; startGhPhase2Maelstrom(en); return; }
    if(m.id === "p5b_wa_slalom"){
      en._ghSlalom = { t:0, pass:0, maxPass:(p2 ? 4 : 3), passT:0, hitThisPass:false };
    } else if(m.id === "p5b_wa_freeze"){
      en._ghGrab = { t:0, lungeT:0.48, maxT:2.85, ang:a, caught:false, smashed:false, hits:0, hitT:0, brk:0, px:0, py:0 };
    } else if(m.id === "p5b_wa_glacier"){
      en._ghGlacier = { t:0, maxT:2.35, stomped:false, ang:a, ox:en.x, oy:en.y }; _ghIcebergs.push({ x:en.x + Math.cos(a) * 22, y:en.y + Math.sin(a) * 22, ang:a, stage:0, t:0, warnT:0.56, maxT:2.90, dmg:Math.round((en.dmg||34) * 1.15) });
    }
  };
  function startGhPhase2Maelstrom(en){
    const w = typeof canvas !== "undefined" ? canvas.width : 1280, h = typeof canvas !== "undefined" ? canvas.height : 720;
    en._ghPhase2 = true; en._ghPhase2Done = true; en._ghWeepsT = Math.max(en._ghWeepsT || 0, 7.5);
    en._ghPhase2Mael = { t:0, maxT:4.5, cx:w * 0.5, cy:Math.round((260 + (h - 104)) * 0.5), ringIdx:0, diveDone:false };
    if(typeof state !== "undefined" && state) state.shake = 16;
    if(typeof addFloater === "function") addFloater(en.x, en.y - 44, "ABSOLUTE ZERO MAELSTROM!!", "#7dd3fc");
  }
  function stepGhIntroAndPhase2(en, p, w, h, dt){
    if(!en._ghIntroInit){
      en._ghIntroInit = true;
      const fromL = p.x > w * 0.5, startX = fromL ? -90 : (w + 90), stopX = fromL ? 310 : (w - 310);
      const laneY = Math.round((260 + (h - 104)) * 0.5) + 46;
      const car = { kind:"p5_veh_alfa", x:startX, y:laneY, r:56, hp:260, maxHp:260, mass:6.2, col:"#dc2626", mat:"metal", rot:(fromL ? 0 : 3.1416), vx:0, vy:0, hitFlash:0, isFixed:false, isKineticVeh:true, kineticHits:0 };
      if(state.props) state.props.push(car);
      en._ghArmored = false; en._ghIntro = { t:0, car:car, startX:startX, stopX:stopX, laneY:laneY, dir:(fromL ? 1 : -1), hopped:false, armored:false };
    }
    if(en._ghIntro){
      const it = en._ghIntro; it.t += dt; en.attackCd = 2.0; en.windup = 0; en.invuln = 0.2;
      if(it.t < 1.05){
        const k = it.t / 1.05, ease = 1 - (1 - k) * (1 - k), cx = it.startX + (it.stopX - it.startX) * ease;
        if(it.car){ it.car.x = cx; it.car.y = it.laneY; }
        en.x = cx; en.y = it.laneY - 8; en.angle = it.dir > 0 ? 0 : 3.1416;
      } else if(it.t < 1.65){
        if(!it.hopped){ it.hopped = true; state.shake = 10; if(it.car) it.car.rot += it.dir * 0.14; }
        const hk = (it.t - 1.05) / 0.60;
        en.x = it.stopX + it.dir * (hk * 96); en.y = it.laneY - 8 - hk * 48 - Math.sin(hk * 3.1416) * 44;
        en.angle = Math.atan2(p.y - en.y, p.x - en.x);
      } else {
        if(!it.armored){ it.armored = true; en._ghArmored = true; state.shake = 18; _ghFx.push({ kind:"cryo_pillar", x:en.x, y:en.y, t:0, maxT:0.65 }); if(typeof addFloater === "function") addFloater(en.x, en.y - 42, "WHITE ALBUM!!", "#bae6fd"); }
        if(it.t >= 2.30) en._ghIntro = null;
      }
      return true;
    }
    if(en._ghPhase2Mael){
      const ml = en._ghPhase2Mael; ml.t += dt; en.attackCd = 1.8; en.windup = 0;
      if(ml.t < 3.3){
        const orbA = ml.t * 5.6, rad = Math.max(70, 250 - ml.t * 42);
        en.x = Math.max(70, Math.min(w - 70, ml.cx + Math.cos(orbA) * rad));
        en.y = Math.max(275, Math.min(h - 120, ml.cy + Math.sin(orbA) * (rad * 0.55)));
        en.angle = orbA + 1.57; _ghTrails.push({ x:en.x, y:en.y, r:18, life:1.4, maxL:1.4 });
        const wantRing = Math.floor(ml.t / 0.68);
        while(ml.ringIdx < wantRing){
          ml.ringIdx++; state.shake = 9;
          for(let s = 0; s < 8; s++){ const sa = s * 0.7854 + ml.ringIdx * 0.35; _ghShards.push({ x:en.x, y:en.y, vx:Math.cos(sa)*560, vy:Math.sin(sa)*560, ang:sa, dmg:Math.round((en.dmg||34)*0.55), bounces:1, life:1.9 }); }
        }
      } else if(!ml.diveDone){
        ml.diveDone = true; en.x = p.x - 42; en.y = Math.max(275, Math.min(h - 120, p.y)); state.shake = 22;
        const ia = Math.atan2(p.y - en.y, p.x - en.x);
        _ghIcebergs.push({ x:en.x, y:en.y, ang:ia, stage:0, t:0.40, warnT:0.42, maxT:2.50, dmg:Math.round((en.dmg||34) * 1.15) });
      }
      if(ml.t >= ml.maxT) en._ghPhase2Mael = null;
      return true;
    }
    return false;
  }
  
  function stepGhiaccioBoss(dt){
    if(typeof state === "undefined" || !state || !state.player || !state.enemies) return;
    const p = state.player, w = typeof canvas !== "undefined" ? canvas.width : 1280, h = typeof canvas !== "undefined" ? canvas.height : 720;
    if((p._ghFrozenT || 0) > 0){
      p._ghFrozenT = Math.max(0, p._ghFrozenT - dt);
      if(p._ghPinX != null){ p.x = p._ghPinX; p.y = p._ghPinY; }
      p.vx = 0; p.vy = 0; p.dashTimer = 0; p.barrageTimer = 0;
    } else if((p._ghKbT || 0) > 0){
      p._ghKbT = Math.max(0, p._ghKbT - dt); const damp = p._ghKbT / 0.34;
      const vxD = (p._ghKbVx || 0) * damp, vyD = (p._ghKbVy || 0) * damp;
      p.x = Math.max(40, Math.min(w - 40, p.x + vxD * dt)); p.y = Math.max(268, Math.min(h - 112, p.y + vyD * dt));
    }
    for(let i = _ghFx.length - 1; i >= 0; i--){ _ghFx[i].t += dt; if(_ghFx[i].t >= _ghFx[i].maxT) _ghFx.splice(i, 1); }
    for(let i = _ghTracks.length - 1; i >= 0; i--){ _ghTracks[i].life -= dt; if(_ghTracks[i].life <= 0) _ghTracks.splice(i, 1); }
    for(let i = _ghSpray.length - 1; i >= 0; i--){ const sp = _ghSpray[i]; sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.life -= dt; if(sp.life <= 0) _ghSpray.splice(i, 1); }
    for(let i = _ghTrails.length - 1; i >= 0; i--){
      const tr = _ghTrails[i]; tr.life -= dt;
      if((p._p5Warm || 0) <= 0 && Math.hypot(p.x - tr.x, p.y - tr.y) <= tr.r + 10 && p.stamina != null) p.stamina = Math.max(0, p.stamina - 14 * dt);
      if(tr.life <= 0) _ghTrails.splice(i, 1);
    }
    for(let i = _ghIcebergs.length - 1; i >= 0; i--){
      const ib = _ghIcebergs[i]; ib.t += dt;
      if(ib.t >= ib.warnT){
        const wantSt = Math.min(4, Math.floor((ib.t - ib.warnT) / 0.12) + 1);
        while(ib.stage < wantSt){
          ib.stage++; state.shake = 10 + ib.stage * 3;
          if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
          const dist = ib.stage * 58, hitR = 32 + ib.stage * 18, sx = ib.x + Math.cos(ib.ang) * dist, sy = ib.y + Math.sin(ib.ang) * dist;
          spawnGhIceBurst(sx, sy, 10, 210);
          if(!ib.hitPlayer && Math.hypot(p.x - sx, p.y - sy) <= hitR + 16){ ib.hitPlayer = true; if(typeof hurtPlayer === "function") hurtPlayer(ib.dmg); pushGhPlayerKb(p, Math.atan2(p.y - ib.y, p.x - ib.x), 790, 0.34); }
          (state.props || new Array()).forEach(pr => { if(pr && pr.isKineticVeh && Math.hypot(pr.x - sx, pr.y - sy) <= pr.r + hitR){ pr.vx = Math.cos(ib.ang) * 620; pr.vy = Math.sin(ib.ang) * 360; pr.kineticHits = 2; } });
        }
      }
      if(ib.t >= ib.maxT){ spawnGhIceBurst(ib.x + Math.cos(ib.ang) * 130, ib.y + Math.sin(ib.ang) * 130, 18, 240); _ghIcebergs.splice(i, 1); }
    }
    for(let i = _ghShards.length - 1; i >= 0; i--){
      const sh = _ghShards[i]; sh.x += sh.vx * dt; sh.y += sh.vy * dt; sh.life -= dt;
      if((sh.y < 268 || sh.y > h - 112) && sh.bounces > 0){ sh.vy = -sh.vy; sh.ang = Math.atan2(sh.vy, sh.vx); sh.bounces--; }
      if(Math.hypot(p.x - sh.x, p.y - sh.y) <= 22){ if(typeof hurtPlayer === "function") hurtPlayer(sh.dmg, true); spawnGhIceBurst(sh.x, sh.y, 6, 140); sh.life = 0; }
      if(sh.life <= 0) _ghShards.splice(i, 1);
    }
    state.enemies.forEach(en => {
      if(!en || en.hp <= 0 || en.weapon !== "white_album") return;
      if(en._ghArmored === undefined) en._ghArmored = false;
      const dxM = en._ghPrevX != null ? (en.x - en._ghPrevX) : 0, dyM = en._ghPrevY != null ? (en.y - en._ghPrevY) : 0;
      en._realSpd = (en._realSpd || 0) * 0.72 + (Math.hypot(dxM, dyM) / Math.max(0.004, dt)) * 0.28;
      if(en._ghArmored && !en._ghIntro && Math.hypot(dxM, dyM) > 1.8 && _ghTracks.length < 95) _ghTracks.push({ x1:en._ghPrevX, y1:en._ghPrevY, x2:en.x, y2:en.y, ang:Math.atan2(dyM, dxM), life:1.7, maxL:1.7 });
      en._ghPrevX = en.x; en._ghPrevY = en.y;
      en._isSkating = (en._realSpd || 0) > 20 || !!(en._ghSlalom || en._ghPhase2Mael);
      en._skatePh = (en._skatePh || 0) + dt * (en._isSkating ? 7.8 : 2.4);
      if((en._ghWeepsT || 0) > 0 && !en._ghIntro){
        en._ghWeepsT = Math.max(0, en._ghWeepsT - dt);
        (state.projectiles || new Array()).forEach(pr => {
          if(pr && pr.fromPlayer && !pr._weepsRefl && Math.hypot(pr.x - en.x, pr.y - en.y) <= 92){
            pr._weepsRefl = true; pr.fromPlayer = false;
            const ra = Math.atan2(p.y - pr.y, p.x - pr.x), sp = Math.max(660, Math.hypot(pr.vx||0, pr.vy||0) * 1.25);
            pr.vx = Math.cos(ra) * sp; pr.vy = Math.sin(ra) * sp; pr.color = "#7dd3fc";
            _ghFx.push({ kind:"skate_slash", x:pr.x, y:pr.y, ang:ra, t:0, maxT:0.26 }); spawnGhIceBurst(pr.x, pr.y, 8, 170);
          }
        });
        en._ghWeepsShot = (en._ghWeepsShot || 0.7) - dt;
        if(en._ghWeepsShot <= 0 && !en._ghGrab){ en._ghWeepsShot = en._ghPhase2 ? 0.75 : 0.98; const sa = Math.atan2(p.y - en.y, p.x - en.x); _ghShards.push({ x:en.x, y:en.y, vx:Math.cos(sa)*640, vy:Math.sin(sa)*640, ang:sa, dmg:Math.round((en.dmg||34)*0.48), bounces:2, life:1.8 }); }
      }
      if(stepGhIntroAndPhase2(en, p, w, h, dt)) return;
      if(!en._ghPhase2Done && en.hp <= en.maxHp * 0.50 && !isGhBusy(en)){ startGhPhase2Maelstrom(en); return; }
      if(en._ghSlalom){
        const sl = en._ghSlalom; sl.t += dt; sl.passT += dt; en.attackCd = 1.5; en.windup = 0;
        const mvA = Math.atan2(p.y - en.y, p.x - en.x) + Math.sin(sl.passT * 11.5) * 0.65;
        en.angle = mvA; en.x += Math.cos(mvA) * 535 * dt; en.y += Math.sin(mvA) * 535 * dt;
        if(!sl.hitThisPass && Math.hypot(p.x - en.x, p.y - en.y) <= 68){
          sl.hitThisPass = true; state.shake = 16;
          if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
          if(state.effects){ state.effects.push({ type:"stand_m1_strike", x:p.x, y:p.y, tx:p.x, ty:p.y, angle:mvA, dir:1, r:88, heavy:true, color:"#38bdf8", life:0.28, maxLife:0.28 }); }
          _ghFx.push({ kind:"skate_impact", x:p.x, y:p.y, ang:mvA, t:0, maxT:0.38 }); spawnGhIceBurst(p.x, p.y, 14, 250);
          if(typeof hurtPlayer === "function") hurtPlayer(Math.round((en.dmg||34) * 0.72)); pushGhPlayerKb(p, mvA, 720, 0.30);
        }
        if(sl.passT >= 0.56){ sl.passT = 0; sl.pass++; sl.hitThisPass = false; _ghFx.push({ kind:"skate_slash", x:en.x, y:en.y, ang:mvA, t:0, maxT:0.28 }); if(sl.pass >= sl.maxPass) en._ghSlalom = null; }
      } else if(en._ghGrab){
        const gr = en._ghGrab; gr.t += dt; en.attackCd = 1.7; en.windup = 0;
        if(!gr.caught && gr.t < gr.lungeT){
          en.angle = gr.ang; en.x += Math.cos(gr.ang) * 550 * dt; en.y += Math.sin(gr.ang) * 550 * dt;
          if((p.dashTimer || 0) <= 0 && Math.hypot(p.x - en.x, p.y - en.y) <= 56){
            if(typeof window.tryActivePlayerCounter === "function" && window.tryActivePlayerCounter(en.dmg || 34, false)){ en._ghGrab = null; en.stun = 0.9; return; }
            gr.caught = true; gr.t = 0.48; gr.brk = 0; gr.px = p.x; gr.py = p.y; p._ghPinX = p.x; p._ghPinY = p.y; p._ghFrozenT = 2.45; p._ghBreakPct = 0; state.shake = 12; spawnGhIceBurst(p.x, p.y, 12, 170);
          }
        } else if(!gr.caught){ en._ghGrab = null; }
        else {
          en.vx = 0; en.vy = 0; p.x = gr.px; p.y = gr.py; p._ghPinX = gr.px; p._ghPinY = gr.py; p._ghFrozenT = 0.15;
          const a = gr.ang; en.angle = a; en.x = gr.px - Math.cos(a) * 44; en.y = gr.py - Math.sin(a) * 44;
          gr.brk = Math.min(1.0, (gr.brk || 0) + dt * 0.24); p._ghBreakPct = gr.brk;
          if(gr.brk >= 1.0 && !gr.smashed){ p._ghFrozenT = 0; p._ghPinX = null; p._ghBreakPct = 0; en._ghBarraging = false; en._ghGrab = null; en.stun = 1.15; en.x -= Math.cos(a) * 38; en.y -= Math.sin(a) * 38; state.shake = 18; if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} } spawnGhIceBurst(p.x, p.y, 18, 280); if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "BROKEN FREE!!", "#7dd3fc"); return; }
          if(gr.t >= 0.52 && gr.t < 2.38){
            en._ghBarraging = true; gr.hitT = (gr.hitT || 0) - dt;
            if(gr.hitT <= 0){ gr.hitT = 0.085; gr.hits = (gr.hits || 0) + 1; state.shake = 7; const side = (gr.hits % 2 === 0) ? 1 : -1, ox = -Math.sin(a) * (side * 14), oy = Math.cos(a) * (side * 14); if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("barrage"); }catch(e){} } if(state.effects){ state.effects.push({ type:"barrage_hit", x:en.x + Math.cos(a)*26 + ox, y:en.y + Math.sin(a)*26 + oy, tx:p.x + ox*0.6, ty:p.y + oy*0.6, angle:a, heavy:false, color:(side>0?"#f8fafc":"#38bdf8"), life:0.16, maxLife:0.16 }); state.effects.push({ type:"sp_mach_ring", x:p.x + ox*0.5, y:p.y + oy*0.5, angle:a, r:30, color:"#38bdf8", life:0.16, maxLife:0.16 }); } const oldInv = p.invuln || 0; p.invuln = 0; if(typeof hurtPlayer === "function") hurtPlayer(Math.max(2, Math.round((en.dmg||34)*0.08))); p.invuln = Math.max(oldInv, 0.06); }
          } else { en._ghBarraging = false; }
          if(gr.t >= 2.55 && !gr.smashed){ gr.smashed = true; p._ghFrozenT = 0; p._ghPinX = null; p._ghBreakPct = 0; en._ghBarraging = false; state.shake = 22; if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} } if(state.effects){ state.effects.push({ type:"stand_m1_strike", x:p.x, y:p.y, tx:p.x, ty:p.y, angle:a, dir:1, r:92, heavy:true, color:"#38bdf8", life:0.32, maxLife:0.32 }); } _ghFx.push({ kind:"skate_impact", x:p.x, y:p.y, ang:a, t:0, maxT:0.42 }); spawnGhIceBurst(p.x, p.y, 18, 280); const oldInv = p.invuln || 0; p.invuln = 0; if(typeof hurtPlayer === "function") hurtPlayer(Math.round((en.dmg||34)*0.72)); p.invuln = Math.max(oldInv, 0.45); pushGhPlayerKb(p, a, 860, 0.36); }
          if(gr.t >= gr.maxT){ p._ghFrozenT = 0; p._ghPinX = null; p._ghBreakPct = 0; en._ghBarraging = false; en._ghGrab = null; }
        }
      } else if(en._ghGlacier){ const gl = en._ghGlacier; gl.t += dt; en.vx = 0; en.vy = 0; en.angle = gl.ang; if(gl.t >= 0.56 && !gl.stomped){ gl.stomped = true; state.shake = 18; _ghFx.push({ kind:"cryo_pillar", x:en.x + Math.cos(gl.ang)*20, y:en.y + Math.sin(gl.ang)*20, t:0, maxT:0.50 }); spawnGhIceBurst(en.x + Math.cos(gl.ang)*20, en.y + Math.sin(gl.ang)*20, 14, 210); } en.x = gl.ox; en.y = gl.oy; en._realSpd = 0; en._isSkating = false; if(gl.t >= 2.35) en._ghGlacier = null; }
    });
  }
  const _preGhStepAll = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){ if(_preGhStepAll) _preGhStepAll(dt); stepGhiaccioBoss(dt); };
  function drawGhWorldVfx(ctx, en, t){
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const p = (typeof state !== "undefined" && state) ? state.player : null;
    _ghTracks.forEach(tk => { const a = Math.max(0, (tk.life / tk.maxL) * 0.82), nx = -Math.sin(tk.ang) * 7.5, ny = Math.cos(tk.ang) * 7.5; ctx.strokeStyle = "rgba(224,242,254," + a + ")"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.moveTo(tk.x1 + nx, tk.y1 + ny); ctx.lineTo(tk.x2 + nx, tk.y2 + ny); ctx.moveTo(tk.x1 - nx, tk.y1 - ny); ctx.lineTo(tk.x2 - nx, tk.y2 - ny); ctx.stroke(); });
    _ghIcebergs.forEach(ib => {
      const fade = 1 - Math.max(0, (ib.t - (ib.maxT - 0.35)) / 0.35), wk = Math.min(1, ib.t / ib.warnT);
      ctx.save(); ctx.translate(ib.x, ib.y); ctx.rotate(ib.ang); ctx.globalAlpha = Math.max(0, fade);
      // 1. Bird's-Eye Radial Frost Crater, Shrinking Stomp Telegraph & Spiderweb Pavement Cracks!
      const cg = ctx.createRadialGradient(0, 0, 8, 0, 0, 74);
      cg.addColorStop(0, "rgba(224,242,254,0.68)"); cg.addColorStop(0.55, "rgba(56,189,248,0.34)"); cg.addColorStop(1, "rgba(14,165,233,0)");
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, 74 * wk, 0, 6.283); ctx.fill();
      if(ib.stage === 0){
        ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(0, 0, 18 + (1 - wk) * 34, 0, 6.283); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(224,242,254,0.62)"; ctx.lineWidth = 1.8;
      for(let cr = 0; cr < 8; cr++){
        const ca = cr * 0.7854 + 0.2, cl = (38 + (cr % 2) * 18) * wk;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ca) * (cl * 0.55), Math.sin(ca) * (cl * 0.55) + 5); ctx.lineTo(Math.cos(ca) * cl, Math.sin(ca) * cl); ctx.stroke();
      }
      // Forward Ground Frost Wedge
      ctx.fillStyle = "rgba(186,230,253,0.28)";
      ctx.beginPath(); ctx.arc(0, 0, 38 * wk, 1.85, 4.43); ctx.lineTo(255*wk,-106*wk); ctx.lineTo(275*wk,0); ctx.lineTo(255*wk,106*wk); ctx.closePath(); ctx.fill();
      // 2. Layered Iceberg Tiers (Stages 4 -> 1) + 360-Degree Bird's-Eye Ice-Crystal Rosette Base!
      for(let st = ib.stage; st >= 1; st--){
        const bx = st * 54 - 12, span = 22 + st * 22, len = 48 + st * 38;
        new Array(-0.72, -0.32, 0.32, 0.72, 0).forEach(f => {
          const fy = f * span, tipX = bx + len * (f === 0 ? 1.18 : 0.84), tipY = fy * 1.30, hw = 14 + st * 7.5;
          ctx.fillStyle = "rgba(3,105,161,0.78)"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 2.0;
          ctx.beginPath(); ctx.moveTo(bx - 16, fy - hw); ctx.lineTo(tipX, tipY); ctx.lineTo(bx - 16, fy + hw); ctx.lineTo(bx - 30, fy); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = f === 0 ? "rgba(56,189,248,0.85)" : "rgba(14,165,233,0.76)";
          ctx.beginPath(); ctx.moveTo(bx - 14, fy - hw * 0.25); ctx.lineTo(tipX, tipY); ctx.lineTo(bx - 14, fy + hw * 0.88); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "rgba(224,242,254,0.64)"; ctx.beginPath(); ctx.moveTo(bx - 4, fy - hw * 0.12); ctx.lineTo(tipX - 3, tipY); ctx.lineTo(bx + len * 0.35, fy + hw * 0.22); ctx.closePath(); ctx.fill();
        });
      }
      if(ib.stage > 0){
        for(let rs = 0; rs < 11; rs++){
          const ra = 0.75 + (rs / 10) * 4.78, rl = 36 + (rs % 3) * 13;
          const rx = Math.cos(ra) * rl, ry = Math.sin(ra) * rl, pa = ra + 1.5708;
          ctx.fillStyle = (rs % 2 === 0) ? "rgba(56,189,248,0.88)" : "rgba(125,211,252,0.84)";
          ctx.strokeStyle = "#0369a1"; ctx.lineWidth = 1.7;
          ctx.beginPath(); ctx.moveTo(Math.cos(pa) * 12, Math.sin(pa) * 12); ctx.lineTo(rx, ry); ctx.lineTo(-Math.cos(pa) * 12, -Math.sin(pa) * 12); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        for(let sp = 0; sp < 16; sp++){ const sx = (sp * 53 + t * 40) % 245, sy = Math.sin(sp * 2.7 + t * 3) * (28 + sx * 0.36); ctx.fillStyle = (sp % 2 === 0) ? "#e0f2fe" : "#38bdf8"; ctx.beginPath(); ctx.arc(sx, sy, 2.2, 0, 6.283); ctx.fill(); }
      }
      ctx.restore();
    });
    _ghShards.forEach(sh => { ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(sh.ang); ctx.fillStyle = "#38bdf8"; ctx.strokeStyle = "#0c4a6e"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(16,0); ctx.lineTo(-4,-5.5); ctx.lineTo(-12,0); ctx.lineTo(-4,5.5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); });
    if(en && ((en._ghWeepsT || 0) > 0 || en._ghPhase2Mael)){
      const dg = ctx.createRadialGradient(en.x, en.y, 18, en.x, en.y, 88); dg.addColorStop(0, "rgba(186,230,253,0.06)"); dg.addColorStop(1, "rgba(240,249,255,0.48)");
      ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(en.x, en.y, 88, 0, 6.283); ctx.fill();
      for(let i = 0; i < 8; i++){ const ha = t * 4.0 + i * 0.7854; ctx.save(); ctx.translate(en.x + Math.cos(ha)*72, en.y + Math.sin(ha)*54); ctx.rotate(ha + t * 2); ctx.fillStyle = "rgba(224,242,254,0.55)"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8; ctx.beginPath(); for(let v = 0; v < 6; v++){ const va = v * 1.0472; if(v===0) ctx.moveTo(Math.cos(va)*11, Math.sin(va)*11); else ctx.lineTo(Math.cos(va)*11, Math.sin(va)*11); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    }
    if(p && (p._ghFrozenT || 0) > 0){ const bp = p._ghBreakPct || 0; ctx.fillStyle = "rgba(56,189,248,0.48)"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(p.x-24,p.y+18); ctx.lineTo(p.x-18,p.y-24); ctx.lineTo(p.x,p.y-34); ctx.lineTo(p.x+19,p.y-22); ctx.lineTo(p.x+24,p.y+18); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#090d16"; ctx.fillRect(p.x-36,p.y-48,72,8); ctx.fillStyle = "#38bdf8"; ctx.fillRect(p.x-35,p.y-47,70*Math.min(1,bp),6); ctx.fillStyle = "#f0f9ff"; ctx.font = "900 8px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.fillText("MASH TO BREAK!", p.x, p.y - 53); }
    _ghSpray.forEach(sp => { const a = Math.max(0, sp.life / sp.maxL); ctx.fillStyle = "rgba(224,242,254," + a + ")"; ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.sz * a, 0, 6.283); ctx.fill(); });
    _ghFx.forEach(f => { const k = f.t / f.maxT, inv = 1 - k; ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.ang || 0); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = (f.kind === "skate_impact" ? 14 : 9) * inv; ctx.beginPath(); ctx.arc(0, 0, (f.kind === "skate_impact" ? 52 : 24) + k * 54, f.kind === "cryo_pillar" ? 0 : -1.3, f.kind === "cryo_pillar" ? 6.283 : 1.3); ctx.stroke(); ctx.restore(); });
    ctx.restore();
  }
  function drawWaSkateArm(ctx, sd, u, br, skating, grabCock, barr, stompP){
    let ex, ey, hx, hy;
    if(barr){
      const pPh = performance.now() * 0.048 + (sd === 1 ? 0 : 3.1416), punch = Math.sin(pPh) * 11;
      ex = 10 + punch * 0.4; ey = sd * 16; hx = 24 + punch; hy = sd * 7;
    } else if(stompP > 0){
      // Stomp Windup (0..1: Raise Both Arms Wide & High) -> Slam (>1: Drive Arms Forward & Wide!)
      if(stompP <= 1){
        ex = 2 - stompP * 7; ey = sd * (21 + stompP * 6);
        hx = 8 - stompP * 11; hy = sd * (18 + stompP * 11);
      } else {
        const sm = Math.min(1, (stompP - 1) * 4);
        ex = -5 + sm * 17; ey = sd * (27 - sm * 5);
        hx = -3 + sm * 24; hy = sd * (29 - sm * 11);
      }
    } else if(grabCock){
      if(sd === -1){ ex = 12; ey = -16; hx = 22; hy = -4; } else { ex = -8; ey = 25; hx = -2; hy = 27; }
    } else if(skating){
      if(u >= 0){ ex = 3 + u * 11; ey = sd * (24.5 - u * 7.5); hx = 13 + u * 9.5; hy = sd * (21.5 - u * 26.5); }
      else { const b = -u; ex = 3 - b * 16; ey = sd * (24.5 + b * 2.0); hx = 13 - b * 39; hy = sd * (21.5 + b * 5.5); }
    } else {
      ex = 9 + br * 1.5; ey = sd * (20 + br * 1.2); hx = 16 + br * 2; hy = sd * (12.5 + br);
    }
    drawP5Limb(ctx, -1, sd * 19, ex, ey, hx, hy, "#f8fafc", "#38bdf8", "#dbeafe", 8.8, 7.8);
    ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc((ex + hx) * 0.5, (ey + hy) * 0.5, 2.5, 0, 6.283); ctx.fill();
    if((grabCock && sd === 1) || (stompP > 0.2 && stompP <= 1)){ ctx.fillStyle = "rgba(56,189,248,0.55)"; ctx.beginPath(); ctx.arc(hx, hy, 6.5, 0, 6.283); ctx.fill(); }
  }
  window.drawGhiaccioBossModel = function(ctx, en, isPortrait){
    const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
    const t = nowMs * 0.001;
    if(!isPortrait && en) drawGhWorldVfx(ctx, en, t);
    ctx.save();
    if(!isPortrait && en && !en._ghArmored){
      drawP5Legs(ctx, 0.5, 1.0, "#1e293b", 0.3);
      ctx.fillStyle = "#dc2626"; ctx.fillRect(10, -13, 7, 5); ctx.fillRect(4, 8, 7, 5);
      drawP5Limb(ctx, 0, -17, 10, -12, 16, -5, "#f8fafc", "#2563eb", "#f1c27d", 8.0, 7.0);
      drawP5Limb(ctx, 0, 17, 10, 12, 16, 5, "#f8fafc", "#2563eb", "#f1c27d", 8.0, 7.0);
      drawP5Torso(ctx, 1.0, "#f8fafc", "#dbeafe", "#2563eb", "#1e293b", "#2563eb", 0);
      ctx.fillStyle = "#f1c27d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(6, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7dd3fc"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(4.2, 0, 9.2, 0.45, 5.83); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.0; ctx.strokeRect(11.2, -6.2, 3.0, 5.2); ctx.strokeRect(11.2, 1.0, 3.0, 5.2);
      ctx.restore(); return;
    }
    const ph = (en && en._skatePh != null) ? en._skatePh : (t * 3.2);
    const skating = isPortrait ? false : !!(en && en._isSkating);
    const sk = skating ? Math.sin(ph) : 0, br = !skating ? Math.sin(ph) : 0;
    const grabCock = (!isPortrait && en && en._ghGrab && en._ghGrab.caught && en._ghGrab.t >= 2.38 && !en._ghGrab.smashed) ? 1 : 0; const barr = (!isPortrait && en && en._ghBarraging); const stompP = (!isPortrait && en && en._ghGlacier) ? (en._ghGlacier.t < 0.56 ? (en._ghGlacier.t / 0.56) : (1 + (en._ghGlacier.t - 0.56))) : 0;
    if(skating){ ctx.translate(2, sk * 6.2); }
    new Array(-1, 1).forEach(sd => {
      const push = skating ? (sd === 1 ? sk : -sk) : 0, kick = Math.max(0, -push);
      let fx = skating ? (7 + push * 13 - kick * 6) : (4 + br * 1.2), fy = skating ? (sd * (11 + kick * 13)) : (sd * 13.5); if(stompP > 0 && sd === 1){ if(stompP <= 1){ fx = 2 - stompP * 9; fy = 14 + stompP * 7; } else { const sm = Math.min(1, (stompP - 1) * 5); fx = -7 + sm * 29; fy = 21 - sm * 10; } }
      drawP5Limb(ctx, -2, sd * 10, (fx - 2) * 0.5, (sd * 10 + fy) * 0.5 + sd * 2, fx, fy, "#e2e8f0", "#7c3aed", "#f8fafc", 8.6, 7.6);
      ctx.save(); ctx.translate(fx, fy); ctx.rotate(skating ? (sd * 0.16 - kick * sd * 0.58) : (sd * 0.34));
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 4.4; ctx.beginPath(); ctx.moveTo(-17, 0); ctx.lineTo(18, 0); ctx.stroke();
      ctx.strokeStyle = "#f1f5f9"; ctx.lineWidth = 2.4; ctx.stroke();
      const bSc = (stompP > 0 && stompP <= 1 && sd === 1) ? (1 + stompP * 0.35) : 1; ctx.scale(bSc, bSc); if(bSc > 1.05){ ctx.fillStyle = "rgba(56,189,248,0.45)"; ctx.beginPath(); ctx.arc(0, 0, 12, 0, 6.283); ctx.fill(); } ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-8, -4.2, 15, 8.4, 4); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    // Draw Rear/Idle Arms Under Torso, and Lead Crossover Arm ON TOP of Torso So It Never Disappears!
    const uL = sk, uR = -sk;
    if(!skating || uL <= 0) drawWaSkateArm(ctx, -1, uL, br, skating, grabCock, barr, stompP);
    if(!skating || uR <= 0) drawWaSkateArm(ctx, 1,  uR, br, skating, grabCock, barr, stompP);
    ctx.save(); ctx.rotate(skating ? (-sk * 0.28) : (br * 0.04));
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.1; ctx.beginPath(); ctx.roundRect(-13, -20.5, 25, 41, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#38bdf8"; new Array(-12, -4, 4, 12).forEach(ry => { ctx.beginPath(); ctx.roundRect(-8, ry - 1.8, 13, 3.6, 1.8); ctx.fill(); });
    new Array(-1, 1).forEach(sd => {
      ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(-1.5, sd * 19.2, 7.8, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7c3aed"; ctx.beginPath(); ctx.arc(-1.5, sd * 20.2, 3.8, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
    if(skating && uL > 0) drawWaSkateArm(ctx, -1, uL, br, skating, grabCock, barr, stompP);
    if(skating && uR > 0) drawWaSkateArm(ctx, 1,  uR, br, skating, grabCock, barr, stompP);
    const hShift = skating ? 8.5 : (6.5 + br * 0.8);
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.arc(hShift, 0, 9.6, 0, 6.283); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      const ey = sd * 8.2;
      ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(hShift - 5, ey * 0.6); ctx.lineTo(hShift - 10, ey * 1.38); ctx.lineTo(hShift + 1, ey * 0.95); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.moveTo(hShift - 4.5, ey * 0.72); ctx.lineTo(hShift - 8, ey * 1.18); ctx.lineTo(hShift - 0.8, ey * 0.92); ctx.closePath(); ctx.fill();
    });
    ctx.fillStyle = "#d99b66"; ctx.beginPath(); ctx.ellipse(hShift + 5.6, 0, 3.8, 5.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 1.7; ctx.strokeRect(hShift + 5.0, -5.0, 2.6, 4.2); ctx.strokeRect(hShift + 5.0, 0.8, 2.6, 4.2);
    ctx.strokeStyle = "#ec4899"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(hShift - 8, 0); ctx.lineTo(hShift + 4, 0); ctx.arc(hShift + 4, 0, 2.4, 0, 4.8); ctx.stroke();
    ctx.restore();
  };

  const _preGhHoldStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(typeof state !== "undefined" && state && state.enemies){
      state.enemies.forEach(e => {
        if(!e || e.hp <= 0 || e.weapon !== "white_album") return;
        if(e._ghGlacier){ e.x = e._ghGlacier.ox; e.y = e._ghGlacier.oy; }
        else if((e._ghHoldT || 0) > 0 && e._ghHoldX != null){ e.x = e._ghHoldX; e.y = e._ghHoldY; }
        e._wasBusy = !!(e._ghSlalom || e._ghGrab);
      });
    }
    if(_preGhHoldStep) _preGhHoldStep(dt);
    if(typeof state === "undefined" || !state || !state.enemies) return;
    state.enemies.forEach(e => {
      if(!e || e.hp <= 0 || e.weapon !== "white_album") return;
      const nowBusy = !!(e._ghSlalom || e._ghGrab);
      if(e._wasBusy && !nowBusy && (e.stun || 0) <= 0){ e._ghHoldT = 0.55; e._ghHoldX = e.x; e._ghHoldY = e.y; }
      if(e._ghGlacier){ e.x = e._ghGlacier.ox; e.y = e._ghGlacier.oy; e._realSpd = 0; e._isSkating = false; }
      else if((e._ghHoldT || 0) > 0){
        e._ghHoldT = Math.max(0, e._ghHoldT - dt);
        e.x = e._ghHoldX; e.y = e._ghHoldY; e.vx = 0; e.vy = 0; e._realSpd = 0; e._isSkating = false;
      } else if(_ghIcebergs.length > 0){
        const ib = _ghIcebergs[0], ca = Math.cos(ib.ang), sa = Math.sin(ib.ang);
        const rx = e.x - ib.x, ry = e.y - ib.y, fwd = rx * ca + ry * sa, lat = -rx * sa + ry * ca;
        if(fwd > 15 && fwd < 255 && Math.abs(lat) < 72){
          const pushS = (lat >= 0 ? 1 : -1) * 240 * dt;
          e.x += -sa * pushS; e.y += ca * pushS;
        }
      }
    });
  };
  if(!window._ghBreakListener && typeof window !== "undefined"){
    window._ghBreakListener = true;
    const bumpBreak = () => {
      if(typeof state === "undefined" || !state || !state.enemies) return;
      const gh = state.enemies.find(e => e && e.hp > 0 && e.weapon === "white_album" && e._ghGrab && e._ghGrab.caught);
      if(gh && gh._ghGrab){ gh._ghGrab.brk = Math.min(1.0, (gh._ghGrab.brk || 0) + 0.19); state.shake = Math.max(state.shake || 0, 5); }
    };
    window.addEventListener("keydown", e => { if(!e.repeat) bumpBreak(); });
    window.addEventListener("mousedown", () => bumpBreak());
  }

  
  // --- STAGE 4: SARDINIA COSTA SMERALDA ---
  const _aero = { x:260, y:100, ang:0, ph:0, lastT:0, strafeCd:4.2, run:null, tracers:new Array(), blasts:new Array() };
  function drawSardCragCluster(ctx, cx, cy, sc, seed){
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
    ctx.fillStyle = "rgba(15,23,42,0.34)"; ctx.beginPath(); ctx.ellipse(4, 14, 58, 18, 0, 0, 6.283); ctx.fill();
    new Array({ox:-28, oy:6, w:34, h:42, c:"#94a3b8"}, {ox:24, oy:8, w:32, h:38, c:"#64748b"}, {ox:0, oy:2, w:46, h:56, c:"#cbd5e1"}).forEach(rk => {
      ctx.fillStyle = rk.c; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(rk.ox - rk.w, rk.oy + 12); ctx.lineTo(rk.ox - rk.w * 0.65, rk.oy - rk.h * 0.72);
      ctx.lineTo(rk.ox + 4, rk.oy - rk.h); ctx.lineTo(rk.ox + rk.w * 0.75, rk.oy - rk.h * 0.58);
      ctx.lineTo(rk.ox + rk.w, rk.oy + 12); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(248,250,252,0.42)";
      ctx.beginPath(); ctx.moveTo(rk.ox - rk.w * 0.55, rk.oy - rk.h * 0.68); ctx.lineTo(rk.ox + 4, rk.oy - rk.h); ctx.lineTo(rk.ox + 8, rk.oy - 4); ctx.closePath(); ctx.fill();
    });
    ctx.restore();
  }
  function drawPart5SardiniaStage4(ctx, w, h, t){
    ctx.save();
    const pTop = 256, pBot = h - 102, plH = pBot - pTop;
    // 1. Mediterranean Azure Sky, Shaded Anime Cumulus Clouds & Emerald Cove Peninsula (`image_5wL9Mp`)
    const sky = ctx.createLinearGradient(0, 0, 0, 162);
    sky.addColorStop(0, "#0369a1"); sky.addColorStop(0.55, "#38bdf8"); sky.addColorStop(1, "#e0f2fe");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, 166);
    new Array(140, 470, 820, 1190).forEach((cx0, idx) => {
      const cx = ((cx0 + t * 12) % (w + 220)) - 110, cy = 42 + (idx % 2) * 20;
      ctx.fillStyle = "#bae6fd"; ctx.beginPath(); ctx.ellipse(cx, cy + 7, 48, 13, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(cx - 18, cy + 2, 16, 0, 6.283); ctx.arc(cx + 2, cy - 4, 22, 0, 6.283); ctx.arc(cx + 24, cy + 3, 15, 0, 6.283); ctx.fill();
    });
    // Left Costa Smeralda Bay, Sandy Cove Spit & Rolling Green Hills
    const bay = ctx.createLinearGradient(0, 102, 0, 190);
    bay.addColorStop(0, "#0284c7"); bay.addColorStop(0.6, "#06b6d4"); bay.addColorStop(1, "#67e8f9");
    ctx.fillStyle = bay; ctx.fillRect(0, 104, w * 0.52, 82);
    ctx.fillStyle = "#fde68a"; ctx.beginPath(); ctx.moveTo(0, 154); ctx.quadraticCurveTo(w * 0.18, 144, w * 0.36, 164); ctx.lineTo(0, 174); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#4d7c0f"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, 196); ctx.quadraticCurveTo(w * 0.22, 148, w * 0.46, 126); ctx.quadraticCurveTo(w * 0.72, 86, w, 68); ctx.lineTo(w, 260); ctx.lineTo(0, 260); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Distant Coastal Villa & Winding Cliffside Asphalt Highway + Guardrail (`image_5wL9Mp` & `image_YZsG64`)
    ctx.fillStyle = "#f5f5f4"; ctx.fillRect(w * 0.27, 134, 34, 18);
    ctx.fillStyle = "#9a3412"; ctx.beginPath(); ctx.moveTo(w * 0.27 - 4, 134); ctx.lineTo(w * 0.27 + 17, 123); ctx.lineTo(w * 0.27 + 38, 134); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#64748b"; ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 218); ctx.quadraticCurveTo(w * 0.28, 176, w * 0.58, 204); ctx.lineTo(w * 0.54, 236); ctx.quadraticCurveTo(w * 0.26, 208, 0, 248); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Weathered Sardinian Dry-Stone Terrace & Towering Jagged Crag Outcrops (`where Risotto fights Doppio!`)
    const swX = Math.round(w * 0.56);
    ctx.fillStyle = "#a8a29e"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(swX, 178); ctx.lineTo(w, 152); ctx.lineTo(w, 236); ctx.lineTo(swX, 246); ctx.closePath(); ctx.fill(); ctx.stroke();
    for(let r = 0; r < 3; r++){ const ry = 186 + r * 18; ctx.beginPath(); ctx.moveTo(swX, ry + 8); ctx.lineTo(w, ry - 12); ctx.stroke(); }
    drawSardCragCluster(ctx, w * 0.49, 224, 0.85, 1);
    drawSardCragCluster(ctx, w * 0.74, 232, 1.05, 2);
    drawSardCragCluster(ctx, w * 0.91, 226, 1.15, 3);
    const sgX = Math.round(w * 0.41);
    ctx.fillStyle = "#334155"; ctx.fillRect(sgX - 2, 182, 4, 42);
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(sgX, 180, 10, 0, 6.283); ctx.fill(); ctx.stroke();
    // 2. Rugged Stratified Sardinian Cliff-Bluff Rock, Dusty Scree, Iron-Sand Veins & Wild Maquis Tufts!
    const rg = ctx.createLinearGradient(0, pTop, 0, pBot);
    rg.addColorStop(0, "#cbd5e1"); rg.addColorStop(0.45, "#bfc8d4"); rg.addColorStop(1, "#94a3b8");
    ctx.fillStyle = rg; ctx.fillRect(0, pTop, w, plH);
    // Natural Layered Rock Shelves & Streaked Dark Iron-Sand Fissures (`image_YZsG64` & `image_Z2n8j8` Ground!)
    for(let sh = 0; sh < 14; sh++){
      const sx = ((sh * 197) % (w - 80)) + 20, sy = pTop + 26 + ((sh * 89) % (plH - 52)), sw = 85 + (sh % 4) * 38;
      ctx.fillStyle = (sh % 2 === 0) ? "rgba(241,245,249,0.45)" : "rgba(100,116,139,0.26)";
      ctx.beginPath(); ctx.moveTo(sx - sw * 0.5, sy); ctx.lineTo(sx - sw * 0.15, sy - 9); ctx.lineTo(sx + sw * 0.5, sy - 3); ctx.lineTo(sx + sw * 0.25, sy + 8); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(30,41,59,0.52)"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(sx - sw * 0.42, sy + 5); ctx.lineTo(sx - 6, sy + 1); ctx.lineTo(sx + sw * 0.36, sy + 6); ctx.stroke();
    }
    // Organic Irregular Wild Coastal Grass & Pebble Clusters Along Upper/Lower Bluff Edges (No Polka-Dots!)
    for(let cl = 0; cl < 22; cl++){
      const gx0 = cl * Math.ceil(w / 21), topY = pTop + 4 + (cl % 3) * 5, botY = pBot - 4 - (cl % 3) * 5;
      ctx.fillStyle = (cl % 2 === 0) ? "#4d7c0f" : "#65a30d";
      ctx.beginPath(); ctx.ellipse(gx0, topY, 26 + (cl % 3) * 9, 8 + (cl % 2) * 4, 0.08, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.ellipse(gx0 + 14, botY, 28 + (cl % 3) * 8, 9 + (cl % 2) * 4, -0.06, 0, 6.283); ctx.fill();
    }
    // Jagged 3D Lower Cliff Escarpment Dropping Into Deep Foaming Sea Below!
    ctx.fillStyle = "#0369a1"; ctx.fillRect(0, pBot + 8, w, h - pBot - 8);
    ctx.fillStyle = "rgba(186,230,253,0.45)";
    for(let fm = 0; fm < w; fm += 110){ ctx.beginPath(); ctx.ellipse(fm + 45 + Math.sin(t * 2.2 + fm) * 8, pBot + 54, 42, 6, 0, 0, 6.283); ctx.fill(); }
    ctx.fillStyle = "#475569"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, pBot);
    for(let cx = 0; cx <= w + 40; cx += 44){
      const dip = 22 + ((cx * 17) % 24);
      ctx.lineTo(cx, pBot + dip);
    }
    ctx.lineTo(w, pBot); ctx.closePath(); ctx.fill(); ctx.stroke();

    // 3. Smooth 60/144-FPS AEROSMITH Strafing Lane, Blazing Tracer Streams, Bomb Cratering & Anime Crimson Model!
    stepSmoothAerosmith(w, h, t);
    if(_aero.run){
      const rn = _aero.run, pulse = 0.18 + Math.sin(t * 24) * 0.07;
      ctx.save(); ctx.translate(rn.x, rn.y); ctx.rotate(rn.ang);
      if(rn.t < rn.warnT){
        const k = rn.t / rn.warnT;
        ctx.fillStyle = "rgba(220,38,38," + pulse + ")"; ctx.fillRect(-560, -32, 1120, 64);
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.setLineDash(new Array(14, 8));
        ctx.strokeRect(-560, -32, 1120, 64); ctx.setLineDash(new Array());
        // Sweeping Green CO2 Radar Ping Circle!
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, 0, 18 + k * 54, 0, 6.283); ctx.stroke();
      }
      ctx.restore();
    }
    _aero.tracers.forEach(tr => {
      const a = Math.max(0, tr.life / tr.maxL);
      ctx.save(); ctx.translate(tr.x, tr.y); ctx.rotate(tr.ang);
      ctx.strokeStyle = "rgba(253,224,71," + a + ")"; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(8, 0); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255," + a + ")"; ctx.beginPath(); ctx.arc(6, 0, 2.5, 0, 6.283); ctx.fill();
      ctx.restore();
    });
    _aero.blasts.forEach(bl => {
      const k = bl.t / bl.maxT, inv = 1 - k;
      ctx.fillStyle = "rgba(249,115,22," + (0.55 * inv) + ")"; ctx.beginPath(); ctx.arc(bl.x, bl.y, 16 + k * 52, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "rgba(254,240,138," + inv + ")"; ctx.lineWidth = 4 * inv; ctx.stroke();
    });
    drawAnimeAerosmithPlane(ctx, _aero.x, _aero.y, _aero.ang, t, !!(_aero.run && _aero.run.t >= _aero.run.warnT));
    ctx.restore();
  }
  function drawAnimeAerosmithPlane(ctx, x, y, ang, t, firing){
    ctx.save();
    ctx.fillStyle = "rgba(15,23,42,0.24)"; ctx.beginPath(); ctx.ellipse(x + 18, y + 88, 34, 13, ang, 0, 6.283); ctx.fill();
    ctx.translate(x, y); ctx.rotate(ang);
    // Wingtip Vapor Contrails & Twin Tall Crimson-Silver Tail Fins (`image_CpHCD1.png`!)
    ctx.strokeStyle = "rgba(255,255,255,0.48)"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-14, -36); ctx.lineTo(-64, -36); ctx.moveTo(-14, 36); ctx.lineTo(-64, 36); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      // Inverted Gull Wings: Silver Shoulder Intake -> Inner Crimson Wing -> Silver Bend -> Swept Crimson Tip + Silver Cap!
      ctx.fillStyle = "#b91c1c"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(8, sd * 6); ctx.lineTo(2, sd * 19); ctx.lineTo(-10, sd * 37); ctx.lineTo(-17, sd * 35); ctx.lineTo(-6, sd * 17); ctx.lineTo(-4, sd * 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(3, sd * 8, 4.6, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillRect(-3, sd * 17 - 2, 7, 4); ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(-13, sd * 36, 2.8, 0, 6.283); ctx.fill();
      // Underwing Dark-Steel Machine-Gun Pods + Blazing Muzzle Cones When Strafing!
      ctx.fillStyle = "#1e293b"; ctx.fillRect(4, sd * 13 - 2.2, 13, 4.4);
      if(firing){ ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.moveTo(17, sd * 13 - 3.5); ctx.lineTo(32, sd * 13); ctx.lineTo(17, sd * 13 + 3.5); ctx.closePath(); ctx.fill(); }
      // Twin Tall Rear Crimson/Silver Tail Stabilizers With Gold Stripe
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(-25, sd * 7 - 2.2, 10, 4.4); ctx.strokeRect(-25, sd * 7 - 2.2, 10, 4.4);
      ctx.fillStyle = "#dc2626"; ctx.fillRect(-31, sd * 9 - 2, 7, 4); ctx.fillStyle = "#eab308"; ctx.fillRect(-23, sd * 7 - 1, 6, 1.8);
    });
    // Central Gold Belly Bomb + Segmented Ribbed Crimson Fuselage & Gold Bubble Canopy!
    ctx.fillStyle = "#ca8a04"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(2, 0, 8, 3.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#b91c1c"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.ellipse(-1, 0, 23, 8.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#7f1d1d"; ctx.lineWidth = 1.6;
    new Array(-12, -5, 3, 10).forEach(rx => { ctx.beginPath(); ctx.moveTo(rx, -7); ctx.lineTo(rx, 7); ctx.stroke(); });
    // Gold-Framed Glass Bubble Cockpit + Silver-Gold Grinning Nose Cone + Smooth Blurred Gold Propeller!
    ctx.fillStyle = "#bae6fd"; ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(-1, 0, 8.5, 4.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#eab308"; ctx.beginPath(); ctx.arc(20, 0, 5.4, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(253,224,71,0.26)"; ctx.beginPath(); ctx.ellipse(25.5, 0, 3.2, 16, 0, 0, 6.283); ctx.fill();
    const pSpan = Math.sin(t * 48) * 15;
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(25.5, -pSpan); ctx.lineTo(25.5, pSpan); ctx.stroke();
    ctx.restore();
  }
  function stepSmoothAerosmith(w, h, t){
    const dt = _aero.lastT > 0 ? Math.min(0.05, Math.max(0.001, t - _aero.lastT)) : 0.016;
    _aero.lastT = t;
    const p = (typeof state !== "undefined" && state) ? state.player : null;
    for(let i = _aero.blasts.length - 1; i >= 0; i--){ _aero.blasts[i].t += dt; if(_aero.blasts[i].t >= _aero.blasts[i].maxT) _aero.blasts.splice(i, 1); }
    for(let i = _aero.tracers.length - 1; i >= 0; i--){
      const tr = _aero.tracers[i]; tr.x += tr.vx * dt; tr.y += tr.vy * dt; tr.life -= dt;
      const hitB = (state && state.props || new Array()).find(pr => pr && pr.hp > 0 && pr.kind === "p5_sard_boulder" && Math.hypot(pr.x - tr.x, pr.y - tr.y) <= 42);
      if(hitB){ hitB.hitFlash = 0.08; _aero.tracers.splice(i, 1); continue; }
      if(p && Math.hypot(p.x - tr.x, p.y - tr.y) <= 22){ if(typeof hurtPlayer === "function") hurtPlayer(12, true); _aero.tracers.splice(i, 1); continue; }
      if(tr.life <= 0) _aero.tracers.splice(i, 1);
    }
    if(_aero.run){
      const rn = _aero.run; rn.t += dt; const ca = Math.cos(rn.ang), sa = Math.sin(rn.ang);
      if(rn.t < rn.warnT){
        const tx = rn.x - ca * 560, ty = rn.y - sa * 560;
        _aero.x += (tx - _aero.x) * Math.min(1, dt * 4.5); _aero.y += (ty - _aero.y) * Math.min(1, dt * 4.5); _aero.ang = rn.ang;
      } else {
        rn.prog += 1180 * dt; _aero.x = rn.x + ca * (-560 + rn.prog); _aero.y = rn.y + sa * (-560 + rn.prog); _aero.ang = rn.ang;
        rn.fireT -= dt;
        if(rn.fireT <= 0 && rn.prog < 1080){
          rn.fireT = 0.045; const nx = -sa, ny = ca;
          new Array(-13, 13).forEach(off => { _aero.tracers.push({ x:_aero.x + ca*24 + nx*off, y:_aero.y + sa*24 + ny*off, vx:ca*1550, vy:sa*1550, ang:rn.ang, life:0.36, maxL:0.36 }); });
        }
        if(!rn.bombed && rn.prog >= 560){
          rn.bombed = true; _aero.blasts.push({ x:rn.x, y:rn.y, t:0, maxT:0.48 });
          if(state) state.shake = Math.max(state.shake || 0, 12);
          const cov = (state && state.props || new Array()).some(pr => pr && pr.hp > 0 && pr.kind === "p5_sard_boulder" && Math.hypot(pr.x - rn.x, pr.y - rn.y) <= 64);
          if(!cov && p && Math.hypot(p.x - rn.x, p.y - rn.y) <= 58 && typeof hurtPlayer === "function") hurtPlayer(22, true);
        }
        if(rn.prog >= 1220) _aero.run = null;
      }
      return;
    }
    // Analytical Smooth Figure-8 Patrol Above Costa Smeralda Cliffs (Zero Finite-Diff Jitter!)
    _aero.ph += dt * 0.68;
    const rx = w * 0.38, ry = 42;
    _aero.x = w * 0.5 + Math.sin(_aero.ph) * rx; _aero.y = 112 + Math.sin(_aero.ph * 2) * ry;
    const vx = Math.cos(_aero.ph) * rx, vy = Math.cos(_aero.ph * 2) * (ry * 2);
    _aero.ang = Math.atan2(vy, vx);
    if(p){
      _aero.strafeCd -= dt;
      if(_aero.strafeCd <= 0){ _aero.strafeCd = 7.2; _aero.run = { x:p.x, y:Math.max(295, Math.min(h - 140, p.y)), ang:(Math.random() < 0.5 ? 0.14 : 3.00), t:0, warnT:1.25, prog:0, fireT:0, bombed:false }; }
    }
  }



  // --- STAGE 4 SARDINIA ENEMIES ---
  Object.assign(window.PART5_ENEMY_META, {
    p5_metallica_colony: { name:"Metallica Scalpel Colony",       hp:126, dmg:28, speed:148, r:19, col:"#94a3b8" },
    p5_metallica_golem:  { name:"Amalgamated Metallica Brute",    hp:290, dmg:42, speed:134, r:23, col:"#64748b" },
    p5_razor_skitter:    { name:"Metallica Razor-Blade Swarm",    hp:122, dmg:26, speed:232, r:17, col:"#cbd5e1" },
    p5_sardinia_guard:   { name:"Passione Sardinia Elite Guard",  hp:158, dmg:29, speed:196, r:17, col:"#1e1b4b" }
  });
  if(window.PART4_ENEMY_META) Object.assign(window.PART4_ENEMY_META, window.PART5_ENEMY_META);

  const _preS4Pick = window.pickPart5StageFaction;
  window.pickPart5StageFaction = function(st, arch){
    if(st === 4){
      if(arch === "sniper") return "p5_metallica_colony";
      if(arch === "heavy" || arch === "brute") return "p5_metallica_golem";
      if(arch === "rusher") return "p5_razor_skitter";
      return Math.random() < 0.58 ? "p5_sardinia_guard" : "p5_metallica_colony";
    }
    return _preS4Pick ? _preS4Pick(st, arch) : "p5_switchblade";
  };
  function drawBloodPuddleBase(ctx, rx, ry, t){
    ctx.save();
    ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    for(let i = 0; i <= 14; i++){
      const a = (i / 14) * 6.283, lobe = 1 + Math.sin(a * 4 + t * 2.5) * 0.18;
      const px = Math.cos(a) * (rx * lobe), py = Math.sin(a) * (ry * lobe);
      if(i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.ellipse(-1, -1, rx * 0.78, ry * 0.76, 0.1, 0, 6.283); ctx.fill();
    ctx.fillStyle = "rgba(254,202,202,0.48)"; ctx.beginPath(); ctx.ellipse(-rx * 0.28, -ry * 0.3, rx * 0.26, ry * 0.14, -0.3, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  function drawMetallicaUnit(ctx, ux, uy, sc, wob, raise){
    ctx.save(); ctx.translate(ux, uy); ctx.scale(sc, sc); ctx.rotate(wob * 0.08);
    // 1. Segmented Ribbed Conduit Tube-Arms + 3 Metallic Fingers (`image_dnO6_Q` & `image_KyRNnO`!)
    new Array(-1, 1).forEach(sd => {
      const ay = sd * 9.5, hy = sd * (15.5 + raise * 2), hx = 3 + raise * 5;
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = 4.6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-1, ay * 0.65); ctx.quadraticCurveTo(-2, hy * 0.9, hx, hy); ctx.stroke();
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.8; ctx.stroke();
      // Ribbed Conduit Rings & Tiny Splayed Fingers
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-1.5, ay * 0.85); ctx.lineTo(0.5, ay * 0.92); ctx.moveTo(0.5, hy * 0.82); ctx.lineTo(2.5, hy * 0.88); ctx.stroke();
      new Array(-2.2, 0, 2.2).forEach(fo => { ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 3.6, hy + fo); ctx.stroke(); });
    });
    // 2. Brushed Liquid-Mercury Bean Body + Glossy Specular Highlight
    const mg = ctx.createLinearGradient(-11, -10, 11, 10);
    mg.addColorStop(0, "#475569"); mg.addColorStop(0.42, "#cbd5e1"); mg.addColorStop(0.75, "#f8fafc"); mg.addColorStop(1, "#64748b");
    ctx.fillStyle = mg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-10, -5); ctx.quadraticCurveTo(-11, 0, -10, 5);
    ctx.quadraticCurveTo(-2, 11, 8, 8.5); ctx.quadraticCurveTo(13, 0, 8, -8.5); ctx.quadraticCurveTo(-2, -11, -10, -5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.72)"; ctx.beginPath(); ctx.ellipse(2, -5.8, 4.5, 1.5, -0.2, 0, 6.283); ctx.fill();
    // 3. Diagonal Frankenstein Metal Suture Seam + Cross-Stitches!
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-6, -6.5); ctx.lineTo(6.5, -1.2); ctx.stroke();
    for(let s = 0; s < 4; s++){
      const sx = -4.5 + s * 3.2, sy = -5.8 + s * 1.35;
      ctx.beginPath(); ctx.moveTo(sx - 0.8, sy + 1.8); ctx.lineTo(sx + 0.8, sy - 1.8); ctx.stroke();
    }
    // 4. Hollow Pitch-Black Screaming Eye Sockets & Gaping Oval Screaming Mouth!
    ctx.fillStyle = "#090d16";
    ctx.beginPath(); ctx.ellipse(5.5, -4.2, 2.2, 3.0, 0.25, 0, 6.283); ctx.ellipse(5.5, 4.2, 2.2, 3.0, -0.25, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.ellipse(1.2, 0, 4.2, 2.5, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#f8fafc"; ctx.fillRect(3.4, -1.3, 1.2, 2.6);
    ctx.restore();
  }
  const _preS4DrawEn = window.drawPart5EnemyModel;
  window.drawPart5EnemyModel = function(ctx, en){
    const fac = en && en.faction;
    if(fac !== "p5_metallica_colony" && fac !== "p5_metallica_golem" && fac !== "p5_razor_skitter" && fac !== "p5_sardinia_guard"){
      return _preS4DrawEn ? _preS4DrawEn(ctx, en) : false;
    }
    const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now(), t = nowMs * 0.001;
    const wp = en._p5Walk != null ? en._p5Walk : (en.animPhase || (t * 5)), isIdx = (en.x === undefined);
    const wind = !isIdx && ((en.windup || 0) > 0 || (en.attackCd != null && en.attackCd > 0 && en.attackCd < 0.38));
    const sRaw = (en._p5Strike || 0) / 0.30, strk = isIdx ? 0.62 : ((en._p5Strike || 0) > 0 ? Math.sin(sRaw * 3.1416) : 0);
    ctx.save();
    if(fac === "p5_metallica_colony"){
      // Glossy Multi-Lobe Blood Pool + 3 Screaming Stitched Metallica Units + Peeking Mini-Blobs & Floating Scalpels!
      drawBloodPuddleBase(ctx, 23, 21, t);
      new Array({x:-10, y:12}, {x:-12, y:-11}).forEach(mb => {
        ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(mb.x, mb.y, 4.6, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#090d16"; ctx.fillRect(mb.x + 1, mb.y - 2.2, 1.8, 1.6); ctx.fillRect(mb.x + 1, mb.y + 0.8, 1.8, 1.6);
      });
      const rs = wind ? 1.2 : (strk * 1.5);
      drawMetallicaUnit(ctx, -6, -8, 0.88, Math.sin(t * 6), rs);
      drawMetallicaUnit(ctx, -4, 9,  0.76, Math.cos(t * 6.5), rs);
      drawMetallicaUnit(ctx, 6,  0,  1.08, Math.sin(t * 5.2 + 1), rs);
      // Hovering Magnetic Surgical Scalpels Ready To Fire!
      new Array(-13, 13).forEach(sy => {
        const hover = Math.sin(t * 9 + sy) * 2.5, sx = 14 + (wind ? -3 : (strk * 8));
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(sx - 5, sy + hover - 1.5); ctx.lineTo(sx + 10, sy + hover); ctx.lineTo(sx - 2, sy + hover + 2.2); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
    } else if(fac === "p5_metallica_golem"){
      // Hulking Amalgamated Liquid-Iron Colossus + Embossed Screaming Faces + Giant Morphed Scissor-Maul Cleave!
      const swP = isIdx ? 0.42 : ((en._p5Strike || 0) > 0 ? (1 - en._p5Strike / 0.30) : 0);
      const wAng = wind ? 1.28 : ((en._p5Strike || 0) > 0 || isIdx ? (1.28 - swP * 2.48) : 0.36);
      const tw = wind ? -0.38 : (swP * 0.52), rch = 22 + strk * 5;
      drawBloodPuddleBase(ctx, 27, 25, t);
      const ex = 2 + Math.cos(wAng + 0.35) * 15, ey = 17 + Math.sin(wAng + 0.35) * 13;
      const hx = 4 + Math.cos(wAng) * rch, hy = 9 + Math.sin(wAng) * rch;
      // Ribbed Conduit-Iron Gorilla Limbs + Giant Morphed Twin-Blade Scissor-Maul!
      drawP5Limb(ctx, 0, -22, 11, -21, 19, -13, "#94a3b8", "#334155", "#e2e8f0", 10.6, 9.4);
      drawP5Limb(ctx, 0, 22,  ex, ey, hx, hy,   "#94a3b8", "#334155", "#e2e8f0", 11.0, 9.8);
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(wAng - 0.08);
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-2, -3); ctx.lineTo(30, -8); ctx.lineTo(18, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.moveTo(-2, 3); ctx.lineTo(32, 6); ctx.lineTo(18, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(4, 0, 3.2, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
      if(strk > 0.16 && !isIdx){ ctx.strokeStyle = "rgba(226,232,240,0.80)"; ctx.lineWidth = 5.5; ctx.beginPath(); ctx.arc(4, 2, 46, -1.18, 1.18); ctx.stroke(); }
      ctx.save(); ctx.rotate(tw);
      const tg = ctx.createLinearGradient(-15, -23, 15, 23);
      tg.addColorStop(0, "#334155"); tg.addColorStop(0.5, "#cbd5e1"); tg.addColorStop(0.8, "#f8fafc"); tg.addColorStop(1, "#475569");
      ctx.fillStyle = tg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(-14, -23, 28, 46, 10); ctx.fill(); ctx.stroke();
      // Heavy Iron Cross-Stitch Staples & Embossed Screaming Pauldron/Head Metallica Faces!
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-10, -14); ctx.lineTo(9, 12); ctx.stroke();
      new Array(-19.5, 19.5).forEach(py => {
        ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.arc(-1, py, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.ellipse(2, py, 3.2, 2.0, 0, 0, 6.283); ctx.fill();
      });
      ctx.restore();
      drawMetallicaUnit(ctx, 7, 0, 1.16, 0, strk);
    } else if(fac === "p5_razor_skitter"){
      // Churning Dark Iron-Sand Vortex + 2 Stitched Metallica Blobs + 4 Orbiting Notched Double-Edge Razor Blades!
      ctx.fillStyle = "rgba(15,23,42,0.72)"; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 6.283); ctx.fill();
      drawMetallicaUnit(ctx, -3, -5, 0.78, Math.sin(t * 10), strk);
      drawMetallicaUnit(ctx, 4,  5,  0.84, Math.cos(t * 10), strk);
      const rad = 18 + strk * 12;
      for(let r = 0; r < 4; r++){
        const ra = t * 8.5 + r * 1.5708, rx = Math.cos(ra) * rad, ry = Math.sin(ra) * rad;
        ctx.save(); ctx.translate(rx, ry); ctx.rotate(ra + 1.5708);
        ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4;
        ctx.fillRect(-7, -4.2, 14, 8.4); ctx.strokeRect(-7, -4.2, 14, 8.4);
        ctx.fillStyle = "#334155"; ctx.fillRect(-4.5, -1.1, 9, 2.2);
        ctx.restore();
      }
    } else if(fac === "p5_sardinia_guard"){
      // Ribbed Midnight-Indigo Sardinia Coat (`image_Z2n8j8`), Turquoise Belt Accents & Twin-Prong Stiletto Katar!
      const th = wind ? -6 : (strk * 16), tw = wind ? -0.28 : (strk * 0.38);
      drawP5Legs(ctx, wp, 1.0, "#1e293b", wind ? -0.4 : (strk * 1.2));
      drawP5Limb(ctx, 0, -18, 10, -18, 16, -12, "#1e1b4b", "#06b6d4", "#e8b478", 8.2, 7.2);
      drawP5Limb(ctx, 0, 18, 7 + th * 0.35, 19 - strk * 4, 18 + th, 11 - strk * 7, "#1e1b4b", "#06b6d4", "#e8b478", 8.4, 7.4);
      ctx.save(); ctx.translate(18 + th, 11 - strk * 7);
      ctx.fillStyle = "#06b6d4"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
      ctx.fillRect(-1, -4.5, 4, 9); ctx.strokeRect(-1, -4.5, 4, 9);
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath(); ctx.moveTo(3, -3.5); ctx.lineTo(20, -1.2); ctx.lineTo(3, -0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(3, 0.5);  ctx.lineTo(20, 1.2);  ctx.lineTo(3, 3.5);  ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      if(strk > 0.16 && !isIdx){
        ctx.fillStyle = "rgba(103,232,249,0.55)";
        ctx.beginPath(); ctx.moveTo(24 + th, 4 - strk*7); ctx.lineTo(46 + th, 11 - strk*7); ctx.lineTo(24 + th, 18 - strk*7); ctx.closePath(); ctx.fill();
      }
      drawP5Torso(ctx, 1.0, "#1e1b4b", "#0f172a", "#06b6d4", "#e8b478", "#06b6d4", tw);
      ctx.strokeStyle = "rgba(148,163,184,0.28)"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-6, -15); ctx.lineTo(-6, 15); ctx.moveTo(-1, -15); ctx.lineTo(-1, 15); ctx.stroke();
      ctx.fillStyle = "#e8b478"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(5.5, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
      window.drawRandomJoJoNpcHair(ctx, en, { headX:5.5, headR:8.8 });
    }
    ctx.restore(); return true;
  };

// === STAGE 4: SARDINIA COSTA SMERALDA (APPEND-SAFE) ===
  const _s4Aero = { x:260, y:100, ang:0, lastNow:0, strafeCd:4.2, run:null, tracers:new Array(), blasts:new Array() };
  function drawSardBoulderPile(ctx, cx, cy, sc){
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
    ctx.fillStyle = "rgba(15,23,42,0.40)"; ctx.beginPath(); ctx.ellipse(7, 10, 48, 30, 0.15, 0, 6.283); ctx.fill();
    new Array({ox:-22,oy:-10,rx:24,ry:18,c:"#94a3b8"},{ox:20,oy:10,rx:22,ry:17,c:"#64748b"},{ox:0,oy:0,rx:32,ry:24,c:"#cbd5e1"}).forEach(b => {
      ctx.fillStyle = b.c; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(b.ox-b.rx,b.oy-2); ctx.lineTo(b.ox-b.rx*0.55,b.oy-b.ry); ctx.lineTo(b.ox+b.rx*0.65,b.oy-b.ry*0.85); ctx.lineTo(b.ox+b.rx,b.oy+4); ctx.lineTo(b.ox+b.rx*0.45,b.oy+b.ry); ctx.lineTo(b.ox-b.rx*0.6,b.oy+b.ry*0.8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f1f5f9"; ctx.beginPath(); ctx.moveTo(b.ox-b.rx*0.45,b.oy-b.ry*0.85); ctx.lineTo(b.ox+b.rx*0.55,b.oy-b.ry*0.75); ctx.lineTo(b.ox+4,b.oy-2); ctx.closePath(); ctx.fill();
    });
    ctx.restore();
  }
  function drawSardMaquisPatch(ctx, gx, gy, rx, ry, rot){
    ctx.save(); ctx.translate(gx, gy); ctx.rotate(rot);
    ctx.fillStyle = "#4d7c0f"; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#65a30d"; ctx.beginPath(); ctx.ellipse(-rx*0.18, -ry*0.15, rx*0.72, ry*0.68, 0.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#84cc16"; ctx.beginPath(); ctx.ellipse(rx*0.22, ry*0.12, rx*0.45, ry*0.42, -0.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#365314"; ctx.beginPath(); ctx.arc(-rx*0.35, 0, ry*0.42, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#4d7c0f"; ctx.beginPath(); ctx.arc(-rx*0.38, -2, ry*0.34, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#facc15"; ctx.fillRect(rx*0.25, -ry*0.25, 3, 3); ctx.fillStyle = "#f472b6"; ctx.fillRect(-rx*0.10, ry*0.28, 3, 3);
    ctx.restore();
  }
  function drawPart5SardiniaStage4(ctx, w, h){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, pBot = h - 216;
    ctx.save();
    const pg = ctx.createLinearGradient(0, 0, w * 0.3, pBot); pg.addColorStop(0, "#dce3ec"); pg.addColorStop(0.55, "#cbd5e1"); pg.addColorStop(1, "#b4c0cf");
    ctx.fillStyle = pg; ctx.fillRect(0, 0, w, pBot);
    for(let r = 0; r < 9; r++){
      const ry = 36 + r * Math.floor((pBot - 64) / 8); ctx.strokeStyle = (r % 2 === 0) ? "rgba(51,65,85,0.44)" : "rgba(71,85,105,0.28)"; ctx.lineWidth = (r % 2 === 0) ? 2.2 : 1.5;
      ctx.beginPath(); ctx.moveTo(0, ry + 18); for(let s = 1; s <= 11; s++){ ctx.lineTo(s * Math.ceil(w / 11), ry - s * 3.0 + (((r * 11 + s * 17) % 7) - 3) * 6); } ctx.stroke();
    }
    ctx.fillStyle = "#475569"; ctx.strokeStyle = "#f1f5f9"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(w*0.52, 0); ctx.quadraticCurveTo(w*0.62, 78, w, 118); ctx.lineTo(w, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2; ctx.setLineDash(new Array(14, 10)); ctx.beginPath(); ctx.moveTo(w*0.66, 0); ctx.quadraticCurveTo(w*0.76, 48, w, 74); ctx.stroke(); ctx.setLineDash(new Array());
    const uX = Math.round(w * 0.24), uY = 74; ctx.strokeStyle = "rgba(15,23,42,0.34)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(uX, uY); ctx.lineTo(uX + 68, uY + 46); ctx.stroke();
    ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.arc(uX, uY, 7, 0, 6.283); ctx.fill(); ctx.strokeStyle = "rgba(30,41,59,0.48)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, 42); ctx.quadraticCurveTo(uX*0.5, 68, uX, uY); ctx.quadraticCurveTo(w*0.52, 92, w*0.78, 36); ctx.stroke();
    new Array({x:w*0.56,y:34,rx:68,ry:22,r:0.18},{x:w*0.72,y:86,rx:62,ry:20,r:0.32},{x:uX+8,y:uY+6,rx:48,ry:24,r:-0.15},{x:w*0.14,y:155,rx:64,ry:26,r:0.12},{x:w*0.38,y:195,rx:58,ry:24,r:-0.22},{x:w*0.68,y:215,rx:72,ry:26,r:0.14},{x:w*0.87,y:265,rx:60,ry:24,r:-0.18},{x:w*0.22,y:pBot-108,rx:66,ry:25,r:0.20},{x:w*0.52,y:pBot-82,rx:74,ry:24,r:-0.10},{x:w*0.81,y:pBot-95,rx:64,ry:26,r:0.16}).forEach(g => drawSardMaquisPatch(ctx, g.x, g.y, g.rx, g.ry, g.r));
    const sg = ctx.createLinearGradient(0, pBot + 36, 0, h); sg.addColorStop(0, "#0e7490"); sg.addColorStop(0.5, "#0d9488"); sg.addColorStop(1, "#0284c7"); ctx.fillStyle = sg; ctx.fillRect(0, pBot + 36, w, h - pBot - 36);
    for(let wv = 0; wv < 4; wv++){ const wy = pBot + 82 + wv*34 + Math.sin(t*2 + wv)*4; ctx.strokeStyle = "rgba(240,249,255,"+(0.62 - wv*0.12)+")"; ctx.lineWidth = 3.2 - wv*0.5; ctx.beginPath(); ctx.moveTo(0, wy); for(let sx = 0; sx <= w; sx += 64){ ctx.quadraticCurveTo(sx+32, wy - 7 + ((sx + wv*31)%13), sx+64, wy); } ctx.stroke(); }
    ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.moveTo(0, pBot); for(let cx = 0; cx <= w + 48; cx += 48){ ctx.lineTo(cx, pBot + 66 + ((cx*19)%26)); } ctx.lineTo(w, pBot); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.moveTo(0, pBot); for(let cx = 0; cx <= w + 48; cx += 48){ ctx.lineTo(cx, pBot + 38 + ((cx*13)%18)); } ctx.lineTo(w, pBot); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(0, pBot - 8); for(let cx = 0; cx <= w + 48; cx += 48){ ctx.lineTo(cx, pBot + 10 + ((cx*17)%16)); } ctx.lineTo(w, pBot - 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    new Array(0.06, 0.22, 0.42, 0.62, 0.80, 0.94).forEach((fx, i) => { drawSardMaquisPatch(ctx, w*fx + 28, pBot - 6, 32, 11, -0.06); drawSardBoulderPile(ctx, w*fx, pBot - 4, 0.68 + (i%2)*0.12); });
    ctx.restore();
  }
  function drawAnimeAerosmithPlane(ctx, x, y, ang, t, firing){
    ctx.save(); ctx.fillStyle = "rgba(15,23,42,0.24)"; ctx.beginPath(); ctx.ellipse(x + 18, y + 88, 34, 13, ang, 0, 6.283); ctx.fill();
    const rg = ctx.createRadialGradient(x, y, 4, x, y, 44); rg.addColorStop(0, "rgba(190,242,100,0.40)"); rg.addColorStop(1, "rgba(250,204,21,0)");
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, 44, 0, 6.283); ctx.fill();
    ctx.translate(x, y); ctx.rotate(ang);
    ctx.strokeStyle = "rgba(255,255,255,0.48)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-14,-36); ctx.lineTo(-64,-36); ctx.moveTo(-14,36); ctx.lineTo(-64,36); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      ctx.fillStyle = "#b91c1c"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(8,sd*6); ctx.lineTo(2,sd*19); ctx.lineTo(-10,sd*37); ctx.lineTo(-17,sd*35); ctx.lineTo(-6,sd*17); ctx.lineTo(-4,sd*6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(3, sd*8, 4.6, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillRect(-3, sd*17 - 2, 7, 4); ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(-13, sd*36, 2.8, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#1e293b"; ctx.fillRect(4, sd*13 - 2.2, 13, 4.4);
      if(firing){ ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.moveTo(17, sd*13 - 3.5); ctx.lineTo(32, sd*13); ctx.lineTo(17, sd*13 + 3.5); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(-25, sd*7 - 2.2, 10, 4.4); ctx.strokeRect(-25, sd*7 - 2.2, 10, 4.4);
      ctx.fillStyle = "#dc2626"; ctx.fillRect(-31, sd*9 - 2, 7, 4); ctx.fillStyle = "#eab308"; ctx.fillRect(-23, sd*7 - 1, 6, 1.8);
    });
    ctx.fillStyle = "#ca8a04"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(2, 0, 8, 3.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#b91c1c"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.ellipse(-1, 0, 23, 8.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#7f1d1d"; ctx.lineWidth = 1.6; new Array(-12,-5,3,10).forEach(rx => { ctx.beginPath(); ctx.moveTo(rx, -7); ctx.lineTo(rx, 7); ctx.stroke(); });
    ctx.fillStyle = "#bae6fd"; ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(-1, 0, 8.5, 4.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(20, 0, 5.4, 0, 6.283); ctx.fill(); ctx.stroke();
    const pSpan = Math.sin(t * 48) * 15; ctx.strokeStyle = "#eab308"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(25.5, -pSpan); ctx.lineTo(25.5, pSpan); ctx.stroke();
    ctx.restore();
  }
  let _s4AeroLastMs = -1;
  window.renderLiveAerosmithOverlay = function(ctx){
    if(typeof state === "undefined" || !state || typeof canvas === "undefined") return;
    if(!((state.debugBgPart === 5 && state.debugBgStage === 4) || (typeof selectedArc !== "undefined" && selectedArc && selectedArc.id === 5 && state.wave >= 16 && state.wave <= 19))) return;
    const now = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    if(Math.abs(now - _s4AeroLastMs) < 0.001) return;
    const dt = _s4AeroLastMs > 0 ? Math.min(0.05, Math.max(0.0002, now - _s4AeroLastMs)) : 0.016; _s4AeroLastMs = now;
    const w = canvas.width, h = canvas.height, p = state.player, pBot = h - 220;
    for(let i = _s4Aero.blasts.length - 1; i >= 0; i--){ _s4Aero.blasts[i].t += dt; if(_s4Aero.blasts[i].t >= _s4Aero.blasts[i].maxT) _s4Aero.blasts.splice(i, 1); }
    for(let i = _s4Aero.tracers.length - 1; i >= 0; i--){
      const tr = _s4Aero.tracers[i]; tr.x += tr.vx * dt; tr.y += tr.vy * dt; tr.life -= dt;
      const hb = (state.props || new Array()).find(pr => pr && pr.hp > 0 && pr.kind === "p5_sard_boulder" && Math.hypot(pr.x - tr.x, pr.y - tr.y) <= 44);
      if(hb){ hb.hitFlash = 0.08; _s4Aero.tracers.splice(i, 1); continue; }
      if(p && Math.hypot(p.x - tr.x, p.y - tr.y) <= 24){ if(typeof hurtPlayer === "function") hurtPlayer(12, true); _s4Aero.tracers.splice(i, 1); continue; }
      if(tr.life <= 0) _s4Aero.tracers.splice(i, 1);
    }
    if(_s4Aero.run){
      const rn = _s4Aero.run; rn.t += dt; const ca = Math.cos(rn.ang), sa = Math.sin(rn.ang);
      if(rn.t < rn.warnT){ _s4Aero.x += (rn.x - ca * 560 - _s4Aero.x) * Math.min(1, dt * 6); _s4Aero.y += (rn.y - sa * 560 - _s4Aero.y) * Math.min(1, dt * 6); _s4Aero.ang = rn.ang; }
      else {
        rn.prog += 1240 * dt; _s4Aero.x = rn.x + ca * (-560 + rn.prog); _s4Aero.y = rn.y + sa * (-560 + rn.prog); _s4Aero.ang = rn.ang; rn.fireT -= dt;
        if(rn.fireT <= 0 && rn.prog < 1100){ rn.fireT = 0.038; new Array(-15, 15).forEach(off => { _s4Aero.tracers.push({ x:_s4Aero.x + ca*26 - sa*off, y:_s4Aero.y + sa*26 + ca*off, vx:ca*1600, vy:sa*1600, ang:rn.ang, life:0.36, maxL:0.36 }); }); }
        if(!rn.bombed && rn.prog >= 560){ rn.bombed = true; _s4Aero.blasts.push({ x:rn.x, y:rn.y, t:0, maxT:0.50 }); state.shake = Math.max(state.shake || 0, 14); const cov = (state.props || new Array()).some(pr => pr && pr.hp > 0 && pr.kind === "p5_sard_boulder" && Math.hypot(pr.x - rn.x, pr.y - rn.y) <= 66); if(!cov && p && Math.hypot(p.x - rn.x, p.y - rn.y) <= 62 && typeof hurtPlayer === "function") hurtPlayer(24, true); }
        if(rn.prog >= 1220) _s4Aero.run = null;
      }
    } else {
      const ph = now * 0.72, rx = w * 0.36, ry = Math.max(95, (pBot - 110) * 0.42), cy0 = (pBot + 44) * 0.5;
      _s4Aero.x = w * 0.5 + Math.sin(ph) * rx; _s4Aero.y = cy0 + Math.sin(ph * 2) * ry; _s4Aero.ang = Math.atan2(Math.cos(ph * 2) * (ry * 2), Math.cos(ph) * rx);
      _s4Aero.strafeCd -= dt;
      if(_s4Aero.strafeCd <= 0){ _s4Aero.strafeCd = 4.2; _s4Aero.run = { x:(p ? p.x : w*0.5), y:(p ? Math.max(90, Math.min(pBot - 55, p.y)) : cy0), ang:(Math.random() < 0.5 ? 0.16 : 2.98), t:0, warnT:1.25, prog:0, fireT:0, bombed:false }; }
    }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if(_s4Aero.run && _s4Aero.run.t < _s4Aero.run.warnT){ const rn = _s4Aero.run; ctx.save(); ctx.translate(rn.x, rn.y); ctx.rotate(rn.ang); ctx.fillStyle = "rgba(220,38,38,0.22)"; ctx.fillRect(-580, -34, 1160, 68); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.4; ctx.strokeRect(-580, -34, 1160, 68); ctx.restore(); }
    _s4Aero.tracers.forEach(tr => { ctx.save(); ctx.translate(tr.x, tr.y); ctx.rotate(tr.ang); ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(10, 0); ctx.stroke(); ctx.restore(); });
    _s4Aero.blasts.forEach(bl => { const k = bl.t / bl.maxT; ctx.fillStyle = "rgba(249,115,22," + (0.6 * (1 - k)) + ")"; ctx.beginPath(); ctx.arc(bl.x, bl.y, 18 + k * 60, 0, 6.283); ctx.fill(); });
    ctx.translate(_s4Aero.x, _s4Aero.y); ctx.scale(1.38, 1.38); ctx.translate(-_s4Aero.x, -_s4Aero.y);
    drawAnimeAerosmithPlane(ctx, _s4Aero.x, _s4Aero.y, _s4Aero.ang, now, !!(_s4Aero.run && _s4Aero.run.t >= _s4Aero.run.warnT));
    ctx.restore();
  };
  const _origS4InitProps = window.initPart5StageProps;
  window.initPart5StageProps = function(stage){
    if(stage !== 4){ if(_origS4InitProps) _origS4InitProps(stage); return; }
    if(typeof state === "undefined" || !state || typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, pTop = 44, pBot = h - 220, midY = Math.round((pTop + pBot) * 0.5), gx = w * 0.5;
    state.props = new Array(); state.propDebris = new Array(); _s4Aero.run = null; _s4Aero.tracers.length = 0;
    const addP = o => state.props.push(Object.assign({ vx:0, vy:0, rot:0, hitFlash:0, isFixed:false }, o));
    addP({ kind:"p5_sard_boulder",    x:gx - 255, y:midY - 38, r:38, hp:240, maxHp:240, mass:6.5, col:"#cbd5e1", mat:"stone" });
    addP({ kind:"p5_sard_boulder",    x:gx + 245, y:midY + 42, r:40, hp:250, maxHp:250, mass:6.8, col:"#94a3b8", mat:"stone" });
    addP({ kind:"p5_sard_boulder",    x:w - 185,  y:pBot - 68, r:36, hp:220, maxHp:220, mass:6.0, col:"#cbd5e1", mat:"stone" });
    addP({ kind:"p5_sard_ruin_pillar",x:155,      y:midY + 52, r:32, hp:260, maxHp:260, mass:7.5, col:"#e2e8f0", mat:"stone", isFixed:true });
    // Frogs spawn dynamically during Wave 19 Risotto Nero!
    addP({ kind:"p5_sard_payphone",   x:gx - 155, y:pTop + 56, r:28, hp:185, maxHp:185, mass:5.5, col:"#0284c7", mat:"metal", isFixed:true });
    addP({ kind:"p5_veh_taxi",        x:w - 175,  y:78,        r:52, hp:235, maxHp:235, mass:5.6, col:"#f8fafc", mat:"metal", rot:2.65, isKineticVeh:true, kineticHits:0 });
    addP({ kind:"p5_sard_sign50",     x:w - 315,  y:122,       r:20, hp:95,  maxHp:95,  mass:1.8, col:"#dc2626", mat:"metal" });
    addP({ kind:"p5_sard_guardrail",  x:w * 0.62, y:62,        r:34, hp:175, maxHp:175, mass:4.5, col:"#94a3b8", mat:"metal", rot:0.42 });
    addP({ kind:"p5_sard_anchor",     x:265,      y:pBot - 52, r:26, hp:210, maxHp:210, mass:6.0, col:"#78350f", mat:"metal", isFixed:true });
    addP({ kind:"p5_sard_shrub",      x:gx - 85,  y:pBot - 62, r:28, hp:85,  maxHp:85,  mass:1.6, col:"#4d7c0f", mat:"wood" });
    addP({ kind:"p5_sard_shrub",      x:w - 295,  y:midY - 68, r:28, hp:85,  maxHp:85,  mass:1.6, col:"#65a30d", mat:"wood" });
  };
  const _origS4DrawProp = window.drawPart5Prop;
  window.drawPart5Prop = function(ctx, pr){
    if(typeof window.renderLiveAerosmithOverlay === "function") window.renderLiveAerosmithOverlay(ctx);
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, k = pr && pr.kind;
    if(k === "p5_sard_boulder"){ drawSardBoulderPile(ctx, 0, 0, 0.90); return true; }
    if(k === "p5_sard_ruin_pillar"){ ctx.save(); ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-28,-28,56,56,6); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(0,0,22,0,6.283); ctx.fill(); ctx.stroke(); ctx.restore(); return true; }
    if(k === "p5_frog_rock"){ ctx.save(); const vb = Math.sin(t*42)*1.6; ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0,2,25,19,0,0,6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.ellipse(vb,-1,10,8,0,0,6.283); ctx.fill(); ctx.stroke(); ctx.restore(); return true; }
    if(k === "p5_sard_payphone"){ ctx.save(); const rg = Math.sin(t*36)*1.4; ctx.fillStyle = "#0284c7"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-18+rg,-18,36,36,4); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#bae6fd"; ctx.fillRect(-12+rg,-12,24,24); ctx.restore(); return true; }
    if(k === "p5_sard_sign50"){ ctx.save(); ctx.fillStyle = "#475569"; ctx.fillRect(-2,-4,4,16); ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.arc(0,-10,12,0,6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#090d16"; ctx.font = "900 8px monospace"; ctx.textAlign = "center"; ctx.fillText("50",0,-7); ctx.restore(); return true; }
    if(k === "p5_sard_guardrail"){ ctx.save(); ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.8; ctx.fillRect(-38,-5,76,10); ctx.strokeRect(-38,-5,76,10); ctx.restore(); return true; }
    if(k === "p5_sard_anchor"){ ctx.save(); ctx.strokeStyle = "#451a03"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(8,6,13,0.2,4.4); ctx.stroke(); ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.arc(-4,-3,13,0,6.283); ctx.fill(); ctx.stroke(); ctx.restore(); return true; }
    if(k === "p5_sard_shrub"){ ctx.save(); ctx.fillStyle = "#365314"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(-10,-4,16,0,6.283); ctx.arc(11,3,15,0,6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#65a30d"; ctx.beginPath(); ctx.arc(-5,-5,11,0,6.283); ctx.fill(); ctx.restore(); return true; }
    return _origS4DrawProp ? _origS4DrawProp(ctx, pr) : false;
  };
  const _origS4Col = window.applyPart5StageCollision;
  window.applyPart5StageCollision = function(ent, stage){
    if(stage === 4 && ent && typeof canvas !== "undefined"){
      const w = canvas.width, h = canvas.height, pd = (ent.r || 16) + 2;
      if(ent.x - pd < 26) ent.x = 26 + pd; if(ent.x + pd > w - 26) ent.x = w - 26 - pd;
      if(ent.y - pd < 44) ent.y = 44 + pd; if(ent.y + pd > h - 220) ent.y = h - 220 - pd; return;
    }
    if(_origS4Col) _origS4Col(ent, stage);
  };
  const _origS4Bg = window.drawPart5Background;
  window.drawPart5Background = function(ctx, w, h, stage, t){ if(stage === 4){ drawPart5SardiniaStage4(ctx, w, h); return; } if(_origS4Bg) _origS4Bg(ctx, w, h, stage, t); };
  Object.assign(window.PART5_ENEMY_META, {
    p5_metallica_colony: { name:"Metallica Scalpel Colony",      hp:128, dmg:30, speed:158, r:18, col:"#94a3b8" },
    p5_metallica_golem:  { name:"Amalgamated Metallica Brute",   hp:295, dmg:43, speed:136, r:23, col:"#64748b" },
    p5_razor_skitter:    { name:"Metallica Razor-Swarm",         hp:124, dmg:27, speed:232, r:17, col:"#cbd5e1" },
    p5_sardinia_guard:   { name:"Passione Sardinia Elite Guard", hp:162, dmg:29, speed:196, r:17, col:"#1e1b4b" }
  });
  if(window.PART4_ENEMY_META) Object.assign(window.PART4_ENEMY_META, window.PART5_ENEMY_META);
  const _origS4Pick = window.pickPart5StageFaction;
  window.pickPart5StageFaction = function(st, arch){
    if(st === 4){
      if(arch === "sniper") return "p5_metallica_colony";
      if(arch === "heavy" || arch === "brute") return "p5_metallica_golem";
      if(arch === "rusher") return "p5_razor_skitter";
      return Math.random() < 0.58 ? "p5_sardinia_guard" : "p5_razor_skitter";
    }
    return _origS4Pick ? _origS4Pick(st, arch) : "p5_switchblade";
  };
  const _s4Scalpels = new Array(), _origS4Fire = window.firePart5SniperProjectile;
  window.firePart5SniperProjectile = function(en){
    if(!en || en.faction !== "p5_metallica_colony"){ if(_origS4Fire) _origS4Fire(en); return; }
    if(typeof state === "undefined" || !state.player) return;
    const p = state.player, a = Math.atan2(p.y - en.y, p.x - en.x);
    if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("hit_light"); }catch(e){} }
    new Array(-0.14, 0.14).forEach(off => {
      _s4Scalpels.push({ x:en.x + Math.cos(a)*26, y:en.y + Math.sin(a)*26, vx:Math.cos(a+off)*740, vy:Math.sin(a+off)*740, dmg:en.dmg || 30, life:2.2 });
    });
  };
  const _origS4Step = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_origS4Step) _origS4Step(dt);
    if(typeof state === "undefined" || !state || !state.player) return;
    const p = state.player;
    for(let i = _s4Scalpels.length - 1; i >= 0; i--){
      const b = _s4Scalpels[i]; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if(Math.hypot(p.x - b.x, p.y - b.y) <= 22){ if(typeof hurtPlayer === "function") hurtPlayer(b.dmg, true); b.life = 0; }
      if(b.life <= 0) _s4Scalpels.splice(i, 1);
    }
  };
  const _origS4DrawProj = window.drawPart5Projectiles;
  window.drawPart5Projectiles = function(ctx){
    if(_origS4DrawProj) _origS4DrawProj(ctx);
    const spin = ((typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.020) % 6.283;
    _s4Scalpels.forEach(b => {
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(spin);
      ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
      ctx.fillRect(-11, -1.6, 12, 3.2); ctx.strokeRect(-11, -1.6, 12, 3.2);
      ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(1, -2.4); ctx.lineTo(14, 0.5); ctx.quadraticCurveTo(6, 3.6, 1, 2.0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
  };
  function drawS4MetallicaBean(ctx, bx, by, sc, t, ph, throwP){
    ctx.save(); ctx.translate(bx, by); ctx.scale(sc, sc);
    ctx.rotate(Math.sin(t * 5.5 + ph) * 0.10);
    new Array(-1, 1).forEach(sd => {
      const ay = sd * 9.5, hUp = 7 + throwP * 6, hy = sd * (15.5 - throwP * 3);
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = 5.0; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, ay); ctx.quadraticCurveTo(3, sd * 15, hUp, hy); ctx.stroke();
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3.0; ctx.stroke();
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1.5;
      new Array(-2.2, 0, 2.2).forEach(f => { ctx.beginPath(); ctx.moveTo(hUp, hy); ctx.lineTo(hUp + 3.8, hy + f); ctx.stroke(); });
    });
    const cg = ctx.createLinearGradient(-11, -11, 11, 11);
    cg.addColorStop(0, "#475569"); cg.addColorStop(0.45, "#cbd5e1"); cg.addColorStop(0.8, "#f8fafc"); cg.addColorStop(1, "#64748b");
    ctx.fillStyle = cg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-11, -7); ctx.quadraticCurveTo(-13, 0, -11, 7);
    ctx.quadraticCurveTo(-2, 11.5, 9, 9.5); ctx.quadraticCurveTo(13, 0, 9, -9.5);
    ctx.quadraticCurveTo(-2, -11.5, -11, -7); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.68)"; ctx.beginPath(); ctx.ellipse(1, -5.8, 6.5, 1.8, -0.1, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-6, -6.5); ctx.lineTo(6, -1.5); ctx.stroke();
    for(let s = 0; s < 4; s++){ const sx = -4.5 + s * 3, sy = -5.8 + s * 1.25; ctx.beginPath(); ctx.moveTo(sx - 0.8, sy + 2); ctx.lineTo(sx + 0.8, sy - 2); ctx.stroke(); }
    ctx.fillStyle = "#090d16";
    ctx.beginPath(); ctx.ellipse(5.8, -4.4, 2.2, 3.2, 0.3, 0, 6.283); ctx.ellipse(5.8, 4.4, 2.2, 3.2, -0.3, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0.5, 0, 4.2, 2.6, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#f8fafc"; ctx.fillRect(3.2, -1.6, 1.3, 3.2); ctx.fillRect(-2.4, -1.4, 1.2, 2.8);
    ctx.restore();
  }
  const _origS4DrawEn = window.drawPart5EnemyModel;
  window.drawPart5EnemyModel = function(ctx, en){
    const fac = en && en.faction;
    if(fac !== "p5_metallica_colony" && fac !== "p5_metallica_golem" && fac !== "p5_razor_skitter" && fac !== "p5_sardinia_guard"){
      return _origS4DrawEn ? _origS4DrawEn(ctx, en) : false;
    }
    if(typeof window.renderLiveAerosmithOverlay === "function") window.renderLiveAerosmithOverlay(ctx);
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, wp = en._p5Walk != null ? en._p5Walk : (t * 5), isIdx = (en.x === undefined);
    const wind = !isIdx && ((en.windup || 0) > 0 || (en.attackCd != null && en.attackCd > 0 && en.attackCd < 0.38));
    const strk = isIdx ? 0.62 : ((en._p5Strike || 0) > 0 ? Math.sin(((en._p5Strike || 0) / 0.30) * 3.1416) : 0);
    ctx.save();
    if(fac === "p5_metallica_colony"){
      ctx.fillStyle = "#991b1b"; ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(-1, 0, 22, 24, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      new Array({x:-14,y:-15,r:8},{x:12,y:-16,r:7},{x:15,y:14,r:8.5},{x:-13,y:16,r:7.5},{x:19,y:0,r:6.5}).forEach(lb => { ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(lb.x, lb.y, lb.r, 0, 6.283); ctx.fill(); });
      new Array({x:-12,y:14},{x:-14,y:-12}).forEach(bb => { ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bb.x, bb.y, 4.4, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#090d16"; ctx.fillRect(bb.x+1, bb.y-2, 1.5, 1.5); ctx.fillRect(bb.x+1, bb.y+0.8, 1.5, 1.5); });
      drawS4MetallicaBean(ctx, -6, -10, 0.82, t, 1.2, strk); drawS4MetallicaBean(ctx, -4, 11, 0.76, t, 2.8, strk); drawS4MetallicaBean(ctx, 5, 0, 1.04, t, 0.0, strk);
      new Array(-8, 8).forEach(sy => { ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(15 + strk*7, sy - 1.8); ctx.lineTo(25 + strk*7, sy); ctx.lineTo(15 + strk*7, sy + 1.8); ctx.closePath(); ctx.fill(); ctx.stroke(); });
    } else if(fac === "p5_razor_skitter"){
      ctx.fillStyle = "rgba(30,41,59,0.68)"; ctx.beginPath(); ctx.arc(0, 0, 19, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#b91c1c"; ctx.beginPath(); ctx.arc(1, 0, 13, 0, 6.283); ctx.fill();
      for(let r = 0; r < 4; r++){ const ra = t * 8.5 + r * 1.5708, rad = 18 + strk * 10; ctx.save(); ctx.translate(Math.cos(ra)*rad, Math.sin(ra)*rad); ctx.rotate(ra + 1.2); ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3; ctx.fillRect(-7, -3.5, 14, 7); ctx.strokeRect(-7, -3.5, 14, 7); ctx.fillStyle = "#090d16"; ctx.fillRect(-4, -1, 8, 2); ctx.restore(); }
      drawS4MetallicaBean(ctx, -3, -6, 0.72, t, 0.4, strk); drawS4MetallicaBean(ctx, 4, 5, 0.84, t, 2.1, strk);
    }
    else if(fac === "p5_metallica_golem"){
      const swP = isIdx ? 0.42 : ((en._p5Strike || 0) > 0 ? (1 - en._p5Strike / 0.30) : 0);
      const wAng = wind ? 1.25 : ((en._p5Strike || 0) > 0 || isIdx ? (1.25 - swP * 2.42) : 0.36);
      const tw = wind ? -0.38 : (swP * 0.50), rch = 23 + strk * 6;
      ctx.fillStyle = "rgba(153,27,27,0.75)"; ctx.beginPath(); ctx.ellipse(-2, 0, 25, 27, 0, 0, 6.283); ctx.fill();
      drawP5Limb(ctx, 0, -22, 11, -21, 19, -13, "#94a3b8", "#334155", "#e2e8f0", 10.6, 9.4);
      const ex = 2 + Math.cos(wAng + 0.35)*15, ey = 16 + Math.sin(wAng + 0.35)*13, hx = 4 + Math.cos(wAng)*rch, hy = 9 + Math.sin(wAng)*rch;
      drawP5Limb(ctx, 0, 22, ex, ey, hx, hy, "#94a3b8", "#334155", "#e2e8f0", 11.2, 9.8);
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(wAng);
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-2, -3); ctx.lineTo(28, -9); ctx.lineTo(18, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.moveTo(-2, 3); ctx.lineTo(28, 9); ctx.lineTo(18, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(2, 0, 3.2, 0, 6.283); ctx.fill(); ctx.restore();
      if(strk > 0.16 && !isIdx){ ctx.strokeStyle = "rgba(226,232,240,0.82)"; ctx.lineWidth = 5.5; ctx.beginPath(); ctx.arc(4, 2, 46, -1.15, 1.15); ctx.stroke(); }
      ctx.save(); ctx.rotate(tw);
      const mg = ctx.createLinearGradient(-15, -24, 15, 24); mg.addColorStop(0, "#475569"); mg.addColorStop(0.5, "#cbd5e1"); mg.addColorStop(1, "#64748b");
      ctx.fillStyle = mg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-14, -23, 28, 46, 11); ctx.fill(); ctx.stroke();
      new Array(-17, 17).forEach(sy => { ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(1, sy, 3.2, 0, 6.283); ctx.fill(); });
      ctx.restore(); drawS4MetallicaBean(ctx, 6, 0, 1.16, t, 0.7, strk);
    } else if(fac === "p5_sardinia_guard"){
      const th = wind ? -6 : (strk * 16), tw = wind ? -0.26 : (strk * 0.34);
      drawP5Legs(ctx, wp, 1.0, "#1e1b4b", wind ? -0.4 : (strk * 1.1));
      drawP5Limb(ctx, 0, -18, 10, -17, 16, -11, "#1e1b4b", "#06b6d4", "#e8b478", 8.2, 7.2);
      drawP5Limb(ctx, 0, 18, 7 + th*0.35, 18 - strk*4, 18 + th, 11 - strk*6, "#1e1b4b", "#06b6d4", "#e8b478", 8.4, 7.4);
      ctx.save(); ctx.translate(18 + th, 11 - strk*6);
      ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4; ctx.fillRect(-2, -4.5, 4, 9); ctx.strokeRect(-2, -4.5, 4, 9);
      ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(2, -3.5); ctx.lineTo(20, 0); ctx.lineTo(2, 3.5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      drawP5Torso(ctx, 1.0, "#1e1b4b", "#0f172a", "#06b6d4", "#d6c7b0", "#0284c7", tw);
      ctx.fillStyle = "#e8b478"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(5.5, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
      if(typeof window.drawRandomJoJoNpcHair === "function") window.drawRandomJoJoNpcHair(ctx, en, { headX:5.5, headR:8.8 });
    }
    ctx.restore(); return true;
  };

// === WAVE 19 BOSS: RISOTTO NERO (METALLICA) ===
  if(typeof BOSS_ROSTER !== "undefined" && !BOSS_ROSTER.some(b => b.id === "p5_19")){
    BOSS_ROSTER.push({ id:"p5_19", part:5, wave:19, name:"Risotto Nero (Metallica)", hp:1950, dmg:36, speed:218, r:23, color:"#1e1b4b", weapon:"metallica" });
  }
  const _rnFrogs = new Array(), _rnVomit = new Array(), _rnFx = new Array();
  function spawnRisottoFrogs(cnt){
    if(typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, pTop = 58, pBot = h - 232;
    for(let i = 0; i < cnt; i++){
      const fx = 90 + Math.random() * Math.max(200, w - 180), fy = pTop + 40 + Math.random() * Math.max(120, pBot - pTop - 80);
      _rnFrogs.push({ x:fx, y:fy, z:0, vz:0, vx:0, vy:0, hopCd:0.2 + Math.random() * 0.5, ang:Math.random() * 6.283, hp:20, life:18 });
    }
  }
  function triggerRisottoCloak(en, frogCnt){
    if(!en) return;
    en._rnCloaked = true; en._rnCloakT = 14.0;
    _rnFx.push({ kind:"cloak_swirl", x:en.x, y:en.y, t:0, maxT:0.45 });
    if(_rnFrogs.length < frogCnt) spawnRisottoFrogs(frogCnt - _rnFrogs.length);
    if(typeof addFloater === "function") addFloater(en.x, en.y - 42, "IRON-DUST CAMOUFLAGE!!", "#cbd5e1");
  }
  window.getRisottoMoves = function(en){
    const mv = new Array(
      { id:"p5b_rn_cloak",   label:"METALLICA: IRON-DUST INVISIBILITY!",        windup:0.36 },
      { id:"p5b_rn_vomit",   label:"BLOOD-IRON DRAIN: VOMIT RAZORS & SCALPELS!",windup:0.52 },
      { id:"p5b_rn_swarm",   label:"METALLICA: IRON-SAND SWARM AMBUSH!",        windup:0.44 },
      { id:"p5b_rn_scissor", label:"METALLICA: ARM SCISSOR-BLADE CLEAVE!",      windup:0.42 }
    );
    if(en && (en._rnPhase2 || en.hp <= (en.maxHp || 1950) * 0.50)){
      mv.push({ id:"p5b_rn_phase2", label:"[50% PHASE 2] TOTAL BLOOD-IRON ANEMIA & STALK!", windup:0.44 });
    }
    return mv;
  };
  const _origRnExec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, m, ang, dist){
    if(!en || en.weapon !== "metallica"){ if(_origRnExec) _origRnExec(en, m, ang, dist); return; }
    if(!m || typeof state === "undefined" || !state.player) return;
    const p = state.player, a = Math.atan2(p.y - en.y, p.x - en.x), p2 = !!en._rnPhase2;
    if(en._rnScissor || en._rnVomit){ en.attackCd = 1.0; en.windup = 0; return; }
    en.attackCd = p2 ? 1.45 : 1.80; en.windup = 0;
    if(m.id === "p5b_rn_phase2"){
      if(!en._rnPhase2 && en.hp > en.maxHp * 0.50) return;
      en._rnPhase2 = true; en._rnPhase2Done = true;
      triggerRisottoCloak(en, 4);
      en._rnVomit = { t:0, warnT:0.50, burst:false, px:p.x, py:p.y, dmg:Math.round((en.dmg||36) * 0.95) };
      if(typeof addFloater === "function") addFloater(en.x, en.y - 46, "TOTAL BLOOD-IRON DEPLETION!!", "#facc15");
      return;
    }
    if(m.id === "p5b_rn_cloak"){
      triggerRisottoCloak(en, p2 ? 4 : 3);
    } else if(m.id === "p5b_rn_vomit"){
      en._rnVomit = { t:0, warnT:0.54, burst:false, px:p.x, py:p.y, dmg:Math.round((en.dmg||36) * 0.88) };
      if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "IRON-IRON CHOKING!!", "#fde047");
    } else if(m.id === "p5b_rn_swarm"){
      const facs = new Array("p5_metallica_colony", "p5_razor_skitter", "p5_razor_skitter");
      facs.forEach((fc, idx) => {
        const sa = a + (idx - 1) * 1.15, sx = Math.max(70, Math.min((canvas?canvas.width:1280)-70, p.x + Math.cos(sa)*165));
        const sy = Math.max(75, Math.min((canvas?canvas.height:720)-240, p.y + Math.sin(sa)*135));
        _rnFx.push({ kind:"cloak_swirl", x:sx, y:sy, t:0, maxT:0.42 });
        if(state.enemies && state.enemies.length < 10){
          const mt = (window.PART5_ENEMY_META && window.PART5_ENEMY_META[fc]) || { hp:124, dmg:27, speed:220, r:17, col:"#94a3b8" };
          state.enemies.push({ x:sx, y:sy, vx:0, vy:0, r:mt.r, hp:mt.hp, maxHp:mt.hp, dmg:mt.dmg, speed:mt.speed, color:mt.col, faction:fc, archetype:(fc==="p5_metallica_colony"?"sniper":"rusher"), aiState:"chase", attackCd:0.9, windup:0, stun:0, hitFlash:0 });
        }
      });
      if(typeof addFloater === "function") addFloater(en.x, en.y - 40, "METALLICA SWARM AMBUSH!!", "#cbd5e1");
    } else if(m.id === "p5b_rn_scissor"){
      en._rnScissor = { t:0, lungeT:0.32, maxT:0.68, ang:a, slashed:false, dmg:Math.round((en.dmg||36) * 1.05) };
    }
  };
  const _origRnStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_origRnStep) _origRnStep(dt);
    if(typeof state === "undefined" || !state || !state.player || !state.enemies) return;
    const p = state.player, w = canvas ? canvas.width : 1280, h = canvas ? canvas.height : 720, pBot = h - 224;
    if((p._rnAnemiaT || 0) > 0){ p._rnAnemiaT = Math.max(0, p._rnAnemiaT - dt); if(p.stamina != null) p.stamina = Math.max(0, p.stamina - 16 * dt); }
    for(let i = _rnFx.length - 1; i >= 0; i--){ _rnFx[i].t += dt; if(_rnFx[i].t >= _rnFx[i].maxT) _rnFx.splice(i, 1); }
    for(let i = _rnVomit.length - 1; i >= 0; i--){
      const vm = _rnVomit[i]; if(vm._s9) continue; vm.x += vm.vx * dt; vm.y += vm.vy * dt; vm.vy += 320 * dt; vm.life -= dt;
      if(vm.t > 0.14 && Math.hypot(p.x - vm.x, p.y - vm.y) <= 20){ if(typeof hurtPlayer === "function") hurtPlayer(10, true); vm.life = 0; }
      vm.t = (vm.t || 0) + dt; if(vm.life <= 0) _rnVomit.splice(i, 1);
    }
    const rn = state.enemies.find(e => e && e.hp > 0 && e.weapon === "metallica");
    // Step Hopping Frogs — Stepping On, Swinging Near, Dashing, or Shooting Any Frog Reveals Cloaked Risotto!
    for(let i = _rnFrogs.length - 1; i >= 0; i--){
      const fg = _rnFrogs[i]; fg.life -= dt;
      if(fg.z > 0 || fg.vz > 0){ fg.z += fg.vz * dt; fg.vz -= 680 * dt; fg.x += fg.vx * dt; fg.y += fg.vy * dt; if(fg.z <= 0){ fg.z = 0; fg.vz = 0; fg.vx = 0; fg.vy = 0; } }
      else { fg.hopCd -= dt; if(fg.hopCd <= 0){ fg.hopCd = 0.50 + Math.random() * 0.50; fg.ang += (Math.random() - 0.5) * 1.6; fg.vz = 210; fg.vx = Math.cos(fg.ang) * 155; fg.vy = Math.sin(fg.ang) * 155; } }
      fg.x = Math.max(54, Math.min(w - 54, fg.x)); fg.y = Math.max(58, Math.min(pBot - 16, fg.y));
      const dPl = Math.hypot(p.x - fg.x, p.y - fg.y);
      const pSwinging = ((p.attackTimer || 0) > 0 || (p.barrageTimer || 0) > 0 || (p.dashTimer || 0) > 0 || (p.atkCd || 0) > 0.12);
      const hitFx = (state.effects || new Array()).some(ef => ef && Math.hypot((ef.tx || ef.x || 0) - fg.x, (ef.ty || ef.y || 0) - fg.y) <= 85);
      const hitProj = (state.projectiles || new Array()).some(pr => pr && pr.fromPlayer && Math.hypot(pr.x - fg.x, pr.y - fg.y) <= 44);
      if(dPl <= 36 || (pSwinging && dPl <= 92) || hitFx || hitProj){
        _rnFx.push({ kind:"frog_burst", x:fg.x, y:fg.y, t:0, maxT:0.48 });
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
        p._rnAnemiaT = 0; if(p.stamina != null) p.stamina = Math.min(p.maxStamina || 100, p.stamina + 40);
        if(rn && rn._rnCloaked){
          rn._rnCloaked = false; rn.invuln = 0; rn.stun = 1.05;
          _rnFx.push({ kind:"cloak_swirl", x:rn.x, y:rn.y, t:0, maxT:0.55 });
          if(typeof addFloater === "function") addFloater(rn.x, rn.y - 44, "FROG IRON SPLASH — RISOTTO EXPOSED!!", "#ef4444");
        } else if(typeof addFloater === "function"){ addFloater(fg.x, fg.y - 24, "+40 IRON VITALITY!", "#4ade80"); }
        _rnFrogs.splice(i, 1); continue;
      }
      if(fg.life <= 0) _rnFrogs.splice(i, 1);
    }
    if(!rn) return;
    if(!rn._rnInit){ rn._rnInit = true; triggerRisottoCloak(rn, 3); }
    if(!rn._rnPhase2Done && rn.hp <= rn.maxHp * 0.50 && !rn._rnScissor){ rn._rnPhase2 = true; rn._rnPhase2Done = true; triggerRisottoCloak(rn, 4); }
    // While Invisible, Risotto Evades Direct Damage Until a Frog Is Killed!
    if(rn._rnCloaked){
      rn._rnCloakT = Math.max(0, (rn._rnCloakT || 0) - dt); rn.invuln = 0.15;
      const hasLiveFrog = (state.enemies || new Array()).some(f => f && f.hp > 0 && f.faction === "p5_sard_frog"); if(rn._rnCloakT <= 0 || !hasLiveFrog){ rn._rnCloaked = false; _rnFx.push({ kind:"cloak_swirl", x:rn.x, y:rn.y, t:0, maxT:0.42 }); }
    }
    if(rn._rnVomit){
      const vm = rn._rnVomit; vm.t += dt; vm.px = p.x; vm.py = p.y;
      if(vm.t >= vm.warnT && !vm.burst){
        vm.burst = true; state.shake = 16; p._rnAnemiaT = 3.2;
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
        if(typeof hurtPlayer === "function") hurtPlayer(vm.dmg, true);
        if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "COUGHING UP SCALPELS & RAZORS!!", "#ef4444");
        for(let k = 0; k < 16; k++){ const va = (k / 16) * 6.283; _rnVomit.push({ x:p.x, y:p.y - 8, vx:Math.cos(va)*(180 + (k%3)*55), vy:Math.sin(va)*165 - 125, ang:va, kind:(k%3), t:0, life:1.25 }); }
      }
      if(vm.t >= vm.warnT + 0.45) rn._rnVomit = null;
    }
    if(rn._rnScissor){
      const sc = rn._rnScissor; sc.t += dt; rn.attackCd = 1.6; rn.windup = 0;
      if(sc.t < sc.lungeT){ rn.angle = sc.ang; rn.x += Math.cos(sc.ang) * 510 * dt; rn.y += Math.sin(sc.ang) * 510 * dt; }
      else if(!sc.slashed){
        sc.slashed = true; rn._rnCloaked = false; state.shake = 18;
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
        _rnFx.push({ kind:"scissor_cleave", x:rn.x + Math.cos(sc.ang)*28, y:rn.y + Math.sin(sc.ang)*28, ang:sc.ang, t:0, maxT:0.34 });
        if(Math.hypot(p.x - rn.x, p.y - rn.y) <= 76 && typeof hurtPlayer === "function"){ hurtPlayer(sc.dmg); p.x += Math.cos(sc.ang)*44; p.y += Math.sin(sc.ang)*44; }
      }
      if(sc.t >= sc.maxT) rn._rnScissor = null;
    }
  };
  window.drawRisottoBossModel = function(ctx, en, isPortrait){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, p = (typeof state !== "undefined" && state) ? state.player : null;
    if(!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y)){
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      _rnFrogs.forEach(fg => {
        ctx.fillStyle = "rgba(15,23,42,0.34)"; ctx.beginPath(); ctx.ellipse(fg.x, fg.y + 4, 13, 7, 0, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "rgba(74,222,128,0.75)"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.arc(fg.x, fg.y, 21 + Math.sin(t * 8) * 3, 0, 6.283); ctx.stroke();
        const fy = fg.y - (fg.z || 0);
        ctx.fillStyle = "#16a34a"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.ellipse(fg.x, fy, 11, 8.5, fg.ang, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(fg.x + Math.cos(fg.ang)*6, fy - 3, 2.4, 0, 6.283); ctx.arc(fg.x + Math.cos(fg.ang)*6, fy + 3, 2.4, 0, 6.283); ctx.fill();
      });
      // Crimson-Violet Blood-Iron Aura & Ring of Thrusting Silver Blades + Vomited Needles/Razors (`image_X8ogTW` & `image_C9VPqL`)!
      if(en._rnVomit && p){
        const wk = Math.min(1, en._rnVomit.t / en._rnVomit.warnT);
        const vg = ctx.createRadialGradient(p.x, p.y, 8, p.x, p.y, 64);
        vg.addColorStop(0, "rgba(220,38,38,0.38)"); vg.addColorStop(1, "rgba(147,51,234,0)");
        ctx.fillStyle = vg; ctx.beginPath(); ctx.arc(p.x, p.y, 64, 0, 6.283); ctx.fill();
        for(let b = 0; b < 8; b++){
          const ba = b * 0.7854, br = 54 - wk * 24;
          ctx.save(); ctx.translate(p.x + Math.cos(ba)*br, p.y + Math.sin(ba)*br); ctx.rotate(ba + 3.1416);
          ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.moveTo(-8, -2.5); ctx.lineTo(12, 0); ctx.lineTo(-8, 2.5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        }
      }
      _rnVomit.forEach(vm => {
        ctx.save(); ctx.translate(vm.x, vm.y); ctx.rotate(vm.ang + t * 15);
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#991b1b"; ctx.lineWidth = 1.3;
        if(vm.kind === 1){ ctx.fillRect(-7, -3.5, 14, 7); ctx.strokeRect(-7, -3.5, 14, 7); }
        else { ctx.beginPath(); ctx.moveTo(-11, -1.6); ctx.lineTo(12, 0); ctx.lineTo(-11, 1.6); ctx.closePath(); ctx.fill(); ctx.stroke(); }
        ctx.restore();
      });
      _rnFx.forEach(f => {
        const k = f.t / f.maxT, inv = 1 - k; ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.ang || 0);
        ctx.strokeStyle = f.kind === "frog_burst" ? "#ef4444" : "#cbd5e1"; ctx.lineWidth = 9 * inv;
        ctx.beginPath(); ctx.arc(0, 0, 26 + k * 56, f.kind === "scissor_cleave" ? -1.25 : 0, f.kind === "scissor_cleave" ? 1.25 : 6.283); ctx.stroke(); ctx.restore();
      });
      ctx.restore();
    }
    ctx.save();
    const cloaked = (!isPortrait && en && en._rnCloaked);
    if(cloaked){
      ctx.globalAlpha = 0.14 + Math.sin(t * 18) * 0.05;
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.6; ctx.strokeRect(-16, -24, 34, 48);
    }
    // 1. Iconic Black-and-White Zebra Striped Trousers (`image_XPHPow.png`)!
    const wp = t * 5.2, step = Math.sin(wp) * 7.2;
    new Array(-1, 1).forEach(sd => {
      const lx = sd * step, ly = sd * 11;
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(lx - 8, ly - 4.8, 16, 9.6, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#090d16"; ctx.fillRect(lx - 5, ly - 4.4, 3.5, 8.8); ctx.fillRect(lx + 1.5, ly - 4.4, 3.5, 8.8);
      ctx.beginPath(); ctx.ellipse(lx + 8, ly, 5.5, 3.8, 0, 0, 6.283); ctx.fill();
    });
    // 2. Arms + Gold Wrist Cuffs + Giant Metallica-Infused Surgical Shears (`image_BQ5C62.png`!)
    const scis = (!isPortrait && en && en._rnScissor);
    drawP5Limb(ctx, 0, -19, 10, -18, 17, -11, "#18181b", "#eab308", "#eab686", 9.0, 7.8);
    drawP5Limb(ctx, 0, 19, 11, 16, scis ? 27 : 19, scis ? 5 : 10, "#18181b", "#eab308", "#eab686", 9.2, 8.0);
    if(scis || isPortrait){
      ctx.save(); ctx.translate(scis ? 27 : 19, scis ? 5 : 10);
      const snap = scis ? Math.sin((scis.t / scis.maxT) * 6.283) * 0.25 : 0.22;
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-2, -2); ctx.lineTo(32, -10 * (0.4 + snap)); ctx.lineTo(15, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.moveTo(-2, 2); ctx.lineTo(32, 10 * (0.4 + snap)); ctx.lineTo(15, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Tiny Screaming Stitched Metallica Units Clinging to the Scissor Blades (`image_BQ5C62.png`!)
      new Array({x:10,y:-4},{x:18,y:4},{x:6,y:5}).forEach(mb => {
        ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(mb.x, mb.y, 3.6, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#090d16"; ctx.fillRect(mb.x + 0.5, mb.y - 1.5, 1.4, 1.4); ctx.fillRect(mb.x + 0.5, mb.y + 0.6, 1.4, 1.4);
      });
      ctx.restore();
    }
    // 3. Open Black Long-Coat, Bare Muscular Chest, Black X-Harness & Ornate Gold Buckle (`image_8sXJqT` & `image_XPHPow`)
    ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.roundRect(-14, -22, 27, 44, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#eab686"; ctx.beginPath(); ctx.roundRect(-2, -12, 14, 24, 5); ctx.fill();
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(-2, -14); ctx.lineTo(11, 14); ctx.moveTo(-2, 14); ctx.lineTo(11, -14); ctx.stroke();
    ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(1, -5, 8, 10, 2); ctx.fill(); ctx.stroke();
    // 4. Charcoal Gothic Hood, 7 Hanging Gold Ball-Tags, Ice-White Parted Bangs & Black/Crimson Eyes (`image_YkYYUm`)!
    ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.arc(5.5, 0, 10.2, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e0f2fe"; ctx.beginPath(); ctx.moveTo(8, -7); ctx.lineTo(15, -2); ctx.lineTo(11, 0); ctx.lineTo(15, 3); ctx.lineTo(8, 7); ctx.closePath(); ctx.fill();
    new Array(-13, -9, -4.5, 0, 4.5, 9, 13).forEach(by => {
      ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.arc(2 - Math.abs(by)*0.45, by, 2.7, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(12.2, -3.6, 2.3, 0, 6.283); ctx.arc(12.2, 3.6, 2.3, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#f43f5e"; ctx.fillRect(11.9, -4.4, 1.6, 1.6); ctx.fillRect(11.9, 2.8, 1.6, 1.6);
    ctx.restore();
  };

// === RISOTTO NERO V2: KILLABLE FROGS, ANIME MODEL & ANIMATED SKILLS ===
  window.PART5_ENEMY_META.p5_sard_frog = { name:"Sardinian Iron-Rich Frog", hp:22, dmg:0, speed:0, r:17, col:"#16a34a" };
  spawnRisottoFrogs = function(cnt){
    if(typeof state === "undefined" || !state || !state.enemies || typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, pTop = 58, pBot = h - 232;
    for(let i = 0; i < cnt; i++){
      const fx = 90 + Math.random() * Math.max(200, w - 180), fy = pTop + 40 + Math.random() * Math.max(120, pBot - pTop - 80);
      state.enemies.push({ id:"frog_"+Math.random(), x:fx, y:fy, vx:0, vy:0, kbVx:0, kbVy:0, animPhase:0, z:0, vz:0, hopCd:0.2 + Math.random()*0.4, ang:Math.random()*6.283, r:17, hp:22, maxHp:22, dmg:0, speed:0, maxSpeed:0, color:"#16a34a", faction:"p5_sard_frog", type:"grunt", archetype:"rusher", aiState:"idle", attackCd:99, windup:0, stun:0, hitFlash:0 });
    }
  };
  const _rnV2Exec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, m, ang, dist){
    if(!en || en.weapon !== "metallica"){ if(_rnV2Exec) _rnV2Exec(en, m, ang, dist); return; }
    if(!m || typeof state === "undefined" || !state.player) return;
    const p = state.player, a = Math.atan2(p.y - en.y, p.x - en.x), p2 = !!en._rnPhase2;
    if(en._rnScissor || en._rnVomit){ en.attackCd = 1.0; en.windup = 0; return; }
    en.attackCd = p2 ? 1.55 : 1.90; en.windup = 0;
    if(m.id === "p5b_rn_scissor"){
      en._rnScissor = { t:0, windT:0.58, lungeT:0.86, maxT:1.25, ang:a, ox:en.x, oy:en.y, slashed:false, dmg:Math.round((en.dmg||36)*1.08) };
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("hit_light"); }catch(e){} }
      return;
    }
    if(m.id === "p5b_rn_vomit"){
      en._rnVomit = { t:0, warnT:0.52, endT:1.95, px:p.x, py:p.y, spitT:0, dmg:Math.round((en.dmg||36)*0.90) };
      en._rnCastPoseT = 1.65;
      if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "BLOOD-IRON DRAIN!!", "#facc15");
      return;
    }
    if(m.id === "p5b_rn_swarm") en._rnCastPoseT = 0.85;
    if(_rnV2Exec) _rnV2Exec(en, m, ang, dist);
  };
  const _rnNeedles = new Array();
  const _rnV2Step = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(typeof state !== "undefined" && state && state.enemies){
      state.enemies.forEach(e => {
        if(e && e.weapon === "metallica" && e._rnScissor && e._rnScissor.t < e._rnScissor.windT){ e.x = e._rnScissor.ox; e.y = e._rnScissor.oy; }
      });
    }
    if(_rnV2Step) _rnV2Step(dt);
    if(typeof state === "undefined" || !state || !state.player || !state.enemies) return;
    const p = state.player, w = canvas ? canvas.width : 1280, h = canvas ? canvas.height : 720, pBot = h - 224;
    for(let i = _rnNeedles.length - 1; i >= 0; i--){ _rnNeedles[i].t += dt; if(_rnNeedles[i].t >= _rnNeedles[i].maxT) _rnNeedles.splice(i, 1); }
    const rn = state.enemies.find(e => e && e.hp > 0 && e.weapon === "metallica");
    // Step & Check Kill/Stomp on Live Frog Entities (`p5_sard_frog`)!
    for(let i = state.enemies.length - 1; i >= 0; i--){
      const fg = state.enemies[i]; if(!fg || fg.faction !== "p5_sard_frog") continue;
      fg.vx = 0; fg.vy = 0; fg.attackCd = 99;
      if((fg.z || 0) > 0 || (fg.vz || 0) > 0){ fg.z += fg.vz*dt; fg.vz -= 680*dt; fg.x += (fg.jvx||0)*dt; fg.y += (fg.jvy||0)*dt; if(fg.z <= 0){ fg.z = 0; fg.vz = 0; fg.jvx = 0; fg.jvy = 0; } }
      else { fg.hopCd = (fg.hopCd || 0.4) - dt; if(fg.hopCd <= 0){ fg.hopCd = 0.55 + Math.random()*0.5; fg.ang = (fg.ang||0) + (Math.random()-0.5)*1.6; fg.vz = 215; fg.jvx = Math.cos(fg.ang)*160; fg.jvy = Math.sin(fg.ang)*160; } }
      fg.x = Math.max(54, Math.min(w - 54, fg.x)); fg.y = Math.max(58, Math.min(pBot - 16, fg.y));
      if(Math.hypot(p.x - fg.x, p.y - fg.y) <= 32) fg.hp = 0;
      if(fg.hp <= 0){
        _rnFx.push({ kind:"frog_burst", x:fg.x, y:fg.y, t:0, maxT:0.48 });
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("hit_heavy"); }catch(e){} }
        p._rnAnemiaT = 0; p._rnKneelT = 0; if(p.stamina != null) p.stamina = Math.min(p.maxStamina || 100, p.stamina + 40);
        if(rn && rn._rnCloaked){ rn._rnCloaked = false; rn.stun = 1.05; _rnFx.push({ kind:"cloak_swirl", x:rn.x, y:rn.y, t:0, maxT:0.50 }); if(typeof addFloater === "function") addFloater(rn.x, rn.y - 46, "FROG IRON SPLASH — RISOTTO REVEALED!!", "#ef4444"); }
        state.enemies.splice(i, 1);
      }
    }
    if((p._rnKneelT || 0) > 0){
      p._rnKneelT = Math.max(0, p._rnKneelT - dt);
      if(p._rnPinX != null){ p.x = p._rnPinX; p.y = p._rnPinY; }
      p.vx = 0; p.vy = 0; p.dashTimer = 0; p.barrageTimer = 0;
    }
    if(!rn) return;
    if((rn._rnCastPoseT || 0) > 0) rn._rnCastPoseT = Math.max(0, rn._rnCastPoseT - dt);
    if(rn._rnVomit){
      const vm = rn._rnVomit; vm.t += dt;
      if(vm.t < vm.warnT){ vm.px = p.x; vm.py = p.y; }
      else {
        if(!vm.locked){ vm.locked = true; p._rnPinX = p.x; p._rnPinY = p.y; p._rnKneelT = 1.38; p._rnAnemiaT = 3.2; state.shake = 16; if(typeof hurtPlayer === "function") hurtPlayer(vm.dmg, true); if(typeof addFloater === "function") addFloater(p.x, p.y - 48, "KNEELING — COUGHING UP SCALPELS!!", "#ef4444"); }
        vm.spitT -= dt;
        if(vm.spitT <= 0 && vm.t < vm.endT - 0.15){
          vm.spitT = 0.14; const fa = p.angle || 0;
          new Array(-0.32, 0, 0.32).forEach(off => { _rnVomit.push({ x:p.x + Math.cos(fa)*12, y:p.y + Math.sin(fa)*12 - 6, vx:Math.cos(fa+off)*240, vy:Math.sin(fa+off)*180 - 95, ang:fa+off, t:0, life:0.95 }); });
          const na = Math.random() * 6.283, nr = 26 + Math.random() * 42;
          _rnNeedles.push({ x:p.x + Math.cos(na)*nr, y:p.y + Math.sin(na)*nr, ang:(Math.random()-0.5)*0.5, t:0, maxT:1.15 });
        }
      }
      if(vm.t >= vm.endT){ p._rnKneelT = 0; p._rnPinX = null; rn._rnVomit = null; }
    }
    if(rn._rnScissor){
      const sc = rn._rnScissor; sc.t += dt; rn.attackCd = 1.6; rn.windup = 0;
      if(sc.t < sc.windT){ sc.ang = Math.atan2(p.y - rn.y, p.x - rn.x); rn.angle = sc.ang; rn.x = sc.ox; rn.y = sc.oy; }
      else if(sc.t < sc.lungeT){ rn.angle = sc.ang; rn.x += Math.cos(sc.ang) * 690 * dt; rn.y += Math.sin(sc.ang) * 690 * dt; }
      else if(!sc.slashed){
        sc.slashed = true; rn._rnCloaked = false; state.shake = 20;
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
        if(state.effects) state.effects.push({ type:"stand_m1_strike", x:rn.x + Math.cos(sc.ang)*34, y:rn.y + Math.sin(sc.ang)*34, tx:p.x, ty:p.y, angle:sc.ang, dir:1, r:92, heavy:true, color:"#e2e8f0", life:0.28, maxLife:0.28 });
        _rnFx.push({ kind:"scissor_cleave", x:rn.x + Math.cos(sc.ang)*32, y:rn.y + Math.sin(sc.ang)*32, ang:sc.ang, t:0, maxT:0.36 });
        if(Math.hypot(p.x - rn.x, p.y - rn.y) <= 84 && typeof hurtPlayer === "function"){ hurtPlayer(sc.dmg); p.x += Math.cos(sc.ang)*52; p.y += Math.sin(sc.ang)*52; }
      }
      if(sc.t >= sc.maxT) rn._rnScissor = null;
    }
  };
  const _rnV2FrogDraw = window.drawPart5EnemyModel;
  window.drawPart5EnemyModel = function(ctx, en){
    if(en && en.faction === "p5_sard_frog"){
      const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, z = en.z || 0;
      ctx.save();
      ctx.fillStyle = "rgba(15,23,42,0.35)"; ctx.beginPath(); ctx.ellipse(0, 4, 13, 7, 0, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "rgba(74,222,128,0.72)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 21 + Math.sin(t*8)*3, 0, 6.283); ctx.stroke();
      ctx.translate(0, -z); ctx.fillStyle = "#16a34a"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(0, 0, 11.5, 8.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(6, -3.5, 2.5, 0, 6.283); ctx.arc(6, 3.5, 2.5, 0, 6.283); ctx.fill();
      ctx.restore(); return true;
    }
    return _rnV2FrogDraw ? _rnV2FrogDraw(ctx, en) : false;
  };
  window.drawRisottoBossModel = function(ctx, en, isPortrait){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, p = (typeof state !== "undefined" && state) ? state.player : null;
    if(!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y)){
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if(en._rnScissor && en._rnScissor.t < en._rnScissor.windT){
        const sc = en._rnScissor, wk = sc.t / sc.windT; ctx.save(); ctx.translate(en.x, en.y); ctx.rotate(sc.ang);
        ctx.fillStyle = "rgba(226,232,240," + (0.14 + wk*0.18) + ")"; ctx.fillRect(0, -24, 245, 48);
        ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.2; ctx.strokeRect(0, -24, 245, 48); ctx.restore();
      }
      if(p && (p._rnKneelT || 0) > 0){
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(p.x, p.y + 8, 28, 16, 0, 0, 6.283); ctx.stroke();
        ctx.fillStyle = "#fef08a"; ctx.font = "900 8px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.fillText("STUNNED — VOMITING SCALPELS!", p.x, p.y - 46);
      }
      _rnNeedles.forEach(nd => {
        const k = Math.min(1, nd.t / 0.14), inv = 1 - Math.max(0, (nd.t - 0.85) / 0.30);
        ctx.save(); ctx.translate(nd.x, nd.y); ctx.rotate(nd.ang); ctx.globalAlpha = Math.max(0, inv);
        ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(-3, 2); ctx.lineTo(0, -24 * k); ctx.lineTo(3, 2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      });
      _rnVomit.forEach(vm => {
        ctx.save(); ctx.translate(vm.x, vm.y); ctx.rotate(vm.ang + t * 16);
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#991b1b"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(-10, -2.2); ctx.lineTo(11, 0); ctx.lineTo(-10, 2.2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      });
      _rnFx.forEach(f => {
        const k = f.t / f.maxT, inv = 1 - k; ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.ang || 0);
        if(f.kind === "mouth_jet"){ ctx.fillStyle = "rgba(220,38,38,"+(0.68*inv)+")"; ctx.beginPath(); ctx.moveTo(0,-3); ctx.lineTo(34+k*24,-12); ctx.lineTo(34+k*24,12); ctx.lineTo(0,3); ctx.closePath(); ctx.fill(); ctx.restore(); return; } ctx.strokeStyle = f.kind === "frog_burst" ? "#ef4444" : "#f8fafc"; ctx.lineWidth = (f.kind === "scissor_cleave" ? 13 : 9) * inv;
        ctx.beginPath(); ctx.arc(0, 0, 32 + k * 58, f.kind === "scissor_cleave" ? -1.3 : 0, f.kind === "scissor_cleave" ? 1.3 : 6.283); ctx.stroke(); ctx.restore();
      });
      ctx.restore();
    }
    ctx.save();
    if(!isPortrait && en && en._rnCloaked) ctx.globalAlpha = 0.08 + Math.sin(t * 20) * 0.03;
    const sc = (!isPortrait && en) ? en._rnScissor : null, cast = (!isPortrait && en && (en._rnCastPoseT || 0) > 0);
    const scPhase = !sc ? 0 : (sc.t < sc.windT ? 1 : (sc.t < sc.lungeT ? 2 : 3));
    // Striped Black-and-White Assassin Trousers (`#090d16` & `#f1f5f9`)
    drawP5Legs(ctx, t * 5.2, 1.08, "#18181b", scPhase === 2 ? 0.95 : 0.35);
    ctx.fillStyle = "#f1f5f9"; ctx.fillRect(0, -13, 4, 5); ctx.fillRect(0, 8, 4, 5);
    // Left Arm (Extended Outward in `image_Vrn7ry.png` Magnetic Claw Pose When Casting!) & Right Arm (Thrown Back -> Giant Twin Scissor!)
    let lEx = cast ? 12 : 9, lEy = cast ? -22 : -18, lHx = cast ? 23 : 16, lHy = cast ? -16 : -11; if(scPhase === 1 || scPhase === 2){ lEx = 11; lEy = -14; lHx = 16; lHy = 10; } else if(scPhase === 3){ const sl = Math.min(1, (sc.t - sc.lungeT)*4.5); lEx = 11 - sl*16; lEy = -14 - sl*12; lHx = 16 - sl*10; lHy = 10 - sl*36; } drawP5Limb(ctx, 0, -19, lEx, lEy, lHx, lHy, "#18181b", "#eab308", "#d4a373", 8.8, 7.8);
    let rEx = 10, rEy = 18, rHx = 18, rHy = 11, sAng = 0.25, open = 0.34;
    if(scPhase === 1 || scPhase === 2){ rEx = 10; rEy = 15; rHx = 15; rHy = -10; sAng = 0.0; open = 0.36; }
    else if(scPhase === 3){ const sl = Math.min(1, (sc.t - sc.lungeT) * 4.5); rEx = 10 - sl*14; rEy = 15 + sl*12; rHx = 15 - sl*8; rHy = -10 + sl*36; sAng = 0.0; open = 0.04; }
    drawP5Limb(ctx, 0, 19, rEx, rEy, rHx, rHy, "#18181b", "#eab308", "#d4a373", 9.0, 8.0);
    if(scPhase > 0 || isPortrait){ const bArms = scPhase > 0 ? new Array({ex:lEx,ey:lEy,hx:lHx,hy:lHy,sd:-1},{ex:rEx,ey:rEy,hx:rHx,hy:rHy,sd:1}) : new Array({ex:rEx,ey:rEy,hx:rHx,hy:rHy,sd:1}); bArms.forEach(ba => { const bAng = Math.atan2(ba.hy - ba.ey, ba.hx - ba.ex); ctx.save(); ctx.translate(ba.hx, ba.hy); ctx.rotate(bAng); ctx.fillStyle = ba.sd < 0 ? "#f8fafc" : "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.moveTo(-16, ba.sd*2); ctx.lineTo(54, 0); ctx.lineTo(-10, ba.sd*10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(-8, ba.sd*2); ctx.lineTo(50, 0); ctx.lineTo(-6, ba.sd*5); ctx.closePath(); ctx.fill(); ctx.restore(); }); if(false){}
      ctx.save(); ctx.translate(rHx, rHy); ctx.rotate(sAng);
      const snipOpen = (scPhase === 1) ? (0.14 + Math.abs(Math.sin(t * 9)) * 0.34) : open; new Array(-1, 1).forEach(sd => { ctx.save(); ctx.rotate(sd * snipOpen); ctx.fillStyle = sd < 0 ? "#f8fafc" : "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.1; ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(68, sd * 11.5); ctx.lineTo(46, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(6, sd*1.5); ctx.lineTo(64, sd*10.5); ctx.lineTo(44, sd*2); ctx.closePath(); ctx.fill(); ctx.restore(); });
      ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.arc(3, 0, 3.4, 0, 6.283); ctx.fill(); ctx.restore();
    }
    // Cropped Open Black Coat Exposing Bare Tan Chest + Diagonal Black Chest Straps (`image_Vrn7ry.png`!)
    drawP5Torso(ctx, 1.08, "#18181b", "#27272a", "#eab308", "#d4a373", null, scPhase === 1 ? -0.35 : (scPhase === 3 ? 0.38 : 0));
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(2, -11); ctx.lineTo(10, 0); ctx.lineTo(2, 11); ctx.stroke();
    // Dark Jester Hood + Parted Silver-White Bangs + Pitch-Black Sclera & Crimson Irises + 4 Hanging Gold Bells!
    ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.arc(6, 0, 9.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d4a373"; ctx.beginPath(); ctx.ellipse(9.5, 0, 5.2, 6.4, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#f1f5f9"; ctx.beginPath(); ctx.moveTo(5, -6.5); ctx.lineTo(13, -3.5); ctx.lineTo(8, 0); ctx.lineTo(13, 3.5); ctx.lineTo(5, 6.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(11.4, -3.4, 2.3, 0, 6.283); ctx.arc(11.4, 3.4, 2.3, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#e11d48"; ctx.fillRect(11.1, -4.1, 1.5, 1.5); ctx.fillRect(11.1, 2.6, 1.5, 1.5);
    new Array(-13, -6, 6, 13).forEach((by, idx) => {
      const tx = idx % 2 === 0 ? -7 : 12; ctx.strokeStyle = "#18181b"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(4, by*0.6); ctx.lineTo(tx, by); ctx.stroke();
      ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(tx, by, 3.8, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  };

// === RISOTTO NERO V3: LONG SUSPENSEFUL ANIMATIONS & MULTI-STAGE SKILLS ===
  const _rnV3Exec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, m, ang, dist){
    if(!en || en.weapon !== "metallica"){ if(_rnV3Exec) _rnV3Exec(en, m, ang, dist); return; }
    if(!m || typeof state === "undefined" || !state.player) return;
    const p = state.player, a = Math.atan2(p.y - en.y, p.x - en.x), p2 = !!en._rnPhase2;
    if(en._rnScissor || en._rnVomit || en._rnSwarmCast || en._rnCloakCast){ en.attackCd = 1.2; en.windup = 0; return; }
    en.attackCd = p2 ? 2.10 : 2.55; en.windup = 0;
    if(m.id === "p5b_rn_scissor"){
      en._rnScissor = { t:0, forgeT:1.45, lungeT:1.85, maxT:2.95, ang:a, ox:en.x, oy:en.y, slashed:false, dmg:Math.round((en.dmg||36)*1.15) };
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("hit_light"); }catch(e){} }
      if(typeof addFloater === "function") addFloater(en.x, en.y - 44, "METALLICA: FORGING SCISSOR BLADE!!", "#e2e8f0");
      return;
    }
    if(m.id === "p5b_rn_vomit"){
      en._rnVomit = { t:0, warnT:0.95, endT:3.30, px:p.x, py:p.y, spitT:0, ox:en.x, oy:en.y, dmg:Math.round((en.dmg||36)*0.95) };
      en._rnCastPoseT = 3.10;
      if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "BLOOD-IRON CONSTRICTION!!", "#facc15");
      return;
    }
    if(m.id === "p5b_rn_swarm"){
      const pts = new Array();
      new Array(-1.15, 0, 1.15).forEach((off, idx) => {
        const sa = a + off, sx = Math.max(70, Math.min((canvas?canvas.width:1280)-70, p.x + Math.cos(sa)*175));
        const sy = Math.max(75, Math.min((canvas?canvas.height:720)-240, p.y + Math.sin(sa)*140));
        pts.push({ x:sx, y:sy, fc:(idx===1 ? "p5_metallica_colony" : "p5_razor_skitter") });
      });
      en._rnSwarmCast = { t:0, spawnT:0.95, maxT:1.85, ox:en.x, oy:en.y, pts:pts, spawned:false };
      en._rnCastPoseT = 1.85;
      if(typeof addFloater === "function") addFloater(en.x, en.y - 44, "METALLICA: IRON-SAND AMBUSH!!", "#cbd5e1");
      return;
    }
    if(m.id === "p5b_rn_cloak"){
      en._rnCloakCast = { t:0, fadeT:1.10, maxT:1.45, ox:en.x, oy:en.y, frogs:(p2 ? 4 : 3), done:false };
      if(typeof addFloater === "function") addFloater(en.x, en.y - 44, "GATHERING IRON-DUST VEIL...", "#94a3b8");
      return;
    }
    if(m.id === "p5b_rn_phase2"){
      if(!en._rnPhase2 && en.hp > en.maxHp * 0.50) return;
      en._rnPhase2 = true; en._rnPhase2Done = true;
      en._rnCloakCast = { t:0, fadeT:0.95, maxT:1.25, ox:en.x, oy:en.y, frogs:4, done:false };
      en._rnVomit = { t:0, warnT:0.90, endT:3.15, px:p.x, py:p.y, spitT:0, ox:en.x, oy:en.y, dmg:Math.round((en.dmg||36)*1.0) };
      en._rnCastPoseT = 2.80;
      if(typeof addFloater === "function") addFloater(en.x, en.y - 48, "TOTAL BLOOD-IRON DEPLETION!!", "#facc15");
    }
  };
  const _rnV3Step = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(typeof state !== "undefined" && state && state.enemies){
      state.enemies.forEach(e => {
        if(!e || e.weapon !== "metallica") return;
        if(e._rnScissor && (e._rnScissor.t < e._rnScissor.forgeT || e._rnScissor.t >= e._rnScissor.lungeT)){ const hx = e._rnScissor.holdX != null ? e._rnScissor.holdX : e._rnScissor.ox, hy = e._rnScissor.holdY != null ? e._rnScissor.holdY : e._rnScissor.oy; e.x = hx; e.y = hy; }
        else if(e._rnVomit){ e.x = e._rnVomit.ox; e.y = e._rnVomit.oy; }
        else if(e._rnSwarmCast){ e.x = e._rnSwarmCast.ox; e.y = e._rnSwarmCast.oy; }
        else if(e._rnCloakCast){ e.x = e._rnCloakCast.ox; e.y = e._rnCloakCast.oy; }
      });
    }
    if(_rnV3Step) _rnV3Step(dt);
    if(typeof state === "undefined" || !state || !state.player || !state.enemies) return;
    const p = state.player, rn = state.enemies.find(e => e && e.hp > 0 && e.weapon === "metallica");
    if(!rn) return;
    if(rn._rnCloakCast){
      const cc = rn._rnCloakCast; cc.t += dt; rn.x = cc.ox; rn.y = cc.oy; rn.attackCd = 1.6; rn.windup = 0; rn._rnCloakFade = Math.min(1, cc.t / cc.fadeT);
      if(cc.t >= cc.fadeT && !cc.done){ cc.done = true; triggerRisottoCloak(rn, cc.frogs); }
      if(cc.t >= cc.maxT){ rn._rnCloakFade = 0; rn._rnCloakCast = null; }
    }
    if(rn._rnSwarmCast){
      const sw = rn._rnSwarmCast; sw.t += dt; rn.x = sw.ox; rn.y = sw.oy; rn.attackCd = 1.6; rn.windup = 0;
      if(sw.t >= sw.spawnT && !sw.spawned){
        sw.spawned = true; state.shake = 14;
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
        sw.pts.forEach(pt => {
          _rnFx.push({ kind:"frog_burst", x:pt.x, y:pt.y, t:0, maxT:0.45 });
          if(state.enemies.length < 11){ const mt = (window.PART5_ENEMY_META && window.PART5_ENEMY_META[pt.fc]) || { hp:124, dmg:27, speed:220, r:17, col:"#94a3b8" }; state.enemies.push({ id:"met_"+Math.random(), x:pt.x, y:pt.y, vx:0, vy:0, kbVx:0, kbVy:0, animPhase:0, r:mt.r, hp:mt.hp, maxHp:mt.hp, dmg:mt.dmg, speed:mt.speed, maxSpeed:mt.speed, color:mt.col, faction:pt.fc, type:(pt.fc==="p5_metallica_colony"?"sniper":"grunt"), archetype:(pt.fc==="p5_metallica_colony"?"sniper":"rusher"), attackRange:(pt.fc==="p5_metallica_colony"?380:46), aiState:"chase", attackCd:0.75, windup:0, stun:0, hitFlash:0 }); }
        });
      }
      if(sw.t >= sw.maxT) rn._rnSwarmCast = null;
    }
    if(rn._rnVomit){
      const vm = rn._rnVomit; vm.t += dt; rn.x = vm.ox; rn.y = vm.oy; rn.angle = Math.atan2(p.y - rn.y, p.x - rn.x); rn.attackCd = 1.8; rn.windup = 0;
      if(vm.t < vm.warnT){ vm.px = p.x; vm.py = p.y; }
      else {
        if(!vm.locked){ vm.locked = true; p._rnPinX = p.x; p._rnPinY = p.y; p._rnKneelT = 2.25; p._rnAnemiaT = 3.6; state.shake = 18; if(typeof hurtPlayer === "function") hurtPlayer(vm.dmg, true); if(typeof addFloater === "function") addFloater(p.x, p.y - 48, "KNEELING — COUGHING UP SCALPELS!!", "#ef4444"); }
        vm.spitT -= dt;
        if(vm.spitT <= 0 && vm.t < vm.endT - 0.15){
          vm.spitT = 0.16; const fa = p.angle || 0;
          const mx = p.x + Math.cos(fa)*15, my = p.y + Math.sin(fa)*15 - 6; _rnFx.push({ kind:"mouth_jet", x:mx, y:my, ang:fa, t:0, maxT:0.20 }); new Array(-0.24, -0.08, 0.08, 0.24).forEach((off, idx) => { const sp = 230 + idx * 28; _rnVomit.push({ x:mx, y:my, vx:Math.cos(fa+off)*sp, vy:Math.sin(fa+off)*sp - 75, ang:fa+off, kind:(idx%2===0?"scalpel":"razor"), t:0, life:1.15 }); });
          const na = fa + (Math.random() - 0.5) * 0.65, nr = 26 + Math.random() * 48;
          _rnNeedles.push({ x:p.x + Math.cos(na)*nr, y:p.y + Math.sin(na)*nr, ang:(Math.random()-0.5)*0.55, t:0, maxT:1.25 });
        }
      }
      if(vm.t >= vm.endT){ p._rnKneelT = 0; p._rnPinX = null; rn._rnVomit = null; }
    }
    if(rn._rnScissor){
      const sc = rn._rnScissor; sc.t += dt; rn.attackCd = 1.8; rn.windup = 0;
      if(sc.t < sc.forgeT){
        if(sc.t < sc.forgeT * 0.72) sc.ang = Math.atan2(p.y - rn.y, p.x - rn.x);
        rn.angle = sc.ang; rn.x = sc.ox; rn.y = sc.oy;
      } else if(sc.t < sc.lungeT){
        rn.angle = sc.ang; rn.x += Math.cos(sc.ang) * 760 * dt; rn.y += Math.sin(sc.ang) * 760 * dt;
      } else {
        if(!sc.slashed){
          sc.slashed = true; sc.holdX = rn.x; sc.holdY = rn.y; rn._rnCloaked = false; state.shake = 22;
          if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
          if(state.effects) state.effects.push({ type:"stand_m1_strike", x:rn.x + Math.cos(sc.ang)*36, y:rn.y + Math.sin(sc.ang)*36, tx:p.x, ty:p.y, angle:sc.ang, dir:1, r:98, heavy:true, color:"#e2e8f0", life:0.32, maxLife:0.32 });
          _rnFx.push({ kind:"scissor_cleave", x:rn.x + Math.cos(sc.ang)*34, y:rn.y + Math.sin(sc.ang)*34, ang:sc.ang, t:0, maxT:0.42 });
          if(Math.hypot(p.x - rn.x, p.y - rn.y) <= 88 && typeof hurtPlayer === "function"){ hurtPlayer(sc.dmg); p.x += Math.cos(sc.ang)*56; p.y += Math.sin(sc.ang)*56; }
        }
        rn.x = sc.holdX; rn.y = sc.holdY;
      }
      if(sc.t >= sc.maxT) rn._rnScissor = null;
    }
  };
  const _rnV3Draw = window.drawRisottoBossModel;
  window.drawRisottoBossModel = function(ctx, en, isPortrait){
    if(!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y)){
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if(en._rnScissor && en._rnScissor.t < en._rnScissor.forgeT){
        const sc = en._rnScissor, wk = sc.t / sc.forgeT, locked = sc.t >= sc.forgeT * 0.72;
        ctx.save(); ctx.translate(en.x, en.y); ctx.rotate(sc.ang);
        ctx.fillStyle = locked ? "rgba(239,68,68,0.26)" : "rgba(226,232,240," + (0.12 + wk*0.14) + ")"; ctx.fillRect(0, -28, 305, 56);
        ctx.strokeStyle = locked ? "#ef4444" : "#f8fafc"; ctx.lineWidth = locked ? 3.0 : 2.0; ctx.strokeRect(0, -28, 305, 56);
        ctx.restore();
      }
      if(en._rnSwarmCast && !en._rnSwarmCast.spawned){
        const sw = en._rnSwarmCast, wk = sw.t / sw.spawnT;
        sw.pts.forEach(pt => { ctx.fillStyle = "rgba(153,27,27," + (0.28 + wk*0.35) + ")"; ctx.beginPath(); ctx.arc(pt.x, pt.y, 26 * wk, 0, 6.283); ctx.fill(); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2; ctx.stroke(); });
      }
      ctx.restore();
      if(en._rnScissor){
        const s = en._rnScissor;
        en._rnScissor = Object.assign({}, s, { windT:s.forgeT });
        _rnV3Draw(ctx, en, isPortrait);
        en._rnScissor = s;
        return;
      }
    }
    if(_rnV3Draw) _rnV3Draw(ctx, en, isPortrait);
  };

// === RISOTTO V4: ACTIVE METALLICA CONSTRUCT AI & 2X GIANT SCISSOR BLADE ===
  const _rnV4Step = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_rnV4Step) _rnV4Step(dt);
    if(typeof state === "undefined" || !state || !state.player || !state.enemies) return;
    const p = state.player;
    state.enemies.forEach(c => {
      if(!c || c.hp <= 0 || (c.stun || 0) > 0) return;
      if(c.faction !== "p5_metallica_colony" && c.faction !== "p5_razor_skitter") return;
      const dx = p.x - c.x, dy = p.y - c.y, dist = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
      c.angle = ang; c._mActCd = (c._mActCd != null ? c._mActCd : 0.8) - dt;
      if(c.faction === "p5_metallica_colony"){
        if(dist > 260){ c.x += Math.cos(ang) * 145 * dt; c.y += Math.sin(ang) * 145 * dt; }
        else if(dist < 150){ c.x -= Math.cos(ang) * 110 * dt; c.y -= Math.sin(ang) * 110 * dt; }
        if(c._mActCd <= 0 && dist <= 440){
          c._mActCd = 1.65; c._p5Strike = 0.30;
          if(typeof window.firePart5SniperProjectile === "function") window.firePart5SniperProjectile(c);
        }
      } else {
        if(dist > 34){ c.x += Math.cos(ang) * 235 * dt; c.y += Math.sin(ang) * 235 * dt; }
        if(c._mActCd <= 0 && dist <= 46){
          c._mActCd = 1.05; c._p5Strike = 0.30;
          if(typeof hurtPlayer === "function") hurtPlayer(c.dmg || 24, true);
        }
      }
    });
  };
  const _rnV4Draw = window.drawRisottoBossModel;
  window.drawRisottoBossModel = function(ctx, en, isPortrait){ const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    if(!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y)){
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      // Swirling Magnetic Iron Filings Streaming Into Cocked-Back Arm During 1.65s Forge!
      if(en._rnScissor && en._rnScissor.t < en._rnScissor.forgeT){
        const a = en.angle || 0, hx = en.x - Math.cos(a)*22 - Math.sin(a)*18, hy = en.y - Math.sin(a)*22 + Math.cos(a)*18;
        for(let sp = 0; sp < 8; sp++){
          const sa = t * 8 + sp * 0.7854, rad = 14 + ((t * 60 + sp * 9) % 28);
          ctx.fillStyle = sp % 2 === 0 ? "#f8fafc" : "#94a3b8";
          ctx.fillRect(hx + Math.cos(sa)*rad - 2, hy + Math.sin(sa)*rad - 2, 4, 4);
        }
      }
      if(en._rnCloaked){
        ctx.strokeStyle = "rgba(203,213,225,0.28)"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(en.x, en.y, 24 + Math.sin(t * 10) * 4, 0, 6.283); ctx.stroke();
      }
      ctx.restore();
    }
    if(_rnV4Draw) _rnV4Draw(ctx, en, isPortrait);
  };

// === RISOTTO V5: ANTI-CORNER-STACK CLAMP & CROSSED-ARM SCISSOR BLADES ===
  const _rnV5Step = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_rnV5Step) _rnV5Step(dt);
    if(typeof state === "undefined" || !state || !state.enemies || typeof canvas === "undefined") return;
    const isS4 = (state.debugBgPart === 5 && state.debugBgStage === 4) || (typeof selectedArc !== "undefined" && selectedArc && selectedArc.id === 5 && state.wave >= 16 && state.wave <= 19);
    if(!isS4) return;
    const w = canvas.width, h = canvas.height, pBot = h - 224;
    state.enemies.forEach(e => {
      if(!e || e.hp <= 0) return;
      if(!Number.isFinite(e.x) || !Number.isFinite(e.y)){ e.x = w * 0.5; e.y = Math.round((58 + pBot) * 0.5); e.vx = 0; e.vy = 0; }
      e.x = Math.max(44, Math.min(w - 44, e.x));
      e.y = Math.max(58, Math.min(pBot - 16, e.y));
    });
  };
  const _rnV5Draw = window.drawRisottoBossModel;
  window.drawRisottoBossModel = function(ctx, en, isPortrait){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    if(!isPortrait && en && en._rnScissor && en._rnScissor.t < en._rnScissor.forgeT){
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      const a = en.angle || 0, cx = en.x + Math.cos(a)*16, cy = en.y + Math.sin(a)*16;
      for(let sp = 0; sp < 10; sp++){
        const sa = t * 9 + sp * 0.6283, rad = 16 + ((t * 65 + sp * 7) % 30);
        ctx.fillStyle = sp % 2 === 0 ? "#f8fafc" : "#94a3b8";
        ctx.fillRect(cx + Math.cos(sa)*rad - 2, cy + Math.sin(sa)*rad - 2, 4.2, 4.2);
      }
      ctx.restore();
    }
    if(_rnV5Draw) _rnV5Draw(ctx, en, isPortrait);
  };

// === RISOTTO V6: CLEAN X-SCISSOR BLADE REMAKE ===
  const _rnGhosts = new Array();
  const _rnV6Exec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, m, ang, dist){
    if(en && en.weapon === "metallica" && m && m.id === "p5b_rn_scissor"){
      if(en._rnScissor || en._rnVomit || en._rnSwarmCast || en._rnCloakCast){ en.attackCd = 1.2; en.windup = 0; return; }
      const p = (typeof state !== "undefined" && state) ? state.player : null;
      const a = p ? Math.atan2(p.y - en.y, p.x - en.x) : (ang || 0);
      en.attackCd = en._rnPhase2 ? 2.15 : 2.60; en.windup = 0;
      en._rnScissor = { t:0, forgeT:1.40, lungeT:1.78, maxT:2.70, ang:a, ox:en.x, oy:en.y, holdX:en.x, holdY:en.y, ghostT:0, slashed:false, dmg:Math.round((en.dmg||36)*1.15) };
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("hit_light"); }catch(e){} }
      if(typeof addFloater === "function") addFloater(en.x, en.y - 44, "METALLICA: X-SCISSOR SHEARS!!", "#e2e8f0");
      return;
    }
    if(_rnV6Exec) _rnV6Exec(en, m, ang, dist);
  };
  const _rnV6Step = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_rnV6Step) _rnV6Step(dt);
    for(let i = _rnGhosts.length - 1; i >= 0; i--){ _rnGhosts[i].life -= dt; if(_rnGhosts[i].life <= 0) _rnGhosts.splice(i, 1); }
    if(typeof state === "undefined" || !state || !state.player || !state.enemies) return;
    const p = state.player, w = canvas ? canvas.width : 1280, h = canvas ? canvas.height : 720, pBot = h - 224;
    const rn = state.enemies.find(e => e && e.hp > 0 && e.weapon === "metallica");
    if(!rn || !rn._rnScissor) return;
    const sc = rn._rnScissor; rn.attackCd = 1.8; rn.windup = 0;
    if(sc.t < sc.forgeT){
      if(sc.t < sc.forgeT * 0.72) sc.ang = Math.atan2(p.y - rn.y, p.x - rn.x);
      rn.angle = sc.ang; rn.x = sc.ox; rn.y = sc.oy; sc.holdX = rn.x; sc.holdY = rn.y;
    } else if(sc.t < sc.lungeT){
      rn.angle = sc.ang;
      rn.x = Math.max(52, Math.min(w - 52, rn.x + Math.cos(sc.ang) * 740 * dt));
      rn.y = Math.max(62, Math.min(pBot - 22, rn.y + Math.sin(sc.ang) * 740 * dt));
      sc.holdX = rn.x; sc.holdY = rn.y; sc.ghostT -= dt;
      if(sc.ghostT <= 0){ sc.ghostT = 0.065; _rnGhosts.push({ x:rn.x, y:rn.y, ang:sc.ang, life:0.26, maxL:0.26 }); }
    } else {
      rn.x = sc.holdX; rn.y = sc.holdY; rn.angle = sc.ang;
      if(!sc.slashed){
        sc.slashed = true; rn._rnCloaked = false; state.shake = 22;
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
        const sx = rn.x + Math.cos(sc.ang) * 34, sy = rn.y + Math.sin(sc.ang) * 34;
        _rnFx.push({ kind:"scissor_cleave", x:sx, y:sy, ang:sc.ang, t:0, maxT:0.46 });
        if(Math.hypot(p.x - rn.x, p.y - rn.y) <= 92 && typeof hurtPlayer === "function"){
          hurtPlayer(sc.dmg); p.x = Math.max(44, Math.min(w - 44, p.x + Math.cos(sc.ang)*54)); p.y = Math.max(58, Math.min(pBot - 16, p.y + Math.sin(sc.ang)*54));
        }
      }
    }
  };
  window.drawRisottoBossModel = function(ctx, en, isPortrait){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, p = (typeof state !== "undefined" && state) ? state.player : null;
    if(!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y)){
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if(en._rnScissor && en._rnScissor.t < en._rnScissor.forgeT){
        const sc = en._rnScissor, wk = sc.t / sc.forgeT, lck = sc.t >= sc.forgeT * 0.72;
        ctx.save(); ctx.translate(en.x, en.y); ctx.rotate(sc.ang);
        ctx.fillStyle = lck ? "rgba(239,68,68,0.24)" : "rgba(226,232,240,"+(0.10 + wk*0.14)+")"; ctx.fillRect(0, -28, 300, 56);
        ctx.strokeStyle = lck ? "#ef4444" : "#f8fafc"; ctx.lineWidth = lck ? 2.8 : 1.8; ctx.strokeRect(0, -28, 300, 56); ctx.restore();
        const cx = en.x + Math.cos(sc.ang)*18, cy = en.y + Math.sin(sc.ang)*18;
        for(let sp = 0; sp < 8; sp++){ const sa = t*9 + sp*0.7854, rd = 14 + ((t*60 + sp*8)%26); ctx.fillStyle = sp%2===0?"#f8fafc":"#94a3b8"; ctx.fillRect(cx+Math.cos(sa)*rd-2, cy+Math.sin(sa)*rd-2, 4, 4); }
      }
      _rnGhosts.forEach(gh => { const a = Math.max(0, (gh.life/gh.maxL)*0.36); ctx.fillStyle = "rgba(30,41,59,"+a+")"; ctx.beginPath(); ctx.arc(gh.x, gh.y, 20, 0, 6.283); ctx.fill(); });
      if(en._rnSwarmCast && !en._rnSwarmCast.spawned){ const sw = en._rnSwarmCast, wk = sw.t/sw.spawnT; sw.pts.forEach(pt => { ctx.fillStyle = "rgba(153,27,27,"+(0.28+wk*0.35)+")"; ctx.beginPath(); ctx.arc(pt.x, pt.y, 26*wk, 0, 6.283); ctx.fill(); }); }
      if(p && (p._rnKneelT || 0) > 0){ ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(p.x, p.y + 8, 28, 16, 0, 0, 6.283); ctx.stroke(); ctx.fillStyle = "#fef08a"; ctx.font = "900 8px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.fillText("STUNNED — VOMITING SCALPELS!", p.x, p.y - 46); }
      _rnNeedles.forEach(nd => { const k = Math.min(1, nd.t/0.14), inv = 1 - Math.max(0, (nd.t-0.85)/0.30); ctx.save(); ctx.translate(nd.x, nd.y); ctx.rotate(nd.ang); ctx.globalAlpha = Math.max(0, inv); ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-3,2); ctx.lineTo(0,-24*k); ctx.lineTo(3,2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); });
      _rnVomit.forEach(vm => { ctx.save(); ctx.translate(vm.x, vm.y); ctx.rotate(vm.ang + t*16); ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#991b1b"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-10,-2.2); ctx.lineTo(11,0); ctx.lineTo(-10,2.2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); });
      _rnFx.forEach(f => {
        const k = f.t/f.maxT, inv = 1 - k; ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.ang || 0);
        if(f.kind === "mouth_jet"){ ctx.fillStyle = "rgba(220,38,38,"+(0.68*inv)+")"; ctx.beginPath(); ctx.moveTo(0,-3); ctx.lineTo(34+k*24,-12); ctx.lineTo(34+k*24,12); ctx.lineTo(0,3); ctx.closePath(); ctx.fill(); }
        else if(f.kind === "scissor_cleave"){ ctx.strokeStyle = "rgba(248,250,252,"+inv+")"; ctx.lineWidth = 11*inv; ctx.beginPath(); ctx.arc(0, 0, 36 + k*56, -1.35, 1.35); ctx.stroke(); ctx.strokeStyle = "rgba(220,38,38,"+(0.75*inv)+")"; ctx.lineWidth = 5*inv; ctx.beginPath(); ctx.arc(-6, 0, 28 + k*48, -1.15, 1.15); ctx.stroke(); }
        else { ctx.strokeStyle = f.kind === "frog_burst" ? "#ef4444" : "#f8fafc"; ctx.lineWidth = 8*inv; ctx.beginPath(); ctx.arc(0, 0, 28 + k*52, 0, 6.283); ctx.stroke(); }
        ctx.restore();
      });
      ctx.restore();
    }
    ctx.save();
    if(!isPortrait && en && en._rnCloaked) ctx.globalAlpha = 0.08 + Math.sin(t * 20) * 0.03;
    const sc = (!isPortrait && en) ? en._rnScissor : null, cast = (!isPortrait && en && (en._rnCastPoseT || 0) > 0);
    const scPhase = !sc ? 0 : (sc.t < sc.forgeT ? 1 : (sc.t < sc.lungeT ? 2 : 3));
    const slP = scPhase === 3 ? Math.min(1, (sc.t - sc.lungeT) * 5.5) : 0;
    drawP5Legs(ctx, t * 5.2, 1.08, "#18181b", scPhase === 2 ? 0.95 : 0.35);
    ctx.fillStyle = "#f1f5f9"; ctx.fillRect(0, -13, 4, 5); ctx.fillRect(0, 8, 4, 5);
    // Clean Crossed-Forearm X-Shears (`Phase 1/2: Forearms Crossed Ahead With Open 54px Blades -> Phase 3: Wide Outward X-Snap!`)
    let lEx = cast ? 12 : 9, lEy = cast ? -22 : -18, lHx = cast ? 23 : 16, lHy = cast ? -16 : -11, lBAng = -0.34;
    let rEx = 9, rEy = 18, rHx = 16, rHy = 11, rBAng = 0.34;
    if(scPhase === 1 || scPhase === 2){
      const snip = scPhase === 1 ? Math.sin(t * 10) * 0.12 : 0;
      lEx = 8; lEy = -17; lHx = 19; lHy = 4;  lBAng = -0.34 - snip;
      rEx = 8; rEy = 17;  rHx = 19; rHy = -4; rBAng = 0.34 + snip;
    } else if(scPhase === 3){
      lEx = 8 - slP*14; lEy = -17 - slP*11; lHx = 19 - slP*10; lHy = 4 - slP*36;  lBAng = -0.34 + slP*0.52;
      rEx = 8 - slP*14; rEy = 17 + slP*11;  rHx = 19 - slP*10; rHy = -4 + slP*36; rBAng = 0.34 - slP*0.52;
    }
    drawP5Limb(ctx, 0, -19, lEx, lEy, lHx, lHy, "#18181b", "#eab308", "#d4a373", 8.8, 7.8);
    drawP5Limb(ctx, 0, 19, rEx, rEy, rHx, rHy, "#18181b", "#eab308", "#d4a373", 8.8, 7.8);
    if(scPhase > 0 || isPortrait){
      new Array({x:lHx, y:lHy, a:lBAng, sd:-1}, {x:rHx, y:rHy, a:rBAng, sd:1}).forEach(bl => {
        ctx.save(); ctx.translate(bl.x, bl.y); ctx.rotate(bl.a);
        ctx.fillStyle = bl.sd < 0 ? "#f8fafc" : "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(-12, bl.sd*2); ctx.lineTo(54, 0); ctx.lineTo(-6, bl.sd*10); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(-4, bl.sd*2); ctx.lineTo(50, 0); ctx.lineTo(-4, bl.sd*5); ctx.closePath(); ctx.fill();
        ctx.restore();
      });
    }
    drawP5Torso(ctx, 1.08, "#18181b", "#27272a", "#eab308", "#d4a373", null, scPhase === 1 ? -0.22 : (scPhase === 3 ? 0.30 : 0));
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(2, -11); ctx.lineTo(10, 0); ctx.lineTo(2, 11); ctx.stroke();
    ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.arc(6, 0, 9.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d4a373"; ctx.beginPath(); ctx.ellipse(9.5, 0, 5.2, 6.4, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#f1f5f9"; ctx.beginPath(); ctx.moveTo(5, -6.5); ctx.lineTo(13, -3.5); ctx.lineTo(8, 0); ctx.lineTo(13, 3.5); ctx.lineTo(5, 6.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(11.4, -3.4, 2.3, 0, 6.283); ctx.arc(11.4, 3.4, 2.3, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#e11d48"; ctx.fillRect(11.1, -4.1, 1.5, 1.5); ctx.fillRect(11.1, 2.6, 1.5, 1.5);
    new Array(-13, -6, 6, 13).forEach((by, idx) => { const tx = idx%2===0 ? -7 : 12; ctx.strokeStyle = "#18181b"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(4, by*0.6); ctx.lineTo(tx, by); ctx.stroke(); ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(tx, by, 3.8, 0, 6.283); ctx.fill(); ctx.stroke(); });
    ctx.restore();
  };

// === RISOTTO V7: LETHAL 50% PHASE 2 ULTIMATE (IRON-SAND VORTEX & RAZOR CONVERGENCE) ===
  const _rnUltBlades = new Array(), _rnUltSpikes = new Array();
  const _rnV7Exec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, m, ang, dist){
    if(en && en.weapon === "metallica" && m && m.id === "p5b_rn_phase2"){
      if(!en._rnPhase2 && en.hp > en.maxHp * 0.50) return;
      if(en._rnUlt || en._rnScissor || en._rnVomit){ en.attackCd = 1.2; en.windup = 0; return; }
      const w = canvas ? canvas.width : 1280, h = canvas ? canvas.height : 720, pBot = h - 224;
      en._rnPhase2 = true; en._rnPhase2Done = true; en._rnCloaked = false;
      en.attackCd = 2.40; en.windup = 0; en._rnCastPoseT = 2.60;
      en._rnUlt = { t:0, lockT:1.35, diveT:2.45, maxT:3.80, cx:w * 0.5, cy:Math.round((58 + pBot) * 0.5), v1:false, v2:false, ring:0, dived:false, dmg:Math.round((en.dmg||36)*1.10) };
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("hit_heavy"); }catch(e){} }
      if(typeof addFloater === "function") addFloater(en.x, en.y - 48, "METALLICA: IRON-SAND VORTEX!!", "#ef4444");
      return;
    }
    if(_rnV7Exec) _rnV7Exec(en, m, ang, dist);
  };
  const _rnV7Step = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    if(_rnV7Step) _rnV7Step(dt);
    if(typeof state === "undefined" || !state || !state.player || !state.enemies) return;
    const p = state.player, w = canvas ? canvas.width : 1280, h = canvas ? canvas.height : 720, pBot = h - 224;
    for(let i = _rnUltBlades.length - 1; i >= 0; i--){
      const b = _rnUltBlades[i]; if(b._s9) continue; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if(Math.hypot(p.x - b.x, p.y - b.y) <= 22){ if(typeof hurtPlayer === "function") hurtPlayer(b.dmg, true); b.life = 0; }
      if(b.life <= 0) _rnUltBlades.splice(i, 1);
    }
    for(let i = _rnUltSpikes.length - 1; i >= 0; i--){
      const sp = _rnUltSpikes[i]; if(sp._s9) continue; sp.t += dt;
      if(!sp.hit && sp.t >= 0.12 && sp.t <= 0.34 && Math.hypot(p.x - sp.x, p.y - sp.y) <= 26){ sp.hit = true; if(typeof hurtPlayer === "function") hurtPlayer(sp.dmg, true); }
      if(sp.t >= sp.maxT) _rnUltSpikes.splice(i, 1);
    }
    const rn = state.enemies.find(e => e && e.hp > 0 && e.weapon === "metallica");
    if(!rn) return;
    if(!rn._rnPhase2Done && rn.hp <= rn.maxHp * 0.50 && !rn._rnUlt && !rn._rnScissor){
      window.execPart5BossMove(rn, { id:"p5b_rn_phase2" }, 0, 0); return;
    }
    if(!rn._rnUlt) return;
    const u = rn._rnUlt; u.t += dt; rn.invuln = 0.2; rn.attackCd = 2.0; rn.windup = 0;
    if(u.t < u.diveT){
      rn.x += (u.cx - rn.x) * Math.min(1, dt * 6); rn.y += (u.cy - rn.y) * Math.min(1, dt * 6);
      rn.angle = Math.atan2(p.y - rn.y, p.x - rn.x); state.shake = Math.max(state.shake || 0, 5);
      const pa = Math.atan2(u.cy - p.y, u.cx - p.x); p.x += Math.cos(pa) * 95 * dt; p.y += Math.sin(pa) * 95 * dt;
      if(u.t >= u.lockT && !u.v1){ u.v1 = true; state.shake = 18; for(let k = 0; k < 8; k++){ const ba = (k/8)*6.283, sx = p.x + Math.cos(ba)*250, sy = p.y + Math.sin(ba)*210, ia = Math.atan2(p.y - sy, p.x - sx); _rnUltBlades.push({ x:sx, y:sy, vx:Math.cos(ia)*640, vy:Math.sin(ia)*640, ang:ia, dmg:Math.round(u.dmg*0.55), life:0.95 }); } }
      if(u.t >= u.lockT + 0.52 && !u.v2){ u.v2 = true; state.shake = 18; for(let k = 0; k < 8; k++){ const ba = (k/8)*6.283 + 0.39, sx = p.x + Math.cos(ba)*250, sy = p.y + Math.sin(ba)*210, ia = Math.atan2(p.y - sy, p.x - sx); _rnUltBlades.push({ x:sx, y:sy, vx:Math.cos(ia)*680, vy:Math.sin(ia)*680, ang:ia, dmg:Math.round(u.dmg*0.55), life:0.95 }); } }
      const wantR = Math.min(3, Math.floor((u.t - 0.65) / 0.52) + 1);
      while(u.ring < wantR){ u.ring++; const rad = u.ring * 86; for(let s = 0; s < 10; s++){ const sa = (s/10)*6.283 + u.ring*0.3; _rnUltSpikes.push({ x:u.cx + Math.cos(sa)*rad, y:u.cy + Math.sin(sa)*(rad*0.76), ang:sa, t:0, maxT:0.85, hit:false, dmg:Math.round(u.dmg*0.52) }); } }
    } else if(!u.dived){
      u.dived = true; state.shake = 24;
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
      const da = Math.atan2(p.y - rn.y, p.x - rn.x);
      rn.x = Math.max(54, Math.min(w - 54, p.x - Math.cos(da)*64)); rn.y = Math.max(64, Math.min(pBot - 24, p.y - Math.sin(da)*64));
      rn._rnScissor = { t:1.38, forgeT:1.40, lungeT:1.78, maxT:2.70, ang:da, ox:rn.x, oy:rn.y, holdX:rn.x, holdY:rn.y, ghostT:0, slashed:false, dmg:u.dmg };
    }
    if(u.t >= u.maxT) rn._rnUlt = null;
  };
  const _rnV7Draw = window.drawRisottoBossModel;
  window.drawRisottoBossModel = function(ctx, en, isPortrait){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, p = (typeof state !== "undefined" && state) ? state.player : null;
    if(!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y)){
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      // 1. Churning Black-and-Crimson Magnetic Iron-Sand Vortex & 16-Blade Convergence Sightlines!
      if(en._rnUlt){
        const u = en._rnUlt, vg = ctx.createRadialGradient(u.cx, u.cy, 16, u.cx, u.cy, 260);
        vg.addColorStop(0, "rgba(220,38,38,0.34)"); vg.addColorStop(0.55, "rgba(15,23,42,0.42)"); vg.addColorStop(1, "rgba(15,23,42,0)");
        ctx.fillStyle = vg; ctx.beginPath(); ctx.arc(u.cx, u.cy, 260, 0, 6.283); ctx.fill();
        for(let sw = 0; sw < 14; sw++){
          const sa = t * 5.5 + sw * 0.4488, sr = 36 + ((sw * 37 + t * 140) % 210);
          ctx.strokeStyle = sw % 2 === 0 ? "rgba(248,250,252,0.55)" : "rgba(220,38,38,0.62)"; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.arc(u.cx, u.cy, sr, sa, sa + 0.65); ctx.stroke();
        }
        if(u.t < u.lockT && p){
          for(let k = 0; k < 8; k++){
            const ba = (k/8)*6.283, sx = p.x + Math.cos(ba)*250, sy = p.y + Math.sin(ba)*210;
            ctx.strokeStyle = "rgba(239,68,68,0.45)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(p.x, p.y); ctx.stroke();
            ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(sx, sy, 5, 0, 6.283); ctx.fill();
          }
        }
      }
      // 2. Erupting Ground Scissor-Spike Rings & Imploding Surgical Blades!
      _rnUltSpikes.forEach(sp => {
        const k = Math.min(1, sp.t / 0.14), inv = 1 - Math.max(0, (sp.t - 0.55) / 0.30);
        ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(sp.ang); ctx.globalAlpha = Math.max(0, inv);
        ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(-6, 4); ctx.lineTo(-2, -28 * k); ctx.lineTo(2, -6); ctx.lineTo(6, -28 * k); ctx.lineTo(8, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      });
      _rnUltBlades.forEach(b => {
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.ang);
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(18, 0); ctx.lineTo(-14, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      });
      // 3. Permanent Phase 2 Orbiting Metallic Razor Halo Around Risotto!
      if(en._rnPhase2 && !en._rnCloaked){
        for(let r = 0; r < 6; r++){
          const ra = t * 4.5 + r * 1.0472, rx = en.x + Math.cos(ra)*42, ry = en.y + Math.sin(ra)*34;
          ctx.save(); ctx.translate(rx, ry); ctx.rotate(ra + 1.57); ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.moveTo(-7, -2); ctx.lineTo(9, 0); ctx.lineTo(-7, 2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        }
      }
      ctx.restore();
    }
    if(_rnV7Draw) _rnV7Draw(ctx, en, isPortrait);
  };

// === RISOTTO V8: SMOOTH 144FPS ANIMATION & ANIME VFX ENGINE ===
  const _rnP = new Array(), _rnSlashes = new Array(), _rnGogo = new Array();
  function spawnRnIronStream(sx, sy, tx, ty, cnt, col){
    for(let i = 0; i < cnt; i++){
      const a = Math.random() * 6.283, r = 18 + Math.random() * 36;
      _rnP.push({ x:sx + Math.cos(a)*r, y:sy + Math.sin(a)*r, tx:tx, ty:ty, t:0, maxT:0.32 + Math.random()*0.18, sz:2.5 + Math.random()*2.5, col:col || "#e2e8f0" });
    }
  }
  const _rnV8Step = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    if(_rnV8Step) _rnV8Step(sDt);
    for(let i = _rnP.length - 1; i >= 0; i--){
      const pt = _rnP[i]; pt.t += sDt; const k = Math.min(1, pt.t / pt.maxT), e = k * k * (3 - 2 * k);
      pt.cx = pt.x + (pt.tx - pt.x) * e + Math.sin(k * 9) * 10 * (1 - k);
      pt.cy = pt.y + (pt.ty - pt.y) * e - Math.cos(k * 9) * 10 * (1 - k);
      if(pt.t >= pt.maxT) _rnP.splice(i, 1);
    }
    for(let i = _rnSlashes.length - 1; i >= 0; i--){ _rnSlashes[i].t += sDt; if(_rnSlashes[i].t >= _rnSlashes[i].maxT) _rnSlashes.splice(i, 1); }
    for(let i = _rnGogo.length - 1; i >= 0; i--){ _rnGogo[i].t += sDt; _rnGogo[i].y -= 24 * sDt; if(_rnGogo[i].t >= _rnGogo[i].maxT) _rnGogo.splice(i, 1); }
    if(typeof state === "undefined" || !state || !state.enemies) return;
    const rn = state.enemies.find(e => e && e.hp > 0 && e.weapon === "metallica");
    if(!rn) return;
    if((rn._rnScissor || rn._rnUlt || rn._rnVomit) && Math.random() < 0.35 && _rnGogo.length < 10){
      _rnGogo.push({ x:rn.x + (Math.random()-0.5)*56, y:rn.y - 16 + (Math.random()-0.5)*28, t:0, maxT:0.85, sc:0.8 + Math.random()*0.5 });
    }
    if(rn._rnScissor){
      const sc = rn._rnScissor;
      if(sc.t < sc.forgeT){ spawnRnIronStream(rn.x + (Math.random()-0.5)*90, rn.y + (Math.random()-0.5)*90, rn.x, rn.y, 2, "#f8fafc"); }
      else if(sc.t < sc.lungeT){ _rnGhosts.push({ x:rn.x, y:rn.y, ang:sc.ang, life:0.22, maxL:0.22 }); }
      else if(sc.slashed && !sc.v8Fx){
        sc.v8Fx = true; const sx = rn.x + Math.cos(sc.ang)*36, sy = rn.y + Math.sin(sc.ang)*36;
        _rnSlashes.push({ x:sx, y:sy, ang:sc.ang, t:0, maxT:0.42 });
        spawnRnIronStream(sx, sy, sx + Math.cos(sc.ang)*95, sy + Math.sin(sc.ang)*95, 18, "#ef4444");
      }
    }
    if(rn._rnUlt && rn._rnUlt.t < rn._rnUlt.diveT && Math.random() < 0.65){
      const u = rn._rnUlt, a = Math.random() * 6.283;
      spawnRnIronStream(u.cx + Math.cos(a)*240, u.cy + Math.sin(a)*200, rn.x, rn.y, 2, Math.random()<0.5 ? "#ef4444" : "#cbd5e1");
    }
  };
  const _rnV8BaseDraw = window.drawRisottoBossModel;
  window.drawRisottoBossModel = function(ctx, en, isPortrait){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    if(!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y)){
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      // 1. Darkened Anime Ultimate Vignette & Counter-Rotating Magnetic Rings!
      if(en._rnUlt){
        const u = en._rnUlt, pulse = 0.28 + Math.sin(t * 14) * 0.08;
        ctx.fillStyle = "rgba(9,5,18," + pulse + ")"; ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        for(let r = 0; r < 3; r++){
          const rad = 75 + r * 68, dir = r % 2 === 0 ? 1 : -1;
          ctx.strokeStyle = r === 1 ? "rgba(239,68,68,0.65)" : "rgba(226,232,240,0.50)"; ctx.lineWidth = 2.4;
          ctx.setLineDash(new Array(24, 14)); ctx.lineDashOffset = -t * 95 * dir;
          ctx.beginPath(); ctx.ellipse(u.cx, u.cy, rad, rad * 0.80, 0, 0, 6.283); ctx.stroke();
        }
        ctx.setLineDash(new Array());
      }
      // 2. Smooth 8-Ghost Motion-Blur Afterimages & Liquid-Metal Iron Streams!
      _rnGhosts.forEach(gh => {
        const k = Math.max(0, gh.life / gh.maxL);
        ctx.save(); ctx.translate(gh.x, gh.y); ctx.rotate(gh.ang); ctx.globalAlpha = k * 0.42;
        ctx.fillStyle = "#1e1b4b"; ctx.beginPath(); ctx.ellipse(0, 0, 22, 15, 0, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      });
      _rnP.forEach(pt => {
        const inv = 1 - (pt.t / pt.maxT); ctx.fillStyle = pt.col; ctx.globalAlpha = Math.max(0, inv * 0.9);
        ctx.beginPath(); ctx.arc(pt.cx != null ? pt.cx : pt.x, pt.cy != null ? pt.cy : pt.y, pt.sz, 0, 6.283); ctx.fill();
      });
      ctx.globalAlpha = 1;
      // 3. Twin White-Hot & Crimson Intersecting X-Slash Crescents + JoJo Menacing Glyphs!
      _rnSlashes.forEach(sl => {
        const k = sl.t / sl.maxT, e = 1 - Math.pow(1 - k, 3), inv = 1 - k;
        ctx.save(); ctx.translate(sl.x, sl.y); ctx.rotate(sl.ang);
        new Array(-0.24, 0.24).forEach((tilt, idx) => {
          ctx.save(); ctx.rotate(tilt);
          ctx.strokeStyle = "rgba(220,38,38," + (0.85 * inv) + ")"; ctx.lineWidth = 18 * inv;
          ctx.beginPath(); ctx.arc(-10, 0, 44 + e * 68, -1.25, 1.25); ctx.stroke();
          ctx.strokeStyle = "rgba(255,255,255," + inv + ")"; ctx.lineWidth = 6 * inv;
          ctx.beginPath(); ctx.arc(-6, 0, 46 + e * 68, -1.15, 1.15); ctx.stroke();
          ctx.restore();
        });
        ctx.restore();
      });
      _rnGogo.forEach(gg => {
        const inv = 1 - (gg.t / gg.maxT); ctx.save(); ctx.translate(gg.x, gg.y); ctx.scale(gg.sc, gg.sc);
        ctx.globalAlpha = Math.max(0, inv * 0.85); ctx.fillStyle = "#c084fc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.5;
        ctx.font = "900 16px sans-serif"; ctx.strokeText("ゴ", 0, 0); ctx.fillText("ゴ", 0, 0); ctx.restore();
      });
      ctx.restore();
    }
    if(_rnV8BaseDraw) _rnV8BaseDraw(ctx, en, isPortrait);
  };

// === RISOTTO V9: 144HZ SMOOTH MANGA HARDWARE (RAZORS, SCALPELS, NEEDLES, SCISSORS) ===
  function drawMetallicaHardware(ctx, kind, sc){
    ctx.save(); ctx.scale(sc || 1, sc || 1); ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
    if(kind === "razor"){
      // Double-Edged Safety Razor Blade With Keyhole Center Cutout (`image_Kw7YrU.png`!)
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.roundRect(-12, -6.5, 24, 13, 1.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.fillRect(-11, -6.2, 22, 2.2); ctx.fillRect(-11, 4.0, 22, 2.2);
      ctx.fillStyle = "#1e293b"; ctx.fillRect(-6, -1.4, 12, 2.8);
      ctx.beginPath(); ctx.arc(-6, 0, 2.5, 0, 6.283); ctx.arc(6, 0, 2.5, 0, 6.283); ctx.arc(0, 0, 2.8, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(7, -4.5, 1.8, 0, 6.283); ctx.fill();
    } else if(kind === "needle"){
      // Long Tapered Steel Sewing Needle With Eye-Hole (`image_YELF6u.png`!)
      ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(-16, -1.5); ctx.lineTo(18, 0); ctx.lineTo(-16, 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#090d16"; ctx.fillRect(-14, -0.6, 3.2, 1.2);
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.moveTo(11, -0.6); ctx.lineTo(18, 0); ctx.lineTo(11, 0.6); ctx.closePath(); ctx.fill();
    } else if(kind === "scissor"){
      // Twin-Blade Surgical Scissors With Finger Loops
      ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(-4, -1.5); ctx.lineTo(16, -4.5); ctx.lineTo(10, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.moveTo(-4, 1.5); ctx.lineTo(16, 4.5); ctx.lineTo(10, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(-9, -4, 3.6, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.arc(-9, 4, 3.6, 0, 6.283); ctx.stroke();
    } else {
      // Fluted Surgical Scalpel Handle + Curved Beveled Blade (`image_Yg_9pr.png`!)
      ctx.fillStyle = "#94a3b8"; ctx.fillRect(-15, -2.4, 15, 4.8); ctx.strokeRect(-15, -2.4, 15, 4.8);
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.0; ctx.beginPath(); ctx.moveTo(-11, -2); ctx.lineTo(-11, 2); ctx.moveTo(-7, -2); ctx.lineTo(-7, 2); ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, -2.8); ctx.lineTo(16, -0.5); ctx.quadraticCurveTo(8, 4.8, 0, 2.4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(12, 1.2, 1.5, 0, 6.283); ctx.fill();
    }
    ctx.restore();
  }
  let _rnHwLastMs = -1;
  function stepSmoothMetallicaHardware(p){
    const now = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    const dt = _rnHwLastMs > 0 ? Math.min(0.033, Math.max(0.0002, now - _rnHwLastMs)) : 0.016;
    _rnHwLastMs = now;
    const kinds = new Array("scalpel", "razor", "needle", "scissor");
    for(let i = _rnUltBlades.length - 1; i >= 0; i--){
      const b = _rnUltBlades[i]; if(!b.kind) b.kind = kinds[i % 4];
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt; b._s9 = true;
      if(p && Math.hypot(p.x - b.x, p.y - b.y) <= 22){ if(typeof hurtPlayer === "function") hurtPlayer(b.dmg, true); b.life = 0; }
      if(b.life <= 0) _rnUltBlades.splice(i, 1);
    }
    for(let i = _rnVomit.length - 1; i >= 0; i--){
      const vm = _rnVomit[i]; if(!vm.kind) vm.kind = kinds[i % 3];
      vm.x += vm.vx * dt; vm.y += vm.vy * dt; vm.vy += 290 * dt; vm.t = (vm.t || 0) + dt; vm.life -= dt; vm._s9 = true;
      if(vm.t > 0.16 && p && Math.hypot(p.x - vm.x, p.y - vm.y) <= 20){ if(typeof hurtPlayer === "function") hurtPlayer(10, true); vm.life = 0; }
      if(vm.life <= 0) _rnVomit.splice(i, 1);
    }
    for(let i = _rnUltSpikes.length - 1; i >= 0; i--){
      const sp = _rnUltSpikes[i]; if(sp._s9) continue; sp.t += dt; sp._s9 = true;
      if(!sp.hit && sp.t >= 0.12 && sp.t <= 0.34 && p && Math.hypot(p.x - sp.x, p.y - sp.y) <= 26){ sp.hit = true; if(typeof hurtPlayer === "function") hurtPlayer(sp.dmg, true); }
      if(sp.t >= sp.maxT) _rnUltSpikes.splice(i, 1);
    }
  }
  const _rnV9PrevDraw = window.drawRisottoBossModel;
  window.drawRisottoBossModel = function(ctx, en, isPortrait){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, p = (typeof state !== "undefined" && state) ? state.player : null;
    if(!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y)){
      stepSmoothMetallicaHardware(p);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      // Render 144Hz Manga Hardware (Razors, Scalpels, Sewing Needles & Scissors)!
      _rnUltBlades.forEach((b, idx) => {
        ctx.save(); ctx.translate(b.x, b.y);
        ctx.rotate(b.kind === "razor" ? (b.ang + t * 18) : b.ang);
        drawMetallicaHardware(ctx, b.kind || "scalpel", 1.18);
        ctx.restore();
      });
      _rnVomit.forEach(vm => {
        ctx.save(); ctx.translate(vm.x, vm.y);
        ctx.rotate(vm.kind === "needle" ? vm.ang : (vm.ang + t * 14));
        drawMetallicaHardware(ctx, vm.kind || "razor", 1.08);
        ctx.restore();
      });
      _rnUltSpikes.forEach(sp => {
        const k = Math.min(1, sp.t / 0.14), inv = 1 - Math.max(0, (sp.t - 0.55) / 0.30);
        ctx.save(); ctx.translate(sp.x, sp.y - 10 * k); ctx.rotate(-1.5708 + (sp.ang % 0.4)); ctx.globalAlpha = Math.max(0, inv);
        drawMetallicaHardware(ctx, "scissor", 1.25 * k);
        ctx.restore();
      });
      ctx.restore();
    }
    // Temporarily Hide Old Triangle Loops While Base Model Draws Risotto!
    const svB = _rnUltBlades.splice(0, _rnUltBlades.length), svV = _rnVomit.splice(0, _rnVomit.length), svS = _rnUltSpikes.splice(0, _rnUltSpikes.length);
    if(_rnV9PrevDraw) _rnV9PrevDraw(ctx, en, isPortrait);
    svB.forEach(x => _rnUltBlades.push(x)); svV.forEach(x => _rnVomit.push(x)); svS.forEach(x => _rnUltSpikes.push(x));
  };

// === STAGE 5: ROME COLOSSEUM MULTI-STORY SECTOR (APPEND-SAFE) ===
  function getColosseumStairs(w){
    return new Array({ x1:w * 0.22, x2:w * 0.33 }, { x1:w * 0.67, x2:w * 0.78 });
  }
  function drawPart5ColosseumStage5(ctx, w, h){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    const uTop = 66, wTop = 230, wBot = 274, pBot = h - 194, stairs = getColosseumStairs(w);
    ctx.save();
    // 1. Top Monumental Colosseum Travertine Arcade Wall & Torchlit Vaulted Arches (`0 .. uTop`)
    ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, uTop);
    const aw = ctx.createLinearGradient(0, 0, 0, uTop); aw.addColorStop(0, "#1e293b"); aw.addColorStop(1, "#475569");
    ctx.fillStyle = aw; ctx.fillRect(0, 8, w, uTop - 8);
    for(let ax = 36; ax < w - 50; ax += 148){
      ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(ax + 44, uTop, 36, 3.1416, 0); ctx.fill();
      const tg = ctx.createRadialGradient(ax + 44, uTop - 10, 2, ax + 44, uTop - 10, 38);
      tg.addColorStop(0, "rgba(251,146,60,0.42)"); tg.addColorStop(1, "rgba(251,146,60,0)");
      ctx.fillStyle = tg; ctx.beginPath(); ctx.arc(ax + 44, uTop - 10, 38, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2;
      ctx.fillRect(ax - 6, 12, 16, uTop - 12); ctx.strokeRect(ax - 6, 12, 16, uTop - 12);
    }
    // 2. Upper Story Floor (`uTop .. wTop` — Moonlit Elevated Travertine Gallery!)
    const ug = ctx.createLinearGradient(0, uTop, 0, wTop); ug.addColorStop(0, "#64748b"); ug.addColorStop(1, "#94a3b8");
    ctx.fillStyle = ug; ctx.fillRect(0, uTop, w, wTop - uTop);
    ctx.strokeStyle = "rgba(15,23,42,0.36)"; ctx.lineWidth = 1.6;
    for(let y = uTop + 32; y < wTop; y += 34){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    for(let x = 24; x < w; x += 68){ ctx.beginPath(); ctx.moveTo(x, uTop); ctx.lineTo(x, wTop); ctx.stroke(); }
    // 3. Mid-Arena 2.5D Multi-Story Stone Parapet Wall (`wTop .. wBot`) + Twin Carved Roman Stairways!
    ctx.fillStyle = "rgba(9,13,22,0.48)"; ctx.fillRect(0, wBot, w, 18);
    ctx.fillStyle = "#334155"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.4;
    ctx.fillRect(0, wTop, w, wBot - wTop); ctx.strokeRect(0, wTop, w, wBot - wTop);
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(0, wTop - 5, w, 8);
    for(let bx = 18; bx < w; bx += 54){ ctx.strokeStyle = "#1e293b"; ctx.strokeRect(bx, wTop + 4, 48, wBot - wTop - 8); }
    stairs.forEach(st => {
      const sw = st.x2 - st.x1;
      ctx.fillStyle = "#94a3b8"; ctx.fillRect(st.x1, wTop - 6, sw, wBot - wTop + 16);
      for(let s = 0; s < 6; s++){
        const sy = wTop - 4 + s * 9;
        ctx.fillStyle = s % 2 === 0 ? "#cbd5e1" : "#94a3b8"; ctx.fillRect(st.x1 + 4, sy, sw - 8, 8);
        ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6; ctx.strokeRect(st.x1 + 4, sy, sw - 8, 8);
      }
      ctx.fillStyle = "#475569"; ctx.fillRect(st.x1 - 8, wTop - 8, 10, wBot - wTop + 18); ctx.fillRect(st.x2 - 2, wTop - 8, 10, wBot - wTop + 18);
    });
    // 4. Lower Story Main Arena Terrace (`wBot .. pBot` — Weathered Travertine Blocks, Cracks & Moss!)
    const lg = ctx.createLinearGradient(0, wBot, 0, pBot);
    lg.addColorStop(0, "#78716c"); lg.addColorStop(0.55, "#57534e"); lg.addColorStop(1, "#44403c");
    ctx.fillStyle = lg; ctx.fillRect(0, wBot, w, pBot - wBot);
    ctx.strokeStyle = "rgba(15,23,42,0.42)"; ctx.lineWidth = 1.7;
    for(let y = wBot + 36; y < pBot; y += 38){
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      const off = (Math.floor(y / 38) % 2) * 38;
      for(let x = off; x < w; x += 76){ ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 38); ctx.stroke(); }
    }
    // Moonlit Inlaid Roman Stone Ring & Mossy Ruins on Lower Terrace
    const midL = Math.round((wBot + pBot) * 0.5);
    ctx.strokeStyle = "rgba(226,232,240,0.22)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(w * 0.5, midL, 195, 74, 0, 0, 6.283); ctx.stroke();
    new Array({x:w*0.16,y:wBot+42},{x:w*0.84,y:wBot+48},{x:w*0.35,y:pBot-28},{x:w*0.66,y:pBot-24}).forEach(m => {
      ctx.fillStyle = "rgba(63,98,18,0.48)"; ctx.beginPath(); ctx.ellipse(m.x, m.y, 34, 12, 0.1, 0, 6.283); ctx.fill();
    });
    // 5. Inaccessible Lower Bird's-Eye HYPOGEUM Subterranean Wall Labyrinth (`pBot .. h`)!
    ctx.fillStyle = "#090d16"; ctx.fillRect(0, pBot, w, h - pBot);
    // Deep Subterranean Hypogeum Parallel Stone Partition Walls & Arched Sub-Chambers Viewed From Above!
    for(let hx = 34; hx < w - 20; hx += 74){
      ctx.fillStyle = "#1e293b"; ctx.fillRect(hx + 8, pBot + 24, 22, h - pBot - 28);
      ctx.fillStyle = "#334155"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
      ctx.fillRect(hx, pBot + 18, 20, h - pBot - 22); ctx.strokeRect(hx, pBot + 18, 20, h - pBot - 22);
      for(let cb = pBot + 46; cb < h - 20; cb += 46){ ctx.fillStyle = "#292524"; ctx.fillRect(hx + 20, cb, 54, 10); }
    }
    // Deep Cast Cliff Shadow Over Hypogeum + Crumbling Jagged Arena Floor Rim!
    const hg = ctx.createLinearGradient(0, pBot, 0, pBot + 72);
    hg.addColorStop(0, "rgba(9,13,22,0.88)"); hg.addColorStop(1, "rgba(9,13,22,0)");
    ctx.fillStyle = hg; ctx.fillRect(0, pBot, w, 72);
    ctx.fillStyle = "#a8a29e"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(0, pBot - 6);
    for(let cx = 0; cx <= w + 44; cx += 44){ ctx.lineTo(cx, pBot + 8 + ((cx * 17) % 15)); }
    ctx.lineTo(w, pBot - 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  const _origS5InitProps = window.initPart5StageProps;
  window.initPart5StageProps = function(stage){
    if(stage !== 5){ if(_origS5InitProps) _origS5InitProps(stage); return; }
    if(typeof state === "undefined" || !state || typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, pBot = h - 194, midL = Math.round((274 + pBot) * 0.5), gx = w * 0.5;
    state.props = new Array(); state.propDebris = new Array();
    const addP = o => state.props.push(Object.assign({ vx:0, vy:0, rot:0, hitFlash:0, isFixed:false }, o));
    // Upper Gallery Fluted Roman Columns & Blazing Torch Braziers
    addP({ kind:"p5_rome_column",  x:150,      y:148, r:30, hp:260, maxHp:260, mass:7.5, col:"#cbd5e1", mat:"stone", isFixed:true });
    addP({ kind:"p5_rome_column",  x:w - 150,  y:148, r:30, hp:260, maxHp:260, mass:7.5, col:"#cbd5e1", mat:"stone", isFixed:true });
    addP({ kind:"p5_brazier",      x:gx - 110, y:148, r:24, hp:160, maxHp:160, mass:4.5, col:"#f97316", mat:"metal", isFixed:true });
    addP({ kind:"p5_brazier",      x:gx + 110, y:148, r:24, hp:160, maxHp:160, mass:4.5, col:"#f97316", mat:"metal", isFixed:true });
    // Lower Terrace Fallen Marble Ruin Blocks, Golden Requiem Arrow Altar & Braziers
    addP({ kind:"p5_requiem_altar",x:gx,       y:midL,      r:28, hp:320, maxHp:320, mass:8.0, col:"#eab308", mat:"stone", isFixed:true });
    addP({ kind:"p5_rome_rubble",  x:gx - 275, y:midL - 22, r:34, hp:210, maxHp:210, mass:5.8, col:"#a8a29e", mat:"stone" });
    addP({ kind:"p5_rome_rubble",  x:gx + 275, y:midL + 24, r:34, hp:210, maxHp:210, mass:5.8, col:"#a8a29e", mat:"stone" });
    addP({ kind:"p5_rome_column",  x:175,      y:pBot - 58, r:29, hp:250, maxHp:250, mass:7.2, col:"#cbd5e1", mat:"stone", isFixed:true });
    addP({ kind:"p5_rome_column",  x:w - 175,  y:pBot - 58, r:29, hp:250, maxHp:250, mass:7.2, col:"#cbd5e1", mat:"stone", isFixed:true });
  };
  const _origS5DrawProp = window.drawPart5Prop;
  window.drawPart5Prop = function(ctx, pr){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, k = pr && pr.kind;
    if(k === "p5_rome_column"){
      ctx.save(); ctx.fillStyle = "rgba(9,13,22,0.45)"; ctx.beginPath(); ctx.ellipse(7, 9, 32, 24, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-26,-26,52,52,6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(0, 0, 21, 0, 6.283); ctx.fill(); ctx.stroke();
      for(let f = 0; f < 8; f++){ const fa = f*0.7854; ctx.beginPath(); ctx.moveTo(Math.cos(fa)*11, Math.sin(fa)*11); ctx.lineTo(Math.cos(fa)*20, Math.sin(fa)*20); ctx.stroke(); }
      ctx.restore(); return true;
    }
    if(k === "p5_rome_rubble"){
      ctx.save(); ctx.fillStyle = "#a8a29e"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-32,-8); ctx.lineTo(-14,-24); ctx.lineTo(24,-18); ctx.lineTo(34,8); ctx.lineTo(8,24); ctx.lineTo(-26,18); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d6d3d1"; ctx.fillRect(-14, -14, 28, 12); ctx.strokeRect(-14, -14, 28, 12); ctx.restore(); return true;
    }
    if(k === "p5_requiem_altar"){
      ctx.save(); ctx.fillStyle = "#57534e"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 25, 0, 6.283); ctx.fill(); ctx.stroke();
      const gl = ctx.createRadialGradient(0, 0, 2, 0, 0, 34); gl.addColorStop(0, "rgba(250,204,21,0.55)"); gl.addColorStop(1, "rgba(250,204,21,0)");
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, 34, 0, 6.283); ctx.fill();
      // Gleaming Golden Stand Requiem Arrow!
      ctx.rotate(Math.sin(t * 2) * 0.08 - 0.55); ctx.strokeStyle = "#78350f"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(12, 0); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(6, -9); ctx.lineTo(10, 0); ctx.lineTo(6, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore(); return true;
    }
    return _origS5DrawProp ? _origS5DrawProp(ctx, pr) : false;
  };
  const _origS5Col = window.applyPart5StageCollision;
  window.applyPart5StageCollision = function(ent, stage){
    if(stage === 5 && ent && typeof canvas !== "undefined"){
      const w = canvas.width, h = canvas.height, pd = (ent.r || 16) + 2, wTop = 230, wBot = 274, pBot = h - 194;
      if(ent.x - pd < 26) ent.x = 26 + pd; if(ent.x + pd > w - 26) ent.x = w - 26 - pd;
      if(ent.y - pd < 68) ent.y = 68 + pd; if(ent.y + pd > pBot) ent.y = pBot - pd;
      // Multi-Story Parapet Wall Collision: Blocks Crossing Between Stories Except Inside Twin Stairways!
      const onStair = getColosseumStairs(w).some(st => ent.x >= st.x1 + 10 && ent.x <= st.x2 - 10);
      if(!onStair && ent.y + pd > wTop && ent.y - pd < wBot){
        const midW = (wTop + wBot) * 0.5;
        if(ent.y < midW) ent.y = wTop - pd; else ent.y = wBot + pd;
      }
      return;
    }
    if(_origS5Col) _origS5Col(ent, stage);
  };
  const _origS5Bg = window.drawPart5Background;
  window.drawPart5Background = function(ctx, w, h, stage, t){ if(stage === 5){ drawPart5ColosseumStage5(ctx, w, h); return; } if(_origS5Bg) _origS5Bg(ctx, w, h, stage, t); };

// === STAGE 5 V2: CURVED AMPHITHEATER COLOSSEUM SECTOR ===
  function colArcY(x, w, baseY, drop){
    const nx = (x - w * 0.5) / (w * 0.5);
    return baseY + (nx * nx) * drop;
  }
  function strokeColArc(ctx, w, baseY, drop, x0, x1){
    const a = x0 != null ? x0 : 0, b = x1 != null ? x1 : w;
    ctx.beginPath();
    for(let x = a; x <= b; x += 16){
      const y = colArcY(x, w, baseY, drop);
      if(x === a) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  function fillColBand(ctx, w, yTopBase, dropTop, yBotBase, dropBot, style){
    ctx.fillStyle = style; ctx.beginPath();
    for(let x = 0; x <= w; x += 16){ const y = colArcY(x, w, yTopBase, dropTop); if(x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    for(let x = w; x >= 0; x -= 16){ ctx.lineTo(x, colArcY(x, w, yBotBase, dropBot)); }
    ctx.closePath(); ctx.fill();
  }
  function drawCurvedColosseumStage5(ctx, w, h){
    const pBotBase = h - 222, cx = w * 0.5, fy = h + 640;
    ctx.save();
    ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
    // 1. Curved Upper Monumental Colosseum Wall & Vaulted Torchlit Arches
    const wg = ctx.createLinearGradient(0, 0, 0, 125); wg.addColorStop(0, "#1e293b"); wg.addColorStop(1, "#475569");
    fillColBand(ctx, w, -10, 0, 52, 58, wg);
    for(let i = -4; i <= 4; i++){
      const ax = cx + i * 138, ay = colArcY(ax, w, 52, 58), tilt = (i * 0.085);
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(tilt);
      ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(0, 0, 34, 3.1416, 0); ctx.fill();
      const tg = ctx.createRadialGradient(0, -10, 2, 0, -10, 40);
      tg.addColorStop(0, "rgba(251,146,60,0.46)"); tg.addColorStop(1, "rgba(251,146,60,0)");
      ctx.fillStyle = tg; ctx.beginPath(); ctx.arc(0, -10, 40, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2;
      ctx.fillRect(-74, -56, 15, 58); ctx.strokeRect(-74, -56, 15, 58);
      ctx.restore();
    }
    // 2. Curved Upper Story Gallery (`52..204` + Amphitheater Curve & Radial Travertine Joints!)
    const ug = ctx.createLinearGradient(0, 52, 0, 265); ug.addColorStop(0, "#64748b"); ug.addColorStop(1, "#94a3b8");
    fillColBand(ctx, w, 52, 58, 204, 64, ug);
    ctx.strokeStyle = "rgba(15,23,42,0.36)"; ctx.lineWidth = 1.6;
    new Array(88, 126, 164).forEach(by => strokeColArc(ctx, w, by, 61));
    for(let r = -9; r <= 9; r++){
      const xT = cx + r * 66, yT = colArcY(xT, w, 52, 58), ang = Math.atan2(fy - yT, cx - xT);
      ctx.beginPath(); ctx.moveTo(xT, yT); ctx.lineTo(xT + Math.cos(ang)*155, yT + Math.sin(ang)*155); ctx.stroke();
    }
    // 3. Curved Lower Terrace (`248 .. pBotBase` + Radial Amphitheater Courses)
    const lg = ctx.createLinearGradient(0, 248, 0, pBotBase + 60);
    lg.addColorStop(0, "#78716c"); lg.addColorStop(0.55, "#57534e"); lg.addColorStop(1, "#44403c");
    fillColBand(ctx, w, 248, 64, pBotBase, 70, lg);
    ctx.strokeStyle = "rgba(15,23,42,0.42)"; ctx.lineWidth = 1.7;
    for(let by = 286; by < pBotBase; by += 38){ strokeColArc(ctx, w, by, 67); }
    for(let r = -10; r <= 10; r++){
      const xT = cx + r * 68, yT = colArcY(xT, w, 248, 64), yB = colArcY(xT * 0.92 + cx * 0.08, w, pBotBase, 70);
      ctx.beginPath(); ctx.moveTo(xT, yT); ctx.lineTo(xT * 0.92 + cx * 0.08, yB); ctx.stroke();
    }
    // Curved Amphitheater Stone Ring Framing the Requiem Altar Focal Point!
    const altY = Math.round((254 + pBotBase) * 0.5) + 12;
    ctx.strokeStyle = "rgba(250,204,21,0.24)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, altY, 205, 76, 0, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = "rgba(226,232,240,0.20)"; ctx.beginPath(); ctx.ellipse(cx, altY, 125, 46, 0, 0, 6.283); ctx.stroke();

    // 4. Curved Mid-Story 2.5D Stone Parapet Wall + Two Angled Radial Roman Stairways!
    fillColBand(ctx, w, 248, 64, 266, 64, "rgba(9,13,22,0.48)");
    fillColBand(ctx, w, 204, 64, 248, 64, "#334155");
    fillColBand(ctx, w, 198, 64, 206, 64, "#cbd5e1");
    ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.4; strokeColArc(ctx, w, 204, 64); strokeColArc(ctx, w, 248, 64);
    getColosseumStairs(w).forEach((st, idx) => {
      const sx = (st.x1 + st.x2) * 0.5, sy = colArcY(sx, w, 226, 64), sw = st.x2 - st.x1;
      const tilt = (idx === 0 ? 0.14 : -0.14);
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(tilt);
      ctx.fillStyle = "#94a3b8"; ctx.fillRect(-sw*0.5, -28, sw, 58);
      for(let s = 0; s < 6; s++){
        const ty = -26 + s * 9.2;
        ctx.fillStyle = s % 2 === 0 ? "#cbd5e1" : "#94a3b8"; ctx.fillRect(-sw*0.5 + 4, ty, sw - 8, 8.5);
        ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6; ctx.strokeRect(-sw*0.5 + 4, ty, sw - 8, 8.5);
      }
      ctx.fillStyle = "#475569"; ctx.strokeStyle = "#0f172a";
      ctx.fillRect(-sw*0.5 - 8, -30, 10, 62); ctx.strokeRect(-sw*0.5 - 8, -30, 10, 62);
      ctx.fillRect(sw*0.5 - 2, -30, 10, 62); ctx.strokeRect(sw*0.5 - 2, -30, 10, 62);
      ctx.restore();
    });

    // 5. Inaccessible Lower Curved HYPOGEUM Subterranean Concentric & Radial Wall Rings!
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 16;
    new Array(pBotBase + 46, pBotBase + 98, pBotBase + 150).forEach(hy => strokeColArc(ctx, w, hy, 74));
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 10;
    new Array(pBotBase + 42, pBotBase + 94, pBotBase + 146).forEach(hy => strokeColArc(ctx, w, hy, 74));
    for(let r = -9; r <= 9; r++){
      const hx = cx + r * 72, hy = colArcY(hx, w, pBotBase + 12, 70);
      ctx.fillStyle = "#334155"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(hx - 9, hy); ctx.lineTo(hx + 9, hy); ctx.lineTo(hx * 0.88 + cx * 0.12 + 8, h); ctx.lineTo(hx * 0.88 + cx * 0.12 - 8, h); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    fillColBand(ctx, w, pBotBase, 70, pBotBase + 56, 72, "rgba(9,13,22,0.72)");
    fillColBand(ctx, w, pBotBase - 7, 70, pBotBase + 8, 70, "#a8a29e");
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.6; strokeColArc(ctx, w, pBotBase + 8, 70);
    ctx.restore();
  }
  const _prevS5cBg = window.drawPart5Background;
  window.drawPart5Background = function(ctx, w, h, stage, t){
    if(stage === 5){ drawCurvedColosseumStage5(ctx, w, h); return; }
    if(_prevS5cBg) _prevS5cBg(ctx, w, h, stage, t);
  };
  const _prevS5cInit = window.initPart5StageProps;
  window.initPart5StageProps = function(stage){
    if(stage !== 5){ if(_prevS5cInit) _prevS5cInit(stage); return; }
    if(typeof state === "undefined" || !state || typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, pBotBase = h - 222, gx = w * 0.5, altY = Math.round((254 + pBotBase) * 0.5) + 12;
    state.props = new Array(); state.propDebris = new Array();
    const addP = o => state.props.push(Object.assign({ vx:0, vy:0, rot:0, hitFlash:0, isFixed:false }, o));
    // Upper Gallery Props Following the Amphitheater Arc!
    new Array(145, w - 145).forEach(px => addP({ kind:"p5_rome_column", x:px, y:colArcY(px, w, 128, 60), r:30, hp:260, maxHp:260, mass:7.5, col:"#cbd5e1", mat:"stone", isFixed:true }));
    new Array(gx - 115, gx + 115).forEach(px => addP({ kind:"p5_brazier", x:px, y:colArcY(px, w, 132, 60), r:24, hp:160, maxHp:160, mass:4.5, col:"#f97316", mat:"metal", isFixed:true }));
    // Lower Terrace Props Following the Curved Amphitheater Rim + Center Requiem Arrow Altar!
    addP({ kind:"p5_requiem_altar", x:gx, y:altY, r:28, hp:340, maxHp:340, mass:8.0, col:"#eab308", mat:"stone", isFixed:true });
    new Array(gx - 275, gx + 275).forEach(px => addP({ kind:"p5_rome_rubble", x:px, y:colArcY(px, w, altY - 8, 52), r:34, hp:210, maxHp:210, mass:5.8, col:"#a8a29e", mat:"stone" }));
    new Array(180, w - 180).forEach(px => addP({ kind:"p5_rome_column", x:px, y:colArcY(px, w, pBotBase - 58, 68), r:29, hp:250, maxHp:250, mass:7.2, col:"#cbd5e1", mat:"stone", isFixed:true }));
  };
  const _prevS5cCol = window.applyPart5StageCollision;
  window.applyPart5StageCollision = function(ent, stage){
    if(stage === 5 && ent && typeof canvas !== "undefined"){
      const w = canvas.width, h = canvas.height, pd = (ent.r || 16) + 2;
      if(ent.x - pd < 26) ent.x = 26 + pd; if(ent.x + pd > w - 26) ent.x = w - 26 - pd;
      const uTop = colArcY(ent.x, w, 54, 58), wTop = colArcY(ent.x, w, 202, 64), wBot = colArcY(ent.x, w, 250, 64), pBot = colArcY(ent.x, w, h - 222, 70);
      if(ent.y - pd < uTop) ent.y = uTop + pd;
      if(ent.y + pd > pBot) ent.y = pBot - pd;
      const onStair = getColosseumStairs(w).some(st => ent.x >= st.x1 + 8 && ent.x <= st.x2 - 8);
      if(!onStair && ent.y + pd > wTop && ent.y - pd < wBot){
        if(ent.y < (wTop + wBot) * 0.5) ent.y = wTop - pd; else ent.y = wBot + pd;
      }
      return;
    }
    if(_prevS5cCol) _prevS5cCol(ent, stage);
  };

// === STAGE 5 V3: CURVE-FITTED STAIRS, FULL HYPOGEUM SUPPORTS & REVAMPED ROMAN PROPS ===
  function drawPolishedColosseumStage5(ctx, w, h){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    const pBotBase = h - 222, cx = w * 0.5, fy = h + 680;
    ctx.save();
    ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
    // 1. Full-Width Curved Roman Colosseum Arcade Wall (Ashlar Masonry, Doric Piers, Keystones & Torchlit Vaults!)
    const wg = ctx.createLinearGradient(0, 0, 0, 128); wg.addColorStop(0, "#292524"); wg.addColorStop(1, "#57534e");
    fillColBand(ctx, w, -12, 0, 56, 58, wg);
    ctx.strokeStyle = "rgba(15,23,42,0.45)"; ctx.lineWidth = 1.5;
    new Array(16, 34).forEach(ay => strokeColArc(ctx, w, ay, 56));
    const nArch = Math.ceil((w * 0.56) / 116) + 1;
    for(let i = -nArch; i <= nArch; i++){
      const ax = cx + i * 116, ay = colArcY(ax, w, 56, 58);
      const slp = ((ax - cx) / (w * 0.5)) * (58 / (w * 0.25));
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(Math.atan(slp));
      ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(0, 2, 33, 3.1416, 0); ctx.fill();
      const flk = 0.44 + Math.sin(t * 7 + i) * 0.06;
      const tg = ctx.createRadialGradient(0, -10, 2, 0, -10, 38);
      tg.addColorStop(0, "rgba(251,146,60," + flk + ")"); tg.addColorStop(1, "rgba(251,146,60,0)");
      ctx.fillStyle = tg; ctx.beginPath(); ctx.arc(0, -10, 38, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "#a8a29e"; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(0, 2, 34, 3.18, -0.04); ctx.stroke();
      ctx.fillStyle = "#d6d3d1"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.6;
      ctx.fillRect(-5, -37, 10, 10); ctx.strokeRect(-5, -37, 10, 10);
      // Engaged Travertine Doric Pier Between Vaults
      ctx.fillStyle = "#a8a29e"; ctx.fillRect(50, -54, 16, 56); ctx.strokeRect(50, -54, 16, 56);
      ctx.fillStyle = "#d6d3d1"; ctx.fillRect(48, -6, 20, 7); ctx.strokeRect(48, -6, 20, 7);
      ctx.restore();
    }
    fillColBand(ctx, w, 52, 58, 59, 58, "#d6d3d1");
    // 2. Curved Upper Story Gallery (`Full-Width Radial Joints`)
    const ug = ctx.createLinearGradient(0, 56, 0, 265); ug.addColorStop(0, "#78716c"); ug.addColorStop(1, "#a8a29e");
    fillColBand(ctx, w, 58, 58, 204, 64, ug);
    ctx.strokeStyle = "rgba(28,25,23,0.36)"; ctx.lineWidth = 1.6;
    new Array(92, 128, 166).forEach(by => strokeColArc(ctx, w, by, 61));
    const maxJ = Math.ceil((w * 0.56) / 68) + 2;
    for(let r = -maxJ; r <= maxJ; r++){
      const xT = cx + r * 68, yT = colArcY(xT, w, 58, 58), yB = colArcY(xT * 0.96 + cx * 0.04, w, 204, 64);
      ctx.beginPath(); ctx.moveTo(xT, yT); ctx.lineTo(xT * 0.96 + cx * 0.04, yB); ctx.stroke();
    }
    // 3. Curved Lower Terrace (`Full-Width Radial Travertine Courses`)
    const lg = ctx.createLinearGradient(0, 248, 0, pBotBase + 60);
    lg.addColorStop(0, "#78716c"); lg.addColorStop(0.55, "#57534e"); lg.addColorStop(1, "#44403c");
    fillColBand(ctx, w, 248, 64, pBotBase, 70, lg);
    ctx.strokeStyle = "rgba(15,23,42,0.40)"; ctx.lineWidth = 1.7;
    for(let by = 286; by < pBotBase; by += 38){ strokeColArc(ctx, w, by, 67); }
    for(let r = -maxJ; r <= maxJ; r++){
      const xT = cx + r * 70, yT = colArcY(xT, w, 248, 64), yB = colArcY(xT * 0.92 + cx * 0.08, w, pBotBase, 70);
      ctx.beginPath(); ctx.moveTo(xT, yT); ctx.lineTo(xT * 0.92 + cx * 0.08, yB); ctx.stroke();
    }
    const altY = Math.round((254 + pBotBase) * 0.5) + 12;
    ctx.strokeStyle = "rgba(250,204,21,0.24)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, altY, 205, 76, 0, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = "rgba(226,232,240,0.18)"; ctx.beginPath(); ctx.ellipse(cx, altY, 125, 46, 0, 0, 6.283); ctx.stroke();

    // 4. Curved Mid-Story 2.5D Parapet Wall + True Curve-Conforming Roman Stone Staircases!
    fillColBand(ctx, w, 248, 64, 266, 64, "rgba(9,13,22,0.48)");
    fillColBand(ctx, w, 204, 64, 248, 64, "#44403c");
    ctx.strokeStyle = "rgba(15,23,42,0.55)"; ctx.lineWidth = 1.5; strokeColArc(ctx, w, 226, 64);
    fillColBand(ctx, w, 198, 64, 206, 64, "#d6d3d1");
    ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.4; strokeColArc(ctx, w, 204, 64); strokeColArc(ctx, w, 248, 64);
    getColosseumStairs(w).forEach(st => {
      const x1 = st.x1, x2 = st.x2;
      // Curve-Conforming Trapezoidal Travertine Treads Following colArcY Exactly!
      for(let s = 0; s < 6; s++){
        const bT = 199 + s * 9.0, bB = bT + 9.2;
        const y1T = colArcY(x1, w, bT, 64), y2T = colArcY(x2, w, bT, 64);
        const y2B = colArcY(x2, w, bB, 64), y1B = colArcY(x1, w, bB, 64);
        ctx.fillStyle = s % 2 === 0 ? "#d6d3d1" : "#a8a29e"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x1, y1T); ctx.lineTo(x2, y2T); ctx.lineTo(x2, y2B); ctx.lineTo(x1, y1B); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      // Carved Stone Cheek-Wall Balustrades & Bronze Post Caps on Left & Right of Stairway
      new Array(x1 - 5, x2 - 5).forEach(bx => {
        const yT = colArcY(bx + 5, w, 195, 64), yB = colArcY(bx + 5, w, 256, 64);
        ctx.fillStyle = "#78716c"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
        ctx.fillRect(bx, yT, 10, yB - yT); ctx.strokeRect(bx, yT, 10, yB - yT);
        ctx.fillStyle = "#d97706"; ctx.beginPath(); ctx.arc(bx + 5, yT + 4, 4.2, 0, 6.283); ctx.arc(bx + 5, yB - 4, 4.2, 0, 6.283); ctx.fill(); ctx.stroke();
      });
    });

    // 5. Full Edge-to-Edge Lower Curved HYPOGEUM Supports (Covers Far Bottom-Left & Bottom-Right Corners!)
    ctx.strokeStyle = "#292524"; ctx.lineWidth = 16;
    new Array(pBotBase + 46, pBotBase + 98, pBotBase + 150, pBotBase + 202).forEach(hy => strokeColArc(ctx, w, hy, 74));
    ctx.strokeStyle = "#44403c"; ctx.lineWidth = 10;
    new Array(pBotBase + 42, pBotBase + 94, pBotBase + 146, pBotBase + 198).forEach(hy => strokeColArc(ctx, w, hy, 74));
    const maxHyp = Math.ceil((w * 0.62) / 68) + 3;
    for(let r = -maxHyp; r <= maxHyp; r++){
      const hx = cx + r * 68, hy = colArcY(hx, w, pBotBase + 8, 70), bx = hx * 0.90 + cx * 0.10;
      ctx.fillStyle = "#334155"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(hx - 9, hy); ctx.lineTo(hx + 9, hy); ctx.lineTo(bx + 9, h + 20); ctx.lineTo(bx - 9, h + 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    fillColBand(ctx, w, pBotBase, 70, pBotBase + 56, 72, "rgba(9,13,22,0.74)");
    fillColBand(ctx, w, pBotBase - 7, 70, pBotBase + 8, 70, "#a8a29e");
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.6; strokeColArc(ctx, w, pBotBase + 8, 70);
    ctx.restore();
  }
  const _prevS5pBg = window.drawPart5Background;
  window.drawPart5Background = function(ctx, w, h, stage, t){
    if(stage === 5){ drawPolishedColosseumStage5(ctx, w, h); return; }
    if(_prevS5pBg) _prevS5pBg(ctx, w, h, stage, t);
  };
  const _prevS5pInit = window.initPart5StageProps;
  window.initPart5StageProps = function(stage){
    if(stage !== 5){ if(_prevS5pInit) _prevS5pInit(stage); return; }
    if(typeof state === "undefined" || !state || typeof canvas === "undefined") return;
    const w = canvas.width, h = canvas.height, pBotBase = h - 222, gx = w * 0.5, altY = Math.round((254 + pBotBase) * 0.5) + 12;
    state.props = new Array(); state.propDebris = new Array();
    const addP = o => state.props.push(Object.assign({ vx:0, vy:0, rot:0, hitFlash:0, isFixed:false }, o));
    // Upper Gallery Props Positioned Clear of the Top-Center HUD Bar!
    new Array(110, w - 110).forEach(px => addP({ kind:"p5_rome_column", x:px, y:colArcY(px, w, 128, 60), r:30, hp:260, maxHp:260, mass:7.5, col:"#d6d3d1", mat:"stone", isFixed:true }));
    new Array(gx - 235, gx + 235).forEach(px => addP({ kind:"p5_rome_brazier", x:px, y:colArcY(px, w, 126, 60), r:24, hp:170, maxHp:170, mass:4.5, col:"#f97316", mat:"metal", isFixed:true }));
    // Lower Terrace Props + Center Scarab Requiem Arrow Altar
    addP({ kind:"p5_requiem_altar", x:gx, y:altY, r:30, hp:99999, maxHp:99999, mass:999, col:"#eab308", mat:"metal", isFixed:true });
    new Array(gx - 275, gx + 275).forEach(px => addP({ kind:"p5_rome_rubble", x:px, y:colArcY(px, w, altY - 8, 52), r:34, hp:210, maxHp:210, mass:5.8, col:"#a8a29e", mat:"stone" }));
    new Array(165, w - 165).forEach(px => addP({ kind:"p5_rome_column", x:px, y:colArcY(px, w, pBotBase - 58, 68), r:29, hp:250, maxHp:250, mass:7.2, col:"#d6d3d1", mat:"stone", isFixed:true }));
    new Array(gx - 420, gx + 420).forEach(px => addP({ kind:"p5_rome_brazier", x:px, y:colArcY(px, w, 294, 65), r:24, hp:170, maxHp:170, mass:4.5, col:"#f97316", mat:"metal", isFixed:true }));
  };
  const _prevS5pDraw = window.drawPart5Prop;
  window.drawPart5Prop = function(ctx, pr){
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001, k = pr && pr.kind;
    if(k === "p5_rome_column"){
      // 2.5D Fractured Roman Travertine Column On Stepped Stone Plinth (Zero Clock Lines!)
      ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.75)";
      ctx.fillStyle = "rgba(9,13,22,0.48)"; ctx.beginPath(); ctx.ellipse(9, 11, 32, 24, 0.2, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#78716c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(-27, -25, 54, 52, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#a8a29e"; ctx.beginPath(); ctx.roundRect(-22, -20, 44, 42, 4); ctx.fill(); ctx.stroke();
      // Offset 3D Cylindrical Drum Side + Fractured Cream-Marble Top Face With Vein Cracks & Moss!
      ctx.fillStyle = "#a8a29e"; ctx.beginPath(); ctx.arc(0, 2, 19, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e7e5e4"; ctx.beginPath(); ctx.arc(-3, -3, 18.5, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d6d3d1"; ctx.beginPath(); ctx.moveTo(-3, -21); ctx.lineTo(14, -9); ctx.lineTo(7, 13); ctx.lineTo(-14, 8); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#57534e"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(-2, -2); ctx.lineTo(9, -11); ctx.moveTo(-2, -2); ctx.lineTo(4, 11); ctx.stroke();
      ctx.fillStyle = "#4d7c0f"; ctx.beginPath(); ctx.arc(-19, 16, 6.5, 0, 6.283); ctx.arc(18, 15, 5, 0, 6.283); ctx.fill();
      ctx.restore(); return true;
    }
    if(k === "p5_rome_brazier"){
      ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.75)";
      const gl = ctx.createRadialGradient(0, 0, 4, 0, 0, 46); gl.addColorStop(0, "rgba(251,146,60,0.45)"); gl.addColorStop(1, "rgba(251,146,60,0)");
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, 46, 0, 6.283); ctx.fill();
      for(let l = 0; l < 3; l++){ const la = l * 2.0944 + 0.5; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(Math.cos(la)*23, Math.sin(la)*23); ctx.stroke(); }
      ctx.fillStyle = "#451a03"; ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ea580c"; ctx.beginPath(); ctx.arc(0, 0, 12 + Math.sin(t*15)*2, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(Math.sin(t*11)*2, -1, 6.5, 0, 6.283); ctx.fill();
      ctx.restore(); return true;
    }
    if(k === "p5_rome_rubble"){
      ctx.save(); if(pr.hitFlash > 0) ctx.filter = "brightness(1.75)";
      ctx.fillStyle = "rgba(9,13,22,0.42)"; ctx.beginPath(); ctx.ellipse(5, 8, 36, 22, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#78716c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(-32,-4); ctx.lineTo(-16,-22); ctx.lineTo(22,-18); ctx.lineTo(34,6); ctx.lineTo(10,22); ctx.lineTo(-24,18); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d6d3d1"; ctx.beginPath(); ctx.roundRect(-20, -14, 34, 15, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#4d7c0f"; ctx.beginPath(); ctx.arc(16, 12, 7, 0, 6.283); ctx.fill();
      ctx.restore(); return true;
    }
    if(k === "p5_requiem_altar"){
      ctx.save();
      const gl = ctx.createRadialGradient(0, 0, 4, 0, 0, 48); gl.addColorStop(0, "rgba(250,204,21,0.52)"); gl.addColorStop(1, "rgba(250,204,21,0)");
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, 48, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#57534e"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 27, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d6d3d1"; ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 19, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.rotate(Math.sin(t * 2.2) * 0.08 - 0.55);
      ctx.strokeStyle = "#78350f"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(12, 0); ctx.stroke();
      ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-18,0); ctx.lineTo(-24,-5); ctx.lineTo(-13,-4); ctx.moveTo(-18,0); ctx.lineTo(-24,5); ctx.lineTo(-13,4); ctx.fill();
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.moveTo(23, 0); ctx.lineTo(6, -10); ctx.lineTo(10, 0); ctx.lineTo(6, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e11d48"; ctx.beginPath(); ctx.ellipse(12, 0, 3.8, 2.5, 0, 0, 6.283); ctx.fill();
      ctx.restore(); return true;
    }
    return _prevS5pDraw ? _prevS5pDraw(ctx, pr) : false;
  };

// === BEETLE REQUIEM ARROW PROP (`image_sJyAMO.png`, 999 MASS IMMOVABLE) ===
  const _prevReqDraw = window.drawPart5Prop;
  window.drawPart5Prop = function(ctx, pr){
    if(pr && pr.kind === "p5_requiem_altar"){
      if(pr._pinX == null){ pr._pinX = pr.x; pr._pinY = pr.y; }
      pr.x = pr._pinX; pr.y = pr._pinY; pr.vx = 0; pr.vy = 0; pr.mass = 999; pr.isFixed = true;
      const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
      ctx.save();
      const gl = ctx.createRadialGradient(0, 0, 4, 0, 0, 52); gl.addColorStop(0, "rgba(250,204,21,0.50)"); gl.addColorStop(1, "rgba(250,204,21,0)");
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, 52, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#44403c"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 27, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#a8a29e"; ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(0, 0, 19, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.rotate(-0.62 + Math.sin(t * 2.0) * 0.04); ctx.scale(1.18, 1.18);
      // 1. Segmented Tapered Brown Wood Shaft & Double Gold Collar Ferrule
      for(let s = 4; s >= 0; s--){
        ctx.fillStyle = s % 2 === 0 ? "#78350f" : "#92400e"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.ellipse(-11 - s * 4.2, 0, 3.0 - s * 0.35, 2.5 - s * 0.32, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.roundRect(-10, -3.4, 5.5, 6.8, 2); ctx.fill(); ctx.stroke();
      // 2. Wide Spade-Shaped Silver-Steel Beveled Cutting Edge & Gold Inner Plate
      const sg = ctx.createLinearGradient(-6, -15, 22, 15); sg.addColorStop(0, "#94a3b8"); sg.addColorStop(0.5, "#f8fafc"); sg.addColorStop(1, "#64748b");
      ctx.fillStyle = sg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(24, 0); ctx.quadraticCurveTo(10, -14, -4, -15.5); ctx.lineTo(-7, -7); ctx.lineTo(-5, 0); ctx.lineTo(-7, 7); ctx.lineTo(-4, 15.5); ctx.quadraticCurveTo(10, 14, 24, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(20, 0); ctx.quadraticCurveTo(8, -10, -2.5, -11.2); ctx.lineTo(-5, -4); ctx.lineTo(-5, 4); ctx.lineTo(-2.5, 11.2); ctx.quadraticCurveTo(8, 10, 20, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      // 3. Dark-Emerald Vine Filigree Circles & Raised 3D Golden Rhinoceros Beetle + Ruby Eye!
      ctx.strokeStyle = "#166534"; ctx.lineWidth = 1.4;
      new Array(-1, 1).forEach(sd => { ctx.beginPath(); ctx.arc(3, sd * 6.5, 2.4, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-2, sd * 8.5); ctx.lineTo(9, sd * 4.5); ctx.stroke(); });
      ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.4;
      new Array(-3, 1, 5).forEach(lx => { ctx.beginPath(); ctx.moveTo(lx, -5.5); ctx.lineTo(lx + 2, 0); ctx.lineTo(lx, 5.5); ctx.stroke(); });
      ctx.fillStyle = "#d97706"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(2, 0, 6.8, 3.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.moveTo(7, -1.8); ctx.lineTo(20, 0); ctx.lineTo(7, 1.8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e11d48"; ctx.beginPath(); ctx.arc(8.2, 0, 1.5, 0, 6.283); ctx.fill();
      ctx.restore(); return true;
    }
    return _prevReqDraw ? _prevReqDraw(ctx, pr) : false;
  };



// === WAVE 20 FINAL BOSS: DIAVOLO & KING CRIMSON (FULL VFX, 3-DODGE EPITAPH & BLOOD DONUT) ===
  if(typeof BOSS_ROSTER !== "undefined" && !BOSS_ROSTER.some(b => b.id === "p5_20")){
    BOSS_ROSTER.push({ id:"p5_20", part:5, wave:20, name:"Diavolo (King Crimson)", hp:2350, dmg:40, speed:232, r:23, color:"#dc2626", weapon:"king_crimson" });
  }
  const _kc = { tearT:0, epFlashT:0, blindT:0, drops:new Array(), rocks:new Array(), slabs:new Array(), puddles:new Array(), spray:new Array(), ghosts:new Array(), chops:new Array(), blotches:new Array(), mirages:new Array(), beams:new Array() };
  function fireKcTear(dur){ _kc.tearT = Math.max(_kc.tearT, dur); if(typeof state !== "undefined" && state) state.shake = Math.max(state.shake || 0, 14); }
  function fireEpFlash(dur){ _kc.epFlashT = Math.max(_kc.epFlashT, dur); if(typeof state !== "undefined" && state) state.shake = Math.max(state.shake || 0, 9); }
  function sprayKcBlood(x, y, ang, cnt, spd, spread){
    for(let i = 0; i < cnt; i++){
      const a = ang + (Math.random() - 0.5) * spread, v = spd * (0.45 + Math.random() * 0.75);
      _kc.spray.push({ x:x, y:y, vx:Math.cos(a) * v, vy:Math.sin(a) * v - 35, r:2.4 + Math.random() * 3.8, life:0.46 + Math.random() * 0.25 });
    }
  }
  function spawnKcDrops(cx, cy, cnt){
    for(let i = 0; i < cnt; i++){
      const a = Math.random() * 6.283, d = 30 + Math.random() * 260;
      _kc.drops.push({ x:cx + Math.cos(a)*d, y:cy + Math.sin(a)*d*0.65, vx:48 + Math.random()*52, vy:-10 + (Math.random()-0.5)*18, rx:11 + Math.random()*15, ry:6 + Math.random()*7, rot:(Math.random()-0.5)*0.4, life:2.6 });
    }
  }
  window.getDiavoloMoves = function(en){
    const mv = new Array(
      { id:"p5b_kc_erase",   label:"KING CRIMSON: TIME ERASE & GUILLOTINE CHOP!", windup:0.40 },
      { id:"p5b_kc_donut",   label:"KING CRIMSON: GUT-IMPALE DONUT & BLEED!",     windup:0.42 },
      { id:"p5b_kc_epitaph", label:"EPITAPH (3 DODGES) & STAND BARRAGE RUSH!",    windup:0.34 },
      { id:"p5b_kc_rubble",  label:"KING CRIMSON: PILLAR UPROOT & TIME-SKIP CRUSH!", windup:0.44 }
    );
    if(en && (en._kcPhase2 || en.hp <= (en.maxHp || 2350) * 0.50)) mv.push({ id:"p5b_kc_court", label:"[50% PHASE 2] COURT OF THE CRIMSON KING!", windup:0.45 });
    return mv;
  };
  function isKcBusy(en){ return !!(en && (en._kcStalk || en._kcDonut || en._kcBarr || en._kcRubble || en._kcPillar || en._kcCourt || en._kcCourtV3)); }
  const _baseKcExec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, m, ang, dist){
    if(!en || en.weapon !== "king_crimson"){ if(_baseKcExec) _baseKcExec(en, m, ang, dist); return; }
    if(!m || typeof state === "undefined" || !state.player || typeof canvas === "undefined") return;
    const p = state.player, w = canvas.width, h = canvas.height, pBot = h - 224, a = Math.atan2(p.y - en.y, p.x - en.x);
    if(isKcBusy(en) && m.id !== "p5b_kc_court"){ en.attackCd = 1.1; en.windup = 0; return; }
    en.attackCd = en._kcPhase2 ? 1.95 : 2.35; en.windup = 0;
    if(m.id === "p5b_kc_court"){ if(!en._kcPhase2 && en.hp > en.maxHp * 0.50) return; en._kcPhase2 = true; en._kcPhase2Done = true; _kc.mirages.length = 0; _kc.beams.length = 0; fireKcTear(0.45); spawnKcDrops(p.x, p.y, 18); en._kcCourt = { t:0, idx:0, slamT:3.15, maxT:4.35, slammed:false, tx:p.x, ty:p.y, ox:en.x, oy:en.y, dmg:Math.round((en.dmg||40)*1.25) }; return; }
    if(m.id === "p5b_kc_erase"){ fireKcTear(0.44); _kc.drops.length = 0; spawnKcDrops(p.x, p.y, 20); _kc.rocks.length = 0; for(let r=0;r<15;r++){ _kc.rocks.push({ x:70+(r*137)%(w-140), y:80+(r*89)%(h-240), vy:-24-(r%3)*11, sz:9+(r%4)*4, rot:r }); } const ba = (p.angle||0) + 3.1416; en._kcStalk = { t:0, flickT:1.80, voidT:2.42, chopT:2.82, maxT:3.45, px:p.x, py:p.y, sx:Math.max(60,Math.min(w-60,p.x+Math.cos(ba)*225)), sy:Math.max(76,Math.min(pBot-22,p.y+Math.sin(ba)*165)), tx:Math.max(56,Math.min(w-56,p.x+Math.cos(ba)*52)), ty:Math.max(74,Math.min(pBot-22,p.y+Math.sin(ba)*52)), flicked:false, resumed:false, chopped:false, ang:a, dmg:Math.round((en.dmg||40)*1.30) }; }
    else if(m.id === "p5b_kc_donut"){ en._kcDonut = { t:0, coilT:0.95, dashT:1.34, ripT:2.85, maxT:3.45, ang:a, ox:en.x, oy:en.y, hx:en.x, hy:en.y, pinned:false, pulseT:0, blasted:false, dmg:Math.round((en.dmg||40)*1.20) }; if(typeof addFloater === "function") addFloater(en.x, en.y - 46, "KEKKA DAKE DA...!!", "#ef4444"); }
    else if(m.id === "p5b_kc_epitaph"){ en._epCharges = 3; en._epAuraT = 10.0; fireEpFlash(0.32); if(typeof addFloater === "function") addFloater(en.x, en.y - 46, "EPITAPH: 3 FORESIGHT DODGES!", "#f472b6"); en._kcBarr = { t:0, delayT:0.42, endT:1.75, hitT:0, hits:0 }; }
    else if(m.id === "p5b_kc_rubble"){ en._kcRubble = { t:0, slamT:0.70, maxT:1.50, ox:en.x, oy:en.y, ang:a, slammed:false, dmg:Math.round((en.dmg||40)*0.82) }; }
  };
  const _baseKcStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    if(typeof state !== "undefined" && state && state.enemies){ state.enemies.forEach(e => { if(e && e.weapon === "king_crimson"){ if(e._kcDonut && e._kcDonut.t < e._kcDonut.coilT){ e.x = e._kcDonut.ox; e.y = e._kcDonut.oy; } else if(e._kcRubble){ e.x = e._kcRubble.ox; e.y = e._kcRubble.oy; } } }); }
    if(_baseKcStep) _baseKcStep(sDt);
    if(_kc.tearT > 0) _kc.tearT = Math.max(0, _kc.tearT - sDt);
    if(_kc.epFlashT > 0) _kc.epFlashT = Math.max(0, _kc.epFlashT - sDt);
    if(_kc.blindT > 0) _kc.blindT = Math.max(0, _kc.blindT - sDt);
    for(let i = _kc.drops.length - 1; i >= 0; i--){ const d = _kc.drops[i]; d.x += d.vx*sDt; d.y += d.vy*sDt; d.life -= sDt; if(d.life <= 0) _kc.drops.splice(i, 1); }
    for(let i = _kc.puddles.length - 1; i >= 0; i--){ _kc.puddles[i].life -= sDt; if(_kc.puddles[i].life <= 0) _kc.puddles.splice(i, 1); }
    for(let i = _kc.chops.length - 1; i >= 0; i--){ _kc.chops[i].t += sDt; if(_kc.chops[i].t >= _kc.chops[i].maxT) _kc.chops.splice(i, 1); }
    for(let i = _kc.ghosts.length - 1; i >= 0; i--){ _kc.ghosts[i].life -= sDt; if(_kc.ghosts[i].life <= 0) _kc.ghosts.splice(i, 1); }
    for(let i = _kc.blotches.length - 1; i >= 0; i--){ _kc.blotches[i].life -= sDt; if(_kc.blotches[i].life <= 0) _kc.blotches.splice(i, 1); }
    for(let i = _kc.beams.length - 1; i >= 0; i--){ _kc.beams[i].t += sDt; if(_kc.beams[i].t >= _kc.beams[i].maxT) _kc.beams.splice(i, 1); }
    for(let i = _kc.spray.length - 1; i >= 0; i--){ const sp = _kc.spray[i]; sp.x += sp.vx*sDt; sp.y += sp.vy*sDt; sp.vy += 420*sDt; sp.life -= sDt; if(sp.life <= 0){ if(_kc.puddles.length < 28 && Math.random() < 0.35) _kc.puddles.push({ x:sp.x, y:sp.y, r:6 + sp.r, life:2.8, maxL:2.8 }); _kc.spray.splice(i, 1); } }
    _kc.rocks.forEach(rk => { rk.y += rk.vy * sDt; rk.rot += sDt * 1.4; });
    if(typeof state === "undefined" || !state || !state.player || !state.enemies || typeof canvas === "undefined") return;
    const p = state.player, w = canvas.width, h = canvas.height, pBot = h - 224;
    if((p._kcKbT || 0) > 0){ p._kcKbT = Math.max(0, p._kcKbT - sDt); const dm = p._kcKbT / 0.34; p.x = Math.max(44, Math.min(w-44, p.x + (p._kcKbVx||0)*dm*sDt)); p.y = Math.max(68, Math.min(pBot-18, p.y + (p._kcKbVy||0)*dm*sDt)); }
    if((p._kcBleedT || 0) > 0){ p._kcBleedT = Math.max(0, p._kcBleedT - sDt); p._kcBleedTick = (p._kcBleedTick || 0) - sDt; if(p.stamina != null) p.stamina = Math.max(0, p.stamina - 12*sDt); if(p._kcBleedTick <= 0){ p._kcBleedTick = 0.50; sprayKcBlood(p.x, p.y, Math.random()*6.283, 7, 150, 1.8); p.hp = Math.max(1, (p.hp||100) - 5); if(typeof addFloater === "function") addFloater(p.x, p.y - 32, "-5 BLEED", "#dc2626"); } }
    for(let i = _kc.slabs.length - 1; i >= 0; i--){ const sb = _kc.slabs[i]; sb.t += sDt; sb.x += sb.vx*sDt; sb.y += sb.vy*sDt; sb.life -= sDt; if(!sb.skipped && sb.t >= 0.24){ sb.skipped = true; sb.x += Math.cos(sb.ang)*110; sb.y += Math.sin(sb.ang)*110; fireEpFlash(0.14); } if(Math.hypot(p.x - sb.x, p.y - sb.y) <= 26){ if(typeof hurtPlayer === "function") hurtPlayer(sb.dmg, true); sb.life = 0; } if(sb.life <= 0) _kc.slabs.splice(i, 1); }
    const dv = state.enemies.find(e => e && e.hp > 0 && e.weapon === "king_crimson"); if(!dv) return;
    if(!Number.isFinite(dv.x) || !Number.isFinite(dv.y)){ dv.x = w * 0.5; dv.y = 310; }
    if(dv._kcPrevHp == null) dv._kcPrevHp = dv.hp;
    if((dv._epAuraT || 0) > 0){ dv._epAuraT = Math.max(0, dv._epAuraT - sDt); if(dv._epAuraT <= 0) dv._epCharges = 0; }
    // 3-Charge EPITAPH Afterimage Dodge!
    if((dv._epCharges || 0) > 0 && !dv._kcStalk && !dv._kcCourt && dv.hp < dv._kcPrevHp && (dv._kcPrevHp - dv.hp) < 550){
      dv.hp = dv._kcPrevHp; dv._epCharges--; if(dv._epCharges <= 0) dv._epAuraT = 0;
      _kc.ghosts.push({ x:dv.x, y:dv.y, ang:dv.angle || 0, life:0.55, maxL:0.55 });
      fireEpFlash(0.24);
      const ba = Math.atan2(p.y - dv.y, p.x - dv.x) + (Math.random() < 0.5 ? 1.85 : -1.85);
      dv.x = Math.max(54, Math.min(w-54, p.x + Math.cos(ba)*78)); dv.y = Math.max(74, Math.min(pBot-20, p.y + Math.sin(ba)*78)); dv.angle = Math.atan2(p.y - dv.y, p.x - dv.x);
      if(typeof addFloater === "function") addFloater(dv.x, dv.y - 44, "EPITAPH DODGE (" + dv._epCharges + " LEFT)!", "#f472b6");
    }
    if(!dv._kcPhase2Done && dv.hp <= dv.maxHp*0.50 && !isKcBusy(dv)){ window.execPart5BossMove(dv, { id:"p5b_kc_court" }, 0, 0); dv._kcPrevHp = dv.hp; return; }
    dv._kcStandPose = "idle";
    if(dv._kcStalk){
      const sk = dv._kcStalk; sk.t += sDt; dv.attackCd = 2.0; dv.windup = 0;
      if(sk.t < sk.voidT){
        dv.invuln = 0.25; p.x = sk.px; p.y = sk.py; p.vx = 0; p.vy = 0; p.dashTimer = 0; p.barrageTimer = 0;
        const wk = Math.min(1, sk.t / 1.70), e = wk * wk * (3 - 2 * wk);
        dv.x = sk.sx + (sk.tx - sk.sx)*e; dv.y = sk.sy + (sk.ty - sk.sy)*e; dv.angle = Math.atan2(sk.py - dv.y, sk.px - dv.x);
        if(!sk.flicked && sk.t >= sk.flickT){ sk.flicked = true; _kc.blindT = 1.40; for(let b=0;b<5;b++){ _kc.blotches.push({ x:w*(0.22+b*0.14), y:h*(0.26+(b%2)*0.34), r:36+(b%3)*16, life:1.40, maxL:1.40 }); } }
      } else {
        if(!sk.resumed){ sk.resumed = true; fireKcTear(0.32); sk.ang = Math.atan2(p.y - dv.y, p.x - dv.x); }
        dv.angle = sk.ang;
        if(sk.t < sk.chopT){ dv.x = sk.tx; dv.y = sk.ty; dv._kcStandPose = "chop_raise"; }
        else {
          dv._kcStandPose = "chop_down";
          if(!sk.chopped){
            sk.chopped = true; state.shake = 26;
            dv.x = Math.max(52, Math.min(w-52, sk.tx + Math.cos(sk.ang)*46)); dv.y = Math.max(72, Math.min(pBot-20, sk.ty + Math.sin(sk.ang)*46));
            if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
            const hx = dv.x + Math.cos(sk.ang)*38, hy = dv.y + Math.sin(sk.ang)*38;
            if(state.effects){ state.effects.push({ type:"stand_m1_strike", x:hx, y:hy, tx:p.x, ty:p.y, angle:sk.ang, dir:1, r:96, heavy:true, color:"#dc2626", life:0.30, maxLife:0.30 }); state.effects.push({ type:"sp_mach_ring", x:hx, y:hy, angle:sk.ang, r:52, color:"#f8fafc", life:0.25, maxLife:0.25 }); }
            _kc.chops.push({ x:dv.x + Math.cos(sk.ang)*22, y:dv.y + Math.sin(sk.ang)*22, ang:sk.ang, t:0, maxT:0.28 });
            if(Math.hypot(p.x - hx, p.y - hy) <= 82 && typeof hurtPlayer === "function"){ hurtPlayer(sk.dmg); p._kcBleedT = 4.5; sprayKcBlood(p.x, p.y, sk.ang, 22, 340, 1.0); p._kcKbVx = Math.cos(sk.ang)*780; p._kcKbVy = Math.sin(sk.ang)*780; p._kcKbT = 0.32; }
          }
        }
        if(sk.t >= sk.maxT) dv._kcStalk = null;
      }
    }
    else if(dv._kcDonut){
      const dn = dv._kcDonut; dn.t += sDt; dv.attackCd = 2.0; dv.windup = 0;
      if(dn.t < dn.coilT){ dn.ang = Math.atan2(p.y - dn.oy, p.x - dn.ox); dv.x = dn.ox; dv.y = dn.oy; dv.angle = dn.ang; dv._kcStandPose = "donut_coil"; }
      else if(dn.t < dn.dashT && !dn.pinned){
        if(!dn.tr){ dn.tr = true; fireKcTear(0.22); }
        const ta = Math.atan2(p.y - dv.y, p.x - dv.x); let df = ta - dn.ang; while(df > 3.1416) df -= 6.283; while(df < -3.1416) df += 6.283;
        dn.ang += Math.max(-1.6*sDt, Math.min(1.6*sDt, df)); dv.angle = dn.ang; dv._kcStandPose = "donut_thrust";
        dv.x = Math.max(52, Math.min(w-52, dv.x + Math.cos(dn.ang)*880*sDt)); dv.y = Math.max(72, Math.min(pBot-22, dv.y + Math.sin(dn.ang)*880*sDt));
        const fx = dv.x + Math.cos(dn.ang)*28, fy = dv.y + Math.sin(dn.ang)*28;
        if((p.dashTimer||0) <= 0 && Math.hypot(p.x - fx, p.y - fy) <= 68){
          dn.pinned = true; dn.t = dn.dashT; dn.hx = dv.x; dn.hy = dv.y; state.shake = 24;
          if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
          sprayKcBlood(p.x, p.y, dn.ang, 26, 380, 0.85);
          if(typeof addFloater === "function") addFloater(p.x, p.y - 48, "GUT-IMPALED!!", "#dc2626");
        }
      } else if(!dn.pinned){ if(dn.t >= dn.dashT + 0.36) dv._kcDonut = null; }
      else {
        dv.x = dn.hx; dv.y = dn.hy; dv.angle = dn.ang; dv._kcImpaling = (dn.t < dn.ripT);
        if(dn.t < dn.ripT){
          dv._kcStandPose = "donut_thrust"; p.x = dv.x + Math.cos(dn.ang)*44; p.y = dv.y + Math.sin(dn.ang)*44; p.vx = 0; p.vy = 0; p.dashTimer = 0; p.barrageTimer = 0;
          dn.pulseT -= sDt;
          if(dn.pulseT <= 0){ dn.pulseT = 0.28; state.shake = 9; sprayKcBlood(p.x + Math.cos(dn.ang)*14, p.y + Math.sin(dn.ang)*14, dn.ang, 9, 240, 0.95); _kc.puddles.push({ x:p.x, y:p.y+12, r:13, life:3.8, maxL:3.8 }); p.hp = Math.max(1, (p.hp||100) - 4); }
        } else {
          dv._kcStandPose = "donut_coil"; dv._kcImpaling = false;
          if(!dn.blasted){
            dn.blasted = true; state.shake = 28; p._kcBleedT = 6.0; p._kcBleedTick = 0.30;
            if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
            sprayKcBlood(p.x, p.y, dn.ang, 30, 420, 1.35);
            if(typeof hurtPlayer === "function") hurtPlayer(dn.dmg);
            if(typeof addFloater === "function") addFloater(p.x, p.y - 50, "ARTERIAL BLEED-OUT!!", "#ef4444");
            p._kcKbVx = Math.cos(dn.ang)*860; p._kcKbVy = Math.sin(dn.ang)*860; p._kcKbT = 0.34;
          }
        }
        if(dn.t >= dn.maxT){ dv._kcImpaling = false; dv._kcDonut = null; }
      }
    } else if(dv._kcBarr){
      const br = dv._kcBarr; br.t += sDt; dv.attackCd = 1.7; dv.windup = 0; const a = Math.atan2(p.y - dv.y, p.x - dv.x); dv.angle = a;
      if(br.t < br.delayT){ dv._kcStandPose = "guard"; }
      else {
        dv._kcStandPose = "barrage";
        if(Math.hypot(p.x - dv.x, p.y - dv.y) > 54){ dv.x += Math.cos(a)*470*sDt; dv.y += Math.sin(a)*470*sDt; }
        br.hitT -= sDt;
        if(br.hitT <= 0){ br.hitT = 0.085; br.hits++; const sd = br.hits%2===0 ? 1 : -1, ox = -Math.sin(a)*sd*13, oy = Math.cos(a)*sd*13; if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("barrage"); }catch(e){} } if(state.effects) state.effects.push({ type:"barrage_hit", x:dv.x+Math.cos(a)*28+ox, y:dv.y+Math.sin(a)*28+oy, tx:dv.x+Math.cos(a)*68+ox, ty:dv.y+Math.sin(a)*68+oy, angle:a, heavy:false, color:(sd>0?"#dc2626":"#f8fafc"), life:0.15, maxLife:0.15 }); if(Math.hypot(p.x - dv.x, p.y - dv.y) <= 84 && typeof hurtPlayer === "function"){ const oi = p.invuln||0; p.invuln = 0; hurtPlayer(Math.max(3, Math.round((dv.dmg||40)*0.12))); p.invuln = Math.max(oi, 0.06); } }
      }
      if(br.t >= br.endT) dv._kcBarr = null;
    } else if(dv._kcRubble){
      const rb = dv._kcRubble; rb.t += sDt; dv.x = rb.ox; dv.y = rb.oy; dv.attackCd = 1.8; dv.windup = 0;
      const a = Math.atan2(p.y - dv.y, p.x - dv.x); dv.angle = a; dv._kcStandPose = rb.t < rb.slamT ? "slam_raise" : "slam_down";
      if(rb.t >= rb.slamT && !rb.slammed){ rb.slammed = true; state.shake = 22; if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} } new Array(-0.44,-0.22,0,0.22,0.44).forEach(o => _kc.slabs.push({ x:dv.x+Math.cos(a)*34, y:dv.y+Math.sin(a)*34, vx:Math.cos(a+o)*630, vy:Math.sin(a+o)*630, ang:a+o, t:0, skipped:false, dmg:rb.dmg, life:1.7 })); }
      if(rb.t >= rb.maxT) dv._kcRubble = null;
    } else if(dv._kcCourt){
      const ct = dv._kcCourt; ct.t += sDt; dv.invuln = 0.25; dv.attackCd = 2.1; dv.windup = 0;
      for(let i = _kc.mirages.length - 1; i >= 0; i--){ const mg = _kc.mirages[i]; mg.t += sDt; if(mg.t >= 0.42 && mg.t < 0.78){ mg.x += Math.cos(mg.ang)*900*sDt; mg.y += Math.sin(mg.ang)*900*sDt; if(!mg.hit && Math.hypot(p.x - mg.x, p.y - mg.y) <= 58){ mg.hit = true; if(typeof hurtPlayer === "function") hurtPlayer(Math.round(ct.dmg*0.56), true); } } if(mg.t >= 1.05) _kc.mirages.splice(i, 1); }
      const want = Math.min(4, Math.floor((ct.t - 0.35)/0.48) + 1);
      while(ct.idx < want && ct.t >= 0.35){ const ma = ct.idx*1.5708; ct.idx++; fireKcTear(0.18); const mx = Math.max(60, Math.min(w-60, p.x+Math.cos(ma)*210)), my = Math.max(76, Math.min(pBot-24, p.y+Math.sin(ma)*155)); _kc.mirages.push({ x:mx, y:my, ang:Math.atan2(p.y-my, p.x-mx), t:0, hit:false }); }
      if(ct.t < ct.slamT){ ct.tx = p.x; ct.ty = p.y; dv.x = ct.ox; dv.y = ct.oy; dv._kcStandPose = "guard"; }
      else { dv._kcStandPose = "slam_down"; if(!ct.slammed){ ct.slammed = true; fireKcTear(0.36); state.shake = 30; if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} } dv.x = Math.max(54, Math.min(w-54, ct.tx)); dv.y = Math.max(72, Math.min(pBot-22, ct.ty)); for(let b=0;b<4;b++){ _kc.beams.push({ x:dv.x, y:dv.y, ang:b*1.5708+0.7854, t:0, maxT:0.55 }); } if(Math.hypot(p.x - dv.x, p.y - dv.y) <= 96 && typeof hurtPlayer === "function"){ hurtPlayer(ct.dmg); p._kcBleedT = 4.5; } } }
      if(ct.t >= ct.maxT) dv._kcCourt = null;
    }
    dv._kcPrevHp = dv.hp;
  };
  window.drawRealKingCrimson = function drawRealKingCrimson(ctx, ox, oy, t, pose, standExtend, pulse){
  const m = (a, b) => a * b;
  ctx.save(); ctx.translate(ox, oy);
  const isBarr = pose === "barrage", ext = standExtend || 0;
  const _m1 = (typeof getM1PunchOffsets === "function") ? getM1PunchOffsets(ext, isBarr, pulse || 0, 6, 30, 46) : { l:6, r:6 };
  const b = Math.sin(m(t, 4.2));
  const lOut = _m1.l > 12, rOut = _m1.r > 12;
  let lEx = 3 + m(_m1.l, 0.45), lEy = lOut ? -13.5 : -18.5, lHx = 8 + _m1.l + (isBarr || lOut ? 0 : b), lHy = lOut ? -5.5 : -12.5;
  let rEx = 3 + m(_m1.r, 0.45), rEy = rOut ? 13.5 : 18.5,  rHx = 8 + _m1.r - (isBarr || rOut ? 0 : b), rHy = rOut ? 5.5 : 12.5, tw = 0;
  if(pose === "chop_raise"){ rEx = -11; rEy = 23; rHx = -16; rHy = 26; tw = -0.38; }
  else if(pose === "chop_down"){ rEx = 16; rEy = 9; rHx = 35; rHy = -8; tw = 0.45; }
  else if(pose === "donut_coil"){ lEx = 10; lEy = -14; lHx = 18; lHy = -6; rEx = -14; rEy = 24; rHx = -20; rHy = 26; tw = -0.52; } else if(pose === "donut_rip"){ lEx = 6; lEy = -18; lHx = 12; lHy = -12; rEx = 22; rEy = 26; rHx = 36; rHy = 34; tw = -0.38; } else if(pose === "chop_cleave"){ const sw = Math.sin(m(t, 36)); lEx = 4; lEy = -19; lHx = 10; lHy = -14; rEx = 18; rEy = 10 + m(sw, 8); rHx = 44; rHy = -12 + m(sw, 16); tw = 0.48 - m(sw, 0.35); }
  else if(pose === "donut_thrust"){ lEx = 6; lEy = -18; lHx = 12; lHy = -12; rEx = 20; rEy = 6; rHx = 48; rHy = 0; tw = 0.44; }
  drawP5Limb(ctx, -1, -21.5, lEx, lEy, lHx, lHy, "#dc2626", "#e2e8f0", "#f8fafc", 9.2, 8.2);
  drawP5Limb(ctx, -1, 21.5,  rEx, rEy, rHx, rHy, "#dc2626", "#e2e8f0", "#f8fafc", 9.6, 8.6);
  if(isBarr){
    ctx.globalAlpha = 0.42;
    for(let g = -1; g <= 1; g += 2){
      const r2 = 16 + m(Math.sin(m(t, 56) + g), 10);
      drawP5Limb(ctx, 2, m(g, 16), 12, m(g, 14), 22 + r2, m(g, 6), "#dc2626", "#e2e8f0", "#f8fafc", 8.0, 7.2);
    }
    ctx.globalAlpha = 0.98;
  }
  ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(lHx + 1.5, lHy, 2.2, 0, 6.283); ctx.arc(rHx + 1.5, rHy, 2.4, 0, 6.283); ctx.fill();
  ctx.save(); ctx.rotate(tw);
  ctx.fillStyle = "#090d16";
  new Array(-10, 0, 10).forEach(sy => { ctx.beginPath(); ctx.moveTo(-11, sy - 3); ctx.lineTo(-17, sy); ctx.lineTo(-11, sy + 3); ctx.closePath(); ctx.fill(); });
  ctx.fillStyle = "#dc2626"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-12, -20, 24, 40, 8); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-9, -14); ctx.lineTo(9, 14); ctx.moveTo(-9, 14); ctx.lineTo(9, -14); ctx.stroke();
  ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(-1, -19.5, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-1, 19.5, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(6.5, 0, 9.2, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(4, 0, 8.8, 0.8, 5.48); ctx.fill();
  ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(11.8, -3.5, 2.0, 0, 6.283); ctx.arc(11.8, 3.5, 2.0, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(9.2, 0, 3.3, 0, 6.283); ctx.fill();
  ctx.restore();
};
window.drawDiavoloBossModel = function(ctx, en, isPortrait){
    const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
    const t = nowMs * 0.001, p = (typeof state !== "undefined" && state) ? state.player : null;
    const live = (!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y));
    if(live){
      const w = ctx.canvas.width, h = ctx.canvas.height; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      const inVoid = (en._kcStalk && en._kcStalk.t < en._kcStalk.voidT) || (en._kcCourt && en._kcCourt.t < en._kcCourt.slamT);
      if(inVoid){
        ctx.fillStyle = "rgba(4,1,12,0.86)"; ctx.fillRect(0, 0, w, h);
        const nb = ctx.createRadialGradient(w * 0.5, h * 0.45, 30, w * 0.5, h * 0.45, w * 0.55);
        nb.addColorStop(0, "rgba(217,70,239,0.28)"); nb.addColorStop(0.55, "rgba(126,34,206,0.16)"); nb.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = nb; ctx.fillRect(0, 0, w, h);
        for(let s = 0; s < 38; s++){ ctx.fillStyle = s % 3 === 0 ? "#f5d0fe" : "#ffffff"; ctx.fillRect((s * 197) % w, (s * 131) % h, 2.2, 2.2); }
      }
      if(en._kcStalk && en._kcStalk.t < en._kcStalk.voidT){
        _kc.rocks.forEach(rk => { ctx.save(); ctx.translate(rk.x, rk.y); ctx.rotate(rk.rot); ctx.fillStyle = "#78716c"; ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 1.5; ctx.fillRect(-rk.sz, -rk.sz, rk.sz * 2, rk.sz * 1.4); ctx.strokeRect(-rk.sz, -rk.sz, rk.sz * 2, rk.sz * 1.4); ctx.restore(); });
        for(let f = 1; f <= 3; f++){ const fx = en._kcStalk.px + f * 26, fy = en._kcStalk.py - f * 8; ctx.fillStyle = "rgba(236,72,153,0.26)"; ctx.beginPath(); ctx.arc(fx, fy, 18, 0, 6.283); ctx.fill(); }
      }
      _kc.drops.forEach(d => { ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(d.rot); ctx.globalAlpha = Math.min(1, d.life / 0.45); ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.ellipse(0, 0, d.rx, d.ry, 0, 0, 6.283); ctx.fill(); ctx.fillStyle = "#fca5a5"; ctx.beginPath(); ctx.ellipse(-3, -2, d.rx * 0.3, d.ry * 0.22, 0, 0, 6.283); ctx.fill(); ctx.restore(); });
      _kc.puddles.forEach(pd => { ctx.fillStyle = "rgba(153,27,27," + Math.min(0.76, pd.life / pd.maxL) + ")"; ctx.beginPath(); ctx.ellipse(pd.x, pd.y, pd.r, pd.r * 0.58, 0, 0, 6.283); ctx.fill(); });
      _kc.spray.forEach(sp => { ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.r, 0, 6.283); ctx.fill(); });
      _kc.ghosts.forEach(gh => { const ga = (gh.life / gh.maxL) * 0.65; ctx.save(); ctx.translate(gh.x, gh.y); ctx.rotate(gh.ang); ctx.globalAlpha = ga; ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.roundRect(-13, -21, 26, 42, 8); ctx.fill(); ctx.beginPath(); ctx.arc(6, 0, 9.5, 0, 6.283); ctx.fill(); ctx.restore(); });
      if(en._kcDonut && en._kcDonut.t < en._kcDonut.coilT){ const dn = en._kcDonut; ctx.save(); ctx.translate(dn.ox, dn.oy); ctx.rotate(dn.ang); ctx.fillStyle = "rgba(244,63,94,0.24)"; ctx.fillRect(0, -24, 280, 48); ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2.4; ctx.strokeRect(0, -24, 280, 48); ctx.restore(); }
      _kc.chops.forEach(ch => { const k = ch.t / ch.maxT, inv = 1 - k; ctx.save(); ctx.translate(ch.x, ch.y); ctx.rotate(ch.ang); ctx.strokeStyle = "rgba(220,38,38," + inv + ")"; ctx.lineWidth = 16 * inv; ctx.beginPath(); ctx.arc(-6, 0, 34 + k * 46, -1.05, 1.05); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255," + inv + ")"; ctx.lineWidth = 5 * inv; ctx.stroke(); ctx.restore(); });
      _kc.slabs.forEach(sb => { ctx.save(); ctx.translate(sb.x, sb.y); ctx.rotate(sb.ang + t * 9); ctx.fillStyle = "#a8a29e"; ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2; ctx.fillRect(-13, -9, 26, 18); ctx.strokeRect(-13, -9, 26, 18); ctx.restore(); });
      _kc.beams.forEach(bm => { const inv = Math.max(0, 1 - (bm.t / bm.maxT)); ctx.save(); ctx.translate(bm.x, bm.y); ctx.rotate(bm.ang); ctx.globalAlpha = inv; ctx.fillStyle = "#f43f5e"; ctx.fillRect(0, -16, 350, 32); ctx.fillStyle = "#ffffff"; ctx.fillRect(0, -5, 350, 10); ctx.restore(); });
      _kc.mirages.forEach(mg => { ctx.save(); ctx.translate(mg.x, mg.y); ctx.rotate(mg.ang); ctx.globalAlpha = 0.82; drawRealKingCrimson(ctx, 0, 0, t, mg.t < 0.42 ? "chop_raise" : "chop_down"); ctx.restore(); });
      if((en._epCharges || 0) > 0){
        const ag = ctx.createRadialGradient(en.x, en.y, 6, en.x, en.y, 46);
        ag.addColorStop(0, "rgba(244,114,182,0.52)"); ag.addColorStop(0.6, "rgba(217,70,239,0.28)"); ag.addColorStop(1, "rgba(217,70,239,0)");
        ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(en.x, en.y, 46, 0, 6.283); ctx.fill();
        for(let c = 0; c < en._epCharges; c++){ const ca = t * 4.5 + c * 2.094; ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(en.x + Math.cos(ca) * 34, en.y + Math.sin(ca) * 34, 4.5, 0, 6.283); ctx.fill(); ctx.stroke(); }
      }
      ctx.restore();
    }
    ctx.save();
    const br = Math.sin(t * 3.8), pose = (live && en._kcStandPose) ? en._kcStandPose : "idle";
    if(pose === "idle" || isPortrait) drawRealKingCrimson(ctx, -16, -17 + br * 2.2, t, "idle");
    if(typeof window.drawFullDiavoloBody === "function") window.drawFullDiavoloBody(ctx, t, false, (en && (en.attackTimer || 0) > 0) ? 0.75 : 0, !!(en && en._kcBarr));
    if(pose !== "idle" && !isPortrait) drawRealKingCrimson(ctx, 22, 0, t, pose);
    ctx.restore();
    if(live && (_kc.blotches.length > 0 || _kc.tearT > 0 || _kc.epFlashT > 0 || en._kcImpaling)){
      const w = ctx.canvas.width, h = ctx.canvas.height; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if(en._kcImpaling && p){ const a = en.angle || 0, ex = p.x + Math.cos(a) * 16, ey = p.y + Math.sin(a) * 16; ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(ex, ey, 9, 0, 6.283); ctx.fill(); ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(ex, ey, 5.5, 0, 6.283); ctx.fill(); }
      _kc.blotches.forEach(b => { ctx.fillStyle = "rgba(185,28,28,0.74)"; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.fill(); });
      if(_kc.epFlashT > 0){ ctx.fillStyle = "rgba(236,72,153,0.26)"; ctx.fillRect(0, 0, w, h); }
      if(_kc.tearT > 0){ ctx.fillStyle = "rgba(3,0,8,0.84)"; ctx.fillRect(0, 0, w, h); new Array({y:0.14,x:0,l:0.98,th:24},{y:0.48,x:0,l:0.56,th:84},{y:0.86,x:0.38,l:0.62,th:18}).forEach(st => { const sy = st.y * h, sx = st.x * w, sw = st.l * w, r = st.th * 0.5; ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.roundRect(sx, sy - r, sw, st.th, r); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.fillRect(sx + 8, sy - 3, sw * 0.85, 6); }); }
      ctx.restore();
    }
  };

// === KING CRIMSON MOVE 4 OVERHAUL: ROMAN PILLAR UPROOT, TIME-SKIP CRUSH & AMBUSH CHOP ===
  const _kcDebris = new Array(), _kcRings = new Array();
  const _kcPlExec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, m, ang, dist){
    if(en && en.weapon === "king_crimson" && m && m.id === "p5b_kc_rubble"){
      if(isKcBusy(en)){ en.attackCd = 1.1; en.windup = 0; return; }
      const p = (typeof state !== "undefined" && state) ? state.player : null;
      const a = p ? Math.atan2(p.y - en.y, p.x - en.x) : 0;
      en.attackCd = en._kcPhase2 ? 2.0 : 2.35; en.windup = 0;
      en._kcPillar = { t:0, hurlT:0.95, skipT:1.24, dropT:1.88, chopT:2.82, maxT:3.35, ox:en.x, oy:en.y, ang:a, px:en.x, py:en.y, tx:(p?p.x:en.x), ty:(p?p.y:en.y), hurled:false, skipped:false, dropped:false,ambushed:false, chopped:false, dmg:Math.round((en.dmg||40)*1.12) };
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
      if(typeof addFloater === "function") addFloater(en.x, en.y - 46, "KING CRIMSON — CRUSH THEM!!", "#f43f5e");
      return;
    }
    if(_kcPlExec) _kcPlExec(en, m, ang, dist);
  };
  const _kcPlStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    if(typeof state !== "undefined" && state && state.enemies){ state.enemies.forEach(e => { if(e && e.weapon === "king_crimson" && e._kcPillar && e._kcPillar.t < e._kcPillar.dropT){ e.x = e._kcPillar.ox; e.y = e._kcPillar.oy; } }); }
    if(_kcPlStep) _kcPlStep(sDt);
    for(let i = _kcDebris.length - 1; i >= 0; i--){ const d = _kcDebris[i]; d.x += d.vx*sDt; d.y += d.vy*sDt; d.rot += 7*sDt; d.life -= sDt; if(d.life <= 0) _kcDebris.splice(i, 1); }
    for(let i = _kcRings.length - 1; i >= 0; i--){ _kcRings[i].t += sDt; if(_kcRings[i].t >= _kcRings[i].maxT) _kcRings.splice(i, 1); }
    if(typeof state === "undefined" || !state || !state.player || !state.enemies || typeof canvas === "undefined") return;
    const p = state.player, w = canvas.width, h = canvas.height, pBot = h - 224;
    const dv = state.enemies.find(e => e && e.hp > 0 && e.weapon === "king_crimson");
    if(!dv || !dv._kcPillar) return;
    const pl = dv._kcPillar; pl.t += sDt; dv.attackCd = 1.9; dv.windup = 0;
    if(pl.t < pl.hurlT){
      dv.x = pl.ox; dv.y = pl.oy; pl.ang = Math.atan2(p.y - dv.y, p.x - dv.x); dv.angle = pl.ang;
      dv._kcStandPose = "slam_raise"; pl.px = dv.x + Math.cos(pl.ang)*18; pl.py = dv.y + Math.sin(pl.ang)*18 - 26;
    } else if(pl.t < pl.dropT){
      dv.x = pl.ox; dv.y = pl.oy; dv._kcStandPose = "slam_down";
      if(!pl.skipped && pl.t < pl.skipT){ pl.px += Math.cos(pl.ang)*620*sDt; pl.py += Math.sin(pl.ang)*620*sDt; }
      else if(!pl.skipped){ pl.skipped = true; fireKcTear(0.22); pl.tx = Math.max(60, Math.min(w-60, p.x)); pl.ty = Math.max(76, Math.min(pBot-22, p.y)); }
      if(pl.skipped){ const k = (pl.t - pl.skipT) / (pl.dropT - pl.skipT); pl.px = pl.tx; pl.py = pl.ty - (1 - k) * 165; }
    } else {
      if(!pl.dropped){
        pl.dropped = true; state.shake = 26; if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
        _kcRings.push({ x:pl.tx, y:pl.ty, t:0, maxT:0.48 });
        for(let k = 0; k < 10; k++){ const ka = (k/10)*6.283; _kcDebris.push({ x:pl.tx, y:pl.ty, vx:Math.cos(ka)*340, vy:Math.sin(ka)*260, sz:8+(k%3)*4, rot:k, life:0.55 }); }
        if(Math.hypot(p.x - pl.tx, p.y - pl.ty) <= 96 && typeof hurtPlayer === "function"){ hurtPlayer(pl.dmg); p._kcKbVx = Math.cos(pl.ang)*650; p._kcKbVy = Math.sin(pl.ang)*650; p._kcKbT = 0.26; }
      }
      if(!pl.ambushed && pl.t >= pl.dropT + 0.16){
        pl.ambushed = true; fireEpFlash(0.20); const ba = Math.atan2(p.y - pl.ty, p.x - pl.tx);
        dv.x = Math.max(54, Math.min(w-54, pl.tx - Math.cos(ba)*62)); dv.y = Math.max(74, Math.min(pBot-20, pl.ty - Math.sin(ba)*62)); pl.cAng = Math.atan2(p.y - dv.y, p.x - dv.x);
      }
      dv.angle = pl.cAng != null ? pl.cAng : pl.ang;
      if(pl.t < pl.chopT){ dv._kcStandPose = "chop_raise"; }
      else {
        dv._kcStandPose = "chop_down";
        if(!pl.chopped){ pl.chopped = true; state.shake = 22; if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} } const ca = dv.angle; _kc.chops.push({ x:dv.x+Math.cos(ca)*24, y:dv.y+Math.sin(ca)*24, ang:ca, t:0, maxT:0.28 }); if(Math.hypot(p.x - dv.x, p.y - dv.y) <= 88 && typeof hurtPlayer === "function"){ hurtPlayer(Math.round(pl.dmg*0.85)); sprayKcBlood(p.x, p.y, ca, 18, 320, 0.9); } }
      }
      if(pl.t >= pl.maxT) dv._kcPillar = null;
    }
  };
  const _kcPlDraw = window.drawDiavoloBossModel;
  window.drawDiavoloBossModel = function(ctx, en, isPortrait){
    if(_kcPlDraw) _kcPlDraw(ctx, en, isPortrait);
    const live = (!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y));
    if(!live) return;
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if(en._kcPillar){
      const pl = en._kcPillar;
      // Uproot Floor Crater & Time-Skip Impact Target Zone
      ctx.fillStyle = "rgba(15,23,42,0.65)"; ctx.beginPath(); ctx.ellipse(pl.ox + Math.cos(pl.ang)*28, pl.oy + Math.sin(pl.ang)*28, 28, 17, 0, 0, 6.283); ctx.fill();
      if(pl.ambushed && !pl.chopped){ const ca = pl.cAng != null ? pl.cAng : pl.ang; ctx.save(); ctx.translate(en.x, en.y); ctx.rotate(ca); ctx.fillStyle = "rgba(244,63,94,0.24)"; ctx.fillRect(0, -24, 96, 48); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.2; ctx.strokeRect(0, -24, 96, 48); ctx.restore(); } if(pl.skipped && !pl.dropped){
        ctx.fillStyle = "rgba(244,63,94,0.26)"; ctx.beginPath(); ctx.arc(pl.tx, pl.ty, 92, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 3; ctx.stroke();
      }
      if(!pl.dropped){
        ctx.save(); ctx.translate(pl.px, pl.py); ctx.rotate(pl.t < pl.hurlT ? (pl.ang + 1.57) : (t * 14));
        ctx.fillStyle = "#e7e5e4"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-42, -13, 84, 26, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#a8a29e"; ctx.fillRect(-46, -16, 10, 32); ctx.strokeRect(-46, -16, 10, 32); ctx.fillRect(36, -16, 10, 32); ctx.strokeRect(36, -16, 10, 32);
        ctx.strokeStyle = "#78716c"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-32, -5); ctx.lineTo(32, -5); ctx.moveTo(-32, 5); ctx.lineTo(32, 5); ctx.stroke();
        ctx.restore();
      }
    }
    _kcRings.forEach(rg => { const k = rg.t / rg.maxT, inv = 1 - k; ctx.strokeStyle = "rgba(244,63,94," + inv + ")"; ctx.lineWidth = 10 * inv; ctx.beginPath(); ctx.arc(rg.x, rg.y, 24 + k * 96, 0, 6.283); ctx.stroke(); });
    _kcDebris.forEach(d => { ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(d.rot); ctx.fillStyle = "#d6d3d1"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.6; ctx.fillRect(-d.sz, -d.sz*0.7, d.sz*2, d.sz*1.4); ctx.strokeRect(-d.sz, -d.sz*0.7, d.sz*2, d.sz*1.4); ctx.restore(); });
    ctx.restore();
  };

// === DIAVOLO 50% PHASE 2 OVERHAUL: MOVEMENT-LOCKED COURT OF THE CRIMSON KING ===
  const _kcPhantoms = new Array();
  const _kcCtExec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, m, ang, dist){
    if(en && en.weapon === "king_crimson" && m && m.id === "p5b_kc_court"){
      if(!en._kcPhase2 && en.hp > en.maxHp * 0.50) return;
      if(en._kcCourtV3) return;
      const p = (typeof state !== "undefined" && state) ? state.player : null;
      const w = typeof canvas !== "undefined" ? canvas.width : 1280, h = typeof canvas !== "undefined" ? canvas.height : 720;
      en._kcPhase2 = true; en._kcPhase2Done = true; en._kcCourt = null; _kcPhantoms.length = 0;
      en._epCharges = 3; en._epAuraT = 12.0; en.attackCd = 2.2; en.windup = 0;
      fireKcTear(0.45); _kc.drops.length = 0; if(p) spawnKcDrops(p.x, p.y, 22);
      _kc.rocks.length = 0; for(let r = 0; r < 15; r++){ _kc.rocks.push({ x:70 + (r * 137) % (w - 140), y:80 + (r * 89) % (h - 240), vy:-26, sz:10 + (r % 4) * 4, rot:r }); }
      en._kcCourtV3 = { t:0, beat:0, voidT:2.65, detT:3.37, maxT:4.20, px:(p ? p.x : w * 0.5), py:(p ? p.y : 290), resumed:false, struck:false, dmg:Math.round((en.dmg || 40) * 1.32) };
      if(typeof addFloater === "function") addFloater(en.x, en.y - 50, "COURT OF THE CRIMSON KING!!", "#f43f5e");
      return;
    }
    if(_kcCtExec) _kcCtExec(en, m, ang, dist);
  };
  const _kcCtStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    if(_kcCtStep) _kcCtStep(sDt);
    if(typeof state === "undefined" || !state || !state.player || !state.enemies || typeof canvas === "undefined") return;
    const p = state.player, w = canvas.width, h = canvas.height, pBot = h - 224;
    const dv = state.enemies.find(e => e && e.hp > 0 && e.weapon === "king_crimson");
    if(!dv || !dv._kcCourtV3) return;
    const ct = dv._kcCourtV3; ct.t += sDt; dv.invuln = 0.25; dv.attackCd = 2.0; dv.windup = 0;
    if(ct.t < ct.voidT){
      // Lock Player Movement Inside Erased Time While Diavolo Warps 4 Times Planting King Crimson Phantoms!
      p.x = ct.px; p.y = ct.py; p.vx = 0; p.vy = 0; p.dashTimer = 0; p.barrageTimer = 0;
      const wantB = Math.min(4, Math.floor((ct.t - 0.25) / 0.52) + 1);
      while(ct.beat < wantB && ct.t >= 0.25){
        const ba = ct.beat * 1.5708 + 0.7854; ct.beat++; fireEpFlash(0.20); state.shake = 14;
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("hit_heavy"); }catch(e){} }
        const wx = Math.max(60, Math.min(w - 60, ct.px + Math.cos(ba) * 145)), wy = Math.max(76, Math.min(pBot - 22, ct.py + Math.sin(ba) * 110));
        dv.x = wx; dv.y = wy; dv.angle = Math.atan2(ct.py - wy, ct.px - wx); dv._kcStandPose = "chop_raise";
        _kcPhantoms.push({ x:wx, y:wy, ang:dv.angle, dashed:false });
        p.hp = Math.max(1, (p.hp || 100) - 3);
      }
      dv._kcStandPose = "chop_raise";
    } else {
      if(!ct.resumed){
        ct.resumed = true; fireKcTear(0.32);
        dv.x = Math.max(56, Math.min(w - 56, ct.px)); dv.y = Math.max(74, Math.min(pBot - 22, ct.py - 88));
        dv.angle = 1.5708;
        if(typeof addFloater === "function") addFloater(ct.px, ct.py - 52, "TIME RESUMES — PERISH!!", "#ffffff");
      }
      dv._kcStandPose = ct.t < ct.detT ? "chop_raise" : "chop_down";
      if(ct.t >= ct.detT && !ct.struck){
        ct.struck = true; state.shake = 32;
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
        _kcPhantoms.forEach(ph => {
          ph.dashed = true; ph.x = ct.px - Math.cos(ph.ang) * 28; ph.y = ct.py - Math.sin(ph.ang) * 28;
          _kc.chops.push({ x:ct.px, y:ct.py, ang:ph.ang, t:0, maxT:0.36 });
          if(state.effects) state.effects.push({ type:"stand_m1_strike", x:ph.x, y:ph.y, tx:ct.px, ty:ct.py, angle:ph.ang, dir:1, r:96, heavy:true, color:"#f43f5e", life:0.32, maxLife:0.32 });
        });
        dv.x = ct.px; dv.y = ct.py - 22;
        if(Math.hypot(p.x - ct.px, p.y - ct.py) <= 104 && typeof hurtPlayer === "function"){
          hurtPlayer(ct.dmg); p._kcBleedT = 5.0; sprayKcBlood(p.x, p.y, 1.57, 28, 390, 1.1);
          const ka = Math.atan2(p.y - ct.py, p.x - ct.px); p._kcKbVx = Math.cos(ka) * 840; p._kcKbVy = Math.sin(ka) * 840; p._kcKbT = 0.34;
        }
      }
      if(ct.t >= ct.maxT){ _kcPhantoms.length = 0; dv._kcCourtV3 = null; }
    }
  };
  const _kcCtDraw = window.drawDiavoloBossModel;
  window.drawDiavoloBossModel = function(ctx, en, isPortrait){
    const live = (!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y));
    const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    if(live && en._kcCourtV3){
      const ct = en._kcCourtV3, w = ctx.canvas.width, h = ctx.canvas.height;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if(ct.t < ct.voidT){
        ctx.fillStyle = "rgba(4,1,12,0.88)"; ctx.fillRect(0, 0, w, h);
        for(let s = 0; s < 38; s++){ ctx.fillStyle = s % 2 === 0 ? "#f5d0fe" : "#ffffff"; ctx.fillRect((s * 197) % w, (s * 131) % h, 2.2, 2.2); }
        _kc.rocks.forEach(rk => { ctx.save(); ctx.translate(rk.x, rk.y); ctx.rotate(rk.rot); ctx.fillStyle = "#78716c"; ctx.strokeStyle = "#f43f5e"; ctx.fillRect(-rk.sz, -rk.sz, rk.sz * 2, rk.sz * 1.4); ctx.strokeRect(-rk.sz, -rk.sz, rk.sz * 2, rk.sz * 1.4); ctx.restore(); });
      }
      // Rotating Crimson Fate-Lock Sigil & 4 Poised King Crimson Stand Phantoms + Converging Chop Lanes!
      if(!ct.struck){
        ctx.save(); ctx.translate(ct.px, ct.py); ctx.rotate(t * 2.4);
        ctx.strokeStyle = ct.resumed ? "#ffffff" : "#f43f5e"; ctx.lineWidth = ct.resumed ? 3.4 : 2.4;
        ctx.setLineDash(new Array(16, 10)); ctx.beginPath(); ctx.arc(0, 0, 102, 0, 6.283); ctx.stroke(); ctx.setLineDash(new Array());
        ctx.restore();
      }
      _kcPhantoms.forEach(ph => {
        if(!ct.struck){
          ctx.strokeStyle = ct.resumed ? "rgba(255,255,255,0.75)" : "rgba(244,63,94,0.48)"; ctx.lineWidth = ct.resumed ? 3.0 : 2.0;
          ctx.beginPath(); ctx.moveTo(ph.x, ph.y); ctx.lineTo(ct.px + Math.cos(ph.ang) * 95, ct.py + Math.sin(ph.ang) * 95); ctx.stroke();
        }
        ctx.save(); ctx.translate(ph.x, ph.y); ctx.rotate(ph.ang); ctx.globalAlpha = 0.88;
        drawRealKingCrimson(ctx, 0, 0, t, ph.dashed ? "chop_down" : "chop_raise");
        ctx.restore();
      });
      ctx.restore();
    }
    if(_kcCtDraw) _kcCtDraw(ctx, en, isPortrait);
  };

// === KING CRIMSON REQUIEM TRIAL, 4-WEAPON VOID FORGE & SPATIAL ENGINE ===
  const _kcr = { holdE:false, breakP:0, dropArrow:null, bannerT:0, bannerTxt:"", lastWep:-1, trenches:new Array(), echoes:new Array(), holes:new Array(), chakrams:new Array(), prisms:new Array(), cage:null, splice:null, worm:null };
  if(!window._kcrKeyBound && typeof window !== "undefined"){
    window._kcrKeyBound = true;
    window.addEventListener("keydown", e => { if(e.key === "e" || e.key === "E") _kcr.holdE = true; });
    window.addEventListener("keyup",   e => { if(e.key === "e" || e.key === "E") _kcr.holdE = false; });
  }
  window.completeRequiemQuestTrial = function(){
    const cid = (typeof state !== "undefined" && state && state.player && (state.player.charId || state.player.stand || state.player.name)) || "default";
    if(typeof state !== "undefined" && state && state.player) state.player.requiemTrialCompleted = true;
    try{ const raw = localStorage.getItem("jojo_requiem_trials_v1"); const map = raw ? JSON.parse(raw) : {}; map[cid] = true; map._any = true; localStorage.setItem("jojo_requiem_trials_v1", JSON.stringify(map)); }catch(e){}
    _kcr.bannerT = 4.2; _kcr.bannerTxt = "REQUIEM TRIAL COMPLETED (" + String(cid).toUpperCase() + ")!";
    if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
  };
  window.hasCompletedRequiemTrial = function(charId){
    try{ const raw = localStorage.getItem("jojo_requiem_trials_v1"); if(!raw) return false; const map = JSON.parse(raw); return charId ? !!map[charId] : !!map._any; }catch(e){ return false; }
  };
  const _kcrPrevMoves = window.getDiavoloMoves;
  window.getDiavoloMoves = function(en){
    if(en && en._isKCR){
      return new Array(
        { id:"p5b_kcr_weapon", label:"REQUIEM FORGE: RANDOM ERASED-TIME WEAPON!",  windup:0.38 },
        { id:"p5b_kcr_cage",   label:"EMPEROR'S CATACOMB: SOLIDIFIED SPACE CAGE!", windup:0.42 },
        { id:"p5b_kcr_worm",   label:"WORMHOLE RIFT-GRAB & EXIT CLOTHESLINE!",     windup:0.40 },
        { id:"p5b_kcr_splice", label:"TECTONIC SPACE-SPLICE: REALITY CRUSH!",      windup:0.44 }
      );
    }
    return _kcrPrevMoves ? _kcrPrevMoves(en) : new Array();
  };
  function spawnKcrPrisms(x, y, cnt, spd){
    const cols = new Array("#f472b6", "#c084fc", "#facc15", "#e11d48", "#f8fafc");
    for(let i = 0; i < cnt; i++){ const a = (i / cnt) * 6.283 + Math.random() * 0.4, v = spd * (0.5 + Math.random() * 0.7); _kcr.prisms.push({ x:x, y:y, vx:Math.cos(a) * v, vy:Math.sin(a) * v, sz:6 + Math.random() * 7, rot:a, col:cols[i % 5], life:0.65, maxL:0.65 }); }
  }
  function isKcrBusy(en){
    return !!(en && (en._kcrCut || en._kcrWep || en._kcrWorm || en._kcrSpliceAct || en._kcrClimax || isKcBusy(en)));
  }
  function stepKcrTrialAndCutscene(dv, p, w, h, pBot, sDt){
    if(_kcr.bannerT > 0) _kcr.bannerT = Math.max(0, _kcr.bannerT - sDt);
    const altar = (state.props || new Array()).find(pr => pr && pr.kind === "p5_requiem_altar");
    // 1. Safe Clear Prompt: [HOLD E] Near Altar Breaks the Arrow So Diavolo Cannot Awaken KCR!
    if(dv && !dv._isKCR && !dv._kcrCut && altar && !altar._arrowBroken && !altar._arrowTaken){
      const nearA = Math.hypot(p.x - altar.x, p.y - altar.y) <= 84;
      altar._showPrompt = nearA;
      if(nearA && _kcr.holdE){
        _kcr.breakP = Math.min(1, _kcr.breakP + sDt * 0.88);
        if(_kcr.breakP >= 1){ altar._arrowBroken = true; _kcr.breakP = 0; state.shake = 18; spawnKcrPrisms(altar.x, altar.y, 18, 260); if(typeof addFloater === "function") addFloater(altar.x, altar.y - 44, "ARROW SHATTERED — REQUIEM DENIED!", "#facc15"); }
      } else { _kcr.breakP = Math.max(0, _kcr.breakP - sDt * 1.6); }
    } else if(altar){ altar._showPrompt = false; }
    // 2. Claiming Dropped Requiem Arrow After Defeating King Crimson Requiem!
    if(_kcr.dropArrow){
      const da = _kcr.dropArrow; da.t += sDt;
      if(Math.hypot(p.x - da.x, p.y - da.y) <= 68 && (_kcr.holdE || da.t >= 6.5)){ _kcr.dropArrow = null; spawnKcrPrisms(da.x, da.y, 26, 320); window.completeRequiemQuestTrial(); }
    }
    if(!dv) return false;
    // If KCR Drops to <= 1 HP or Dies, Spawn the Claimable Requiem Arrow Reward!
    if(dv._isKCR && !dv._kcrRewarded && dv.hp <= Math.max(18, dv.maxHp * 0.015)){
      dv._kcrRewarded = true; _kcr.dropArrow = { x:dv.x, y:dv.y, t:0 };
    }
    // 3. Trigger 30% HP Desperate Cutscene If Arrow Is Still Untouched on the Altar!
    if(!dv._isKCR && !dv._kcrCut && !dv._kcrCutDone && altar && !altar._arrowBroken && !altar._arrowTaken && dv.hp <= dv.maxHp * 0.30){
      dv._kcrCutDone = true; dv._kcStalk = null; dv._kcDonut = null; dv._kcBarr = null; dv._kcPillar = null; dv._kcCourtV3 = null;
      dv._kcrCut = { t:0, snatchT:1.15, stabT:2.25, burstT:3.45, maxT:4.25, ax:altar.x, ay:altar.y, sx:dv.x, sy:dv.y, snatched:false, stabbed:false, reborn:false };
      if(typeof addFloater === "function") addFloater(dv.x, dv.y - 48, "I WILL NOT FALL... THE ARROW!!", "#facc15");
    }
    if(!dv._kcrCut) return false;
    const ct = dv._kcrCut; ct.t += sDt; dv.invuln = 0.3; dv.attackCd = 2.2; dv.windup = 0;
    p.vx = 0; p.vy = 0;
    if(ct.t < ct.snatchT){ dv.x = ct.sx; dv.y = ct.sy; }
    else if(ct.t < ct.stabT){
      if(!ct.snatched){ ct.snatched = true; fireKcTear(0.32); if(altar) altar._arrowTaken = true; }
      const k = Math.min(1, (ct.t - ct.snatchT) / 0.65); dv.x = ct.sx + (ct.ax - ct.sx) * k; dv.y = ct.sy + (ct.ay - ct.sy) * k;
    } else if(ct.t < ct.burstT){
      dv.x = ct.ax; dv.y = ct.ay; state.shake = 12;
      if(!ct.stabbed){ ct.stabbed = true; if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} } if(typeof addFloater === "function") addFloater(dv.x, dv.y - 54, "PIERCE KING CRIMSON — REQUIEM!!", "#fde047"); }
    } else {
      if(!ct.reborn){
        ct.reborn = true; dv._isKCR = true; dv.name = "Diavolo (King Crimson Requiem)"; dv._kcrRiftCharges = 2;
        fireKcTear(0.45); state.shake = 34; spawnKcrPrisms(dv.x, dv.y, 32, 380);
        const ka = Math.atan2(p.y - dv.y, p.x - dv.x); p._kcKbVx = Math.cos(ka) * 760; p._kcKbVy = Math.sin(ka) * 760; p._kcKbT = 0.32;
        if(typeof addFloater === "function") addFloater(dv.x, dv.y - 56, "KING CRIMSON REQUIEM AWAKENED!!", "#e879f9");
      }
      const targetHp = Math.round(dv.maxHp * 0.60); if(dv.hp < targetHp) dv.hp = Math.min(targetHp, dv.hp + Math.round(dv.maxHp * 0.55 * sDt));
      if(ct.t >= ct.maxT){ dv.hp = Math.max(dv.hp, targetHp); dv._kcrCut = null; }
    }
    return true;
  }
  const _kcrPrevExec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, m, ang, dist){
    if(!en || en.weapon !== "king_crimson" || !en._isKCR){ if(_kcrPrevExec) _kcrPrevExec(en, m, ang, dist); return; }
    if(!m || typeof state === "undefined" || !state.player || typeof canvas === "undefined") return;
    if(isKcrBusy(en)){ en.attackCd = 1.1; en.windup = 0; return; }
    const p = state.player, w = canvas.width, h = canvas.height, pBot = h - 224, a = Math.atan2(p.y - en.y, p.x - en.x);
    en.attackCd = 1.85; en.windup = 0;
    if(m.id === "p5b_kcr_weapon"){
      // Pick a Different Solidified Erased-Time Weapon Every Pull (0:Scythe, 1:Lance, 2:Warhammer, 3:Twin Chakrams)!
      let wk = Math.floor(Math.random() * 4); if(wk === _kcr.lastWep) wk = (wk + 1 + Math.floor(Math.random() * 3)) % 4;
      _kcr.lastWep = wk;
      const names = new Array("VOID SCYTHE: SPATIAL TRENCH!", "CHRONO GREAT-LANCE: RIFT CHARGE!", "ECLIPSE WARHAMMER: SINGULARITY!", "ASTRAL CHAKRAMS: GALAXY SAWS!");
      en._kcrWep = { kind:wk, t:0, windT:(wk === 2 ? 0.96 : 0.82), actT:(wk === 1 ? 1.28 : 1.18), maxT:1.85, ang:a, ox:en.x, oy:en.y, fired:false, dmg:Math.round((en.dmg || 40) * 1.22) };
      spawnKcrPrisms(en.x + Math.cos(a) * 24, en.y + Math.sin(a) * 24, 12, 180);
      if(typeof addFloater === "function") addFloater(en.x, en.y - 48, names[wk], "#e879f9");
    } else if(m.id === "p5b_kcr_cage"){
      const cx = Math.max(210, Math.min(w - 210, (en.x + p.x) * 0.5)), cy = Math.max(175, Math.min(pBot - 115, (en.y + p.y) * 0.5));
      _kcr.cage = { x:cx, y:cy, hw:185, hh:115, t:0, maxT:5.0, hp:70, waveCd:1.15 };
      spawnKcrPrisms(cx, cy, 20, 260); state.shake = 18;
      if(typeof addFloater === "function") addFloater(cx, cy - 125, "EMPEROR'S CATACOMB — SOLIDIFIED TIME!!", "#c084fc");
    } else if(m.id === "p5b_kcr_worm"){
      en._kcrWorm = { t:0, lungeT:0.75, grabT:1.08, exitT:1.72, maxT:2.35, ang:a, ox:en.x, oy:en.y, caught:false, smashed:false, dmg:Math.round((en.dmg || 40) * 1.28) };
    } else if(m.id === "p5b_kcr_splice"){
      en._kcrSpliceAct = { t:0, slamT:0.98, maxT:1.65, ox:en.x, oy:en.y };
      _kcr.splice = { x:p.x, y:p.y, ang:a + 1.5708, span:175, t:0, slamT:0.98, maxT:1.55, hit:false, dmg:Math.round((en.dmg || 40) * 1.25) };
      if(typeof addFloater === "function") addFloater(en.x, en.y - 48, "TECTONIC SPACE-SPLICE!!", "#f472b6");
    }
  };
  const _kcrPrevStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016)), m = (a, b) => a * b;
    if(_kcrPrevStep) _kcrPrevStep(sDt);
    for(let i = _kcr.prisms.length - 1; i >= 0; i--){ const pr = _kcr.prisms[i]; pr.x += m(pr.vx, sDt); pr.y += m(pr.vy, sDt); pr.rot += m(8, sDt); pr.life -= sDt; if(pr.life <= 0) _kcr.prisms.splice(i, 1); }
    if(typeof state === "undefined" || !state || !state.player || !state.enemies || typeof canvas === "undefined") return;
    const p = state.player, w = canvas.width, h = canvas.height, pBot = h - 224;
    const dv = state.enemies.find(e => e && e.hp > 0 && e.weapon === "king_crimson");
    if(stepKcrTrialAndCutscene(dv, p, w, h, pBot, sDt)) return;
    for(let i = _kcr.trenches.length - 1; i >= 0; i--){ const tr = _kcr.trenches[i]; tr.life -= sDt; const dx = p.x - tr.x, dy = p.y - tr.y; const fw = m(dx, Math.cos(tr.ang)) + m(dy, Math.sin(tr.ang)), lt = Math.abs(m(-dx, Math.sin(tr.ang)) + m(dy, Math.cos(tr.ang))); if(fw > -20 && fw < tr.len && lt < 24){ p._kcBleedT = Math.max(p._kcBleedT || 0, 2.0); p.x -= m(Math.sin(tr.ang), m(95, sDt)); } if(tr.life <= 0) _kcr.trenches.splice(i, 1); }
    for(let i = _kcr.echoes.length - 1; i >= 0; i--){ const ec = _kcr.echoes[i]; ec.t += sDt; if(!ec.det && ec.t >= 0.52){ ec.det = true; spawnKcrPrisms(ec.x, ec.y, 10, 220); if(Math.hypot(p.x - ec.x, p.y - ec.y) <= 58 && typeof hurtPlayer === "function") hurtPlayer(ec.dmg, true); } if(ec.t >= 0.85) _kcr.echoes.splice(i, 1); }
    for(let i = _kcr.holes.length - 1; i >= 0; i--){ const hl = _kcr.holes[i]; hl.t += sDt; const ha = Math.atan2(hl.y - p.y, hl.x - p.x), hd = Math.hypot(hl.x - p.x, hl.y - p.y); if(hd < 195){ p.x += m(Math.cos(ha), m(150, sDt)); p.y += m(Math.sin(ha), m(150, sDt)); if(hd < 40 && !hl.hit && typeof hurtPlayer === "function"){ hl.hit = true; hurtPlayer(hl.dmg, true); } } if(hl.t >= 2.25) _kcr.holes.splice(i, 1); }
    for(let i = _kcr.chakrams.length - 1; i >= 0; i--){ const ck = _kcr.chakrams[i]; ck.t += sDt; const ph = m(ck.t, 4.2), f1 = m(Math.sin(m(ph, 0.5)), 265), f2 = m(Math.sin(ph), m(68, ck.sd)); ck.x = ck.ox + m(Math.cos(ck.ang), f1) - m(Math.sin(ck.ang), f2); ck.y = ck.oy + m(Math.sin(ck.ang), f1) + m(Math.cos(ck.ang), f2); if(Math.hypot(p.x - ck.x, p.y - ck.y) <= 32 && typeof hurtPlayer === "function") hurtPlayer(ck.dmg, true); if(ck.t >= 1.50) _kcr.chakrams.splice(i, 1); }
    if(_kcr.cage){ const cg = _kcr.cage; cg.t += sDt; p.x = Math.max(cg.x - cg.hw + 18, Math.min(cg.x + cg.hw - 18, p.x)); p.y = Math.max(cg.y - cg.hh + 18, Math.min(cg.y + cg.hh - 18, p.y)); if(dv){ dv.x = Math.max(cg.x - cg.hw + 22, Math.min(cg.x + cg.hw - 22, dv.x)); dv.y = Math.max(cg.y - cg.hh + 22, Math.min(cg.y + cg.hh - 22, dv.y)); } if((p.dashTimer || 0) > 0 && (Math.abs(p.x - cg.x) > cg.hw - 32 || Math.abs(p.y - cg.y) > cg.hh - 32)) cg.hp -= m(130, sDt); if(cg.t >= cg.maxT || cg.hp <= 0){ spawnKcrPrisms(cg.x, cg.y, 22, 300); _kcr.cage = null; } }
    if(_kcr.splice){ const sp = _kcr.splice; sp.t += sDt; sp.span = sp.t < sp.slamT ? m(175, 1 - m(sp.t / sp.slamT, 0.25)) : Math.max(0, m(130, 1 - m(sp.t - sp.slamT, 8))); if(!sp.hit && sp.t >= sp.slamT){ sp.hit = true; fireKcTear(0.28); state.shake = 28; spawnKcrPrisms(sp.x, sp.y, 24, 340); const dx = p.x - sp.x, dy = p.y - sp.y, lat = Math.abs(m(dx, Math.cos(sp.ang)) + m(dy, Math.sin(sp.ang))); if(lat <= 54 && Math.hypot(dx, dy) <= 185 && typeof hurtPlayer === "function"){ hurtPlayer(sp.dmg); p._kcBleedT = 4.0; } } if(sp.t >= sp.maxT) _kcr.splice = null; }
    if(!dv || !dv._isKCR) return;
    dv._kcrRiftCd = (dv._kcrRiftCd || 5.0) - sDt; if(dv._kcrRiftCd <= 0){ dv._kcrRiftCd = 5.0; dv._kcrRiftCharges = Math.min(2, (dv._kcrRiftCharges || 0) + 1); }
    if((dv._kcrRiftCharges || 0) > 0 && !isKcrBusy(dv) && dv._kcrLastHp != null && dv.hp < dv._kcrLastHp && (dv._kcrLastHp - dv.hp) < 550){
      dv.hp = dv._kcrLastHp; dv._kcrRiftCharges--; spawnKcrPrisms(dv.x, dv.y, 16, 260); fireKcTear(0.22);
      const ba = Math.atan2(p.y - dv.y, p.x - dv.x) + 2.2; dv.x = Math.max(56, Math.min(w - 56, p.x + m(Math.cos(ba), 76))); dv.y = Math.max(74, Math.min(pBot - 22, p.y + m(Math.sin(ba), 76)));
    }
    if(!dv._kcrClimaxDone && dv.hp <= m(dv.maxHp, 0.15) && !isKcrBusy(dv)){ dv._kcrClimaxDone = true; dv._kcrClimax = { t:0, step:0 }; if(typeof addFloater === "function") addFloater(dv.x, dv.y - 52, "UNSTABLE REQUIEM APOCALYPSE!!", "#fde047"); }
    if(dv._kcrClimax){
      const cl = dv._kcrClimax; cl.t += sDt; dv.attackCd = 2.0; const want = Math.min(3, Math.floor(cl.t / 0.68) + 1);
      while(cl.step < want && cl.t < 2.1){ const ca = Math.atan2(p.y - dv.y, p.x - dv.x); cl.step++; fireKcTear(0.20); _kcr.trenches.push({ x:dv.x, y:dv.y, ang:ca, len:275, life:3.6, maxL:3.6 }); dv.x = Math.max(58, Math.min(w - 58, dv.x + m(Math.cos(ca), 140))); dv.y = Math.max(76, Math.min(pBot - 22, dv.y + m(Math.sin(ca), 110))); if(Math.hypot(p.x - dv.x, p.y - dv.y) <= 82 && typeof hurtPlayer === "function") hurtPlayer(Math.round(m(dv.dmg || 40, 0.72))); }
      if(cl.t >= 2.1 && cl.t < 3.6) dv.stun = 0.2; else if(cl.t >= 3.6) dv._kcrClimax = null;
    } else if(dv._kcrWep){
      const wp = dv._kcrWep; wp.t += sDt; dv.attackCd = 1.8;
      if(wp.t < wp.windT){ wp.ang = Math.atan2(p.y - dv.y, p.x - dv.x); dv.angle = wp.ang; dv.x = wp.ox; dv.y = wp.oy; }
      else if(!wp.fired){
        wp.fired = true; state.shake = 24; if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
        if(wp.kind === 0){ _kcr.trenches.push({ x:dv.x, y:dv.y, ang:wp.ang, len:280, life:4.0, maxL:4.0 }); if(Math.hypot(p.x - (dv.x + m(Math.cos(wp.ang), 90)), p.y - (dv.y + m(Math.sin(wp.ang), 90))) <= 104 && typeof hurtPlayer === "function"){ hurtPlayer(wp.dmg); p._kcBleedT = 4.5; } }
        else if(wp.kind === 1){ for(let s = 1; s <= 3; s++){ const d = m(s, 82); _kcr.echoes.push({ x:dv.x + m(Math.cos(wp.ang), d), y:dv.y + m(Math.sin(wp.ang), d), t:0, det:false, dmg:Math.round(m(wp.dmg, 0.65)) }); } dv.x = Math.max(56, Math.min(w - 56, dv.x + m(Math.cos(wp.ang), 250))); dv.y = Math.max(74, Math.min(pBot - 22, dv.y + m(Math.sin(wp.ang), 200))); if(Math.hypot(p.x - dv.x, p.y - dv.y) <= 84 && typeof hurtPlayer === "function") hurtPlayer(wp.dmg); }
        else if(wp.kind === 2){ const hx = Math.max(60, Math.min(w - 60, p.x)), hy = Math.max(78, Math.min(pBot - 24, p.y)); dv.x = hx - 36; dv.y = hy; _kcr.holes.push({ x:hx, y:hy, t:0, hit:false, dmg:wp.dmg }); spawnKcrPrisms(hx, hy, 22, 320); }
        else { new Array(-1, 1).forEach(sd => _kcr.chakrams.push({ ox:dv.x, oy:dv.y, x:dv.x, y:dv.y, ang:wp.ang, sd:sd, t:0, dmg:Math.round(m(wp.dmg, 0.58)) })); }
      }
      if(wp.t >= wp.maxT) dv._kcrWep = null;
    } else if(dv._kcrWorm){
      const wm = dv._kcrWorm; wm.t += sDt; dv.attackCd = 1.9;
      if(wm.t < wm.lungeT){ wm.ang = Math.atan2(p.y - dv.y, p.x - dv.x); dv.angle = wm.ang; dv.x = wm.ox; dv.y = wm.oy; _kcr.worm = { x1:dv.x + m(Math.cos(wm.ang), 72), y1:dv.y + m(Math.sin(wm.ang), 72), x2:dv.x + m(Math.cos(wm.ang), 185), y2:dv.y + m(Math.sin(wm.ang), 185) }; }
      else if(!wm.caught && wm.t < wm.grabT){ dv.x += m(Math.cos(wm.ang), m(780, sDt)); dv.y += m(Math.sin(wm.ang), m(780, sDt)); if((p.dashTimer || 0) <= 0 && Math.hypot(p.x - dv.x, p.y - dv.y) <= 68){ wm.caught = true; wm.t = wm.grabT; fireKcTear(0.24); } }
      else if(wm.caught){ if(wm.t < wm.exitT){ p.x = _kcr.worm.x2; p.y = _kcr.worm.y2; p.vx = 0; p.vy = 0; dv.x = _kcr.worm.x2 - m(Math.cos(wm.ang), 48); dv.y = _kcr.worm.y2 - m(Math.sin(wm.ang), 48); } else if(!wm.smashed){ wm.smashed = true; state.shake = 28; spawnKcrPrisms(p.x, p.y, 22, 350); sprayKcBlood(p.x, p.y, wm.ang, 24, 360, 1.0); if(typeof hurtPlayer === "function") hurtPlayer(wm.dmg); p._kcBleedT = 4.5; p._kcKbVx = m(Math.cos(wm.ang), 820); p._kcKbVy = m(Math.sin(wm.ang), 820); p._kcKbT = 0.32; } }
      if(wm.t >= wm.maxT){ _kcr.worm = null; dv._kcrWorm = null; }
    } else if(dv._kcrSpliceAct){ dv._kcrSpliceAct.t += sDt; dv.x = dv._kcrSpliceAct.ox; dv.y = dv._kcrSpliceAct.oy; if(dv._kcrSpliceAct.t >= dv._kcrSpliceAct.maxT) dv._kcrSpliceAct = null; }
    dv._kcrLastHp = dv.hp;
  };
  function drawKcrVoidWeapon(ctx, kind, t){
    ctx.save(); ctx.fillStyle = "#05010d"; ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 2.2;
    if(kind === 0){ ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-12, 16); ctx.lineTo(36, -6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(28, -4); ctx.quadraticCurveTo(54, 18, 18, 44); ctx.quadraticCurveTo(36, 16, 22, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if(kind === 1){ ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(10, -11); ctx.lineTo(64, 0); ctx.lineTo(10, 11); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if(kind === 2){ ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(28, 0); ctx.stroke(); ctx.beginPath(); ctx.roundRect(22, -20, 24, 40, 4); ctx.fill(); ctx.stroke(); }
    else { ctx.rotate(t * 14); ctx.beginPath(); ctx.arc(12, 0, 18, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(12, 0, 6, 0, 6.283); ctx.fill(); }
    ctx.fillStyle = "#fde047"; ctx.fillRect(16, -2, 2.5, 2.5); ctx.fillStyle = "#ffffff"; ctx.fillRect(26, 3, 2, 2);
    ctx.restore();
  }
  window.drawKcrStand = function drawKcrStand(ctx, ox, oy, t, wepObj){
  ctx.save(); ctx.translate(ox, oy); const fl = Math.sin(t * 4.2);
  const kPose = (wepObj && wepObj.pose) ? wepObj.pose : "idle";
  const swing = (wepObj && wepObj.t != null) ? (wepObj.t < wepObj.windT ? -10 : 16) : 0;
  let lEx = 10, lEy = -20, lHx = 22, lHy = -12, rEx = 10 + swing * 0.4, rEy = 20, rHx = 24 + swing, rHy = 10 - swing * 0.4, tw = 0;
  if(kPose === "punch"){
    const stp = (wepObj && wepObj.step) || 1;
    if(stp === 2){ lEx = 24; lEy = -10; lHx = 52; lHy = -3; rEx = 2; rEy = 22; rHx = 12; rHy = 16; tw = -0.36; }
    else if(stp === 3){ lEx = 2; lEy = -22; lHx = 12; lHy = -16; rEx = 26; rEy = 8; rHx = 56; rHy = -2; tw = 0.42; }
    else { lEx = 2; lEy = -22; lHx = 12; lHy = -16; rEx = 24; rEy = 10; rHx = 52; rHy = 3; tw = 0.36; }
  } else if(kPose === "barrage"){
    const b1 = Math.sin(t * 48), b2 = Math.cos(t * 48);
    lEx = 18 + b1 * 10; lEy = -14 + b2 * 3; lHx = 34 + b1 * 22; lHy = -9 + b2 * 5;
    rEx = 18 - b1 * 10; rEy = 14 - b2 * 3; rHx = 34 - b1 * 22; rHy = 9 - b2 * 5;
    tw = b1 * 0.16;
  } else if(kPose === "donut_coil"){ lEx = 10; lEy = -14; lHx = 18; lHy = -6; rEx = -14; rEy = 24; rHx = -22; rHy = 22; tw = -0.52; }
  else if(kPose === "donut_thrust"){ lEx = 6; lEy = -18; lHx = 12; lHy = -12; rEx = 18; rEy = 10; rHx = 34; rHy = 2; tw = 0.44; }
  else if(kPose === "donut_rip"){ lEx = 6; lEy = -18; lHx = 12; lHy = -12; rEx = 22; rEy = 26; rHx = 35; rHy = 34; tw = -0.38; }
  else if(kPose === "chop_raise"){ lEx = 8; lEy = -18; lHx = 14; lHy = -12; rEx = -14; rEy = 28; rHx = -18; rHy = 34; tw = -0.55; }
  else if(kPose === "chop_down"){ lEx = 4; lEy = -19; lHx = 10; lHy = -14; rEx = 18; rEy = 8; rHx = 46; rHy = -6; tw = 0.48; }
  else if(kPose === "slam_raise"){ lEx = -8; lEy = -22; lHx = -12; lHy = -26; rEx = -8; rEy = 22; rHx = -12; rHy = 26; }
  else if(kPose === "slam_down"){ lEx = 16; lEy = -12; lHx = 38; lHy = -8; rEx = 16; rEy = 12; rHx = 38; rHy = 8; }
    ctx.restore();
};
function syncKcrPreset(en){
  if(!en) return;
  const tag = String(en.id || en.bossId || en.presetId || en.name || "");
  if(en._isKCR || en.isKCR || /kcr|requiem/i.test(tag)){
    en._isKCR = true;
    if(!en.weapon || en.weapon === "kcr") en.weapon = "king_crimson";
  }
}
let drawFullDiavoloBody;
window.drawFullDiavoloBody = drawFullDiavoloBody = function(ctx, t, isKcr, standExtend, barraging){
  const m = (a, b) => a * b, br = Math.sin(m(t, 3.8));
  const kMap = (typeof keys !== "undefined" && keys) ? keys : {};
  const isPlayer = (typeof selectedChar !== "undefined" && selectedChar && selectedChar.id === "diavolo");
  const moving = isPlayer ? !!(kMap.KeyW || kMap.KeyA || kMap.KeyS || kMap.KeyD || kMap.ArrowUp || kMap.ArrowDown || kMap.ArrowLeft || kMap.ArrowRight) : true;
  const sw = moving ? m(Math.sin(m(t, 9.5)), 5.0) : m(br, 1.0);
  const punch = ((standExtend || 0) > 0.08 && !barraging) ? m(Math.pow(standExtend || 0, 0.5), 10) : 0;
  const gripWep = (kind, hx, hy, ang, gx, gy, sc) => {
    if(typeof window.drawKcrVoidWeapon !== "function") return;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang); ctx.scale(sc, sc);
    ctx.translate(-gx, -gy); window.drawKcrVoidWeapon(ctx, kind, t); ctx.restore();
  };
  ctx.save(); ctx.scale(1.15, 1.15);
  if(isKcr){
    const rg = ctx.createRadialGradient(0, 0, 6, 0, 0, 46);
    rg.addColorStop(0, "rgba(250,204,21,0.36)"); rg.addColorStop(0.6, "rgba(192,132,252,0.16)"); rg.addColorStop(1, "rgba(168,85,247,0)");
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, 46, 0, 6.283); ctx.fill();
  }
  if(!isPlayer) drawP5Legs(ctx, moving ? m(t, 3.2) : 0, 1.08, "#6d28d9", moving ? m(Math.sin(m(t, 9.5)), 0.85) : 0);
  const wSt = (isKcr && isPlayer && typeof window._dvGetKcrWeaponState === "function") ? window._dvGetKcrWeaponState() : null;
  let wRot = 0, pr = wSt ? (wSt.p || 0) : 0, sp = Math.sin(m(pr, 3.1416));
  if(wSt){
    if(wSt.wep === "lance") wRot = 0.62 + (wSt.active ? m(sp, -0.22) : 0);
    else if(wSt.wep === "chakrams") wRot = wSt.active ? (wSt.step === 2 ? m(sp, -0.52) : m(sp, 0.52)) : m(br, 0.05);
    else if(wSt.wep === "scythe") wRot = wSt.active ? (wSt.step === 3 ? m(pr, 6.2832) : (wSt.step === 2 ? (-0.85 + m(pr, 1.7)) : (0.85 - m(pr, 1.7)))) : -0.36;
    else if(wSt.wep === "hammer") wRot = wSt.active ? (wSt.step === 3 ? (pr < 0.35 ? 0.52 : -0.18) : (wSt.step === 2 ? (-0.68 + m(pr, 1.36)) : (0.68 - m(pr, 1.36)))) : 0.44;
    else if(wSt.wep === "bow") wRot = 0.48 + (wSt.active ? m(sp, 0.08) : 0);
    else if(wSt.wep === "dagger") wRot = wSt.active ? (wSt.step === 3 ? (-0.42 + m(pr, 6.2832)) : (wSt.step === 2 ? (-0.65 + m(pr, 1.30)) : (0.58 - m(pr, 1.25)))) : -0.42; else if(wSt.wep === "claws") wRot = wSt.active ? (wSt.step === 3 ? m(pr, 6.2832) : (wSt.step === 2 ? (-0.72 + m(pr, 1.44)) : (0.72 - m(pr, 1.44)))) : (-0.34 + m(br, 0.06));
  }
  ctx.save(); ctx.rotate(wRot);
  const drawDvArm = (sd, reach, swing, rotOvr) => {
    const a = rotOvr !== undefined ? rotOvr : (m(-sd, 0.24) + m(swing, 0.045)), L = 13.0 + reach;
    ctx.save(); ctx.translate(-1.0, m(sd, 19.0)); ctx.rotate(a);
    ctx.fillStyle = "#f3c6a5"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.75;
    ctx.beginPath(); ctx.roundRect(2, -3.3, 10.4 + reach, 6.6, 3.0); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#18181b"; ctx.lineWidth = 1.15;
    ctx.beginPath(); ctx.arc(5.8 + reach * 0.4, 0, 2.5, -1.5, 1.5);
    ctx.moveTo(4.0, -2.1); ctx.lineTo(8.2 + reach * 0.6, -1.8);
    ctx.moveTo(4.0, 2.1); ctx.lineTo(8.2 + reach * 0.6, 1.8); ctx.stroke();
    const bx = 7.4 + reach;
    ctx.fillStyle = "#15803d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(bx, -4.4, 4.9, 8.8, 1.8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#22c55e"; ctx.fillRect(bx + 0.6, -3.7, 3.7, 1.5);
    ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.05;
    ctx.beginPath(); ctx.moveTo(bx + 1.65, -4.2); ctx.lineTo(bx + 1.65, 4.2);
    ctx.moveTo(bx + 3.25, -4.2); ctx.lineTo(bx + 3.25, 4.2); ctx.stroke();
    ctx.fillStyle = "#f3c6a5"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.75;
    ctx.beginPath(); ctx.arc(1.4, 0, 5.9, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(-2.4, -2.8); ctx.lineTo(5.0, 2.8); ctx.moveTo(-2.4, 2.8); ctx.lineTo(5.0, -2.8);
    ctx.moveTo(1.4, -5.5); ctx.lineTo(1.4, 5.5); ctx.moveTo(-4.0, 0); ctx.lineTo(6.6, 0);
    ctx.stroke();
    ctx.fillStyle = "#f3c6a5"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.65;
    ctx.beginPath(); ctx.arc(L, 0, 3.7, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.restore();
    return { x:-1.0 + m(Math.cos(a), L), y:m(sd, 19.0) + m(Math.sin(a), L) };
  };
  let lH = null, rH = null;
  if(!wSt){
    lH = drawDvArm(-1, punch > 0 ? m(punch, 0.4) : 0, sw);
    rH = drawDvArm(1, punch > 0 ? punch : 0, -sw);
  } else if(wSt.wep === "lance"){
    lH = drawDvArm(-1, 3, 0, 0.28); rH = drawDvArm(1, 4 + (wSt.active ? m(sp, 14) : 0), 0, -0.46);
  } else if(wSt.wep === "chakrams"){
    lH = drawDvArm(-1, (wSt.active && wSt.step !== 1) ? m(sp, 10) : 3, 0, 0.22);
    rH = drawDvArm(1, (wSt.active && wSt.step !== 2) ? m(sp, 10) : 3, 0, -0.22);
  } else if(wSt.wep === "scythe"){
    if(!wSt.active) gripWep(0, 2, 22, -2.42, 2, 5, 0.86);
    lH = drawDvArm(-1, wSt.active ? 5 : 2, 0, wSt.active ? 0.35 : 0.20);
    rH = drawDvArm(1, wSt.active ? 7 : 3, 0, wSt.active ? -0.22 : 0.28);
  } else if(wSt.wep === "hammer"){
    lH = drawDvArm(-1, 6, 0, wSt.active ? 0.42 : 0.82);
    rH = drawDvArm(1, wSt.active ? 7 : 3, 0, wSt.active ? -0.15 : 0.32);
  } else if(wSt.wep === "bow"){
    const dK = wSt.active ? (pr < 0.58 ? (pr / 0.58) : 0) : 0.25; lH = drawDvArm(-1, 8, 0, 0.18); rH = drawDvArm(1, 5 - m(dK, 7), 0, -1.22);
  } else if(wSt.wep === "claws"){ lH = drawDvArm(-1, (wSt.active && wSt.step !== 1) ? 5 + m(sp, 12) : 6, 0, !wSt.active ? 0.62 : (wSt.step === 3 ? 0.12 : (wSt.step === 2 ? (-0.65 + m(pr, 1.35)) : 0.55))); rH = drawDvArm(1, (wSt.active && wSt.step !== 2) ? 5 + m(sp, 12) : 4, 0, !wSt.active ? 0.24 : (wSt.step === 3 ? -0.12 : (wSt.step === 1 ? (0.65 - m(pr, 1.35)) : -0.55))); } else if(wSt.wep === "claws"){ const lcA = !wSt.active ? 0.28 : (wSt.step === 3 ? -0.18 : (wSt.step === 2 ? (-0.95 + m(pr, 1.8)) : 0.35)), rcA = !wSt.active ? 0.68 : (wSt.step === 3 ? 0.18 : (wSt.step === 1 ? (0.95 - m(pr, 1.8)) : -0.35)); gripWep(6, lH.x, lH.y, lcA, 0, 0, 0.92); gripWep(6, rH.x, rH.y, rcA, 0, 0, 0.92); } else if(wSt.wep === "dagger"){ lH = drawDvArm(-1, 4, 0, 0.48); rH = drawDvArm(1, wSt.active ? (5 + m(sp, 10)) : 5, 0, !wSt.active ? 0.22 : (wSt.step === 3 ? 0.05 : (wSt.step === 2 ? (-0.75 + m(pr, 1.45)) : (0.65 - m(pr, 1.35)))));
  }
  ctx.fillStyle = "#6d28d9"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9;
  ctx.beginPath(); ctx.roundRect(-10.2, -16.5, 16, 33, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#15803d"; ctx.fillRect(-10.4, -5, 3.2, 10);
  ctx.fillStyle = "#f3c6a5"; ctx.beginPath(); ctx.roundRect(-9.2, -17.5, 19.2, 35, 8.5); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
  Array.of(-13, -8.5, -4, 4, 8.5, 13).forEach(ry => {
    ctx.beginPath(); ctx.moveTo(-6.5, ry); ctx.lineTo(8.2, m(ry, 0.78)); ctx.stroke();
  });
  Array.of(-5.2, 5.2).forEach(cy => {
    for(let rx = -6.5; rx <= 5.5; rx += 3.8){
      ctx.beginPath(); ctx.arc(rx, cy, 1.55, 0, 6.283); ctx.stroke();
    }
  });
  ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(3.5, 0, 8.5, 1.9, 4.38); ctx.stroke();
  if(wSt && lH && rH){
    if(wSt.wep === "lance") gripWep(1, rH.x, rH.y, -wRot, -12, 0, 0.90);
    else if(wSt.wep === "chakrams" && !(wSt.active && wSt.step === 3 && pr > 0.22)){
      gripWep(3, lH.x, lH.y, m(t, 9), -13, 0, 0.68); gripWep(3, rH.x, rH.y, -m(t, 9), -13, 0, 0.68);
    } else if(wSt.wep === "scythe" && wSt.active){
      const sA = wSt.step === 3 ? 0.35 : (wSt.step === 2 ? (-1.2 + m(pr, 2.4)) : (1.2 - m(pr, 2.4)));
      gripWep(0, rH.x, rH.y, sA, 2, 5, 0.92);
    } else if(wSt.wep === "hammer"){
      const hA = !wSt.active ? 0.78 : (wSt.step === 3 ? (pr < 0.35 ? 1.35 : -0.35) : (wSt.step === 2 ? (-1.1 + m(pr, 2.2)) : (1.1 - m(pr, 2.2))));
      gripWep(2, rH.x, rH.y, hA, -6, 0, 0.90);
    } else if(wSt.wep === "bow"){ window._kcrBowPull = wSt.active ? pr : 0; gripWep(4, lH.x, lH.y, -wRot, 12, 0, 0.90); window._kcrBowPull = 0; }
    else if(wSt.wep === "claws"){ const lcA = !wSt.active ? 0.28 : (wSt.step === 3 ? -0.18 : (wSt.step === 2 ? (-0.95 + m(pr, 1.8)) : 0.35)), rcA = !wSt.active ? 0.68 : (wSt.step === 3 ? 0.18 : (wSt.step === 1 ? (0.95 - m(pr, 1.8)) : -0.35)); gripWep(6, lH.x, lH.y, lcA, 0, 0, 0.92); gripWep(6, rH.x, rH.y, rcA, 0, 0, 0.92); } else if(wSt.wep === "dagger"){
      const dA = !wSt.active ? 2.40 : (wSt.step === 3 ? 0.35 : (wSt.step === 2 ? (-1.25 + m(pr, 2.3)) : (0.95 - m(pr, 1.9))));
      gripWep(5, rH.x, rH.y, dA, -9, 0, 0.95);
    }
  }
  ctx.restore();
  const spd = moving ? 8.8 : 3.8, amp = moving ? 1.45 : 0.75;
  const hw = Math.sin(m(t, spd)), hw2 = Math.cos(m(t, spd * 0.82));
  ctx.fillStyle = "#831843"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.75;
  Array.of(-1, 0, 1).forEach(sd => {
    const wy = m(sd, 11.5) + Math.sin(m(t, spd) + sd * 1.4) * 2.8 * amp;
    ctx.beginPath(); ctx.moveTo(2, m(sd, 6.5));
    ctx.quadraticCurveTo(-15, m(sd, 13.5) + hw * 1.8, -36, wy);
    ctx.quadraticCurveTo(-18, m(sd, 5.0) - hw2 * 1.2, -2, m(sd, 2.0));
    ctx.closePath(); ctx.fill(); ctx.stroke();
  });
  ctx.fillStyle = "#f3c6a5"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(4.8, 0, 7.9, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = isKcr ? "#fde047" : "#22c55e";
  ctx.fillRect(10.1, -3.8, 2.3, 2.1); ctx.fillRect(10.1, 1.7, 2.3, 2.1);
  const strands = Array.of(
    { sy:-7.8, my:-13.2, ty:-14.5, len:33, ph:0.0, col:"#db2777", w:4.4 },
    { sy:7.8,  my:13.2,  ty:14.5,  len:33, ph:2.1, col:"#db2777", w:4.4 },
    { sy:-4.6, my:-7.4,  ty:-7.8,  len:36, ph:0.9, col:"#ec4899", w:5.0 },
    { sy:4.6,  my:7.4,   ty:7.8,   len:36, ph:3.0, col:"#ec4899", w:5.0 },
    { sy:0.0,  my:0.4,   ty:0.0,   len:38, ph:1.6, col:"#f472b6", w:5.4 }
  );
  strands.forEach(st => {
    const w1 = Math.sin(m(t, spd) + st.ph) * 2.6 * amp;
    const w2 = Math.cos(m(t, spd * 0.9) + st.ph) * 3.8 * amp;
    const mx = -st.len * 0.48, tx = -st.len, my = st.my + w1, ty = st.ty + w2;
    ctx.fillStyle = st.col; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.65;
    ctx.beginPath(); ctx.moveTo(2, st.sy - st.w * 0.5);
    ctx.quadraticCurveTo(mx, my - st.w * 0.65, tx, ty);
    ctx.quadraticCurveTo(mx, my + st.w * 0.65, 2, st.sy + st.w * 0.5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#fbcfe8"; ctx.lineWidth = 0.95;
    ctx.beginPath(); ctx.moveTo(0, st.sy);
    ctx.quadraticCurveTo(mx * 0.85, my * 0.88, tx * 0.78, ty * 0.82); ctx.stroke();
    ctx.fillStyle = "#065f46"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 0.9;
    Array.of(0.36, 0.68).forEach(fr => {
      const sx = 2 + (tx - 2) * fr, sy = st.sy + (ty - st.sy) * fr;
      ctx.beginPath(); ctx.ellipse(sx, sy, 1.8, 1.25, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    });
  });
  ctx.fillStyle = "#ec4899"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.75;
  ctx.beginPath(); ctx.arc(1.8, 0, 9.4, 0.58, 5.70);
  ctx.quadraticCurveTo(8.6, -5.2, 6.8, -1.6);
  ctx.lineTo(8.8, 0); ctx.lineTo(6.8, 1.6);
  ctx.quadraticCurveTo(8.6, 5.2, 7.6, 5.2); ctx.closePath(); ctx.fill(); ctx.stroke();
  Array.of(-1, 1).forEach(sd => {
    const fw = Math.sin(m(t, spd) + sd) * 1.3 * amp;
    ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.55;
    ctx.beginPath(); ctx.moveTo(5.5, m(sd, 5.2));
    ctx.quadraticCurveTo(11.5, m(sd, 9.2) + fw * 0.5, 13.8, m(sd, 12.6) + fw);
    ctx.quadraticCurveTo(6.2, m(sd, 11.2), 1.5, m(sd, 8.6)); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#065f46"; ctx.beginPath();
    ctx.arc(7.8, m(sd, 8.8) + fw * 0.4, 1.45, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  ctx.strokeStyle = "#fbcfe8"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(7.4, -0.4); ctx.lineTo(2.4, 2.2); ctx.lineTo(-2.4, -2.1);
  ctx.lineTo(-7.5, 1.9); ctx.lineTo(-12.5, -1.2); ctx.stroke();
  ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.35; ctx.stroke();
  Array.of({x:2.5,y:-5.8},{x:-3.2,y:-6.6},{x:2.5,y:5.8},{x:-3.2,y:6.6}).forEach(cp => {
    ctx.fillStyle = "#065f46"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.ellipse(cp.x, cp.y, 1.85, 1.25, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  ctx.restore();
};
window.drawKcrVoidWeapon = drawKcrVoidWeapon = function(ctx, kind, t){
    const m = (a, b) => a * b;
    ctx.save();
    if(kind === 4){
    const pull = (typeof window._kcrBowPull === "number") ? window._kcrBowPull : 0;
    const firing = pull > 0.01, drawK = firing ? (pull < 0.58 ? (pull / 0.58) : 0) : 0.25;
    const vib = (firing && pull >= 0.58) ? Math.sin(pull * 55) * (1 - pull) * 5 : 0;
    const sx = -6 - drawK * 17 + vib, tipX = 36 - drawK * 15;
    ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-5, -33); ctx.lineTo(sx, 0); ctx.lineTo(-5, 33); ctx.stroke();
    ctx.strokeStyle = "#090d16"; ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.moveTo(-5 - drawK * 3, -34); ctx.quadraticCurveTo(18, -18, 12, 0);
    ctx.quadraticCurveTo(18, 18, -5 - drawK * 3, 34); ctx.stroke();
    ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 3.6; ctx.stroke();
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(12, 0, 4.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(12, 0, 2.0, 0, 6.283); ctx.fill();
    if(!firing || pull < 0.58){
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(sx + 1, 0); ctx.lineTo(tipX - 6, 0); ctx.stroke();
      ctx.fillStyle = "#22d3ee"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(tipX, 0); ctx.lineTo(tipX - 10, -4.5);
      ctx.lineTo(tipX - 8, 0); ctx.lineTo(tipX - 10, 4.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore(); return;
  }
  if(kind === 6){
    ctx.fillStyle = "#1e0538"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-8, -6.5, 16, 13, 3.5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 1.4; ctx.strokeRect(-6.5, -5, 13, 10);
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.ellipse(0, 0, 3.6, 2.2, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#020008"; ctx.beginPath(); ctx.ellipse(0, 0, 1.0, 2.0, 0, 0, 6.283); ctx.fill();
    Array.of({y:-4.8, l:25, c:-3}, {y:0, l:30, c:0}, {y:4.8, l:25, c:3}).forEach(cl => {
      ctx.fillStyle = "#03000a"; ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.moveTo(7, cl.y - 2.0);
      ctx.quadraticCurveTo(18, cl.y + cl.c * 0.4, 7 + cl.l, cl.y + cl.c);
      ctx.quadraticCurveTo(17, cl.y + 2.2, 7, cl.y + 2.0); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    ctx.restore(); return;
  }
  if(kind === 5){
    ctx.fillStyle = "#881337"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-16, -2.6, 14, 5.2, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fde047";
    ctx.beginPath(); ctx.moveTo(-2, -9); ctx.lineTo(4, 0); ctx.lineTo(-2, 9); ctx.lineTo(-5, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#04010c"; ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(2, -4.8); ctx.quadraticCurveTo(18, -8, 38, 0);
    ctx.quadraticCurveTo(18, 5, 2, 4.8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e879f9"; ctx.fillRect(14, -1.2, 3, 2.4); ctx.fillRect(23, -0.8, 2.5, 2);
    ctx.restore(); return;
  }
  if(kind === 0){
      // 1. VOID-REAPER GREAT-SCYTHE: 96px Ornate Gold-Burgundy Shaft + Giant Starlit Crescent Galaxy Blade!
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.moveTo(-26, 12); ctx.quadraticCurveTo(14, 2, 54, -8); ctx.stroke();
      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.fillStyle = "#04010c"; ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(46, -12); ctx.quadraticCurveTo(78, 18, 22, 68); ctx.quadraticCurveTo(48, 22, 34, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(52, -4); ctx.quadraticCurveTo(72, 20, 25, 65); ctx.stroke();
      new Array({x:52,y:8,c:"#fde047"},{x:48,y:26,c:"#ffffff"},{x:38,y:44,c:"#f472b6"}).forEach(s => { ctx.fillStyle = s.c; ctx.fillRect(s.x, s.y, 2.6, 2.6); });
      ctx.fillStyle = "#e11d48"; ctx.beginPath(); ctx.arc(48, -8, 5, 0, 6.283); ctx.fill();
    } else if(kind === 1){
      // 2. CHRONO SPIRAL GREAT-LANCE: 104px Helical Cosmic Jousting Lance With Burgundy-Gold Bell Guard!
      ctx.fillStyle = "#881337"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(4, -15); ctx.lineTo(10, 0); ctx.lineTo(4, 15); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#05010f"; ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(8, -10); ctx.lineTo(88, 0); ctx.lineTo(8, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.8;
      ctx.beginPath(); for(let x = 12; x < 78; x += 8){ ctx.lineTo(x, m(Math.sin(m(t, 12) + x), 6)); } ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.fillRect(26, -2, 3, 2); ctx.fillRect(52, 1, 3, 2);
    } else if(kind === 2){
      // 3. ECLIPSE TESSERACT WARHAMMER: 92px Polearm + 4D Hypercube Maul Head Containing a Mini Black Hole!
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(44, 0); ctx.stroke();
      ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.fillStyle = "#04010c"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(36, -26, 32, 52, 5); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 1.8; ctx.strokeRect(42, -18, 20, 36);
      ctx.fillStyle = "#000000"; ctx.strokeStyle = "#fde047"; ctx.beginPath(); ctx.arc(52, 0, 8, 0, 6.283); ctx.fill(); ctx.stroke();
    } else {
      // 4. SERRATED ASTRAL GALAXY CHAKRAM: 44px 8-Tooth Spinning Nebula Saw-Ring!
      ctx.rotate(m(t, 16));
      ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
      for(let k = 0; k < 8; k++){ const a = m(k, 0.7854); ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(16, -4); ctx.lineTo(25, 2); ctx.lineTo(16, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
      ctx.fillStyle = "#05010f"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(0, 0, 17, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#c084fc"; ctx.beginPath(); ctx.arc(0, 0, 7, 0, 6.283); ctx.fill();
    }
    ctx.restore();
  };
  window.drawKcrStand = drawKcrStand = function(ctx, ox, oy, t, wepObj, actMode, pose, standExtend){
  const m = (a, b) => a * b, fl = Math.sin(m(t, 4.0));
  const coW = (!wepObj && typeof window._dvGetKcrCoWeapon === "function") ? window._dvGetKcrCoWeapon() : null;
  const hasCoStance = !!(coW && !coW.omni && coW.wep);
  const isIdlePose = (!hasCoStance && !actMode && !(wepObj && typeof wepObj.t === "number") && (!pose || pose === "idle"));
  const drawKnifeHand = (hx, hy, ex, ey, side, sc) => {
    const ha = Math.atan2(hy - ey, hx - ex);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(ha); ctx.scale(sc || 1.0, sc || 1.0);
    ctx.fillStyle = "#f3e8ff"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.45;
    ctx.beginPath(); ctx.moveTo(-3.5, -3.8); ctx.lineTo(5.5, -3.6); ctx.lineTo(11.8, -1.3);
    ctx.lineTo(12.6, 0); ctx.lineTo(11.8, 1.3); ctx.lineTo(5.5, 3.6); ctx.lineTo(-3.5, 3.8); ctx.closePath(); ctx.fill(); ctx.stroke();
    const ts = side || 1;
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(0.4, m(-ts, 4.0), 1.45, 0, 6.283); ctx.fill();
    ctx.restore();
  };
  const gripKcrWep = (kind, hx, hy, ang, gx, gy, sc) => {
    if(typeof window.drawKcrVoidWeapon !== "function") return;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang); ctx.scale(sc, sc);
    ctx.translate(-gx, -gy); window.drawKcrVoidWeapon(ctx, kind, t); ctx.restore();
  };
  ctx.save(); ctx.translate(ox, oy);
  if(isIdlePose){ ctx.rotate(-0.36); ctx.scale(1.04, 1.04); }
  else { ctx.scale(1.06, 1.06); }
  Array.of(-1, 1).forEach(sd => {
    const wMul = (isIdlePose && sd === -1) ? 1.06 : ((isIdlePose && sd === 1) ? 0.86 : 0.94);
    Array.of({a:1.05,l:60,w:18,c:"#f472b6"},{a:0.68,l:52,w:15,c:"#c084fc"},{a:0.34,l:42,w:11,c:"#e879f9"}).forEach(wg => {
      const wl = m(wg.l, wMul), ww = m(wg.w, wMul);
      ctx.save(); ctx.rotate(m(sd, wg.a + m(fl, 0.06)) + (isIdlePose ? -0.10 : 0));
      ctx.fillStyle = "#881337"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.moveTo(-4, 0); ctx.quadraticCurveTo(m(-wl, 0.45), m(sd, ww), -wl, m(sd, 6)); ctx.quadraticCurveTo(m(-wl, 0.4), m(sd, -4), -4, 0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = wg.c; ctx.beginPath(); ctx.ellipse(m(-wl, 0.50), m(sd, m(ww, 0.36)), m(wg.l, 0.26), m(ww, 0.25), 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(m(-wl, 0.62), m(sd, m(ww, 0.34)), 2.0, 0, 6.283); ctx.fill(); ctx.restore();
    });
  });
  let lEx = 7, lEy = -27, lHx = 21, lHy = -28 + m(fl, 1.1), rEx = -7, rEy = 22, rHx = 1, rHy = 26 - m(fl, 0.9), tw = 0.18 + m(fl, 0.03), wAng = 0, riftPull = false;
  if(hasCoStance){
    const cw = coW.wep, cp = coW.p || 0, csp = Math.sin(m(cp, 3.1416));
    if(cw === "lance"){ tw = 0.56 + (coW.active ? m(csp, -0.22) : 0); lEx = 8; lEy = -20; lHx = 16; lHy = -11; rEx = 6; rEy = 20; rHx = 16 + (coW.active ? m(csp, 18) : 0); rHy = 13; }
    else if(cw === "chakrams"){ tw = coW.active ? m(csp, 0.42) : 0; lEx = 8; lEy = -22; lHx = 18 + (coW.active ? m(csp, 10) : 0); lHy = -19; rEx = 8; rEy = 22; rHx = 18 + (coW.active ? m(csp, 10) : 0); rHy = 19; }
    else if(cw === "scythe"){ tw = coW.active ? (0.75 - m(cp, 1.5)) : -0.36; lEx = 7; lEy = -19; lHx = 15; lHy = -9; rEx = 6; rEy = 22; rHx = coW.active ? 22 : 12; rHy = coW.active ? 8 : 22; }
    else if(cw === "hammer"){ tw = coW.active ? (0.65 - m(cp, 1.3)) : 0.42; lEx = 10; lEy = -14; lHx = 16; lHy = 8; rEx = 8; rEy = 21; rHx = coW.active ? 22 : 14; rHy = coW.active ? 6 : 18; }
    else if(cw === "bow"){ tw = 0.46; lEx = 14; lEy = -12; lHx = 25; lHy = -3; rEx = -4; rEy = 18; rHx = coW.active ? 3 : 9; rHy = 1; }
    else if(cw === "dagger"){ tw = coW.active ? (0.55 - m(cp, 1.2)) : -0.40; lEx = 10; lEy = -18; lHx = 17; lHy = -10; rEx = 8; rEy = 23; rHx = 15 + (coW.active ? m(csp, 11) : 0); rHy = coW.active ? 4 : 23; }
  } else if(actMode === "splice"){ lEx = 8; lEy = -30; lHx = 18; lHy = -38; rEx = 8; rEy = 30; rHx = 18; rHy = 38; tw = 0; }
  else if(actMode === "cage"){ lEx = 11; lEy = -23; lHx = 22; lHy = -13; rEx = 14; rEy = 22; rHx = 32; rHy = 4; tw = 0.2; }
  else if(actMode === "worm"){ lEx = 11; lEy = -23; lHx = 22; lHy = -13; rEx = -10; rEy = 28; rHx = 28; rHy = -16; tw = 0.45; }
  else if(wepObj && typeof wepObj.t === "number"){
    tw = 0; const p = wepObj.t / wepObj.windT;
    if(p < 0.40){ riftPull = true; lEx = 13; lEy = -14; lHx = 25; lHy = -4; rEx = 13; rEy = 14; rHx = 25; rHy = 4; wAng = -0.3; }
    else if(p < 1.0){ const c = (p - 0.40) / 0.60; if(wepObj.kind === 0){ tw = m(-0.58, c); lEx = 4; lEy = -18; lHx = 8; lHy = 12; rEx = -12; rEy = 26; rHx = -18; rHy = 28; wAng = 1.65; } else if(wepObj.kind === 1){ tw = m(-0.35, c); lEx = 14; lEy = -12; lHx = 22; lHy = 2; rEx = -14; rEy = 24; rHx = -18; rHy = 16; } else if(wepObj.kind === 2){ tw = -0.25; lEx = -12; lEy = -24; lHx = -18; lHy = -12; rEx = -12; rEy = 24; rHx = -18; rHy = 12; wAng = 3.14; } else { lEx = 10; lEy = -16; lHx = 18; lHy = 10; rEx = 10; rEy = 16; rHx = 18; rHy = -10; } }
    else { const sw = Math.min(1, (wepObj.t - wepObj.windT) / 0.24); if(wepObj.kind === 0){ tw = -0.58 + m(sw, 1.25); rEx = -12 + m(sw, 28); rEy = 26 - m(sw, 36); rHx = -18 + m(sw, 46); rHy = 28 - m(sw, 52); lHx = rHx - 6; lHy = rHy + 8; wAng = 1.65 - m(sw, 2.85); } else if(wepObj.kind === 1){ tw = 0.35; rEx = 18; rEy = 12; rHx = 38; rHy = 2; lEx = 10; lEy = -18; lHx = 20; lHy = -8; } else if(wepObj.kind === 2){ tw = 0.30; lEx = 16; lEy = -14; lHx = 30; lHy = -4; rEx = 16; rEy = 14; rHx = 30; rHy = 4; } else { lEx = 6; lEy = -28; lHx = 14; lHy = -34; rEx = 6; rEy = 28; rHx = 14; rHy = 34; } }
  } else if(pose === "barrage"){ const p1 = m(Math.sin(m(t, 48)), 14); lEx = 10; lEy = -19; lHx = 28 - p1; lHy = -8; rEx = 10; rEy = 19; rHx = 28 + p1; rHy = 8; tw = p1 * 0.012; }
  else if(pose === "chop_down"){ lEx = 10; lEy = -20; lHx = 18; lHy = -12; rEx = 17; rEy = 12; rHx = 39; rHy = -3; tw = 0.45; }
  else if(pose === "punch"){
    const p1 = Math.min(25, m(standExtend || 0, 62)), cSt = (typeof state !== "undefined" && state && state.player && state.player.comboStep) || 1, altL = (cSt % 2 === 0);
    lEx = altL ? 15 : 6; lEy = altL ? -16 : -21; lHx = altL ? (25 + p1) : 15; lHy = altL ? -5 : -14;
    rEx = altL ? 6 : 15; rEy = altL ? 21 : 16; rHx = altL ? 15 : (25 + p1); rHy = altL ? 14 : 5; tw = altL ? -0.22 : 0.22;
  }
  if(riftPull){ ctx.fillStyle = "#04010c"; ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.ellipse(27, 0, 6, 24, 0, 0, 6.283); ctx.fill(); ctx.stroke(); }
  if(coW && coW.omni && typeof window.drawKcrVoidWeapon === "function"){
    for(let wk = 0; wk < 6; wk++){ ctx.save(); ctx.rotate(-1.35 + m(wk, 0.54)); ctx.translate(-28, m(wk - 2.5, 11)); ctx.scale(0.78, 0.78); window.drawKcrVoidWeapon(ctx, wk, t); ctx.restore(); }
  }
  if(hasCoStance && coW.wep === "scythe" && !coW.active) gripKcrWep(0, rHx, rHy, -2.38, 2, 5, 0.84);
  const useKnifeHands = (!hasCoStance && (pose === "punch" || pose === "barrage" || pose === "chop_down"));
  if(!isIdlePose){
    drawP5Limb(ctx, -1, -21, lEx, lEy, lHx, lHy, "#e9d5ff", "#a855f7", "#faf5ff", 9.2, 8.2);
    drawP5Limb(ctx, -1, 21, rEx, rEy, rHx, rHy, "#e9d5ff", "#a855f7", "#faf5ff", 9.4, 8.4);
    ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(lEx, lEy, 3.5, 0, 6.283); ctx.arc(rEx, rEy, 3.5, 0, 6.283); ctx.fill();
    if(useKnifeHands){ drawKnifeHand(lHx, lHy, lEx, lEy, 1, 1.04); drawKnifeHand(rHx, rHy, rEx, rEy, -1, 1.06); }
  } else {
    drawP5Limb(ctx, -4, 18, rEx, rEy, rHx, rHy, "#e9d5ff", "#a855f7", "#faf5ff", 8.2, 7.2);
    ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(rEx, rEy, 3.1, 0, 6.283); ctx.fill();
  }
  ctx.save(); ctx.rotate(tw);
  ctx.fillStyle = "#e9d5ff"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.roundRect(-12, -21, 24, 42, 9); ctx.fill(); ctx.stroke();
  Array.of(-1, 1).forEach(sd => { ctx.fillStyle = "#d8b4fe"; ctx.beginPath(); ctx.arc(-1, m(sd, 20.5), 8.0, 0, 6.283); ctx.fill(); ctx.stroke(); });
  ctx.fillStyle = "#a855f7"; ctx.beginPath(); ctx.roundRect(-7, -12, 14, 24, 4); ctx.fill();
  ctx.strokeStyle = "#faf5ff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-7,-10); ctx.lineTo(7,10); ctx.moveTo(-7,10); ctx.lineTo(7,-10); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "#881337"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.arc(5.5, 0, 11.2, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#e11d48"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(-2.5, 0, 3.9, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(9.8, 0, 4.7, 6.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#facc15"; ctx.fillRect(11.0, -4.3, 2.3, 2.2); ctx.fillRect(11.0, 2.1, 2.3, 2.2);
  ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(8.8, 0, 2.6, 0, 6.283); ctx.fill();
  if(isIdlePose){
    drawP5Limb(ctx, 3, -18, lEx, lEy, lHx, lHy, "#e9d5ff", "#a855f7", "#faf5ff", 9.0, 8.2);
    ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(lEx, lEy, 3.5, 0, 6.283); ctx.fill();
    drawKnifeHand(lHx, lHy, lEx, lEy, 1, 1.0);
  }
  if(hasCoStance){
    const cw = coW.wep, cp = coW.p || 0;
    if(cw === "lance") gripKcrWep(1, rHx, rHy, 0, -12, 0, 0.86);
    else if(cw === "chakrams"){ gripKcrWep(3, lHx, lHy, m(t, 9), -13, 0, 0.65); gripKcrWep(3, rHx, rHy, -m(t, 9), -13, 0, 0.65); }
    else if(cw === "scythe" && coW.active) gripKcrWep(0, rHx, rHy, 1.15 - m(cp, 2.3), 2, 5, 0.88);
else if(cw === "hammer") gripKcrWep(2, rHx, rHy, coW.active ? (1.0 - m(cp, 2.0)) : 0.72, -6, 0, 0.86);
else if(cw === "bow"){ window._kcrBowPull = coW.active ? cp : 0; gripKcrWep(4, lHx, lHy, 0, 12, 0, 0.86); window._kcrBowPull = 0; }
else if(cw === "dagger") gripKcrWep(5, rHx, rHy, coW.active ? (0.95 - m(cp, 1.9)) : 2.40, -9, 0, 0.92);
}
if(wepObj && typeof wepObj.t === "number"){
if(wepObj.kind === 3 && wepObj.t < wepObj.windT){ Array.of({x:lHx,y:lHy},{x:rHx,y:rHy}).forEach(h => { ctx.save(); ctx.translate(h.x, h.y); drawKcrVoidWeapon(ctx, 3, t); ctx.restore(); }); }
else if(wepObj.kind !== 3){ const wx = wepObj.kind === 2 ? (lHx + rHx) / 2 : rHx, wy = wepObj.kind === 2 ? (lHy + rHy) / 2 : rHy; ctx.save(); ctx.translate(wx, wy); ctx.rotate(wAng); drawKcrVoidWeapon(ctx, wepObj.kind, t); ctx.restore(); }
}
ctx.restore();
};drawKcrSpatialVfx = function(ctx, en, t){
    const m = (a, b) => a * b;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if(_kcr.cage){
      const cg = _kcr.cage, x0 = cg.x - cg.hw, y0 = cg.y - cg.hh, cw = m(cg.hw, 2), ch = m(cg.hh, 2);
      ctx.fillStyle = "rgba(6,1,16,0.78)"; ctx.fillRect(x0, y0, cw, ch);
      ctx.strokeStyle = "rgba(216,180,254,0.34)"; ctx.lineWidth = 1.5;
      for(let g = -4; g <= 4; g++){ const gx = cg.x + m(g, 42); ctx.beginPath(); ctx.moveTo(gx, y0); ctx.quadraticCurveTo(cg.x + m(g, 18), cg.y + m(Math.sin(m(t, 4) + g), 22), gx, y0 + ch); ctx.stroke(); }
      for(let hy = -2; hy <= 2; hy++){ const gy = cg.y + m(hy, 42); ctx.beginPath(); ctx.moveTo(x0, gy); ctx.quadraticCurveTo(cg.x, cg.y + m(hy, 18), x0 + cw, gy); ctx.stroke(); }
      ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 6; ctx.strokeRect(x0, y0, cw, ch);
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2; ctx.strokeRect(x0 - 4, y0 - 4, cw + 8, ch + 8);
      new Array({x:x0,y:y0},{x:x0+cw,y:y0},{x:x0,y:y0+ch},{x:x0+cw,y:y0+ch}).forEach(cn => { ctx.fillStyle = "#881337"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cn.x, cn.y, 11, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(cn.x, cn.y, 4, 0, 6.283); ctx.fill(); });
    }
    _kcr.trenches.forEach(tr => {
      const a = Math.min(1, tr.life); ctx.save(); ctx.translate(tr.x, tr.y); ctx.rotate(tr.ang); ctx.globalAlpha = a;
      ctx.strokeStyle = "rgba(192,132,252,0.36)"; ctx.lineWidth = 1.4;
      for(let g = 1; g <= 7; g++){ const gx = m(g, 36); ctx.beginPath(); ctx.moveTo(gx, -44); ctx.lineTo(gx + 8, 0); ctx.lineTo(gx, 44); ctx.stroke(); }
      ctx.fillStyle = "#03000a"; ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(0, 0);
      for(let s = 1; s <= 8; s++){ ctx.lineTo(m(tr.len / 8, s), s === 8 ? 0 : m(s % 2 === 0 ? 1 : -1, 18)); }
      for(let s = 7; s >= 1; s--){ ctx.lineTo(m(tr.len / 8, s), m(s % 2 === 0 ? -1 : 1, 17) - 6); }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      for(let s = 1; s <= 9; s++){ ctx.fillStyle = s % 2 === 0 ? "#fde047" : "#ffffff"; ctx.fillRect(m(s, 28), m(Math.sin(m(t, 5) + s), 7), 2.6, 2.6); }
      ctx.restore();
    });
    _kcr.holes.forEach(hl => {
      const g = ctx.createRadialGradient(hl.x, hl.y, 6, hl.x, hl.y, 128); g.addColorStop(0, "#000000"); g.addColorStop(0.28, "rgba(250,204,21,0.85)"); g.addColorStop(0.55, "rgba(192,38,211,0.55)"); g.addColorStop(1, "rgba(88,28,135,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hl.x, hl.y, 128, 0, 6.283); ctx.fill();
      for(let a = 0; a < 4; a++){ const sa = m(t, 6) + m(a, 1.5708); ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(hl.x, hl.y, 48, sa, sa + 0.9); ctx.stroke(); }
      ctx.fillStyle = "#000000"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(hl.x, hl.y, 24, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    _kcr.echoes.forEach(ec => {
      ctx.save(); ctx.translate(ec.x, ec.y); ctx.rotate(ec.det ? 0.785 : m(t, 6));
      ctx.strokeStyle = ec.det ? "#fde047" : "#e879f9"; ctx.lineWidth = ec.det ? 4 : 2.4;
      const r = ec.det ? 54 : 26; ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, m(r, 0.55), 0, 6.283); ctx.stroke(); ctx.restore();
    });
    if(_kcr.worm){
      ctx.strokeStyle = "rgba(232,121,249,0.45)"; ctx.lineWidth = 2.4; ctx.setLineDash(new Array(10, 8));
      ctx.beginPath(); ctx.moveTo(_kcr.worm.x1, _kcr.worm.y1); ctx.lineTo(_kcr.worm.x2, _kcr.worm.y2); ctx.stroke(); ctx.setLineDash(new Array());
      new Array({x:_kcr.worm.x1,y:_kcr.worm.y1,c:"#c084fc"},{x:_kcr.worm.x2,y:_kcr.worm.y2,c:"#f472b6"}).forEach(pt => {
        ctx.save(); ctx.translate(pt.x, pt.y);
        for(let r = 3; r >= 1; r--){ ctx.save(); ctx.rotate(m(t, m(6, r % 2 === 0 ? 1 : -1))); ctx.fillStyle = r === 1 ? "#020008" : "rgba(88,28,135,0.35)"; ctx.strokeStyle = r === 2 ? "#fde047" : pt.c; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(0, 0, m(r, 12), m(r, 7.5), 0, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.restore(); }
        ctx.restore();
      });
    }
    if(_kcr.splice){
      // Torn-Reality Starfield Fault Slabs + Spatial Tether Chains From KCR's Hands (Replaces Plain Purple Boxes!)
      const sp = _kcr.splice;
      new Array(-1, 1).forEach(sd => {
        const fx = sp.x + m(Math.cos(sp.ang), m(sd, sp.span)), fy = sp.y + m(Math.sin(sp.ang), m(sd, sp.span));
        if(en){ ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(en.x, en.y); ctx.quadraticCurveTo((en.x + fx) / 2, (en.y + fy) / 2 - 28, fx, fy); ctx.stroke(); }
      });
      ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(sp.ang);
      ctx.strokeStyle = "rgba(253,224,71,0.65)"; ctx.lineWidth = 2.5; ctx.setLineDash(new Array(12, 8)); ctx.beginPath(); ctx.moveTo(0, -165); ctx.lineTo(0, 165); ctx.stroke(); ctx.setLineDash(new Array());
      new Array(-1, 1).forEach(sd => {
        const bx = m(sd, sp.span); ctx.fillStyle = "#04010d"; ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(bx - m(sd, 12), -160);
        for(let j = -140; j <= 140; j += 40){ ctx.lineTo(bx - m(sd, j % 80 === 0 ? 22 : 4), j); }
        ctx.lineTo(bx - m(sd, 12), 160); ctx.lineTo(bx + m(sd, 48), 152); ctx.lineTo(bx + m(sd, 48), -152); ctx.closePath(); ctx.fill(); ctx.stroke();
        for(let s = -3; s <= 3; s++){ ctx.fillStyle = s % 2 === 0 ? "#fde047" : "#f472b6"; ctx.fillRect(bx + m(sd, 18), m(s, 38), 3, 3); }
      });
      ctx.restore();
    }
    if(en && en._kcrWep && en._kcrWep.t < en._kcrWep.windT){
      const wp = en._kcrWep; ctx.save(); ctx.translate(en.x, en.y); ctx.rotate(wp.ang); ctx.strokeStyle = "#e879f9"; ctx.fillStyle = "rgba(232,121,249,0.16)"; ctx.lineWidth = 2.2;
      if(wp.kind === 0){ ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 145, -1.35, 1.35); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      else if(wp.kind === 1){ ctx.fillRect(0, -22, 275, 44); ctx.strokeRect(0, -22, 275, 44); }
      ctx.restore();
    }
    _kcr.chakrams.forEach(ck => { ctx.save(); ctx.translate(ck.x, ck.y); drawKcrVoidWeapon(ctx, 3, t); ctx.restore(); });
    _kcr.prisms.forEach(pr => { ctx.save(); ctx.translate(pr.x, pr.y); ctx.rotate(pr.rot); ctx.globalAlpha = Math.max(0, pr.life / pr.maxL); ctx.fillStyle = pr.col; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -pr.sz); ctx.lineTo(pr.sz, pr.sz); ctx.lineTo(-pr.sz, m(pr.sz, 0.5)); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); });
    ctx.restore();
  };
  const _kcrV2PrevDraw = window.drawDiavoloBossModel;
  window.drawDiavoloBossModel = function(ctx, en, isPortrait){
    const m = (a, b) => a * b, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    syncKcrPreset(en);
    const isKcr = !!(en && en._isKCR), live = (!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y));
    if(isPortrait && isKcr){
      ctx.save(); drawKcrStand(ctx, -12, -14, t, null, null); drawFullDiavoloBody(ctx, t, true); ctx.restore(); return;
    }
    if(!isKcr){ if(_kcrV2PrevDraw) _kcrV2PrevDraw(ctx, en, isPortrait); return; }
    if(live) drawKcrSpatialVfx(ctx, en, t);
    ctx.save();
    const br = Math.sin(m(t, 3.8));
    const act = en._kcrSpliceAct ? "splice" : (en._kcrWorm ? "worm" : (_kcr.cage && _kcr.cage.t < 0.65 ? "cage" : null));
    const frontStand = !!(en._kcrWep || act || en._kcrClimax);
    if(!frontStand) drawKcrStand(ctx, -18, -19 + m(br, 2.2), t, null, null);
    drawFullDiavoloBody(ctx, t, true);
    if(frontStand){
      const wObj = en._kcrClimax ? { kind:0, t:0.95, windT:0.82 } : en._kcrWep;
      drawKcrStand(ctx, 25, 0, t, wObj, act);
    }
    ctx.restore();
    if(live && (_kcr.dropArrow || _kcr.bannerT > 0 || _kc.tearT > 0)){
      const w = ctx.canvas.width, h = ctx.canvas.height; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if(_kcr.dropArrow){ const da = _kcr.dropArrow; ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(da.x, da.y, 18 + m(Math.sin(m(t, 8)), 3), 0, 6.283); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.font = "900 9px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.fillText("[PRESS E] CLAIM REQUIEM ARROW!", da.x, da.y - 28); }
      if(_kcr.bannerT > 0){ ctx.fillStyle = "rgba(9,5,20,0.90)"; ctx.fillRect(m(w, 0.5) - 270, 196, 540, 52); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3; ctx.strokeRect(m(w, 0.5) - 270, 196, 540, 52); ctx.fillStyle = "#fde047"; ctx.font = "900 11px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.fillText(_kcr.bannerTxt, m(w, 0.5), 227); }
      if(_kc.tearT > 0){ ctx.fillStyle = "rgba(3,0,8,0.84)"; ctx.fillRect(0, 0, w, h); new Array({y:0.14,x:0,l:0.98,th:24},{y:0.48,x:0,l:0.56,th:84},{y:0.86,x:0.38,l:0.62,th:18}).forEach(st => { const sy = m(st.y, h), sx = m(st.x, w), sw = m(st.l, w), r = m(st.th, 0.5); ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.roundRect(sx, sy - r, sw, st.th, r); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.fillRect(sx + 8, sy - 3, m(sw, 0.85), 6); }); }
      ctx.restore();
    }
  };

// === KCR V3: TIME-ERASE TELEPORTS, KNOCKBACK, SOLID GIANT SPLICE, ACTIVE CAGE, 5-STAGE BEATDOWN & ECLIPSE ===
  const _kcr3 = { rifts:new Array(), meteors:new Array(), cageLane:null, eclipse:null };
  function kcrTeleport(en, nx, ny, tearDur){
    if(!en) return;
    _kcr3.rifts.push({ x:en.x, y:en.y, t:0, maxT:0.45 });
    fireKcTear(tearDur || 0.24); spawnKcDrops(nx, ny, 7); spawnKcrPrisms(en.x, en.y, 10, 210);
    en.x = nx; en.y = ny; _kcr3.rifts.push({ x:nx, y:ny, t:0, maxT:0.48 });
  }
  function pushKcrKb(p, ang, force, dur){
    if(!p) return;
    const m = (a, b) => a * b;
    p._kcrKbVx = m(Math.cos(ang), force); p._kcrKbVy = m(Math.sin(ang), force); p._kcrKbT = dur; p._kcrKbMax = dur;
  }
  const _kcr3PrevExec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, mObj, ang, dist){
    const m = (a, b) => a * b;
    syncKcrPreset(en);
    if(en && en.weapon === "king_crimson" && en._isKCR && mObj){
      if((en._kcrWorm5 || _kcr3.eclipse) && mObj.id !== "p5b_kcr_climax"){ en.attackCd = 1.1; en.windup = 0; return; }
      const p = state.player, w = canvas.width, h = canvas.height, pBot = h - 224, a = Math.atan2(p.y - en.y, p.x - en.x);
      if(mObj.id === "p5b_kcr_splice"){ en.attackCd = 2.1; en.windup = 0; en._kcrSpliceAct = { t:0, slamT:1.35, maxT:1.95, ox:en.x, oy:en.y }; _kcr.splice = { x:p.x, y:p.y, ang:0, span:275, halfL:135, thick:125, t:0, slamT:1.35, maxT:1.90, hit:false, dmg:Math.round(m(en.dmg || 42, 1.32)) }; if(typeof addFloater === "function") addFloater(en.x, en.y - 48, "COLOSSAL TECTONIC SPACE-SPLICE!!", "#f472b6"); return; }
      if(mObj.id === "p5b_kcr_cage"){ en.attackCd = 1.4; en.windup = 0; const cx = Math.max(230, Math.min(w - 230, m(en.x + p.x, 0.5))), cy = Math.max(185, Math.min(pBot - 125, m(en.y + p.y, 0.5))); _kcr.cage = { x:cx, y:cy, hw:205, hh:128, t:0, maxT:5.4, hp:85, dashCd:0.55, dashing:null }; spawnKcrPrisms(cx, cy, 20, 260); if(typeof addFloater === "function") addFloater(cx, cy - 135, "EMPEROR'S CATACOMB — NO ESCAPE!!", "#c084fc"); return; }
      if(mObj.id === "p5b_kcr_worm"){ en.attackCd = 2.1; en.windup = 0; en._kcrWorm = null; en._kcrWorm5 = { t:0, windT:0.62, lungeT:0.88, ang:a, ox:en.x, oy:en.y, caught:false, stg:0, hitT:0, cx:p.x, cy:p.y, dmg:en.dmg || 42 }; if(typeof addFloater === "function") addFloater(en.x, en.y - 46, "WORMHOLE RIFT GRAB!!", "#e879f9"); return; }
      if(mObj.id === "p5b_kcr_climax"){ en.attackCd = 2.4; en.windup = 0; en._kcrClimaxDone = true; en._kcrClimax = null; kcrTeleport(en, m(w, 0.5), Math.round(m(76 + pBot, 0.5)), 0.42); _kcr3.eclipse = { t:0, beamT:1.25, novaT:3.55, endT:5.20, cx:en.x, cy:en.y, rot:0, metCd:0.35, novaDone:false, dmg:Math.round(m(en.dmg || 42, 1.35)) }; if(typeof addFloater === "function") addFloater(en.x, en.y - 54, "SOVEREIGN ECLIPSE OF ETERNITY!!", "#fde047"); return; }
    }
    if(_kcr3PrevExec) _kcr3PrevExec(en, mObj, ang, dist);
  };
  const _kcr3PrevStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016)), m = (a, b) => a * b;
    // Intercept Weapon Fired Frame To Inject Time-Erase Teleport on Hammer & Real Knockback on All Weapons!
    const dvPre = (typeof state !== "undefined" && state && state.enemies || new Array()).find(e => e && e.hp > 0 && e.weapon === "king_crimson" && e._isKCR);
    const wepWasUnfired = !!(dvPre && dvPre._kcrWep && !dvPre._kcrWep.fired);
    const preRiftChg = dvPre ? (dvPre._kcrRiftCharges || 0) : 0;
    if(_kcr3PrevStep) _kcr3PrevStep(sDt);
    for(let i = _kcr3.rifts.length - 1; i >= 0; i--){ _kcr3.rifts[i].t += sDt; if(_kcr3.rifts[i].t >= _kcr3.rifts[i].maxT) _kcr3.rifts.splice(i, 1); }
    for(let i = _kcr3.meteors.length - 1; i >= 0; i--){ _kcr3.meteors[i].t += sDt; if(_kcr3.meteors[i].t >= _kcr3.meteors[i].maxT) _kcr3.meteors.splice(i, 1); }
    if(typeof state === "undefined" || !state || !state.player || !state.enemies || typeof canvas === "undefined") return;
    const p = state.player, w = canvas.width, h = canvas.height, pBot = h - 224;
    if((p._kcrKbT || 0) > 0){
      p._kcrKbT = Math.max(0, p._kcrKbT - sDt); const dm = p._kcrKbT / (p._kcrKbMax || 0.32);
      p.x = Math.max(36, Math.min(w - 36, p.x + m(m(p._kcrKbVx || 0, dm), sDt)));
      p.y = Math.max(66, Math.min(pBot - 16, p.y + m(m(p._kcrKbVy || 0, dm), sDt)));
      if(typeof window.applyPart5StageCollision === "function") window.applyPart5StageCollision(p, 5);
    }
    const dv = state.enemies.find(e => e && e.hp > 0 && e.weapon === "king_crimson" && e._isKCR);
    if(dv && (dv._kcrRiftCharges || 0) < preRiftChg){ _kcr3.rifts.push({ x:dv.x, y:dv.y, t:0, maxT:0.45 }); spawnKcDrops(dv.x, dv.y, 6); }
    if(dv && wepWasUnfired && dv._kcrWep && dv._kcrWep.fired){
      const wp = dv._kcrWep;
      if(wp.kind === 2){ fireKcTear(0.30); spawnKcDrops(dv.x, dv.y, 10); _kcr3.rifts.push({ x:wp.ox, y:wp.oy, t:0, maxT:0.48 }); _kcr3.rifts.push({ x:dv.x, y:dv.y, t:0, maxT:0.48 }); if(Math.hypot(p.x - dv.x, p.y - dv.y) <= 98) pushKcrKb(p, Math.atan2(p.y - dv.y, p.x - dv.x), 620, 0.24); }
      else if(wp.kind === 1 && Math.hypot(p.x - dv.x, p.y - dv.y) <= 96){ pushKcrKb(p, wp.ang, 860, 0.34); }
      else if(wp.kind === 0 && Math.hypot(p.x - (dv.x + m(Math.cos(wp.ang), 90)), p.y - (dv.y + m(Math.sin(wp.ang), 90))) <= 108){ pushKcrKb(p, wp.ang, 760, 0.30); }
    }
    // 1. SOLID IMPASSABLE GIANT SPACE-SPLICE WALLS (560x125 — Shoves Player Inward, Blocks Walking Through!)
    if(_kcr.splice && _kcr.splice.halfL){
      const sp = _kcr.splice; sp.span = sp.t < sp.slamT ? m(275, 1 - m(sp.t / sp.slamT, 0.88)) : 18;
      const dx = p.x - sp.x, dy = p.y - sp.y, ca = Math.cos(sp.ang), sa = Math.sin(sp.ang);
      const lat = m(dx, ca) + m(dy, sa), fwd = m(-dx, sa) + m(dy, ca), inner = Math.max(16, sp.span - 18), outer = sp.span + sp.thick;
      if(Math.abs(fwd) < sp.halfL){
        if(Math.abs(lat) > inner && Math.abs(lat) < outer){
          const dir = lat >= 0 ? 1 : -1, pushTo = (Math.abs(lat) < sp.span + m(sp.thick, 0.5)) ? m(dir, inner) : m(dir, outer);
          p.x = sp.x + m(ca, pushTo) - m(sa, fwd); p.y = sp.y + m(sa, pushTo) + m(ca, fwd);
        }
        if(sp.t >= sp.slamT && !sp._kbDone && Math.abs(lat) <= 68){ sp._kbDone = true; pushKcrKb(p, sp.ang + 1.5708, 920, 0.36); }
      }
    }
    // 2. ACTIVE EMPEROR'S CATACOMB WALL-PHASE RICOCHET ASSAULT (KCR Teleports & Slashes Wall-To-Wall!)
    if(_kcr.cage && dv && !dv._kcrWorm5 && !_kcr3.eclipse){
      const cg = _kcr.cage; dv.attackCd = 1.5;
      if(!cg.dashing){
        cg.dashCd = (cg.dashCd == null ? 0.45 : cg.dashCd) - sDt;
        if(cg.dashCd <= 0){
          cg.dashCd = 0.88; const sd = Math.random() < 0.5 ? -1 : 1, sx = cg.x + m(sd, cg.hw - 24), sy = cg.y + m((Math.random() - 0.5), m(cg.hh, 1.3));
          kcrTeleport(dv, sx, sy, 0.20); const ang = Math.atan2(p.y - sy, p.x - sx);
          cg.dashing = { t:0, windT:0.40, endT:0.78, ang:ang, hit:false }; _kcr3.cageLane = { x:sx, y:sy, ang:ang, life:0.42 };
        }
      } else {
        const ds = cg.dashing; ds.t += sDt; dv.angle = ds.ang;
        if(ds.t >= ds.windT){
          dv._kcrWep = { kind:0, t:0.95, windT:0.82, maxT:2, ox:dv.x, oy:dv.y, fired:true };
          dv.x = Math.max(cg.x - cg.hw + 20, Math.min(cg.x + cg.hw - 20, dv.x + m(Math.cos(ds.ang), m(980, sDt))));
          dv.y = Math.max(cg.y - cg.hh + 20, Math.min(cg.y + cg.hh - 20, dv.y + m(Math.sin(ds.ang), m(980, sDt))));
          if(!ds.hit && Math.hypot(p.x - dv.x, p.y - dv.y) <= 72){ ds.hit = true; state.shake = 20; if(typeof hurtPlayer === "function") hurtPlayer(Math.round(m(dv.dmg || 42, 0.78)), true); pushKcrKb(p, ds.ang, 640, 0.26); }
        }
        if(ds.t >= ds.endT){ dv._kcrWep = null; cg.dashing = null; }
      }
    }
    if(_kcr3.cageLane){ _kcr3.cageLane.life -= sDt; if(_kcr3.cageLane.life <= 0) _kcr3.cageLane = null; }
    // 3. SHORT-RANGE 5-STAGE WORMHOLE PORTAL BEATDOWN (`4.25s` Multi-Portal Requiem Execution!)
    if(dv && dv._kcrWorm5){
      const wm = dv._kcrWorm5; wm.t += sDt; dv.attackCd = 2.0; dv.windup = 0;
      if(!wm.caught){
        if(wm.t < wm.windT){ wm.ang = Math.atan2(p.y - dv.y, p.x - dv.x); dv.angle = wm.ang; dv.x = wm.ox; dv.y = wm.oy; _kcr.worm = { x1:dv.x + m(Math.cos(wm.ang), 58), y1:dv.y + m(Math.sin(wm.ang), 58), x2:dv.x + m(Math.cos(wm.ang), 115), y2:dv.y + m(Math.sin(wm.ang), 115) }; }
        else if(wm.t < wm.lungeT){
          dv.x += m(Math.cos(wm.ang), m(540, sDt)); dv.y += m(Math.sin(wm.ang), m(540, sDt));
          if((p.dashTimer || 0) <= 0 && Math.hypot(p.x - dv.x, p.y - dv.y) <= 56){
            wm.caught = true; wm.t = 0; wm.stg = 1; wm.cx = Math.max(170, Math.min(w - 170, p.x)); wm.cy = Math.max(135, Math.min(pBot - 85, p.y));
            kcrTeleport(dv, wm.cx - 42, wm.cy, 0.28); if(typeof addFloater === "function") addFloater(wm.cx, wm.cy - 52, "REQUIEM WORMHOLE BEATDOWN!!", "#fde047");
          }
        } else { _kcr.worm = null; dv._kcrWorm5 = null; }
      } else {
        dv.invuln = 0.25; p.vx = 0; p.vy = 0; p.dashTimer = 0; p.barrageTimer = 0;
        const chip = frac => { const oi = p.invuln || 0; p.invuln = 0; if(typeof hurtPlayer === "function") hurtPlayer(Math.max(3, Math.round(m(wm.dmg, frac)))); p.invuln = Math.max(oi, 0.05); };
        if(wm.t < 0.75){
          _kcr.worm = { x1:wm.cx, y1:wm.cy + 14, x2:wm.cx, y2:wm.cy - 68 }; p.x = wm.cx; p.y = wm.cy - m(wm.t / 0.75, 58); dv.angle = 0;
          if(wm.stg === 1){ wm.stg = 2; state.shake = 18; chip(0.24); spawnKcrPrisms(p.x, p.y, 14, 240); }
        } else if(wm.t < 1.55){
          _kcr.worm = { x1:wm.cx - 115, y1:wm.cy, x2:wm.cx + 115, y2:wm.cy }; const k = (wm.t - 0.75) / 0.80; p.x = wm.cx - 105 + m(k, 210); p.y = wm.cy;
          if(wm.stg === 2){ wm.stg = 3; kcrTeleport(dv, wm.cx, wm.cy - 24, 0.22); state.shake = 20; chip(0.26); sprayKcBlood(wm.cx, wm.cy, 0, 16, 290, 0.8); }
        } else if(wm.t < 2.50){
          _kcr.worm = { x1:wm.cx - 46, y1:wm.cy - 34, x2:wm.cx + 46, y2:wm.cy + 34 }; p.x = wm.cx + 22; p.y = wm.cy;
          if(wm.stg === 3){ wm.stg = 4; kcrTeleport(dv, wm.cx - 34, wm.cy, 0.20); }
          dv.angle = 0; wm.hitT -= sDt;
          if(wm.hitT <= 0){ wm.hitT = 0.085; state.shake = 10; if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("barrage"); }catch(e){} } if(state.effects) state.effects.push({ type:"barrage_hit", x:dv.x + 24, y:dv.y + m((Math.random() - 0.5), 24), tx:p.x, ty:p.y, angle:0, heavy:false, color:"#e879f9", life:0.15, maxLife:0.15 }); chip(0.08); }
        } else if(wm.t < 3.30){
          if(wm.stg === 4){ wm.stg = 5; kcrTeleport(dv, wm.cx + 46, wm.cy, 0.24); dv._kcrWep = { kind:0, t:0.95, windT:0.82, maxT:2, ox:dv.x, oy:dv.y, fired:true }; state.shake = 24; chip(0.32); sprayKcBlood(p.x, p.y, 3.14, 22, 340, 1.0); spawnKcrPrisms(p.x, p.y, 18, 300); }
          dv.angle = 3.1416; p.x = wm.cx; p.y = wm.cy;
        } else {
          _kcr.worm = { x1:wm.cx, y1:wm.cy - 86, x2:wm.cx, y2:wm.cy + 10 };
          if(wm.stg === 5){
            wm.stg = 6; kcrTeleport(dv, wm.cx, wm.cy - 28, 0.30); dv._kcrWep = { kind:2, t:1.05, windT:0.96, maxT:2, ox:dv.x, oy:dv.y, fired:true };
            state.shake = 34; if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
            chip(0.45); p._kcBleedT = 5.0; spawnKcrPrisms(wm.cx, wm.cy, 28, 380); pushKcrKb(p, 0.35, 940, 0.38);
          }
          if(wm.t >= 4.05){ dv._kcrWep = null; _kcr.worm = null; dv._kcrWorm5 = null; }
        }
      }
    }
    // Intercept Old 15% Scythe Climax -> Trigger New Sovereign Eclipse Instead!
    if(dv && (dv._kcrClimax || (!dv._kcrEclipseAuto && dv.hp <= m(dv.maxHp, 0.15) && !dv._kcrWorm5 && !_kcr3.eclipse))){
      dv._kcrClimax = null; dv._kcrEclipseAuto = true;
      window.execPart5BossMove(dv, { id:"p5b_kcr_climax" }, 0, 0);
    }
    if(dv && _kcr3.eclipse){
      const ec = _kcr3.eclipse; ec.t += sDt; dv.attackCd = 2.2; dv.windup = 0;
      if(ec.t < ec.novaT){
        dv.invuln = 0.25; dv.x = ec.cx; dv.y = ec.cy; dv.angle = ec.rot;
        if(ec.t >= ec.beamT){
          ec.rot += m(0.92, sDt); state.shake = Math.max(state.shake || 0, 6);
          for(let b = 0; b < 4; b++){
            const ba = ec.rot + m(b, 1.5708), dx = p.x - ec.cx, dy = p.y - ec.cy;
            const fw = m(dx, Math.cos(ba)) + m(dy, Math.sin(ba)), lt = Math.abs(m(-dx, Math.sin(ba)) + m(dy, Math.cos(ba)));
            if(fw > 24 && fw < 430 && lt < 22){
              const oi = p.invuln || 0; if(oi <= 0 && typeof hurtPlayer === "function"){ hurtPlayer(Math.round(m(ec.dmg, 0.36)), true); p.invuln = 0.35; }
            }
          }
          ec.metCd -= sDt;
          if(ec.metCd <= 0){
            ec.metCd = 0.42; const ma = Math.random() * 6.283, mr = 85 + m(Math.random(), 215);
            _kcr3.meteors.push({ x:Math.max(60, Math.min(w - 60, ec.cx + m(Math.cos(ma), mr))), y:Math.max(76, Math.min(pBot - 22, ec.cy + m(Math.sin(ma), m(mr, 0.65)))), t:0, warnT:0.65, maxT:0.95, hit:false, dmg:Math.round(m(ec.dmg, 0.48)) });
          }
        }
      } else if(!ec.novaDone){
        ec.novaDone = true; kcrTeleport(dv, ec.cx, ec.cy + 12, 0.38); state.shake = 36;
        if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
        spawnKcrPrisms(ec.cx, ec.cy, 34, 420);
        if(Math.hypot(p.x - ec.cx, p.y - ec.cy) <= 172 && typeof hurtPlayer === "function"){
          hurtPlayer(ec.dmg); p._kcBleedT = 5.0; pushKcrKb(p, Math.atan2(p.y - ec.cy, p.x - ec.cx), 960, 0.38);
        }
        dv.stun = 1.65;
        if(typeof addFloater === "function") addFloater(dv.x, dv.y - 52, "THE ARROW REJECTS HIM — STRIKE NOW!!", "#fde047");
      }
      _kcr3.meteors.forEach(mt => {
        if(!mt.hit && mt.t >= mt.warnT){ mt.hit = true; spawnKcrPrisms(mt.x, mt.y, 10, 220); if(Math.hypot(p.x - mt.x, p.y - mt.y) <= 52 && typeof hurtPlayer === "function") hurtPlayer(mt.dmg, true); }
      });
      if(ec.t >= ec.endT) _kcr3.eclipse = null;
    }
  };
  const _kcr3PrevVfx = drawKcrSpatialVfx;
  drawKcrSpatialVfx = function(ctx, en, t){
    const m = (a, b) => a * b, savedSp = (_kcr.splice && _kcr.splice.halfL) ? _kcr.splice : null;
    if(savedSp) _kcr.splice = null;
    if(_kcr3PrevVfx) _kcr3PrevVfx(ctx, en, t);
    if(savedSp) _kcr.splice = savedSp;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    // 1. Time-Erase Departure/Arrival Dimensional Slit Portals!
    _kcr3.rifts.forEach(rf => {
      const inv = Math.max(0, 1 - rf.t / rf.maxT); ctx.save(); ctx.translate(rf.x, rf.y); ctx.globalAlpha = inv;
      ctx.fillStyle = "#03000a"; ctx.strokeStyle = "#ec4899"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.ellipse(0, 0, m(14, inv), 38, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, 34); ctx.stroke(); ctx.restore();
    });
    // 2. Emperor's Catacomb Wall-Phase Ricochet Slash Telegraph!
    if(_kcr3.cageLane){
      const cl = _kcr3.cageLane; ctx.save(); ctx.translate(cl.x, cl.y); ctx.rotate(cl.ang);
      ctx.fillStyle = "rgba(232,121,249,0.24)"; ctx.fillRect(0, -24, 390, 48);
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.4; ctx.setLineDash(new Array(14, 8)); ctx.strokeRect(0, -24, 390, 48); ctx.setLineDash(new Array());
      ctx.restore();
    }
    // 3. Colossal 560x125 Impassable Torn-Reality Space-Splice Monolith Walls!
    if(savedSp){
      const sp = savedSp, hL = sp.halfL, th = sp.thick;
      new Array(-1, 1).forEach(sd => {
        const fx = sp.x + m(Math.cos(sp.ang), m(sd, sp.span)), fy = sp.y + m(Math.sin(sp.ang), m(sd, sp.span));
        if(en){ ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(en.x, en.y); ctx.quadraticCurveTo((en.x + fx) / 2, (en.y + fy) / 2 - 36, fx, fy); ctx.stroke(); }
      });
      ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(sp.ang);
      ctx.fillStyle = "rgba(244,63,94,0.16)"; ctx.fillRect(-sp.span, -hL, m(sp.span, 2), m(hL, 2));
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.8; ctx.setLineDash(new Array(16, 10)); ctx.beginPath(); ctx.moveTo(0, -hL); ctx.lineTo(0, hL); ctx.stroke(); ctx.setLineDash(new Array());
      new Array(-1, 1).forEach(sd => {
        const bx = m(sd, sp.span); ctx.fillStyle = "#04010d"; ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(bx - m(sd, 10), -hL);
        for(let j = -hL + 40; j <= hL - 40; j += 40){ ctx.lineTo(bx - m(sd, j % 80 === 0 ? 26 : 4), j); }
        ctx.lineTo(bx - m(sd, 10), hL); ctx.lineTo(bx + m(sd, th), hL - 12); ctx.lineTo(bx + m(sd, th), -hL + 12); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "rgba(216,180,254,0.34)"; ctx.lineWidth = 1.6;
        for(let g = -5; g <= 5; g++){ const gy = m(g, 46); ctx.beginPath(); ctx.moveTo(bx, gy); ctx.lineTo(bx + m(sd, th), gy + 14); ctx.stroke(); }
        for(let s = -5; s <= 5; s++){ ctx.fillStyle = s % 2 === 0 ? "#fde047" : "#ffffff"; ctx.fillRect(bx + m(sd, 44), m(s, 44), 3.5, 3.5); }
      });
      ctx.restore();
    }
    ctx.restore();
  };
  const _kcr3PrevBossDraw = window.drawDiavoloBossModel;
  window.drawDiavoloBossModel = function(ctx, en, isPortrait){
    const m = (a, b) => a * b, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    const live = (!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y));
    if(live && _kcr3.eclipse){
      const ec = _kcr3.eclipse, w = ctx.canvas.width, h = ctx.canvas.height;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if(!ec.novaDone){
        ctx.fillStyle = "rgba(5,1,15,0.74)"; ctx.fillRect(0, 0, w, h);
        // Rotating 4-Arm Dimensional Laser Cross + Supernova Inner Ring Warning!
        for(let b = 0; b < 4; b++){
          const ba = ec.rot + m(b, 1.5708); ctx.save(); ctx.translate(ec.cx, ec.cy); ctx.rotate(ba);
          if(ec.t < ec.beamT){ ctx.strokeStyle = "rgba(253,224,71,0.65)"; ctx.lineWidth = 2.4; ctx.setLineDash(new Array(14, 10)); ctx.strokeRect(24, -18, 410, 36); ctx.setLineDash(new Array()); }
          else { ctx.fillStyle = "rgba(232,121,249,0.78)"; ctx.fillRect(24, -18, 410, 36); ctx.fillStyle = "#ffffff"; ctx.fillRect(24, -6, 410, 12); }
          ctx.restore();
        }
        if(ec.t >= ec.novaT - 0.75){ ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(ec.cx, ec.cy, 170, 0, 6.283); ctx.stroke(); }
        const sg = ctx.createRadialGradient(ec.cx, ec.cy, 10, ec.cx, ec.cy, 84);
        sg.addColorStop(0, "#000000"); sg.addColorStop(0.38, "#fde047"); sg.addColorStop(0.7, "rgba(217,70,239,0.65)"); sg.addColorStop(1, "rgba(88,28,135,0)");
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(ec.cx, ec.cy, 84, 0, 6.283); ctx.fill();
        ctx.fillStyle = "#000000"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ec.cx, ec.cy, 28, 0, 6.283); ctx.fill(); ctx.stroke();
      }
      _kcr3.meteors.forEach(mt => {
        ctx.strokeStyle = mt.hit ? "#ffffff" : "#f472b6"; ctx.lineWidth = mt.hit ? 5 : 2.5;
        ctx.beginPath(); ctx.arc(mt.x, mt.y, mt.hit ? 52 : m(50, mt.t / mt.warnT), 0, 6.283); ctx.stroke();
      });
      ctx.restore();
    }
    if(live && en._kcrWorm5) en._kcrWorm = { t:0 };
    if(_kcr3PrevBossDraw) _kcr3PrevBossDraw(ctx, en, isPortrait);
    if(live && en._kcrWorm5) en._kcrWorm = null;
    if(live && en._isKCR && (en.stun || 0) > 0.25){
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      for(let s = 0; s < 5; s++){ const sa = m(t, 15) + m(s, 1.256); ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(en.x, en.y); ctx.lineTo(en.x + m(Math.cos(sa), 46), en.y + m(Math.sin(sa), 46)); ctx.stroke(); }
      ctx.restore();
    }
  };

// === KCR V4: LOCKED 15% ECLIPSE, FULL-ARENA PULSATING HELICAL LASERS, SHORTER SPLICE & RELIABLE WORMHOLE ===
  const _kcr4PrevMoves = window.getDiavoloMoves;
  window.getDiavoloMoves = function(en){
    const mv = _kcr4PrevMoves ? _kcr4PrevMoves(en) : new Array();
    if(en && en._isKCR){
      const canClimax = (!en._kcrEclipseUsed && en.hp <= (en.maxHp || 2400) * 0.15);
      return mv.filter(x => x.id !== "p5b_kcr_climax" || canClimax);
    }
    return mv;
  };
  const _kcr4PrevExec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, mObj, ang, dist){
    const m = (a, b) => a * b;
    if(en && en.weapon === "king_crimson" && en._isKCR && mObj){
      if(mObj.id === "p5b_kcr_climax"){
        if(en._kcrEclipseUsed || en.hp > m(en.maxHp || 2400, 0.15)){ en.attackCd = 0.8; en.windup = 0; return; }
        en._kcrEclipseUsed = true; en.attackCd = 2.6; en.windup = 0;
        const w = canvas.width, h = canvas.height, pBot = h - 224;
        kcrTeleport(en, m(w, 0.5), Math.round(m(76 + pBot, 0.5)), 0.44);
        _kcr3.eclipse = null;
        _kcr3.eclipseV4 = { t:0, beamT:1.30, revT:2.85, novaT:4.65, endT:6.20, cx:en.x, cy:en.y, rot:0.25, dir:1, revDone:false, metCd:0.35, novaDone:false, dmg:Math.round(m(en.dmg || 42, 1.38)) };
        if(typeof addFloater === "function") addFloater(en.x, en.y - 56, "FINAL REQUIEM: SOVEREIGN ECLIPSE!!", "#fde047");
        return;
      }
      if(mObj.id === "p5b_kcr_worm"){
        if(_kcr3.eclipseV4 || en._kcrWorm5){ en.attackCd = 1.0; en.windup = 0; return; }
        const p = state.player, a = Math.atan2(p.y - en.y, p.x - en.x);
        en.attackCd = 2.1; en.windup = 0;
        en._kcrWorm5 = { t:0, windT:0.56, lungeT:0.98, ang:a, ox:en.x, oy:en.y, lockedLunge:false, caught:false, stg:0, hitT:0, cx:p.x, cy:p.y, dmg:en.dmg || 42 };
        if(typeof addFloater === "function") addFloater(en.x, en.y - 46, "WORMHOLE RIFT GRAB!!", "#e879f9");
        return;
      }
    }
    if(_kcr4PrevExec) _kcr4PrevExec(en, mObj, ang, dist);
  };
  const _kcr4PrevStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016)), m = (a, b) => a * b;
    if(typeof state !== "undefined" && state && state.enemies && state.player){
      const p0 = state.player;
      state.enemies.forEach(e => {
        if(!e || !e._isKCR) return;
        e._kcrEclipseAuto = true;
        // Longer (~295px), Re-Aimed & Lightly Tracking Reliable Wormhole Lunge!
        if(e._kcrWorm5 && !e._kcrWorm5.caught && e._kcrWorm5.t >= e._kcrWorm5.windT && e._kcrWorm5.t < e._kcrWorm5.lungeT){
          const wm = e._kcrWorm5, ta = Math.atan2(p0.y - e.y, p0.x - e.x);
          if(!wm.lockedLunge){ wm.lockedLunge = true; wm.ang = ta; }
          else { let df = ta - wm.ang; while(df > 3.1416) df -= 6.2832; while(df < -3.1416) df += 6.2832; wm.ang += Math.max(-m(1.9, sDt), Math.min(m(1.9, sDt), df)); }
          e.x += m(Math.cos(wm.ang), m(220, sDt)); e.y += m(Math.sin(wm.ang), m(220, sDt));
          if(Math.hypot(p0.x - e.x, p0.y - e.y) <= 74){
            const w0 = canvas ? canvas.width : 1280, pB0 = (canvas ? canvas.height : 720) - 224;
            wm.caught = true; wm.t = 0; wm.stg = 1; wm.cx = Math.max(170, Math.min(w0 - 170, p0.x)); wm.cy = Math.max(135, Math.min(pB0 - 85, p0.y));
            kcrTeleport(e, wm.cx - 42, wm.cy, 0.28);
          }
        }
      });
    }
    if(_kcr4PrevStep) _kcr4PrevStep(sDt);
    if(typeof state === "undefined" || !state || !state.player || !state.enemies || typeof canvas === "undefined") return;
    const p = state.player, w = canvas.width, h = canvas.height, pBot = h - 224, maxReach = Math.hypot(w, h) + 180;
    const dv = state.enemies.find(e => e && e.hp > 0 && e.weapon === "king_crimson" && e._isKCR);
    if(!dv) return;
    if(!dv._kcrEclipseUsed && dv.hp <= m(dv.maxHp, 0.15) && !dv._kcrWorm5 && !_kcr3.eclipseV4){
      window.execPart5BossMove(dv, { id:"p5b_kcr_climax" }, 0, 0);
    }
    if(!_kcr3.eclipseV4) return;
    const ec = _kcr3.eclipseV4; ec.t += sDt; dv.attackCd = 2.4; dv.windup = 0; _kcr3.eclipse = null;
    if(ec.t < ec.novaT){
      dv.invuln = 0.25; dv.x = ec.cx; dv.y = ec.cy; dv.angle = ec.rot;
      if(ec.t >= ec.revT && !ec.revDone){ ec.revDone = true; ec.dir = -1.28; fireKcTear(0.26); state.shake = 22; spawnKcrPrisms(ec.cx, ec.cy, 24, 340); if(typeof addFloater === "function") addFloater(ec.cx, ec.cy - 68, "TIME REVERSED — ECLIPSE OVERDRIVE!!", "#f472b6"); }
      if(ec.t >= ec.beamT){
        ec.rot += m(m(0.86, ec.dir), sDt); state.shake = Math.max(state.shake || 0, 8);
        for(let b = 0; b < 4; b++){
          const ba = ec.rot + m(b, 1.5708), dx = p.x - ec.cx, dy = p.y - ec.cy;
          const fw = m(dx, Math.cos(ba)) + m(dy, Math.sin(ba)), lt = Math.abs(m(-dx, Math.sin(ba)) + m(dy, Math.cos(ba)));
          if(fw > 26 && fw < maxReach && lt < 26 && (p.invuln || 0) <= 0 && typeof hurtPlayer === "function"){ hurtPlayer(Math.round(m(ec.dmg, 0.84)), true); p.invuln = 0.32; }
        }
        ec.metCd -= sDt;
        if(ec.metCd <= 0){ ec.metCd = 0.38; const ma = m(Math.random(), 6.283), mr = 95 + m(Math.random(), 320); _kcr3.meteors.push({ x:Math.max(58, Math.min(w - 58, ec.cx + m(Math.cos(ma), mr))), y:Math.max(76, Math.min(pBot - 22, ec.cy + m(Math.sin(ma), m(mr, 0.62)))), t:0, warnT:0.65, maxT:0.95, hit:false, dmg:Math.round(m(ec.dmg, 0.78)) }); }
      }
      _kcr3.meteors.forEach(mt => { if(!mt.hit && mt.t >= mt.warnT){ mt.hit = true; spawnKcrPrisms(mt.x, mt.y, 10, 230); if(Math.hypot(p.x - mt.x, p.y - mt.y) <= 52 && typeof hurtPlayer === "function") hurtPlayer(mt.dmg, true); } });
    } else if(!ec.novaDone){
      ec.novaDone = true; kcrTeleport(dv, ec.cx, ec.cy + 10, 0.42); state.shake = 38;
      if(typeof HFTFAudio !== "undefined"){ try{ HFTFAudio.playSFX("m1_heavy"); }catch(e){} } if(typeof JoJoEvolutions !== "undefined"){ try{ if(String(cid).toLowerCase() === "diavolo") JoJoEvolutions.addProgress("diavolo", 1); else JoJoEvolutions.addProgress("giorno", 1); }catch(e){} }
      spawnKcrPrisms(ec.cx, ec.cy, 40, 460);
      if(Math.hypot(p.x - ec.cx, p.y - ec.cy) <= 190 && typeof hurtPlayer === "function"){ hurtPlayer(ec.dmg); p._kcBleedT = 5.0; pushKcrKb(p, Math.atan2(p.y - ec.cy, p.x - ec.cx), 980, 0.40); }
      dv.stun = 1.75; if(typeof addFloater === "function") addFloater(dv.x, dv.y - 54, "THE ARROW REJECTS HIM — FINISH HIM!!", "#fde047");
    }
    if(ec.t >= ec.endT) _kcr3.eclipseV4 = null;
  };
  const _kcr4PrevDraw = window.drawDiavoloBossModel;
  window.drawDiavoloBossModel = function(ctx, en, isPortrait){
    const m = (a, b) => a * b, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    const live = (!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y));
    if(live && _kcr3.eclipseV4){
      const ec = _kcr3.eclipseV4, w = ctx.canvas.width, h = ctx.canvas.height, bLen = Math.hypot(w, h) + 200;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if(!ec.novaDone){
        ctx.fillStyle = "rgba(4,1,14,0.84)"; ctx.fillRect(0, 0, w, h);
        for(let s = 0; s < 42; s++){ ctx.fillStyle = s % 3 === 0 ? "#fde047" : "#f5d0fe"; ctx.fillRect((m(s, 197)) % w, (m(s, 131)) % h, 2.4, 2.4); }
        // Counter-Rotating Golden Requiem Mandala Rings Around the Arena Center!
        new Array(115, 190).forEach((rad, ri) => {
          ctx.save(); ctx.translate(ec.cx, ec.cy); ctx.rotate(m(t, ri === 0 ? 1.8 : -1.4));
          ctx.strokeStyle = ri === 0 ? "rgba(253,224,71,0.55)" : "rgba(232,121,249,0.40)"; ctx.lineWidth = 2.4;
          ctx.setLineDash(new Array(22, 12)); ctx.beginPath(); ctx.arc(0, 0, rad, 0, 6.283); ctx.stroke(); ctx.setLineDash(new Array());
          ctx.restore();
        });
        // Full-Arena Edge-to-Edge Pulsating 4-Layer Helical Cosmic Laser Cross!
        const pulse = 36 + m(Math.sin(m(t, 32)), 9) + m(Math.sin(m(t, 17)), 5);
        for(let b = 0; b < 4; b++){
          const ba = ec.rot + m(b, 1.5708); ctx.save(); ctx.translate(ec.cx, ec.cy); ctx.rotate(ba);
          if(ec.t < ec.beamT){
            const wk = ec.t / ec.beamT; ctx.fillStyle = "rgba(232,121,249," + m(0.22, wk) + ")"; ctx.fillRect(30, -18, bLen, 36);
            ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.4; ctx.setLineDash(new Array(18, 10)); ctx.strokeRect(30, -18, bLen, 36); ctx.setLineDash(new Array());
          } else {
            ctx.fillStyle = "rgba(168,85,247,0.30)"; ctx.fillRect(28, -pulse, bLen, m(pulse, 2));
            ctx.fillStyle = "rgba(236,72,153,0.82)"; ctx.fillRect(28, m(-pulse, 0.52), bLen, m(pulse, 1.04));
            ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.2; ctx.beginPath();
            for(let x = 36; x < bLen; x += 28){ const wy = m(Math.sin(m(x, 0.045) - m(t, 28)), m(pulse, 0.44)); if(x === 36) ctx.moveTo(x, wy); else ctx.lineTo(x, wy); }
            ctx.stroke();
            ctx.fillStyle = "#ffffff"; ctx.fillRect(28, m(-pulse, 0.20), bLen, m(pulse, 0.40));
            ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(36, 0, m(pulse, 0.55), 0, 6.283); ctx.fill();
            ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(36, 0, m(pulse, 0.28), 0, 6.283); ctx.fill();
          }
          ctx.restore();
        }
        // Blazing Accretion Black-Hole Sun Core & Supernova Collapse Warning!
        if(ec.t >= ec.novaT - 0.85){ ctx.fillStyle = "rgba(253,224,71,0.18)"; ctx.beginPath(); ctx.arc(ec.cx, ec.cy, 190, 0, 6.283); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.5; ctx.stroke(); }
        const sg = ctx.createRadialGradient(ec.cx, ec.cy, 14, ec.cx, ec.cy, 98);
        sg.addColorStop(0, "#000000"); sg.addColorStop(0.34, "#fde047"); sg.addColorStop(0.68, "rgba(217,70,239,0.75)"); sg.addColorStop(1, "rgba(88,28,135,0)");
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(ec.cx, ec.cy, 98, 0, 6.283); ctx.fill();
        ctx.fillStyle = "#000000"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(ec.cx, ec.cy, 32, 0, 6.283); ctx.fill(); ctx.stroke();
      }
      _kcr3.meteors.forEach(mt => { ctx.fillStyle = mt.hit ? "rgba(255,255,255,0.65)" : "rgba(232,121,249,0.18)"; ctx.strokeStyle = mt.hit ? "#fde047" : "#f472b6"; ctx.lineWidth = mt.hit ? 5 : 2.6; ctx.beginPath(); ctx.arc(mt.x, mt.y, mt.hit ? 52 : m(50, mt.t / mt.warnT), 0, 6.283); ctx.fill(); ctx.stroke(); });
      ctx.restore();
    }
    if(_kcr4PrevDraw) _kcr4PrevDraw(ctx, en, isPortrait);
  };

// === KCR 15% PHASE TRIGGER FIX: BYPASS BASE 50% BUG & UNLOCK SOVEREIGN ECLIPSE AT 15% ===
  const _kcr5PrevMoves = window.getDiavoloMoves;
  window.getDiavoloMoves = function(en){
    if(en && en._isKCR){ en._kcPhase2 = true; en._kcPhase2Done = true; }
    const mv = _kcr5PrevMoves ? _kcr5PrevMoves(en) : new Array();
    if(en && en._isKCR){
      const filtered = mv.filter(x => x.id !== "p5b_kcr_climax" && x.id !== "p5b_kc_court");
      if(en._kcrPhase2 || en.hp <= (en.maxHp || 2400) * 0.15){
        filtered.push({ id:"p5b_kcr_climax", label:"[15% PHASE] SOVEREIGN ECLIPSE OF ETERNITY!", windup:0.42 });
      }
      return filtered;
    }
    return mv;
  };
  const _kcr5PrevExec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, mObj, ang, dist){
    const m = (a, b) => a * b;
    if(en && en.weapon === "king_crimson" && en._isKCR && mObj){
      en._kcPhase2 = true; en._kcPhase2Done = true;
      if(mObj.id === "p5b_kc_court") return;
      if(mObj.id === "p5b_kcr_climax"){
        if(!en._kcrPhase2 && en.hp > m(en.maxHp || 2400, 0.15)) return;
        if(_kcr3.eclipseV4 || (en._kcrEclipseCd || 0) > 0){ en.attackCd = 1.2; en.windup = 0; return; }
        en._kcrPhase2 = true; en._kcrEclipseUsed = false; en._kcrEclipseCd = 11.0;
      }
    }
    if(_kcr5PrevExec) _kcr5PrevExec(en, mObj, ang, dist);
  };
  const _kcr5PrevStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016)), m = (a, b) => a * b;
    if(typeof state !== "undefined" && state && state.enemies){
      state.enemies.forEach(e => {
        if(!e || e.weapon !== "king_crimson" || !e._isKCR) return;
        e._kcPhase2 = true; e._kcPhase2Done = true;
        if((e._kcrEclipseCd || 0) > 0) e._kcrEclipseCd = Math.max(0, e._kcrEclipseCd - sDt);
        if(!e._kcrPhase2 && e.hp <= m(e.maxHp || 2400, 0.15) && !e._kcrWorm5 && !_kcr3.eclipseV4){
          e._kcrPhase2 = true; e._kcrEclipseUsed = false; e._kcrEclipseCd = 0;
          window.execPart5BossMove(e, { id:"p5b_kcr_climax" }, 0, 0);
        }
      });
    }
    if(_kcr5PrevStep) _kcr5PrevStep(sDt);
  };

// === KCR V6: REMOVE AI TESTCUT ROLL, STRICT ALTAR CHECK & LIVE 15% TOOLBAR SYNC ===
  function isStage5ActiveNow(){
    if(typeof state === "undefined" || !state) return false;
    if(state.debugBgPart) return (state.debugBgPart === 5 && state.debugBgStage === 5);
    const arc = (typeof selectedArc !== "undefined" && selectedArc) ? selectedArc.id : 1;
    return (arc === 5 && (state.wave || 1) >= 20);
  }
  const _kcr6PrevMoves = window.getDiavoloMoves;
  window.getDiavoloMoves = function(en){
    const mv = (_kcr6PrevMoves ? _kcr6PrevMoves(en) : new Array()).filter(x => x.id !== "p5b_kcr_testcut" && x.id !== "p5b_kcr_climax");
    if(en && en._isKCR){
      const clean = mv.filter(x => x.id !== "p5b_kc_court");
      if(en._kcrPhase2 || en.hp <= (en.maxHp || 2400) * 0.15){
        clean.push({ id:"p5b_kcr_climax", label:"[15% PHASE 2] SOVEREIGN ECLIPSE!", windup:0.42 });
      }
      return clean;
    }
    return mv;
  };
  function fireSovereignEclipseNow(en){
    const m = (a, b) => a * b;
    if(!en || _kcr3.eclipseV4 || typeof canvas === "undefined") return;
    const w = canvas.width, pBot = canvas.height - 224;
    en._kcrPhase2 = true; en._kcrEclipseCd = 10.5; en.attackCd = 2.6; en.windup = 0;
    kcrTeleport(en, m(w, 0.5), Math.round(m(76 + pBot, 0.5)), 0.44);
    _kcr3.eclipseV4 = { t:0, beamT:1.30, revT:2.85, novaT:4.65, endT:6.20, cx:en.x, cy:en.y, rot:0.25, dir:1, revDone:false, metCd:0.35, novaDone:false, dmg:Math.round(m(en.dmg || 42, 1.38)) };
    if(typeof addFloater === "function") addFloater(en.x, en.y - 56, "15% PHASE 2: SOVEREIGN ECLIPSE!!", "#fde047");
  }
  const _kcr6PrevExec = window.execPart5BossMove;
  window.execPart5BossMove = function(en, mObj, ang, dist){
    if(en && en.weapon === "king_crimson" && mObj){
      if(mObj.id === "p5b_kcr_testcut") return;
      if(en._isKCR && mObj.id === "p5b_kcr_climax"){
        if(!en._kcrPhase2 && en.hp > (en.maxHp || 2400) * 0.15) return;
        if(_kcr3.eclipseV4 || (en._kcrEclipseCd || 0) > 0){ en.attackCd = 1.1; en.windup = 0; return; }
        fireSovereignEclipseNow(en); return;
      }
    }
    if(_kcr6PrevExec) _kcr6PrevExec(en, mObj, ang, dist);
  };
  const _kcr6PrevStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016)), m = (a, b) => a * b;
    if(typeof state !== "undefined" && state && state.enemies){
      const onS5 = isStage5ActiveNow();
      const intactAltar = onS5 && (state.props || new Array()).some(pr => pr && pr.hp > 0 && pr.kind === "p5_requiem_altar" && !pr._arrowBroken && !pr._arrowTaken);
      state.enemies.forEach(e => {
        if(!e || e.hp <= 0 || e.weapon !== "king_crimson") return;
        // Block 30% Cutscene Whenever Arrow Is Missing, Broken, or Not on Stage 5!
        if(!e._isKCR && !e._kcrCut){ e._kcrCutDone = !intactAltar; }
        if(e._isKCR){
          e._kcPhase2 = true; e._kcPhase2Done = true;
          // If User Clicked Boss Panel "PHASE" Button (Sets phase=2 & hp=45% While >15%), Jump Straight to 15% Phase 2!
          if(!e._kcrInitPh){ e._kcrInitPh = true; e.phase = 2; }
          else if(!e._kcrPhase2 && e.phase === 1){ e.phase = 2; e.hp = Math.round(m(e.maxHp, 0.15)); }
          e.phase = 2;
          if(!e._kcrPhase2 && e.hp <= m(e.maxHp, 0.15) && !e._kcrWorm5 && !_kcr3.eclipseV4){
            e._kcrPhase2 = true; e.phase = 2; e._kcrEclipseCd = 0;
            fireSovereignEclipseNow(e);
            if(typeof syncBossTestToolbar === "function") syncBossTestToolbar();
          }
          if(!e._kcrToolbarSynced){ e._kcrToolbarSynced = true; if(typeof syncBossTestToolbar === "function") syncBossTestToolbar(); }
        }
      });
    }
    if(_kcr6PrevStep) _kcr6PrevStep(sDt);
  };

// === DIAVOLO & KCR PACING FIX (NO SPEEDBLITZ CHAINING) + BUFFED ECLIPSE SCALING ===
  if(typeof BOSS_ROSTER !== "undefined"){
    BOSS_ROSTER.forEach(b => {
      if(b.id === "p5_20") b.speed = 186;
      if(b.id === "p5_20_kcr") b.speed = 194;
    });
  }
  const _kcr7PrevMoves = window.getDiavoloMoves;
  window.getDiavoloMoves = function(en){
    const mv = _kcr7PrevMoves ? _kcr7PrevMoves(en) : new Array();
    mv.forEach(x => { if((x.windup || 0) < 0.56) x.windup = 0.58; });
    return mv;
  };
  function checkAnyDiavoloBusy(e){
    return !!(e && (isKcrBusy(e) || e._kcrWorm5 || _kcr3.eclipseV4 || _kcr.cage || _kcr.splice));
  }
  const _kcr7PrevStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016)), m = (a, b) => a * b;
    if(typeof state !== "undefined" && state && state.enemies){
      state.enemies.forEach(e => {
        if(!e || e.hp <= 0 || e.weapon !== "king_crimson") return;
        e.speed = Math.min(e._isKCR ? 202 : 192, e.speed || 188);
        e._wasDvBusy = checkAnyDiavoloBusy(e);
      });
    }
    if(_kcr7PrevStep) _kcr7PrevStep(sDt);
    if(typeof state === "undefined" || !state || !state.enemies) return;
    state.enemies.forEach(e => {
      if(!e || e.hp <= 0 || e.weapon !== "king_crimson") return;
      if(_kcr3.eclipseV4 && !_kcr3.eclipseV4._buffed){
        _kcr3.eclipseV4._buffed = true;
        _kcr3.eclipseV4.dmg = Math.round(m(e.dmg || 42, 1.58));
      }
      const nowBusy = checkAnyDiavoloBusy(e);
      if(e._wasDvBusy && !nowBusy){
        e.attackCd = Math.max(e.attackCd || 0, e._isKCR ? 1.48 : 1.62);
        e._dvHoldT = 0.42; e._dvHoldX = e.x; e._dvHoldY = e.y;
      }
      if(!nowBusy && (e._dvHoldT || 0) > 0){
        e._dvHoldT = Math.max(0, e._dvHoldT - sDt);
        e.x = e._dvHoldX; e.y = e._dvHoldY; e.vx = 0; e.vy = 0;
      }
    });
  };

// === KCR V8: TIME-STOP FREEZE, ANTI-SPAM BREAKAWAY & DEFEAT ARROW-PICKUP HOLD ===
  function isPlayerTimeStopActive(){
    if(typeof state === "undefined" || !state) return false;
    for(const k in state){ if(k.toLowerCase().indexOf("timestop") >= 0 && typeof state[k] === "number" && state[k] > 0) return true; }
    const p = state.player;
    if(p){ for(const k in p){ if(k.toLowerCase().indexOf("timestop") >= 0 && typeof p[k] === "number" && p[k] > 0) return true; } }
    return false;
  }
  function bindKcrDeathHold(e){
    if(!e || !e._isKCR || e._kcrHpHooked) return;
    e._kcrHpHooked = true; e._kcrRawHp = e.hp;
    Object.defineProperty(e, "hp", {
      configurable:true, enumerable:true,
      get: function(){ return this._kcrRawHp; },
      set: function(v){
        if(v <= 0 && this._isKCR && !this._kcrArrowDone){
          this._kcrRawHp = 1;
          if(!this._kcrDefeated){
            this._kcrDefeated = true; _kcr.splice = null; _kcr.cage = null; _kcr.worm = null; _kcr3.eclipseV4 = null;
            this._kcrWep = null; this._kcrWorm5 = null; this._kcrSpliceAct = null;
            _kcr.dropArrow = { x:this.x + 42, y:this.y + 8, t:0, claimed:false, outroT:0 };
            spawnKcrPrisms(this.x, this.y, 28, 340);
            if(typeof addFloater === "function") addFloater(this.x, this.y - 52, "REQUIEM DEFEATED — CLAIM THE ARROW!!", "#fde047");
          }
          return;
        }
        this._kcrRawHp = v;
      }
    });
  }
  const _kcr8PrevStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    if(typeof state !== "undefined" && state && state.enemies){
      state.enemies.forEach(e => {
        if(!e || e.weapon !== "king_crimson") return;
        if(e._isKCR){
          bindKcrDeathHold(e);
          // Disable Stacked Base Epitaph Systems on KCR + Block Breakaway During ANY Move or Cooldown!
          e._epCharges = 0; e._epDodgeCd = 99;
          e._kcrBrkCd = Math.max(0, (e._kcrBrkCd || 0) - sDt);
          if(e._kcrLastRift != null && (e._kcrRiftCharges || 0) < e._kcrLastRift) e._kcrBrkCd = 6.5;
          if(e._kcrBrkCd > 0 || checkAnyDiavoloBusy(e) || (e.stun || 0) > 0 || e._kcrDefeated){ e._kcrLastHp = e.hp; }
        } else {
          e._dvBrkCd = Math.max(0, (e._dvBrkCd || 0) - sDt);
          if(e._dvLastEp != null && (e._epCharges || 0) < e._dvLastEp) e._dvBrkCd = 1.65;
          if(e._dvBrkCd > 0 || checkAnyDiavoloBusy(e) || (e.stun || 0) > 0){ e._kcPrevHp = e.hp; e._epDodgeCd = Math.max(e._epDodgeCd || 0, 1.5); }
          e._dvLastEp = e._epCharges || 0;
        }
      });
    }
    // 1. If Player Time-Stop Is Active, Freeze All Boss Moves, Closing Walls & Breakaways Cleanly!
    if(isPlayerTimeStopActive()){
      if(typeof state !== "undefined" && state && state.enemies){
        state.enemies.forEach(e => { if(e && e.weapon === "king_crimson"){ e._kcPrevHp = e.hp; e._kcrLastHp = e.hp; } });
      }
      return;
    }
    // 2. If KCR Is Vanquished, Hold Victory Screen While Player Picks Up the Requiem Arrow!
    const deadKcr = (typeof state !== "undefined" && state && state.enemies || new Array()).find(e => e && e._kcrDefeated);
    if(deadKcr && state.player){
      const p = state.player; deadKcr.invuln = 1.0; deadKcr.attackCd = 99; deadKcr.windup = 0; deadKcr.vx = 0; deadKcr.vy = 0; deadKcr.stun = 1.0;
      if(_kcr.bannerT > 0) _kcr.bannerT = Math.max(0, _kcr.bannerT - sDt);
      if(_kcr.dropArrow){
        const da = _kcr.dropArrow; da.t += sDt;
        if(!da.claimed && ((Math.hypot(p.x - da.x, p.y - da.y) <= 78 && _kcr.holdE) || da.t >= 25.0)){
          da.claimed = true; da.outroT = 2.25; spawnKcrPrisms(da.x, da.y, 32, 360); window.completeRequiemQuestTrial();
        }
        if(da.claimed){
          da.outroT -= sDt;
          if(da.outroT <= 0){ _kcr.dropArrow = null; deadKcr._kcrArrowDone = true; deadKcr.hp = 0; }
        }
      } else { deadKcr._kcrArrowDone = true; deadKcr.hp = 0; }
      return;
    }
    if(_kcr8PrevStep) _kcr8PrevStep(sDt);
    if(typeof state !== "undefined" && state && state.enemies){
      state.enemies.forEach(e => { if(e && e._isKCR) e._kcrLastRift = e._kcrRiftCharges || 0; });
    }
  };

// === KCR V9: FIX NATIVE HYPER-ARMOR RING SPAM & CLEAN BEETLE ARROW PICKUP CEREMONY ===
  const _kcr9PrevStep = window.stepPart5Enemies;
  window.stepPart5Enemies = function(dt){
    const sDt = Math.min(0.033, Math.max(0.001, dt || 0.016));
    if(typeof state !== "undefined" && state && state.enemies){
      const tsNow = isPlayerTimeStopActive();
      state.enemies.forEach(e => {
        if(!e || e.weapon !== "king_crimson") return;
        // Prevent Premature <=36 HP Old Arrow Drop & Keep Altar Empty While KCR Is Active!
        if(e._isKCR){
          e._kcrRewarded = true;
          const alt = (state.props || new Array()).find(pr => pr && pr.kind === "p5_requiem_altar");
          if(alt) alt._arrowTaken = true;
        }
        // Throttle game.js Native triggerBossHyperArmor (line 1014) & _burstAcc So Orange Rings NEVER Spam!
        if(tsNow || e._kcrDefeated || _kcr.splice || _kcr3.eclipseV4 || e._kcrWorm5){
          e.breakawayCd = Math.max(e.breakawayCd || 0, 2.4);
          e.comboHitsTaken = 0; e._burstAcc = 0;
        } else if((e.comboHitsTaken || 0) >= 3 && (e.breakawayCd || 0) <= 0){
          setTimeout(() => { if(e) e.breakawayCd = Math.max(e.breakawayCd || 0, 5.5); }, 0);
        }
        // Clean Defeated KCR State: Clear Bleed/Weapons/Stun So He Never Triggers Hyper-Armor Or Fights Dead!
        if(e._kcrDefeated){
          e.stun = 0; e.superArmor = 99; e.breakawayCd = 99; e.comboHitsTaken = 0; e._burstAcc = 0;
          e._kcrWep = null; e.attackCd = 99; e.windup = 0; e.vx = 0; e.vy = 0;
          _kcr.trenches.length = 0; _kcr.holes.length = 0; _kcr.chakrams.length = 0;
          if(state.player) state.player._kcBleedT = 0;
        }
      });
    }
    const dead = (typeof state !== "undefined" && state && state.enemies || new Array()).find(e => e && e._kcrDefeated);
    if(dead && state.player && typeof canvas !== "undefined"){
      const p = state.player, w = canvas.width, pBot = canvas.height - 224;
      if(_kcr.bannerT > 0) _kcr.bannerT = Math.max(0, _kcr.bannerT - sDt);
      if(!_kcr.dropArrow || _kcr.dropArrow.outroT === undefined){
        const ax = Math.max(90, Math.min(w - 90, dead.x + (p.x > dead.x ? -68 : 68)));
        const ay = Math.max(95, Math.min(pBot - 30, dead.y));
        _kcr.dropArrow = { x:ax, y:ay, t:0, claimed:false, outroT:2.5 };
      }
      const da = _kcr.dropArrow; da.t += sDt;
      const d = Math.hypot(p.x - da.x, p.y - da.y);
      // 1.0s Grace Delay, Then Walk Onto the Glowing Arrow Shrine (<=50px) OR Press [E] Within 90px!
      if(!da.claimed && da.t >= 1.0 && (d <= 50 || (d <= 90 && _kcr.holdE) || da.t >= 25.0)){
        da.claimed = true; da.outroT = 2.5; _kcr.holdE = false;
        spawnKcrPrisms(da.x, da.y, 36, 380); window.completeRequiemQuestTrial();
      }
      if(da.claimed){
        da.outroT -= sDt;
        if(da.outroT <= 0){ _kcr.dropArrow = null; dead._kcrArrowDone = true; dead.hp = 0; }
      }
      return;
    }
    if(_kcr9PrevStep) _kcr9PrevStep(sDt);
  };
  const _kcr9PrevDraw = window.drawDiavoloBossModel;
  window.drawDiavoloBossModel = function(ctx, en, isPortrait){
    const m = (a, b) => a * b, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    const live = (!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y));
    const svDrop = _kcr.dropArrow; if(live && en._kcrDefeated) _kcr.dropArrow = null;
    if(live && en._kcrDefeated){
      ctx.save(); ctx.globalAlpha = 0.30; drawFullDiavoloBody(ctx, t, true); ctx.restore();
    } else if(_kcr9PrevDraw){ _kcr9PrevDraw(ctx, en, isPortrait); }
    if(live && en._kcrDefeated) _kcr.dropArrow = svDrop;
    if(live && en._kcrDefeated && svDrop){
      const w = ctx.canvas.width; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if(!svDrop.claimed){
        const g = ctx.createRadialGradient(svDrop.x, svDrop.y, 4, svDrop.x, svDrop.y, 56);
        g.addColorStop(0, "rgba(253,224,71,0.70)"); g.addColorStop(1, "rgba(232,121,249,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(svDrop.x, svDrop.y, 56, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(svDrop.x, svDrop.y, 34 + m(Math.sin(m(t, 7)), 4), 0, 6.283); ctx.stroke();
        // Sculpted Spinning Golden Beetle Requiem Arrow!
        ctx.save(); ctx.translate(svDrop.x, svDrop.y - 6 + m(Math.sin(m(t, 4)), 4)); ctx.rotate(m(t, 1.8)); ctx.scale(1.25, 1.25);
        ctx.strokeStyle = "#78350f"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(8, 0); ctx.stroke();
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(24, 0); ctx.quadraticCurveTo(10, -14, -4, -15); ctx.lineTo(-6, 0); ctx.lineTo(-4, 15); ctx.quadraticCurveTo(10, 14, 24, 0); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.moveTo(19, 0); ctx.quadraticCurveTo(8, -9, -2, -10); ctx.lineTo(-4, 0); ctx.lineTo(-2, 10); ctx.quadraticCurveTo(8, 9, 19, 0); ctx.fill();
        ctx.fillStyle = "#e11d48"; ctx.beginPath(); ctx.arc(7, 0, 2.5, 0, 6.283); ctx.fill();
        ctx.restore();
        ctx.fillStyle = "#fef08a"; ctx.font = "900 9px 'Press Start 2P', monospace"; ctx.textAlign = "center";
        ctx.fillText(svDrop.t < 1.0 ? "REQUIEM ARROW DROPPED!" : "WALK OVER OR [E] TO CLAIM REQUIEM!", svDrop.x, svDrop.y - 46);
      }
      if(_kcr.bannerT > 0){
        ctx.fillStyle = "rgba(9,5,20,0.92)"; ctx.fillRect(m(w, 0.5) - 285, 196, 570, 54);
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.2; ctx.strokeRect(m(w, 0.5) - 285, 196, 570, 54);
        ctx.fillStyle = "#fde047"; ctx.font = "900 11px 'Press Start 2P', monospace"; ctx.textAlign = "center";
        ctx.fillText(_kcr.bannerTxt, m(w, 0.5), 228);
      }
      ctx.restore();
    }
  };

// === EXACT PROP BEETLE REQUIEM ARROW MODEL FOR DROPPED PICKUP & LOWERED BANNER ===
  function drawExactBeetleRequiemArrow(ctx, t){
    const m = (a, b) => a * b;
    ctx.save(); ctx.rotate(-0.62 + m(Math.sin(m(t, 2.2)), 0.05)); ctx.scale(1.22, 1.22);
    for(let s = 4; s >= 0; s--){
      ctx.fillStyle = s % 2 === 0 ? "#78350f" : "#92400e"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(-11 - m(s, 4.2), 0, 3.0 - m(s, 0.35), 2.5 - m(s, 0.32), 0, 0, 6.283); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.roundRect(-10, -3.4, 5.5, 6.8, 2); ctx.fill(); ctx.stroke();
    const sg = ctx.createLinearGradient(-6, -15, 22, 15); sg.addColorStop(0, "#94a3b8"); sg.addColorStop(0.5, "#f8fafc"); sg.addColorStop(1, "#64748b");
    ctx.fillStyle = sg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(24, 0); ctx.quadraticCurveTo(10, -14, -4, -15.5); ctx.lineTo(-7, -7); ctx.lineTo(-5, 0); ctx.lineTo(-7, 7); ctx.lineTo(-4, 15.5); ctx.quadraticCurveTo(10, 14, 24, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(20, 0); ctx.quadraticCurveTo(8, -10, -2.5, -11.2); ctx.lineTo(-5, -4); ctx.lineTo(-5, 4); ctx.lineTo(-2.5, 11.2); ctx.quadraticCurveTo(8, 10, 20, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#166534"; ctx.lineWidth = 1.4;
    new Array(-1, 1).forEach(sd => { ctx.beginPath(); ctx.arc(3, m(sd, 6.5), 2.4, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-2, m(sd, 8.5)); ctx.lineTo(9, m(sd, 4.5)); ctx.stroke(); });
    ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.4;
    new Array(-3, 1, 5).forEach(lx => { ctx.beginPath(); ctx.moveTo(lx, -5.5); ctx.lineTo(lx + 2, 0); ctx.lineTo(lx, 5.5); ctx.stroke(); });
    ctx.fillStyle = "#d97706"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.ellipse(2, 0, 6.8, 3.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.moveTo(7, -1.8); ctx.lineTo(20, 0); ctx.lineTo(7, 1.8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e11d48"; ctx.beginPath(); ctx.arc(8.2, 0, 1.5, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  const _kcr10PrevDraw = window.drawDiavoloBossModel;
  window.drawDiavoloBossModel = function(ctx, en, isPortrait){
    const m = (a, b) => a * b, t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
    const live = (!isPortrait && en && Number.isFinite(en.x) && Number.isFinite(en.y));
    const svDrop = (live && en._kcrDefeated) ? _kcr.dropArrow : null;
    if(svDrop) _kcr.dropArrow = null;
    if(_kcr10PrevDraw) _kcr10PrevDraw(ctx, en, isPortrait);
    if(svDrop){
      _kcr.dropArrow = svDrop; const w = ctx.canvas.width; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if(!svDrop.claimed){
        const g = ctx.createRadialGradient(svDrop.x, svDrop.y, 4, svDrop.x, svDrop.y, 56);
        g.addColorStop(0, "rgba(253,224,71,0.68)"); g.addColorStop(1, "rgba(232,121,249,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(svDrop.x, svDrop.y, 56, 0, 6.283); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(svDrop.x, svDrop.y, 34 + m(Math.sin(m(t, 6)), 3), 0, 6.283); ctx.stroke();
        ctx.save(); ctx.translate(svDrop.x, svDrop.y - 4 + m(Math.sin(m(t, 3.5)), 4)); drawExactBeetleRequiemArrow(ctx, t); ctx.restore();
        ctx.fillStyle = "#fef08a"; ctx.font = "900 9px 'Press Start 2P', monospace"; ctx.textAlign = "center";
        ctx.fillText(svDrop.t < 1.0 ? "REQUIEM ARROW DROPPED!" : "WALK OVER OR [E] TO CLAIM!", svDrop.x, svDrop.y - 46);
      }
      if(_kcr.bannerT > 0){
        ctx.fillStyle = "rgba(9,5,20,0.94)"; ctx.fillRect(m(w, 0.5) - 295, 196, 590, 54);
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.2; ctx.strokeRect(m(w, 0.5) - 295, 196, 590, 54);
        ctx.fillStyle = "#fde047"; ctx.font = "900 11px 'Press Start 2P', monospace"; ctx.textAlign = "center";
        ctx.fillText(_kcr.bannerTxt, m(w, 0.5), 228);
      }
      ctx.restore();
    }
  };

// === UPGRADED BASE KING CRIMSON MODEL (ANIME & MANGA ACCURATE) ===
  function drawKcDetailedArm(ctx, sx, sy, ex, ey, hx, hy, isChopHand, sd){
    const m = (a, b) => a * b, a1 = Math.atan2(ey - sy, ex - sx), a2 = Math.atan2(hy - ey, hx - ex);
    ctx.save(); ctx.lineCap = "round";
    // Upper Arm + Forearm With Crisp Ink Outline & Crimson Muscle Fill
    new Array({x1:sx,y1:sy,x2:ex,y2:ey,w:9.4,a:a1},{x1:ex,y1:ey,x2:hx,y2:hy,w:8.4,a:a2}).forEach(sg => {
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = sg.w + 3.2; ctx.beginPath(); ctx.moveTo(sg.x1, sg.y1); ctx.lineTo(sg.x2, sg.y2); ctx.stroke();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = sg.w; ctx.stroke();
      // White Diagonal Diamond-Lattice Cross-Straps Along Arm!
      const mx = m(sg.x1 + sg.x2, 0.5), my = m(sg.y1 + sg.y2, 0.5);
      ctx.save(); ctx.translate(mx, my); ctx.rotate(sg.a);
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.moveTo(-5, -3.6); ctx.lineTo(5, 3.6); ctx.moveTo(-5, 3.6); ctx.lineTo(5, -3.6); ctx.stroke();
      ctx.restore();
    });
    // Silver Elbow Guard Cap
    ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(ex, ey, 4.4, 0, 6.283); ctx.fill(); ctx.stroke();
    // Pointed Silver Wrist-Spike (`image_hB3vkO.png`), White Plated Hand & 3-4 Emerald Knuckle Studs!
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(a2);
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-4, m(sd, 3)); ctx.lineTo(-1, m(sd, 9.5)); ctx.lineTo(3, m(sd, 3)); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    if(isChopHand){
      ctx.beginPath(); ctx.moveTo(-3, -4.4); ctx.lineTo(12, -2.4); ctx.lineTo(13, 2.4); ctx.lineTo(-3, 4.4); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.roundRect(-3, -4.8, 9.5, 9.6, 3); ctx.fill(); ctx.stroke();
    }
    new Array(-3.0, 0, 3.0).forEach(ky => {
      ctx.fillStyle = "#4ade80"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.arc(2.4, ky, 1.8, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    ctx.restore(); ctx.restore();
  }
  window.drawRealKingCrimson = drawRealKingCrimson = function(ctx, ox, oy, t, pose, standExtend, pulse){
    const m = (a, b) => a * b, bob = m(Math.sin(m(t, 4.2)), 1.8);
    ctx.save(); ctx.translate(ox, oy); ctx.scale(1.08, 1.08);
    let lEx = 10, lEy = -22, lHx = 21, lHy = -13, rEx = 11, rEy = 22, rHx = 23, rHy = 11, tw = 0;
    const isChop = (pose === "chop_raise" || pose === "chop_down" || pose === "idle");
    if(pose === "donut_coil"){ rEx = -11; rEy = 25; rHx = -19; rHy = 21; tw = -0.34; }
    else if(pose === "donut_thrust"){ rEx = 17; rEy = 12; rHx = 39; rHy = 2; tw = 0.36; }
    else if(pose === "chop_raise"){ rEx = -12; rEy = 26; rHx = -19; rHy = 29; tw = -0.40; }
    else if(pose === "chop_down"){ rEx = 17; rEy = 12; rHx = 37; rHy = -4; tw = 0.45; }
    else if(pose === "guard"){ lEx = 12; lEy = -15; lHx = 20; lHy = 6; rEx = 12; rEy = 15; rHx = 20; rHy = -6; }
    else if(pose === "barrage"){ const p1 = m(Math.sin(m(t, 48)), 13); lEx = 9; lHx = 25 - p1; lHy = -8; rEx = 9; rHx = 25 + p1; rHy = 8; }
    else if(pose === "slam_raise"){ lEx = -8; lEy = -25; lHx = -13; lHy = -27; rEx = -8; rEy = 25; rHx = -13; rHy = 27; }
    else if(pose === "slam_down"){ lEx = 16; lEy = -14; lHx = 31; lHy = -5; rEx = 16; rEy = 14; rHx = 31; rHy = 5; } else if(pose === "punch"){ const pl = Math.min(22, m(standExtend || 0, 56)), cSt = (typeof state !== "undefined" && state && state.player && state.player.comboStep) || 1, altL = (cSt % 2 === 0); lEx = 9; lEy = -20; lHx = altL ? (21 + pl) : 16; lHy = altL ? -8 : -13; rEx = 9; rEy = 20; rHx = altL ? 16 : (21 + pl); rHy = altL ? 13 : 8; tw = 0; }
    drawKcDetailedArm(ctx, -1, -21, lEx, lEy, lHx, lHy, false, -1);
    drawKcDetailedArm(ctx, -1, 21,  rEx, rEy, rHx, rHy, isChop, 1);
    // Torso: Emerald Dorsal Spine Fins (`image_sVLRfI`), Silver Ab Plates, Crimson Waffle Chest & Scalloped Pauldrons!
    ctx.save(); ctx.rotate(tw); ctx.translate(0, m(bob, 0.2));
    new Array(-6, 0, 6).forEach(fy => { ctx.fillStyle = "#4ade80"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-11, fy - 2.5); ctx.lineTo(-17.5, fy); ctx.lineTo(-11, fy + 2.5); ctx.closePath(); ctx.fill(); ctx.stroke(); });
    ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.roundRect(-12.5, -20.5, 25, 41, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(-7.5, -19.5, 19.5, 39, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.moveTo(-6,-15); ctx.lineTo(10,12); ctx.moveTo(-6,15); ctx.lineTo(10,-12); ctx.moveTo(2,-18); ctx.lineTo(11,0); ctx.lineTo(2,18); ctx.moveTo(-7,0); ctx.lineTo(3,-16); ctx.moveTo(-7,0); ctx.lineTo(3,16); ctx.stroke();
    // Segmented Silver-White Abdominal Rib Accent & High Flared Silver Neck Collar
    ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(-7, 0, 4.5, 11.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(4, 0, 11.5, 1.15, 5.13); ctx.fill(); ctx.stroke();
    new Array(-1, 1).forEach(sd => {
      const py = m(sd, 20.5); ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.ellipse(-1, py, 8.8, 7.6, m(sd, 0.2), 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(-1, py, 4.6, 0.5, 4.5); ctx.stroke();
    });
    ctx.restore();
    // Crown-Cut Crimson Waffle Cranium, Angular Silver V-Faceplate, Grimacing Teeth, Emerald Eyes & Forehead Epitaph!
    ctx.fillStyle = "#dc2626"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.arc(6.5, 0, 9.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0,-7); ctx.lineTo(9,7); ctx.moveTo(0,7); ctx.lineTo(9,-7); ctx.moveTo(-2,0); ctx.lineTo(6,-8); ctx.moveTo(-2,0); ctx.lineTo(6,8); ctx.stroke();
    ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(8, -7.8); ctx.lineTo(15.8, -4.5); ctx.lineTo(16.6, 0); ctx.lineTo(15.8, 4.5); ctx.lineTo(8, 7.8); ctx.lineTo(11.2, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(13.0, -3.7, 2.2, 0, 6.283); ctx.arc(13.0, 3.7, 2.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(13.2, -3.7, 1.2, 0, 6.283); ctx.arc(13.2, 3.7, 1.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#090d16"; ctx.fillRect(14.4, -2.0, 2.0, 4.0); ctx.fillStyle = "#ffffff"; ctx.fillRect(14.8, -1.4, 1.1, 2.8);
    // Protruding Forehead Epitaph Sub-Face With Tiny Eyes & Scowl!
    ctx.fillStyle = "#fb7185"; ctx.strokeStyle = "#881337"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(10.2, 0, 3.6, 3.0, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#090d16"; ctx.fillRect(10.8, -1.8, 1.2, 1.1); ctx.fillRect(10.8, 0.7, 1.2, 1.1); ctx.fillRect(12.2, -0.8, 0.9, 1.6);
    ctx.restore();
  };
})();






















































