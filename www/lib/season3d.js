/* Witch's Greenhouse: the season pass decorations.
   Each season has 8 exclusive 3D pieces: a golden centrepiece, a pet companion, five premium decorations and one free one.
   They are built with the same 3D toolkit as the rest of the greenhouse (exposed by home3d.js as window.__H3DKIT).
   Small pieces are added as "plants" (re.*) so they sit on shelves and tables; big pieces are furniture (Ht.*) at real size. */
(function () {
  'use strict';
  const K3 = window.__H3DKIT; if (!K3) return;
  const { re, Ht, BT, id: FLOOR, I, T, qt, A, Z, Rr, Fo, me, pt, gt, Yt, fe, ie, It, vi, Dt, ct, Kt, Ze, on, ws, rt } = K3;
  const P = Math.PI;
  const G = (...kids) => { const g = new I(); kids.forEach((k) => k && g.add(k)); return g; };
  const at = (o, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
  const sc = (o, x, y = x, z = x) => { o.scale.set(x, y, z); return o; };
  const cyl = (a, b, h, m, s = 24) => T(new pt(a, b, h, s), m);
  const sph = (r, m, w = 22, h = 16) => T(new gt(r, w, h), m);
  const half = (r, m) => T(new gt(r, 28, 12, 0, P * 2, 0, P / 2), m);
  const box = (w, h, d, m) => T(new ie(w, h, d), m);
  const cone = (r, h, m, s = 22) => T(new It(r, h, s), m);
  const ring = (r, t, m, arc = P * 2) => T(new Yt(r, t, 10, 48, arc), m);
  const disc = (r, m) => { const d = T(new fe(r, 36), m); d.rotation.x = -P / 2; const g = new I(); g.add(d); return g; };
  const tube = (pts, r, m, seg = 28) => ct(pts.map((p) => Kt(p[0], p[1], p[2])), r, m, seg, 8);
  const lathe = (pts, m, s = 32) => qt(pts, m, s);
  const S = (c, r = 0.6) => A.std(c, r);
  const GL = (c) => A.glaze(c);
  const GOLD = () => A.metal('#d8b04a', 0.25);
  const SILVER = () => A.metal('#d8dde6', 0.2);
  const GLOW = (c, k = 2) => A.glow(c, k);
  const FAB = (c) => A.fabric(c);
  const WOOD = (v = 1, tint) => A.wood(v, tint);
  const glass = (c = '#e8f8ff', o = 0.22) => Z('sglass' + c + o, () => new Dt({ color: c, roughness: 0.04, transparent: true, opacity: o, clearcoat: 1, depthWrite: false }));
  const rnd = (seed) => { let a = seed >>> 0; return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; };
  const snow = () => S('#f6fbff', 0.85);
  // heart made of two spheres and a cone, facing +z
  const heart = (r, m) => G(at(sph(r, m), -r * 0.62, 0, 0), at(sph(r, m), r * 0.62, 0, 0), at(cone(r * 1.42, r * 1.9, m), 0, -r * 0.95, 0, P, 0, 0));
  // a little 5-petal flower facing up
  const bloom = (r, petal, mid = '#ffe08a') => { const g = G(); for (let k = 0; k < 5; k++) { const a = k * P * 2 / 5; g.add(at(sc(sph(r * 0.55, S(petal, 0.5), 10, 8), 1, 0.35, 1), Math.cos(a) * r * 0.6, 0, Math.sin(a) * r * 0.6)); } g.add(at(sph(r * 0.32, S(mid, 0.5), 10, 8), 0, r * 0.12, 0)); return g; };
  const leaves = (seed, o) => Fo(Object.assign({ n: 7, len: 0.26, w: 0.14, kind: 'broad', spread: 0.8 }, o), rnd(seed));
  const add = (kind, key, fn, opts = {}) => { (kind === 'f' ? Ht : re)[key] = fn; if (opts.big) BT[key] = opts.big; if (opts.floor) FLOOR[key] = 1; };

  /* =================== Season 1: Frost Fair =================== */
  add('f', 'sf_globe', () => {   // golden reward: Snow Globe Fountain
    const g = G();
    g.add(lathe([[0, 0], [0.62, 0], [0.66, 0.05], [0.62, 0.2], [0.5, 0.24], [0, 0.24]], S('#8e98a8', 0.75), 40));   // stone basin
    g.add(at(disc(0.56, GL('#7ec8ef')), 0, 0.205, 0));                                                              // water
    g.add(at(ring(0.6, 0.035, GOLD()), 0, 0.22, 0, P / 2));
    g.add(lathe([[0, 0.2], [0.26, 0.2], [0.24, 0.32], [0.3, 0.42], [0.36, 0.5], [0, 0.5]], WOOD(2, '#6a4a7a'), 32)); // dark wood stand
    g.add(at(ring(0.34, 0.03, GOLD()), 0, 0.47, 0, P / 2));
    const inside = G(); inside.position.y = 0.5;
    inside.add(at(sc(half(0.42, snow()), 1, 0.35, 1), 0, 0, 0));
    [[-0.16, -0.08, 0.2], [0.14, 0.05, 0.26], [0.02, -0.18, 0.16]].forEach(([x, z, h]) => { inside.add(at(cone(0.07, h, S('#2f6a3a', 0.7)), x, 0.08 + h / 2, z)); inside.add(at(cone(0.05, h * 0.45, snow()), x, 0.08 + h * 0.78, z)); });
    const hut = G(at(box(0.14, 0.11, 0.12, S('#c8643a', 0.7)), 0, 0.12, 0), at(cone(0.13, 0.1, snow(), 4), 0, 0.22, 0, 0, P / 4, 0), at(box(0.035, 0.05, 0.01, GLOW('#ffcf6a', 1.6)), 0, 0.12, 0.061));
    hut.position.set(0.08, 0.02, 0.12); inside.add(hut);
    const r0 = rnd(7); for (let k = 0; k < 40; k++) { const a = r0() * P * 2, rr = r0() * 0.36, y = 0.1 + r0() * 0.55; inside.add(at(sph(0.012, snow(), 6, 4), Math.cos(a) * rr, y, Math.sin(a) * rr)); }
    g.add(inside);
    g.add(at(sph(0.5, glass('#eaf8ff', 0.2), 40, 28), 0, 0.88, 0));
    g.add(at(sc(sph(0.05, glass('#ffffff', 0.55), 12, 8), 1, 2.2, 0.4), -0.26, 1.06, 0.4, 0, 0, 0.5));   // shine
    g.add(at(octa(0.05), 0, 1.42, 0)); return g;
  });
  const octa = (r) => T(new vi(r, 0), GLOW('#ffe08a', 1.8));
  add('p', 'sf_owl', () => {   // pet: Snowy Owlet on a birch log
    const g = G();
    g.add(at(cyl(0.11, 0.11, 0.5, on('#f0ece4'), 18), 0, 0.11, 0, 0, 0, P / 2));
    [[-0.12, 0.2], [0.08, 0.22], [0.18, 0.18]].forEach(([x, y]) => g.add(at(box(0.04, 0.012, 0.005, S('#3a3a3a')), x, y, 0.105)));
    const W = S('#fbfbf8', 0.8), D = S('#9aa0a8', 0.8);
    const o = G(); o.position.y = 0.22;
    o.add(at(sc(sph(0.14, W), 1, 1.15, 0.92), 0, 0.14, 0));
    o.add(at(sc(sph(0.12, W), 1, 0.92, 0.95), 0, 0.34, 0.01));
    o.add(at(sc(sph(0.09, S('#fffdf6', 0.9)), 1, 0.85, 0.4), 0, 0.33, 0.08));
    [-1, 1].forEach((s) => { o.add(at(sph(0.035, S('#f0b020', 0.3)), s * 0.045, 0.35, 0.11)); o.add(at(sph(0.02, S('#111', 0.2)), s * 0.045, 0.35, 0.135)); o.add(at(sph(0.006, S('#fff', 0.2), 6, 4), s * 0.04, 0.36, 0.152));
      o.add(at(cone(0.025, 0.06, W, 8), s * 0.08, 0.45, 0.0, 0, 0, -s * 0.4)); o.add(at(sc(sph(0.09, W), 0.4, 1, 0.8), s * 0.13, 0.13, 0, 0, 0, s * 0.15));
      o.add(at(cone(0.015, 0.03, S('#f0a020'), 6), s * 0.04, 0.0, 0.08, P / 2)); });
    o.add(at(cone(0.018, 0.04, S('#e8a030', 0.4), 8), 0, 0.31, 0.135, P / 2));
    for (let k = 0; k < 9; k++) o.add(at(sc(sph(0.012, D, 6, 4), 1.6, 0.6, 0.5), -0.06 + (k % 3) * 0.06, 0.08 + Math.floor(k / 3) * 0.05, 0.12 + (k % 2) * 0.005));
    g.add(o); return g;
  }, { big: 1.1 });
  add('p', 'sf_pine', () => {   // Frosted Pine
    const g = Ze('terra', 0.85), t = g.userData.top;
    g.add(at(cyl(0.025, 0.03, 0.12, on('#ffffff')), 0, t + 0.05, 0));
    for (let k = 0; k < 4; k++) { const r = 0.21 - k * 0.045, y = t + 0.15 + k * 0.12;
      g.add(at(cone(r, 0.2, S('#2c6a38', 0.75)), 0, y, 0)); g.add(at(cone(r * 0.82, 0.09, snow()), 0, y + 0.055, 0));
      for (let j = 0; j < 5 - k; j++) { const a = j * 2.4 + k; g.add(at(sph(0.018, GL(['#e8384a', '#ffd23f', '#5ab0ff'][(j + k) % 3]), 10, 8), Math.cos(a) * r * 0.85, y - 0.07, Math.sin(a) * r * 0.85)); } }
    g.add(at(octa(0.045), 0, t + 0.62, 0)); return g;
  }, { big: 1.1, floor: false });
  add('f', 'sf_lantern', () => {   // Icicle Lantern
    const g = G(), M = A.metal('#2a2a30', 0.5);
    g.add(cyl(0.16, 0.2, 0.06, M)); g.add(at(cyl(0.03, 0.035, 1.5, M), 0, 0.78, 0));
    g.add(at(tube([[0, 1.45, 0], [0.12, 1.55, 0], [0.28, 1.52, 0]], 0.015, M), 0, 0, 0));
    const L = G(); L.position.set(0.3, 1.32, 0);
    L.add(at(box(0.18, 0.02, 0.18, M), 0, 0.12, 0)); L.add(at(cone(0.14, 0.1, M, 4), 0, 0.18, 0, 0, P / 4, 0)); L.add(at(cone(0.12, 0.08, snow(), 4), 0, 0.2, 0, 0, P / 4, 0));
    L.add(at(box(0.15, 0.2, 0.15, glass('#fff2c8', 0.35)), 0, 0.01, 0)); L.add(at(sc(sph(0.05, GLOW('#ffd88a', 3)), 1, 1.5, 1), 0, 0.01, 0));
    L.add(at(box(0.18, 0.02, 0.18, M), 0, -0.1, 0));
    for (let k = 0; k < 8; k++) { const a = k * P / 4; L.add(at(cone(0.012, 0.06 + (k % 3) * 0.03, glass('#cfefff', 0.8), 6), Math.cos(a) * 0.08, -0.15 - (k % 3) * 0.015, Math.sin(a) * 0.08, P)); }
    g.add(L);
    g.add(at(ring(0.1, 0.03, S('#2f6a3a', 0.8)), 0, 1.05, 0.03)); g.add(at(heart(0.02, GL('#e8384a')), 0, 0.98, 0.06)); return g;
  });
  add('f', 'sf_sleigh', () => {   // Sleigh Bench
    const g = G(), R = GL('#c8283a'), Au = GOLD();
    [-0.28, 0.28].forEach((z) => g.add(tube([[-0.62, 0.02, z], [-0.2, 0.0, z], [0.5, 0.0, z], [0.72, 0.12, z], [0.7, 0.3, z], [0.58, 0.32, z]], 0.02, Au, 40)));
    [-0.4, 0, 0.4].forEach((x) => [-0.28, 0.28].forEach((z) => g.add(at(cyl(0.015, 0.015, 0.2, Au, 8), x, 0.11, z))));
    g.add(at(box(1.1, 0.12, 0.62, R), -0.02, 0.27, 0));
    g.add(at(box(0.98, 0.07, 0.54, FAB('#f4ecdc')), -0.02, 0.36, 0));
    g.add(at(box(0.12, 0.5, 0.62, R), -0.55, 0.5, 0, 0, 0, 0.18)); g.add(at(cyl(0.06, 0.06, 0.62, R, 20), -0.6, 0.78, 0, P / 2, 0, 0));
    g.add(at(box(0.1, 0.22, 0.62, R), 0.52, 0.42, 0, 0, 0, -0.3)); g.add(at(cyl(0.045, 0.045, 0.62, R, 20), 0.58, 0.54, 0, P / 2, 0, 0));
    [-0.3, 0.3].forEach((z) => g.add(at(ring(0.06, 0.012, Au), -0.62, 0.78, z)));
    g.add(at(box(1.12, 0.02, 0.02, Au), -0.02, 0.33, 0.31)); g.add(at(sc(sph(0.12, FAB('#2f6a3a')), 1, 0.7, 1), 0.2, 0.43, 0.1)); return g;
  });
  add('p', 'sf_snowman', () => {   // Snowman Topiary
    const g = Ze('cream', 0.8), t = g.userData.top, W = snow(), C = S('#1a1a1a', 0.4);
    g.add(at(sph(0.15, W), 0, t + 0.12, 0)); g.add(at(sph(0.11, W), 0, t + 0.33, 0)); g.add(at(sph(0.08, W), 0, t + 0.49, 0));
    [-1, 1].forEach((s) => { g.add(at(sph(0.012, C, 8, 6), s * 0.028, t + 0.51, 0.07)); g.add(tube([[s * 0.1, t + 0.35, 0], [s * 0.2, t + 0.42, 0], [s * 0.25, t + 0.48, 0.02]], 0.008, S('#5a3a1e'))); });
    [0.38, 0.32, 0.26].forEach((y) => g.add(at(sph(0.012, C, 8, 6), 0, t + y, 0.105)));
    g.add(at(cone(0.016, 0.08, S('#f08a20', 0.5), 10), 0, t + 0.49, 0.11, P / 2));
    g.add(at(ring(0.075, 0.022, FAB('#c8283a')), 0, t + 0.42, 0, P / 2)); g.add(at(box(0.04, 0.12, 0.02, FAB('#c8283a')), 0.05, t + 0.36, 0.07, 0, 0, 0.2));
    g.add(at(cyl(0.06, 0.06, 0.09, C), 0, t + 0.6, 0)); g.add(at(cyl(0.09, 0.09, 0.012, C), 0, t + 0.555, 0)); g.add(at(cyl(0.061, 0.061, 0.02, GL('#c8283a')), 0, t + 0.58, 0)); return g;
  });
  add('p', 'sf_mint', () => {   // Peppermint Planter
    const g = Ze('cream', 0.9), t = g.userData.top, R = GL('#d8283a');
    const sp = []; for (let k = 0; k <= 60; k++) { const a = k / 60 * P * 6, y = 0.03 + k / 60 * 0.28; sp.push([Math.cos(a) * (0.17 + y * 0.32), y, Math.sin(a) * (0.17 + y * 0.32)]); } g.add(tube(sp, 0.014, R, 120));
    g.add(leaves(3, { n: 6, len: 0.18, kind: 'fern', up: 0.02 })); g.children[g.children.length - 1].position.y = t;
    [[-0.07, 0.03, 0.4], [0.08, -0.04, 0.34], [0, 0.07, 0.46]].forEach(([x, z, h], i) => {
      const pts = [[x, t, z], [x, t + h * 0.8, z], [x + 0.03, t + h, z], [x + 0.08, t + h * 0.92, z]];
      g.add(tube(pts, 0.016, GL('#ffffff'))); for (let k = 0; k < 6; k++) g.add(at(ring(0.017, 0.006, R), x, t + 0.04 + k * h * 0.13, z, P / 2 - 0.3));
    });
    [[0.12, 0.08], [-0.1, -0.1]].forEach(([x, z]) => { const c = G(at(sc(sph(0.04, GL('#ffffff')), 1, 0.4, 1), 0, 0, 0)); for (let k = 0; k < 4; k++) c.add(at(sc(sph(0.02, R, 8, 6), 1.8, 0.3, 0.5), Math.cos(k * P / 2) * 0.02, 0.008, Math.sin(k * P / 2) * 0.02, 0, -k * P / 2, 0)); c.position.set(x, t + 0.015, z); g.add(c); });
    return g;
  });
  add('p', 'sf_gnome', () => {   // free: Snow Gnome
    const g = G(); g.add(at(sc(half(0.2, snow()), 1, 0.3, 1), 0, 0, 0));
    g.add(at(cone(0.11, 0.22, FAB('#5a7aa8')), 0, 0.15, 0));
    g.add(at(sc(sph(0.09, S('#ffffff', 0.9)), 1, 1.3, 0.8), 0, 0.17, 0.05));
    g.add(at(sph(0.035, S('#f0a8a0', 0.5)), 0, 0.27, 0.08));
    g.add(at(cone(0.1, 0.3, FAB('#c8283a')), 0, 0.42, -0.01, -0.12)); g.add(at(sph(0.035, snow()), 0, 0.57, -0.04));
    g.add(at(ring(0.09, 0.02, FAB('#f4ecdc')), 0, 0.28, 0, P / 2)); return g;
  });

  /* =================== Season 2: Moonlit Masquerade =================== */
  add('f', 'mm_clock', () => {   // golden reward: Starfall Clock
    const g = G(), N = GL('#1d2a5a'), Au = GOLD();
    g.add(at(box(0.62, 0.12, 0.38, N), 0, 0.06, 0)); g.add(at(box(0.5, 1.2, 0.3, N), 0, 0.72, 0));
    g.add(at(box(0.36, 0.7, 0.01, glass('#b8c8ff', 0.3)), 0, 0.68, 0.156));
    g.add(tube([[0, 1.08, 0.13], [0, 0.55, 0.13]], 0.008, Au)); g.add(at(cyl(0.07, 0.07, 0.015, Au, 28), 0, 0.5, 0.13, P / 2));
    g.add(at(ring(0.05, 0.012, GLOW('#ffe9a0', 1.5), P * 1.2), 0, 0.5, 0.142, 0, 0, 0.6));
    g.add(at(box(0.6, 0.48, 0.36, N), 0, 1.56, 0));
    g.add(at(cyl(0.3, 0.3, 0.36, N, 32), 0, 1.8, 0, P / 2, 0, 0)); g.add(at(cyl(0.3, 0.3, 0.06, Au, 32), 0, 1.8, 0, P / 2, 0, 0));
    g.add(at(cyl(0.19, 0.19, 0.02, GL('#f6eedc'), 40), 0, 1.6, 0.18, P / 2)); g.add(at(ring(0.19, 0.016, Au), 0, 1.6, 0.19));
    for (let k = 0; k < 12; k++) { const a = k * P / 6; g.add(at(box(0.012, 0.03, 0.006, S('#1d1027')), Math.sin(a) * 0.155, 1.6 + Math.cos(a) * 0.155, 0.195, 0, 0, -a)); }
    g.add(at(box(0.012, 0.13, 0.008, Au), 0.03, 1.65, 0.2, 0, 0, -0.5)); g.add(at(box(0.01, 0.1, 0.008, Au), -0.02, 1.62, 0.2, 0, 0, 0.9));
    for (let k = 0; k < 9; k++) { const x = -0.2 + (k % 3) * 0.2, y = 0.25 + Math.floor(k / 3) * 0.4 + (k % 2) * 0.1; g.add(at(octa(0.022), x, y + 0.2, 0.16)); }
    g.add(at(sph(0.05, Au), 0, 2.13, 0)); return g;
  });
  add('p', 'mm_moth', () => {   // pet: Midnight Moth on a twig
    const g = Ze('purple', 0.75), t = g.userData.top;
    g.add(tube([[0, t, 0], [0.02, t + 0.18, 0], [-0.03, t + 0.32, 0.02], [0.02, t + 0.4, 0]], 0.014, on('#8a6a5a')));
    const m = G(); m.position.set(0.02, t + 0.42, 0.02);
    m.add(at(sc(sph(0.04, FAB('#3a2a5a')), 0.8, 1.6, 0.8), 0, 0.02, 0)); m.add(at(sph(0.035, FAB('#4a3a6a')), 0, 0.1, 0.01));
    [-1, 1].forEach((s) => {
      m.add(at(sc(sph(0.13, GL('#6a3ab8')), 1, 0.08, 0.8), s * 0.12, 0.06, 0, 0.2, s * 0.25, s * 0.35));
      m.add(at(sc(sph(0.1, GL('#4a2a98')), 1, 0.08, 0.7), s * 0.1, -0.04, 0.01, 0.2, -s * 0.2, -s * 0.35));
      m.add(at(sph(0.025, GLOW('#ffd860', 1.4), 12, 8), s * 0.15, 0.08, 0.035)); m.add(at(sph(0.012, S('#1d1027'), 8, 6), s * 0.15, 0.085, 0.05));
      m.add(tube([[s * 0.015, 0.13, 0.02], [s * 0.05, 0.2, 0.04], [s * 0.08, 0.22, 0.03]], 0.004, S('#c8b8e8'))); m.add(at(sph(0.006, GLOW('#ffe08a', 2), 8, 6), s * 0.035, 0.105, 0.04));
    });
    g.add(m); return g;
  }, { big: 1.1 });
  add('p', 'mm_mask', () => {   // Mask Stand
    const g = G(), Au = GOLD(); g.add(cyl(0.12, 0.14, 0.03, Au)); g.add(at(cyl(0.012, 0.012, 0.42, Au), 0, 0.22, 0));
    const k = G(); k.position.set(0, 0.46, 0.02); const P2 = GL('#5a2a9a');
    [-1, 1].forEach((s) => { k.add(at(sc(sph(0.09, P2), 1, 0.7, 0.35), s * 0.075, 0, 0, 0, 0, s * 0.25)); k.add(at(sc(sph(0.032, S('#120a18', 0.3), 12, 8), 1.3, 0.8, 0.5), s * 0.07, 0.005, 0.03)); k.add(at(sc(ring(0.085, 0.008, Au), 1, 0.72, 1), s * 0.075, 0, 0.01, 0, 0, s * 0.25)); });
    k.add(at(sph(0.012, GLOW('#ff7ad9', 1.5), 8, 6), 0, 0.04, 0.03));
    ['#c39bff', '#ffd23f', '#ff7ad9'].forEach((c, i) => { const f = me('fern', 0.24, 0.07, 0.4, 0.15, c); f.position.set(0.12, 0.04, -0.01); f.rotation.set(0, 0, -0.5 + i * 0.35); k.add(f); });
    g.add(k); return g;
  });
  add('f', 'mm_candle', () => {   // Moon Candelabra
    const g = G(), Au = GOLD();
    g.add(lathe([[0, 0], [0.16, 0], [0.17, 0.03], [0.05, 0.08], [0.035, 0.7], [0.06, 0.74], [0, 0.75]], Au, 28));
    [-1, 1].forEach((s) => g.add(tube([[0, 0.55, 0], [s * 0.12, 0.58, 0], [s * 0.22, 0.68, 0], [s * 0.22, 0.75, 0]], 0.014, Au)));
    [[-0.22, 0.75], [0, 0.75], [0.22, 0.75]].forEach(([x, y], i) => { const h = i === 1 ? 0.24 : 0.18; g.add(at(cyl(0.035, 0.04, 0.025, Au), x, y, 0)); g.add(at(cyl(0.025, 0.025, h, GL('#f4ecdc')), x, y + h / 2, 0)); g.add(at(sc(sph(0.02, GLOW('#ffc860', 3), 10, 8), 1, 1.8, 1), x, y + h + 0.03, 0)); });
    g.add(at(ring(0.1, 0.02, GLOW('#ffe9a0', 1.2), P * 1.25), 0, 1.15, 0, 0, 0, 0.9)); return g;
  });
  add('f', 'mm_chaise', () => {   // Velvet Chaise
    const g = G(), V = FAB('#4a1a6a'), Au = GOLD();
    [[-0.6, -0.25], [-0.6, 0.25], [0.6, -0.25], [0.6, 0.25]].forEach(([x, z]) => g.add(at(cone(0.03, 0.18, Au, 10), x, 0.09, z, P)));
    g.add(at(box(1.35, 0.14, 0.6, V), 0, 0.25, 0)); g.add(at(box(1.2, 0.1, 0.5, FAB('#6a2a8a')), 0.05, 0.36, 0));
    g.add(at(box(0.14, 0.42, 0.6, V), -0.62, 0.48, 0, 0, 0, 0.22)); g.add(at(cyl(0.1, 0.1, 0.62, V, 24), -0.72, 0.7, 0, P / 2));
    [-0.31, 0.31].forEach((z) => g.add(at(cyl(0.1, 0.1, 0.01, Au, 24), -0.72, 0.7, z, P / 2)));
    g.add(at(sc(sph(0.14, FAB('#d8b04a')), 1, 0.55, 0.9), -0.4, 0.47, 0)); g.add(at(box(1.36, 0.02, 0.02, Au), 0, 0.18, 0.3)); return g;
  });
  add('p', 'mm_fern', () => {   // Starlight Fern
    const g = Ze('purple', 0.85), t = g.userData.top;
    const f = leaves(11, { n: 9, len: 0.36, w: 0.12, kind: 'fern', spread: 0.9, tint: '#5aa0a8' }); f.position.y = t; g.add(f);
    const r0 = rnd(5); for (let k = 0; k < 9; k++) { const a = k * 2.4, rr = 0.16 + r0() * 0.12; g.add(at(octa(0.018), Math.cos(a) * rr, t + 0.16 + r0() * 0.18, Math.sin(a) * rr)); } return g;
  });
  add('p', 'mm_rose', () => {   // Firework Rose
    const g = Ze('terra', 0.8), t = g.userData.top;
    g.add(tube([[0, t, 0], [0.01, t + 0.2, 0], [0, t + 0.3, 0]], 0.012, S('#3f7a2e')));
    const lf = leaves(4, { n: 4, len: 0.14, w: 0.09 }); lf.position.y = t + 0.08; g.add(lf);
    const b = ws(0.09, 10, 0.1, '#d81f4a', 0.5, 0.9); b.position.y = t + 0.34; g.add(b);
    const cols = ['#ffd23f', '#ff7ad9', '#7af0ff', '#c39bff'];
    for (let k = 0; k < 14; k++) { const a = k * 2.399, e = -0.2 + (k % 5) * 0.25, d = Kt(Math.cos(a) * Math.cos(e), Math.sin(e) + 0.5, Math.sin(a) * Math.cos(e)).normalize();
      const p0 = [d.x * 0.09, t + 0.34 + d.y * 0.09, d.z * 0.09], p1 = [d.x * 0.24, t + 0.34 + d.y * 0.24, d.z * 0.24];
      g.add(tube([p0, p1], 0.004, GLOW(cols[k % 4], 1.6), 4)); g.add(at(sph(0.014, GLOW(cols[k % 4], 2.4), 8, 6), ...p1)); }
    return g;
  });
  add('p', 'mm_chime', () => {   // free: Silver Wind Chime stand
    const g = G(), M = SILVER(); g.add(cyl(0.12, 0.13, 0.03, S('#3a3a48', 0.6))); g.add(at(cyl(0.012, 0.012, 0.6, M), 0, 0.3, 0));
    g.add(tube([[0, 0.58, 0], [0.12, 0.62, 0], [0.22, 0.6, 0]], 0.01, M));
    const h = G(); h.position.set(0.22, 0.56, 0); h.add(at(cyl(0.07, 0.07, 0.012, M), 0, 0, 0));
    for (let k = 0; k < 5; k++) { const a = k * P * 2 / 5, l = 0.12 + (k % 3) * 0.04; h.add(at(cyl(0.004, 0.004, 0.04, M, 4), Math.cos(a) * 0.05, -0.02, Math.sin(a) * 0.05)); h.add(at(cyl(0.012, 0.012, l, M, 12), Math.cos(a) * 0.05, -0.05 - l / 2, Math.sin(a) * 0.05)); }
    h.add(at(ring(0.03, 0.008, GLOW('#e8e0ff', 1.2), P * 1.3), 0, -0.24, 0, 0, 0, 0.8)); g.add(h); return g;
  });

  /* =================== Season 3: Heartbloom =================== */
  add('f', 'hb_swing', () => {   // golden reward: Rose Arch Swing
    const g = G(), Wt = GL('#f4ecdc'), R = GL('#d81f4a'), Pk = GL('#ff8ab8');
    [-0.75, 0.75].forEach((x) => { g.add(at(cyl(0.035, 0.035, 1.6, Wt), x, 0.8, 0)); g.add(at(cyl(0.08, 0.1, 0.06, Wt), x, 0.03, 0)); });
    g.add(at(ring(0.75, 0.035, Wt, P), 0, 1.6, 0));
    const r0 = rnd(9); for (let k = 0; k < 26; k++) { const a = k / 25 * P, x = Math.cos(a) * 0.75, y = 1.6 + Math.sin(a) * 0.75; g.add(at(sph(0.05 + r0() * 0.02, k % 3 ? R : Pk, 12, 10), x + (r0() - 0.5) * 0.06, y, (r0() - 0.5) * 0.08)); const l = me('broad', 0.1, 0.06, 0.3, 0.3); l.position.set(x, y, 0.05); l.rotation.set(0, 0, a + 1); g.add(l); }
    for (let k = 0; k < 10; k++) { const y = 0.2 + k * 0.13; [-0.75, 0.75].forEach((x, s) => g.add(at(sph(0.04, (k + s) % 2 ? R : Pk, 10, 8), x + 0.04 * Math.sin(k), y, 0.03 * Math.cos(k)))); }
    [-0.3, 0.3].forEach((x) => g.add(at(cyl(0.008, 0.008, 1.3, S('#d8c8a0', 0.9), 6), x, 1.37, 0)));
    g.add(at(box(0.72, 0.04, 0.32, WOOD(1)), 0, 0.72, 0)); g.add(at(sc(heart(0.13, FAB('#ff8ab8')), 1, 1, 0.4), 0, 0.92, -0.08)); return g;
  });
  add('p', 'hb_hog', () => {   // pet: Rosy Hedgehog on a cushion
    const g = G(); g.add(at(sc(sph(0.2, FAB('#ff9ac8')), 1, 0.32, 1), 0, 0.05, 0));
    const h = G(); h.position.y = 0.1; const B = S('#8a5a3a', 0.8), F = S('#f2d2b0', 0.7);
    h.add(at(sc(half(0.15, B), 1, 0.9, 1.1), 0, 0, -0.02));
    const spike = cone(0.012, 0.07, S('#6a4028', 0.8), 6);
    for (let k = 0; k < 70; k++) { const a = k * 2.399, e = Math.asin(k / 70) * 0.95; const d = Kt(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e) * 1.1 - 0.02); if (d.z > 0.75) continue;
      const s2 = spike.clone(); s2.position.copy(d.clone().multiplyScalar(0.15)); s2.lookAt(d.clone().multiplyScalar(0.4)); s2.rotateX(P / 2); h.add(s2); }
    h.add(at(sc(sph(0.08, F), 1, 0.85, 1.2), 0, 0.06, 0.13)); h.add(at(sph(0.018, S('#e05a7a', 0.4), 10, 8), 0, 0.06, 0.23));
    [-1, 1].forEach((s) => { h.add(at(sph(0.014, S('#141414', 0.2), 10, 8), s * 0.04, 0.1, 0.19)); h.add(at(sc(sph(0.025, F), 1, 1, 0.5), s * 0.08, 0.15, 0.1)); h.add(at(sc(sph(0.02, S('#ffb0c8', 0.6)), 1, 0.6, 0.4), s * 0.06, 0.06, 0.2)); });
    const fl = bloom(0.04, '#ff6aa0'); fl.position.set(0.05, 0.17, 0.06); fl.rotation.set(0.5, 0, -0.3); h.add(fl);
    g.add(h); return g;
  }, { big: 1.1 });
  add('p', 'hb_topiary', () => {   // Heart Topiary
    const g = Ze('cream', 0.85), t = g.userData.top, L = S('#3f8a3a', 0.95);
    g.add(at(cyl(0.015, 0.02, 0.2, on('#ffffff')), 0, t + 0.1, 0));
    const hh = sc(heart(0.13, L), 1, 1, 0.55); hh.position.y = t + 0.42; g.add(hh);
    const r0 = rnd(3); for (let k = 0; k < 16; k++) { const x = (r0() - 0.5) * 0.36, y = t + 0.3 + r0() * 0.28; if (Math.abs(x) > 0.2 - (y - t - 0.3) * 0.25 + 0.05) continue; g.add(at(sph(0.016, GL(k % 2 ? '#ff8ab8' : '#ffffff'), 8, 6), x, y, 0.075)); }
    g.add(at(ring(0.09, 0.012, FAB('#ff8ab8')), 0, t + 0.21, 0, P / 2)); return g;
  });
  add('f', 'hb_teacart', () => {   // Rose Tea Cart
    const g = G(), Wt = WOOD(1, '#f8eef0'), Au = GOLD();
    [[-0.32, -0.2], [-0.32, 0.2], [0.32, -0.2], [0.32, 0.2]].forEach(([x, z]) => g.add(at(cyl(0.018, 0.018, 0.78, Au, 10), x, 0.45, z)));
    [-0.2, 0.2].forEach((z) => g.add(at(ring(0.08, 0.02, S('#3a2a2a', 0.5)), -0.32, 0.08, z)));
    g.add(at(box(0.72, 0.03, 0.48, Wt), 0, 0.38, 0)); g.add(at(box(0.72, 0.03, 0.48, Wt), 0, 0.82, 0));
    g.add(tube([[0.32, 0.82, -0.2], [0.44, 0.92, -0.2], [0.44, 0.92, 0.2], [0.32, 0.82, 0.2]], 0.014, Au));
    g.add(at(lathe([[0, 0], [0.09, 0], [0.12, 0.06], [0.11, 0.12], [0.06, 0.16], [0.02, 0.17], [0.025, 0.19], [0, 0.2]], GL('#ff9ac0'), 24), -0.12, 0.835, 0));
    g.add(tube([[-0.02, 0.9, 0], [0.05, 0.94, 0], [0.08, 1.0, 0]], 0.012, GL('#ff9ac0')));
    [[0.16, 0.1], [0.2, -0.12]].forEach(([x, z]) => { g.add(at(lathe([[0, 0], [0.04, 0], [0.055, 0.06], [0, 0.06]], GL('#ffffff'), 18), x, 0.835, z)); g.add(at(cyl(0.07, 0.07, 0.008, GL('#ffffff')), x, 0.84, z)); });
    g.add(at(cyl(0.05, 0.04, 0.12, glass('#e8f8ff', 0.4)), -0.2, 0.46, 0.08)); [0, 1, 2].forEach((k) => g.add(at(sph(0.035, GL('#d81f4a'), 10, 8), -0.2 + (k - 1) * 0.03, 0.56 + (k % 2) * 0.03, 0.08)));
    g.add(at(box(0.3, 0.04, 0.2, FAB('#ffd0e4')), 0.15, 0.415, 0)); return g;
  });
  add('f', 'hb_birdcage', () => {   // Lovebird Cage
    const g = G(), Au = GOLD();
    g.add(lathe([[0, 0], [0.18, 0], [0.18, 0.03], [0.04, 0.06], [0.025, 0.9], [0.06, 0.93], [0, 0.94]], Au, 24));
    const c = G(); c.position.y = 0.94; c.add(at(cyl(0.24, 0.24, 0.03, Au, 32), 0, 0, 0));
    for (let k = 0; k < 14; k++) { const a = k * P * 2 / 14, pts = []; for (let j = 0; j <= 8; j++) { const e = j / 8 * P / 2; pts.push([Math.cos(a) * 0.23 * Math.cos(e), 0.25 + Math.sin(e) * 0.22, Math.sin(a) * 0.23 * Math.cos(e)]); } c.add(tube([[Math.cos(a) * 0.23, 0, Math.sin(a) * 0.23]].concat(pts), 0.005, Au, 16)); }
    c.add(at(ring(0.23, 0.008, Au), 0, 0.25, 0, P / 2)); c.add(at(ring(0.04, 0.008, Au), 0, 0.52, 0));
    c.add(at(cyl(0.008, 0.008, 0.3, WOOD(1), 6), 0, 0.14, 0, 0, 0, P / 2));
    [[-0.07, '#7ad87a'], [0.07, '#ff9a6a']].forEach(([x, col], i) => { const b = G(at(sc(sph(0.045, GL(col)), 1, 0.9, 1.2), 0, 0, 0), at(sph(0.032, GL(i ? '#ffb88a' : '#ffd87a')), 0, 0.045, 0.03), at(cone(0.012, 0.025, S('#f0d0a0'), 8), 0, 0.04, 0.065, P / 2), at(sph(0.007, S('#111'), 6, 4), (i ? -1 : 1) * 0.018, 0.055, 0.05));
      b.position.set(x, 0.19, 0); b.rotation.y = i ? -0.5 : 0.5; c.add(b); });
    c.add(at(heart(0.02, GLOW('#ff6aa0', 1.2)), 0, 0.3, 0)); g.add(c); return g;
  });
  add('p', 'hb_candy', () => {   // Candy Heart Planter
    const g = Ze('purple', 0.85), t = g.userData.top; g.children[0].material = GL('#ff9ac8');
    const cols = ['#ffd0e4', '#c8f0d8', '#fff2a8', '#d8c8ff', '#ffb0c0'];
    for (let k = 0; k < 9; k++) { const a = k * 2.399, r = 0.05 + (k % 3) * 0.05; const hh = sc(heart(0.025, GL(cols[k % 5])), 1, 1, 0.5); hh.position.set(Math.cos(a) * r, t + 0.03 + (k % 2) * 0.02, Math.sin(a) * r); hh.rotation.set(-1.2, a, 0); g.add(hh); }
    [[0, 0, 0.32], [-0.08, 0.05, 0.24], [0.09, -0.04, 0.27]].forEach(([x, z, h], i) => { g.add(tube([[x, t, z], [x, t + h, z]], 0.008, S('#3f7a2e'))); const b = bloom(0.05, ['#ff6aa0', '#ffffff', '#ff9ac8'][i]); b.position.set(x, t + h, z); b.rotation.x = 0.3; g.add(b); });
    return g;
  });
  add('p', 'hb_peony', () => {   // Peony Urn
    const g = G(), St = S('#b8b0a8', 0.8);
    g.add(lathe([[0, 0], [0.12, 0], [0.12, 0.04], [0.06, 0.08], [0.06, 0.16], [0.2, 0.22], [0.24, 0.36], [0.22, 0.38], [0, 0.36]], St, 32));
    g.add(at(disc(0.21, S('#3a2616', 1)), 0, 0.365, 0));
    const lf = leaves(8, { n: 9, len: 0.22, w: 0.12 }); lf.position.y = 0.36; g.add(lf);
    [[0, 0, 0.12, '#ff8ab8'], [-0.12, 0.05, 0.1, '#ffb0d0'], [0.11, -0.06, 0.1, '#ff6aa0'], [0.03, 0.12, 0.09, '#ffd0e4']].forEach(([x, z, r, c]) => { const b = ws(r, 12, 0.14, c, 0.55, 0.85); b.position.set(x, 0.46 + r * 0.6, z); g.add(b); });
    return g;
  });
  add('f', 'hb_mailbox', () => {   // free: Love-Letter Mailbox
    const g = G(), R = GL('#d81f4a');
    g.add(at(box(0.08, 1.0, 0.08, WOOD(1)), 0, 0.5, 0)); g.add(at(box(0.3, 0.03, 0.2, WOOD(1)), 0, 0.99, 0));
    g.add(at(box(0.24, 0.16, 0.36, R), 0, 1.09, 0)); g.add(at(cyl(0.12, 0.12, 0.36, R, 24), 0, 1.17, 0, P / 2));
    g.add(at(cyl(0.12, 0.12, 0.01, GL('#ffd0e4'), 24), 0, 1.12, 0.181, P / 2));
    g.add(at(box(0.012, 0.18, 0.012, GOLD()), 0.13, 1.18, -0.05)); g.add(at(sc(heart(0.04, GL('#ff8ab8')), 1, 1, 0.4), 0.13, 1.29, -0.05, 0, P / 2, 0));
    [0, 1].forEach((k) => g.add(at(box(0.16, 0.1, 0.005, S('#fff8ee', 0.7)), -0.01 + k * 0.03, 1.2 + k * 0.02, 0.17 - k * 0.01, -0.5 - k * 0.2)));
    g.add(at(sc(heart(0.018, R), 1, 1, 0.4), 0, 1.22, 0.19)); g.children.forEach((c, i) => { if (i === 0) { c.scale.y = 0.62; c.position.y = 0.31; } else c.position.y -= 0.38; }); return g;
  });

  /* =================== Season 4: Spring Awakening =================== */
  add('f', 'sa_carousel', () => {   // golden reward: Blossom Carousel
    const g = G(), Au = GOLD(), cols = ['#ffd0e4', '#fff2a8', '#c8f0d8', '#d8c8ff'];
    g.add(cyl(0.8, 0.82, 0.12, GL('#f4ecdc'), 48)); g.add(at(ring(0.8, 0.025, Au), 0, 0.12, 0, P / 2));
    g.add(at(cyl(0.06, 0.06, 1.6, Au, 16), 0, 0.9, 0));
    for (let k = 0; k < 8; k++) g.add(at(cone(0.86, 0.42, GL(cols[k % 4]), 3), 0, 1.86, 0, 0, k * P / 4, 0));
    g.add(at(cone(0.86, 0.42, GL('#ffd0e4'), 40), 0, 1.85, 0)); g.add(at(sph(0.07, Au), 0, 2.1, 0));
    for (let k = 0; k < 16; k++) { const a = k * P / 8; g.add(at(sc(sph(0.08, GL(cols[k % 4])), 1, 0.6, 1), Math.cos(a) * 0.82, 1.62, Math.sin(a) * 0.82)); if (k % 2) { const b = bloom(0.05, '#ff8ab8'); b.position.set(Math.cos(a) * 0.86, 1.66, Math.sin(a) * 0.86); b.rotation.set(0, -a, 1.2); g.add(b); } }
    for (let k = 0; k < 4; k++) { const a = k * P / 2 + P / 4, x = Math.cos(a) * 0.55, z = Math.sin(a) * 0.55;
      g.add(at(cyl(0.02, 0.02, 1.5, Au, 10), x, 0.86, z));
      const an = G(); an.position.set(x, 0.55 + (k % 2) * 0.12, z); an.rotation.y = -a + P / 2; const c = GL(['#ffffff', '#fff2a8', '#ffd0e4', '#c8f0d8'][k]);
      an.add(at(sc(sph(0.12, c), 1.4, 0.9, 0.9), 0, 0, 0)); an.add(at(sph(0.08, c), 0.14, 0.1, 0));
      if (k % 2) { an.add(at(cone(0.03, 0.06, GL('#f0a020'), 8), 0.22, 0.09, 0, 0, 0, -P / 2)); } else { an.add(at(sc(sph(0.03, c), 0.6, 2.2, 0.8), 0.12, 0.22, 0.03)); an.add(at(sc(sph(0.03, c), 0.6, 2.2, 0.8), 0.15, 0.22, -0.03)); }
      an.add(at(sph(0.012, S('#111'), 6, 4), 0.2, 0.12, 0.04)); g.add(an); }
    return g;
  });
  add('p', 'sa_bunny', () => {   // pet: Clover Bunny
    const g = G(); g.add(at(sc(half(0.22, S('#5aa83a', 0.9)), 1, 0.18, 1), 0, 0, 0));
    for (let k = 0; k < 12; k++) { const a = k * 2.399, r = 0.1 + (k % 3) * 0.04; const c = G(); [0, 1, 2].forEach((j) => c.add(at(sc(heart(0.014, S('#4ab83a', 0.6)), 1, 1, 0.4), Math.cos(j * 2.1) * 0.016, 0, Math.sin(j * 2.1) * 0.016, -P / 2, j * 2.1, 0))); c.position.set(Math.cos(a) * r, 0.04, Math.sin(a) * r); g.add(c); }
    const W = S('#f8f2ea', 0.85), Pk = S('#ffb0c0', 0.6), b = G(); b.position.y = 0.04;
    b.add(at(sc(sph(0.12, W), 1, 0.95, 1.15), 0, 0.1, -0.02)); b.add(at(sph(0.085, W), 0, 0.25, 0.07));
    [-1, 1].forEach((s) => { b.add(at(sc(sph(0.04, W), 0.6, 2.2, 0.5), s * 0.04, 0.39, 0.04, -0.2, 0, s * 0.18)); b.add(at(sc(sph(0.028, Pk), 0.45, 1.9, 0.3), s * 0.04, 0.39, 0.055, -0.2, 0, s * 0.18));
      b.add(at(sph(0.014, S('#1a1a1a', 0.2), 10, 8), s * 0.035, 0.27, 0.145)); b.add(at(sc(sph(0.035, W), 1.2, 0.6, 1.4), s * 0.07, 0.01, 0.06)); });
    b.add(at(sph(0.012, Pk, 8, 6), 0, 0.245, 0.155)); b.add(at(sph(0.04, S('#ffffff', 0.95)), 0, 0.08, -0.14));
    const cl = G(); [0, 1, 2, 3].forEach((j) => cl.add(at(sc(heart(0.016, S('#3ac04a', 0.5)), 1, 1, 0.4), Math.cos(j * P / 2) * 0.017, 0, Math.sin(j * P / 2) * 0.017, -P / 2, j * P / 2, 0))); cl.position.set(0.06, 0.33, 0.1); cl.rotation.z = -0.4; b.add(cl);
    g.add(b); return g;
  }, { big: 1.1 });
  add('f', 'sa_birdbath', () => {   // Birdbath
    const g = G(), St = S('#c8c0b4', 0.8);
    g.add(lathe([[0, 0], [0.22, 0], [0.22, 0.05], [0.1, 0.1], [0.07, 0.5], [0.12, 0.62], [0.36, 0.68], [0.38, 0.74], [0.34, 0.75], [0, 0.7]], St, 36));
    g.add(at(disc(0.33, GL('#9ad8f0')), 0, 0.73, 0));
    const b = G(at(sc(sph(0.05, S('#8a6a4a', 0.6)), 1.3, 0.9, 1), 0, 0, 0), at(sph(0.035, S('#8a6a4a', 0.6)), 0.05, 0.04, 0), at(sc(sph(0.03, S('#e8603a', 0.5)), 1, 1, 1), 0.04, 0.0, 0), at(cone(0.01, 0.025, S('#f0c040'), 8), 0.085, 0.04, 0, 0, 0, -P / 2));
    b.position.set(0.28, 0.79, 0.12); b.rotation.y = -0.6; g.add(b); return g;
  });
  add('f', 'sa_barrow', () => {   // Tulip Wheelbarrow
    const g = G(), Wd = WOOD(2), Mt = A.metal('#6a7a6a', 0.4);
    g.add(at(box(0.62, 0.05, 0.44, Wd), 0, 0.32, 0, 0, 0, 0.06)); [-0.22, 0.22].forEach((z) => g.add(at(box(0.62, 0.18, 0.03, Wd), 0, 0.42, z, 0, 0, 0.06)));
    g.add(at(box(0.03, 0.18, 0.44, Wd), 0.3, 0.44, 0, 0, 0, 0.3)); g.add(at(box(0.03, 0.18, 0.44, Wd), -0.3, 0.4, 0, 0, 0, -0.3));
    g.add(at(ring(0.14, 0.03, S('#2a2a2a', 0.6)), 0.42, 0.15, 0)); g.add(at(cyl(0.12, 0.12, 0.04, Mt, 20), 0.42, 0.15, 0, P / 2));
    [-0.18, 0.18].forEach((z) => { g.add(tube([[0.38, 0.22, z], [-0.1, 0.32, z], [-0.62, 0.42, z]], 0.018, Wd)); g.add(at(cyl(0.015, 0.015, 0.28, Wd, 8), -0.2, 0.18, z)); });
    g.add(at(box(0.56, 0.05, 0.38, S('#3a2616', 1)), 0, 0.46, 0, 0, 0, 0.06));
    const cols = ['#ff4a5a', '#ffd23f', '#ff8ab8', '#c39bff', '#ffffff', '#ff8a3a'];
    for (let k = 0; k < 14; k++) { const x = -0.22 + (k % 5) * 0.11, z = -0.14 + Math.floor(k / 5) * 0.14, h = 0.18 + (k % 3) * 0.05; g.add(tube([[x, 0.47, z], [x, 0.47 + h, z]], 0.008, S('#3f8a2e'), 4)); g.add(at(sc(sph(0.032, GL(cols[k % 6]), 12, 10), 1, 1.35, 1), x, 0.5 + h, z)); const l = me('broad', 0.1, 0.05, 0.2, 0.2); l.position.set(x, 0.48, z); l.rotation.set(0.3, k, 0); g.add(l); }
    return g;
  });
  add('p', 'sa_skep', () => {   // Bee Skep
    const g = G(), Sw = S('#d8a850', 0.85); g.add(at(cyl(0.22, 0.24, 0.04, WOOD(1)), 0, 0.02, 0));
    for (let k = 0; k < 7; k++) { const e = k / 7 * P / 2, r = Math.cos(e) * 0.17; g.add(at(ring(r, 0.028, Sw), 0, 0.06 + Math.sin(e) * 0.3, 0, P / 2)); }
    g.add(at(sc(half(0.17, Sw), 1, 2.1, 1), 0, 0.04, 0)); g.add(at(sc(sph(0.035, S('#2a1a0a', 0.9)), 1, 0.7, 0.4), 0, 0.08, 0.16));
    [[0.2, 0.34, 0.1], [-0.18, 0.26, 0.16], [0.06, 0.46, 0.14]].forEach(([x, y, z], i) => { const b = G(at(sc(sph(0.025, S('#ffd23f', 0.4)), 1.4, 1, 1), 0, 0, 0), at(sc(ring(0.016, 0.006, S('#1a1a1a')), 1, 1, 1.2), 0, 0, 0, 0, P / 2, 0));
      [-1, 1].forEach((s) => b.add(at(sc(sph(0.02, glass('#ffffff', 0.6)), 1, 0.2, 0.6), 0, 0.02, s * 0.02, s * 0.4))); b.position.set(x, y, z); b.rotation.y = i; g.add(b); });
    const fl = bloom(0.04, '#ffffff'); fl.position.set(0.12, 0.05, 0.14); g.add(fl); return g;
  });
  add('p', 'sa_nest', () => {   // Pastel Egg Nest
    const g = G(), Tw = S('#8a6a4a', 0.9);
    g.add(at(sc(ring(0.15, 0.06, Tw), 1, 1, 0.6), 0, 0.05, 0, P / 2)); g.add(at(sc(sph(0.13, S('#6a4a2a', 1)), 1, 0.25, 1), 0, 0.03, 0));
    const r0 = rnd(4); for (let k = 0; k < 14; k++) { const a = r0() * P * 2, a2 = a + 0.8; g.add(tube([[Math.cos(a) * 0.17, 0.04 + r0() * 0.05, Math.sin(a) * 0.17], [Math.cos(a2) * 0.2, 0.06 + r0() * 0.05, Math.sin(a2) * 0.2]], 0.006, Tw, 4)); }
    [['#bfe8ff', -0.05, 0.02], ['#ffd0e4', 0.05, -0.02], ['#fff2a8', 0.0, 0.07], ['#c8f0d8', 0.06, 0.06]].forEach(([c, x, z]) => g.add(at(sc(sph(0.045, GL(c)), 0.85, 1.15, 0.85), x, 0.09, z, 0.3, 0, (x > 0 ? -1 : 1) * 0.3)));
    return g;
  });
  add('p', 'sa_cherry', () => {   // Cherry Sapling
    const g = Ze('cream', 0.85), t = g.userData.top, B = on('#a8786a');
    g.add(tube([[0, t, 0], [0.02, t + 0.2, 0], [-0.02, t + 0.38, 0.01]], 0.018, B));
    [[0.14, 0.5, 0.05], [-0.15, 0.48, -0.03], [0.02, 0.58, -0.1], [-0.04, 0.52, 0.13]].forEach(([x, y, z]) => g.add(tube([[0, t + 0.3, 0], [x * 0.6, t + y - 0.06, z * 0.6], [x, t + y, z]], 0.009, B)));
    const r0 = rnd(12); for (let k = 0; k < 11; k++) { const b = ws(0.07 + r0() * 0.03, 8, 0.12, k % 3 ? '#ffc8dc' : '#ffffff', 0.6, 0.9); b.position.set((r0() - 0.5) * 0.34, t + 0.44 + r0() * 0.2, (r0() - 0.5) * 0.3); g.add(b); }
    return g;
  });
  add('f', 'sa_nestbox', () => {   // free: Robin Nest Box
    const g = G(), Wd = WOOD(1, '#d8c8a8');
    g.add(at(box(0.07, 1.1, 0.07, WOOD(2)), 0, 0.55, 0));
    g.add(at(box(0.24, 0.3, 0.22, GL('#9ad0b8')), 0, 1.25, 0));
    [-1, 1].forEach((s) => g.add(at(box(0.18, 0.02, 0.28, Wd), s * 0.08, 1.45, 0, 0, 0, -s * 0.6)));
    g.add(at(cyl(0.04, 0.04, 0.01, S('#2a1a0a', 1), 20), 0, 1.28, 0.111, P / 2)); g.add(at(cyl(0.008, 0.008, 0.07, Wd, 6), 0, 1.2, 0.14, P / 2));
    const r = G(at(sc(sph(0.05, S('#7a6a5a', 0.6)), 1.3, 0.95, 1), 0, 0, 0), at(sph(0.034, S('#7a6a5a', 0.6)), 0.05, 0.04, 0), at(sc(sph(0.035, S('#e8603a', 0.5)), 0.9, 1, 1), 0.035, -0.005, 0), at(cone(0.008, 0.022, S('#f0c040'), 8), 0.085, 0.04, 0, 0, 0, -P / 2));
    r.position.set(0.0, 1.55, 0.02); r.rotation.y = -1.2; g.add(r);
    const b = bloom(0.035, '#ffd0e4'); b.position.set(0.12, 1.12, 0.12); b.rotation.x = 1.2; g.add(b); g.children.forEach((c, i) => { if (i === 0) { c.scale.y = 0.65; c.position.y = 0.36; } else c.position.y -= 0.38; }); return g;
  });

  /* =================== 3D models from files (.glb) ===================
     A small loader that turns a .glb file into a mesh built with the greenhouse's own 3D engine.
     Models made in Tripo (or Blender etc.) go in the models/ folder. */
  const BufferGeometry = Object.getPrototypeOf(pt.prototype).constructor;
  async function loadGLB(url, height) {
    let res = await fetch(url).catch(() => null);
    if (!res || !res.ok) res = await fetch(url.replace(/\.glb$/, '.wasm'));   // the web preview can't host .glb files, so it keeps a copy under another name
    const buf = await res.arrayBuffer(); const dv = new DataView(buf);
    if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('not a glb');
    let off = 12, json = null, bin = null;
    while (off < buf.byteLength) { const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true); const body = buf.slice(off + 8, off + 8 + len);
      if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(body)); else if (type === 0x004e4942) bin = body; off += 8 + len; }
    const view = (i) => { const bv = json.bufferViews[i]; return bin.slice(bv.byteOffset || 0, (bv.byteOffset || 0) + bv.byteLength); };
    const acc = (i) => { const a = json.accessors[i], n = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type]; const raw = view(a.bufferView), o = a.byteOffset || 0;
      const C = { 5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array, 5121: Uint8Array }[a.componentType]; const sz = C.BYTES_PER_ELEMENT;
      const stride = json.bufferViews[a.bufferView].byteStride || n * sz;
      if (stride === n * sz) return { arr: new C(raw.slice(o, o + a.count * n * sz)), n };
      const out = new C(a.count * n), src = new DataView(raw), get = { 5126: 'getFloat32', 5125: 'getUint32', 5123: 'getUint16', 5121: 'getUint8' }[a.componentType];   // interleaved data
      for (let v = 0; v < a.count; v++) for (let c = 0; c < n; c++) out[v * n + c] = src[get](o + v * stride + c * sz, true);
      return { arr: out, n }; };
    const prim = json.meshes[0].primitives[0], geo = new BufferGeometry();
    const P0 = acc(prim.attributes.POSITION); geo.setAttribute('position', new (new pt(1, 1, 1).getAttribute('position').constructor)(P0.arr, 3));
    const AttrC = geo.getAttribute('position').constructor;
    if (prim.attributes.NORMAL !== undefined) geo.setAttribute('normal', new AttrC(acc(prim.attributes.NORMAL).arr, 3)); else geo.computeVertexNormals();
    if (prim.attributes.TEXCOORD_0 !== undefined) geo.setAttribute('uv', new AttrC(acc(prim.attributes.TEXCOORD_0).arr, 2));
    if (prim.indices !== undefined) geo.setIndex(Array.from(acc(prim.indices).arr));
    // stand it on the ground, centred, at the wanted height
    geo.computeBoundingBox(); const b = geo.boundingBox; const k = height / (b.max.y - b.min.y);
    geo.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2); geo.scale(k, k, k);
    const mat = new rt({ roughness: 0.85, metalness: 0 });
    const mi = json.materials && json.materials[prim.material]; const ti = mi && mi.pbrMetallicRoughness && mi.pbrMetallicRoughness.baseColorTexture;
    if (ti) { const img = json.images[json.textures[ti.index].source]; const blob = new Blob([view(img.bufferView)], { type: img.mimeType });
      const bmp = await createImageBitmap(blob, { imageOrientation: 'none' }); const bg = K3.scene && K3.scene.background;
      const TexC = bg && bg.isTexture ? bg.constructor : null;
      if (TexC) { const t = new TexC(bmp); t.flipY = false; t.colorSpace = 'srgb'; t.anisotropy = 4; t.needsUpdate = true; mat.map = t; } }
    return T(geo, mat, { cast: true, recv: false });
  }
  // The Snowy Owlet: the Tripo model perched on the birch log. Until the file has loaded (or if it can't load) the hand-built owl shows instead.
  const owlProc = re.sf_owl; let owlMesh = null; const owlWait = [];
  re.sf_owl = () => { const g = owlProc(); const o = g.children[g.children.length - 1];
    if (owlMesh) { const m = owlMesh.clone(); m.position.copy(o.position); m.rotation.y = -1.2; g.remove(o); g.add(m); } else owlWait.push([g, o]);
    return g; };
  loadGLB('models/sf_owl.glb', 0.5).then((m) => { owlMesh = m; owlWait.splice(0).forEach(([g, o]) => { const c = m.clone(); c.position.copy(o.position); c.rotation.y = -1.2; g.remove(o); g.add(c); }); window.__owlReady = 1; })
    .catch((e) => { owlWait.length = 0; window.__owlReady = -1; console.warn('owl model', e); });
})();
