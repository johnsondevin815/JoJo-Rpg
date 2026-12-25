(function(){ if(typeof BOSS_ROSTER !== "undefined" && !BOSS_ROSTER.some(b => b.id === "p4_5")) BOSS_ROSTER.push({ id: "p4_5", part: 4, wave: 5, name: "Angelo (Aqua Necklace)", hp: 2250, dmg: 34, speed: 205, r: 28, color: "#38bdf8", weapon: "aqua_necklace" }); if(!BOSS_ROSTER.some(b => b.id === "p4_10")) BOSS_ROSTER.push({ id: "p4_10", part: 4, wave: 10, name: "Keicho Nijimura (Bad Company)", hp: 3100, dmg: 44, speed: 230, r: 27, color: "#15803d", weapon: "badcompany" }); if(!BOSS_ROSTER.some(b => b.id === "p4_15")) BOSS_ROSTER.push({ id: "p4_15", part: 4, wave: 15, name: "Akira Otoishi (Red Hot Chili Pepper)", hp: 3650, dmg: 48, speed: 315, r: 28, color: "#facc15", weapon: "rhcp" }); if(!BOSS_ROSTER.some(b => b.id === "p4_19")) BOSS_ROSTER.push({ id: "p4_19", part: 4, wave: 19, name: "Rohan Kishibe (Heaven's Door)", hp: 4150, dmg: 52, speed: 255, r: 26, color: "#10b981", weapon: "heavensdoor" }); if(!BOSS_ROSTER.some(b => b.id === "p4_20")) BOSS_ROSTER.push({ id: "p4_20", part: 4, wave: 20, name: "Yoshikage Kira (Killer Queen)", hp: 4850, dmg: 58, speed: 255, r: 26, color: "#f472b6", weapon: "killerqueen_boss", isFinal: true });
window.pickPart4StageFaction = function(st, arch){
  if(st === 2){
    if(Math.random() < 0.25){
      return arch === "sniper" ? "p4_rat_dart" : (arch === "heavy" ? "p4_surface_puppet" : (arch === "rusher" ? "p4_harvest_scout" : "p4_delinquent"));
    }
    return arch === "sniper" ? "p4_bc_infantry" : (arch === "heavy" ? "p4_bc_tank" : (arch === "rusher" ? "p4_bc_apache" : "p4_bc_para"));
  }
  if(st === 3){
    return arch === "sniper" ? "p4_port_spotter" : (arch === "heavy" ? "p4_surface_puppet" : (arch === "rusher" ? "p4_rhcp_spark" : "p4_port_thug"));
  }
  if(st === 4){
    return arch === "sniper" ? "p4_manga_inker" : (arch === "heavy" ? "p4_alley_voyeur" : (arch === "rusher" ? "p4_alley_spirit" : "p4_alley_voyeur"));
  }
  return arch === "sniper" ? "p4_rat_dart" : (arch === "heavy" ? "p4_surface_puppet" : (arch === "rusher" ? "p4_harvest_scout" : "p4_delinquent"));
};
window.PART4_ENEMY_META = {
  p4_delinquent: { name: "Morioh High Delinquent", role: "Brawler", hp: 112, dmg: 22, speed: 176, color: "#7c3aed" },
  p4_harvest_scout: { name: "Harvest Coin Swarmer", role: "Rusher", hp: 78, dmg: 18, speed: 226, color: "#eab308" },
  p4_surface_puppet: { name: "Surface Wooden Mannequin", role: "Heavy", hp: 188, dmg: 29, speed: 136, color: "#d97706" },
  p4_rat_dart: { name: "Bug-Eaten Ratt Turret", role: "Sniper", hp: 94, dmg: 23, speed: 164, color: "#4d5d46" },
  p4_bc_infantry: { name: "Bad Company Infantry", role: "Sniper", hp: 115, dmg: 24, speed: 175, color: "#15803d" },
  p4_bc_tank: { name: "Bad Company M1 Tank", role: "Heavy", hp: 240, dmg: 34, speed: 115, color: "#3f6212" },
  p4_bc_apache: { name: "Bad Company Apache", role: "Rusher", hp: 135, dmg: 26, speed: 220, color: "#365314" },
  p4_bc_para: { name: "Bad Company Paratrooper", role: "Brawler", hp: 145, dmg: 25, speed: 185, color: "#4d7c0f" },
  p4_rhcp_spark: { name: "RHCP Conduit Spark", role: "Rusher", hp: 105, dmg: 24, speed: 248, color: "#facc15" },
  p4_port_thug: { name: "Dockyard Stand Bruiser", role: "Brawler", hp: 158, dmg: 28, speed: 178, color: "#ea580c" },
  p4_port_spotter: { name: "Harbor Container Sniper", role: "Sniper", hp: 122, dmg: 27, speed: 168, color: "#0284c7" },
  p4_cheap_trick: { name: "Cheap Trick", role: "Rusher", hp: 999, dmg: 25, speed: 285, color: "#b08968" },
  p4_alley_voyeur: { name: "Curious Morioh Passerby", role: "Brawler", hp: 148, dmg: 24, speed: 192, color: "#0d9488" },
  p4_manga_inker: { name: "Heaven's Door Thrall", role: "Sniper", hp: 118, dmg: 26, speed: 172, color: "#f8fafc" },
  p4_alley_spirit: { name: "Restless Alley Wraith", role: "Rusher", hp: 112, dmg: 25, speed: 238, color: "#a855f7" }
};
window.applyPart4EnemyStats = function(en){
  const m = window.PART4_ENEMY_META[en && en.faction];
  if(!m) return;
  en.name = m.name; en.color = m.color;
  if(m.role === "Rusher") en.r = 15;
  else if(m.role === "Heavy") en.r = 23;
  else if(m.role === "Sniper") en.r = 17;
  const _stInfo = typeof getCurrentBgStageInfo === "function" ? getCurrentBgStageInfo() : { part: 4, stage: 1 };
  if(_stInfo.part === 4 && _stInfo.stage === 2){
    if(en.faction.startsWith("p4_bc_")){
      const indoorSpots = new Array(new Array(785, 365), new Array(815, 145), new Array(1025, 435), new Array(1235, 345), new Array(1110, 145), new Array(1245, 165));
      const sp = indoorSpots[Math.floor(Math.random() * indoorSpots.length)];
      en.x = sp[0] + (Math.random() - 0.5) * 48; en.y = sp[1] + (Math.random() - 0.5) * 36;
    } else {
      const outdoorSpots = new Array(new Array(110, 220), new Array(180, 460), new Array(275, 530), new Array(455, 485), new Array(555, 320), new Array(565, 545));
      const sp = outdoorSpots[Math.floor(Math.random() * outdoorSpots.length)];
      en.x = sp[0] + (Math.random() - 0.5) * 36; en.y = sp[1] + (Math.random() - 0.5) * 36;
    }
  } else if(_stInfo.part === 4 && _stInfo.stage === 3){
    const w3 = (typeof canvas !== "undefined" ? canvas.width : 1366), h3 = (typeof canvas !== "undefined" ? canvas.height : 768);
    const pierSpots = new Array(new Array(w3 * 0.14, h3 * 0.48), new Array(w3 * 0.36, h3 * 0.22), new Array(w3 * 0.38, h3 * 0.72), new Array(w3 * 0.62, h3 * 0.26), new Array(w3 * 0.64, h3 * 0.68), new Array(w3 * 0.70, h3 * 0.46));
    const sp = pierSpots[Math.floor(Math.random() * pierSpots.length)];
    en.x = sp[0] + (Math.random() - 0.5) * 38; en.y = sp[1] + (Math.random() - 0.5) * 32;
  } else if(_stInfo.part === 4 && _stInfo.stage === 4){
    const w4 = (typeof canvas !== "undefined" ? canvas.width : 1366), h4 = (typeof canvas !== "undefined" ? canvas.height : 768);
    const alleySpots = new Array(new Array(w4 * 0.30, h4 * 0.22), new Array(w4 * 0.32, h4 * 0.48), new Array(w4 * 0.34, h4 * 0.64), new Array(w4 * 0.52, h4 * 0.22), new Array(w4 * 0.68, h4 * 0.24), new Array(w4 * 0.82, h4 * 0.25));
    const sp = alleySpots[Math.floor(Math.random() * alleySpots.length)];
    en.x = sp[0] + (Math.random() - 0.5) * 32; en.y = sp[1] + (Math.random() - 0.5) * 28;
  }
};
window.firePart4SniperProjectile = function(en){
  const fc = en.faction || "", a = en.angle || 0, sx = en.x + Math.cos(a) * 24, sy = en.y + Math.sin(a) * 24;
  if(fc === "p4_rat_dart"){
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    state.effects.push({ type: "ring", x: sx, y: sy, r: 4, maxR: 22, color: "#a3e635", life: 0.2, maxLife: 0.2 });
    state.projectiles.push({ fromPlayer: false, shape: "ratt_dart", x: sx, y: sy, vx: Math.cos(a) * 860, vy: Math.sin(a) * 860, r: 6.5, dmg: en.dmg, color: "#84cc16", life: 1.05 });
  } else if(fc === "p4_port_spotter"){
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    state.effects.push({ type: "ring", x: sx, y: sy, r: 4, maxR: 24, color: "#38bdf8", life: 0.2, maxLife: 0.2 });
    state.projectiles.push({ fromPlayer: false, shape: "bc_tracer_bullet", x: sx, y: sy, vx: Math.cos(a) * 960, vy: Math.sin(a) * 960, r: 5.8, dmg: en.dmg, color: "#38bdf8", life: 1.05 });
  } else if(fc === "p4_bc_infantry"){
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    state.effects.push({ type: "ring", x: sx, y: sy, r: 3, maxR: 18, color: "#facc15", life: 0.16, maxLife: 0.16 });
    new Array(-0.06, 0, 0.06).forEach((off, idx) => {
      setTimeout(() => {
        if(!en || en.hp <= 0) return;
        const ba = (en.angle || a) + off;
        state.projectiles.push({ fromPlayer: false, x: en.x + Math.cos(ba)*24, y: en.y + Math.sin(ba)*24, shape: idx === 1 ? "bc_hellfire_missile" : "bc_tracer_bullet", vx: Math.cos(ba)*820, vy: Math.sin(ba)*820, r: idx === 1 ? 9.5 : 5.5, dmg: Math.round((en.dmg || 24) * 0.65), color: idx === 1 ? "#f97316" : "#facc15", life: 1.0 });
      }, idx * 75);
    });
  } else if(fc === "p4_bc_tank"){
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    state.effects.push({ type: "ring", x: sx, y: sy, r: 6, maxR: 28, color: "#f97316", life: 0.24, maxLife: 0.24 });
    state.projectiles.push({ fromPlayer: false, x: sx, y: sy, shape: "bc_tank_shell", vx: Math.cos(a)*680, vy: Math.sin(a)*680, r: 10, dmg: Math.round((en.dmg || 34) * 1.15), color: "#fb923c", life: 1.15 });
  }
};
window.initPart4StageProps = function(stage){
  if(typeof state === "undefined" || !state.props) return;
  const w = (typeof canvas !== "undefined" ? canvas.width : 1366), h = (typeof canvas !== "undefined" ? canvas.height : 768);
  state.props.length = 0;
  if(stage === 2){
    const pSpecs2 = {
      morioh_nijimura_planks: { r: 16, hp: 110, mass: 1.1, col: "#92400e", mat: "wood" },
      morioh_nijimura_vase: { r: 11, hp: 75, mass: 0.9, col: "#1e3a8a", mat: "stone" },
      morioh_nijimura_chabudai: { r: 20, hp: 190, mass: 2.2, col: "#5c2d16", mat: "wood" },
      morioh_nijimura_zabuton: { r: 12, hp: 85, mass: 0.8, col: "#312e81", mat: "wood" },
      morioh_nijimura_barrel: { r: 14, hp: 150, mass: 1.6, col: "#78350f", mat: "wood" },
      morioh_crate: { r: 17, hp: 160, mass: 1.4, col: "#92400e", mat: "wood" },
      morioh_pot: { r: 13, hp: 110, mass: 1.2, col: "#7c2d12", mat: "stone" },
      morioh_angelo_rock: { r: 34, hp: 999999, mass: 9999, col: "#94a3b8", mat: "stone" }
    };
    const addP2 = (kind, x, y, fix, rot) => {
      const sp = pSpecs2[kind] || pSpecs2.morioh_crate;
      const pr = { kind, x, y, r: sp.r, hp: sp.hp, maxHp: sp.hp, mass: sp.mass, fixed: !!fix, col: sp.col, mat: sp.mat, vx: 0, vy: 0, rot: rot || 0, vrot: 0, hitFlash: 0 };
      state.props.push(pr); return pr;
    };
    addP2("morioh_nijimura_vase", 692, 412, false, 0); addP2("morioh_nijimura_vase", 892, 302, false, 0);
    addP2("morioh_nijimura_planks", 865, 505, false, 0.25);
    addP2("morioh_nijimura_barrel", 735, 32, false, 0); addP2("morioh_nijimura_planks", 855, 45, false, -0.18);
    addP2("morioh_nijimura_vase", 1028, 302, false, 0); addP2("morioh_nijimura_planks", 965, 505, false, 0.12);
    addP2("morioh_nijimura_chabudai", 1245, 415, false, 0);
    addP2("morioh_nijimura_zabuton", 1245, 376, false, 0); addP2("morioh_nijimura_zabuton", 1245, 454, false, 0);
    addP2("morioh_nijimura_zabuton", 1202, 415, false, 0); addP2("morioh_nijimura_zabuton", 1288, 415, false, 0);
    addP2("morioh_nijimura_barrel", 1325, 505, false, 0); addP2("morioh_crate", 1292, 508, false, 0.14);
    addP2("morioh_nijimura_planks", 972, 228, false, -0.2); addP2("morioh_nijimura_planks", 1185, 232, false, 0.18);
    addP2("morioh_nijimura_barrel", 1325, 42, false, 0); addP2("morioh_nijimura_barrel", 1328, 76, false, 0);
    addP2("morioh_crate", 1322, 226, false, -0.1);
    addP2("morioh_pot", 482, 422, false, 0); addP2("morioh_pot", 482, 542, false, 0);
    addP2("morioh_angelo_rock", 535, 135, true, 0); addP2("morioh_crate", 545, 255, false, 0.12); addP2("morioh_barrel", 545, 575, false, 0);
    return;
  }
  const pSpecs = {
    morioh_port_container_teal: { r: 42, hp: 9999, mass: 28, col: "#0d9488", mat: "metal" },
    morioh_port_container_ochre: { r: 42, hp: 9999, mass: 28, col: "#d97706", mat: "metal" },
    morioh_port_forklift: { r: 32, hp: 650, mass: 18, col: "#eab308", mat: "metal" },
    morioh_port_truck: { r: 42, hp: 950, mass: 24, col: "#f8fafc", mat: "metal" },
    morioh_port_container_red: { r: 42, hp: 9999, mass: 28, col: "#b91c1c", mat: "metal" },
    morioh_port_container_blue: { r: 42, hp: 9999, mass: 28, col: "#1d4ed8", mat: "metal" },
    morioh_port_transformer: { r: 22, hp: 165, mass: 999, col: "#facc15", mat: "metal" },
    morioh_port_crate: { r: 21, hp: 145, mass: 1.5, col: "#b45309", mat: "wood" },
    morioh_port_drum: { r: 15, hp: 110, mass: 1.1, col: "#dc2626", mat: "metal" },
    morioh_alley_lantern: { r: 18, hp: 9999, mass: 999, col: "#facc15", mat: "stone" }, morioh_alley_bin: { r: 18, hp: 135, mass: 1.3, col: "#78350f", mat: "wood" }, morioh_alley_crate: { r: 20, hp: 145, mass: 1.5, col: "#d97706", mat: "wood" }, morioh_alley_bike: { r: 22, hp: 175, mass: 2.2, col: "#0284c7", mat: "metal" }, morioh_alley_ac_unit: { r: 20, hp: 190, mass: 3.0, col: "#94a3b8", mat: "metal" }, morioh_street_car: { r: 56, hp: 650, mass: 14.0, col: "#f8fafc", mat: "metal" }, morioh_ambulance: { r: 66, hp: 850, mass: 18.0, col: "#ffffff", mat: "metal" }, morioh_vending_machine: { r: 24, hp: 320, mass: 6.0, col: "#38bdf8", mat: "metal" }, morioh_utility_pole: { r: 15, hp: 400, mass: 10.0, col: "#94a3b8", mat: "stone" }, morioh_planter_box: { r: 22, hp: 210, mass: 3.5, col: "#15803d", mat: "wood" }, morioh_street_hydrant: { r: 14, hp: 160, mass: 4.0, col: "#ef4444", mat: "metal" },
    morioh_port_bollard: { r: 14, hp: 9999, mass: 999, col: "#334155", mat: "metal" },
    morioh_taxi: { r: 36, hp: 420, mass: 4.0, col: "#facc15", mat: "metal" }, morioh_bus: { r: 46, hp: 620, mass: 6.5, col: "#0d9488", mat: "metal" },
    morioh_scooter: { r: 16, hp: 165, mass: 1.4, col: "#38bdf8", mat: "metal" },
    morioh_vending: { r: 20, hp: 290, mass: 2.8, col: "#ef4444", mat: "metal" },
    morioh_trash: { r: 13, hp: 105, mass: 1.0, col: "#64748b", mat: "metal" },
    morioh_hydrant: { r: 12, hp: 160, mass: 999, col: "#dc2626", mat: "metal" },
    morioh_bench: { r: 19, hp: 185, mass: 1.7, col: "#b45309", mat: "wood" },
    morioh_bike: { r: 14, hp: 130, mass: 1.1, col: "#a855f7", mat: "metal" },
    morioh_lamp: { r: 10, hp: 190, mass: 999, col: "#fef9c3", mat: "metal" },
    morioh_shrub: { r: 21, hp: 240, mass: 999, col: "#15803d", mat: "wood" }
  };
  const addP = (kind, x, y, fix, rot) => {
    const sp = pSpecs[kind] || pSpecs.morioh_trash;
    const pr = { kind, x, y, r: sp.r, hp: sp.hp, maxHp: sp.hp, mass: sp.mass, fixed: !!fix, col: sp.col, mat: sp.mat, vx: 0, vy: 0, rot: rot || 0, vrot: 0, hitFlash: 0 };
    if(kind === "morioh_taxi" || kind === "morioh_scooter" || kind === "morioh_bus") pr.isKineticVeh = true;
    state.props.push(pr); return pr;
  };
  if(stage === 5){
    const wallBotY = 128, roadTopY = 204, roadBotY = h - 134;
    // Full-Scale 1:1 Morioh Vehicles (Japanese Commuter Sedan + Morioh Fire Dept Ambulance)
    addP("morioh_street_car", Math.round(w * 0.21), roadTopY + 46, true, 0.01);
    addP("morioh_ambulance", Math.round(w * 0.81), roadBotY - 50, true, Math.PI);
    // Relevant 1990s Morioh Sidewalk & Street Props (Vending Machine, Utility Poles, Garden Planters, Bike & Hydrant)
    addP("morioh_planter_box", Math.round(w * 0.28), wallBotY + 24, false, 0);
    addP("morioh_planter_box", Math.round(w * 0.40), wallBotY + 24, false, 0);
    addP("morioh_vending_machine", Math.round(w * 0.56), wallBotY + 24, true, 0);
    addP("morioh_alley_bike", Math.round(w * 0.65), wallBotY + 34, false, 0.06);
    addP("morioh_utility_pole", Math.round(w * 0.14), roadTopY - 12, true, 0);
    addP("morioh_utility_pole", Math.round(w * 0.74), roadTopY - 12, true, 0);
    addP("morioh_street_hydrant", Math.round(w * 0.47), roadTopY + 14, true, 0);
    return;
  }
  if(stage === 4){
    const owsonW = Math.round(w * 0.21), alleyR = Math.round(w * 0.43), midBldgR = Math.round(w * 0.72);
    const topWallY = 86, upperBendBot = Math.round(h * 0.44), streetTopY = h - 148;
    // Carved Stone Jizo Spirit Lanterns framing the Ghost Alley bends
    addP("morioh_alley_lantern", alleyR - 28, topWallY + 36, true, 0);
    addP("morioh_alley_lantern", midBldgR + 24, topWallY + 36, true, 0);
    // Parked Mamachari Commuter Bicycles along the OWSON & alley walls
    addP("morioh_alley_bike", owsonW + 64, topWallY + 135, false, 1.48);
    addP("morioh_alley_bike", Math.round(w * 0.86), topWallY + 48, false, 0.12);
    // Slatted Cedar Alley Bins, Manga Manuscript Crates & AC Condenser / Bottle Crates
    addP("morioh_alley_bin", owsonW + 62, streetTopY - 82, false, 0.08);
    addP("morioh_alley_bin", Math.round(w * 0.64), upperBendBot - 38, false, -0.10);
    addP("morioh_alley_crate", alleyR + 58, upperBendBot - 40, false, 0.06);
    addP("morioh_alley_crate", Math.round(w * 0.34), streetTopY + 30, false, -0.05);
    addP("morioh_alley_ac_unit", Math.round(w * 0.78), upperBendBot - 36, false, 0);
    addP("morioh_alley_ac_unit", Math.round(w * 0.64), streetTopY + 30, false, 0);
    return;
  }
  if(stage === 3){
    const seaX = Math.round(w * 0.78);
    const addRectP = (kind, x, y, hw, hh, rot) => {
      const sp = pSpecs[kind] || pSpecs.morioh_port_crate;
      state.props.push({ kind, x, y, r: sp.r, hw, hh, hp: sp.hp, maxHp: sp.hp, mass: sp.mass, fixed: false, col: sp.col, mat: sp.mat, vx: 0, vy: 0, rot: rot || 0, vrot: 0, hitFlash: 0 });
    };
    // 40ft Shipping Containers (full 268x86 rectangular barrier + heavy-movable!)
    addRectP("morioh_port_container_red", Math.round(w * 0.19), Math.round(h * 0.23), 134, 43, 0);
    addRectP("morioh_port_container_teal", Math.round(w * 0.19), Math.round(h * 0.36), 134, 43, 0);
    addRectP("morioh_port_container_blue", Math.round(w * 0.19), Math.round(h * 0.64), 134, 43, 0);
    addRectP("morioh_port_container_ochre", Math.round(w * 0.19), Math.round(h * 0.77), 134, 43, 0);
    // 18-Wheeler Semi-Truck & High-Detail Reach-Stacker Forklift (full rectangular barrier + heavy-movable!)
    addRectP("morioh_port_truck", Math.round(w * 0.50), Math.round(h * 0.46), 38, 154, 0);
    addRectP("morioh_port_forklift", Math.round(w * 0.34), Math.round(h * 0.32), 62, 34, 0);
    // 4 High-Voltage Harbor Transformer Boxes
    addP("morioh_port_transformer", 96, Math.round(h * 0.28), true, 0);
    addP("morioh_port_transformer", 96, Math.round(h * 0.70), true, 0);
    addP("morioh_port_transformer", seaX - 72, Math.round(h * 0.25), true, 0);
    addP("morioh_port_transformer", seaX - 72, Math.round(h * 0.72), true, 0);
    // Movable Wooden Cargo Crates, Steel Oil Drums & Quay Bollards
    addP("morioh_port_crate", Math.round(w * 0.34), Math.round(h * 0.66), false, 0.06);
    addP("morioh_port_crate", Math.round(w * 0.60), Math.round(h * 0.66), false, -0.05);
    addP("morioh_port_drum", Math.round(w * 0.36), Math.round(h * 0.48), false, 0);
    addP("morioh_port_drum", seaX - 56, Math.round(h * 0.48), false, 0);
    new Array(0.22, 0.40, 0.58, 0.76).forEach(yf => addP("morioh_port_bollard", seaX - 28, Math.round(h * yf), true, 0));
    return;
  }
  addP("morioh_taxi", w * 0.48 - 135, 294, false, 0); addP("morioh_bus", w * 0.48, 294, false, 0); addP("morioh_taxi", w * 0.48 + 135, 294, false, 0);
  addP("morioh_scooter", w * 0.48 - 205, 294, false, 0.05); addP("morioh_scooter", w * 0.48 + 205, 294, false, -0.05);
  addP("morioh_vending", 345, 255, false, 0); addP("morioh_vending", 405, 255, false, 0); addP("morioh_vending", w - 340, 255, false, 0);
  addP("morioh_trash", 455, 265, false, 0); addP("morioh_trash", w - 285, 265, false, 0);
  addP("morioh_hydrant", 255, 275, true, 0); addP("morioh_hydrant", w - 255, 275, true, 0);
  const pzX = Math.max(260, w * 0.22), pzY = Math.max(348, h * 0.47), pzW = Math.min(720, w - pzX - 145), pzH = Math.min(255, h - pzY - 120);
  addP("morioh_bench", pzX + pzW * 0.65, pzY + 34, false, 0); addP("morioh_bench", pzX + pzW * 0.35, pzY + pzH - 34, false, Math.PI);
  addP("morioh_bike", pzX + 46, pzY + pzH - 42, false, 0.4); addP("morioh_bike", pzX + pzW - 52, pzY + 46, false, -0.5);
  addP("morioh_lamp", pzX + 22, pzY + 22, true, 0); addP("morioh_lamp", pzX + pzW - 22, pzY + 22, true, 0);
  addP("morioh_lamp", pzX + 22, pzY + pzH - 22, true, 0); addP("morioh_lamp", pzX + pzW - 22, pzY + pzH - 22, true, 0);
  addP("morioh_shrub", 268, 256, true, 0); addP("morioh_shrub", 538, 256, true, 0); addP("morioh_shrub", w - 395, 256, true, 0); addP("morioh_shrub", pzX + pzW * 0.37, pzY + pzH * 0.53, true, 0); addP("morioh_shrub", pzX + pzW * 0.43, pzY + pzH * 0.49, true, 0); addP("morioh_shrub", pzX + pzW * 0.49, pzY + pzH * 0.53, true, 0); addP("morioh_shrub", pzX + pzW * 0.55, pzY + pzH * 0.49, true, 0);
};
window.drawPart4Prop = function(ctx, pr){
  const k = (pr && pr.kind) || "";
  if(!k.startsWith("morioh_")) return false;
  if(k === "morioh_street_car"){
    // True-Scale 1:1 1990s Japanese Morioh Sedan (156x74px — ~4.3x player width!)
    ctx.fillStyle = "rgba(15,23,42,0.38)"; ctx.beginPath(); ctx.roundRect(-75, -34, 156, 74, 14); ctx.fill();
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(-78, -37, 156, 74, 14); ctx.fill(); ctx.stroke();
    // Hood creases & trunk panel lines
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(34, -26); ctx.lineTo(70, -22); ctx.moveTo(34, 26); ctx.lineTo(70, 22); ctx.stroke();
    // Tinted front windshield & rear window
    ctx.fillStyle = "#334155"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(14, -30, 22, 60, 5); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-50, -28, 17, 56, 5); ctx.fill(); ctx.stroke();
    // Cabin roof + sunroof & side mirrors
    ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.roundRect(-30, -29, 41, 58, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#475569"; ctx.fillRect(-12, -16, 16, 32);
    ctx.fillStyle = "#f8fafc"; ctx.fillRect(22, -43, 7, 6); ctx.strokeRect(22, -43, 7, 6); ctx.fillRect(22, 37, 7, 6); ctx.strokeRect(22, 37, 7, 6);
    // Headlights & red taillights
    ctx.fillStyle = "#fef08a"; ctx.fillRect(72, -31, 6, 13); ctx.fillRect(72, 18, 6, 13);
    ctx.fillStyle = "#ef4444"; ctx.fillRect(-78, -31, 6, 13); ctx.fillRect(-78, 18, 6, 13);
    return true;
  } else if(k === "morioh_ambulance"){
    // True-Scale 1:1 Morioh Fire Department Ambulance (188x82px — white emergency van with crimson stripe & lightbars!)
    ctx.fillStyle = "rgba(15,23,42,0.42)"; ctx.beginPath(); ctx.roundRect(-91, -38, 188, 82, 12); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(-94, -41, 188, 82, 12); ctx.fill(); ctx.stroke();
    // Signature Morioh Fire Dept crimson side & roof trim stripes
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(-92, -39, 184, 7); ctx.fillRect(-92, 32, 184, 7);
    // Front cab windshield & twin rear ambulance door seam
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.roundRect(48, -32, 24, 64, 5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.8;
    ctx.strokeRect(-86, -30, 126, 60);
    ctx.beginPath(); ctx.moveTo(-94, 0); ctx.lineTo(-82, 0); ctx.stroke();
    // Red emergency cross emblem on roof & flashing red siren lightbars
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(-32, -5, 22, 10); ctx.fillRect(-26, -11, 10, 22);
    ctx.fillRect(36, -34, 9, 22); ctx.fillRect(36, 12, 9, 22);
    ctx.fillStyle = "#fef08a"; ctx.fillRect(88, -34, 6, 14); ctx.fillRect(88, 20, 6, 14);
    return true;
  } else if(k === "morioh_vending_machine"){
    // Japanese Street Drink Vending Machine (glowing display window, beverage rows & dispenser slot)
    ctx.fillStyle = "rgba(15,23,42,0.34)"; ctx.fillRect(-24, -14, 52, 34);
    ctx.fillStyle = "#0284c7"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.roundRect(-26, -17, 52, 34, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e0f2fe"; ctx.fillRect(-21, -12, 42, 16);
    new Array("#ef4444", "#22c55e", "#facc15", "#38bdf8", "#f97316").forEach((col, ci) => {
      ctx.fillStyle = col; ctx.fillRect(-18 + ci * 8, -9, 5, 10);
    });
    ctx.fillStyle = "#1e293b"; ctx.fillRect(-18, 7, 36, 6);
    return true;
  } else if(k === "morioh_utility_pole"){
    // Japanese Concrete Utility Pole with Cross-Arm & Transformer
    ctx.fillStyle = "rgba(15,23,42,0.32)"; ctx.beginPath(); ctx.arc(4, 4, 14, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 24); ctx.stroke();
    ctx.fillStyle = "#64748b"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6;
    ctx.fillRect(-14, -8, 12, 16); ctx.strokeRect(-14, -8, 12, 16);
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, 6.283); ctx.fill(); ctx.stroke();
    return true;
  } else if(k === "morioh_planter_box"){
    // Cedar & Terracotta Residential Garden Planter with Blooming Morioh Shrubs
    ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-28, -14, 56, 28, 4); ctx.fill(); ctx.stroke();
    new Array(-15, 0, 15).forEach((bx, bi) => {
      ctx.fillStyle = bi === 1 ? "#16a34a" : "#15803d";
      ctx.beginPath(); ctx.arc(bx, 0, 10, 0, 6.283); ctx.fill();
      ctx.fillStyle = bi === 1 ? "#f472b6" : "#facc15";
      ctx.beginPath(); ctx.arc(bx - 2, -2, 3.2, 0, 6.283); ctx.arc(bx + 3, 2, 2.8, 0, 6.283); ctx.fill();
    });
    return true;
  } else if(k === "morioh_street_hydrant"){
    ctx.fillStyle = "#dc2626"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 11, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(0, 0, 7, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(0, 0, 3, 0, 6.283); ctx.fill();
    return true;
  } else if(k === "morioh_alley_lantern"){ const lg = ctx.createRadialGradient(0, 0, 3, 0, 0, 28); lg.addColorStop(0, "rgba(254,240,138,0.28)"); lg.addColorStop(1, "rgba(250,204,21,0)");
    ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(0, 0, 28, 0, 6.283); ctx.fill();
    // Stepped granite plinth, carved wooden talisman post, warm paper lantern & mossy stone cap
    ctx.fillStyle = "#57534e"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.roundRect(-15, -15, 30, 30, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#78716c"; ctx.beginPath(); ctx.roundRect(-11, -11, 22, 22, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fef08a"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, 0, 6.2, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ef4444"; ctx.fillRect(-2, -13, 4, 4);
    ctx.fillStyle = "rgba(63,98,18,0.55)"; ctx.beginPath(); ctx.arc(-8, 7, 3.5, 0, 6.283); ctx.fill();
    return true;
  } else if(k === "morioh_alley_bin"){
    // Slatted cedar-wood Morioh trash bin with iron hoops, hinged lid & tied refuse bag
    ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(0, 0, 17.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.3;
    for(let a = 0; a < 6.283; a += 0.785){ ctx.beginPath(); ctx.moveTo(Math.cos(a)*8, Math.sin(a)*8); ctx.lineTo(Math.cos(a)*16.5, Math.sin(a)*16.5); ctx.stroke(); }
    ctx.fillStyle = "#92400e"; ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(3, -2, 5.2, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.stroke();
    return true;
  } else if(k === "morioh_alley_crate"){
    // Rohan's Spilled Pink Dark Boy Manga Manuscript Crate + Scattered Inked Pages
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.1;
    ctx.save(); ctx.translate(-14, 14); ctx.rotate(-0.35); ctx.fillRect(-6, -8, 12, 16); ctx.strokeRect(-6, -8, 12, 16); ctx.restore();
    ctx.save(); ctx.translate(15, -13); ctx.rotate(0.42); ctx.fillRect(-6, -8, 12, 16); ctx.strokeRect(-6, -8, 12, 16); ctx.restore();
    ctx.fillStyle = "#d97706"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.0;
    ctx.fillRect(-18, -18, 36, 36); ctx.strokeRect(-18, -18, 36, 36);
    ctx.fillStyle = "#b45309"; ctx.fillRect(-14, -14, 28, 28); ctx.strokeRect(-14, -14, 28, 28);
    ctx.strokeStyle = "#78350f"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(14, 14); ctx.stroke();
    // Stacked white manga manuscript sheets & ink bottle inside open crate
    ctx.fillStyle = "#ffffff"; ctx.fillRect(-9, -8, 14, 11); ctx.strokeRect(-9, -8, 14, 11);
    ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(7, 6, 3.2, 0, 6.283); ctx.fill();
    return true;
  } else if(k === "morioh_alley_bike"){
    // Detailed Top-Down Japanese Mamachari Commuter Bicycle (Wheels, Wire Basket, Frame, Handlebars & Saddle)
    ctx.fillStyle = "#18181b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-24, -2.5, 13, 5, 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(11, -2.5, 13, 5, 2); ctx.fill(); ctx.stroke();
    // Steel step-through frame & rear cargo rack
    ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 3.2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-17, 0); ctx.lineTo(15, 0); ctx.stroke();
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.6; ctx.strokeRect(-22, -4.5, 9, 9);
    // Front wire grocery basket with baguettes/groceries
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
    ctx.fillRect(15, -6.5, 8, 13); ctx.strokeRect(15, -6.5, 8, 13);
    ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(19, -2, 2.6, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(19, 2.5, 2.4, 0, 6.283); ctx.fill();
    // Swept chrome handlebars & black leather saddle
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(10, -11); ctx.quadraticCurveTo(13, 0, 10, 11); ctx.stroke();
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.ellipse(-5, 0, 5.5, 3.6, 0, 0, 6.283); ctx.fill();
    return true;
  } else if(k === "morioh_alley_ac_unit"){
    // Alley Outdoor AC Condenser Unit + Blue Japanese Bottle Crate
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.9;
    ctx.fillRect(-18, -12, 24, 24); ctx.strokeRect(-18, -12, 24, 24);
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.arc(-6, 0, 8, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(1, 0); ctx.moveTo(-6, -7); ctx.lineTo(-6, 7); ctx.stroke();
    // Adjacent blue plastic Japanese bottle crate
    ctx.fillStyle = "#2563eb"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.fillRect(8, -10, 12, 20); ctx.strokeRect(8, -10, 12, 20);
    ctx.fillStyle = "#93c5fd";
    new Array(-6, 0, 6).forEach(by => { ctx.beginPath(); ctx.arc(14, by, 2.0, 0, 6.283); ctx.fill(); });
    return true;
  } else if(k.startsWith("morioh_port_container_")){ ctx.save(); ctx.scale(1.29, 1.30);
    const pal = k.endsWith("red") ? new Array("#f87171","#dc2626","#991b1b","#7f1d1d") : k.endsWith("blue") ? new Array("#60a5fa","#2563eb","#1d4ed8","#1e3a8a") : k.endsWith("teal") ? new Array("#2dd4bf","#0d9488","#0f766e","#115e59") : new Array("#fbbf24","#d97706","#b45309","#78350f");
    ctx.fillStyle = "rgba(28,25,23,0.34)"; ctx.beginPath(); ctx.roundRect(-98, -26, 210, 68, 4); ctx.fill();
    const cg = ctx.createLinearGradient(-104, -33, 104, 33);
    cg.addColorStop(0, pal[0]); cg.addColorStop(0.55, pal[1]); cg.addColorStop(1, pal[2]);
    ctx.fillStyle = cg; ctx.strokeStyle = "#18181b"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(-104, -33, 208, 66, 3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#18181b"; ctx.lineWidth = 1.6; ctx.strokeRect(-96, -26, 192, 52);
    for(let rx = -90; rx <= 90; rx += 8){
      ctx.strokeStyle = pal[0]; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(rx, -25); ctx.lineTo(rx, 25); ctx.stroke();
      ctx.strokeStyle = "rgba(9,13,22,0.48)"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(rx + 3, -25); ctx.lineTo(rx + 3, 25); ctx.stroke();
    }
    ctx.strokeStyle = "#18181b"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-36, -33); ctx.lineTo(-36, 33); ctx.moveTo(36, -33); ctx.lineTo(36, 33); ctx.stroke();
    ctx.fillStyle = "#090d16"; ctx.fillRect(-52, 29, 14, 4); ctx.fillRect(38, 29, 14, 4);
    ctx.fillStyle = "#e4e4e7"; ctx.fillRect(97, -18, 3, 36); ctx.fillRect(101, -18, 3, 36);
    ctx.fillStyle = "#d4d4d8"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
    new Array(new Array(-103,-32), new Array(95,-32), new Array(-103,24), new Array(95,24)).forEach(c => { ctx.fillRect(c[0], c[1], 8, 8); ctx.strokeRect(c[0], c[1], 8, 8); });
    ctx.restore(); return true;
  } else if(k === "morioh_port_forklift"){
    ctx.save(); ctx.scale(1.42, 1.42);
    // Directional concrete drop shadow
    ctx.fillStyle = "rgba(28,25,23,0.34)"; ctx.beginPath(); ctx.roundRect(-41, -21, 90, 48, 6); ctx.fill();
    // 4 Heavy Rubber Tires + Yellow Wheel Hubs
    ctx.fillStyle = "#18181b";
    new Array(new Array(-34, -27), new Array(8, -27), new Array(-34, 22), new Array(8, 22)).forEach(t2 => {
      ctx.beginPath(); ctx.roundRect(t2[0], t2[1], 16, 5, 2); ctx.fill();
      ctx.fillStyle = "#facc15"; ctx.fillRect(t2[0] + 5, t2[1] + 1, 6, 3); ctx.fillStyle = "#18181b";
    });
    // Tapered Steel Forks, Mast Cross-Carriage & Twin Hydraulic Cylinders
    ctx.fillStyle = "#334155"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.6;
    ctx.fillRect(21, -20, 6, 40); ctx.strokeRect(21, -20, 6, 40);
    ctx.fillStyle = "#64748b";
    ctx.beginPath(); ctx.moveTo(27, -16); ctx.lineTo(56, -14); ctx.lineTo(56, -10); ctx.lineTo(27, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(27, 16); ctx.lineTo(56, 14); ctx.lineTo(56, 10); ctx.lineTo(27, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(19, -15, 4, 5); ctx.fillRect(19, 10, 4, 5);
    // Main Industrial Yellow Chassis with Shading
    const fkG = ctx.createLinearGradient(-44, -23, 22, 23);
    fkG.addColorStop(0, "#facc15"); fkG.addColorStop(0.55, "#eab308"); fkG.addColorStop(1, "#ca8a04");
    ctx.fillStyle = fkG; ctx.strokeStyle = "#18181b"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.roundRect(-44, -23, 66, 46, 5); ctx.fill(); ctx.stroke();
    // Heavy Cast-Iron Counterweight & Engine Ventilation Louvers
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.roundRect(-45, -20, 14, 40, 3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.5;
    for(let ly = -14; ly <= 14; ly += 5.5){ ctx.beginPath(); ctx.moveTo(-27, ly); ctx.lineTo(-19, ly); ctx.stroke(); }
    // Glass Operator Cab, Driver Seat, Steering Wheel & Overhead Steel ROPS Cage
    ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-16, -16, 28, 32, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#334155"; ctx.fillRect(-13, -9, 9, 18);
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(4, 0, 4.5, 0, 6.283); ctx.stroke();
    ctx.fillStyle = "rgba(186,230,253,0.45)"; ctx.fillRect(6, -13, 5, 26);
    ctx.strokeStyle = "#18181b"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(10, -8); ctx.moveTo(-14, 0); ctx.lineTo(10, 0); ctx.moveTo(-14, 8); ctx.lineTo(10, 8); ctx.stroke();
    // Amber Roof Beacon Light
    ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(-6, -12, 2.8, 0, 6.283); ctx.fill();
    ctx.restore();
    return true;
  } else if(k === "morioh_port_truck"){ ctx.save(); ctx.scale(1.34, 1.32);
    ctx.fillStyle = "rgba(28,25,23,0.36)"; ctx.beginPath(); ctx.roundRect(-24, -112, 62, 236, 6); ctx.fill();
    ctx.fillStyle = "#18181b";
    new Array(62, 86, -28, -50, -96).forEach(ty => { ctx.fillRect(-33, ty - 7, 5, 14); ctx.fillRect(28, ty - 7, 5, 14); });
    const trG = ctx.createLinearGradient(-30, -58, 30, 116);
    trG.addColorStop(0, "#ffffff"); trG.addColorStop(0.6, "#e2e8f0"); trG.addColorStop(1, "#cbd5e1");
    ctx.fillStyle = trG; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(-30, -58, 60, 174, 3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(71,85,105,0.28)"; ctx.lineWidth = 1.4;
    for(let ry = -48; ry <= 106; ry += 10){ ctx.beginPath(); ctx.moveTo(-27, ry); ctx.lineTo(27, ry); ctx.stroke(); }
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.0; ctx.strokeRect(-26, -54, 52, 166);
    ctx.fillStyle = "#334155"; ctx.fillRect(-26, 115, 52, 4);
    ctx.fillStyle = "#1e293b"; ctx.fillRect(-18, -66, 36, 10);
    const cabG = ctx.createLinearGradient(-28, -118, 28, -62);
    cabG.addColorStop(0, "#3b82f6"); cabG.addColorStop(0.55, "#1d4ed8"); cabG.addColorStop(1, "#1e3a8a");
    ctx.fillStyle = cabG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(-28, -118, 56, 56, 8); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#93c5fd"; ctx.lineWidth = 1.6; ctx.strokeRect(-21, -96, 42, 26);
    ctx.fillStyle = "#e4e4e7"; ctx.beginPath(); ctx.arc(-28, -68, 3.5, 0, 6.283); ctx.arc(28, -68, 3.5, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#18181b"; ctx.fillRect(-35, -104, 7, 3.5); ctx.fillRect(28, -104, 7, 3.5);
    ctx.fillStyle = "#bae6fd"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-22, -113, 44, 13, 3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -113); ctx.lineTo(0, -100); ctx.stroke();
    ctx.fillStyle = "#fef08a"; ctx.fillRect(-24, -119, 8, 3); ctx.fillRect(16, -119, 8, 3);
    ctx.restore(); return true;
  } else if(k === "morioh_port_transformer"){
    ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.beginPath(); ctx.roundRect(-24, -20, 52, 44, 5); ctx.fill();
    ctx.fillStyle = "#475569"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(-26, -22, 52, 44, 5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6; ctx.strokeRect(-20, -16, 40, 32);
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.moveTo(-2, -12); ctx.lineTo(-10, 1); ctx.lineTo(-1, 1); ctx.lineTo(-5, 13); ctx.lineTo(10, -1); ctx.lineTo(1, -1); ctx.closePath(); ctx.fill();
    const pulse = 0.35 + 0.35 * Math.sin(performance.now() * 0.01 + pr.x);
    ctx.strokeStyle = `rgba(250,204,21,${pulse})`; ctx.lineWidth = 2.4; ctx.strokeRect(-29, -25, 58, 50);
    return true;
  } else if(k === "morioh_port_crate"){
    ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.fillRect(-24, -24, 52, 52);
    ctx.fillStyle = "#b45309"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.2;
    ctx.fillRect(-26, -26, 52, 52); ctx.strokeRect(-26, -26, 52, 52);
    ctx.strokeStyle = "#78350f"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-24, -24); ctx.lineTo(24, 24); ctx.moveTo(24, -24); ctx.lineTo(-24, 24); ctx.stroke();
    ctx.strokeStyle = "#d97706"; ctx.lineWidth = 1.8; ctx.strokeRect(-20, -20, 40, 40);
    return true;
  } else if(k === "morioh_port_drum"){
    ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.beginPath(); ctx.arc(2, 3, 17, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#dc2626"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 0, 17, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#fca5a5"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, 0, 11, 0, 6.283); ctx.stroke();
    return true;
  } else if(k === "morioh_port_bollard"){
    ctx.fillStyle = "rgba(0,0,0,0.40)"; ctx.beginPath(); ctx.arc(2, 3, 15, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, 0, 15, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#a8a29e"; ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, 6.283); ctx.fill(); ctx.stroke();
    return true;
  } else if(k === "morioh_angelo_rock"){
    const p = typeof state !== "undefined" ? state.player : null;
    if(p && Math.hypot(p.x - pr.x, p.y - pr.y) < 92 && (!pr._yoCd || performance.now() - pr._yoCd > 4200)){
      pr._yoCd = performance.now();
      if(typeof addFloatingText === "function") addFloatingText(pr.x, pr.y - 42, "YO, ANGELO! 🗿", "#e2e8f0");
    }
    const rkG = ctx.createRadialGradient(-8, -12, 4, 0, 0, 38);
    rkG.addColorStop(0, "#f1f5f9"); rkG.addColorStop(0.5, "#94a3b8"); rkG.addColorStop(1, "#334155");
    ctx.fillStyle = rkG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-12, -33); ctx.lineTo(4, -36); ctx.lineTo(17, -26); ctx.lineTo(25, -14);
    ctx.lineTo(31, 4); ctx.lineTo(37, 22); ctx.lineTo(24, 30); ctx.lineTo(-24, 30);
    ctx.lineTo(-37, 22); ctx.lineTo(-30, 3); ctx.lineTo(-24, -15); ctx.lineTo(-18, -26);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(15, 23, 42, 0.38)";
    ctx.beginPath(); ctx.ellipse(-13, -7, 10, 8, -0.25, 0, 6.283); ctx.ellipse(13, -7, 10, 8, 0.25, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-22, -14); ctx.quadraticCurveTo(-11, -19, -4, -10); ctx.moveTo(22, -14); ctx.quadraticCurveTo(11, -19, 4, -10); ctx.stroke();
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-3, -10); ctx.lineTo(-6, 5); ctx.quadraticCurveTo(0, 8, 6, 5); ctx.lineTo(3, -10); ctx.stroke();
    ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-18, 17); ctx.quadraticCurveTo(0, 10, 18, 17); ctx.stroke();
    new Array(-12, 12).forEach(ex => {
      ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(ex, -8, 4.4, 3.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(ex, -8, 1.3, 0, 6.283); ctx.fill();
    });
    return true;
  }
  if(k === "morioh_nijimura_planks"){
    new Array(new Array(-0.36, -2.5, "#78350f"), new Array(0.28, 2.5, "#92400e"), new Array(-0.04, 0, "#b45309")).forEach(pl => {
      ctx.save(); ctx.translate(0, pl[1]); ctx.rotate(pl[0]);
      ctx.fillStyle = pl[2]; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-21, -4.2, 42, 8.4, 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#451a03"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(-17, -1.6); ctx.lineTo(15, -1.6); ctx.moveTo(-13, 1.8); ctx.lineTo(18, 1.8); ctx.stroke();
      ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(-16.5, 0, 1.3, 0, 6.283); ctx.arc(16.5, 0, 1.3, 0, 6.283); ctx.fill();
      ctx.restore();
    });
    return true;
  }
  if(k === "morioh_nijimura_vase"){
    const vg = ctx.createRadialGradient(-4, -4, 2, 0, 0, 13);
    vg.addColorStop(0, "#bae6fd"); vg.addColorStop(0.45, "#1d4ed8"); vg.addColorStop(1, "#090d16");
    ctx.fillStyle = vg; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, 0, 8.5, 0, 6.283); ctx.stroke();
    ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, 6.283); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.beginPath(); ctx.ellipse(-4.5, -4.5, 3.4, 1.8, -0.6, 0, 6.283); ctx.fill();
    return true;
  }
  if(k === "morioh_nijimura_chabudai"){
    const tg = ctx.createLinearGradient(-26, -18, 26, 18);
    tg.addColorStop(0, "#92400e"); tg.addColorStop(0.5, "#5c2d16"); tg.addColorStop(1, "#3b1f0e");
    ctx.fillStyle = tg; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.roundRect(-27, -19, 54, 38, 6); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#d97706"; ctx.lineWidth = 1.2; ctx.strokeRect(-22, -14, 44, 28);
    ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(-9, -3, 5.4, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#92400e"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-14, -6); ctx.lineTo(-19, -9); ctx.stroke();
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.arc(8, -5, 3.6, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(10, 6, 3.6, 0, 6.283); ctx.fill(); ctx.stroke();
    return true;
  }
  if(k === "morioh_nijimura_zabuton"){
    const zg = ctx.createRadialGradient(-3, -3, 2, 0, 0, 16);
    zg.addColorStop(0, "#6366f1"); zg.addColorStop(0.6, "#312e81"); zg.addColorStop(1, "#1e1b4b");
    ctx.fillStyle = zg; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-13.5, -13.5, 27, 27, 5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#818cf8"; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(-9, -9); ctx.lineTo(9, 9); ctx.moveTo(9, -9); ctx.lineTo(-9, 9); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, 6.283); ctx.fill();
    return true;
  }
  if(k === "morioh_nijimura_barrel"){
    const bg = ctx.createRadialGradient(-4, -4, 2, 0, 0, 15);
    bg.addColorStop(0, "#b45309"); bg.addColorStop(0.65, "#78350f"); bg.addColorStop(1, "#451a03");
    ctx.fillStyle = bg; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 15, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, 0, 11.5, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = "#3b1f0e"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-10, -4); ctx.lineTo(10, -4); ctx.moveTo(-11, 0); ctx.lineTo(11, 0); ctx.moveTo(-10, 4); ctx.lineTo(10, 4); ctx.stroke();
    ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.arc(5, -5, 2.1, 0, 6.283); ctx.fill();
    return true;
  }
  if(k === "morioh_crate"){
    const cg = ctx.createLinearGradient(-15, -15, 15, 15);
    cg.addColorStop(0, "#b45309"); cg.addColorStop(1, "#78350f");
    ctx.fillStyle = cg; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-16, -16, 32, 32, 3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-13, -13); ctx.lineTo(13, 13); ctx.moveTo(13, -13); ctx.lineTo(-13, 13); ctx.stroke();
    ctx.strokeStyle = "#d97706"; ctx.lineWidth = 1.4; ctx.strokeRect(-12, -12, 24, 24);
    return true;
  }
  if(k === "morioh_pot"){
    const pg = ctx.createRadialGradient(-3, -3, 2, 0, 0, 12);
    pg.addColorStop(0, "#c2410c"); pg.addColorStop(1, "#431407");
    ctx.fillStyle = pg; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#134e4a"; ctx.beginPath(); ctx.arc(0, 0, 8, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#2dd4bf"; ctx.beginPath(); ctx.arc(-2.5, -2.5, 3.5, 0, 6.283); ctx.fill();
    return true;
  }
  if(k === "morioh_taxi"){
    ctx.fillStyle = "#090d16"; ctx.fillRect(-32, -25, 14, 4); ctx.fillRect(18, -25, 14, 4); ctx.fillRect(-32, 21, 14, 4); ctx.fillRect(18, 21, 14, 4);
    const txG = ctx.createLinearGradient(-44, -23, 44, 23);
    txG.addColorStop(0, "#fde047"); txG.addColorStop(0.55, "#facc15"); txG.addColorStop(1, "#ca8a04");
    ctx.fillStyle = txG; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.roundRect(-44, -23, 88, 46, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.4;
    ctx.fillRect(8, -26, 5, 3.5); ctx.strokeRect(8, -26, 5, 3.5); ctx.fillRect(8, 22.5, 5, 3.5); ctx.strokeRect(8, 22.5, 5, 3.5);
    ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.roundRect(-24, -19, 48, 38, 5); ctx.fill();
    const glG = ctx.createLinearGradient(-22, -17, 22, 17);
    glG.addColorStop(0, "#bae6fd"); glG.addColorStop(0.5, "#38bdf8"); glG.addColorStop(1, "#0284c7");
    ctx.fillStyle = glG; ctx.fillRect(-22, -17, 11, 34); ctx.fillRect(11, -17, 11, 34);
    ctx.fillStyle = "#fef9c3"; ctx.fillRect(-9, -17, 18, 34);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.2; ctx.fillRect(-3, -7, 6, 14); ctx.strokeRect(-3, -7, 6, 14);
    ctx.fillStyle = "#ef4444"; ctx.fillRect(-44, -19, 3.5, 8); ctx.fillRect(-44, 11, 3.5, 8);
    ctx.fillStyle = "#fef9c3"; ctx.fillRect(40.5, -19, 3.5, 8); ctx.fillRect(40.5, 11, 3.5, 8);
    return true;
  }
  if(k === "morioh_bus"){
    ctx.fillStyle = "#090d16"; ctx.fillRect(-48, -28, 18, 4); ctx.fillRect(32, -28, 18, 4); ctx.fillRect(-48, 24, 18, 4); ctx.fillRect(32, 24, 18, 4);
    const bsG = ctx.createLinearGradient(-68, -26, 68, 26);
    bsG.addColorStop(0, "#14b8a6"); bsG.addColorStop(0.5, "#0d9488"); bsG.addColorStop(1, "#115e59");
    ctx.fillStyle = bsG; ctx.strokeStyle = "#042f2e"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(-68, -26, 136, 52, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fef3c7"; ctx.fillRect(-62, -22, 124, 44);
    ctx.fillStyle = "#38bdf8"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(50, -21, 14, 42, 4); ctx.fill(); ctx.stroke();
    new Array(-48, -24, 0, 24).forEach(wx => { ctx.fillRect(wx, -25, 18, 4); ctx.fillRect(wx, 21, 18, 4); });
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
    ctx.fillRect(-36, -13, 24, 26); ctx.strokeRect(-36, -13, 24, 26);
    ctx.fillRect(6, -13, 24, 26); ctx.strokeRect(6, -13, 24, 26);
    ctx.fillStyle = "#ef4444"; ctx.fillRect(-68, -21, 4, 9); ctx.fillRect(-68, 12, 4, 9);
    ctx.fillStyle = "#fef9c3"; ctx.fillRect(64, -21, 4, 9); ctx.fillRect(64, 12, 4, 9);
    return true;
  }
  if(k === "morioh_scooter"){
    const scG = ctx.createLinearGradient(-18, -8, 18, 8);
    scG.addColorStop(0, "#7dd3fc"); scG.addColorStop(0.5, "#0284c7"); scG.addColorStop(1, "#0369a1");
    ctx.fillStyle = scG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.roundRect(-18, -8, 36, 16, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.roundRect(-8, -5.5, 13, 11, 3); ctx.fill();
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(10, -10); ctx.lineTo(10, 10); ctx.stroke();
    ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.arc(17, 0, 2.5, 0, 6.283); ctx.fill();
    return true;
  }
  if(k === "morioh_vending"){
    const vnG = ctx.createLinearGradient(-19, -19, 19, 19);
    vnG.addColorStop(0, "#f87171"); vnG.addColorStop(0.5, "#dc2626"); vnG.addColorStop(1, "#7f1d1d");
    ctx.fillStyle = vnG; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-19, -19, 38, 38, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.2;
    ctx.fillRect(-13, -14, 26, 16); ctx.strokeRect(-13, -14, 26, 16);
    new Array(-9, -3, 3, 9).forEach((cx, i) => { ctx.fillStyle = i % 2 === 0 ? "#ef4444" : "#22c55e"; ctx.fillRect(cx - 2, -11, 4, 4); ctx.fillRect(cx - 2, -5, 4, 4); });
    ctx.fillStyle = "#0f172a"; ctx.fillRect(-13, 5, 26, 9);
    return true;
  }
  if(k === "morioh_trash"){
    const trG = ctx.createRadialGradient(-3, -3, 2, 0, 0, 13);
    trG.addColorStop(0, "#cbd5e1"); trG.addColorStop(0.6, "#64748b"); trG.addColorStop(1, "#1e293b");
    ctx.fillStyle = trG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, 6.283); ctx.stroke();
    ctx.fillStyle = "#0f172a"; ctx.fillRect(-4, -1.5, 8, 3);
    return true;
  }
  if(k === "morioh_hydrant"){
    const hyG = ctx.createRadialGradient(-3, -3, 2, 0, 0, 11);
    hyG.addColorStop(0, "#f87171"); hyG.addColorStop(0.6, "#dc2626"); hyG.addColorStop(1, "#7f1d1d");
    ctx.fillStyle = hyG; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 10.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(0, 0, 4.6, 0, 6.283); ctx.fill(); ctx.stroke();
    return true;
  }
  if(k === "morioh_bench"){
    const bnG = ctx.createLinearGradient(-23, -11, 23, 11);
    bnG.addColorStop(0, "#d97706"); bnG.addColorStop(0.5, "#b45309"); bnG.addColorStop(1, "#78350f");
    ctx.fillStyle = bnG; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.roundRect(-23, -11, 46, 22, 3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-22, -4); ctx.lineTo(22, -4); ctx.moveTo(-22, 3); ctx.lineTo(22, 3); ctx.stroke();
    ctx.fillStyle = "#1e293b"; ctx.fillRect(-20, -11, 4, 22); ctx.fillRect(16, -11, 4, 22);
    return true;
  }
  if(k === "morioh_bike"){
    ctx.fillStyle = "#0f172a"; ctx.fillRect(-16, -2.5, 8, 5); ctx.fillRect(9, -2.5, 8, 5);
    ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(12, 0); ctx.moveTo(6, -9); ctx.lineTo(6, 9); ctx.stroke();
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.ellipse(-4, 0, 4.2, 2.8, 0, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.4; ctx.strokeRect(10, -4.5, 5, 9);
    return true;
  }
  if(k === "morioh_lamp"){
    ctx.fillStyle = "rgba(254, 249, 195, 0.38)"; ctx.beginPath(); ctx.arc(0, 0, 20, 0, 6.283); ctx.fill();
    const lmG = ctx.createRadialGradient(-2, -2, 1, 0, 0, 9);
    lmG.addColorStop(0, "#ffffff"); lmG.addColorStop(0.6, "#fef08a"); lmG.addColorStop(1, "#ca8a04");
    ctx.fillStyle = lmG; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 8.5, 0, 6.283); ctx.fill(); ctx.stroke();
    return true;
  }
  if(k === "morioh_shrub"){
    const shG = ctx.createRadialGradient(-5, -5, 2, 0, 0, 19);
    shG.addColorStop(0, "#5eead4"); shG.addColorStop(0.55, "#0d9488"); shG.addColorStop(1, "#115e59");
    ctx.fillStyle = shG; ctx.strokeStyle = "#042f2e"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 18.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#2dd4bf"; ctx.beginPath(); ctx.arc(-6, -5, 7.5, 0, 6.283); ctx.arc(5, -6, 6.0, 0, 6.283); ctx.fill();
    return true;
  }
  return false;
};
window.pushOutPart4RectProps = function(ent){
  if(!ent || !state.props) return;
  const er = ent.r || 16;
  for(const pr of state.props){
    if(!pr || pr.hp <= 0 || !pr.hw || !pr.hh) continue;
    const dx = ent.x - pr.x, dy = ent.y - pr.y;
    const ox = (pr.hw + er) - Math.abs(dx), oy = (pr.hh + er) - Math.abs(dy);
    if(ox > 0 && oy > 0){
      if(ox < oy){ const s = dx >= 0 ? 1 : -1; ent.x += s * ox * 0.85; if(pr.mass < 50) pr.x -= s * ox * 0.15; }
      else { const s = dy >= 0 ? 1 : -1; ent.y += s * oy * 0.85; if(pr.mass < 50) pr.y -= s * oy * 0.15; }
    }
  }
};
window.applyPart4Stage2Collision = function(ent){
  if(!ent) return;
  const r = (ent.r || 16) + 7, rEdge = (typeof canvas !== "undefined" ? canvas.width : 1366), bEdge = (typeof canvas !== "undefined" ? canvas.height : 768) - 142;
  const segs = new Array(
    // Outer Terracotta Perimeter Fence Walls (Open Iron Gate at x=505, y=435..530)
    new Array(540, 0, 405, 95), new Array(405, 95, 405, 175), new Array(405, 175, 350, 205),
    new Array(350, 205, 350, 275), new Array(350, 275, 405, 305), new Array(405, 305, 405, 395),
    new Array(405, 395, 505, 395), new Array(505, 395, 505, 435),
    new Array(505, 530, 505, bEdge), new Array(505, bEdge, rEdge, bEdge),
    // Mansion Exterior Walls (Open Front Doorway at x=665, y=435..520)
    new Array(710, 0, rEdge, 0), new Array(rEdge, 0, rEdge, 540), new Array(rEdge, 540, 665, 540),
    new Array(665, 540, 665, 520),
    new Array(665, 435, 665, 265), new Array(665, 265, 632, 248), new Array(632, 248, 632, 182),
    new Array(632, 182, 665, 165), new Array(665, 165, 665, 145), new Array(665, 145, 710, 145),
    new Array(710, 145, 710, 0),
    // Interior Room Partition Walls (With Wide Doorways Into Keicho's Skylight Boss Room & Side Rooms)
    new Array(665, 270, 755, 270), new Array(845, 270, 1020, 270), new Array(1135, 270, rEdge, 270),
    new Array(920, 0, 920, 130), new Array(920, 220, 920, 410), new Array(920, 500, 920, 540),
    new Array(1135, 270, 1135, 385), new Array(1135, 475, 1135, 540)
  );
  for(let iter = 0; iter < 2; iter++){
    segs.forEach(sg => {
      const dx = sg[2] - sg[0], dy = sg[3] - sg[1], l2 = dx*dx + dy*dy || 1;
      const t = Math.max(0, Math.min(1, ((ent.x - sg[0])*dx + (ent.y - sg[1])*dy) / l2));
      const cx = sg[0] + dx * t, cy = sg[1] + dy * t;
      const dist = Math.hypot(ent.x - cx, ent.y - cy);
      if(dist < r){
        const nx = dist > 0.01 ? (ent.x - cx) / dist : 1, ny = dist > 0.01 ? (ent.y - cy) / dist : 0;
        ent.x = cx + nx * r; ent.y = cy + ny * r;
      }
    });
  }
};
function drawPart4Stage2Background(ctx, w, h, t){
  const rEdge = w, bEdge = h - 142;
  // 1. Pale-Cream Sidewalk Outside Estate + Soft Jade-Sage Brick/Sod Lawn & Roadway
  ctx.fillStyle = "#f1f0ea"; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#dcd9cf"; ctx.lineWidth = 1.4;
  for(let gx = 320; gx < 530; gx += 46){
    for(let gy = 0; gy < h; gy += 40){ ctx.strokeRect(gx + ((gy / 40) % 2) * 16, gy, 46, 40); }
  }
  ctx.fillStyle = "#b8d8a0"; ctx.fillRect(0, 0, 326, h);
  ctx.fillStyle = "#a3c789";
  for(let jx = 0; jx < 326; jx += 54){
    for(let jy = 0; jy < h; jy += 28){
      if(((jx / 54 + jy / 28) % 2) === 0){
        ctx.fillRect(jx + ((jy / 28) % 2) * 24, jy + 2, 48, 22);
      }
    }
  }
  ctx.fillStyle = "#dcd9cf"; ctx.fillRect(322, 0, 6, h);
  // 2. Sage-Tan Flagstone Estate Courtyard
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(540, 0); ctx.lineTo(rEdge, 0); ctx.lineTo(rEdge, bEdge); ctx.lineTo(505, bEdge);
  ctx.lineTo(505, 395); ctx.lineTo(405, 395); ctx.lineTo(405, 305); ctx.lineTo(350, 275);
  ctx.lineTo(350, 205); ctx.lineTo(405, 175); ctx.lineTo(405, 95); ctx.closePath(); ctx.clip();
  ctx.fillStyle = "#a3a378"; ctx.fillRect(340, 0, w - 340, bEdge + 5);
  ctx.strokeStyle = "#6b6d4c"; ctx.lineWidth = 1.4;
  for(let cx = 345; cx < w - 45; cx += 40){
    for(let cy = 0; cy < bEdge + 20; cy += 40){
      ctx.strokeRect(cx, cy, 40, 40);
      if(((cx + cy) % 120) === 0){ ctx.fillStyle = "#8f9165"; ctx.fillRect(cx + 2, cy + 2, 36, 36); }
    }
  }
  ctx.restore();
  // 3. Left-Facing Nijimura Mansion Cutaway Interior Filled Completely With Weathered Cedar Planks
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(710, 0); ctx.lineTo(rEdge, 0); ctx.lineTo(rEdge, 540); ctx.lineTo(665, 540);
  ctx.lineTo(665, 265); ctx.lineTo(632, 248); ctx.lineTo(632, 182); ctx.lineTo(665, 165);
  ctx.lineTo(665, 145); ctx.lineTo(710, 145); ctx.closePath(); ctx.clip();
  ctx.fillStyle = "#5c3419"; ctx.fillRect(628, 0, rEdge - 628, 545);
  ctx.strokeStyle = "#3b1f0e"; ctx.lineWidth = 1.4;
  for(let fy = 0; fy < 542; fy += 20){
    ctx.beginPath(); ctx.moveTo(628, fy); ctx.lineTo(rEdge, fy); ctx.stroke();
    for(let fx = 628 + ((fy / 20) % 2) * 44; fx < rEdge; fx += 88){
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy + 20); ctx.stroke();
    }
  }
  ctx.restore();
  // 3B. Atmospheric & Detailed Nijimura Mansion Interior (Shadows, Dust Motes, Furniture & Skylight Boss Room)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(710, 0); ctx.lineTo(rEdge, 0); ctx.lineTo(rEdge, 540); ctx.lineTo(665, 540);
  ctx.lineTo(665, 265); ctx.lineTo(632, 248); ctx.lineTo(632, 182); ctx.lineTo(665, 165);
  ctx.lineTo(665, 145); ctx.lineTo(710, 145); ctx.closePath(); ctx.clip();
  // Ambient Shadow Overlay & Wood Grain Highlights
  ctx.fillStyle = "rgba(12, 10, 9, 0.24)"; ctx.fillRect(628, 0, rEdge - 628, 545);
  ctx.strokeStyle = "rgba(180, 120, 68, 0.16)"; ctx.lineWidth = 1;
  for(let gy = 10; gy < 540; gy += 20){ ctx.beginPath(); ctx.moveTo(635, gy); ctx.lineTo(rEdge, gy); ctx.stroke(); }
  // Entrance Foyer: Ornate Crimson & Gold Runner Rug + Fringe + Console Table + Scattered Papers
  ctx.fillStyle = "rgba(0,0,0,0.32)"; ctx.fillRect(692, 446, 168, 74);
  ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.8;
  ctx.fillRect(688, 442, 168, 72); ctx.strokeRect(688, 442, 168, 72);
  ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1; ctx.strokeRect(695, 449, 154, 58);
  // Detailed Vintage Kitchenette / Sideboard Counter (Wood-Grain Top, Cast-Iron Sink Basin, Brass Faucet & Canister)
  ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.fillRect(676, 284, 68, 28);
  const ktG = ctx.createLinearGradient(674, 280, 742, 308);
  ktG.addColorStop(0, "#78350f"); ktG.addColorStop(0.5, "#5c2d16"); ktG.addColorStop(1, "#3b1f0e");
  ctx.fillStyle = ktG; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.7;
  ctx.beginPath(); ctx.roundRect(674, 280, 68, 28, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#334155"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.roundRect(680, 285, 24, 18, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(692, 294, 2.2, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.moveTo(692, 282); ctx.lineTo(692, 290); ctx.stroke();
  ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(718, 294, 5.2, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(718, 294, 2.4, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#facc15"; ctx.fillRect(688, 307, 8, 2.5); ctx.fillRect(718, 307, 8, 2.5);
  ctx.fillStyle = "#fef9c3";
  ctx.save(); ctx.translate(765, 345); ctx.rotate(0.28); ctx.fillRect(-8, -6, 16, 12); ctx.restore();
  ctx.save(); ctx.translate(788, 362); ctx.rotate(-0.4); ctx.fillRect(-7, -5, 14, 10); ctx.restore();
  // Bay Window Parlor: Dusty Velvet Armchair, Round Side Table & Octagonal Alcove Rug
  ctx.fillStyle = "rgba(30, 58, 58, 0.45)"; ctx.beginPath(); ctx.arc(715, 215, 42, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#14532d"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(682, 194, 30, 34, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(732, 212, 14, 0, 6.283); ctx.fill(); ctx.stroke();
  // Central Tatami Hallway & Lower-Right Tatami Room with Woven Reed Texture
  new Array(new Array(925, 275, 205, 260), new Array(1140, 275, rEdge - 1145, 260)).forEach(rm => {
    ctx.fillStyle = "#7d8a59"; ctx.fillRect(rm[0], rm[1], rm[2], rm[3]);
    ctx.strokeStyle = "rgba(217, 224, 184, 0.22)"; ctx.lineWidth = 1;
    for(let ry = rm[1] + 6; ry < rm[1] + rm[3]; ry += 6){ ctx.beginPath(); ctx.moveTo(rm[0], ry); ctx.lineTo(rm[0] + rm[2], ry); ctx.stroke(); }
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.6;
    for(let tx = rm[0]; tx < rm[0] + rm[2] - 12; tx += 100){
      for(let ty = rm[1]; ty < rm[1] + rm[3] - 12; ty += 64){ ctx.strokeRect(tx, ty, 100, 64); }
    }
  });
  // Detailed 9-Step Grand Wooden Staircase with Mahogany Handrails & Cast Shadow
  ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.fillRect(938, 288, 78, 108);
  for(let st = 0; st < 9; st++){
    ctx.fillStyle = st % 2 === 0 ? "#78350f" : "#6b2f0c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.4;
    ctx.fillRect(934, 284 + st * 11, 74, 11); ctx.strokeRect(934, 284 + st * 11, 74, 11);
  }
  ctx.fillStyle = "#451a03"; ctx.fillRect(931, 282, 5, 104); ctx.fillRect(1006, 282, 5, 104);
  // Lower-Right Room: Stacked Storage Crates & Tarp Corner
  ctx.fillStyle = "#57534e"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.5;
  ctx.fillRect(1285, 284, 48, 36); ctx.strokeRect(1285, 284, 48, 36);
  ctx.fillStyle = "#78350f"; ctx.fillRect(1252, 286, 30, 28); ctx.strokeRect(1252, 286, 30, 28);
  // Upper-Right Wave 10 Boss Room: Keicho Nijimura's Skylight Attic Chamber (Matching Reference Photo)
  ctx.fillStyle = "#94a3b8"; ctx.fillRect(924, 6, rEdge - 928, 16);
  ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.6;
  ctx.fillRect(964, 4, 46, 16); ctx.strokeRect(964, 4, 46, 16);
  ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.arc(1002, 14, 2.2, 0, 6.283); ctx.fill();
  // Detailed Attic Wooden Chest of Drawers with Brass Pulls & Shadow
  ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.fillRect(930, 36, 26, 54);
  ctx.fillStyle = "#6b2f0c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(928, 34, 25, 52, 3); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.1; ctx.strokeRect(931, 37, 19, 46);
  ctx.fillStyle = "#facc15"; ctx.fillRect(952, 46, 2.5, 8); ctx.fillRect(952, 66, 2.5, 8);
  // High-Detail Ornate Crimson & Gold Nijimura Family Treasure Trunk Chest (Matching Reference Photo)
  ctx.fillStyle = "rgba(0,0,0,0.46)"; ctx.beginPath(); ctx.roundRect(1226, 26, 66, 40, 7); ctx.fill();
  const chG = ctx.createLinearGradient(1222, 20, 1222, 60);
  chG.addColorStop(0, "#e11d48"); chG.addColorStop(0.45, "#9f1239"); chG.addColorStop(1, "#4c0519");
  ctx.fillStyle = chG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(1222, 20, 64, 38, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#4c0519"; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(1224, 32); ctx.lineTo(1284, 32); ctx.moveTo(1224, 46); ctx.lineTo(1284, 46); ctx.stroke();
  ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.1;
  ctx.fillRect(1234, 20, 6, 38); ctx.strokeRect(1234, 20, 6, 38);
  ctx.fillRect(1268, 20, 6, 38); ctx.strokeRect(1268, 20, 6, 38);
  ctx.fillRect(1222, 20, 8, 8); ctx.fillRect(1278, 20, 8, 8); ctx.fillRect(1222, 50, 8, 8); ctx.fillRect(1278, 50, 8, 8);
  ctx.fillStyle = "#fef08a"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.roundRect(1249, 34, 10, 12, 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#1c1917"; ctx.beginPath(); ctx.arc(1254, 39, 1.5, 0, 6.283); ctx.fill();
  // Dark Attic Rafter Beam Shadows Across Boss Room
  ctx.fillStyle = "rgba(9, 13, 22, 0.22)";
  new Array(985, 1145, 1295).forEach(bx => { ctx.fillRect(bx, 18, 14, 246); });
  // Volumetric Skylight Sunbeam Shaft & Animated Floating Dust Motes
  const beamG = ctx.createLinearGradient(1065, 16, 1085, 175);
  beamG.addColorStop(0, "rgba(254,249,195,0.42)"); beamG.addColorStop(1, "rgba(254,249,195,0.06)");
  ctx.fillStyle = beamG;
  ctx.beginPath(); ctx.moveTo(1054, 16); ctx.lineTo(1108, 16); ctx.lineTo(1128, 172); ctx.lineTo(1038, 172); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(254,249,195,0.32)"; ctx.strokeStyle = "rgba(253,224,71,0.52)"; ctx.lineWidth = 1.4;
  ctx.fillRect(1038, 122, 90, 48); ctx.strokeRect(1038, 122, 90, 48);
  for(let dm = 0; dm < 10; dm++){
    const dx = 1048 + ((dm * 19 + Math.sin(t * 0.8 + dm) * 12) % 72);
    const dy = 35 + ((t * 14 + dm * 23) % 128);
    ctx.fillStyle = "rgba(254,249,195,0.75)"; ctx.beginPath(); ctx.arc(dx, dy, 1.6, 0, 6.283); ctx.fill();
  }
  // Deep Perimeter Wall Vignette Shadow Inside Mansion
  const vTop = ctx.createLinearGradient(0, 0, 0, 42); vTop.addColorStop(0, "rgba(9,13,22,0.46)"); vTop.addColorStop(1, "rgba(9,13,22,0)");
  ctx.fillStyle = vTop; ctx.fillRect(635, 0, rEdge - 635, 42);
  const vBot = ctx.createLinearGradient(0, 540, 0, 502); vBot.addColorStop(0, "rgba(9,13,22,0.46)"); vBot.addColorStop(1, "rgba(9,13,22,0)");
  ctx.fillStyle = vBot; ctx.fillRect(635, 502, rEdge - 635, 38);
  ctx.restore();
  // Interior Partition Walls with Crisp Dark Outlines & Ochre Plaster Core
  ctx.lineCap = "square";
  new Array(new Array("#1c1917", 14), new Array("#b59449", 8)).forEach(wp => {
    ctx.strokeStyle = wp[0]; ctx.lineWidth = wp[1];
    ctx.beginPath();
    ctx.moveTo(665, 270); ctx.lineTo(755, 270); ctx.moveTo(845, 270); ctx.lineTo(1020, 270); ctx.moveTo(1135, 270); ctx.lineTo(rEdge, 270);
    ctx.moveTo(920, 0); ctx.lineTo(920, 130); ctx.moveTo(920, 220); ctx.lineTo(920, 410); ctx.moveTo(920, 500); ctx.lineTo(920, 540);
    ctx.moveTo(1135, 270); ctx.lineTo(1135, 385); ctx.moveTo(1135, 475); ctx.lineTo(1135, 540);
    ctx.stroke();
  });
  // Top-Left Recessed Veranda & Left-Facing Covered Front Porch + 4 Stone Steps
  ctx.fillStyle = "#e7e5e4"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.8;
  ctx.fillRect(665, 0, 45, 145); ctx.strokeRect(665, 0, 45, 145);
  ctx.strokeStyle = "#9f3a3a"; ctx.lineWidth = 2.4; ctx.strokeRect(669, 4, 37, 137);
  ctx.fillStyle = "#e7e5e4"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.8;
  ctx.fillRect(606, 335, 62, 195); ctx.strokeRect(606, 335, 62, 195);
  ctx.fillStyle = "#f8fafc";
  new Array(344, 428, 520).forEach(py => { ctx.beginPath(); ctx.arc(614, py, 5.5, 0, 6.283); ctx.fill(); ctx.stroke(); });
  ctx.fillStyle = "#a89878";
  for(let ps = 0; ps < 4; ps++){ ctx.fillRect(574 + ps * 8, 435, 8, 85); ctx.strokeRect(574 + ps * 8, 435, 8, 85); }
  // Olive-Green Stucco Exterior Walls (Octagonal Bay Window & Open Front Doorway at x=665, y=435..520)
  ctx.lineCap = "square"; ctx.lineJoin = "miter";
  new Array(new Array("#1c1917", 18), new Array("#5f7a4c", 12)).forEach(pass => {
    ctx.strokeStyle = pass[0]; ctx.lineWidth = pass[1];
    ctx.beginPath();
    ctx.moveTo(710, 0); ctx.lineTo(rEdge, 0); ctx.lineTo(rEdge, 540); ctx.lineTo(665, 540);
    ctx.lineTo(665, 520);
    ctx.moveTo(665, 435); ctx.lineTo(665, 265); ctx.lineTo(632, 248); ctx.lineTo(632, 182);
    ctx.lineTo(665, 165); ctx.lineTo(665, 145); ctx.lineTo(710, 145); ctx.lineTo(710, 0);
    ctx.stroke();
  });
  // Left-Facing Octagonal Bay Window Red Wainscot & Overgrown Dark-Teal Ivy
  ctx.fillStyle = "#9f3a3a"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(662, 169); ctx.lineTo(637, 184); ctx.lineTo(637, 246); ctx.lineTo(662, 261); ctx.closePath(); ctx.fill(); ctx.stroke();
  new Array(new Array(655, 295), new Array(760, 550), new Array(980, 550), new Array(1180, 550), new Array(415, 135), new Array(415, 345), new Array(525, 412), new Array(535, bEdge - 18), new Array(820, bEdge - 18), new Array(1120, bEdge - 18)).forEach(iv => {
    ctx.fillStyle = "#1e3a3a"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(iv[0], iv[1], 13, 0, 6.283); ctx.arc(iv[0] + 10, iv[1] + 4, 9, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  // Terracotta Brick Perimeter Fence + Stone Gate Threshold Steps + Open Iron Gates + Keep Out Signs
  ctx.fillStyle = "#d6c7a9"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.6;
  ctx.fillRect(476, 434, 24, 98); ctx.strokeRect(476, 434, 24, 98);
  ctx.fillRect(488, 434, 16, 98); ctx.strokeRect(488, 434, 16, 98);
  ctx.strokeStyle = "#451a03"; ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.moveTo(540, 0); ctx.lineTo(405, 95); ctx.lineTo(405, 175); ctx.lineTo(350, 205);
  ctx.lineTo(350, 275); ctx.lineTo(405, 305); ctx.lineTo(405, 395); ctx.lineTo(505, 395); ctx.lineTo(505, 435);
  ctx.moveTo(505, 530); ctx.lineTo(505, bEdge); ctx.lineTo(rEdge, bEdge); ctx.stroke();
  ctx.strokeStyle = "#c28b59"; ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(540, 0); ctx.lineTo(405, 95); ctx.lineTo(405, 175); ctx.lineTo(350, 205);
  ctx.lineTo(350, 275); ctx.lineTo(405, 305); ctx.lineTo(405, 395); ctx.lineTo(505, 395); ctx.lineTo(505, 435);
  ctx.moveTo(505, 530); ctx.lineTo(505, bEdge); ctx.lineTo(rEdge, bEdge); ctx.stroke();
  new Array(435, 530).forEach(gy => {
    ctx.fillStyle = "#7c2d12"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.2;
    ctx.fillRect(491, gy - 11, 28, 22); ctx.strokeRect(491, gy - 11, 28, 22);
    ctx.fillStyle = "#57534e"; ctx.beginPath(); ctx.arc(505, gy, 5.5, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  ctx.fillStyle = "#475569"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2;
  ctx.fillRect(508, 431, 44, 8); ctx.strokeRect(508, 431, 44, 8);
  ctx.fillRect(508, 526, 44, 8); ctx.strokeRect(508, 526, 44, 8);
  new Array(new Array(490, 412), new Array(490, 572)).forEach(sg => {
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
    ctx.fillRect(sg[0], sg[1] - 16, 12, 32); ctx.strokeRect(sg[0], sg[1] - 16, 12, 32);
    ctx.fillStyle = "#dc2626"; ctx.fillRect(sg[0] + 4, sg[1] - 10, 4, 20);
  });
}
function drawMoriohRoof(ctx, x, y, w, h, hasRidge){
  ctx.save();
  const rg = ctx.createLinearGradient(x, y, x, y + h);
  rg.addColorStop(0, "#115e59"); rg.addColorStop(0.5, "#0d9488"); rg.addColorStop(1, "#134e4a");
  ctx.fillStyle = rg; ctx.strokeStyle = "#042f2e"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(4,47,46,0.35)"; ctx.lineWidth = 1.1;
  for(let ry = y + 12; ry < y + h - 6; ry += 12){ ctx.beginPath(); ctx.moveTo(x + 4, ry); ctx.lineTo(x + w - 4, ry); ctx.stroke(); }
  if(hasRidge){ ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x + 8, y + h * 0.5); ctx.lineTo(x + w - 8, y + h * 0.5); ctx.stroke(); }
  ctx.restore();
}
function drawMoriohTree(ctx, x, y, r){
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.28)"; ctx.beginPath(); ctx.arc(x + 3, y + 4, r + 2, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, 6.283); ctx.fill(); ctx.stroke();
  const tg = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 2, x, y, r);
  tg.addColorStop(0, "#4ade80"); tg.addColorStop(0.6, "#16a34a"); tg.addColorStop(1, "#14532d");
  ctx.fillStyle = tg; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function drawPart4Stage3Background(ctx, w, h, t){
  const seaX = Math.round(w * 0.78), topSeaY = 82;
  const waterG = ctx.createLinearGradient(0, 0, w, h);
  waterG.addColorStop(0, "#059669"); waterG.addColorStop(0.35, "#10b981"); waterG.addColorStop(0.75, "#059669"); waterG.addColorStop(1, "#047857");
  ctx.fillStyle = waterG; ctx.fillRect(0, 0, w, h);
  for(let cx = 24; cx < seaX; cx += 64){
    const cy = 34 + Math.sin(t * 1.4 + cx * 0.03) * 8;
    ctx.fillStyle = "rgba(167,243,208,0.13)"; ctx.beginPath(); ctx.ellipse(cx + 22, cy, 38, 6, 0.08, 0, 6.283); ctx.fill();
  }
  for(let wx = 18; wx < seaX - 20; wx += 44){
    const wy = 22 + ((wx * 31) % 44) + Math.sin(t * 2.1 + wx * 0.05) * 4;
    ctx.strokeStyle = "rgba(236,253,245,0.44)"; ctx.lineWidth = 1.6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 14, wy - 3.5, wx + 28, wy); ctx.stroke();
  }
  for(let cy = 12; cy < h; cy += 36){
    const cx = seaX + 14 + Math.sin(t * 1.4 + cy * 0.04) * 10;
    ctx.fillStyle = "rgba(167,243,208,0.12)"; ctx.beginPath(); ctx.ellipse(cx + 42, cy, 46, 7, 0.15, 0, 6.283); ctx.fill();
  }
  for(let wy = 16; wy < h - 12; wy += 20){
    const wx = seaX + 10 + ((wy * 53) % Math.max(40, w - seaX - 36)) + Math.sin(t * 2.2 + wy * 0.07) * 11;
    ctx.strokeStyle = "rgba(236,253,245,0.44)"; ctx.lineWidth = 1.6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 14, wy - 3.5, wx + 28, wy); ctx.stroke();
  }
  const topSh = ctx.createLinearGradient(0, topSeaY - 22, 0, topSeaY);
  topSh.addColorStop(0, "rgba(2,44,34,0)"); topSh.addColorStop(1, "rgba(2,44,34,0.62)");
  ctx.fillStyle = topSh; ctx.fillRect(0, topSeaY - 22, seaX, 22);
  const quaySh = ctx.createLinearGradient(seaX, 0, seaX + 34, 0);
  quaySh.addColorStop(0, "rgba(2,44,34,0.68)"); quaySh.addColorStop(1, "rgba(2,44,34,0)");
  ctx.fillStyle = quaySh; ctx.fillRect(seaX, topSeaY, 34, h - topSeaY);
  ctx.strokeStyle = "rgba(236,253,245,0.52)"; ctx.lineWidth = 2.4;
  ctx.beginPath();
  for(let fx = 0; fx <= seaX; fx += 16){ const fy = topSeaY - 3 + Math.sin(t * 3.1 + fx * 0.08) * 2.2; if(fx === 0) ctx.moveTo(fx, fy); else ctx.lineTo(fx, fy); }
  ctx.stroke();
  ctx.beginPath();
  for(let fy = topSeaY; fy <= h; fy += 16){ const fx = seaX + 3 + Math.sin(t * 3.1 + fy * 0.08) * 2.5; if(fy === topSeaY) ctx.moveTo(fx, fy); else ctx.lineTo(fx, fy); }
  ctx.stroke();
  const pierG = ctx.createLinearGradient(0, topSeaY, seaX, h - 74);
  pierG.addColorStop(0, "#edeae0"); pierG.addColorStop(0.55, "#dfdcd2"); pierG.addColorStop(1, "#d0cdc2");
  ctx.fillStyle = pierG; ctx.fillRect(0, topSeaY, seaX, h - topSeaY - 74);
  const slabW = 88, slabH = 88;
  for(let gx = 0; gx < seaX; gx += slabW){
    for(let gy = topSeaY; gy < h - 74; gy += slabH){
      const shade = (((gx / slabW | 0) * 7 + (gy / slabH | 0) * 13) % 5) - 2;
      ctx.fillStyle = shade > 0 ? `rgba(255,255,255,${shade * 0.025})` : `rgba(41,37,36,${-shade * 0.025})`;
      ctx.fillRect(gx + 1, gy + 1, Math.min(slabW - 2, seaX - gx - 1), Math.min(slabH - 2, h - 74 - gy));
      ctx.strokeStyle = "rgba(120,113,108,0.28)"; ctx.lineWidth = 1.2;
      ctx.strokeRect(gx, gy, Math.min(slabW, seaX - gx), Math.min(slabH, h - 74 - gy));
    }
  }
  ctx.strokeStyle = "rgba(68,64,60,0.14)"; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(115, 145); ctx.bezierCurveTo(320, 175, 430, 390, 690, 470); ctx.stroke();
  const guideX = Math.round(seaX * 0.68);
  ctx.strokeStyle = "rgba(255,255,255,0.72)"; ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.moveTo(guideX, topSeaY + 14); ctx.lineTo(guideX, h - 82); ctx.stroke();
  const manholes = new Array(new Array(195, 245), new Array(465, 475), new Array(seaX - 78, 255));
  ctx.save(); ctx.strokeStyle = "rgba(217,119,6,0.30)"; ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(30, 245); ctx.lineTo(195, 245); ctx.lineTo(465, 475); ctx.lineTo(seaX - 78, 255); ctx.lineTo(seaX - 18, 255); ctx.stroke();
  ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.5; ctx.setLineDash(new Array(10, 14)); ctx.lineDashOffset = -t * 36;
  ctx.beginPath(); ctx.moveTo(30, 245); ctx.lineTo(195, 245); ctx.lineTo(465, 475); ctx.lineTo(seaX - 78, 255); ctx.lineTo(seaX - 18, 255); ctx.stroke();
  ctx.setLineDash(new Array()); ctx.restore();
  manholes.forEach(mh => {
    ctx.fillStyle = "rgba(0,0,0,0.22)"; ctx.beginPath(); ctx.arc(mh[0] + 2, mh[1] + 2, 20, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#3f3f46"; ctx.strokeStyle = "#18181b"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(mh[0], mh[1], 19, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#a1a1aa"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(mh[0], mh[1], 13, 0, 6.283); ctx.moveTo(mh[0]-13, mh[1]); ctx.lineTo(mh[0]+13, mh[1]); ctx.moveTo(mh[0], mh[1]-13); ctx.lineTo(mh[0], mh[1]+13); ctx.stroke();
  });
  ctx.fillStyle = "rgba(28,25,23,0.18)"; ctx.fillRect(seaX - 24, topSeaY, 6, h - topSeaY - 74);
  ctx.fillStyle = "#a8a29e"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 2.4;
  ctx.fillRect(seaX - 18, topSeaY, 18, h - topSeaY - 74); ctx.strokeRect(seaX - 18, topSeaY, 18, h - topSeaY - 74);
  ctx.fillRect(0, topSeaY, seaX, 14); ctx.strokeRect(0, topSeaY, seaX, 14);
  ctx.fillRect(0, h - 80, seaX, 14); ctx.strokeRect(0, h - 80, seaX, 14);
  for(let fy = 115; fy < h - 100; fy += 85){
    ctx.fillStyle = "rgba(2,44,34,0.45)"; ctx.fillRect(seaX + 2, fy + 3, 10, 34);
    ctx.fillStyle = "#18181b"; ctx.fillRect(seaX, fy, 10, 34);
  }
  const shipX = seaX + 46 + Math.sin(t * 1.1) * 1.8;
  ctx.save();
  const shipSh = ctx.createLinearGradient(shipX - 26, 0, shipX + 10, 0);
  shipSh.addColorStop(0, "rgba(2,44,34,0)"); shipSh.addColorStop(1, "rgba(2,44,34,0.72)");
  ctx.fillStyle = shipSh; ctx.fillRect(shipX - 26, 0, 40, h);
  ctx.fillStyle = "rgba(2,44,34,0.62)"; ctx.fillRect(shipX, 0, w - shipX + 40, h);
  ctx.strokeStyle = "rgba(236,253,245,0.45)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(shipX + 50, -20); ctx.quadraticCurveTo(shipX + 2, 95, shipX - 4, 210); ctx.lineTo(shipX - 4, h + 20); ctx.stroke();
  const hullG = ctx.createLinearGradient(shipX, 0, shipX + 48, 0);
  hullG.addColorStop(0, "#0f172a"); hullG.addColorStop(0.5, "#334155"); hullG.addColorStop(1, "#1e293b");
  ctx.fillStyle = hullG; ctx.strokeStyle = "#020617"; ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.moveTo(shipX + 55, -20); ctx.quadraticCurveTo(shipX + 6, 95, shipX, 210); ctx.lineTo(shipX, h + 20); ctx.lineTo(w + 40, h + 20); ctx.lineTo(w + 40, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(shipX + 52, -20); ctx.quadraticCurveTo(shipX + 3, 95, shipX - 3, 210); ctx.lineTo(shipX - 3, h + 20); ctx.stroke();
  ctx.fillStyle = "#64748b"; ctx.fillRect(shipX + 12, 165, w - shipX, h - 145);
  ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.moveTo(shipX + 10, 165); ctx.lineTo(shipX + 10, h + 10); ctx.stroke();
  ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(shipX + 62, -10); ctx.quadraticCurveTo(shipX + 18, 90, shipX + 12, 175); ctx.lineTo(w + 30, 175); ctx.lineTo(w + 30, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.arc(shipX + 64, 92, 16, 0, 6.283); ctx.arc(shipX + 118, 92, 16, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(shipX + 92, 20); ctx.lineTo(shipX + 92, 135); ctx.moveTo(shipX + 52, 62); ctx.lineTo(shipX + 132, 62); ctx.stroke();
  const shipCols = new Array("#c2410c", "#2563eb", "#0d9488", "#d97706", "#475569", "#b91c1c");
  for(let r = 0; r < 5; r++){
    for(let c = 0; c < 3; c++){
      const bx = shipX + 28 + c * 74, by = 192 + r * 136;
      ctx.fillStyle = "rgba(15,23,42,0.45)"; ctx.fillRect(bx + 5, by + 6, 68, 130);
      ctx.fillStyle = shipCols[(r * 2 + c) % shipCols.length]; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.2;
      ctx.fillRect(bx, by, 68, 130); ctx.strokeRect(bx, by, 68, 130);
      ctx.strokeStyle = "rgba(9,13,22,0.35)"; ctx.lineWidth = 1.4;
      for(let ry = by + 10; ry < by + 124; ry += 9){ ctx.beginPath(); ctx.moveTo(bx + 3, ry); ctx.lineTo(bx + 65, ry); ctx.stroke(); }
    }
  }
  ctx.strokeStyle = "rgba(2,44,34,0.45)"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(shipX + 18, 131); ctx.lineTo(seaX - 24, 151); ctx.moveTo(shipX + 12, 466); ctx.lineTo(seaX - 24, 431); ctx.stroke();
  ctx.strokeStyle = "#44403c"; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(shipX + 18, 125); ctx.lineTo(seaX - 24, 145); ctx.moveTo(shipX + 12, 460); ctx.lineTo(seaX - 24, 425); ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.translate(34, 154); ctx.rotate(-0.46);
  ctx.fillStyle = "rgba(28,25,23,0.18)"; ctx.fillRect(0, -18, 368, 44); ctx.restore();
  ctx.save(); ctx.translate(18, 134); ctx.rotate(-0.46);
  for(let seg = 0; seg < 8; seg++){
    const sx = seg * 46;
    ctx.fillStyle = seg % 2 === 0 ? "#ea580c" : "#f8fafc"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2.2;
    ctx.fillRect(sx, -22, 46, 44); ctx.strokeRect(sx, -22, 46, 44);
    ctx.beginPath(); ctx.moveTo(sx, -22); ctx.lineTo(sx + 46, 22); ctx.moveTo(sx + 46, -22); ctx.lineTo(sx, 22); ctx.stroke();
  }
  ctx.restore();
}
function drawPart4Stage4Background(ctx, w, h, t){
  const ck = w + 'x' + h;
  if(!window._p4St4Cvs || window._p4St4Key !== ck){
    window._p4St4Cvs = document.createElement('canvas'); window._p4St4Cvs.width = w; window._p4St4Cvs.height = h; window._p4St4Key = ck;
    const c = window._p4St4Cvs.getContext('2d');
    (function(ctx, t){
  const owsonW = Math.round(w * 0.21), alleyR = Math.round(w * 0.43), midBldgR = Math.round(w * 0.72);
  const topWallY = 86, upperBendBot = Math.round(h * 0.44), streetTopY = h - 148, hudTopY = h - 84;
  // 1. Morioh Twilight-Lilac & Warm Stone Alley Pavement + Storm Grates
  const alleyG = ctx.createLinearGradient(owsonW, topWallY, w, streetTopY);
  alleyG.addColorStop(0, "#e5dce5"); alleyG.addColorStop(0.55, "#cfc2d1"); alleyG.addColorStop(1, "#b8a8bc");
  ctx.fillStyle = alleyG; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(71,56,77,0.22)"; ctx.lineWidth = 1.3;
  for(let gx = owsonW; gx < w; gx += 78){ ctx.beginPath(); ctx.moveTo(gx, topWallY); ctx.lineTo(gx, streetTopY); ctx.stroke(); }
  for(let gy = topWallY; gy < streetTopY; gy += 68){ ctx.beginPath(); ctx.moveTo(owsonW, gy); ctx.lineTo(w, gy); ctx.stroke(); }
  ctx.fillStyle = "rgba(46,34,54,0.25)";
  ctx.beginPath(); ctx.moveTo(owsonW, topWallY); ctx.lineTo(owsonW + 102, topWallY); ctx.lineTo(owsonW + 76, streetTopY); ctx.lineTo(owsonW, streetTopY); ctx.closePath(); ctx.fill();
  ctx.fillRect(alleyR, topWallY, w - alleyR, 28);
  new Array(new Array(owsonW + 84, topWallY + 62), new Array(alleyR + 92, Math.round((topWallY + upperBendBot)*0.55)), new Array(midBldgR + 95, Math.round((topWallY + upperBendBot)*0.55))).forEach(gr => {
    ctx.fillStyle = "#475569"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.3;
    ctx.fillRect(gr[0] - 12, gr[1] - 8, 24, 16); ctx.strokeRect(gr[0] - 12, gr[1] - 8, 24, 16);
    for(let sl = -8; sl <= 8; sl += 4){ ctx.beginPath(); ctx.moveTo(gr[0] + sl, gr[1] - 6); ctx.lineTo(gr[0] + sl, gr[1] + 6); ctx.stroke(); }
  });
  // 2. Bottom Morioh Mauve-Terracotta Tile Sidewalk + Warm Storefront Light Spill
  const tileG = ctx.createLinearGradient(0, streetTopY, 0, hudTopY);
  tileG.addColorStop(0, "#b87c86"); tileG.addColorStop(1, "#965c67");
  ctx.fillStyle = tileG; ctx.fillRect(0, streetTopY, w, hudTopY - streetTopY);
  ctx.strokeStyle = "#59323b"; ctx.lineWidth = 1.4;
  for(let tx = 0; tx < w; tx += 36){ ctx.beginPath(); ctx.moveTo(tx, streetTopY); ctx.lineTo(tx, hudTopY); ctx.stroke(); }
  for(let ty = streetTopY; ty <= hudTopY; ty += 32){ ctx.beginPath(); ctx.moveTo(0, ty); ctx.lineTo(w, ty); ctx.stroke(); }
  ctx.fillStyle = "#d6c7d2"; ctx.fillRect(0, streetTopY - 6, w, 7); ctx.strokeStyle = "#3f2e3e"; ctx.lineWidth = 1.5; ctx.strokeRect(0, streetTopY - 6, w, 7);
  const glowG = ctx.createLinearGradient(0, streetTopY, 0, streetTopY + 46);
  glowG.addColorStop(0, "rgba(254,249,195,0.38)"); glowG.addColorStop(1, "rgba(254,249,195,0)");
  ctx.fillStyle = glowG; ctx.fillRect(14, streetTopY + 1, owsonW - 28, 46);
  // 3. True Bird's-Eye Chamfered OWSON Storefront (No Roof Text — Stepped Parapet, Red/Blue Trim, Exhaust Pipes, Streetlamp & Vending Machines!)
  const cham = 56;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(owsonW, 0); ctx.lineTo(owsonW, streetTopY - cham); ctx.lineTo(owsonW - cham, streetTopY); ctx.lineTo(0, streetTopY); ctx.closePath();
  ctx.fillStyle = "#f1eef5"; ctx.fill(); ctx.strokeStyle = "#2e2236"; ctx.lineWidth = 2.6; ctx.stroke();
  // Recessed stepped roof parapet & corrugated metal roof ribs
  ctx.beginPath(); ctx.moveTo(10, 10); ctx.lineTo(owsonW - 14, 10); ctx.lineTo(owsonW - 14, streetTopY - cham - 6); ctx.lineTo(owsonW - cham - 6, streetTopY - 14); ctx.lineTo(10, streetTopY - 14); ctx.closePath();
  ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.0; ctx.stroke();
  ctx.strokeStyle = "rgba(148,163,184,0.42)"; ctx.lineWidth = 1.4;
  for(let rx = 22; rx < owsonW - 22; rx += 18){
    const maxRy = rx > owsonW - cham - 10 ? streetTopY - cham - 10 : streetTopY - 18;
    if(maxRy > 16){ ctx.beginPath(); ctx.moveTo(rx, 14); ctx.lineTo(rx, maxRy); ctx.stroke(); }
  }
  // Thin red/coral accent stripe & royal-blue fascia edge wrapping the chamfered storefront lip (NO text on roof!)
  ctx.strokeStyle = "#f87171"; ctx.lineWidth = 4.0;
  ctx.beginPath(); ctx.moveTo(owsonW - 9, 4); ctx.lineTo(owsonW - 9, streetTopY - cham - 3); ctx.lineTo(owsonW - cham - 3, streetTopY - 9); ctx.lineTo(4, streetTopY - 9); ctx.stroke();
  ctx.strokeStyle = "#1d4ed8"; ctx.lineWidth = 7.0;
  ctx.beginPath(); ctx.moveTo(owsonW - 4, 2); ctx.lineTo(owsonW - 4, streetTopY - cham - 1); ctx.lineTo(owsonW - cham - 1, streetTopY - 4); ctx.lineTo(2, streetTopY - 4); ctx.stroke();
  // Rooftop skylight hatch & spinning HVAC fans
  ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.6;
  ctx.fillRect(22, Math.round(streetTopY * 0.44) - 14, 30, 28); ctx.strokeRect(22, Math.round(streetTopY * 0.44) - 14, 30, 28);
  new Array(Math.round(streetTopY * 0.24), Math.round(streetTopY * 0.66)).forEach(fy => {
    const fx = Math.round(owsonW * 0.48);
    ctx.fillStyle = "rgba(15,23,42,0.20)"; ctx.fillRect(fx - 17, fy - 16, 38, 38);
    ctx.fillStyle = "#64748b"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.8;
    ctx.fillRect(fx - 19, fy - 19, 38, 38); ctx.strokeRect(fx - 19, fy - 19, 38, 38);
    ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(fx, fy, 12, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.0;
    for(let b = 0; b < 4; b++){ const ba = t * 4 + b * 1.57; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + Math.cos(ba)*10, fy + Math.sin(ba)*10); ctx.stroke(); }
  });
  ctx.restore();
  // Sidewalk Magazine Rack, A-Frame Sign, Twin Brown Exhaust Pipes, Red Postbox, Vending Machines & Streetlamp
  ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5;
  ctx.fillRect(24, streetTopY + 4, 34, 11); ctx.strokeRect(24, streetTopY + 4, 34, 11);
  ctx.fillStyle = "#f97316"; ctx.fillRect(27, streetTopY + 6, 8, 7); ctx.fillStyle = "#22c55e"; ctx.fillRect(38, streetTopY + 6, 8, 7); ctx.fillStyle = "#3b82f6"; ctx.fillRect(48, streetTopY + 6, 8, 7);
  ctx.fillStyle = "#f8fafc"; ctx.fillRect(owsonW - cham - 24, streetTopY + 4, 18, 12); ctx.strokeRect(owsonW - cham - 24, streetTopY + 4, 18, 12);
  // Twin curved brown exhaust pipes + red postbox along chamfered right corner
  ctx.fillStyle = "#9a3412"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(owsonW - 34, streetTopY - 14, 5.5, 0, 6.283); ctx.arc(owsonW - 22, streetTopY - 22, 5.5, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(owsonW - 14, streetTopY - 38, 18, 18, 3); ctx.fill(); ctx.stroke();
  // Blue & Red Vending Machines along OWSON right alley wall
  ctx.fillStyle = "#2563eb"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.8;
  ctx.fillRect(owsonW + 4, streetTopY - 96, 22, 36); ctx.strokeRect(owsonW + 4, streetTopY - 96, 22, 36);
  ctx.fillStyle = "#dc2626";
  ctx.fillRect(owsonW + 4, streetTopY - 136, 22, 36); ctx.strokeRect(owsonW + 4, streetTopY - 136, 22, 36);
  // Overhanging Streetlamp Post at OWSON Chamfer Corner
  ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.arc(owsonW - 4, streetTopY - 4, 7.5, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(owsonW - 4, streetTopY - 4); ctx.lineTo(owsonW + 16, streetTopY + 14); ctx.stroke();
  ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.arc(owsonW + 17, streetTopY + 15, 4.5, 0, 6.283); ctx.fill();
  // Yellow Steel Guardrails with Ground Shadows
  ctx.strokeStyle = "rgba(15,23,42,0.25)"; ctx.lineWidth = 6.0;
  ctx.beginPath(); ctx.moveTo(owsonW + 45, streetTopY - 19); ctx.lineTo(owsonW + 45, topWallY + 29); ctx.lineTo(alleyR - 11, topWallY + 29); ctx.stroke();
  ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 6.0; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(owsonW + 42, streetTopY - 22); ctx.lineTo(owsonW + 42, topWallY + 26); ctx.lineTo(alleyR - 14, topWallY + 26); ctx.stroke();
  ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(owsonW + 42, streetTopY - 22); ctx.lineTo(owsonW + 42, topWallY + 26); ctx.lineTo(alleyR - 14, topWallY + 26); ctx.stroke();
  // 4. Textured Bird's-Eye Top Stucco Wall, Barrel Kawara Roof Tiles, Downspouts & Creeping Ivy Vines!
  const wallG = ctx.createLinearGradient(owsonW, 0, owsonW, topWallY);
  wallG.addColorStop(0, "#f5eff6"); wallG.addColorStop(0.7, "#e2d6e4"); wallG.addColorStop(1, "#cbbac9");
  ctx.fillStyle = wallG; ctx.strokeStyle = "#2e2236"; ctx.lineWidth = 2.4;
  ctx.fillRect(owsonW, 0, w - owsonW, topWallY); ctx.strokeRect(owsonW, 0, w - owsonW, topWallY);
  // Plaster texture speckles, mortar seams & vertical rain downspouts
  ctx.fillStyle = "rgba(71,56,77,0.16)";
  for(let spx = owsonW + 18; spx < w - 12; spx += 28){
    ctx.fillRect(spx, 14 + ((spx * 7) % 34), 3, 3);
    ctx.fillRect(spx + 11, 32 + ((spx * 13) % 28), 2, 4);
  }
  ctx.strokeStyle = "rgba(46,34,54,0.34)"; ctx.lineWidth = 1.5;
  for(let px = owsonW + 64; px < w; px += 112){
    ctx.beginPath(); ctx.moveTo(px, 4); ctx.lineTo(px, topWallY - 14); ctx.stroke();
    ctx.fillStyle = "#64748b"; ctx.fillRect(px + 18, 6, 5, topWallY - 18);
  }
  // Sculpted blue-grey Japanese kawara barrel roof tiles along top wall eave
  const tileBarG = ctx.createLinearGradient(0, topWallY - 15, 0, topWallY);
  tileBarG.addColorStop(0, "#64748b"); tileBarG.addColorStop(0.5, "#475569"); tileBarG.addColorStop(1, "#1e293b");
  ctx.fillStyle = tileBarG; ctx.fillRect(owsonW, topWallY - 15, w - owsonW, 15); ctx.strokeRect(owsonW, topWallY - 15, w - owsonW, 15);
  for(let kt = owsonW + 10; kt < w - 6; kt += 14){
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(kt, topWallY - 14); ctx.lineTo(kt, topWallY - 1); ctx.stroke();
    ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.arc(kt + 7, topWallY - 2, 3.2, 0, Math.PI); ctx.fill();
  }
  // Organic Creeping Ivy Vines & Jagged Leaf Clusters Draping Over the Alley Wall (Replacing Flat Circles!)
  new Array(owsonW + 68, owsonW + 165, alleyR + 95, midBldgR + 75, midBldgR + 185).forEach((vx, vi) => {
    ctx.save();
    // Woody vine stems draping down over the roof eave
    ctx.strokeStyle = "#3f2305"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
    for(let st = -1; st <= 1; st++){
      const sx = vx + st * 18;
      ctx.beginPath(); ctx.moveTo(sx, 2); ctx.bezierCurveTo(sx - 8, 32, sx + 12, 62, sx + st * 6, topWallY + 14 + (vi % 2) * 8); ctx.stroke();
    }
    // Multi-layered organic leaf clusters along the vines
    const leafCols = new Array("#14532d", "#15803d", "#16a34a", "#4d7c0f");
    for(let lf = 0; lf < 16; lf++){
      const lx = vx + Math.sin(lf * 2.1 + vi) * 26;
      const ly = 10 + (lf / 16) * (topWallY + 6);
      const lr = 7.5 - (lf / 16) * 3.2;
      ctx.fillStyle = leafCols[(lf + vi) % leafCols.length]; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.ellipse(lx, ly, lr, lr * 0.62, (lf * 0.9), 0, 6.283); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  });
  // 5. Textured Pitched Japanese Shingle Roof Building + Detailed Alley Side-Wall Shutters, Meter Boxes & Pipes
  ctx.fillStyle = "rgba(46,34,54,0.32)"; ctx.fillRect(alleyR - 16, upperBendBot - 14, 16, streetTopY - upperBendBot + 14); ctx.fillRect(alleyR - 16, upperBendBot - 16, w - alleyR + 16, 18);
  const midRX = Math.round((alleyR + midBldgR) * 0.5);
  ctx.fillStyle = "#b58968"; ctx.fillRect(alleyR, upperBendBot, midRX - alleyR, streetTopY - upperBendBot);
  ctx.fillStyle = "#8c6142"; ctx.fillRect(midRX, upperBendBot, midBldgR - midRX, streetTopY - upperBendBot);
  ctx.strokeStyle = "#3f2305"; ctx.lineWidth = 2.6; ctx.strokeRect(alleyR, upperBendBot, midBldgR - alleyR, streetTopY - upperBendBot);
  // Scalloped Japanese roof shingle courses & ridge cap tiles
  for(let ry = upperBendBot + 14; ry < streetTopY - 8; ry += 14){
    ctx.strokeStyle = "rgba(63,35,5,0.42)"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(alleyR + 4, ry); ctx.lineTo(midBldgR - 4, ry); ctx.stroke();
    for(let sx = alleyR + 14; sx < midBldgR - 10; sx += 18){
      ctx.beginPath(); ctx.moveTo(sx, ry - 14); ctx.lineTo(sx, ry); ctx.stroke();
    }
  }
  ctx.fillStyle = "#451a03"; ctx.fillRect(midRX - 6, upperBendBot + 2, 12, streetTopY - upperBendBot - 4);
  // Rooftop chimney vent & AC unit
  ctx.fillStyle = "#475569"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(alleyR + 36, upperBendBot + 34, 9, 0, 6.283); ctx.fill(); ctx.stroke();
  // Side-wall electrical meter boxes, conduit pipe & green-shuttered window ledges along alley edge
  ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(alleyR - 4, upperBendBot + 20); ctx.lineTo(alleyR - 4, streetTopY - 18); ctx.stroke();
  ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.5;
  new Array(upperBendBot + 36, upperBendBot + 82).forEach(my => { ctx.fillRect(alleyR - 10, my, 10, 26); ctx.strokeRect(alleyR - 10, my, 10, 26); });
  new Array(upperBendBot + 132, upperBendBot + 184).forEach(wy => {
    ctx.fillStyle = "#166534"; ctx.fillRect(alleyR - 8, wy - 5, 8, 5); ctx.fillRect(alleyR - 8, wy + 24, 8, 5);
    ctx.fillStyle = "#78350f"; ctx.beginPath(); ctx.roundRect(alleyR - 8, wy, 8, 24, 2); ctx.fill(); ctx.stroke();
  });
  // 6. Textured Morioh Drugstore Roof, Brick Masonry Trim, Hanging Sign & Striped Canvas Awning
  ctx.fillStyle = "#e7dcd5"; ctx.strokeStyle = "#3f2305"; ctx.lineWidth = 2.4;
  ctx.fillRect(midBldgR, upperBendBot, w - midBldgR, streetTopY - upperBendBot); ctx.strokeRect(midBldgR, upperBendBot, w - midBldgR, streetTopY - upperBendBot);
  // Pebbled stucco roof texture & recessed parapet
  ctx.fillStyle = "rgba(120,113,108,0.22)";
  for(let px = midBldgR + 18; px < w - 16; px += 24){
    for(let py = upperBendBot + 18; py < streetTopY - 48; py += 22){ ctx.fillRect(px + ((py * 3) % 7), py, 3, 3); }
  }
  ctx.strokeStyle = "#a8a29e"; ctx.lineWidth = 2.0; ctx.strokeRect(midBldgR + 12, upperBendBot + 12, w - midBldgR - 24, streetTopY - upperBendBot - 46);
  // Pink-tan brick masonry facade band with mortar joints
  ctx.fillStyle = "#c9968c"; ctx.fillRect(midBldgR + 2, streetTopY - 34, w - midBldgR - 4, 12);
  ctx.strokeStyle = "rgba(89,50,59,0.45)"; ctx.lineWidth = 1.1;
  for(let bx = midBldgR + 14; bx < w - 8; bx += 16){ ctx.beginPath(); ctx.moveTo(bx, streetTopY - 34); ctx.lineTo(bx, streetTopY - 22); ctx.stroke(); }
  new Array(midBldgR + 48, midBldgR + 115).forEach(ax => {
    const ay = upperBendBot + 42;
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.6;
    ctx.fillRect(ax - 18, ay - 14, 36, 28); ctx.strokeRect(ax - 18, ay - 14, 36, 28);
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.arc(ax, ay, 9, 0, 6.283); ctx.fill();
  });
  ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(midBldgR - 14, upperBendBot + 54, 16, 48, 4); ctx.fill(); ctx.stroke();
  const awnW = w - midBldgR - 16;
  ctx.fillStyle = "rgba(15,23,42,0.25)"; ctx.beginPath(); ctx.roundRect(midBldgR + 10, streetTopY - 16, awnW, 24, 6); ctx.fill();
  ctx.fillStyle = "#86efac"; ctx.strokeStyle = "#14532d"; ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.roundRect(midBldgR + 8, streetTopY - 22, awnW, 24, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fef9c3";
  for(let sx = midBldgR + 22; sx < w - 22; sx += 34){ ctx.fillRect(sx, streetTopY - 21, 16, 22); }
  // 7. Reimi Sugimoto & Arnold Watching From the Upper Ghost Alley Bend
  ctx.save(); ctx.translate(alleyR + 36, topWallY + 34);
  ctx.fillStyle = "rgba(0,0,0,0.30)"; ctx.beginPath(); ctx.ellipse(0, 3, 13, 15, 0, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(0, 0, 9.0, 13.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f472b6"; ctx.strokeStyle = "#831843"; ctx.lineWidth = 1.7;
  ctx.beginPath(); ctx.arc(1.5, 0, 7.2, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(22, 4, 8, 5.5, 0.1, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(29, 5, 4.5, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.restore();
})(c, 0);
  }
  ctx.drawImage(window._p4St4Cvs, 0, 0);

}
window.tickAndDrawGhostAlleyHands = function(ctx, w, h, t){ if(typeof state === "undefined" || !state.player) return; const p = state.player, now = performance.now() * 0.001; const topWallY = 86, upperBendBot = Math.round(h * 0.44); const deadX = w - 26, deadY = Math.round((topWallY + upperBendBot) * 0.52); if(!state._ghostAlleyState) state._ghostAlleyState = { cd: 6.5, active: 0, grabCd: 0, grabAnim: 0, grabX: 0, grabY: 0 }; const gs = state._ghostAlleyState; const dt = gs.lastT ? Math.min(0.05, now - gs.lastT) : 0.016; gs.lastT = now; if(gs.grabCd > 0) gs.grabCd = Math.max(0, gs.grabCd - dt); if(gs.grabAnim > 0) gs.grabAnim = Math.max(0, gs.grabAnim - dt); if(gs.active <= 0){ gs.cd -= dt; if(gs.cd <= 0){ gs.cd = 13.5; gs.active = 3.6; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam"); if(typeof addFloater === "function") addFloater(p.x, p.y - 38, "ALLEY HANDS AWAKEN — DON'T LOOK RIGHT!!", "#c084fc"); } return; } gs.active = Math.max(0, gs.active - dt); const prog = 1 - (gs.active / 3.6); const openScale = Math.sin(Math.min(1, prog * 1.15) * Math.PI * 0.85); ctx.save(); const vg = ctx.createRadialGradient(deadX, deadY, 8, deadX, deadY, 135 * openScale + 20); vg.addColorStop(0, "rgba(9,13,22,0.94)"); vg.addColorStop(0.55, "rgba(88,28,135,0.68)"); vg.addColorStop(1, "rgba(88,28,135,0)"); ctx.fillStyle = vg; ctx.beginPath(); ctx.arc(deadX, deadY, 135 * openScale + 20, 0, 6.283); ctx.fill(); for(let i = 0; i < 12; i++){ const wa = now * 3.8 + (i / 12) * 6.283; const orbitR = (38 + (i % 3) * 24) * openScale; const hx = deadX - 18 + Math.cos(wa) * orbitR * 0.65, hy = deadY + Math.sin(wa) * orbitR; const sx = deadX + Math.cos(wa + 0.5) * 18, sy = deadY + Math.sin(wa + 0.5) * 28; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx+hx)*0.5 + Math.sin(now*10+i)*12, (sy+hy)*0.5 + Math.cos(now*8+i)*10, hx, hy); ctx.stroke(); ctx.strokeStyle = i % 2 === 0 ? "#7e22ce" : "#a855f7"; ctx.lineWidth = 5.5; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx+hx)*0.5 + Math.sin(now*10+i)*12, (sy+hy)*0.5 + Math.cos(now*8+i)*10, hx, hy); ctx.stroke(); ctx.fillStyle = "#1e1b4b"; ctx.strokeStyle = "#e9d5ff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx, hy, 7.0, 0, 6.283); ctx.fill(); ctx.stroke(); const clawA = wa + Math.PI * 0.5; for(let f = -1.5; f <= 1.5; f += 1){ const fa = clawA + f * 0.3; ctx.beginPath(); ctx.moveTo(hx + Math.cos(fa)*5, hy + Math.sin(fa)*5); ctx.lineTo(hx + Math.cos(fa)*14, hy + Math.sin(fa)*14); ctx.stroke(); } } const angToDead = Math.atan2(deadY - p.y, deadX - p.x); const inOwsonSafeZone = (p.x < Math.round(w * 0.43) && p.y > Math.round(h * 0.36)); if(!inOwsonSafeZone && gs.active < 3.15 && gs.grabCd <= 0){ let diff = (p.angle || 0) - angToDead; while(diff > Math.PI) diff -= 6.283; while(diff < -Math.PI) diff += 6.283; if(Math.abs(diff) < 0.72){ gs.grabCd = 1.25; gs.grabAnim = 0.52; gs.grabX = p.x; gs.grabY = p.y; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy"); state.shake = Math.max(state.shake || 0, 20); state.effects.push({ type: "ring", x: p.x, y: p.y, r: 10, maxR: 84, color: "#a855f7", life: 0.36, maxLife: 0.36 }); if(typeof addFloater === "function") addFloater(p.x, p.y - 36, "YOU LOOKED AT THE HANDS!!", "#ef4444"); if(typeof hurtPlayer === "function") hurtPlayer(32); p.kbVx = Math.cos(angToDead) * 920; p.kbVy = Math.sin(angToDead) * 920; } } if(gs.grabAnim > 0){ const gProg = 1 - (gs.grabAnim / 0.52); const gx = deadX + (p.x - deadX) * (1 - gProg * 0.25); const gy = deadY + (p.y - deadY) * (1 - gProg * 0.25); ctx.strokeStyle = "#090d16"; ctx.lineWidth = 18; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(deadX, deadY); ctx.quadraticCurveTo((deadX+gx)*0.5, (deadY+gy)*0.5 + Math.sin(gProg*18)*22, gx, gy); ctx.stroke(); ctx.strokeStyle = "#9333ea"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(deadX, deadY); ctx.quadraticCurveTo((deadX+gx)*0.5, (deadY+gy)*0.5 + Math.sin(gProg*18)*22, gx, gy); ctx.stroke(); ctx.fillStyle = "#1e1b4b"; ctx.strokeStyle = "#f3e8ff"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(gx, gy, 14, 0, 6.283); ctx.fill(); ctx.stroke(); for(let f = -2; f <= 2; f++){ const fa = angToDead + Math.PI + f * 0.28; ctx.beginPath(); ctx.moveTo(gx + Math.cos(fa)*10, gy + Math.sin(fa)*10); ctx.lineTo(gx + Math.cos(fa)*24, gy + Math.sin(fa)*24); ctx.stroke(); } } ctx.restore(); }; window.applyPart4Stage4Collision = function(ent){ if(!ent || typeof canvas === "undefined") return; const w = canvas.width || 1366, h = canvas.height || 768, er = (ent.r || 16) + 2; const owsonW = Math.round(w * 0.21), alleyR = Math.round(w * 0.43), cham = 56; const topWallY = 86, upperBendBot = Math.round(h * 0.44), streetTopY = h - 148, hudTopY = h - 84; if(ent.x < owsonW + er && ent.y < streetTopY + er){ const diagLimit = (owsonW + streetTopY - cham) + er * 1.414; if(ent.x + ent.y < diagLimit){ const dRight = (owsonW + er) - ent.x, dDown = (streetTopY + er) - ent.y, dDiag = (diagLimit - (ent.x + ent.y)) * 0.5; if(dDiag <= dRight && dDiag <= dDown){ ent.x += dDiag; ent.y += dDiag; } else if(dRight < dDown){ ent.x = owsonW + er; } else { ent.y = streetTopY + er; } } } const pushBox = (bx1, by1, bx2, by2) => { const cx = (bx1 + bx2) * 0.5, cy = (by1 + by2) * 0.5, hw = (bx2 - bx1) * 0.5, hh = (by2 - by1) * 0.5; const dx = ent.x - cx, dy = ent.y - cy, ox = (hw + er) - Math.abs(dx), oy = (hh + er) - Math.abs(dy); if(ox > 0 && oy > 0){ if(ox < oy){ ent.x += dx >= 0 ? ox : -ox; } else { ent.y += dy >= 0 ? oy : -oy; } } }; pushBox(owsonW - 10, -40, w + 40, topWallY); pushBox(alleyR, upperBendBot, w + 40, streetTopY); if(ent.x < er + 6){ ent.x = er + 6; } if(ent.x > w - er - 16){ ent.x = w - er - 16; } if(ent.y > hudTopY - er){ ent.y = hudTopY - er; } };
function drawPart4Stage5Background(ctx, w, h, t){
  const ck = w + "x" + h;
  if(!window._p4St5Cvs || window._p4St5Key !== ck){
    window._p4St5Cvs = document.createElement("canvas"); window._p4St5Cvs.width = w; window._p4St5Cvs.height = h; window._p4St5Key = ck;
    const c = window._p4St5Cvs.getContext("2d");
    const wallBotY = 128, roadTopY = 204, roadBotY = h - 134, hudTopY = h - 84, gateX = Math.round(w * 0.34);
    const roadG = c.createLinearGradient(0, roadTopY, 0, roadBotY);
    roadG.addColorStop(0, "#4a7858"); roadG.addColorStop(0.5, "#3d694b"); roadG.addColorStop(1, "#32583e");
    c.fillStyle = roadG; c.fillRect(0, 0, w, h);
    // 1. Dense Asphalt Aggregate Grain & Weathering Mottling
    for(let ax = 8; ax < w; ax += 14){
      for(let ay = roadTopY + 6; ay < roadBotY - 6; ay += 12){
        const hash = ((ax * 31 + ay * 17) % 19);
        c.fillStyle = hash < 6 ? "rgba(15,28,20,0.22)" : (hash > 14 ? "rgba(167,243,208,0.10)" : "rgba(25,45,32,0.14)");
        c.fillRect(ax + (hash % 5), ay + (hash % 3), 2, 2);
      }
    }
    // 2. Rectangular Tar-Sealed Asphalt Patch Slabs (authentic 1990s Japanese neighborhood road repairs)
    new Array(
      new Array(Math.round(w * 0.24), roadTopY + 46, 74, 34),
      new Array(Math.round(w * 0.56), roadTopY + 128, 92, 38),
      new Array(Math.round(w * 0.78), roadTopY + 62, 68, 30),
      new Array(Math.round(w * 0.36), roadBotY - 68, 84, 34)
    ).forEach(pt => {
      c.fillStyle = "rgba(32,56,40,0.52)"; c.fillRect(pt[0], pt[1], pt[2], pt[3]);
      c.strokeStyle = "rgba(15,23,18,0.72)"; c.lineWidth = 2.0; c.strokeRect(pt[0], pt[1], pt[2], pt[3]);
    });
    // 3. Branching Hairline Asphalt Crack Networks across the lanes
    c.strokeStyle = "rgba(15,28,20,0.52)"; c.lineWidth = 1.4;
    for(let ci = 0; ci < 14; ci++){
      let cx = 120 + ((ci * 173) % Math.max(200, w - 220));
      let cy = roadTopY + 24 + ((ci * 89) % Math.max(80, (roadBotY - roadTopY - 48)));
      c.beginPath(); c.moveTo(cx, cy);
      for(let seg = 0; seg < 5; seg++){
        cx += 18 + ((ci + seg) % 3) * 8;
        cy += (((ci * 7 + seg * 13) % 11) - 5) * 1.6;
        c.lineTo(cx, cy);
      }
      c.stroke();
    }
    // 4. Cast-Iron Gutter Storm Drain Grates along Upper & Lower Curbs
    new Array(Math.round(w * 0.16), Math.round(w * 0.42), Math.round(w * 0.68), Math.round(w * 0.86)).forEach(gx => {
      new Array(roadTopY + 3, roadBotY - 15).forEach(gy => {
        c.fillStyle = "#1e293b"; c.fillRect(gx, gy, 28, 12);
        c.strokeStyle = "#64748b"; c.lineWidth = 1.1; c.strokeRect(gx, gy, 28, 12);
        for(let sl = gx + 4; sl < gx + 26; sl += 4){ c.beginPath(); c.moveTo(sl, gy + 2); c.lineTo(sl, gy + 10); c.stroke(); }
      });
    });
    // 5. Japanese Morioh Cast-Iron Manhole Covers
    new Array(new Array(Math.round(w * 0.31), Math.round((roadTopY + roadBotY) * 0.36)), new Array(Math.round(w * 0.64), Math.round((roadTopY + roadBotY) * 0.66))).forEach(mh => {
      c.fillStyle = "#334155"; c.strokeStyle = "#0f172a"; c.lineWidth = 2.0;
      c.beginPath(); c.arc(mh[0], mh[1], 16, 0, 6.283); c.fill(); c.stroke();
      c.strokeStyle = "#64748b"; c.lineWidth = 1.2;
      c.beginPath(); c.arc(mh[0], mh[1], 11, 0, 6.283); c.arc(mh[0], mh[1], 5, 0, 6.283); c.stroke();
    });
    // 6. Solid White Morioh Center Divider, Shoulder Lines, Lane Arrows & Left Crosswalk
    const midRoadY = Math.round((roadTopY + roadBotY) * 0.5);
    c.fillStyle = "rgba(248,250,252,0.88)";
    c.fillRect(96, midRoadY - 3, w - 116, 6);
    c.fillStyle = "rgba(248,250,252,0.58)";
    c.fillRect(96, roadTopY + 16, w - 116, 3);
    c.fillRect(96, roadBotY - 19, w - 116, 3);
    // Painted white Japanese directional lane arrows
    c.fillStyle = "rgba(248,250,252,0.52)";
    new Array(Math.round(w * 0.38), Math.round(w * 0.72)).forEach(ax => {
      const ayTop = Math.round((roadTopY + midRoadY) * 0.5);
      c.beginPath(); c.moveTo(ax - 24, ayTop); c.lineTo(ax - 6, ayTop - 9); c.lineTo(ax - 6, ayTop - 4); c.lineTo(ax + 24, ayTop - 4); c.lineTo(ax + 24, ayTop + 4); c.lineTo(ax - 6, ayTop + 4); c.lineTo(ax - 6, ayTop + 9); c.closePath(); c.fill();
      const ayBot = Math.round((midRoadY + roadBotY) * 0.5);
      c.beginPath(); c.moveTo(ax + 24, ayBot); c.lineTo(ax + 6, ayBot - 9); c.lineTo(ax + 6, ayBot - 4); c.lineTo(ax - 24, ayBot - 4); c.lineTo(ax - 24, ayBot + 4); c.lineTo(ax + 6, ayBot + 4); c.lineTo(ax + 6, ayBot + 9); c.closePath(); c.fill();
    });
    c.fillStyle = "rgba(248,250,252,0.85)";
    for(let cy = roadTopY + 14; cy < roadBotY - 14; cy += 22){ c.fillRect(26, cy, 54, 11); }
    // 7. Diagonal Overhead Utility Wire Shadows across the street
    c.strokeStyle = "rgba(15,23,42,0.16)"; c.lineWidth = 2.0;
    c.beginPath(); c.moveTo(Math.round(w * 0.20), roadTopY); c.lineTo(Math.round(w * 0.34), roadBotY); c.moveTo(Math.round(w * 0.21), roadTopY); c.lineTo(Math.round(w * 0.35), roadBotY); c.stroke();
    const walkG = c.createLinearGradient(0, wallBotY, 0, roadTopY);
    walkG.addColorStop(0, "#bfa39e"); walkG.addColorStop(1, "#a38580");
    c.fillStyle = walkG; c.fillRect(0, wallBotY, w, roadTopY - wallBotY);
    c.strokeStyle = "rgba(63,46,62,0.34)"; c.lineWidth = 1.3;
    for(let tx = 0; tx < w; tx += 36){ c.beginPath(); c.moveTo(tx, wallBotY); c.lineTo(tx, roadTopY); c.stroke(); }
    for(let ty = wallBotY; ty <= roadTopY; ty += 26){ c.beginPath(); c.moveTo(0, ty); c.lineTo(w, ty); c.stroke(); }
    c.fillStyle = "#cbd5e1"; c.fillRect(0, roadTopY - 7, w, 7); c.strokeStyle = "#1e293b"; c.lineWidth = 1.5; c.strokeRect(0, roadTopY - 7, w, 7);
    c.fillStyle = "rgba(30,27,46,0.24)"; c.fillRect(0, wallBotY, w, 18);
    c.fillStyle = "#cbd5e1"; c.fillRect(0, roadBotY, w, 7); c.strokeRect(0, roadBotY, w, 7);
    const grassG = c.createLinearGradient(0, roadBotY + 7, 0, roadBotY + 28);
    grassG.addColorStop(0, "#16a34a"); grassG.addColorStop(1, "#15803d");
    c.fillStyle = grassG; c.fillRect(0, roadBotY + 7, w, 21);
    c.fillStyle = "#b59893"; c.fillRect(0, roadBotY + 28, w, hudTopY - (roadBotY + 28));
    // 4. Sectioned Bird's-Eye Morioh Residential House Lots
    const lot1X = 10, lot1W = Math.round(w * 0.27);
    const lot2X = lot1X + lot1W + 24, lot2W = Math.round(w * 0.34);
    const lot3X = lot2X + lot2W + 24, lot3W = Math.max(180, w - lot3X - 10);
    const drawBrickWall = (bx, by, bw, bh) => {
      c.fillStyle = "#9a3412"; c.strokeStyle = "#1c1917"; c.lineWidth = 1.6;
      c.fillRect(bx, by, bw, bh); c.strokeRect(bx, by, bw, bh);
      c.strokeStyle = "rgba(254,215,170,0.28)"; c.lineWidth = 1.0;
      for(let my = by + 6; my < by + bh; my += 6){ c.beginPath(); c.moveTo(bx, my); c.lineTo(bx + bw, my); c.stroke(); }
      for(let mx = bx + 12; mx < bx + bw; mx += 16){ c.beginPath(); c.moveTo(mx, by); c.lineTo(mx, by + bh); c.stroke(); }
    };
    const drawShutteredWindow = (wx, wy, ww, wh, shutterCol) => {
      c.fillStyle = shutterCol; c.strokeStyle = "#1c1917"; c.lineWidth = 1.2;
      c.fillRect(wx - ww * 0.5 - 7, wy, 7, wh); c.strokeRect(wx - ww * 0.5 - 7, wy, 7, wh);
      c.fillRect(wx + ww * 0.5, wy, 7, wh); c.strokeRect(wx + ww * 0.5, wy, 7, wh);
      c.strokeStyle = "rgba(0,0,0,0.45)"; c.lineWidth = 0.9;
      for(let ly = wy + 4; ly < wy + wh - 2; ly += 4){
        c.beginPath(); c.moveTo(wx - ww * 0.5 - 6, ly); c.lineTo(wx - ww * 0.5 - 1, ly);
        c.moveTo(wx + ww * 0.5 + 1, ly); c.lineTo(wx + ww * 0.5 + 6, ly); c.stroke();
      }
      c.fillStyle = "#1e293b"; c.fillRect(wx - ww * 0.5, wy, ww, wh);
      c.fillStyle = "rgba(254,240,138,0.22)"; c.fillRect(wx - ww * 0.5 + 2, wy + 2, ww - 4, wh * 0.45);
      c.strokeStyle = "#f8fafc"; c.lineWidth = 1.1; c.strokeRect(wx - ww * 0.5, wy, ww, wh);
      c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx, wy + wh); c.moveTo(wx - ww * 0.5, wy + wh * 0.5); c.lineTo(wx + ww * 0.5, wy + wh * 0.5); c.stroke();
      c.fillStyle = "#451a03"; c.fillRect(wx - ww * 0.5 - 8, wy - 2, ww + 16, 3); c.fillRect(wx - ww * 0.5 - 8, wy + wh, ww + 16, 3);
    };
    c.fillStyle = "#14532d"; c.fillRect(0, 0, w, wallBotY);
    new Array(lot1X + lot1W + 12, lot2X + lot2W + 12).forEach(sx => {
      c.fillStyle = "#334155"; c.fillRect(sx - 2, 0, 4, wallBotY);
      for(let sy = 14; sy < wallBotY - 10; sy += 24){
        c.fillStyle = "#166534"; c.beginPath(); c.arc(sx, sy, 13, 0, 6.283); c.fill();
        c.fillStyle = "#22c55e"; c.beginPath(); c.arc(sx - 3, sy - 3, 6, 0, 6.283); c.fill();
      }
    });
    const r1G = c.createLinearGradient(0, 0, 0, 66);
    r1G.addColorStop(0, "#14532d"); r1G.addColorStop(0.45, "#166534"); r1G.addColorStop(1, "#15803d");
    c.fillStyle = r1G; c.strokeStyle = "#052e16"; c.lineWidth = 2.2;
    c.fillRect(lot1X, 0, lot1W, 66); c.strokeRect(lot1X, 0, lot1W, 66);
    c.strokeStyle = "rgba(5,46,22,0.52)"; c.lineWidth = 1.2;
    for(let ry = 11; ry < 64; ry += 11){ c.beginPath(); c.moveTo(lot1X, ry); c.lineTo(lot1X + lot1W, ry); c.stroke(); }
    for(let rx = lot1X + 16; rx < lot1X + lot1W - 8; rx += 18){ c.beginPath(); c.moveTo(rx, 0); c.lineTo(rx, 66); c.stroke(); }
    c.strokeStyle = "#4ade80"; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(lot1X + 24, 28); c.lineTo(lot1X + lot1W - 24, 28);
    c.moveTo(lot1X, 0); c.lineTo(lot1X + 24, 28); c.lineTo(lot1X, 66);
    c.moveTo(lot1X + lot1W, 0); c.lineTo(lot1X + lot1W - 24, 28); c.lineTo(lot1X + lot1W, 66); c.stroke();
    c.fillStyle = "#fef3c7"; c.strokeStyle = "#1e293b"; c.lineWidth = 1.8;
    c.fillRect(lot1X, 66, lot1W, 38); c.strokeRect(lot1X, 66, lot1W, 38);
    c.fillStyle = "rgba(15,23,42,0.22)"; c.fillRect(lot1X, 66, lot1W, 6);
    c.fillStyle = "#64748b"; c.fillRect(lot1X + 4, 66, 4, 38);
    drawShutteredWindow(lot1X + Math.round(lot1W * 0.24), 74, 20, 20, "#78350f");
    drawShutteredWindow(lot1X + Math.round(lot1W * 0.56), 74, 20, 20, "#78350f");
    const g1X = lot1X + lot1W - 56;
    drawBrickWall(lot1X, 104, lot1W - 56, 24);
    c.fillStyle = "#15803d"; c.beginPath(); c.arc(lot1X + 28, 106, 9, 0, 6.283); c.arc(lot1X + 64, 106, 8, 0, 6.283); c.fill();
    c.fillStyle = "#6ee7b7"; c.strokeStyle = "#064e3b"; c.lineWidth = 2.0;
    c.fillRect(g1X, 82, 48, 46); c.strokeRect(g1X, 82, 48, 46);
    c.fillStyle = "#a7f3d0"; c.fillRect(g1X + 7, 89, 34, 39);
    c.strokeStyle = "#047857"; c.lineWidth = 1.2;
    for(let gx = g1X + 13; gx < g1X + 38; gx += 6){ c.beginPath(); c.moveTo(gx, 91); c.lineTo(gx, 126); c.stroke(); }
    c.fillStyle = "#facc15"; c.fillRect(g1X + 22, 106, 4, 6);
    const r2G = c.createLinearGradient(0, 0, 0, 62);
    r2G.addColorStop(0, "#7f1d1d"); r2G.addColorStop(0.5, "#991b1b"); r2G.addColorStop(1, "#b91c1c");
    c.fillStyle = r2G; c.strokeStyle = "#450a0a"; c.lineWidth = 2.2;
    c.fillRect(lot2X, 0, lot2W, 62); c.strokeRect(lot2X, 0, lot2W, 62);
    c.strokeStyle = "rgba(69,10,10,0.48)"; c.lineWidth = 1.2;
    for(let ry = 10; ry < 60; ry += 10){ c.beginPath(); c.moveTo(lot2X, ry); c.lineTo(lot2X + lot2W, ry); c.stroke(); }
    for(let rx = lot2X + 14; rx < lot2X + lot2W - 8; rx += 16){ c.beginPath(); c.moveTo(rx, 0); c.lineTo(rx, 62); c.stroke(); }
    c.strokeStyle = "#fca5a5"; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(lot2X + 22, 24); c.lineTo(lot2X + lot2W - 22, 24);
    c.moveTo(lot2X, 0); c.lineTo(lot2X + 22, 24); c.lineTo(lot2X, 62);
    c.moveTo(lot2X + lot2W, 0); c.lineTo(lot2X + lot2W - 22, 24); c.lineTo(lot2X + lot2W, 62); c.stroke();
    drawBrickWall(lot2X + lot2W - 36, 6, 18, 20);
    new Array(lot2X + Math.round(lot2W * 0.34), lot2X + Math.round(lot2W * 0.68)).forEach(dx => {
      c.fillStyle = "#7f1d1d"; c.strokeStyle = "#450a0a"; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(dx - 17, 47); c.lineTo(dx, 28); c.lineTo(dx + 17, 47); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = "#fef3c7"; c.fillRect(dx - 11, 45, 22, 17); c.strokeRect(dx - 11, 45, 22, 17);
      c.fillStyle = "#1e293b"; c.fillRect(dx - 7, 48, 14, 12);
      c.strokeStyle = "#f8fafc"; c.lineWidth = 0.9; c.beginPath(); c.moveTo(dx, 48); c.lineTo(dx, 60); c.stroke();
    });
    c.fillStyle = "#fef3c7"; c.strokeStyle = "#451a03"; c.lineWidth = 1.8;
    c.fillRect(lot2X, 62, lot2W, 44); c.strokeRect(lot2X, 62, lot2W, 44);
    c.fillStyle = "rgba(69,26,3,0.18)"; c.fillRect(lot2X, 62, lot2W, 6);
    c.strokeStyle = "rgba(180,83,9,0.34)"; c.lineWidth = 1.1;
    for(let sy = 68; sy < 104; sy += 5){ c.beginPath(); c.moveTo(lot2X + 2, sy); c.lineTo(lot2X + lot2W - 2, sy); c.stroke(); }
    c.fillStyle = "#78350f"; c.fillRect(lot2X + 3, 62, 4, 44); c.fillRect(lot2X + lot2W - 7, 62, 4, 44);
    const doorX = lot2X + Math.round(lot2W * 0.21);
    c.fillStyle = "#78350f"; c.strokeStyle = "#1c1917"; c.lineWidth = 1.6;
    c.fillRect(doorX - 12, 69, 24, 37); c.strokeRect(doorX - 12, 69, 24, 37);
    c.strokeStyle = "#b45309"; c.lineWidth = 1.1;
    c.strokeRect(doorX - 8, 73, 16, 12); c.strokeRect(doorX - 8, 88, 16, 14);
    c.fillStyle = "#facc15"; c.beginPath(); c.arc(doorX + 7, 88, 2.0, 0, 6.283); c.fill();
    c.fillStyle = "#92400e"; c.fillRect(doorX + 15, 78, 9, 6);
    c.fillStyle = "#cbd5e1"; c.strokeStyle = "#475569"; c.lineWidth = 1.1;
    c.fillRect(doorX - 15, 106, 30, 5); c.strokeRect(doorX - 15, 106, 30, 5);
    c.fillRect(doorX - 17, 111, 34, 5); c.strokeRect(doorX - 17, 111, 34, 5);
    new Array(0.45, 0.66, 0.86).forEach(wf => { drawShutteredWindow(lot2X + Math.round(lot2W * wf), 70, 20, 26, "#92400e"); });
    c.fillStyle = "#bbf7d0"; c.strokeStyle = "#064e3b"; c.lineWidth = 1.5;
    c.fillRect(lot2X, 106, lot2W, 12); c.strokeRect(lot2X, 106, lot2W, 12);
    drawBrickWall(lot2X, 118, lot2W, 10);
    new Array(lot2X + 16, lot2X + Math.round(lot2W * 0.52), lot2X + lot2W - 18).forEach(bx => {
      c.fillStyle = "#15803d"; c.beginPath(); c.arc(bx, 111, 8, 0, 6.283); c.fill();
      c.fillStyle = "#f472b6"; c.beginPath(); c.arc(bx - 2, 109, 2.5, 0, 6.283); c.fill();
    });
    c.fillStyle = "#dc2626"; c.strokeStyle = "#1c1917"; c.lineWidth = 1.4;
    c.fillRect(doorX - 26, 103, 11, 15); c.strokeRect(doorX - 26, 103, 11, 15);
    c.fillStyle = "#ffffff"; c.fillRect(doorX - 24, 106, 7, 3);
    const crX = lot2X + Math.round(lot2W * 0.74), crY = 113;
    c.fillStyle = "#64748b"; c.beginPath(); c.arc(crX, crY, 7, 0, 6.283); c.fill();
    c.strokeStyle = "#334155"; c.lineWidth = 1.4;
    for(let k = 0; k < 7; k++){ const ka = (k / 7) * 6.283; c.beginPath(); c.moveTo(crX, crY); c.lineTo(crX + Math.cos(ka) * 14, crY + Math.sin(ka) * 10); c.stroke(); }
    const r3G = c.createLinearGradient(0, 0, 0, 64);
    r3G.addColorStop(0, "#172554"); r3G.addColorStop(0.5, "#1e3a8a"); r3G.addColorStop(1, "#1d4ed8");
    c.fillStyle = r3G; c.strokeStyle = "#0f172a"; c.lineWidth = 2.2;
    c.fillRect(lot3X, 0, lot3W, 64); c.strokeRect(lot3X, 0, lot3W, 64);
    c.strokeStyle = "rgba(15,23,42,0.48)"; c.lineWidth = 1.2;
    for(let ry = 11; ry < 62; ry += 11){ c.beginPath(); c.moveTo(lot3X, ry); c.lineTo(lot3X + lot3W, ry); c.stroke(); }
    for(let rx = lot3X + 16; rx < lot3X + lot3W - 8; rx += 18){ c.beginPath(); c.moveTo(rx, 0); c.lineTo(rx, 64); c.stroke(); }
    c.strokeStyle = "#93c5fd"; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(lot3X + 24, 26); c.lineTo(lot3X + lot3W - 24, 26);
    c.moveTo(lot3X, 0); c.lineTo(lot3X + 24, 26); c.lineTo(lot3X, 64);
    c.moveTo(lot3X + lot3W, 0); c.lineTo(lot3X + lot3W - 24, 26); c.lineTo(lot3X + lot3W, 64); c.stroke();
    c.fillStyle = "#38bdf8"; c.strokeStyle = "#0f172a"; c.lineWidth = 1.4;
    c.fillRect(lot3X + Math.round(lot3W * 0.45), 34, 22, 14); c.strokeRect(lot3X + Math.round(lot3W * 0.45), 34, 22, 14);
    c.fillStyle = "#e0f2fe"; c.strokeStyle = "#1e293b"; c.lineWidth = 1.8;
    c.fillRect(lot3X, 64, lot3W, 38); c.strokeRect(lot3X, 64, lot3W, 38);
    c.fillStyle = "rgba(15,23,42,0.20)"; c.fillRect(lot3X, 64, lot3W, 6);
    new Array(0.24, 0.52, 0.80).forEach(wf => { drawShutteredWindow(lot3X + Math.round(lot3W * wf), 71, 20, 22, "#475569"); });
    c.fillStyle = "#6ee7b7"; c.strokeStyle = "#064e3b"; c.lineWidth = 1.6;
    c.fillRect(lot3X, 102, lot3W, 14); c.strokeRect(lot3X, 102, lot3W, 14);
    drawBrickWall(lot3X, 116, lot3W, 12);
    new Array(lot3X + 20, lot3X + lot3W - 22).forEach((tx, idx) => {
      c.fillStyle = "#064e3b"; c.strokeStyle = "#022c22"; c.lineWidth = 1.8;
      c.beginPath(); c.arc(tx, 52 + idx * 8, 19, 0, 6.283); c.fill(); c.stroke();
      c.fillStyle = "#047857"; c.beginPath(); c.arc(tx - 4, 48 + idx * 8, 9, 0, 6.283); c.fill();
    });
  }
  ctx.drawImage(window._p4St5Cvs, 0, 0);
}
window.applyPart4Stage5Collision = function(ent){
  if(!ent || typeof canvas === "undefined") return;
  const w = canvas.width || 1366, h = canvas.height || 768, er = (ent.r || 16) + 2;
  const wallBotY = 128, hudTopY = h - 84;
  if(ent.y < wallBotY + er) ent.y = wallBotY + er;
  if(ent.y > hudTopY - er) ent.y = hudTopY - er;
  if(ent.x < er + 8) ent.x = er + 8;
  if(ent.x > w - er - 8) ent.x = w - er - 8;
};
window.drawPart4Background = function(ctx, w, h, stage, t){
  if(stage === 5){ drawPart4Stage5Background(ctx, w, h, t); return; } if(stage === 2){ drawPart4Stage2Background(ctx, w, h, t); return; } if(stage === 3){ drawPart4Stage3Background(ctx, w, h, t); return; } if(stage === 4){ drawPart4Stage4Background(ctx, w, h, t); return; }
  // 1. Full Edge-to-Edge Morioh Mint-Sage Stone-Tiled Plaza Ground (Matching Reference Image)
  const bgG = ctx.createRadialGradient(w * 0.5, h * 0.5, 60, w * 0.5, h * 0.5, w * 0.65);
  bgG.addColorStop(0, "#dcf2df"); bgG.addColorStop(0.65, "#c4e5c8"); bgG.addColorStop(1, "#a7cfa9");
  ctx.fillStyle = bgG; ctx.fillRect(0, 0, w, h);
  const ts = 40;
  for(let gy = 90; gy < h - 90; gy += ts){
    for(let gx = 18; gx < w - 18; gx += ts){
      const hsh = ((Math.floor(gx / ts) * 7 + Math.floor(gy / ts) * 13) % 6);
      ctx.fillStyle = hsh === 0 ? "rgba(255,255,255,0.16)" : (hsh === 1 ? "rgba(15,23,42,0.05)" : (hsh === 2 ? "rgba(254,243,199,0.12)" : "rgba(0,0,0,0)"));
      ctx.fillRect(gx + 1, gy + 1, ts - 2, ts - 2);
      ctx.strokeStyle = "rgba(51,65,85,0.15)"; ctx.lineWidth = 1.0; ctx.strokeRect(gx, gy, ts, ts);
    }
  }
  // 2. Full-Arena Textured Ochre-Taupe Sidewalk & Stone Curb (Matching Reference Image Color & Slab Texture!)
  ctx.save();
  ctx.fillStyle = "#b5a07e";
  ctx.beginPath();
  ctx.moveTo(18, 90); ctx.lineTo(w - 18, 90); ctx.lineTo(w - 18, h - 90); ctx.lineTo(w - 64, h - 90);
  ctx.lineTo(w - 64, 290); ctx.quadraticCurveTo(w - 68, 266, w - 115, 264);
  ctx.lineTo(255, 264); ctx.quadraticCurveTo(186, 270, 180, 325);
  ctx.lineTo(180, h - 90); ctx.lineTo(18, h - 90); ctx.closePath(); ctx.fill();
  // Individual Stone Block Joint Lines Across the Ochre-Taupe Sidewalk
  ctx.save(); ctx.clip();
  ctx.strokeStyle = "rgba(87,71,48,0.34)"; ctx.lineWidth = 1.2;
  for(let sy = 90; sy < h - 90; sy += 26){
    const off = (Math.floor(sy / 26) % 2) * 18;
    for(let sx = 18 + off; sx < w - 18; sx += 36) ctx.strokeRect(sx, sy, 36, 26);
  }
  ctx.restore();
  // Crisp Light-Gray Raised Stone Curb Separating Sidewalk From Mint-Sage Plaza
  ctx.strokeStyle = "#d6d3d1"; ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(180, h - 90); ctx.lineTo(180, 325); ctx.quadraticCurveTo(186, 270, 255, 264);
  ctx.lineTo(w - 115, 264); ctx.quadraticCurveTo(w - 68, 266, w - 64, 290); ctx.lineTo(w - 64, h - 90);
  ctx.stroke();
  ctx.strokeStyle = "#57534e"; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
  // 3. Top-Left Tilted Corner Building + Left Vertical ARCADE / SHOP Building + Packed Sidewalk Props
  ctx.save(); ctx.translate(142, 165); ctx.rotate(-0.68);
  ctx.fillStyle = "rgba(0,0,0,0.32)"; ctx.beginPath(); ctx.roundRect(-52, -46, 108, 96, 14); ctx.fill();
  ctx.fillStyle = "#f5ebd6"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-54, -48, 108, 96, 14); ctx.fill(); ctx.stroke();
  drawMoriohRoof(ctx, -43, -37, 86, 74, false);
  ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.2; ctx.fillRect(-10, -10, 20, 20); ctx.strokeRect(-10, -10, 20, 20);
  ctx.restore();
  const lTop = 295, lBot = h - 104, lH = lBot - lTop;
  ctx.fillStyle = "rgba(0,0,0,0.32)"; ctx.beginPath(); ctx.roundRect(30, lTop + 4, 118, lH, 14); ctx.fill();
  ctx.fillStyle = "#efe5d1"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(26, lTop, 118, lH, 14); ctx.fill(); ctx.stroke();
  drawMoriohRoof(ctx, 35, lTop + 9, 100, lH - 18, true);
  ctx.fillStyle = "#10b981"; ctx.fillRect(142, lTop + 28, 14, 110);
  ctx.fillStyle = "#fef9c3"; for(let ay = lTop + 32; ay < lTop + 132; ay += 16) ctx.fillRect(143, ay, 12, 8);

  for(let bk = 0; bk < 4; bk++){
    const by = lBot - 85 + bk * 16; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(148, by); ctx.lineTo(168, by); ctx.stroke();
    ctx.fillStyle = "#ef4444"; ctx.fillRect(154, by - 2, 8, 4);
  }
  drawMoriohTree(ctx, 205, 226, 18); drawMoriohTree(ctx, 202, lBot - 18, 20);
  // 4. Top-Center Main Morioh Station & Full-Width Right Commercial Wing (Reaches All the Way to Right Edge!)
  const stX = 262, stW = 285, stY = 112, stH = 114;
  ctx.fillStyle = "rgba(0,0,0,0.32)"; ctx.beginPath(); ctx.roundRect(stX + 4, stY + 4, stW, stH, 14); ctx.fill();
  ctx.fillStyle = "#e7dcc4"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(stX + 36, 90, stW - 72, 26, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f5ebd6"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(stX, stY, stW, stH, 14); ctx.fill(); ctx.stroke();
  drawMoriohRoof(ctx, stX + 10, stY + 9, stW - 20, stH - 18, false);
  ctx.fillStyle = "#0d9488"; ctx.strokeStyle = "#042f2e"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(stX + 94, stY + stH - 12, 96, 20, 4); ctx.fill(); ctx.stroke();
  const dG = ctx.createRadialGradient(stX + stW * 0.5 - 6, stY + stH * 0.5 - 8, 4, stX + stW * 0.5, stY + stH * 0.5 - 2, 36);
  dG.addColorStop(0, "#5eead4"); dG.addColorStop(0.55, "#0f766e"); dG.addColorStop(1, "#042f2e");
  ctx.fillStyle = dG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(stX + stW * 0.5, stY + stH * 0.5 - 2, 34, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(254,249,199,0.35)"; ctx.lineWidth = 1.2;
  for(let r = 0; r < 8; r++){ const ra = (r / 8) * 6.283; ctx.beginPath(); ctx.moveTo(stX + stW * 0.5, stY + stH * 0.5 - 2); ctx.lineTo(stX + stW * 0.5 + Math.cos(ra)*33, stY + stH * 0.5 - 2 + Math.sin(ra)*33); ctx.stroke(); }
  ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(stX + stW * 0.5, stY + stH * 0.5 - 2, 5.5, 0, 6.283); ctx.fill(); ctx.stroke();
  new Array(stX + 62, stX + 76).forEach(bx => { ctx.fillStyle = "#0d9488"; ctx.strokeStyle = "#042f2e"; ctx.lineWidth = 1.4; ctx.fillRect(bx, stY + stH - 4, 11, 14); ctx.strokeRect(bx, stY + stH - 4, 11, 14); });
  drawMoriohTree(ctx, stX + 32, stY + stH + 6, 19); drawMoriohTree(ctx, stX + stW - 32, stY + stH + 6, 19);
  const rX = 558, rW = Math.max(240, w - 582);
  ctx.fillStyle = "rgba(0,0,0,0.32)"; ctx.beginPath(); ctx.roundRect(rX + 4, stY + 4, rW, stH, 14); ctx.fill();
  ctx.fillStyle = "#efe5d1"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(rX, stY, rW, stH, 14); ctx.fill(); ctx.stroke();
  drawMoriohRoof(ctx, rX + 10, stY + 9, rW - 20, stH - 18, false);
  for(let vx = rX + 60; vx < rX + rW - 50; vx += 115){
    ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.2; ctx.fillRect(vx, stY + 42, 24, 22); ctx.strokeRect(vx, stY + 42, 24, 22);
    ctx.fillStyle = "#b45309"; ctx.fillRect(vx - 10, stY + stH + 2, 38, 10); ctx.strokeRect(vx - 10, stY + stH + 2, 38, 10);
  }
  drawMoriohTree(ctx, rX + 26, stY + stH + 10, 17); drawMoriohTree(ctx, rX + rW - 28, stY + stH + 10, 18);

  // 6. Full Sandstone-Filled Middle Plaza Island + 4 Corner Crosswalks + Fountain Pool, Foliage & Bench
  const pzX = Math.max(260, w * 0.22), pzY = Math.max(348, h * 0.47);
  const pzW = Math.min(720, w - pzX - 145), pzH = Math.min(255, h - pzY - 120);
  const pzCx = pzX + pzW * 0.5, pzCy = pzY + pzH * 0.5;
  new Array(new Array(pzX, pzY, -0.78), new Array(pzX + pzW, pzY, 0.78), new Array(pzX, pzY + pzH, 0.78), new Array(pzX + pzW, pzY + pzH, -0.78)).forEach(cw => {
    ctx.save(); ctx.translate(cw[0], cw[1]); ctx.rotate(cw[2]); ctx.fillStyle = "rgba(255,255,255,0.78)";
    for(let s = -22; s <= 22; s += 11) ctx.fillRect(s - 3, -18, 6, 36); ctx.restore();
  });
  ctx.fillStyle = "rgba(0,0,0,0.26)"; ctx.beginPath(); ctx.roundRect(pzX + 4, pzY + 5, pzW, pzH, 16); ctx.fill();
  ctx.fillStyle = "#b5a07e"; ctx.strokeStyle = "#d6d3d1"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(pzX, pzY, pzW, pzH, 16); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.roundRect(pzX, pzY, pzW, pzH, 16); ctx.clip();
  ctx.strokeStyle = "rgba(87,71,48,0.34)"; ctx.lineWidth = 1.2;
  for(let gy = pzY; gy < pzY + pzH; gy += 24){
    const off = (Math.floor(gy / 24) % 2) * 18;
    for(let gx = pzX + off; gx < pzX + pzW; gx += 36) ctx.strokeRect(gx, gy, 36, 24);
  }
  ctx.restore();
  const inW = Math.min(285, pzW * 0.44), inH = Math.min(118, pzH * 0.48);
  const ix0 = pzCx - inW * 0.5, iy0 = pzCy - inH * 0.5;
  ctx.fillStyle = "#0284c7"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(ix0 + 10, iy0 + 10, inW - 76, inH - 20, 12); ctx.fill(); ctx.stroke();

  ctx.fillStyle = "#1e293b"; ctx.fillRect(ix0 + inW - 54, pzCy - 20, 40, 40);
  ctx.fillStyle = "#b45309"; for(let sl = -16; sl <= 14; sl += 6) ctx.fillRect(ix0 + inW - 51, pzCy + sl, 34, 3.8);

  ctx.fillStyle = "#b5a07e"; ctx.fillRect(18, h - 108, w - 36, 18);
  ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.moveTo(22, h - 110); ctx.lineTo(w - 22, h - 110); ctx.stroke();
  for(let pg = 0; pg < 6; pg++){
    const px = pzX + 34 + pg * 28 + Math.sin(t * 1.4 + pg * 2) * 8, py2 = pzY + pzH - 22 + Math.cos(t * 1.8 + pg) * 5;
    ctx.save(); ctx.translate(px, py2); ctx.rotate(Math.sin(t + pg) * 0.5);
    ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.ellipse(0, 0, 4, 2.4, 0, 0, 6.283); ctx.fill(); ctx.restore();
  }
  ctx.strokeStyle = "#312e81"; ctx.lineWidth = 5; ctx.strokeRect(18, 90, w - 36, h - 180);
};
window.drawPart4EnemyModel = function(ctx, en){ if(typeof drawPart4Stage2Enemy === "function" && drawPart4Stage2Enemy(ctx, en)) return true; if(typeof drawPart4Stage2Enemy === "function" && drawPart4Stage2Enemy(ctx, en)) return true;
  const fc = en && en.faction ? en.faction : "";
  if(!fc.startsWith("p4_")) return false;
  const now = performance.now() * 0.008;
  const ph = (en.animPhase || 0) + now;
  const atk = (en.attackCd !== undefined && en.attackCd < 0.24) ? Math.sin((1 - en.attackCd / 0.24) * Math.PI) : 0;
  const stride = Math.sin(ph) * 3.4, sw = Math.sin(ph) * 0.24 + atk * 1.15;
  const sc = (en.r || 18) / 18;
  ctx.save(); ctx.scale(sc, sc);
  if(fc === "p4_delinquent"){
    if(en.hairColIdx === undefined) en.hairColIdx = Math.floor(Math.random() * 5);
    const hCols = new Array("#090d16", "#eab308", "#5c2d16", "#7f1d1d", "#1e1b4b");
    const hHis = new Array("#7c3aed", "#fef08a", "#b45309", "#f87171", "#818cf8");
    if(typeof drawJoJoNpcBody === "function"){
      drawJoJoNpcBody(ctx, en, {
        coat: "#581c87", shoulder: "#6b21a8", sleeve: "#4c1d95", cuff: "#facc15",
        shirt: "#fef9c3", lapel: "#7e22ce", skin: "#fed7aa",
        hair: hCols[en.hairColIdx], hairHi: hHis[en.hairColIdx],
        wpn: (c, x, y) => { c.fillStyle = "#facc15"; c.strokeStyle = "#713f12"; c.lineWidth = 1.1; c.beginPath(); c.roundRect(x - 1, y - 3.5, 3.2, 7, 1.2); c.fill(); c.stroke(); },
        offWpn: (c, x, y) => { c.fillStyle = "#facc15"; c.strokeStyle = "#713f12"; c.lineWidth = 1.1; c.beginPath(); c.roundRect(x - 1, y - 3.5, 3.2, 7, 1.2); c.fill(); c.stroke(); }
      });
    }
  } else if(fc === "p4_harvest_scout"){
    // Canon Harvest Stand (Matching Reference Image: Plump Golden-Amber Egg Body, Dark-Plum Stripes, 4 Striped Arms & Red-Grid Eyes)
    new Array(new Array(-3, 14, 0.7), new Array(3, 17, 1.0)).forEach(arm => {
      new Array(-1, 1).forEach(sd => {
        ctx.save(); ctx.translate(arm[0], sd * arm[1]); ctx.rotate(sd * (sw * arm[2] + 0.25));
        ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#3b0764"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(-2, -3.2, 13, 6.4, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#3b0764"; ctx.fillRect(2, -2.8, 2.4, 5.6); ctx.fillRect(7, -2.8, 2.4, 5.6);
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(12, 0, 3.2, 0, 6.283); ctx.fill();
        ctx.restore();
      });
    });
    const hg = ctx.createRadialGradient(2, -3, 2, 0, 0, 16);
    hg.addColorStop(0, "#fef08a"); hg.addColorStop(0.55, "#f59e0b"); hg.addColorStop(1, "#b45309");
    ctx.fillStyle = hg; ctx.strokeStyle = "#3b0764"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.ellipse(0, 0, 14.5, 13.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    // Horizontal Dark-Plum Stripes Across Harvest's Torso
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 14, 13, 0, 0, 6.283); ctx.clip();
    ctx.fillStyle = "#3b0764";
    new Array(-10, -4, 2, 8).forEach(sx => ctx.fillRect(sx, -14, 2.6, 28));
    ctx.restore();
    // Large Compound Silver-White Eyes with Crimson Vertical Stripes
    new Array(-1, 1).forEach(sd => {
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#3b0764"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(7.5, sd * 4.8, 3.6, 4.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#dc2626"; ctx.fillRect(6.5, sd * 4.8 - 3, 2.2, 6);
    });
  } else if(fc === "p4_rhcp_spark"){ const sw = Math.sin(ph); const spG = ctx.createRadialGradient(0, 0, 4, 0, 0, 25); spG.addColorStop(0, "rgba(254,249,195,0.65)"); spG.addColorStop(0.55, "rgba(250,204,21,0.26)"); spG.addColorStop(1, "rgba(250,204,21,0)"); ctx.fillStyle = spG; ctx.beginPath(); ctx.arc(0, 0, 25, 0, 6.283); ctx.fill(); ctx.save(); ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 4.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-16, sw * 5, -24, -sw * 4); ctx.stroke(); ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-16, sw * 5, -23, -sw * 4); ctx.stroke(); ctx.restore(); new Array(-1, 1).forEach(sd => { ctx.save(); ctx.translate(2, sd * 11.5); ctx.rotate(sd * (sw * 0.42 + 0.22)); ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, 4.4, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(2, -2.5, 11, 5.0, 2.4); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.moveTo(13, -2.5); ctx.lineTo(18.5, 0); ctx.lineTo(13, 2.5); ctx.closePath(); ctx.fill(); ctx.restore(); }); const bg = ctx.createLinearGradient(-10, -10, 12, 10); bg.addColorStop(0, "#fef9c3"); bg.addColorStop(0.5, "#facc15"); bg.addColorStop(1, "#ca8a04"); ctx.fillStyle = bg; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(-1, 0, 10.5, 9.0, 0, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.0; ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(-2, -1); ctx.lineTo(-4, 3); ctx.lineTo(2, 5); ctx.stroke(); ctx.fillStyle = "#fef08a"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.arc(6.5, 0, 6.8, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#ca8a04"; new Array(-4.4, -2.2, 0, 2.2, 4.4).forEach(sy => { ctx.beginPath(); ctx.arc(9.8, sy, 1.35, 0, 6.283); ctx.fill(); }); ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.moveTo(12.5, -2.6); ctx.lineTo(19.5, 0); ctx.lineTo(12.5, 2.6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(10.6, -2.5, 1.3, 0, 6.283); ctx.arc(10.6, 2.5, 1.3, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.arc(2, -3, 1.5, 0, 6.283); ctx.fill(); } else if(fc === "p4_port_thug"){ if(typeof drawJoJoNpcBody === "function"){ drawJoJoNpcBody(ctx, en, { coat: "#ea580c", shoulder: "#f97316", sleeve: "#1e293b", cuff: "#f8fafc", shirt: "#1e293b", lapel: "#f8fafc", skin: "#fed7aa", hair: "#dc2626", hairHi: "#fca5a5", wpn: (c, x, y) => { c.save(); c.strokeStyle = "#1e293b"; c.lineWidth = 4.6; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 9, y - 13, x, y - 26); c.stroke(); c.strokeStyle = "#e2e8f0"; c.lineWidth = 2.6; c.setLineDash(new Array(4.2, 2.2)); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 9, y - 13, x, y - 26); c.stroke(); c.setLineDash(new Array()); c.restore(); } }); }
  } else if(fc === "p4_port_spotter"){
    if(typeof drawJoJoNpcBody === "function"){
      drawJoJoNpcBody(ctx, en, {
        coat: "#1e3a8a", shoulder: "#1d4ed8", sleeve: "#0f172a", cuff: "#38bdf8",
        shirt: "#38bdf8", lapel: "#facc15", skin: "#fed7aa",
        hair: "#0f172a", hairHi: "#38bdf8",
        wpn: (c, x, y) => { c.fillStyle = "#0f172a"; c.strokeStyle = "#38bdf8"; c.lineWidth = 1.1; c.beginPath(); c.roundRect(x - 2, y - 2, 22, 4, 1.5); c.fill(); c.stroke(); c.fillStyle = "#38bdf8"; c.fillRect(x + 4, y - 3.2, 6, 1.8); }
      });
    }
  } else if(fc === "p4_cheap_trick"){
    // Canon Cheap Trick (Tan-Ochre Ribbed Skin, Pink Zig-Zag Crown, Olive-Bronze Jaw Visor, Dark Brown Mantle & Blue Cuffs!)
    const sw = Math.sin(now || 0);
    ctx.save(); ctx.scale(0.92, 0.92);
    ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.beginPath(); ctx.ellipse(-2, 3, 11, 13, 0, 0, 6.283); ctx.fill();
    // Tan-ochre arms with dark brown veins, blue wrist cuffs & suction-tipped fingers
    new Array(-1, 1).forEach(sd => {
      ctx.save(); ctx.translate(2, sd * 11); ctx.rotate(sd * (sw * 0.4 + 0.35));
      ctx.fillStyle = "#c8a276"; ctx.strokeStyle = "#3f2305"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-2, -2.5, 11, 5.0, 2.4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1d4ed8"; ctx.fillRect(6, -2.8, 3.2, 5.6); ctx.strokeRect(6, -2.8, 3.2, 5.6);
      ctx.fillStyle = "#d4b483"; ctx.beginPath(); ctx.arc(11.5, 0, 3.2, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    // Dark chocolate-brown scalloped collar/mantle over tan-ochre torso
    ctx.fillStyle = "#c8a276"; ctx.strokeStyle = "#3f2305"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(-1, 0, 8.5, 10.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.ellipse(-1, 0, 7.6, 9.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    // Large domed head with pink zig-zag crown, violet slit eyes & olive-bronze jaw visor
    ctx.fillStyle = "#d4b483"; ctx.strokeStyle = "#3f2305"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.arc(3.5, 0, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f472b6";
    ctx.beginPath(); ctx.moveTo(-3.5, -4); ctx.lineTo(1, -2); ctx.lineTo(-1, 0); ctx.lineTo(1, 2); ctx.lineTo(-3.5, 4); ctx.arc(2.5, 0, 7.4, 2.2, 4.08); ctx.closePath(); ctx.fill();
    // Olive-bronze mechanical jaw-guard & ear bolts
    ctx.fillStyle = "#57534e"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(4.5, 0, 8.4, -1.15, 1.15); ctx.lineWidth = 3.6; ctx.stroke();
    ctx.fillStyle = "#818cf8"; ctx.beginPath(); ctx.ellipse(8.2, -3.0, 1.8, 1.1, 0, 0, 6.283); ctx.ellipse(8.2, 3.0, 1.8, 1.1, 0, 0, 6.283); ctx.fill();
    // Stare progress warning arc when latched onto player!
    if(en && en.latched && (en.stareTimer || 0) > 0){
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.arc(0, 0, 22, -1.57, -1.57 + Math.min(1, en.stareTimer / 0.85) * 6.283); ctx.stroke();
    }
    ctx.restore();
  } else if(fc === "p4_alley_voyeur"){
    if(typeof drawJoJoNpcBody === "function"){
      drawJoJoNpcBody(ctx, en, {
        coat: "#0d9488", shoulder: "#14b8a6", sleeve: "#0f766e", cuff: "#f8fafc",
        shirt: "#fef08a", lapel: "#ffffff", skin: "#fed7aa",
        hair: "#1e293b", hairHi: "#64748b",
        wpn: (c, x, y) => { c.fillStyle = "#1e293b"; c.strokeStyle = "#cbd5e1"; c.lineWidth = 1.2; c.fillRect(x - 1, y - 3.5, 6, 7); c.strokeRect(x - 1, y - 3.5, 6, 7); c.fillStyle = "#38bdf8"; c.beginPath(); c.arc(x + 5, y, 2.2, 0, 6.283); c.fill(); }
      });
    }
  } else if(fc === "p4_manga_inker"){
    if(typeof drawJoJoNpcBody === "function"){
      drawJoJoNpcBody(ctx, en, {
        coat: "#f8fafc", shoulder: "#e2e8f0", sleeve: "#cbd5e1", cuff: "#0f172a",
        shirt: "#0f172a", lapel: "#facc15", skin: "#fed7aa",
        hair: "#334155", hairHi: "#94a3b8",
        wpn: (c, x, y) => { c.fillStyle = "#facc15"; c.strokeStyle = "#090d16"; c.lineWidth = 1.1; c.beginPath(); c.moveTo(x, y - 2); c.lineTo(x + 12, y); c.lineTo(x, y + 2); c.closePath(); c.fill(); c.stroke(); }
      });
    }
    // Fluttering Heaven's Door open book pages across face!
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.2;
    ctx.fillRect(6, -7.5, 5.5, 7); ctx.strokeRect(6, -7.5, 5.5, 7);
    ctx.fillRect(6, 0.5, 5.5, 7); ctx.strokeRect(6, 0.5, 5.5, 7);
  } else if(fc === "p4_alley_spirit"){
    const spG = ctx.createRadialGradient(0, 0, 4, 0, 0, 24);
    spG.addColorStop(0, "rgba(192,132,252,0.62)"); spG.addColorStop(0.6, "rgba(56,189,248,0.28)"); spG.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = spG; ctx.beginPath(); ctx.arc(0, 0, 24, 0, 6.283); ctx.fill();
    if(typeof drawJoJoNpcBody === "function"){
      drawJoJoNpcBody(ctx, en, {
        coat: "#6b21a8", shoulder: "#9333ea", sleeve: "#581c87", cuff: "#38bdf8",
        shirt: "#38bdf8", lapel: "#e9d5ff", skin: "#e9d5ff",
        hair: "#c084fc", hairHi: "#ffffff"
      });
    }
  } else if(fc === "p4_surface_puppet"){
    // Canon Surface Wooden Mannequin Stand: Ball-Joint Limbs, Carved Wood Grain & Forehead Screws
    new Array(-1, 1).forEach(sd => {
      ctx.save(); ctx.translate(1, sd * 20); ctx.rotate(sd * sw * 0.55);
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, 6.4, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#b45309"; ctx.beginPath(); ctx.roundRect(3, -4.4, 15, 8.8, 3.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fde68a"; ctx.beginPath(); ctx.arc(17, 0, 4.2, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    const wg = ctx.createLinearGradient(-12, 0, 12, 0);
    wg.addColorStop(0, "#78350f"); wg.addColorStop(0.5, "#d97706"); wg.addColorStop(1, "#f59e0b");
    ctx.fillStyle = wg; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.roundRect(-12, -19, 24, 38, 8.5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#fef3c7"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, -17); ctx.lineTo(0, 17); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.stroke();
    ctx.fillStyle = "#fde68a"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(4.5, 0, 8.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.2;
    ctx.fillRect(6, -5.5, 6.5, 3); ctx.strokeRect(6, -5.5, 6.5, 3);
    ctx.fillRect(6, 2.5, 6.5, 3); ctx.strokeRect(6, 2.5, 6.5, 3);
  } else if(fc === "p4_rat_dart"){
    // Canon Ratt Stand (Matching Reference Image: Olive-Drab Riveted Bullet-Dome Turret, 4 Striding Legs, Fanged Jaw & Cyclops Glass Lens)
    const legSt = Math.sin(ph) * 2.5;
    new Array(new Array(-7, -14, -14 + legSt, -21), new Array(-7, 14, -14 - legSt, 21), new Array(6, -13, 13 - legSt, -20), new Array(6, 13, 13 + legSt, 20)).forEach(lg => {
      ctx.strokeStyle = "#1a2417"; ctx.lineWidth = 5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(lg[0], lg[1]); ctx.lineTo(lg[2], lg[3]); ctx.stroke();
      ctx.strokeStyle = "#6b7c5e"; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(lg[0], lg[1]); ctx.lineTo(lg[2], lg[3]); ctx.stroke();
      ctx.fillStyle = "#4d5d46"; ctx.strokeStyle = "#1a2417"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(lg[0], lg[1], 4.2, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    // Tapered Olive-Drab Sniper Gun Barrel Extending Forward
    ctx.fillStyle = "#4d5d46"; ctx.strokeStyle = "#1a2417"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(6, -4.5); ctx.lineTo(25, -2.5); ctx.lineTo(25, 2.5); ctx.lineTo(6, 4.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#a3e635"; ctx.beginPath(); ctx.arc(26, 0, 2.4, 0, 6.283); ctx.fill();
    // Riveted Bullet-Shaped Olive-Drab Turret Body
    const rg = ctx.createLinearGradient(-13, 0, 14, 0);
    rg.addColorStop(0, "#364231"); rg.addColorStop(0.55, "#5a6b4e"); rg.addColorStop(1, "#788a6b");
    ctx.fillStyle = rg; ctx.strokeStyle = "#1a2417"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.ellipse(0, 0, 15, 13, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    // Central Seam & Rivet Dots
    ctx.strokeStyle = "#263022"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.stroke();
    ctx.fillStyle = "#1a2417";
    new Array(-8, -2, 4).forEach(rx => { ctx.beginPath(); ctx.arc(rx, -3.5, 1.1, 0, 6.283); ctx.arc(rx, 3.5, 1.1, 0, 6.283); ctx.fill(); });
    // Large Glowing Glass Cyclops Lens & Fanged Jaw Tip
    const lg2 = ctx.createRadialGradient(5, -1, 1, 6, 0, 5.5);
    lg2.addColorStop(0, "#ffffff"); lg2.addColorStop(0.55, "#cbd5e1"); lg2.addColorStop(1, "#475569");
    ctx.fillStyle = lg2; ctx.strokeStyle = "#1a2417"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(6, 0, 5.2, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d6c7a9";
    ctx.beginPath(); ctx.moveTo(11, -5); ctx.lineTo(15, -3.5); ctx.lineTo(11, -2); ctx.moveTo(11, 5); ctx.lineTo(15, 3.5); ctx.lineTo(11, 2); ctx.fill();
  }
  ctx.restore();
  return true;
};
window.drawAngeloBossModel = function(ctx, en, isPortrait){
  const t = performance.now() * 0.007;
  const ext = (!isPortrait && en && en.standExtend > 0) ? 18 : 0;
  const atk = (!isPortrait && en && en.attackCd !== undefined && en.attackCd < 0.25) ? Math.sin((1 - en.attackCd / 0.25) * Math.PI) : 0;
  const stride = (!isPortrait && en) ? Math.sin((en.animPhase || 0) + t) * 3.4 : 0;
  const punch = atk * 7;
  ctx.save();
  ctx.scale(isPortrait ? 0.92 : 1.42, isPortrait ? 0.92 : 1.42);
  // 1. Aqua Necklace Stand (Glossy Translucent Liquid Refraction, Hydro-Aura, Orbiting Droplets & Emerald Cat-Eyes)
  ctx.save();
  if(!isPortrait && en && typeof state !== "undefined" && state.effects && state.effects.some(ef => ef && ef.owner === en && (ef.type === "angelo_geyser_controller" || ef.type === "angelo_geyser_trap" || ef.type === "angelo_infiltrator"))) { /* Aqua Necklace is inside player */ } else { ctx.translate(-15 - ext * 0.5, -17 - Math.sin(t * 1.4) * 2.0);
  ctx.scale(0.52, 0.52);
  ctx.strokeStyle = "rgba(56,189,248,0.42)"; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.arc(0, 0, 21 + Math.sin(t * 2.2) * 1.6, 0, 6.283); ctx.stroke();
  for(let dr = 0; dr < 3; dr++){
    const da = t * 1.8 + dr * 2.094;
    ctx.fillStyle = "rgba(186,230,253,0.85)";
    ctx.beginPath(); ctx.arc(Math.cos(da)*22, Math.sin(da)*22, 2.2, 0, 6.283); ctx.fill();
  }
  const aqG = ctx.createRadialGradient(-3, -4, 2, 0, 0, 22);
  aqG.addColorStop(0, "rgba(240,249,255,0.98)"); aqG.addColorStop(0.45, "rgba(56,189,248,0.90)"); aqG.addColorStop(1, "rgba(3,105,161,0.88)");
  ctx.strokeStyle = "#075985"; ctx.lineWidth = 1.25;
  new Array(-1, 1).forEach(sd => {
    ctx.fillStyle = aqG;
    ctx.beginPath(); ctx.roundRect(2, sd * 14.5 - 2.9, 12 + ext * 0.4 + punch, 5.8, 2.9); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, sd * 14.5, 4.9, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.ellipse(0, sd * 14.5, 2.7, 1.8, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#0d9488"; ctx.beginPath(); ctx.arc(0.3, sd * 14.5, 1.2, 0, 6.283); ctx.fill();
  });
  ctx.fillStyle = aqG;
  ctx.beginPath(); ctx.roundRect(-9.5, -15.5, 19, 31, 6.5); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.65)"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(-5, -11); ctx.lineTo(5, -11); ctx.moveTo(-5, 11); ctx.lineTo(5, 11); ctx.stroke();
  new Array(-5.4, 5.4).forEach(ey => {
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0c4a6e"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(4.8, ey, 3.2, 2.1, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#0d9488"; ctx.beginPath(); ctx.arc(5.1, ey, 1.4, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(5.6, ey - 0.6, 0.6, 0, 6.283); ctx.fill();
  });
  ctx.fillStyle = aqG; ctx.strokeStyle = "#075985"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(4, 0, 7.5, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(-3.5, 0); ctx.lineTo(11.5, 0); ctx.stroke(); }
  ctx.restore();
  // 2. Anjuro "Angelo" Katagiri (Imposing 1.24x Villain Scale, 3-Stop Shaded Sweatshirt & Denim Overalls, Fold Creases, Gold Buckles & Layered Hair)
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.34)"; ctx.beginPath(); ctx.ellipse(-1, 2, 16, 18, 0, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.0;
  ctx.beginPath(); ctx.ellipse(stride, -7.8, 6.0, 3.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-stride, 7.8, 6.0, 3.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  // Shaded Lavender Long-Sleeve Forearms with Fabric Creases & Ribbed Cuffs
  const slvG = ctx.createLinearGradient(2, 0, 16, 0);
  slvG.addColorStop(0, "#a855f7"); slvG.addColorStop(0.5, "#d8b4fe"); slvG.addColorStop(1, "#f3e8ff");
  new Array(-1, 1).forEach(sd => {
    const extArm = sd === 1 ? punch : punch * 0.35;
    ctx.fillStyle = slvG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.25;
    ctx.beginPath(); ctx.roundRect(2, sd * 14.8 - 3.0, 12.5 + extArm, 6.0, 3.0); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#6b21a8"; ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.moveTo(6, sd * 14.8 - 1.5); ctx.lineTo(9, sd * 14.8 + 1.5); ctx.stroke();
    ctx.fillStyle = "#f3e8ff"; ctx.fillRect(10.8 + extArm, sd * 14.8 - 2.4, 2.6, 4.8);
    ctx.fillStyle = "#d6d3d1"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.05;
    ctx.beginPath(); ctx.arc(14.8 + extArm, sd * 14.8, 3.4, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  // Torso: 3-Stop Shaded Lavender Sweatshirt + Weathered Slate-Teal Denim Overalls + Seam Lines + MILK Bib + Gold Buckles
  const shirtG = ctx.createRadialGradient(2, -3, 2, 0, 0, 18);
  shirtG.addColorStop(0, "#f3e8ff"); shirtG.addColorStop(0.6, "#d8b4fe"); shirtG.addColorStop(1, "#9333ea");
  ctx.fillStyle = shirtG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.roundRect(-9.5, -15.5, 19, 31, 6.5); ctx.fill(); ctx.stroke();
  const ovG = ctx.createLinearGradient(-9, 0, 8, 0);
  ovG.addColorStop(0, "#1e3a5f"); ovG.addColorStop(0.5, "#3b6998"); ovG.addColorStop(1, "#7dd3fc");
  ctx.fillStyle = ovG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.15;
  ctx.beginPath(); ctx.roundRect(-9, -12, 16, 24, 4.5); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#0c4a6e"; ctx.lineWidth = 1.0;
  ctx.beginPath(); ctx.moveTo(-2, -11); ctx.lineTo(-2, 11); ctx.stroke();
  ctx.fillStyle = "#477998"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.0;
  ctx.fillRect(-4.5, -11.2, 12, 3.6); ctx.strokeRect(-4.5, -11.2, 12, 3.6);
  ctx.fillRect(-4.5, 7.6, 12, 3.6); ctx.strokeRect(-4.5, 7.6, 12, 3.6);
  ctx.fillStyle = "#fefce8"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.roundRect(2.6, -7.2, 6.2, 14.4, 1.8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.ellipse(5.7, 0, 1.9, 4.5, 0, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.1;
  ctx.fillRect(5.4, -11.2, 3.0, 3.6); ctx.strokeRect(5.4, -11.2, 3.0, 3.6);
  ctx.fillRect(5.4, 7.6, 3.0, 3.6); ctx.strokeRect(5.4, 7.6, 3.0, 3.6);
  // Shaded Lavender Shoulder Pauldrons with Fold Highlights
  new Array(-1, 1).forEach(sd => {
    const shG = ctx.createRadialGradient(-1, sd * 14.8 - 1, 1, 0, sd * 14.8, 5.4);
    shG.addColorStop(0, "#f3e8ff"); shG.addColorStop(0.65, "#d8b4fe"); shG.addColorStop(1, "#9333ea");
    ctx.fillStyle = shG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.25;
    ctx.beginPath(); ctx.arc(0, sd * 14.8, 5.2, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  // Gaunt Ashen Face + Furrowed Brow + Multi-Toned Swept-Back Ash-Brown Hair
  const fcG = ctx.createRadialGradient(5, -1, 1, 4, 0, 7.8);
  fcG.addColorStop(0, "#f5f5f4"); fcG.addColorStop(0.7, "#d6d3d1"); fcG.addColorStop(1, "#a8a29e");
  ctx.fillStyle = fcG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(4.2, 0, 7.5, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(8.5, -3.5); ctx.lineTo(6.8, -1.2); ctx.moveTo(8.5, 3.5); ctx.lineTo(6.8, 1.2); ctx.stroke();
  const hrG = ctx.createLinearGradient(-9, 0, 6, 0);
  hrG.addColorStop(0, "#374151"); hrG.addColorStop(0.55, "#6b7280"); hrG.addColorStop(1, "#9ca3af");
  ctx.fillStyle = hrG; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(4.6, -6.6); ctx.lineTo(2.6, -3.4); ctx.lineTo(6.8, 0); ctx.lineTo(2.6, 3.4); ctx.lineTo(4.6, 6.6);
  ctx.lineTo(0.2, 8.8); ctx.lineTo(-1.4, 6.6); ctx.lineTo(-5.8, 8.6); ctx.lineTo(-5.6, 5.2); ctx.lineTo(-10.2, 4.4);
  ctx.lineTo(-7.8, 1.8); ctx.lineTo(-11.4, 0); ctx.lineTo(-7.8, -1.8); ctx.lineTo(-10.2, -4.4);
  ctx.lineTo(-5.6, -5.2); ctx.lineTo(-5.8, -8.6); ctx.lineTo(-1.4, -6.6); ctx.lineTo(0.2, -8.8);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#d1d5db"; ctx.lineWidth = 1.0;
  ctx.beginPath(); ctx.moveTo(3.8, -2.2); ctx.lineTo(-8.5, -3.4); ctx.moveTo(5.2, 0); ctx.lineTo(-9.6, 0); ctx.moveTo(3.8, 2.2); ctx.lineTo(-8.5, 3.4); ctx.stroke();
  ctx.restore();
  ctx.restore();
};
window.getAngeloMoves = function(en){
  const mv = new Array(
    { id: "angelo_water_shot", label: "AQUA NECKLACE: SUBTERRANEAN GEYSER ERUPTION!", windup: 0.62 },
    { id: "angelo_puddle_ambush", label: "PUDDLE INFILTRATION: TRACKING GEYSER SURGE!", windup: 0.68 },
    { id: "angelo_liquid_lunge", label: "LIQUID SLIP: THROAT-INJECTION LUNGE!", windup: 0.66 }
  );
  if(en && en.phase === 2) mv.push({ id: "angelo_boiling_cloud", label: "BOILING OVERDRIVE: HUNTING STEAM MONSOON!", windup: 0.72 });
  return mv;
};
function fireAngeloHydroVolley(en, baseAng, dmg, isP2){
  if(!en || en.hp <= 0) return;
  if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
  state.shake = Math.max(state.shake || 0, 6);
  const mx = en.x + Math.cos(baseAng)*24, my = en.y + Math.sin(baseAng)*24;
  state.effects.push({ type: "angelo_jet_cone", x: en.x, y: en.y, ang: baseAng, r: 150, life: 0.32, maxLife: 0.32 });
  state.effects.push({ type: "angelo_vortex_muzzle", x: mx, y: my, ang: baseAng, r: 44, life: 0.34, maxLife: 0.34 });
  new Array(-0.20, -0.10, 0, 0.10, 0.20).forEach((off, idx) => {
    const a = baseAng + off, spd = (idx === 2 ? 830 : 750);
    state.projectiles.push({ fromPlayer: false, shape: "angelo_hydro_lance", x: mx, y: my, vx: Math.cos(a)*spd, vy: Math.sin(a)*spd, r: idx === 2 ? 10 : 8.5, dmg: Math.round(dmg * 0.72), color: isP2 ? "#e0f2fe" : "#38bdf8", life: 1.7 });
  });
}
window.execAngeloMove = function(en, m, ang, dist){
  if(!en || !m) return;
  const p = state.player, dmg = en.dmg || 46, isP2 = (en.phase === 2);
  const liveAng = p ? Math.atan2(p.y - en.y, p.x - en.x) : ang;
  en.standExtend = 0.75;
  if(m.id === "angelo_water_shot"){
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    en.standDetached = 2.65;
    state.effects.push({ type: "water_ripple", x: en.x - 14, y: en.y - 16, r: 58, color: "#38bdf8", life: 0.36, maxLife: 0.36 });
    state.effects.push({ type: "angelo_geyser_controller", owner: en, dmg: Math.round(dmg * 0.36), count: 3, nextIn: 0.12, life: 2.8, maxLife: 2.8 });
  } else if(m.id === "angelo_puddle_ambush"){
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    state.shake = Math.max(state.shake || 0, 7);
    const tx = p ? p.x : en.x + Math.cos(liveAng)*160, ty = p ? p.y : en.y + Math.sin(liveAng)*160;
    state.effects.push({ type: "angelo_spew_stream", sx: en.x + Math.cos(liveAng)*18, sy: en.y + Math.sin(liveAng)*18, x: tx, y: ty, ang: liveAng, life: 0.65, maxLife: 0.65 });
    state.effects.push({ type: "angelo_water_pool", x: tx, y: ty, r: 60, dmg: 6, tick: 0, life: 3.0, maxLife: 3.0 });
    for(let k = 0; k < 4; k++){
      const pa = liveAng + (k - 1.5) * 0.48, distK = 95 + k * 38;
      const px = en.x + Math.cos(pa)*distK, py = en.y + Math.sin(pa)*distK;
      state.effects.push({ type: "angelo_spew_stream", sx: en.x + Math.cos(liveAng)*18, sy: en.y + Math.sin(liveAng)*18, x: px, y: py, ang: pa, life: 0.55 + k * 0.05, maxLife: 0.55 + k * 0.05 });
      state.effects.push({ type: "angelo_water_pool", x: px, y: py, r: 58, dmg: 6, tick: 0, life: 3.0, maxLife: 3.0 });
    }
  } else if(m.id === "angelo_liquid_lunge"){
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    en.standDetached = 2.1;
    en.standDetached = 3.5; state.effects.push({ type: "angelo_infiltrator", phase: "chase", owner: en, x: en.x + Math.cos(liveAng)*24, y: en.y + Math.sin(liveAng)*24, ang: liveAng, speed: 480, dmg: 5, chokeTick: 0.30, life: 2.5, maxLife: 2.5 });
  } else if(m.id === "angelo_boiling_cloud"){
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    state.shake = Math.max(state.shake || 0, 12);
    state.effects.push({ type: "water_ripple", x: en.x, y: en.y, r: 190, color: "#e0f2fe", life: 0.45, maxLife: 0.45 });
    for(let k = 0; k < 5; k++){
      const ca = liveAng + (k / 5) * 6.283;
      state.effects.push({ type: "angelo_steam_cloud", x: en.x + Math.cos(ca)*85, y: en.y + Math.sin(ca)*85, huntSpeed: 115 + k * 8, r: 76, dmg: 6, tick: 0.30, life: 2.8, maxLife: 2.8 });
    }
  }
};
window.tickAngeloVFX = function(ef, dt){
  if(!ef || !ef.type || !ef.type.startsWith("angelo_")) return false;
  const p = state.player, stepDt = dt || 0.016, nowMs = performance.now();
  if(ef.type === "angelo_geyser_controller"){
    if(ef.owner) ef.owner.standDetached = 0.25;
    ef.nextIn -= stepDt;
    if(ef.count > 0 && ef.nextIn <= 0){
      ef.count--; ef.nextIn = 0.68;
      const gx = p ? p.x : (ef.owner ? ef.owner.x + 140 : 600), gy = p ? p.y : (ef.owner ? ef.owner.y : 400);
      const baseA = ef.owner ? Math.atan2(gy - ef.owner.y, gx - ef.owner.x) : 0;
      new Array(0, -1.57, 1.57).forEach((sOff, sIdx) => {
        const distOff = sIdx === 0 ? 0 : (135 + (2 - ef.count) * 28);
        const px = gx + Math.cos(baseA + sOff) * distOff, py = gy + Math.sin(baseA + sOff) * distOff;
        state.effects.push({ type: "angelo_geyser_trap", x: px, y: py, r: 64, dmg: ef.dmg || 22, isLast: (ef.count === 0 && sIdx === 0), owner: ef.owner, life: 0.48, maxLife: 0.48 });
      });
    }
    if(ef.count <= 0 && ef.nextIn <= 0.15){ ef.life = 0; }
  } else if(ef.type === "angelo_geyser_trap" && ef.life <= stepDt * 2.5 && !ef.erupted){
    ef.erupted = true;
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    state.shake = Math.max(state.shake || 0, 9);
    state.effects.push({ type: "angelo_geyser_pillar", x: ef.x, y: ef.y, r: ef.r, life: 0.52, maxLife: 0.52 });
    state.effects.push({ type: "water_ripple", x: ef.x, y: ef.y, r: ef.r + 34, color: "#38bdf8", life: 0.38, maxLife: 0.38 });
    if(p && Math.hypot(p.x - ef.x, p.y - ef.y) <= ef.r + (p.r || 16) * 0.7){
      if(!(state.isBossArena && state.testGod)){
        const dv = ef.dmg || 26;
        if(typeof hurtPlayer === "function") hurtPlayer(dv);
        if(typeof addFloatingText === "function") addFloatingText(p.x, p.y - 26, "-" + dv, "#ef4444");
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("hit");
        if(p.hp <= 0 && typeof window.hurtPlayer === "function") window.hurtPlayer(1);
      }
      const ka = Math.atan2(p.y - ef.y, p.x - ef.x);
      p.x += Math.cos(ka) * 26; p.y += Math.sin(ka) * 26;
    }
    if(ef.isLast && ef.owner && ef.owner.hp > 0){
      ef.owner.standDetached = 0.45;
      state.effects.push({ type: "angelo_spew_stream", sx: ef.x, sy: ef.y, x: ef.owner.x, y: ef.owner.y, ang: Math.atan2(ef.owner.y - ef.y, ef.owner.x - ef.x), life: 0.42, maxLife: 0.42 });
    }
  } else if(ef.type === "angelo_pipe_line" && ef.life <= stepDt * 2.5 && !ef.burst){
    ef.burst = true;
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
    state.shake = Math.max(state.shake || 0, 7);
    for(let s = 1; s <= 4; s++){
      const f = s / 4, bx = ef.sx + (ef.x - ef.sx) * f, by = ef.sy + (ef.y - ef.sy) * f;
      state.effects.push({ type: "angelo_claw_burst", x: bx, y: by, r: 52, life: 0.32, maxLife: 0.32 });
      new Array(-1.57, 1.57).forEach(side => {
        const pa = ef.ang + side;
        state.projectiles.push({ fromPlayer: false, shape: "angelo_hydro_lance", x: bx, y: by, vx: Math.cos(pa)*640, vy: Math.sin(pa)*640, r: 8.5, dmg: Math.round((ef.dmg || 38) * 0.72), color: ef.isP2 ? "#e0f2fe" : "#38bdf8", life: 1.35 });
      });
    }
  } else if(ef.type === "angelo_infiltrator"){
    if(ef.owner) ef.owner.standDetached = 0.25;
    if(ef.phase === "chase"){
      if(p){
        const targetA = Math.atan2(p.y - ef.y, p.x - ef.x), hd = Math.hypot(p.x - ef.x, p.y - ef.y);
        let diffA = targetA - ef.ang; while(diffA > Math.PI) diffA -= 6.283; while(diffA < -Math.PI) diffA += 6.283;
        ef.ang += Math.max(-3.6 * stepDt, Math.min(3.6 * stepDt, diffA));
        ef.x += Math.cos(ef.ang) * ef.speed * stepDt; ef.y += Math.sin(ef.ang) * ef.speed * stepDt;
        if(hd <= (p.r || 16) + 20){
          ef.phase = "choking"; ef.life = 1.25; ef.maxLife = 1.25; ef.lastChokeMs = 0;
          state.shake = Math.max(state.shake || 0, 10);
          state.effects.push({ type: "water_ripple", x: p.x, y: p.y, r: 72, color: "#38bdf8", life: 0.35, maxLife: 0.35 });
          if(typeof addFloatingText === "function") addFloatingText(p.x, p.y - 30, "GASP! AQUA NECKLACE ENTERED MOUTH!", "#38bdf8");
        } else if(ef.life <= 2.35){ ef.phase = "returning"; ef.life = 0.85; }
      } else { ef.phase = "returning"; ef.life = 0.85; }
    } else if(ef.phase === "choking"){
      if(p){
        ef.x = p.x; ef.y = p.y;
        p.slowTimer = Math.max(p.slowTimer || 0, 0.25);
        if(nowMs - (ef.lastChokeMs || 0) >= 520){
          ef.lastChokeMs = nowMs;
          if(!(state.isBossArena && state.testGod)){
            p.invuln = 0;
            p.hp = Math.max(0, p.hp - 14); p.hitFlash = 0.2; if(typeof addFloatingText === "function") addFloatingText(p.x, p.y - 24, "-14", "#ef4444"); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("hit"); if(p.hp <= 0 && typeof window.hurtPlayer === "function") window.hurtPlayer(1);
          }
          state.shake = Math.max(state.shake || 0, 5);
          state.effects.push({ type: "water_ripple", x: p.x, y: p.y, r: 50, color: "#38bdf8", life: 0.26, maxLife: 0.26 });
        }
      }
      if(ef.life <= stepDt * 2.5){ ef.phase = "returning"; ef.life = 0.85; }
    } else if(ef.phase === "returning"){
      if(ef.owner && ef.owner.hp > 0){
        const ra = Math.atan2(ef.owner.y - ef.y, ef.owner.x - ef.x), rd = Math.hypot(ef.owner.x - ef.x, ef.owner.y - ef.y);
        ef.ang = ra; ef.x += Math.cos(ra) * 760 * stepDt; ef.y += Math.sin(ra) * 760 * stepDt;
        if(rd <= 28){ ef.owner.standDetached = 0; ef.life = 0; }
      } else { ef.life = 0; }
    }
  } else if(ef.type === "angelo_water_pool" || ef.type === "angelo_steam_cloud"){
    if(ef.type === "angelo_steam_cloud" && p && ef.huntSpeed){
      const ha = Math.atan2(p.y - ef.y, p.x - ef.x);
      ef.x += Math.cos(ha) * ef.huntSpeed * stepDt; ef.y += Math.sin(ha) * ef.huntSpeed * stepDt;
    }
    if(p && Math.hypot(p.x - ef.x, p.y - ef.y) <= ef.r + (p.r || 16) * 0.75){
      p.slowTimer = Math.max(p.slowTimer || 0, 0.45);
      if(nowMs - (window._angeloPoolLastMs || 0) >= 650){
        window._angeloPoolLastMs = nowMs;
        if(!(state.isBossArena && state.testGod)){
          p.invuln = 0;
          p.hp = Math.max(0, p.hp - 10); p.hitFlash = 0.2; if(typeof addFloatingText === "function") addFloatingText(p.x, p.y - 24, "-10", "#ef4444"); if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("hit"); if(p.hp <= 0 && typeof window.hurtPlayer === "function") window.hurtPlayer(1);
        }
      }
    }
    if(ef.type === "angelo_steam_cloud" && ef.life <= stepDt * 2.5 && !ef.popped){
      ef.popped = true;
      for(let n = 0; n < 4; n++){
        const na = (n / 4) * 6.283 + 0.4;
        state.projectiles.push({ fromPlayer: false, shape: "angelo_hydro_lance", x: ef.x, y: ef.y, vx: Math.cos(na)*580, vy: Math.sin(na)*580, r: 7.5, dmg: 22, color: "#e0f2fe", life: 1.3 });
      }
    }
  }
  return false;
};
window.stepAngeloPlayerChoke = function(ctx, dt){
  const p = state.player;
  if(!p) return;
  if(state.enemies) state.enemies.forEach(en => { if(en && en.standDetached > 0 && dt) en.standDetached = Math.max(0, en.standDetached - dt); });
  if(p.angeloChokeTimer > 0){
    if(dt){
      p.angeloChokeTimer -= dt;
      p.slowTimer = Math.max(p.slowTimer || 0, 0.25);
      p.angeloChokeTick = (p.angeloChokeTick || 0) - dt;
      if(p.angeloChokeTick <= 0){
        p.angeloChokeTick = 0.45; p.invuln = 0;
        if(typeof hurtPlayer === "function") hurtPlayer(p.angeloChokeDmg || 20);
        state.shake = Math.max(state.shake || 0, 6);
        state.effects.push({ type: "water_ripple", x: p.x, y: p.y, r: 46, color: "#38bdf8", life: 0.26, maxLife: 0.26 });
      }
      if(p.angeloChokeTimer <= 0 && p.angeloOwner && p.angeloOwner.hp > 0){
        state.effects.push({ type: "angelo_spew_stream", sx: p.x, sy: p.y, x: p.angeloOwner.x, y: p.angeloOwner.y, ang: Math.atan2(p.angeloOwner.y - p.y, p.angeloOwner.x - p.x), life: 0.35, maxLife: 0.35 });
      }
    }
    if(ctx){
      const t = performance.now() * 0.015;
      ctx.save(); ctx.translate(p.x, p.y);
      ctx.strokeStyle = "rgba(56,189,248,0.85)"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, 21 + Math.sin(t * 2) * 3, 0, 6.283); ctx.stroke();
      for(let b = 0; b < 5; b++){
        const ba = t * 1.4 + b * 1.256, br = 12 + ((t * 14 + b * 7) % 14);
        ctx.fillStyle = "rgba(224,242,254,0.88)"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.arc(Math.cos(ba)*br, Math.sin(ba)*br - 6, 3.4, 0, 6.283); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }
  }
};
window.drawAngeloVFX = function(ctx, ef){
  if(!ef || !ef.type || !ef.type.startsWith("angelo_")) return false;
  const a = Math.max(0, Math.min(1, ef.life / (ef.maxLife || 1))), prog = 1 - a, t = performance.now() * 0.012;
  ctx.save();
  if(ef.type === "angelo_geyser_trap"){
    const pg = ctx.createRadialGradient(ef.x, ef.y, 4, ef.x, ef.y, ef.r);
    pg.addColorStop(0, "rgba(224,242,254,0.72)"); pg.addColorStop(0.65, "rgba(14,165,233,0.45)"); pg.addColorStop(1, "rgba(2,132,199,0.12)");
    ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, 6.283); ctx.fill();
    ctx.strokeStyle = prog > 0.65 ? "#ef4444" : "#38bdf8"; ctx.lineWidth = 2.6; ctx.setLineDash([9, 6]);
    ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, 6.283); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(ef.x, ef.y, Math.max(6, ef.r * (1 - prog)), 0, 6.283); ctx.stroke();
  } else if(ef.type === "angelo_geyser_pillar"){
    ctx.globalAlpha = a;
    const hgt = (55 + Math.sin(prog * Math.PI) * 105), wdt = ef.r * (0.44 + (1 - prog) * 0.24);
    const bg = ctx.createRadialGradient(ef.x, ef.y, 6, ef.x, ef.y, ef.r * 1.25);
    bg.addColorStop(0, "rgba(255,255,255,0.96)"); bg.addColorStop(0.5, "rgba(56,189,248,0.75)"); bg.addColorStop(1, "rgba(2,132,199,0)");
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r * (0.65 + prog * 0.5), 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r * (0.35 + prog * 0.85), 0, 6.283); ctx.stroke();
    const cg = ctx.createLinearGradient(ef.x, ef.y + 10, ef.x, ef.y - hgt);
    cg.addColorStop(0, "#0369a1"); cg.addColorStop(0.45, "#38bdf8"); cg.addColorStop(1, "#ffffff");
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.moveTo(ef.x - wdt, ef.y + 8); ctx.quadraticCurveTo(ef.x - wdt * 0.45, ef.y - hgt * 0.55, ef.x - wdt * 0.92, ef.y - hgt);
    ctx.lineTo(ef.x + wdt * 0.92, ef.y - hgt); ctx.quadraticCurveTo(ef.x + wdt * 0.45, ef.y - hgt * 0.55, ef.x + wdt, ef.y + 8); ctx.closePath(); ctx.fill();
    for(let hx = 0; hx < 8; hx++){
      const hf = hx / 8, hy = ef.y - hgt * hf, sw = Math.sin(hf * 9 - t * 3.2) * wdt * 0.85;
      ctx.fillStyle = "rgba(255,255,255,0.88)"; ctx.beginPath(); ctx.ellipse(ef.x + sw, hy, 6.5 * a, 3.0 * a, 0, 0, 6.283); ctx.fill();
    }
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.ellipse(ef.x, ef.y - hgt, wdt * 1.15, 9 * a, 0, 0, 6.283); ctx.fill();
    for(let sp = 0; sp < 14; sp++){
      const sa = (sp / 14) * 6.283 + prog * 1.8, sr = ef.r * (0.35 + prog * 1.05), arcY = Math.sin(prog * Math.PI) * 32;
      ctx.fillStyle = sp % 2 === 0 ? "#ffffff" : "#7dd3fc";
      ctx.beginPath(); ctx.arc(ef.x + Math.cos(sa)*sr, ef.y - hgt * 0.65 - arcY + Math.sin(sa)*sr * 0.5, 4.4 * a, 0, 6.283); ctx.fill();
    }
  } else if(ef.type === "angelo_infiltrator"){
    if(ef.phase === "choking"){
      ctx.translate(ef.x, ef.y);
      ctx.strokeStyle = "rgba(56,189,248,0.9)"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(0, 0, 22 + Math.sin(t * 2.2) * 3.5, 0, 6.283); ctx.stroke();
      for(let b = 0; b < 6; b++){
        const ba = t * 1.5 + b * 1.047, br = 12 + ((t * 16 + b * 7) % 16);
        ctx.fillStyle = "rgba(224,242,254,0.92)"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.arc(Math.cos(ba)*br, Math.sin(ba)*br - 6, 3.6, 0, 6.283); ctx.fill(); ctx.stroke();
      }
      return true;
    }
    ctx.translate(ef.x, ef.y); ctx.rotate(ef.ang || 0);
    for(let tr = 1; tr <= 5; tr++){
      ctx.fillStyle = "rgba(56,189,248," + (0.55 - tr * 0.09) + ")";
      ctx.beginPath(); ctx.arc(-tr * 11, Math.sin(t * 2 + tr) * 4, 9 - tr * 1.1, 0, 6.283); ctx.fill();
    }
    const iqG = ctx.createRadialGradient(0, 0, 2, 0, 0, 14);
    iqG.addColorStop(0, "#ffffff"); iqG.addColorStop(0.55, "#38bdf8"); iqG.addColorStop(1, "#0284c7");
    ctx.fillStyle = iqG; ctx.strokeStyle = "#075985"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(2, 0, 13, 9, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#0d9488"; ctx.beginPath(); ctx.arc(8, -3.2, 2.2, 0, 6.283); ctx.arc(8, 3.2, 2.2, 0, 6.283); ctx.fill();
  } else if(ef.type === "angelo_spew_stream"){
    ctx.globalAlpha = a * 0.92;
    const dx = ef.x - ef.sx, dy = ef.y - ef.sy;
    for(let s = 0; s <= 12; s++){
      const f = s / 12, arc = Math.sin(f * Math.PI) * 18, wv = Math.sin(f * 10 + t * 2.5) * 6;
      const px = ef.sx + dx * f - Math.sin(ef.ang) * wv, py = ef.sy + dy * f - arc + Math.cos(ef.ang) * wv, rad = 5 + f * 9;
      const sg = ctx.createRadialGradient(px - 2, py - 2, 1, px, py, rad);
      sg.addColorStop(0, "#ffffff"); sg.addColorStop(0.55, "#38bdf8"); sg.addColorStop(1, "rgba(2,132,199,0.25)");
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(px, py, rad, 0, 6.283); ctx.fill();
    }
  } else if(ef.type === "angelo_water_pool"){
    ctx.globalAlpha = Math.min(0.85, a * 1.4);
    const pg = ctx.createRadialGradient(ef.x, ef.y, 4, ef.x, ef.y, ef.r);
    pg.addColorStop(0, "rgba(224,242,254,0.62)"); pg.addColorStop(0.6, "rgba(14,165,233,0.48)"); pg.addColorStop(1, "rgba(2,132,199,0.14)");
    ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.72)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r * ((t * 0.45) % 1), 0, 6.283); ctx.stroke();
  } else if(ef.type === "angelo_claw_burst"){
    ctx.globalAlpha = a;
    const cg = ctx.createRadialGradient(ef.x, ef.y, 4, ef.x, ef.y, ef.r);
    cg.addColorStop(0, "#ffffff"); cg.addColorStop(0.45, "#38bdf8"); cg.addColorStop(1, "rgba(2,132,199,0)");
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r * (0.55 + prog * 0.5), 0, 6.283); ctx.fill();
  } else if(ef.type === "angelo_steam_cloud"){
    ctx.globalAlpha = Math.min(0.86, a * 1.25);
    const stg = ctx.createRadialGradient(ef.x, ef.y, 10, ef.x, ef.y, ef.r);
    stg.addColorStop(0, "rgba(255,255,255,0.94)"); stg.addColorStop(0.55, "rgba(186,230,253,0.62)"); stg.addColorStop(1, "rgba(56,189,248,0)");
    ctx.fillStyle = stg; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, 6.283); ctx.fill();
  }
  ctx.restore();
  return true;
};
})();










































window.drawPart4Stage2Enemy = function(ctx, en){
  const _fk = (en && (en.faction || en.type)) || "";
  if(!_fk.startsWith("p4_bc_")) return false;
  const t = performance.now() * 0.01, atk = (en.attackCd !== undefined && en.attackCd < 0.22) ? Math.sin((1 - en.attackCd / 0.22) * Math.PI) : 0;
  const stride = Math.sin((en.animPhase || 0) + t * 1.3) * 3.0;
  ctx.save();
  // Jagged Electric Cyan-Blue Stand Aura (Matching Anime Reference)
  ctx.save(); ctx.strokeStyle = "rgba(56, 189, 248, 0.88)"; ctx.lineWidth = 1.8;
  ctx.beginPath();
  for(let j = 0; j <= 16; j++){
    const ja = (j / 16) * 6.283, jr = ((en.r || 18) + 4) + ((j % 2 === 0 ? 2.5 : -1.2) * Math.sin(t * 2.2 + j));
    if(j === 0) ctx.moveTo(Math.cos(ja)*jr, Math.sin(ja)*jr); else ctx.lineTo(Math.cos(ja)*jr, Math.sin(ja)*jr);
  }
  ctx.closePath(); ctx.stroke(); ctx.restore();
  if(_fk === "p4_bc_infantry"){
    // Bad Company Commando Visually Gripping M16A2 Rifle Two-Handed
    ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.beginPath(); ctx.ellipse(-1, 2, 13, 15, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#052e16"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(stride, -7, 5.2, 3.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-stride, 7, 5.2, 3.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    const rx = 5 + atk * 3.5;
    // M16A2 Rifle Held Across Body & Forward
    ctx.fillStyle = "#334155"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
    ctx.fillRect(rx - 3, -3.5, 25, 3.8); ctx.strokeRect(rx - 3, -3.5, 25, 3.8);
    ctx.fillStyle = "#1e293b"; ctx.fillRect(rx + 3, -4.2, 7, 5.2);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(rx + 20, -2.8, 6, 2.4);
    if(atk > 0.35){ ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(rx + 28, -1.6, 4.4, 0, 6.283); ctx.fill(); }
    // Left Support Arm Reaching Forward to Barrel Handguard + Right Trigger Arm Bent Inward
    ctx.strokeStyle = "#052e16"; ctx.lineWidth = 6.2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(rx + 12, -2.2); ctx.moveTo(0, 13); ctx.lineTo(rx + 4, -0.5); ctx.stroke();
    ctx.strokeStyle = "#15803d"; ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(rx + 12, -2.2); ctx.moveTo(0, 13); ctx.lineTo(rx + 4, -0.5); ctx.stroke();
    // Gold-Studded Wrist Cuffs & Gloved Hands Gripping Rifle
    new Array(new Array(rx + 10, -2.6), new Array(rx + 3, -1.0)).forEach(hd => {
      ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.arc(hd[0], hd[1], 2.5, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#14532d"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.arc(hd[0] + 2, hd[1], 2.2, 0, 6.283); ctx.fill(); ctx.stroke();
    });
    // Olive-Camo Torso, Chest Pouches & Broad Shoulders
    const cmG = ctx.createLinearGradient(-8, -14, 8, 14);
    cmG.addColorStop(0, "#16a34a"); cmG.addColorStop(0.5, "#15803d"); cmG.addColorStop(1, "#14532d");
    ctx.fillStyle = cmG; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-8.5, -14, 17, 28, 5.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#052e16"; ctx.beginPath(); ctx.arc(-2, -6, 3.2, 0, 6.283); ctx.arc(2, 5, 3.6, 0, 6.283); ctx.fill();
    new Array(-1, 1).forEach(sd => { ctx.fillStyle = "#16a34a"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(0, sd * 13.5, 4.6, 0, 6.283); ctx.fill(); ctx.stroke(); });
    // Striped Stand Mask, Glowing Red Eyes & Steel M1 Helmet
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(4, 0, 6.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#f97316"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(2, -4.5); ctx.lineTo(8.5, -1); ctx.moveTo(2, 4.5); ctx.lineTo(8.5, 1); ctx.stroke();
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(7.6, -2.5, 1.4, 0, 6.283); ctx.arc(7.6, 2.5, 1.4, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#166534"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(2.2, 0, 7.4, 1.35, 4.93); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#92400e"; ctx.fillRect(-1.5, -6.2, 3.2, 4.2);
  } else if(_fk === "p4_bc_tank"){
    // Heavy 3D-Shaded M1A1 Abrams Gun-Tank (Ribbed Treads, Reactive Armor Hull, Turret Cupola & Rifled Main Cannon)
    ctx.scale(1.36, 1.36);
    ctx.fillStyle = "rgba(0,0,0,0.44)"; ctx.fillRect(-20, -16, 42, 34);
    new Array(-15.5, 10.5).forEach(ty => {
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
      ctx.fillRect(-19, ty, 38, 5.0); ctx.strokeRect(-19, ty, 38, 5.0);
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.0;
      for(let tr = -16; tr <= 16; tr += 4){ ctx.beginPath(); ctx.moveTo(tr, ty); ctx.lineTo(tr, ty + 5); ctx.stroke(); }
    });
    const tkG = ctx.createLinearGradient(-17, -12, 17, 12);
    tkG.addColorStop(0, "#65a30d"); tkG.addColorStop(0.5, "#3f6212"); tkG.addColorStop(1, "#1a2e05");
    ctx.fillStyle = tkG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-17, -11.5, 34, 23, 3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#1a2e05"; ctx.lineWidth = 1.0; ctx.strokeRect(-13, -8.5, 26, 17);
    // Octagonal Turret, Smoke Launchers, Commander Cupola & Heavy Rifled Gun
    const trG = ctx.createRadialGradient(-2, -2, 2, 0, 0, 12);
    trG.addColorStop(0, "#84cc16"); trG.addColorStop(0.6, "#4d7c0f"); trG.addColorStop(1, "#1a2e05");
    ctx.fillStyle = trG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-10, -7); ctx.lineTo(4, -8.5); ctx.lineTo(10, -5); ctx.lineTo(10, 5); ctx.lineTo(4, 8.5); ctx.lineTo(-10, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    const gx = 9 - atk * 3.5;
    ctx.fillStyle = "#365314"; ctx.fillRect(gx, -2.3, 19, 4.6); ctx.strokeRect(gx, -2.3, 19, 4.6);
    ctx.fillStyle = "#4d7c0f"; ctx.fillRect(gx + 6, -3.0, 4.5, 6.0); ctx.strokeRect(gx + 6, -3.0, 4.5, 6.0);
    ctx.fillStyle = "#1a2e05"; ctx.fillRect(gx + 17, -3.1, 3.8, 6.2); ctx.strokeRect(gx + 17, -3.1, 3.8, 6.2);
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.arc(-2, -3.2, 2.8, 0, 6.283); ctx.fill(); ctx.stroke();
  } else if(_fk === "p4_bc_apache"){
    // Detailed AH-64 Apache Attack Gunship (Nose TADS Sensor, Tandem Canopy, Hydra Rocket Pods, Tail Rotor & 4-Blade Rotor)
    ctx.scale(1.30, 1.30);
    ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.beginPath(); ctx.ellipse(4, 9, 20, 11, 0, 0, 6.283); ctx.fill();
    // Tail Boom & Stabilizer
    ctx.fillStyle = "#365314"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-24, -1.8); ctx.lineTo(-8, -4.5); ctx.lineTo(-8, 4.5); ctx.lineTo(-24, 1.8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(-25, -6, 3.5, 12); ctx.strokeRect(-25, -6, 3.5, 12);
    // Stub Wings with Hydra Rocket Pods & Hellfire Missiles
    ctx.fillStyle = "#3f6212"; ctx.fillRect(-4, -17, 7.5, 34); ctx.strokeRect(-4, -17, 7.5, 34);
    new Array(-13, 13).forEach(wy => {
      ctx.fillStyle = "#1e293b"; ctx.fillRect(-2, wy - 2.2, 9, 4.4);
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(7.5, wy, 2.0, 0, 6.283); ctx.fill();
    });
    // Main Fuselage, Turbine Nacelles & Tandem Glass Canopy
    const apG = ctx.createLinearGradient(-10, -7, 15, 7);
    apG.addColorStop(0, "#365314"); apG.addColorStop(0.5, "#65a30d"); apG.addColorStop(1, "#3f6212");
    ctx.fillStyle = apG; ctx.beginPath(); ctx.ellipse(2, 0, 14.5, 7.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1a2e05"; ctx.fillRect(-5, -8.5, 9, 3.2); ctx.fillRect(-5, 5.3, 9, 3.2);
    ctx.fillStyle = "#38bdf8"; ctx.strokeStyle = "#0c4a6e"; ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.ellipse(7.5, 0, 6.2, 3.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e0f2fe"; ctx.beginPath(); ctx.ellipse(9, -1.2, 2.5, 1.1, -0.3, 0, 6.283); ctx.fill();
    // 4-Blade Swept Main Rotor & Motion Disc
    ctx.strokeStyle = "rgba(226, 232, 240, 0.45)"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, 6.283); ctx.stroke();
    ctx.save(); ctx.rotate(t * 5.2);
    ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-21, 0); ctx.lineTo(21, 0); ctx.moveTo(0, -21); ctx.lineTo(0, 21); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, 6.283); ctx.fill();
    ctx.restore();
  } else if(_fk === "p4_bc_para"){
    // Full-Physique Airborne Paratrooper Commando (Broad Shoulders, Tactical Harness, Gold Cuffs & Combat Knife)
    const chG = ctx.createRadialGradient(-13, 0, 2, -11, 0, 17);
    chG.addColorStop(0, "#84cc16"); chG.addColorStop(0.6, "#4d7c0f"); chG.addColorStop(1, "#1a2e05");
    ctx.fillStyle = chG; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(-9, 0, 16.5, 1.57, 4.71); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#1a2e05"; ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.moveTo(-25, 0); ctx.lineTo(-9, 0); ctx.moveTo(-22, -8); ctx.lineTo(-9, -5); ctx.moveTo(-22, 8); ctx.lineTo(-9, 5); ctx.stroke();
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.moveTo(-9, -14); ctx.lineTo(-1, -11); ctx.moveTo(-9, 14); ctx.lineTo(-1, 11); ctx.stroke();
    // Marching Combat Boots
    ctx.fillStyle = "#052e16"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(stride, -7, 5.2, 3.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-stride, 7, 5.2, 3.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    // Extended Muscular Arms with Gold-Studded Cuffs & Serrated Combat Knife
    new Array(-1, 1).forEach(sd => {
      ctx.fillStyle = "#15803d"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(1, sd * 13.5 - 2.6, 11 + (sd === 1 ? atk * 4 : 0), 5.2, 2.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#eab308"; ctx.fillRect(9.5 + (sd === 1 ? atk * 4 : 0), sd * 13.5 - 2.4, 2.6, 4.8);
    });
    ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(12 + atk * 4, 11.5); ctx.lineTo(25 + atk * 5, 13.5); ctx.lineTo(12 + atk * 4, 15.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Broad Camo Commando Torso, Tactical Harness Straps & Shoulder Pauldrons
    const pmG = ctx.createLinearGradient(-8, -14, 8, 14);
    pmG.addColorStop(0, "#16a34a"); pmG.addColorStop(0.5, "#15803d"); pmG.addColorStop(1, "#14532d");
    ctx.fillStyle = pmG; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-8.5, -14, 17, 28, 5.5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#3f6212"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(6, 12); ctx.moveTo(-6, 12); ctx.lineTo(6, -12); ctx.stroke();
    new Array(-1, 1).forEach(sd => { ctx.fillStyle = "#16a34a"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(0, sd * 13.5, 4.6, 0, 6.283); ctx.fill(); ctx.stroke(); });
    // Striped Stand Mask, Glowing Red Eyes & Steel M1 Helmet
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(4, 0, 6.8, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#f97316"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(2, -4.5); ctx.lineTo(8.5, -1); ctx.moveTo(2, 4.5); ctx.lineTo(8.5, 1); ctx.stroke();
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(7.6, -2.5, 1.4, 0, 6.283); ctx.arc(7.6, 2.5, 1.4, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#166534"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(2.2, 0, 7.4, 1.35, 4.93); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
  return true;
};




















// ============================================================================
// WAVE 10 BOSS: KEICHO NIJIMURA (BAD COMPANY) — BESPOKE MODEL & BATTALION AI
// ============================================================================
window.drawKeichoBossModel = function(ctx, en, isPortrait){
  const t = performance.now() * 0.005, ang = isPortrait ? 0 : (en?.angle || 0), ext = en?.standExtend || 0;
  const isP2 = en?.phase === 2;
  ctx.save();
  if(!isPortrait){
    const auraR = (en.r || 27) + 16 + Math.sin(t * 2.2) * 3.5;
    const ag = ctx.createRadialGradient(0, 0, 4, 0, 0, auraR);
    ag.addColorStop(0, isP2 ? "rgba(250,204,21,0.34)" : "rgba(34,197,94,0.28)");
    ag.addColorStop(0.65, isP2 ? "rgba(234,88,12,0.16)" : "rgba(21,128,61,0.14)");
    ag.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, 0, auraR, 0, 6.283); ctx.fill();
  }
  const sc = isPortrait ? 1.0 : 1.22;
  ctx.scale(sc, sc);
  if(!isPortrait){ ctx.fillStyle = "rgba(0,0,0,0.44)"; ctx.beginPath(); ctx.ellipse(-3, 5, 22, 18, 0, 0, 6.283); ctx.fill(); }
  // Braided blonde ponytail trailing behind right shoulder
  ctx.save(); ctx.strokeStyle = "#eab308"; ctx.lineWidth = 3.8; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-6, 11); ctx.quadraticCurveTo(-18, 17 + Math.sin(t)*2, -25, 13); ctx.stroke();
  ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-8, 11); ctx.quadraticCurveTo(-17, 16, -24, 13); ctx.stroke();
  ctx.restore();
  // Jet-black high-collared military school uniform torso with 3-stop shading
  const uniG = ctx.createLinearGradient(-15, -18, 15, 18);
  uniG.addColorStop(0, "#334155"); uniG.addColorStop(0.45, "#0f172a"); uniG.addColorStop(1, "#020617");
  ctx.fillStyle = uniG; ctx.strokeStyle = "#020617"; ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.roundRect(-13, -17, 26, 34, 8); ctx.fill(); ctx.stroke();
  // Silver-grey fleece lapel trim & double-breasted flap
  ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(4, -15); ctx.lineTo(10, -4); ctx.lineTo(6, 14); ctx.stroke();
  // 4 Gold pyramid studs down the jacket front
  ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#713f12"; ctx.lineWidth = 0.9;
  new Array(-10, -4, 3, 9).forEach(sy => {
    ctx.beginPath(); ctx.moveTo(8.5, sy - 1.8); ctx.lineTo(11.2, sy); ctx.lineTo(8.5, sy + 1.8); ctx.closePath(); ctx.fill(); ctx.stroke();
  });
  // Criss-crossed magenta-purple belts with gold loops
  ctx.strokeStyle = "#c026d3"; ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.moveTo(-11, -13); ctx.lineTo(-7, 13); ctx.stroke();
  ctx.fillStyle = "#facc15"; ctx.fillRect(-10.5, -2, 3.2, 4);
  // Right deltoid with white kanji emblem & hand resting at hip
  ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#020617"; ctx.lineWidth = 1.7;
  ctx.beginPath(); ctx.ellipse(-2, 18, 7.5, 5.2, 0.25, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(-4, 17); ctx.lineTo(1, 17); ctx.moveTo(-1.5, 15.5); ctx.lineTo(-1.5, 19.5); ctx.stroke();
  ctx.fillStyle = "#eab308"; ctx.fillRect(3, 15.5, 3, 4.5);
  // Left arm raised across chest in Two-Finger Tactical Command Point!
  const cmdReach = 14 + ext * 10;
  ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#020617"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(-2, -20, 12, 8, 4); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(6, -16, cmdReach, 7, 3.5); ctx.fill(); ctx.stroke();
  // Gold wrist cuff + skin hand with 2 extended command fingers
  ctx.fillStyle = "#facc15"; ctx.fillRect(6 + cmdReach - 4, -16.5, 3.5, 8);
  ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.arc(6 + cmdReach + 2, -12.5, 3.5, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#fed7aa"; ctx.lineWidth = 2.1; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(6 + cmdReach + 4, -13.8); ctx.lineTo(6 + cmdReach + 11, -13.8);
  ctx.moveTo(6 + cmdReach + 4, -11.2); ctx.lineTo(6 + cmdReach + 11, -11.2); ctx.stroke();
  // Gold BD.CO high collar & head
  ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(1, 0, 9.5, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(3, 0, 7.6, 0, 6.283); ctx.fill();
  // Gold down-arrow earrings
  ctx.fillStyle = "#facc15";
  ctx.beginPath(); ctx.moveTo(1, -9.5); ctx.lineTo(-2, -13); ctx.lineTo(3, -12); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1, 9.5); ctx.lineTo(-2, 13); ctx.lineTo(3, 12); ctx.closePath(); ctx.fill();
  // True top-down sculpted pale-blonde flat-top pompadour crown (+x = forward)
  ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(7.2, 0, 2.4, 0, 6.283); ctx.fill();
  const hairG = ctx.createRadialGradient(2, -1, 1.5, 0, 0, 9.5);
  hairG.addColorStop(0, "#fef9c3"); hairG.addColorStop(0.55, "#facc15"); hairG.addColorStop(1, "#a16207");
  ctx.fillStyle = hairG; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(-8.5, -7.6, 15.8, 15.2, 5.2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(161,98,7,0.55)"; ctx.lineWidth = 1.0;
  new Array(-4.4, -2.2, 0, 2.2, 4.4).forEach(ry => { ctx.beginPath(); ctx.moveTo(-6.5, ry); ctx.lineTo(5.8, ry); ctx.stroke(); });
  ctx.restore();
};


window.spawnKeichoTroop = function(kind, x, y, hpMult, dmgMult){
  if(typeof state === "undefined" || !state.enemies) return null;
  const m = window.PART4_ENEMY_META[kind] || window.PART4_ENEMY_META.p4_bc_infantry;
  const cw = (typeof canvas !== "undefined" ? canvas.width : 1366), ch = (typeof canvas !== "undefined" ? canvas.height : 768);
  const sx = Math.max(68, Math.min(cw - 68, x)), sy = Math.max(115, Math.min(ch - 105, y));
  state.effects.push({ type: "ring", x: sx, y: sy, r: 6, maxR: 38, color: "#22c55e", life: 0.26, maxLife: 0.26 });
  const unit = {
    x: sx, y: sy, r: m.role === "Heavy" ? 21 : 16,
    hp: Math.round(m.hp * (hpMult || 0.95)), maxHp: Math.round(m.hp * (hpMult || 0.95)),
    dmg: Math.round(m.dmg * (dmgMult || 0.85)), speed: m.speed,
    type: m.role === "Sniper" ? "sniper" : "grunt", faction: kind, name: m.name, color: m.color,
    isKeichoUnit: true, attackCd: 0.9 + Math.random() * 0.5, stun: 0, burnTimer: 0, burnDmg: 0,
    vx: 0, vy: 0, patrolDir: 1, orbitAngle: Math.random() * 6.28, orbitDir: Math.random() < 0.5 ? 1 : -1,
    strafeTimer: 0, strafeDir: 1, animPhase: Math.random() * 6.28
  };
  state.enemies.push(unit); return unit;
};
window.initKeichoBossFight = function(en){
  if(!en) return;
  const _stI = typeof getCurrentBgStageInfo === "function" ? getCurrentBgStageInfo() : { part: 4, stage: 2 };
  if(_stI.part === 4 && _stI.stage === 2){ en.x = 1125; en.y = 155; }
  window.spawnKeichoTroop("p4_bc_infantry", 855, 150, 0.95, 0.85);
  window.spawnKeichoTroop("p4_bc_infantry", 1235, 340, 0.95, 0.85);
  window.spawnKeichoTroop("p4_bc_tank", 965, 435, 0.90, 0.85);
  window.spawnKeichoTroop("p4_bc_apache", 815, 365, 0.90, 0.85);
};
window.getKeichoMoves = function(en){
  const mv = new Array(
    { id: "keicho_firing_squad", label: "BAD COMPANY — FIRE AT WILL!", windup: 0.65 },
    { id: "keicho_tank_barrage", label: "TANK DIVISION — SHELL THAT POSITION!", windup: 0.82 },
    { id: "keicho_apache_strafe", label: "AIR SUPPORT — STRAFE & HELLFIRE!", windup: 0.75 },
    { id: "keicho_para_drop", label: "AIRBORNE PLATOON — DROP IN!", windup: 0.85 }
  );
  if(en && en.phase === 2) mv.push({ id: "keicho_total_annihilation", label: "ALL UNITS — TOTAL ANNIHILATION!", windup: 0.72 });
  return mv;
};
window.execKeichoMove = function(en, m, ang, dist){
  const p = typeof state !== "undefined" ? state.player : null;
  const tx = p ? p.x : en.x + Math.cos(ang) * 240, ty = p ? p.y : en.y + Math.sin(ang) * 240;
  const isP2 = en.phase === 2, dmgBase = en.dmg || 44;
  const liveAdds = (state.enemies || []).filter(e => e && e.hp > 0 && e.isKeichoUnit);
  const countKind = (fk) => liveAdds.filter(e => e.faction === fk).length;
  if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
  state.effects.push({ type: "ring", x: en.x, y: en.y, r: 10, maxR: 74, color: isP2 ? "#facc15" : "#22c55e", life: 0.30, maxLife: 0.30 });
  if(m.id === "keicho_total_annihilation"){
    if(countKind("p4_bc_infantry") < 3) window.spawnKeichoTroop("p4_bc_infantry", en.x + Math.cos(ang + 0.45)*56, en.y + Math.sin(ang + 0.45)*56, 1.1, 1.05);
    if(countKind("p4_bc_tank") < 2) window.spawnKeichoTroop("p4_bc_tank", en.x + Math.cos(ang - 0.55)*72, en.y + Math.sin(ang - 0.55)*72, 1.1, 1.05);
    if(countKind("p4_bc_apache") < 2) window.spawnKeichoTroop("p4_bc_apache", en.x + Math.cos(ang + 0.85)*68, en.y + Math.sin(ang + 0.85)*68, 1.1, 1.05);
    const perp = ang + Math.PI * 0.5;
    for(let i = 0; i < 7; i++){
      const off = (i - 3) * 34;
      const sx = en.x + Math.cos(ang)*36 + Math.cos(perp)*off, sy = en.y + Math.sin(ang)*36 + Math.sin(perp)*off;
      const la = Math.atan2(ty - sy, tx - sx) + (i - 3) * 0.045;
      state.effects.push({ type: "keicho_laser_lane", x: sx, y: sy, ang: la, len: 740, dmg: Math.round(dmgBase * 0.72), life: 0.56, maxLife: 0.56, fired: false });
    }
    state.effects.push({ type: "keicho_tank_reticle", sx: en.x, sy: en.y, x: tx, y: ty, r: 100, dmg: Math.round(dmgBase * 1.25), life: 0.76, maxLife: 0.76, boom: false });
    for(let k = 0; k < 4; k++){
      const ra = (k / 4) * 6.283 + 0.4;
      state.effects.push({ type: "keicho_tank_reticle", sx: en.x, sy: en.y, x: tx + Math.cos(ra) * 112, y: ty + Math.sin(ra) * 112, r: 96, dmg: Math.round(dmgBase * 1.20), life: 0.88, maxLife: 0.88, boom: false });
    }
    new Array(-0.32, 0.32).forEach(off => {
      const sa = ang + off;
      state.effects.push({ type: "keicho_apache_lane", x: tx - Math.cos(sa) * 300, y: ty - Math.sin(sa) * 300, ang: sa, len: 600, dmg: Math.round(dmgBase * 0.95), life: 0.72, maxLife: 0.72, fired: false });
    });
    new Array(-0.36, -0.12, 0.12, 0.36).forEach(off => {
      const ma = ang + off;
      state.projectiles.push({ fromPlayer: false, shape: "bc_hellfire_missile", x: en.x + Math.cos(ma)*34, y: en.y + Math.sin(ma)*34, vx: Math.cos(ma)*620, vy: Math.sin(ma)*620, r: 9.5, dmg: Math.round(dmgBase * 1.05), color: "#f97316", life: 1.6 });
    });
    if(liveAdds.length < 6){
      new Array(-1.2, 1.2).forEach(poff => {
        const dx = Math.max(85, Math.min((canvas.width || 1366) - 85, tx + Math.cos(ang + poff) * 115));
        const dy = Math.max(85, Math.min((canvas.height || 768) - 85, ty + Math.sin(ang + poff) * 115));
        state.effects.push({ type: "keicho_para_shadow", x: dx, y: dy, dmg: Math.round(dmgBase * 0.88), life: 0.82, maxLife: 0.82, strafed: false, landed: false, kind: "p4_bc_para" });
      });
    }
  } else if(m.id === "keicho_firing_squad"){
    const needInf = Math.max(0, (isP2 ? 4 : 3) - countKind("p4_bc_infantry")), perp = ang + Math.PI * 0.5;
    for(let s = 0; s < needInf && liveAdds.length + s < 7; s++){
      const off = (s - (needInf - 1) * 0.5) * 48;
      window.spawnKeichoTroop("p4_bc_infantry", en.x + Math.cos(ang)*52 + Math.cos(perp)*off, en.y + Math.sin(ang)*52 + Math.sin(perp)*off, isP2 ? 1.1 : 0.95, isP2 ? 1.0 : 0.85);
    }
    const shooters = (state.enemies || []).filter(e => e && e.hp > 0 && (e.faction === "p4_bc_infantry" || e.faction === "p4_bc_para"));
    shooters.forEach((sh, idx) => {
      const la = Math.atan2(ty - sh.y, tx - sh.x) + (idx % 2 === 0 ? 0.04 : -0.04);
      state.effects.push({ type: "keicho_laser_lane", x: sh.x, y: sh.y, ang: la, len: 680, dmg: Math.round(dmgBase * 0.62), life: 0.58, maxLife: 0.58, fired: false });
    });
    if(shooters.length === 0){
      for(let i = 0; i < 3; i++){ const la = ang + (i - 1) * 0.16; state.effects.push({ type: "keicho_laser_lane", x: en.x, y: en.y, ang: la, len: 640, dmg: Math.round(dmgBase * 0.60), life: 0.58, maxLife: 0.58, fired: false }); }
    }
  } else if(m.id === "keicho_tank_barrage"){
    const needTk = Math.max(0, 2 - countKind("p4_bc_tank"));
    for(let k = 0; k < needTk && liveAdds.length + k < 7; k++){
      const ka = ang + (k === 0 ? -0.45 : 0.45);
      window.spawnKeichoTroop("p4_bc_tank", en.x + Math.cos(ka) * 68, en.y + Math.sin(ka) * 68, isP2 ? 1.05 : 0.90, isP2 ? 1.0 : 0.85);
    }
    (state.enemies || []).filter(e => e && e.hp > 0 && e.faction === "p4_bc_tank").forEach((tk, idx) => {
      const ox = idx === 0 ? 0 : Math.cos(ang + 1.57) * 95, oy = idx === 0 ? 0 : Math.sin(ang + 1.57) * 95;
      state.effects.push({ type: "keicho_tank_reticle", sx: tk.x, sy: tk.y, x: tx + ox, y: ty + oy, r: 92, dmg: Math.round(dmgBase * 1.12), life: 0.82, maxLife: 0.82, boom: false });
    });
  } else if(m.id === "keicho_apache_strafe"){
    const needAp = Math.max(0, 2 - countKind("p4_bc_apache"));
    for(let a = 0; a < needAp && liveAdds.length + a < 7; a++){
      const aa = ang + (a === 0 ? -0.5 : 0.5);
      window.spawnKeichoTroop("p4_bc_apache", en.x + Math.cos(aa) * 64, en.y + Math.sin(aa) * 64, isP2 ? 1.05 : 0.90, isP2 ? 1.0 : 0.85);
    }
    (state.enemies || []).filter(e => e && e.hp > 0 && e.faction === "p4_bc_apache").forEach(ap => {
      const sa = Math.atan2(ty - ap.y, tx - ap.x);
      state.effects.push({ type: "keicho_apache_lane", x: ap.x, y: ap.y, ang: sa, len: 540, dmg: Math.round(dmgBase * 0.86), life: 0.74, maxLife: 0.74, fired: false });
      state.projectiles.push({ fromPlayer: false, shape: "bc_hellfire_missile", x: ap.x + Math.cos(sa)*24, y: ap.y + Math.sin(sa)*24, vx: Math.cos(sa)*560, vy: Math.sin(sa)*560, r: 9.5, dmg: Math.round(dmgBase * 0.9), color: "#f97316", life: 1.5 });
    });
  } else if(m.id === "keicho_para_drop"){
    const drops = isP2 ? 5 : 4;
    for(let d = 0; d < drops; d++){
      const da = (d / drops) * 6.283 + 0.785;
      const dx = Math.max(85, Math.min((canvas.width || 1366) - 85, tx + Math.cos(da) * 96));
      const dy = Math.max(85, Math.min((canvas.height || 768) - 85, ty + Math.sin(da) * 96));
      state.effects.push({ type: "keicho_para_shadow", x: dx, y: dy, cx: tx, cy: ty, dmg: Math.round(dmgBase * 0.92), life: 0.88, maxLife: 0.88, strafed: false, landed: false, kind: "p4_bc_para" });
    }
  }
};
window.tickKeichoVFX = function(ef, dt){
  if(!ef || !ef.type || !ef.type.startsWith("keicho_")) return false;
  const p = typeof state !== "undefined" ? state.player : null;
  if(ef.type === "keicho_laser_lane"){
    if(ef.life <= 0.24 && !ef.fired){
      ef.fired = true;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
      state.effects.push({ type: "ring", x: ef.x + Math.cos(ef.ang)*14, y: ef.y + Math.sin(ef.ang)*14, r: 3, maxR: 22, color: "#facc15", life: 0.18, maxLife: 0.18 });
      for(let b = 0; b < 3; b++){
        setTimeout(() => { state.projectiles.push({ fromPlayer: false, x: ef.x + Math.cos(ef.ang)*18, y: ef.y + Math.sin(ef.ang)*18, shape: "bc_tracer_bullet", vx: Math.cos(ef.ang)*940, vy: Math.sin(ef.ang)*940, r: 5.5, dmg: ef.dmg, color: "#facc15", life: 0.9 }); }, b * 60);
      }
    }
    return true;
  }
  if(ef.type === "keicho_tank_reticle"){
    if(ef.life <= 0.16 && !ef.boom){
      ef.boom = true;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: 14, maxR: ef.r, color: "#f97316", life: 0.34, maxLife: 0.34 });
      state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: 8, maxR: ef.r * 0.65, color: "#facc15", life: 0.24, maxLife: 0.24 });
      if(p && Math.hypot(p.x - ef.x, p.y - ef.y) <= ef.r + (p.r || 16) && typeof hurtPlayer === "function") hurtPlayer(ef.dmg);
    }
    return true;
  }
  if(ef.type === "keicho_apache_lane"){
    if(ef.life <= 0.22 && !ef.fired){
      ef.fired = true;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
      for(let s = 0; s <= 7; s++){
        const sx = ef.x + Math.cos(ef.ang) * (ef.len * (s / 7)), sy = ef.y + Math.sin(ef.ang) * (ef.len * (s / 7));
        state.effects.push({ type: "ring", x: sx, y: sy, r: 6, maxR: 36, color: s % 2 === 0 ? "#f97316" : "#facc15", life: 0.26, maxLife: 0.26 });
        if(p && Math.hypot(p.x - sx, p.y - sy) <= 36 + (p.r || 16) && typeof hurtPlayer === "function"){ hurtPlayer(ef.dmg); break; }
      }
    }
    return true;
  }
  if(ef.type === "keicho_para_shadow"){
    if(ef.life <= 0.52 && !ef.strafed){
      ef.strafed = true;
      const sa = Math.atan2((ef.cy || (p ? p.y : ef.y)) - ef.y, (ef.cx || (p ? p.x : ef.x)) - ef.x);
      for(let b = -1; b <= 1; b++){
        const ba = sa + b * 0.12;
        state.projectiles.push({ fromPlayer: false, shape: "bc_tracer_bullet", x: ef.x, y: ef.y, vx: Math.cos(ba)*880, vy: Math.sin(ba)*880, r: 5.5, dmg: Math.round((ef.dmg || 36) * 0.52), color: "#facc15", life: 0.85 });
      }
    }
    if(ef.life <= 0.14 && !ef.landed){
      ef.landed = true;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      const cx = ef.cx || (p ? p.x : ef.x), cy = ef.cy || (p ? p.y : ef.y);
      const dashAng = Math.atan2(cy - ef.y, cx - ef.x);
      state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: 10, maxR: 68, color: "#84cc16", life: 0.30, maxLife: 0.30 });
      state.effects.push({ type: "keicho_laser_lane", x: ef.x, y: ef.y, ang: dashAng, len: 185, dmg: Math.round((ef.dmg || 36) * 0.65), life: 0.24, maxLife: 0.24, fired: true });
      if(p && (Math.hypot(p.x - ef.x, p.y - ef.y) <= 68 + (p.r || 16) || Math.hypot(p.x - cx, p.y - cy) <= 56) && typeof hurtPlayer === "function") hurtPlayer(ef.dmg || 38);
      const liveParas = (state.enemies || []).filter(e => e && e.hp > 0 && e.faction === "p4_bc_para").length;
      if(liveParas < 4){
        const lx = Math.max(70, Math.min((canvas.width || 1366) - 70, ef.x + Math.cos(dashAng) * 72));
        const ly = Math.max(115, Math.min((canvas.height || 768) - 105, ef.y + Math.sin(dashAng) * 72));
        const u = window.spawnKeichoTroop("p4_bc_para", lx, ly, 0.90, 0.95);
        if(u){ u.attackCd = 0.18; u.speed = Math.round(u.speed * 1.3); }
      }
    }
    return true;
  }
  return false;
};
window.drawKeichoVFX = function(ctx, ef){
  if(!ef || !ef.type || !ef.type.startsWith("keicho_")) return false;
  if(ef._kLastLife !== ef.life){ ef._kLastLife = ef.life; if(typeof window.tickKeichoVFX === "function") window.tickKeichoVFX(ef, 0.016); }
  const prog = 1 - Math.max(0, ef.life / (ef.maxLife || 1)), now = performance.now() * 0.015;
  ctx.save();
  if(ef.type === "keicho_laser_lane"){
    const ex = ef.x + Math.cos(ef.ang) * ef.len, ey = ef.y + Math.sin(ef.ang) * ef.len;
    ctx.strokeStyle = ef.fired ? "rgba(250,204,21,0.9)" : "rgba(239,68,68,0.65)";
    ctx.lineWidth = ef.fired ? 3.8 : 1.8; ctx.setLineDash(ef.fired ? new Array() : new Array(10, 6));
    ctx.beginPath(); ctx.moveTo(ef.x, ef.y); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash(new Array());
  } else if(ef.type === "keicho_tank_reticle"){
    const tg = ctx.createRadialGradient(ef.x, ef.y, 4, ef.x, ef.y, ef.r);
    tg.addColorStop(0, "rgba(239,68,68,0.32)"); tg.addColorStop(0.7, "rgba(249,115,22,0.18)"); tg.addColorStop(1, "rgba(249,115,22,0.04)");
    ctx.fillStyle = tg; ctx.strokeStyle = "#f97316"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(ef.x, ef.y, Math.max(6, ef.r * (1 - prog * 0.9)), 0, 6.283); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ef.x - 16, ef.y); ctx.lineTo(ef.x + 16, ef.y); ctx.moveTo(ef.x, ef.y - 16); ctx.lineTo(ef.x, ef.y + 16); ctx.stroke();
    if(ef.sx !== undefined){
      ctx.strokeStyle = "rgba(250,204,21,0.35)"; ctx.lineWidth = 1.4; ctx.setLineDash(new Array(6, 6));
      ctx.beginPath(); ctx.moveTo(ef.sx, ef.sy); ctx.lineTo(ef.x, ef.y); ctx.stroke(); ctx.setLineDash(new Array());
    }
  } else if(ef.type === "keicho_apache_lane"){
    const ex = ef.x + Math.cos(ef.ang) * ef.len, ey = ef.y + Math.sin(ef.ang) * ef.len;
    ctx.strokeStyle = "rgba(239,68,68,0.34)"; ctx.lineWidth = 42; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(ef.x, ef.y); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.4; ctx.setLineDash(new Array(14, 8));
    ctx.beginPath(); ctx.moveTo(ef.x, ef.y); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash(new Array());
  } else if(ef.type === "keicho_para_shadow"){
    const sr = 32 * (1.3 - prog * 0.65), dropH = (1 - prog) * 75;
    ctx.fillStyle = "rgba(54,83,20,0.36)"; ctx.strokeStyle = "#84cc16"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(ef.x, ef.y, sr, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(ef.x, ef.y - dropH);
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(0, 0); ctx.moveTo(14, -18); ctx.lineTo(0, 0); ctx.moveTo(0, -22); ctx.lineTo(0, 0); ctx.stroke();
    ctx.fillStyle = "#4d7c0f"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, -18, 16, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.scale(0.66, 0.66);
    if(typeof window.drawPart4EnemyModel === "function") window.drawPart4EnemyModel(ctx, { faction: ef.kind || "p4_bc_para", angle: Math.PI * 0.5, r: 16, animPhase: now });
    ctx.restore();
  }
  ctx.restore(); return true;
};











































window.tickPart4EnemyAI = function(en, dt, ang, dist){
  if(!en || !en.faction) return false;
  if(en.faction === "p4_cheap_trick"){
    const p = typeof state !== "undefined" ? state.player : null;
    if(!p){ en.hp = 0; return true; }
    en.angle = ang;
    en.x += Math.cos(ang) * 340 * dt;
    en.y += Math.sin(ang) * 340 * dt;
    if(dist <= 65){
      en.hp = 0;
      state.cheapTrick = { active: true, stareTimer: 0 };
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      state.effects.push({ type: "ring", x: p.x, y: p.y, r: 8, maxR: 52, color: "#f472b6", life: 0.28, maxLife: 0.28 });
      if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "CHEAP TRICK ON YOUR BACK — BACK UP TO ALLEY HANDS!", "#f472b6");
    }
    return true;
  }
  if(en.faction === "p4_alley_voyeur"){
    // Curious Morioh Passerby: actively sprints to flank behind player's back when Cheap Trick is latched!
    const p = typeof state !== "undefined" ? state.player : null;
    const ct = p && state.cheapTrick && state.cheapTrick.active;
    if(ct && p){
      const backA = (p.angle || 0) + Math.PI;
      const tx = p.x + Math.cos(backA) * 85, ty = p.y + Math.sin(backA) * 85;
      const fa = Math.atan2(ty - en.y, tx - en.x);
      en.angle = Math.atan2(p.y - en.y, p.x - en.x);
      en.x += Math.cos(fa) * (en.speed || 192) * 1.15 * dt;
      en.y += Math.sin(fa) * (en.speed || 192) * 1.15 * dt;
      if(typeof applyStageBoundaries === "function") applyStageBoundaries(en, false);
      return true;
    }
    return false;
  }
  if(en.faction === "p4_alley_spirit"){
    en.phaseCd = (en.phaseCd || (1.1 + Math.random() * 0.8)) - dt;
    if(en.phaseCd <= 0 && dist < 340 && dist > 60){
      en.phaseCd = 1.85;
      const ox = en.x, oy = en.y;
      const step = Math.min(115, dist * 0.6);
      en.x += Math.cos(ang) * step; en.y += Math.sin(ang) * step;
      if(typeof applyStageBoundaries === "function") applyStageBoundaries(en, false);
      state.effects.push({ type: "ring", x: ox, y: oy, r: 4, maxR: 24, color: "#a855f7", life: 0.22, maxLife: 0.22 });
      state.effects.push({ type: "ring", x: en.x, y: en.y, r: 4, maxR: 26, color: "#38bdf8", life: 0.24, maxLife: 0.24 });
    }
    return false;
  }
  if(en.faction === "p4_rhcp_spark"){
    en.zigCd = (en.zigCd || (0.8 + Math.random() * 0.8)) - dt;
    en.zigDir = en.zigDir || 1;
    if(en.zigCd <= 0 && dist < 420 && dist > 65){
      en.zigCd = 1.45 + Math.random() * 0.45;
      en.zigDir *= -1;
      const za = ang + en.zigDir * 0.72;
      const ox = en.x, oy = en.y;
      const step = Math.min(135, dist * 0.65);
      en.x = Math.max(48, Math.min((canvas.width || 1366) - 48, en.x + Math.cos(za) * step));
      en.y = Math.max(110, Math.min((canvas.height || 768) - 105, en.y + Math.sin(za) * step));
      if(typeof applyStageBoundaries === "function") applyStageBoundaries(en, false);
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
      state.effects.push({ type: "ring", x: ox, y: oy, r: 4, maxR: 26, color: "#fef08a", life: 0.22, maxLife: 0.22 });
      state.effects.push({ type: "ring", x: en.x, y: en.y, r: 4, maxR: 28, color: "#facc15", life: 0.24, maxLife: 0.24 });
      state.effects.push({ type: "keicho_laser_lane", x: ox, y: oy, ang: Math.atan2(en.y - oy, en.x - ox), len: Math.hypot(en.x - ox, en.y - oy), dmg: 0, life: 0.22, maxLife: 0.22, fired: true });
      const fa = Math.atan2((state.player ? state.player.y : en.y) - en.y, (state.player ? state.player.x : en.x) - en.x);
      state.projectiles.push({ fromPlayer: false, shape: "bc_tracer_bullet", x: en.x + Math.cos(fa)*18, y: en.y + Math.sin(fa)*18, vx: Math.cos(fa)*780, vy: Math.sin(fa)*780, r: 5.5, dmg: Math.round((en.dmg || 24) * 0.8), color: "#fef08a", life: 0.95 });
    }
    return false;
  }
  if(en.faction === "p4_port_thug"){
    en.chainThrowCd = (en.chainThrowCd || (1.8 + Math.random() * 1.2)) - dt;
    if(en.chainThrowCd <= 0 && dist >= 135 && dist <= 390){
      en.chainThrowCd = 3.4 + Math.random() * 0.8;
      en.standExtend = 0.35;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      state.effects.push({ type: "ring", x: en.x + Math.cos(ang)*20, y: en.y + Math.sin(ang)*20, r: 5, maxR: 30, color: "#94a3b8", life: 0.22, maxLife: 0.22 });
      state.projectiles.push({ fromPlayer: false, shape: "port_chain_ball", x: en.x + Math.cos(ang)*24, y: en.y + Math.sin(ang)*24, vx: Math.cos(ang)*560, vy: Math.sin(ang)*560, r: 12, dmg: Math.round((en.dmg || 28) * 1.15), color: "#64748b", life: 1.25 });
    }
    return false;
  }
  return false;
};


// ============================================================================
// WAVE 15 BOSS: AKIRA OTOISHI (RED HOT CHILI PEPPER) — MODELS & SHIP-PIER AI
// ============================================================================
window.drawAkiraGuitarUser = function(ctx, x, y, strumRate, knockedDown){
  const t = performance.now() * 0.008 * (strumRate || 1.0);
  const strumOff = knockedDown ? 0 : Math.sin(t * 3.6) * 5.0;
  const fretOff = knockedDown ? 0 : Math.cos(t * 2.0) * 4.2;
  ctx.save(); ctx.translate(x, y);
  if(knockedDown) ctx.rotate(0.45); else ctx.rotate(Math.PI);
  ctx.scale(1.22, 1.22);
  // Crisp ground drop shadow
  ctx.fillStyle = "rgba(0,0,0,0.46)"; ctx.beginPath(); ctx.ellipse(-2, 4, 15, 20, 0, 0, 6.283); ctx.fill();
  // Tailored jet-black rocker jacket with raised shoulders, navy waistcoat & gold buttons
  ctx.fillStyle = "#111827"; ctx.strokeStyle = "#020617"; ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.roundRect(-10.5, -16.5, 21, 33, 7.5); ctx.fill(); ctx.stroke();
  // Raised rocker shoulder caps with gold cross-stitches (+)
  new Array(-1, 1).forEach(sd => {
    ctx.fillStyle = "#1f2937"; ctx.strokeStyle = "#020617"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(0, sd * 15.8, 6.2, 4.6, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-2.2, sd * 15.8); ctx.lineTo(2.2, sd * 15.8); ctx.moveTo(0, sd * 15.8 - 2.2); ctx.lineTo(0, sd * 15.8 + 2.2); ctx.stroke();
  });
  // Navy waistcoat & orange-red inner shirt
  ctx.fillStyle = "#1d4ed8"; ctx.beginPath(); ctx.roundRect(-4, -9.5, 13, 19, 4); ctx.fill();
  ctx.fillStyle = "#ea580c"; ctx.beginPath(); ctx.roundRect(1, -5.5, 8, 11, 2.5); ctx.fill();
  // Gold cross-stitches along jacket lapels
  ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.5;
  new Array(-11.5, -7.5, 7.5, 11.5).forEach(ly => {
    ctx.beginPath(); ctx.moveTo(2, ly - 1.8); ctx.lineTo(5.5, ly + 1.8); ctx.moveTo(5.5, ly - 1.8); ctx.lineTo(2, ly + 1.8); ctx.stroke();
  });
  // Wide orange-gold leather guitar strap
  ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.moveTo(-6, -13); ctx.lineTo(9, 11); ctx.stroke();
  // High-contrast pearl-white electric guitar slung diagonally across chest (+x = forward)
  ctx.save(); ctx.translate(10.5, 1); ctx.rotate(0.28);
  // Rosewood neck & headstock pointing up-left (-y) toward fretting hand
  ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.2;
  ctx.fillRect(-1.8, -24, 3.6, 21); ctx.strokeRect(-1.8, -24, 3.6, 21);
  ctx.fillStyle = "#f8fafc"; ctx.fillRect(-2.4, -28, 4.8, 4.5); ctx.strokeRect(-2.4, -28, 4.8, 4.5);
  // Pearl-white Strat/Mustang body & black pickguard resting at right hip (+y) under strumming hand
  ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(0, 6, 7.2, 10.5, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#090d16"; ctx.beginPath(); ctx.ellipse(1.6, 4, 3.8, 5.8, 0, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#cbd5e1"; ctx.fillRect(-2.5, 7.5, 5, 2.2);
  // Metallic guitar strings running from bridge (+9) up neck (-24)
  ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.moveTo(-0.8, 8); ctx.lineTo(-0.8, -24); ctx.moveTo(0.8, 8); ctx.lineTo(0.8, -24); ctx.stroke();
  ctx.restore();
  // Right Strumming Arm & Hand (yellow AC cuff) positioned directly over the guitar strings & bridge!
  ctx.fillStyle = "#111827"; ctx.strokeStyle = "#020617"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(2, 10.5, 8.5, 5.2, 2.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.roundRect(7.5, 7.5 + strumOff * 0.55, 4.2, 5.8, 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(11.5, 7.2 + strumOff * 0.55, 2.9, 0, 6.283); ctx.fill(); ctx.stroke();
  // Left Fretting Arm & Hand (yellow DC cuff) gripping directly onto the guitar fretboard neck!
  ctx.fillStyle = "#111827"; ctx.strokeStyle = "#020617"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(2, -15.5, 11.5, 5.2, 2.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.roundRect(10.5, -14.8 + fretOff * 0.55, 4.2, 5.8, 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(15.2, -13.5 + fretOff * 0.55, 2.9, 0, 6.283); ctx.fill(); ctx.stroke();
  // Gold turtleneck collar & layered violet-purple rocker hair cascading down back (-x)
  ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(2.5, 0, 8.2, 0, 6.283); ctx.fill(); ctx.stroke();
  const hairG = ctx.createLinearGradient(-24, -10, 9, 10);
  hairG.addColorStop(0, "#5b21b6"); hairG.addColorStop(0.55, "#8b5cf6"); hairG.addColorStop(1, "#c4b5fd");
  ctx.fillStyle = hairG; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(9, -4); ctx.quadraticCurveTo(8, -9.5, 0, -9.5);
  ctx.quadraticCurveTo(-14, -13 + Math.sin(t)*1.8, -24, -5);
  ctx.quadraticCurveTo(-25, 4, -19, 11);
  ctx.quadraticCurveTo(-8, 12, 2, 9);
  ctx.quadraticCurveTo(9, 8, 9, 3);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#ddd6fe"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(5, -5); ctx.quadraticCurveTo(-8, -7, -18, -3); ctx.moveTo(4, 3); ctx.quadraticCurveTo(-7, 5, -16, 6); ctx.stroke();
  // BIGGER Strumming Sound-Waves + Animated Jagged Lightning Radiating Directly From Akira!
  if(!knockedDown){
    const boost = (strumRate || 1.0) > 1.15;
    for(let w = 0; w < 4; w++){
      const rPulse = ((t * 26) + w * 16) % 64;
      const al = Math.max(0, 0.95 - rPulse / 65);
      ctx.strokeStyle = w % 2 === 0 ? `rgba(250,204,21,${al})` : `rgba(192,132,252,${al})`;
      ctx.lineWidth = boost ? 3.8 : 3.0;
      ctx.beginPath(); ctx.arc(10, 0, 12 + rPulse, -1.35, 1.35); ctx.stroke();
    }
    // 6 animated jagged lightning arcs radiating outward from Akira's guitar & body!
    const bolts = boost ? 7 : 5;
    for(let b = 0; b < bolts; b++){
      const ba = (b / bolts) * 6.283 + Math.sin(t * 2.5 + b) * 0.45;
      const bLen = (boost ? 48 : 38) + ((Math.sin(t * 9 + b * 2) + 1) * 10);
      drawJaggedLightningBolt(ctx, Math.cos(ba)*8, Math.sin(ba)*8, Math.cos(ba)*bLen, Math.sin(ba)*bLen, 4, 6, boost ? "rgba(255,255,255,0.9)" : "rgba(250,204,21,0.88)", "#c084fc", boost ? 3.4 : 2.6);
    }
    // Large glowing purple-gold musical eighth notes radiating outward
    ctx.fillStyle = boost ? "#ffffff" : "#facc15"; ctx.font = "bold 16px sans-serif";
    const n1 = (t * 24) % 48, n2 = ((t * 24) + 24) % 48;
    ctx.fillText("♪", 16 + n1, -12 - n1 * 0.4);
    ctx.fillStyle = "#d8b4fe";
    ctx.fillText("♫", 16 + n2, 14 + n2 * 0.4);
  }
  ctx.restore();
};
window.drawRhcpBossModel = function(ctx, en, isPortrait){
  if(isPortrait){ window.drawAkiraGuitarUser(ctx, 0, 0, 1.0, false); return; }
  const t = performance.now() * 0.006, isP2 = en?.phase === 2, sw = Math.sin(t * 2.2), ext = (en?.standExtend || 0) * 10;
  ctx.save();
  // High-voltage golden / Phase 2 radiant white lightning aura
  const auraR = (en?.r || 28) + (isP2 ? 26 : 18) + Math.sin(t * 3.5) * 4;
  const ag = ctx.createRadialGradient(0, 0, 5, 0, 0, auraR);
  ag.addColorStop(0, isP2 ? "rgba(255,255,255,0.88)" : "rgba(254,249,195,0.54)");
  ag.addColorStop(0.5, isP2 ? "rgba(254,249,195,0.52)" : "rgba(234,179,8,0.22)");
  ag.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, 0, auraR, 0, 6.283); ctx.fill();
  if(isP2){
    ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(0, 0, auraR * 0.82, 0, 6.283); ctx.stroke();
    if(typeof drawJaggedLightningBolt === "function"){
      for(let b = 0; b < 6; b++){
        const ba = t * 1.9 + (b / 6) * 6.283;
        const bLen = 28 + ((Math.sin(t * 11 + b * 2.3) + 1) * 9);
        drawJaggedLightningBolt(ctx, Math.cos(ba)*10, Math.sin(ba)*10, Math.cos(ba)*bLen, Math.sin(ba)*bLen, 4, 6, "rgba(254,240,138,0.88)", "#ffffff", 3.6);
      }
    }
  }
  ctx.scale(1.22, 1.22);
  ctx.fillStyle = "rgba(0,0,0,0.40)"; ctx.beginPath(); ctx.ellipse(-2, 4, 12, 15, 0, 0, 6.283); ctx.fill();
  // 1. Whip-Thin Sweeping S-Curved Reptilian Tail (Supercharged White in Phase 2!)
  ctx.save();
  ctx.strokeStyle = isP2 ? "#ca8a04" : "#713f12"; ctx.lineWidth = 6.2; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-7, 0); ctx.bezierCurveTo(-19, -12 + sw * 5, -29, 14 - sw * 5, -42, -3 + sw * 4); ctx.stroke();
  ctx.strokeStyle = isP2 ? "#ffffff" : "#eab308"; ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.moveTo(-7, 0); ctx.bezierCurveTo(-19, -12 + sw * 5, -29, 14 - sw * 5, -42, -3 + sw * 4); ctx.stroke();
  ctx.strokeStyle = isP2 ? "#fef08a" : "#fef9c3"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-8, -0.8); ctx.bezierCurveTo(-19, -13 + sw * 5, -29, 13 - sw * 5, -40, -3 + sw * 4); ctx.stroke();
  ctx.restore();
  // 2. Slim Arms Resting Naturally at Sides (Extending forward during Pinky Slash / strikes)
  new Array(-1, 1).forEach(sd => {
    const fReach = sd === 1 ? ext : ext * 0.4;
    const armG = ctx.createLinearGradient(-5, sd * 10, 12, sd * 14);
    if(isP2){ armG.addColorStop(0, "#e2e8f0"); armG.addColorStop(0.5, "#ffffff"); armG.addColorStop(1, "#fef08a"); }
    else { armG.addColorStop(0, "#ca8a04"); armG.addColorStop(0.5, "#fef08a"); armG.addColorStop(1, "#eab308"); }
    ctx.fillStyle = armG; ctx.strokeStyle = isP2 ? "#854d0e" : "#422006"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(-5 + fReach * 0.6, sd * 11.4 - 2.2, 9.5 + fReach * 0.4, 4.4, 2.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = isP2 ? "#ffffff" : "#facc15"; ctx.beginPath(); ctx.arc(0, sd * 11.6, 4.5, 0, 6.283); ctx.fill(); ctx.stroke();
    const hx = 4.5 + fReach, hy = sd * 11.4;
    ctx.fillStyle = isP2 ? "#fef08a" : "#eab308"; ctx.strokeStyle = isP2 ? "#854d0e" : "#422006"; ctx.lineWidth = 1.3;
    ctx.fillRect(hx - 2.6, hy - 2.6, 2.6, 5.2); ctx.strokeRect(hx - 2.6, hy - 2.6, 2.6, 5.2);
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(hx + 1.5, hy, 2.6, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  // 3. Slim Wasp-Waisted Torso (Radiant White-Chrome in Phase 2!)
  const torsoG = ctx.createLinearGradient(-8, -11, 9, 11);
  if(isP2){ torsoG.addColorStop(0, "#e2e8f0"); torsoG.addColorStop(0.45, "#ffffff"); torsoG.addColorStop(0.85, "#fef9c3"); torsoG.addColorStop(1, "#fde047"); }
  else { torsoG.addColorStop(0, "#ca8a04"); torsoG.addColorStop(0.45, "#fef9c3"); torsoG.addColorStop(0.8, "#facc15"); torsoG.addColorStop(1, "#a16207"); }
  ctx.fillStyle = torsoG; ctx.strokeStyle = isP2 ? "#854d0e" : "#422006"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(-0.5, 0, 7.6, 11.8, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = isP2 ? "#ca8a04" : "#713f12"; ctx.lineWidth = 1.0;
  ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(5, 0); ctx.moveTo(1.5, -8); ctx.quadraticCurveTo(4, 0, 1.5, 8); ctx.stroke();
  // 4. Wavy-Rimmed Brain Cap Cranium, 5 Brow Studs, Piercing Eyes & Ribbed Beak
  const headG = ctx.createRadialGradient(4.5, -1.5, 1.2, 4.5, 0, 8.2);
  headG.addColorStop(0, "#ffffff"); headG.addColorStop(0.6, isP2 ? "#ffffff" : "#fef08a"); headG.addColorStop(1, isP2 ? "#fef08a" : "#ca8a04");
  ctx.fillStyle = headG; ctx.strokeStyle = isP2 ? "#854d0e" : "#422006"; ctx.lineWidth = 1.7;
  ctx.beginPath(); ctx.arc(4.8, 0, 7.6, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = isP2 ? "#ca8a04" : "#713f12"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(7.5, -6.8); ctx.quadraticCurveTo(9.6, -3.5, 7.6, -1.8); ctx.quadraticCurveTo(9.8, 0, 7.6, 1.8); ctx.quadraticCurveTo(9.6, 3.5, 7.5, 6.8); ctx.stroke();
  ctx.fillStyle = isP2 ? "#facc15" : "#eab308";
  new Array(-4.6, -2.3, 0, 2.3, 4.6).forEach(sy => { ctx.beginPath(); ctx.arc(8.8, sy, 1.25, 0, 6.283); ctx.fill(); });
  ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.ellipse(10.2, -2.5, 1.6, 1.1, 0.2, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(10.2, 2.5, 1.6, 1.1, -0.2, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = isP2 ? "#fef08a" : "#eab308"; ctx.strokeStyle = isP2 ? "#854d0e" : "#422006"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(11.4, -3.0); ctx.lineTo(19.5, 0); ctx.lineTo(11.4, 3.0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#713f12"; ctx.lineWidth = 0.9;
  ctx.beginPath(); ctx.moveTo(13.2, -2.0); ctx.lineTo(13.2, 2.0); ctx.moveTo(15.6, -1.2); ctx.lineTo(15.6, 1.2); ctx.stroke();
  ctx.restore();
};
window.initAkiraBossFight = function(en){
  if(!en) return;
  const w3 = (typeof canvas !== "undefined" ? canvas.width : 1366), h3 = (typeof canvas !== "undefined" ? canvas.height : 768);
  const seaX = Math.round(w3 * 0.78);
  en.x = Math.round(seaX * 0.55); en.y = Math.round(h3 * 0.45);
  en.akiraShipX = seaX + 38; en.akiraShipY = Math.round(h3 * 0.42);
  en.akiraKnockedTimer = 0; en.akiraPierX = seaX - 78; en.akiraPierY = Math.round(h3 * 0.44);
  en.rhcpStaggerDmg = 0; en.lastRecordedHp = en.hp;
};
window.getAkiraMoves = function(en){
  if(en && en.akiraKnockedTimer > 0) return new Array({ id: "akira_dazed_recover", label: "AKIRA DAZED!", windup: 0.5 });
  const base = new Array(
    { id: "akira_zigzag_blitz", label: "RED HOT CHILI PEPPER — LIGHTNING BLITZ!", windup: 0.55 },
    { id: "akira_rhcp_lightning", label: "CHILI PEPPER — HIGH-VOLTAGE ARC!", windup: 0.62 },
    { id: "akira_grid_overload", label: "MAX VOLTAGE — HARBOR OVERLOAD!", windup: 0.95 }
  );
  if(en && en.phase === 2) base.push({ id: "akira_pinky_slash", label: "OVERDRIVE — PINKY SLASH!", windup: 0.50 });
  return base;
};
window.execAkiraMove = function(en, m, ang, dist){
  if(!en || (en.akiraKnockedTimer || 0) > 0 || m.id === "akira_dazed_recover") return;
  const p = typeof state !== "undefined" ? state.player : null;
  const tx = p ? p.x : en.x + Math.cos(ang) * 240, ty = p ? p.y : en.y + Math.sin(ang) * 240;
  const isP2 = en.phase === 2, dmgBase = en.dmg || 48;
  en.akiraStrumBoost = isP2 ? 1.15 : 0.95;
  if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
  // Spawn animated electric sound-wave arcs radiating from Akira's guitar on the cargo ship!
  const sx = en.akiraShipX || en.x, sy = en.akiraShipY || en.y;
  for(let w = 0; w < (isP2 ? 3 : 2); w++){
    state.effects.push({ type: "rhcp_strum_wave", x: sx, y: sy, ang: Math.atan2(en.y - sy, en.x - sx), delay: w * 0.12, life: 0.58 + w * 0.12, maxLife: 0.58 + w * 0.12, isP2 });
  }
  state.effects.push({ type: "ring", x: en.x, y: en.y, r: 10, maxR: 72, color: isP2 ? "#ffffff" : "#facc15", life: 0.28, maxLife: 0.28 });
  if(m.id === "akira_zigzag_blitz"){
    const legs = isP2 ? 4 : 3;
    let cx = en.x, cy = en.y;
    for(let l = 0; l < legs; l++){
      const dir = l % 2 === 0 ? 1 : -1;
      const toPlayer = Math.atan2(ty - cy, tx - cx);
      const la = l === legs - 1 ? toPlayer : toPlayer + dir * 0.68;
      const len = l === legs - 1 ? Math.min(265, Math.hypot(tx - cx, ty - cy) + 48) : 180;
      const nx = Math.max(60, Math.min(Math.round((canvas.width || 1366) * 0.78) - 42, cx + Math.cos(la) * len));
      const ny = Math.max(105, Math.min((canvas.height || 768) - 100, cy + Math.sin(la) * len));
      state.effects.push({ type: "rhcp_dash_lane", boss: en, x1: cx, y1: cy, x2: nx, y2: ny, dmg: Math.round(dmgBase * 0.84), life: 0.36 + l * 0.14, maxLife: 0.36 + l * 0.14, hit: false, isP2 });
      cx = nx; cy = ny;
    }
  } else if(m.id === "akira_rhcp_lightning"){
    // Genuine sky-to-pier lightning strikes (1 tracking on player + ring of surrounding thunderbolts!)
    const strikes = isP2 ? 7 : 5;
    state.effects.push({ type: "rhcp_sky_strike", x: tx, y: ty, r: 62, dmg: Math.round(dmgBase * 0.92), life: 0.62, maxLife: 0.62, struck: false, isP2 });
    for(let i = 1; i < strikes; i++){
      const sa = ang + ((i - 1) / (strikes - 1)) * 6.283;
      const rad = i % 2 === 0 ? 105 : 165;
      const bx = Math.max(60, Math.min(Math.round((canvas.width || 1366) * 0.78) - 42, tx + Math.cos(sa) * rad));
      const by = Math.max(105, Math.min((canvas.height || 768) - 100, ty + Math.sin(sa) * rad));
      state.effects.push({ type: "rhcp_sky_strike", x: bx, y: by, r: 62, dmg: Math.round(dmgBase * 0.88), life: 0.62 + (i % 3) * 0.1, maxLife: 0.62 + (i % 3) * 0.1, struck: false, isP2 });
    }
  } else if(m.id === "akira_grid_overload"){
    const tfs = (state.props || []).filter(pr => pr && pr.hp > 0 && pr.kind === "morioh_port_transformer");
    const rad = 125 + tfs.length * 36;
    tfs.forEach(tf => {
      state.effects.push({ type: "rhcp_tether_beam", x1: tf.x, y1: tf.y, x2: en.x, y2: en.y, life: 0.82, maxLife: 0.82 });
    });
    state.effects.push({ type: "rhcp_overload_nova", x: en.x, y: en.y, r: rad, dmg: Math.round(dmgBase * (0.88 + tfs.length * 0.16)), life: 0.85, maxLife: 0.85, boom: false, isP2 });
  } else if(m.id === "akira_pinky_slash"){
    // Silver Chariot C-style Pass-Through Dash: dashes all the way THROUGH the player, then strikes the pinned target with electricity!
    const passDist = Math.hypot(tx - en.x, ty - en.y) + 115;
    const lx = Math.max(60, Math.min(Math.round((canvas.width || 1366) * 0.78) - 42, en.x + Math.cos(ang) * passDist));
    const ly = Math.max(105, Math.min((canvas.height || 768) - 100, en.y + Math.sin(ang) * passDist));
    state.effects.push({ type: "rhcp_pinky_slash", boss: en, x1: en.x, y1: en.y, sx: tx, sy: ty, x2: lx, y2: ly, ang, r: 78, dmg: Math.round(dmgBase * 1.18), life: 0.56, maxLife: 0.56, dashed: false, struck: false });
  }
};
window.tickAndDrawAkiraShipState = function(ctx, en){
  if(!en || en.weapon !== "rhcp") return;
  const now = performance.now();
  const dt = en._akLastT ? Math.min(0.05, (now - en._akLastT) * 0.001) : 0.016;
  en._akLastT = now;
  const w3 = (typeof canvas !== "undefined" ? canvas.width : 1366), h3 = (typeof canvas !== "undefined" ? canvas.height : 768);
  const seaX = Math.round(w3 * 0.78);
  if(!en.akiraShipX){ en.akiraShipX = seaX + 96; en.akiraShipY = 135; en.akiraPierX = seaX - 78; en.akiraPierY = Math.round(h3 * 0.44); en.lastRecordedHp = en.hp; }
  // Phase 2 transition: Regenerate all 4 Harbor Generators (Transformers) & boost RHCP speed (+35%)!
  if(en.phase === 2 && !en._p2GridRecharged){
    en._p2GridRecharged = true;
    en.speed = Math.round((en.speed || 315) * 1.35);
    const tfSpots = new Array(new Array(96, Math.round(h3 * 0.28)), new Array(96, Math.round(h3 * 0.70)), new Array(seaX - 72, Math.round(h3 * 0.25)), new Array(seaX - 72, Math.round(h3 * 0.72)));
    state.props = (state.props || []).filter(pr => pr && pr.kind !== "morioh_port_transformer");
    tfSpots.forEach(sp => {
      state.props.push({ kind: "morioh_port_transformer", x: sp[0], y: sp[1], r: 22, hp: 165, maxHp: 165, mass: 999, fixed: true, col: "#facc15", mat: "metal", vx: 0, vy: 0, rot: 0, vrot: 0, hitFlash: 0 });
      state.effects.push({ type: "ring", x: sp[0], y: sp[1], r: 8, maxR: 58, color: "#ffffff", life: 0.34, maxLife: 0.34 });
      state.effects.push({ type: "ring", x: sp[0], y: sp[1], r: 12, maxR: 44, color: "#facc15", life: 0.40, maxLife: 0.40 });
    });
    if(typeof addFloater === "function") addFloater(en.x, en.y - 36, "PHASE 2 — GENERATORS RECHARGED!", "#ffffff");
  }
  if(en.lastRecordedHp && en.hp < en.lastRecordedHp && (en.akiraKnockedTimer || 0) <= 0 && (en.akiraJumpBackTimer || 0) <= 0){
    en.rhcpStaggerDmg = (en.rhcpStaggerDmg || 0) + (en.lastRecordedHp - en.hp);
    if(en.rhcpStaggerDmg >= 680){
      en.rhcpStaggerDmg = 0; en.akiraKnockedTimer = 5.95; en.akiraFallLanded = false; en.windup = 0; en.activeMove = null;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
      state.effects.push({ type: "ring", x: en.akiraShipX, y: en.akiraShipY, r: 10, maxR: 75, color: "#a855f7", life: 0.35, maxLife: 0.35 });
      if(typeof addFloater === "function") addFloater(en.akiraShipX - 40, en.akiraShipY - 24, "STAND FEEDBACK — AKIRA BLASTED OFF SHIP!", "#facc15");
    }
  }
  en.lastRecordedHp = en.hp;
  if(en.akiraStrumBoost > 0) en.akiraStrumBoost = Math.max(0, en.akiraStrumBoost - dt);
  ctx.save();
  ctx.rotate(-(en.angle || 0));
  ctx.translate(-en.x, -en.y);
  // 1. Knockdown Fall Arc (5.95 -> 5.50) + 5.5s Dazed Pier Punish Window!
  if(en.akiraKnockedTimer > 0){
    en.akiraKnockedTimer = Math.max(0, en.akiraKnockedTimer - dt);
    en.stun = 0.25;
    if(en.akiraKnockedTimer > 5.50){
      const fProg = 1 - ((en.akiraKnockedTimer - 5.50) / 0.45);
      const fx = en.akiraShipX + (en.akiraPierX - en.akiraShipX) * fProg;
      const fy = en.akiraShipY + (en.akiraPierY - en.akiraShipY) * fProg;
      const arcH = Math.sin(fProg * Math.PI) * 76;
      en.x = fx; en.y = fy;
      // Ground shadow & parabolic airborne tumble off the cargo ship onto the concrete dock!
      ctx.fillStyle = "rgba(0,0,0,0.34)"; ctx.beginPath(); ctx.ellipse(fx, fy + 6, 16 * (1 - fProg * 0.25), 11 * (1 - fProg * 0.25), 0, 0, 6.283); ctx.fill();
      if(typeof drawJaggedLightningBolt === "function") drawJaggedLightningBolt(ctx, en.akiraShipX, en.akiraShipY, fx, fy - arcH, 6, 12, "rgba(192,132,252,0.88)", "#ffffff", 4.5);
      ctx.save(); ctx.translate(fx, fy - arcH); ctx.rotate(fProg * Math.PI * 1.45); ctx.scale(1 + Math.sin(fProg * Math.PI) * 0.22, 1 + Math.sin(fProg * Math.PI) * 0.22);
      window.drawAkiraGuitarUser(ctx, 0, 0, 0, true);
      ctx.restore();
    } else {
      if(!en.akiraFallLanded){
        en.akiraFallLanded = true;
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
        state.shake = Math.max(state.shake || 0, 15);
        state.effects.push({ type: "ring", x: en.akiraPierX, y: en.akiraPierY, r: 10, maxR: 88, color: "#facc15", life: 0.36, maxLife: 0.36 });
        state.effects.push({ type: "ring", x: en.akiraPierX, y: en.akiraPierY, r: 8, maxR: 56, color: "#e2e8f0", life: 0.28, maxLife: 0.28 });
        if(typeof addFloater === "function") addFloater(en.akiraPierX, en.akiraPierY - 36, "AKIRA DOWN ON DOCK — PUNISH HIM!", "#facc15");
      }
      en.x = en.akiraPierX; en.y = en.akiraPierY;
      window.drawAkiraGuitarUser(ctx, en.akiraPierX, en.akiraPierY, 0, true);
      ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(en.akiraPierX, en.akiraPierY, 34, -1.57, -1.57 + (en.akiraKnockedTimer / 5.5) * 6.283); ctx.stroke();
    }
    if(en.akiraKnockedTimer <= 0){
      en.akiraJumpBackTimer = 0.44;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
      state.effects.push({ type: "ring", x: en.akiraPierX, y: en.akiraPierY, r: 8, maxR: 62, color: "#facc15", life: 0.28, maxLife: 0.28 });
    }
    ctx.restore(); return;
  }
  // 2. Return Vault Jump Animation (0.44s parabolic leap back onto the cargo ship deck!)
  if(en.akiraJumpBackTimer > 0){
    en.akiraJumpBackTimer = Math.max(0, en.akiraJumpBackTimer - dt);
    en.stun = 0.15;
    const jProg = 1 - (en.akiraJumpBackTimer / 0.44);
    const jx = en.akiraPierX + (en.akiraShipX - en.akiraPierX) * jProg;
    const jy = en.akiraPierY + (en.akiraShipY - en.akiraPierY) * jProg;
    const jumpH = Math.sin(jProg * Math.PI) * 88;
    ctx.fillStyle = "rgba(0,0,0,0.34)"; ctx.beginPath(); ctx.ellipse(jx, jy + 6, 15, 10, 0, 0, 6.283); ctx.fill();
    if(typeof drawJaggedLightningBolt === "function") drawJaggedLightningBolt(ctx, en.akiraPierX, en.akiraPierY, jx, jy - jumpH, 6, 11, "rgba(250,204,21,0.92)", "#ffffff", 5.2);
    ctx.save(); ctx.translate(jx, jy - jumpH); ctx.rotate((1 - jProg) * -0.6); ctx.scale(1 + Math.sin(jProg * Math.PI) * 0.25, 1 + Math.sin(jProg * Math.PI) * 0.25);
    window.drawAkiraGuitarUser(ctx, 0, 0, 1.3, false);
    ctx.restore();
    if(en.akiraJumpBackTimer <= 0){
      en.x = Math.round(seaX * 0.55); en.y = Math.round(h3 * 0.45);
      state.effects.push({ type: "ring", x: en.akiraShipX, y: en.akiraShipY, r: 10, maxR: 66, color: "#facc15", life: 0.30, maxLife: 0.30 });
      state.effects.push({ type: "ring", x: en.x, y: en.y, r: 12, maxR: 78, color: "#ffffff", life: 0.34, maxLife: 0.34 });
    }
    ctx.restore(); return;
  }
  // 3. Normal Ship Deck Guitar Shredding + Stand Tether to RHCP
  const strumSpeed = (en.phase === 2 ? 1.2 : 1.0) * (en.akiraStrumBoost > 0 ? 1.55 : 1.0);
  ctx.strokeStyle = en.phase === 2 ? "rgba(255,255,255,0.45)" : "rgba(250,204,21,0.36)";
  ctx.lineWidth = 2.4; ctx.setLineDash(new Array(8, 6)); ctx.lineDashOffset = -now * 0.06;
  ctx.beginPath(); ctx.moveTo(en.akiraShipX, en.akiraShipY); ctx.lineTo(en.x, en.y); ctx.stroke();
  ctx.setLineDash(new Array());
  window.drawAkiraGuitarUser(ctx, en.akiraShipX, en.akiraShipY, strumSpeed, false);
  ctx.restore();
};
function drawJaggedLightningBolt(ctx, x1, y1, x2, y2, segs, amp, colOuter, colCore, wOuter){
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const pts = new Array(new Array(x1, y1));
  for(let i = 1; i < segs; i++){
    const f = i / segs, jit = (Math.random() - 0.5) * 2 * amp;
    pts.push(new Array(x1 + dx * f + nx * jit, y1 + dy * f + ny * jit));
  }
  pts.push(new Array(x2, y2));
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  // Layer 1: Wide electric glow halo
  ctx.strokeStyle = "rgba(250,204,21,0.28)"; ctx.lineWidth = wOuter * 1.85;
  ctx.beginPath(); pts.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1])); ctx.stroke();
  // Layer 2: Primary high-voltage bolt
  ctx.strokeStyle = colOuter; ctx.lineWidth = wOuter;
  ctx.beginPath(); pts.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1])); ctx.stroke();
  // Layer 3: Blinding white inner plasma filament + secondary micro-fork branch
  ctx.strokeStyle = colCore; ctx.lineWidth = Math.max(1.5, wOuter * 0.42);
  ctx.beginPath(); pts.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1])); ctx.stroke();
  if(segs >= 5 && pts.length > 3){
    const mid = pts[Math.floor(pts.length * 0.5)];
    const forkAng = Math.atan2(dy, dx) + (Math.random() > 0.5 ? 0.55 : -0.55);
    const fLen = Math.min(48, len * 0.28);
    ctx.strokeStyle = colOuter; ctx.lineWidth = Math.max(1.8, wOuter * 0.48);
    ctx.beginPath(); ctx.moveTo(mid[0], mid[1]); ctx.lineTo(mid[0] + Math.cos(forkAng)*fLen, mid[1] + Math.sin(forkAng)*fLen); ctx.stroke();
  }
}
window.tickAndDrawRhcpVFX = function(ctx, ef){
  if(!ef || !ef.type || !ef.type.startsWith("rhcp_")) return false;
  const p = typeof state !== "undefined" ? state.player : null;
  const prog = 1 - Math.max(0, ef.life / (ef.maxLife || 1));
  ctx.save();
  if(ef.type === "rhcp_strum_wave"){
    const rad = 32 + prog * 310, alpha = Math.max(0, 1 - prog * 0.9);
    ctx.strokeStyle = ef.isP2 ? `rgba(255,255,255,${alpha})` : `rgba(168,85,247,${alpha})`;
    ctx.lineWidth = 8.5; ctx.lineCap = "round";
    ctx.beginPath();
    for(let a = -1.15; a <= 1.15; a += 0.11){
      const rJit = rad + Math.sin(a * 16 + prog * 34) * 9.5;
      const px = ef.x + Math.cos(ef.ang + a) * rJit, py = ef.y + Math.sin(ef.ang + a) * rJit;
      if(a <= -1.14) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.strokeStyle = `rgba(254,240,138,${alpha})`; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(ef.x, ef.y, rad * 0.88, ef.ang - 1.05, ef.ang + 1.05); ctx.stroke();
  } else if(ef.type === "rhcp_dash_lane"){
    const colO = ef.hit ? (ef.isP2 ? "rgba(255,255,255,0.92)" : "rgba(250,204,21,0.92)") : "rgba(250,204,21,0.48)";
    drawJaggedLightningBolt(ctx, ef.x1, ef.y1, ef.x2, ef.y2, 8, ef.hit ? 14 : 6, colO, "#ffffff", ef.hit ? 8.5 : 3.2);
    ctx.fillStyle = "rgba(250,204,21,0.28)"; ctx.beginPath(); ctx.arc(ef.x2, ef.y2, 16, 0, 6.283); ctx.fill();
    if(ef.life <= 0.18 && !ef.hit){
      ef.hit = true;
      if(ef.boss && ef.boss.hp > 0 && (ef.boss.akiraKnockedTimer || 0) <= 0){ ef.boss.x = ef.x2; ef.boss.y = ef.y2; }
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
      state.effects.push({ type: "ring", x: ef.x2, y: ef.y2, r: 6, maxR: 48, color: "#fef08a", life: 0.26, maxLife: 0.26 });
      if(p){
        const ldx = ef.x2 - ef.x1, ldy = ef.y2 - ef.y1, l2 = ldx*ldx + ldy*ldy || 1;
        const t2 = Math.max(0, Math.min(1, ((p.x - ef.x1)*ldx + (p.y - ef.y1)*ldy) / l2));
        if(Math.hypot(p.x - (ef.x1 + t2*ldx), p.y - (ef.y1 + t2*ldy)) <= 28 + (p.r || 16) && typeof hurtPlayer === "function") hurtPlayer(ef.dmg);
      }
    }
  } else if(ef.type === "rhcp_sky_strike"){
    // Ground telegraph circle + shrinking timing ring + crackling static sparks
    const tg = ctx.createRadialGradient(ef.x, ef.y, 4, ef.x, ef.y, ef.r);
    tg.addColorStop(0, "rgba(254,249,195,0.34)"); tg.addColorStop(0.7, "rgba(250,204,21,0.18)"); tg.addColorStop(1, "rgba(250,204,21,0.03)");
    ctx.fillStyle = tg; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(ef.x, ef.y, Math.max(6, ef.r * (1 - prog * 0.9)), 0, 6.283); ctx.stroke();
    if(ef.life <= 0.16 && !ef.struck){
      ef.struck = true;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
      state.shake = Math.max(state.shake || 0, 10);
      state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: 8, maxR: ef.r + 12, color: "#ffffff", life: 0.28, maxLife: 0.28 });
      state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: 14, maxR: ef.r * 0.75, color: "#facc15", life: 0.34, maxLife: 0.34 });
      if(p && Math.hypot(p.x - ef.x, p.y - ef.y) <= ef.r + (p.r || 16) && typeof hurtPlayer === "function") hurtPlayer(ef.dmg);
    }
    if(ef.struck){
      // Sky-to-ground vertical jagged lightning bolt + secondary fork branches!
      const skyX = ef.x + (Math.random() - 0.5) * 36;
      drawJaggedLightningBolt(ctx, skyX, -20, ef.x, ef.y, 11, 18, "rgba(250,204,21,0.92)", "#ffffff", 11);
      drawJaggedLightningBolt(ctx, ef.x - 12, ef.y - 110, ef.x - 38, ef.y - 35, 4, 8, "#facc15", "#ffffff", 4);
      drawJaggedLightningBolt(ctx, ef.x + 10, ef.y - 85, ef.x + 36, ef.y - 20, 4, 8, "#facc15", "#ffffff", 4);
    }
  } else if(ef.type === "rhcp_tether_beam"){
    drawJaggedLightningBolt(ctx, ef.x1, ef.y1, ef.x2, ef.y2, 8, 12, "rgba(250,204,21,0.85)", "#ffffff", 6);
  } else if(ef.type === "rhcp_pinky_slash"){
    // Stage 1: Pass-through dash corridor + pinned target reticle on player
    ctx.strokeStyle = ef.dashed ? "rgba(255,255,255,0.92)" : "rgba(254,240,138,0.62)";
    ctx.lineWidth = ef.dashed ? 6 : 2.6; ctx.setLineDash(ef.dashed ? new Array() : new Array(10, 6));
    ctx.beginPath(); ctx.moveTo(ef.x1, ef.y1); ctx.lineTo(ef.x2, ef.y2); ctx.stroke(); ctx.setLineDash(new Array());
    ctx.fillStyle = ef.struck ? "rgba(255,255,255,0.34)" : "rgba(250,204,21,0.16)";
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(ef.sx, ef.sy, ef.r, 0, 6.283); ctx.fill(); ctx.stroke();
    // Stage 2: RHCP dashes completely through the opponent to (x2, y2)!
    if(ef.life <= 0.34 && !ef.dashed){
      ef.dashed = true;
      if(ef.boss && ef.boss.hp > 0 && (ef.boss.akiraKnockedTimer || 0) <= 0){ ef.boss.x = ef.x2; ef.boss.y = ef.y2; ef.boss.standExtend = 1.0; }
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
      state.effects.push({ type: "ring", x: ef.x2, y: ef.y2, r: 8, maxR: 48, color: "#ffffff", life: 0.24, maxLife: 0.24 });
    }
    if(ef.dashed) drawJaggedLightningBolt(ctx, ef.x1, ef.y1, ef.x2, ef.y2, 8, 15, "rgba(250,204,21,0.94)", "#ffffff", 8.5);
    // Stage 3: Delayed electric claw & thunderbolt detonation right where RHCP sliced through!
    if(ef.life <= 0.18 && !ef.struck){
      ef.struck = true;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      state.shake = Math.max(state.shake || 0, 20);
      state.effects.push({ type: "ring", x: ef.sx, y: ef.sy, r: 10, maxR: ef.r + 22, color: "#ffffff", life: 0.32, maxLife: 0.32 });
      state.effects.push({ type: "ring", x: ef.sx, y: ef.sy, r: 14, maxR: ef.r * 0.72, color: "#facc15", life: 0.28, maxLife: 0.28 });
      if(p && Math.hypot(p.x - ef.sx, p.y - ef.sy) <= ef.r + (p.r || 16)){
        if(typeof hurtPlayer === "function") hurtPlayer(ef.dmg);
        const kbAng = Math.atan2(p.y - ef.sy, p.x - ef.sx);
        p.kbVx = Math.cos(kbAng) * 820; p.kbVy = Math.sin(kbAng) * 820;
      }
    }
    if(ef.struck){
      drawJaggedLightningBolt(ctx, ef.sx + 12, -20, ef.sx, ef.sy, 8, 16, "rgba(250,204,21,0.96)", "#ffffff", 11);
      // 3-claw electric X-slash across the target zone
      new Array(-0.65, 0, 0.65).forEach(off => {
        const sa = ef.ang + off;
        drawJaggedLightningBolt(ctx, ef.sx - Math.cos(sa)*ef.r, ef.sy - Math.sin(sa)*ef.r, ef.sx + Math.cos(sa)*ef.r, ef.sy + Math.sin(sa)*ef.r, 5, 11, "rgba(250,204,21,0.95)", "#ffffff", 7.2);
      });
    }
  } else if(ef.type === "rhcp_overload_nova"){ const chargeProg = Math.min(1, prog / 0.62); const domeG = ctx.createRadialGradient(ef.x, ef.y, 6, ef.x, ef.y, ef.r); domeG.addColorStop(0, ef.boom ? "rgba(255,255,255,0.88)" : "rgba(255,255,255,0.26)"); domeG.addColorStop(0.45, ef.boom ? "rgba(254,240,138,0.52)" : "rgba(250,204,21,0.16)"); domeG.addColorStop(0.85, "rgba(234,179,8,0.12)"); domeG.addColorStop(1, "rgba(113,63,18,0.28)"); ctx.fillStyle = domeG; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, 6.283); ctx.fill(); ctx.strokeStyle = ef.boom ? "#ffffff" : "#facc15"; ctx.lineWidth = ef.boom ? 4.0 : 2.6; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, 6.283); ctx.stroke(); const spinA = prog * (ef.boom ? 5.0 : 2.2); const latBands = new Array(0.84, 0.60, 0.33); latBands.forEach((lf, li) => { const lr = ef.r * lf; ctx.strokeStyle = li === 2 ? "rgba(255,255,255,0.72)" : "rgba(250,204,21,0.48)"; ctx.lineWidth = 1.6 + li * 0.45; ctx.beginPath(); ctx.arc(ef.x, ef.y, lr, 0, 6.283); ctx.stroke(); }); for(let m = 0; m < 8; m++){ const ma = spinA + (m / 8) * 6.283; const perp = ma + Math.PI * 0.5; const bend = ef.r * 0.24; const mx = ef.x + Math.cos(ma) * (ef.r * 0.52) + Math.cos(perp) * bend, my = ef.y + Math.sin(ma) * (ef.r * 0.52) + Math.sin(perp) * bend; const ex = ef.x + Math.cos(ma) * ef.r, ey = ef.y + Math.sin(ma) * ef.r; ctx.strokeStyle = ef.boom ? "rgba(255,255,255,0.92)" : "rgba(254,240,138,0.78)"; ctx.lineWidth = ef.boom ? 3.2 : 2.2; ctx.beginPath(); ctx.moveTo(ef.x, ef.y); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke(); latBands.forEach((lf, li) => { const nx2 = ef.x + Math.cos(ma) * (ef.r * lf) + Math.cos(perp) * (bend * lf * 1.15); const ny2 = ef.y + Math.sin(ma) * (ef.r * lf) + Math.sin(perp) * (bend * lf * 1.15); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(nx2, ny2, 2.4 + li * 0.5, 0, 6.283); ctx.fill(); }); } if(!ef.boom){ const curR = Math.max(14, ef.r * (1 - chargeProg * 0.86)); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(ef.x, ef.y, curR, 0, 6.283); ctx.stroke(); const coreR = 10 + chargeProg * 24; const cg = ctx.createRadialGradient(ef.x, ef.y, 2, ef.x, ef.y, coreR); cg.addColorStop(0, "#ffffff"); cg.addColorStop(0.6, "#fef08a"); cg.addColorStop(1, "rgba(250,204,21,0)"); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(ef.x, ef.y, coreR, 0, 6.283); ctx.fill(); for(let o = 0; o < 8; o++){ const oa = chargeProg * 12 + (o / 8) * 6.283; const ox = ef.x + Math.cos(oa) * curR, oy = ef.y + Math.sin(oa) * curR; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(ox, oy, 4, 0, 6.283); ctx.fill(); drawJaggedLightningBolt(ctx, ox, oy, ef.x, ef.y, 4, 10, "rgba(250,204,21,0.88)", "#ffffff", 3.4); } } if(ef.life <= 0.34 && !ef.boom){ ef.boom = true; if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy"); state.shake = Math.max(state.shake || 0, 24); state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: 16, maxR: ef.r + 32, color: "#ffffff", life: 0.44, maxLife: 0.44 }); state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: 12, maxR: ef.r * 0.78, color: "#facc15", life: 0.38, maxLife: 0.38 }); if(p){ const kdx = p.x - ef.x, kdy = p.y - ef.y, kd = Math.hypot(kdx, kdy) || 1; if(kd <= ef.r + (p.r || 16)){ if(typeof hurtPlayer === "function") hurtPlayer(ef.dmg); const kbAng = Math.atan2(kdy, kdx); p.kbVx = Math.cos(kbAng) * 980; p.kbVy = Math.sin(kbAng) * 980; p.x += Math.cos(kbAng) * 28; p.y += Math.sin(kbAng) * 28; if(typeof applyStageBoundaries === "function") applyStageBoundaries(p, false); } } } if(ef.boom){ const burstProg = Math.min(1, (0.34 - ef.life) / 0.34); const bRad = ef.r * (0.48 + burstProg * 0.62); drawJaggedLightningBolt(ctx, ef.x + 16, -24, ef.x, ef.y, 10, 20, "rgba(250,204,21,0.96)", "#ffffff", 14); const tips = new Array(); for(let sp = 0; sp < 12; sp++){ const sa = (sp / 12) * 6.283 + burstProg * 2.4; const tx2 = ef.x + Math.cos(sa) * bRad, ty2 = ef.y + Math.sin(sa) * bRad; tips.push(new Array(tx2, ty2)); drawJaggedLightningBolt(ctx, ef.x, ef.y, tx2, ty2, 6, 14, "rgba(250,204,21,0.95)", "#ffffff", 7.2); const debR = bRad * (0.62 + burstProg * 0.56); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(ef.x + Math.cos(sa) * debR, ef.y + Math.sin(sa) * debR, 4.2 * (1 - burstProg * 0.55), 0, 6.283); ctx.fill(); } for(let t2 = 0; t2 < tips.length; t2++){ const nTip = tips[(t2 + 1) % tips.length]; drawJaggedLightningBolt(ctx, tips[t2][0], tips[t2][1], nTip[0], nTip[1], 3, 9, "rgba(250,204,21,0.90)", "#ffffff", 4.5); } } }
  ctx.restore(); return true;
};
































window.tickAndDrawAttachedCheapTrick = function(ctx){
  if(typeof state === "undefined" || !state.player || !state.cheapTrick || !state.cheapTrick.active) return;
  const p = state.player, ct = state.cheapTrick, now = performance.now() * 0.001;
  const dt = ct.lastT ? Math.min(0.05, now - ct.lastT) : 0.016;
  ct.lastT = now;
  const w = (typeof canvas !== "undefined" ? canvas.width : 1366), h = (typeof canvas !== "undefined" ? canvas.height : 768);
  const topWallY = 86, upperBendBot = Math.round(h * 0.44);
  const deadX = w - 26, deadY = Math.round((topWallY + upperBendBot) * 0.52);
  const backA = (p.angle || 0) + Math.PI;
  const cx = p.x + Math.cos(backA) * 18, cy = p.y + Math.sin(backA) * 18;
  // 1. Ghost Hands Exorcism when near the active Whirling Hands Vortex at the right end of the alley!
  const gs = state._ghostAlleyState;
  if((cx >= w - 295 && cy <= upperBendBot + 28) || (gs && gs.active > 0 && Math.hypot(cx - deadX, cy - deadY) <= 280)){
    ct.active = false;
    if(gs){ gs.active = Math.max(gs.active || 0, 0.85); gs.grabAnim = 0.58; gs.grabX = cx; gs.grabY = cy; }
    if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
    state.shake = Math.max(state.shake || 0, 18);
    state.effects.push({ type: "ring", x: cx, y: cy, r: 10, maxR: 92, color: "#a855f7", life: 0.38, maxLife: 0.38 });
    if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "GHOST HANDS DRAGGED CHEAP TRICK AWAY!!", "#c084fc");
    p.ult = Math.min(100, (p.ult || 0) + 18);
    return;
  }
  // 2. Check if ANY enemy looks directly at the player's back (115-degree rear cone) -> 25% Max HP rip after 0.85s!
  let watcher = null;
  (state.enemies || []).forEach(other => {
    if(!other || other.hp <= 0 || other.faction === "p4_cheap_trick") return;
    const toOther = Math.atan2(other.y - p.y, other.x - p.x);
    let dBack = toOther - backA;
    while(dBack > Math.PI) dBack -= 6.283; while(dBack < -Math.PI) dBack += 6.283;
    if(Math.abs(dBack) < 1.05 && Math.hypot(other.x - p.x, other.y - p.y) < 380) watcher = other;
  });
  if(watcher){
    ct.stareTimer = (ct.stareTimer || 0) + dt;
    ctx.save(); ctx.strokeStyle = "rgba(239,68,68,0.82)"; ctx.lineWidth = 2.8; ctx.setLineDash(new Array(6, 4));
    ctx.beginPath(); ctx.moveTo(watcher.x, watcher.y); ctx.lineTo(cx, cy); ctx.stroke(); ctx.setLineDash(new Array()); ctx.restore();
    if(ct.stareTimer >= 0.85){
      ct.active = false;
      const quarterHp = Math.max(20, Math.round((p.maxHp || 180) * 0.25));
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      state.shake = Math.max(state.shake || 0, 20);
      state.effects.push({ type: "ring", x: p.x, y: p.y, r: 12, maxR: 88, color: "#ef4444", life: 0.36, maxLife: 0.36 });
      if(typeof addFloater === "function") addFloater(p.x, p.y - 42, "SOMEONE SAW YOUR BACK!! (-25% HP)", "#ef4444");
      if(typeof hurtPlayer === "function") hurtPlayer(quarterHp);
      return;
    }
  } else {
    ct.stareTimer = Math.max(0, (ct.stareTimer || 0) - dt * 0.75);
  }
  // 3. Topmost Overlay Rendering on Player's Back (with bright pink aura + scaled 1.15x so it overlays player & Stand!)
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  ctx.translate(cx, cy);
  const pg = ctx.createRadialGradient(0, 0, 4, 0, 0, 26);
  pg.addColorStop(0, "rgba(244,114,182,0.55)"); pg.addColorStop(1, "rgba(244,114,182,0)");
  ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 6.283); ctx.fill();
  ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(0, 0, 20, 0, 6.283); ctx.stroke();
  if((ct.stareTimer || 0) > 0){
    ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3.8;
    ctx.beginPath(); ctx.arc(0, 0, 24, -1.57, -1.57 + Math.min(1, ct.stareTimer / 0.85) * 6.283); ctx.stroke();
  }
  ctx.rotate(p.angle || 0);
  ctx.scale(1.18, 1.18);
  if(typeof drawPart4EnemyModel === "function") drawPart4EnemyModel(ctx, { faction: "p4_cheap_trick", latched: false }, now * 6, 0);
  ctx.restore();
};



window.drawHeavensDoorStand = function(ctx, x, y, ang, scale){
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang || 0); ctx.scale(scale || 1.06, scale || 1.06);
  const ag = ctx.createRadialGradient(0, 0, 4, 0, 0, 26);
  ag.addColorStop(0, "rgba(255,255,255,0.68)"); ag.addColorStop(0.6, "rgba(250,204,21,0.24)"); ag.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 6.283); ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.32)"; ctx.beginPath(); ctx.ellipse(-2, 3.5, 11, 14, 0, 0, 6.283); ctx.fill();
  new Array(-1, 1).forEach(sd => {
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-2, sd * 11.5 - 2.3, 11, 4.6, 2.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(10.5, sd * 11.5, 2.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, sd * 12.2, 5.2, 0, 6.283); ctx.fill(); ctx.stroke();
  });
  ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(-1, 0, 8.0, 12.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#eab308"; ctx.beginPath(); ctx.arc(6.4, 0, 2.2, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.arc(4.6, 0, 6.0, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.45;
  ctx.beginPath(); ctx.arc(1.8, 0, 10.6, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(1.8, 0, 6.8, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.35;
  ctx.beginPath(); ctx.arc(1.8, 0, 5.4, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.restore();
};
window.drawRohanBossModel = function(ctx, en, isPortrait){
  if(en && en._hdDeployed > 0) en._hdDeployed = Math.max(0, en._hdDeployed - 0.016); const t = performance.now() * 0.006, isP2 = en?.phase === 2;
  const isMoving = !isPortrait && en && Math.hypot(en.vx || 0, en.vy || 0) > 12;
  const stride = isMoving ? (en.animPhase || t * 5.2) : 0;
  const isStriking = !isPortrait && en && ((en.windup || 0) > 0 || (en.standExtend || 0) > 0.25);
  const strikeReach = isStriking ? 10.5 : 0;
  ctx.save();
  const auraR = (en?.r || 26) + (isP2 ? 22 : 14) + Math.sin(t * 3) * 3;
  const ag = ctx.createRadialGradient(0, 0, 5, 0, 0, auraR);
  ag.addColorStop(0, isP2 ? "rgba(254,249,195,0.52)" : "rgba(74,222,128,0.32)");
  ag.addColorStop(0.6, "rgba(168,85,247,0.14)"); ag.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, 0, auraR, 0, 6.283); ctx.fill();
  // Match Jotaro's full boss scale (1.24x) with crisp 1.45px outlines
  ctx.scale(1.24, 1.24);
  ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.beginPath(); ctx.ellipse(-2, 4, 15, 19.5, 0, 0, 6.283); ctx.fill();
  // 1. Torso Vest First (so structured shoulders & arms layer cleanly over the edges)
  ctx.fillStyle = "#84cc16"; ctx.strokeStyle = "#1a2e05"; ctx.lineWidth = 1.45;
  ctx.beginPath(); ctx.roundRect(-9.2, -15.4, 18.4, 30.8, 7.0); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#9333ea"; ctx.beginPath(); ctx.roundRect(-1.5, -7.4, 9.2, 14.8, 3.2); ctx.fill();
  ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 0.9;
  ctx.fillRect(2.4, -11.4, 4.5, 2.1); ctx.strokeRect(2.4, -11.4, 4.5, 2.1);
  ctx.fillRect(2.4, 9.3, 4.5, 2.1); ctx.strokeRect(2.4, 9.3, 4.5, 2.1);
  ctx.beginPath(); ctx.arc(5.8, -2.6, 1.15, 0, 6.283); ctx.arc(5.8, 2.6, 1.15, 0, 6.283); ctx.fill();
  // 2. Forearms & Broad Structured Shoulders Drawn ON TOP of Arm Joints
  new Array(-1, 1).forEach(sd => {
    const swing = isStriking ? (sd === 1 ? strikeReach : 2.5) : Math.sin(stride) * 4.0 * sd;
    const armX = -2.5 + swing;
    ctx.fillStyle = "#c084fc"; ctx.strokeStyle = "#3b0764"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(armX, sd * 14.2 - 2.6, 11.2, 5.2, 2.6); ctx.fill(); ctx.stroke();
    // Broad sculpted shoulder cap overlapping torso & upper arm
    ctx.fillStyle = "#a855f7"; ctx.strokeStyle = "#3b0764"; ctx.lineWidth = 1.45;
    ctx.beginPath(); ctx.ellipse(-0.5, sd * 14.8, 6.2, 5.4, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#84cc16"; ctx.beginPath(); ctx.arc(-0.5, sd * 12.2, 3.2, 0, 6.283); ctx.fill();
    const hx = armX + 11.2, hy = sd * 14.2;
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(hx + 1.6, hy, 2.7, 0, 6.283); ctx.fill(); ctx.stroke();
    if(sd === 1){
      ctx.save(); ctx.translate(hx + 1.8, hy); ctx.rotate(isStriking ? 0 : 0.55);
      ctx.fillStyle = "#0f172a"; ctx.fillRect(0, -1.0, 6.8, 2.0);
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(6.8, -2.0); ctx.lineTo(13.0, 0); ctx.lineTo(6.8, 2.0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else {
      ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.1;
      ctx.fillRect(hx + 0.8, hy - 4.0, 5.5, 8.0); ctx.strokeRect(hx + 0.8, hy - 4.0, 5.5, 8.0);
    }
  });
  // 3. Head, Gold Pen-Nib Earrings, 4 Swept-Back Hair Spikes & Lime Zig-Zag Headband
  ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(2.8, 0, 7.6, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#422006"; ctx.lineWidth = 0.85;
  ctx.beginPath(); ctx.moveTo(2.2, -8.0); ctx.lineTo(0.2, -10.8); ctx.lineTo(3.8, -9.0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2.2, 8.0); ctx.lineTo(0.2, 10.8); ctx.lineTo(3.8, 9.0); ctx.closePath(); ctx.fill(); ctx.stroke();
  const hairG = ctx.createLinearGradient(-15, -8, 5, 8);
  hairG.addColorStop(0, "#022c22"); hairG.addColorStop(0.55, "#065f46"); hairG.addColorStop(1, "#10b981");
  ctx.fillStyle = hairG; ctx.strokeStyle = "#022c22"; ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(3.6, -7.4);
  ctx.quadraticCurveTo(-3.5, -9.4, -13.2, -8.6);
  ctx.lineTo(-9.4, -4.5);
  ctx.lineTo(-16.0, -2.6);
  ctx.lineTo(-10.4, 0);
  ctx.lineTo(-15.6, 3.0);
  ctx.lineTo(-9.2, 4.7);
  ctx.lineTo(-12.8, 8.6);
  ctx.quadraticCurveTo(-3.5, 9.2, 3.6, 7.4);
  ctx.quadraticCurveTo(4.8, 0, 3.6, -7.4);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#34d399"; ctx.lineWidth = 1.0;
  ctx.beginPath(); ctx.moveTo(-2, -4.2); ctx.lineTo(-10, -5.4); ctx.moveTo(-3, 0); ctx.lineTo(-12, -0.4); ctx.moveTo(-2, 4.2); ctx.lineTo(-10, 5.4); ctx.stroke();
  ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.lineJoin = "miter";
  ctx.beginPath(); ctx.moveTo(3.6, -6.8); ctx.lineTo(6.3, -3.9); ctx.lineTo(4.3, -1.3); ctx.lineTo(6.7, 0); ctx.lineTo(4.3, 1.3); ctx.lineTo(6.3, 3.9); ctx.lineTo(3.6, 6.8); ctx.stroke();
  ctx.strokeStyle = "#14532d"; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.moveTo(3.6, -6.8); ctx.lineTo(6.3, -3.9); ctx.lineTo(4.3, -1.3); ctx.lineTo(6.7, 0); ctx.lineTo(4.3, 1.3); ctx.lineTo(6.3, 3.9); ctx.lineTo(3.6, 6.8); ctx.stroke();
  ctx.restore();
  if(!isPortrait && (!en || (en._hdDeployed || 0) <= 0)){
    window.drawHeavensDoorStand(ctx, -22, -34 + Math.sin(t * 2.5) * 2.5, 0.08, 1.06);
  }
};
window.getRohanMoves = function(en){
  return new Array(
    { id: "rohan_book_rush", label: "HEAVEN'S DOOR — BOOK-OPEN GRAB RUSH!", windup: 0.48 },
    { id: "rohan_panel_cage", label: "MANGA PANEL — INK CAGE TRAP!", windup: 0.45 },
    { id: "rohan_i_refuse", label: "DAGA KOTOWARU! — I REFUSE COUNTER!", windup: 0.0 },
    { id: "rohan_pen_barrage", label: "HEAVEN'S DOOR — G-PEN MELEE BARRAGE!", windup: 0.50 }
  );
};
window.execRohanMove = function(en, m, ang, dist){
  const p = typeof state !== "undefined" ? state.player : null;
  const tx = p ? p.x : en.x + Math.cos(ang) * 200, ty = p ? p.y : en.y + Math.sin(ang) * 200;
  const isP2 = en.phase === 2, dmgBase = en.dmg || 52;
  en.standExtend = 1.0;
  if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
  state.effects.push({ type: "ring", x: en.x, y: en.y, r: 12, maxR: 84, color: "#10b981", life: 0.34, maxLife: 0.34 });
  if(m.id === "rohan_book_rush"){ en._hdDeployed = 0.65;
    // Stand Grab Lunge: Heaven's Door shoots forward up to 220px, opens your face into pages & seals Stand skills!
    const lx = Math.max(70, Math.min((canvas.width || 1366) - 70, en.x + Math.cos(ang) * Math.min(220, dist + 35)));
    const ly = Math.max(105, Math.min((canvas.height || 768) - 105, en.y + Math.sin(ang) * Math.min(220, dist + 35)));
    state.effects.push({ type: "rohan_book_grab", boss: en, x1: en.x, y1: en.y, x2: lx, y2: ly, ang, dmg: Math.round(dmgBase * 1.15), life: 0.72, maxLife: 0.72, grabbed: false });
  } else if(m.id === "rohan_panel_cage"){
    const count = isP2 ? 6 : 4;
    for(let i = 0; i < count; i++){
      const pa = ang + (i - (count - 1) * 0.5) * 0.68;
      const distOff = i === 0 ? 0 : 98 + (i % 2) * 26;
      const px = Math.max(90, Math.min((canvas.width || 1366) - 90, tx + Math.cos(pa) * distOff));
      const py = Math.max(120, Math.min((canvas.height || 768) - 120, ty + Math.sin(pa) * distOff));
      state.effects.push({ type: "rohan_comic_panel", panelNum: i + 1, x: px, y: py, w: 112, h: 90, rot: (i - 1.5) * 0.14, dmg: Math.round(dmgBase * 1.05), life: 1.55 + i * 0.20, maxLife: 1.55 + i * 0.20, snapped: false, hitDone: false });
    }
  } else if(m.id === "rohan_i_refuse"){
    en._rohanCounterHp = en.hp;
    state.effects.push({ type: "rohan_refuse_stance", boss: en, ang, dmg: Math.round(dmgBase * 1.15), isP2, life: 1.05, maxLife: 1.05, triggered: false });
  } else if(m.id === "rohan_pen_barrage"){ en._hdDeployed = isP2 ? 1.28 : 1.04;
    const reach = Math.min(185, Math.max(85, dist));
    const sx = Math.max(70, Math.min((canvas.width || 1366) - 70, en.x + Math.cos(ang) * reach));
    const sy = Math.max(105, Math.min((canvas.height || 768) - 105, en.y + Math.sin(ang) * reach));
    state.effects.push({ type: "rohan_pen_barrage", boss: en, x: sx, y: sy, ang, isP2, hitTimer: 0, hitCount: 0, maxHits: isP2 ? 14 : 10, dmg: Math.round(dmgBase * 0.19), life: isP2 ? 1.65 : 1.35, maxLife: isP2 ? 1.65 : 1.35, finisherDone: false });
  }
};
window.tickAndDrawRohanVFX = function(ctx, ef){
  if(!ef || !ef.type || !ef.type.startsWith("rohan_")) return false;
  const p = typeof state !== "undefined" ? state.player : null;
  const prog = 1 - Math.max(0, ef.life / (ef.maxLife || 1));
  ctx.save();
  if(ef.type === "rohan_book_grab"){
    if(ef.boss) ef.boss._hdDeployed = Math.max(ef.boss._hdDeployed || 0, 0.10);
    const gx = ef.x1 + (ef.x2 - ef.x1) * Math.min(1, prog * 1.75), gy = ef.y1 + (ef.y2 - ef.y1) * Math.min(1, prog * 1.75);
    const perp = ef.ang + 1.5708;
    // Layered golden calligraphy runway + floating kanji markers along lunge path
    ctx.strokeStyle = "rgba(16,185,129,0.28)"; ctx.lineWidth = 18; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(ef.x1, ef.y1); ctx.lineTo(ef.x2, ef.y2); ctx.stroke();
    ctx.strokeStyle = "rgba(250,204,21,0.72)"; ctx.lineWidth = 2.6; ctx.setLineDash(new Array(8, 5));
    ctx.beginPath(); ctx.moveTo(ef.x1, ef.y1); ctx.lineTo(ef.x2, ef.y2); ctx.stroke(); ctx.setLineDash(new Array());
    ctx.fillStyle = "#facc15"; ctx.font = "bold 12px serif";
    new Array("扉", "書", "禁").forEach((ch, ki) => {
      const f = (ki + 1) / 4;
      ctx.fillText(ch, ef.x1 + (ef.x2 - ef.x1) * f + Math.cos(perp) * 14 - 6, ef.y1 + (ef.y2 - ef.y1) * f + Math.sin(perp) * 14 + 4);
    });
    // Target lock ring at lunge endpoint
    ctx.strokeStyle = "rgba(250,204,21,0.65)"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(ef.x2, ef.y2, 26 - prog * 8, 0, 6.283); ctx.stroke();
    if(typeof drawHeavensDoorStand === "function") drawHeavensDoorStand(ctx, gx, gy, ef.ang, 1.22);
    if(ef.life <= 0.24 && !ef.grabbed){
      ef.grabbed = true;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      if(p && Math.hypot(p.x - gx, p.y - gy) <= 78 + (p.r || 16)){
        if(typeof hurtPlayer === "function") hurtPlayer(Math.round(ef.dmg * 0.45));
        p.stun = Math.max(p.stun || 0, 2.55); p.stunTimer = Math.max(p.stunTimer || 0, 2.55); p.skillCd = Math.max(p.skillCd || 0, 3.8);
        p.vx = 0; p.vy = 0; p.kbVx = 0; p.kbVy = 0;
        state.shake = Math.max(state.shake || 0, 22);
        state.effects.push({ type: "ring", x: p.x, y: p.y, r: 10, maxR: 112, color: "#ffffff", life: 0.45, maxLife: 0.45 });
        state.effects.push({ type: "ring", x: p.x, y: p.y, r: 14, maxR: 84, color: "#facc15", life: 0.38, maxLife: 0.38 });
        state.effects.push({ type: "rohan_book_seal", boss: ef.boss, ang: ef.ang, ripTimer: 0, ripCount: 0, dmg: ef.dmg, life: 2.55, maxLife: 2.55 });
        if(typeof addFloater === "function") addFloater(p.x, p.y - 48, "HEAVEN'S DOOR — RIPPING OPEN YOUR PAGES!!", "#facc15");
      }
    }
  } else if(ef.type === "rohan_flying_page"){
    ef.x += (ef.vx || 0) * 0.016; ef.y += (ef.vy || 0) * 0.016; ef.vx *= 0.95; ef.vy *= 0.95; ef.rot += (ef.vrot || 5) * 0.016;
    ctx.globalAlpha = Math.min(1, ef.life * 1.8); ctx.translate(ef.x, ef.y); ctx.rotate(ef.rot);
    ctx.fillStyle = "rgba(250,204,21,0.32)"; ctx.fillRect(-11, -14, 22, 28);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5;
    ctx.fillRect(-9, -12, 18, 24); ctx.strokeRect(-9, -12, 18, 24);
    ctx.fillStyle = "#10b981"; ctx.fillRect(-6, -8, 12, 4);
    ctx.fillStyle = "#0f172a"; ctx.font = "bold 9px serif"; ctx.fillText(ef.kanji || "書", -4, 6);
  } else if(ef.type === "rohan_book_seal" && p){
    if(ef.boss) ef.boss._hdDeployed = Math.max(ef.boss._hdDeployed || 0, 0.12);
    p.vx = 0; p.vy = 0; p.kbVx = 0; p.kbVy = 0;
    p.stun = Math.max(p.stun || 0, 0.25); p.stunTimer = Math.max(p.stunTimer || 0, 0.25);
    const swing = Math.sin(prog * 26);
    const hdX = p.x - Math.cos(ef.ang || 0) * 34 + Math.cos((ef.ang || 0) + 1.57) * (swing * 18);
    const hdY = p.y - Math.sin(ef.ang || 0) * 34 + Math.sin((ef.ang || 0) + 1.57) * (swing * 18);
    if(ef.boss && ef.boss.hp > 0){
      ctx.strokeStyle = "rgba(250,204,21,0.55)"; ctx.lineWidth = 2.4; ctx.setLineDash(new Array(6, 5));
      ctx.beginPath(); ctx.moveTo(ef.boss.x, ef.boss.y); ctx.lineTo(hdX, hdY); ctx.stroke(); ctx.setLineDash(new Array());
    }
    if(typeof drawHeavensDoorStand === "function") drawHeavensDoorStand(ctx, hdX, hdY, (ef.ang || 0) + swing * 0.45, 1.24);
    // Layered golden seal circle + fanned open-book pages with inked lines & spine over player
    ctx.strokeStyle = "rgba(250,204,21,0.75)"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(p.x, p.y, 26, prog * 6, prog * 6 + 6.283); ctx.stroke();
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle || 0);
    ctx.fillStyle = "#fef9c3"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.0;
    ctx.fillRect(0, -19, 16, 17); ctx.strokeRect(0, -19, 16, 17); ctx.fillRect(0, 2, 16, 17); ctx.strokeRect(0, 2, 16, 17);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(2, -17, 13, 14); ctx.fillRect(2, 3, 13, 14);
    ctx.fillStyle = "#0f172a"; ctx.font = "bold 10px serif"; ctx.fillText("書", 5, -6); ctx.fillText("禁", 5, 14);
    ctx.restore();
    ef.ripTimer -= 0.016;
    if(ef.ripTimer <= 0 && ef.ripCount < 4){
      ef.ripTimer = 0.56; ef.ripCount++;
      const isLast = ef.ripCount >= 4;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX(isLast ? "m1_heavy" : "m1_light");
      state.shake = Math.max(state.shake || 0, isLast ? 24 : 14);
      const cutA = (ef.ang || 0) + (ef.ripCount % 2 === 0 ? 0.65 : -0.65);
      state.effects.push({ type: "rohan_slash_scar", x: p.x, y: p.y, ang: cutA, len: isLast ? 76 : 56, isFinal: isLast, life: 0.36, maxLife: 0.36 });
      state.effects.push({ type: "ring", x: p.x, y: p.y, r: 10, maxR: isLast ? 115 : 74, color: isLast ? "#ffffff" : "#facc15", life: 0.30, maxLife: 0.30 });
      if(typeof hurtPlayer === "function") hurtPlayer(Math.round((ef.dmg || 55) * (isLast ? 0.55 : 0.25)));
      const kanjis = new Array("書", "読", "禁", "扉", "記憶");
      for(let pg = 0; pg < 7; pg++){
        const pa = (pg / 7) * 6.283 + Math.random() * 0.6;
        const spd = 170 + Math.random() * 210;
        state.effects.push({ type: "rohan_flying_page", x: p.x, y: p.y, vx: Math.cos(pa) * spd, vy: Math.sin(pa) * spd, rot: Math.random() * 6.28, vrot: (Math.random() - 0.5) * 16, kanji: kanjis[(pg + ef.ripCount) % kanjis.length], life: 1.05 + Math.random() * 0.35, maxLife: 1.40 });
      }
      if(isLast){
        ef.life = 0.04;
        const w4 = (typeof canvas !== "undefined" ? canvas.width : 1366), h4 = (typeof canvas !== "undefined" ? canvas.height : 768);
        const flingA = (p.y <= Math.round(h4 * 0.46) && p.x > w4 * 0.42) ? Math.atan2(Math.round(h4 * 0.26) - p.y, (w4 - 26) - p.x) : (ef.ang || 0);
        p.kbVx = Math.cos(flingA) * 960; p.kbVy = Math.sin(flingA) * 960;
      }
    }
  } else if(ef.type === "rohan_comic_panel"){
    ctx.translate(ef.x, ef.y); ctx.rotate(ef.rot || 0);
    ctx.fillStyle = "rgba(15,23,42,0.32)"; ctx.fillRect(-ef.w * 0.5 + 5, -ef.h * 0.5 + 5, ef.w, ef.h);
    ctx.fillStyle = ef.snapped ? "rgba(15,23,42,0.92)" : "rgba(255,255,255,0.42)";
    ctx.strokeStyle = ef.snapped ? "#facc15" : "#0f172a"; ctx.lineWidth = ef.snapped ? 4.4 : 3.0;
    ctx.fillRect(-ef.w * 0.5, -ef.h * 0.5, ef.w, ef.h); ctx.strokeRect(-ef.w * 0.5, -ef.h * 0.5, ef.w, ef.h);
    ctx.strokeStyle = ef.snapped ? "#10b981" : "rgba(15,23,42,0.65)"; ctx.lineWidth = 1.3;
    ctx.strokeRect(-ef.w * 0.5 + 5, -ef.h * 0.5 + 5, ef.w - 10, ef.h - 10);
    ctx.fillStyle = ef.snapped ? "rgba(250,204,21,0.35)" : "rgba(15,23,42,0.28)";
    for(let dx = -38; dx <= 38; dx += 12){ ctx.beginPath(); ctx.arc(dx, -ef.h * 0.34, 1.5, 0, 6.283); ctx.arc(dx + 4, ef.h * 0.34, 1.5, 0, 6.283); ctx.fill(); }
    ctx.strokeStyle = ef.snapped ? "rgba(250,204,21,0.45)" : "rgba(15,23,42,0.38)"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-ef.w * 0.44, -ef.h * 0.22); ctx.lineTo(ef.w * 0.44, -ef.h * 0.34); ctx.moveTo(-ef.w * 0.44, ef.h * 0.24); ctx.lineTo(ef.w * 0.44, ef.h * 0.14); ctx.stroke();
    ctx.fillStyle = "#0f172a"; ctx.fillRect(-ef.w * 0.46, -ef.h * 0.46, 26, 15);
    ctx.fillStyle = "#facc15"; ctx.font = "bold 11px sans-serif"; ctx.fillText("#" + (ef.panelNum || 1), -ef.w * 0.43, -ef.h * 0.33);
    if(!ef.snapped){
      const fillRatio = Math.min(1, Math.max(0, 1 - ((ef.life - 0.42) / Math.max(0.1, ef.maxLife - 0.42))));
      ctx.fillStyle = "rgba(15,23,42,0.22)"; ctx.fillRect(-ef.w * 0.5 + 4, ef.h * 0.5 - 9, ef.w - 8, 5);
      ctx.fillStyle = "#facc15"; ctx.fillRect(-ef.w * 0.5 + 4, ef.h * 0.5 - 9, (ef.w - 8) * fillRatio, 5);
    }
    if(ef.life <= 0.42 && !ef.snapped){
      ef.snapped = true;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      state.shake = Math.max(state.shake || 0, 18);
      state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: 10, maxR: 92, color: "#facc15", life: 0.36, maxLife: 0.36 });
      state.effects.push({ type: "ring", x: ef.x, y: ef.y, r: 16, maxR: 68, color: "#0f172a", life: 0.30, maxLife: 0.30 });
    }
    if(ef.snapped){
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 8.0; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-ef.w * 0.45, -ef.h * 0.45); ctx.lineTo(ef.w * 0.45, ef.h * 0.45); ctx.moveTo(ef.w * 0.45, -ef.h * 0.45); ctx.lineTo(-ef.w * 0.45, ef.h * 0.45); ctx.stroke();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.fillStyle = "#0f172a";
      new Array(new Array(-50, -38, 6), new Array(52, -36, 5), new Array(-48, 40, 5.5), new Array(50, 38, 6.5), new Array(0, -46, 4.5)).forEach(d => { ctx.beginPath(); ctx.arc(d[0], d[1], d[2], 0, 6.283); ctx.fill(); });
      ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.0; ctx.font = "bold 16px sans-serif";
      ctx.strokeText("ズバッ!", -28, 6); ctx.fillStyle = "#facc15"; ctx.fillText("ズバッ!", -28, 6);
      if(!ef.hitDone && p && Math.abs(p.x - ef.x) <= ef.w * 0.58 && Math.abs(p.y - ef.y) <= ef.h * 0.58){
        ef.hitDone = true;
        if(typeof hurtPlayer === "function") hurtPlayer(ef.dmg);
        const kbA = Math.abs(p.x - ef.x) < 4 && Math.abs(p.y - ef.y) < 4 ? (p.angle || 0) + Math.PI : Math.atan2(p.y - ef.y, p.x - ef.x);
        p.kbVx = Math.cos(kbA) * 860; p.kbVy = Math.sin(kbA) * 860;
      }
    }
  } else if(ef.type === "rohan_refuse_stance" && ef.boss && ef.boss.hp > 0){
    const bx = ef.boss.x, by = ef.boss.y;
    if(p && !ef.triggered){
      const chaseA = Math.atan2(p.y - by, p.x - bx);
      ef.boss.angle = chaseA; ef.boss.x += Math.cos(chaseA) * 4.4; ef.boss.y += Math.sin(chaseA) * 4.4;
      if(typeof applyStageBoundaries === "function") applyStageBoundaries(ef.boss, false);
    }
    ctx.strokeStyle = "rgba(16,185,129,0.72)"; ctx.lineWidth = 2.6; ctx.setLineDash(new Array(9, 5));
    ctx.beginPath(); ctx.arc(ef.boss.x, ef.boss.y, 35, prog * 8, prog * 8 + 6.283); ctx.stroke();
    ctx.strokeStyle = "rgba(250,204,21,0.65)"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(ef.boss.x, ef.boss.y, 27, -prog * 10, -prog * 10 + 6.283); ctx.stroke(); ctx.setLineDash(new Array());
    if(!ef.triggered && ef.boss._rohanCounterHp && ef.boss.hp < ef.boss._rohanCounterHp){
      ef.triggered = true; ef.life = 2.30; ef.maxLife = 2.30; ef.riposteStep = 0; ef.boss.hp = ef.boss._rohanCounterHp;
      ef.boss._hdDeployed = 2.35;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
      state.shake = Math.max(state.shake || 0, 28);
      state.effects.push({ type: "ring", x: ef.boss.x, y: ef.boss.y, r: 12, maxR: 240, color: "#ffffff", life: 0.55, maxLife: 0.55 });
      state.effects.push({ type: "ring", x: ef.boss.x, y: ef.boss.y, r: 16, maxR: 190, color: "#facc15", life: 0.48, maxLife: 0.48 });
      if(typeof addFloater === "function") addFloater(ef.boss.x, ef.boss.y - 52, "だが断る! — I REFUSE!!", "#facc15");
      if(p){
        p.stun = Math.max(p.stun || 0, 2.25); p.stunTimer = Math.max(p.stunTimer || 0, 2.25);
        p.ultLock = Math.max(p.ultLock || 0, 2.25); p.skillCd = Math.max(p.skillCd || 0, 3.0);
        p.vx = 0; p.vy = 0; p.kbVx = 0; p.kbVy = 0;
        if(typeof hurtPlayer === "function") hurtPlayer(Math.round(ef.dmg * 0.35));
        const behindA = (p.angle || 0) + Math.PI + 0.45;
        ef.boss.x = Math.max(70, Math.min((canvas.width || 1366) - 70, p.x + Math.cos(behindA) * 62));
        ef.boss.y = Math.max(105, Math.min((canvas.height || 768) - 105, p.y + Math.sin(behindA) * 62));
        if(typeof applyStageBoundaries === "function") applyStageBoundaries(ef.boss, false);
        ef.boss.angle = Math.atan2(p.y - ef.boss.y, p.x - ef.boss.x);
      }
    }
    if(ef.triggered){
      const tProg = 1 - Math.max(0, ef.life / 2.30);
      ef.boss._hdDeployed = Math.max(ef.boss._hdDeployed || 0, 0.12);
      // Dramatic dark manga contrast backdrop + radial climax speedlines
      const w4 = (typeof canvas !== "undefined" ? canvas.width : 1366), h4 = (typeof canvas !== "undefined" ? canvas.height : 768);
      ctx.fillStyle = "rgba(9,13,22,0.22)"; ctx.fillRect(0, 0, w4, h4);
      // Clean emerald & gold Stand aura + orbiting golden seal ring around Rohan (zero 360 spoke lines!)
      const auraG = ctx.createRadialGradient(ef.boss.x, ef.boss.y, 10, ef.boss.x, ef.boss.y, 76);
      auraG.addColorStop(0, "rgba(250,204,21,0.42)"); auraG.addColorStop(0.6, "rgba(16,185,129,0.22)"); auraG.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = auraG; ctx.beginPath(); ctx.arc(ef.boss.x, ef.boss.y, 76, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "rgba(250,204,21,0.78)"; ctx.lineWidth = 2.4; ctx.setLineDash(new Array(10, 6));
      ctx.beginPath(); ctx.arc(ef.boss.x, ef.boss.y, 44, tProg * 6, tProg * 6 + 6.283); ctx.stroke(); ctx.setLineDash(new Array());
      if(p){
        if(ef.life > 0.25){
          p.vx = 0; p.vy = 0; p.kbVx = 0; p.kbVy = 0;
          p.stun = Math.max(p.stun || 0, 0.25); p.stunTimer = Math.max(p.stunTimer || 0, 0.25);
        }
        const rAng = Math.atan2(p.y - ef.boss.y, p.x - ef.boss.x);
        ef.boss.angle = rAng;
        const swing = Math.sin(tProg * 28);
        const hdX = p.x - Math.cos(rAng) * 32 + Math.cos(rAng + 1.57) * (swing * 18);
        const hdY = p.y - Math.sin(rAng) * 32 + Math.sin(rAng + 1.57) * (swing * 18);
        if(typeof drawHeavensDoorStand === "function") drawHeavensDoorStand(ctx, hdX, hdY, rAng + swing * 0.4, 1.26);
        // Open book pages fanned across the stunned player
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle || 0);
        ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.0;
        ctx.fillRect(2, -18, 14, 16); ctx.strokeRect(2, -18, 14, 16); ctx.fillRect(2, 2, 14, 16); ctx.strokeRect(2, 2, 14, 16);
        ctx.fillStyle = "#0f172a"; ctx.font = "bold 10px serif"; ctx.fillText("断", 5, -6); ctx.fillText("禁", 5, 14);
        ctx.restore();
        const spawnRefusePages = () => {
          for(let pg = 0; pg < 6; pg++){
            const pa = (pg / 6) * 6.283 + Math.random() * 0.5;
            state.effects.push({ type: "rohan_flying_page", x: p.x, y: p.y, vx: Math.cos(pa) * 230, vy: Math.sin(pa) * 230, rot: Math.random() * 6.28, vrot: 13, kanji: "断", life: 1.0, maxLife: 1.0 });
          }
        };
        // 4-Beat Riposte Sequence across 2.30 seconds!
        if(ef.life <= 1.75 && ef.riposteStep === 0){
          ef.riposteStep = 1;
          if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("barrage", "kira");
          state.shake = Math.max(state.shake || 0, 14);
          state.effects.push({ type: "rohan_slash_scar", x: p.x, y: p.y, ang: rAng + 0.68, len: 68, isFinal: false, life: 0.42, maxLife: 0.42 });
          if(typeof hurtPlayer === "function") hurtPlayer(Math.round(ef.dmg * 0.25));
          spawnRefusePages();
        } else if(ef.life <= 1.25 && ef.riposteStep === 1){
          ef.riposteStep = 2;
          if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("barrage", "kira");
          state.shake = Math.max(state.shake || 0, 16);
          state.effects.push({ type: "rohan_slash_scar", x: p.x, y: p.y, ang: rAng - 0.68, len: 72, isFinal: false, life: 0.42, maxLife: 0.42 });
          if(typeof hurtPlayer === "function") hurtPlayer(Math.round(ef.dmg * 0.25));
          spawnRefusePages();
        } else if(ef.life <= 0.75 && ef.riposteStep === 2){
          ef.riposteStep = 3;
          if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("barrage", "kira");
          state.shake = Math.max(state.shake || 0, 18);
          state.effects.push({ type: "rohan_slash_scar", x: p.x, y: p.y, ang: rAng, len: 76, isFinal: false, life: 0.42, maxLife: 0.42 });
          if(typeof hurtPlayer === "function") hurtPlayer(Math.round(ef.dmg * 0.25));
          spawnRefusePages();
        } else if(ef.life <= 0.24 && ef.riposteStep === 3){
          ef.riposteStep = 4;
          if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
          state.shake = Math.max(state.shake || 0, 26);
          state.effects.push({ type: "rohan_slash_scar", x: p.x, y: p.y, ang: rAng + 0.75, len: 86, isFinal: true, life: 0.46, maxLife: 0.46 });
          state.effects.push({ type: "rohan_slash_scar", x: p.x, y: p.y, ang: rAng - 0.75, len: 86, isFinal: true, life: 0.46, maxLife: 0.46 });
          state.effects.push({ type: "ring", x: p.x, y: p.y, r: 12, maxR: 135, color: "#facc15", life: 0.42, maxLife: 0.42 });
          if(typeof hurtPlayer === "function") hurtPlayer(Math.round(ef.dmg * 0.50));
          spawnRefusePages();
          const kbA = (p.y <= Math.round(h4 * 0.46) && p.x > w4 * 0.42) ? Math.atan2(Math.round(h4 * 0.26) - p.y, (w4 - 26) - p.x) : rAng;
          p.kbVx = Math.cos(kbA) * 980; p.kbVy = Math.sin(kbA) * 980;
        }
      }
    }
  } else if(ef.type === "rohan_pen_barrage" && ef.boss && ef.boss.hp > 0){
    const nowMs = performance.now();
    const dt = ef._lastMs ? Math.min(0.05, (nowMs - ef._lastMs) * 0.001) : 0.016;
    ef._lastMs = nowMs;
    ef.boss._hdDeployed = Math.max(ef.boss._hdDeployed || 0, 0.08);
    if(p){
      ef.x += (p.x - ef.x) * 0.11; ef.y += (p.y - ef.y) * 0.11;
      ef.ang = Math.atan2(ef.y - ef.boss.y, ef.x - ef.boss.x);
    }
    const perpA = ef.ang + 1.5708;
    const cycles = ef.isP2 ? 3.5 : 2.5;
    const phase = prog * cycles * Math.PI * 2;
    const swerve = Math.sin(phase);
    const deployEnv = Math.min(1, prog / 0.10) * Math.min(1, (1 - prog) / 0.10);
    const latOffset = -Math.cos(phase) * 48, depthOffset = swerve * 18;
    const rawX = ef.x + Math.cos(perpA) * latOffset + Math.cos(ef.ang) * depthOffset;
    const rawY = ef.y + Math.sin(perpA) * latOffset + Math.sin(ef.ang) * depthOffset;
    const standX = ef.boss.x + (rawX - ef.boss.x) * deployEnv;
    const standY = ef.boss.y + (rawY - ef.boss.y) * deployEnv;
    const sweepDir = swerve >= 0 ? 1 : -1;
    const standAng = ef.ang + sweepDir * 0.58;
    ctx.strokeStyle = "rgba(250,204,21,0.34)"; ctx.lineWidth = 1.8; ctx.setLineDash(new Array(7, 5));
    ctx.beginPath(); ctx.arc(ef.x, ef.y, 58, -prog * 6, -prog * 6 + 6.283); ctx.stroke(); ctx.setLineDash(new Array());
    ctx.strokeStyle = "rgba(250,204,21,0.52)"; ctx.lineWidth = 2.4; ctx.setLineDash(new Array(6, 5));
    ctx.beginPath(); ctx.moveTo(ef.boss.x, ef.boss.y); ctx.quadraticCurveTo((ef.boss.x + standX) * 0.5 + Math.cos(perpA) * swerve * 36, (ef.boss.y + standY) * 0.5 + Math.sin(perpA) * swerve * 36, standX, standY); ctx.stroke(); ctx.setLineDash(new Array());
    if(typeof drawHeavensDoorStand === "function"){
      for(let gh = 3; gh >= 1; gh--){
        const gPh = phase - gh * 0.34;
        const gx = ef.boss.x + ((ef.x + Math.cos(perpA) * (-Math.cos(gPh) * 48) + Math.cos(ef.ang) * (Math.sin(gPh) * 18)) - ef.boss.x) * deployEnv;
        const gy = ef.boss.y + ((ef.y + Math.sin(perpA) * (-Math.cos(gPh) * 48) + Math.sin(ef.ang) * (Math.sin(gPh) * 18)) - ef.boss.y) * deployEnv;
        ctx.save(); ctx.globalAlpha = 0.28 - gh * 0.07;
        drawHeavensDoorStand(ctx, gx, gy, ef.ang + (Math.sin(gPh) >= 0 ? 0.58 : -0.58), 1.16);
        ctx.restore();
      }
      drawHeavensDoorStand(ctx, standX, standY, standAng, 1.24);
    }
    const swingIntensity = Math.abs(swerve);
    const diagA = ef.ang + sweepDir * 0.72, dPerp = diagA + 1.5708;
    if(deployEnv > 0.45 && swingIntensity > 0.20){
      const sx1 = ef.x - Math.cos(diagA) * 54 - Math.cos(dPerp) * (sweepDir * 14);
      const sy1 = ef.y - Math.sin(diagA) * 54 - Math.sin(dPerp) * (sweepDir * 14);
      const sx2 = ef.x + Math.cos(diagA) * 54 + Math.cos(dPerp) * (sweepDir * 14);
      const sy2 = ef.y + Math.sin(diagA) * 54 + Math.sin(dPerp) * (sweepDir * 14);
      const ctrlOutX = ef.x + Math.cos(dPerp) * (sweepDir * (38 * swingIntensity));
      const ctrlOutY = ef.y + Math.sin(dPerp) * (sweepDir * (38 * swingIntensity));
      const ctrlInX = ef.x + Math.cos(dPerp) * (sweepDir * (14 * swingIntensity));
      const ctrlInY = ef.y + Math.sin(dPerp) * (sweepDir * (14 * swingIntensity));
      ctx.save(); ctx.globalAlpha = Math.min(1, swingIntensity * 1.3);
      ctx.fillStyle = "rgba(15,23,42,0.82)";
      ctx.beginPath(); ctx.moveTo(sx1, sy1); ctx.quadraticCurveTo(ctrlOutX, ctrlOutY, sx2, sy2); ctx.quadraticCurveTo(ctrlInX, ctrlInY, sx1, sy1); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(sx1, sy1); ctx.quadraticCurveTo((ctrlOutX + ctrlInX) * 0.5, (ctrlOutY + ctrlInY) * 0.5, sx2, sy2); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.6 * swingIntensity; ctx.lineCap = "round"; ctx.stroke();
      ctx.restore();
    }
    const hitProg = Math.max(0, (prog - 0.18) / 0.82);
    const expectedHits = Math.floor(hitProg * ef.maxHits);
    if(expectedHits > ef.hitCount && ef.hitCount < ef.maxHits){
      ef.hitCount++;
      const isFinal = ef.hitCount >= ef.maxHits;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX(isFinal ? "m1_heavy" : "m1_light");
      state.shake = Math.max(state.shake || 0, isFinal ? 20 : 7);
      const hx = ef.x + (Math.random() - 0.5) * 26, hy = ef.y + (Math.random() - 0.5) * 26;
      const cutA = diagA + (Math.random() - 0.5) * 0.35;
      state.effects.push({ type: "rohan_slash_scar", x: hx, y: hy, ang: cutA, len: isFinal ? 72 : 50, isFinal, life: 0.30, maxLife: 0.30 });
      state.effects.push({ type: "ring", x: hx, y: hy, r: 6, maxR: isFinal ? 102 : 54, color: isFinal ? "#ffffff" : (ef.hitCount % 2 === 0 ? "#4ade80" : "#facc15"), life: 0.22, maxLife: 0.22 });
      if(p && Math.hypot(p.x - ef.x, p.y - ef.y) <= 74 + (p.r || 16)){
        if(typeof hurtPlayer === "function") hurtPlayer(isFinal ? Math.round(ef.dmg * 2.2) : ef.dmg);
        if(isFinal){ p.kbVx = Math.cos(ef.ang) * 860; p.kbVy = Math.sin(ef.ang) * 860; }
      }
    }
  } else if(ef.type === "rohan_slash_scar"){
    const sp = 1 - Math.max(0, ef.life / (ef.maxLife || 1));
    ctx.globalAlpha = Math.max(0, 1 - sp);
    ctx.translate(ef.x, ef.y); ctx.rotate(ef.ang);
    ctx.strokeStyle = ef.isFinal ? "#facc15" : "#4ade80"; ctx.lineWidth = ef.isFinal ? 8.0 : 5.2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-ef.len, 0); ctx.lineTo(ef.len, 0); ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = ef.isFinal ? 3.8 : 2.4;
    ctx.beginPath(); ctx.moveTo(-ef.len * 0.85, 0); ctx.lineTo(ef.len * 0.85, 0); ctx.stroke();
    for(let s = 0; s < 5; s++){
      const sa = (s - 2) * 0.42 + (s % 2 === 0 ? 0 : Math.PI);
      const sd = 14 + sp * 50;
      ctx.fillStyle = s % 3 === 0 ? "#0f172a" : (s % 2 === 0 ? "#facc15" : "#ffffff");
      ctx.beginPath(); ctx.arc(Math.cos(sa) * sd, Math.sin(sa) * sd, 2.8 * (1 - sp), 0, 6.283); ctx.fill();
    }
  }
  ctx.restore(); return true;
};

































// ============================================================================
// WAVE 20 FINAL BOSS: YOSHIKAGE KIRA (KILLER QUEEN + STRAY CAT + BITES THE DUST)
// ============================================================================
window.drawKiraBtdBossModel = function(ctx, en, isPortrait){ if(!isPortrait && en && en._ambCutsceneStarted) return;
  const t = performance.now() * 0.006, isP2 = en?.phase === 2; if(!isPortrait && en && isP2 && !en._btdUsed && en.hp > 0 && typeof execKiraBossMove === "function"){ execKiraBossMove(en, { id: "kira_bites_dust" }, en.angle || 0, 200); }
  const ext = en?.standExtend || 0, bar = en?.barraging ? 1 : 0;
  ctx.save();
  // Killer Queen pink & gold Stand aura
  const auraR = (en?.r || 26) + (isP2 ? 22 : 14) + Math.sin(t * 3) * 3;
  const ag = ctx.createRadialGradient(0, 0, 5, 0, 0, auraR);
  ag.addColorStop(0, isP2 ? "rgba(244,114,182,0.58)" : "rgba(192,132,252,0.40)");
  ag.addColorStop(0.6, "rgba(250,204,21,0.16)"); ag.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, 0, auraR, 0, 6.283); ctx.fill();
  // Reuse existing Kira suit model & overlay Kosaku Kawajiri slicked-back black-and-white Bites the Dust haircut!
  if(typeof drawKiraModel === "function"){
    drawKiraModel(ctx, ext, bar);
    // Slicked-back black hair with signature white streaks (Bites the Dust awakening haircut!)
    ctx.save();
    ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#020617"; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(1.2, 0, 7.6, 1.05, 5.23);
    ctx.lineTo(-10.5, -4.5); ctx.lineTo(-8.2, -1.8); ctx.lineTo(-12.2, 0); ctx.lineTo(-8.2, 1.8); ctx.lineTo(-10.5, 4.5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(2.5, -4.2); ctx.lineTo(-8.8, -3.6); ctx.moveTo(3.2, 0); ctx.lineTo(-10.5, 0); ctx.moveTo(2.5, 4.2); ctx.lineTo(-8.8, 3.6); ctx.stroke();
    ctx.restore();
  }
  // Manifest existing Killer Queen Stand beside Kira during windups, strikes, or Phase 2!
  // Anime Thumb-Measuring Sight Pose during Stray Cat Air Bomb windup!
  if(!isPortrait && en && en.windup > 0 && en.curMove && en.curMove.id === "kira_air_bomb"){
    const pT = typeof state !== "undefined" ? state.player : null;
    const dToP = pT ? Math.hypot(pT.x - en.x, pT.y - en.y) : 220;
    ctx.save();
    // Extended measuring thumb & golden geometric triangulation sightlines
    ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(14, -7, 10, 4.5, 2); ctx.fill(); ctx.stroke();
    ctx.fillRect(20, -13, 3.8, 8); ctx.strokeRect(20, -13, 3.8, 8);
    ctx.strokeStyle = "rgba(110,231,183,0.75)"; ctx.lineWidth = 1.8; ctx.setLineDash(new Array(6, 5));
    ctx.beginPath(); ctx.moveTo(22, -10); ctx.lineTo(dToP, 0); ctx.moveTo(22, 6); ctx.lineTo(dToP, 0); ctx.stroke(); ctx.setLineDash(new Array());
    ctx.strokeStyle = "rgba(250,204,21,0.85)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(22, -10, 18, -0.35, 0.35); ctx.stroke();
    // Glowing mint-green Stray Cat air-bubble forming in Killer Queen's chest compartment
    ctx.fillStyle = "rgba(110,231,183,0.55)"; ctx.beginPath(); ctx.arc(-6, -24, 11, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  if(en && en._kiraThumbMeasure > 0){
    en._kiraThumbMeasure = Math.max(0, en._kiraThumbMeasure - 0.016);
    ctx.save();
    // Right arm extended straight forward in Kira's iconic thumb-sight measuring pose!
    ctx.fillStyle = "#c084fc"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(6, -14, 18, 5.5, 2.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(25, -11.2, 3.0, 0, 6.283); ctx.fill(); ctx.stroke();
    // Upright measuring thumb + golden geometric triangulation protractor!
    ctx.fillRect(24, -18.5, 3.6, 8); ctx.strokeRect(24, -18.5, 3.6, 8);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(25, -14, 16, -0.45, 0.45); ctx.stroke();
    ctx.restore();
  }
  if(!isPortrait && typeof drawKillerQueenStand === "function"){
    if(bar){ drawKillerQueenStand(ctx, 34, 0, 0, true, 1.0, Math.sin(performance.now() * 0.055), 1.02); }
    else { drawKillerQueenStand(ctx, -18, -28 + Math.sin(t * 2.5) * 2.5, 0.08, false, ext, Math.sin(t * 4) * 0.5 + 0.5, 0.94); }
  }
  ctx.restore();
};


window.getKiraBossMoves = function(en){
  const list = new Array(
    { id: "kira_air_bomb", label: "STRAY CAT — MEASURED AIR BOMB!", windup: 0.45 },
    { id: "kira_first_bomb", label: "KILLER QUEEN — FIRST BOMB COIN VOLLEY!", windup: 0.48 },

    { id: "kira_dash_barrage", label: "KILLER QUEEN — DASH & SHIBOBOBO BARRAGE!", windup: 0.52 }
  );
  const hasSha = typeof state !== "undefined" && (state.effects || new Array()).some(e => e && e.type === "kira_sha_tank" && !e.detonated); if(!hasSha) list.push({ id: "kira_sheer_heart", label: "SHEER HEART ATTACK — LOOK OVER HERE!", windup: 0.58 }); if(en && en.phase === 2 && !en._btdUsed){
    list.unshift({ id: "kira_bites_dust", label: "THIRD BOMB — BITES THE DUST!!", windup: 0.95 });
  }
  return list;
};
window.execKiraBossMove = function(en, m, ang, dist){
  const p = typeof state !== "undefined" ? state.player : null;
  const tx = p ? p.x : en.x + Math.cos(ang) * 200, ty = p ? p.y : en.y + Math.sin(ang) * 200;
  const isP2 = en.phase === 2, dmgBase = en.dmg || 58;
  en.standExtend = 1.0;
  if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
  state.effects.push({ type: "ring", x: en.x, y: en.y, r: 12, maxR: 84, color: "#f472b6", life: 0.34, maxLife: 0.34 });
  if(m.id === "kira_air_bomb"){
    // Longer 1.45s thumb-measuring pause with slow triangulation sweep, followed by a fast Stray Cat Air Bomb!
    en._kiraThumbMeasure = 1.45;
    en.stun = Math.max(en.stun || 0, 1.45);
    state.effects.push({ type: "kira_thumb_measure", boss: en, dmg: Math.round(dmgBase * 1.15), life: 1.45, maxLife: 1.45, launched: false });
  } else if(m.id === "kira_first_bomb"){
    // Throw out 6 (or 8 in Phase 2) First Bomb 100-Yen Coins across the Morioh road!
    const count = isP2 ? 8 : 6;
    for(let i = 0; i < count; i++){
      const ca = ang + (i - (count - 1) * 0.5) * 0.52;
      const cd = 78 + (i % 3) * 58;
      const cx = Math.max(85, Math.min((canvas.width || 1366) - 85, tx + Math.cos(ca) * cd));
      const cy = Math.max(150, Math.min((canvas.height || 768) - 105, ty + Math.sin(ca) * cd));
      state.effects.push({ type: "kira_bomb_coin", x: cx, y: cy, dmg: Math.round(dmgBase * 0.88), rad: 96, life: 2.2 + i * 0.12, maxLife: 2.2 + i * 0.12, detonated: false });
    }
  } else if(m.id === "kira_sheer_heart" && !(state.effects || new Array()).some(e => e && e.type === "kira_sha_tank" && !e.detonated)){
    // Slower Sheer Heart Attack tank that hits TWICE before expiring!
    state.effects.push({ type: "kira_sha_tank", x: en.x + Math.cos(ang) * 32, y: en.y + Math.sin(ang) * 32, ang, speed: isP2 ? 175 : 145, dmg: Math.round(dmgBase * 0.95), rad: 122, hitsLeft: 2, rearmTimer: 0, life: 8.5, maxLife: 8.5, detonated: false });
    if(typeof addFloater === "function") addFloater(en.x, en.y - 44, "KOCHIRA WO MIRO! (LOOK OVER HERE!)", "#38bdf8");
  } else if(m.id === "kira_dash_barrage"){
    // Kira dashes toward the player then goes into Killer Queen's SHIBOBOBO punch barrage!
    const dashDist = Math.min(280, Math.max(80, dist - 36));
    const dx = Math.max(70, Math.min((canvas.width || 1366) - 70, en.x + Math.cos(ang) * dashDist));
    const dy = Math.max(150, Math.min((canvas.height || 768) - 105, en.y + Math.sin(ang) * dashDist));
    state.effects.push({ type: "kira_dash_barrage", boss: en, x1: en.x, y1: en.y, x2: dx, y2: dy, ang, isP2, hitTimer: 0, hitCount: 0, maxHits: isP2 ? 14 : 10, dmg: Math.round(dmgBase * 0.11), life: isP2 ? 1.55 : 1.30, maxLife: isP2 ? 1.55 : 1.30, finisherDone: false });
  } else if(m.id === "kira_bites_dust"){
    en._btdUsed = true;
    en._btdOverdrive = true;
    en.speed = Math.round((en.speed || 255) * 1.18);
    const w4 = (typeof canvas !== "undefined" ? canvas.width : 1366), h4 = (typeof canvas !== "undefined" ? canvas.height : 768);
    const rewindPx = Math.round(w4 * 0.16), rewindPy = Math.round(h4 * 0.52);
    const rewindKx = Math.round(w4 * 0.78), rewindKy = Math.round(h4 * 0.48);
    if(typeof window.spawnKiraBossExplosion === "function") window.spawnKiraBossExplosion(en.x, en.y, 210, "#f472b6");
    state.shake = Math.max(state.shake || 0, 34);
    state.effects.push({ type: "kira_btd_rewind", boss: en, startKx: en.x, startKy: en.y, endKx: rewindKx, endKy: rewindKy, startPx: p ? p.x : en.x, startPy: p ? p.y : en.y, endPx: rewindPx, endPy: rewindPy, startHp: en.hp, targetHp: Math.min(en.maxHp, en.hp + 1350), dmg: Math.round(dmgBase * 1.15), eyeHit: false, ultDrained: false, boomStep: 0, life: 6.80, maxLife: 6.80 });
    if(typeof addFloater === "function") addFloater(en.x, en.y - 56, "DAISAN NO BAKUDAN — BITES THE DUST!!", "#f472b6");
  }
};
window.spawnKiraBossExplosion = function(x, y, rad, col){
  if(typeof window.playKqExplosionSFX === "function") window.playKqExplosionSFX();
  else if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy");
  state.shake = Math.max(state.shake || 0, 22);
  const clouds = new Array(), bolts = new Array(), sparks = new Array();
  for(let i = 0; i < 12; i++){
    const a = (i / 12) * 6.283 + Math.random() * 0.3, d = (0.15 + Math.random() * 0.52) * rad;
    clouds.push({ dx: Math.cos(a) * d, dy: Math.sin(a) * d, sr: (0.28 + Math.random() * 0.24) * rad, dark: i < 4 });
  }
  for(let b = 0; b < 8; b++) bolts.push((b / 8) * 6.283 + Math.random() * 0.4);
  for(let s = 0; s < 22; s++){
    const sa = (s / 22) * 6.283 + Math.random() * 0.25, sp = 180 + Math.random() * 310;
    sparks.push({ x, y, vx: Math.cos(sa) * sp, vy: Math.sin(sa) * sp, r: 4.5 + Math.random() * 3.5, col: s % 3 === 0 ? "#ffffff" : (s % 2 === 0 ? "#fde047" : (col || "#f472b6")) });
  }
  state.effects.push({ type: "kira_yba_boom", x, y, rad: rad || 110, col: col || "#ec4899", tilt: Math.random() * 3.14, clouds, bolts, sparks, life: 0.62, maxLife: 0.62 });
};
window.tickAndDrawKiraBossVFX = function(ctx, ef){
  if(!ef || !ef.type || !ef.type.startsWith("kira_")) return false;
  const p = typeof state !== "undefined" ? state.player : null;
  const prog = 1 - Math.max(0, ef.life / (ef.maxLife || 1));
  ctx.save();
  if(ef.type === "kira_thumb_measure" && ef.boss && ef.boss.hp > 0){
    const bx = ef.boss.x, by = ef.boss.y;
    const aimA = p ? Math.atan2(p.y - by, p.x - bx) : (ef.boss.angle || 0);
    ef.boss.angle = aimA;
    const distP = p ? Math.hypot(p.x - bx, p.y - by) : 240;
    // Animated triangulation sightlines sweeping & locking onto the player!
    const sweep = (1 - prog) * 0.36;
    ctx.strokeStyle = "rgba(110,231,183,0.82)"; ctx.lineWidth = 2.0; ctx.setLineDash(new Array(7, 5));
    ctx.beginPath();
    ctx.moveTo(bx + Math.cos(aimA) * 24, by + Math.sin(aimA) * 24);
    ctx.lineTo(bx + Math.cos(aimA + sweep) * distP, by + Math.sin(aimA + sweep) * distP);
    ctx.moveTo(bx + Math.cos(aimA) * 24, by + Math.sin(aimA) * 24);
    ctx.lineTo(bx + Math.cos(aimA - sweep) * distP, by + Math.sin(aimA - sweep) * distP);
    ctx.stroke(); ctx.setLineDash(new Array());
    // Glowing mint-green Stray Cat air bubble inflating in front of Killer Queen
    const bRad = 6 + prog * 15;
    ctx.fillStyle = "rgba(110,231,183,0.48)"; ctx.strokeStyle = "#ecfdf5"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(bx + Math.cos(aimA) * 32, by + Math.sin(aimA) * 32, bRad, 0, 6.283); ctx.fill(); ctx.stroke();
    if(ef.life <= 0.08 && !ef.launched){
      ef.launched = true;
      if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("beam");
      state.projectiles.push({ fromPlayer: false, shape: "kira_stray_bubble", x: bx + Math.cos(aimA) * 34, y: by + Math.sin(aimA) * 34, vx: Math.cos(aimA) * 760, vy: Math.sin(aimA) * 760, r: 21, dmg: ef.dmg, color: "#6ee7b7", life: 1.45, homing: 3.4, blastRad: 124 });
    }
  } else if(ef.type === "kira_yba_boom"){
    // Hard-coded 4-Layer Killer Queen Explosion (Ground Blast Shadow, Smoke Clouds, 16-Point Jagged Starburst & Sparks!)
    const a = Math.max(0, ef.life / ef.maxLife), ease = 1 - Math.pow(1 - prog, 2.8), r = ef.rad * (0.28 + ease * 0.88), lift = prog * 18;
    ctx.globalAlpha = a * 0.65; ctx.fillStyle = "#090d16";
    ctx.beginPath(); ctx.ellipse(ef.x, ef.y + 8, r * 1.15, r * 0.48, 0, 0, 6.283); ctx.fill();
    new Array(0.54, -0.54).forEach((angOff, idx) => {
      ctx.save(); ctx.translate(ef.x, ef.y + 2); ctx.rotate(ef.tilt + angOff);
      ctx.globalAlpha = a * 0.92; ctx.strokeStyle = idx === 0 ? "#db2777" : "#f59e0b"; ctx.lineWidth = (7.5 - idx * 1.5) * a;
      ctx.beginPath(); ctx.ellipse(0, 0, r * 1.22, r * 0.40, 0, 0, 6.283); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4 * a; ctx.stroke(); ctx.restore();
    });
    (ef.clouds || new Array()).forEach((pf, idx) => {
      const cx = ef.x + pf.dx * (0.55 + ease * 0.65), cy = ef.y + pf.dy * (0.55 + ease * 0.65) - lift * (0.6 + (idx % 3) * 0.25);
      ctx.globalAlpha = a * 0.88; ctx.fillStyle = pf.dark ? "#18181b" : "#3b0764"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0 * a;
      ctx.beginPath(); ctx.arc(cx, cy, pf.sr * (0.36 + ease * 0.54), 0, 6.283); ctx.fill(); ctx.stroke();
    });
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    new Array(new Array(r * 0.98, "#e11d48", ef.tilt + prog * 0.35, 0), new Array(r * 0.74, "#f97316", -ef.tilt - prog * 0.25, -lift * 0.35), new Array(r * 0.52, "#fde047", ef.tilt + 1.4, -lift * 0.6), new Array(r * 0.30, "#ffffff", 0, -lift * 0.75)).forEach(layer => {
      ctx.fillStyle = layer[1]; ctx.beginPath();
      for(let pt = 0; pt < 32; pt++){
        const sa = layer[2] + (pt / 32) * 6.283, jag = pt % 2 === 0 ? (0.88 + ((pt * 7) % 5) * 0.06) : 0.48;
        const px = ef.x + Math.cos(sa) * (layer[0] * jag), py = ef.y + layer[3] + Math.sin(sa) * (layer[0] * jag);
        if(pt === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill();
    });
    (ef.bolts || new Array()).forEach((bt, bi) => {
      ctx.strokeStyle = bi % 2 === 0 ? "#ffffff" : "#fde047"; ctx.lineWidth = 3.0 * a;
      ctx.beginPath(); ctx.moveTo(ef.x + Math.cos(bt) * (r * 0.28), ef.y - lift * 0.55 + Math.sin(bt) * (r * 0.28));
      ctx.lineTo(ef.x + Math.cos(bt) * (r * (1.02 + ease * 0.48)), ef.y - lift * 0.55 + Math.sin(bt) * (r * (1.02 + ease * 0.48))); ctx.stroke();
    });
    ctx.restore();
    (ef.sparks || new Array()).forEach(sp => {
      sp.x += sp.vx * 0.016; sp.y += sp.vy * 0.016; sp.vx *= 0.92; sp.vy *= 0.92;
      ctx.globalAlpha = a; ctx.fillStyle = sp.col; ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.r * a, 0, 6.283); ctx.fill();
    });
  } else if(ef.type === "kira_bomb_coin"){
    if(typeof window.drawKiraCoinModel === "function"){
      window.drawKiraCoinModel(ctx, ef.x, ef.y, ef.x, 44);
    }
    const nearP = p && Math.hypot(p.x - ef.x, p.y - ef.y) <= 44;
    if((nearP || ef.life <= 0.08) && !ef.detonated){
      ef.detonated = true; ef.life = 0;
      if(typeof window.spawnKiraBossExplosion === "function") window.spawnKiraBossExplosion(ef.x, ef.y, ef.rad, "#ec4899");
      if(p && Math.hypot(p.x - ef.x, p.y - ef.y) <= ef.rad + (p.r || 16)){
        if(typeof hurtPlayer === "function") hurtPlayer(ef.dmg);
        const kbA = Math.atan2(p.y - ef.y, p.x - ef.x); p.kbVx = Math.cos(kbA) * 760; p.kbVy = Math.sin(kbA) * 760;
      }
    }
  } else if(ef.type === "kira_sha_tank"){
    if(ef.rearmTimer > 0) ef.rearmTimer = Math.max(0, ef.rearmTimer - 0.016);
    ef.wheel = (ef.wheel || 0) + (ef.rearmTimer > 0 ? 0.05 : 0.25);
    if(p && !ef.detonated && ef.rearmTimer <= 0){
      const ta = Math.atan2(p.y - ef.y, p.x - ef.x);
      ef.ang = ta; ef.x += Math.cos(ta) * (ef.speed || 150) * 0.016; ef.y += Math.sin(ta) * (ef.speed || 150) * 0.016;
      if(typeof applyPart4Stage5Collision === "function") applyPart4Stage5Collision(ef);
    }
    if(typeof window.drawKiraShaModel === "function"){
      window.drawKiraShaModel(ctx, ef.x, ef.y, ef.ang, ef.wheel, ef.rearmTimer > 0 ? null : p);
    }
    if(p && !ef.detonated && ef.rearmTimer <= 0 && (Math.hypot(p.x - ef.x, p.y - ef.y) <= 38 || ef.life <= 0.08)){
      if(typeof window.spawnKiraBossExplosion === "function") window.spawnKiraBossExplosion(ef.x, ef.y, ef.rad, "#38bdf8");
      if(p && Math.hypot(p.x - ef.x, p.y - ef.y) <= ef.rad + (p.r || 16)){
        if(typeof hurtPlayer === "function") hurtPlayer(ef.dmg);
        const kbA = Math.atan2(p.y - ef.y, p.x - ef.x); p.kbVx = Math.cos(kbA) * 760; p.kbVy = Math.sin(kbA) * 760;
      }
      ef.hitsLeft = (ef.hitsLeft || 1) - 1;
      if(ef.hitsLeft > 0 && ef.life > 0.25){
        ef.rearmTimer = 0.85;
        if(typeof addFloater === "function") addFloater(ef.x, ef.y - 34, "SHEER HEART ATTACK — STILL TRACKING!!", "#38bdf8");
      } else {
        ef.detonated = true; ef.life = 0;
      }
    }
  } else if(ef.type === "kira_dash_barrage" && ef.boss && ef.boss.hp > 0){
    // Kira Dash-In + Killer Queen SHIBOBOBO Barrage using the existing barrage system!
    const dashFrac = Math.min(1, prog / 0.22);
    if(prog < 0.24){
      ef.boss.x = ef.x1 + (ef.x2 - ef.x1) * dashFrac;
      ef.boss.y = ef.y1 + (ef.y2 - ef.y1) * dashFrac;
      if(typeof applyPart4Stage5Collision === "function") applyPart4Stage5Collision(ef.boss);
      ctx.strokeStyle = "rgba(244,114,182,0.65)"; ctx.lineWidth = 4.0;
      ctx.beginPath(); ctx.moveTo(ef.x1, ef.y1); ctx.lineTo(ef.boss.x, ef.boss.y); ctx.stroke();
    } else {
      ef.boss.barraging = ef.life > 0.14;
      if(p){
        const aim = Math.atan2(p.y - ef.boss.y, p.x - ef.boss.x);
        ef.ang = aim; ef.boss.angle = aim;
        ef.boss.x += Math.cos(aim) * (ef.isP2 ? 2.4 : 1.7);
        ef.boss.y += Math.sin(aim) * (ef.isP2 ? 2.4 : 1.7);
        if(typeof applyPart4Stage5Collision === "function") applyPart4Stage5Collision(ef.boss);
      }
      ef.hitTimer -= 0.016;
      if(ef.hitTimer <= 0 && ef.hitCount < ef.maxHits){
        ef.hitTimer = 0.095; ef.hitCount++;
        if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("barrage", "kira");
        const hx = ef.boss.x + Math.cos(ef.ang) * 64, hy = ef.boss.y + Math.sin(ef.ang) * 64;
        state.effects.push({ type: "ring", x: hx, y: hy, r: 6, maxR: 48, color: ef.hitCount % 2 === 0 ? "#f472b6" : "#facc15", life: 0.16, maxLife: 0.16 });
        if(p && Math.hypot(p.x - hx, p.y - hy) <= 78 + (p.r || 16) && typeof hurtPlayer === "function"){
          if(!p.blocking && !(p.dashTimer > 0)) p.invuln = 0;
          hurtPlayer(ef.dmg);
          p.vx = (p.vx || 0) * 0.45; p.vy = (p.vy || 0) * 0.45;
        }
      }
      if(ef.life <= 0.14 && !ef.finisherDone){
        ef.finisherDone = true; ef.boss.barraging = false;
        const fx = ef.boss.x + Math.cos(ef.ang) * 68, fy = ef.boss.y + Math.sin(ef.ang) * 68;
        if(typeof window.spawnKiraBossExplosion === "function") window.spawnKiraBossExplosion(fx, fy, 96, "#f472b6");
        if(p && Math.hypot(p.x - fx, p.y - fy) <= 92 + (p.r || 16) && typeof hurtPlayer === "function"){
          if(!p.blocking && !(p.dashTimer > 0)) p.invuln = 0;
          if(typeof HFTFAudio !== "undefined") HFTFAudio.playSFX("m1_heavy", "kira"); hurtPlayer(Math.round(ef.dmg * 1.9));
          p.kbVx = Math.cos(ef.ang) * 880; p.kbVy = Math.sin(ef.ang) * 880;
        }
      }
    }
  } else if(ef.type === "kira_btd_rewind"){
    // 6.8-SECOND BITES THE DUST 4-ACT CUTSCENE & REALITY REWIND!
    const w4 = (typeof canvas !== "undefined" ? canvas.width : 1366), h4 = (typeof canvas !== "undefined" ? canvas.height : 768);
    const cx = w4 * 0.5, cy = h4 * 0.48;
    const env = Math.min(1, prog / 0.08) * Math.min(1, (1 - prog) / 0.08);
    // Keep Kira & player in temporal cutscene stasis until the timeline snaps at prog >= 0.85
    if(ef.boss && ef.boss.hp > 0){
      ef.boss.stun = Math.max(ef.boss.stun || 0, 0.25);
      if(prog >= 0.55 && prog <= 0.86){
        const rFrac = (prog - 0.55) / 0.31;
        ef.boss.x = ef.startKx + (ef.endKx - ef.startKx) * rFrac;
        ef.boss.y = ef.startKy + (ef.endKy - ef.startKy) * rFrac;
        ef.boss.hp = Math.round(ef.startHp + (ef.targetHp - ef.startHp) * rFrac);
      }
    }
    if(p && prog < 0.86){
      p.vx = 0; p.vy = 0; p.kbVx = 0; p.kbVy = 0;
      p.stun = Math.max(p.stun || 0, 0.25); p.stunTimer = Math.max(p.stunTimer || 0, 0.25);
      if(prog >= 0.55){
        const rFrac = (prog - 0.55) / 0.31;
        p.x = ef.startPx + (ef.endPx - ef.startPx) * rFrac;
        p.y = ef.startPy + (ef.endPy - ef.startPy) * rFrac;
      }
    }
    // 1. Deep Dimensional Void Backdrop + Dense Emerald/Gold/Violet Spatial Warp Lines (matching image_z4FRtB.png!)
    const voidG = ctx.createRadialGradient(cx, cy, 40, cx, cy, Math.max(w4, h4) * 0.72);
    voidG.addColorStop(0, "rgba(24,8,48," + (0.94 * env).toFixed(3) + ")");
    voidG.addColorStop(0.45, "rgba(8,4,22," + (0.97 * env).toFixed(3) + ")");
    voidG.addColorStop(1, "rgba(2,1,8," + (0.99 * env).toFixed(3) + ")");
    ctx.fillStyle = voidG; ctx.fillRect(0, 0, w4, h4);
    // Concentric warped spatial distortion rings
    for(let wr = 1; wr <= 5; wr++){
      const radW = ((wr * 145 + prog * 340) % 760) + 60;
      ctx.strokeStyle = wr % 2 === 0 ? "rgba(16,185,129," + (0.28 * env).toFixed(3) + ")" : "rgba(168,85,247," + (0.26 * env).toFixed(3) + ")";
      ctx.lineWidth = 2.0; ctx.beginPath(); ctx.arc(cx, cy, radW, 0, 6.283); ctx.stroke();
    }
    // 64 High-Velocity Spatial Warp Lines (Emerald-Green, Gold & Violet Curved Streaks)
    for(let st = 0; st < 64; st++){
      const sa = (st / 64) * 6.283 - prog * (st % 2 === 0 ? 4.2 : 3.1);
      const rIn = 55 + ((st * 29) % 90);
      const rOut = 880;
      const curve = (st % 2 === 0 ? 0.28 : -0.22);
      ctx.strokeStyle = st % 4 === 0 ? "rgba(250,204,21," + (0.62 * env).toFixed(3) + ")" : (st % 3 === 0 ? "rgba(192,132,252," + (0.58 * env).toFixed(3) + ")" : "rgba(16,185,129," + (0.68 * env).toFixed(3) + ")");
      ctx.lineWidth = st % 5 === 0 ? 4.8 : (st % 2 === 0 ? 3.2 : 2.0);
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(sa) * rIn, cy + Math.sin(sa) * rIn);
      ctx.quadraticCurveTo(cx + Math.cos(sa + curve * 0.5) * 420, cy + Math.sin(sa + curve * 0.5) * 420, cx + Math.cos(sa + curve) * rOut, cy + Math.sin(sa + curve) * rOut);
      ctx.stroke();
    }
    // Floating dimensional void particles & glowing spatial dust motes
    for(let pt = 0; pt < 36; pt++){
      const pa = (pt / 36) * 6.283 - prog * 5.0;
      const pd = 90 + ((pt * 73 + Math.floor(prog * 500)) % 560);
      ctx.fillStyle = pt % 2 === 0 ? "rgba(110,231,183," + (0.75 * env).toFixed(3) + ")" : "rgba(250,204,21," + (0.75 * env).toFixed(3) + ")";
      ctx.beginPath(); ctx.arc(cx + Math.cos(pa) * pd, cy + Math.sin(pa) * pd, (pt % 3) + 1.5, 0, 6.283); ctx.fill();
    }
    // 2. Giant Ornate Roman-Numeral Killer Queen Clock Rewinding Counter-Clockwise!
    ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha = Math.min(1, env * 1.4);
    const clkG = ctx.createRadialGradient(0, 0, 24, 0, 0, 195);
    clkG.addColorStop(0, "rgba(244,114,182,0.34)"); clkG.addColorStop(0.68, "rgba(88,28,135,0.48)"); clkG.addColorStop(1, "rgba(250,204,21,0.62)");
    ctx.fillStyle = clkG; ctx.beginPath(); ctx.arc(0, 0, 192, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 5.5; ctx.beginPath(); ctx.arc(0, 0, 192, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.8; ctx.setLineDash(new Array(14, 8));
    ctx.beginPath(); ctx.arc(0, 0, 174, -prog * 14, -prog * 14 + 6.283); ctx.stroke(); ctx.setLineDash(new Array());
    const romans = new Array("XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI");
    ctx.fillStyle = "#fef08a"; ctx.font = "900 16px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for(let n = 0; n < 12; n++){
      const na = (n / 12) * 6.283 - 1.5708;
      ctx.fillText(romans[n], Math.cos(na) * 150, Math.sin(na) * 150);
    }
    if(typeof drawKqSkullEmblem === "function") drawKqSkullEmblem(ctx, 38, "#f472b6", "#facc15");
    const minHand = -prog * 44, hourHand = -prog * 12;
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 5.0; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(minHand) * 138, Math.sin(minHand) * 138); ctx.stroke();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 7.0;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(hourHand) * 94, Math.sin(hourHand) * 94); ctx.stroke();
    ctx.restore();
    // 3. Act 2 (prog 0.22..0.56): Miniature Killer Queen Diving Into the Player's Eye!
    if(p && typeof drawKillerQueenStand === "function" && prog >= 0.20 && prog <= 0.60){
      const diveP = Math.min(1, Math.max(0, (prog - 0.20) / 0.35));
      const mqX = ef.startKx + (p.x - ef.startKx) * diveP;
      const mqY = ef.startKy + (p.y - ef.startKy) * diveP - Math.sin(diveP * Math.PI) * 56;
      const mqScale = 1.05 * (1 - diveP * 0.72);
      ctx.save(); ctx.translate(mqX, mqY);
      drawKillerQueenStand(ctx, 0, 0, Math.atan2(p.y - mqY, p.x - mqX), true, 1.0, prog * 30, Math.max(0.26, mqScale));
      ctx.restore();
      if(diveP >= 0.95 && !ef.eyeHit){
        ef.eyeHit = true;
        if(typeof window.spawnKiraBossExplosion === "function") window.spawnKiraBossExplosion(p.x, p.y, 145, "#f472b6");
        if(typeof addFloater === "function") addFloater(p.x, p.y - 46, "KILLER QUEEN IS INSIDE YOUR EYE!!", "#facc15");
        if(typeof hurtPlayer === "function") hurtPlayer(ef.dmg);
      }
    }
    // 4. Act 3 (prog 0.55..0.88): Reality Fracture Cracks, Ult Drain (-35%) & 5 Staggered yba_boom Explosions!
    if(prog >= 0.55){
      if(p && !ef.ultDrained){
        ef.ultDrained = true;
        p.ult = Math.max(0, (p.ult || 0) - 35);
        if(typeof addFloater === "function") addFloater(p.x, p.y - 44, "TIMELINE REWOUND!! (-35% ULT)", "#f472b6");
      }
      ctx.strokeStyle = "rgba(255,255,255," + (0.78 * env).toFixed(3) + ")"; ctx.lineWidth = 2.4;
      for(let fc = 0; fc < 16; fc++){
        const fa = (fc / 16) * 6.283 + 0.15;
        const r1 = 192, r2 = 310 + ((fc * 41) % 160);
        const midA = fa + ((fc % 2 === 0 ? 1 : -1) * 0.09);
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(fa) * r1, cy + Math.sin(fa) * r1);
        ctx.lineTo(cx + Math.cos(midA) * ((r1 + r2) * 0.5), cy + Math.sin(midA) * ((r1 + r2) * 0.5));
        ctx.lineTo(cx + Math.cos(fa) * r2, cy + Math.sin(fa) * r2); ctx.stroke();
      }
      const boomIdx = Math.floor(((prog - 0.55) / 0.45) * 5);
      if(boomIdx > ef.boomStep && ef.boomStep < 5){
        ef.boomStep++;
        const ba = (ef.boomStep / 5) * 6.283 + prog * 2;
        if(typeof window.spawnKiraBossExplosion === "function") window.spawnKiraBossExplosion(cx + Math.cos(ba) * 185, cy + Math.sin(ba) * 145, 145, ef.boomStep % 2 === 0 ? "#f472b6" : "#facc15");
      }
    }
    // Highlight Kira & Player inside the void with vibrant magenta/gold temporal auras
    if(ef.boss && ef.boss.hp > 0){
      const kg = ctx.createRadialGradient(ef.boss.x, ef.boss.y, 6, ef.boss.x, ef.boss.y, 58);
      kg.addColorStop(0, "rgba(244,114,182,0.55)"); kg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = kg; ctx.beginPath(); ctx.arc(ef.boss.x, ef.boss.y, 58, 0, 6.283); ctx.fill();
    }
    if(p){
      const pg = ctx.createRadialGradient(p.x, p.y, 6, p.x, p.y, 52);
      pg.addColorStop(0, "rgba(110,231,183,0.48)"); pg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(p.x, p.y, 52, 0, 6.283); ctx.fill();
    }
    // 5. Cutscene Banner Overlay
    ctx.fillStyle = "rgba(15,23,42,0.78)"; ctx.fillRect(cx - 240, 26, 480, 34);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.0; ctx.strokeRect(cx - 240, 26, 480, 34);
    ctx.fillStyle = "#facc15"; ctx.font = "900 14px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("THIRD BOMB: BITES THE DUST — REWINDING TIME (+1,350 HP)", cx, 47);
  } else if(ef.type === "kira_ambulance_finisher"){
    // Iconic Morioh Fire Department Ambulance backing up over defeated Kira & popping his head off!
    const amb = (state.props || []).find(pr => pr && pr.kind === "morioh_ambulance");
    const targetX = ef.kx, targetY = ef.ky;
    if(amb){
      if(prog < 0.62){
        const rProg = prog / 0.62;
        amb.x = ef.startX + (targetX - ef.startX) * rProg;
        amb.y = ef.startY + (targetY - ef.startY) * rProg;
      } else if(!ef.crushed){
        ef.crushed = true; if(ef.boss){ ef.boss._ambFinished = true; ef.boss.hp = 0; if(typeof damageEnemy === "function") damageEnemy(ef.boss, 999); }
        if(typeof window.spawnKiraBossExplosion === "function") window.spawnKiraBossExplosion(targetX, targetY, 135, "#ef4444");
        state.shake = Math.max(state.shake || 0, 28);
        state.effects.push({ type: "ring", x: targetX, y: targetY, r: 10, maxR: 115, color: "#ef4444", life: 0.42, maxLife: 0.42 });
        if(typeof addFloater === "function") addFloater(targetX, targetY - 46, "MORIOH AMBULANCE — KIRA DEFEATED!!", "#ef4444");
      }
      // Flashing red emergency siren glow on the active ambulance!
      const sirenFlash = Math.sin(prog * 48) > 0;
      ctx.fillStyle = sirenFlash ? "rgba(239,68,68,0.45)" : "rgba(255,255,255,0.35)";
      ctx.beginPath(); ctx.arc(amb.x - 38, amb.y - 22, 26, 0, 6.283); ctx.arc(amb.x - 38, amb.y + 22, 26, 0, 6.283); ctx.fill();
    }
    // Draw defeated Kira prone on the asphalt + detached head launching across the street after impact!
    ctx.save(); ctx.translate(targetX, targetY); ctx.rotate(0.45);
    ctx.fillStyle = "#a855f7"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-14, -11, 28, 22, 6); ctx.fill(); ctx.stroke();
    ctx.restore();
    if(!ef.crushed){
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(targetX + 16, targetY + 6, 7.5, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(targetX + 14, targetY + 5, 7.5, 1.2, 5.0); ctx.fill();
    } else {
      const flyP = Math.min(1, (prog - 0.62) / 0.38);
      const hx = targetX + 16 - flyP * 165, hy = targetY + 6 - Math.sin(flyP * Math.PI) * 58 - flyP * 40;
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(flyP * 14);
      ctx.fillStyle = "#fed7aa"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, 8.0, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(-2, 0, 8.0, 1.1, 5.1); ctx.fill();
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(2, -3); ctx.lineTo(-7, -3); ctx.moveTo(2, 3); ctx.lineTo(-7, 3); ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore(); return true;
};
window.triggerKiraAmbulanceDefeat = function(en){
  if(!en || en._ambCutsceneStarted) return;
  en._ambCutsceneStarted = true;
  const amb = (typeof state !== "undefined" && state.props) ? state.props.find(pr => pr && pr.kind === "morioh_ambulance") : null;
  state.effects.push({ type: "kira_ambulance_finisher", boss: en, kx: en.x, ky: en.y, startX: amb ? amb.x : en.x + 280, startY: amb ? amb.y : en.y + 80, life: 2.15, maxLife: 2.15, crushed: false });
};























