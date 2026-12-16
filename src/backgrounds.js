// MINAMO HEARTBEAT - procedural PC-98 style backgrounds of drowned Tokyo, 2089.
// window.Backgrounds = { ids, get(id, time, season) } -> canvas 640x272 ('title' is 640x400).
// Everything is drawn into a 32-bit pixel buffer with crisp primitives (no antialiasing),
// ordered dithering via PC98.BAYER4, colours snapped to the 4096-colour space, then reduced
// to a small per-scene palette.
(function () {
  'use strict';
  const PC = window.PC98;
  const BAY = PC.BAYER4;
  const IDS = ['room', 'dock', 'market', 'library', 'divepoint', 'garage', 'ginza', 'cafe', 'radio',
    'rooftop', 'shrine', 'arcade', 'observatory', 'wheel', 'cinema', 'lantern', 'crossing', 'title'];
  const TIMES = ['day', 'evening', 'night'];
  const SEASONS = ['spring', 'summer', 'autumn', 'winter'];

  // ------------------------------------------------------------------ state
  let W = 640, H = 272, D = null;
  let CX0 = 0, CY0 = 0, CX1 = 640, CY1 = 272;
  let TIME = 'day', SEASON = 'spring', LK = 'out';
  let R = Math.random, Q = Math.random;
  let PROT = new Set();
  const isNight = () => TIME === 'night';
  const isEve = () => TIME === 'evening';
  const isDay = () => TIME === 'day';
  const isWinter = () => SEASON === 'winter';

  // ------------------------------------------------------------------ colour
  const clamp = v => (v < 0 ? 0 : v > 255 ? 255 : v);
  function pack(r, g, b) { return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0; }
  function unpack(c) { return [c & 255, (c >>> 8) & 255, (c >>> 16) & 255]; }
  function snapPack(r, g, b) { const s = PC.snap12(clamp(r), clamp(g), clamp(b)); return pack(s[0], s[1], s[2]); }
  function hx(r, g, b) { return '#' + ((1 << 24) | (clamp(Math.round(r)) << 16) | (clamp(Math.round(g)) << 8) | clamp(Math.round(b))).toString(16).slice(1); }
  function mul(h, f) { const c = PC.hex(h); return hx(c[0] * f, c[1] * f, c[2] * f); }
  function mixh(a, b, t) { const x = PC.hex(a), y = PC.hex(b); return hx(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t); }

  // lighting: multiply + add per time, separate sets for outdoor and interior
  const LIGHT = {
    out: { day: [1, 1, 1, 0, 0, 0], evening: [0.98, 0.7, 0.76, 22, 0, 30], night: [0.26, 0.3, 0.5, 6, 8, 30] },
    in: { day: [1, 1, 1, 0, 0, 0], evening: [1.0, 0.86, 0.78, 10, 0, 8], night: [0.6, 0.47, 0.5, 12, 6, 22] },
  };
  const ccache = new Map();
  function lit(h) {
    const k = LK + TIME + h; let c = ccache.get(k);
    if (c === undefined) {
      const x = PC.hex(h), L = LIGHT[LK][TIME];
      c = snapPack(x[0] * L[0] + L[3], x[1] * L[1] + L[4], x[2] * L[2] + L[5]);
      ccache.set(k, c);
    }
    return c;
  }
  function raw(h) { const k = '#' + h; let c = ccache.get(k); if (c === undefined) { const x = PC.hex(h); c = snapPack(x[0], x[1], x[2]); ccache.set(k, c); } return c; }
  function em(h) { const c = raw(h); PROT.add(c); return c; } // emissive: never merged away
  const tc = (d, e, n) => raw(TIME === 'day' ? d : TIME === 'evening' ? e : n);
  const tce = (d, e, n) => em(TIME === 'day' ? d : TIME === 'evening' ? e : n);
  function mat(h) { return { l: lit(mixh(h, '#ffffff', 0.3)), b: lit(h), s: lit(mul(h, 0.74)), d: lit(mul(h, 0.5)) }; }
  const OL = () => lit('#1c1424');
  const sg = c => raw(mixh(c, LK === 'in' ? '#6a4a40' : '#2a2440', 0.58)); // soft light-pool colour

  // ------------------------------------------------------------------ raster
  function clip(x0, y0, x1, y1) { CX0 = Math.max(0, x0); CY0 = Math.max(0, y0); CX1 = Math.min(W, x1); CY1 = Math.min(H, y1); }
  function noclip() { CX0 = 0; CY0 = 0; CX1 = W; CY1 = H; }
  // brush: number = solid, [a,b,lvl] = ordered dither (lvl/16 of b), [c,lvl] = sparse overlay
  function span(y, x0, x1, c) {
    y = Math.round(y); x0 = Math.round(x0); x1 = Math.round(x1);
    if (y < CY0 || y >= CY1) return;
    if (x0 < CX0) x0 = CX0; if (x1 > CX1) x1 = CX1; if (x1 <= x0) return;
    const o = y * W;
    if (typeof c === 'number') { D.fill(c, o + x0, o + x1); return; }
    const row = BAY[y & 3];
    if (c.length === 3) { const a = c[0], b = c[1], l = c[2]; for (let x = x0; x < x1; x++) D[o + x] = row[x & 3] < l ? b : a; }
    else { const b = c[0], l = c[1]; for (let x = x0; x < x1; x++) if (row[x & 3] < l) D[o + x] = b; }
  }
  function rect(x, y, w, h, c) {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    for (let yy = Math.max(y, CY0), y1 = Math.min(y + h, CY1); yy < y1; yy++) span(yy, x, x + w, c);
  }
  function px(x, y, c) {
    x = Math.round(x); y = Math.round(y);
    if (x < CX0 || y < CY0 || x >= CX1 || y >= CY1) return;
    if (typeof c === 'number') D[y * W + x] = c; else span(y, x, x + 1, c);
  }
  function hl(x0, x1, y, c) { span(Math.round(y), Math.round(x0), Math.round(x1), c); }
  function vl(x, y0, y1, c) { rect(x, y0, 1, y1 - y0, c); }
  function line(x0, y0, x1, y1, c) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let e = dx + dy, n = 0;
    for (;;) {
      px(x0, y0, c); if ((x0 === x1 && y0 === y1) || n++ > 4000) break;
      const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; }
    }
  }
  function poly(p, c) {
    const n = p.length >> 1; let y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < n; i++) { const y = p[2 * i + 1]; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    y0 = Math.max(CY0, Math.floor(y0)); y1 = Math.min(CY1 - 1, Math.ceil(y1));
    const xs = [];
    for (let y = y0; y <= y1; y++) {
      const sy = y + 0.5; xs.length = 0;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, ay = p[2 * i + 1], by = p[2 * j + 1];
        if ((ay <= sy && by > sy) || (by <= sy && ay > sy)) { const ax = p[2 * i], bx = p[2 * j]; xs.push(ax + (sy - ay) * (bx - ax) / (by - ay)); }
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) span(y, Math.round(xs[k]), Math.round(xs[k + 1]), c);
    }
  }
  function quad(a, b, c, d, col) { poly([a[0], a[1], b[0], b[1], c[0], c[1], d[0], d[1]], col); }
  function ell(cx, cy, rx, ry, c) {
    cx = Math.round(cx); cy = Math.round(cy);
    if (rx < 0.5 && ry < 0.5) { px(cx, cy, c); return; }
    const iry = Math.round(ry);
    for (let dy = -iry; dy <= iry; dy++) {
      const t = dy / (ry + 0.5), dx = Math.round(rx * Math.sqrt(Math.max(0, 1 - t * t)));
      span(cy + dy, cx - dx, cx + dx + 1, c);
    }
  }
  function ring(cx, cy, rx, ry, c, steps) {
    steps = steps || Math.max(24, Math.round((rx + ry) * 3));
    for (let i = 0; i < steps; i++) { const a = i / steps * Math.PI * 2; px(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, c); }
  }
  function grad(x, y, w, h, stops) {
    const n = stops.length;
    x = Math.round(x); y = Math.round(y);
    const xa = Math.max(CX0, x), xb = Math.min(CX1, x + Math.round(w));
    for (let yy = 0; yy < h; yy++) {
      const Y = y + yy; if (Y < CY0 || Y >= CY1) continue;
      const f = (yy / Math.max(1, h - 1)) * (n - 1), i0 = Math.min(n - 2, Math.floor(f)), t = f - i0;
      const a = stops[i0], b = stops[i0 + 1], row = BAY[Y & 3], o = Y * W;
      for (let xx = xa; xx < xb; xx++) D[o + xx] = t > (row[xx & 3] + 0.5) / 16 ? b : a;
    }
  }
  // mirror rows above base(x) to below it, with wobble, skipped ripple rows and dithered tint
  function refl(x0, x1, base, depth, o) {
    o = o || {};
    const amp = o.amp == null ? 1 : o.amp, skip = o.skip == null ? 3 : o.skip, lvl = o.lvl == null ? 6 : o.lvl;
    const tint = o.tint, sq = o.squash || 1, ph = o.phase || 0, only = o.only;
    const mask = new Set(waterStops().map(raw)); mask.add(tc('#d4f2ff', '#ffd4a0', '#5a68b0')); mask.add(tc('#164a76', '#3a1e52', '#060820'));
    x0 = Math.max(CX0, Math.round(x0)); x1 = Math.min(CX1, Math.round(x1));
    const fn = typeof base === 'function';
    for (let x = x0; x < x1; x++) {
      const b = Math.round(fn ? base(x) : base);
      for (let d = 0; d < depth; d++) {
        const dy = b + d; if (dy >= CY1) break; if (dy < CY0) continue;
        if (skip && dy % skip === 0) continue;
        const sy = b - 1 - Math.round(d * sq); if (sy < 0) break;
        const off = Math.round(Math.sin(dy * 0.7 + ph) * amp * (0.4 + d / depth));
        let sx = x - off; if (sx < 0) sx = 0; if (sx >= W) sx = W - 1;
        if (BAY[dy & 3][x & 3] < lvl) { if (tint != null) D[dy * W + x] = tint; continue; }
        const sc = D[sy * W + sx]; if (only ? only[sy * W + sx] !== sc : !mask.has(sc)) D[dy * W + x] = sc;
      }
    }
  }

  // ------------------------------------------------------------------ fonts
  const F5 = {}, F3 = {}, KANA = {};
  (function () {
    const f5 = {
      A: '0E11111F111111', B: '1E11111E11111E', C: '0E11101010110E', D: '1E11111111111E', E: '1F10101E10101F',
      F: '1F10101E101010', G: '0E11101711110F', H: '1111111F111111', I: '0E04040404040E', J: '0702020202120C',
      K: '11121418141211', L: '1010101010101F', M: '111B1515111111', N: '11111915131111', O: '0E11111111110E',
      P: '1E11111E101010', Q: '0E11111115120D', R: '1E11111E141211', S: '0F10100E01011E', T: '1F040404040404',
      U: '1111111111110E', V: '1111111111 0A04'.replace(' ', ''), W: '1111111515150A', X: '11110A040A1111', Y: '11110A04040404',
      Z: '1F01020408101F', 0: '0E111315191 10E'.replace(' ', ''), 1: '040C040404040E', 2: '0E11010204081F', 3: '1F02040201110E',
      4: '02060A121F0202', 5: '1F101E0101110E', 6: '0608101E11110E', 7: '1F010204080808', 8: '0E11110E11110E',
      9: '0E11110F01020C', '-': '0000001F000000', '.': '00000000000C0C', '!': '04040404040004', "'": '04040800000000',
      '&': '0C121408151 20D'.replace(' ', ''), '/': '01010204081010', ':': '000C0C000C0C00', ' ': '00000000000000',
      '*': '000A1F1F0E0400', '+': '0004041F040400', '?': '0E110102040004', '#': '0A0A1F0A1F0A0A',
    };
    for (const k in f5) { const s = f5[k], a = []; for (let i = 0; i < 7; i++) a.push(parseInt(s.substr(i * 2, 2), 16)); F5[k] = a; }
    const f3 = {
      A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227',
      J: '11152', K: '55655', L: '44447', M: '57755', N: '65555', O: '25552', P: '65644', Q: '25563', R: '65655',
      S: '34216', T: '72222', U: '55557', V: '55552', W: '55775', X: '55255', Y: '55222', Z: '71247',
      0: '75557', 1: '26227', 2: '61247', 3: '61216', 4: '55711', 5: '74616', 6: '34757', 7: '71222', 8: '75757',
      9: '75716', '-': '00700', '.': '00002', ' ': '00000', ':': '02020', '/': '11244', '*': '57720', '!': '22202', "'": '22000',
    };
    for (const k in f3) F3[k] = f3[k].split('').map(Number);
    const kn = {
      'ラ': ['.#####.', '.......', '#######', '......#', '.....#.', '....#..', '..##...'],
      'ー': ['.......', '.......', '.......', '#######', '.......', '.......', '.......'],
      '|': ['...#...', '...#...', '...#...', '...#...', '...#...', '...#...', '...#...'],
      'メ': ['.....#.', '.....#.', '.#..#..', '..##...', '..#.#..', '.#...#.', '#......'],
      'ン': ['.#.....', '..#...#', '......#', '.....#.', '....#..', '..##...', '##.....'],
      'カ': ['..#....', '..#....', '#######', '..#...#', '..#...#', '.#....#', '#...##.'],
      'フ': ['#######', '......#', '......#', '.....#.', '....#..', '...#...', '.##....'],
      'ェ': ['.......', '.......', '.#####.', '...#...', '...#...', '.#####.', '.......'],
      'ゲ': ['.#..#.#', '.#####.', '#...#..', '....#..', '....#..', '...#...', '..#....'],
      'ム': ['...#...', '...#...', '..#....', '..#....', '.#..#..', '.#...#.', '#######'],
      'ス': ['#######', '......#', '.....#.', '....#..', '...#.#.', '..#...#', '##.....'],
      'シ': ['##.....', '......#', '##....#', '.....#.', '....#..', '..##...', '##.....'],
      'ジ': ['##..#.#', '......#', '##....#', '.....#.', '....#..', '..##...', '##.....'],
      'タ': ['..#....', '..#####', '.#....#', '#.#..#.', '...##..', '...#...', '.##....'],
      'コ': ['#######', '......#', '......#', '......#', '......#', '......#', '#######'],
      'ヤ': ['.#.....', '.#..###', '.####.#', '.#...#.', '..#....', '..#....', '..#....'],
      'キ': ['...#...', '.#####.', '...#...', '#######', '...#...', '...#...', '...#...'],
      'ミ': ['.###...', '....##.', '.......', '.###...', '....##.', '.......', '.#####.'],
      'ナ': ['...#...', '...#...', '#######', '...#...', '...#...', '..#....', '##.....'],
      'モ': ['.#####.', '...#...', '#######', '...#...', '...#...', '...#...', '...####'],
      'ク': ['..#....', '..#####', '.#....#', '#.....#', '.....#.', '....#..', '..##...'],
      'オ': ['....#..', '#######', '....#..', '...##..', '..#.#..', '.#..#..', '#..##..'],
      'ゴ': ['.....#.', '######.', '.....#.', '.....#.', '.....#.', '.....#.', '######.'],
      '本': ['...#...', '#######', '..###..', '.#.#.#.', '#..#..#', '.#####.', '...#...'],
      '湯': ['#.####.', '..#..#.', '#.####.', '.######', '#..#.#.', '..#.#.#', '#.#..##'],
      '酒': ['#######', '..#.#..', '#######', '.##.##.', '#.###.#', '.#...#.', '#######'],
      '月': ['.#####.', '.#...#.', '.#####.', '.#...#.', '.#####.', '.#...#.', '#...##.'],
      '水': ['...#...', '...#..#', '##.#.#.', '..###..', '.#.#.#.', '#..#..#', '..##...'],
      '大': ['...#...', '...#...', '#######', '...#...', '..#.#..', '.#...#.', '#.....#'],
      '中': ['...#...', '#######', '#..#..#', '#######', '...#...', '...#...', '...#...'],
      '祭': ['##.#.##', '.#.###.', '#.#...#', '.#####.', '...#...', '.#.#.#.', '#..#..#'],
      '映': ['###.#..', '#.#####', '###.#.#', '#.#####', '###.#..', '#..#.#.', '#.#...#'],
      '画': ['#######', '.......', '#.###.#', '#.#.#.#', '#.###.#', '#.#.#.#', '#######'],
    };
    for (const k in kn) KANA[k] = kn[k];
  })();
  function text(str, x, y, c, o) {
    o = o || {}; const f3 = o.font === 3, f = f3 ? F3 : F5, gw = f3 ? 3 : 5, gh = f3 ? 5 : 7, s = o.scale || 1, sp = o.sp == null ? 1 : o.sp;
    let cx = Math.round(x);
    for (const ch of String(str).toUpperCase()) {
      const g = f[ch];
      if (g) for (let r = 0; r < gh; r++) for (let b = 0; b < gw; b++) if (g[r] & (1 << (gw - 1 - b))) rect(cx + b * s, y + r * s, s, s, c);
      cx += (gw + sp) * s;
    }
  }
  function textW(str, font, scale, sp) { const gw = font === 3 ? 3 : 5; sp = sp == null ? 1 : sp; return str.length * (gw + sp) * (scale || 1) - sp * (scale || 1); }
  function kana(str, x, y, c, vertical, s) {
    s = s || 1; let i = 0;
    for (let ch of str) {
      if (vertical && ch === 'ー') ch = '|';
      const g = KANA[ch];
      if (g) for (let r = 0; r < 7; r++) for (let b = 0; b < 7; b++) if (g[r][b] === '#') rect(x + (vertical ? 0 : i * 8 * s) + b * s, y + (vertical ? i * 8 * s : 0) + r * s, s, s, c);
      i++;
    }
  }

  // ------------------------------------------------------------------ sky
  function skyStops() {
    if (TIME === 'day') return ({
      spring: ['#3a7ad0', '#5a96e2', '#80b4f0', '#b4d6f8', '#e4f0f8'],
      summer: ['#1650c8', '#2a72e2', '#58a2f2', '#9cd0fa', '#dcf4ff'],
      autumn: ['#3466b8', '#5088d0', '#80aade', '#bcd2e4', '#f0e2c8'],
      winter: ['#6884aa', '#86a0c0', '#a6b8d0', '#c6d2e0', '#e8ecf0'],
    })[SEASON];
    if (TIME === 'evening') return ({
      spring: ['#241e5a', '#4a2a78', '#8a3a84', '#d05a7a', '#f49060', '#ffd080'],
      summer: ['#181a56', '#3e2a7e', '#9a3a88', '#e8605a', '#ffa448', '#ffe08a'],
      autumn: ['#24184a', '#5a2a6a', '#b04a5c', '#ee7838', '#ffae48', '#ffd890'],
      winter: ['#262856', '#443a78', '#7a4a88', '#c06a92', '#eca090', '#f8d0b0'],
    })[SEASON];
    return isWinter() ? ['#060a1e', '#0c1434', '#16204a', '#202c5c', '#2c3868', '#3a4272']
      : ['#04061a', '#0a0e30', '#121a48', '#1a2658', '#262e66', '#3a3472'];
  }
  function sky(y0, y1) { grad(0, y0, W, y1 - y0, skyStops().map(raw)); }
  function stars(y0, y1, n) {
    const a = em('#ffffff'), b = raw('#a8b0e8'), c = raw('#6870b0');
    for (let i = 0; i < n; i++) {
      const x = Q() * W, y = y0 + Math.pow(Q(), 1.5) * (y1 - y0), v = Q();
      if (v < 0.06) { px(x, y, a); px(x - 1, y, c); px(x + 1, y, c); px(x, y - 1, c); px(x, y + 1, c); }
      else px(x, y, v < 0.35 ? a : v < 0.7 ? b : c);
    }
  }
  function moon(cx, cy, r) {
    ell(cx, cy, r + 8, r + 8, [raw('#2a3478'), 5]);
    ell(cx, cy, r + 4, r + 4, [raw('#4a56a0'), 7]);
    ell(cx, cy, r, r, em('#fff4d0'));
    ell(cx + r * 0.3, cy + r * 0.25, r * 0.7, r * 0.6, [raw('#e8dcb0'), 6]);
    ell(cx - r * 0.35, cy - r * 0.2, r * 0.22, r * 0.18, raw('#e0d2a8'));
    ell(cx + r * 0.25, cy + r * 0.4, r * 0.16, r * 0.14, raw('#e0d2a8'));
    ell(cx + r * 0.4, cy - r * 0.35, r * 0.12, r * 0.1, raw('#e0d2a8'));
  }
  function sunset(cx, hz, r) {
    const cy = hz - Math.round(r * 0.35);
    ell(cx, cy, r * 2.2, r * 1.6, [em('#ffc070'), 3]);
    ell(cx, cy, r * 1.5, r * 1.2, [em('#ffd890'), 4]);
    const cols = [em('#fff6c0'), em('#ffd870'), em('#ffa850'), em('#ff6a50')];
    for (let dy = -r; dy <= r; dy++) {
      const y = cy + dy; if (y >= hz) break;
      if (dy > 0) { const k = Math.floor(dy / (r / 4)); const per = 6 - Math.min(3, k); if (dy % per < Math.min(per - 1, k)) continue; }
      const t = (dy + r) / (2 * r), f = t * (cols.length - 1), i0 = Math.min(cols.length - 2, Math.floor(f));
      const dx = Math.round(r * Math.sqrt(Math.max(0, 1 - (dy / (r + 0.5)) ** 2)));
      span(y, cx - dx, cx + dx + 1, [cols[i0], cols[i0 + 1], Math.round((f - i0) * 16)]);
    }
  }
  function daySun(cx, cy) {
    ell(cx, cy, 22, 22, [raw('#f0f8ff'), 3]);
    ell(cx, cy, 14, 14, [raw('#ffffff'), 7]);
    ell(cx, cy, 8, 8, em('#fffef0'));
  }
  function cloudCols() {
    if (TIME === 'day') return isWinter() ? ['#f4f6f8', '#d4dce6', '#a4b0c2'] : ['#ffffff', '#e2ecf8', '#a6bcd8'];
    if (TIME === 'evening') return ['#ffe2b0', '#f29a96', '#8a4a88'];
    return ['#56629a', '#343e70', '#1e2650'];
  }
  function cloud(cx, cy, w, h, rr) {
    rr = rr || Q;
    const [hi, mid, sh] = cloudCols().map(raw);
    const n = Math.max(2, Math.round(w / (h * 1.0)));
    const bl = [];
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const br = h * (0.4 + 0.6 * Math.sin(Math.PI * t)) * (0.75 + rr() * 0.4);
      bl.push([cx - w / 2 + t * w + (rr() - 0.5) * h * 0.3, br]);
    }
    for (const [bx, br] of bl) ell(bx, cy - br * 0.5 + 2, br * 1.15, br * 0.8, sh);
    rect(cx - w / 2 - 2, cy - 1, w + 4, 3, sh);
    for (const [bx, br] of bl) ell(bx, cy - br * 0.55, br * 1.1, br * 0.78, [sh, mid, 10]);
    for (const [bx, br] of bl) ell(bx - 1, cy - br * 0.62, br * 1.0, br * 0.68, mid);
    for (const [bx, br] of bl) ell(bx - br * 0.22, cy - br * 0.78, br * 0.7, br * 0.45, [mid, hi, 10]);
    for (const [bx, br] of bl) ell(bx - br * 0.3, cy - br * 0.86, br * 0.5, br * 0.32, hi);
  }
  function streak(cx, cy, w) {
    const [hi, mid] = cloudCols().map(raw);
    ell(cx, cy, w / 2, 2, [mid, 10]); ell(cx - w * 0.1, cy - 1, w * 0.35, 1, hi);
  }
  function clouds(hz, o) {
    const cy = o.cloudY || 40, rr = PC.rng(991 + (o.seed || 0) + SEASONS.indexOf(SEASON) * 13);
    if (SEASON === 'summer') {
      cloud(o.cumX == null ? 90 : o.cumX, hz - 12, 150, 44, rr);
      cloud((o.cumX == null ? 90 : o.cumX) + 30, hz - 46, 80, 30, rr);
      cloud(560, hz - 10, 130, 30, rr);
      cloud(380, cy, 60, 12, rr);
    } else if (SEASON === 'autumn') {
      for (let i = 0; i < 14; i++) streak(rr() * W, cy - 20 + rr() * 50, 30 + rr() * 70);
      for (let i = 0; i < 40; i++) { const x = 380 + rr() * 220, y = 14 + rr() * 30; ell(x, y, 3, 1, [raw(cloudCols()[1]), 10]); }
    } else if (SEASON === 'winter') {
      const [hi, mid, sh] = cloudCols().map(raw);
      rect(0, 0, W, 10, sh);
      for (let x = -20; x < W + 20; x += 18 + rr() * 14) ell(x, 10 + rr() * 6, 16 + rr() * 10, 7 + rr() * 5, sh);
      for (let x = -20; x < W + 20; x += 22 + rr() * 16) ell(x, 4 + rr() * 4, 18 + rr() * 8, 6, [sh, mid, 8]);
      cloud(500, cy + 16, 90, 14, rr);
      for (let i = 0; i < 6; i++) streak(rr() * W, 30 + rr() * 50, 40 + rr() * 60);
    } else {
      cloud(120, cy + 6, 90, 16, rr); cloud(500, cy - 8, 70, 13, rr); cloud(610, hz - 24, 80, 14, rr);
      for (let i = 0; i < 4; i++) streak(rr() * W, 20 + rr() * 60, 40 + rr() * 50);
    }
  }

  // ------------------------------------------------------------------ water
  function waterStops() {
    if (TIME === 'day') return isWinter() ? ['#9cc0d4', '#5c90b0', '#3a7298', '#285a80', '#1c4468']
      : ['#8cc8e0', '#48a0c8', '#2c80b0', '#1c6094', '#124a78'];
    if (TIME === 'evening') return ['#f0a88a', '#b46a8c', '#6e3e7c', '#462a62', '#2a1a48'];
    return ['#363e7a', '#242a62', '#181e4c', '#10163a', '#080c26'];
  }
  function waterTint() { return raw(waterStops()[2]); }
  function water(y0, y1, x0, x1) { x0 = x0 || 0; x1 = x1 == null ? W : x1; grad(x0, y0, x1 - x0, y1 - y0, waterStops().map(raw)); }
  function ripples(y0, y1, n, x0, x1) {
    x0 = x0 || 0; x1 = x1 == null ? W : x1;
    const hi = tc('#d4f2ff', '#ffd4a0', '#5a68b0'), lo = tc('#164a76', '#3a1e52', '#060820');
    for (let i = 0; i < n; i++) {
      const t = Math.pow(Q(), 0.9), y = y0 + t * (y1 - y0), len = 2 + t * 16 * Q(), x = x0 + Q() * (x1 - x0);
      hl(x, x + len, y, Q() < 0.55 ? hi : lo);
    }
  }
  function glint(cx, y0, y1, wmax, cols) {
    for (let y = y0; y < y1; y += 2) {
      const t = (y - y0) / (y1 - y0), w = (0.3 + 0.7 * Q()) * wmax * (0.4 + t);
      const ox = (Q() - 0.5) * 6 * (0.5 + t);
      hl(cx + ox - w / 2, cx + ox + w / 2, y, cols[Q() < 0.5 ? 0 : 1]);
    }
  }

  // ------------------------------------------------------------------ far city
  function tokyoTower(x, base, h) {
    const night = isNight();
    const red = night ? em('#ff8a40') : lit('#e04a2a'), wht = night ? em('#ffd8a0') : lit('#f0ece6'), dk = lit('#5a2a30');
    const top = base - h;
    const hwAt = y => 0.6 + Math.pow((y - top) / h, 1.7) * h * 0.24;
    let prev = null;
    for (let y = top; y < base; y++) {
      const t = (y - top) / h, hw = hwAt(y), c = Math.floor(t * 9) % 2 ? wht : red;
      px(x - hw, y, c); px(x + hw, y, c);
      if ((y - top) % 5 === 0) { hl(x - hw, x + hw + 1, y, c); if (prev != null) { line(x - hwAt(prev), prev, x + hw, y, dk); line(x + hwAt(prev), prev, x - hw, y, dk); } prev = y; }
    }
    const d1 = Math.round(top + h * 0.42), d2 = Math.round(top + h * 0.2);
    rect(x - hwAt(d1) - 2, d1, hwAt(d1) * 2 + 5, 3, night ? em('#fff0c0') : wht);
    rect(x - hwAt(d2) - 1, d2, hwAt(d2) * 2 + 3, 2, night ? em('#fff0c0') : wht);
    vl(x, top - h * 0.18, top, red);
    if (night) px(x, top - h * 0.18, em('#ff3030'));
  }
  function skytree(x, base, h) {
    const c = tc('#c8d8e6', '#c88aa8', '#3a4890'), c2 = tc('#a8b8cc', '#a0688c', '#2a3474');
    const top = base - h;
    for (let y = top; y < base; y++) { const t = (y - top) / h, hw = 0.5 + t * t * 5; hl(x - hw, x + hw + 1, y, c); px(x + hw, y, c2); }
    const p1 = top + h * 0.28, p2 = top + h * 0.45;
    rect(x - 3, p1, 7, 3, c); rect(x - 4, p2, 9, 4, c);
    if (isNight()) { hl(x - 3, x + 4, p1 + 1, em('#c0b0ff')); hl(x - 4, x + 5, p2 + 1, em('#a0d8ff')); px(x, top - 1, em('#ff4040')); for (let y = top + 6; y < base; y += 7) px(x, y, em('#8090ff')); }
  }
  function farCity(base, o) {
    o = o || {};
    const calm = o.calm || [9999, -1];
    const far = tc('#a4c0dc', '#a6648e', '#20265a'), farS = tc('#94b2d2', '#94567e', '#1a1f4e');
    let x = -6;
    while (x < W) {
      const w = 8 + Math.floor(R() * 20); let h = 6 + R() * (o.h1 || 30);
      if (x + w > calm[0] && x < calm[1]) h *= 0.55;
      const t = base - Math.round(h);
      rect(x, t, w, base - t, far); rect(x + w - 2, t, 2, base - t, farS);
      const v = R();
      if (v < 0.25) vl(x + 3, t - 6, t, far); else if (v < 0.4) rect(x + 2, t - 3, 5, 3, far);
      x += w + (R() < 0.3 ? 3 : 0);
    }
    if (o.tower != null) tokyoTower(o.tower, base + 2, o.towerH || 70);
    if (o.needle != null) skytree(o.needle, base + 2, o.needleH || 110);
    const mid = tc('#7a98bc', '#6c3c6e', '#141838'), midS = tc('#6884aa', '#58305e', '#0e1230');
    const winD = tc('#a8c4e0', '#9a5a80', '#0c0e24'), coral = tc('#b89090', '#a04a62', '#2a1838');
    const lw = [em('#ffd070'), em('#ffb060'), em('#fff0b0')];
    x = -10;
    while (x < W) {
      const w = 12 + Math.floor(R() * 24); let h = 10 + R() * (o.h2 || 44);
      if (x + w > calm[0] && x < calm[1]) h *= 0.5;
      const t = base - Math.round(h);
      rect(x, t, w, base - t, mid); rect(x + w - 3, t, 3, base - t, midS);
      for (let wy = t + 3; wy < base - 4; wy += 4) for (let wx = x + 2; wx < x + w - 4; wx += 3) {
        const v = R(), on = (isNight() && v < 0.22) || (isEve() && v < 0.07);
        if (on) px(wx, wy, lw[Math.floor(v * 30) % 3]); else if (v < 0.5) px(wx, wy, winD);
      }
      hl(x, x + w, base - 1, coral); hl(x, x + w, base - 2, [coral, 8]);
      const v = R();
      if (v < 0.2) { vl(x + 4, t - 8, t, mid); if (isNight()) px(x + 4, t - 8, em('#ff4040')); }
      else if (v < 0.35) { rect(x + 3, t - 4, 6, 4, mid); }
      else if (v < 0.45 && !isDay()) { rect(x + 2, t + 2, w - 6, 2, em(R() < 0.5 ? '#ff60a0' : '#60e0ff')); }
      x += w + (R() < 0.4 ? 4 : 0);
    }
  }
  function vista(o) {
    const hz = o.hz;
    sky(0, hz + 2);
    if (isNight()) { stars(0, hz - 16, o.stars || 130); if (o.moonX !== false) moon(o.moonX == null ? 520 : o.moonX, o.moonY || 40, o.moonR || 12); }
    else if (isEve()) sunset(o.sunX == null ? 320 : o.sunX, hz, o.sunR || 26);
    else if (o.sunDay) daySun(o.sunDay[0], o.sunDay[1]);
    clouds(hz, o);
    farCity(hz, o);
    water(hz, H);
    refl(0, W, hz, o.reflD || 46, { lvl: 8, skip: 3 });
    if (isEve()) glint(o.sunX == null ? 320 : o.sunX, hz + 2, Math.min(H, hz + 90), 40, [em('#ffd070'), em('#ff9a50')]);
    if (isNight() && o.moonX !== false) glint(o.moonX == null ? 520 : o.moonX, hz + 2, Math.min(H, hz + 80), 18, [em('#fff0c0'), raw('#8890d0')]);
    ripples(hz + 2, H, o.ripples || 160);
  }

  // ------------------------------------------------------------------ city parts
  function coralCol(cx, top, base) {
    const silt = lit('#a89878'), cor = lit('#e07a74'), pch = lit('#f2aa88'), alg = lit('#3a8a7a'), dalg = lit('#22544c');
    top = Math.round(top); base = Math.round(base); const hh = base - top; if (hh <= 0) return;
    for (let y = top; y < base; y++) {
      const t = (base - y) / hh; const b = BAY[y & 3][cx & 3];
      let c;
      if (t > 0.8) c = b < 5 ? silt : -1;
      else if (t > 0.5) c = b < 9 ? cor : (b < 12 ? pch : silt);
      else if (t > 0.22) c = b < 6 ? pch : (b < 12 ? cor : alg);
      else c = b < 10 ? alg : dalg;
      if (c !== -1) px(cx, y, c);
    }
  }
  function coral(x, w, base, h) {
    const silt = lit('#a89878'), barn = lit('#ece4d2'), pur = lit('#a85aa0'), dalg = lit('#22544c');
    for (let cx = x; cx < x + w; cx++) {
      const hh = Math.round(h * (0.8 + 0.25 * Math.sin(cx * 0.37 + x) + 0.15 * Math.sin(cx * 1.3)));
      coralCol(cx, base - hh, base);
      if (R() < 0.12) px(cx, base - Math.round(hh * (0.3 + R() * 0.4)), barn);
      if (R() < 0.05) { const yy = base - hh * 0.5; px(cx, yy, pur); px(cx, yy - 1, pur); }
      if (R() < 0.06) vl(cx, base - hh - 2 - R() * 10, base - hh, [silt, 8]);
    }
    hl(x, x + w, base - 1, dalg);
  }
  function snowCap(x, y, w) {
    if (!isWinter()) return;
    const s = lit('#f6f8ff'), s2 = lit('#c8d4ec');
    rect(x - 1, y - 2, w + 2, 2, s); hl(x - 1, x + w + 1, y, [s2, 8]);
    for (let i = x; i < x + w; i++) if (Q() < 0.15) px(i, y, s);
  }
  function seasonLeaf() {
    return ({
      spring: ['#ffe6f0', '#f6b0ca', '#d0789c'], summer: ['#6cc04c', '#38883a', '#1c582c'],
      autumn: ['#f8b444', '#e0682a', '#a43a22'], winter: ['#8a9a7a', '#5a6a54', '#3a4638'],
    })[SEASON];
  }
  function greenLeaf() { return ({ spring: ['#9ad860', '#5aa840', '#2e7032'], summer: ['#6cc04c', '#38883a', '#1c582c'], autumn: ['#c8a040', '#a06a2a', '#6a4a22'], winter: ['#6a8a6a', '#4a6650', '#2e4434'] })[SEASON]; }
  function tree(x, base, s, o) {
    o = o || {};
    const trunk = lit('#5a3a2c'), tk2 = lit('#3a2420');
    const th = Math.round(s * 1.2);
    rect(x - 1, base - th, 3, th, trunk); vl(x + 1, base - th, base, tk2);
    const cy = base - th - s * 0.4;
    if (isWinter() && !o.ever) {
      const br = (x0, y0, a, len, d) => {
        const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len;
        line(x0, y0, x1, y1, d > 1 ? trunk : tk2);
        if (d > 0) { br(x1, y1, a - 0.5 - R() * 0.3, len * 0.68, d - 1); br(x1, y1, a + 0.45 + R() * 0.3, len * 0.66, d - 1); }
        else px(x1, y1 - 1, lit('#f6f8ff'));
      };
      br(x, base - th + 1, -Math.PI / 2, s * 0.7, 3);
      return;
    }
    const L = (o.ever ? ['#4a9a5a', '#2a6a40', '#143a2a'] : (o.green ? greenLeaf() : seasonLeaf())).map(lit);
    const bl = [];
    const n = 6 + Math.floor(s / 6);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + R(); const rr = s * (0.35 + R() * 0.3);
      bl.push([x + Math.cos(a) * s * 0.55, cy + Math.sin(a) * s * 0.4, rr]);
    }
    bl.push([x, cy - s * 0.2, s * 0.55]);
    for (const [bx, by, r] of bl) ell(bx + 1, by + 2, r, r * 0.85, L[2]);
    for (const [bx, by, r] of bl) ell(bx, by, r * 0.95, r * 0.8, [L[2], L[1], 10]);
    for (const [bx, by, r] of bl) ell(bx - 1, by - 1, r * 0.8, r * 0.65, L[1]);
    for (const [bx, by, r] of bl) ell(bx - r * 0.3, by - r * 0.35, r * 0.45, r * 0.35, [L[1], L[0], 9]);
    if (isWinter() && o.ever) for (const [bx, by, r] of bl) hl(bx - r * 0.6, bx + r * 0.4, by - r * 0.7, lit('#f6f8ff'));
    if (SEASON === 'spring' && !o.ever && !o.green) for (let i = 0; i < s; i++) px(x + (R() - 0.5) * s * 2.6, base - R() * 4, lit('#f6b0ca'));
  }
  function bush(x, y, w, h, cols) {
    const L = (cols || greenLeaf()).map(lit);
    for (let i = 0; i < w / 5; i++) { const bx = x + 3 + i * 5 + R() * 2, r = h * (0.6 + R() * 0.4); ell(bx, y - r * 0.6, r * 0.9, r * 0.7, L[2]); ell(bx - 1, y - r * 0.75, r * 0.7, r * 0.5, L[1]); px(bx - 2, y - r, L[0]); }
  }
  function garden(x0, x1, y) {
    const box = lit('#8a5a3a'), boxd = lit('#5a3a26');
    rect(x0, y - 4, x1 - x0, 4, box); hl(x0, x1, y - 4, lit('#a87048')); hl(x0, x1, y - 1, boxd);
    bush(x0, y - 4, x1 - x0 - 4, 5);
    const fl = ({ spring: ['#ffd0e0', '#ffe070'], summer: ['#e83a3a', '#ffe040'], autumn: ['#f08a20', '#c04020'], winter: ['#f6f8ff', '#f6f8ff'] })[SEASON].map(lit);
    for (let i = x0 + 2; i < x1 - 2; i += 3 + Math.floor(R() * 4)) px(i, y - 6 - R() * 4, fl[R() < 0.5 ? 0 : 1]);
    if (SEASON === 'summer') for (let i = x0 + 4; i < x1 - 2; i += 9) { vl(i, y - 14, y - 4, lit('#8a6a3a')); px(i - 1, y - 11, fl[0]); px(i + 1, y - 9, fl[0]); }
    if (SEASON === 'autumn') for (let i = x0 + 5; i < x1 - 4; i += 12) { ell(i, y - 6, 3, 2, lit('#e88a2a')); px(i - 1, y - 7, lit('#ffc060')); }
    snowCap(x0, y - 7, x1 - x0);
  }
  const CLOTH = ['#f2eee4', '#e05a5a', '#5a8ad8', '#f0c040', '#6ab07a', '#e08ac0', '#f08a40', '#8a6ad0'];
  function laundry(x0, y0, x1, y1, sag, o) {
    o = o || {};
    const lc = lit('#3a3440'), n = Math.abs(x1 - x0), dir = x1 > x0 ? 1 : -1;
    const yAt = t => y0 + (y1 - y0) * t + sag * 4 * t * (1 - t);
    for (let i = 0; i <= n; i++) px(x0 + i * dir, yAt(i / n), lc);
    const step = o.step || 9;
    for (let i = 5 + Math.floor(R() * 4); i < n - 4; i += step + Math.floor(R() * 5)) {
      const x = x0 + i * dir, y = Math.round(yAt(i / n)) + 1, m = mat(CLOTH[Math.floor(R() * CLOTH.length)]), k = R(), s = o.scale || 1;
      if (k < 0.35) { rect(x - 3 * s, y, 7 * s, 2 * s, m.b); rect(x - 2 * s, y + 2 * s, 5 * s, 5 * s, m.b); hl(x - 2 * s, x + 3 * s, y + 7 * s - 1, m.s); px(x, y, m.s); }
      else if (k < 0.6) { rect(x - 2 * s, y, 5 * s, 8 * s, m.b); hl(x - 2 * s, x + 3 * s, y + 2 * s, m.l); rect(x + 2 * s, y, s, 8 * s, m.s); }
      else if (k < 0.8) { rect(x - 2 * s, y, 5 * s, 2 * s, m.b); rect(x - 2 * s, y + 2 * s, 2 * s, 5 * s, m.b); rect(x + 1 * s, y + 2 * s, 2 * s, 5 * s, m.s); }
      else { rect(x, y, 2 * s, 3 * s, m.b); px(x + 2 * s, y + 3 * s - 1, m.b); }
    }
  }
  function antenna(x, y, h) {
    const c = lit('#4a4a56');
    vl(x, y - h, y, c); hl(x - 3, x + 4, y - h + 3, c); hl(x - 2, x + 3, y - h + 6, c); hl(x - 4, x + 5, y - h + 9, c);
    if (!isDay()) px(x, y - h - 1, em('#ff3a3a'));
  }
  function tank(x, y) {
    const m = mat('#8aa0b0'), ol = OL();
    vl(x + 1, y - 6, y, ol); vl(x + 9, y - 6, y, ol); line(x + 1, y - 6, x + 9, y - 1, ol);
    rect(x - 1, y - 17, 13, 12, ol); rect(x, y - 16, 11, 10, m.b); rect(x + 8, y - 16, 3, 10, m.s); hl(x, x + 11, y - 13, m.s); hl(x, x + 11, y - 9, m.s);
    rect(x + 1, y - 19, 9, 3, ol); rect(x + 2, y - 18, 7, 2, m.l);
    snowCap(x, y - 18, 11);
  }
  function acUnit(x, y) { const m = mat('#c8c8c0'); rect(x - 1, y - 7, 10, 7, OL()); rect(x, y - 6, 8, 5, m.b); ell(x + 3, y - 4, 1, 1, m.d); hl(x + 6, x + 8, y - 5, m.s); hl(x + 6, x + 8, y - 3, m.s); snowCap(x, y - 7, 8); }
  function solar(x, y, w) { const a = lit('#2a3a7a'), b = lit('#6a8ad0'), f = lit('#9aa0a8'); for (let i = 0; i < 6; i++) hl(x + i, x + w + i, y - 6 + i, i === 0 ? b : a); for (let i = 0; i < w; i += 4) line(x + i, y - 6, x + i + 5, y, b); vl(x + 3, y, y + 3, f); vl(x + w, y, y + 3, f); snowCap(x, y - 6, w); }
  function dish(x, y) { const c = lit('#d8d8d0'), d = lit('#8a8a88'); ell(x, y - 6, 4, 3, c); ell(x + 1, y - 6, 2, 2, d); vl(x, y - 3, y, d); }
  function hut(x, y, w, h) {
    const m = mat('#7a8aa0'), r = mat('#a04a3a'), ol = OL();
    rect(x - 1, y - h - 1, w + 2, h + 1, ol); rect(x, y - h, w, h, m.b); for (let i = x + 2; i < x + w; i += 3) vl(i, y - h, y, m.s);
    rect(x - 3, y - h - 4, w + 6, 4, r.b); hl(x - 3, x + w + 3, y - h - 1, r.d);
    rect(x + 2, y - h + 4, 5, 5, isNight() ? em('#ffc860') : lit('#3a4a6a'));
    rect(x + w - 7, y - h + 4, 5, h - 4, m.d);
    snowCap(x - 3, y - h - 4, w + 6);
  }
  function win(wx, wy, ww, wh, mode, m) {
    const v = R(), v2 = R();
    let c, top = null;
    if (mode === 'drown') { c = v < 0.5 ? lit('#1e3a3c') : lit('#2a4c4a'); }
    else if (v < 0.06) { c = lit('#8a6a48'); top = lit('#6a4a30'); }
    else {
      const on = (isNight() && v < 0.5) || (isEve() && v < 0.2);
      if (on) { c = em(v2 < 0.5 ? '#ffd070' : v2 < 0.8 ? '#ffb058' : v2 < 0.92 ? '#fff0b8' : '#90e0ff'); if (v2 > 0.6) top = em('#ff9050'); }
      else { c = tc('#4a6688', '#5a3a6a', '#141a34'); top = tc('#a8d0ec', '#e8a0a8', '#2a3260'); }
    }
    rect(wx, wy, ww, wh, c);
    if (top != null) hl(wx, wx + ww, wy, top);
    if (v2 < 0.08 && mode !== 'drown') px(wx + ww - 1, wy + wh - 1, lit('#3a9a3a'));
    if (m) hl(wx - 1, wx + ww + 1, wy + wh, m.l);
    if (isWinter() && v2 > 0.7 && mode !== 'drown') hl(wx - 1, wx + ww + 1, wy + wh, lit('#f6f8ff'));
  }
  // half-drowned building. o: x,w,top,base,color,side(+right/-left face width),coral,roof:[...],fh,ww,wh,gx
  function building(o) {
    const x = Math.round(o.x), w = Math.round(o.w), top = Math.round(o.top), base = Math.round(o.base);
    const m = mat(o.color || '#c8b89a'), ol = OL();
    const sw = o.side || 0;
    rect(x - 1, top - 1, w + 2, base - top + 1, ol);
    rect(x, top, w, base - top, m.b);
    let fx0 = x, fx1 = x + w;
    if (sw > 0) { rect(x + w - sw, top, sw, base - top, m.s); vl(x + w - sw - 1, top, base, m.d); fx1 = x + w - sw - 1; }
    if (sw < 0) { rect(x, top, -sw, base - top, m.s); vl(x - sw, top, base, m.d); fx0 = x - sw + 1; }
    rect(x - 1, top - 3, w + 2, 3, ol); hl(x, x + w, top - 2, m.l);
    const fh = o.fh || 10, ww = o.ww || 4, wh = o.wh || 5, gx = o.gx || 3, ch = o.coral == null ? 14 : o.coral;
    const cols = Math.max(1, Math.floor((fx1 - fx0 - 2 + gx) / (ww + gx)));
    const mg = Math.floor((fx1 - fx0 - (cols * (ww + gx) - gx)) / 2);
    for (let fy = top + (o.roofGap || 5); fy + wh < base - 2; fy += fh) {
      const drown = fy + wh > base - ch * 0.75;
      if (o.trim !== false) hl(fx0, fx1, fy + wh + 2, [m.s, 8]);
      for (let c = 0; c < cols; c++) win(fx0 + mg + c * (ww + gx), fy, ww, wh, drown ? 'drown' : null, m);
      if (sw > 0) rect(x + w - sw + 1, fy, Math.max(1, sw - 3), wh, drown ? lit('#1e3a3c') : m.d);
      if (sw < 0) rect(x + 1, fy, Math.max(1, -sw - 3), wh, drown ? lit('#1e3a3c') : m.d);
    }
    if (o.stain !== false) for (let i = 0; i < w / 6; i++) { const sx = x + R() * w; vl(sx, top + R() * (base - top) * 0.6, base - ch, [m.s, 6]); }
    coral(x, w, base, ch);
    snowCap(x, top - 3, w);
    let rx = x + 3;
    for (const it of (o.roof || [])) {
      if (it === 'tank') { tank(rx, top - 3); rx += 16; }
      else if (it === 'antenna') { antenna(rx + 3, top - 3, 18); rx += 10; }
      else if (it === 'ac') { acUnit(rx, top - 3); rx += 12; }
      else if (it === 'dish') { dish(rx + 4, top - 3); rx += 10; }
      else if (it === 'solar') { solar(rx, top - 3, 16); rx += 24; }
      else if (it === 'hut') { hut(rx + 2, top - 3, 18, 12); rx += 26; }
      else if (it === 'garden') { const gw = Math.min(w - (rx - x) - 3, 36); if (gw > 6) garden(rx, rx + gw, top - 3); rx += gw + 3; }
      else if (it === 'laundry') { const lw = Math.min(w - (rx - x) - 2, 40); if (lw > 8) { vl(rx, top - 18, top - 3, lit('#6a6a70')); vl(rx + lw, top - 18, top - 3, lit('#6a6a70')); laundry(rx, top - 17, rx + lw, top - 17, 3); } rx += lw + 3; }
      else if (it === 'tree') { tree(rx + 6, top - 3, 8, { green: true }); rx += 16; }
      else if (it === 'gap') rx += 8;
    }
    return m;
  }
  function neonBoard(x, y, w, h, str, col, o) {
    o = o || {};
    const on = !isDay() || o.always;
    const nc = on ? em(col) : lit(mixh(col, '#d8d8d8', 0.45));
    if (on && isNight()) rect(x - 3, y - 3, w + 6, h + 6, [raw(mixh(col, '#10123a', 0.55)), 6]);
    rect(x - 1, y - 1, w + 2, h + 2, OL());
    rect(x, y, w, h, lit(o.bg || '#2a2034'));
    if (o.frame !== false) { hl(x + 1, x + w - 1, y + 1, nc); hl(x + 1, x + w - 1, y + h - 2, nc); vl(x + 1, y + 1, y + h - 1, nc); vl(x + w - 2, y + 1, y + h - 1, nc); }
    if (o.vertical) kana(str, x + Math.floor((w - 7) / 2), y + 3, nc, true);
    else if (o.kana) kana(str, x + Math.floor((w - str.length * 8 + 1) / 2), y + Math.floor((h - 7) / 2), nc, false);
    else { const f = o.font || 5, tw = textW(str, f); text(str, x + Math.floor((w - tw) / 2), y + Math.floor((h - (f === 3 ? 5 : 7)) / 2), nc, { font: f }); }
  }
  function boat(x, wl, w, o) {
    o = o || {};
    const hh = o.hh || Math.max(3, Math.round(w * 0.16));
    const hull = mat(o.hull || '#f0ece0'), st = lit(o.stripe || '#e05a3a'), ol = OL();
    const d = o.dir || 1;
    const bow = d > 0 ? x + w : x, stern = d > 0 ? x : x + w;
    const p = [stern, wl - hh, bow + d * 3, wl - hh - 3, bow - d * hh * 1.2, wl + 1, stern + d * 2, wl + 1];
    poly([p[0] - d, p[1] - 1, p[2] + d, p[3] - 1, p[4], p[5] + 1, p[6] - d, p[7] + 1], ol);
    poly(p, hull.b);
    const sy = wl - hh + Math.max(1, Math.round(hh * 0.35));
    line(stern + d, sy, bow, sy - 2, st);
    hl(Math.min(stern, bow - d * hh) + 2, Math.max(stern, bow - d * hh) - 2, wl, hull.s);
    if (o.cabin) {
      const cw = Math.round(w * 0.34), cx = d > 0 ? x + Math.round(w * 0.22) : x + w - Math.round(w * 0.22) - cw, chh = Math.max(5, Math.round(hh * 1.6));
      const cm = mat(o.cabinColor || '#f4f0e6');
      rect(cx - 1, wl - hh - chh - 1, cw + 2, chh + 1, ol); rect(cx, wl - hh - chh, cw, chh, cm.b);
      for (let i = cx + 2; i + 3 < cx + cw; i += 5) rect(i, wl - hh - chh + 2, 3, 3, isNight() ? em('#ffd070') : lit('#4a6a8a'));
      rect(cx - 2, wl - hh - chh - 3, cw + 4, 2, lit(o.roofColor || o.stripe || '#e05a3a'));
    }
    if (o.goods) for (let i = x + w * 0.2; i < x + w * 0.8; i += 4) { const g = ['#e84040', '#f0a020', '#70c040', '#f8e060', '#c0c8d0'][Math.floor(R() * 5)]; ell(i, wl - hh - 2, 2, 2, lit(g)); px(i - 1, wl - hh - 3, lit(mixh(g, '#ffffff', 0.5))); }
    if (o.awning) {
      const ah = o.awnH || Math.max(14, Math.round(w * 0.26)), a0 = x + Math.round(w * 0.12), a1 = x + Math.round(w * 0.8), ay = wl - hh - ah;
      vl(a0 + 2, ay, wl - hh, ol); vl(a1 - 3, ay, wl - hh, ol);
      if (!isDay()) rect(a0 + 3, ay + 9, a1 - a0 - 6, ah - 10, [sg('#ffc070'), 6]);
      rect(a0 - 3, ay - 1, a1 - a0 + 6, 10, ol);
      const A = lit(o.awning[0]), B = lit(o.awning[1]);
      for (let i = 0; i < a1 - a0 + 4; i++) vl(a0 - 2 + i, ay, ay + 8 + ((i % 5) === 2 ? 1 : 0), Math.floor(i / 5) % 2 ? A : B);
      hl(a0 - 2, a1 + 2, ay, lit(mixh(o.awning[0], '#ffffff', 0.4)));
      if (!isDay()) for (let i = a0 + 3; i < a1; i += 8) px(i, ay + 10, em('#ffe8a0'));
      snowCap(a0 - 2, ay, a1 - a0 + 4);
    }
    if (o.label) text(o.label, x + (d > 0 ? Math.round(w * 0.62) : 6), wl - hh + 1, lit(o.labelColor || '#ffffff'), { font: 3 });
    if (o.lamp) { const lx = d > 0 ? x + 3 : x + w - 3; vl(lx, wl - hh - 12, wl - hh, ol); px(lx, wl - hh - 13, !isDay() ? em('#fff0a0') : lit('#e0e0d0')); if (!isDay()) ell(lx, wl - hh - 13, 4, 4, [em('#ffd070'), 4]); }
    if (o.people) for (let i = 0; i < o.people; i++) person(x + w * (0.3 + i * 0.18), wl - hh, 11, lit(['#3a3048', '#4a3a3a', '#2a3a4a'][i % 3]));
    if (o.refl !== false) refl(x - 3, x + w + 4, wl + 2, o.reflD || hh * 2 + 6, { lvl: 7, skip: 2 });
  }
  function person(x, foot, h, c, o) {
    o = o || {};
    const hr = Math.max(1, h / 8);
    ell(x, foot - h + hr, hr, hr, c);
    poly([x - h * 0.17, foot, x + h * 0.17, foot, x + h * 0.15, foot - h + hr * 2.3, x - h * 0.15, foot - h + hr * 2.3], c);
    rect(x - h * 0.19, foot - h + hr * 2.3, h * 0.38, h * 0.25, c);
    if (o.hair) ell(x, foot - h + hr * 0.7, hr * 1.1, hr * 0.7, o.hair);
  }
  function scaffold(x0, x1, deck, wy, o) {
    o = o || {};
    const pipe = lit('#a2a8b0'), pipeD = lit('#5e6470'), plank = lit('#a87a4a'), ol = OL();
    const step = o.step || 14, hr = o.rail || 7;
    for (let x = x0; x <= x1; x += step) vl(x, deck - hr, wy, pipe);
    for (let x = x0; x + step <= x1; x += step) { line(x, deck + 3, x + step, wy - 1, pipeD); line(x + step, deck + 3, x, wy - 1, pipeD); }
    hl(x0, x1 + 1, deck - hr, pipe); hl(x0, x1 + 1, deck - Math.round(hr / 2), pipeD);
    rect(x0 - 2, deck, x1 - x0 + 5, 2, plank); hl(x0 - 2, x1 + 3, deck + 2, ol);
    for (let x = x0; x < x1; x += 5) px(x, deck, lit('#7a5232'));
    if (isWinter()) hl(x0 - 2, x1 + 3, deck - 1, lit('#f6f8ff'));
    if (o.lanterns) for (let x = x0 + step / 2; x < x1; x += step) { const lc = !isDay() ? em('#ff7050') : lit('#e05040'); rect(x - 1, deck + 3, 3, 4, lc); if (!isDay()) ell(x, deck + 5, 4, 4, [em('#ffa060'), 3]); }
    if (o.people) for (let i = 0; i < o.people; i++) person(x0 + 10 + R() * (x1 - x0 - 20), deck, 9 + R() * 2, lit('#3a3048'));
    if (o.refl !== false) refl(x0 - 2, x1 + 3, wy, Math.min(40, wy - deck + hr + 2), { lvl: 8, skip: 2 });
  }
  function chochin(x, y, s, col) {
    const on = !isDay();
    const c = on ? em(col || '#ff6a40') : lit(col || '#e04a30'), d = lit('#2a1a1a');
    if (on && isNight()) ell(x, y, s * 2, s * 2.2, [raw(mixh(col || '#ff6a40', '#1a1030', 0.5)), 5]);
    ell(x, y, s * 0.7, s, c);
    if (s >= 3) { hl(x - s * 0.6, x + s * 0.6 + 1, y - Math.round(s * 0.35), [d, 6]); hl(x - s * 0.6, x + s * 0.6 + 1, y + Math.round(s * 0.35), [d, 6]); }
    hl(x - s * 0.4, x + s * 0.4 + 1, y - s, d); hl(x - s * 0.4, x + s * 0.4 + 1, y + s, d);
    if (on) px(x - 1, y - 1, em('#fff4c0'));
  }
  function lanternLine(x0, y0, x1, y1, sag, s, gap, cols) {
    const lc = lit('#2a2230'), n = Math.abs(x1 - x0);
    const yAt = t => y0 + (y1 - y0) * t + sag * 4 * t * (1 - t);
    for (let i = 0; i <= n; i++) px(x0 + i * Math.sign(x1 - x0), yAt(i / n), lc);
    let k = 0;
    for (let i = gap / 2; i < n; i += gap) { const t = i / n; chochin(x0 + i * Math.sign(x1 - x0), yAt(t) + s + 1, s, (cols || ['#ff5a3a', '#ffd060', '#ff5a3a', '#f0f0e0'])[k++ % (cols ? cols.length : 4)]); }
  }
  function weather(n, o) {
    o = o || {};
    n = n || 60;
    if (SEASON === 'spring') { const a = lit('#ffc4d8'), b = lit('#ffe8f0'); for (let i = 0; i < n; i++) { const x = Q() * W, y = Q() * H; if (Q() < 0.5) { px(x, y, a); px(x + 1, y, b); } else px(x, y, a); } }
    else if (SEASON === 'autumn') { const c = [lit('#f08a2a'), lit('#d04a22'), lit('#f8c040')]; for (let i = 0; i < n * 0.5; i++) { const x = Q() * W, y = Q() * H, k = c[Math.floor(Q() * 3)]; px(x, y, k); px(x + 1, y + 1, k); px(x + 1, y, k); } }
    else if (SEASON === 'winter') { const a = lit('#ffffff'), b = lit('#c8d4ec'); for (let i = 0; i < n * 2; i++) { const x = Q() * W, y = Q() * H; if (Q() < 0.2) { rect(x, y, 2, 2, a); } else px(x, y, Q() < 0.6 ? a : b); } }
    else if (SEASON === 'summer' && isNight() && o.fireflies !== false) { for (let i = 0; i < n * 0.3; i++) { const x = Q() * W, y = (o.ffY || 140) + Q() * (H - (o.ffY || 140)); px(x, y, em('#d8ff70')); ell(x, y, 2, 2, [raw('#6a8a3a'), 4]); } }
  }
  // long evening shadow cast toward the viewer, away from the sun at sunX
  function eshadow(x0, x1, yb, len, sunX, lvl) {
    if (!isEve()) return;
    const k = 0.5, sh = lit('#4a3a5a');
    const dx0 = (x0 - sunX) * k * len / 40, dx1 = (x1 - sunX) * k * len / 40;
    poly([x0, yb, x1, yb, x1 + dx1, yb + len, x0 + dx0, yb + len], [sh, lvl || 7]);
  }
  function steam(x, y, h) { const c = lit('#f8f8f8'); for (let i = 0; i < 4; i++) { const cx = x + Math.sin(i * 1.9) * 3, cy = y - i * h / 4, r = 2 + i * 1.2; ell(cx, cy, r + 1, r * 0.8, [c, 4]); ell(cx, cy, r * 0.6, r * 0.5, [c, 9 - i * 2]); } }
  // view of the canal city through a window (used by interiors). draws outdoors with outdoor light.
  function windowView(x, y, w, h, o) {
    o = o || {};
    const sLK = LK; LK = 'out'; clip(x, y, x + w, y + h);
    const hz = y + Math.round(h * (o.hz || 0.62));
    grad(x, y, w, hz - y + 2, skyStops().map(raw));
    if (isNight()) { stars(y, hz - 6, 30); if (o.moon) moon(o.moon[0], o.moon[1], 7); }
    if (isEve()) sunset(o.sunX || x + w * 0.6, hz, 12);
    if (SEASON === 'summer' && isDay()) cloud(x + w * 0.3, hz - 10, 60, 14);
    else if (!isNight()) cloud(x + w * 0.7, y + 18, 40, 8);
    const sR = R; R = PC.rng(o.seed || 5);
    farCity(hz, { h1: h * 0.2, h2: h * 0.35, tower: o.tower });
    water(hz, y + h, x, x + w);
    refl(x, x + w, hz, 20, { lvl: 8, skip: 3 });
    if (o.near) o.near(hz);
    ripples(hz + 2, y + h, 30, x, x + w);
    if (SEASON === 'spring' || SEASON === 'winter' || SEASON === 'autumn') { const sv = Q; weather(30); Q = sv; }
    R = sR; noclip(); LK = sLK;
  }

  // ------------------------------------------------------------------ scenes
  const SCN = {};

  SCN.dock = function () {
    const hz = 150;
    vista({ hz, sunX: 360, moonX: 400, moonY: 34, tower: 452, towerH: 66, needle: 140, needleH: 96, calm: [200, 440], h1: 26, h2: 38, seed: 1 });
    scaffold(214, 494, 134, 153, { step: 20, lanterns: true, people: 2 });
    building({ x: -4, w: 92, top: 44, base: 168, color: '#b4a4bc', side: 7, roof: ['solar', 'dish', 'gap', 'antenna'], coral: 14 });
    building({ x: 506, w: 62, top: 36, base: 196, color: '#dcc6a0', side: -7, roof: ['tank', 'laundry'], coral: 20 });
    building({ x: 572, w: 74, top: 70, base: 200, color: '#90aaa2', side: -6, roof: ['garden', 'antenna'], coral: 18 });
    neonBoard(560, 84, 11, 38, 'ラーメン', '#ff5a8a', { vertical: true });
    neonBoard(516, 60, 40, 11, 'BAR', '#60e0ff');
    refl(500, 640, 198, 40, { lvl: 8, skip: 3 });
    boat(318, 170, 30, { hull: '#e8e4d8', stripe: '#3a8ad8', cabin: true, reflD: 10 });
    boat(450, 238, 110, { hull: '#f08a3a', stripe: '#fff4e0', cabin: true, label: 'OTTER', lamp: true, cabinColor: '#f4efe2', roofColor: '#2a6aa8' });
    // pier
    const wood = mat('#b08458'), ol = OL(), pt = 200;
    for (let x = 8; x < 236; x += 38) { rect(x - 1, pt + 8, 6, 34, ol); rect(x, pt + 8, 4, 34, wood.d); hl(x, x + 4, pt + 30, lit('#3a8a7a')); }
    refl(0, 240, pt + 36, 30, { lvl: 8, skip: 2 });
    rect(0, pt - 1, 240, 12, ol); rect(0, pt, 238, 6, wood.b); rect(0, pt + 6, 238, 4, wood.s);
    for (let x = 4; x < 238; x += 11) vl(x, pt, pt + 6, wood.s);
    // shack
    const sx = 14, sw = 156, sh = 84, wall = mat('#4a8e8c'), roof = mat('#b05a3a');
    rect(sx - 1, pt - sh - 1, sw + 2, sh + 1, ol); rect(sx, pt - sh, sw, sh, wall.b);
    for (let x = sx + 3; x < sx + sw; x += 5) vl(x, pt - sh, pt, wall.s);
    hl(sx, sx + sw, pt - 2, wall.d);
    poly([sx - 8, pt - sh + 2, sx + sw + 8, pt - sh - 6, sx + sw + 8, pt - sh - 11, sx - 8, pt - sh - 3], ol);
    poly([sx - 7, pt - sh + 1, sx + sw + 7, pt - sh - 7, sx + sw + 7, pt - sh - 10, sx - 7, pt - sh - 2], roof.b);
    for (let x = sx - 6; x < sx + sw + 7; x += 3) { const yy = pt - sh + 1 - (x - sx + 7) * 8 / (sw + 14); vl(x, yy - 2, yy + 1, roof.s); }
    if (isWinter()) poly([sx - 7, pt - sh - 2, sx + sw + 7, pt - sh - 10, sx + sw + 7, pt - sh - 13, sx - 7, pt - sh - 5], lit('#f6f8ff'));
    antenna(sx + 130, pt - sh - 8, 22);
    // sign
    rect(sx + 8, pt - sh + 8, 140, 19, ol); rect(sx + 9, pt - sh + 9, 138, 17, lit('#f08a2a'));
    hl(sx + 9, sx + 147, pt - sh + 10, lit('#ffc070')); hl(sx + 9, sx + 147, pt - sh + 24, lit('#b05a1a'));
    ell(sx + 20, pt - sh + 17, 6, 6, lit('#7a4a2a')); ell(sx + 20, pt - sh + 18, 4, 3, lit('#e8c8a0'));
    px(sx + 18, pt - sh + 16, ol); px(sx + 22, pt - sh + 16, ol); px(sx + 20, pt - sh + 18, ol); px(sx + 15, pt - sh + 12, lit('#7a4a2a')); px(sx + 25, pt - sh + 12, lit('#7a4a2a'));
    text('OTTER EXPRESS', sx + 32, pt - sh + 11, lit('#ffffff'));
    text('KAWAUSO KYUBIN', sx + 40, pt - sh + 19, lit('#7a2a10'), { font: 3 });
    // door + window
    rect(sx + 13, pt - 44, 24, 44, ol); rect(sx + 14, pt - 43, 22, 43, lit('#6a4a32')); rect(sx + 18, pt - 38, 14, 10, isDay() ? lit('#9ac0d8') : em('#ffc860'));
    px(sx + 32, pt - 20, lit('#e0c060'));
    const lampOn = !isDay();
    rect(sx + 22, pt - 52, 6, 3, ol); px(sx + 25, pt - 49, lampOn ? em('#fff0a0') : lit('#d0d0c0'));
    if (lampOn) ell(sx + 25, pt - 46, 14, 10, [em('#ffc060'), isNight() ? 4 : 2]);
    rect(sx + 52, pt - 54, 46, 28, ol);
    rect(sx + 53, pt - 53, 44, 26, isDay() ? lit('#7aa0bc') : em(isNight() ? '#ffcc66' : '#ffb460'));
    if (isDay()) { line(sx + 56, pt - 50, sx + 66, pt - 40, lit('#c0dcee')); line(sx + 60, pt - 50, sx + 70, pt - 40, lit('#c0dcee')); }
    rect(sx + 58, pt - 36, 10, 9, lit('#a87a4a')); rect(sx + 70, pt - 40, 12, 13, lit('#c89a5a')); rect(sx + 84, pt - 34, 9, 7, lit('#a87a4a'));
    vl(sx + 75, pt - 53, pt - 27, ol); hl(sx + 53, sx + 97, pt - 41, ol);
    // lifebuoy
    const by = pt - 42, bx = sx + 118;
    ell(bx, by, 9, 9, ol); ell(bx, by, 8, 8, lit('#f04a3a')); ell(bx, by, 4, 4, wall.b); ring(bx, by, 4, 4, ol);
    rect(bx - 8, by - 2, 4, 4, lit('#f6f2ea')); rect(bx + 5, by - 2, 4, 4, lit('#f6f2ea')); rect(bx - 2, by - 8, 4, 4, lit('#f6f2ea')); rect(bx - 2, by + 5, 4, 4, lit('#f6f2ea'));
    // parcels and crates on pier
    const box = mat('#c89a62');
    const crate = (x, y, w, h) => { rect(x - 1, y - h - 1, w + 2, h + 1, ol); rect(x, y - h, w, h, box.b); rect(x + w - 3, y - h, 3, h, box.s); hl(x, x + w, y - h, box.l); vl(x + Math.floor(w / 2), y - h, y, lit('#e8d8b0')); };
    crate(176, pt, 18, 14); crate(194, pt, 14, 10); crate(180, pt - 14, 12, 9); crate(140, pt, 12, 8);
    // bollard and rope
    rect(226, pt - 8, 6, 8, ol); rect(227, pt - 7, 4, 7, lit('#4a4a56')); rect(225, pt - 9, 8, 2, lit('#6a6a76'));
    line(231, pt - 5, 300, 232, lit('#d8c8a0'));
    // potted plants
    const pot = mat('#b0603a');
    rect(sx + 100, pt - 8, 10, 8, pot.b); bush(sx + 98, pt - 8, 14, 6);
    weather(70);
  };

  SCN.room = function () {
    LK = 'in';
    const wallC = mat('#c8a070'), wd = mat('#9a6a44'), ol = OL();
    // back wall (planks)
    rect(0, 0, W, 214, wallC.b);
    for (let x = 0; x < W; x += 16) { vl(x, 0, 214, wallC.s); if (R() < 0.5) px(x + 8, 40 + R() * 140, wallC.d); }
    hl(0, W, 30, wallC.s);
    // sloped ceiling beam
    poly([0, 0, W, 0, W, 18, 0, 30], wd.s); hl(0, W, 0, wd.d);
    line(0, 30, W, 18, ol); line(0, 31, W, 19, wd.d);
    rect(300, 0, 10, 24, wd.d);
    // floor: tatami
    const tat = mat('#c8c084');
    rect(0, 214, W, 58, tat.b);
    for (let y = 216; y < 272; y += 3) hl(0, W, y, [tat.s, 8]);
    hl(0, W, 214, ol); hl(0, W, 215, wd.d);
    rect(0, 240, W, 3, lit('#3a5a3a')); rect(318, 214, 3, 26, lit('#3a5a3a')); rect(150, 243, 3, 29, lit('#3a5a3a')); rect(470, 243, 3, 29, lit('#3a5a3a'));
    // window (left)
    const wx = 24, wy = 50, ww = 170, wh = 108;
    if (isDay()) poly([wx + 10, 216, wx + ww - 10, 216, wx + ww + 60, 262, wx + 70, 262], [raw('#f0e8b0'), 4]);
    if (isEve()) poly([wx + 10, 216, wx + ww - 10, 216, wx + ww + 110, 258, wx + 110, 258], [raw('#f8a860'), 6]);
    rect(wx - 6, wy - 6, ww + 12, wh + 12, ol); rect(wx - 5, wy - 5, ww + 10, wh + 10, wd.b);
    windowView(wx, wy, ww, wh, { seed: 11, tower: wx + 120, moon: [wx + 40, wy + 18], hz: 0.58, near: hz => {
      building({ x: wx + 4, w: 34, top: hz - 26, base: hz + 22, color: '#c0a890', roof: ['laundry'], coral: 8, fh: 8, ww: 3, wh: 4 });
      boat(wx + 80, hz + 30, 30, { hull: '#f08a3a', stripe: '#ffffff', cabin: true, reflD: 8 });
    } });
    rect(wx + ww / 2 - 2, wy, 4, wh, wd.b); vl(wx + ww / 2 + 1, wy, wy + wh, wd.d);
    rect(wx, wy + wh / 2 - 2, ww, 3, wd.b);
    rect(wx - 8, wy + wh + 4, ww + 16, 5, wd.l); hl(wx - 8, wx + ww + 8, wy + wh + 9, ol);
    // curtains
    const cur = mat('#6a8ac8');
    for (const cx of [wx - 14, wx + ww + 2]) { rect(cx, wy - 10, 14, wh + 20, cur.b); for (let i = cx + 2; i < cx + 14; i += 4) vl(i, wy - 10, wy + wh + 10, cur.s); vl(cx, wy - 10, wy + wh + 10, ol); vl(cx + 13, wy - 10, wy + wh + 10, ol); }
    rect(wx - 18, wy - 12, ww + 36, 3, wd.d);
    // plant on sill
    const pot = mat('#b0603a'); rect(wx + 8, wy + wh - 4, 12, 9, pot.b); bush(wx + 5, wy + wh - 4, 18, 8, ['#7ac050', '#3a8a3a', '#1e5a2a']);
    // desk under window
    const desk = mat('#7a5034');
    rect(wx - 10, 178, 190, 6, desk.l); rect(wx - 10, 184, 190, 4, desk.s); hl(wx - 10, wx + 180, 177, ol); hl(wx - 10, wx + 180, 188, ol);
    rect(wx - 6, 188, 6, 28, desk.d); rect(wx + 170, 188, 6, 28, desk.d);
    // lamp
    const lampOn = !isDay();
    rect(wx + 140, 174, 12, 4, lit('#3a3a44')); vl(wx + 146, 156, 174, lit('#3a3a44'));
    poly([wx + 136, 160, wx + 156, 160, wx + 152, 150, wx + 140, 150], lampOn ? em('#ffe090') : lit('#e0c070'));
    if (lampOn) { ell(wx + 146, 172, 34, 10, [sg('#ffd070'), 6]); ell(wx + 146, 150, 26, 22, [sg('#ffe0a0'), 6]); }
    // flip phone, books, mug
    rect(wx + 20, 173, 10, 5, lit('#3a6ad8')); hl(wx + 20, wx + 30, 173, lit('#8ab0ff'));
    rect(wx + 40, 170, 26, 4, lit('#c04a3a')); rect(wx + 42, 166, 22, 4, lit('#3a7a5a')); rect(wx + 44, 163, 18, 3, lit('#e0c070'));
    rect(wx + 100, 168, 8, 10, lit('#f0ece0')); px(wx + 109, 171, lit('#f0ece0')); px(wx + 109, 174, lit('#f0ece0'));
    // right side: shelf with relics, poster, futon
    const sh = mat('#8a5a3a');
    rect(430, 70, 190, 5, sh.l); hl(430, 620, 75, ol); rect(440, 75, 3, 8, sh.d); rect(606, 75, 3, 8, sh.d);
    rect(444, 52, 8, 18, lit('#5a9a8a')); rect(446, 48, 4, 4, lit('#5a9a8a')); // bottle
    rect(462, 56, 12, 14, lit('#a8b0b8')); rect(464, 50, 8, 6, lit('#a8b0b8')); px(466, 52, em('#ff4040')); px(469, 52, em('#ff4040')); // tin robot
    ell(492, 64, 6, 6, lit('#c8a040')); ell(492, 64, 4, 4, lit('#f0e0b0')); line(492, 64, 494, 60, lit('#c03030')); // compass
    rect(510, 58, 30, 12, lit('#3a4a7a')); rect(512, 56, 26, 2, lit('#4a5a8a')); // books
    rect(548, 46, 4, 24, lit('#c03a3a')); rect(553, 50, 4, 20, lit('#3a8a5a')); rect(558, 44, 4, 26, lit('#e0c060')); rect(563, 52, 4, 18, lit('#6a4ab0'));
    bush(580, 70, 28, 10, ['#7ac050', '#3a8a3a', '#1e5a2a']); rect(584, 62, 20, 8, lit('#d0d0c8'));
    // poster
    rect(470, 96, 60, 80, ol); rect(471, 97, 58, 78, lit('#f0e6cc'));
    rect(474, 100, 52, 44, lit('#3a8ac0')); rect(474, 130, 52, 14, lit('#2a6aa0'));
    rect(486, 116, 30, 8, lit('#f08a2a')); rect(494, 110, 12, 6, lit('#f4efe2'));
    text('OTTER', 482, 150, lit('#c05a1a'), { font: 5 }); text('EXPRESS', 480, 160, lit('#3a3a4a'), { font: 3 });
    // clock
    ell(380, 60, 13, 13, ol); ell(380, 60, 12, 12, lit('#f0ece0')); ell(380, 60, 10, 10, lit('#fbf8f0'));
    line(380, 60, 380, 52, ol); line(380, 60, 386, 63, ol);
    // calendar
    rect(260, 64, 34, 44, ol); rect(261, 65, 32, 42, lit('#f6f2ea')); rect(261, 65, 32, 10, lit('#e05a5a'));
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) px(264 + c * 6, 80 + r * 6, lit('#5a5a6a'));
    // jacket on hook
    rect(560, 100, 3, 4, ol);
    poly([550, 106, 574, 106, 580, 170, 544, 170], lit('#e0a020')); vl(562, 106, 170, lit('#b07a10')); rect(546, 108, 32, 4, lit('#ffc040'));
    // futon
    const fu = mat('#e8e0f0'), bl = mat('#5a7ad0');
    rect(400, 214, 240, 6, ol);
    poly([392, 226, 640, 226, 640, 262, 380, 262], ol);
    poly([394, 227, 640, 227, 640, 260, 383, 260], fu.b);
    poly([440, 224, 640, 224, 640, 258, 432, 258], bl.b);
    for (let x = 450; x < 640; x += 12) for (let y = 230; y < 256; y += 8) { px(x, y, bl.l); px(x + 6, y + 4, bl.l); }
    hl(432, 640, 258, bl.d);
    ell(410, 234, 14, 6, lit('#f8f4ff')); hl(398, 424, 239, fu.s);
    // pendant light
    vl(320, 0, 20, ol); poly([306, 28, 334, 28, 328, 20, 312, 20], lampOn ? em('#ffe8a0') : lit('#f0e8d0'));
    if (lampOn) ell(320, 34, 40, 18, [sg('#ffd070'), 6]);
    // night darkness at edges
  };

  SCN.shrine = function () {
    const hz = 168;
    vista({ hz, sunX: 340, moonX: 330, moonY: 46, moonR: 16, calm: [180, 460], h1: 20, h2: 30, tower: 260, towerH: 46, seed: 3, sunDay: [400, 40] });
    // island hill on the right
    const rock = mat('#6a7a5a'), soil = mat('#5a4a3a'), ol = OL();
    poly([400, 214, 440, 140, 500, 96, 560, 78, 640, 70, 640, 214], soil.d);
    poly([410, 210, 446, 142, 504, 100, 562, 82, 640, 76, 640, 210], soil.b);
    const gl = greenLeaf().map(lit);
    for (let i = 0; i < 90; i++) { const x = 420 + R() * 220, y = 96 + R() * 116; const edge = x < 446 ? 214 - (x - 410) * 2 : 0; if (y < edge || y < 180 - (x - 410) * 0.9) { R(); continue; } ell(x, y, 3 + R() * 5, 2, R() < 0.5 ? [soil.b, gl[2], 8] : [soil.b, rock.b, 8]); }
    for (const [bx0, by0] of [[440, 196], [600, 200], [530, 206], [470, 176], [620, 150], [560, 160]]) bush(bx0, by0, 30, 7);
    if (isWinter()) for (let i = 0; i < 40; i++) { const x = 440 + Q() * 200, y = 100 + Q() * 110; if (y > 180 - (x - 410) * 0.9) ell(x, y, 4 + Q() * 8, 1.5, lit('#f6f8ff')); }
    // trees on hill
    tree(612, 96, 30, { ever: true }); tree(630, 170, 22, { ever: true });
    tree(452, 160, 22); tree(566, 96, 18); tree(612, 206, 18);
    // shrine building
    const hx = 506, hy = 108;
    const wood = lit('#d04030'), wdd = lit('#902a22'), rf = mat('#3a5a5a');
    rect(hx - 2, hy - 2, 98, 6, lit('#a09a8a'));
    rect(hx + 6, hy - 34, 82, 32, lit('#f0e8d8')); for (let x = hx + 6; x <= hx + 88; x += 14) rect(x, hy - 34, 3, 32, wood);
    rect(hx + 34, hy - 28, 26, 26, lit('#3a2a22')); if (!isDay()) rect(hx + 36, hy - 26, 22, 22, em('#ffb050'));
    rect(hx + 44, hy - 22, 6, 16, lit('#e8d070'));
    poly([hx - 14, hy - 34, hx + 108, hy - 34, hx + 92, hy - 52, hx + 2, hy - 52], ol);
    poly([hx - 12, hy - 35, hx + 106, hy - 35, hx + 91, hy - 51, hx + 3, hy - 51], rf.b);
    for (let y = hy - 50; y < hy - 35; y += 3) hl(hx - 10, hx + 104, y, rf.s);
    hl(hx - 12, hx + 106, hy - 35, rf.l); rect(hx + 2, hy - 56, 90, 5, rf.d); rect(hx - 16, hy - 36, 4, 3, rf.b); rect(hx + 106, hy - 36, 4, 3, rf.b);
    if (isWinter()) { poly([hx - 12, hy - 36, hx + 106, hy - 36, hx + 91, hy - 51, hx + 3, hy - 51], [lit('#f6f8ff'), rf.l, 4]); rect(hx + 2, hy - 58, 90, 3, lit('#f6f8ff')); }
    // shimenawa
    for (let x = hx + 8; x < hx + 88; x++) px(x, hy - 32 + Math.round(Math.sin((x - hx - 8) / 80 * Math.PI) * 3), lit('#e8d090'));
    for (let x = hx + 18; x < hx + 84; x += 16) rect(x, hy - 29, 2, 5, lit('#ffffff'));
    // steps down to water
    const st = mat('#a8a49a');
    for (let i = 0; i < 12; i++) { const y = hy + 2 + i * 9, x = hx - 6 - i * 7; rect(x - 1, y, 40, 9, ol); rect(x, y, 38, 7, st.b); hl(x, x + 38, y, st.l); }
    // stone lanterns
    const toro = (x, y) => { const s = mat('#b0aca0'); rect(x - 1, y - 4, 6, 4, s.b); rect(x - 3, y - 7, 10, 3, s.s); rect(x - 1, y - 13, 6, 6, !isDay() ? em('#ffc060') : s.d); rect(x - 4, y - 16, 12, 3, s.b); rect(x, y - 18, 4, 2, s.b); if (!isDay()) ell(x + 2, y - 10, 8, 7, [em('#ffb050'), 3]); snowCap(x - 4, y - 16, 12); };
    toro(486, 132); toro(452, 176); toro(600, 120);
    coral(400, 240, 214, 10);
    refl(400, W, 214, 50, { lvl: 8, skip: 3 });
    // floating plank path
    const pl = mat('#9a7048');
    for (let i = 0; i < 6; i++) { const x = 300 + i * 22, y = 262 - i * 9; rect(x - 1, y - 1, 26, 5, ol); rect(x, y, 24, 3, pl.b); hl(x, x + 24, y, pl.l); }
    // torii in water (left)
    const tl = 54, tr = 196, ttop = 56, tb = 232;
    const red = mat('#e0402c'), blk = lit('#241a1e');
    const snapT = D.slice();
    for (const x of [tl, tr]) { rect(x - 7, ttop + 14, 16, tb - ttop - 14, ol); rect(x - 6, ttop + 14, 14, tb - ttop - 14, red.b); rect(x + 4, ttop + 14, 4, tb - ttop - 14, red.s); rect(x - 6, ttop + 14, 2, tb - ttop - 14, red.l); rect(x - 8, tb - 20, 18, 20, blk); coral(x - 8, 18, tb, 10); }
    rect(tl - 14, ttop + 34, tr - tl + 30, 10, ol); rect(tl - 13, ttop + 35, tr - tl + 28, 8, red.b); hl(tl - 13, tr + 15, ttop + 42, red.s);
    rect((tl + tr) / 2 - 7, ttop + 14, 16, 22, ol); rect((tl + tr) / 2 - 6, ttop + 15, 14, 20, blk); rect((tl + tr) / 2 - 4, ttop + 17, 10, 16, lit('#e8d090'));
    poly([tl - 30, ttop + 2, tr + 32, ttop + 2, tr + 26, ttop + 15, tl - 22, ttop + 15], ol);
    poly([tl - 29, ttop + 3, tr + 31, ttop + 3, tr + 25, ttop + 13, tl - 21, ttop + 13], red.b);
    hl(tl - 22, tr + 26, ttop + 12, red.s);
    poly([tl - 34, ttop - 6, tr + 36, ttop - 6, tr + 32, ttop + 3, tl - 30, ttop + 3], ol);
    poly([tl - 33, ttop - 5, tr + 35, ttop - 5, tr + 31, ttop + 2, tl - 29, ttop + 2], blk);
    hl(tl - 33, tr + 36, ttop - 5, lit('#4a3a40'));
    snowCap(tl - 33, ttop - 5, tr - tl + 68);
    refl(tl - 36, tr + 38, tb, 40, { lvl: 7, skip: 2, only: snapT });
    // ripples around torii legs
    const hi = tc('#d4f2ff', '#ffd4a0', '#5a68b0');
    for (const x of [tl, tr]) { hl(x - 14, x - 8, tb + 2, hi); hl(x + 10, x + 16, tb + 1, hi); hl(x - 18, x - 12, tb + 6, hi); }
    if (!isDay()) { // floating lanterns near shrine
      for (let i = 0; i < 8; i++) { const x = 230 + R() * 180, y = 200 + R() * 60; rect(x, y, 3, 2, em('#ffc060')); vl(x + 1, y + 2, y + 8, [em('#ff9040'), 6]); }
    } else { for (let i = 0; i < 16; i++) { R(); R(); } }
    weather(90, { ffY: 150 });
  };
  // ------------------------------------------------------------------ more parts
  const persp = (vx, vy) => (X, Y, z) => [vx + (X - vx) / z, vy + (Y - vy) / z];
  function stall(x, y, w, h, ca, cb, goods) {
    const ol = OL(), post = lit('#6a4a30'), A = lit(ca), B = lit(cb), ct = mat('#a87a4a');
    vl(x + 1, y - h, y, post); vl(x + w - 2, y - h, y, post);
    if (!isDay()) rect(x + 2, y - h + 9, w - 4, h - 21, [sg('#ffc070'), 6]);
    rect(x - 1, y - 12, w + 2, 12, ol); rect(x, y - 11, w, 11, ct.b); hl(x, x + w, y - 11, ct.l);
    for (let i = x + 4; i < x + w; i += 8) vl(i, y - 9, y, ct.s);
    for (let i = x + 3; i < x + w - 2; i += 4) { const g = goods[Math.floor(R() * goods.length)]; ell(i, y - 14, 2, 2, lit(g)); px(i - 1, y - 15, lit(mixh(g, '#ffffff', 0.5))); }
    const ay = y - h;
    rect(x - 4, ay - 1, w + 8, 11, ol);
    for (let i = 0; i < w + 6; i++) { const c = Math.floor(i / 5) % 2 ? A : B; vl(x - 3 + i, ay, ay + 8 + ((i % 5) === 2 ? 1 : 0), c); }
    hl(x - 3, x + w + 3, ay, lit(mixh(ca, '#ffffff', 0.4)));
    if (!isDay()) for (let i = x + 4; i < x + w; i += 9) px(i, ay + 10, em('#ffe8a0'));
    snowCap(x - 3, ay, w + 6);
  }
  function nobori(x, y, h, col, str) {
    const ol = OL(); vl(x, y - h - 4, y, lit('#5a4a3a'));
    rect(x + 1, y - h - 1, 11, h - 8, ol); rect(x + 2, y - h, 9, h - 10, lit(col)); hl(x + 2, x + 11, y - h, lit('#2a2a3a'));
    kana(str, x + 3, y - h + 4, lit('#ffffff'), true);
  }
  function fish(x, y, s, c) { ell(x, y, 2 * s, s, c); px(x - 2 * s - 1, y - 1, c); px(x - 2 * s - 1, y + 1, c); px(x - 2 * s, y, c); }
  function school(cx, cy, n, c, spread) { for (let i = 0; i < n; i++) fish(cx + (Q() - 0.5) * spread, cy + (Q() - 0.5) * spread * 0.4, 1, c); }
  function jelly(x, y, r, c, c2) { for (let dy = -r; dy <= 0; dy++) { const dx = Math.round(r * Math.sqrt(1 - (dy / (r + 0.5)) ** 2)); span(y + dy, x - dx, x + dx + 1, dy < -r * 0.5 ? c2 : c); } for (let i = -r + 1; i < r; i += 2) for (let k = 1; k < r * 1.8; k++) px(x + i + Math.round(Math.sin(k * 0.6 + i) * 1), y + k, [c, 10]); }
  function bubbles(x, y0, y1, c) { for (let y = y1; y > y0; y -= 5 + Q() * 8) { const xx = x + Math.sin(y * 0.3) * 3; if (Q() < 0.5) { ring(xx, y, 2, 2, c, 10); } else px(xx, y, c); } }
  function rays(x0, y0, y1, n, c, lvl) { for (let i = 0; i < n; i++) { const x = x0 + i * (W / n) + Q() * 30, w = 6 + Q() * 16, sk = 0.35; poly([x, y0, x + w, y0, x + w + (y1 - y0) * sk, y1, x + (y1 - y0) * sk, y1], [c, lvl]); } }
  function firework(cx, cy, r, ca, cb) {
    const A = em(ca), B = em(cb), n = 28;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + Q() * 0.1;
      for (let t = 0.25; t <= 1; t += 0.09) { const x = cx + Math.cos(a) * r * t, y = cy + Math.sin(a) * r * t + t * t * r * 0.18; px(x, y, t > 0.7 ? A : B); }
      const ex = cx + Math.cos(a) * r, ey = cy + Math.sin(a) * r + r * 0.18; rect(ex - 1, ey - 1, 2, 2, A); vl(ex, ey + 1, ey + 4 + Q() * 6, [B, 8]);
    }
    ell(cx, cy, r * 0.25, r * 0.25, [A, 6]); ell(cx, cy + r * 0.05, r * 1.1, r * 1.1, [raw(mixh(ca, '#0a0c28', 0.75)), 2]);
  }
  function arch(cx, by, rx, ry, t, c) {
    for (let dy = -Math.round(ry); dy <= 0; dy++) {
      const y = by + dy, k = dy / (ry + 0.5), ox = Math.round(rx * Math.sqrt(Math.max(0, 1 - k * k)));
      const ri = ry - t, ki = ri > 0 ? dy / (ri + 0.5) : 2, ix = Math.abs(ki) <= 1 ? Math.round((rx - t) * Math.sqrt(1 - ki * ki)) : -1;
      if (ix < 0) span(y, cx - ox, cx + ox + 1, c); else { span(y, cx - ox, cx - ix, c); span(y, cx + ix + 1, cx + ox + 1, c); }
    }
  }
  function circleMask(cx, cy, r, c) {
    for (let y = cy - r - 1; y <= cy + r + 1; y++) {
      const k = (y - cy) / (r + 0.5), dx = Math.abs(k) <= 1 ? Math.round(r * Math.sqrt(1 - k * k)) : -1;
      if (dx < 0) span(y, cx - r - 1, cx + r + 2, c); else { span(y, cx - r - 1, cx - dx, c); span(y, cx + dx + 1, cx + r + 2, c); }
    }
  }
  function glassTower(x, w, top, base, col, o) {
    o = o || {};
    const m = mat(col), ol = OL(), gold = lit('#d8b050');
    rect(x - 1, top - 1, w + 2, base - top + 1, ol); rect(x, top, w, base - top, m.b);
    const sky2 = tc('#c8e4f8', '#f0a8a0', '#1a2050');
    for (let y = top + 2; y < base; y += 6) for (let xx = x + 2; xx < x + w - 2; xx += 5) {
      const v = R(); const on = isNight() && v < 0.28;
      rect(xx, y, 4, 4, on ? em(v < 0.1 ? '#e8f0ff' : '#ffd890') : (v < 0.3 ? m.l : m.b));
    }
    for (let i = 0; i < 3; i++) { const sx = x + w * (0.2 + i * 0.3); poly([sx, base, sx + 10, base, sx + 10 + (base - top) * 0.4, top, sx + (base - top) * 0.4, top], [sky2, 3]); }
    for (let xx = x + 1; xx < x + w; xx += 10) vl(xx, top, base, o.fins === false ? m.s : gold);
    hl(x, x + w, top, gold); rect(x, top, w, 2, gold);
    snowCap(x, top, w);
  }

  // ------------------------------------------------------------------ outdoor scenes
  SCN.market = function () {
    const hz = 122;
    vista({ hz, sunX: 330, moonX: 330, moonY: 30, h1: 30, h2: 40, seed: 4, needle: 470, needleH: 86, reflD: 30, ripples: 120 });
    // across the canal: low drowned roofs turned into market decks
    const low = [[96, 120, '#c8b8a0'], [222, 104, '#a8b8b0'], [330, 112, '#c0a8a8'], [446, 104, '#b8b0c8']];
    for (const [x, w, c] of low) building({ x, w, top: 148, base: 172, color: c, coral: 10, fh: 9, ww: 4, wh: 4, roof: [], stain: false });
    stall(102, 145, 50, 26, '#e04a3a', '#f6f0e4', ['#e04040', '#f0a030', '#60b040']);
    stall(160, 145, 44, 24, '#3a7ad0', '#f6f0e4', ['#c0c8d0', '#a0b0c0', '#e8e0d0']);
    stall(236, 145, 40, 20, '#40a070', '#f6f0e4', ['#f0d040', '#e06040']);
    stall(352, 145, 36, 20, '#e0a030', '#f6f0e4', ['#f06080', '#f0f0f0']);
    stall(460, 145, 70, 24, '#d04a8a', '#f6f0e4', ['#80c0f0', '#f0e060', '#e05050']);
    for (let i = 0; i < 5; i++) person(110 + i * 90 + R() * 30, 145, 12, lit(['#3a3048', '#5a3a4a', '#2a3a5a'][i % 3]));
    // tall flanking towers
    building({ x: -6, w: 96, top: 4, base: 176, color: '#c4aa8c', side: 8, roof: [], coral: 22 });
    building({ x: 548, w: 98, top: 12, base: 178, color: '#a4b4c4', side: -8, roof: [], coral: 22 });
    neonBoard(70, 40, 11, 46, 'タコヤキ', '#ffb040', { vertical: true });
    neonBoard(556, 30, 11, 46, 'スシ', '#60e0ff', { vertical: true });
    neonBoard(574, 90, 56, 14, 'MARKET', '#ff5a8a');
    refl(0, W, 172, 36, { lvl: 8, skip: 3 });
    // lantern strings over the canal
    lanternLine(88, 28, 548, 34, 30, 4, 22);
    lanternLine(88, 70, 548, 78, 16, 3, 18, ['#ffd060', '#ff5a3a']);
    // vendor boats
    boat(12, 214, 96, { hull: '#e8e0cc', stripe: '#d04a3a', awning: ['#e04a3a', '#f6f0e4'], goods: true, people: 1 });
    boat(196, 190, 60, { hull: '#7aa0c8', stripe: '#f0e8d0', awning: ['#40a070', '#f6f0e4'], goods: true, reflD: 12 });
    boat(410, 188, 54, { hull: '#d8a060', stripe: '#3a5a8a', goods: true, people: 1, reflD: 10, dir: -1 });
    boat(300, 178, 34, { hull: '#f0ece0', stripe: '#e0a030', reflD: 8 });
    // foreground left: rooftop deck corner with produce
    const ol = OL(), dk = mat('#a89a88');
    rect(-1, 232, 178, 42, ol); rect(0, 233, 176, 10, dk.l); rect(0, 243, 176, 29, dk.b);
    coral(0, 176, 272, 22);
    const crate = (x, y, col) => { const m = mat('#b8864e'); rect(x - 1, y - 13, 28, 14, ol); rect(x, y - 12, 26, 12, m.b); hl(x, x + 26, y - 7, m.s); for (let i = 0; i < 6; i++) { ell(x + 3 + i * 4, y - 14, 2, 2, lit(col)); px(x + 2 + i * 4, y - 15, lit(mixh(col, '#ffffff', 0.5))); } };
    crate(8, 238, '#e84040'); crate(38, 238, '#f0a020'); crate(68, 238, '#70c040'); crate(20, 226, '#f8e060'); crate(52, 226, '#e86090');
    nobori(108, 238, 58, '#d03a3a', 'スシ');
    nobori(150, 238, 52, '#3a6ad0', 'ミナモ');
    // takoyaki boat (foreground right)
    boat(452, 262, 186, { hull: '#2a5a98', stripe: '#f6f0e4', hh: 16, awning: ['#e03a3a', '#f6f0e4'], awnH: 48, label: 'TAKOYAKI', reflD: 10 });
    const gx = 512; rect(gx - 1, 234, 62, 13, ol); rect(gx, 235, 60, 11, lit('#3a3a44')); for (let r2 = 0; r2 < 2; r2++) for (let i = 0; i < 9; i++) { ell(gx + 4 + i * 6.5, 238 + r2 * 5, 2, 2, lit('#d89048')); px(gx + 3 + i * 6.5, 237 + r2 * 5, lit('#f8d090')); }
    person(600, 246, 26, lit('#3a3040'), { hair: lit('#1a1420') }); rect(592, 226, 16, 3, lit('#f6f0e4'));
    steam(gx + 14, 228, 22); steam(gx + 40, 226, 18);
    neonBoard(560, 196, 36, 11, 'タコヤキ', '#ffd040', { kana: true, frame: false });
    chochin(470, 214, 5, '#ff5a3a'); chochin(630, 214, 5, '#ff5a3a');
    weather(60);
  };

  SCN.divepoint = function () {
    const wl = 102;
    sky(0, wl);
    if (isNight()) { stars(0, wl - 10, 80); moon(470, 32, 11); } else if (isEve()) sunset(430, wl, 22); else daySun(520, 28);
    clouds(wl, { seed: 5, cloudY: 30, cumX: 330 });
    farCity(wl, { h1: 14, h2: 22, calm: [200, 440] });
    building({ x: 512, w: 44, top: 30, base: wl + 1, color: '#b8a8a0', side: -5, coral: 10, roof: ['antenna'] });
    building({ x: 562, w: 80, top: 52, base: wl + 1, color: '#9ab0a8', side: -6, coral: 10, roof: ['garden', 'laundry'] });
    // underwater
    const uw = TIME === 'day' ? ['#6ad8d8', '#34aec8', '#1e82b0', '#145a90', '#0c3a70']
      : TIME === 'evening' ? ['#b08ab0', '#6a6aa8', '#3c5090', '#243674', '#141e50'] : ['#24508a', '#183a6a', '#0e2850', '#081a3a', '#040c22'];
    grad(0, wl, W, H - wl, uw.map(raw));
    const hz1 = raw(uw[1]), hz2 = raw(uw[2]), hz3 = raw(uw[3]);
    // drowned facades in the haze
    let x = -4;
    while (x < W) { const w = 30 + R() * 40, t = 116 + R() * 40; rect(x, t, w - 4, 210 - t, [hz1, hz2, 8]); for (let yy = t + 4; yy < 205; yy += 8) for (let xx = x + 3; xx < x + w - 8; xx += 6) rect(xx, yy, 3, 4, hz2); x += w; }
    // street floor (perspective)
    const p = (X, Z) => [320 + X / Z, 150 + 100 / Z];
    poly([0, 196, W, 196, W, H, 0, H], [hz2, hz3, 6]);
    quad(p(-170, 1.6), p(170, 1.6), p(170, 0.33), p(-170, 0.33), hz3);
    quad(p(-210, 1.6), p(-170, 1.6), p(-170, 0.33), p(-210, 0.33), hz2);
    quad(p(170, 1.6), p(210, 1.6), p(210, 0.33), p(170, 0.33), hz2);
    const zebra = raw(TIME === 'night' ? '#3a5a8a' : uw[1]);
    for (let X = -160; X < 160; X += 28) quad(p(X, 0.62), p(X + 15, 0.62), p(X + 15, 0.5), p(X, 0.5), zebra);
    for (let Z = 1.5; Z > 0.4; Z -= 0.2) { const a = p(-2, Z), b = p(2, Z - 0.08); rect(a[0], a[1], b[0] - a[0], Math.max(1, b[1] - a[1]), zebra); }
    // sunken car (left)
    const car = mat(TIME === 'night' ? '#4a5a7a' : '#7a9aa8');
    poly([20, 262, 120, 262, 118, 244, 100, 240, 88, 226, 46, 226, 34, 240, 22, 244], car.b);
    poly([50, 230, 84, 230, 94, 240, 42, 240], hz3); vl(67, 230, 240, car.b);
    ell(42, 262, 8, 6, hz3); ell(100, 262, 8, 6, hz3); hl(22, 118, 250, car.s);
    for (let i = 0; i < 14; i++) px(24 + R() * 92, 228 + R() * 30, lit('#e07a74'));
    // street sign pole (left)
    const pole = raw(TIME === 'night' ? '#3a4a6a' : '#5a7a8a');
    rect(160, 130, 3, 110, pole);
    rect(120, 134, 82, 28, raw(TIME === 'night' ? '#1a3a7a' : '#2a6ab8')); rect(121, 135, 80, 26, raw(TIME === 'night' ? '#20448a' : '#3a7ad0'));
    const sw = raw(TIME === 'night' ? '#8aa0c8' : '#e8f0f0');
    text('SHIBUYA', 126, 139, sw, { font: 3 }); text('2KM', 126, 147, sw, { font: 3 }); line(178, 148, 196, 148, sw); line(192, 144, 196, 148, sw); line(192, 152, 196, 148, sw);
    for (let i = 0; i < 18; i++) px(121 + R() * 80, 150 + R() * 11, lit('#3a8a7a'));
    // traffic light (right)
    rect(540, 112, 4, 136, pole); rect(470, 116, 74, 3, pole);
    rect(462, 112, 44, 14, raw(TIME === 'night' ? '#1e2a40' : '#3a5060'));
    const lc = [isNight() ? em('#3a8a5a') : raw('#2a6a5a'), raw(TIME === 'night' ? '#4a4a3a' : '#5a6a5a'), isNight() ? em('#ff5050') : raw('#6a4a5a')];
    for (let i = 0; i < 3; i++) ell(470 + i * 14, 119, 4, 4, lc[i]);
    for (let i = 0; i < 12; i++) px(462 + R() * 44, 112 + R() * 14, lit('#3a8a7a'));
    rect(528, 170, 12, 24, raw(TIME === 'night' ? '#2a3448' : '#4a6070')); ell(534, 176, 3, 3, raw('#3a6a6a'));
    // seaweed
    const kelp = lit('#2a7a5a'), kelp2 = lit('#3aa070');
    for (const kx of [10, 150, 196, 470, 560, 600, 630]) for (let k = 0; k < 3; k++) { const bx = kx + k * 4; for (let y = H; y > H - 30 - R() * 40; y--) px(bx + Math.round(Math.sin(y * 0.15 + k) * 2), y, k === 1 ? kelp2 : kelp); }
    // dive boat (left, above and below surface)
    const hull = mat('#f2f0ea'), ol = OL();
    const sub = raw(TIME === 'night' ? '#2a3a5a' : uw[1]);
    poly([0, wl, 214, wl, 196, wl + 18, 0, wl + 20], sub);
    hl(0, 200, wl + 18, raw(uw[2]));
    line(160, wl + 18, 230, 266, raw(uw[0])); // anchor line
    poly([-2, wl - 18, 222, wl - 18, 212, wl + 1, -2, wl + 1], ol);
    poly([0, wl - 17, 220, wl - 17, 210, wl, 0, wl], hull.b);
    hl(0, 218, wl - 12, lit('#1e9a9a')); hl(0, 216, wl - 11, lit('#1e9a9a'));
    rect(30, wl - 40, 70, 23, ol); rect(31, wl - 39, 68, 22, mat('#e8e6de').b);
    for (let i = 36; i < 92; i += 12) rect(i, wl - 35, 8, 7, isNight() ? em('#ffd070') : lit('#4a7a9a'));
    rect(26, wl - 44, 78, 5, lit('#1e9a9a'));
    for (let i = 0; i < 5; i++) { rect(118 + i * 7, wl - 32, 5, 15, lit('#f0c020')); hl(118 + i * 7, 123 + i * 7, wl - 32, lit('#3a3a3a')); }
    vl(110, wl - 70, wl - 17, ol);
    rect(111, wl - 70, 22, 15, lit('#e02a2a')); line(111, wl - 70, 132, wl - 56, lit('#ffffff')); line(112, wl - 70, 132, wl - 57, lit('#ffffff'));
    for (let y = wl - 16; y < wl + 22; y += 4) hl(200, 207, y, lit('#a0a8b0')); vl(200, wl - 16, wl + 22, lit('#a0a8b0')); vl(207, wl - 16, wl + 22, lit('#a0a8b0'));
    if (!isDay()) { px(10, wl - 46, em('#fff0a0')); ell(10, wl - 46, 6, 5, [em('#ffd070'), 4]); }
    snowCap(26, wl - 44, 78);
    // surface line
    const surf = raw(TIME === 'night' ? '#4a6aa0' : TIME === 'evening' ? '#ffc0a0' : '#d8ffff');
    for (let xx = 0; xx < W; xx++) { const o = Math.round(Math.sin(xx * 0.15) * 1.2); px(xx, wl + o, surf); if ((xx + o) % 3 === 0) px(xx, wl + 2 + o, [surf, 8]); }
    // light rays, fish, diver
    if (!isNight()) rays(240, wl + 2, H, 6, raw(TIME === 'day' ? '#c8ffff' : '#ffd0c0'), 3);
    school(380, 160, 14, raw(TIME === 'night' ? '#6a8ac0' : '#e8f8ff'), 60);
    school(260, 214, 8, raw(TIME === 'night' ? '#5a7ab0' : '#f8d060'), 40);
    const dv = raw(TIME === 'night' ? '#081428' : '#14304a');
    ell(590, 158, 4, 4, dv); poly([586, 162, 594, 162, 598, 184, 584, 184], dv); line(586, 184, 580, 196, dv); line(594, 184, 600, 196, dv); rect(578, 195, 6, 3, dv); rect(598, 195, 6, 3, dv); rect(592, 164, 4, 10, lit('#f0c020'));
    if (isNight()) { poly([586, 158, 556, 236, 640, 236, 594, 158], [raw('#2a5a8a'), 6]); px(588, 158, em('#ffffff')); }
    bubbles(592, wl + 4, 154, raw(uw[0]));
    bubbles(206, wl + 6, 200, raw(uw[0]));
    weather(30, { fireflies: false });
  };

  SCN.ginza = function () {
    const hz = 112;
    sky(0, hz + 2);
    if (isNight()) { stars(0, hz - 10, 90); moon(400, 30, 11); } else if (isEve()) sunset(340, hz, 22); else daySun(420, 26);
    clouds(hz, { seed: 6, cloudY: 34, cumX: 300 });
    // the lower city, far below
    farCity(hz, { h1: 10, h2: 16, tower: 300, towerH: 36 });
    water(hz, 190);
    refl(0, W, hz, 20, { lvl: 8, skip: 3 });
    const roofC = tc('#9aa8b8', '#8a5a7a', '#1e2244'), roofS = tc('#7a8898', '#6a3a62', '#141834');
    for (let i = 0; i < 46; i++) {
      const t = R(), y = hz + 6 + t * 56, w = 6 + t * 18 + R() * 8, x = R() * W;
      rect(x, y, w, 3 + t * 5, roofC); hl(x, x + w, y + 3 + t * 5, roofS);
      if (R() < 0.3) px(x + 2, y + 1, lit('#5aa04a'));
      if (isNight() && R() < 0.5) px(x + w / 2, y + 2, em('#ffd070')); else R();
    }
    for (let i = 0; i < 6; i++) { const x = R() * W, y = hz + 20 + R() * 40; hl(x, x + 5, y, lit('#f0ece0')); hl(x + 1, x + 4, y + 1, lit('#e05a3a')); }
    // seawall slope below the terrace
    const wallc = mat('#c8c4b8');
    poly([0, 162, W, 162, W, 200, 0, 200], wallc.s);
    for (let x = 0; x < W; x += 24) vl(x, 162, 200, wallc.d);
    hl(0, W, 162, wallc.l);
    // towers
    glassTower(-4, 150, -4, 206, '#6a8ab0');
    neonBoard(16, 30, 96, 16, 'KUROGANE', '#ffd870', { always: true, bg: '#1a1a24' });
    const hexx = 64, hexy = 70; poly([hexx - 12, hexy, hexx - 6, hexy - 10, hexx + 6, hexy - 10, hexx + 12, hexy, hexx + 6, hexy + 10, hexx - 6, hexy + 10], lit('#1a1a24'));
    text('K', hexx - 2, hexy - 3, isNight() ? em('#ffd870') : lit('#d8b050'));
    glassTower(500, 144, 20, 206, '#9ab0c4', { fins: false });
    for (const ty of [60, 110, 160]) { rect(492, ty, 152, 4, lit('#e8e4dc')); hl(492, 644, ty + 4, OL()); bush(496, ty, 40, 6); tree(620, ty, 8); }
    // glass skybridge
    const gb = tc('#c8e8f8', '#e8a8b8', '#2a3a70');
    rect(146, 8, 356, 14, [gb, lit('#ffffff'), 3]); hl(146, 502, 8, lit('#d8b050')); hl(146, 502, 22, lit('#d8b050'));
    for (let x = 150; x < 500; x += 20) vl(x, 8, 22, lit('#d8b050'));
    if (isNight()) for (let x = 156; x < 500; x += 20) rect(x, 12, 8, 6, em('#fff0d0'));
    // boutique at left
    const bq = mat('#f0e8dc'), ol = OL();
    rect(-1, 120, 172, 88, ol); rect(0, 121, 170, 86, bq.b);
    rect(0, 121, 170, 8, lit('#2a2a34')); text('MAISON  REIKA', 30, 122, lit('#d8b050'));
    for (const dx of [10, 90]) {
      rect(dx - 1, 138, 72, 64, ol);
      rect(dx, 139, 70, 62, isDay() ? lit('#bcd4e4') : em(isNight() ? '#fff0d0' : '#ffe0b0'));
      ell(dx + 22, 152, 4, 4, lit('#f0d0b0')); poly([dx + 14, 200, dx + 30, 200, dx + 28, 158, dx + 16, 158], lit('#8a2a3a'));
      ell(dx + 50, 152, 4, 4, lit('#f0d0b0')); poly([dx + 42, 200, dx + 58, 200, dx + 56, 158, dx + 44, 158], lit('#2a2a4a'));
      rect(dx + 40, 178, 6, 8, lit('#d8b050'));
    }
    rect(-2, 130, 176, 7, lit('#6a1a2a')); for (let x = 0; x < 172; x += 6) px(x, 137, lit('#6a1a2a'));
    // railing
    const brass = lit('#d8b050'), glass = tc('#d8eef8', '#f0b8c0', '#2a3466');
    rect(170, 176, 330, 30, [glass, 4]); hl(170, 500, 175, brass); hl(170, 500, 176, lit('#a08030')); hl(170, 500, 205, brass);
    for (let x = 180; x < 500; x += 40) vl(x, 176, 206, brass);
    // terrace floor
    const fl = mat('#ece6da'), p = persp(320, 112);
    rect(0, 206, W, 66, fl.b);
    for (let i = 0; i < 6; i++) { const y = 206 + Math.round(66 * (1 - 1 / (1 + i * 0.5)) * 1.5); if (y < H) hl(0, W, y, fl.s); }
    for (let X = -1600; X <= 2240; X += 80) { const a = p(X, 206 + 400, 1), b = p(X, 206 + 400, 4.6); line(a[0], a[1], b[0], 206, fl.s); }
    refl(0, W, 206, 30, { lvl: 11, skip: 2, amp: 0, tint: fl.b });
    for (const tx of [196, 448]) eshadow(tx - 15, tx + 15, 208, 40, 340);
    for (const lx of [234, 408]) eshadow(lx - 1, lx + 2, 208, 56, 340, 9);
    eshadow(170, 500, 206, 14, 340, 5);
    // planters, lamps
    for (const tx of [196, 448]) { rect(tx - 15, 190, 30, 18, ol); rect(tx - 14, 191, 28, 16, lit('#c8c0b0')); hl(tx - 14, tx + 14, 191, lit('#e8e4dc')); tree(tx, 192, 16); }
    for (const lx of [234, 408]) { vl(lx, 140, 208, lit('#3a3a44')); ell(lx, 138, 4, 4, !isDay() ? em('#fff4d0') : lit('#f8f8f0')); if (!isDay()) ell(lx, 138, 12, 12, [em('#ffe0a0'), 3]); }
    // flags
    weather(40);
  };

  SCN.rooftop = function () {
    const hz = 146;
    vista({ hz, sunX: 430, moonX: 450, moonY: 34, h1: 26, h2: 40, seed: 10, calm: [220, 420], tower: 330, towerH: 52 });
    // neighbouring roofs
    building({ x: 18, w: 96, top: 124, base: 178, color: '#c8b49c', side: 6, roof: ['garden', 'laundry'], coral: 12 });
    building({ x: 230, w: 74, top: 140, base: 174, color: '#a8bcc0', roof: ['hut', 'ac'], coral: 10 });
    building({ x: 330, w: 80, top: 136, base: 176, color: '#c8a8a8', roof: ['solar', 'garden'], coral: 10 });
    building({ x: 520, w: 120, top: 118, base: 180, color: '#b0b8a0', side: -6, roof: ['tank', 'laundry', 'antenna'], coral: 12 });
    refl(0, W, 180, 20, { lvl: 8, skip: 3 });
    boat(430, 184, 40, { hull: '#f08a3a', stripe: '#ffffff', cabin: true, reflD: 8, refl: false });
    // our roof
    const ol = OL(), par = mat('#d0c8b8'), flc = mat('#b8b0a0');
    rect(0, 196, W, 76, flc.b);
    for (let y = 200, s = 4; y < H; y += s, s += 2) hl(0, W, y, flc.s);
    const p = persp(320, 146);
    for (let X = -900; X < 1560; X += 60) { const a = p(X, 272, 1), b = p(X, 272, 2.4); line(a[0], a[1], b[0], b[1], flc.s); }
    rect(0, 184, W, 12, ol); rect(0, 185, W, 10, par.b); hl(0, W, 185, par.l); hl(0, W, 194, par.s);
    snowCap(0, 185, W);
    if (isWinter()) for (let i = 0; i < 30; i++) ell(Q() * W, 200 + Q() * 70, 6 + Q() * 10, 2, lit('#f0f4ff'));
    if (isEve()) { rect(0, 196, W, 8, [lit('#4a3a5a'), 7]); for (const [a, b, L] of [[8, 184, 22], [-4, 202, 10], [250, 310, 22], [540, 620, 26], [456, 540, 30], [550, 614, 50]]) eshadow(a, b, a === -4 ? 262 : a === 8 ? 226 : a >= 540 && L === 26 ? 262 : a === 250 ? 256 : 200, L, 430); }
    // railing
    for (let x = 4; x < W; x += 16) vl(x, 166, 185, lit('#6a6a74')); hl(0, W, 166, lit('#8a8a94')); hl(0, W, 175, lit('#6a6a74'));
    // raised beds (left)
    const bed = mat('#9a6a42');
    const crops = (x0, x1, y, s) => {
      const L = greenLeaf().map(lit);
      if (SEASON === 'summer') for (let x = x0 + 4; x < x1 - 2; x += 8 * s) { vl(x, y - 22 * s, y, lit('#8a6a3a')); bush(x - 5, y - 4, 10, 8 * s); for (let k = 0; k < 3; k++) ell(x - 2 + k * 2, y - 8 - k * 5 * s, 1.5 * s, 1.5 * s, lit('#e83a2a')); }
      else if (SEASON === 'autumn') { bush(x0, y, x1 - x0, 5 * s); for (let x = x0 + 6; x < x1 - 4; x += 14 * s) { ell(x, y - 4 * s, 5 * s, 4 * s, lit('#e8802a')); hl(x - 3 * s, x + 2 * s, y - 6 * s, lit('#ffb050')); vl(x, y - 9 * s, y - 7 * s, lit('#4a6a2a')); } }
      else if (SEASON === 'winter') { for (let x = x0 + 6; x < x1 - 4; x += 12 * s) { ell(x, y - 4 * s, 5 * s, 4 * s, lit('#7aa86a')); ell(x, y - 5 * s, 3 * s, 2 * s, lit('#b8d8a0')); hl(x - 4 * s, x + 4 * s, y - 8 * s, lit('#f6f8ff')); } }
      else { bush(x0, y, x1 - x0, 5 * s, ['#b0e070', '#6ab040', '#3a7a30']); for (let x = x0 + 4; x < x1 - 2; x += 4 + R() * 5) { const fc = lit(R() < 0.5 ? '#ffc0d8' : '#ffe070'); px(x, y - 6 * s - R() * 3, fc); px(x + 1, y - 5 * s, fc); } }
    };
    const mkbed = (x, y, w, h, s) => { rect(x - 1, y - 1, w + 2, h + 2, ol); rect(x, y, w, h, bed.b); hl(x, x + w, y, bed.l); hl(x, x + w, y + 3, lit('#4a3020')); for (let i = x + 10; i < x + w; i += 20) vl(i, y + 4, y + h, bed.s); crops(x + 2, x + w - 2, y + 2, s); };
    mkbed(8, 202, 176, 22, 1.4); mkbed(-4, 238, 206, 28, 1.8);
    for (const [px0, py0, sz] of [[560, 250, 1.4], [600, 244, 1.8], [622, 262, 1.2], [530, 262, 1.1]]) { const pm = mat('#c86a40'); rect(px0 - 8 * sz - 1, py0 - 10 * sz - 1, 16 * sz + 2, 10 * sz + 2, ol); rect(px0 - 8 * sz, py0 - 10 * sz, 16 * sz, 10 * sz, pm.b); hl(px0 - 8 * sz, px0 + 8 * sz, py0 - 10 * sz, pm.l); bush(px0 - 9 * sz, py0 - 10 * sz, 18 * sz, 7 * sz, SEASON === 'spring' ? ['#ffd0e0', '#f090b0', '#3a8a3a'] : null); }
    if (SEASON === 'summer') for (const sx of [170, 186]) { vl(sx, 150, 238, lit('#4a8a3a')); ell(sx, 148, 6, 6, lit('#f8c820')); ell(sx, 148, 3, 3, lit('#7a4a1a')); px(sx - 3, 180, lit('#4a8a3a')); }
    // watering can, crate
    rect(196, 248, 14, 10, lit('#3aa070')); line(210, 250, 218, 244, lit('#3aa070')); ell(203, 247, 4, 2, ol);
    // water tank + trellis (right)
    const tk = mat('#7aa0b0');
    for (const lx of [556, 604]) vl(lx, 90, 200, lit('#5a5a64')); line(556, 120, 604, 160, lit('#5a5a64')); line(604, 120, 556, 160, lit('#5a5a64'));
    rect(547, 46, 66, 46, ol); rect(548, 47, 64, 44, tk.b); rect(596, 47, 16, 44, tk.s); hl(548, 612, 58, tk.s); hl(548, 612, 76, tk.s); ell(580, 46, 32, 5, tk.l); snowCap(548, 44, 64);
    text('MIZU', 560, 64, lit('#f0f0e8'), { font: 3 });
    const trel = lit('#8a6a4a');
    for (let x = 456; x < 540; x += 12) vl(x, 120, 200, trel); for (let y = 124; y < 200; y += 12) hl(456, 540, y, trel);
    if (!isWinter()) for (let i = 0; i < 26; i++) bush(452 + R() * 80, 130 + R() * 70, 8, 5); else for (let i = 0; i < 52; i++) R();
    if (SEASON === 'summer') for (let i = 0; i < 8; i++) { ell(462 + R() * 70, 140 + R() * 50, 3, 4, lit('#4ab04a')); }
    // laundry lines
    vl(16, 36, 206, lit('#6a6a74')); vl(206, 50, 206, lit('#6a6a74'));
    laundry(16, 40, 206, 54, 14, { scale: 2, step: 20 });
    vl(434, 54, 206, lit('#6a6a74')); laundry(434, 58, 547, 70, 8, { scale: 2, step: 20 });
    // bench and cat
    rect(250, 236, 60, 5, lit('#a87a4a')); hl(250, 310, 241, ol); vl(254, 241, 256, ol); vl(306, 241, 256, ol);
    ell(270, 233, 6, 3, lit('#e8a050')); ell(265, 230, 3, 3, lit('#e8a050')); px(263, 227, lit('#e8a050')); px(267, 227, lit('#e8a050')); px(277, 232, lit('#c07a30'));
    if (!isDay()) { lanternLine(206, 56, 434, 60, 16, 3, 24, ['#ffe8a0']); } else lanternLine(206, 56, 434, 60, 16, 2, 24, ['#f0f0e0']);
    weather(80);
  };

  SCN.wheel = function () {
    const hz = 164;
    vista({ hz, sunX: 200, moonX: 150, moonY: 40, h1: 24, h2: 34, seed: 7, calm: [180, 330], needle: 40, needleH: 100 });
    const cx = 470, cy = 140, r = 122, wl = 198, ol = OL();
    const steel = tc('#f4f4f0', '#f0c8c0', '#5a6094'), steelD = tc('#a8b0b8', '#a07a90', '#2e3466');
    const lights = ['#ff5a8a', '#ffd040', '#60e0ff', '#80ff80', '#ff9040'];
    const snapW = D.slice();
    clip(0, 0, W, wl);
    line(cx, cy, cx - 70, wl, ol); line(cx + 1, cy, cx - 69, wl, steelD); line(cx + 2, cy, cx - 68, wl, steelD);
    line(cx, cy, cx + 70, wl, ol); line(cx - 1, cy, cx + 69, wl, steelD); line(cx - 2, cy, cx + 68, wl, steelD);
    const N = 24;
    for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; line(cx, cy, cx + Math.cos(a) * r, cy + Math.sin(a) * r, steelD); }
    ring(cx, cy, r, r, steel, 900); ring(cx, cy, r - 1, r - 1, steel, 900); ring(cx, cy, r - 7, r - 7, steel, 800);
    for (let i = 0; i < 96; i++) { const a = i / 96 * Math.PI * 2; line(cx + Math.cos(a) * (r - 7), cy + Math.sin(a) * (r - 7), cx + Math.cos(a + 0.03) * r, cy + Math.sin(a + 0.03) * r, steelD); }
    ell(cx, cy, 10, 10, ol); ell(cx, cy, 9, 9, steel); ell(cx, cy, 4, 4, steelD);
    if (!isDay()) for (let i = 0; i < 120; i++) { const a = i / 120 * Math.PI * 2; px(cx + Math.cos(a) * (r + 1), cy + Math.sin(a) * (r + 1), em(lights[i % 5])); }
    if (isNight()) for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; for (let t = 0.2; t < 1; t += 0.2) px(cx + Math.cos(a) * r * t, cy + Math.sin(a) * r * t, em('#fff0c0')); }
    const gc = ['#f08aa8', '#8ad0f0', '#f8d860', '#9ae0a0', '#c8a0f0', '#f0a060'];
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2 + 0.1, gx = cx + Math.cos(a) * r, gy = cy + Math.sin(a) * r;
      if (gy > wl - 4) continue;
      const m = mat(gc[i % gc.length]);
      vl(gx, gy, gy + 4, ol);
      rect(gx - 6, gy + 3, 13, 15, ol); rect(gx - 5, gy + 4, 11, 13, m.b); rect(gx - 5, gy + 4, 11, 2, m.l); rect(gx + 3, gy + 4, 3, 13, m.s);
      rect(gx - 4, gy + 7, 9, 5, isNight() ? em('#fff0c0') : isEve() ? em('#ffd090') : lit('#5a7a9a'));
      snowCap(gx - 5, gy + 4, 11);
    }
    noclip();
    coral(cx - 74, 10, wl, 6); coral(cx + 64, 10, wl, 6);
    refl(cx - r - 8, cx + r + 8, wl, 74, { lvl: 7, skip: 2, amp: 2, only: snapW });
    if (!isDay()) for (let i = 0; i < 40; i++) { const x = cx - r + Q() * r * 2, y = wl + 4 + Q() * 70; hl(x, x + 3, y, em(lights[i % 5])); }
    // left: drowned blocks and the ticket pier
    building({ x: -6, w: 84, top: 26, base: 200, color: '#c8b0a0', side: 7, roof: ['tank', 'antenna'], coral: 22 });
    building({ x: 86, w: 60, top: 84, base: 196, color: '#a0b4c8', side: 5, roof: ['garden'], coral: 18 });
    neonBoard(12, 56, 52, 26, 'MINAMO', '#ff5a8a', { font: 5 });
    text('LAND', 26, 72, isDay() ? lit('#e0a0c0') : em('#60e0ff'));
    refl(0, 150, 200, 36, { lvl: 8, skip: 3 });
    const wood = mat('#a8784c');
    rect(-1, 222, 204, 8, ol); rect(0, 223, 202, 5, wood.b); hl(0, 202, 223, wood.l);
    for (let x = 6; x < 200; x += 30) rect(x, 228, 4, 14, wood.d);
    const bx = 30;
    rect(bx - 1, 186, 52, 37, ol); rect(bx, 187, 50, 36, lit('#f0e8dc'));
    for (let i = 0; i < 52; i += 8) rect(bx - 4 + i, 178, 4, 9, lit('#e04a5a')); for (let i = 4; i < 52; i += 8) rect(bx - 4 + i, 178, 4, 9, lit('#f6f0e4'));
    rect(bx + 8, 196, 34, 14, isDay() ? lit('#7aa0bc') : em('#ffd070')); text('TICKET', bx + 7, 212, lit('#3a3a4a'), { font: 3 });
    snowCap(bx - 4, 178, 56);
    lanternLine(84, 176, 202, 190, 8, 2, 12, ['#ff5a8a', '#ffd040', '#60e0ff']);
    boat(110, 236, 70, { hull: '#f0a8c0', stripe: '#ffffff', cabin: true, cabinColor: '#fff0f4', roofColor: '#e05a8a', lamp: true });
    weather(60);
  };

  SCN.cinema = function () {
    const hz = 176;
    vista({ hz, sunX: 90, moonX: 70, moonY: 30, h1: 20, h2: 30, seed: 8, reflD: 20 });
    const ol = OL();
    building({ x: -6, w: 130, top: 40, base: 188, color: '#b4a8bc', side: 8, roof: ['laundry', 'antenna'], coral: 20 });
    building({ x: 520, w: 126, top: 60, base: 188, color: '#a8b8a8', side: -8, roof: ['gap', 'hut'], coral: 20 });
    neonBoard(20, 70, 11, 46, '映画', '#ff5a8a', { vertical: true });
    // the big wall
    const wm = mat('#9a8c7e');
    rect(127, 6, 386, 183, ol); rect(128, 7, 384, 182, wm.b);
    for (let y = 14; y < 188; y += 12) hl(128, 512, y, [wm.s, 6]);
    for (let i = 0; i < 30; i++) vl(128 + R() * 384, 10 + R() * 100, 150 + R() * 30, [wm.s, 6]);
    coral(128, 384, 189, 22);
    snowCap(128, 7, 384);
    // screen
    const sx = 168, sy = 18, sw = 304, sh = 124;
    rect(sx - 3, sy - 3, sw + 6, sh + 6, lit('#2a2420'));
    if (isDay()) {
      rect(sx, sy, sw, sh, lit('#f2efe6')); for (let i = 0; i < 6; i++) line(sx + 10 + i * 50, sy, sx + 30 + i * 50, sy + sh, lit('#e0dcd0'));
      text('CINEMA MINAMO', sx + 92, sy + sh + 10, lit('#3a3a4a'));
    } else if (isEve()) {
      grad(sx, sy, sw, sh, [em('#e8e0d0'), em('#c8c0b0')]);
      const c = em('#5a5450'); ring(sx + sw / 2, sy + sh / 2, 44, 44, c, 400); ring(sx + sw / 2, sy + sh / 2, 36, 36, c, 400);
      hl(sx, sx + sw, sy + sh / 2, c); vl(sx + sw / 2, sy, sy + sh, c);
      text('3', sx + sw / 2 - 7, sy + sh / 2 - 13, em('#2a2420'), { scale: 4 });
    } else {
      grad(sx, sy, sw, sh, [em('#8aa0d8'), em('#b8c8f0'), em('#e0e8ff')]);
      ell(sx + 230, sy + 34, 18, 18, em('#ffffff'));
      const sil = em('#283060');
      rect(sx, sy + 96, sw, 28, sil);
      for (let x = sx; x < sx + 140; x += 18) { const h = 30 + ((x * 7) % 40); rect(x, sy + 96 - h, 16, h, sil); }
      vl(sx + 190, sy + 50, sy + 96, sil); ell(sx + 190, sy + 50, 4, 2, sil);
      person(sx + 178, sy + 96, 34, sil); person(sx + 198, sy + 96, 31, sil);
      poly([sx + 166, sy + 64, sx + 210, sy + 64, sx + 188, sy + 54], sil); vl(sx + 188, sy + 54, sy + 78, sil);
      rect(sx, sy + sh - 14, sw, 1, em('#e0e8ff'));
    }
    // projector booth + beam
    const px0 = 590, py0 = 48;
    rect(574, 40, 32, 20, ol); rect(575, 41, 30, 18, lit('#4a4a54')); ell(579, 50, 4, 4, !isDay() ? em('#ffffff') : lit('#8a8a90'));
    if (!isDay()) poly([579, 48, sx + sw, sy, sx + sw, sy + sh, 579, 53], [em(isNight() ? '#d0d8ff' : '#fff0d0'), 2]);
    // reflection of the screen
    refl(128, 512, 189, 83, { lvl: 7, skip: 2, amp: 2 });
    // audience boats
    const bc = ['#e8a060', '#8ab0d8', '#f0e0c8', '#d07a8a', '#7ac0a0'];
    const audience = (x, wl, w, k, sc) => {
      const hh = Math.round(7 * sc), dk = lit(isNight() ? '#0e0c1c' : '#2a2438'), hair = lit(isNight() ? '#06060e' : '#1a1420');
      for (let i = 0; i < w / (16 * sc) - 1; i++) { const hx = x + 12 * sc + i * 16 * sc + (i % 2) * 3, hy = wl - hh; ell(hx, hy - 2 * sc, 6 * sc, 4 * sc, dk); ell(hx, hy - 8 * sc, 3.2 * sc, 3.6 * sc, dk); ell(hx, hy - 9 * sc, 3.2 * sc, 2.4 * sc, hair); if (i % 3 === 1) { line(hx + 4 * sc, hy - 4 * sc, hx + 8 * sc, hy - 10 * sc, dk); } }
      boat(x, wl, w, { hull: bc[k % 5], stripe: bc[(k + 2) % 5], hh, refl: false });
      if (!isDay()) { px(x + 4, wl - hh - 6, em('#ffd070')); ell(x + 4, wl - hh - 6, 4, 4, [em('#ffb050'), 4]); }
    };
    audience(-10, 216, 130, 0, 1); audience(470, 218, 140, 3, 1);
    audience(10, 250, 150, 1, 1.4); audience(490, 254, 160, 4, 1.4);
    lanternLine(0, 192, 140, 200, 8, 3, 20); lanternLine(500, 200, 640, 192, 8, 3, 20);
    weather(50, { ffY: 190 });
  };

  SCN.lantern = function () {
    const hz = 150;
    vista({ hz, sunX: 320, moonX: false, h1: 26, h2: 36, seed: 12, calm: [230, 410], ripples: 90 });
    if (!isDay()) {
      firework(470, 56, 40, '#ff6aa0', '#ffd060');
      if (isNight()) { firework(180, 46, 34, '#60e0ff', '#ffffff'); firework(330, 92, 22, '#ffd060', '#ff7040'); firework(560, 110, 18, '#a0ff80', '#ffffff'); }
      for (const [fx, c] of [[470, '#ff6aa0'], [180, '#60e0ff']]) if (isNight() || fx === 470) for (let y = hz + 6; y < hz + 50; y += 3) hl(fx - 6 + Q() * 8, fx + 2 + Q() * 8, y, [em(c), 8]);
    }
    const side = [[120, 52, 92, 164, '#b8a8a0'], [58, 72, 56, 182, '#a8b4c0'], [-6, 90, 14, 210, '#c4a890']];
    for (const [x, w, top, base, c] of side) {
      building({ x, w, top, base, color: c, side: Math.round(w * 0.1), roof: ['laundry'], coral: 10 + (base - 160) * 0.3 });
      refl(x - 1, x + w + 1, base, 30, { lvl: 8, skip: 3 });
    }
    const sideR = [[468, 52, 96, 164, '#a8b0c0'], [510, 72, 60, 182, '#c8b4a0'], [556, 90, 20, 210, '#b0a8b8']];
    for (const [x, w, top, base, c] of sideR) {
      building({ x, w, top, base, color: c, side: -Math.round(w * 0.1), roof: ['tank'], coral: 10 + (base - 160) * 0.3 });
      refl(x - 1, x + w + 1, base, 30, { lvl: 8, skip: 3 });
    }
    neonBoard(96, 40, 11, 38, '祭', '#ff5a5a', { vertical: true });
    neonBoard(534, 76, 11, 38, '湯', '#60e0ff', { vertical: true });
    scaffold(172, 468, 140, 166, { step: 18, lanterns: true, people: 7, rail: 8 });
    lanternLine(84, 30, 556, 36, 26, 4, 24);
    lanternLine(130, 104, 510, 110, 12, 2, 14, ['#ffd060', '#ff5a3a']);
    // floating lanterns
    for (let i = 0; i < 70; i++) {
      const t = Math.pow(R(), 0.8), y = Math.round(170 + t * 98), s = 1 + Math.round(t * 3), x = 100 + (R() - 0.5) * (120 + t * 560) + 220;
      const c = !isDay() ? em(R() < 0.7 ? '#ffd070' : '#ff9a50') : lit(R() < 0.7 ? '#f6f0e0' : '#f0c0a0');
      if (!isDay()) { ell(x, y, s * 3, s * 1.6, [raw('#ff9a50'), 3]); vl(x, y + s, y + s * 5, [em('#ffb060'), 6]); }
      if (isDay() && t < 0.45) continue;
      if (isDay()) { rect(x - s - 1, y - s * 2 - 2, s * 2 + 3, s * 2 + 2, lit('#5a3a2a')); rect(x - s, y - s * 2 - 1, s * 2 + 1, s * 2, lit('#f0e2c0')); px(x, y - s, lit('#d04030')); hl(x - s - 1, x + s + 2, y, lit('#3a2a20')); continue; }
      rect(x - s, y - s * 2, s * 2 + 1, s * 2, c); hl(x - s - 1, x + s + 2, y, lit('#5a3a2a'));
    }
    // foreground spectators
    const pc = [lit('#2a2040'), lit('#3a2238'), lit('#20283e')], yk = ['#3a5ad0', '#e05a8a', '#f0f0f0', '#6a3ab0'];
    const ol = OL(); rect(-1, 254, 120, 20, ol); rect(0, 255, 118, 17, mat('#8a6a4a').b);
    rect(520, 254, 122, 20, ol); rect(521, 255, 120, 17, mat('#8a6a4a').b);
    for (let i = 0; i < 4; i++) { person(18 + i * 26, 256, 30, pc[i % 3]); rect(12 + i * 26, 238, 12, 12, [lit(yk[i]), 6]); }
    for (let i = 0; i < 4; i++) { person(540 + i * 26, 256, 28 + (i % 2) * 4, pc[(i + 1) % 3]); rect(534 + i * 26, 240, 12, 12, [lit(yk[(i + 2) % 4]), 6]); }
    weather(40, { fireflies: false });
  };

  SCN.crossing = function () {
    const vy = 140, e = 132;
    const p = (X, Z) => [320 + X / Z, vy + e / Z];
    sky(0, vy + 2);
    if (isNight()) { stars(0, vy - 20, 140); moon(322, 40, 20); } else if (isEve()) sunset(330, vy, 24); else daySun(470, 30);
    clouds(vy, { seed: 16, cloudY: 30 });
    // the receded sea at the far end of the avenue
    farCity(vy - 6, { h1: 18, h2: 26 });
    water(vy - 6, vy + 4); hl(0, W, vy - 6, tc('#d8f0ff', '#ffd0a0', '#6a78c0'));
    // back buildings (facing us), their lower floors coral-stained and now exposed
    const bk = [[96, 120, 30, '#b8a8a0'], [214, 70, 58, '#c8c0b0'], [404, 64, 64, '#a8b0c0'], [466, 90, 24, '#c0a8a8']];
    for (const [x, w, top, c] of bk) building({ x, w, top, base: vy + 8, color: c, coral: 34, roof: ['antenna', 'ac'] });
    // big screen
    rect(110, 44, 80, 46, OL()); rect(112, 46, 76, 42, isDay() ? lit('#3a4450') : em('#3a6ad0'));
    if (!isDay()) { text('MINAMO', 132, 54, em('#ffffff')); text('LOW TIDE', 126, 66, em('#ffd070')); for (let i = 0; i < 6; i++) hl(114, 186, 80 + i, [em('#80c0ff'), 3]); }
    else { for (let i = 0; i < 30; i++) px(112 + R() * 76, 46 + R() * 42, lit('#5a6470')); }
    // street surface
    const asph = tc('#5a5e6a', '#5a3e5a', '#161a30'), asph2 = tc('#6a6e78', '#6a4a62', '#1e2240');
    poly([0, vy + 8, W, vy + 8, W, H, 0, H], [asph, asph2, 5]);
    const zc = tc('#e8e8e0', '#f0c8c0', '#8a90b8'), zd = tc('#c8c8c0', '#c8a0a8', '#5a6090');
    // far crosswalk (horizontal band)
    for (let X = -300; X < 300; X += 26) quad(p(X, 2.2), p(X + 13, 2.2), p(X + 13, 1.8), p(X, 1.8), zc);
    // side crosswalks running toward the viewer
    for (let Z = 1.7; Z > 0.5; Z -= 0.13) { quad(p(-290, Z), p(-170, Z), p(-170, Z - 0.06), p(-290, Z - 0.06), zc); quad(p(170, Z), p(290, Z), p(290, Z - 0.06), p(170, Z - 0.06), zc); }
    // diagonal hint
    for (let i = 0; i < 6; i++) { const Z = 1.7 - i * 0.17, X = -150 + i * 22; quad(p(X, Z), p(X + 40, Z), p(X + 40, Z - 0.07), p(X, Z - 0.07), [asph, zd, 10]); }
    // puddles reflecting sky / moon
    const pud = tc('#a8c8e8', '#e8a0a0', '#2a3470');
    const puddles = [[320, 238, 70, 9], [190, 222, 34, 5], [470, 226, 40, 6], [260, 182, 30, 3], [410, 176, 26, 3], [130, 262, 30, 6]];
    for (const [x, y, rx, ry] of puddles) { ell(x, y, rx, ry, pud); hl(x - rx * 0.6, x + rx * 0.3, y - 1, [raw(skyStops()[1]), 8]); }
    if (isNight()) { ell(334, 235, 8, 3, em('#fff4d0')); hl(320, 350, 238, [em('#fff4d0'), 6]); }
    // stranded sea life: kelp, shells, starfish
    const kelp = lit('#2a7a4a'), kelp2 = lit('#4aa05a');
    for (const [kx, ky, kl] of [[140, 248, 40], [450, 250, 60], [200, 266, 40], [400, 200, 30], [250, 206, 30], [380, 264, 46]]) for (let k = 0; k < 3; k++) for (let i = 0; i < kl; i++) px(kx + i, ky + k + Math.round(Math.sin(i * 0.25 + k) * 2), k === 1 ? kelp2 : kelp);
    const star = (x, y, c) => { for (let a = 0; a < 5; a++) { const an = a / 5 * Math.PI * 2 - Math.PI / 2; line(x, y, x + Math.cos(an) * 4, y + Math.sin(an) * 3, c); } px(x, y, lit('#ffd0a0')); };
    star(240, 250, lit('#f07a3a')); star(420, 214, lit('#e05a7a')); star(176, 240, lit('#f0a03a'));
    for (let i = 0; i < 40; i++) px(R() * W, vy + 12 + R() * 120, lit(R() < 0.5 ? '#ece4d2' : '#c8b8a8'));
    // side buildings (perspective walls)
    const wallL = mat('#b0a8b8'), wallR = mat('#c0b0a0');
    const sideWall = (Xn, m, dir) => {
      const top = (Z) => [320 + Xn / Z, vy + (e - 360) / Z], bot = (Z) => p(Xn, Z);
      quad(top(0.9), top(3.4), bot(3.4), bot(0.9), m.b);
      line(top(3.4)[0], top(3.4)[1], bot(3.4)[0], bot(3.4)[1], OL());
      for (let k = 1; k < 9; k++) { const Y = e - 360 + k * 34; for (let Z = 1.0; Z < 3.3; Z += 0.3) { const Za = Z + 0.04, Zb = Z + 0.18; const a = [320 + Xn / Za, vy + (Y) / Za], b = [320 + Xn / Zb, vy + Y / Zb], c2 = [320 + Xn / Zb, vy + (Y + 18) / Zb], d = [320 + Xn / Za, vy + (Y + 18) / Za]; const v = R(); quad(a, b, c2, d, k > 6 ? lit('#2a4a48') : (isNight() && v < 0.35) ? em('#ffd070') : (isEve() && v < 0.15) ? em('#ffb060') : tc('#4a6688', '#5a3a6a', '#141a34')); } }
      // the lower floors, normally under the sea, are now exposed: coral crust and an old waterline
      const xa = Math.max(0, Math.round(Math.min(top(0.9)[0], top(3.4)[0]))), xb = Math.min(W, Math.round(Math.max(top(0.9)[0], top(3.4)[0])));
      for (let x = xa; x < xb; x++) {
        const Z = Xn / (x - 320); if (Z < 0.9 || Z > 3.4) continue;
        const g = vy + e / Z, bandH = (150 + 4 * Math.sin(x * 0.37) + 7 * Math.sin(x * 0.05) + R() * 4) / Z;
        coralCol(x, g - bandH, g);
        px(x, g - bandH - 1, lit('#22544c')); px(x, g - bandH, lit('#22544c'));
        if (R() < 0.2) vl(x, g - bandH, g - bandH + R() * 30 / Z, lit('#22544c'));
        if (R() < 0.15) px(x, g - bandH * R(), lit('#ece4d2'));
      }
    };
    sideWall(-300, wallL, -1); sideWall(300, wallR, 1);
    neonBoard(70, 20, 12, 60, 'シブヤ', '#ff5a8a', { vertical: true });
    { // rewired giant screen on the left wall, in perspective
      const q = (Y, Z) => [320 - 300 / Z, vy + (Y - vy) / Z + (vy - vy / Z) * 0];
      const P2 = (Y, Z) => [320 - 300 / Z, vy + (e - 360 + Y) / Z];
      quad(P2(24, 1.5), P2(24, 2.6), P2(120, 2.6), P2(120, 1.5), OL());
      quad(P2(28, 1.55), P2(28, 2.55), P2(116, 2.55), P2(116, 1.55), isDay() ? lit('#3a4450') : em('#2a4ab0'));
      if (!isDay()) for (let k = 0; k < 6; k++) { const Y = 36 + k * 13; const a2 = P2(Y, 1.6), b2 = P2(Y, 2.5); line(a2[0], a2[1], b2[0], b2[1], em(k % 2 ? '#ff7ab0' : '#80d0ff')); }
      void q;
    }
    // round tower (left)
    const tw = mat('#c8ccd4'); rect(-1, 0, 62, H, OL()); rect(0, 0, 60, H, tw.b); rect(44, 0, 16, H, tw.s); rect(34, 0, 10, H, [tw.b, tw.s, 8]); rect(54, 0, 6, H, tw.d); rect(0, 0, 6, H, tw.l); rect(6, 0, 6, H, [tw.l, tw.b, 8]);
    for (let y = 10; y < 190; y += 14) hl(0, 60, y, tw.s);
    rect(20, 20, 14, 120, OL()); rect(21, 21, 12, 118, !isDay() ? em('#ff7a50') : lit('#e05a3a')); text('109', 22, 40, lit('#ffffff'), { font: 3 });
    coral(0, 60, 232, 70); hl(0, 60, 160, lit('#22544c'));
    // traffic lights (rusty)
    const tl = (x, y) => { const c = lit('#5a5450'); rect(x, y - 60, 3, 60, c); rect(x - 2, y - 72, 8, 18, OL()); rect(x - 1, y - 71, 6, 16, lit('#3a3a3a')); for (let i = 0; i < 3; i++) ell(x + 2, y - 68 + i * 5, 1, 1, i === 2 && isNight() ? em('#60ff90') : lit('#4a4a4a')); for (let i = 0; i < 6; i++) px(x + R() * 3, y - R() * 40, lit('#3a8a7a')); };
    tl(196, 206); tl(452, 210);
    for (const [lx, ly, h] of [[236, 186, 40], [404, 186, 40], [150, 230, 70], [500, 232, 70]]) { vl(lx, ly - h, ly, lit('#4a4a54')); hl(lx - 4, lx + 1, ly - h, lit('#4a4a54')); px(lx - 4, ly - h + 1, !isDay() ? em('#fff0c0') : lit('#d0d0c8')); if (!isDay()) { ell(lx - 4, ly - h + 4, 8, 6, [em('#ffd890'), 4]); ell(lx - 4, ly + 2, h * 0.4, 4, [sg('#ffd890'), 6]); } }
    // people standing on the stripes
    const ppl = [[104, 262, 34], [126, 266, 31], [536, 250, 32], [556, 260, 35], [200, 186, 16], [214, 188, 15], [430, 182, 14], [470, 190, 17], [496, 187, 15], [160, 180, 13]];
    const pc = lit(isNight() ? '#0a0c1e' : '#2a2438');
    for (const [x, y, h] of ppl) { if (isEve()) { const L = h * 1.2, dx = (x - 330) * 0.35 * L / 40; poly([x - h * 0.15, y, x + h * 0.15, y, x + h * 0.15 + dx, y + L * 0.5, x - h * 0.15 + dx, y + L * 0.5], [lit('#3a2a4a'), 9]); } person(x, y, h, pc); }
    // reflections in wet asphalt
    refl(0, W, vy + 9, 12, { lvl: 10, skip: 2, tint: asph });
    weather(50, { fireflies: false });
  };

  // ------------------------------------------------------------------ interiors
  SCN.library = function () {
    LK = 'in';
    const vx = 320, vy = 112, zb = 4.4, p = persp(vx, vy), ol = OL();
    const bk = [p(0, 0, zb), p(W, 0, zb), p(W, H, zb), p(0, H, zb)];
    const ceil = mat('#5a6a68'), wallm = mat('#6a4a36'), floorm = mat('#6a7a70');
    quad([0, 0], [W, 0], bk[1], bk[0], ceil.b);
    quad([0, H], [W, H], bk[2], bk[3], floorm.b);
    quad([0, 0], bk[0], bk[3], [0, H], wallm.d); quad([W, 0], bk[1], bk[2], [W, H], wallm.d);
    for (let z = 1.05; z < zb; z += 0.42) { const a = p(0, 0, z), b = p(W, 0, z); rect(a[0], a[1], b[0] - a[0], Math.max(1, 5 / z), ceil.d); hl(a[0], b[0], a[1] + 5 / z, ceil.l); }
    for (const X of [96, 108, 532]) { const a = p(X, 10, 1), b = p(X, 10, zb); line(a[0], a[1], b[0], b[1], ceil.l); }
    // floor: car deck with lane lines and a long rug
    for (const X of [90, 550]) for (let z = 1; z < zb; z += 0.5) { const a = p(X, H, z), b = p(X, H, z + 0.25); line(a[0], a[1], b[0], b[1], lit('#d8b040')); }
    const rug = mat('#9a2a2a');
    quad(p(220, H, 0.9), p(420, H, 0.9), p(420, H, zb), p(220, H, zb), rug.b);
    for (const X of [230, 410]) { const a = p(X, H, 0.9), b = p(X, H, zb); line(a[0], a[1], b[0], b[1], lit('#e0b050')); }
    // back wall: the ferry's bow door
    const steel = mat('#8a9a98');
    rect(bk[0][0], bk[0][1], bk[1][0] - bk[0][0], bk[2][1] - bk[0][1], steel.b);
    for (let y = bk[0][1] + 4; y < bk[2][1]; y += 6) for (let x = bk[0][0] + 3; x < bk[1][0]; x += 8) px(x, y, steel.d);
    hl(bk[0][0], bk[1][0], bk[0][1] + 24, steel.d);
    const cw = Math.round((bk[0][0] + bk[1][0]) / 2), cwy = bk[0][1] + 40;
    windowView(cw - 12, cwy - 12, 24, 24, { hz: 0.55, seed: 31 }); circleMask(cw, cwy, 11, steel.b); ring(cw, cwy, 12, 12, lit('#d0a040'), 90); ring(cw, cwy, 13, 13, ol, 90);
    rect(cw - 30, bk[0][1] + 8, 60, 11, lit('#2a3a3a')); text('LIBRARY', cw - 20, bk[0][1] + 11, lit('#e8d090'), { font: 3 });
    // shelves on both walls
    const bookC = ['#a83a32', '#2a4a7a', '#3a6a4a', '#c89a4a', '#e8dcc0', '#6a3a6a', '#8a5a3a', '#3a7a8a', '#d0703a'];
    const rows = [[46, 84], [88, 126], [130, 168], [172, 210], [214, 250]];
    for (const X of [0, W]) {
      const sh = mat('#7a5034');
      quad(p(X, 40, 0.8), p(X, 40, zb - 0.1), p(X, 256, zb - 0.1), p(X, 256, 0.8), sh.d);
      for (const [Ya, Yb] of rows) {
        let z = 0.8;
        while (z < zb - 0.25) {
          const dz = 0.02 + 0.009 * z * z, h = (Yb - Ya) * (0.68 + R() * 0.3), c = bookC[Math.floor(R() * bookC.length)];
          if (R() < 0.05) { z += dz * 2; continue; }
          const lc = lit(c);
          quad(p(X, Yb - h, z), p(X, Yb - h, z + dz * 0.86), p(X, Yb, z + dz * 0.86), p(X, Yb, z), lc);
          if (z < 2) { const m = p(X, Yb - h * 0.7, z + dz * 0.43); px(m[0], m[1], lit(mixh(c, '#f0e0a0', 0.6))); }
          z += dz;
        }
        quad(p(X, Yb, 0.8), p(X, Yb, zb - 0.1), p(X, Yb + 4, zb - 0.1), p(X, Yb + 4, 0.8), sh.l);
      }
      quad(p(X, 36, 0.8), p(X, 36, zb - 0.1), p(X, 42, zb - 0.1), p(X, 42, 0.8), sh.b);
      for (let z = 1.6; z < zb; z += 0.8) quad(p(X, 40, z), p(X, 40, z + 0.04), p(X, 256, z + 0.04), p(X, 256, z), sh.b);
      // portholes above shelves
      for (const z of [1.35, 2.1, 3.0]) {
        const c = p(X, 18, z), ry = Math.round(12 / z), rx = Math.max(2, Math.round(6 / z));
        const sk = skyStops(); ell(c[0], c[1], rx + 1, ry + 1, lit('#c8a040'));
        LK = 'out'; ell(c[0], c[1], rx, ry, raw(sk[2])); rect(c[0] - rx, c[1] + 1, rx * 2 + 1, ry, raw(waterStops()[1])); if (isNight()) px(c[0], c[1] - ry / 2, em('#ffffff')); LK = 'in';
      }
    }
    // lamps
    for (const z of [1.5, 2.4, 3.4]) {
      const top = p(320, 0, z), b = p(320, 64, z), s = 16 / z;
      vl(top[0], top[1], b[1], ol);
      poly([b[0] - s, b[1] + s * 0.6, b[0] + s, b[1] + s * 0.6, b[0] + s * 0.5, b[1], b[0] - s * 0.5, b[1]], lit('#2a6a4a'));
      hl(b[0] - s, b[0] + s + 1, b[1] + s * 0.6, !isDay() ? em('#ffe8a0') : lit('#e8e0b0'));
      if (!isDay()) { const f = p(320, H, z); ell(f[0], f[1], 60 / z, 14 / z, [sg('#ffd070'), 6]); ell(b[0], b[1] + s, s * 3, s * 2, [sg('#ffe0a0'), 6]); }
    }
    // rolling ladder on the right shelf
    const lr = (Y, z) => p(W - 18, Y, z);
    for (const dz of [0, 0.16]) { const a = lr(20, 1.55 + dz), b = lr(H, 1.2 + dz); line(a[0], a[1], b[0], b[1], lit('#b08050')); line(a[0] + 1, a[1], b[0] + 1, b[1], lit('#7a5030')); }
    for (let t = 0.05; t < 1; t += 0.07) { const za = 1.55 - t * 0.35, Y = 20 + t * (H - 20); const a = lr(Y, za), b = lr(Y, za + 0.16); line(a[0], a[1], b[0], b[1], lit('#b08050')); }
    // book piles on the floor (left front)
    let by = 268;
    for (let i = 0; i < 7; i++) { const w = 34 + R() * 12, h = 5 + R() * 3, x = 128 + R() * 8 - w / 2 + 20; rect(x - 1, by - h - 1, w + 2, h + 2, ol); rect(x, by - h, w, h, lit(bookC[i % bookC.length])); hl(x + 1, x + w - 1, by - h + 1, lit('#f0e8d0')); by -= h + 1; }
  };

  SCN.garage = function () {
    LK = 'in';
    const ol = OL(), wall = mat('#7a8290');
    rect(0, 0, W, 196, wall.b);
    for (let y = 12, r = 0; y < 196; y += 12, r++) { hl(0, W, y, wall.s); for (let x = (r % 2) * 12; x < W; x += 24) vl(x, y - 11, y, wall.s); }
    for (let i = 0; i < 20; i++) vl(R() * W, 100 + R() * 40, 196, [lit('#5a6a6a'), 6]);
    // ceiling beams
    rect(0, 0, W, 14, lit('#3a3e48')); for (let x = 0; x < W; x += 80) { rect(x, 0, 6, 20, lit('#4a4e5a')); }
    // bay opening with outside view
    const ox = 200, oy = 64, ow = 240, oh = 122;
    windowView(ox, oy, ow, oh, { hz: 0.46, seed: 41, near: hz => { building({ x: ox + 150, w: 70, top: hz - 40, base: hz + 18, color: '#c8b49c', roof: ['laundry'], coral: 10, fh: 8, ww: 3, wh: 4 }); boat(ox + 30, hz + 40, 56, { hull: '#f0ece0', stripe: '#3a8ad8', cabin: true, reflD: 10 }); } });
    rect(ox - 8, 20, ow + 16, 8, ol); rect(ox - 8, oy - 2, 8, oh + 2, lit('#4a4e58')); rect(ox + ow, oy - 2, 8, oh + 2, lit('#4a4e58'));
    const door = mat('#a8acb0'); rect(ox, 28, ow, oy - 28, door.b); for (let y = 30; y < oy; y += 4) hl(ox, ox + ow, y, door.s); hl(ox, ox + ow, oy - 1, ol);
    text('KAEDE MOTORS', ox + 84, 38, lit('#e0602a'));
    // floor + flooded slip
    const fl = mat('#8a8a86');
    rect(0, 196, W, 76, fl.b); for (let i = 0; i < 18; i++) ell(R() * W, 205 + R() * 64, 6 + R() * 16, 2, [fl.s, 8]);
    LK = 'out'; const ws = waterStops().map(raw); LK = 'in';
    poly([ox, 186, ox + ow, 186, ox + ow + 50, H, ox - 50, H], [ws[2], ws[3], 6]);
    refl(ox, ox + ow, 186, 86, { lvl: 7, skip: 2, amp: 2, tint: ws[3] });
    line(ox, 186, ox - 50, H, ol); line(ox + ow, 186, ox + ow + 50, H, ol);
    hl(ox, ox + ow, 186, lit('#c8c8c0'));
    // pegboard with tools (left)
    const pb = mat('#b89a6a'); rect(10, 46, 170, 92, ol); rect(11, 47, 168, 90, pb.b);
    for (let y = 52; y < 136; y += 6) for (let x = 16; x < 178; x += 6) px(x, y, pb.d);
    const tool = lit('#4a4a54'), tr = lit('#d04030');
    for (let i = 0; i < 6; i++) { const x = 22 + i * 14; vl(x, 56, 90, tool); ell(x, 56, 3, 3, tool); ell(x, 56, 1, 1, pb.b); }
    rect(110, 56, 4, 24, tr); rect(104, 54, 16, 5, tool); rect(130, 56, 3, 30, lit('#e0c040')); rect(128, 52, 7, 6, tool);
    ell(158, 70, 10, 10, tool); ell(158, 70, 6, 6, pb.b);
    for (let i = 0; i < 5; i++) rect(24 + i * 18, 104, 12, 24, lit(['#d04030', '#3a6ad0', '#e0c040', '#4a4a54', '#30a060'][i]));
    // hydrofoil on stands
    const hm = mat('#4a2a6a'), st = lit('#e0702a'), te = lit('#30b0b0');
    for (const sx of [40, 150]) { rect(sx, 186, 6, 30, lit('#5a5a64')); rect(sx - 8, 214, 22, 4, lit('#5a5a64')); }
    poly([6, 160, 160, 152, 212, 166, 196, 182, 20, 188], ol);
    poly([8, 161, 160, 153, 208, 166, 194, 181, 21, 187], hm.b);
    poly([8, 170, 204, 168, 194, 181, 21, 187], hm.s);
    line(10, 168, 204, 166, st); line(10, 169, 204, 167, st); line(12, 172, 198, 171, te);
    poly([80, 154, 130, 150, 146, 156, 90, 158], lit('#3a5a7a')); hl(92, 130, 152, lit('#8ab0d0'));
    text('07', 40, 174, lit('#ffffff')); vl(60, 186, 200, lit('#3a3a44')); vl(160, 182, 198, lit('#3a3a44')); hl(52, 70, 200, lit('#3a3a44')); hl(150, 170, 198, lit('#3a3a44'));
    // workbench (right)
    const wb = mat('#8a6a4a');
    rect(450, 176, 190, 8, ol); rect(451, 177, 189, 6, wb.l); rect(456, 184, 6, 40, wb.d); rect(626, 184, 6, 40, wb.d);
    rect(470, 160, 34, 17, ol); rect(471, 161, 32, 15, lit('#d03a30')); hl(471, 503, 167, lit('#8a2020'));
    rect(520, 162, 20, 14, lit('#3a3a44')); ell(530, 168, 4, 4, !isDay() ? em('#60ff90') : lit('#5a6a5a'));
    rect(556, 166, 8, 10, lit('#e0c040')); rect(568, 164, 6, 12, lit('#3a7ad0')); rect(584, 168, 26, 8, lit('#6a6a74'));
    // shelves above bench
    rect(456, 100, 170, 4, wb.b); rect(456, 130, 170, 4, wb.b);
    for (let i = 0; i < 9; i++) rect(462 + i * 18, 88 + (i % 2) * 2, 12, 12 - (i % 2) * 2, lit(['#c8a060', '#5a8aa0', '#d06040'][i % 3]));
    for (let i = 0; i < 6; i++) ell(470 + i * 26, 124, 6, 6, lit('#3a3a40'));
    // racing poster
    rect(560, 30, 60, 56, ol); rect(561, 31, 58, 54, lit('#1a1a2a')); poly([566, 70, 614, 52, 614, 62, 570, 76], lit('#e0702a')); text('CANAL', 568, 36, lit('#30b0b0'), { font: 3 }); text('RACE', 590, 44, lit('#ffffff'), { font: 3 });
    // drums + tires
    for (const [dx, c] of [[470, '#3a6ab0'], [496, '#c03a30']]) { rect(dx - 1, 222, 24, 40, ol); rect(dx, 223, 22, 38, lit(c)); hl(dx, dx + 22, 232, lit(mul(c, 0.7))); hl(dx, dx + 22, 250, lit(mul(c, 0.7))); ell(dx + 11, 223, 11, 2, lit(mixh(c, '#ffffff', 0.3))); }
    for (let i = 0; i < 4; i++) { ell(600, 262 - i * 12, 26, 7, ol); ell(600, 262 - i * 12, 24, 6, lit('#2a2a30')); ell(600, 262 - i * 12, 10, 3, lit('#4a4a54')); }
    // hanging bulbs + fluorescent tube
    for (const bx of [120, 560]) { vl(bx, 14, 44, ol); ell(bx, 47, 3, 3, !isDay() ? em('#fff0b0') : lit('#e8e4d0')); if (!isDay()) { ell(bx, 56, 34, 26, [sg('#ffd070'), 4]); ell(bx, 52, 16, 12, [sg('#ffd070'), 7]); } }
    rect(280, 16, 80, 3, isNight() ? em('#e8f8ff') : lit('#dde4e8'));
  };

  SCN.cafe = function () {
    LK = 'in';
    const ol = OL(), wall = mat('#d8a878'), wd = mat('#8a5a38');
    rect(0, 0, W, 224, wall.b);
    for (let y = 40; y < 224; y += 9) hl(0, W, y, wall.s);
    for (let i = 0; i < 40; i++) px(R() * W, 40 + R() * 180, wall.d);
    // curved ceiling with ribs
    rect(0, 0, W, 36, wd.s); for (let x = 20; x < W; x += 70) { rect(x, 0, 8, 40, wd.b); hl(x, x + 8, 40, wd.d); }
    hl(0, W, 36, wd.d); hl(0, W, 37, ol);
    // wainscot
    rect(0, 178, W, 46, wd.b); for (let x = 0; x < W; x += 20) vl(x, 178, 224, wd.s); hl(0, W, 178, wd.l); hl(0, W, 177, ol);
    // floor
    const fl = mat('#a87048'); rect(0, 224, W, 48, fl.b); for (let y = 228, s = 4; y < H; y += s, s++) hl(0, W, y, fl.s); hl(0, W, 224, ol);
    // central window with curtain
    const wx = 244, wy = 52, ww = 152, wh = 96;
    rect(wx - 6, wy - 6, ww + 12, wh + 12, ol); rect(wx - 5, wy - 5, ww + 10, wh + 10, wd.b);
    windowView(wx, wy, ww, wh, { hz: 0.55, seed: 51, near: hz => { building({ x: wx + 100, w: 50, top: hz - 34, base: hz + 12, color: '#c0a8b8', roof: ['garden'], coral: 8, fh: 8, ww: 3, wh: 4 }); } });
    rect(wx + ww / 2 - 1, wy, 3, wh, wd.b);
    const lace = lit('#f8f4ec'); rect(wx, wy + 62, ww, 34, lace); for (let x = wx; x < wx + ww; x += 6) { px(x + 3, wy + 62, wall.b); px(x + 2, wy + 61, lace); ell(x + 3, wy + 72, 1, 1, lit('#e8dcd0')); }
    vl(wx, wy + 62, wy + 96, lit('#d8d0c8'));
    rect(wx - 10, wy + wh + 5, ww + 20, 5, wd.l); hl(wx - 10, wx + ww + 10, wy + wh + 10, ol);
    // portholes left
    for (const [cx, cy] of [[56, 92], [146, 92]]) { windowView(cx - 17, cy - 17, 34, 34, { hz: 0.55, seed: 52 + cx }); circleMask(cx, cy, 16, wall.b); ring(cx, cy, 17, 17, lit('#c89a40'), 140); ring(cx, cy, 18, 18, lit('#a07a30'), 140); ring(cx, cy, 19, 19, ol, 140); }
    // menu board (right)
    rect(456, 50, 112, 74, ol); rect(457, 51, 110, 72, wd.b); rect(461, 55, 102, 64, lit('#2a3a34'));
    const ch = lit('#e8e8d8'); text('MENU', 494, 59, lit('#f0c060')); text('COFFEE  400', 466, 72, ch, { font: 3 }); text('MELON PAN 300', 466, 80, ch, { font: 3 }); text('KURAGE SODA', 466, 88, ch, { font: 3 }); text('SHORTCAKE 450', 466, 96, ch, { font: 3 }); jelly(548, 108, 5, lit('#f0a0d0'), lit('#f8d0e8'));
    // counter (right)
    const ct = mat('#9a6440');
    rect(430, 168, 210, 8, ol); rect(431, 169, 209, 6, ct.l); rect(434, 176, 206, 60, ct.b); for (let x = 440; x < W; x += 24) { rect(x, 182, 20, 48, ct.s); rect(x + 1, 183, 18, 46, ct.b); }
    // display case
    rect(452, 138, 100, 31, ol); rect(453, 139, 98, 29, [lit('#e8f4f8'), lit('#ffffff'), 2]); hl(453, 551, 153, lit('#b8c8d0'));
    const cake = (x, y, c) => { rect(x, y - 8, 12, 8, lit('#fff8ec')); hl(x, x + 12, y - 8, lit(c)); hl(x, x + 12, y - 4, lit(c)); px(x + 6, y - 10, lit('#e83a3a')); };
    cake(458, 152, '#f8a0b0'); cake(476, 152, '#c08040'); cake(494, 152, '#f8d070'); cake(460, 167, '#a0d0a0'); cake(480, 167, '#f8a0b0'); ell(510, 163, 6, 4, lit('#a0d050')); ell(530, 163, 6, 4, lit('#a0d050'));
    // espresso machine + jars shelf
    rect(574, 132, 44, 37, ol); rect(575, 133, 42, 35, lit('#c8ccd0')); rect(580, 140, 32, 10, lit('#3a3a40')); px(586, 145, em('#ff5050')); rect(590, 152, 10, 6, lit('#3a3a40')); rect(593, 160, 6, 7, lit('#f0f0e8'));
    rect(450, 30 + 100, 0, 0, ol);
    rect(580, 106, 56, 3, wd.d); for (let i = 0; i < 4; i++) { rect(582 + i * 13, 94, 10, 12, lit('#d8e8e8')); rect(583 + i * 13, 98, 8, 7, lit(['#e8a040', '#a06030', '#f0e0b0', '#c04050'][i])); }
    // left: table + chairs + plant + cat
    const tb = mat('#7a4a30');
    rect(50, 196, 110, 6, ol); rect(51, 197, 108, 4, tb.l); rect(100, 202, 8, 44, tb.d); rect(86, 244, 36, 4, tb.d);
    rect(92, 188, 10, 8, lit('#f8f4ec')); px(102, 191, lit('#f8f4ec')); rect(116, 192, 16, 4, lit('#f8f4ec')); rect(120, 186, 8, 6, lit('#f8c0a0'));
    for (const [cx, d] of [[30, -1], [180, 1]]) { const bx = cx + d * 10; rect(bx - 1, 174, 5, 74, ol); rect(bx, 175, 3, 72, wd.b); rect(Math.min(cx - 12, bx) - 1, 213, 28, 7, ol); rect(Math.min(cx - 12, bx), 214, 26, 5, wd.l); rect(cx - 10, 219, 3, 28, wd.d); rect(cx + 10, 219, 3, 28, wd.d); for (let y = 182; y < 212; y += 8) hl(bx, bx + 3, y, wd.l); }
    const pot = mat('#c86a40'); rect(200, 222, 20, 22, ol); rect(201, 223, 18, 20, pot.b);
    for (let i = 0; i < 9; i++) { const a = -2.9 + i * 0.33, lx = 210 + Math.cos(a) * 24, ly = 214 + Math.sin(a) * 30; line(210, 222, lx, ly, lit('#2a6a30')); ell(lx, ly, 9, 6, ol); ell(lx, ly, 8, 5, lit('#3a8a3a')); ell(lx - 2, ly - 1, 4, 2, lit('#6ab04a')); vl(lx, ly - 4, ly + 4, lit('#1e5a2a')); }
    rect(20, 140, 100, 4, wd.d);
    const cat = lit('#e8a050'), catS = lit('#c07a30');
    ell(46, 131, 17, 8, ol); ell(46, 131, 16, 7, cat); for (let i = 0; i < 4; i++) vl(40 + i * 6, 125, 130, catS);
    ell(30, 128, 8, 7, ol); ell(30, 128, 7, 6, cat); poly([24, 124, 26, 116, 30, 122], cat); poly([30, 122, 34, 116, 36, 124], cat); px(26, 119, lit('#f0a0a0')); px(34, 119, lit('#f0a0a0'));
    hl(26, 29, 128, ol); hl(32, 35, 128, ol); px(30, 130, lit('#d06060'));
    for (let i = 0; i < 16; i++) px(62 + i, 136 - Math.round(Math.sin(i / 16 * Math.PI) * 6), catS); ell(48, 137, 10, 2, lit('#f8e8d0'));
    rect(80, 128, 8, 12, lit('#6a8ac8')); rect(90, 124, 8, 16, lit('#c84a4a')); rect(100, 130, 12, 10, lit('#f0e0a0'));
    // jellyfish lamps + fairy lights
    for (const [lx, ly, c, c2] of [[104, 30, '#f0a0d0', '#f8d0ec'], [320, 22, '#a0c8f0', '#d8ecff'], [520, 30, '#c8a8f0', '#e8d8ff']]) {
      vl(lx, 0, ly - 10, ol);
      if (!isDay()) ell(lx, ly + 8, 40, 32, [sg(c), 6]);
      jelly(lx, ly, 14, !isDay() ? em(c) : lit(c), !isDay() ? em(c2) : lit(c2));
    }
    for (let x = 0; x < W; x += 2) { const y = 44 + Math.round(Math.abs(Math.sin(x / 640 * Math.PI * 5)) * -6 + 6); px(x, y, lit('#3a2a20')); if (x % 16 === 0) px(x, y + 1, !isDay() ? em(['#ffe080', '#ff90c0', '#90e0ff'][(x / 16) % 3]) : lit('#e8e0c0')); }
  };

  SCN.radio = function () {
    LK = 'in';
    const ol = OL(), foam = mat('#4a3e5e');
    rect(0, 0, W, 200, foam.b);
    for (let y = 0; y < 200; y += 8) for (let x = ((y / 8) % 2) * 4; x < W; x += 8) { rect(x, y, 3, 3, foam.l); px(x + 3, y + 3, foam.d); rect(x + 4, y + 4, 3, 3, foam.s); }
    // big window with the city at night/day from height
    const wx = 150, wy = 32, ww = 340, wh = 128;
    rect(wx - 8, wy - 8, ww + 16, wh + 16, ol); rect(wx - 7, wy - 7, ww + 14, wh + 14, lit('#5a5a68'));
    windowView(wx, wy, ww, wh, { hz: 0.42, seed: 61, tower: wx + 250, moon: [wx + 60, wy + 22], near: hz => {
      building({ x: wx + 10, w: 60, top: hz + 14, base: wy + wh + 10, color: '#b8a898', roof: ['garden', 'laundry'], coral: 0, fh: 8, ww: 3, wh: 4 });
      building({ x: wx + 250, w: 80, top: hz + 22, base: wy + wh + 10, color: '#a0b0c0', roof: ['tank', 'solar'], coral: 0, fh: 8, ww: 3, wh: 4 });
      neonBoard(wx + 270, hz + 30, 40, 9, 'BAR', '#ff5a8a', { font: 3 });
      boat(wx + 120, hz + 50, 50, { hull: '#f08a3a', stripe: '#fff', cabin: true, reflD: 6 });
      line(wx + 180, wy, wx + 196, wy + wh, lit('#3a3a44')); line(wx + 196, wy, wx + 180, wy + wh, lit('#3a3a44'));
    } });
    rect(wx + ww / 3, wy, 4, wh, lit('#5a5a68')); rect(wx + ww * 2 / 3, wy, 4, wh, lit('#5a5a68'));
    // ON AIR sign
    const on = !isDay();
    if (on) rect(278, 2, 84, 24, [em('#ff3a3a'), 4]);
    rect(282, 5, 76, 18, ol); rect(283, 6, 74, 16, on ? em('#e02020') : lit('#6a2a2a'));
    text('ON AIR', 302, 11, on ? em('#fff0f0') : lit('#a07070'));
    // poster
    rect(20, 40, 100, 70, ol); rect(21, 41, 98, 68, lit('#203050'));
    for (let i = 0; i < 3; i++) for (let x = 24; x < 116; x++) px(x, 80 + i * 6 + Math.round(Math.sin(x * 0.2 + i) * 2), lit('#40a0d0'));
    text('RADIO', 40, 48, lit('#f0d060')); text('MINAMO', 37, 58, lit('#ffffff')); text('FM 86.9', 44, 98, lit('#f0a0c0'), { font: 3 });
    // cassette stack (right)
    for (let i = 0; i < 3; i++) {
      const y = 112 + i * 28; rect(500, y, 124, 26, ol); rect(501, y + 1, 122, 24, lit('#3a3a44'));
      rect(508, y + 6, 40, 14, lit('#1a1a20')); ell(518, y + 13, 3, 3, lit('#c8c8c0')); ell(538, y + 13, 3, 3, lit('#c8c8c0'));
      rect(560, y + 6, 26, 12, !isDay() ? em('#e8d890') : lit('#c8c090')); line(564, y + 16, 570 + i * 3, y + 9, lit('#3a3020'));
      for (let k = 0; k < 4; k++) rect(594 + k * 7, y + 16, 5, 4, lit('#6a6a74'));
    }
    // desk
    const dk = mat('#3a3240');
    rect(0, 196, W, 6, ol); rect(0, 190, W, 8, dk.l); rect(0, 198, W, 74, dk.b); hl(0, W, 202, dk.s);
    for (let x = 0; x < W; x += 80) vl(x, 202, H, dk.d);
    // turntable
    rect(20, 168, 126, 24, ol); rect(21, 169, 124, 22, lit('#c8c0b4')); ell(70, 176, 40, 8, lit('#1a1a20')); ell(70, 176, 26, 5, lit('#2a2a32')); ell(70, 176, 6, 2, lit('#e05a8a'));
    line(130, 170, 104, 180, lit('#e0e0e0')); rect(128, 168, 6, 4, lit('#8a8a90'));
    // mixer
    poly([168, 190, 330, 190, 320, 172, 178, 172], ol); poly([170, 189, 328, 189, 319, 173, 179, 173], lit('#5a5a68'));
    for (let i = 0; i < 8; i++) { const x = 186 + i * 17; vl(x, 176, 188, lit('#2a2a30')); rect(x - 2, 180 + (i * 5) % 7, 5, 3, lit('#e8e8e0')); px(x, 174, !isDay() ? em(i % 3 ? '#60ff80' : '#ffb040') : lit('#6a8a6a')); }
    // mic on boom arm
    const arm = lit('#2a2a30'); line(640, 64, 500, 96, arm); line(640, 65, 500, 97, arm); line(500, 96, 430, 128, arm); line(500, 97, 430, 129, arm);
    rect(422, 126, 14, 26, ol); rect(423, 127, 12, 24, lit('#6a6a74')); for (let y = 129; y < 149; y += 3) hl(424, 434, y, lit('#9a9aa4'));
    ring(404, 138, 12, 14, lit('#2a2a30'), 120); ell(404, 138, 11, 13, [lit('#2a2a30'), 4]);
    // jellyfish plush, mug, headphones, notes
    jelly(156, 178, 9, lit('#f0b0d8'), lit('#f8d8ec')); px(152, 174, ol); px(160, 174, ol);
    rect(350, 176, 12, 14, lit('#f0ece0')); ring(364, 182, 3, 4, lit('#f0ece0'), 20); steam(356, 172, 14);
    for (let i = 0; i < 4; i++) rect(wx + 4 + i * 14, wy + wh - 12 + (i % 2) * 3, 10, 10, lit(['#f8e070', '#f8a0c0', '#a0e0f8', '#c0f0a0'][i]));
    ring(470, 182, 14, 9, lit('#2a2a30'), 80); ell(457, 186, 4, 5, lit('#e05a8a')); ell(483, 186, 4, 5, lit('#e05a8a'));
    const spk = mat('#2a2630'); rect(18, 208, 104, 64, ol); rect(19, 209, 102, 63, spk.b);
    for (const [sx2, sy2, r2] of [[70, 236, 20], [70, 264, 8]]) { ell(sx2, sy2, r2 + 2, r2 + 2, ol); ell(sx2, sy2, r2, r2, lit('#4a4654')); ell(sx2, sy2, r2 * 0.4, r2 * 0.4, lit('#6a6674')); ring(sx2, sy2, r2 * 0.75, r2 * 0.75, lit('#3a3644'), 80); }
    rect(518, 220, 110, 52, ol); rect(519, 221, 108, 51, lit('#8a6a48')); hl(519, 627, 221, lit('#a88a60'));
    for (let i = 0; i < 24; i++) rect(522 + i * 4.4, 208 + (i * 7) % 9, 3, 16, lit(['#e05a5a', '#3a6ad0', '#f0d060', '#2a2a30', '#5ab08a', '#e090c0'][i % 6]));
    text('RECORDS', 552, 248, lit('#f0e0c0'), { font: 3 });
    for (let i = 0; i < 2; i++) { let x = 150 + i * 340; for (let y = 202; y < H; y++) { x += Math.sin(y * 0.08 + i * 2) * 0.5; px(x, y, lit('#141218')); } }
  };

  SCN.arcade = function () {
    LK = 'in';
    const vx = 320, vy = 120, zb = 4.0, p = persp(vx, vy), ol = OL();
    const bk = [p(0, 0, zb), p(W, 0, zb), p(W, H, zb), p(0, H, zb)];
    rect(0, 0, W, H, lit('#2a2236'));
    quad([0, 0], [W, 0], bk[1], bk[0], lit('#1e1828'));
    quad([0, H], [W, H], bk[2], bk[3], lit('#3a3448'));
    // floor tiles
    for (let z = 1; z < zb; z += 0.25) { const a = p(0, H, z), b = p(W, H, z); hl(a[0], b[0], a[1], lit('#2a2436')); }
    for (let X = -400; X < 1100; X += 60) { const a = p(X, H, 1), b = p(X, H, zb); line(a[0], a[1], b[0], b[1], lit('#2a2436')); }
    // ceiling neon tubes
    for (const [X, c] of [[200, '#ff5aa0'], [440, '#40e0ff']]) { const a = p(X, 0, 1), b = p(X, 0, zb); for (let t = 0; t < 3; t++) line(a[0], a[1] + t, b[0], b[1], t === 1 ? em(c) : [raw(mixh(c, '#1e1828', 0.4)), 8]); }
    // back wall: entrance with the outside + GAME sign
    rect(bk[0][0], bk[0][1], bk[1][0] - bk[0][0], bk[2][1] - bk[0][1], lit('#3a2e4a'));
    const ex = bk[0][0] + 50, ey = bk[0][1] + 30;
    windowView(ex, ey, 60, bk[2][1] - ey, { hz: 0.5, seed: 71 }); rect(ex - 2, ey - 2, 2, bk[2][1] - ey + 2, lit('#8a8a94')); rect(ex + 60, ey - 2, 2, bk[2][1] - ey + 2, lit('#8a8a94')); vl(ex + 30, ey, bk[2][1], lit('#8a8a94'));
    neonBoard(bk[0][0] + 30, bk[0][1] + 6, 100, 18, 'GAME CENTER', '#ff5aa0', { always: true });
    neonBoard(bk[0][0] + 6, bk[0][1] + 30, 11, 36, 'ゲーム', '#40e0ff', { vertical: true, always: true });
    // cabinets on both sides
    const games = ['#ffd040', '#60ff90', '#ff5050', '#60c0ff', '#ff80ff'];
    const cab = (X, X2, z, k) => {
      const dz = 0.28, body = mat(['#e8e0f0', '#3a3a50', '#d84a6a', '#3a6ad0'][k % 4]);
      quad(p(X2, 64, z), p(X, 64, z), p(X, H, z), p(X2, H, z), body.s);
      quad(p(X, 64, z), p(X, 64, z + dz), p(X, H, z + dz), p(X, H, z), body.b);
      quad(p(X, 66, z + 0.02), p(X, 66, z + dz - 0.02), p(X, 88, z + dz - 0.02), p(X, 88, z + 0.02), em(games[k % 5]));
      quad(p(X, 96, z + 0.03), p(X, 96, z + dz - 0.03), p(X, 150, z + dz - 0.03), p(X, 150, z + 0.03), em('#101830'));
      for (let i = 0; i < 6; i++) { const a = p(X, 100 + R() * 44, z + 0.05 + R() * (dz - 0.1)); rect(a[0], a[1], Math.max(1, 4 / z), Math.max(1, 3 / z), em(games[(k + i) % 5])); }
      quad(p(X, 160, z), p(X, 160, z + dz), p(X, 174, z + dz), p(X, 174, z), body.d);
      const j = p(X, 158, z + dz * 0.4); rect(j[0] - 1, j[1] - 6 / z, Math.max(1, 3 / z), 6 / z, lit('#2a2a30')); ell(j[0], j[1] - 6 / z, 2 / z + 1, 2 / z + 1, em('#ff4040'));
      const c = p(X, 214, z + dz * 0.5); rect(c[0] - 2 / z, c[1], Math.max(1, 5 / z), Math.max(1, 8 / z), em('#ffb040'));
    };
    for (let i = 0; i < 9; i++) { const z = zb - 0.35 - i * 0.29; if (z < 1.05) break; cab(150, 30, z, i); cab(490, 610, z, i + 2); }
    // reflections on the wet floor (whole lower half)
    const fb = x => x < vx ? p(150, H, 1)[1] + (x - p(150, H, 1)[0]) * 0 : 0;
    const flA = p(150, H, 1.05), flB = p(150, H, zb - 0.35), frA = p(490, H, 1.05), frB = p(490, H, zb - 0.35);
    refl(flA[0], flB[0], x => flA[1] + (x - flA[0]) * (flB[1] - flA[1]) / (flB[0] - flA[0]), 50, { lvl: 8, skip: 2, amp: 1, tint: lit('#2a2840') });
    refl(frB[0], frA[0], x => frB[1] + (x - frB[0]) * (frA[1] - frB[1]) / (frA[0] - frB[0]), 50, { lvl: 8, skip: 2, amp: 1, tint: lit('#2a2840') });
    void fb;
    LK = 'out'; const wt = raw(waterStops()[2]); LK = 'in';
    for (let i = 0; i < 40; i++) { const y = 180 + Q() * 92, x = Q() * W; hl(x, x + 4 + Q() * 14, y, [em(games[i % 5]), 8]); }
    for (let i = 0; i < 30; i++) { const y = 200 + Q() * 72, x = 200 + Q() * 240; hl(x, x + 6 + Q() * 10, y, [wt, 8]); }
    // UFO catcher front-left
    const uf = mat('#f080b0');
    rect(-1, 40, 132, 232, ol); rect(0, 41, 130, 230, uf.b); rect(8, 70, 114, 120, [lit('#20283a'), lit('#c8e0f0'), 2]);
    rect(0, 41, 130, 24, uf.l); text('CATCHER', 22, 49, em('#ffffff'));
    const plush = ['#f0d060', '#f0a0d0', '#a0d0f0', '#e08040', '#c0a0f0'];
    for (let i = 0; i < 14; i++) { const x = 16 + (i % 7) * 15 + (i > 6 ? 7 : 0), y = 182 - (i > 6 ? 12 : 0); ell(x, y, 7, 6, lit(plush[i % 5])); px(x - 2, y - 1, ol); px(x + 2, y - 1, ol); }
    vl(64, 70, 110, lit('#c8c8d0')); line(64, 110, 56, 122, lit('#c8c8d0')); line(64, 110, 72, 122, lit('#c8c8d0')); rect(58, 106, 12, 5, lit('#c8c8d0'));
    rect(0, 190, 130, 82, uf.s); rect(40, 210, 50, 12, lit('#2a2a30')); ell(52, 216, 3, 3, em('#ff4040')); ell(78, 216, 3, 3, em('#40ff80'));
    // rhythm machine front-right
    const rm = mat('#3a3a50');
    rect(519, 30, 122, 242, ol); rect(520, 31, 120, 240, rm.b); rect(530, 44, 100, 70, em('#101830'));
    for (let i = 0; i < 5; i++) rect(538 + i * 18, 50 + ((i * 17) % 50), 12, 4, em(games[i]));
    hl(530, 630, 104, em('#ffffff'));
    for (let i = 0; i < 5; i++) { ell(546 + i * 18, 140, 6, 6, ol); ell(546 + i * 18, 140, 5, 5, em(games[i])); }
    rect(520, 31, 120, 8, em('#ff5aa0')); text('BEAT', 566, 32, lit('#ffffff'), { font: 3 });
    // dim day light from door
    if (isDay()) poly([ex, bk[2][1], ex + 60, bk[2][1], 400, H, 240, H], [lit('#c8d8f0'), 1]);
  };

  SCN.observatory = function () {
    LK = 'in';
    const ol = OL();
    const uw = TIME === 'day' ? ['#6ae0e8', '#34b4d0', '#1c88b8', '#125e96', '#0a3a70'] : TIME === 'evening' ? ['#c08ab8', '#7a6ab0', '#465096', '#283a7a', '#142454'] : ['#1a4278', '#12305e', '#0c224a', '#081838', '#040c22'];
    grad(0, 0, W, H, uw.map(raw));
    const h1 = raw(uw[1]), h2 = raw(uw[2]), h3 = raw(uw[3]);
    if (!isNight()) rays(0, 0, 200, 7, raw(TIME === 'day' ? '#d0ffff' : '#ffd8d0'), 3);
    // drowned buildings outside
    const bld = (x, w, top, c, c2) => { rect(x, top, w, H - top, c); for (let y = top + 6; y < H; y += 12) for (let xx = x + 4; xx < x + w - 6; xx += 10) { const v = R(); rect(xx, y, 5, 6, isNight() && v < 0.12 ? em('#80d0ff') : c2); } for (let i = 0; i < w / 3; i++) px(x + R() * w, top + R() * 8, lit('#e07a74')); };
    bld(10, 90, 40, h2, h3); bld(110, 60, 90, [h1, h2, 8], h2); bld(460, 70, 80, [h1, h2, 8], h2); bld(540, 100, 30, h2, h3);
    for (let i = 0; i < 10; i++) { const x = 30 + R() * 580; for (let y = H; y > 190 + R() * 40; y--) px(x + Math.sin(y * 0.2) * 2, y, lit('#2a7a5a')); }
    // street lamp outside
    rect(200, 120, 3, 140, h3); rect(190, 116, 22, 5, h3); if (isNight()) ell(200, 122, 10, 6, [em('#80e0ff'), 4]);
    // fish & jellies
    school(300, 70, 22, raw(TIME === 'night' ? '#4a6aa0' : '#f0fcff'), 120);
    school(420, 160, 10, raw(TIME === 'night' ? '#3a5a90' : '#f8d060'), 60);
    for (const [x, y, c] of [[380, 110, '#f0a0e0'], [250, 60, '#a0e0ff'], [520, 40, '#ffc0e0']]) { if (isNight()) ell(x, y, 14, 12, [em(c), 3]); jelly(x, y, 7, isNight() ? em(c) : lit(mixh(c, uw[1], 0.3)), isNight() ? em('#ffffff') : lit(mixh(c, '#ffffff', 0.4))); }
    ell(120, 60, 18, 7, raw(TIME === 'night' ? '#0a1a34' : '#2a6a7a')); poly([138, 60, 150, 52, 150, 68], raw(TIME === 'night' ? '#0a1a34' : '#2a6a7a'));
    // tunnel ribs (rings shrinking toward the vanishing point) and longitudinal struts
    const vy = 150, rib = mat('#3a4250'), ribL = lit('#6a7484');
    const ringAt = z => ({ by: vy + (272 - vy) / z + 2, rx: 330 / z, ry: (122 + 300) / z });
    const zs = [6.5, 4.4, 3.0, 2.1, 1.5, 1.1];
    for (const ang of [0.22, 0.6, 1.05, 1.57, 2.09, 2.54, 2.92]) {
      const a = ringAt(1.1), b = ringAt(6.5);
      line(320 - Math.cos(ang) * a.rx, a.by - Math.sin(ang) * a.ry, 320 - Math.cos(ang) * b.rx, b.by - Math.sin(ang) * b.ry, rib.s);
    }
    for (const z of zs) {
      const { by, rx, ry } = ringAt(z), t = Math.max(2, Math.round(16 / z));
      arch(320, by, rx, ry, t, rib.b); arch(320, by, rx - t + 1, ry - t + 1, 1, ribL);
      for (let a = 0.12; a < Math.PI; a += 0.2) px(320 - Math.cos(a) * (rx - t / 2), by - Math.sin(a) * (ry - t / 2), rib.l);
      if (!isDay()) { for (const sx of [-1, 1]) { const lx = 320 + sx * (rx - t), ly = by - 12 / z; ell(lx, ly, 2, 2, em('#ffd070')); ell(lx, ly, 14 / z + 4, 12 / z + 4, [sg('#ffd070'), 5]); } }
    }
    // glass glints
    for (const [x0, y0] of [[80, 20], [520, 30]]) { line(x0, y0, x0 + 40, y0 + 60, [lit('#ffffff'), 6]); line(x0 + 6, y0, x0 + 46, y0 + 60, [lit('#ffffff'), 4]); }
    // walkway
    const p = (X, z) => [320 + (X - 320) / z, vy + (272 - vy) / z];
    const wk = mat('#6a5a50');
    quad(p(120, 1), p(520, 1), p(520, 6.5), p(120, 6.5), wk.b);
    for (let z = 1; z < 6.5; z *= 1.08) { const a = p(120, z), b = p(520, z); hl(a[0], b[0], a[1], wk.s); }
    for (const X of [120, 520]) { const a = p(X, 1), b = p(X, 6.5); line(a[0], a[1], b[0], b[1], ol); const c = [a[0], a[1] - 60], d = [b[0], b[1] - 60 / 6.5]; line(c[0], c[1], d[0], d[1], lit('#c8a060')); line(c[0], c[1] + 1, d[0], d[1] + 1, lit('#8a6a40')); for (let z = 1.2; z < 6.5; z *= 1.3) { const e2 = p(X, z); vl(e2[0], e2[1] - 60 / z, e2[1], lit('#8a6a40')); if (!isDay()) px(e2[0], e2[1] - 2, em('#80e0ff')); } }
    for (const [X0, X1] of [[-260, 120], [520, 900]]) { quad(p(X0, 1), p(X1, 1), p(X1, 6.5), p(X0, 6.5), lit('#2a3240')); for (let z = 1; z < 6.5; z *= 1.12) { const a = p(X0, z), b = p(X1, z); hl(a[0], b[0], a[1], lit('#3a4454')); } }
    bubbles(560, 10, 180, raw(uw[0])); bubbles(90, 20, 160, raw(uw[0]));
  };

  // ------------------------------------------------------------------ key visual
  SCN.title = function () {
    if (TIME === 'day') TIME = 'evening';
    const hz = 262;
    sky(0, hz + 2);
    if (isNight()) { stars(0, hz - 40, 260); moon(470, 70, 20); } else sunset(316, hz, 52);
    clouds(hz, { seed: 18, cloudY: 150, cumX: 120 });
    farCity(hz, { h1: 30, h2: 46, tower: 170, towerH: 84, needle: 600, needleH: 150, calm: [250, 390] });
    water(hz, H);
    refl(0, W, hz, 70, { lvl: 8, skip: 3 });
    if (isEve()) glint(316, hz + 2, H, 70, [em('#ffd070'), em('#ff9a50')]); else glint(470, hz + 2, H, 26, [em('#fff0c0'), raw('#8890d0')]);
    // taller half-drowned towers framing the sun
    building({ x: -6, w: 46, top: 150, base: 272, color: '#a8a0b8', side: 6, roof: ['antenna'], coral: 14 });
    building({ x: 360, w: 38, top: 196, base: 270, color: '#b8a8a8', side: -5, roof: ['tank'], coral: 10, fh: 8, ww: 3, wh: 4 });
    building({ x: 404, w: 30, top: 214, base: 268, color: '#a8b0c0', roof: ['garden'], coral: 8, fh: 8, ww: 3, wh: 4 });
    refl(-6, 440, 272, 50, { lvl: 8, skip: 3 });
    scaffold(266, 356, 246, 268, { step: 15, lanterns: true, people: 2 });
    // Shibuya cluster (left-centre): big-screen building + round tower
    building({ x: 196, w: 70, top: 176, base: 274, color: '#b0a8c0', side: 6, roof: ['antenna'], coral: 14 });
    rect(202, 186, 54, 34, OL()); rect(203, 187, 52, 32, em(isNight() ? '#3a7ae0' : '#ff8ab0')); text('MINAMO', 209, 194, em('#ffffff')); hl(205, 253, 210, em('#ffe080'));
    const tw = mat('#c8ccd4'); rect(140, 184, 50, 92, OL()); rect(141, 185, 48, 90, tw.b); rect(173, 185, 16, 90, tw.s); for (let y = 192; y < 260; y += 10) hl(141, 189, y, tw.s);
    rect(156, 192, 10, 60, !isDay() ? em('#ff7a50') : lit('#e05a3a')); coral(141, 48, 276, 14);
    refl(138, 268, 276, 40, { lvl: 8, skip: 2 });
    // torii in the water (left foreground)
    const tl = 40, tr = 132, ttop = 214, tb = 352, red = mat('#e0402c'), blk = lit('#241a1e'), ol = OL();
    const snapT = D.slice();
    for (const x of [tl, tr]) { rect(x - 6, ttop + 12, 13, tb - ttop - 12, ol); rect(x - 5, ttop + 12, 11, tb - ttop - 12, red.b); rect(x + 3, ttop + 12, 3, tb - ttop - 12, red.s); rect(x - 7, tb - 14, 15, 14, blk); }
    rect(tl - 12, ttop + 28, tr - tl + 25, 8, ol); rect(tl - 11, ttop + 29, tr - tl + 23, 6, red.b);
    poly([tl - 24, ttop + 2, tr + 26, ttop + 2, tr + 21, ttop + 13, tl - 19, ttop + 13], ol); poly([tl - 23, ttop + 3, tr + 25, ttop + 3, tr + 20, ttop + 12, tl - 18, ttop + 12], red.b);
    poly([tl - 28, ttop - 5, tr + 30, ttop - 5, tr + 26, ttop + 3, tl - 24, ttop + 3], ol); poly([tl - 27, ttop - 4, tr + 29, ttop - 4, tr + 25, ttop + 2, tl - 23, ttop + 2], blk);
    rect((tl + tr) / 2 - 5, ttop + 12, 11, 17, ol); rect((tl + tr) / 2 - 3, ttop + 14, 7, 13, lit('#e8d090'));
    snowCap(tl - 27, ttop - 4, tr - tl + 56);
    refl(tl - 30, tr + 32, tb, 48, { lvl: 7, skip: 2, only: snapT });
    // Ferris wheel (right), half drowned
    const cx = 500, cy = 250, r = 110, wl = 300;
    const steel = tc('#f4f4f0', '#f8d0c8', '#6a70a4'), steelD = tc('#a8b0b8', '#b08098', '#3a4074');
    const lights = ['#ff5a8a', '#ffd040', '#60e0ff', '#80ff80', '#ff9040'];
    const snapW = D.slice();
    clip(0, 0, W, wl);
    line(cx, cy, cx - 64, wl, steelD); line(cx + 1, cy, cx - 63, wl, steelD); line(cx, cy, cx + 64, wl, steelD); line(cx - 1, cy, cx + 63, wl, steelD);
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; line(cx, cy, cx + Math.cos(a) * r, cy + Math.sin(a) * r, steelD); }
    ring(cx, cy, r, r, steel, 900); ring(cx, cy, r - 6, r - 6, steel, 800);
    for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2; line(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6), cx + Math.cos(a + 0.035) * r, cy + Math.sin(a + 0.035) * r, steelD); }
    for (let i = 0; i < 110; i++) { const a = i / 110 * Math.PI * 2; px(cx + Math.cos(a) * (r + 1), cy + Math.sin(a) * (r + 1), em(lights[i % 5])); }
    ell(cx, cy, 8, 8, ol); ell(cx, cy, 7, 7, steel);
    const gc = ['#f08aa8', '#8ad0f0', '#f8d860', '#9ae0a0', '#c8a0f0'];
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + 0.2, gx = cx + Math.cos(a) * r, gy = cy + Math.sin(a) * r; if (gy > wl - 6) continue; const m = mat(gc[i % 5]); vl(gx, gy, gy + 3, ol); rect(gx - 5, gy + 3, 11, 13, ol); rect(gx - 4, gy + 4, 9, 11, m.b); rect(gx - 3, gy + 6, 7, 4, em('#fff0c0')); }
    noclip();
    refl(cx - r - 6, cx + r + 6, wl, 100, { lvl: 7, skip: 2, amp: 2, only: snapW });
    for (let i = 0; i < 50; i++) { const x = cx - r + Q() * r * 2, y = wl + 4 + Q() * 80; hl(x, x + 3, y, em(lights[i % 5])); }
    // little boats + gulls
    boat(250, 330, 60, { hull: '#f08a3a', stripe: '#ffffff', cabin: true, lamp: true, roofColor: '#2a6aa8' });
    boat(372, 300, 30, { hull: '#e8e4d8', stripe: '#e05a8a', reflD: 8 });
    const gull = lit(isNight() ? '#c8d0f0' : '#3a2440');
    for (const [gx, gy] of [[260, 150], [282, 140], [300, 160], [380, 132]]) { line(gx - 5, gy - 2, gx, gy, gull); line(gx, gy, gx + 5, gy - 2, gull); }
    // floating lanterns drifting in the foreground
    for (let i = 0; i < 26; i++) { const t = R(), y = 320 + t * 78, x = 170 + R() * 300, s = 1 + Math.round(t * 2); rect(x - s, y - s * 2, s * 2 + 1, s * 2, em(R() < 0.6 ? '#ffd070' : '#ff9a50')); vl(x, y + 1, y + s * 5, [em('#ffb060'), 6]); }
    ripples(hz + 2, H, 140);
    weather(70, { fireflies: false });
  };

  // ------------------------------------------------------------------ palette reduction
  let MAXC = 24;
  function reducePalette(maxC) {
    const cnt = new Map();
    let last = -1, lc = 0;
    for (let i = 0; i < D.length; i++) { const c = D[i]; if (c === last) { lc++; continue; } if (last !== -1) cnt.set(last, (cnt.get(last) || 0) + lc); last = c; lc = 1; }
    cnt.set(last, (cnt.get(last) || 0) + lc);
    if (cnt.size <= maxC) return cnt.size;
    const cols = []; for (const [c, n] of cnt) cols.push({ c, n, rgb: unpack(c), to: c, p: PROT.has(c) });
    const alive = cols.slice();
    while (alive.length > maxC) {
      let ba = null, bb = null, bc = Infinity;
      for (const a of alive) {
        const wa = Math.pow(a.n, 0.45) * (a.p ? 6 : 1);
        for (const b of alive) {
          if (a === b) continue;
          const dr = a.rgb[0] - b.rgb[0], dg = a.rgb[1] - b.rgb[1], db = a.rgb[2] - b.rgb[2];
          const cost = wa * (dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11);
          if (cost < bc) { bc = cost; ba = a; bb = b; }
        }
      }
      if (!ba) break;
      for (const c of cols) if (c.to === ba.c) c.to = bb.c;
      bb.n += ba.n; alive.splice(alive.indexOf(ba), 1);
    }
    const map = new Map(); for (const c of cols) if (c.to !== c.c) map.set(c.c, c.to);
    let pc = -1, pt = -1;
    for (let i = 0; i < D.length; i++) { const c = D[i]; if (c === pc) { D[i] = pt; continue; } const t = map.get(c); pc = c; pt = t === undefined ? c : t; D[i] = pt; }
    return alive.length;
  }

  // ------------------------------------------------------------------ public API
  const cache = new Map();
  const stats = {};
  function render(id, time, season) {
    if (!SCN[id]) id = 'dock';
    if (TIMES.indexOf(time) < 0) time = 'day';
    if (SEASONS.indexOf(season) < 0) season = 'spring';
    const t0 = performance.now();
    W = 640; H = id === 'title' ? 400 : 272;
    const cnv = PC.canvas(W, H), ctx = cnv.getContext('2d');
    const img = ctx.createImageData(W, H);
    D = new Uint32Array(img.data.buffer);
    TIME = time; SEASON = season; LK = 'out'; PROT = new Set(); noclip();
    const si = IDS.indexOf(id);
    R = PC.rng(1009 + si * 7919);
    Q = PC.rng(77 + si * 131 + TIMES.indexOf(time) * 17 + SEASONS.indexOf(season) * 5);
    D.fill(pack(0, 0, 0));
    SCN[id]();
    noclip();
    const nc = reducePalette(id === 'title' ? MAXC + 8 : MAXC);
    ctx.putImageData(img, 0, 0);
    stats[id + '|' + time + '|' + season] = { ms: performance.now() - t0, colors: nc };
    return cnv;
  }
  function get(id, time, season) {
    time = time || 'day'; season = season || 'spring';
    const k = id + '|' + time + '|' + season;
    let c = cache.get(k);
    if (!c) { c = render(id, time, season); cache.set(k, c); }
    return c;
  }
  window.Backgrounds = {
    ids: IDS.slice(), times: TIMES.slice(), seasons: SEASONS.slice(), get, stats,
    clearCache() { cache.clear(); },
    set maxColors(v) { MAXC = v; cache.clear(); }, get maxColors() { return MAXC; },
  };
})();
