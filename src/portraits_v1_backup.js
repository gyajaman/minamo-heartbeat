// Portraits: procedural PC-98 style bust portraits. Defines window.Portraits.
// Everything is rasterised by hand into an indexed buffer (no canvas antialiasing),
// with per-character palettes (~22-26 colours, snapped to the PC-98 4096-colour space),
// 1px outlines, Bayer-dithered cel shading, hair shine bands and cast shadows.
(function () {
  'use strict';
  var PC = window.PC98;
  var PW = 220, PH = 272, CX = 110;
  var BAY = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  var P = { NONE: 0, BHAIR: 1, HAIR: 2, SKIN: 3, NECK: 4, EYEW: 5, IRIS: 6, CLOTH: 7, CLOTH2: 8, ACC: 9, LINE: 10, FEAT: 11, MOUTH: 12, BG: 13, CLOTH3: 14 };
  function B() { var m = 0; for (var k = 0; k < arguments.length; k++) m |= 1 << arguments[k]; return m; }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function lin(x, a, b) { return clamp((x - a) / (b - a), 0, 1); }
  var HAIRS = B(P.HAIR, P.BHAIR);

  // ------------------------------------------------------------------ geometry
  function qpts(o, x0, y0, x1, y1, x2, y2) {
    var n = Math.max(3, Math.ceil((Math.hypot(x1 - x0, y1 - y0) + Math.hypot(x2 - x1, y2 - y1)) / 2.5));
    for (var k = 1; k <= n; k++) {
      var t = k / n, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
      o.push(a * x0 + b * x1 + c * x2, a * y0 + b * y1 + c * y2);
    }
  }
  function cpts(o, x0, y0, x1, y1, x2, y2, x3, y3) {
    var n = Math.max(4, Math.ceil((Math.hypot(x1 - x0, y1 - y0) + Math.hypot(x2 - x1, y2 - y1) + Math.hypot(x3 - x2, y3 - y2)) / 2.5));
    for (var k = 1; k <= n; k++) {
      var t = k / n, u = 1 - t;
      var a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
      o.push(a * x0 + b * x1 + c * x2 + d * x3, a * y0 + b * y1 + c * y2 + d * y3);
    }
  }
  var pcache = new Map();
  // SVG-like absolute path: M L Q C Z
  function path(d) {
    var r = pcache.get(d); if (r) return r;
    var tk = d.match(/[MLQCZ]|-?\d*\.?\d+/g), out = [], i = 0, cmd = 'M', cx = 0, cy = 0;
    function n() { return parseFloat(tk[i++]); }
    while (i < tk.length) {
      if (/^[MLQCZ]$/.test(tk[i])) { cmd = tk[i++]; if (cmd === 'Z') continue; }
      if (cmd === 'M' || cmd === 'L') { cx = n(); cy = n(); out.push(cx, cy); }
      else if (cmd === 'Q') { var a = n(), b = n(), x = n(), y = n(); qpts(out, cx, cy, a, b, x, y); cx = x; cy = y; }
      else if (cmd === 'C') { var a1 = n(), b1 = n(), c1 = n(), e1 = n(), x1 = n(), y1 = n(); cpts(out, cx, cy, a1, b1, c1, e1, x1, y1); cx = x1; cy = y1; }
      else i++;
    }
    pcache.set(d, out); return out;
  }
  function mir(p) { var o = new Array(p.length); for (var i = 0; i < p.length; i += 2) { o[i] = 2 * CX - p[i]; o[i + 1] = p[i + 1]; } return o; }
  function ell(cx, cy, rx, ry, rot, n) {
    rot = rot || 0; n = n || Math.max(12, Math.ceil((rx + ry) * 1.3));
    var o = [], cr = Math.cos(rot), sr = Math.sin(rot);
    for (var k = 0; k < n; k++) {
      var a = k / n * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry;
      o.push(cx + x * cr - y * sr, cy + x * sr + y * cr);
    }
    return o;
  }
  function rrect(cx, cy, w, h, rot) {
    var c = Math.cos(rot || 0), s = Math.sin(rot || 0), o = [];
    [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].forEach(function (q) { o.push(cx + q[0] * c - q[1] * s, cy + q[0] * s + q[1] * c); });
    return o;
  }
  // hair lock: root edge (x0,y0)-(x1,y1), tip (tx,ty), sides bow outward by bend, swept sideways by sw
  function lock(x0, y0, x1, y1, tx, ty, bend, sw) {
    bend = bend == null ? 3 : bend; sw = sw || 0;
    var o = [x0, y0];
    var dx = tx - x0, dy = ty - y0, L = Math.hypot(dx, dy) || 1;
    qpts(o, x0, y0, (x0 + tx) / 2 - dy / L * bend + sw, (y0 + ty) / 2 + dx / L * bend, tx, ty);
    dx = x1 - tx; dy = y1 - ty; L = Math.hypot(dx, dy) || 1;
    qpts(o, tx, ty, (tx + x1) / 2 - dy / L * bend + sw, (ty + y1) / 2 + dx / L * bend, x1, y1);
    return o;
  }
  function heart(cx, cy, sz) {
    var o = [];
    for (var k = 0; k < 24; k++) {
      var t = k / 24 * Math.PI * 2, s = Math.sin(t);
      o.push(cx + 16 * s * s * s * sz / 32, cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * sz / 32);
    }
    return o;
  }
  function bez(x0, y0, x1, y1, x2, y2, x3, y3) { var o = [x0, y0]; cpts(o, x0, y0, x1, y1, x2, y2, x3, y3); return o; }
  function qb(x0, y0, x1, y1, x2, y2) { var o = [x0, y0]; qpts(o, x0, y0, x1, y1, x2, y2); return o; }

  // ------------------------------------------------------------------ raster
  function Ras(w, h, s, ox, oy, pal) {
    this.w = w; this.h = h; this.s = s; this.ox = ox; this.oy = oy; this.pal = pal;
    this.buf = new Uint8Array(w * h); this.part = new Uint8Array(w * h);
    this.m = new Int32Array(w * h); this.g = 0; this.bb = [0, 0, -1, -1];
  }
  Ras.prototype.ci = function (c) {
    if (typeof c === 'number') return c;
    var v = this.pal[c]; if (v === undefined) throw new Error('Portraits: colour ' + c); return v;
  };
  Ras.prototype.mask = function (polys) {
    if (typeof polys[0] === 'number') polys = [polys];
    var w = this.w, h = this.h, s = this.s, ox = this.ox, oy = this.oy, m = this.m, g = ++this.g;
    var X0 = w, Y0 = h, X1 = -1, Y1 = -1, inter = [], wp = this.warp;
    for (var pi = 0; pi < polys.length; pi++) {
      var p = polys[pi], n = p.length >> 1;
      if (wp) p = wp(p);
      var xs = new Float64Array(n), ys = new Float64Array(n), minY = 1e9, maxY = -1e9;
      for (var k = 0; k < n; k++) {
        xs[k] = p[2 * k] * s + ox; ys[k] = p[2 * k + 1] * s + oy;
        if (ys[k] < minY) minY = ys[k]; if (ys[k] > maxY) maxY = ys[k];
      }
      var ya = Math.max(0, Math.floor(minY - 0.5)), yb = Math.min(h - 1, Math.ceil(maxY));
      for (var Y = ya; Y <= yb; Y++) {
        var yc = Y + 0.5; inter.length = 0;
        for (var a = 0, j = n - 1; a < n; j = a++) {
          var y0 = ys[j], y1 = ys[a];
          if ((y0 <= yc && y1 > yc) || (y1 <= yc && y0 > yc)) inter.push(xs[j] + (yc - y0) / (y1 - y0) * (xs[a] - xs[j]));
        }
        if (inter.length < 2) continue;
        inter.sort(function (q, r) { return q - r; });
        for (var q = 0; q + 1 < inter.length; q += 2) {
          var xa = Math.max(0, Math.ceil(inter[q] - 0.5)), xb = Math.min(w - 1, Math.floor(inter[q + 1] - 0.5));
          if (xa > xb) continue;
          var row = Y * w;
          for (var X = xa; X <= xb; X++) m[row + X] = g;
          if (xa < X0) X0 = xa; if (xb > X1) X1 = xb; if (Y < Y0) Y0 = Y; if (Y > Y1) Y1 = Y;
        }
      }
    }
    this.bb = [X0, Y0, X1, Y1]; return g;
  };
  // 0 = interior, 1 = edge against foreign, 2 = edge against "soft" parts
  Ras.prototype.edge = function (X, Y, g, dirs, soft) {
    var w = this.w, h = this.h, m = this.m, part = this.part, res = 0;
    for (var d = 0; d < 4; d++) {
      if (!(dirs & (1 << d))) continue;
      var nx = X + (d === 0 ? -1 : d === 1 ? 1 : 0), ny = Y + (d === 2 ? -1 : d === 3 ? 1 : 0);
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      var j = ny * w + nx;
      if (m[j] === g) continue;
      if (soft && ((1 << part[j]) & soft)) { res = 2; } else return 1;
    }
    return res;
  };
  // o: c | r+f, ol, olIn, soft(parts), dirs, clip(parts), only([colours]), part
  Ras.prototype.fill = function (polys, o) {
    var g = this.mask(polys), bb = this.bb; if (bb[2] < 0) return;
    var w = this.w, s = this.s, ox = this.ox, oy = this.oy, m = this.m, buf = this.buf, part = this.part, self = this;
    var c = o.c != null ? this.ci(o.c) : -1;
    var ramp = o.r ? o.r.map(function (x) { return self.ci(x); }) : null, rn = ramp ? ramp.length - 1 : 0;
    var ol = o.ol != null ? this.ci(o.ol) : -1, olIn = o.olIn != null ? this.ci(o.olIn) : ol;
    var smooth = !!o.smooth, dirs = o.dirs == null ? 15 : o.dirs, soft = o.soft || 0, clip = o.clip || 0, pt = o.part, f = o.f;
    var only = null; if (o.only) { only = new Uint8Array(256); o.only.forEach(function (x) { only[self.ci(x)] = 1; }); }
    for (var Y = bb[1]; Y <= bb[3]; Y++) for (var X = bb[0]; X <= bb[2]; X++) {
      var i = Y * w + X; if (m[i] !== g) continue;
      if (clip && !((1 << part[i]) & clip)) continue;
      if (only && !only[buf[i]]) continue;
      var col = -1;
      if (ol >= 0) { var e = this.edge(X, Y, g, dirs, soft); if (e === 1) col = ol; else if (e === 2) col = olIn; }
      if (col < 0) {
        if (ramp) {
          var uu = (X + 0.5 - ox) / s, vv = (Y + 0.5 - oy) / s;
          if (this.unwarp) { var uw = this.unwarp(uu, vv); uu = uw[0]; vv = uw[1]; }
          var t = f(uu, vv);
          if (t == null) continue;
          if (!smooth) { var tb = Math.floor(t); t = tb + lin(t - tb, 0.38, 0.62); }
          if (t <= 0) col = ramp[0]; else if (t >= rn) col = ramp[rn];
          else { var b = t | 0; col = (t - b) > (BAY[Y & 3][X & 3] + 0.5) / 16 ? ramp[b + 1] : ramp[b]; }
        } else col = c;
      }
      if (col < 0) continue;
      buf[i] = col; if (pt != null) part[i] = pt;
    }
  };
  Ras.prototype.put = function (X, Y, col, clip, pt) {
    if (X < 0 || Y < 0 || X >= this.w || Y >= this.h) return;
    var i = Y * this.w + X;
    if (clip && !((1 << this.part[i]) & clip)) return;
    this.buf[i] = col; if (pt != null) this.part[i] = pt;
  };
  // stroke a polyline; width wd (design units) tapering to o.w1
  Ras.prototype.stroke = function (pts, wd, c, o) {
    o = o || {};
    if (this.warp) pts = this.warp(pts);
    var s = this.s, ox = this.ox, oy = this.oy, col = this.ci(c), w1 = o.w1 != null ? o.w1 : wd, clip = o.clip || 0, pt = o.part;
    var n = pts.length >> 1, L = 0, k;
    for (k = 1; k < n; k++) L += Math.hypot(pts[2 * k] - pts[2 * k - 2], pts[2 * k + 1] - pts[2 * k - 1]) * s;
    var thin = Math.max(wd, w1) * s <= 1.35;
    var acc = 0, list = [];
    for (k = 0; k < n; k++) {
      var x0 = pts[2 * k] * s + ox, y0 = pts[2 * k + 1] * s + oy;
      if (k === n - 1) { list.push([x0, y0, L ? acc / L : 0]); break; }
      var x1 = pts[2 * k + 2] * s + ox, y1 = pts[2 * k + 3] * s + oy, sl = Math.hypot(x1 - x0, y1 - y0);
      var steps = Math.max(1, Math.ceil(sl / 0.25));
      for (var q = 0; q < steps; q++) { var t = q / steps; list.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, L ? (acc + sl * t) / L : 0]); }
      acc += sl;
    }
    if (thin) {
      var px = [];
      for (k = 0; k < list.length; k++) {
        var X = Math.floor(list[k][0]), Y = Math.floor(list[k][1]), last = px[px.length - 1];
        if (last && last[0] === X && last[1] === Y) continue;
        px.push([X, Y]);
        // pixel-perfect: drop L-shaped corners
        var len = px.length;
        if (len >= 3) {
          var a = px[len - 3], cpx = px[len - 1];
          if (Math.abs(a[0] - cpx[0]) === 1 && Math.abs(a[1] - cpx[1]) === 1) px.splice(len - 2, 1);
        }
      }
      for (k = 0; k < px.length; k++) this.put(px[k][0], px[k][1], col, clip, pt);
    } else {
      for (k = 0; k < list.length; k++) {
        var p = list[k], r = Math.max(0.5, (wd + (w1 - wd) * p[2]) * s / 2), r2 = r * r;
        for (var YY = Math.floor(p[1] - r); YY <= Math.ceil(p[1] + r); YY++)
          for (var XX = Math.floor(p[0] - r); XX <= Math.ceil(p[0] + r); XX++) {
            var ddx = XX + 0.5 - p[0], ddy = YY + 0.5 - p[1];
            if (ddx * ddx + ddy * ddy <= r2) this.put(XX, YY, col, clip, pt);
          }
        this.put(Math.floor(p[0]), Math.floor(p[1]), col, clip, pt);
      }
    }
  };
  Ras.prototype.dot = function (x, y, c, clip) { if (this.warp) { var q = this.warp([x, y]); x = q[0]; y = q[1]; } this.put(Math.floor(x * this.s + this.ox), Math.floor(y * this.s + this.oy), this.ci(c), clip); };
  Ras.prototype.dotPx = function (X, Y, c) { this.put(X, Y, this.ci(c)); };

  // body warp: narrows and slopes the shoulders (applied to body + clothes layers)
  var WN = 14, WK = 0.93, WS = 0.12, WS0 = 18;
  function bodyWarp(p) {
    var o = new Array(p.length);
    for (var i = 0; i < p.length; i += 2) {
      var d = p[i] - CX, a = Math.abs(d), sg = d < 0 ? -1 : 1;
      o[i] = CX + sg * (a <= WN ? a : WN + (a - WN) * WK);
      o[i + 1] = p[i + 1] + WS * Math.max(0, a - WS0);
    }
    return o;
  }
  function bodyUnwarp(x, y) {
    var d = x - CX, a = Math.abs(d), sg = d < 0 ? -1 : 1;
    var a0 = a <= WN ? a : WN + (a - WN) / WK;
    return [CX + sg * a0, y - WS * Math.max(0, a0 - WS0)];
  }

  // ------------------------------------------------------------------ passes
  // darken hair along strand lines (light from upper left -> shadow to the left of a line on its right and above tips)
  function strandShade(r, parts) {
    var w = r.w, h = r.h, buf = r.buf, part = r.part;
    var h1 = r.ci('h1'), h2 = r.ci('h2'), h3 = r.ci('h3'), ol = r.ci('ol'), sl = r.ci(r.strand || 'h1');
    var out = buf.slice();
    for (var Y = 0; Y < h - 2; Y++) for (var X = 0; X < w - 2; X++) {
      var i = Y * w + X;
      if (buf[i] !== h3 || !((1 << part[i]) & parts)) continue;
      var a = buf[i + 1], b = buf[i + 2], d = buf[i + w], d2 = buf[i + 2 * w];
      var isL = function (v) { return v === ol || v === h1 || v === sl; };
      if (isL(a) || isL(d)) out[i] = h2;
      else if ((isL(b) || isL(d2)) && ((X + Y) & 1)) out[i] = h2;
    }
    r.buf.set(out);
  }
  // shine band: elliptical ring on the head with jagged lower edge
  function shine(r, sh) {
    var cx = sh[0], cy = sh[1], rx = sh[2], ry = sh[3], th = sh[4], a0 = sh[5], a1 = sh[6], zp = sh[7] || 5;
    var w = r.w, h = r.h, s = r.s, buf = r.buf, part = r.part;
    var h2 = r.ci('h2'), h3 = r.ci('h3'), h4 = r.ci('h4');
    var X0 = Math.max(0, Math.floor((cx - rx - th) * s + r.ox)), X1 = Math.min(w - 1, Math.ceil((cx + rx + th) * s + r.ox));
    var Y0 = Math.max(0, Math.floor((cy - ry - th) * s + r.oy)), Y1 = Math.min(h - 1, Math.ceil((cy + ry) * s + r.oy));
    for (var Y = Y0; Y <= Y1; Y++) for (var X = X0; X <= X1; X++) {
      var i = Y * w + X;
      if (!((1 << part[i]) & HAIRS)) continue;
      var c = buf[i]; if (c !== h2 && c !== h3) continue;
      var u = (X + 0.5 - r.ox) / s, v = (Y + 0.5 - r.oy) / s;
      var dx = (u - cx) / rx, dy = (v - cy) / ry, rho = Math.sqrt(dx * dx + dy * dy), ang = Math.atan2(dy, dx);
      if (ang < a0 || ang > a1) continue;
      var fade = Math.min(lin(ang, a0, a0 + 0.45), lin(-ang, -a1, -a1 + 0.45));
      var x = (u - cx) / zp, z = Math.abs((x % 2 + 2) % 2 - 1);
      var tk = th * fade;
      var inner = 1 - tk * (0.3 + 0.7 * z) / ry, outer = 1 + tk * 0.18 / ry;
      if (rho > outer || rho < inner) continue;
      var edge = (rho - inner) * ry < 1.1 || (outer - rho) * ry < 0.8;
      if (c === h2) { buf[i] = h3; continue; }
      if (edge && ((X + Y) & 1)) continue;
      buf[i] = h4;
    }
  }
  // cast shadow of front hair onto skin (light from upper left)
  function castShadow(r, depth) {
    var w = r.w, h = r.h, buf = r.buf, part = r.part, s = r.s;
    var sk1 = r.ci('sk1'), sk2 = r.ci('sk2'), sk3 = r.ci('sk3');
    var D = Math.max(2, Math.round(depth * s));
    var out = buf.slice();
    for (var Y = D; Y < h; Y++) for (var X = D; X < w; X++) {
      var i = Y * w + X;
      if (part[i] !== P.SKIN || (buf[i] !== sk2 && buf[i] !== sk1)) continue;
      for (var k = 1; k <= D; k++) {
        var j = (Y - k) * w + X - ((k * 0.5) | 0);
        if (part[j] === P.HAIR) {
          if (k < D || ((X + Y) & 1)) out[i] = sk3;
          break;
        }
      }
    }
    r.buf.set(out);
  }

  // ------------------------------------------------------------------ expressions
  var EXPRS = ['neutral', 'happy', 'blush', 'sad', 'angry', 'surprised', 'love'];
  var EXP = {
    neutral: { eye: 'open', lid: 0, brow: [0, 0, 0], mouth: 'smile0', blush: 0 },
    happy: { eye: 'closed', brow: [-2, -1, 1], mouth: 'open', blush: 1 },
    blush: { eye: 'open', widen: true, lid: 0, look: [0, 1.2], brow: [-3, 1, 0], mouth: 'wavy', blush: 2, sweat: true },
    sad: { eye: 'open', lid: 0.3, look: [0, 1.5], brow: [-5, 2.5, -1], mouth: 'frown', blush: 0, tear: true, wet: true },
    angry: { eye: 'angry', lid: 0, brow: [6, -3.5, -1.5], mouth: 'teeth', blush: 0, anger: true },
    surprised: { eye: 'wide', lid: 0, brow: [-6, -5, 1], mouth: 'o', blush: 0 },
    love: { eye: 'open', lid: 0.5, lowUp: 1.5, brow: [-2.5, 0.5, 0], mouth: 'smile', blush: 3, heart: true }
  };

  // ------------------------------------------------------------------ face features
  function eyeScale(ch) {
    var st = ch.eye || {}, male = !!ch.male;
    return [st.su || (male ? 1.05 : 1.17), st.sv || (male ? 1.05 : 1.3)];
  }
  function eye(r, ch, E, ex, ey, sd) {
    var st = ch.eye || {}, male = !!ch.male, sc = eyeScale(ch), su = sc[0], sv = sc[1];
    function T(u, v) { return [ex + sd * u * su, ey + v * sv]; }
    if (E.eye === 'closed') {
      var a = T(-8.5, 1), b = T(-1, -7), c = T(7, -6.5), d = T(11, 0);
      r.stroke(bez(a[0], a[1], b[0], b[1], c[0], c[1], d[0], d[1]), male ? 2.2 : 1.4, 'ol', { w1: male ? 2.2 : 3, part: P.LINE });
      if (!male) {
        var f1 = T(10.5, -0.5), f2 = T(14, 0.5), f3 = T(9, -3), f4 = T(12.5, -5);
        r.stroke([f1[0], f1[1], f2[0], f2[1]], 1.2, 'ol', { part: P.LINE });
        r.stroke([f3[0], f3[1], f4[0], f4[1]], 1, 'ol', { part: P.LINE });
      }
      return;
    }
    var L = E.lid || 0, wide = E.eye === 'wide' || E.widen;
    var ti = [-9, 0], t1 = [-7.5, -9.5], t2 = [3, -12.5], to = [11, -5], b1 = [10.5, 5], b2 = [-3, 11];
    if (st.sharp) { ti = [-9, 0.5]; t1 = [-6.5, -9.5]; t2 = [5, -12.5]; to = [12, -7.5]; b1 = [10.5, 3.5]; b2 = [-2, 10.5]; }
    if (male) { ti = [-8.5, 0]; t1 = [-6, -7.5]; t2 = [4, -9]; to = [10, -3.5]; b1 = [9, 4.5]; b2 = [-2, 7.5]; }
    if (wide) { t1[1] -= 1.5; t2[1] -= 2; b1[1] += 1; b2[1] += 1.2; }
    if (E.eye === 'angry') { ti[1] += 1.5; t1[1] += 6.5; t2[1] += 3; to[1] -= 0.5; }
    if (E.lowUp) { b1[1] -= E.lowUp; b2[1] -= E.lowUp; }
    t1[1] += L * 10; t2[1] += L * 13.5; to[1] += L * 3;
    var A = T(ti[0], ti[1]), C1 = T(t1[0], t1[1]), C2 = T(t2[0], t2[1]), O = T(to[0], to[1]), D1 = T(b1[0], b1[1]), D2 = T(b2[0], b2[1]);
    var top = bez(A[0], A[1], C1[0], C1[1], C2[0], C2[1], O[0], O[1]);
    var bot = bez(O[0], O[1], D1[0], D1[1], D2[0], D2[1], A[0], A[1]);
    r.fill(top.concat(bot), { c: 'w', part: P.EYEW });
    var band = [], k, nT = top.length >> 1;
    for (k = 0; k < nT; k++) band.push(top[2 * k], top[2 * k + 1] - 1);
    for (k = nT - 1; k >= 0; k--) band.push(top[2 * k], top[2 * k + 1] + 2.8);
    r.fill(band, { c: 'ews', clip: B(P.EYEW) });
    // iris: dark top band, mid, light lower half
    var look = E.look || [0, 0];
    var irx = (st.irx || (male ? 5 : 6.7)) * su, iry = (st.iry || (male ? 6.6 : 9.4)) * sv;
    if (E.eye === 'wide') { irx *= 0.78; iry *= 0.74; }
    if (E.eye === 'angry') { irx *= 0.9; iry *= 0.88; }
    var ix = ex + sd * 0.6 * su + look[0], iy = ey + (male ? 1 : 1.8) * sv + L * 3 + look[1] + (E.eye === 'wide' ? 0.6 : 0);
    r.fill(ell(ix, iy, irx, iry), {
      r: ['e1', 'e2', 'e3'], ol: 'e1', clip: B(P.EYEW), part: P.IRIS, smooth: true,
      f: function (u, v) { var n = (v - iy) / iry; return lin(n, -0.5, -0.25) + lin(n, 0.02, 0.3); }
    });
    var pr = E.eye === 'wide' ? 0.45 : E.eye === 'angry' ? 0.6 : 1;
    r.fill(ell(ix, iy + 0.4, irx * 0.36 * pr, iry * 0.4 * pr), { c: 'ol', clip: B(P.IRIS) });
    var hc = B(P.IRIS, P.EYEW);
    if (E.heart && !male) {
      r.fill(heart(ix - irx * 0.18, iy - iry * 0.08, 7.5), { c: 'w', clip: hc, part: P.FEAT });
    } else {
      r.fill(ell(ix - irx * 0.42, iy - iry * 0.36, Math.max(1.2, irx * 0.36), Math.max(1.2, iry * 0.3)), { c: 'w', clip: hc, part: P.FEAT });
      r.fill(ell(ix + irx * 0.4, iy + iry * 0.42, 1.2, 1.2), { c: 'w', clip: hc, part: P.FEAT });
    }
    if (E.wet) r.stroke(qb(ix - irx * 0.65, iy + iry * 0.5, ix, iy + iry * 0.86, ix + irx * 0.65, iy + iry * 0.5), 1, 'w', { clip: hc });
    // upper lash: thick, tapering, with flicks
    var l0 = st.lash0 || (male ? 1.4 : 1.3), l1 = st.lash1 || (male ? 2.1 : 4);
    var up = [], lo = [];
    for (k = 0; k < nT; k++) {
      var t = k / (nT - 1), th = l0 + (l1 - l0) * Math.pow(t, 0.7);
      up.push(top[2 * k], top[2 * k + 1] - th * 0.7); lo.push(top[2 * k], top[2 * k + 1] + th * 0.3);
    }
    var lash = up.slice();
    if (!male) { var fl = T(to[0] + 3.6, to[1] - 4.2), fl2 = T(to[0] + 1.2, to[1] + 1.6); lash.push(fl[0], fl[1], fl2[0], fl2[1]); }
    for (k = nT - 1; k >= 0; k--) lash.push(lo[2 * k], lo[2 * k + 1]);
    r.fill(lash, { c: 'ol', part: P.LINE });
    if (!male) { // second flicked lash
      var g1 = T(to[0] - 3, to[1] - 2.8), g2 = T(to[0] + 0.5, to[1] - 6.5);
      r.stroke([g1[0], g1[1], g2[0], g2[1]], 1.3, 'ol', { w1: 0.8, part: P.LINE });
    }
    // lower lid
    var nB = bot.length >> 1, cut = Math.floor(nB * (male ? 0.35 : 0.42)), seg = [];
    for (k = 0; k <= cut; k++) seg.push(bot[2 * k], bot[2 * k + 1]);
    r.stroke(seg, 1, 'ol', { part: P.LINE });
    seg = []; for (k = cut; k <= Math.floor(nB * 0.8); k++) seg.push(bot[2 * k], bot[2 * k + 1]);
    r.stroke(seg, 1, 'ol2', { part: P.LINE, clip: B(P.SKIN, P.EYEW, P.LINE) });
    if (!male) {
      var cr = []; for (k = Math.floor(nT * 0.45); k < nT - 1; k++) cr.push(top[2 * k] + sd * 0.5, top[2 * k + 1] - 4.2 - L * 1.5);
      r.stroke(cr, 1, 'sk3', { clip: B(P.SKIN) });
    }
    var ic = T(ti[0] - 0.5, ti[1] + 1.5); r.dot(ic[0], ic[1], 'ol2');
  }
  function brow(r, ch, E, ex, ey, sd) {
    var b = E.brow || [0, 0, 0], st = ch.eye || {}, sc = eyeScale(ch), su = sc[0], sv = sc[1];
    var by = ey + (ch.browDy || 0), male = !!ch.male;
    var bi = b[0], bo = b[1], bc = b[2], k = sv;
    var ax = ex + sd * -6.5 * su, ay = by - 16 * k + bi, mx = ex + sd * 3 * su, my = by - 19 * k + (bi + bo) / 2 - bc - (st.sharp ? 0.6 : 0), ox = ex + sd * 12 * su, oy = by - 15 * k + bo;
    if (E.brow && b[0] > 3) { mx = (ax + ox) / 2; my = (ay + oy) / 2 - 0.5; }
    r.stroke(qb(ax, ay, mx, my, ox, oy), male ? 3.3 : (b[0] > 3 ? 2.8 : 2.3), ch.browCol || 'h1', { w1: male ? 2.2 : 1.1, part: P.LINE });
  }
  function mouth(r, ch, E) {
    var mx = CX, my = ch.my || 139, z = ch.male ? 1.3 : 1, t = E.mouth;
    var M = { part: P.LINE };
    if (t === 'line') r.stroke([mx - 3 * z, my, mx + 3 * z, my], 1, 'ol2', M);
    else if (t === 'smile0') r.stroke(qb(mx - 4 * z, my - 0.6, mx, my + 1.8, mx + 4 * z, my - 0.6), 1, 'ol2', M);
    else if (t === 'smile') { r.stroke(qb(mx - 5.5 * z, my - 1.8, mx, my + 3.2, mx + 5.5 * z, my - 1.8), 1, 'ol2', M); }
    else if (t === 'smirk') r.stroke(qb(mx - 4 * z, my + 0.6, mx + 1, my + 1.4, mx + 5 * z, my - 2), 1, 'ol2', M);
    else if (t === 'line2') r.stroke(qb(mx - 3 * z, my + 0.5, mx, my - 0.3, mx + 3 * z, my + 0.5), 1, 'ol2', M);
    else if (t === 'open' || t === 'fang' || t === 'laugh' || t === 'grin') {
      var wd = (t === 'laugh' ? 7.5 : t === 'grin' ? 9 : 6) * (t === 'grin' ? 1 : z), dp = t === 'laugh' ? 9 : t === 'grin' ? 8 : 7;
      var poly = path('M ' + (mx - wd) + ' ' + (my - 1.6) + ' Q ' + mx + ' ' + (my - 0.4) + ' ' + (mx + wd) + ' ' + (my - 1.6) +
        ' Q ' + (mx + wd * 0.75) + ' ' + (my + dp) + ' ' + mx + ' ' + (my + dp) + ' Q ' + (mx - wd * 0.75) + ' ' + (my + dp) + ' ' + (mx - wd) + ' ' + (my - 1.6) + ' Z');
      r.fill(poly, { c: 'blD', ol: 'ol2', part: P.MOUTH });
      r.fill(ell(mx + 0.5, my + dp - 2.2, wd * 0.5, 2.4), { c: 'bl', clip: B(P.MOUTH) });
      r.fill(poly, { c: 'ol2', ol: 'ol2', only: ['ol2'] });
      if (t === 'grin') r.fill([mx - wd, my - 3, mx + wd, my - 3, mx + wd, my + 1.3, mx - wd, my + 1.3], { c: 'w', clip: B(P.MOUTH) });
      if (t === 'fang') r.fill([mx + 2.2, my - 1, mx + 4.6, my - 1.2, mx + 3.3, my + 2.2], { c: 'w', clip: B(P.MOUTH) });
    }
    else if (t === 'teeth') {
      var pt = path('M ' + (mx - 6 * z) + ' ' + (my - 1) + ' L ' + (mx + 6 * z) + ' ' + (my - 2) + ' Q ' + (mx + 5 * z) + ' ' + (my + 5) + ' ' + mx + ' ' + (my + 5) + ' Q ' + (mx - 5 * z) + ' ' + (my + 5) + ' ' + (mx - 6 * z) + ' ' + (my - 1) + ' Z');
      r.fill(pt, { c: 'blD', ol: 'ol2', part: P.MOUTH });
      r.fill([mx - 7 * z, my - 3, mx + 7 * z, my - 3, mx + 7 * z, my + 1.2, mx - 7 * z, my + 1.2], { c: 'w', clip: B(P.MOUTH) });
      r.stroke([mx - 6 * z, my + 1.2, mx + 6 * z, my + 0.6], 1, 'ol2', { clip: B(P.MOUTH) });
    }
    else if (t === 'pout') r.stroke(qb(mx - 3.5 * z, my + 1.5, mx, my - 2, mx + 3.5 * z, my + 1.5), 1, 'ol2', M);
    else if (t === 'o') { r.fill(ell(mx, my + 1.5, 2.6 * z, 3.4 * z), { c: 'blD', ol: 'ol2', part: P.MOUTH }); }
    else if (t === 'wavy') r.stroke([mx - 5 * z, my + 0.5, mx - 3, my - 0.7, mx - 1, my + 0.6, mx + 1, my - 0.7, mx + 3, my + 0.6, mx + 5 * z, my - 0.5], 1, 'ol2', M);
    else if (t === 'frown') r.stroke([mx - 4.5 * z, my + 1.8, mx - 2.5, my, mx - 0.5, my - 0.6, mx + 1.5, my + 0.2, mx + 3, my - 0.2, mx + 4.5 * z, my + 1.8], 1, 'ol2', M);
  }
  function blush(r, ch, E, ex, ey, sd) {
    var lv = E.blush || 0; if (!lv) return;
    var cx = ex + sd * 2.5, cy = ey + (ch.male ? 15 : 18.5), rx = 10, ry = 4.8;
    var str = [0, 0.5, 0.8, 1.15][lv];
    r.fill(ell(cx, cy, rx, ry), {
      r: ['sk2', 'bl'], clip: B(P.SKIN), only: ['sk1', 'sk2'], smooth: true,
      f: function (u, v) { var d = ((u - cx) / rx) * ((u - cx) / rx) + ((v - cy) / ry) * ((v - cy) / ry); return d > 1 ? null : str * (1.25 - d); }
    });
    if (lv >= 2) {
      var n = lv === 2 ? 3 : 4;
      for (var k = 0; k < n; k++) {
        var x = cx - (n - 1) * 1.7 + k * 3.4;
        r.stroke([x - 1.3, cy + 2.4, x + 1.5, cy - 2.4], 1, 'blD', { clip: B(P.SKIN) });
      }
    }
  }
  function marks(r, ch, E) {
    var ey = ch.ey || 104;
    if (E.tear) {
      var tx = CX + 31, ty = ey + 15;
      r.fill(path('M ' + tx + ' ' + (ty - 6) + ' Q ' + (tx + 4) + ' ' + (ty + 1) + ' ' + tx + ' ' + (ty + 4) + ' Q ' + (tx - 4) + ' ' + (ty + 1) + ' ' + tx + ' ' + (ty - 6) + ' Z'), { r: ['ews', 'w'], ol: 'ol', f: function (u, v) { return u < tx ? 1 : 0; } });
      r.stroke([tx - 1, ty - 11, tx - 0.5, ty - 7], 1, 'ews', { clip: B(P.SKIN) });
    }
    if (E.sweat) {
      var sx = CX + 44, sy = ey - 20;
      r.fill(path('M ' + sx + ' ' + (sy - 7) + ' Q ' + (sx + 5) + ' ' + (sy + 1) + ' ' + sx + ' ' + (sy + 4) + ' Q ' + (sx - 5) + ' ' + (sy + 1) + ' ' + sx + ' ' + (sy - 7) + ' Z'), { r: ['ews', 'w'], ol: 'ol', f: function (u) { return u < sx ? 1 : 0; } });
    }
    if (E.anger) {
      var ax = CX + 38, ay = ey - 40;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) {
        r.stroke(qb(ax + q[0] * 1.4, ay + q[1] * 5.5, ax + q[0] * 1.4, ay + q[1] * 1.4, ax + q[0] * 5.5, ay + q[1] * 1.4), 1.8, 'blD');
      });
    }
  }

  // ------------------------------------------------------------------ shared body parts
  var FACE_F = 'M 72 62 C 71 84 70 98 72 111 C 74 126 84 141 98 150 C 103 154 107 156 110 156.5 C 113 156 117 154 122 150 C 136 141 146 126 148 111 C 150 98 149 84 148 62 C 144 36 76 36 72 62 Z';
  var FACE_M = 'M 68 62 C 67 84 66 100 68 112 C 70 126 78 140 92 148 C 100 152 106 154 110 154 C 114 154 120 152 128 148 C 142 140 150 126 152 112 C 154 100 153 84 152 62 C 146 36 74 36 68 62 Z';
  var JAW_F = 'M 149 98 C 149 120 140 138 124 149 C 118 153 114 156 110 156.5 L 112 153.5 C 126 145 138 130 144.5 106 Z';
  var JAW_M = 'M 153 100 C 152 120 146 136 130 147 C 122 152 116 154 110 154 L 112 151 C 130 144 144 130 148 106 Z';
  var EAR = 'M 73 97 C 67 92 62 96 63.5 104 C 64 112 68 118 74 120 Z';
  var EAR_IN = 'M 70.5 100 Q 66.5 101 67.5 107 Q 68.5 112 71.5 114';
  var NECK_F = 'M 100 136 L 120 136 L 121 160 Q 123 168 131 172 L 89 172 Q 97 168 98 158 Z';
  var NECK_M = 'M 95 134 L 125 134 L 127 160 Q 129 168 138 172 L 82 172 Q 91 168 93 160 Z';
  var BODY_F = 'M 98 156 Q 97 170 84 175 Q 60 181 48 191 Q 38 199 36 216 L 32 330 L 188 330 L 184 216 Q 182 199 172 191 Q 160 181 136 175 Q 123 170 122 156 Z';
  var BODY_M = 'M 94 156 Q 92 170 76 174 Q 52 180 36 190 Q 26 200 24 222 L 20 330 L 200 330 L 196 222 Q 194 200 184 190 Q 168 180 144 174 Q 128 170 126 156 Z';

  function skinBase(r, ch) {
    var m = !!ch.male;
    r.fill(path(m ? NECK_M : NECK_F), { c: 'sk2', ol: 'ol', part: P.NECK });
    r.fill(path(m ? BODY_M : BODY_F), { c: 'sk2', ol: 'ol', part: P.NECK, soft: B(P.NECK), olIn: 'sk2' });
    // shadow under chin on neck
    r.fill(path('M 90 128 L 130 128 L 130 150 Q 110 164 90 150 Z'), { c: 'sk3', clip: B(P.NECK), only: ['sk1', 'sk2'] });
    r.fill(path('M 90 150 Q 110 164 130 150 L 130 154 Q 110 168 90 154 Z'), { r: ['sk2', 'sk3'], f: function () { return 0.5; }, clip: B(P.NECK), only: ['sk1', 'sk2'] });
    // neck right side shade
    r.fill(path(m ? 'M 120 150 L 128 150 L 130 168 L 122 166 Z' : 'M 118 150 L 123 150 L 124 166 L 119 164 Z'), { c: 'sk3', clip: B(P.NECK), only: ['sk2'] });
    // collarbones
    var cb = m ? 6 : 0;
    r.stroke(path('M ' + (96 - cb) + ' 183 Q ' + (84 - cb) + ' 184 ' + (70 - cb * 2) + ' 182'), 1, 'sk3');
    r.stroke(path('M ' + (124 + cb) + ' 183 Q ' + (136 + cb) + ' 184 ' + (150 + cb * 2) + ' 182'), 1, 'sk3');
    r.stroke(path('M 108 190 Q 110 193 112 190'), 1, 'sk3');
  }
  function headBase(r, ch) {
    var m = !!ch.male;
    if (!ch.noEarL) { r.fill(path(EAR), { c: 'sk2', ol: 'ol', part: P.SKIN }); r.stroke(path(EAR_IN), 1, 'sk3'); }
    if (!ch.noEarR) { r.fill(mir(path(EAR)), { c: 'sk2', ol: 'ol', part: P.SKIN }); r.stroke(mir(path(EAR_IN)), 1, 'sk3'); }
    r.fill(path(m ? FACE_M : FACE_F), { c: 'sk2', ol: 'ol', olIn: 'ol2', soft: B(P.SKIN), part: P.SKIN });
    r.fill(path(m ? JAW_M : JAW_F), { c: 'sk3', clip: B(P.SKIN), only: ['sk2'] });
    // soft dithered edge of jaw shadow
    r.fill(path(m ? 'M 148 106 C 144 130 130 144 112 151 L 113 149 C 128 141 141 128 145 108 Z' : 'M 144.5 106 C 139 130 126 145 112 153.5 L 113 151.5 C 125 143 136 129 142 108 Z'), { r: ['sk2', 'sk3'], f: function () { return 0.5; }, clip: B(P.SKIN), only: ['sk2'] });
  }
  function nose(r, ch) {
    var ny = ch.ny || 126;
    r.stroke([112.5, ny - 4, 112, ny - 1], 1, 'sk3', { clip: B(P.SKIN) });
    r.dot(111.5, ny - 0.5, 'ol2');
    if (ch.male) r.dot(110, ny, 'sk3');
  }

  // hair helper
  function hair(r, polys, o) {
    o = o || {};
    var base = o.t == null ? 2 : Math.round(o.t);
    r.fill(polys, {
      r: o.ramp || ['h1', 'h2', 'h3', 'h4'], ol: 'ol', olIn: r.strand || 'h1', soft: o.hard ? 0 : HAIRS,
      dirs: o.dirs == null ? 15 : o.dirs, part: o.part == null ? P.HAIR : o.part,
      f: o.f || function (u, v) { return base - lin(u, 143, 149); }
    });
  }
  // vertical shine streaks on long hair: [x, y, length]
  function streaks(r, list) {
    list.forEach(function (q) {
      r.stroke([q[0], q[1], q[0] + 0.5, q[1] + q[2]], 1, 'h4', { clip: HAIRS });
      r.stroke([q[0] + 1.5, q[1] + 3, q[0] + 2, q[1] + q[2] * 0.6], 1, 'h3', { clip: HAIRS });
    });
  }
  function locks(r, list, o) { for (var k = 0; k < list.length; k++) { var a = list[k]; hair(r, lock(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7]), Object.assign({ dirs: 1 | 2 | 8 }, o || {}, a[8] || {})); } }
  // generic cloth shading: lighter left, darker right
  function cloth(base, xl, xr) {
    xl = xl == null ? 70 : xl; xr = xr == null ? 150 : xr;
    return function (u, v) { var k = (v - 190) * 0.14; return base + lin(xl - k - u, 0, 4) - lin(u - xr - k, 0, 4); };
  }

  // ------------------------------------------------------------------ characters
  var CH = {};

  // ---------------------------------------------------------------- NAGI
  CH.nagi = {
    bg: ['#ffd8a8', '#ffa860'],
    pal: {
      ol: '#3a1a14', ol2: '#8a4030', w: '#ffffff', ews: '#d8d0e0',
      sk1: '#f6c89c', sk2: '#e2a274', sk3: '#b8704c', bl: '#f07a68', blD: '#c03838',
      e1: '#6a2c08', e2: '#d07818', e3: '#ffcc55',
      h1: '#982e08', h2: '#e05a14', h3: '#ff8a2a', h4: '#ffcc66',
      y1: '#94600e', y2: '#dca020', y3: '#ffd83a',
      bk: '#1c2430', bk2: '#3e4e60', tl: '#22b2a8', tl2: '#106a70', lens: '#90e0ff', pl: '#fae2b8'
    },
    browCol: 'h1',
    ex: { neutral: { mouth: 'smile' }, happy: { mouth: 'fang' }, angry: { mouth: 'teeth' }, sad: { tear: true } },
    shine: [110, 92, 50, 50, 7, -2.75, -0.4, 4],
    back: function (r) {
      hair(r, path('M 64 130 Q 58 118 60 108 C 50 84 54 50 80 34 C 96 24 124 24 140 34 C 166 50 170 84 160 108 Q 162 118 156 130 Q 152 122 148 132 Q 142 124 136 122 L 84 122 Q 78 124 72 132 Q 68 122 64 130 Z'), { t: 1, part: P.BHAIR });
    },
    body: function (r) {
      // hood bunched behind the neck (soft roll)
      var hood = path('M 54 200 C 48 168 78 146 110 146 C 142 146 172 168 166 200 C 154 186 134 180 110 180 C 86 180 66 186 54 200 Z');
      r.fill(hood, { r: ['y1', 'y2', 'y3'], ol: 'ol', part: P.CLOTH, f: function (u, v) { return v < 172 ? 1 : (u > 132 ? 1 : 2); } });
      r.stroke(path('M 66 186 Q 74 164 98 156'), 1, 'y1', { clip: B(P.CLOTH) });
      r.stroke(path('M 154 186 Q 146 164 122 156'), 1, 'y1', { clip: B(P.CLOTH) });
      r.stroke(path('M 80 176 Q 92 166 110 165 Q 128 166 140 176'), 1, 'y2', { clip: B(P.CLOTH) });
      // wetsuit, unzipped to the collarbone
      r.fill(path('M 70 182 L 93 168 Q 101 182 110 198 Q 119 182 127 168 L 150 182 L 156 330 L 64 330 Z'), { r: ['bk', 'bk2'], ol: 'ol', part: P.CLOTH2, f: function (u) { return u < 100 ? 0.5 : 0; } });
      var fl = path('M 90 172 L 93 152 L 100 154 Q 102 178 110 199 Q 96 190 90 172 Z');
      r.fill(fl, { r: ['tl2', 'tl'], ol: 'ol', part: P.CLOTH2, f: function (u) { return u < 96 ? 1 : 0.5; } });
      r.fill(mir(fl), { r: ['tl2', 'tl'], ol: 'ol', part: P.CLOTH2, f: function () { return 0; } });
      r.stroke(path('M 110 200 L 110 330'), 1, 'bk2');
      r.fill(rrect(110, 204, 3, 6, 0), { c: 'ews', ol: 'ol' });
      r.stroke(path('M 99 206 Q 97 260 95 330'), 2, 'tl');
      r.stroke(path('M 121 206 Q 123 260 125 330'), 2, 'tl2');
      // oversized hoodie: dropped rounded shoulders, open front
      var L = path('M 90 170 C 72 172 52 178 42 192 C 32 206 28 236 24 330 L 92 330 C 88 296 84 256 86 220 C 87 200 90 184 97 174 Z');
      r.fill(L, { r: ['y1', 'y2', 'y3'], ol: 'ol', part: P.CLOTH, f: function (u, v) { return 2 - lin(u, 84, 87) - lin(34 - u, 0, 3); } });
      r.fill(mir(L), { r: ['y1', 'y2', 'y3'], ol: 'ol', part: P.CLOTH, f: function (u, v) { return 2 - lin(u, 176, 180) - 0.5 * lin(136 - u, 0, 3); } });
      // baggy folds
      ['M 46 214 Q 56 222 62 236', 'M 36 262 Q 48 254 60 256', 'M 60 284 Q 70 276 80 280', 'M 70 200 Q 76 210 76 222', 'M 30 300 Q 40 296 46 300'].forEach(function (d) {
        r.stroke(path(d), 1, 'y2', { clip: B(P.CLOTH) }); r.stroke(mir(path(d)), 1, 'y1', { clip: B(P.CLOTH) });
      });
      r.fill(path('M 40 196 Q 52 204 58 222 Q 46 214 38 212 Z'), { r: ['y2', 'y3'], clip: B(P.CLOTH), only: ['y3'], f: function () { return 0.5; } });
      // seams / zipper tracks
      r.stroke(path('M 96 174 Q 89 194 88 216 Q 86 270 90 330'), 1, 'y1', { clip: B(P.CLOTH) });
      r.stroke(mir(path('M 96 174 Q 89 194 88 216 Q 86 270 90 330')), 1, 'y1', { clip: B(P.CLOTH) });
      // drawstrings with aglets
      r.stroke(path('M 96 178 Q 93 204 96 232'), 2, 'w');
      r.stroke(path('M 124 178 Q 128 210 124 240'), 2, 'ews');
      r.fill(rrect(96, 235, 3.4, 6, 0.05), { c: 'bk2', ol: 'ol' });
      r.fill(rrect(124, 243, 3.4, 6, -0.05), { c: 'bk2', ol: 'ol' });
    },
    feat: function (r) {
      // sticking plaster on her left cheek
      r.fill(rrect(138, 122, 12, 5.5, -0.35), { c: 'pl', ol: 'ol2', part: P.ACC });
      r.fill(rrect(138, 122, 4, 3.5, -0.35), { c: 'sk1', part: P.ACC });
      r.dot(134.5, 124, 'sk3'); r.dot(141.5, 121.5, 'sk3');
    },
    front: function (r) {
      // soft outward flicks at the sides
      locks(r, [
        [58, 94, 62, 104, 48, 110, 3, 0, { dirs: 15 }], [158, 92, 162, 102, 172, 108, 3, 0, { dirs: 15 }],
        [62, 112, 66, 122, 56, 132, 3, 0, { dirs: 15 }], [154, 112, 158, 120, 166, 130, 3, 0, { dirs: 15 }]
      ], { t: 2 });
      hair(r, path('M 59 98 C 52 56 78 28 110 28 C 142 28 168 56 161 98 Q 110 50 59 98 Z'), {});
      // fuller fringe falling in tufts
      locks(r, [
        [60, 64, 80, 54, 62, 126, 5, -3],
        [140, 54, 160, 64, 160, 124, 5, 3],
        [62, 60, 92, 46, 72, 89.5, 6, -1],
        [124, 46, 154, 58, 148, 89.5, 6, 2],
        [78, 48, 106, 42, 86, 88.5, 6, -2],
        [110, 42, 140, 48, 132, 89, 6, 3],
        [92, 42, 122, 42, 108, 101, 6, 1],
        [84, 52, 96, 48, 96, 87, 3, -2],
        [118, 48, 130, 50, 118, 87, 3, 2]
      ]);
    },
    acc: function (r) {
      // goggles pushed up on head
      r.fill(path('M 57 78 C 60 50 82 38 110 38 C 138 38 160 50 163 78 L 163 86 C 157 58 138 46 110 46 C 82 46 63 58 57 86 Z'), { r: ['bk', 'bk2'], ol: 'ol', part: P.ACC, f: function (u, v) { return v < 44 ? 1 : 0.3; } });
      [[92, 45, -0.16], [128, 45, 0.16]].forEach(function (g) {
        r.fill(ell(g[0], g[1], 14, 10.5, g[2]), { r: ['tl2', 'tl'], ol: 'ol', part: P.ACC, f: function (u, v) { return v < g[1] ? 1 : 0.4; } });
        r.fill(ell(g[0], g[1] + 0.5, 10, 7, g[2]), { r: ['tl2', 'lens', 'w'], ol: 'ol', part: P.ACC, f: function (u, v) { return 1.2 + 0.9 * lin(v, g[1] + 1, g[1] + 6) - 0.4 * lin(g[1] - v, 3, 6); } });
        r.stroke([g[0] - 6, g[1] - 1, g[0] - 2, g[1] - 5], 1.6, 'w', { clip: B(P.ACC) });
        r.dot(g[0] + 4, g[1] + 3, 'w');
      });
      r.fill(rrect(110, 44, 8, 5, 0), { c: 'bk', ol: 'ol', part: P.ACC });
    }
  };

  // ---------------------------------------------------------------- SHIORI
  CH.shiori = {
    bg: ['#6a7cae', '#3a4672'],
    pal: {
      ol: '#141428', ol2: '#8a5a60', w: '#ffffff', ews: '#c8cce8',
      sk1: '#fff4ee', sk2: '#fadcd0', sk3: '#dcaaa4', bl: '#f4a0a8', blD: '#d05068',
      e1: '#1e2848', e2: '#4c6890', e3: '#9cb8d4',
      h1: '#0a0c18', h2: '#1c2038', h3: '#30385c', h4: '#8a9cd0',
      n1: '#141c3c', n2: '#26325e', n3: '#3c4c88',
      wb2: '#dfe2f2', wb3: '#a6aac8', k1: '#e8b848', k2: '#946420'
    },
    strand: 'h2', browCol: 'h1', browDy: 1,
    ex: {
      neutral: { lid: 0.42, mouth: 'line' },
      happy: { eye: 'closed', mouth: 'smile', blush: 1 },
      blush: { mouth: 'wavy' },
      angry: { lid: 0.2, mouth: 'pout' },
      surprised: { mouth: 'o', sweat: true },
      sad: { lid: 0.4 },
      love: { lid: 0.58 }
    },
    shine: [110, 102, 50, 54, 11, -2.8, -0.35, 4],
    back: function (r) {
      hair(r, path('M 62 96 C 54 56 80 28 110 28 C 140 28 166 56 158 96 C 162 140 168 200 172 330 L 48 330 C 52 200 58 140 62 96 Z'), { t: 2, part: P.BHAIR, f: function (u) { return u > 150 || u < 58 ? 1 : 2; } });
      ['M 58 130 Q 52 220 54 330', 'M 162 130 Q 168 220 166 330', 'M 66 140 Q 62 230 62 330', 'M 154 140 Q 158 230 158 330', 'M 52 180 Q 50 260 50 330'].forEach(function (d) { r.stroke(path(d), 1, 'h1'); });
      streaks(r, [[56, 150, 20], [64, 146, 14], [160, 150, 18], [152, 148, 12]]);
    },
    body: function (r) {
      // blouse
      r.fill(path('M 84 170 Q 60 178 44 190 Q 32 200 30 220 L 24 330 L 196 330 L 190 220 Q 188 200 176 190 Q 160 178 136 170 Z'), { r: ['wb3', 'wb2', 'w'], ol: 'ol', part: P.CLOTH2, f: cloth(2, 96, 120) });
      // high collar
      r.fill(path('M 96 146 Q 110 151 124 146 L 126 170 Q 110 176 94 170 Z'), { r: ['wb3', 'wb2', 'w'], ol: 'ol', part: P.CLOTH2, f: function (u, v) { return u > 116 ? 1 : 2; } });
      r.stroke(path('M 110 152 L 110 174'), 1, 'wb3');
      // tiny ribbon at collar
      r.fill(path('M 110 172 L 102 168 L 102 178 Z'), { c: 'n3', ol: 'ol' });
      r.fill(path('M 110 172 L 118 168 L 118 178 Z'), { c: 'n2', ol: 'ol' });
      r.fill(ell(110, 172.5, 2, 2), { c: 'n2', ol: 'ol' });
      // cardigan
      var L = path('M 92 168 Q 66 174 46 188 Q 32 198 30 220 L 24 330 L 111 330 L 111 256 Q 100 216 96 172 Z');
      r.fill(L, { r: ['n1', 'n2', 'n3'], ol: 'ol', part: P.CLOTH, f: function (u, v) { return 1 + lin(46 - (v - 190) * 0.14 - u, 0, 3) - 0.5 * lin(u, 100, 103); } });
      r.fill(mir(path('M 92 168 Q 66 174 46 188 Q 32 198 30 220 L 24 330 L 113 330 L 113 256 Q 100 216 96 172 Z')), { r: ['n1', 'n2', 'n3'], ol: 'ol', part: P.CLOTH, f: function (u, v) { return 1 - lin(u - (v - 190) * 0.14, 166, 170) * 0.5; } });
      // ribbed edges
      r.stroke(path('M 98 174 Q 101 216 109 254 L 109 330'), 1.6, 'n3', { clip: B(P.CLOTH) });
      r.stroke(mir(path('M 98 174 Q 101 216 109 254 L 109 330')), 1.6, 'n3', { clip: B(P.CLOTH) });
      [264, 292].forEach(function (y) { r.fill(ell(112, y, 2.6, 2.6), { r: ['wb3', 'wb2'], ol: 'ol', f: function (u, v) { return v < y ? 1 : 0; } }); });
      // folds
      ['M 46 220 Q 52 260 48 320', 'M 64 200 Q 72 240 74 300', 'M 84 240 Q 88 280 86 330'].forEach(function (d) { r.stroke(path(d), 1, 'n1', { clip: B(P.CLOTH) }); r.stroke(mir(path(d)), 1, 'n1', { clip: B(P.CLOTH) }); });
      // key on cord
      r.stroke(path('M 99 176 Q 103 200 110 214'), 1, 'k2');
      r.stroke(path('M 121 176 Q 117 200 110 214'), 1, 'k2');
      r.fill(ell(110, 218, 3.6, 3.6), { r: ['k2', 'k1'], ol: 'ol', f: function (u, v) { return u < 110 ? 1 : 0.4; } });
      r.dot(110, 218, 'w');
      r.fill([109, 221, 111.4, 221, 111.4, 236, 109, 236], { c: 'k1', ol: 'ol' });
      r.fill([111, 230, 114, 230, 114, 232.5, 111, 232.5], { c: 'k1', ol: 'ol' });
      r.fill([111, 234, 113.5, 234, 113.5, 236.5, 111, 236.5], { c: 'k1', ol: 'ol' });
    },
    feat: function (r) {
      // thin round silver glasses
      [90, 130].forEach(function (x) {
        var e = ell(x, 105, 13, 11.5); e.push(e[0], e[1]);
        r.stroke(e, 1, 'wb3', { part: P.ACC });
        r.stroke([x - 8, 112, x - 4, 108], 1, 'w', { clip: B(P.SKIN) });
        r.stroke([x - 5, 114, x - 2, 111], 1, 'w', { clip: B(P.SKIN) });
      });
      r.stroke(path('M 103 102 Q 110 98 117 102'), 1, 'wb3');
      r.stroke([77, 103, 66, 100], 1, 'wb3'); r.stroke([143, 103, 154, 100], 1, 'wb3');
      r.dot(82, 95, 'w'); r.dot(122, 95, 'w');
    },
    front: function (r) {
      // long front locks over shoulders
      hair(r, path('M 58 118 Q 58 160 62 196 Q 66 250 62 330 L 82 330 Q 84 250 80 196 Q 76 160 74 126 Z'), { t: 1.8 });
      hair(r, mir(path('M 58 118 Q 58 160 62 196 Q 66 250 62 330 L 82 330 Q 84 250 80 196 Q 76 160 74 126 Z')), { t: 2, f: function () { return 2; } });
      ['M 68 160 Q 72 220 72 330', 'M 152 160 Q 148 220 148 330', 'M 64 200 Q 68 260 66 330', 'M 156 200 Q 152 260 154 330'].forEach(function (d) { r.stroke(path(d), 1, 'h1', { clip: B(P.HAIR) }); });
      streaks(r, [[66, 190, 22], [74, 186, 16], [148, 190, 20], [156, 194, 14], [68, 120, 14], [152, 120, 14]]);
      // hime side locks (blunt cut at the jaw)
      var sl = path('M 61 66 L 79 68 Q 77 104 80 148 L 62 148 Q 58 104 61 66 Z');
      hair(r, sl, { t: 2 }); hair(r, mir(sl), { f: function () { return 2; } });
      hair(r, path('M 62 94 C 56 54 80 28 110 28 C 140 28 164 54 158 94 Q 110 50 62 94 Z'), {});
      // blunt bangs
      var b = 'M 66 62 Q 66 74 68 85', xs = [];
      for (var x = 68, k = 0; x <= 152; x += 6, k++) { xs.push(x); b += ' L ' + (x + 3) + ' ' + (k % 2 ? 86 : 87.5) + ' L ' + (x + 6) + ' 85'; }
      b += ' Q 154 74 154 62 Q 140 42 110 42 Q 80 42 66 62 Z';
      hair(r, path(b), {});
      xs.forEach(function (x, k) { if (k % 2 === 0 && k > 0) r.stroke(path('M ' + (110 + (x - 110) * 0.6) + ' 52 Q ' + (x - 1) + ' 70 ' + x + ' 85'), 1, 'h1', { clip: B(P.HAIR) }); });
    }
  };

  // ---------------------------------------------------------------- REIKA
  function drill(r, cx, ytop, dir) {
    // continuous tapered curl with diagonal spiral grooves
    var len = 128, pitch = 18, slope = 0.42 * dir;
    function hw(y) { var t = clamp((y - ytop) / len, 0, 1), a = clamp((y - ytop) / 20, 0, 1); return (19 - 9 * t) * (0.25 + 0.75 * Math.sqrt(1 - (1 - a) * (1 - a))); }
    function phase(u, v) { return ((v - ytop) + (u - cx) * slope) / pitch; }
    var Lp = [], Rp = [], y;
    for (y = ytop; y <= ytop + len; y += 1.5) {
      var w = hw(y);
      var pl = phase(cx - w, y), pr = phase(cx + w, y);
      var bl = 2.2 * Math.sin((pl % 1) * Math.PI), br = 2.2 * Math.sin((pr % 1) * Math.PI);
      Lp.push(cx - w - bl, y); Rp.push(cx + w + br, y);
    }
    var poly = Lp.slice();
    var tip = ytop + len;
    poly.push(cx - 4 * dir, tip + 10, cx + 7 * dir, tip + 16);
    for (var k = Rp.length - 2; k >= 0; k -= 2) poly.push(Rp[k], Rp[k + 1]);
    if (dir < 0) { // keep winding simple: polygon order does not matter for even-odd
    }
    r.fill(poly, {
      r: ['h1', 'h2', 'h3', 'h4'], ol: 'ol', soft: 0, part: P.HAIR,
      f: function (u, v) {
        var ph = phase(u, v), fr = ph - Math.floor(ph), w = hw(v), xx = (u - cx) / w * dir;
        if (v > ytop + len - 2) return 1;
        if (fr < 0.09 && ph > 0.5) return 0;
        if (fr < 0.3 && ph > 0.5) return 1 + (xx < 0.2 ? 0.5 : 0);
        if (fr > 0.45 && fr < 0.75 && xx > -0.75 && xx < -0.05) return 3;
        return xx > 0.55 ? 1.5 : 2;
      }
    });
  }
  CH.reika = {
    bg: ['#c84a6a', '#7a1a3a'],
    pal: {
      ol: '#2e1420', ol2: '#8a4a48', w: '#ffffff', ews: '#d8d0e8',
      sk1: '#fff2e6', sk2: '#fad6c0', sk3: '#dc9e90', bl: '#f49a9a', blD: '#c84860',
      e1: '#36145c', e2: '#7c44c0', e3: '#c4a0f4',
      h1: '#8a5208', h2: '#c88c18', h3: '#f2c43a', h4: '#fff2a0',
      j1: '#4a0818', j2: '#7e1430', j3: '#b0304a', j4: '#d86070', k1: '#16121c', k2: '#3a3048'
    },
    browCol: 'h1', eye: { sharp: true },
    ex: {
      neutral: { mouth: 'smile0', brow: [1, -1.5, 0] },
      happy: { mouth: 'laugh', brow: [-1, -2, 1] },
      angry: { mouth: 'teeth' },
      blush: { mouth: 'pout', look: [1.6, 1], brow: [3, -1, 0], anger: false }
    },
    shine: [110, 92, 50, 52, 7, -2.75, -0.4, 4],
    back: function (r) {
      // velvet bow loops behind the head
      var bow = path('M 108 36 C 96 26 78 4 64 8 C 54 12 56 34 64 44 C 78 48 96 42 108 40 Z');
      [bow, mir(bow)].forEach(function (b, i) {
        r.fill(b, { r: ['k1', 'k2'], ol: 'ol', part: P.ACC, f: function (u, v) { var x = i ? 220 - u : u; return (v < 20 - (x - 64) * 0.1 && v > 10) ? 1 : 0; } });
      });
      r.stroke(path('M 104 38 Q 84 28 62 24'), 1, 'ol'); r.stroke(mir(path('M 104 38 Q 84 28 62 24')), 1, 'ol'); r.stroke(path('M 104 39 Q 86 40 66 40'), 1, 'ol'); r.stroke(mir(path('M 104 39 Q 86 40 66 40')), 1, 'ol');
      
      hair(r, path('M 60 106 C 52 60 76 24 110 24 C 144 24 168 60 160 106 L 156 130 L 64 130 Z'), { t: 1.3, part: P.BHAIR });
    },
    body: function (r) {
      // black high-neck top
      r.fill(path('M 97 144 Q 110 149 123 144 L 125 172 L 95 172 Z'), { r: ['k1', 'k2'], ol: 'ol', part: P.CLOTH2, f: function (u) { return u < 104 ? 1 : 0.3; } });
      r.stroke(path('M 97 150 Q 110 155 123 150'), 1, 'k2');
      r.fill(path('M 84 170 Q 60 176 44 188 Q 32 198 30 218 L 24 330 L 196 330 L 190 218 Q 188 198 176 188 Q 160 176 136 170 Z'), { r: ['k1', 'k2'], ol: 'ol', part: P.CLOTH2, f: function (u) { return lin(-u, -100, -90) * 0.6; } });
      // jacket panels (structured shoulders)
      var L = path('M 96 170 Q 70 172 48 180 Q 32 188 30 208 L 24 330 L 112 330 L 112 262 Q 100 220 98 176 Z');
      r.fill(L, { r: ['j1', 'j2', 'j3', 'j4'], ol: 'ol', part: P.CLOTH, f: function (u, v) { return 2 + lin(46 - (v - 190) * 0.14 - u, 0, 4) - lin(u, 100, 104); } });
      r.fill(mir(path('M 96 170 Q 70 172 48 180 Q 32 188 30 208 L 24 330 L 108 330 L 108 262 Q 100 220 98 176 Z')), { r: ['j1', 'j2', 'j3', 'j4'], ol: 'ol', part: P.CLOTH, f: function (u, v) { return 2 - lin(u - (v - 190) * 0.14, 166, 170); } });
      // lapels
      var lap = path('M 97 172 L 80 178 L 84 194 L 76 200 Q 92 236 108 260 Q 100 222 98 176 Z');
      r.fill(lap, { r: ['j1', 'j2', 'j3', 'j4'], ol: 'ol', part: P.CLOTH, f: function (u) { return 2; } });
      r.fill(mir(lap), { r: ['j1', 'j2', 'j3', 'j4'], ol: 'ol', part: P.CLOTH, f: function (u) { return 1; } });
      r.stroke(path('M 81 180 L 84 193'), 1, 'j4'); r.stroke(path('M 78 201 Q 92 232 106 256'), 1, 'j4', { clip: B(P.CLOTH) });
      ['M 44 230 Q 50 270 46 320', 'M 66 214 Q 72 260 72 320'].forEach(function (d) { r.stroke(path(d), 1, 'j1', { clip: B(P.CLOTH) }); r.stroke(mir(path(d)), 1, 'j1', { clip: B(P.CLOTH) }); });
      // gold buttons
      [272, 298].forEach(function (y) {
        r.fill(ell(110, y, 3.6, 3.6), { r: ['h1', 'h3', 'h4'], ol: 'ol', f: function (u, v) { return (u < 110 && v < y) ? 2 : 1; } });
      });
      // pocket square line
    },
    mid: function (r) {
      // strands from the head into the drills (behind ears)
      hair(r, path('M 64 76 Q 50 90 44 112 L 58 114 Q 62 96 72 82 Z'), { t: 2, hard: true });
      hair(r, mir(path('M 64 76 Q 50 90 44 112 L 58 114 Q 62 96 72 82 Z')), { t: 1, hard: true });
      drill(r, 50, 104, 1); drill(r, 170, 104, -1);
    },
    front: function (r) {
      hair(r, path('M 60 96 C 54 54 78 26 110 26 C 142 26 166 54 160 96 Q 110 50 60 96 Z'), {});
      locks(r, [
        [62, 62, 80, 50, 64, 100, 3, -2],
        [140, 54, 160, 66, 158, 104, 3, 3],
        [76, 48, 100, 40, 82, 87.5, 4, 4],
        [122, 44, 148, 54, 144, 87.5, 4, 5],
        [92, 40, 116, 40, 104, 84, 4, 7],
        [106, 40, 132, 44, 124, 87, 4, 7]
      ]);
    },
    acc: function (r) {
      [[63.5, 121], [156.5, 121]].forEach(function (p) {
        r.stroke([p[0], p[1] - 2, p[0], p[1] + 1], 1, 'h3');
        r.fill(ell(p[0], p[1] + 4, 3.2, 3.2), { r: ['ews', 'w'], ol: 'ol', f: function (u, v) { return (u < p[0] && v < p[1] + 4) ? 1 : 0; } });
      });
    }
  };

  // ---------------------------------------------------------------- MIO
  CH.mio = {
    bg: ['#fff0f8', '#f4b4dc'],
    pal: {
      ol: '#3a1e3c', ol2: '#9a6070', w: '#ffffff', ews: '#d8d8ec',
      sk1: '#fff4ec', sk2: '#fbdccc', sk3: '#e2aaa0', bl: '#f8a0b0', blD: '#d8587a',
      e1: '#0e4a30', e2: '#2e9a5a', e3: '#98e49a',
      h1: '#8a5a96', h2: '#c892cc', h3: '#f0bae4', h4: '#fff0fa',
      c1: '#9a8060', c2: '#d2ba92', c3: '#f2e4c6', a1: '#5a88b8', a2: '#9cc8ec', a3: '#d4eefc', p1: '#2c2c40', p2: '#5c5c7a'
    },
    browCol: 'h1', eye: { irx: 7, iry: 9.6 },
    ex: {
      neutral: { mouth: 'smile0', brow: [-1, 1, 0], blush: 1 },
      happy: { mouth: 'open', blush: 2 },
      blush: { sweat: true },
      angry: { mouth: 'pout', eye: 'open', lid: 0.1, brow: [4, -1, -1] },
      surprised: { sweat: true }
    },
    shine: [110, 94, 50, 52, 6, -2.8, -0.35, 5],
    back: function (r) {
      // headphone band behind neck
      r.stroke(path('M 84 182 Q 90 156 110 152 Q 130 156 136 182'), 4, 'p1');
      r.stroke(path('M 85 180 Q 91 158 106 153'), 1, 'p2');
      hair(r, path('M 62 100 C 56 60 78 30 110 30 C 142 30 164 60 158 100 C 160 122 160 140 154 150 Q 146 156 138 150 L 82 150 Q 74 156 66 150 C 60 140 60 122 62 100 Z'), { t: 1.3, part: P.BHAIR });
    },
    body: function (r) {
      // knit sweater
      r.fill(path('M 90 162 Q 110 168 130 162 Q 160 168 178 184 Q 194 198 196 226 L 202 330 L 18 330 L 24 226 Q 26 198 42 184 Q 60 168 90 162 Z'), { r: ['c1', 'c2', 'c3'], ol: 'ol', part: P.CLOTH, f: cloth(2, 60, 150) });
      for (var x = 34; x <= 188; x += 6) r.stroke(path('M ' + x + ' 196 Q ' + (x + (x - 110) * 0.04) + ' 260 ' + (x + (x - 110) * 0.08) + ' 330'), 1, x > 150 ? 'c1' : 'c2', { clip: B(P.CLOTH) });
      // ribbed neckline
      r.fill(path('M 90 160 Q 110 167 130 160 L 132 168 Q 110 177 88 168 Z'), { r: ['c2', 'c3'], ol: 'ol', part: P.CLOTH, f: function (u) { return u < 120 ? 1 : 0.4; } });
      for (var k = 92; k <= 128; k += 3) r.dot(k, 168 + Math.abs(k - 110) * -0.12 + 2, 'c1');
      // apron bib and straps
      var st = path('M 82 206 L 72 170 L 78 168 L 88 206 Z');
      r.fill(st, { r: ['a1', 'a2', 'a3'], ol: 'ol', part: P.CLOTH2, f: function () { return 2; } });
      r.fill(mir(st), { r: ['a1', 'a2', 'a3'], ol: 'ol', part: P.CLOTH2, f: function () { return 1; } });
      r.fill(path('M 80 204 L 140 204 L 144 330 L 76 330 Z'), { r: ['a1', 'a2', 'a3'], ol: 'ol', part: P.CLOTH2, f: function (u, v) { return 2 - lin(u, 132, 136); } });
      r.stroke(path('M 82 209 L 138 209'), 1, 'a2', { clip: B(P.CLOTH2) });
      r.stroke(path('M 92 262 L 128 262 L 128 290 L 92 290 Z'), 1, 'a1');
      // embroidered jellyfish on pocket
      r.fill(path('M 104 274 Q 104 266 110 266 Q 116 266 116 274 Z'), { c: 'w', ol: 'a1' });
      [106, 110, 114].forEach(function (x) { r.stroke([x, 275, x - 1, 278, x, 281], 1, 'a1'); });
      ['M 44 230 Q 50 270 46 320', 'M 62 214 Q 66 260 66 320'].forEach(function (d) { r.stroke(path(d), 1, 'c1', { clip: B(P.CLOTH) }); r.stroke(mir(path(d)), 1, 'c1', { clip: B(P.CLOTH) }); });
      // headphone band rising from the cups to behind the neck
      r.stroke(path('M 80 178 Q 84 162 97.5 157'), 4.5, 'p1'); r.stroke(path('M 140 178 Q 136 162 122.5 157'), 4.5, 'p1');
      r.stroke(path('M 81 172 Q 86 162 96 158.5'), 1, 'p2');
      // headphone cups resting on collarbones
      [[84, 182, -0.6], [136, 182, 0.6]].forEach(function (c, i) {
        r.fill(ell(c[0], c[1], 12, 14, c[2]), { r: ['blD', 'bl'], ol: 'ol', part: P.ACC, f: function () { return i ? 0.3 : 0.7; } });
        r.fill(ell(c[0] + (i ? 2 : -2), c[1] + 1, 9.5, 11.5, c[2]), { r: ['p1', 'p2'], ol: 'ol', part: P.ACC, f: function (u, v) { return (u < c[0] && v < c[1]) ? 1 : 0.25; } });
        r.fill(ell(c[0] + (i ? 2 : -2), c[1] + 1, 3.5, 4, c[2]), { c: 'a2', ol: 'p1' });
        r.dot(c[0] + (i ? 0 : -4), c[1] - 6, 'w');
      });
    },
    feat: function (r) {
      [[80, 125], [84, 127], [78, 128.5], [87, 124.5], [140, 125], [136, 127], [142, 128.5], [133, 124.5]].forEach(function (p) { r.dot(p[0], p[1], 'ol2', B(P.SKIN)); });
    },
    front: function (r) {
      var side = path('M 63 70 C 55 98 55 130 63 152 C 70 160 82 158 86 150 C 78 138 75 110 78 80 Z');
      hair(r, side, { t: 2 }); hair(r, mir(side), { t: 1.6 });
      hair(r, path('M 62 94 C 56 56 80 30 110 30 C 140 30 164 56 158 94 Q 110 50 62 94 Z'), {});
      locks(r, [
        [64, 62, 86, 50, 72, 89.5, 4, -1],
        [130, 50, 154, 62, 148, 89.5, 4, 1],
        [78, 50, 102, 44, 88, 88.5, 5, 0],
        [112, 44, 136, 48, 128, 88.5, 5, 0],
        [94, 44, 120, 44, 108, 92, 5, 0]
      ]);
    },
    acc: function (r) {
      // jellyfish hair clip
      r.fill(path('M 60 66 Q 61 52 72 52 Q 83 52 84 66 Q 78 63.5 72 66 Q 66 63.5 60 66 Z'), { r: ['a1', 'a2', 'a3'], ol: 'ol', part: P.ACC, f: function (u, v) { return v < 58 ? 2 : 1.3; } });
      r.dot(66, 56, 'w'); r.dot(67, 57, 'w');
      [[64, 66], [72, 67], [80, 66]].forEach(function (p) { r.stroke([p[0], p[1], p[0] - 1, p[1] + 3, p[0] + 1, p[1] + 6, p[0], p[1] + 9], 1, 'a1'); });
    }
  };

  // ---------------------------------------------------------------- KAEDE
  CH.kaede = {
    bg: ['#d8c4f0', '#a07ad0'],
    pal: {
      ol: '#140c1c', ol2: '#7a4a50', w: '#ffffff', ews: '#d0d0e4',
      sk1: '#fff0e4', sk2: '#f6d2bc', sk3: '#d49a8c', bl: '#f09aa0', blD: '#c04860',
      e1: '#6a3c04', e2: '#d09a18', e3: '#fff07a',
      h1: '#1e1030', h2: '#3e2460', h3: '#5e3a88', h4: '#9a72cc',
      t1: '#138078', t2: '#38d0bc', l1: '#0e0e14', l2: '#262634', l3: '#46465a', l4: '#9a9ab8', or1: '#ff7a1a', or2: '#ffd040', gr: '#a08c70'
    },
    browCol: 'h1', eye: { sharp: true, irx: 6, iry: 8.4 }, noEarR: false,
    ex: {
      neutral: { lid: 0.14, mouth: 'smirk', brow: [1, -1, 0] },
      happy: { mouth: 'open' },
      blush: { mouth: 'wavy' },
      love: { mouth: 'smile' }
    },
    shine: [110, 92, 50, 52, 6, -2.75, -0.4, 4],
    back: function (r) {
      hair(r, path('M 60 100 C 50 58 78 26 112 26 C 146 26 170 58 160 100 L 168 124 L 160 122 L 170 150 L 158 142 L 164 172 L 148 154 L 146 178 L 136 156 L 84 156 L 74 178 L 72 154 L 56 172 L 62 142 L 50 150 L 60 122 L 52 124 Z'), { t: 1.3, part: P.BHAIR });
    },
    body: function (r) {
      // choker
      r.fill(path('M 98.5 152 Q 110 156 121.5 152 L 121.8 158 Q 110 162 98.2 158 Z'), { c: 'l1', ol: 'ol' });
      var ring = ell(110, 161.5, 2.4, 2.6); ring.push(ring[0], ring[1]); r.stroke(ring, 1, 'l4');
      // tank top
      r.fill(path('M 82 192 Q 110 208 138 192 L 156 330 L 64 330 Z'), { r: ['ews', 'w'], ol: 'ol', part: P.CLOTH2, f: function (u) { return u > 120 ? 0.3 : 1; } });
      r.stroke(path('M 84 176 L 86 194'), 2.6, 'w'); r.stroke(path('M 136 176 L 134 194'), 2.6, 'ews');
      [[100, 244, 4, 2.4], [96, 250, 2, 1.5], [124, 268, 3, 2], [108, 286, 2.5, 1.6]].forEach(function (g) { r.fill(ell(g[0], g[1], g[2], g[3], 0.4), { r: ['gr', 'w'], clip: B(P.CLOTH2), f: function () { return 0.35; } }); });
      // leather jacket
      var L = path('M 90 170 Q 64 172 46 182 Q 32 190 28 212 L 22 330 L 86 330 Q 88 270 86 232 Q 80 200 92 174 Z');
      r.fill(L, { r: ['l1', 'l2', 'l3'], ol: 'ol', part: P.CLOTH, f: function (u, v) { return 1 + lin(48 - (v - 190) * 0.14 - u, 0, 4); } });
      r.fill(mir(L), { r: ['l1', 'l2', 'l3'], ol: 'ol', part: P.CLOTH, f: function (u, v) { return 1 - lin(u - (v - 190) * 0.14, 168, 172); } });
      var lap = path('M 92 172 L 74 178 L 66 198 L 86 236 Q 80 200 94 176 Z');
      r.fill(lap, { r: ['l1', 'l2', 'l3'], ol: 'ol', part: P.CLOTH, f: function () { return 2; } });
      r.fill(mir(lap), { r: ['l1', 'l2', 'l3'], ol: 'ol', part: P.CLOTH, f: function () { return 1.2; } });
      // leather specular streaks
      ['M 40 196 Q 52 184 70 178', 'M 34 220 Q 36 250 32 290', 'M 72 200 Q 78 214 82 228'].forEach(function (d, i) { r.stroke(path(d), 1, i === 0 ? 'l4' : 'l3', { clip: B(P.CLOTH) }); });
      r.stroke(mir(path('M 40 196 Q 52 184 70 178')), 1, 'l3', { clip: B(P.CLOTH) });
      r.stroke(path('M 41 198 Q 52 188 66 182'), 1, 'l3', { clip: B(P.CLOTH) });
      // zipper edge
      for (var y = 236; y < 330; y += 4) r.dot(87, y, 'l4');
      // racing patch
      r.fill(rrect(154, 236, 22, 14, 0.12), { c: 'or1', ol: 'ol', part: P.ACC });
      r.fill(rrect(154, 236, 16, 3, 0.12), { c: 'or2', clip: B(P.ACC) });
      r.fill(rrect(146.5, 234, 3, 3, 0.12), { c: 'l1', clip: B(P.ACC) });
      r.fill(rrect(161.5, 238, 3, 3, 0.12), { c: 'l1', clip: B(P.ACC) });
    },
    feat: function (r) {
      r.stroke([115, 146, 117.5, 150], 1, 'bl', { clip: B(P.SKIN) });
    },
    front: function (r) {
      // left side long choppy lock covering ear
      hair(r, path('M 58 70 L 78 66 Q 74 110 82 152 L 72 142 L 68 158 L 64 140 Q 56 110 58 70 Z'), { t: 2 });
      // right side tucked behind the ear
      hair(r, path('M 144 58 L 162 66 Q 164 84 160 96 L 154 90 L 150 96 Z'), { t: 1.5 });
      hair(r, path('M 60 94 C 54 54 80 26 112 26 C 144 26 166 54 160 92 Q 110 50 60 94 Z'), {});
      locks(r, [
        [62, 58, 84, 46, 68, 104, 3, -3],
        [138, 52, 160, 62, 154, 92, 3, 4],
        [122, 44, 146, 52, 138, 88.5, 3, 3],
        [82, 44, 95, 40, 86, 90, 2, -5, { ramp: ['t1', 't1', 't2', 't2'] }],
        [108, 40, 128, 44, 118, 86, 2, -1],
        [92, 40, 114, 40, 104, 100, 3, 2]
      ]);
    },
    acc: function (r) {
      // three silver piercings on her left ear (viewer's right)
      r.fill(ell(155.5, 117.5, 1.4, 1.4), { c: 'l4', ol: 'ol' });
      var rg = ell(156, 112.5, 2, 2); rg.push(rg[0], rg[1]); r.stroke(rg, 1, 'l4');
      r.fill(ell(158.5, 100.5, 1.3, 1.3), { c: 'w', ol: 'ol' });
    }
  };

  // ---------------------------------------------------------------- MIZUHA
  CH.mizuha = {
    bg: ['#e86070', '#8a2a3a'],
    pal: {
      ol: '#2a2238', ol2: '#9a6a78', w: '#ffffff', ews: '#dcdcec',
      sk1: '#fff6f2', sk2: '#fae0d8', sk3: '#dcb0b0', bl: '#f8a8b0', blD: '#d0506a',
      e1: '#8a1c30', e2: '#d85a6a', e3: '#ffb4bc',
      h1: '#746c9c', h2: '#aea6d0', h3: '#e2e0f0', h4: '#ffffff',
      r1: '#8a0e1e', r2: '#d42838', wv1: '#6a88c0', wv2: '#a8c0e4', gd: '#e8c050', gd2: '#9a7020'
    },
    browCol: 'h1', strand: 'h1',
    ex: {
      neutral: { lid: 0.2, mouth: 'smile', brow: [-0.5, 0.5, 0] },
      happy: { mouth: 'smile', blush: 1 },
      blush: { mouth: 'smile0' },
      angry: { lid: 0.2, mouth: 'pout' },
      surprised: { sweat: false },
      sad: { tear: true }
    },
    shine: [110, 90, 52, 52, 7, -2.75, -0.4, 4],
    back: function (r) {
      hair(r, path('M 58 100 C 50 56 78 24 110 24 C 142 24 170 56 162 100 C 168 150 176 220 182 330 L 38 330 C 44 220 52 150 58 100 Z'), { t: 1.3, part: P.BHAIR });
      ['M 52 150 Q 46 230 44 330', 'M 168 150 Q 174 230 176 330', 'M 58 180 Q 54 250 54 330'].forEach(function (d) { r.stroke(path(d), 1, 'h1'); });
    },
    body: function (r) {
      // hakama
      r.fill(path('M 40 290 Q 110 282 180 290 L 186 330 L 34 330 Z'), { r: ['r1', 'r2'], ol: 'ol', part: P.CLOTH3, f: function (u) { return u > 124 ? 0 : 1; } });
      r.stroke(path('M 60 292 Q 110 286 160 292'), 2, 'w', { clip: B(P.CLOTH3) });
      // kosode with crossed collar
      r.fill(path('M 90 166 L 98 164 L 108 204 L 122 164 L 130 166 Q 158 172 176 186 Q 188 196 190 218 L 192 288 L 28 288 L 30 218 Q 32 196 44 186 Q 62 172 90 166 Z'), { r: ['h2', 'ews', 'w'], ol: 'ol', part: P.CLOTH, f: cloth(2, 70, 120) });
      r.fill(path('M 97 162 L 102 162 L 110 196 L 108 204 Z'), { c: 'r2', ol: 'ol' });
      r.fill(path('M 92 164 L 98 162 L 109 204 L 104 214 Z'), { r: ['ews', 'w'], ol: 'ol', f: function () { return 1; } });
      r.fill(path('M 124 162 L 129 164 L 104 244 L 98 238 Z'), { r: ['ews', 'w'], ol: 'ol', f: function () { return 0.5; } });
      r.stroke(path('M 121 163 L 101 230'), 1, 'r2');
      // haori with wave pattern
      var L = path('M 88 168 Q 60 174 40 188 Q 26 202 22 228 L 14 330 L 90 330 Q 86 270 88 224 Q 90 192 94 172 Z');
      r.fill(L, { r: ['h2', 'ews', 'w'], ol: 'ol', part: P.CLOTH2, f: cloth(2, 40, 82) });
      r.fill(mir(L), { r: ['h2', 'ews', 'w'], ol: 'ol', part: P.CLOTH2, f: function (u) { return 2 - lin(u, 172, 176); } });
      for (var row = 0, y = 252; y < 340; y += 7, row++) for (var x = 6 + (row % 2) * 8; x < 220; x += 16) {
        [8, 5].forEach(function (rad, j) { r.stroke(path('M ' + (x - rad) + ' ' + y + ' Q ' + (x - rad) + ' ' + (y - rad) + ' ' + x + ' ' + (y - rad) + ' Q ' + (x + rad) + ' ' + (y - rad) + ' ' + (x + rad) + ' ' + y), 1, j ? 'wv2' : 'wv1', { clip: B(P.CLOTH2) }); });
      }
      r.stroke(path('M 94 172 Q 90 192 88 224 Q 86 270 90 330'), 2, 'wv1');
      r.stroke(mir(path('M 94 172 Q 90 192 88 224 Q 86 270 90 330')), 2, 'wv1');
      ['M 44 214 Q 52 240 48 260', 'M 64 200 Q 70 226 72 250'].forEach(function (d) { r.stroke(path(d), 1, 'h2', { clip: B(P.CLOTH2) }); r.stroke(mir(path(d)), 1, 'h2', { clip: B(P.CLOTH2) }); });
      // haori cords and bell
      r.stroke(path('M 89 236 Q 100 242 110 240'), 1.8, 'r2'); r.stroke(path('M 131 236 Q 120 242 110 240'), 1.8, 'r2');
      r.fill(ell(110, 240, 3, 2.5), { c: 'r2', ol: 'ol' });
      r.stroke([110, 242, 110, 247], 1, 'r1');
      r.fill(ell(110, 250, 3.4, 3.4), { r: ['gd2', 'gd', 'w'], ol: 'ol', f: function (u, v) { return (u < 109 && v < 249) ? 2 : 1; } });
      r.stroke([108, 251, 112, 251], 1, 'gd2');
    },
    front: function (r) {
      // long sidelocks bound with red-and-white ribbon
      var sl = path('M 60 78 Q 54 130 60 180 Q 62 214 58 246 L 66 252 L 72 240 Q 78 210 76 180 Q 72 130 78 84 Z');
      hair(r, sl, { t: 2 }); hair(r, mir(sl), { t: 1.6 });
      [[66, 182], [154, 182]].forEach(function (p) {
        var tl = p[0] < 110 ? 0.06 : -0.06;
        r.fill(rrect(p[0], p[1], 15, 13, tl), { c: 'w', ol: 'ol', part: P.ACC });
        r.fill(rrect(p[0], p[1] - 3.2, 15, 3, tl), { c: 'r2', clip: B(P.ACC) });
        r.fill(rrect(p[0], p[1] + 3.2, 15, 3, tl), { c: 'r2', clip: B(P.ACC) });
        r.fill(path('M ' + (p[0] - 2) + ' ' + (p[1] + 4) + ' L ' + (p[0] - 7) + ' ' + (p[1] + 18) + ' L ' + (p[0] - 2) + ' ' + (p[1] + 16) + ' Z'), { c: 'r2', ol: 'ol' });
        r.fill(path('M ' + (p[0] + 2) + ' ' + (p[1] + 4) + ' L ' + (p[0] + 7) + ' ' + (p[1] + 19) + ' L ' + (p[0] + 2) + ' ' + (p[1] + 16) + ' Z'), { c: 'w', ol: 'ol' });
      });
      hair(r, path('M 58 96 C 52 54 80 24 110 24 C 140 24 168 54 162 96 Q 110 50 58 96 Z'), {});
      locks(r, [
        [62, 62, 86, 46, 66, 106, 3, -2],
        [134, 46, 158, 62, 154, 106, 3, 2],
        [78, 46, 104, 36, 84, 89, 4, -3],
        [116, 36, 142, 46, 136, 89, 4, 3],
        [100, 36, 112, 36, 104, 92, 3, -1],
        [106, 36, 120, 36, 114, 96, 3, 1]
      ]);
    }
  };

  // ---------------------------------------------------------------- DAIGO
  CH.daigo = {
    male: true,
    bg: ['#5ab0e0', '#2a6aa0'],
    pal: {
      ol: '#2a1810', ol2: '#8a5038', w: '#ffffff', ews: '#d8d4e0',
      sk1: '#fcd8b0', sk2: '#eab084', sk3: '#c07c58', bl: '#f08a78', blD: '#b83a38',
      e1: '#2e1a0c', e2: '#6e4420', e3: '#b08048',
      h1: '#2e1608', h2: '#5a3014', h3: '#8a5226', h4: '#c08a50',
      b1: '#8a1414', b2: '#d42c2c', s1: '#2e64a0', s2: '#5ca0d8', s3: '#a0d4f4', ot: '#f0dcb8'
    },
    browCol: 'h1', ey: 106, my: 137, ny: 123,
    ex: {
      neutral: { mouth: 'smile' },
      happy: { mouth: 'grin', blush: 0 },
      blush: { mouth: 'smile', look: [-1.2, 0.5] },
      angry: { anger: true },
      love: { heart: true }
    },
    shine: [110, 96, 44, 44, 5, -2.6, -0.55, 5],
    back: function (r) {
      var d = 'M 62 112', n = 13;
      for (var k = 0; k <= n; k++) {
        var a = Math.PI * (1.02 + k / n * 0.96), rr = k % 2 ? 44 : 62 + (k % 4 === 0 ? 4 : 0);
        d += ' L ' + (110 + Math.cos(a) * rr * 1.05) + ' ' + (84 + Math.sin(a) * rr);
      }
      d += ' L 158 112 Z';
      hair(r, path(d), { t: 2, part: P.BHAIR });
    },
    body: function (r) {
      var S = path('M 92 166 Q 66 170 42 180 Q 24 190 20 216 L 14 330 L 206 330 L 200 216 Q 196 190 178 180 Q 154 170 128 166 L 120 176 L 110 202 L 100 176 Z');
      r.fill(S, { r: ['s1', 's2', 's3'], ol: 'ol', part: P.CLOTH, f: cloth(2, 40, 160) });
      // otter print
      var rnd = PC.rng(77);
      for (var y = 192, row = 0; y < 330; y += 30, row++) for (var x = 20 + (row % 2) * 16; x < 210; x += 32) {
        var ox = x + (rnd() - 0.5) * 4, oy = y + (rnd() - 0.5) * 4, fl = row % 2 ? -1 : 1;
        // little swimming otter: body, head, tail
        r.fill(ell(ox + 3 * fl, oy + 5, 6.5, 3, 0.35 * fl), { c: 'h3', ol: 'h1', clip: B(P.CLOTH) });
        r.stroke([ox + 9 * fl, oy + 7, ox + 14 * fl, oy + 8], 1.6, 'h1', { clip: B(P.CLOTH) });
        r.fill(ell(ox - 3 * fl, oy, 4.2, 3.8), { c: 'h3', ol: 'h1', clip: B(P.CLOTH) });
        r.fill(ell(ox - 3 * fl, oy + 1.3, 2.4, 1.5), { c: 'ot', clip: B(P.CLOTH) });
        r.dot(ox - 4.5 * fl, oy - 0.8, 'h1', B(P.CLOTH)); r.dot(ox - 1.5 * fl, oy - 0.8, 'h1', B(P.CLOTH));
        r.dot(ox - 6.5 * fl, oy - 3.4, 'h3', B(P.CLOTH)); r.dot(ox + 0.5 * fl, oy - 3.4, 'h3', B(P.CLOTH));
      }
      // camp collar
      var col = path('M 92 164 L 74 170 L 82 190 L 108 204 L 100 176 Z');
      r.fill(col, { r: ['s1', 's2', 's3'], ol: 'ol', part: P.CLOTH2, f: function () { return 2; } });
      r.fill(mir(col), { r: ['s1', 's2', 's3'], ol: 'ol', part: P.CLOTH2, f: function () { return 1.2; } });
      ['M 40 214 Q 48 260 44 320', 'M 62 200 Q 70 250 70 320'].forEach(function (d) { r.stroke(path(d), 1, 's1', { clip: B(P.CLOTH) }); r.stroke(mir(path(d)), 1, 's1', { clip: B(P.CLOTH) }); });
      [230, 262, 294].forEach(function (y) { r.fill(ell(112, y, 2, 2), { c: 'w', ol: 'ol' }); });
      r.stroke(path('M 110 204 L 110 330'), 1, 's1');
    },
    front: function (r) {
      var d = 'M 64 98', n = 9;
      for (var k = 0; k <= n; k++) {
        var a = Math.PI * (1.08 + k / n * 0.84), rr = k % 2 ? 54 : 64;
        d += ' L ' + (110 + Math.cos(a) * rr * 1.08) + ' ' + (92 + Math.sin(a) * rr);
      }
      d += ' L 156 98 Q 110 62 64 98 Z';
      hair(r, path(d), {});
      for (var j = 1; j < n; j += 2) { var a2 = Math.PI * (1.08 + j / n * 0.84); r.stroke([110 + Math.cos(a2) * 54 * 1.08, 92 + Math.sin(a2) * 54, 110 + Math.cos(a2) * 38, 92 + Math.sin(a2) * 38], 1, 'h1', { clip: HAIRS }); }
      // short spikes under the bandana
      locks(r, [[80, 72, 96, 72, 86, 94, 2, 0], [98, 70, 116, 70, 106, 98, 2, 2], [118, 72, 136, 74, 130, 92, 2, -1], [62, 78, 74, 76, 62, 104, 2, -2], [146, 76, 158, 80, 160, 104, 2, 2]], { t: 1.8 });
      // bandana
      r.fill(path('M 62 72 Q 110 50 158 72 L 158 86 Q 110 64 62 86 Z'), { r: ['b1', 'b2'], ol: 'ol', part: P.ACC, f: function (u, v) { return u > 140 ? 0.4 : 1; } });
      var rnd = PC.rng(5);
      for (var k = 0; k < 9; k++) { var x = 70 + k * 10; r.dot(x, 76 - Math.sin((x - 62) / 96 * Math.PI) * 9 + (k % 2) * 3, 'w', B(P.ACC)); }
      // knot and tails on his right side
      r.fill(ell(62, 80, 5, 5), { r: ['b1', 'b2'], ol: 'ol', part: P.ACC, f: function () { return 0.6; } });
      r.fill(path('M 60 78 L 40 68 L 44 80 Z'), { r: ['b1', 'b2'], ol: 'ol', part: P.ACC, f: function () { return 1; } });
      r.fill(path('M 60 82 L 44 96 L 52 98 Z'), { r: ['b1', 'b2'], ol: 'ol', part: P.ACC, f: function () { return 0.3; } });
    }
  };

  // ------------------------------------------------------------------ palettes
  Object.keys(CH).forEach(function (id) {
    var ch = CH[id], names = Object.keys(ch.pal), cols = [[0, 0, 0]], map = {}, seen = {};
    names.forEach(function (nm) {
      var v = PC.hex(ch.pal[nm]); v = PC.snap12(v[0], v[1], v[2]);
      var key = v.join(',');
      if (seen[key] == null) { seen[key] = cols.length; cols.push(v); }
      map[nm] = seen[key];
    });
    ch.bg.forEach(function (h, i) { var v = PC.hex(h); v = PC.snap12(v[0], v[1], v[2]); map['bg' + i] = cols.length; cols.push(v); });
    ch.pi = map; ch.cols = cols;
  });

  // ------------------------------------------------------------------ render
  function exprFor(ch, e) {
    var base = EXP[e] || EXP.neutral, o = {};
    for (var k in base) o[k] = base[k];
    var ov = ch.ex && ch.ex[e]; if (ov) for (var j in ov) o[j] = ov[j];
    return o;
  }
  function render(id, expr, w, h, s, ox, oy, withBg) {
    var ch = CH[id], E = exprFor(ch, expr);
    var r = new Ras(w, h, s, ox, oy, ch.pi);
    r.strand = ch.strand;
    if (withBg) {
      var b0 = ch.pi.bg0, b1 = ch.pi.bg1;
      for (var Y = 0; Y < h; Y++) for (var X = 0; X < w; X++) {
        var t = Y / (h - 1) * 1.2 - 0.1;
        r.buf[Y * w + X] = t > (BAY[Y & 3][X & 3] + 0.5) / 16 ? b1 : b0; r.part[Y * w + X] = P.BG;
      }
    }
    var ey = ch.ey || 105, ed = ch.eyeDx || 20.5;
    if (ch.back) ch.back(r, E);
    if (!ch.male) { r.warp = bodyWarp; r.unwarp = bodyUnwarp; }
    skinBase(r, ch);
    if (ch.body) ch.body(r, E);
    r.warp = null; r.unwarp = null;
    if (ch.mid) ch.mid(r, E);
    headBase(r, ch);
    blush(r, ch, E, CX - ed, ey, -1); blush(r, ch, E, CX + ed, ey, 1);
    eye(r, ch, E, CX - ed, ey, -1); eye(r, ch, E, CX + ed, ey, 1);
    nose(r, ch); mouth(r, ch, E);
    if (ch.feat) ch.feat(r, E);
    if (ch.front) ch.front(r, E);
    strandShade(r, HAIRS);
    if (ch.shine) shine(r, ch.shine);
    castShadow(r, 4.5);
    if (ch.acc) ch.acc(r, E);
    brow(r, ch, E, CX - ed, ey, -1); brow(r, ch, E, CX + ed, ey, 1);
    marks(r, ch, E);
    // to canvas
    var cv = PC.canvas(w, h), ctx = cv.getContext('2d'), img = ctx.createImageData(w, h), d = img.data, cols = ch.cols;
    for (var i = 0, n = w * h; i < n; i++) {
      var c = r.buf[i]; if (!c) continue;
      var rgb = cols[c]; d[4 * i] = rgb[0]; d[4 * i + 1] = rgb[1]; d[4 * i + 2] = rgb[2]; d[4 * i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return cv;
  }

  var cache = new Map();
  var ids = ['nagi', 'shiori', 'reika', 'mio', 'kaede', 'mizuha', 'daigo'];
  function norm(id, expr) {
    if (!CH[id]) return null;
    return EXPRS.indexOf(expr) >= 0 ? expr : 'neutral';
  }
  window.Portraits = {
    ids: ids.slice(),
    expressions: EXPRS.slice(),
    get: function (id, expr) {
      var e = norm(id, expr); if (!e) return PC.canvas(PW, PH);
      var key = 'p|' + id + '|' + e, c = cache.get(key);
      if (!c) { c = render(id, e, PW, PH, 0.88, CX - CX * 0.88, 2, false); cache.set(key, c); }
      return c;
    },
    face: function (id, expr) {
      var e = norm(id, expr); if (!e) return PC.canvas(64, 64);
      var key = 'f|' + id + '|' + e, c = cache.get(key);
      if (!c) { var s = 0.5; c = render(id, e, 64, 64, s, 32 - CX * s, 34 - 100 * s, true); cache.set(key, c); }
      return c;
    },
    // number of colours used by a character's palette (for testing)
    paletteSize: function (id) { return CH[id] ? CH[id].cols.length - 1 - 2 : 0; },
    preload: function () { var self = this; ids.forEach(function (id) { EXPRS.forEach(function (e) { self.get(id, e); self.face(id, e); }); }); }
  };
})();
