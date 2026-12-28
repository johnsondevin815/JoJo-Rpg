(() => {
  const W = 640, H = 360;
  function px(c, x, y, w, h, col){
    if(w < 0){ x += w; w = -w; } if(h < 0){ y += h; h = -h; }
    c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
  }
  function poly(c, pts, col){
    let minY = 9999, maxY = -9999; pts.forEach(p => { if(p[1] < minY) minY = p[1]; if(p[1] > maxY) maxY = p[1]; });
    c.fillStyle = col;
    for(let y = Math.floor(minY); y <= Math.ceil(maxY); y++){
      const xs = new Array();
      for(let i = 0, j = pts.length - 1; i < pts.length; j = i++){
        const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
        if(((yi > y) !== (yj > y)) && (y !== yj || yi < yj)) xs.push(xi + (y - yi) * (xj - xi) / (yj - yi));
      }
      xs.sort((a, b) => a - b);
      for(let k = 0; k + 1 < xs.length; k += 2) c.fillRect(Math.round(xs[k]), y, Math.max(1, Math.round(xs[k + 1] - xs[k])), 1);
    }
  }
  function ln(c, x0, y0, x1, y1, th, col){
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1, dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
    let err = dx + dy; c.fillStyle = col;
    for(let n = 0; n < 900; n++){
      c.fillRect(x0 - Math.floor(th * 0.5), y0 - Math.floor(th * 0.5), th, th);
      if(x0 === x1 && y0 === y1) break;
      const e2 = 2 * err; if(e2 >= dy){ err += dy; x0 += sx; } if(e2 <= dx){ err += dx; y0 += sy; }
    }
  }
  const sprCv = document.createElement("canvas"); sprCv.width = 180; sprCv.height = 140;
  const sprCtx = sprCv.getContext("2d"); sprCtx.imageSmoothingEnabled = false;
  const outCv = document.createElement("canvas"); outCv.width = 180; outCv.height = 140;
  const outCtx = outCv.getContext("2d"); outCtx.imageSmoothingEnabled = false;
  function drawOutlinedSprite(mainCtx, cx, cy, drawFn){
    sprCtx.clearRect(0, 0, 180, 140); outCtx.clearRect(0, 0, 180, 140);
    drawFn(sprCtx, 90, 72);
    outCtx.drawImage(sprCv, -1, 0); outCtx.drawImage(sprCv, 1, 0);
    outCtx.drawImage(sprCv, 0, -1); outCtx.drawImage(sprCv, 0, 1);
    outCtx.globalCompositeOperation = "source-in";
    outCtx.fillStyle = "#080510"; outCtx.fillRect(0, 0, 180, 140);
    outCtx.globalCompositeOperation = "source-over";
    outCtx.drawImage(sprCv, 0, 0);
    mainCtx.drawImage(outCv, Math.round(cx - 90), Math.round(cy - 72));
  }
  function drawGlyphGo(c, x, y, s, col){
    px(c, x, y, 7 * s, 2 * s, "#080510"); px(c, x + 5 * s, y, 2 * s, 7 * s, "#080510"); px(c, x, y + 5 * s, 7 * s, 2 * s, "#080510");
    px(c, x - 1, y - 1, 6 * s, 1.5 * s, col); px(c, x + 4.5 * s, y - 1, 1.5 * s, 6 * s, col); px(c, x - 1, y + 4.5 * s, 6 * s, 1.5 * s, col);
    px(c, x + 7.5 * s, y - 2, 1.5 * s, 2.5 * s, col); px(c, x + 9.5 * s, y - 2, 1.5 * s, 2.5 * s, col);
  }

  const maskSt = { pull: 0, drag: false, sx: 0, sy: 0, rage: 0, flash: 0, claimed: false };
  function drawCenterMaskAndArrow(mainCtx, t){
    const raged = maskSt.pull >= 1; if(raged) maskSt.rage = Math.min(1, maskSt.rage + 0.04);
    if(maskSt.flash > 0) maskSt.flash = Math.max(0, maskSt.flash - 0.06);
    const shk = raged ? 3.5 : (maskSt.pull > 0 ? maskSt.pull * 2.5 : 0);
    const mx = 320 + Math.round((Math.random()-0.5)*shk*2);
    const my = 178 + Math.round(Math.sin(t * (raged?9:2.2)) * (raged?4:3));
    for(let r = 86; r >= 44; r -= 12){
      const col = raged ? (r > 65 ? "rgba(220,38,38,0.28)" : "rgba(250,204,21,0.28)") : (r > 65 ? "rgba(124,58,237,0.16)" : "rgba(234,179,8,0.20)");
      poly(mainCtx, new Array([mx, my - r], [mx + r * 0.78, my], [mx, my + r], [mx - r * 0.78, my]), col);
    }
    drawOutlinedSprite(mainCtx, mx, my, (c, x, y) => {
      if(!raged){ const po = Math.round(maskSt.pull * 34); ln(c, x-56+po, y-65+po, x-6+po, y-15+po, 7, "#451a03"); ln(c, x-56+po, y-65+po, x-6+po, y-15+po, 4, "#b45309"); ln(c, x-56+po, y-65+po, x-6+po, y-15+po, 2, "#fde047"); for(let f1=0;f1<3;f1++){ const fx=x-54+po+f1*6, fy=y-63+po+f1*6; ln(c, fx, fy, fx-8, fy+2, 2, "#facc15"); ln(c, fx, fy, fx+2, fy-8, 2, "#facc15"); } }
      if(raged){
        const spk = new Array([-34,-28,-54,-42],[-36,-6,-58,-8],[-32,18,-50,28],[34,-28,54,-42],[36,-6,58,-8],[32,18,50,28],[-14,-52,-20,-70],[14,-52,20,-70]);
        spk.forEach(s => { poly(c, new Array([x+s[0],y+s[1]-4],[x+s[2],y+s[3]],[x+s[0],y+s[1]+4]), "#f8fafc"); poly(c, new Array([x+s[0],y+s[1]],[x+s[2],y+s[3]],[x+s[0],y+s[1]+4]), "#94a3b8"); });
      }
      poly(c, new Array([x-30,y-40],[x-12,y-54],[x+12,y-54],[x+30,y-40],[x+34,y-8],[x+26,y+26],[x+12,y+48],[x-12,y+48],[x-26,y+26],[x-34,y-8]), raged ? "#7f1d1d" : "#475569");
      poly(c, new Array([x-28,y-38],[x-11,y-51],[x-1,y-51],[x-2,y+45],[x-11,y+45],[x-23,y+24],[x-31,y-8]), raged ? "#fca5a5" : "#cbd5e1");
      poly(c, new Array([x+1,y-51],[x+11,y-51],[x+28,y-38],[x+31,y-8],[x+23,y+24],[x+11,y+45],[x+1,y+45]), raged ? "#b91c1c" : "#64748b");
      ln(c, x-18, y-43, x-8, y-43, 2, raged?"#7f1d1d":"#475569"); ln(c, x-18, y-43, x-18, y-33, 2, raged?"#7f1d1d":"#475569"); ln(c, x-18, y-33, x-10, y-33, 2, raged?"#7f1d1d":"#475569");
      if(raged){
        poly(c, new Array([x-26,y-22],[x-4,y-11],[x-5,y-6],[x-25,y-14]), "#450a0a"); poly(c, new Array([x+26,y-22],[x+4,y-11],[x+5,y-6],[x+25,y-14]), "#450a0a");
        poly(c, new Array([x-24,y-15],[x-6,y-9],[x-7,y-2],[x-22,y-6]), "#ef4444"); poly(c, new Array([x+24,y-15],[x+6,y-9],[x+7,y-2],[x+22,y-6]), "#ef4444");
        px(c, x-18, y-10, 8, 4, "#ffffff"); px(c, x+10, y-10, 8, 4, "#ffffff");
        poly(c, new Array([x-16,y+18],[x,y+14],[x+16,y+18],[x+14,y+36],[x-14,y+36]), "#450a0a");
        poly(c, new Array([x-13,y+19],[x-8,y+19],[x-10,y+33]), "#ffffff"); poly(c, new Array([x+8,y+19],[x+13,y+19],[x+10,y+33]), "#ffffff");
        poly(c, new Array([x-6,y+34],[x-3,y+34],[x-4,y+24]), "#fecaca"); poly(c, new Array([x+3,y+34],[x+6,y+34],[x+4,y+24]), "#fecaca");
      } else {
        poly(c, new Array([x-25,y-16],[x-6,y-11],[x-7,y-4],[x-23,y-8]), "#0f172a"); poly(c, new Array([x+25,y-16],[x+6,y-11],[x+7,y-4],[x+23,y-8]), "#0f172a");
        px(c, x-17, y-11, 4, 3, "#ef4444"); px(c, x+13, y-11, 4, 3, "#ef4444");
        poly(c, new Array([x-13,y+23],[x,y+20],[x+13,y+23],[x+10,y+29],[x-10,y+29]), "#1e293b");
        poly(c, new Array([x-10,y+25],[x-6,y+25],[x-8,y+35]), "#f8fafc"); poly(c, new Array([x+6,y+25],[x+10,y+25],[x+8,y+35]), "#e2e8f0");
      }
      poly(c, new Array([x-4,y-10],[x+1,y-10],[x-1,y+12],[x-6,y+12]), raged?"#fecaca":"#f1f5f9");
      poly(c, new Array([x+1,y-10],[x+5,y-10],[x+6,y+12],[x+1,y+12]), raged?"#991b1b":"#334155");
      const crk = (raged || maskSt.pull > 0.1) ? "#ef4444" : "#1e293b";
      ln(c, x-6, y-18, x-22, y-32, raged?2:1, crk); ln(c, x-4, y-16, x+18, y-36, raged?2:1, crk);
      ln(c, x-26, y+4, x-10, y+18, raged?2:1, crk); ln(c, x+8, y+6, x+24, y+22, raged?2:1, crk);
      px(c, x-10, y-19, 10, 9, raged ? "#ef4444" : "#090d16");
      if(!raged){
        const po = Math.round(maskSt.pull * 34);
        ln(c, x-6, y-15, x+42+po, y+33+po, 7, "#451a03"); ln(c, x-6, y-15, x+42+po, y+33+po, 4, "#d97706"); ln(c, x-6, y-15, x+42+po, y+33+po, 2, "#fde047");
        const ax = x+44+po, ay = y+35+po; ln(c, ax-5, ay-1, ax+1, ay-7, 4, "#facc15");
        poly(c, new Array([ax+28,ay+28],[ax-12,ay+12],[ax-4,ay+7],[ax+4,ay+4],[ax+7,ay-4],[ax+12,ay-12]), "#f8fafc");
        poly(c, new Array([ax+24,ay+24],[ax-8,ay+10],[ax+3,ay+3],[ax+10,ay-8]), "#eab308"); px(c, ax+6, ay+6, 5, 5, "#1e1b4b");
      }
    });
    
  }

  function drawDetailedFighter(mainCtx, f, t){
    const d = f.dir, bob = Math.round(Math.sin(t * 5.5 + f.ph) * 2);
    const cx = f.x + Math.round(Math.sin(t * 4 + f.ph) * 3) * d, cy = f.y + bob;
    for(let s = 0; s < 4; s++){
      px(mainCtx, cx - d * (28 + s * 14), cy - 18 + (s * 13) % 38, (12 + s * 4) * d, 2, f.aura);
    }
    drawOutlinedSprite(mainCtx, cx, cy, (c, x, y) => {
      const X = dx => x + dx * d;
      if(f.standCol){
        poly(c, new Array([X(22), y - 28], [X(46), y - 26], [X(54), y - 16], [X(44), y - 6], [X(20), y - 10]), f.standCol);
        px(c, X(46), y - 23, 10 * d, 11, f.aura); px(c, X(49), y - 21, 5 * d, 7, "#ffffff");
      }
      if(f.cape){
        const fl = Math.round(Math.sin(t * 7 + f.ph) * 4);
        poly(c, new Array([X(-6), y - 20], [X(-54), y - 12 + fl], [X(-62), y + 14 - fl], [X(-28), y + 22], [X(-4), y + 6]), f.capeDark);
        poly(c, new Array([X(-6), y - 18], [X(-46), y - 8 + fl], [X(-50), y + 8 - fl], [X(-22), y + 14]), f.cape);
      }
      if(f.scarf){
        const sf = Math.round(Math.cos(t * 6.5 + f.ph) * 4);
        poly(c, new Array([X(-6), y - 24], [X(12), y - 22], [X(-48), y - 30 + sf], [X(-58), y - 14 - sf], [X(-26), y - 12]), "#4c1d95");
        poly(c, new Array([X(-4), y - 23], [X(-42), y - 26 + sf], [X(-48), y - 16 - sf], [X(-20), y - 15]), "#7c3aed");
      }
      poly(c, new Array([X(-8), y + 8], [X(-38), y + 36], [X(-28), y + 41], [X(-1), y + 16]), f.pantsDark);
      poly(c, new Array([X(5), y + 7], [X(28), y + 20], [X(23), y + 39], [X(14), y + 38], [X(17), y + 22], [X(-2), y + 14]), f.pants);
      poly(c, new Array([X(6), y + 8], [X(25), y + 19], [X(18), y + 21], [X(2), y + 12]), f.pantsHi);
      if(f.kneeHeart){ poly(c, new Array([X(22), y + 17], [X(29), y + 17], [X(26), y + 24]), "#22c55e"); }
      poly(c, new Array([X(13), y + 36], [X(29), y + 39], [X(28), y + 44], [X(12), y + 43]), f.boots);
      poly(c, new Array([X(-39), y + 35], [X(-26), y + 39], [X(-28), y + 44], [X(-41), y + 41]), f.boots);
      poly(c, new Array([X(-12), y - 24], [X(14), y - 22], [X(11), y + 8], [X(-9), y + 8]), f.torsoDark);
      poly(c, new Array([X(-8), y - 23], [X(13), y - 21], [X(10), y + 6], [X(-6), y + 6]), f.torso);
      if(f.inner) poly(c, new Array([X(2), y - 21], [X(13), y - 20], [X(10), y + 6], [X(1), y + 6]), f.inner);
      if(f.belt){ px(c, X(-9), y + 5, 20 * d, 4, f.belt); px(c, X(5), y + 5, 4 * d, 4, "#facc15"); }
      if(f.chain){ for(let k = 0; k < 5; k++) px(c, X(2 - k * 2), y - 21 + k * 2, 3 * d, 2, "#facc15"); }
      if(f.tie){ ln(c, X(8), y - 19, X(7), y + 4, 3, "#090d16"); px(c, X(7), y - 14, 2 * d, 2, "#facc15"); px(c, X(7), y - 8, 2 * d, 2, "#facc15"); px(c, X(6), y - 2, 2 * d, 2, "#facc15"); }
      if(f.pins){ px(c, X(7), y - 16, 4 * d, 4, "#facc15"); px(c, X(0), y - 15, 3 * d, 3, "#fde047"); }
      if(f.vestBtns){ for(let b = 0; b < 3; b++){ px(c, X(4), y - 18 + b * 6, 3 * d, 3, "#facc15"); px(c, X(10), y - 18 + b * 6, 3 * d, 3, "#facc15"); } }
      if(f.pauldron){ poly(c, new Array([X(-12), y - 26], [X(6), y - 26], [X(5), y - 18], [X(-13), y - 18]), "#92400e"); px(c, X(-9), y - 25, 11 * d, 3, "#b45309"); }
      poly(c, new Array([X(-5), y - 19], [X(-25), y - 9], [X(-21), y - 3], [X(-1), y - 12]), f.sleeve || f.torsoDark);
      px(c, X(-26), y - 10, 6 * d, 6, f.glove || f.skinDark);
      poly(c, new Array([X(2), y - 40], [X(18), y - 39], [X(20), y - 31], [X(18), y - 24], [X(3), y - 23]), f.skin);
      poly(c, new Array([X(2), y - 39], [X(9), y - 39], [X(8), y - 23], [X(2), y - 23]), f.skinDark);
      px(c, X(14), y - 34, 4 * d, 2, "#090d16"); px(c, X(15), y - 32, 2 * d, 2, "#ffffff"); px(c, X(16), y - 32, 1 * d, 2, f.eye || "#090d16");
      px(c, X(14), y - 27, 4 * d, 1, "#7c2d12");
      if(f.kind === "jotaro"){
        poly(c, new Array([X(-7), y - 42], [X(6), y - 44], [X(4), y - 27], [X(-6), y - 30]), "#18181b");
        poly(c, new Array([X(-2), y - 45], [X(19), y - 44], [X(25), y - 37], [X(4), y - 37]), "#090d16");
        px(c, X(10), y - 43, 3 * d, 3, "#facc15"); px(c, X(15), y - 43, 3 * d, 3, "#eab308");
      } else if(f.kind === "josuke"){
        poly(c, new Array([X(-2), y - 44], [X(24), y - 48], [X(27), y - 39], [X(22), y - 36], [X(2), y - 37]), "#1e1b4b");
        poly(c, new Array([X(12), y - 47], [X(24), y - 47], [X(25), y - 41], [X(14), y - 40]), "#3730a3");
        poly(c, new Array([X(-3), y - 42], [X(5), y - 42], [X(4), y - 26], [X(-2), y - 28]), "#1e1b4b");
      } else if(f.kind === "jonathan"){
        poly(c, new Array([X(-8), y - 41], [X(4), y - 49], [X(13), y - 47], [X(21), y - 41], [X(6), y - 34], [X(2), y - 26], [X(-6), y - 30]), "#1d4ed8");
        poly(c, new Array([X(1), y - 47], [X(12), y - 46], [X(17), y - 41], [X(6), y - 37]), "#3b82f6");
      } else if(f.kind === "dio3"){
        poly(c, new Array([X(-9), y - 42], [X(3), y - 51], [X(14), y - 49], [X(21), y - 42], [X(5), y - 34], [X(1), y - 25], [X(-7), y - 29]), "#eab308");
        poly(c, new Array([X(0), y - 49], [X(13), y - 48], [X(17), y - 42], [X(6), y - 38]), "#fef08a");
        px(c, X(2), y - 39, 17 * d, 3, "#16a34a"); px(c, X(14), y - 40, 4 * d, 4, "#22c55e");
      } else if(f.kind === "kira"){
        poly(c, new Array([X(-4), y - 43], [X(18), y - 45], [X(21), y - 38], [X(17), y - 30], [X(15), y - 36], [X(3), y - 35], [X(1), y - 27], [X(-4), y - 31]), "#eab308");
        poly(c, new Array([X(2), y - 44], [X(17), y - 44], [X(18), y - 39], [X(4), y - 38]), "#fef08a");
      } else if(f.kind === "dio1"){
        poly(c, new Array([X(-9), y - 41], [X(4), y - 49], [X(15), y - 47], [X(20), y - 41], [X(4), y - 34], [X(-1), y - 25], [X(-8), y - 29]), "#eab308");
        poly(c, new Array([X(1), y - 47], [X(14), y - 46], [X(17), y - 41], [X(5), y - 38]), "#fef08a");
        ln(c, X(17), y - 33, X(52), y - 31, 2, "#f0abfc"); ln(c, X(17), y - 33, X(52), y - 31, 1, "#ffffff");
      }
      poly(c, new Array([X(4), y - 20], [X(35), y - 18], [X(35), y - 10], [X(4), y - 12]), f.sleeve || f.torso);
      px(c, X(6), y - 19, 27 * d, 3, f.sleeveHi || f.torso);
      px(c, X(34), y - 19, 9 * d, 9, f.glove || f.skin);
      poly(c, new Array([X(42), y - 23], [X(55), y - 14], [X(42), y - 5]), f.aura);
      poly(c, new Array([X(44), y - 19], [X(52), y - 14], [X(44), y - 9]), "#ffffff");
    });
  }

  const ROSTER_CLASH = new Array(
    { x: 112, y: 112, dir: 1, ph: 0.5, kind: "josuke", skin: "#f1c27d", skinDark: "#c68642", torso: "#312e81", torsoDark: "#1e1b4b", inner: "#facc15", pants: "#312e81", pantsHi: "#4338ca", pantsDark: "#1e1b4b", boots: "#090d16", pins: true, aura: "#f472b6", standCol: "rgba(56,189,248,0.45)" },
    { x: 96, y: 262, dir: 1, ph: 1.8, kind: "jonathan", skin: "#f1c27d", skinDark: "#c68642", torso: "#2563eb", torsoDark: "#1e3a8a", sleeve: "#f1c27d", sleeveHi: "#fde68a", glove: "#78350f", pants: "#94a3b8", pantsHi: "#cbd5e1", pantsDark: "#475569", boots: "#451a03", belt: "#dc2626", pauldron: true, aura: "#facc15" },
    { x: 192, y: 194, dir: 1, ph: 0.0, kind: "jotaro", skin: "#f1c27d", skinDark: "#c68642", torso: "#27272a", torsoDark: "#090d16", inner: "#52525b", cape: "#27272a", capeDark: "#090d16", pants: "#27272a", pantsHi: "#3f3f46", pantsDark: "#090d16", boots: "#090d16", belt: "#dc2626", chain: true, aura: "#c084fc", standCol: "rgba(168,85,247,0.50)" },
    { x: 528, y: 112, dir: -1, ph: 1.0, kind: "kira", skin: "#fde68a", skinDark: "#d97706", torso: "#a78bfa", torsoDark: "#6d28d9", inner: "#22c55e", sleeveHi: "#c4b5fd", tie: true, pants: "#8b5cf6", pantsHi: "#a78bfa", pantsDark: "#5b21b6", boots: "#1e1b4b", aura: "#fb7185", standCol: "rgba(244,114,182,0.45)" },
    { x: 544, y: 262, dir: -1, ph: 2.3, kind: "dio1", skin: "#fef3c7", skinDark: "#d97706", eye: "#ef4444", torso: "#78350f", torsoDark: "#451a03", sleeve: "#b91c1c", sleeveHi: "#ef4444", glove: "#451a03", scarf: true, vestBtns: true, pants: "#be123c", pantsHi: "#f43f5e", pantsDark: "#881337", boots: "#451a03", aura: "#e879f9" },
    { x: 448, y: 194, dir: -1, ph: 0.2, kind: "dio3", skin: "#fef3c7", skinDark: "#d97706", eye: "#ef4444", torso: "#eab308", torsoDark: "#a16207", sleeveHi: "#fde047", inner: "#18181b", pants: "#eab308", pantsHi: "#fde047", pantsDark: "#854d0e", boots: "#ca8a04", belt: "#16a34a", kneeHeart: true, aura: "#facc15", standCol: "rgba(250,204,21,0.50)" }
  );

  if(!document.getElementById("spv-px-font")){
    const lk = document.createElement("link"); lk.id = "spv-px-font"; lk.rel = "stylesheet";
    lk.href = "https://" + "fonts.googleapis" + ".com/css2?family=Press+Start+2P&display=swap";
    document.head.appendChild(lk);
  }
  function mountPixelTitle(){ const ov = document.getElementById("screen-title"); if(!ov || document.getElementById("spv-pixel-bg")) return; if(document.title !== "Stand Proud, JoJo") document.title = "Stand Proud, JoJo";
    ov.style.justifyContent = "space-between"; ov.style.padding = "22px 20px 26px";
    const h1 = ov.querySelector("h1");
    if(h1){
      h1.textContent = "STAND PROUD, JOJO";
      h1.style.cssText = "margin:6px 0 0;font-family:'Press Start 2P',monospace;font-size:clamp(22px,3.6vw,44px);line-height:1.25;letter-spacing:2px;color:#fef08a;background:none;-webkit-text-fill-color:#fef08a;text-shadow:4px 4px 0 #9a3412,-2px -2px 0 #090d16,2px -2px 0 #090d16,-2px 2px 0 #090d16,0 6px 0 #090d16;filter:none;";
    }
    const subTop = ov.querySelector("div");
    if(subTop && subTop.textContent.includes("BIZARRE")){
      subTop.style.fontFamily = "'Press Start 2P',monospace"; subTop.style.fontSize = "10px"; subTop.style.letterSpacing = "2px"; subTop.style.textShadow = "2px 2px 0 #090d16";
    }
    const btn = document.getElementById("spv-start-btn");
    if(btn){
      btn.style.cssText = "padding:14px 32px;font-family:'Press Start 2P',monospace;font-size:14px;color:#090d16;background:#facc15;border:4px solid #090d16;border-radius:0;cursor:pointer;box-shadow:0 -4px 0 #fef08a inset,0 4px 0 #ca8a04 inset,6px 6px 0 #090d16;";
    }
    const cv = document.createElement("canvas"); cv.id = "spv-pixel-bg"; cv.width = W; cv.height = H;
    cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;image-rendering:pixelated;z-index:0;pointer-events:none;";
    const topW = document.createElement("div"); topW.style.cssText = "position:relative;z-index:2;text-align:center;";
    const botW = document.createElement("div"); botW.style.cssText = "position:relative;z-index:2;text-align:center;";
    const kids = Array.from(ov.children);
    if(kids[0]) topW.appendChild(kids[0]); if(kids[1]) topW.appendChild(kids[1]);
    kids.slice(2).forEach(k => { if(k.tagName === "DIV" && k.textContent.includes("ENTER")){ k.style.fontFamily = "'Press Start 2P',monospace"; k.style.fontSize = "8px"; k.style.textShadow = "2px 2px 0 #090d16"; } botW.appendChild(k); });
    ov.innerHTML = ""; ov.append(cv, topW, botW);
        cv.style.pointerEvents = "auto";
    function toGrid(e){ const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
    function hitArrow(pt){ return maskSt.pull < 1 && pt.x > 308 && pt.x < 405 && pt.y > 158 && pt.y < 252; }
    function playDemonicWry(){ try{ const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return; const ac = new AC(); const t0 = ac.currentTime, dur = 1.35; const dst = ac.createWaveShaper(), cv0 = new Float32Array(256); for(let i=0;i<256;i++){ const x=i*2/256-1; cv0[i]=Math.tanh(x*3.5); } dst.curve = cv0; dst.connect(ac.destination); const o1 = ac.createOscillator(), o2 = ac.createOscillator(); const oSub = ac.createOscillator(), lfo = ac.createOscillator(); const lfoG = ac.createGain(), f1 = ac.createBiquadFilter(); const f2 = ac.createBiquadFilter(), mg = ac.createGain(); o1.type = "sawtooth"; o2.type = "square"; oSub.type = "sawtooth"; o1.frequency.setValueAtTime(210, t0); o1.frequency.exponentialRampToValueAtTime(640, t0+0.32); o1.frequency.linearRampToValueAtTime(560, t0+dur); o2.frequency.setValueAtTime(214, t0); o2.frequency.exponentialRampToValueAtTime(648, t0+0.32); o2.frequency.linearRampToValueAtTime(552, t0+dur); oSub.frequency.setValueAtTime(115, t0); oSub.frequency.exponentialRampToValueAtTime(155, t0+0.28); oSub.frequency.exponentialRampToValueAtTime(72, t0+dur); lfo.frequency.setValueAtTime(30, t0); lfo.frequency.linearRampToValueAtTime(9, t0+0.42); lfoG.gain.setValueAtTime(42, t0); lfoG.gain.exponentialRampToValueAtTime(12, t0+0.45); lfo.connect(lfoG); lfoG.connect(o1.frequency); f1.type = "bandpass"; f1.Q.value = 3.2; f1.frequency.setValueAtTime(340, t0); f1.frequency.exponentialRampToValueAtTime(2350, t0+0.3); f2.type = "lowpass"; f2.frequency.setValueAtTime(950, t0); mg.gain.setValueAtTime(0.01, t0); mg.gain.linearRampToValueAtTime(0.32, t0+0.08); mg.gain.setValueAtTime(0.28, t0+0.85); mg.gain.exponentialRampToValueAtTime(0.001, t0+dur); o1.connect(f1); o2.connect(f1); f1.connect(mg); oSub.connect(f2); f2.connect(mg); mg.connect(dst); o1.start(t0); o2.start(t0); oSub.start(t0); lfo.start(t0); o1.stop(t0+dur); o2.stop(t0+dur); oSub.stop(t0+dur); lfo.stop(t0+dur); }catch(e){} } function triggerRage(){ playDemonicWry();
      maskSt.pull = 1; maskSt.drag = false; maskSt.flash = 1;
      if(typeof HFTFAudio !== "undefined") try{ HFTFAudio.playSFX("wave"); }catch(e){}
      if(!maskSt.claimed && !localStorage.getItem("spv_mask_secret")){
        maskSt.claimed = true; localStorage.setItem("spv_mask_secret", "1");
        try{ const k = "jojo_meta_v1", m = JSON.parse(localStorage.getItem(k)||"{}"); m.arrows = (m.arrows||0) + 5; localStorage.setItem(k, JSON.stringify(m)); }catch(e){}
      }
    }
    cv.addEventListener("pointermove", e => {
      const pt = toGrid(e); cv.style.cursor = hitArrow(pt) ? "grab" : "default";
      if(maskSt.drag && maskSt.pull < 1){
        const d0 = ((pt.x - maskSt.sx) + (pt.y - maskSt.sy)) * 0.018;
        maskSt.pull = Math.max(0.15, Math.min(1, d0));
        if(maskSt.pull >= 1) triggerRage();
      }
    });
    cv.addEventListener("pointerdown", e => {
      const pt = toGrid(e); if(!hitArrow(pt)) return;
      e.stopPropagation();
      if(maskSt.pull >= 1) return;
      maskSt.drag = true; maskSt.sx = pt.x - maskSt.pull * 45; maskSt.sy = pt.y - maskSt.pull * 45;
      maskSt.pull = Math.min(1, maskSt.pull + 0.36);
      if(maskSt.pull >= 1) triggerRage();
    });
    window.addEventListener("pointerup", () => { if(maskSt.drag && maskSt.pull < 1){ maskSt.drag = false; } });
    const c = cv.getContext("2d"); c.imageSmoothingEnabled = false;
    function frame(now){
      if(!cv.isConnected) return;
      const t = now * 0.001;
      px(c, 0, 0, W, H, "#090612");
      poly(c, new Array([0, 0], [314, 0], [286, H], [0, H]), "#0f172a");
      poly(c, new Array([326, 0], [W, 0], [W, H], [298, H]), "#1b0b24");
      for(let s = 0; s < 22; s++){
        const sy = (s * 17 + Math.round(t * 36)) % H;
        px(c, 0, sy, 260 - (s % 5) * 22, 1, "rgba(56,189,248,0.18)");
        px(c, 380 + (s % 5) * 22, (H - sy) % H, 260, 1, "rgba(244,63,94,0.18)");
      }
      ln(c, 320, 0, 292, H, 6, "#78350f"); ln(c, 320, 0, 292, H, 3, "#facc15"); ln(c, 320, 0, 292, H, 1, "#ffffff");
      drawCenterMaskAndArrow(c, t);
      if(maskSt.pull >= 1){
        const ey = 169 + Math.round(Math.sin(t*9)*4);
        ln(c, 304, ey, 238, ey - 10 + Math.round(Math.sin(t*18)*4), 3, "#ef4444");
        ln(c, 304, ey, 238, ey - 10, 1, "#ffffff");
        ln(c, 336, ey, 402, ey - 10 + Math.round(Math.cos(t*18)*4), 3, "#ef4444");
        ln(c, 336, ey, 402, ey - 10, 1, "#ffffff");
        for(let f0 = 0; f0 < 18; f0++){
          const fx = 282 + ((f0 * 19 + Math.round(t * 23)) % 76), fy = 230 - ((Math.round(t * 55) + f0 * 17) % 120);
          px(c, fx, fy, 3, 5, f0 % 2 ? "#ef4444" : "#facc15");
        }
        const GLY = { W:["10001","10001","10101","10101","11011"], R:["11110","10001","11110","10100","10010"], Y:["10001","01010","00100","00100","00100"], "!":["00100","00100","00100","00000","00100"] }; px(c, 260, 93, 120, 15, "#080510"); px(c, 262, 95, 116, 11, "#dc2626"); "WRYYYYY!!".split("").forEach((ch, idx) => { const g = GLY[ch]; if(!g) return; for(let r=0;r<5;r++) for(let cl=0;cl<5;cl++) if(g[r][cl]==="1") px(c, 268+idx*12+cl*2, 97+r*1.5, 2, 2, "#fef08a"); });
        if(maskSt.flash > 0){ c.fillStyle = "rgba(239,68,68," + (maskSt.flash * 0.45).toFixed(2) + ")"; c.fillRect(0, 0, W, H); }
      } else if(maskSt.pull > 0){
        const PG = { P:["1110","1001","1110","1000","1000"], U:["1001","1001","1001","1001","1111"], L:["1000","1000","1000","1000","1111"], A:["0110","1001","1111","1001","1001"], R:["1110","1001","1110","1010","1001"], O:["0110","1001","1001","1001","0110"], W:["10001","10001","10101","10101","11011"], "!":["1","1","1","0","1"] }; let pxX = 310; "PULL ARROW!!".split("").forEach(ch => { if(ch===" "){ pxX+=5; return; } const g=PG[ch]; if(!g) return; for(let r=0;r<5;r++) for(let cl=0;cl<g[r].length;cl++) if(g[r][cl]==="1") px(c, pxX+cl*2, 250+r*2, 2, 2, "#fef08a"); pxX += g[0].length*2 + 2; });
      }
      ROSTER_CLASH.forEach(f => drawDetailedFighter(c, f, t));
      const gy = Math.round(Math.sin(t * 3.2) * 4);
      drawGlyphGo(c, 242, 62 + gy, 2, "#c084fc"); drawGlyphGo(c, 382, 66 - gy, 2, "#f472b6");
      drawGlyphGo(c, 248, 276 - gy, 2, "#a855f7"); drawGlyphGo(c, 376, 270 + gy, 2, "#fb7185");
      for(let sp = 0; sp < 14; sp++){
        const sx = 306 + Math.round(Math.sin(t * 9 + sp * 1.9) * 22), sy2 = 52 + sp * 20 + Math.round(Math.cos(t * 8 + sp) * 5);
        px(c, sx, sy2, 3, 3, "#080510"); px(c, sx, sy2, 2, 2, sp % 2 ? "#fef08a" : "#e879f9");
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(mountPixelTitle, 20));
  else setTimeout(mountPixelTitle, 20);
  const _ti = setInterval(() => { mountPixelTitle(); if(document.getElementById("spv-pixel-bg")) clearInterval(_ti); }, 120);
})();







