/* Witch's Greenhouse audio: the "Witchy Magic" sound effects and the background music tracks.
   Everything is synthesised live with Web Audio, so there are no sound files to load. */
(function () {
  'use strict';
  let AC = null, OUT = null, SFX = null, MUS = null, VERB = null;
  const A = window.GHAudio = {
    sfxVol: 0.9, musicVol: 0.45,
    ctx() {
      if (AC) { if (AC.state !== 'running' && AC.state !== 'closed') { try { AC.resume(); } catch (e) {} } return AC; }   // iPhone leaves it 'suspended' or 'interrupted' after the app was in the background
      try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
      OUT = AC.createGain(); OUT.gain.value = 1; OUT.connect(AC.destination);
      SFX = AC.createGain(); SFX.gain.value = A.sfxVol; SFX.connect(OUT);
      MUS = AC.createGain(); MUS.gain.value = A.musicVol; MUS.connect(OUT);
      const len = AC.sampleRate * 2.2, ir = AC.createBuffer(2, len, AC.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
      VERB = AC.createConvolver(); VERB.buffer = ir; const vg = AC.createGain(); vg.gain.value = 0.35; VERB.connect(vg); vg.connect(OUT);
      return AC;
    },
    setSfxVolume(v) { A.sfxVol = v; if (SFX) SFX.gain.value = v; },
    setMusicVolume(v) { A.musicVol = v; if (MUS) MUS.gain.setTargetAtTime(v, AC.currentTime, 0.1); }
  };
  const N = (s) => 440 * Math.pow(2, (s - 9) / 12); // semitones from middle C
  const up = (f, k) => f * Math.pow(2, k / 12);
  function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  function route(node, bus, wet) { node.connect(bus); if (wet) { const s = AC.createGain(); s.gain.value = wet; node.connect(s); s.connect(VERB); } }
  // instruments: (bus, t = absolute start time)
  function osc(bus, t, f, dur, type, vol, wet = 0, f2) {
    const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    env(g, t, 0.01, vol, dur); o.connect(g); route(g, bus, wet); o.start(t); o.stop(t + dur + 0.05);
  }
  function bell(bus, t, f, dur, vol, wet = 0.5, ratio = 3.5, idx = 2.2) {
    const c = AC.createOscillator(), m = AC.createOscillator(), mg = AC.createGain(), g = AC.createGain();
    c.frequency.value = f; m.frequency.value = f * ratio; mg.gain.setValueAtTime(f * idx, t); mg.gain.exponentialRampToValueAtTime(1, t + dur);
    m.connect(mg); mg.connect(c.frequency); env(g, t, 0.004, vol, dur); c.connect(g); route(g, bus, wet);
    c.start(t); m.start(t); c.stop(t + dur + 0.05); m.stop(t + dur + 0.05);
  }
  function pluck(bus, t, f, vol, wet = 0.25, dur = 0.6) {
    const o = AC.createOscillator(), o2 = AC.createOscillator(), fl = AC.createBiquadFilter(), g = AC.createGain(), g2 = AC.createGain();
    o.type = 'triangle'; o2.type = 'sawtooth'; o.frequency.value = f; o2.frequency.value = f * 1.003; g2.gain.value = 0.25;
    o2.connect(g2); g2.connect(fl); o.connect(fl); fl.type = 'lowpass'; fl.frequency.setValueAtTime(f * 8, t); fl.frequency.exponentialRampToValueAtTime(f * 1.2, t + dur);
    env(g, t, 0.003, vol, dur); fl.connect(g); route(g, bus, wet); o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  function noise(bus, t, dur, vol, type = 'lowpass', f0 = 1200, f1 = 120, wet = 0.2) {
    const n = AC.createBufferSource(), b = AC.createBuffer(1, Math.max(1, AC.sampleRate * dur), AC.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    n.buffer = b; const fl = AC.createBiquadFilter(), g = AC.createGain(); fl.type = type; fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(g, t, 0.005, vol, dur); n.connect(fl); fl.connect(g); route(g, bus, wet); n.start(t); n.stop(t + dur);
  }
  function pad(bus, t, freqs, dur, vol, bright = 1400) {
    const fl = AC.createBiquadFilter(), g = AC.createGain(); fl.type = 'lowpass'; fl.frequency.value = bright; fl.Q.value = 0.4;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.8, dur * 0.35)); g.gain.setValueAtTime(vol, t + dur * 0.7); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.4);
    fl.connect(g); route(g, bus, 0.6);
    freqs.forEach((f) => [-6, 6].forEach((dt) => { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; const og = AC.createGain(); og.gain.value = 0.5 / freqs.length; o.connect(og); og.connect(fl); o.start(t); o.stop(t + dur + 0.5); }));
  }
  function bass(bus, t, f, dur, vol) { osc(bus, t, f, dur, 'triangle', vol, 0.05); osc(bus, t, f * 2, dur * 0.5, 'sine', vol * 0.3, 0); }
  function boom(bus, t, vol) { osc(bus, t, 120, 0.5, 'sine', vol, 0.2, 40); noise(bus, t, 0.5, vol * 0.8, 'lowpass', 2400, 90, 0.3); }

  /* ---------- sound effects: Witchy Magic ---------- */
  const T = (w) => AC.currentTime + (w || 0);
  const ok = () => !A.muted && A.ctx();
  A.sfx = {
    open() { if (!ok()) return; noise(SFX, T(), 1.2, 0.05, 'bandpass', 400, 3000, 0.6); [0, 3, 7, 10, 12, 15, 19, 22].forEach((s, i) => pluck(SFX, T(0.15 + i * 0.07), N(s + 9), 0.1, 0.6)); bell(SFX, T(0.8), N(33), 2.2, 0.05, 0.9, 1.41, 1.2); },
    tap() { if (!ok()) return; pluck(SFX, T(), N(33), 0.06, 0.3, 0.3); },
    swap() { if (!ok()) return; noise(SFX, T(), 0.15, 0.05, 'bandpass', 800, 2400, 0.2); pluck(SFX, T(0.02), N(21), 0.07, 0.3, 0.35); },
    match(c) { if (!ok()) return; const b = up(N(9), Math.min((c || 1) - 1, 8) * 2); [0, 3, 7, 12].forEach((s, i) => pluck(SFX, T(i * 0.045), up(b, s), 0.11, 0.45)); },
    special() { if (!ok()) return; noise(SFX, T(), 0.6, 0.08, 'bandpass', 300, 4000, 0.5); [0, 3, 7, 10, 15, 19].forEach((s, i) => bell(SFX, T(0.1 + i * 0.05), N(s + 21), 0.8, 0.04, 0.7, 1.41, 1.5)); },
    boom() { if (!ok()) return; boom(SFX, T(), 0.34); noise(SFX, T(0.05), 0.9, 0.1, 'bandpass', 3000, 200, 0.5); pluck(SFX, T(0.05), N(-3), 0.2, 0.5, 1); },
    // quest claim: two bright chimes on the tap, then a single ding when the reward pops out
    questClaim() { if (!ok()) return; osc(SFX, T(), 880, 0.4, 'triangle', 0.12, 0.3); osc(SFX, T(0.09), 1320, 0.4, 'triangle', 0.12, 0.3); },
    questPop() { if (!ok()) return; osc(SFX, T(), 1320, 0.45, 'triangle', 0.12, 0.35); },
    coin() { if (!ok()) return; bell(SFX, T(), N(36), 0.5, 0.05, 0.5, 2, 1); bell(SFX, T(0.08), N(39), 0.6, 0.05, 0.5, 2, 1); },
    // "Sparkle Coins": coins bursting out of an explosion twinkle up a bright scale instead of clanking like metal
    coinBurst() { if (!ok()) return; [0, 2, 4, 7, 9, 12, 14, 16].forEach((s, i) => bell(SFX, T(i * 0.035 + Math.random() * 0.02), N(36 + s), 0.45, 0.04, 0.7, 4.01, 0.9)); },
    // one coin landing in the counter: a twinkle that climbs the scale as more arrive
    coinClink(i) { if (!ok()) return; const sc = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24]; bell(SFX, T(), N(36 + sc[Math.min(Math.floor(i || 0), sc.length - 1)]), 0.35, 0.045, 0.6, 4.01, 0.8); },
    win() { if (!ok()) return; [0, 3, 7, 10, 12, 15, 19, 24].forEach((s, i) => pluck(SFX, T(i * 0.08), N(s + 9), 0.12, 0.5)); [12, 16, 19, 24].forEach((s, i) => bell(SFX, T(0.7 + i * 0.08), N(s + 21), 1.5, 0.05, 0.8)); },
    bad() { if (!ok()) return; for (let i = 0; i < 4; i++) osc(SFX, T(i * 0.06), N(-10 + i), 0.18, 'sine', 0.08, 0.2, N(-14 + i)); },
    merge(t) { if (!ok()) return; const b = up(N(9), (t || 1) * 2); [0, 7, 12].forEach((s, i) => bell(SFX, T(i * 0.05), up(b, s), 0.8, 0.06, 0.6, 1.41, 1.2)); noise(SFX, T(), 0.3, 0.04, 'bandpass', 600, 2000, 0.3); },
    spawn() { if (!ok()) return; for (let i = 0; i < 3; i++) osc(SFX, T(i * 0.07), N(14 + i * 5), 0.12, 'sine', 0.06, 0.3, N(26 + i * 5)); }
  };

  /* ---------- match-3 board: the "Enchanted Forest" pack (marimba, kalimba, leaf rustles, bird chirps) ---------- */
  function oscA(t, f, dur, type, vol, wet, f2, a) { const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); env(g, t, a || 0.002, vol, dur); o.connect(g); route(g, SFX, wet); o.start(t); o.stop(t + (a || 0.002) + dur + 0.05); }
  function marimba(t, f, vol, wet = 0.2) { oscA(t, f, 0.45, 'sine', vol, wet); oscA(t, f * 4, 0.08, 'sine', vol * 0.35, wet); oscA(t, f * 10, 0.03, 'sine', vol * 0.12, 0, null, 0.001); }
  function kalimba(t, f, vol, wet = 0.35) { oscA(t, f, 0.9, 'sine', vol, wet); oscA(t, f * 5.4, 0.06, 'sine', vol * 0.3, wet, null, 0.001); oscA(t, f * 2, 0.25, 'triangle', vol * 0.15, wet); }
  function thump(t, f, vol) { oscA(t, f, 0.18, 'sine', vol, 0.05, f * 0.45); }
  function chirp(t, f, vol) { for (let i = 0; i < 3; i++) oscA(t + i * 0.07, f, 0.06, 'sine', vol, 0.4, f * 1.35, 0.004); }
  const PENT = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28];
  let lastCollect = 0;
  Object.assign(A.sfx, {
    fTap() { if (!ok()) return; marimba(T(), N(31), 0.035, 0.1); },
    fSwap() { if (!ok()) return; noise(SFX, T(), 0.14, 0.05, 'bandpass', 2500, 1200, 0.1); marimba(T(0.02), N(26), 0.03); },
    fBad() { if (!ok()) return; marimba(T(), N(4), 0.07); marimba(T(0.1), N(3), 0.07); },
    fMatch(c) { if (!ok()) return; const s = PENT[Math.min((c || 1) - 1, PENT.length - 3)]; marimba(T(), N(12 + s), 0.11); marimba(T(0.04), N(19 + s), 0.07); },
    fSpecial() { if (!ok()) return; [0, 4, 7, 12].forEach((s, i) => kalimba(T(i * 0.06), N(24 + s), 0.06)); chirp(T(0.25), 2600, 0.03); },
    fLine() { if (!ok()) return; noise(SFX, T(), 0.5, 0.08, 'bandpass', 1500, 4000, 0.2); for (let i = 0; i < 6; i++) marimba(T(0.03 + i * 0.035), N(19 + PENT[i]), 0.05); },
    fBomb() { if (!ok()) return; thump(T(), 140, 0.32); noise(SFX, T(0.01), 0.7, 0.1, 'bandpass', 900, 3000, 0.3); [-12, 0, 7].forEach((s) => marimba(T(0.02), N(s), 0.09)); },
    fBolt() { if (!ok()) return; for (let i = 0; i < 6; i++) chirp(T(i * 0.08), 2200 + i * 200, 0.025); [0, 4, 7].forEach((s, i) => kalimba(T(0.5 + i * 0.05), N(28 + s), 0.05)); },
    fCollect() { if (!ok()) return; const now = AC.currentTime; if (now - lastCollect < 0.05) return; lastCollect = now; kalimba(T(), N(31 + [0, 2, 4][Math.floor(Math.random() * 3)]), 0.04); },
    fGoal() { if (!ok()) return; [0, 4, 7, 12].forEach((s, i) => kalimba(T(i * 0.07), N(24 + s), 0.06)); },
    fBonus(k) { if (!ok()) return; marimba(T(), N(19 + PENT[(k || 0) % 9]), 0.07); },
    fWin() { if (!ok()) return; [0, 2, 4, 7, 9, 12, 14, 16, 19, 24].forEach((s, i) => kalimba(T(i * 0.08), N(12 + s), 0.06)); chirp(T(0.9), 2800, 0.03); chirp(T(1.15), 3100, 0.03); [0, 4, 7].forEach((s) => marimba(T(0.85), N(s), 0.08)); },
    fLose() { if (!ok()) return; [7, 4, 2, 0].forEach((s, i) => kalimba(T(i * 0.22), N(12 + s), 0.06)); }
  });

  /* ---------- app-opening sounds (pick one with A.openId) ---------- */
  A.OPENS = [
    { id: 'harp', name: 'Harp Swirl', blurb: 'A rising minor harp swirl ending on a soft bell.', play() { A.sfx.open(); } },
    { id: 'spell', name: 'Spell Cast', blurb: 'A wand whoosh, a rush of sparkles, then a bright magic chord.', play() {
      noise(SFX, T(), 0.7, 0.09, 'bandpass', 250, 5000, 0.6);
      for (let i = 0; i < 14; i++) bell(SFX, T(0.25 + i * 0.03), N(28 + i * 2 + (i % 3)), 0.5, 0.03, 0.8, 3.5, 1);
      [9, 12, 16, 21, 24].forEach((s, i) => bell(SFX, T(0.7 + i * 0.015), N(s + 12), 2.4, 0.05, 0.9, 1.41, 1.3)); } },
    { id: 'cauldron', name: 'Cauldron Bubbles', blurb: 'Bubbles rise in a cauldron, then pop into a sparkly chime.', play() {
      for (let i = 0; i < 9; i++) osc(SFX, T(i * 0.085), N(-8 + i * 2 + (i % 2) * 3), 0.11, 'sine', 0.08, 0.3, N(2 + i * 3));
      noise(SFX, T(0.8), 0.25, 0.08, 'bandpass', 3000, 800, 0.4);
      [0, 7, 12, 15, 19].forEach((s, i) => bell(SFX, T(0.85 + i * 0.06), N(s + 21), 1.6, 0.05, 0.8, 2, 1.2)); } },
    { id: 'moon', name: 'Moon Chime', blurb: 'Slow, glowing bells in a mysterious key with a long shimmer. Calm and grand.', play() {
      [9, 16, 21, 24, 28].forEach((s, i) => bell(SFX, T(i * 0.28), N(s + 9), 2.6, 0.07, 0.9, 1.41, 1.4));
      pad(SFX, T(0.2), [N(9), N(16), N(21)], 2.2, 0.04, 1200); } },
    { id: 'dust', name: 'Fairy Dust', blurb: 'A quick shower of tinkling twinkles falling down, landing on a warm harp chord.', play() {
      for (let i = 0; i < 16; i++) bell(SFX, T(i * 0.04), N(48 - i * 2 - (i % 2)), 0.35, 0.035, 0.7, 4, 0.8);
      [9, 16, 21, 24].forEach((s, i) => pluck(SFX, T(0.68 + i * 0.05), N(s), 0.12, 0.6, 1.2)); } },
    { id: 'theme', name: "Witch's Theme", blurb: 'A short, catchy four-note tune on celesta over a soft pad, like a game logo jingle.', play() {
      pad(SFX, T(), [N(-3), N(4), N(9)], 1.8, 0.035, 1000);
      [[21, 0], [24, 0.22], [28, 0.44], [26, 0.66], [33, 0.98]].forEach(([s, w], i) => bell(SFX, T(w), N(s), i === 4 ? 2 : 0.8, i === 4 ? 0.08 : 0.07, 0.6, 4.01, 0.9));
      pluck(SFX, T(0.98), N(-3), 0.14, 0.5, 1.5); } },
    { id: 'door', name: 'Greenhouse Door', blurb: 'A creaky old door swings open onto birdsong and a gentle harp. Story-like.', play() {
      for (let i = 0; i < 6; i++) osc(SFX, T(i * 0.07), 300 + i * 40 + (i % 2) * 70, 0.09, 'sawtooth', 0.025, 0.2, 260 + i * 50);
      for (let i = 0; i < 4; i++) osc(SFX, T(0.55 + i * 0.09), 2800 + (i % 2) * 500, 0.07, 'sine', 0.025, 0.4, 3600);
      [0, 4, 7, 12, 16].forEach((s, i) => pluck(SFX, T(0.8 + i * 0.08), N(s + 12), 0.09, 0.5, 1)); } }
  ];
  A.openId = 'door';
  A.playOpen = function (id) { if (!ok()) return; const o = A.OPENS.find((x) => x.id === (id || A.openId)) || A.OPENS[0]; o.play(); };

  /* ---------- background music ---------- */
  // Each track: tempo, steps per bar, a looping chord list (semitones from C), and a play(step, bar, chord, t, len) function.
  const rnd = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let x = Math.imul(a ^ (a >>> 15), 1 | a); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; };
  const CH = { m: [0, 3, 7], M: [0, 4, 7], m7: [0, 3, 7, 10], M7: [0, 4, 7, 11], d7: [0, 4, 7, 10], m9: [0, 3, 7, 10, 14], sus: [0, 5, 7, 10] };
  const tones = (c) => CH[c[1]].map((s) => c[0] + s);
  A.TRACKS = [
    { id: 'waltz', name: 'Moonlit Waltz', blurb: 'A gentle harp waltz in a minor key with a music-box tune on top. Magical and calm.', bpm: 100, steps: 6,
      chords: [[9, 'm'], [5, 'M'], [0, 'M'], [4, 'd7'], [9, 'm'], [2, 'm'], [4, 'd7'], [9, 'm']],
      play(s, b, c, t, L) {
        const tn = tones(c);
        if (s === 0) { bass(MUS, t, N(c[0] - 24), L * 5, 0.12); if (b % 2 === 0) pad(MUS, t, tn.map((x) => N(x)), L * 12, 0.035, 900); }
        pluck(MUS, t, N(tn[[0, 1, 2, 1, 2, 1][s] % tn.length] + (s >= 2 ? 12 : 0)), 0.05, 0.4, 0.8);
        const r = rnd(b * 31 + s); if ((s === 0 || s === 3 || (s === 5 && r() < 0.4)) && b % 8 !== 7) bell(MUS, t, N(tn[Math.floor(r() * tn.length)] + 24), 1.2, 0.035, 0.5, 4.01, 0.8);
      } },
    { id: 'lullaby', name: 'Cauldron Lullaby', blurb: 'Slow and dreamy. Warm pads, twinkling celesta and the odd cauldron bubble. Very relaxing for long play.', bpm: 66, steps: 8,
      chords: [[2, 'm9'], [10, 'M7'], [7, 'm7'], [9, 'sus'], [2, 'm9'], [10, 'M7'], [5, 'M7'], [9, 'd7']],
      play(s, b, c, t, L) {
        const tn = tones(c);
        if (s === 0) { pad(MUS, t, tn.slice(0, 4).map((x) => N(x)), L * 8, 0.05, 1100); bass(MUS, t, N(c[0] - 24), L * 7, 0.1); }
        const r = rnd(b * 17 + s * 3); if (r() < 0.45) bell(MUS, t, N(tn[Math.floor(r() * tn.length)] + 24 + (r() < 0.3 ? 12 : 0)), 1.6, 0.03, 0.7, 3.5, 1.2);
        if (s === 5 && b % 2) for (let i = 0; i < 3; i++) osc(MUS, t + i * 0.09, N(-2 + i * 4), 0.12, 'sine', 0.025, 0.4, N(10 + i * 4));
      } },
    { id: 'jig', name: 'Garden Jig', blurb: 'Bouncy and cheerful, with plucky strings and an oom-pah bass. Upbeat energy for matching.', bpm: 120, steps: 6,
      chords: [[7, 'M'], [0, 'M'], [7, 'M'], [2, 'd7'], [7, 'M'], [0, 'M'], [2, 'd7'], [7, 'M']],
      play(s, b, c, t, L) {
        const tn = tones(c);
        if (s === 0 || s === 3) bass(MUS, t, N(c[0] - 24 + (s === 3 ? 7 : 0)), L * 1.5, 0.12);
        if (s === 1 || s === 2 || s === 4 || s === 5) pluck(MUS, t, N(tn[s % 3] + 0), 0.03, 0.1, 0.25);
        const r = rnd(b * 13 + s); const mel = [12, 14, 16, 19, 21, 24];
        if (!(b % 4 === 3 && s > 2)) pluck(MUS, t, N(7 + mel[Math.floor(r() * mel.length)] - (r() < 0.5 ? 0 : 12) + 12), 0.06, 0.3, 0.35);
        if (s === 3) noise(MUS, t, 0.05, 0.03, 'highpass', 6000, 4000, 0);
      } },
    { id: 'grove', name: 'Enchanted Grove', blurb: 'Ambient and airy. Soft pads, slow chimes and birdsong, like sitting in the greenhouse at dawn.', bpm: 56, steps: 4,
      chords: [[4, 'm7'], [0, 'M7'], [7, 'M'], [2, 'sus']],
      play(s, b, c, t, L) {
        const tn = tones(c);
        if (s === 0) pad(MUS, t, tn.map((x) => N(x)), L * 4, 0.05, 1300);
        const r = rnd(b * 7 + s); const pent = [4, 7, 9, 11, 14, 16, 19];
        if (r() < 0.6) bell(MUS, t + r() * L * 0.5, N(pent[Math.floor(r() * pent.length)] + 12), 2.2, 0.028, 0.8, 3.5, 1);
        if (s === 2 && r() < 0.6) for (let i = 0; i < 3; i++) osc(MUS, t + i * 0.08, 2600 + r() * 900, 0.06, 'sine', 0.012, 0.3, 3600 + r() * 600);
      } },
    { id: 'swing', name: 'Spooky-Cute Swing', blurb: 'A playful minor-key swing with a walking bass, finger snaps and a sneaky little melody. Fun and witchy.', bpm: 112, steps: 8, swing: 0.62,
      chords: [[9, 'm'], [2, 'm'], [4, 'd7'], [9, 'm'], [5, 'M'], [2, 'm'], [4, 'd7'], [4, 'd7']],
      play(s, b, c, t, L) {
        const tn = tones(c);
        if (s % 2 === 0) { const walk = [0, 7, 12, 10]; pluck(MUS, t, N(c[0] - 24 + walk[s / 2]), 0.09, 0.05, 0.4); }
        if (s === 2 || s === 6) noise(MUS, t, 0.06, 0.06, 'bandpass', 2500, 1800, 0.1);
        const r = rnd(b * 11 + s); const mel = [0, 2, 3, 5, 7, 8, 11, 12];
        if (r() < 0.5) bell(MUS, t, N(9 + mel[Math.floor(r() * mel.length)] + 12), 0.4, 0.04, 0.3, 2, 1.4);
        if (s === 0 || s === 4) pluck(MUS, t, N(tn[1] + 12), 0.03, 0.2, 0.3);
      } }
  ];
  let cur = null, timer = 0, nextT = 0, step = 0;
  A.playing = () => cur && cur.id;
  // After the app comes back from the background, iOS sometimes won't restart the old audio engine.
  // revive() throws it away, builds a fresh one and picks the same music back up.
  A.revive = function () {
    if (!AC || AC.state === 'running') return false;
    const was = cur && cur.id; A.stop(); try { AC.close(); } catch (e) {} AC = null; A.ctx(); if (was) A.play(was); return true;
  };
  A.play = function (id) {
    if (!A.ctx()) return;
    A.stop();
    cur = A.TRACKS.find((x) => x.id === id) || null; if (!cur) return;
    MUS.gain.cancelScheduledValues(AC.currentTime); MUS.gain.setValueAtTime(0.0001, AC.currentTime); MUS.gain.linearRampToValueAtTime(A.musicVol, AC.currentTime + 1.2);
    nextT = AC.currentTime + 0.08; step = 0;
    timer = setInterval(tick, 30); tick();
    if (id === 'lullaby' && !ambT) ambT = setTimeout(ambTick, 1500);
  };
  function tick() {
    if (!cur) return;
    const L = 60 / cur.bpm * (4 / cur.steps) * (cur.steps === 6 ? 0.75 : 1);
    while (nextT < AC.currentTime + 0.2) {
      const s = step % cur.steps, b = Math.floor(step / cur.steps), c = cur.chords[b % cur.chords.length];
      let t = nextT; if (cur.swing && s % 2 === 1) t += L * (cur.swing - 0.5) * 2;
      try { cur.play(s, b % (cur.chords.length * 2), c, t, L); } catch (e) {}
      nextT += L; step++;
    }
  }
  // Night sounds that go with the lullaby: crickets, and an owl now and then.
  let ambT = 0, ambN = 0;
  function ambTick() {
    if (!cur || cur.id !== 'lullaby' || !AC) { ambT = 0; return; }
    const t = AC.currentTime + 0.05;
    for (let k = 0; k < 3; k++) osc(MUS, t + k * 0.07, 4300 + (ambN % 3) * 180, 0.045, 'sine', 0.035);
    if (ambN % 11 === 5) { osc(MUS, t, 370, 0.32, 'sine', 0.12, 0.3, 340); osc(MUS, t + 0.42, 330, 0.34, 'sine', 0.12, 0.3, 290); }
    ambN++; ambT = setTimeout(ambTick, 620 + Math.random() * 500);
  }
  A.playSwish = function () { if (!A.ctx()) return; const t = AC.currentTime; osc(SFX, t, 500, 0.28, 'sine', 0.05, 0.2, 1400); osc(SFX, t + 0.3, 1300, 0.3, 'sine', 0.04, 0.2, 520); };
  A.stop = function () {
    if (ambT) { clearTimeout(ambT); ambT = 0; }
    if (timer) clearInterval(timer); timer = 0;
    if (cur && MUS && AC) { MUS.gain.cancelScheduledValues(AC.currentTime); MUS.gain.setTargetAtTime(0.0001, AC.currentTime, 0.15); }
    cur = null;
  };
})();
