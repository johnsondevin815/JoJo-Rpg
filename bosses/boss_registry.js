window.BOSS_REGISTRY = window.BOSS_REGISTRY || {};
window.registerBoss = function(key, def) {
  const keys = Array.isArray(key) ? key : [key];
  keys.forEach(k => { window.BOSS_REGISTRY[k] = def; });
};
window.getRegisteredBoss = function(en) {
  return en && en.weapon ? window.BOSS_REGISTRY[en.weapon] : null;
};