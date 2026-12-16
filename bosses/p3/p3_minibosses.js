// Part 3: Stardust Crusaders Mini-Bosses (Dark Blue Moon, Wheel of Fortune, Pet Shop / Horus)
window.registerBoss("bluemoon", {
  part: "p3", name: "Dark Blue Moon",
  moveset: (en) => [
    { id: "dbm_barnacles", label: "DARK BLUE MOON: RAZOR BARNACLES!", windup: 0.48 },
    { id: "dbm_cyclone", label: "DARK BLUE MOON: SCALY CYCLONE!", windup: 1.15 }
  ].concat(!(en && en.dbmDiveCd > 0) ? [{ id: "dbm_dive", label: "DEEP-SEA AMBUSH DIVE!", windup: 0.62 }] : [])
});
window.registerBoss("car", {
  part: "p3", name: "Wheel of Fortune",
  moveset: () => [
    { id: "wof_ram", label: "WHEEL OF FORTUNE: SUPERSONIC MAP-CUT RAM!", windup: 1.25 },
    { id: "wof_gas", label: "HIGH-PRESSURE GASOLINE!", windup: 0.46 },
    { id: "wof_cliff", label: "CLIFFSIDE WALL-CLIMB SMASH!", windup: 0.58 },
    { id: "wof_burnout", label: "SCORCHING DONUT BURNOUT!", windup: 0.64 }
  ]
});
window.registerBoss("horus", {
  part: "p3", name: "Pet Shop (Horus)",
  moveset: (en) => [
    { id: "icicle_volley", label: "HORUS: ICICLE BARRAGE!", windup: 0.52 },
    { id: "horus_frost_cone", label: "HORUS: PERMAFROST CONE!", windup: 0.56 },
    { id: "horus_talon_pincer", label: "TALON PIN: CRYO PINCER!", windup: 0.62 }
  ].concat(!(en && en.horusStreetFreezeCd > 0) ? [{ id: "horus_car_freeze", label: "HORUS: GLACIER STREET FREEZE!", windup: 0.58 }] : [])
});