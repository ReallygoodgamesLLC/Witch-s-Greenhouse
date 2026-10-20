// 2D plant and biome drawings (used for the Greenhouses of the World cards).
(function () {
'use strict';

/* ---------- Decor plants (viewBox 0 0 120 150) ---------- */
let UID = 0;
const pot = (k, c1, c2, rim) => '<defs><linearGradient id="pt' + k + '" x1="0" x2="1"><stop offset="0" stop-color="' + c2 + '"/><stop offset=".45" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
  '<ellipse cx="60" cy="144" rx="34" ry="5" fill="rgba(0,0,0,.35)"/><path d="M32 104 L38 142 L82 142 L88 104Z" fill="url(#pt' + k + ')" stroke="#2a1408" stroke-width="2.4" stroke-linejoin="round"/><rect x="27" y="96" width="66" height="13" rx="5" fill="' + rim + '" stroke="#2a1408" stroke-width="2.4"/><path d="M42 112 L45 136" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/>';
const TERRA = (k) => pot(k, '#d9783a', '#9a4a1c', '#e8925a');
const WITCH = (k) => pot(k, '#7a4ac8', '#3a1a6a', '#9a6ae0');
const STONE = (k) => pot(k, '#9aa4b0', '#5a6470', '#b8c2cc');
const G = (k, a, b) => '<linearGradient id="' + k + '" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>';
const leafP = (x, y, s, r, fill, vein) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ')"><path d="M0 0 C-12 -10 -12 -30 0 -44 C12 -30 12 -10 0 0Z" fill="' + fill + '" stroke="#123a10" stroke-width="1.6"/><path d="M0 -2 L0 -40" stroke="' + (vein || '#c8f0a0') + '" stroke-width="1.4" opacity=".7"/></g>';
const PLANTS = [
  { id: 'monstera', name: 'Monstera', price: 120, blurb: 'Big split leaves' },
  { id: 'snake', name: 'Snake Plant', price: 80, blurb: 'Tall striped blades' },
  { id: 'pothos', name: 'Hanging Pothos', price: 150, blurb: 'Trailing vines in a basket' },
  { id: 'cactus', name: 'Moon Cactus', price: 90, blurb: 'A round cactus with a pink star bloom' },
  { id: 'glowcap', name: 'Glowcap Mushrooms', price: 200, blurb: 'They glow softly at night' },
  { id: 'pumpkin', name: 'Pumpkin Planter', price: 250, blurb: 'Little pumpkins on a curly vine' },
  { id: 'bat', name: 'Bat Flower', price: 300, blurb: 'A dark bloom shaped like a bat' },
  { id: 'crystal', name: 'Crystal Fern', price: 400, blurb: 'Fronds tipped with crystals' },
  { id: 'lantern', name: 'Lantern Lily', price: 350, blurb: 'Glowing lantern blooms' },
  { id: 'bonsai', name: 'Bonsai Tree', price: 500, blurb: 'A tiny, twisty old tree' },
  { id: 'mandrake', name: 'Mandrake', price: 600, blurb: 'Grumpy, but loves a good pot' },
  { id: 'moonarch', name: 'Moonflower Arch', price: 800, blurb: 'A trellis of glowing moonflowers' }
];
function plantSVG(id) {
  const k = 'p' + (UID++); let b = '';
  const defs = '<defs>' + G(k + 'g', '#1f6a22', '#7ad05a') + G(k + 'd', '#0e4a18', '#3f9a3a') + '<radialGradient id="' + k + 'glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff6b0" stop-opacity="0"/></radialGradient></defs>';
  if (id === 'monstera') {
    const lf = (x, y, s, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ')"><path d="M0 0 C-26 -6 -34 -40 -10 -58 C-2 -62 8 -62 14 -56 C34 -40 28 -8 0 0Z" fill="url(#' + k + 'g)" stroke="#123a10" stroke-width="1.8"/><path d="M-22 -30 L-6 -28 M-18 -44 L-4 -38 M22 -34 L6 -30 M18 -48 L6 -42 M-14 -14 L-3 -16" stroke="#0e3a10" stroke-width="3.4" stroke-linecap="round"/><path d="M0 -2 C2 -20 2 -40 2 -58" stroke="#c8f0a0" stroke-width="1.6" fill="none"/></g>';
    b = '<path d="M60 100 Q52 70 40 50 M60 100 Q66 70 82 46 M60 100 Q60 70 60 34" stroke="#3a7a2a" stroke-width="4" fill="none"/>' + lf(40, 56, .75, -40) + lf(82, 52, .75, 38) + lf(60, 40, .85, 0) + TERRA(k);
  } else if (id === 'snake') {
    const bl = (x, h, r) => '<g transform="translate(' + x + ' 102) rotate(' + r + ')"><path d="M-7 0 C-9 -' + h * .5 + ' -6 -' + h * .85 + ' 0 -' + h + ' C6 -' + h * .85 + ' 9 -' + h * .5 + ' 7 0Z" fill="url(#' + k + 'd)" stroke="#0e2a0a" stroke-width="1.6"/><path d="M-5 -10 Q0 -14 5 -10 M-5 -30 Q0 -34 5 -30 M-5 -50 Q0 -54 5 -50 M-4 -70 Q0 -73 4 -70" stroke="#b8e07a" stroke-width="2" fill="none" opacity=".7"/><path d="M-7 0 C-9 -' + h * .5 + ' -6 -' + h * .85 + ' 0 -' + h + '" stroke="#e8e07a" stroke-width="2" fill="none"/></g>';
    b = bl(46, 74, -12) + bl(74, 70, 12) + bl(60, 92, 0) + bl(52, 60, -4) + bl(68, 62, 6) + STONE(k);
  } else if (id === 'pothos') {
    let vines = ''; [[34, 0], [56, 1], [80, 2], [94, 3]].forEach(([x, n]) => { vines += '<path d="M' + x + ' 50 Q' + (x - 8) + ' 80 ' + (x + 4) + ' ' + (100 + n * 8) + '" stroke="#3a7a2a" stroke-width="3" fill="none"/>'; for (let j = 0; j < 4; j++) vines += '<g transform="translate(' + (x - 4 + (j % 2) * 8) + ' ' + (60 + j * 13 + n * 2) + ') rotate(' + (j % 2 ? 40 : -40) + ') scale(.32)"><path d="M0 0 C-14 -6 -16 -26 -2 -34 C2 -36 4 -36 6 -34 C18 -26 14 -6 0 0Z" fill="' + (j % 2 ? '#7ad05a' : '#c8e85a') + '" stroke="#123a10" stroke-width="3"/></g>'; });
    b = '<path d="M60 4 L30 40 M60 4 L90 40 M60 4 L60 40" stroke="#8a6a3a" stroke-width="2"/><circle cx="60" cy="4" r="4" fill="none" stroke="#8a6a3a" stroke-width="2.4"/>' +
      '<path d="M24 40 Q60 30 96 40 L88 66 Q60 74 32 66Z" fill="#b07a42" stroke="#3a1e08" stroke-width="2.4"/><path d="M28 50 Q60 44 92 50 M30 58 Q60 54 90 58" stroke="#7a4a1c" stroke-width="2.4" fill="none"/>' + leafP(44, 40, .5, -30, 'url(#' + k + 'g)') + leafP(72, 38, .5, 30, 'url(#' + k + 'g)') + leafP(58, 36, .55, 0, '#c8e85a') + vines;
  } else if (id === 'cactus') {
    b = '<ellipse cx="60" cy="76" rx="28" ry="30" fill="url(#' + k + 'g)" stroke="#123a10" stroke-width="2"/>' + [40, 50, 60, 70, 80].map((x) => '<path d="M' + x + ' 50 Q' + (x + (x - 60) * .15) + ' 76 ' + x + ' 102" stroke="#1f5a1c" stroke-width="2" fill="none" opacity=".6"/>').join('') +
      [[44, 60], [56, 54], [70, 62], [48, 82], [66, 84], [76, 74]].map(([x, y]) => '<path d="M' + x + ' ' + y + ' l-4 -3 M' + x + ' ' + y + ' l4 -3" stroke="#fff6d0" stroke-width="1.4"/>').join('') +
      '<g transform="translate(60 46)">' + [0, 72, 144, 216, 288].map((r) => '<ellipse cx="0" cy="-9" rx="6" ry="10" fill="#ff7ac8" stroke="#8a1a5a" stroke-width="1.4" transform="rotate(' + r + ')"/>').join('') + '<circle r="5" fill="#ffe14a"/></g>' + TERRA(k);
  } else if (id === 'glowcap') {
    const cap = (x, y, s, c) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle cx="0" cy="-14" r="26" fill="url(#' + k + 'glow)"/><path d="M-5 0 L-6 26 L6 26 L5 0Z" fill="#f4ead0" stroke="#5a4a2a" stroke-width="1.6"/><path d="M-22 2 C-22 -22 22 -22 22 2Z" fill="' + c + '" stroke="#1a2a4a" stroke-width="2"/><circle cx="-9" cy="-8" r="3" fill="#fff" opacity=".8"/><circle cx="7" cy="-11" r="2.4" fill="#fff" opacity=".8"/><circle cx="11" cy="-3" r="2" fill="#fff" opacity=".8"/></g>';
    b = cap(40, 74, .8, '#4ad8ff') + cap(80, 70, .9, '#8aff7a') + cap(60, 58, 1.1, '#5ab0ff') + WITCH(k);
  } else if (id === 'pumpkin') {
    const pk = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="-9" cy="0" rx="12" ry="14" fill="#e8721a" stroke="#6a2a06" stroke-width="2"/><ellipse cx="9" cy="0" rx="12" ry="14" fill="#e8721a" stroke="#6a2a06" stroke-width="2"/><ellipse cx="0" cy="0" rx="10" ry="15" fill="#ff9a3a" stroke="#6a2a06" stroke-width="2"/><path d="M0 -14 q2 -8 7 -9" stroke="#3a6a1c" stroke-width="3.4" fill="none" stroke-linecap="round"/><ellipse cx="-4" cy="-6" rx="3" ry="5" fill="#fff" opacity=".35"/></g>';
    b = '<path d="M30 92 C20 70 40 54 56 64 C70 72 84 56 96 66" stroke="#3a7a2a" stroke-width="3.4" fill="none"/><path d="M96 66 c8 -6 14 2 8 8 c-4 4 -8 0 -5 -3" stroke="#3a7a2a" stroke-width="2" fill="none"/>' + leafP(40, 66, .5, -60, 'url(#' + k + 'g)') + leafP(78, 64, .5, 50, 'url(#' + k + 'g)') + pk(44, 88, 1) + pk(76, 86, .9) + pk(60, 72, .75) + TERRA(k);
  } else if (id === 'bat') {
    b = '<path d="M60 100 L60 54" stroke="#2a5a2a" stroke-width="4"/>' + leafP(50, 100, .7, -40, 'url(#' + k + 'd)') + leafP(70, 100, .7, 40, 'url(#' + k + 'd)') +
      '<g transform="translate(60 48)"><path d="M0 0 C-10 -14 -26 -18 -40 -10 C-34 -6 -32 0 -34 6 C-26 2 -22 6 -20 12 C-12 6 -6 6 0 10 C6 6 12 6 20 12 C22 6 26 2 34 6 C32 0 34 -6 40 -10 C26 -18 10 -14 0 0Z" fill="#3a1a4a" stroke="#120616" stroke-width="2"/><circle cx="0" cy="2" r="6" fill="#5a2a6a"/><path d="M-4 8 Q-6 26 -2 34 M4 8 Q8 24 6 32 M0 8 Q0 28 1 38" stroke="#5a2a6a" stroke-width="1.4" fill="none"/><circle cx="-2" cy="0" r="1.4" fill="#ffd23f"/><circle cx="2" cy="0" r="1.4" fill="#ffd23f"/></g>' + WITCH(k);
  } else if (id === 'crystal') {
    const fr = (r, len) => { let s = '<g transform="translate(60 100) rotate(' + r + ')"><path d="M0 0 Q4 -' + len / 2 + ' 0 -' + len + '" stroke="#2a7a3a" stroke-width="2.4" fill="none"/>'; for (let j = 1; j < 8; j++) { const y = -j * len / 8; s += '<path d="M0 ' + y + ' q-' + (12 - j) + ' -4 -' + (14 - j) + ' -10 M0 ' + y + ' q' + (12 - j) + ' -4 ' + (14 - j) + ' -10" stroke="#5ac05a" stroke-width="3.4" fill="none" stroke-linecap="round"/>'; } return s + '<path d="M0 -' + len + ' l-5 -8 l5 -10 l5 10Z" fill="#9ae8ff" stroke="#2a6a9a" stroke-width="1.4"/></g>'; };
    b = fr(-34, 66) + fr(30, 66) + fr(-8, 82) + fr(12, 76) + STONE(k);
  } else if (id === 'lantern') {
    const ln = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><circle r="16" fill="url(#' + k + 'glow)"/><path d="M0 -10 C-9 -9 -10 6 -6 10 L6 10 C10 6 9 -9 0 -10Z" fill="#ffb84a" stroke="#8a4a0a" stroke-width="1.6"/><path d="M0 -10 L0 10 M-5 -7 Q-8 0 -4 10 M5 -7 Q8 0 4 10" stroke="#e8822a" stroke-width="1.2" fill="none"/><path d="M0 -10 L0 -14" stroke="#2a5a2a" stroke-width="2"/></g>';
    b = '<path d="M60 100 C58 70 56 40 64 16 M64 16 C72 18 78 24 80 34 M62 40 C50 40 44 46 42 54 M60 66 C72 64 78 70 80 78" stroke="#2a6a2a" stroke-width="3" fill="none"/>' + leafP(54, 100, .6, -30, 'url(#' + k + 'g)') + leafP(66, 100, .6, 30, 'url(#' + k + 'g)') + ln(80, 48) + ln(42, 68) + ln(80, 92) + WITCH(k);
  } else if (id === 'bonsai') {
    b = '<path d="M58 100 C54 84 66 78 60 66 C54 56 44 58 40 50 M60 66 C70 58 80 60 84 50" stroke="#6a4220" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      [[40, 44, 20], [62, 34, 24], [84, 44, 18], [52, 26, 14]].map(([x, y, r]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + r * .7 + '" fill="url(#' + k + 'g)" stroke="#123a10" stroke-width="1.8"/>').join('') +
      '<ellipse cx="60" cy="98" rx="30" ry="4" fill="#4a7a2a"/>' + '<path d="M26 100 L32 118 L88 118 L94 100Z" fill="#3a6a9a" stroke="#122a4a" stroke-width="2.4"/><rect x="22" y="94" width="76" height="9" rx="3" fill="#5a8ac0" stroke="#122a4a" stroke-width="2.4"/><ellipse cx="60" cy="122" rx="36" ry="4" fill="rgba(0,0,0,.35)"/>';
  } else if (id === 'mandrake') {
    b = leafP(50, 72, .8, -35, 'url(#' + k + 'g)') + leafP(70, 72, .8, 35, 'url(#' + k + 'g)') + leafP(60, 70, .9, 0, 'url(#' + k + 'd)') +
      '<ellipse cx="60" cy="90" rx="22" ry="18" fill="#d8b07a" stroke="#5a3a1a" stroke-width="2"/><path d="M50 86 q3 -3 6 0 M64 86 q3 -3 6 0" stroke="#3a2010" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M52 96 q8 -5 16 0" stroke="#3a2010" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="48" cy="93" r="3" fill="#f0907a" opacity=".6"/><circle cx="72" cy="93" r="3" fill="#f0907a" opacity=".6"/>' + WITCH(k);
  } else if (id === 'moonarch') {
    const mf = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><circle r="11" fill="url(#' + k + 'glow)"/>' + [0, 72, 144, 216, 288].map((r) => '<ellipse cx="0" cy="-5" rx="4" ry="6" fill="#f4f0ff" stroke="#8a7ac8" stroke-width="1" transform="rotate(' + r + ')"/>').join('') + '<circle r="2.4" fill="#ffe14a"/></g>';
    b = '<path d="M22 146 L22 54 Q22 10 60 10 Q98 10 98 54 L98 146" fill="none" stroke="#6a4220" stroke-width="7"/><path d="M22 146 L22 54 Q22 10 60 10 Q98 10 98 54 L98 146" fill="none" stroke="#b07a42" stroke-width="2.4"/>' +
      '<path d="M22 130 C34 120 14 100 24 86 C34 72 16 56 30 40 C42 24 54 14 66 16 C82 18 94 34 92 50 C90 66 104 80 96 96 C90 110 104 122 98 136" stroke="#3a7a2a" stroke-width="3" fill="none"/>' +
      [[24, 110, -60], [28, 70, -40], [44, 22, 0], [80, 24, 30], [94, 64, 50], [98, 116, 60]].map(([x, y, r]) => leafP(x, y, .4, r, 'url(#' + k + 'g)')).join('') +
      [[22, 92], [30, 50], [56, 16], [88, 36], [96, 86], [100, 130], [20, 130]].map(([x, y]) => mf(x, y)).join('');
  }
  return '<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + defs + '<g>' + b + '</g></svg>';
}

/* ---------- 20 biome greenhouses (viewBox 0 0 400 260) ---------- */
const BIOMES = [
  { id: 'desert', name: 'Desert Oasis', where: 'Golden dunes and a cool spring', sky: ['#ffb36a', '#ffe7a8'], hill: '#e8a85a', ground: '#f0c878', frame: '#8a5a2a' },
  { id: 'tundra', name: 'Snowy Tundra', where: 'Frosty pines under a pale sky', sky: ['#9ac4ea', '#e8f4ff'], hill: '#c8dcf0', ground: '#f4f8ff', frame: '#4a5a7a' },
  { id: 'beach', name: 'Tropical Beach', where: 'Palm trees and turquoise water', sky: ['#4ac0f0', '#bff0ff'], hill: '#2ab0c8', ground: '#f6dca0', frame: '#f0f0f0' },
  { id: 'rain', name: 'Rainforest Falls', where: 'Giant leaves beside a waterfall', sky: ['#5aa08a', '#c8f0d8'], hill: '#2a7a4a', ground: '#3a8a3a', frame: '#3a2a1a' },
  { id: 'bamboo', name: 'Bamboo Grove', where: 'Tall green bamboo whispering in the wind', sky: ['#a8d88a', '#f0ffd8'], hill: '#6ab04a', ground: '#7ac05a', frame: '#5a3a1a' },
  { id: 'cherry', name: 'Cherry Blossom Hills', where: 'Pink petals drifting everywhere', sky: ['#ffb8d8', '#fff0f6'], hill: '#9ad07a', ground: '#a8dc88', frame: '#8a2a4a' },
  { id: 'mush', name: 'Mushroom Hollow', where: 'A forest of giant glowing toadstools', sky: ['#4a3a7a', '#9a7ac8'], hill: '#3a5a3a', ground: '#4a7a3a', frame: '#2a1a3a' },
  { id: 'volcano', name: 'Volcano Isle', where: 'Black sand and rivers of glowing lava', sky: ['#5a2a3a', '#e86a3a'], hill: '#3a2a2a', ground: '#2a2020', frame: '#1a1010' },
  { id: 'lavender', name: 'Lavender Fields', where: 'Rows of purple flowers to the horizon', sky: ['#c8b0f0', '#fff0d8'], hill: '#9a8ad8', ground: '#7a5ac0', frame: '#f0f0f0' },
  { id: 'peaks', name: 'Misty Mountains', where: 'High peaks wrapped in clouds', sky: ['#8aa0c8', '#e0e8f4'], hill: '#6a7a9a', ground: '#7a9a6a', frame: '#3a3a4a' },
  { id: 'reef', name: 'Coral Reef Dome', where: 'An underwater greenhouse among coral', sky: ['#0a4a8a', '#3ac0e0'], hill: '#1a6aa0', ground: '#e8d0a0', frame: '#d0e8ff' },
  { id: 'autumn', name: 'Autumn Woods', where: 'Orange and red trees, crunchy leaves', sky: ['#f0a86a', '#ffe8c8'], hill: '#c8682a', ground: '#a8682a', frame: '#4a2a10' },
  { id: 'savanna', name: 'Sunset Savanna', where: 'Acacia trees and golden grass', sky: ['#ff8a4a', '#ffd88a'], hill: '#c88a3a', ground: '#e0b85a', frame: '#5a3a1a' },
  { id: 'glacier', name: 'Glacier Lake', where: 'Blue ice cliffs over a still lake', sky: ['#6ab0e0', '#e0f4ff'], hill: '#a8e0f8', ground: '#e8f6ff', frame: '#2a5a8a' },
  { id: 'swamp', name: 'Firefly Bayou', where: 'Mossy trees and glowing fireflies', sky: ['#2a3a3a', '#6a8a6a'], hill: '#2a4a2a', ground: '#3a5a2a', frame: '#1a2a1a' },
  { id: 'crystal', name: 'Crystal Caverns', where: 'Deep caves full of shining gems', sky: ['#1a1030', '#3a2a6a'], hill: '#2a1a4a', ground: '#3a2a5a', frame: '#c8b0ff' },
  { id: 'cloud', name: 'Cloud Isle', where: 'A floating island above the clouds', sky: ['#7ac0ff', '#e8f6ff'], hill: '#ffffff', ground: '#7ac05a', frame: '#f0f0f0' },
  { id: 'moor', name: 'Moonlit Moor', where: 'Foggy hills, crooked trees and bats', sky: ['#1a1a3a', '#4a4a7a'], hill: '#2a2a4a', ground: '#3a4a3a', frame: '#0e0e1a' },
  { id: 'canyon', name: 'Red Rock Canyon', where: 'Tall red mesas under a big sky', sky: ['#f0a070', '#ffe0b0'], hill: '#c85a2a', ground: '#d8784a', frame: '#4a2010' },
  { id: 'aurora', name: 'Aurora Fjord', where: 'Northern lights over icy waters', sky: ['#0a1a3a', '#1a4a6a'], hill: '#1a2a4a', ground: '#e8f0ff', frame: '#0e1a2a' }
];
function biomeSVG(b) {
  const k = 'b' + (UID++);
  let back = '', front = '', extra = '';
  const tri = (x, y, w, h, c) => '<path d="M' + (x - w / 2) + ' ' + y + ' L' + x + ' ' + (y - h) + ' L' + (x + w / 2) + ' ' + y + 'Z" fill="' + c + '"/>';
  const pine = (x, y, s, c, snow) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-3" y="-6" width="6" height="10" fill="#5a3a1a"/>' + tri(0, -4, 34, 26, c) + tri(0, -18, 28, 24, c) + tri(0, -32, 20, 20, c) + (snow ? tri(0, -40, 10, 12, '#fff') + '<path d="M-12 -18 q12 -4 24 0" stroke="#fff" stroke-width="3" fill="none"/>' : '') + '</g>';
  const round = (x, y, s, c, trunk) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-3" y="-20" width="6" height="22" fill="' + (trunk || '#5a3a1a') + '"/><circle cx="0" cy="-30" r="18" fill="' + c + '"/><circle cx="-12" cy="-22" r="12" fill="' + c + '"/><circle cx="12" cy="-22" r="12" fill="' + c + '"/><circle cx="-5" cy="-36" r="6" fill="#fff" opacity=".18"/></g>';
  const palm = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 Q4 -30 -2 -60" stroke="#8a5a2a" stroke-width="6" fill="none"/>' + [-60, -20, 20, 60, 100, 150].map((r) => '<path d="M-2 -60 q18 -10 34 4 q-18 -2 -34 -4Z" fill="#3aa04a" stroke="#1a5a2a" stroke-width="1.2" transform="rotate(' + r + ' -2 -60)"/>').join('') + '</g>';
  const cactus = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="#4a9a3a" stroke="#1a4a1a" stroke-width="1.4"><rect x="-6" y="-44" width="12" height="44" rx="6"/><path d="M-6 -22 h-8 v-12 a4 4 0 0 1 8 0Z"/><path d="M6 -28 h8 v-12 a4 4 0 0 0 -8 0Z"/></g>';
  const shroom = (x, y, s, c) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle cx="0" cy="-30" r="30" fill="' + c + '" opacity=".25"/><rect x="-5" y="-26" width="10" height="26" rx="4" fill="#f4ead0"/><path d="M-24 -24 C-24 -50 24 -50 24 -24Z" fill="' + c + '" stroke="#1a1030" stroke-width="1.6"/><circle cx="-8" cy="-34" r="3" fill="#fff"/><circle cx="8" cy="-38" r="2.4" fill="#fff"/></g>';
  const sun = (x, y, r, c) => '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.8) + '" fill="' + c + '" opacity=".25"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
  const moon = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="22" fill="#fff8d8" opacity=".25"/><circle cx="' + x + '" cy="' + y + '" r="16" fill="#fff8d8"/><circle cx="' + (x + 7) + '" cy="' + (y - 4) + '" r="14" fill="' + b.sky[0] + '"/>';
  const stars = () => Array.from({ length: 22 }, (_, i) => '<circle cx="' + ((i * 97) % 400) + '" cy="' + ((i * 53) % 110) + '" r="' + (i % 3 ? 1 : 1.8) + '" fill="#fff" opacity=".8"/>').join('');
  const hills = (c, y, amp) => '<path d="M0 ' + y + ' Q60 ' + (y - amp) + ' 120 ' + y + ' T240 ' + y + ' T400 ' + (y - 6) + ' V260 H0Z" fill="' + c + '"/>';
  switch (b.id) {
    case 'desert': back = sun(320, 50, 22, '#fff6c8') + hills(b.hill, 170, 30); front = cactus(60, 220, 1) + cactus(350, 226, .8) + '<ellipse cx="300" cy="226" rx="40" ry="8" fill="#4ac0e0"/>' + palm(300, 222, .6); break;
    case 'tundra': back = hills(b.hill, 160, 26) + [30, 70, 340, 380].map((x, i) => pine(x, 168, .8 + (i % 2) * .2, '#2a5a5a', true)).join(''); extra = Array.from({ length: 30 }, (_, i) => '<circle cx="' + ((i * 71) % 400) + '" cy="' + ((i * 37) % 250) + '" r="2" fill="#fff" opacity=".9"/>').join(''); front = pine(50, 236, 1.1, '#2a5a5a', true) + pine(356, 236, 1, '#2a5a5a', true); break;
    case 'beach': back = sun(330, 50, 20, '#fff6c8') + '<rect x="0" y="150" width="400" height="40" fill="#2ab0c8"/><path d="M0 160 h400" stroke="#bff0ff" stroke-width="2" stroke-dasharray="20 14"/>'; front = palm(56, 226, 1.1) + palm(352, 228, .9); break;
    case 'rain': back = hills(b.hill, 140, 30) + '<rect x="300" y="40" width="40" height="150" fill="#bfeaff" opacity=".9"/><path d="M300 40 v150 M320 40 v150 M340 40 v150" stroke="#fff" stroke-width="3" opacity=".7"/>'; front = [[30, 220, -30], [60, 230, 20], [370, 226, 30]].map(([x, y, r]) => leafP(x, y, 1.6, r, '#2a9a3a', '#c8f0a0')).join(''); break;
    case 'bamboo': back = hills(b.hill, 160, 20); front = [20, 44, 64, 340, 362, 386].map((x, i) => '<rect x="' + x + '" y="' + (40 + i * 6) + '" width="10" height="230" fill="#5aa03a" stroke="#2a5a1a"/>' + [80, 130, 180].map((y) => '<rect x="' + (x - 1) + '" y="' + (y + i * 4) + '" width="12" height="4" fill="#2a6a1a"/>').join('') + leafP(x + 10, 80 + i * 6, .5, 70, '#7ac05a')).join(''); break;
    case 'cherry': back = hills(b.hill, 165, 24) + round(90, 168, .8, '#ffb8d8') + round(320, 166, .9, '#ffc8e0'); front = round(40, 232, 1.4, '#ff9ac8', '#6a3a2a') + round(366, 232, 1.3, '#ffb0d0', '#6a3a2a'); extra = Array.from({ length: 22 }, (_, i) => '<ellipse cx="' + ((i * 83) % 400) + '" cy="' + ((i * 41) % 230) + '" rx="3" ry="2" fill="#ff8ac0" transform="rotate(' + i * 30 + ' ' + ((i * 83) % 400) + ' ' + ((i * 41) % 230) + ')"/>').join(''); break;
    case 'mush': back = stars() + hills(b.hill, 160, 24) + shroom(80, 170, 1.2, '#ff6a8a') + shroom(330, 168, 1.4, '#6ad8ff'); front = shroom(40, 236, 1.6, '#c86aff') + shroom(366, 238, 1.3, '#ffb84a'); break;
    case 'volcano': back = '<path d="M220 170 L290 50 L310 50 L380 170Z" fill="#3a2020"/><path d="M290 50 L300 40 L310 50 L304 80 L296 70Z" fill="#ff7a2a"/><circle cx="300" cy="40" r="20" fill="#ff9a4a" opacity=".4"/>' + hills('#4a2a2a', 175, 16); front = '<path d="M0 240 Q100 220 160 250 T400 236" stroke="#ff6a1a" stroke-width="6" fill="none"/>' + palm(40, 226, .9); break;
    case 'lavender': back = sun(70, 50, 18, '#fff0c0') + hills(b.hill, 160, 18); front = Array.from({ length: 9 }, (_, i) => '<path d="M' + (i * 50 - 10) + ' 260 L' + (180 + i * 6) + ' 172" stroke="#9a6ae0" stroke-width="14" opacity=".9"/>').join(''); break;
    case 'peaks': back = tri(80, 170, 200, 130, '#5a6a8a') + tri(80, 170, 60, 40, '#5a6a8a') + tri(80, 82, 50, 42, '#fff') + tri(320, 170, 220, 140, '#4a5a7a') + tri(320, 72, 56, 42, '#fff') + '<ellipse cx="200" cy="140" rx="220" ry="18" fill="#fff" opacity=".6"/>'; front = pine(36, 236, 1.1, '#2a4a3a') + pine(370, 236, 1, '#2a4a3a'); break;
    case 'reef': back = Array.from({ length: 12 }, (_, i) => '<circle cx="' + ((i * 61) % 400) + '" cy="' + (30 + (i * 37) % 150) + '" r="' + (3 + i % 4) + '" fill="none" stroke="#bff0ff" stroke-width="1.6"/>').join('') + '<path d="M0 60 L400 40" stroke="#fff" stroke-width="30" opacity=".06"/>'; front = '<g fill="#ff6a8a">' + [40, 360].map((x) => '<path d="M' + x + ' 240 q-4 -30 -16 -40 M' + x + ' 240 q2 -40 10 -52 M' + x + ' 240 q10 -24 24 -30" stroke="#ff6a8a" stroke-width="7" fill="none" stroke-linecap="round"/>').join('') + '</g><path d="M80 240 q6 -40 0 -60 M90 240 q-6 -30 4 -50" stroke="#3ac06a" stroke-width="4" fill="none"/>'; break;
    case 'autumn': back = hills(b.hill, 165, 22) + round(90, 168, .8, '#e85a2a') + round(330, 166, .8, '#f0a02a'); front = round(40, 234, 1.3, '#d8401a') + round(366, 234, 1.3, '#f08a1a'); extra = Array.from({ length: 16 }, (_, i) => '<ellipse cx="' + ((i * 79) % 400) + '" cy="' + ((i * 47) % 240) + '" rx="4" ry="2.4" fill="' + (i % 2 ? '#e85a2a' : '#f0b02a') + '"/>').join(''); break;
    case 'savanna': back = sun(200, 120, 34, '#fff0a0') + hills(b.hill, 176, 10) + '<g transform="translate(330 176)"><path d="M0 0 L2 -40 M2 -30 L-20 -48 M2 -34 L24 -50" stroke="#3a2a1a" stroke-width="4"/><ellipse cx="2" cy="-52" rx="40" ry="10" fill="#3a5a1a"/></g>'; front = '<g transform="translate(50 238) scale(1.3)"><path d="M0 0 L2 -40 M2 -30 L-20 -48 M2 -34 L24 -50" stroke="#3a2a1a" stroke-width="4"/><ellipse cx="2" cy="-52" rx="40" ry="10" fill="#3a5a1a"/></g>'; break;
    case 'glacier': back = '<path d="M0 170 L30 80 L70 100 L110 60 L150 170Z" fill="#bfe8ff" stroke="#6ab0e0" stroke-width="2"/><path d="M260 170 L300 70 L340 90 L380 50 L400 170Z" fill="#a8dcf8" stroke="#6ab0e0" stroke-width="2"/><rect x="0" y="170" width="400" height="22" fill="#4a9ad8"/>'; front = '<path d="M20 240 L40 214 L60 240Z M350 240 L366 220 L386 240Z" fill="#dff4ff" stroke="#6ab0e0"/>'; break;
    case 'swamp': back = hills(b.hill, 160, 20) + '<rect x="0" y="196" width="400" height="20" fill="#2a4a3a"/>'; front = ['M30 250 Q40 120 20 40 M30 120 Q60 100 80 80', 'M370 250 Q360 120 380 50 M370 130 Q340 110 320 96'].map((d) => '<path d="' + d + '" stroke="#3a2a1a" stroke-width="10" fill="none"/>').join('') + '<path d="M20 60 q4 30 0 50 M80 80 q-2 24 2 36 M320 96 q4 26 0 40" stroke="#6a8a4a" stroke-width="3" fill="none"/>'; extra = Array.from({ length: 14 }, (_, i) => '<circle cx="' + ((i * 89) % 400) + '" cy="' + (60 + (i * 31) % 150) + '" r="2.6" fill="#f0ff7a"/><circle cx="' + ((i * 89) % 400) + '" cy="' + (60 + (i * 31) % 150) + '" r="7" fill="#f0ff7a" opacity=".25"/>').join(''); break;
    case 'crystal': back = '<path d="M0 0 H400 V40 Q300 90 200 60 Q100 90 0 40Z" fill="#120a24"/>' + [[60, 180, 30, 70, '#9ae8ff'], [340, 180, 36, 90, '#ff9ae8'], [300, 180, 20, 50, '#c8a0ff']].map(([x, y, w, h, c]) => tri(x, y, w, h, c) + tri(x - 4, y, w * .5, h * .9, '#fff8') ).join(''); front = [[30, 248, 40, 80, '#7ad0ff'], [376, 248, 40, 100, '#c87aff'], [80, 248, 24, 50, '#ff8ad8']].map(([x, y, w, h, c]) => tri(x, y, w, h, c)).join(''); break;
    case 'cloud': back = sun(330, 50, 20, '#fff6c8'); extra = [[60, 60], [300, 110], [120, 130]].map(([x, y]) => '<g fill="#fff" opacity=".95"><ellipse cx="' + x + '" cy="' + y + '" rx="40" ry="14"/><circle cx="' + (x - 12) + '" cy="' + (y - 10) + '" r="14"/><circle cx="' + (x + 12) + '" cy="' + (y - 12) + '" r="18"/></g>').join(''); break;
    case 'moor': back = moon(320, 54) + stars() + hills(b.hill, 170, 20); front = '<path d="M50 250 Q60 180 40 140 M44 170 Q20 150 10 156 M48 160 Q80 140 90 120" stroke="#1a1a24" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="200" cy="230" rx="240" ry="16" fill="#fff" opacity=".12"/>'; extra = [[260, 60], [290, 80], [240, 90]].map(([x, y]) => '<path d="M' + x + ' ' + y + ' q5 -6 10 0 q5 -6 10 0 q-10 2 -20 0Z" fill="#0e0e1a"/>').join(''); break;
    case 'canyon': back = '<path d="M0 180 V90 H70 V110 H110 V180Z" fill="#b84a1a"/><path d="M280 180 V70 H340 V90 H400 V180Z" fill="#a8401a"/><path d="M0 100 H70 M280 80 H340" stroke="#e8784a" stroke-width="4"/>'; front = cactus(380, 236, .9); break;
    case 'aurora': back = stars() + ['#3aff9a', '#3ad8ff', '#a87aff'].map((c, i) => '<path d="M-20 ' + (60 + i * 14) + ' Q100 ' + (10 + i * 14) + ' 200 ' + (60 + i * 14) + ' T420 ' + (40 + i * 14) + '" stroke="' + c + '" stroke-width="' + (14 - i * 3) + '" fill="none" opacity=".55"/>').join('') + tri(70, 180, 180, 90, '#1a2a4a') + tri(340, 180, 200, 100, '#22325a') + tri(70, 104, 40, 20, '#e8f0ff') + '<rect x="0" y="176" width="400" height="20" fill="#0e2a4a"/>'; front = pine(30, 240, 1, '#123a3a', true) + pine(372, 240, 1.1, '#123a3a', true); break;
  }
  const gx = 200, gy = 226; // greenhouse base center
  const f = b.frame;
  const glass = b.id === 'reef' ? '#bfeaff' : '#e8fbff';
  const house = b.id === 'reef'
    ? '<path d="M120 ' + gy + ' A80 86 0 0 1 280 ' + gy + 'Z" fill="' + glass + '" fill-opacity=".35" stroke="' + f + '" stroke-width="4"/><path d="M200 ' + (gy - 86) + ' V' + gy + ' M140 ' + (gy - 50) + ' Q200 ' + (gy - 70) + ' 260 ' + (gy - 50) + ' M124 ' + (gy - 20) + ' Q200 ' + (gy - 34) + ' 276 ' + (gy - 20) : '<rect x="130" y="' + (gy - 62) + '" width="140" height="62" fill="' + glass + '" fill-opacity=".38" stroke="' + f + '" stroke-width="4"/><path d="M122 ' + (gy - 60) + ' L200 ' + (gy - 112) + ' L278 ' + (gy - 60) + 'Z" fill="' + glass + '" fill-opacity=".45" stroke="' + f + '" stroke-width="4" stroke-linejoin="round"/><path d="M165 ' + (gy - 62) + ' V' + gy + ' M235 ' + (gy - 62) + ' V' + gy + ' M200 ' + (gy - 112) + ' V' + (gy - 62) + ' M130 ' + (gy - 32) + ' H270 M161 ' + (gy - 84) + ' L239 ' + (gy - 84);
  const greenhouse = '<g>' + (b.id === 'cloud' ? '<path d="M90 ' + gy + ' Q200 ' + (gy + 60) + ' 310 ' + gy + 'Z" fill="#8a5a3a"/><path d="M90 ' + gy + ' Q200 ' + (gy + 18) + ' 310 ' + gy + 'Z" fill="#7ac05a"/>' : '') +
    house + '" stroke="' + f + '" stroke-width="3" fill="none"/>' +
    '<rect x="186" y="' + (gy - 34) + '" width="28" height="34" fill="' + f + '" opacity=".75"/>' +
    '<path d="M138 ' + (gy - 56) + ' l20 -20 M244 ' + (gy - 56) + ' l20 -20" stroke="#fff" stroke-width="3" opacity=".55" stroke-linecap="round"/>' +
    '<circle cx="150" cy="' + (gy - 10) + '" r="9" fill="#5ac05a"/><circle cx="252" cy="' + (gy - 10) + '" r="9" fill="#ff8ac0"/></g>';
  const groundTop = b.id === 'cloud' ? '' : '<path d="M0 ' + (gy - 8) + ' Q200 ' + (gy - 20) + ' 400 ' + (gy - 8) + ' V260 H0Z" fill="' + b.ground + '"/>';
  return '<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="' + k + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + b.sky[0] + '"/><stop offset="1" stop-color="' + b.sky[1] + '"/></linearGradient></defs><rect width="400" height="260" fill="url(#' + k + 's)"/>' + back + groundTop + greenhouse + front + extra + '</svg>';
}

window.Art2D = { BIOMES, biomeSVG, PLANTS, plantSVG };
})();
