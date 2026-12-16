// Part 1: Phantom Blood Bosses (Wang Chan, Bruford, Tarkus, Dio Brando)
window.registerBoss("claws", {
  part: "p1", name: "Wang Chan",
  moveset: () => [
    { id: "wang_vials", label: "CORROSIVE ALCHEMY VIALS!", windup: 0.60 },
    { id: "wang_summon", label: "UNDEAD SERVANT RISE!", windup: 0.65 },
    { id: "wang_claw_retreat", label: "VENOMOUS CLAW LUNGE!", windup: 0.45 }
  ]
});
window.registerBoss("hair", {
  part: "p1", name: "Bruford",
  moveset: () => [
    { id: "bruford_pursuit", label: "PLUCK: RELENTLESS PURSUIT!", windup: 0.70 },
    { id: "bruford_hair_snare", label: "DANSE MACABRE: HAIR SNARE!", windup: 0.52 },
    { id: "bruford_cyclone", label: "DANSE MACABRE: BLADE CYCLONE!", windup: 0.58 }
  ]
});
window.registerBoss("greatsword", {
  part: "p1", name: "Tarkus",
  moveset: () => [
    { id: "tarkus_lunge", label: "EXECUTIONER LUNGE CLEAVE!", windup: 0.80 },
    { id: "tarkus_flail", label: "HELL HEAVEN SPIKED FLAIL!", windup: 0.55 },
    { id: "tarkus_cleave", label: "TITANIC EXECUTIONER CLEAVE!", windup: 0.70 }
  ]
});
window.registerBoss("vampire", {
  part: "p1", name: "Dio Brando",
  moveset: (en) => [
    { id: "dio1_blood_grab", label: "BLOOD-DRAIN GRAB LUNGE!", windup: 0.50 },
    { id: "stingy_eyes", label: "SPACE RIPPER STINGY EYES!", windup: 0.58 },
    { id: "vapor_freeze", label: "VAPORIZATION FREEZE TOUCH!", windup: 0.52 }
  ].concat(en && en.phase === 2 ? [{ id: "dio1_blood_grab", label: "VAMPIRIC OVERDRIVE GRAB!", windup: 0.44 }] : [])
});