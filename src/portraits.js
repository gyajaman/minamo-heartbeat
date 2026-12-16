// Portraits v2: PC-98 style close-up portraits (late-80s OVA look). Defines window.Portraits.
// Pipeline: shapes are rasterised (no antialiasing) into a region/label map with crisp 1px outlines;
// every surface is then shaded with smooth tone fields (light direction, distance-to-edge, cast shadows,
// rim light, folds) that are crushed into a 16-colour palette with Bayer 4x4 ordered dithering.
// Eyes, brows, mouths and marks are drawn last as exact pixels.
(function () {
  'use strict';
  var PC = window.PC98;
  var PW = 220, PH = 272, CX = 110;
  var BAY = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  var K = { NONE: 0, SKIN: 1, HAIR: 2, BHAIR: 3, CLOTH: 4, ACC: 5, EYE: 6, IRIS: 7, MOUTH: 8, FEAT: 9, BG: 10, NECK: 11 };
  function B() { var m = 0; for (var k = 0; k < arguments.length; k++) m |= 1 << arguments[k]; return m; }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function ss(x, a, b) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function hash(a, b) { var h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x632be5ab, 0xc2b2ae35); h ^= h >>> 13; h = Math.imul(h, 0x27d4eb2f); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
  var HAIRS = B(K.HAIR, K.BHAIR), SKINS = B(K.SKIN, K.NECK);

  // ------------------------------------------------------------------ geometry
  function qpts(o, x0, y0, x1, y1, x2, y2) {
    var n = Math.max(3, Math.ceil((Math.hypot(x1 - x0, y1 - y0) + Math.hypot(x2 - x1, y2 - y1)) / 2.5));
    for (var k = 1; k <= n; k++) { var t = k / n, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t; o.push(a * x0 + b * x1 + c * x2, a * y0 + b * y1 + c * y2); }
  }
  function cpts(o, x0, y0, x1, y1, x2, y2, x3, y3) {
    var n = Math.max(4, Math.ceil((Math.hypot(x1 - x0, y1 - y0) + Math.hypot(x2 - x1, y2 - y1) + Math.hypot(x3 - x2, y3 - y2)) / 2.5));
    for (var k = 1; k <= n; k++) { var t = k / n, u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; o.push(a * x0 + b * x1 + c * x2 + d * x3, a * y0 + b * y1 + c * y2 + d * y3); }
  }
  var pcache = new Map();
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
    rot = rot || 0; n = n || Math.max(14, Math.ceil((rx + ry) * 1.3));
    var o = [], cr = Math.cos(rot), sr = Math.sin(rot);
    for (var k = 0; k < n; k++) { var a = k / n * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry; o.push(cx + x * cr - y * sr, cy + x * sr + y * cr); }
    return o;
  }
  function closed(p) { return p.concat([p[0], p[1]]); }
  function rrect(cx, cy, w, h, rot) {
    var c = Math.cos(rot || 0), s = Math.sin(rot || 0), o = [];
    [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].forEach(function (q) { o.push(cx + q[0] * c - q[1] * s, cy + q[0] * s + q[1] * c); });
    return o;
  }
  function lock(x0, y0, x1, y1, tx, ty, bend, sw) {
    bend = bend == null ? 4 : bend; sw = sw || 0;
    var o = [x0, y0], dx = tx - x0, dy = ty - y0, L = Math.hypot(dx, dy) || 1;
    qpts(o, x0, y0, (x0 + tx) / 2 - dy / L * bend + sw, (y0 + ty) / 2 + dx / L * bend, tx, ty);
    dx = x1 - tx; dy = y1 - ty; L = Math.hypot(dx, dy) || 1;
    qpts(o, tx, ty, (tx + x1) / 2 - dy / L * bend + sw, (ty + y1) / 2 + dx / L * bend, x1, y1);
    return o;
  }
  function heart(cx, cy, sz) {
    var o = [];
    for (var k = 0; k < 24; k++) { var t = k / 24 * Math.PI * 2, s = Math.sin(t); o.push(cx + 16 * s * s * s * sz / 32, cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * sz / 32); }
    return o;
  }
  function bez(x0, y0, x1, y1, x2, y2, x3, y3) { var o = [x0, y0]; cpts(o, x0, y0, x1, y1, x2, y2, x3, y3); return o; }
  function qb(x0, y0, x1, y1, x2, y2) { var o = [x0, y0]; qpts(o, x0, y0, x1, y1, x2, y2); return o; }

  // ------------------------------------------------------------------ raster with region map
  function Ras(w, h, s, ox, oy, pal) {
    this.w = w; this.h = h; this.s = s; this.ox = ox; this.oy = oy; this.pal = pal;
    var n = w * h;
    this.buf = new Uint8Array(n); this.reg = new Int32Array(n); this.ex = new Uint8Array(n); this.kind = new Uint8Array(n);
    this.delta = new Float32Array(n); this.m = new Int32Array(n); this.g = 0; this.bb = [0, 0, -1, -1];
    this.info = [null];
  }
  Ras.prototype.ci = function (c) {
    if (typeof c === 'number') return c;
    var v = this.pal[c]; if (v === undefined) throw new Error('Portraits: colour ' + c); return v;
  };
  Ras.prototype.mask = function (polys) {
    if (typeof polys[0] === 'number') polys = [polys];
    var w = this.w, h = this.h, s = this.s, ox = this.ox, oy = this.oy, m = this.m, g = ++this.g;
    var X0 = w, Y0 = h, X1 = -1, Y1 = -1, inter = [];
    for (var pi = 0; pi < polys.length; pi++) {
      var p = polys[pi], n = p.length >> 1;
      var xs = new Float64Array(n), ys = new Float64Array(n), minY = 1e9, maxY = -1e9;
      for (var k = 0; k < n; k++) { xs[k] = p[2 * k] * s + ox; ys[k] = p[2 * k + 1] * s + oy; if (ys[k] < minY) minY = ys[k]; if (ys[k] > maxY) maxY = ys[k]; }
      var ya = Math.max(0, Math.floor(minY - 0.5)), yb = Math.min(h - 1, Math.ceil(maxY));
      for (var Y = ya; Y <= yb; Y++) {
        var yc = Y + 0.5; inter.length = 0;
        for (var a = 0, j = n - 1; a < n; j = a++) { var y0 = ys[j], y1 = ys[a]; if ((y0 <= yc && y1 > yc) || (y1 <= yc && y0 > yc)) inter.push(xs[j] + (yc - y0) / (y1 - y0) * (xs[a] - xs[j])); }
        if (inter.length < 2) continue;
        inter.sort(function (q, r) { return q - r; });
        for (var q = 0; q + 1 < inter.length; q += 2) {
          var xa = Math.max(0, Math.ceil(inter[q] - 0.5)), xb = Math.min(w - 1, Math.floor(inter[q + 1] - 0.5));
          if (xa > xb) continue;
          for (var X = xa; X <= xb; X++) m[Y * w + X] = g;
          if (xa < X0) X0 = xa; if (xb > X1) X1 = xb; if (Y < Y0) Y0 = Y; if (Y > Y1) Y1 = Y;
        }
      }
    }
    this.bb = [X0, Y0, X1, Y1]; return g;
  };
  Ras.prototype.edge = function (X, Y, g, dirs, soft) {
    var w = this.w, h = this.h, m = this.m, kind = this.kind, res = 0;
    for (var d = 0; d < 4; d++) {
      if (!(dirs & (1 << d))) continue;
      var nx = X + (d === 0 ? -1 : d === 1 ? 1 : 0), ny = Y + (d === 2 ? -1 : d === 3 ? 1 : 0);
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      var j = ny * w + nx;
      if (m[j] === g) continue;
      if (soft && ((1 << kind[j]) & soft)) res = 2; else return 1;
    }
    return res;
  };
  function dith(ramp, t, X, Y) {
    var n = ramp.length - 1;
    if (t <= 0) return ramp[0]; if (t >= n) return ramp[n];
    var b = t | 0; return (t - b) > (BAY[Y & 3][X & 3] + 0.5) / 16 ? ramp[b + 1] : ramp[b];
  }
  // fill a shape: o.kind, o.sh (shader) + o.r (ramp) + o.base [+ o.f custom tone fn], or o.c exact colour;
  // o.ol / o.olIn / o.soft / o.dirs: outline; o.clip: kinds; o.now: shade immediately with o.f
  Ras.prototype.fill = function (polys, o) {
    var g = this.mask(polys), bb = this.bb; if (bb[2] < 0) return 0;
    var w = this.w, s = this.s, ox = this.ox, oy = this.oy, m = this.m, self = this;
    var id = this.info.length;
    var info = { sh: o.sh || 'flat', base: o.base == null ? 1.5 : o.base, f: o.f, kind: o.kind || K.ACC, spec: o.spec, y0: o.y0, y1: o.y1 };
    info.ramp = o.r ? o.r.map(function (x) { return self.ci(x); }) : null;
    this.info.push(info);
    var c = o.c != null ? this.ci(o.c) : -1, ol = o.ol != null ? this.ci(o.ol) : -1, olIn = o.olIn != null ? this.ci(o.olIn) : ol;
    var dirs = o.dirs == null ? 15 : o.dirs, soft = o.soft || 0, clip = o.clip || 0, kd = info.kind, now = !!o.now;
    var only = null; if (o.only) { only = new Uint8Array(256); o.only.forEach(function (x) { only[self.ci(x)] = 1; }); }
    for (var Y = bb[1]; Y <= bb[3]; Y++) for (var X = bb[0]; X <= bb[2]; X++) {
      var i = Y * w + X; if (m[i] !== g) continue;
      if (clip && !((1 << this.kind[i]) & clip)) continue;
      if (only && !(this.ex[i] && only[this.buf[i]])) continue;
      var col = -1;
      if (ol >= 0) { var e = this.edge(X, Y, g, dirs, soft); if (e === 1) col = ol; else if (e === 2) col = olIn; }
      if (col >= 0 || c >= 0) { this.buf[i] = col >= 0 ? col : c; this.ex[i] = 1; }
      else if (now) {
        var t = o.f((X + 0.5 - ox) / s, (Y + 0.5 - oy) / s);
        if (t == null) continue;
        this.buf[i] = dith(info.ramp, t, X, Y); this.ex[i] = 1;
      } else { this.ex[i] = 0; this.delta[i] = 0; }
      this.reg[i] = id; if (!o.keepKind) this.kind[i] = kd;
    }
    return id;
  };
  Ras.prototype.put = function (X, Y, col, clip, kd) {
    if (X < 0 || Y < 0 || X >= this.w || Y >= this.h) return;
    var i = Y * this.w + X;
    if (clip && !((1 << this.kind[i]) & clip)) return;
    this.buf[i] = col; this.ex[i] = 1; if (kd != null) this.kind[i] = kd;
    if (!this.reg[i]) this.reg[i] = -1;
  };
  Ras.prototype.stroke = function (pts, wd, c, o) {
    o = o || {};
    var s = this.s, ox = this.ox, oy = this.oy, col = this.ci(c), w1 = o.w1 != null ? o.w1 : wd, clip = o.clip || 0, kd = o.kind;
    var n = pts.length >> 1, L = 0, k;
    for (k = 1; k < n; k++) L += Math.hypot(pts[2 * k] - pts[2 * k - 2], pts[2 * k + 1] - pts[2 * k - 1]) * s;
    var thin = Math.max(wd, w1) * s <= 1.35, acc = 0, list = [];
    for (k = 0; k < n; k++) {
      var x0 = pts[2 * k] * s + ox, y0 = pts[2 * k + 1] * s + oy;
      if (k === n - 1) { list.push([x0, y0, L ? acc / L : 0]); break; }
      var x1 = pts[2 * k + 2] * s + ox, y1 = pts[2 * k + 3] * s + oy, sl = Math.hypot(x1 - x0, y1 - y0), steps = Math.max(1, Math.ceil(sl / 0.25));
      for (var q = 0; q < steps; q++) { var t = q / steps; list.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, L ? (acc + sl * t) / L : 0]); }
      acc += sl;
    }
    if (thin) {
      var px = [];
      for (k = 0; k < list.length; k++) {
        var X = Math.floor(list[k][0]), Y = Math.floor(list[k][1]), last = px[px.length - 1];
        if (last && last[0] === X && last[1] === Y) continue;
        px.push([X, Y]);
        var len = px.length;
        if (len >= 3) { var a = px[len - 3], cp = px[len - 1]; if (Math.abs(a[0] - cp[0]) === 1 && Math.abs(a[1] - cp[1]) === 1) px.splice(len - 2, 1); }
      }
      for (k = 0; k < px.length; k++) this.put(px[k][0], px[k][1], col, clip, kd);
    } else {
      for (k = 0; k < list.length; k++) {
        var p = list[k], r = Math.max(0.5, (wd + (w1 - wd) * p[2]) * s / 2), r2 = r * r;
        for (var YY = Math.floor(p[1] - r); YY <= Math.ceil(p[1] + r); YY++)
          for (var XX = Math.floor(p[0] - r); XX <= Math.ceil(p[0] + r); XX++) {
            var ddx = XX + 0.5 - p[0], ddy = YY + 0.5 - p[1];
            if (ddx * ddx + ddy * ddy <= r2) this.put(XX, YY, col, clip, kd);
          }
        this.put(Math.floor(p[0]), Math.floor(p[1]), col, clip, kd);
      }
    }
  };
  Ras.prototype.dot = function (x, y, c, clip) { this.put(Math.floor(x * this.s + this.ox), Math.floor(y * this.s + this.oy), this.ci(c), clip); };
  // soft brush adding a tone delta (folds, extra shading) to not-yet-shaded pixels of given kinds
  Ras.prototype.brush = function (pts, rad, amt, kinds) {
    var s = this.s, R = rad * s, w = this.w, h = this.h;
    for (var k = 0; k + 1 < pts.length; k += 2) {
      var cx = pts[k] * s + this.ox, cy = pts[k + 1] * s + this.oy;
      for (var Y = Math.max(0, Math.floor(cy - R)); Y <= Math.min(h - 1, Math.ceil(cy + R)); Y++)
        for (var X = Math.max(0, Math.floor(cx - R)); X <= Math.min(w - 1, Math.ceil(cx + R)); X++) {
          var i = Y * w + X; if (this.ex[i] || this.reg[i] <= 0 || (kinds && !((1 << this.kind[i]) & kinds))) continue;
          var d = Math.hypot(X + 0.5 - cx, Y + 0.5 - cy) / R; if (d >= 1) continue;
          var v = amt * (1 - d * d);
          if (Math.abs(v) > Math.abs(this.delta[i])) this.delta[i] = v;
        }
    }
  };
  function brushD(r, d, rad, amt, kinds, both) { r.brush(path(d), rad, amt, kinds); if (both) r.brush(mir(path(d)), rad, amt, kinds); }

  // ------------------------------------------------------------------ shading pass
  var SH = {
    face: function (I, x, y, D) {
      var t = I.base + (CX - x) * 0.005;
      t -= 1.25 * (1 - ss(D.R, 2, 22)) * (0.35 + 0.65 * ss(y, 60, 110));
      if ((1 << D.up) & HAIRS) t -= 1.7 * (1 - ss(D.U, 1, 12));
      t += 0.4 * (1 - ss(Math.hypot(x - 78, y - 126), 0, 12));
      t += 0.35 * (1 - ss(Math.hypot(x - 107, y - 110), 0, 10));
      t -= 0.5 * (1 - ss(D.D, 1, 10));
      t += 0.9 * (1 - ss(D.R, 0.5, 2.5)) * ss(y, 80, 120);
      return t;
    },
    neck: function (I, x, y, D) {
      var t = I.base - 1.3 * (1 - ss(D.U, 2, 34));
      t -= 1.0 * (1 - ss(D.R, 2, 16));
      t += 0.5 * (1 - ss(D.L, 1, 8));
      return t;
    },
    ear: function (I, x, y, D) { return I.base - 0.8 * (1 - ss(Math.min(D.L, D.R), 0, 4)) - 0.6 * (1 - ss(D.U, 0, 6)); },
    hair: function (I, x, y, D) {
      var wd = D.L + D.R, u = D.L / Math.max(1, wd);
      var t = I.base + 1.1 * (0.45 - u);
      t += 0.45 * ss(Math.min(D.L, D.R), 0, 4) - 0.3;
      if ((1 << D.up) & HAIRS) t -= 0.9 * (1 - ss(D.U, 0, 8));
      t -= 0.8 * ss(y, I.y0 == null ? 120 : I.y0, I.y1 == null ? 260 : I.y1);
      t -= 0.35 * (1 - ss(D.D, 0, 6));
      var sp = I.spec;
      if (sp) {
        for (var k = 0; k < sp.length; k++) {
          var q = sp[k], dx = (x - q[0]) / q[2], dy = (y - q[1]) / q[3], rho = Math.sqrt(dx * dx + dy * dy) * q[3];
          if (rho > q[3] - q[4] && rho < q[3] && dy < 0 && u > 0.12 && u < 0.62 && wd > 3) {
            var seg = Math.floor((y + hash(D.reg, 3) * 9) / 4);
            if (hash(D.reg, seg) > 0.33) { var cen = 1 - Math.abs((rho - (q[3] - q[4] / 2)) / (q[4] / 2)); t = Math.max(t, 2.4 + 1.6 * cen); }
          }
        }
      }
      return t;
    },
    cloth: function (I, x, y, D) {
      var t = I.base;
      t += 0.8 * (1 - ss(D.L, 1, 14));
      t -= 1.2 * (1 - ss(D.R, 2, 28));
      t -= 0.7 * (1 - ss(D.U, 0, 9));
      t -= 0.4 * ss(y, 220, 280);
      return t;
    },
    flat: function (I) { return I.base; }
  };
  function shadeAll(r) {
    var w = r.w, h = r.h, n = w * h, reg = r.reg, ex = r.ex, kind = r.kind, s = r.s;
    var dL = new Uint16Array(n), dR = new Uint16Array(n), dU = new Uint16Array(n), dD = new Uint16Array(n), up = new Uint8Array(n);
    var X, Y, i;
    for (Y = 0; Y < h; Y++) {
      var row = Y * w;
      for (X = 0; X < w; X++) { i = row + X; dL[i] = (X > 0 && !ex[i] && reg[i - 1] === reg[i] && !ex[i - 1]) ? dL[i - 1] + 1 : 1; }
      for (X = w - 1; X >= 0; X--) { i = row + X; dR[i] = (X < w - 1 && !ex[i] && reg[i + 1] === reg[i] && !ex[i + 1]) ? dR[i + 1] + 1 : 1; }
    }
    for (X = 0; X < w; X++) {
      for (Y = 0; Y < h; Y++) {
        i = Y * w + X;
        if (Y > 0 && !ex[i] && reg[i - w] === reg[i] && !ex[i - w]) { dU[i] = dU[i - w] + 1; up[i] = up[i - w]; }
        else { dU[i] = 1; up[i] = Y > 0 ? kind[i - w] : 0; }
      }
      for (Y = h - 1; Y >= 0; Y--) { i = Y * w + X; dD[i] = (Y < h - 1 && !ex[i] && reg[i + w] === reg[i] && !ex[i + w]) ? dD[i + w] + 1 : 1; }
    }
    var D = { L: 0, R: 0, U: 0, D: 0, up: 0, reg: 0 }, info = r.info, inv = 1 / s;
    for (Y = 0; Y < h; Y++) for (X = 0; X < w; X++) {
      i = Y * w + X;
      var rg = reg[i]; if (rg <= 0 || ex[i]) continue;
      var I = info[rg]; if (!I.ramp) continue;
      D.L = dL[i] * inv; D.R = dR[i] * inv; D.U = dU[i] * inv; D.D = dD[i] * inv; D.up = up[i]; D.reg = rg;
      var x = (X + 0.5 - r.ox) * inv, y = (Y + 0.5 - r.oy) * inv;
      var t = I.f ? I.f(x, y, D, I) : SH[I.sh](I, x, y, D);
      t += r.delta[i];
      r.buf[i] = dith(I.ramp, t, X, Y); ex[i] = 1;
    }
  }

  // ------------------------------------------------------------------ fill helpers
  var SKR = ['s1', 's2', 's3', 's4'];
  function skin(r, polys, sh, base) { return r.fill(polys, { kind: sh === 'face' || sh === 'ear' ? K.SKIN : K.NECK, sh: sh, r: SKR, base: base == null ? 2.3 : base, ol: 'ol', olIn: 's1', soft: sh === 'face' ? B(K.SKIN) : SKINS }); }
  function hair(r, polys, o) {
    o = o || {};
    return r.fill(polys, {
      kind: o.back ? K.BHAIR : K.HAIR, sh: 'hair', r: o.ramp || r.HR, base: o.t == null ? (o.back ? 1.1 : 2.2) : o.t,
      ol: 'ol', olIn: o.olIn || 'h1', soft: o.hard ? 0 : HAIRS, dirs: o.dirs == null ? 15 : o.dirs, spec: o.spec === false ? null : (o.spec || r.SPEC), y0: o.y0, y1: o.y1, f: o.f
    });
  }
  function locks(r, list, o) {
    for (var k = 0; k < list.length; k++) {
      var a = list[k].slice(), oo = Object.assign({ dirs: 1 | 2 | 8 }, o || {}, a[8] || {});
      if (oo.crown !== false && a[1] < 70 && a[3] < 70 && a[5] > 70) {
        a[0] = 110 + (a[0] - 110) * 0.8; a[2] = 110 + (a[2] - 110) * 0.8;
        a[1] = 16 + (a[1] - 16) * 0.45; a[3] = 16 + (a[3] - 16) * 0.45;
      }
      hair(r, lock(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7]), oo);
      if (oo.strand !== false && Math.hypot(a[4] - a[0], a[5] - a[1]) > 26) {
        var mx = (a[0] + a[2]) / 2, my = (a[1] + a[3]) / 2, f = hash(k + 7, a[4] | 0) * 0.3 + 0.35;
        var sx = mx + (a[0] - a[2]) * (f - 0.5) * 0.5, tx = a[4] + (mx - a[4]) * 0.25, ty = a[5] - (a[5] - my) * 0.22;
        r.stroke(qb(sx, my + 6, (sx + tx) / 2 + a[7] * 0.6 + a[6] * 0.3, (my + ty) / 2, tx, ty), 1, 'h1', { clip: HAIRS });
      }
    }
  }
  // ring of radiating locks giving a scalloped, voluminous 80s silhouette
  // ring of drooping, curved locks giving a scalloped, voluminous 80s silhouette (drawn behind the back mass)
  function halo(r, cx, cy, rx, ry, a0, a1, n, len, o) {
    o = o || {};
    var st = (a1 - a0) / (n - 1), sw = o.sweep == null ? 1 : o.sweep;
    for (var k = 0; k < n; k++) {
      var a = a0 + st * k + (hash(k + 11, n) - 0.5) * st * 0.5, ca = Math.cos(a), sa = Math.sin(a);
      var bx = cx + ca * rx * 0.8, by = cy + sa * ry * 0.8, hw = Math.max(7, rx * st * 0.9);
      var L = len * (0.75 + 0.5 * hash(k + 3, 5));
      var dx = ca, dy = sa + (o.droop == null ? 1.1 : o.droop), dl = Math.hypot(dx, dy) || 1;
      var tx = cx + ca * rx + dx / dl * L, ty = cy + sa * ry + dy / dl * L;
      hair(r, lock(bx - sa * hw, by + ca * hw, bx + sa * hw, by - ca * hw, tx, ty, o.bend || 7, (ca < 0 ? -1 : 1) * 4 * sw), { back: true, t: o.t == null ? 1.6 : o.t, spec: false, dirs: 15 });
    }
  }
  function cloth(r, polys, ramp, base, extra) { return r.fill(polys, Object.assign({ kind: K.CLOTH, sh: 'cloth', r: ramp, base: base == null ? 1.6 : base, ol: 'ol' }, extra || {})); }
  function acc(r, polys, ramp, base, extra) { return r.fill(polys, Object.assign({ kind: K.ACC, sh: 'flat', r: ramp, base: base == null ? 1 : base, ol: 'ol' }, extra || {})); }

  // ------------------------------------------------------------------ expressions
  var EXPRS = ['neutral', 'happy', 'blush', 'sad', 'angry', 'surprised', 'love'];
  var EXP = {
    neutral: { eye: 'open', lid: 0.08, brow: [0, 0, 0], mouth: 'neutral', blush: 0 },
    happy: { eye: 'closed', brow: [-2, -1.5, 1], mouth: 'open', blush: 1 },
    blush: { eye: 'open', widen: true, lid: 0, look: [0, 1.5], brow: [-3.5, 1.5, 0], mouth: 'wavy', blush: 2, sweat: true },
    sad: { eye: 'open', lid: 0.34, look: [0, 2], brow: [-6, 3, -1], mouth: 'frown', blush: 0, tear: true, wet: true },
    angry: { eye: 'angry', lid: 0, brow: [7, -4, -2], mouth: 'teeth', blush: 0, anger: true },
    surprised: { eye: 'wide', lid: 0, brow: [-7, -6, 1.5], mouth: 'o', blush: 0 },
    love: { eye: 'open', lid: 0.5, lowUp: 2, brow: [-3, 0.5, 0], mouth: 'smile', blush: 3, heart: true }
  };

  // ------------------------------------------------------------------ features (exact pixels)
  var EYE_X = 27, EYE_Y = 102;
  function eye(r, ch, E, ex, ey, sd) {
    function T(u, v) { return [ex + sd * u * 1.12, ey + v * 1.18]; }
    var CL = B(K.SKIN, K.EYE, K.IRIS, K.FEAT);
    if (E.eye === 'closed') {
      var a = T(-13, 2), b = T(-4, -8), c = T(8, -8), d = T(16, 1);
      r.stroke(bez(a[0], a[1], b[0], b[1], c[0], c[1], d[0], d[1]), 2, 'ol', { w1: 3, clip: CL, kind: K.FEAT });
      [[11, -4, 15, -8], [15, -1, 20, -3], [16, 1, 20, 3]].forEach(function (l) { var p = T(l[0], l[1]), q = T(l[2], l[3]); r.stroke([p[0], p[1], q[0], q[1]], 1, 'ol', { clip: CL }); });
      var e1 = T(-9, 6), e2 = T(2, 9), e3 = T(10, 6); r.stroke(qb(e1[0], e1[1], e2[0], e2[1], e3[0], e3[1]), 1, 's1', { clip: B(K.SKIN) });
      return;
    }
    var L = E.lid || 0, wide = E.eye === 'wide' || E.widen;
    var ti = [-13, 2], t1 = [-10, -8], t2 = [4, -12], to = [15, -2], b1 = [12, 7], b2 = [-4, 10];
    if (ch.sharp) { t2 = [6, -12]; to = [16, -5]; b1 = [12, 5]; b2 = [-3, 9]; }
    if (wide) { t1[1] -= 2; t2[1] -= 2.5; b1[1] += 1; b2[1] += 1.5; }
    if (E.eye === 'angry') { ti[1] += 1; t1[1] += 7; t2[1] += 3.5; to[1] -= 1; }
    if (E.lowUp) { b1[1] -= E.lowUp; b2[1] -= E.lowUp; }
    t1[1] += L * 10; t2[1] += L * 14; to[1] += L * 3;
    var A = T(ti[0], ti[1]), C1 = T(t1[0], t1[1]), C2 = T(t2[0], t2[1]), O = T(to[0], to[1]), D1 = T(b1[0], b1[1]), D2 = T(b2[0], b2[1]);
    var top = bez(A[0], A[1], C1[0], C1[1], C2[0], C2[1], O[0], O[1]);
    var bot = bez(O[0], O[1], D1[0], D1[1], D2[0], D2[1], A[0], A[1]);
    r.fill(top.concat(bot), { kind: K.EYE, c: 'w', clip: B(K.SKIN) });
    var band = [], k, nT = top.length >> 1;
    for (k = 0; k < nT; k++) band.push(top[2 * k], top[2 * k + 1] - 1);
    for (k = nT - 1; k >= 0; k--) band.push(top[2 * k], top[2 * k + 1] + 4);
    var topY = function (x) { var best = 1e9, by = 0; for (var q = 0; q < nT; q++) { var dd = Math.abs(top[2 * q] - x); if (dd < best) { best = dd; by = top[2 * q + 1]; } } return by; };
    r.fill(band, { kind: K.EYE, keepKind: true, clip: B(K.EYE), r: ['ews', 'w'], now: true, f: function (x, y) { return ss(y - topY(x), 0.5, 4.2); } });
    var look = E.look || [0, 0], irx = 8.6, iry = 12.6;
    if (E.eye === 'wide') { irx *= 0.8; iry *= 0.78; }
    if (E.eye === 'angry') { irx *= 0.92; iry *= 0.9; }
    var ix = ex + sd * 0.5 + look[0], iy = ey + 0.5 + L * 5 + look[1];
    r.fill(ell(ix, iy, irx, iry), {
      kind: K.IRIS, clip: B(K.EYE), r: ['ol', 'e1', 'e2', 'e3'], ol: 'ol', now: true,
      f: function (x, y) { var n = (y - iy) / iry, hx = (x - ix) / irx; return 0.6 + 1.4 * ss(n, -0.55, 0.05) + 1.1 * ss(n, 0.25, 0.75) - 0.25 * Math.abs(hx); }
    });
    var pr = E.eye === 'wide' ? 0.45 : E.eye === 'angry' ? 0.65 : 1;
    r.fill(ell(ix, iy - 0.5, 3.4 * pr, 5.6 * pr), { kind: K.IRIS, c: 'ol', clip: B(K.IRIS) });
    var hc = B(K.IRIS, K.EYE);
    if (E.heart) {
      r.fill(heart(ix - 1.5, iy - 2.5, 9), { kind: K.FEAT, c: 'w', clip: hc });
      r.fill(heart(ix - 1.5, iy - 2.5, 4), { kind: K.FEAT, c: 'blush', clip: hc });
    } else {
      r.fill(ell(ix - 3.4, iy - 5, 3, 3.6), { kind: K.FEAT, c: 'w', clip: hc });
      r.fill(ell(ix + 3.4, iy + 3.6, 1.2, 1.2), { kind: K.FEAT, c: 'w', clip: hc });
      r.stroke([ix + 3, iy - 6.5, ix + 3, iy - 3.5], 1, 'w', { clip: hc });
    }
    if (E.wet) r.stroke(qb(ix - irx * 0.7, iy + iry * 0.45, ix, iy + iry * 0.85, ix + irx * 0.7, iy + iry * 0.45), 1, 'w', { clip: hc });
    // heavy upper lid line extending past the eye, with clustered lashes
    var up = [], lo = [];
    for (k = 0; k < nT; k++) { var t = k / (nT - 1), th = 1.6 + 2.2 * Math.pow(t, 0.8); up.push(top[2 * k], top[2 * k + 1] - th * 0.75); lo.push(top[2 * k], top[2 * k + 1] + th * 0.25); }
    var lash = up.slice(), ext = T(to[0] + 4.5, to[1] + 1.5), ext2 = T(to[0] + 1, to[1] + 2);
    lash.push(ext[0], ext[1], ext2[0], ext2[1]);
    for (k = nT - 1; k >= 0; k--) lash.push(lo[2 * k], lo[2 * k + 1]);
    r.fill(lash, { kind: K.FEAT, c: 'ol', clip: CL });
    [[0.7, 4, -4], [0.85, 4.5, -3.5], [1, 5, -1.5]].forEach(function (l) {
      var q = Math.floor((nT - 1) * l[0]), px = top[2 * q], py = top[2 * q + 1] - 2;
      r.stroke([px, py, px + sd * l[1], py + l[2]], 1.2, 'ol', { w1: 0.8, clip: CL });
    });
    var cr = []; for (k = Math.floor(nT * 0.18); k < nT - 1; k++) cr.push(top[2 * k] + sd * 0.8, top[2 * k + 1] - 5 - L * 1.5 - (wide ? 1 : 0));
    r.stroke(cr, 1, 's1', { clip: B(K.SKIN) });
    var nB = bot.length >> 1, cut = Math.floor(nB * 0.5), seg = [];
    for (k = 0; k <= cut; k++) seg.push(bot[2 * k], bot[2 * k + 1] + 0.6);
    r.stroke(seg, 1, 'ol', { clip: CL });
    seg = []; for (k = cut; k <= Math.floor(nB * 0.85); k++) seg.push(bot[2 * k], bot[2 * k + 1] + 0.6);
    r.stroke(seg, 1, 's1', { clip: CL });
    var ic = T(ti[0] - 0.5, ti[1] + 1); r.dot(ic[0], ic[1], 's1');
  }
  function brow(r, ch, E, ex, ey, sd) {
    var b = E.brow || [0, 0, 0], by = ey + (ch.browDy || 0), bi = b[0], bo = b[1], bc = b[2];
    var ax = ex + sd * -12, ay = by - 22 + bi, mx = ex + sd * 2, my = by - 27 + (bi + bo) / 2 - bc, ox = ex + sd * 20, oy = by - 22 + bo;
    if (bi > 3) { mx = (ax + ox) / 2 + sd * 2; my = Math.min(ay, oy) + Math.abs(ay - oy) * 0.35; }
    r.stroke(qb(ax, ay, mx, my, ox, oy), bi > 3 ? 2.6 : 2, ch.browCol || 'h1', { w1: 0.9, clip: B(K.SKIN, K.FEAT) });
  }
  function nose(r) {
    r.stroke([113.5, 113, 114.5, 120, 114, 125], 1, 's2', { clip: B(K.SKIN) });
    r.stroke([114.5, 121, 114, 125], 1, 's1', { clip: B(K.SKIN) });
    r.dot(110.5, 125, 's4'); r.dot(112.5, 127, 's1');
  }
  function mouth(r, ch, E) {
    var mx = CX, my = ch.my || 142, t = E.mouth, M = { clip: B(K.SKIN, K.FEAT), kind: K.FEAT }, SK = { clip: B(K.SKIN) };
    function lowerLip(w) { r.stroke([mx - w, my + 3, mx + w, my + 3], 1, 's4', SK); r.stroke([mx - w + 1, my + 5, mx + w - 1, my + 5], 1, 's2', SK); }
    if (t === 'neutral') {
      r.stroke(qb(mx - 7, my - 0.5, mx, my + 1.2, mx + 7, my - 0.5), 1, 's1', M);
      r.stroke([mx - 3, my + 0.5, mx + 3, my + 0.5], 1, 'ol', M); lowerLip(2.5);
    } else if (t === 'line') {
      r.stroke([mx - 6, my, mx + 6, my], 1, 's1', M); r.stroke([mx - 2.5, my, mx + 2.5, my], 1, 'ol', M); lowerLip(2);
    } else if (t === 'smile') {
      r.stroke(qb(mx - 8, my - 2, mx, my + 3, mx + 8, my - 2), 1, 's1', M);
      r.stroke(qb(mx - 4, my + 0.5, mx, my + 1.8, mx + 4, my + 0.5), 1, 'lip', M);
      r.stroke([mx - 2, my + 4, mx + 2, my + 4], 1, 's4', SK);
    } else if (t === 'smirk') {
      r.stroke(qb(mx - 6, my + 0.5, mx + 1, my + 1.5, mx + 8, my - 2.5), 1, 's1', M); r.stroke([mx - 2, my + 1, mx + 3, my + 0.5], 1, 'lip', M); lowerLip(2);
    } else if (t === 'open' || t === 'laugh' || t === 'fang') {
      var wd = t === 'laugh' ? 10 : 8, dp = t === 'laugh' ? 11 : 9;
      var poly = path('M ' + (mx - wd) + ' ' + (my - 2) + ' Q ' + mx + ' ' + (my - 0.5) + ' ' + (mx + wd) + ' ' + (my - 2) + ' Q ' + (mx + wd * 0.7) + ' ' + (my + dp) + ' ' + mx + ' ' + (my + dp) + ' Q ' + (mx - wd * 0.7) + ' ' + (my + dp) + ' ' + (mx - wd) + ' ' + (my - 2) + ' Z');
      r.fill(poly, { kind: K.MOUTH, c: 'lip', ol: 'ol', clip: B(K.SKIN) });
      r.fill(ell(mx + 0.5, my + dp - 2.5, wd * 0.5, 3), { kind: K.MOUTH, c: 'blush', clip: B(K.MOUTH) });
      r.fill([mx - wd, my - 4, mx + wd, my - 4, mx + wd, my + 0.6, mx - wd, my + 0.6], { kind: K.MOUTH, c: 'w', clip: B(K.MOUTH), keepKind: true, only: ['lip'] });
      if (t === 'fang') r.fill([mx + 3, my, mx + 6, my, mx + 4.5, my + 3.5], { kind: K.MOUTH, c: 'w', clip: B(K.MOUTH), keepKind: true });
      r.stroke([mx - 3, my + dp + 2.5, mx + 3, my + dp + 2.5], 1, 's4', SK);
    } else if (t === 'teeth') {
      var pt = path('M ' + (mx - 8) + ' ' + (my - 1) + ' L ' + (mx + 8) + ' ' + (my - 2.5) + ' Q ' + (mx + 6) + ' ' + (my + 6) + ' ' + mx + ' ' + (my + 6) + ' Q ' + (mx - 6) + ' ' + (my + 6) + ' ' + (mx - 8) + ' ' + (my - 1) + ' Z');
      r.fill(pt, { kind: K.MOUTH, c: 'lip', ol: 'ol', clip: B(K.SKIN) });
      r.fill([mx - 9, my - 4, mx + 9, my - 4, mx + 9, my + 1.5, mx - 9, my + 1.5], { kind: K.MOUTH, c: 'w', clip: B(K.MOUTH), keepKind: true, only: ['lip'] });
      r.fill([mx - 9, my + 3.5, mx + 9, my + 3.5, mx + 9, my + 7, mx - 9, my + 7], { kind: K.MOUTH, c: 'w', clip: B(K.MOUTH), keepKind: true, only: ['lip'] });
      r.stroke([mx - 7, my + 1.5, mx + 7, my + 1], 1, 's1', { clip: B(K.MOUTH) });
    } else if (t === 'pout') {
      r.stroke(qb(mx - 5, my + 2, mx, my - 2, mx + 5, my + 2), 1, 's1', M); r.stroke([mx - 1.5, my - 0.5, mx + 1.5, my - 0.5], 1, 'lip', M); lowerLip(1.5);
    } else if (t === 'o') {
      r.fill(ell(mx, my + 2, 3.4, 4.6), { kind: K.MOUTH, c: 'lip', ol: 'ol', clip: B(K.SKIN) });
      r.fill(ell(mx, my + 4, 2, 1.5), { kind: K.MOUTH, c: 'blush', clip: B(K.MOUTH) });
    } else if (t === 'wavy') {
      r.stroke([mx - 7, my + 1, mx - 4.5, my - 0.8, mx - 2, my + 0.8, mx + 0.5, my - 0.8, mx + 3, my + 0.8, mx + 5.5, my - 0.8, mx + 7, my + 0.5], 1, 's1', M);
      r.stroke([mx - 2, my + 4, mx + 2, my + 4], 1, 's4', SK);
    } else if (t === 'frown') {
      r.stroke([mx - 7, my + 2.5, mx - 4, my + 0.3, mx - 1, my - 0.5, mx + 2, my + 0.3, mx + 4, my - 0.2, mx + 7, my + 2.5], 1, 's1', M);
      r.stroke([mx - 2, my + 4, mx + 2, my + 4], 1, 's4', SK);
    }
  }
  function blush(r, ch, E, ex, ey, sd) {
    var lv = E.blush || 0; if (!lv) return;
    var cx = ex + sd * 3, cy = ey + 23, rx = 15, ry = 6.5, str = [0, 0.55, 0.85, 1.15][lv];
    var pk = r.ci('blush'), w = r.w, s = r.s, olc = r.ci('ol'), s1 = r.ci('s1');
    var X0 = Math.floor((cx - rx) * s + r.ox), X1 = Math.ceil((cx + rx) * s + r.ox), Y0 = Math.floor((cy - ry) * s + r.oy), Y1 = Math.ceil((cy + ry) * s + r.oy);
    for (var Y = Math.max(0, Y0); Y <= Math.min(r.h - 1, Y1); Y++) for (var X = Math.max(0, X0); X <= Math.min(w - 1, X1); X++) {
      var i = Y * w + X; if (r.kind[i] !== K.SKIN) continue;
      var c = r.buf[i]; if (c === olc || c === s1) continue;
      var u = ((X + 0.5 - r.ox) / s - cx) / rx, v = ((Y + 0.5 - r.oy) / s - cy) / ry, d = u * u + v * v;
      if (d > 1) continue;
      if (str * (1.1 - d) > (BAY[Y & 3][X & 3] + 0.5) / 16) r.buf[i] = pk;
    }
    if (lv >= 2) {
      var n = lv === 2 ? 4 : 5;
      for (var k = 0; k < n; k++) { var x = cx - (n - 1) * 2.4 + k * 4.8; r.stroke([x - 2, cy + 3.5, x + 2, cy - 3.5], 1, 'hatch', { clip: B(K.SKIN) }); }
    }
  }
  function marks(r, ch, E) {
    var ey = EYE_Y;
    if (E.tear) {
      var tx = CX + EYE_X + 15, ty = ey + 18;
      r.fill(path('M ' + tx + ' ' + (ty - 7) + ' Q ' + (tx + 5) + ' ' + (ty + 1) + ' ' + tx + ' ' + (ty + 5) + ' Q ' + (tx - 5) + ' ' + (ty + 1) + ' ' + tx + ' ' + (ty - 7) + ' Z'), { kind: K.FEAT, r: ['ews', 'w'], now: true, ol: 'ol', f: function (x) { return x < tx ? 1 : 0; } });
      r.stroke([tx - 1.5, ty - 13, tx - 1, ty - 8], 1, 'ews', { clip: B(K.SKIN) });
    }
    if (E.sweat) {
      var sx = CX + 58, sy = ey - 24;
      r.fill(path('M ' + sx + ' ' + (sy - 9) + ' Q ' + (sx + 6) + ' ' + (sy + 1) + ' ' + sx + ' ' + (sy + 5) + ' Q ' + (sx - 6) + ' ' + (sy + 1) + ' ' + sx + ' ' + (sy - 9) + ' Z'), { kind: K.FEAT, r: ['ews', 'w'], now: true, ol: 'ol', f: function (x) { return x < sx ? 1 : 0; } });
    }
    if (E.anger) {
      var ax = CX + 52, ay = ey - 58;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) { r.stroke(qb(ax + q[0] * 1.8, ay + q[1] * 7, ax + q[0] * 1.8, ay + q[1] * 1.8, ax + q[0] * 7, ay + q[1] * 1.8), 2.2, 'hatch'); });
    }
  }

  // ------------------------------------------------------------------ shared body
  var FACE = 'M 58 52 C 56 76 55 96 58 112 C 61 126 68 138 82 148 C 92 155 102 160 110 161 C 118 160 128 155 138 148 C 152 138 159 126 162 112 C 165 96 164 76 162 52 C 150 20 70 20 58 52 Z';
  var EAR = 'M 59 98 C 52 92 46 98 48 108 C 49 118 53 126 61 128 Z';
  var EAR_IN = 'M 56 102 Q 51 104 52 110 Q 53 117 57 120';
  var NECK = 'M 92 136 L 128 136 L 130 168 Q 134 182 150 188 L 70 188 Q 86 182 90 168 Z';
  var BODY = 'M 90 168 Q 88 184 68 190 Q 34 198 12 212 Q -2 222 -8 252 L -8 290 L 228 290 L 228 252 Q 222 222 208 212 Q 186 198 152 190 Q 132 184 130 168 Z';
  function bodyBase(r) {
    skin(r, [path(NECK), path(BODY)], 'neck', 2.5);
    brushD(r, 'M 96 195 Q 84 197 68 195', 3, -0.8, B(K.NECK));
    brushD(r, 'M 124 195 Q 136 197 152 195', 3, -0.8, B(K.NECK));
    brushD(r, 'M 110 202 L 110 214', 3, -0.6, B(K.NECK));
    r.stroke(path('M 96 193 Q 84 195 70 193'), 1, 's2', { clip: B(K.NECK) });
    r.stroke(path('M 124 193 Q 136 195 150 193'), 1, 's1', { clip: B(K.NECK) });
  }
  function headBase(r, ch) {
    if (!ch.noEarL) { skin(r, path(EAR), 'ear', 2.2); r.stroke(path(EAR_IN), 1, 's1'); }
    if (!ch.noEarR) { skin(r, mir(path(EAR)), 'ear', 1.6); r.stroke(mir(path(EAR_IN)), 1, 's1'); }
    skin(r, path(FACE), 'face', ch.faceBase || 2.35);
  }

  // ------------------------------------------------------------------ characters
  var CH = {};

  CH.nagi = {
    bg: ['#ffd8a8', '#ff9850'],
    pal: {
      ol: '#2a140e', w: '#ffffff', s1: '#8a4a30', s2: '#c87c50', s3: '#eaa878', s4: '#ffdcb4',
      h1: '#9a2c08', h2: '#dc5a10', h3: '#ff8c30', h4: '#ffd070', y1: '#b07a10', y2: '#f4c420',
      wd: '#1c2c3a', tl: '#20a0a0', lens: '#a8e4f4', blush: '#e85848',
      e1: 'h1', e2: 'h3', e3: 'h4', ews: 'lens', lip: 's1', hatch: 'h1'
    },
    hr: ['h1', 'h2', 'h3', 'h4'], browCol: 'h1',
    spec: [[110, 118, 74, 92, 9]],
    ex: { neutral: { mouth: 'smile' }, happy: { mouth: 'fang' } },
    back: function (r) {
      halo(r, 110, 92, 72, 70, -3.5, 0.36, 9, 26);
      hair(r, path('M 40 150 Q 28 128 32 100 C 22 50 58 8 110 8 C 162 8 198 50 188 100 Q 192 128 180 150 Q 172 136 166 154 Q 156 138 146 146 L 74 146 Q 64 138 54 154 Q 48 136 40 150 Z'), { back: true, spec: false });
    },
    body: function (r) {
      cloth(r, path('M 58 222 C 52 196 80 178 110 178 C 140 178 168 196 162 222 C 150 210 132 204 110 204 C 88 204 70 210 58 222 Z'), ['y1', 'y2', 'h4'], 0.9);
      brushD(r, 'M 70 206 Q 90 192 110 190 Q 130 192 150 206', 5, -0.7, B(K.CLOTH));
      cloth(r, path('M 60 222 L 92 202 Q 102 218 110 236 Q 118 218 128 202 L 160 222 L 166 290 L 54 290 Z'), ['wd', 'tl'], 0.2);
      var fl = path('M 86 208 L 90 184 L 99 186 Q 101 214 110 238 Q 94 228 86 208 Z');
      cloth(r, fl, ['wd', 'tl', 'lens'], 1.6); cloth(r, mir(fl), ['wd', 'tl', 'lens'], 1.2);
      r.stroke(path('M 110 238 L 110 290'), 1, 'tl');
      r.fill(rrect(110, 242, 4, 7, 0), { kind: K.ACC, c: 'lens', ol: 'ol' });
      var L = path('M 86 204 C 58 204 28 212 12 226 C 0 236 -8 256 -8 290 L 90 290 C 88 270 86 250 88 236 C 89 224 92 214 96 208 Z');
      cloth(r, L, ['y1', 'y2', 'h4'], 1.5); cloth(r, mir(L), ['y1', 'y2', 'h4'], 1.3);
      ['M 24 246 Q 42 254 54 272', 'M 52 230 Q 62 242 66 260'].forEach(function (d) { brushD(r, d, 8, -0.55, B(K.CLOTH), true); });
      r.stroke(path('M 96 206 Q 89 226 88 246 Q 87 270 90 290'), 1, 'y1');
      r.stroke(mir(path('M 96 206 Q 89 226 88 246 Q 87 270 90 290')), 1, 'y1');
      r.stroke(path('M 95 210 Q 92 240 96 268'), 2, 'w');
      r.stroke(path('M 125 210 Q 129 244 125 272'), 2, 'lens');
    },
    feat: function (r) {
      r.fill(rrect(141, 134, 15, 7, -0.35), { kind: K.ACC, c: 's4', ol: 's1' });
      r.fill(rrect(141, 134, 5, 4.5, -0.35), { kind: K.ACC, c: 's3' });
      r.dot(136, 137, 's2'); r.dot(146, 131, 's2');
    },
    front: function (r) {
      locks(r, [[34, 116, 42, 128, 20, 138, 4, 0, { dirs: 15 }], [178, 116, 186, 128, 200, 136, 4, 0, { dirs: 15 }],
        [36, 134, 46, 144, 30, 158, 4, 0, { dirs: 15 }], [174, 134, 184, 144, 192, 158, 4, 0, { dirs: 15 }]], { t: 2 });
      hair(r, path('M 50 80 C 42 40 72 10 110 10 C 148 10 178 40 170 80 Q 110 34 50 80 Z'), {});
      locks(r, [
        [40, 60, 64, 48, 42, 152, 8, -6], [156, 48, 180, 60, 180, 150, 8, 6],
        [48, 56, 82, 38, 58, 100, 9, -3], [138, 38, 172, 56, 162, 100, 9, 4],
        [66, 44, 100, 30, 76, 82, 9, -5], [120, 30, 154, 44, 144, 82, 9, 5],
        [88, 30, 128, 30, 108, 90, 10, 2],
        [74, 46, 88, 42, 86, 78, 4, -2], [132, 42, 146, 46, 134, 76, 4, 2]
      ]);
    },
    acc: function (r) {
      acc(r, path('M 30 92 C 34 50 66 26 110 26 C 154 26 186 50 190 92 L 190 102 C 182 62 152 38 110 38 C 68 38 38 62 30 102 Z'), ['wd', 'tl'], 0.3);
      [[84, 34, -0.15], [136, 34, 0.15]].forEach(function (g) {
        acc(r, ell(g[0], g[1], 21, 15, g[2]), ['wd', 'tl', 'lens'], 1.2, { f: function (x, y) { return 1 + 0.8 * (1 - ss(y - g[1], -14, 4)); } });
        acc(r, ell(g[0], g[1] + 1, 15, 10, g[2]), ['tl', 'lens', 'w'], 1, { f: function (x, y) { return 0.6 + 1.6 * ss(y, g[1] - 4, g[1] + 9) + 0.5 * (1 - ss(x - g[0], -12, -2)); } });
        r.stroke([g[0] - 9, g[1] - 1, g[0] - 3, g[1] - 7], 2, 'w');
        r.stroke([g[0] - 3, g[1] + 2, g[0] + 1, g[1] - 2], 1, 'w');
      });
      acc(r, rrect(110, 34, 12, 7, 0), ['wd', 'tl'], 0.4);
    }
  };

  CH.shiori = {
    bg: ['#8a9cd0', '#4a5a90'],
    pal: {
      ol: '#141020', w: '#ffffff', s1: '#a87080', s2: '#e0aaa4', s3: '#f8d6ca', s4: '#fff4f0',
      h1: '#181a30', h2: '#2c3458', h3: '#52648f', h4: '#aabce8', n1: '#1e2c64', n2: '#3a54a0',
      ews: '#c8cce4', key: '#e0a840', key2: '#8a5a20', blush: '#f08090',
      e1: 'n1', e2: 'n2', e3: 'h4', lip: 's1', hatch: 's1'
    },
    hr: ['ol', 'h1', 'h2', 'h3', 'h4'], browCol: 'h2', browDy: 1,
    spec: [[110, 120, 76, 96, 10]],
    ex: {
      neutral: { lid: 0.42, mouth: 'line' }, happy: { eye: 'closed', mouth: 'smile', blush: 1 },
      angry: { lid: 0.2, mouth: 'pout' }, love: { lid: 0.58 }, sad: { lid: 0.45 }
    },
    back: function (r) {
      hair(r, path('M 34 120 C 24 50 62 8 110 8 C 158 8 196 50 186 120 C 192 170 198 220 206 290 L 14 290 C 22 220 28 170 34 120 Z'), { back: true, t: 2, spec: [[110, 300, 120, 120, 8]] });
      ['M 30 150 Q 24 220 22 290', 'M 190 150 Q 196 220 198 290', 'M 40 160 Q 34 230 34 290', 'M 180 160 Q 186 230 186 290'].forEach(function (d) { r.stroke(path(d), 1, 'h1'); });
    },
    body: function (r) {
      cloth(r, path('M 78 200 Q 40 208 14 222 Q -2 232 -8 262 L -8 290 L 228 290 L 228 262 Q 222 232 206 222 Q 180 208 142 200 Z'), ['ews', 'w'], 1.2);
      cloth(r, path('M 86 172 Q 110 180 134 172 L 136 206 Q 110 214 84 206 Z'), ['ews', 'w'], 1.4);
      r.stroke(path('M 110 180 L 110 212'), 1, 'ews');
      acc(r, path('M 110 210 L 98 204 L 98 218 Z'), ['n1', 'n2'], 1); acc(r, path('M 110 210 L 122 204 L 122 218 Z'), ['n1', 'n2'], 0.5);
      acc(r, ell(110, 211, 3, 3), ['n1', 'n2'], 0.5);
      var L = path('M 84 204 Q 44 210 18 224 Q 0 234 -8 262 L -8 290 L 104 290 Q 98 250 94 206 Z');
      cloth(r, L, ['h1', 'n1', 'n2'], 1.5); cloth(r, mir(L), ['h1', 'n1', 'n2'], 1.3);
      r.stroke(path('M 95 210 Q 98 250 103 290'), 2, 'n2'); r.stroke(mir(path('M 95 210 Q 98 250 103 290')), 2, 'n1');
      ['M 40 236 Q 50 256 48 286', 'M 66 222 Q 72 250 74 290'].forEach(function (d) { brushD(r, d, 4, -0.8, B(K.CLOTH), true); });
      r.stroke(path('M 98 214 Q 102 240 110 256'), 1, 'key2'); r.stroke(path('M 122 214 Q 118 240 110 256'), 1, 'key2');
      acc(r, ell(110, 261, 4.5, 4.5), ['key2', 'key', 'w'], 1, { f: function (x, y) { return x < 109 && y < 260 ? 2 : 1; } });
      r.dot(110, 261, 'ol');
      acc(r, [108.5, 265, 111.5, 265, 111.5, 290, 108.5, 290], ['key2', 'key'], 1);
    },
    feat: function (r) {
      [CX - EYE_X, CX + EYE_X].forEach(function (x) {
        r.stroke(closed(ell(x, 103, 21, 17.5)), 1, 'ews', { kind: K.ACC });
        r.stroke(qb(x - 16, 94, x - 12, 89, x - 6, 87), 1, 'w');
        r.stroke([x - 12, 116, x - 6, 110], 1, 'w', { clip: B(K.SKIN) }); r.stroke([x - 8, 118, x - 4, 114], 1, 'w', { clip: B(K.SKIN) });
      });
      r.stroke(path('M 103 100 Q 110 95 117 100'), 1, 'ews');
      r.stroke([62, 100, 52, 98], 1, 'ews'); r.stroke([158, 100, 168, 98], 1, 'ews');
    },
    front: function (r) {
      var fl = path('M 20 150 Q 24 200 30 240 Q 34 270 30 290 L 58 290 Q 60 260 54 230 Q 48 190 46 158 Z');
      hair(r, fl, { t: 2, y0: 200, y1: 300, spec: [[40, 260, 40, 60, 8]] }); hair(r, mir(fl), { t: 1.7, y0: 200, y1: 300, spec: [[180, 260, 40, 60, 8]] });
      ['M 36 170 Q 40 230 42 290', 'M 184 170 Q 180 230 178 290'].forEach(function (d) { r.stroke(path(d), 1, 'h1', { clip: HAIRS }); });
      var sl = path('M 36 64 L 64 66 Q 60 112 62 164 L 36 164 Q 32 112 36 64 Z');
      hair(r, sl, { t: 2.1, y0: 100, y1: 180 }); hair(r, mir(sl), { t: 1.8, y0: 100, y1: 180 });
      [44, 52, 168, 176].forEach(function (x) { r.stroke([x, 80, x + (x < 110 ? 1 : -1), 162], 1, 'h1', { clip: HAIRS }); });
      hair(r, path('M 50 80 C 42 40 72 10 110 10 C 148 10 178 40 170 80 Q 110 34 50 80 Z'), {});
      var b = 'M 44 50 Q 44 66 46 80', xs = [];
      for (var x = 46, k = 0; x <= 170; x += 8, k++) { xs.push(x); b += ' L ' + (x + 4) + ' ' + (k % 2 ? 80 : 82.5) + ' L ' + (x + 8) + ' 79'; }
      b += ' Q 176 66 176 50 Q 154 22 110 22 Q 66 22 44 50 Z';
      hair(r, path(b), {});
      xs.forEach(function (x, k) { if (k > 0 && k % 2 === 0) r.stroke(path('M ' + (110 + (x - 110) * 0.55) + ' 30 Q ' + (x - 1) + ' 56 ' + x + ' 79'), 1, 'h1', { clip: HAIRS }); });
    }
  };

  function drill(r, cx, ytop, dir, len) {
    var pitch = 20, slope = 0.42 * dir;
    function hw(y) { var t = clamp((y - ytop) / len, 0, 1), a = clamp((y - ytop) / 22, 0, 1); return (22 - 9 * t) * (0.25 + 0.75 * Math.sqrt(1 - (1 - a) * (1 - a))); }
    function phase(u, v) { return ((v - ytop) + (u - cx) * slope) / pitch; }
    var Lp = [], Rp = [], y;
    for (y = ytop; y <= ytop + len; y += 1.5) {
      var w = hw(y), pl = phase(cx - w, y), pr = phase(cx + w, y);
      Lp.push(cx - w - 2.5 * Math.sin((pl % 1) * Math.PI), y); Rp.push(cx + w + 2.5 * Math.sin((pr % 1) * Math.PI), y);
    }
    var poly = Lp.slice(), tip = ytop + len;
    poly.push(cx - 4 * dir, tip + 12, cx + 8 * dir, tip + 18);
    for (var k = Rp.length - 2; k >= 0; k -= 2) poly.push(Rp[k], Rp[k + 1]);
    r.fill(poly, {
      kind: K.HAIR, r: r.HR, ol: 'ol', sh: 'hair',
      f: function (u, v) {
        var ph = phase(u, v), fr = ph - Math.floor(ph), w = hw(v), xx = (u - cx) / w * dir;
        var t = 2.2 - 0.9 * xx;
        if (ph > 0.6) t -= 1.6 * (1 - ss(fr, 0.04, 0.35));
        if (fr > 0.45 && fr < 0.8 && xx > -0.8 && xx < 0.1 && ph > 0.3) t += 1.3 * (1 - Math.abs(fr - 0.62) / 0.18);
        return t;
      }
    });
    for (var p = 1; p < 9; p++) {
      var yy = ytop + p * pitch, pts = [];
      for (var xq = -22; xq <= 22; xq += 2) { var vv = yy - xq * slope; if (vv > ytop + len) continue; if (Math.abs(xq) < hw(vv) - 1) pts.push(cx + xq, vv); }
      if (pts.length > 4) r.stroke(pts, 1, 'h1', { clip: HAIRS });
    }
  }
  CH.reika = {
    bg: ['#d85a78', '#8a1a3c'],
    pal: {
      ol: '#2a1018', w: '#ffffff', s1: '#b8707a', s2: '#e8a898', s3: '#fcd4c0', s4: '#fff2e8',
      h1: '#8a5010', h2: '#d09020', h3: '#f8cc40', h4: '#fff4b0', j1: '#4a0a1c', j2: '#8a1a38', j3: '#c8405a',
      k1: 'ol', v1: '#5020a0', v2: '#a070e8', blush: '#f08890',
      e1: 'v1', e2: 'v2', e3: 's4', ews: 's3', lip: 'j3', hatch: 'j3'
    },
    hr: ['h1', 'h2', 'h3', 'h4'], browCol: 'h1', sharp: true,
    spec: [[110, 118, 76, 96, 9]],
    ex: {
      neutral: { mouth: 'neutral', brow: [1, -2, 0] }, happy: { mouth: 'laugh', brow: [-1, -2.5, 1] },
      blush: { mouth: 'pout', look: [2.5, 1], brow: [4, -1, 0], sweat: false }
    },
    back: function (r) {
      var bow = path('M 106 22 C 92 8 64 -10 46 2 C 34 12 40 34 54 40 C 72 46 94 34 106 28 Z');
      [bow, mir(bow)].forEach(function (b, i) { acc(r, b, ['k1', 'v1'], 0, { f: function (x, y) { var xx = i ? 220 - x : x; return 1.3 * (1 - ss(Math.abs(y - (16 - (xx - 46) * 0.15)), 2, 8)) * (1 - ss(xx, 70, 100)); } }); });
      r.stroke(path('M 100 26 Q 76 18 52 14'), 1, 'ol'); r.stroke(mir(path('M 100 26 Q 76 18 52 14')), 1, 'ol');
      halo(r, 110, 86, 72, 70, -3.3, 0.16, 8, 22);
      hair(r, path('M 36 122 C 24 50 62 6 110 6 C 158 6 196 50 184 122 Q 182 134 170 132 L 50 132 Q 38 134 36 122 Z'), { back: true, spec: false });
    },
    body: function (r) {
      cloth(r, path('M 86 168 Q 110 176 134 168 L 136 206 L 84 206 Z'), ['k1', 'v1'], 0.3);
      r.stroke(path('M 87 178 Q 110 186 133 178'), 1, 'v1'); r.stroke(path('M 87 188 Q 110 196 133 188'), 1, 'v1');
      cloth(r, path('M 76 200 Q 40 208 14 222 Q -2 232 -8 262 L -8 290 L 228 290 L 228 262 Q 222 232 206 222 Q 180 208 144 200 Z'), ['k1', 'v1'], 0.2);
      cloth(r, path('M 88 202 Q 50 204 22 214 Q 0 224 -8 252 L -8 290 L 112 290 L 112 272 Q 96 240 92 206 Z'), ['j1', 'j2', 'j3'], 1.4);
      cloth(r, mir(path('M 88 202 Q 50 204 22 214 Q 0 224 -8 252 L -8 290 L 108 290 L 108 272 Q 96 240 92 206 Z')), ['j1', 'j2', 'j3'], 1.3);
      var lap = path('M 90 204 L 66 212 L 70 230 L 60 238 Q 84 262 106 280 Q 94 240 92 206 Z');
      cloth(r, lap, ['j1', 'j2', 'j3'], 2.0); cloth(r, mir(lap), ['j1', 'j2', 'j3'], 1.2);
      acc(r, ell(110, 284, 4.5, 4.5), ['h1', 'h2', 'h3', 'h4'], 2, { f: function (x, y) { return 1.5 + 1.5 * (1 - ss(Math.hypot(x - 108.5, y - 282.5), 0, 4)); } });
    },
    mid: function (r) {
      hair(r, path('M 52 86 Q 32 100 22 124 L 44 128 Q 50 106 62 94 Z'), { t: 2, hard: true, spec: false });
      hair(r, mir(path('M 52 86 Q 32 100 22 124 L 44 128 Q 50 106 62 94 Z')), { t: 1.3, hard: true, spec: false });
      drill(r, 30, 112, 1, 150); drill(r, 190, 112, -1, 150);
    },
    front: function (r) {
      hair(r, path('M 50 80 C 42 40 72 10 110 10 C 148 10 178 40 170 80 Q 110 34 50 80 Z'), {});
      locks(r, [
        [42, 64, 68, 46, 46, 116, 7, -4], [152, 46, 180, 64, 176, 116, 7, 4],
        [60, 46, 96, 28, 68, 92, 10, 6], [130, 30, 166, 52, 160, 94, 10, 7],
        [84, 28, 120, 24, 98, 82, 10, 9], [104, 24, 140, 30, 128, 88, 10, 9],
        [118, 30, 150, 40, 146, 80, 6, 6]
      ]);
    },
    acc: function (r) {
      [[52.5, 131], [167.5, 131]].forEach(function (p) {
        r.stroke([p[0], p[1] - 3, p[0], p[1] + 1], 1, 'h3');
        acc(r, ell(p[0], p[1] + 5, 4, 4), ['s3', 's4', 'w'], 1, { f: function (x, y) { return 0.8 + 1.4 * (1 - ss(Math.hypot(x - p[0] + 1.5, y - p[1] - 3.5), 0, 3.5)); } });
      });
    }
  };

  CH.mio = {
    bg: ['#fff0f8', '#f4b4dc'],
    pal: {
      ol: '#3a1a38', w: '#ffffff', s1: '#c08080', s2: '#f0b8a8', s3: '#fcdcd0', s4: '#fff6f0',
      h1: '#a0609e', h2: '#d898d0', h3: '#f8c4ea', h4: '#fff0fc', c1: '#b8a07a', c2: '#f0e0c0',
      a1: '#80b0e0', a2: '#c8e8fc', g1: '#106840', g2: '#50c070',
      e1: 'g1', e2: 'g2', e3: 'a2', ews: 'a2', lip: 's1', blush: 'h2', hatch: 's1'
    },
    hr: ['h1', 'h2', 'h3', 'h4'], browCol: 'h1',
    spec: [[110, 120, 76, 94, 8]],
    ex: {
      neutral: { mouth: 'neutral', brow: [-1.5, 1.5, 0], blush: 1 }, happy: { blush: 2 },
      angry: { mouth: 'pout', eye: 'open', lid: 0.12, brow: [5, -1, -1] }, surprised: { sweat: true }
    },
    back: function (r) {
      r.stroke(path('M 70 222 Q 76 196 90 190'), 6, 'ol'); r.stroke(mir(path('M 70 222 Q 76 196 90 190')), 6, 'ol');
      halo(r, 110, 96, 70, 70, -3.1, -0.04, 8, 14, { t: 1.8, droop: 1.6 });
      hair(r, path('M 36 116 C 26 52 62 12 110 12 C 158 12 194 52 184 116 C 188 140 188 160 180 172 Q 168 180 156 172 L 64 172 Q 52 180 40 172 C 32 160 32 140 36 116 Z'), { back: true, spec: false });
    },
    body: function (r) {
      cloth(r, path('M 82 196 Q 110 204 138 196 Q 176 202 202 220 Q 222 236 228 262 L 228 290 L -8 290 L -8 262 Q -2 236 18 220 Q 44 202 82 196 Z'), ['c1', 'c2', 's4'], 1.4);
      for (var x = 6; x <= 214; x += 6) r.stroke(path('M ' + x + ' 224 Q ' + (x + (x - 110) * 0.03) + ' 256 ' + (x + (x - 110) * 0.06) + ' 290'), 1, x > 160 ? 'c1' : 'c2', { clip: B(K.CLOTH) });
      cloth(r, path('M 82 194 Q 110 203 138 194 L 140 204 Q 110 214 80 204 Z'), ['c1', 'c2', 's4'], 1.6);
      for (var k = 84; k <= 136; k += 3) r.dot(k, 205 + Math.abs(k - 110) * -0.1, 'c1');
      var st = path('M 80 250 L 70 206 L 78 204 L 88 250 Z');
      cloth(r, st, ['a1', 'a2', 'w'], 1.5); cloth(r, mir(st), ['a1', 'a2', 'w'], 1.2);
      cloth(r, path('M 76 248 L 144 248 L 148 290 L 72 290 Z'), ['a1', 'a2', 'w'], 1.4);
      r.stroke(path('M 78 253 L 142 253'), 1, 'a1', { clip: B(K.CLOTH) });
      [[76, 222, -0.6], [144, 222, 0.6]].forEach(function (c, i) {
        acc(r, ell(c[0], c[1], 15, 17, c[2]), ['h1', 'h2', 'h3'], 1, { f: function (x, y) { return 1 + 0.8 * (1 - ss(Math.hypot(x - c[0] + 5, y - c[1] + 6), 0, 10)); } });
        acc(r, ell(c[0] + (i ? 3 : -3), c[1] + 1, 11.5, 13.5, c[2]), ['ol', 'h1', 'a1'], 0.8, { f: function (x, y) { return 0.5 + 1.2 * (1 - ss(Math.hypot(x - c[0] + 4, y - c[1] + 5), 0, 9)); } });
        acc(r, ell(c[0] + (i ? 3 : -3), c[1] + 1, 4, 4.5, c[2]), ['a1', 'a2'], 1);
      });
    },
    feat: function (r) {
      [[74, 126], [79, 129], [71, 130], [83, 125], [146, 126], [141, 129], [149, 130], [137, 125]].forEach(function (p) { r.dot(p[0], p[1], 's1', B(K.SKIN)); });
    },
    front: function (r) {
      var side = path('M 38 70 C 26 104 26 146 36 172 C 44 182 60 180 66 168 C 56 150 52 116 56 80 Z');
      hair(r, side, { t: 2.1, y0: 130, y1: 190 }); hair(r, mir(side), { t: 1.8, y0: 130, y1: 190 });
      hair(r, path('M 50 80 C 42 40 72 10 110 10 C 148 10 178 40 170 80 Q 110 34 50 80 Z'), {});
      locks(r, [
        [42, 66, 72, 48, 52, 112, 9, -2], [148, 48, 178, 66, 168, 112, 9, 2],
        [60, 50, 96, 34, 72, 88, 11, -1], [124, 34, 160, 50, 148, 88, 11, 1],
        [88, 34, 132, 34, 110, 84, 12, 0],
        [80, 40, 96, 38, 90, 76, 5, -1], [124, 38, 140, 40, 130, 76, 5, 1]
      ]);
    },
    acc: function (r) {
      acc(r, path('M 36 72 Q 38 52 54 52 Q 70 52 72 72 Q 63 68 54 72 Q 45 68 36 72 Z'), ['a1', 'a2', 'w'], 1, { f: function (x, y) { return 1 + 1.4 * (1 - ss(Math.hypot(x - 47, y - 58), 0, 9)); } });
      [[40, 72], [48, 73], [56, 73], [64, 72]].forEach(function (p) { r.stroke([p[0], p[1], p[0] - 1.5, p[1] + 4, p[0] + 1, p[1] + 8, p[0], p[1] + 12], 1, 'a1'); });
    }
  };

  CH.kaede = {
    bg: ['#d8c4f0', '#a07ad0'],
    pal: {
      ol: '#140c1a', w: '#ffffff', s1: '#a86a6a', s2: '#e0a896', s3: '#f8d0bc', s4: '#fff0e6',
      h1: '#24123a', h2: '#482870', h3: '#7448a8', h4: '#b89ae0', t1: '#20b0a0',
      l2: '#34344a', l3: '#6a6a88', or: '#ff8020', e1: 'or', e2: '#f0c040', blush: '#f08a98',
      e3: 's4', ews: 'h4', lip: 's1', hatch: 's1'
    },
    hr: ['h1', 'h2', 'h3', 'h4'], browCol: 'h1', sharp: true,
    spec: [[110, 118, 76, 94, 9]],
    ex: { neutral: { lid: 0.16, mouth: 'smirk', brow: [1, -1.5, 0] }, happy: { mouth: 'open' }, love: { mouth: 'smile' } },
    back: function (r) {
      halo(r, 110, 92, 74, 72, -3.6, 0.46, 10, 30);
      hair(r, path('M 36 116 C 22 52 62 8 112 8 C 162 8 198 52 186 116 L 196 146 L 186 142 L 198 178 L 182 166 L 190 204 L 170 180 L 168 212 L 154 182 L 66 182 L 52 212 L 50 180 L 30 204 L 38 166 L 22 178 L 34 142 L 24 146 Z'), { back: true, spec: false });
    },
    body: function (r) {
      r.fill(path('M 88 188 Q 110 194 132 188 L 132 197 Q 110 203 88 197 Z'), { kind: K.ACC, c: 'ol' });
      r.stroke(closed(ell(110, 202, 3, 3.4)), 1, 'l3');
      cloth(r, path('M 74 232 Q 110 252 146 232 L 166 290 L 54 290 Z'), ['l3', 'w', 'w'], 1.5);
      [[98, 268, 5, 3], [94, 275, 2.5, 2], [126, 280, 4, 2.5]].forEach(function (g) { r.fill(ell(g[0], g[1], g[2], g[3], 0.4), { kind: K.CLOTH, keepKind: true, r: ['s1', 'l3'], now: true, clip: B(K.CLOTH), f: function (x, y) { return (x + y) % 3 < 1 ? 1 : 0; } }); });
      var L = path('M 84 204 Q 50 206 24 216 Q 2 226 -8 252 L -8 290 L 74 290 Q 76 262 74 250 Q 70 226 88 208 Z');
      cloth(r, L, ['ol', 'l2', 'l3', 'h4'], 1.5); cloth(r, mir(L), ['ol', 'l2', 'l3', 'h4'], 1.1);
      var lap = path('M 88 206 L 62 214 L 50 240 L 74 274 Q 68 236 90 210 Z');
      cloth(r, lap, ['ol', 'l2', 'l3', 'h4'], 2); cloth(r, mir(lap), ['ol', 'l2', 'l3', 'h4'], 1.4);
      r.stroke(path('M 16 232 Q 34 218 56 212'), 1, 'h4', { clip: B(K.CLOTH) });
      r.stroke(path('M 6 260 Q 8 274 4 290'), 1, 'l3', { clip: B(K.CLOTH) });
      r.stroke(mir(path('M 16 232 Q 34 218 56 212')), 1, 'l3', { clip: B(K.CLOTH) });
      acc(r, rrect(176, 262, 28, 17, 0.12), ['or', 'w'], 0);
      r.fill(rrect(176, 262, 22, 4, 0.12), { kind: K.ACC, c: 'w', clip: B(K.ACC) });
      r.fill(rrect(166, 260, 4, 4, 0.12), { kind: K.ACC, c: 'ol', clip: B(K.ACC) });
    },
    feat: function (r) { r.stroke([116, 152, 120, 157], 1, 's4', { clip: B(K.SKIN) }); r.stroke([117, 152, 121, 157], 1, 's2', { clip: B(K.SKIN) }); },
    front: function (r) {
      hair(r, path('M 32 66 L 62 62 Q 56 116 66 164 L 52 152 L 48 176 L 40 152 Q 28 112 32 66 Z'), { t: 2.1 });
      hair(r, path('M 156 56 L 182 64 Q 186 90 180 104 L 172 98 L 166 106 Z'), { t: 1.7 });
      hair(r, path('M 50 80 C 42 40 72 10 110 10 C 148 10 178 40 170 80 Q 110 34 50 80 Z'), {});
      locks(r, [
        [38, 62, 68, 46, 44, 120, 7, -5], [148, 50, 178, 62, 174, 100, 7, 5],
        [124, 36, 158, 48, 150, 92, 7, 4], [64, 44, 94, 30, 70, 94, 7, -4],
        [104, 30, 132, 34, 122, 84, 6, -1], [84, 30, 118, 30, 104, 102, 8, 3],
        [70, 38, 86, 34, 78, 106, 4, -6, { ramp: ['h1', 't1', 't1', 'w'], t: 1.8, spec: false }]
      ]);
    },
    acc: function (r) {
      acc(r, ell(164.5, 128, 2, 2), ['l3', 'w'], 1);
      r.stroke(closed(ell(165.5, 122, 2.6, 2.6)), 1, 'l3');
      acc(r, ell(167, 106, 1.8, 1.8), ['l3', 'w'], 1);
    }
  };

  CH.mizuha = {
    bg: ['#f07080', '#a02a40'],
    pal: {
      ol: '#2a2238', w: '#ffffff', s1: '#c0909a', s2: '#ecc0c0', s3: '#fbe0dc', s4: '#fff6f4',
      h1: '#6a6494', h2: '#a49cc8', h3: '#d4d2e8', r1: '#a01828', r2: '#e03040', wv: '#6a88c8', wv2: '#a8c0e8',
      pink: '#f08890', gold: '#e0b040',
      h4: 'w', e1: 'r1', e2: 'r2', e3: 'pink', ews: 'h3', lip: 's1', blush: 'pink', hatch: 'r2'
    },
    hr: ['h1', 'h2', 'h3', 'w'], browCol: 'h1',
    spec: [[110, 118, 78, 98, 9]],
    ex: {
      neutral: { lid: 0.24, mouth: 'smile', brow: [-0.5, 0.5, 0] }, happy: { mouth: 'smile', blush: 1 },
      blush: { mouth: 'smile', sweat: false }, angry: { lid: 0.24, mouth: 'pout' }
    },
    back: function (r) {
      halo(r, 110, 88, 74, 72, -3.3, 0.16, 9, 22, { t: 2 });
      hair(r, path('M 32 120 C 22 52 62 4 110 4 C 158 4 198 52 188 120 C 196 170 204 220 212 290 L 8 290 C 16 220 24 170 32 120 Z'), { back: true, t: 1.8, spec: false });
      ['M 26 160 Q 18 220 16 290', 'M 194 160 Q 202 220 204 290', 'M 36 170 Q 30 230 30 290', 'M 184 170 Q 190 230 190 290'].forEach(function (d) { r.stroke(path(d), 1, 'h1'); });
    },
    body: function (r) {
      cloth(r, path('M 80 200 L 92 198 L 106 246 L 124 198 L 140 200 Q 180 208 206 222 Q 222 232 228 262 L 228 290 L -8 290 L -8 262 Q -2 232 14 222 Q 40 208 80 200 Z'), ['h2', 'h3', 'w'], 1.5);
      r.fill(path('M 90 194 L 97 194 L 108 236 L 105 246 Z'), { kind: K.CLOTH, c: 'r2', ol: 'ol' });
      cloth(r, path('M 84 196 L 92 194 L 106 246 L 100 258 Z'), ['h3', 'w'], 1);
      cloth(r, path('M 128 194 L 136 196 L 100 290 L 90 284 Z'), ['h2', 'h3', 'w'], 1.4);
      r.stroke(path('M 126 195 L 96 276'), 1, 'r2');
      var L = path('M 80 202 Q 44 208 18 222 Q 0 234 -8 262 L -8 290 L 84 290 Q 80 260 82 240 Q 84 216 90 204 Z');
      cloth(r, L, ['h2', 'h3', 'w'], 1.7); cloth(r, mir(L), ['h2', 'h3', 'w'], 1.4);
      for (var row = 0, y = 262; y < 300; y += 8, row++) for (var x = -6 + (row % 2) * 9; x < 230; x += 18) {
        [9, 6, 3].forEach(function (rad, j) { r.stroke(path('M ' + (x - rad) + ' ' + y + ' Q ' + (x - rad) + ' ' + (y - rad) + ' ' + x + ' ' + (y - rad) + ' Q ' + (x + rad) + ' ' + (y - rad) + ' ' + (x + rad) + ' ' + y), 1, j === 1 ? 'wv2' : 'wv', { clip: B(K.CLOTH) }); });
      }
      r.stroke(path('M 90 204 Q 82 236 84 290'), 2, 'wv'); r.stroke(mir(path('M 90 204 Q 82 236 84 290')), 2, 'wv');
    },
    front: function (r) {
      var sl = path('M 34 84 Q 26 150 34 210 Q 36 250 30 290 L 52 290 Q 56 250 54 210 Q 48 150 56 90 Z');
      hair(r, sl, { t: 2.2, y0: 160, y1: 300, spec: [[44, 250, 30, 60, 8]] }); hair(r, mir(sl), { t: 1.9, y0: 160, y1: 300, spec: [[176, 250, 30, 60, 8]] });
      [42, 178].forEach(function (x) { r.stroke([x, 100, x + (x < 110 ? -1 : 1), 290], 1, 'h1', { clip: HAIRS }); });
      [[43, 232], [177, 232]].forEach(function (p, i) {
        var tl = i ? -0.08 : 0.08;
        r.fill(rrect(p[0], p[1], 22, 16, tl), { kind: K.ACC, c: 'w', ol: 'ol' });
        r.fill(rrect(p[0], p[1] - 4, 22, 4, tl), { kind: K.ACC, c: 'r2', clip: B(K.ACC) });
        r.fill(rrect(p[0], p[1] + 4, 22, 4, tl), { kind: K.ACC, c: 'r2', clip: B(K.ACC) });
      });
      r.stroke([47, 242, 47, 250], 1, 'r1');
      acc(r, ell(47, 254, 4, 4), ['gold', 'w'], 0, { f: function (x, y) { return x < 46 && y < 253 ? 1 : 0; } });
      r.stroke([45, 255, 49, 255], 1, 'ol');
      hair(r, path('M 50 80 C 42 40 72 10 110 10 C 148 10 178 40 170 80 Q 110 34 50 80 Z'), {});
      locks(r, [
        [38, 64, 72, 42, 44, 124, 7, -3], [148, 42, 182, 64, 176, 124, 7, 3],
        [62, 44, 100, 24, 70, 104, 9, -5], [120, 24, 158, 44, 150, 104, 9, 5],
        [98, 24, 114, 24, 104, 90, 5, -1], [106, 24, 124, 24, 116, 94, 5, 1],
        [80, 34, 98, 28, 88, 86, 5, -3], [122, 28, 140, 34, 132, 86, 5, 3]
      ]);
    }
  };

  // ------------------------------------------------------------------ palettes
  Object.keys(CH).forEach(function (id) {
    var ch = CH[id], names = Object.keys(ch.pal), cols = [[0, 0, 0]], map = {};
    names.forEach(function (nm) { var v = ch.pal[nm]; if (v.charAt(0) === '#') { var c = PC.hex(v); map[nm] = cols.length; cols.push(PC.snap12(c[0], c[1], c[2])); } });
    for (var pass = 0; pass < 4; pass++) names.forEach(function (nm) { var v = ch.pal[nm]; if (v.charAt(0) !== '#' && map[v] != null) map[nm] = map[v]; });
    ch.ncol = cols.length - 1;
    ch.bg.forEach(function (h, i) { var c = PC.hex(h); map['bg' + i] = cols.length; cols.push(PC.snap12(c[0], c[1], c[2])); });
    ch.pi = map; ch.cols = cols;
  });

  // ------------------------------------------------------------------ render
  function exprFor(ch, e) {
    var base = EXP[e] || EXP.neutral, o = {}, k;
    for (k in base) o[k] = base[k];
    var ov = ch.ex && ch.ex[e]; if (ov) for (k in ov) o[k] = ov[k];
    return o;
  }
  function render(id, expr, w, h, s, ox, oy, withBg) {
    var ch = CH[id], E = exprFor(ch, expr);
    var r = new Ras(w, h, s, ox, oy, ch.pi);
    r.HR = ch.hr; r.SPEC = ch.spec;
    if (ch.back) ch.back(r, E);
    bodyBase(r);
    r.oy -= 12 * s; if (ch.body) ch.body(r, E); r.oy += 12 * s;
    if (ch.mid) ch.mid(r, E);
    headBase(r, ch);
    if (ch.front) ch.front(r, E);
    if (ch.acc) ch.acc(r, E);
    shadeAll(r);
    var lx = CX - EYE_X, rx = CX + EYE_X;
    blush(r, ch, E, lx, EYE_Y, -1); blush(r, ch, E, rx, EYE_Y, 1);
    eye(r, ch, E, lx, EYE_Y, -1); eye(r, ch, E, rx, EYE_Y, 1);
    nose(r); mouth(r, ch, E);
    if (ch.feat) ch.feat(r, E);
    brow(r, ch, E, lx, EYE_Y, -1); brow(r, ch, E, rx, EYE_Y, 1);
    marks(r, ch, E);
    var cv = PC.canvas(w, h), ctx = cv.getContext('2d'), img = ctx.createImageData(w, h), d = img.data, cols = ch.cols;
    var b0 = ch.pi.bg0, b1 = ch.pi.bg1;
    for (var i = 0, n = w * h; i < n; i++) {
      var c = r.reg[i] ? r.buf[i] : 0;
      if (!c && withBg) { var Y = (i / w) | 0, X = i % w; c = (Y / (h - 1) * 1.2 - 0.1) > (BAY[Y & 3][X & 3] + 0.5) / 16 ? b1 : b0; }
      if (!c) continue;
      var rgb = cols[c]; d[4 * i] = rgb[0]; d[4 * i + 1] = rgb[1]; d[4 * i + 2] = rgb[2]; d[4 * i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return cv;
  }

  var cache = new Map();
  var ids = ['nagi', 'shiori', 'reika', 'mio', 'kaede', 'mizuha'];
  function norm(expr) { return EXPRS.indexOf(expr) >= 0 ? expr : 'neutral'; }
  window.Portraits = {
    ids: ids.slice(),
    expressions: EXPRS.slice(),
    get: function (id, expr) {
      if (!CH[id]) return null;
      var e = norm(expr), key = 'p|' + id + '|' + e, c = cache.get(key);
      if (!c) { c = render(id, e, PW, PH, 1, 0, 0, false); cache.set(key, c); }
      return c;
    },
    face: function (id, expr) {
      if (!CH[id]) return null;
      var e = norm(expr), key = 'f|' + id + '|' + e, c = cache.get(key);
      if (!c) { var s = 0.52; c = render(id, e, 64, 64, s, 32 - CX * s, 30 - 100 * s, true); cache.set(key, c); }
      return c;
    },
    paletteSize: function (id) { return CH[id] ? CH[id].ncol : 0; },
    preload: function () { var self = this; ids.forEach(function (id) { EXPRS.forEach(function (e) { self.get(id, e); self.face(id, e); }); }); }
  };
})();
