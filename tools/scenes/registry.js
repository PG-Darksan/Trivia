// Registry for 100% bespoke hand-crafted animated SVG scenes per category
window.BESPOKE_SCENES = window.BESPOKE_SCENES || {};
window.SCENE_UTILS = {
  clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
  easeOutCubic: (x) => { const t = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - t, 3); },
  easeInOutCubic: (x) => { const t = Math.max(0, Math.min(1, x)); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
  easeOutBack: (x) => { const t = Math.max(0, Math.min(1, x)); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  beatProg: (anim, beat, delay = 0) => window.DIAGRAM_ENGINE ? window.DIAGRAM_ENGINE.beatProg(anim, beat, delay) : 1,
  esc: (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
};
window.registerScene = function (name, fn) {
  window.BESPOKE_SCENES[name] = fn;
};
