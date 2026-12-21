// Part 2: Battle Tendency Pillar Men (Santana, Esidisi, Wamuu, Ultimate Kars)
window.registerBoss("blades", {
  part: "p2", name: "Santana",
  moveset: () => [
    { id: "santana_saw_rush", label: "RIB-BLADE SAW RUSH!", windup: 0.55 },
    { id: "santana_bone_bullets", label: "HIGH-VELOCITY BONE BULLETS!", windup: 0.50 },
    { id: "santana_contort_ambush", label: "CONTORTION AMBUSH SLASH!", windup: 0.58 }
  ]
});
window.registerBoss("flame", {
  part: "p2", name: "Esidisi",
  moveset: () => [
    { id: "esidisi_homing_needles", label: "ERRATIC BLAZE: HOMING VEIN NEEDLES!", windup: 0.58 },
    { id: "esidisi_spin_blood", label: "500°C BOILING BLOOD CYCLONE!", windup: 0.55 },
    { id: "esidisi_leap_grab", label: "FLAME-MODE LEAP GRAB: VEIN STAB!", windup: 0.65 }
  ]
});
window.registerBoss("wind", {
  part: "p2", name: "Wamuu",
  moveset: () => [
    { id: "wamuu_sandstorm", label: "DIVINE SANDSTORM!", windup: 0.72 },
    { id: "wamuu_wind_dash", label: "WIND JET PROPULSION DASH!", windup: 0.62 },
    { id: "wamuu_gale_dash", label: "WARRIOR'S GALE CYCLONE!", windup: 0.58 }
  ]
});
window.registerBoss("lightblade", {
  part: "p2", name: "Ultimate Kars",
  moveset: (en) => [
    { id: "kars_light_dash", label: "BRILLIANT BONE BLADE: TRIPLE DASH!", windup: 0.55 },
    { id: "kars_feather_volley", label: "WING-STORM RAZOR FEATHERS!", windup: 0.50 },
    { id: "kars_bio_swarm", label: "HAMON BIO-SWARM: PIRANHAS & RATS!", windup: 0.55 }
  ].concat(en && en.phase === 2 ? [{ id: "kars_sky_swoop", label: "APEX WINGED PREDATOR: SKY SWOOP!", windup: 0.65 }] : [])
});