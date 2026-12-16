// Portraits (B): PC-98 style bust portraits, fully procedural. Defines window.Portraits.
// Pipeline per character (done once, then cached):
//   1. paint every body part at 2x as a GREYSCALE "tone" image (gradients, nested lock shading, sheen strokes),
//      clipped to its own shape; each shape is a layer with a material (skin, hair, cloth...).
//   2. downscale 2x -> 1x, build a crisp 1x label map from thresholded per-layer masks.
//   3. map tone -> the layer material's colour ramp with 4x4 Bayer ordered dithering (16-colour palette).
//   4. draw crisp 1px outlines from label-map edges, then strand lines / details in pixel space.
//   5. per expression: hand-authored ASCII pixel sprites for eyes, irises, brows, mouths, blush, tears.
(function () {
  'use strict';
  var PC = window.PC98;
  var W = 220, H = 272, CX = 110;
  var BAY = PC.BAYER4;

  // ------------------------------------------------------------------ small utils
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function grey(v, a) { v = Math.round(clamp(v, 0, 1) * 255); return a == null ? 'rgb(' + v + ',' + v + ',' + v + ')' : 'rgba(' + v + ',' + v + ',' + v + ',' + a + ')'; }
  function mirX(x) { return 2 * CX - x; }
  function mirPts(pts) { return pts.map(function (p) { return [mirX(p[0]), p[1]]; }); }

  // ------------------------------------------------------------------ geometry
  function bez(p0, p1, p2, p3, t) {
    var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
    return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
  }
  function bezD(p0, p1, p2, p3, t) {
    var u = 1 - t;
    return [3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]),
      3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1])];
  }
  // A hair lock: o = {r: root, c1, c2: controls, t: tip, w: width, taper 0..1, bulge}
  function lockFrame(o, t) {
    var c1 = o.c1 || o.c || lerpP(o.r, o.t, 0.33), c2 = o.c2 || o.c || lerpP(o.r, o.t, 0.66);
    var p = bez(o.r, c1, c2, o.t, t), d = bezD(o.r, c1, c2, o.t, t), l = Math.hypot(d[0], d[1]) || 1;
    var hw = o.w / 2 * (1 - (o.taper == null ? 1 : o.taper) * Math.pow(t, o.tp || 1.5)) * (1 + (o.bulge || 0) * Math.sin(Math.PI * t));
    return { x: p[0], y: p[1], nx: -d[1] / l, ny: d[0] / l, hw: Math.max(0, hw) };
  }
  function lerpP(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; }
  function lockPoly(o, f, off) {
    f = f == null ? 1 : f; off = off || 0;
    var N = 22, L = [], R = [];
    for (var i = 0; i <= N; i++) {
      var q = lockFrame(o, i / N), s = q.hw * off;
      L.push([q.x + q.nx * (q.hw * f + s), q.y + q.ny * (q.hw * f + s)]);
      R.push([q.x - q.nx * (q.hw * f - s), q.y - q.ny * (q.hw * f - s)]);
    }
    return L.concat(R.reverse());
  }
  function poly(ctx, pts) {
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
  }
  // closed Catmull-Rom spline through points (sharp:true on a point keeps a corner)
  function smooth(ctx, pts, open) {
    var n = pts.length;
    ctx.moveTo(pts[0][0], pts[0][1]);
    var last = open ? n - 1 : n;
    for (var i = 0; i < last; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      if (open) { if (i === 0) p0 = p1; if (i + 2 >= n) p3 = p2; }
      var k1 = p1[2] ? 0 : 1 / 6, k2 = p2[2] ? 0 : 1 / 6;
      ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) * k1, p1[1] + (p2[1] - p0[1]) * k1,
        p2[0] - (p3[0] - p1[0]) * k2, p2[1] - (p3[1] - p1[1]) * k2, p2[0], p2[1]);
    }
    if (!open) ctx.closePath();
  }
  function symPts(half) { // half: left side from top-centre to bottom-centre; returns closed loop
    var r = mirPts(half.slice(1, -1)).reverse();
    return half.concat(r);
  }
  function ellipse(ctx, x, y, rx, ry, rot) { ctx.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); }

  // ------------------------------------------------------------------ layer constructors
  // Every layer: {mat, path(ctx), paint(ctx, layer, def), edge: role for outline, ...}
  function lockLayer(o, extra) {
    var L = { mat: o.mat || 'hair', lock: o, path: function (c) { poly(c, lockPoly(o)); }, paint: paintLock };
    for (var k in extra) L[k] = extra[k];
    return L;
  }
  function paintLock(ctx, L, def) {
    var o = L.lock, base = o.tone == null ? 0.62 : o.tone, ed = o.edgeTone == null ? 0.12 : o.edgeTone;
    var steps = o.steps || [[1, 0, 0], [0.82, 0.12, 0.3], [0.62, 0.2, 0.6], [0.42, 0.26, 0.85], [0.22, 0.3, 1]];
    var a = o.r, b = o.t;
    for (var i = 0; i < steps.length; i++) {
      var s = steps[i], v = lerp(ed, base, s[2]);
      var g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
      g.addColorStop(0, grey(v * (o.rootK == null ? 0.55 : o.rootK)));
      g.addColorStop(o.peak == null ? 0.3 : o.peak, grey(v));
      g.addColorStop(1, grey(v * (o.tipK == null ? 0.7 : o.tipK)));
      ctx.fillStyle = g; ctx.beginPath(); poly(ctx, lockPoly(o, s[0], s[1] * (o.lit == null ? 1 : o.lit))); ctx.fill();
    }
    sheen(ctx, o, def);
  }
  // specular streaks: short broken strokes along the lock where it crosses the character's sheen band(s)
  function sheen(ctx, o, def) {
    var bands = (def.sheen || []).concat(o.sheen || []), rnd = def.rnd;
    ctx.lineCap = 'round';
    for (var bi = 0; bi < bands.length; bi++) {
      var B = bands[bi], ts = [];
      if (B.t0 != null) { ts = [B.t0, B.t1]; } else {
        var lo = -1, hi = -1;
        for (var i = 0; i <= 40; i++) {
          var q = lockFrame(o, i / 40), dx = (q.x - B.x) / B.rx, dy = (q.y - B.y) / B.ry, r = Math.sqrt(dx * dx + dy * dy);
          if (r >= B.r0 && r <= B.r1 && q.y < B.ymax) { if (lo < 0) lo = i / 40; hi = i / 40; }
        }
        if (lo < 0) continue; ts = [lo, hi];
      }
      var nStr = o.sheenN || B.n || 3;
      for (var k = 0; k < nStr; k++) {
        var lat = (k + 0.5) / nStr * 1.5 - 0.75 + (rnd() - 0.5) * 0.25;  // -0.75..0.75 of half width
        var t = ts[0] + (rnd() * 0.08), tEnd = ts[1] + (rnd() * 0.06) - 0.03;
        var wv = (B.w || 1.1) * (1 - Math.abs(lat) * 0.5);
        while (t < tEnd) {
          var seg = (B.seg || 0.1) * (0.5 + rnd()), t2 = Math.min(tEnd, t + seg);
          var p1 = lockFrame(o, t), p2 = lockFrame(o, t2);
          ctx.strokeStyle = grey(B.tone || 1); ctx.lineWidth = wv;
          ctx.beginPath();
          ctx.moveTo(p1.x + p1.nx * p1.hw * lat, p1.y + p1.ny * p1.hw * lat);
          var pm = lockFrame(o, (t + t2) / 2);
          ctx.quadraticCurveTo(pm.x + pm.nx * pm.hw * lat, pm.y + pm.ny * pm.hw * lat, p2.x + p2.nx * p2.hw * lat, p2.y + p2.ny * p2.hw * lat);
          ctx.stroke();
          t = t2 + (B.gap || 0.05) * (0.4 + rnd());
        }
      }
    }
  }
  function shapeLayer(mat, pathFn, paintFn, extra) {
    var L = { mat: mat, path: pathFn, paint: paintFn };
    for (var k in extra) L[k] = extra[k];
    return L;
  }
  // generic shaded fill: base tone + light from upper-left + shade on the right
  function shaded(base, opt) {
    opt = opt || {};
    return function (ctx, L) {
      var bb = opt.box || [0, 0, W, H];
      var g = ctx.createLinearGradient(bb[0], bb[1], bb[0] + bb[2], bb[1] + (opt.vert || 0) * bb[3]);
      g.addColorStop(0, grey(base + (opt.lit == null ? 0.15 : opt.lit)));
      g.addColorStop(0.5, grey(base));
      g.addColorStop(1, grey(base - (opt.shade == null ? 0.25 : opt.shade)));
      ctx.fillStyle = g; ctx.fillRect(-20, -20, W + 40, H + 40);
      if (opt.extra) opt.extra(ctx, L);
    };
  }

  // ------------------------------------------------------------------ pixel buffer helpers (1x, palette indices)
  function Buf(def) { this.def = def; this.px = new Uint8Array(W * H).fill(255); this.lab = null; }
  Buf.prototype.set = function (x, y, ci) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < W && y < H) this.px[y * W + x] = ci; };
  Buf.prototype.get = function (x, y) { return (x >= 0 && y >= 0 && x < W && y < H) ? this.px[y * W + x] : 255; };
  Buf.prototype.labAt = function (x, y) { return (x >= 0 && y >= 0 && x < W && y < H) ? this.lab[y * W + x] : 0; };
  // 1px "pixel perfect" polyline through sampled points; cond(x,y) filters pixels
  function rasterPts(pts) {
    var out = [], last = null;
    for (var i = 0; i < pts.length - 1; i++) {
      var x0 = Math.round(pts[i][0]), y0 = Math.round(pts[i][1]), x1 = Math.round(pts[i + 1][0]), y1 = Math.round(pts[i + 1][1]);
      var dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, er = dx + dy;
      for (;;) {
        if (!last || last[0] !== x0 || last[1] !== y0) { last = [x0, y0]; out.push(last); }
        if (x0 === x1 && y0 === y1) break;
        var e2 = 2 * er;
        if (e2 >= dy) { er += dy; x0 += sx; }
        if (e2 <= dx) { er += dx; y0 += sy; }
      }
    }
    // remove L-corners
    var res = [];
    for (var j = 0; j < out.length; j++) {
      if (j > 0 && j < out.length - 1) {
        var a = res[res.length - 1], c = out[j + 1], b = out[j];
        if (a && Math.abs(a[0] - c[0]) === 1 && Math.abs(a[1] - c[1]) === 1 && (a[0] === b[0] || a[1] === b[1])) continue;
      }
      res.push(out[j]);
    }
    return res;
  }
  Buf.prototype.line = function (pts, ci, cond) {
    var P = rasterPts(pts);
    for (var i = 0; i < P.length; i++) { var x = P[i][0], y = P[i][1]; if (!cond || cond(x, y)) this.set(x, y, ci); }
  };
  Buf.prototype.sprite = function (rows, x0, y0, map, mirror, cond) {
    for (var y = 0; y < rows.length; y++) {
      var r = rows[y];
      for (var x = 0; x < r.length; x++) {
        var ch = r[x]; if (ch === '.' || ch === ' ') continue;
        var ci = map[ch]; if (ci == null) continue;
        var px = mirror ? x0 + (r.length - 1 - x) : x0 + x, py = y0 + y;
        if (!cond || cond(px, py, ch)) this.set(px, py, ci);
      }
    }
  };

  // ------------------------------------------------------------------ base renderer
  var big = null, small = null, maskC = null;
  function surfaces() {
    if (big) return;
    big = PC.canvas(W * 2, H * 2);
    small = document.createElement('canvas'); small.width = W; small.height = H; small.getContext('2d', { willReadFrequently: true });
    maskC = document.createElement('canvas'); maskC.width = W; maskC.height = H;
  }
  function buildPalette(def) {
    var cols = [], idx = {};
    function add(h) { h = h.toLowerCase(); if (idx[h] == null) { idx[h] = cols.length; cols.push(h); } return idx[h]; }
    var R = {};
    for (var k in def.pal) R[k] = add(def.pal[k]);
    def.ri = R;
    def.ramps = {};
    for (var m in def.mats) def.ramps[m] = def.mats[m].map(function (r) { return R[r]; });
    def.colors = cols.map(PC.hex);
  }

  function renderBase(def) {
    surfaces();
    def.rnd = PC.rng(def.seed || 7);
    buildPalette(def);
    var layers = def.layers;
    // 1) paint tones at 2x
    var g = big.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W * 2, H * 2);
    g.setTransform(2, 0, 0, 2, 0, 0);
    for (var i = 0; i < layers.length; i++) {
      var L = layers[i];
      g.save(); g.beginPath(); L.path(g); g.clip();
      L.paint(g, L, def);
      g.restore();
    }
    // 2) downscale
    var s = small.getContext('2d');
    s.setTransform(1, 0, 0, 1, 0, 0); s.clearRect(0, 0, W, H);
    s.imageSmoothingEnabled = true; s.imageSmoothingQuality = 'low';
    s.drawImage(big, 0, 0, W, H);
    var tone = s.getImageData(0, 0, W, H).data;
    // 3) label map
    var lab = new Uint8Array(W * H), m = maskC.getContext('2d', { willReadFrequently: true });
    for (i = 0; i < layers.length; i++) {
      m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, W, H);
      m.fillStyle = '#fff'; m.beginPath(); layers[i].path(m); m.fill();
      var md = m.getImageData(0, 0, W, H).data;
      for (var p = 0, q = 3; p < W * H; p++, q += 4) if (md[q] >= 128) lab[p] = i + 1;
    }
    // 4) quantise tones along each material's ramp with Bayer dither
    var buf = new Buf(def); buf.lab = lab;
    var px = buf.px, rimW = def.rim == null ? 3 : def.rim;
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      p = y * W + x; var li = lab[p]; if (!li) continue;
      var Ly = layers[li - 1], ramp = def.ramps[Ly.mat]; if (!ramp) throw new Error('no ramp ' + Ly.mat);
      var t = tone[p * 4] / 255;
      // global light: darker toward the right, rim light on the right silhouette
      t -= (x / W) * (def.sideShade == null ? 0.12 : def.sideShade);
      if (!Ly.noRim && rimW) {
        for (var k = 2; k <= rimW + 1; k++) if (x + k >= W || !lab[p + k]) { if (x + k < W) { t += 0.3; } break; }
      }
      var n = ramp.length, v = clamp(t, 0, 1) * (n - 1), i0 = Math.floor(v), f = v - i0;
      if (i0 >= n - 1) { i0 = n - 1; f = 0; }
      var lv = Ly.levels || def.levels || 3, fq;
      if (lv === 3) fq = f < 0.3 ? 0 : f < 0.7 ? 0.5 : 1;
      else fq = Math.round(f * 4) / 4;
      var th = (BAY[y & 3][x & 3] + 0.5) / 16;
      px[p] = ramp[Math.min(n - 1, i0 + (fq > th ? 1 : 0))];
    }
    // 5) outlines from the label map
    var K = def.ri.K, out = new Uint8Array(W * H);
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      p = y * W + x; li = lab[p]; if (!li) continue;
      var me = layers[li - 1], best = -1;
      for (var d = 0; d < 4; d++) {
        var xx = x + (d === 0 ? 1 : d === 1 ? -1 : 0), yy = y + (d === 2 ? 1 : d === 3 ? -1 : 0);
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        var M = lab[yy * W + xx];
        if (M === li || (M && M > li)) continue;
        var col;
        if (!M) col = me.edgeOut == null ? K : def.ri[me.edgeOut];
        else {
          var other = layers[M - 1];
          if (me.noEdge || (me.noEdgeOn && me.noEdgeOn.indexOf(other.mat) >= 0)) continue;
          if (me.group != null && me.group === other.group) col = def.ri[me.groupEdge || 'K'];
          else if (me.mat === other.mat && def.sameEdge && def.sameEdge[me.mat]) col = def.ri[def.sameEdge[me.mat]];
          else col = me.edge ? def.ri[me.edge] : K;
        }
        best = col; break;
      }
      if (best >= 0) out[p] = best + 1;
    }
    for (p = 0; p < W * H; p++) if (out[p]) px[p] = out[p] - 1;
    // 6) strand lines and per-character pixel details
    for (i = 0; i < layers.length; i++) if (layers[i].lock && layers[i].lock.strands) strands(buf, layers[i], i + 1, def);
    if (def.post) def.post(buf, def);
    return buf;
  }
  function strands(buf, L, li, def) {
    var o = L.lock, n = o.strands, rnd = def.rnd, ci = def.ri[o.strandCol || def.strandCol || 'h1'];
    for (var k = 0; k < n; k++) {
      var lat = ((k + 0.5) / n * 2 - 1) * 0.6 + (rnd() - 0.5) * 0.2, t0 = o.strandFrom == null ? 0.45 + rnd() * 0.3 : o.strandFrom + rnd() * 0.15, pts = [];
      for (var t = t0; t <= 0.97; t += 0.04) { var q = lockFrame(o, t); pts.push([q.x + q.nx * q.hw * lat, q.y + q.ny * q.hw * lat]); }
      if (pts.length > 1) buf.line(pts, ci, function (x, y) { return buf.lab[y * W + x] === li; });
    }
  }

  // ------------------------------------------------------------------ sprites (hand-pixelled, 1x)
  // Eye shapes: viewer's LEFT eye (outer corner on the left); mirrored for the other eye.
  // K lid/lash line  W sclera opening  k double-eyelid crease  s lid shadow (skin shade)
  var EYES = {
    open: [
      '..............................',
      '..............kkkkkk..........',
      '..........kkkk......k.........',
      '.........k....KKKKKK.kk.......',
      '........kKKKKKKKKKKKK.........',
      '.......KKKKKKKKKKKKKKKK.......',
      '......KKKKKKKKWWWWWWKKKKK.....',
      '.....KKKKWWWWWWWWWWWWWWKK.....',
      '...KKKKWWWWWWWWWWWWWWWWWWK....',
      '..KKKKWWWWWWWWWWWWWWWWWWWWK...',
      '..KKKWWWWWWWWWWWWWWWWWWWWWWK..',
      '.KKKWWWWWWWWWWWWWWWWWWWWWWWWK.',
      'KK.WWWWWWWWWWWWWWWWWWWWWWWWW..',
      '..KWWWWWWWWWWWWWWWWWWWWWWWW...',
      'KK.KWWWWWWWWWWWWWWWWWWWWWW....',
      '....KWWWWWWWWWWWWWWWWWWWWs....',
      '.....KWWWWWWWWWWWWWWWWWWs.....',
      '......KWWWWWWWWWWWWWWWWs......',
      '.......KKWWWWWWWWWWWWss.......',
      '.........KKWWWWWWWsss.........',
      '...........KKKKsss............',
      '..............................',
      '..............................',
      '..............................',
    ],
    wide: [
      '..............kkkkkk..........',
      '..........kkkk......k.........',
      '.........k....KKKKKK.kk.......',
      '........kKKKKKKKKKKKK.........',
      '.......KKKKKKKKKKKKKKKK.......',
      '......KKKKKKKKWWWWWWKKKKK.....',
      '......KKKWWWWWWWWWWWWWWKK.....',
      '.....KKWWWWWWWWWWWWWWWWWWK....',
      '...KKKWWWWWWWWWWWWWWWWWWWW....',
      '..KKKKWWWWWWWWWWWWWWWWWWWWK...',
      '..KKKWWWWWWWWWWWWWWWWWWWWWWK..',
      '.KKKWWWWWWWWWWWWWWWWWWWWWWWWK.',
      'KK.WWWWWWWWWWWWWWWWWWWWWWWWW..',
      '..KWWWWWWWWWWWWWWWWWWWWWWWW...',
      'KK.KWWWWWWWWWWWWWWWWWWWWWW....',
      '....KWWWWWWWWWWWWWWWWWWWWs....',
      '.....KWWWWWWWWWWWWWWWWWWW.....',
      '......WWWWWWWWWWWWWWWWWWs.....',
      '......KWWWWWWWWWWWWWWWWs......',
      '.......KKWWWWWWWWWWWWss.......',
      '.........KKWWWWWWWsss.........',
      '...........KKKKsss............',
      '..............................',
      '..............................',
    ],
    half: [
      '..............................',
      '..............................',
      '..............................',
      '..............................',
      '..............................',
      '..............................',
      '..........kkkkkkkkkkk.........',
      '........kk...........kk.......',
      '...KKKKKKKKKKKKKKKKKK.........',
      '..KKKKKKKKKKKKKKKKKKKKKKK.....',
      '..KKKKKKKKKKKKKKKKKKKKKKKKKK..',
      '.KKKWWWWWWWWWWWWWWWWWWWWWWWWK.',
      'KK.WWWWWWWWWWWWWWWWWWWWWWWWW..',
      '..KWWWWWWWWWWWWWWWWWWWWWWWW...',
      'KK.KWWWWWWWWWWWWWWWWWWWWWW....',
      '....KWWWWWWWWWWWWWWWWWWWWs....',
      '.....KWWWWWWWWWWWWWWWWWWs.....',
      '......KWWWWWWWWWWWWWWWWs......',
      '.......KKWWWWWWWWWWWWss.......',
      '.........KKWWWWWWWsss.........',
      '...........KKKKsss............',
      '..............................',
      '..............................',
      '..............................',
    ],
    angry: [
      '..............................',
      '..............................',
      '..............................',
      '..............................',
      '..........kkkkkkk.............',
      '........kk.......kkk..........',
      '.......KKKKKKKKKK...k.........',
      '.....KKKKKKKKKKKKKKK.k........',
      '...KKKKKKKKKKKKKKKKKK.k.......',
      '..KKKKKWWWWWWWWWWKKKKK........',
      '..KKKWWWWWWWWWWWWWWWKKK.......',
      '.KKKWWWWWWWWWWWWWWWWWWKKK.....',
      'KK.WWWWWWWWWWWWWWWWWWWWKK.....',
      '..KKWWWWWWWWWWWWWWWWWWWWWK....',
      'KK..KWWWWWWWWWWWWWWWWWWWW.....',
      '.....KWWWWWWWWWWWWWWWWWWs.....',
      '......KWWWWWWWWWWWWWWWWs......',
      '.......KKWWWWWWWWWWWWss.......',
      '.........KKWWWWWWWsss.........',
      '...........KKKKsss............',
      '..............................',
      '..............................',
      '..............................',
      '..............................',
    ],
    sad: [
      '..............................',
      '..............................',
      '...................k..........',
      '..............kkkkk.k.........',
      '............kk.....K.kk.......',
      '..........kk..KKKKKKK.........',
      '.........k..KKKKKKKKKKK.K.....',
      '........kKKKKKKKKKKWKKKKK.....',
      '.......KKKKKKKWWWWWWWWWKWK....',
      '.......KKKKKWWWWWWWWWWWWWWK...',
      '......KKKWWWWWWWWWWWWWWWWWWK..',
      '.....KKWWWWWWWWWWWWWWWWWWWWWK.',
      '...K.KKWWWWWWWWWWWWWWWWWWWWW..',
      '..K..KWWWWWWWWWWWWWWWWWWWWW...',
      '..K..WWWWWWWWWWWWWWWWWWWWW....',
      '.KK..WWWWWWWWWWWWWWWWWWWWs....',
      'KK...KWWWWWWWWWWWWWWWWWWs.....',
      '..K...KWWWWWWWWWWWWWWWWs......',
      'KK.....KKWWWWWWWWWWWWss.......',
      '.........KKWWWWWWWsss.........',
      '...........KKKKsss............',
      '..............................',
      '..............................',
      '..............................',
    ],
    happy: [
      '..............................',
      '..............................',
      '..............................',
      '..............................',
      '..............................',
      '...........kkkkkkkk...........',
      '.........kk........kk.........',
      '........k............k........',
      '..............................',
      '...........KKKKKKKK...........',
      '.........KKKKKKKKKKKK.........',
      '.......KKKKKKKKKKKKKKKK.......',
      '.....KKKKKK........KKKKKK.....',
      '....KKKKK............K.KKK....',
      '..KKKKK..................KKK..',
      '.KKK......................KKK.',
      'KK..........................K.',
      'K.............................',
      '.K............................',
      '..............................',
      '..............................',
      '..............................',
      '..............................',
      '..............................',
    ],
  };
  // Irises (not mirrored, so the highlights agree): D dark, I mid, L light, P pupil, H white highlight
  var IRIS = {
    normal: [
      '.....DDDDDD.....',
      '...DDDDDDDDDD...',
      '..DDDDDDDDDDDD..',
      '.DDDDDDDDDDDDDD.',
      'DDDHHHDDDDDDDDDD',
      'DDHHHHHDDDPPDDDD',
      'DDHHHHHDPPPPPDDD',
      'DIHHHHHIPPPPPIDD',
      'DIIHHHIPPPPPPIID',
      'DIIIIIPPPPPPPIID',
      'DIIIIIIPPPPPIIHD',
      'DIIIIIIIPPPIIHHD',
      'DLIIIIIIIIIIIIHD',
      'DLLIIIIIIIIIILLD',
      'DLLLLIIIIIIILLLD',
      '.DLLLLLLLLLLLLD.',
      '..DDLLLLLLLLDD..',
      '....DDDDDDDD....',
    ],
    small: [
      '...DDDDD...',
      '.DDDDDDDDD.',
      'DDHHDDDDDDD',
      'DHHHHDPPDDD',
      'DHHHIPPPPID',
      'DIHIPPPPPID',
      'DIIIPPPPPHD',
      'DIIIIPPPIHD',
      'DLIIIIIIILD',
      'DLLLIIILLLD',
      '.DLLLLLLLD.',
      '..DDDDDDD..',
    ],
    heart: [
      '.....DDDDDD.....',
      '...DDDDDDDDDD...',
      '..DDDDDDDDDDDD..',
      '.DDDDDDDDDDDDDD.',
      'DDHHDHHDDDDDDDDD',
      'DHHHHHHHDDPPDDDD',
      'DHHHHHHHDPPPPDDD',
      'DIHHHHHIPPPPPIDD',
      'DIIHHHIPPPPPPIID',
      'DIIIHIPPPPPPPIID',
      'DIIIIIIPPPPPIIHD',
      'DIIIIIIIPPPIIHHD',
      'DLIIIIIIIIIIIIHD',
      'DLLIIIIIIIIIILLD',
      'DLLLLIIIIIIILLLD',
      '.DLLLLLLLLLLLLD.',
      '..DDLLLLLLLLDD..',
      '....DDDDDDDD....',
    ],
  };
  // Brows (viewer's left brow; mirrored). h = brow colour, K = dark core
  var BROWS = {
    neutral: [
      '..........................',
      '...........hhhhhhh........',
      '.......hhhKKKKKKKKKh......',
      '....hhKKKKKKKKKKKKKKKh....',
      '..hhKKhh.............hh...',
      '.hh.......................',
    ],
    up: [
      '...........hhhhhhh........',
      '.......hhhKKKKKKKKKh......',
      '....hhKKKKKKKKKKKKKKKh....',
      '..hhKKhh.............hh...',
      '.hh.......................',
      '..........................',
    ],
    sad: [
      '..................hhhhh...',
      '..............hhhKKKKKKh..',
      '..........hhhKKKKKKKKhh...',
      '......hhhKKKKKKhhh........',
      '...hhKKKKhh...............',
      '.hhhh.....................',
    ],
    angry: [
      '.hh.......................',
      '..hhKKhh..................',
      '....hKKKKKKhh.............',
      '.......hKKKKKKKKhh........',
      '...........hKKKKKKKKKh....',
      '...............hhKKKKKKh..',
    ],
    soft: [
      '..........................',
      '..........................',
      '..........hhhhhhhh........',
      '.....hhhhKKKKKKKKKhh......',
      '..hhhKKKKhhh.......hh.....',
      'hhh.......................',
    ],
  };

  // Mouths (centred). K line, R lip/dark red, M mouth interior, T tongue, W teeth, s lip shade, l lip light
  var MOUTHS = {
    neutral: [
      '..............',
      '...KKKKKKKK...',
      '.KK........KK.',
      '....ssssss....',
      '.....llll.....',
    ],
    smile: [
      '.K..........K.',
      '..KKKKKKKKKK..',
      '...ssssssss...',
      '.....llll.....',
    ],
    open: [
      'K............K',
      '.KKKKKKKKKKKK.',
      '.KWWWWWWWWWWK.',
      '..KMMMMMMMMK..',
      '..KMMTTTTMMK..',
      '...KTTTTTTK...',
      '....KKKKKK....',
      '.....llll.....',
    ],
    small: [
      '..............',
      '.....KKKK.....',
      '....K....K....',
      '.....ssss.....',
    ],
    sad: [
      '..............',
      '....KKKKKK....',
      '..KK......KK..',
      '.K..ssssss..K.',
      '.....llll.....',
    ],
    angry: [
      '..............',
      '.KKKKKKKKKKKK.',
      '.KWWWWWWWWWWK.',
      '..KMMMMMMMMK..',
      '...KKKKKKKK...',
      '....ssssss....',
    ],
    oh: [
      '.....KKKK.....',
      '....KMMMMK....',
      '...KMMMMMMK...',
      '...KMMTTMMK...',
      '....KTTTTK....',
      '.....KKKK.....',
      '......ll......',
    ],
    love: [
      '..............',
      '.K..........K.',
      '..KKKKKKKKKK..',
      '....KRRRRK....',
      '.....llll.....',
    ],
  };
  var TEAR = [
    '..K..',
    '.KLK.',
    'KLWLK',
    'KLLWK',
    'KLLLK',
    '.KKK.',
  ];

  // per-expression recipe
  var EXPR = {
    neutral: { eye: 'open', iris: 'normal', brow: 'neutral', mouth: 'neutral' },
    happy: { eye: 'happy', iris: null, brow: 'up', mouth: 'open' },
    blush: { eye: 'open', iris: 'normal', look: -2, brow: 'soft', mouth: 'small', blush: 1 },
    sad: { eye: 'sad', iris: 'normal', look: 0, lookY: 1, brow: 'sad', mouth: 'sad', tear: 1 },
    angry: { eye: 'angry', iris: 'normal', brow: 'angry', mouth: 'angry' },
    surprised: { eye: 'wide', iris: 'small', brow: 'up', mouth: 'oh', browDy: -3 },
    love: { eye: 'half', iris: 'heart', brow: 'soft', mouth: 'love', blush: 2 },
  };

  function drawExpression(base, def, ex) {
    var buf = new Buf(def); buf.px = base.px.slice(); buf.lab = base.lab;
    var R = def.ri, rec = EXPR[ex] || EXPR.neutral, ov = (def.expr && def.expr[ex]) || {};
    var eyeName = ov.eye || rec.eye, irisName = ov.iris === undefined ? rec.iris : ov.iris;
    var E = def.eyes, ew = 30;
    var skinSet = {}; def.ramps.skin.forEach(function (c) { skinSet[c] = 1; });
    // blush under the eyes first (dither + hatch)
    var bl = ov.blush == null ? rec.blush : ov.blush;
    if (bl) blush(buf, def, bl, skinSet);
    // brows
    var bname = ov.brow || rec.brow, brow = BROWS[bname], by = E.browY + (rec.browDy || 0) + (ov.browDy || 0);
    var bmap = { h: R[def.browCol || 'h1'], K: R[def.browCore || 'K'] };
    var bcond = function (x, y, ch) { return skinSet[base.px[y * W + x]] || (def.browOverHair !== false && ch === 'K' && def.layers[(base.lab[y * W + x] || 1) - 1].mat === 'hair'); };
    buf.sprite(brow, E.browX, by, bmap, false, bcond);
    buf.sprite(brow, mirX(E.browX + brow[0].length), by, bmap, true, bcond);
    // eyes
    var shape = tiltEye(eyeName, def.tilt || 0), iris = irisName ? IRIS[irisName] : null;
    for (var side = 0; side < 2; side++) {
      var ex0 = side ? mirX(E.x + ew) : E.x, mir = !!side, ey = E.y;
      var emap = { K: R.K, W: R.W, k: R[def.creaseCol || 's1'], s: R[def.lidCol || 's2'] };
      buf.sprite(shape, ex0, ey, emap, mir, function (x, y, ch) { return ch !== 'K'; });
      if (iris) {
        var iw = iris[0].length, ih = iris.length;
        var ix = ex0 + Math.round((ew + 1 - iw) / 2) + (side ? -(E.irisDx || 0) : (E.irisDx || 0)) + (rec.look || 0) + (ov.look || 0);
        var iy = ey + (E.irisY == null ? 3 : E.irisY) + Math.round((18 - ih) / 2) + (rec.lookY || 0);
        var imap = { D: R[def.irisD || 'i0'], I: R[def.irisI || 'i1'], L: R[def.irisL || 'i2'], P: R[def.pupil || 'K'], H: R.W };
        buf.sprite(iris, ix, iy, imap, false, function (x, y) {
          var sx = mir ? (ew - 1 - (x - ex0)) : (x - ex0), sy = y - ey;
          return shape[sy] && shape[sy][sx] === 'W';
        });
      }
      // sclera shadow under the upper lid
      for (var sx = 0; sx < ew; sx++) for (var sy = 1; sy < shape.length; sy++) {
        if (shape[sy][sx] === 'W' && shape[sy - 1][sx] === 'K') {
          var X = mir ? ex0 + ew - 1 - sx : ex0 + sx;
          if (buf.get(X, ey + sy) === R.W) buf.set(X, ey + sy, R[def.sclera || 'scl']);
          break;
        }
      }
      buf.sprite(shape, ex0, ey, emap, mir, function (x, y, ch) { return ch === 'K'; });
    }
    // mouth
    var mname = ov.mouth || rec.mouth, mo = MOUTHS[mname], M = def.mouth;
    var mmap = { K: R[def.lipLine || 'K'], R: R.red, M: R.red, T: R.pink, W: R.W, s: R.s2, l: R[def.lipLight || 's4'] };
    buf.sprite(mo, Math.round(M.x - mo[0].length / 2), M.y - 1, mmap, false);
    if (rec.tear) buf.sprite(TEAR, E.x + 3, E.y + 18, { K: R.K, L: R[def.irisL || 'i2'], W: R.W });
    if (def.overlay) def.overlay(buf, def, ex, skinSet);
    return buf;
  }
  function blush(buf, def, amt, skinSet) {
    var R = def.ri, B = def.blush, pink = R.pink, hatch = R[def.hatchCol || 'red'];
    for (var side = 0; side < 2; side++) {
      var cx = side ? mirX(B.x) : B.x, cy = B.y, rx = B.rx * (amt > 1 ? 1.15 : 1), ry = B.ry;
      for (var y = Math.floor(cy - ry); y <= cy + ry; y++) for (var x = Math.floor(cx - rx); x <= cx + rx; x++) {
        var d = ((x + 0.5 - cx) / rx) * ((x + 0.5 - cx) / rx) + ((y + 0.5 - cy) / ry) * ((y + 0.5 - cy) / ry);
        if (d > 1 || !skinSet[buf.get(x, y)]) continue;
        var lvl = d < 0.35 ? 12 : d < 0.7 ? 8 : 3;
        if (BAY[y & 3][x & 3] < lvl) buf.set(x, y, pink);
      }
      // diagonal hatch strokes
      for (var k = 0; k < 4; k++) {
        var hx = cx - rx * 0.55 + k * rx * 0.36, hy = cy + 1;
        for (var j = 0; j < 3; j++) { var px = Math.round(hx - j), py = Math.round(hy - 1 + j); if (skinSet[buf.get(px, py)] || buf.get(px, py) === pink) buf.set(px + 1, py - 2, hatch); }
      }
    }
  }

  function toCanvas(buf, def) {
    var c = PC.canvas(W, H), x = c.getContext('2d'), img = x.createImageData(W, H), d = img.data, cols = def.colors;
    for (var p = 0, q = 0; p < W * H; p++, q += 4) {
      var ci = buf.px[p]; if (ci === 255) continue;
      var col = cols[ci]; d[q] = col[0]; d[q + 1] = col[1]; d[q + 2] = col[2]; d[q + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    return c;
  }

  // ------------------------------------------------------------------ shared body parts
  function facePts(o) {
    o = o || {};
    var j = o.jaw || 0, c = o.chin || 162;
    return symPts([[110, 52], [88, 55], [70, 64], [60, 80], [57, 98], [57.5, 110], [59.5 + j, 121], [64 + j, 131], [72 + j, 142], [85 + j, 152], [99, c - 3], [110, c, 1]]);
  }
  function facePaint(def) {
    return function (ctx) {
      var F = def.face;
      ctx.fillStyle = grey(0.66); ctx.fillRect(0, 0, W, H);
      // big soft light on the lit (left) cheek and forehead
      var g = ctx.createRadialGradient(82, 120, 2, 90, 116, 44);
      g.addColorStop(0, grey(1, 0.42)); g.addColorStop(0.5, grey(1, 0.18)); g.addColorStop(1, grey(1, 0));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // shadow side (right) and jaw underside
      g = ctx.createLinearGradient(128, 0, 166, 0);
      g.addColorStop(0, grey(0, 0)); g.addColorStop(0.6, grey(0, 0.28)); g.addColorStop(1, grey(0, 0.5));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      g = ctx.createLinearGradient(0, 135, 0, 165);
      g.addColorStop(0, grey(0, 0)); g.addColorStop(1, grey(0, 0.25));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // cheekbone shade under the eyes on the shadow side
      ctx.fillStyle = grey(0, 0.18); ctx.beginPath(); ellipse(ctx, 150, 124, 10, 16, 0.2); ctx.fill();
      // eye sockets: faint shade above the eyes
      ctx.fillStyle = grey(0, 0.12); ctx.beginPath(); ellipse(ctx, 86, 98, 15, 6, 0.1); ellipse(ctx, 134, 98, 15, 6, -0.1); ctx.fill();
      // hair cast shadow on forehead and temples
      ctx.fillStyle = grey(0, 0.42);
      if (def.castLocks) def.castLocks.forEach(function (o) { ctx.beginPath(); poly(ctx, lockPoly(o, 1.05).map(function (p) { return [p[0] + 2.5, p[1] + 4.5]; })); ctx.fill(); });
      g = ctx.createLinearGradient(0, 55, 0, F.hairline + 14);
      g.addColorStop(0, grey(0, 0.5)); g.addColorStop(1, grey(0, 0));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, F.hairline + 14);
      // nose: lit bridge + shadow side
      ctx.fillStyle = grey(0, 0.22); ctx.beginPath(); ctx.moveTo(112, 108); ctx.quadraticCurveTo(116, 120, 115, 128); ctx.lineTo(111, 129); ctx.quadraticCurveTo(113, 118, 111, 108); ctx.fill();
      // under-lip / chin shade
      ctx.fillStyle = grey(0, 0.15); ctx.beginPath(); ellipse(ctx, 111, 149, 7, 2.5, 0); ctx.fill();
    };
  }
  function neckLayer(def, o) {
    o = o || {};
    var x0 = o.x0 || 93, x1 = o.x1 || 127, yb = o.yb || 200;
    return shapeLayer('skin', function (c) {
      smooth(c, [[x0, 120], [x1, 120], [x1 + 1, 160], [x1 + 4, 182, 1], [x1 + 16, yb], [x0 - 16, yb], [x0 - 4, 182, 1], [x0 - 1, 160]]);
    }, function (ctx) {
      ctx.fillStyle = grey(0.5); ctx.fillRect(0, 0, W, H);
      var g = ctx.createLinearGradient(x0, 0, x1, 0);
      g.addColorStop(0, grey(1, 0.25)); g.addColorStop(0.5, grey(1, 0)); g.addColorStop(0.75, grey(0, 0.1)); g.addColorStop(1, grey(0, 0.3));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // jaw cast shadow (face shape shifted down)
      ctx.fillStyle = grey(0, 0.55); ctx.beginPath(); smooth(ctx, facePts(def.face).map(function (p) { return [p[0] + 3, p[1] + 9, p[2]]; })); ctx.fill();
      if (o.extra) o.extra(ctx);
    }, { edge: 'K' });
  }


  // ------------------------------------------------------------------ design helpers
  function mirLock(o, extra) {
    var m = {}, k;
    for (k in o) m[k] = o[k];
    ['r', 'c', 'c1', 'c2', 't'].forEach(function (q) { if (o[q]) m[q] = [mirX(o[q][0]), o[q][1]]; });
    for (k in extra) m[k] = extra[k];
    return m;
  }
  function addLocks(L, list, group, groupEdge, extra) {
    list.forEach(function (o) {
      var e = { group: group, groupEdge: groupEdge || 'h0' };
      for (var k in extra) e[k] = extra[k];
      L.push(lockLayer(o, e));
    });
  }
  function withMirror(list, dt) {
    var out = list.slice();
    list.forEach(function (o) { out.push(mirLock(o, { tone: (o.tone == null ? 0.62 : o.tone) - (dt == null ? 0.06 : dt) })); });
    return out;
  }
  function stroke3(ctx, f, w, col) {
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath();
    ctx.moveTo(f[0][0], f[0][1]);
    if (f.length === 3) ctx.quadraticCurveTo(f[1][0], f[1][1], f[2][0], f[2][1]); else ctx.lineTo(f[1][0], f[1][1]);
    ctx.stroke();
  }
  // cloth: base tone, light from the top-left, dark fold strokes and light ridge strokes
  function clothPaint(base, opt) {
    opt = opt || {};
    return function (ctx) {
      ctx.fillStyle = grey(base); ctx.fillRect(-20, -20, W + 40, H + 40);
      var g = ctx.createLinearGradient(0, opt.y0 || 190, 0, 272);
      g.addColorStop(0, grey(1, opt.topLit == null ? 0.22 : opt.topLit)); g.addColorStop(1, grey(0, 0.15));
      ctx.fillStyle = g; ctx.fillRect(-20, -20, W + 40, H + 40);
      function prep(f) { var o = {}; if (f.length && !Array.isArray(f[f.length - 1])) { o = f[f.length - 1]; f = f.slice(0, -1); } return [f, o]; }
      (opt.folds || []).forEach(function (f) { var q = prep(f); stroke3(ctx, q[0], q[1].w || 5, grey(0, q[1].a || 0.45)); });
      (opt.lights || []).forEach(function (f) { var q = prep(f); stroke3(ctx, q[0], q[1].w || 3, grey(1, q[1].a || 0.35)); });
      (opt.sh || []).forEach(function (q) {
        var r = ctx.createRadialGradient(q[0], q[1], 1, q[0], q[1], q[2] || 26);
        r.addColorStop(0, grey(1, 0.4)); r.addColorStop(1, grey(1, 0)); ctx.fillStyle = r; ctx.fillRect(-20, -20, W + 40, H + 40);
      });
      if (opt.extra) opt.extra(ctx);
    };
  }
  function earLayer(side) {
    var x = side ? mirX(55) : 55;
    return shapeLayer('skin', function (c) { ellipse(c, x, 117, 6.5, 12, side ? -0.15 : 0.15); }, function (ctx) {
      ctx.fillStyle = grey(side ? 0.35 : 0.6); ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = grey(0, 0.35); ctx.beginPath(); ellipse(ctx, x + (side ? -1 : 1), 117, 2.5, 7, 0); ctx.fill();
    });
  }
  function crownLayer(cx, cy, rx, ry, tone) {
    return shapeLayer('hair', function (c) { ellipse(c, cx, cy, rx, ry, 0); }, function (ctx) {
      ctx.fillStyle = grey(tone == null ? 0.4 : tone); ctx.fillRect(0, 0, W, H);
      var g = ctx.createRadialGradient(cx - 18, cy - 32, 4, cx, cy - 6, rx + 4);
      g.addColorStop(0, grey(0.75)); g.addColorStop(0.5, grey(0.5)); g.addColorStop(1, grey(0.2));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }, { name: 'crown' });
  }
  function fanLocks(cx, cy, rx, n, spread, o) {
    var out = [];
    for (var i = 0; i < n; i++) {
      var a = lerp(-spread, spread, i / (n - 1));
      var q = { r: [cx + Math.sin(a) * 6, cy + 12], c1: [cx + Math.sin(a) * rx * 0.5, cy + 10], t: [cx + Math.sin(a) * rx, cy + 52 + Math.cos(a) * 6], w: 26, taper: 0.6, tone: 0.66, edgeTone: 0.18, rootK: 0.9, peak: 0.45, strands: 2, strandFrom: 0.6 };
      for (var k in o) q[k] = o[k];
      out.push(q);
    }
    return out;
  }
  var shearCache = {};
  function tiltEye(name, k) {
    var rows = EYES[name]; if (!k) return rows;
    var key = name + k; if (shearCache[key]) return shearCache[key];
    var h = rows.length, w = rows[0].length, g = [];
    for (var y = 0; y < h; y++) g.push(new Array(w).fill('.'));
    for (var x = 0; x < w; x++) {
      var dy = Math.round(k * (w - 1 - x) / (w - 1));
      for (y = 0; y < h; y++) { var ny = y - dy; if (ny >= 0 && ny < h && rows[y][x] !== '.') g[ny][x] = rows[y][x]; }
    }
    return (shearCache[key] = g.map(function (r) { return r.join(''); }));
  }

  // ------------------------------------------------------------------ characters
  var DEFS = {};

  DEFS.shiori = function () {
    var def = {
      seed: 11,
      pal: {
        K: '#102', W: '#fff',
        s1: '#955', s2: '#c87', s3: '#eba', s4: '#fdc',
        h0: '#113', h1: '#225', h2: '#447', h3: '#77a', h4: '#bbd',
        i0: '#225', i1: '#669', i2: '#bbd', scl: '#bbd',
        b0: '#955', b1: '#ec7',
        red: '#b44', pink: '#f99',
      },
      mats: {
        skin: ['s1', 's2', 's3', 's4'],
        hair: ['h0', 'h1', 'h2', 'h3', 'h4'],
        navy: ['h0', 'h1', 'h2', 'h3'],
        white: ['h3', 'scl', 'W'],
        brass: ['s1', 'b0', 'b1', 'W'],
      },
      sameEdge: { hair: 'h0', navy: 'K' },
      face: { hairline: 76, chin: 162 },
      eyes: { x: 70, y: 92, browX: 70, browY: 86 },
      mouth: { x: 110, y: 141 },
      blush: { x: 80, y: 121, rx: 11, ry: 4 },
      sheen: [{ x: 110, y: 74, rx: 62, ry: 62, r0: 0.6, r1: 0.74, ymax: 72, n: 3, w: 1.7, seg: 0.06, gap: 0.025 }],
      browCol: 'h2',
      expr: { neutral: { eye: 'half' } }, browOverHair: false, faceBg: ['#abd', '#669'],
    };
    var L = [];
    // long back hair, behind everything
    var back = [];
    for (var i = 0; i < 9; i++) {
      var u = i / 8, xr = lerp(76, 144, u), xt = lerp(26, 194, u), wob = (i % 2 ? 1 : -1) * 4;
      back.push({ r: [xr, 62], c1: [lerp(44, 176, u) + wob, 120], c2: [lerp(32, 188, u) - wob, 200], t: [xt + wob, 290], w: 30 + (i % 3) * 5, taper: 0.5, tone: 0.42 + (i % 2) * 0.08, edgeTone: 0.08, strands: 2, strandFrom: 0.45 });
    }
    back.forEach(function (o) { L.push(lockLayer(o, { group: 'back', groupEdge: 'h1' })); });
    L.push(neckLayer(def));
    // blouse
    L.push(shapeLayer('white', function (c) {
      smooth(c, [[-10, 236], [24, 210], [62, 194], [88, 182, 1], [110, 190], [132, 182, 1], [158, 194], [196, 210], [230, 236], [230, 290], [-10, 290]]);
    }, shaded(0.85, { shade: 0.35 })));
    // high collar
    L.push(shapeLayer('white', function (c) {
      smooth(c, [[89, 168, 1], [110, 174], [131, 168, 1], [133, 191, 1], [110, 199], [87, 191, 1]]);
    }, shaded(0.78, { lit: 0.25, shade: 0.4, box: [88, 160, 46, 40], vert: 0.3 }), { edge: 'K' }));
    // cardigan panels
    var cardL = [[-10, 230], [26, 208], [62, 197], [88, 190, 1], [94, 214], [99, 240], [102, 290], [-10, 290]];
    var cardPaint = function (ctx) {
      ctx.fillStyle = grey(0.55); ctx.fillRect(0, 0, W, H);
      var g = ctx.createLinearGradient(0, 200, 0, 272); g.addColorStop(0, grey(1, 0.2)); g.addColorStop(1, grey(0, 0.15)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // folds
      ctx.strokeStyle = grey(0, 0.45); ctx.lineCap = 'round';
      [[[40, 222], [52, 250], [50, 280]], [[70, 214], [78, 240], [80, 275]], [[150, 214], [142, 240], [140, 275]], [[180, 222], [168, 250], [170, 280]]].forEach(function (f) {
        ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(f[0][0], f[0][1]); ctx.quadraticCurveTo(f[1][0], f[1][1], f[2][0], f[2][1]); ctx.stroke();
      });
      ctx.strokeStyle = grey(1, 0.35);
      [[[36, 222], [47, 250], [44, 280]], [[176, 222], [164, 250], [165, 280]]].forEach(function (f) {
        ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(f[0][0], f[0][1]); ctx.quadraticCurveTo(f[1][0], f[1][1], f[2][0], f[2][1]); ctx.stroke();
      });
      // shoulder top light
      g = ctx.createRadialGradient(40, 205, 2, 40, 205, 30); g.addColorStop(0, grey(1, 0.35)); g.addColorStop(1, grey(1, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    };
    L.push(shapeLayer('navy', function (c) { smooth(c, cardL); }, cardPaint, { name: 'cardL' }));
    L.push(shapeLayer('navy', function (c) { smooth(c, mirPts(cardL)); }, cardPaint, { name: 'cardR' }));
    // front strands falling over the shoulders
    var fsL = { r: [66, 110], c1: [58, 170], c2: [52, 220], t: [46, 290], w: 24, taper: 0.3, tone: 0.5, strands: 3, strandFrom: 0.3 };
    var fsR = { r: [154, 110], c1: [162, 170], c2: [168, 220], t: [174, 290], w: 24, taper: 0.3, tone: 0.45, strands: 3, strandFrom: 0.3 };
    var front2L = { r: [72, 120], c1: [72, 180], c2: [70, 230], t: [66, 290], w: 16, taper: 0.5, tone: 0.55, strands: 2, strandFrom: 0.3 };
    L.push(lockLayer(fsL, { group: 'fs' })); L.push(lockLayer(front2L, { group: 'fs' })); L.push(lockLayer(fsR, { group: 'fs' }));
    // crown
    var crown = function (c) { ellipse(c, 110, 66, 59, 56, 0); };
    L.push(shapeLayer('hair', crown, function (ctx) {
      ctx.fillStyle = grey(0.4); ctx.fillRect(0, 0, W, H);
      var g = ctx.createRadialGradient(92, 34, 4, 110, 60, 64);
      g.addColorStop(0, grey(0.75)); g.addColorStop(0.5, grey(0.5)); g.addColorStop(1, grey(0.2));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }, { name: 'crown' }));
    // face
    L.push(shapeLayer('skin', function (c) { smooth(c, facePts(def.face)); }, facePaint(def), { edge: 'K', name: 'face' }));
    // crown locks fanning from the whorl
    for (i = 0; i < 7; i++) {
      var a = lerp(-1.1, 1.1, i / 6);
      L.push(lockLayer({ r: [110 + Math.sin(a) * 6, 26], c1: [110 + Math.sin(a) * 30, 24], t: [110 + Math.sin(a) * 66, 66 + Math.cos(a) * 8], w: 26, taper: 0.6, tone: 0.66, edgeTone: 0.18, rootK: 0.9, peak: 0.45, strands: 2, strandFrom: 0.6 }, { group: 'crown', groupEdge: 'h0' }));
    }
    // hime side locks (blunt cut at the jaw)
    var side = [
      { r: [66, 56], c1: [58, 90], c2: [56, 130], t: [57, 168], w: 18, taper: 0.05, tone: 0.55 },
      { r: [74, 60], c1: [70, 96], c2: [68, 134], t: [69, 166], w: 14, taper: 0.1, tone: 0.65 },
    ];
    side.forEach(function (o) { o.strands = 2; o.strandFrom = 0.4; L.push(lockLayer(o, { group: 'side' })); });
    side.forEach(function (o) { var m = { r: [mirX(o.r[0]), o.r[1]], c1: [mirX(o.c1[0]), o.c1[1]], c2: [mirX(o.c2[0]), o.c2[1]], t: [mirX(o.t[0]), o.t[1]], w: o.w, taper: o.taper, tone: o.tone - 0.08, strands: 2, strandFrom: 0.4 }; L.push(lockLayer(m, { group: 'sideR' })); });
    // blunt bangs
    var bangs = [];
    var bx = [62, 76, 90, 104, 118, 132, 146, 158], by = [74, 77, 79, 80, 80, 79, 77, 74];
    for (i = 0; i < bx.length; i++) {
      bangs.push({ r: [lerp(84, 136, i / 7), 18], c1: [lerp(76, 144, i / 7), 40], t: [bx[i], by[i]], w: 19, taper: 0.45, tp: 3, tone: 0.62, edgeTone: 0.16, peak: 0.4, strands: 2, strandFrom: 0.55 });
    }
    def.castLocks = bangs.concat(side);
    bangs.forEach(function (o) { L.push(lockLayer(o, { group: 'bang', groupEdge: 'h0' })); });
    def.layers = L;
    def.post = function (buf, def) {
      var R = def.ri;
      // nose: shadow stroke and tip highlight
      buf.line([[114, 120], [115, 125], [114, 128]], R.s2);
      buf.set(112, 129, R.s1); buf.set(113, 129, R.s1); buf.set(111, 127, R.s4);
      // brass key on a cord
      buf.line([[96, 196], [101, 222], [107, 238]], R.b0);
      buf.line([[124, 196], [119, 222], [113, 238]], R.b0);
      buf.sprite(['.KKK.', 'Kb1BK', 'KBBBK', '.KBK.', '.KBK.', '.KBKK', '.KBBK', '.KBK.', '..K..'], 108, 238, { K: R.K, b: R.b1, B: R.b0, '1': R.W });
    };
    def.overlay = function (buf, def) { // thin round silver glasses
      var R = def.ri, E = def.eyes;
      for (var side = 0; side < 2; side++) {
        var cx = side ? mirX(E.x + 15) : E.x + 15, cy = E.y + 13;
        var pts = []; for (var a = 0; a <= 64; a++) pts.push([cx + Math.cos(a / 64 * Math.PI * 2) * 17.5, cy + Math.sin(a / 64 * Math.PI * 2) * 14.5]);
        buf.line(pts, R.scl);
        var lo = []; for (a = 6; a <= 26; a++) lo.push([cx + Math.cos(a / 64 * Math.PI * 2) * 17.5, cy + Math.sin(a / 64 * Math.PI * 2) * 14.5]);
        buf.line(lo, R.h2);
      }
      buf.line([[E.x + 32, E.y + 10], [110, E.y + 9], [mirX(E.x + 32), E.y + 10]], R.scl);
    };
    return def;
  };

  function rrect(cx, cy, w, h, rot) {
    var c = Math.cos(rot || 0), s = Math.sin(rot || 0);
    return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(function (q) { return [cx + q[0] * c - q[1] * s, cy + q[0] * s + q[1] * c]; });
  }
  function flat(v) { return function (ctx) { ctx.fillStyle = grey(v); ctx.fillRect(-20, -20, W + 40, H + 40); }; }
  function nose(buf, R) {
    buf.line([[114, 120], [115, 125], [114, 128]], R.s2);
    buf.set(112, 129, R.s1); buf.set(113, 129, R.s1); buf.set(111, 127, R.s4);
  }
  function bangSet(tips, root, o) {
    return tips.map(function (tp, i) {
      var r = [lerp(root[0], root[1], i / (tips.length - 1)), root[2]];
      var q = { r: r, c1: [lerp(r[0], tp[0], 0.5) + (tp[2] || 0), lerp(r[1], tp[1], 0.45)], t: [tp[0], tp[1]], w: 21, taper: 1, tp: 1.3, tone: 0.64, edgeTone: 0.16, peak: 0.4, strands: 2, strandFrom: 0.5 };
      for (var k in o) q[k] = o[k];
      if (tp[3]) for (k in tp[3]) q[k] = tp[3][k];
      return q;
    });
  }

  DEFS.nagi = function () {
    var def = {
      seed: 3,
      pal: {
        K: '#311', W: '#fff', s1: '#843', s2: '#b65', s3: '#d97', s4: '#eb9',
        h0: '#922', h1: '#c41', h2: '#e72', h3: '#fa4', h4: '#fd8',
        y0: '#b82', y1: '#ec3', wd: '#234', teal: '#2aa', pink: '#f98',
        red: '#922', i0: '#922', i1: '#e72', i2: '#fd8', scl: '#eb9',
      },
      mats: { skin: ['s1', 's2', 's3', 's4'], hair: ['h0', 'h1', 'h2', 'h3', 'h4'], hoodie: ['s1', 'y0', 'y1', 'h4'], suit: ['K', 'wd', 'teal'], lens: ['wd', 'teal', 'W'], tape: ['s2', 's4', 'W'] },
      face: { hairline: 70, chin: 162 }, eyes: { x: 70, y: 92, browX: 70, browY: 86 }, mouth: { x: 110, y: 141 }, blush: { x: 80, y: 123, rx: 11, ry: 4 },
      sheen: [{ x: 110, y: 72, rx: 62, ry: 60, r0: 0.58, r1: 0.74, ymax: 72, n: 2, w: 1.6, seg: 0.07, gap: 0.03 }],
      browCol: 'h0', hatchCol: 'h1', faceBg: ['#fc6', '#e72'],
      expr: { neutral: { mouth: 'smile' } },
    };
    var L = [];
    addLocks(L, withMirror([{ r: [84, 110], c1: [78, 140], t: [70, 178], w: 26, taper: 1, tone: 0.4 }, { r: [96, 120], c1: [92, 150], t: [88, 180], w: 20, taper: 1, tone: 0.35 }]), 'nape');
    L.push(shapeLayer('hoodie', function (c) { smooth(c, [[60, 186], [76, 160], [110, 152], [144, 160], [160, 186], [110, 198]]); }, clothPaint(0.42, { y0: 150, folds: [[[78, 172], [96, 164], [110, 170]], [[142, 172], [124, 164], [110, 170]]] })));
    L.push(neckLayer(def, { yb: 224 }));
    L.push(shapeLayer('suit', function (c) { poly(c, [[60, 190], [94, 184], [110, 216], [126, 184], [160, 190], [170, 290], [50, 290]]); }, clothPaint(0.5, { sh: [[100, 240, 20]] })));
    L.push(shapeLayer('suit', function (c) { poly(c, [[93, 184], [110, 216], [127, 184], [131, 186], [110, 226], [89, 186]]); }, flat(1)));
    L.push(shapeLayer('suit', function (c) { poly(c, [[104, 228], [116, 228], [116, 290], [104, 290]]); }, flat(1)));
    var hood = [[-10, 290], [-10, 222], [16, 200], [50, 186], [74, 178], [90, 184], [96, 214], [93, 248], [90, 290]];
    var hpaint = clothPaint(0.6, { folds: [[[30, 214], [44, 240], [40, 280], { w: 7, a: 0.3 }], [[84, 200], [88, 240], [84, 280], { w: 7, a: 0.3 }]], lights: [[[20, 214], [30, 240], [26, 280]], [[52, 200], [56, 240], [52, 280]]], sh: [[34, 200, 30]] });
    L.push(shapeLayer('hoodie', function (c) { smooth(c, hood); }, hpaint));
    L.push(shapeLayer('hoodie', function (c) { smooth(c, mirPts(hood)); }, clothPaint(0.52, { folds: [[[190, 214], [176, 240], [180, 280], { w: 7, a: 0.3 }], [[136, 200], [132, 240], [136, 280], { w: 7, a: 0.3 }]] })));
    L.push(earLayer(0)); L.push(earLayer(1));
    L.push(crownLayer(110, 68, 62, 56));
    L.push(shapeLayer('skin', function (c) { smooth(c, facePts(def.face)); }, facePaint(def), { name: 'face' }));
    L.push(shapeLayer('tape', function (c) { poly(c, rrect(143, 127, 11, 6, -0.5)); }, function (ctx) { ctx.fillStyle = grey(0.6); ctx.fillRect(0, 0, W, H); ctx.fillStyle = grey(1); ctx.fillRect(138, 120, 4, 3); }));
    addLocks(L, fanLocks(110, 14, 64, 7, 1.15, { w: 30, taper: 1 }), 'crown');
    var sideL = [
      { r: [72, 40], c1: [48, 52], t: [30, 92], w: 28, taper: 1, tone: 0.56 },
      { r: [66, 66], c1: [52, 96], c2: [46, 126], t: [38, 146], w: 22, taper: 1, tone: 0.5 },
      { r: [74, 66], c1: [66, 110], t: [62, 150], w: 16, taper: 1, tone: 0.64 },
    ];
    addLocks(L, withMirror(sideL), 'side');
    var bangs = bangSet([[60, 84, -6], [74, 96, -4], [90, 88, 2], [104, 98, -2], [118, 90, 4], [132, 98, 2], [148, 90, 6], [162, 82, 8]], [80, 140, 24], {});
    def.castLocks = bangs.concat(sideL);
    addLocks(L, bangs, 'bang');
    // goggles pushed up on the head
    var strapY = function (x) { return 36 + 0.0058 * (x - 110) * (x - 110); };
    var strap = []; for (var x = 46; x <= 174; x += 4) strap.push([x, strapY(x) - 4]);
    for (x = 174; x >= 46; x -= 4) strap.push([x, strapY(x) + 4]);
    L.push(shapeLayer('suit', function (c) { poly(c, strap); }, clothPaint(0.55, { y0: 20 })));
    [88, 132].forEach(function (gx) {
      L.push(shapeLayer('suit', function (c) { ellipse(c, gx, strapY(gx) - 1, 14, 12); }, clothPaint(0.6, { y0: 20 })));
      L.push(shapeLayer('lens', function (c) { ellipse(c, gx, strapY(gx) - 1, 10, 8); }, function (ctx) {
        ctx.fillStyle = grey(0.4); ctx.fillRect(0, 0, W, H);
        var g = ctx.createLinearGradient(gx - 10, 30, gx + 10, 48); g.addColorStop(0, grey(0.75)); g.addColorStop(0.45, grey(0.55)); g.addColorStop(1, grey(0.2)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        stroke3(ctx, [[gx - 6, strapY(gx) + 2], [gx + 1, strapY(gx) - 6]], 2, grey(1));
      }));
    });
    def.layers = L;
    def.post = function (buf, def) {
      var R = def.ri; nose(buf, R);
      buf.line([[92, 202], [101, 206]], R.s2); buf.line([[128, 202], [119, 206]], R.s2);
      [[97, 190, 99, 236], [123, 190, 121, 236]].forEach(function (d) { buf.line([[d[0], d[1]], [d[2], d[3]]], R.W); buf.line([[d[0] + 1, d[1]], [d[2] + 1, d[3]]], R.y0); buf.set(d[2], d[3] + 1, R.K); buf.set(d[2], d[3] + 2, R.K); });
    };
    return def;
  };

  DEFS.reika = function () {
    var def = {
      seed: 21,
      pal: {
        K: '#201', W: '#fff', s1: '#a65', s2: '#d98', s3: '#fcb', s4: '#ffd',
        h0: '#742', h1: '#a72', h2: '#db4', h3: '#fe6', h4: '#ffd',
        r0: '#302', r1: '#712', r2: '#a34', i0: '#302', i1: '#85b', i2: '#cae', pink: '#f9a', red: '#a34', scl: '#cae',
      },
      mats: { skin: ['s1', 's2', 's3', 's4'], hair: ['h0', 'h1', 'h2', 'h3', 'h4'], jacket: ['r0', 'r1', 'r2', 'pink'], velvet: ['K', 'r0', 'r1'], gold: ['h0', 'h2', 'h3', 'W'], pearl: ['i2', 's4', 'W'] },
      face: { hairline: 70, chin: 163 }, eyes: { x: 70, y: 92, browX: 70, browY: 86 }, mouth: { x: 110, y: 141 }, blush: { x: 80, y: 123, rx: 11, ry: 4 },
      sheen: [{ x: 110, y: 72, rx: 62, ry: 60, r0: 0.58, r1: 0.74, ymax: 72, n: 3, w: 1.6, seg: 0.07, gap: 0.03 }],
      browCol: 'h0', browCore: 'h0', tilt: 2, faceBg: ['#c45', '#612'], sameEdge: { hair: 'h0' },
    };
    var L = [];
    // velvet bow behind the crown
    [[78, 24, -0.45], [142, 24, 0.45]].forEach(function (b) {
      L.push(shapeLayer('velvet', function (c) { ellipse(c, b[0], b[1], 30, 15, b[2]); }, function (ctx) {
        ctx.fillStyle = grey(0.45); ctx.fillRect(0, 0, W, H);
        var g = ctx.createRadialGradient(b[0] - 6, b[1] - 6, 1, b[0], b[1], 30); g.addColorStop(0, grey(1, 0.6)); g.addColorStop(1, grey(0, 0.3)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        stroke3(ctx, [[b[0] - 18 * Math.cos(b[2]), b[1] - 4], [b[0], b[1] + 2], [b[0] + 18, b[1] + 4]], 3, grey(0, 0.5));
      }));
    });
    addLocks(L, withMirror([{ r: [86, 70], c1: [76, 130], t: [76, 196], w: 30, taper: 0.6, tone: 0.4 }, { r: [100, 80], c1: [96, 140], t: [96, 200], w: 26, taper: 0.6, tone: 0.34 }]), 'back', 'h0');
    L.push(neckLayer(def, { yb: 205 }));
    L.push(shapeLayer('velvet', function (c) { poly(c, [[89, 164], [110, 168], [131, 164], [134, 194], [160, 200], [160, 290], [60, 290], [60, 200], [86, 194]]); }, clothPaint(0.55, { y0: 160, folds: [[[100, 172], [100, 192]], [[122, 172], [122, 192]]], lights: [[[94, 170], [94, 194]]] })));
    var jac = [[-10, 290], [-10, 226], [22, 206], [60, 194], [84, 190], [92, 206], [101, 236], [106, 290]];
    var jPaint = function (b) { return clothPaint(b, { folds: [[[40, 220], [50, 250], [46, 280]], [[76, 232], [84, 260], [84, 288]], [[180, 220], [170, 250], [174, 280]], [[144, 232], [136, 260], [136, 288]]], lights: [[[34, 222], [44, 250], [40, 280]]], sh: [[36, 206, 30]] }); };
    L.push(shapeLayer('jacket', function (c) { smooth(c, jac); }, jPaint(0.55)));
    L.push(shapeLayer('jacket', function (c) { smooth(c, mirPts(jac)); }, jPaint(0.48)));
    var lap = [[84, 190], [70, 200], [64, 210], [80, 218], [76, 226], [98, 244], [101, 236], [92, 206]];
    L.push(shapeLayer('jacket', function (c) { poly(c, lap); }, clothPaint(0.75, {})));
    L.push(shapeLayer('jacket', function (c) { poly(c, mirPts(lap)); }, clothPaint(0.66, {})));
    [[94, 256], [126, 256], [96, 274], [124, 274]].forEach(function (b) {
      L.push(shapeLayer('gold', function (c) { ellipse(c, b[0], b[1], 3.6, 3.6); }, function (ctx) { ctx.fillStyle = grey(0.45); ctx.fillRect(0, 0, W, H); ctx.fillStyle = grey(1); ctx.beginPath(); ellipse(ctx, b[0] - 1.2, b[1] - 1.2, 1.3, 1.3); ctx.fill(); }));
    });
    L.push(earLayer(0)); L.push(earLayer(1));
    L.push(crownLayer(110, 66, 60, 55));
    L.push(shapeLayer('skin', function (c) { smooth(c, facePts(def.face)); }, facePaint(def), { name: 'face' }));
    addLocks(L, fanLocks(110, 12, 62, 7, 1.15, { w: 28 }), 'crown');
    // twin drills
    [0, 1].forEach(function (side) {
      var sx = function (x) { return side ? mirX(x) : x; };
      var stem = { r: [sx(70), 58], c1: [sx(52), 84], t: [sx(44), 124], w: 30, taper: 0.3, tone: 0.6 - side * 0.06 };
      L.push(lockLayer(stem, { group: 'drill' + side }));
      for (var i = 0; i <= 5; i++) {
        (function (i) {
          var cx = sx(46 - i * 0.6), cy = 126 + i * 18, rx = 23 - i * 2.3, ry = 17 - i * 0.8, rot = (side ? -1 : 1) * 0.5;
          L.push(shapeLayer('hair', function (c) { ellipse(c, cx, cy, rx, ry, rot); }, function (ctx) {
            ctx.fillStyle = grey(0.3 - side * 0.05); ctx.fillRect(0, 0, W, H);
            var g = ctx.createRadialGradient(cx - rx * 0.35, cy - ry * 0.45, 1, cx - rx * 0.1, cy - ry * 0.1, rx * 1.1);
            g.addColorStop(0, grey(0.92)); g.addColorStop(0.35, grey(0.66)); g.addColorStop(0.7, grey(0.4)); g.addColorStop(1, grey(0.12));
            ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
            ctx.lineCap = 'round';
            for (var k = 0; k < 3; k++) { ctx.strokeStyle = grey(1); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(cx, cy + 2, rx * (0.85 - k * 0.2), ry * (0.75 - k * 0.15), rot, Math.PI * 1.15 + k * 0.2, Math.PI * 1.45 + k * 0.15); ctx.stroke(); }
            ctx.strokeStyle = grey(0, 0.5); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy - 2, rx * 0.8, ry * 0.75, rot, 0.2, Math.PI * 0.9); ctx.stroke();
            var tw = side ? -1 : 1; ctx.strokeStyle = grey(0, 0.55); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(cx - rx * 0.9 * tw, cy - ry * 0.2); ctx.quadraticCurveTo(cx, cy + ry * 0.9, cx + rx * 0.9 * tw, cy + ry * 0.1); ctx.stroke();
          }, { group: 'drill' + side, groupEdge: 'h0' }));
        })(i);
      }
    });
    var sideL = [{ r: [72, 58], c1: [64, 100], t: [62, 150], w: 14, taper: 1, tone: 0.66 }];
    addLocks(L, withMirror(sideL), 'side');
    var bangs = bangSet([[62, 80, -8], [76, 86, -8], [90, 84, -6], [102, 92, -6], [116, 92, -4], [130, 84, -2], [144, 82, 2], [158, 78, 4]], [100, 132, 22], { w: 22 });
    def.castLocks = bangs.concat(sideL);
    addLocks(L, bangs, 'bang');
    [0, 1].forEach(function (side) {
      var px = side ? mirX(54) : 54;
      L.push(shapeLayer('pearl', function (c) { ellipse(c, px, 132, 2.8, 3); }, function (ctx) { ctx.fillStyle = grey(0.5); ctx.fillRect(0, 0, W, H); ctx.fillStyle = grey(1); ctx.fillRect(px - 2, 130, 2, 2); }));
    });
    def.layers = L;
    def.post = function (buf, def) { nose(buf, def.ri); };
    return def;
  };

  DEFS.mio = function () {
    var def = {
      seed: 5,
      pal: {
        K: '#312', W: '#fff', s1: '#a66', s2: '#d99', s3: '#fcb', s4: '#fed',
        h0: '#837', h1: '#b69', h2: '#d9b', h3: '#ebd', c1: '#dca', a0: '#68a', a1: '#acd',
        i0: '#312', i1: '#3a6', i2: '#9d9', red: '#c45', pink: '#d9b', scl: '#acd',
      },
      mats: { skin: ['s1', 's2', 's3', 's4'], hair: ['h0', 'h1', 'h2', 'h3', 'W'], knit: ['s1', 'c1', 's4', 'W'], apron: ['a0', 'a1', 'W'], phones: ['K', 'h0', 'h1', 'h2'], clip: ['a0', 'a1', 'W'] },
      face: { hairline: 72, chin: 161 }, eyes: { x: 70, y: 93, browX: 70, browY: 86 }, mouth: { x: 110, y: 141 }, blush: { x: 80, y: 124, rx: 12, ry: 4 },
      sheen: [{ x: 110, y: 74, rx: 64, ry: 62, r0: 0.58, r1: 0.74, ymax: 76, n: 3, w: 1.6, seg: 0.07, gap: 0.03 }],
      browCol: 'h1', browCore: 'h0', tilt: -1, faceBg: ['#fce', '#b8d'], hatchCol: 'red',
      expr: { neutral: { mouth: 'small', brow: 'soft' } },
    };
    var L = [];
    L.push(shapeLayer('hair', function (c) { smooth(c, [[50, 90], [110, 60], [170, 90], [178, 150], [162, 172], [110, 178], [58, 172], [42, 150]]); }, flat(0.22)));
    L.push(neckLayer(def, { yb: 200 }));
    var sw = [[-10, 290], [-10, 226], [14, 204], [50, 190], [84, 182], [110, 188], [136, 182], [170, 190], [206, 204], [230, 226], [230, 290]];
    L.push(shapeLayer('knit', function (c) { smooth(c, sw); }, clothPaint(0.6, { folds: [[[36, 214], [40, 250], [34, 288]], [[184, 214], [180, 250], [186, 288]], [[60, 230], [66, 260], [62, 290], { w: 4 }]], sh: [[34, 204, 30]] })));
    L.push(shapeLayer('knit', function (c) { smooth(c, [[82, 178, 1], [110, 186], [138, 178, 1], [142, 190], [110, 200], [78, 190]]); }, clothPaint(0.66, { y0: 176 })));
    L.push(shapeLayer('apron', function (c) { poly(c, [[84, 226], [136, 226], [139, 290], [81, 290]]); }, clothPaint(0.6, { y0: 220, folds: [[[98, 240], [100, 290]], [[124, 240], [122, 290]]], lights: [[[90, 230], [92, 288]]] })));
    [0, 1].forEach(function (side) {
      var p = [[84, 228], [89, 228], [82, 196], [77, 197]]; if (side) p = mirPts(p);
      L.push(shapeLayer('apron', function (c) { poly(c, p); }, flat(0.6)));
    });
    [0, 1].forEach(function (side) {
      var hx = side ? mirX(76) : 76, hy = 204;
      L.push(shapeLayer('phones', function (c) { ellipse(c, hx, hy, 14, 16, side ? 0.3 : -0.3); }, function (ctx) {
        ctx.fillStyle = grey(0.5); ctx.fillRect(0, 0, W, H);
        var g = ctx.createRadialGradient(hx - 5, hy - 6, 1, hx, hy, 16); g.addColorStop(0, grey(1, 0.6)); g.addColorStop(1, grey(0, 0.4)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }));
      L.push(shapeLayer('clip', function (c) { ellipse(c, hx + (side ? -2 : 2), hy + 1, 8, 10, side ? 0.3 : -0.3); }, function (ctx) {
        ctx.fillStyle = grey(0.4); ctx.fillRect(0, 0, W, H); ctx.fillStyle = grey(1, 0.7); ctx.beginPath(); ellipse(ctx, hx - 2, hy - 3, 3, 3); ctx.fill();
      }));
    });
    L.push(crownLayer(110, 70, 64, 58));
    L.push(shapeLayer('skin', function (c) { smooth(c, facePts(def.face)); }, facePaint(def), { name: 'face' }));
    addLocks(L, fanLocks(110, 14, 66, 7, 1.15, { w: 30 }), 'crown');
    var bob = [
      { r: [80, 34], c1: [42, 60], c2: [34, 140], t: [56, 168], w: 30, taper: 0.9, tone: 0.6 },
      { r: [88, 44], c1: [58, 80], c2: [52, 142], t: [68, 166], w: 22, taper: 0.9, tone: 0.68 },
      { r: [76, 58], c1: [66, 100], c2: [66, 140], t: [78, 160], w: 14, taper: 1, tone: 0.72 },
    ];
    addLocks(L, withMirror(bob), 'side');
    var bangs = bangSet([[60, 84, -4], [74, 90, -4], [88, 88, -2], [101, 92, 0], [115, 92, 0], [129, 88, 2], [144, 90, 4], [160, 84, 4]], [82, 138, 22], { w: 22, tp: 2.2 });
    def.castLocks = bangs.concat(bob);
    addLocks(L, bangs, 'bang');
    // jellyfish hair clip
    L.push(shapeLayer('clip', function (c) { ctx_dome(c); }, function (ctx) {
      ctx.fillStyle = grey(0.55); ctx.fillRect(0, 0, W, H); ctx.fillStyle = grey(1); ctx.beginPath(); ellipse(ctx, 143, 55, 3, 2); ctx.fill();
    }));
    function ctx_dome(c) { c.moveTo(136, 62); c.quadraticCurveTo(136, 50, 147, 50); c.quadraticCurveTo(158, 50, 158, 62); c.closePath(); }
    def.layers = L;
    def.post = function (buf, def) {
      var R = def.ri; nose(buf, R);
      [[78, 127], [82, 129], [86, 126], [75, 130], [84, 131]].forEach(function (p) { buf.set(p[0], p[1], R.s2); buf.set(mirX(p[0]) - 1, p[1], R.s2); });
      [139, 143, 147, 151, 155].forEach(function (x, i) { buf.line([[x, 63], [x + (i % 2 ? 1 : -1), 67], [x, 71]], i % 2 ? R.a0 : R.K); });
      // knit ribs
      for (var x = 6; x < W; x += 6) for (var y = 214; y < H; y++) {
        if ((y >> 1) % 3 === 0) continue;
        var l = buf.lab[y * W + x], v = buf.px[y * W + x]; if (l && def.layers[l - 1].mat === 'knit' && (v === R.s4 || v === R.W)) buf.set(x, y, R.c1);
      }
    };
    return def;
  };

  DEFS.kaede = function () {
    var def = {
      seed: 9,
      pal: {
        K: '#102', W: '#fff', s1: '#965', s2: '#c87', s3: '#eb9', s4: '#fdb',
        h0: '#213', h1: '#425', h2: '#649', h3: '#97c', h4: '#cbe', t1: '#2aa',
        i0: '#741', i1: '#e93', i2: '#fdb', red: '#b45', pink: '#f99', scl: '#cbe',
      },
      mats: { skin: ['s1', 's2', 's3', 's4'], hair: ['h0', 'h1', 'h2', 'h3', 'h4'], teal: ['h0', 't1', 'h4'], leather: ['K', 'h0', 'h1', 'h2', 'h4'], tank: ['h3', 'h4', 'W'], patch: ['i0', 'i1', 's4'] },
      face: { hairline: 70, chin: 163 }, eyes: { x: 70, y: 92, browX: 70, browY: 86 }, mouth: { x: 110, y: 141 }, blush: { x: 80, y: 123, rx: 11, ry: 4 },
      sheen: [{ x: 110, y: 72, rx: 62, ry: 60, r0: 0.58, r1: 0.74, ymax: 72, n: 2, w: 1.6, seg: 0.07, gap: 0.03 }],
      browCol: 'h1', tilt: 2, faceBg: ['#649', '#213'],
      expr: { neutral: { mouth: 'smile' } },
    };
    var L = [];
    addLocks(L, withMirror([{ r: [84, 110], c1: [76, 160], t: [62, 210], w: 28, taper: 1, tone: 0.45 }, { r: [96, 120], c1: [92, 160], t: [84, 204], w: 22, taper: 1, tone: 0.38 }]), 'nape');
    L.push(neckLayer(def, { yb: 224 }));
    L.push(shapeLayer('leather', function (c) { poly(c, [[91, 165], [129, 165], [130, 173], [90, 173]]); }, flat(0.35)));
    L.push(shapeLayer('tank', function (c) { smooth(c, [[62, 214], [88, 208], [110, 216], [132, 208], [158, 214], [160, 290], [60, 290]]); }, clothPaint(0.82, { folds: [[[100, 236], [104, 290]], [[124, 240], [120, 290]]], sh: [[96, 224, 18]] })));
    var jac = [[-10, 290], [-10, 222], [20, 202], [58, 190], [84, 184], [84, 206], [88, 240], [94, 290]];
    var jp = function (b) { return clothPaint(b, { folds: [[[34, 220], [44, 250], [40, 284]], [[70, 222], [76, 256], [74, 288]], [[186, 220], [176, 250], [180, 284]], [[150, 222], [144, 256], [146, 288]]], lights: [[[26, 218], [36, 250], [30, 284], { a: 0.5 }], [[62, 226], [68, 260], [64, 288], { a: 0.4 }]], sh: [[30, 204, 26]] }); };
    L.push(shapeLayer('leather', function (c) { smooth(c, jac); }, jp(0.5)));
    L.push(shapeLayer('leather', function (c) { smooth(c, mirPts(jac)); }, jp(0.42)));
    var col = [[86, 184], [66, 186], [56, 196], [72, 218], [84, 238], [88, 240], [84, 206]];
    L.push(shapeLayer('leather', function (c) { poly(c, col); }, clothPaint(0.62, { y0: 180 })));
    L.push(shapeLayer('leather', function (c) { poly(c, mirPts(col)); }, clothPaint(0.55, { y0: 180 })));
    L.push(shapeLayer('patch', function (c) { poly(c, rrect(150, 240, 20, 11, -0.08)); }, function (ctx) { ctx.fillStyle = grey(0.6); ctx.fillRect(0, 0, W, H); stroke3(ctx, [[143, 239], [157, 237]], 2.2, grey(1)); }));
    L.push(earLayer(0)); L.push(earLayer(1));
    L.push(crownLayer(110, 66, 62, 54));
    L.push(shapeLayer('skin', function (c) { smooth(c, facePts(def.face)); }, facePaint(def), { name: 'face' }));
    addLocks(L, fanLocks(110, 12, 66, 7, 1.2, { w: 30, taper: 1 }), 'crown');
    var sideL = [
      { r: [72, 38], c1: [46, 50], t: [26, 86], w: 28, taper: 1, tone: 0.56 },
      { r: [66, 60], c1: [48, 80], t: [36, 104], w: 20, taper: 1, tone: 0.5 },
      { r: [72, 76], c1: [66, 110], t: [58, 146], w: 14, taper: 1, tone: 0.64 },
    ];
    addLocks(L, sideL, 'side');
    addLocks(L, sideL.concat([{ r: [70, 80], c1: [58, 120], t: [50, 168], w: 18, taper: 1, tone: 0.56 }]).map(function (o) { return mirLock(o, { tone: o.tone - 0.08 }); }), 'sideR');
    var bangs = bangSet([[62, 84, -6], [76, 96, -6], [92, 86, -2], [104, 100, -4], [120, 90, 4], [134, 98, 4, { mat: 'teal', tone: 0.62 }], [148, 86, 6], [160, 78, 8]], [80, 140, 22], {});
    def.castLocks = bangs.concat(sideL);
    addLocks(L, bangs, 'bang');
    def.layers = L;
    def.post = function (buf, def) {
      var R = def.ri; nose(buf, R);
      buf.line([[114, 154], [117, 157]], R.s1);
      [[51, 108], [50, 113], [51, 118]].forEach(function (p) { buf.set(p[0], p[1], R.W); buf.set(p[0] - 1, p[1], R.K); });
      [[100, 252], [101, 253], [99, 254], [126, 266], [127, 265], [124, 268], [112, 276]].forEach(function (p) { buf.set(p[0], p[1], R.h2); });
      buf.line([[92, 200], [101, 205]], R.s2); buf.line([[128, 200], [119, 205]], R.s2);
    };
    return def;
  };

  DEFS.mizuha = function () {
    var def = {
      seed: 17,
      pal: {
        K: '#212', W: '#fff', s1: '#a77', s2: '#dab', s3: '#fdd', s4: '#fee',
        h0: '#546', h1: '#879', h2: '#abc', h3: '#dde', r0: '#712', r1: '#c23', r2: '#e45',
        i0: '#712', i1: '#d56', i2: '#fab', red: '#c23', pink: '#fab', scl: '#dde',
      },
      mats: { skin: ['s1', 's2', 's3', 's4'], hair: ['h0', 'h1', 'h2', 'h3', 'W'], kimono: ['h1', 'h2', 'h3', 'W'], red: ['r0', 'r1', 'r2', 'W'] },
      face: { hairline: 72, chin: 163 }, eyes: { x: 70, y: 93, browX: 70, browY: 86 }, mouth: { x: 110, y: 141 }, blush: { x: 80, y: 124, rx: 11, ry: 4 },
      sheen: [{ x: 110, y: 74, rx: 62, ry: 62, r0: 0.58, r1: 0.74, ymax: 74, n: 3, w: 1.6, seg: 0.07, gap: 0.03 }],
      browCol: 'h1', browCore: 'h0', tilt: -1, faceBg: ['#e56', '#822'], sameEdge: { hair: 'h0' }, strandCol: 'h1',
      expr: { neutral: { mouth: 'smile', brow: 'soft' } },
    };
    var L = [];
    var back = [];
    for (var i = 0; i < 9; i++) {
      var u = i / 8, wob = (i % 2 ? 1 : -1) * 4;
      back.push({ r: [lerp(76, 144, u), 62], c1: [lerp(44, 176, u) + wob, 120], c2: [lerp(30, 190, u) - wob, 200], t: [lerp(22, 198, u) + wob, 290], w: 30 + (i % 3) * 5, taper: 0.5, tone: 0.5 + (i % 2) * 0.08, edgeTone: 0.12, strands: 2, strandFrom: 0.45 });
    }
    addLocks(L, back, 'back', 'h0');
    L.push(neckLayer(def, { yb: 236 }));
    L.push(shapeLayer('red', function (c) { poly(c, [[86, 186], [110, 222], [134, 186], [140, 190], [110, 234], [80, 190]]); }, flat(0.55)));
    var kim = [[-10, 236], [24, 210], [62, 196], [84, 188, 1], [110, 228, 1], [136, 188, 1], [158, 196], [196, 210], [230, 236], [230, 290], [-10, 290]];
    L.push(shapeLayer('kimono', function (c) { smooth(c, kim); }, clothPaint(0.7, { folds: [[[100, 256], [104, 290]], [[122, 256], [118, 290]]] })));
    L.push(shapeLayer('red', function (c) { poly(c, [[68, 262], [152, 262], [154, 290], [66, 290]]); }, clothPaint(0.55, { y0: 260 })));
    var hao = [[-10, 290], [-10, 232], [24, 208], [60, 196], [80, 190], [90, 218], [86, 290]];
    var hp = function (b) { return clothPaint(b, { folds: [[[36, 222], [46, 254], [42, 288]], [[66, 214], [72, 250], [70, 288]], [[184, 222], [174, 254], [178, 288]], [[154, 214], [148, 250], [150, 288]]], lights: [[[28, 220], [36, 254], [32, 288]]], sh: [[34, 206, 28]] }); };
    L.push(shapeLayer('kimono', function (c) { smooth(c, hao); }, hp(0.78), { name: 'haori' }));
    L.push(shapeLayer('kimono', function (c) { smooth(c, mirPts(hao)); }, hp(0.68), { name: 'haori' }));
    L.push(crownLayer(110, 68, 60, 56));
    L.push(shapeLayer('skin', function (c) { smooth(c, facePts(def.face)); }, facePaint(def), { name: 'face' }));
    addLocks(L, fanLocks(110, 14, 62, 7, 1.1, {}), 'crown');
    var front = [
      { r: [66, 60], c1: [56, 130], c2: [54, 200], t: [48, 290], w: 22, taper: 0.7, tone: 0.62, strands: 3, strandFrom: 0.3 },
      { r: [76, 70], c1: [70, 140], c2: [68, 210], t: [70, 290], w: 14, taper: 0.8, tone: 0.7, strands: 2, strandFrom: 0.3 },
    ];
    addLocks(L, withMirror(front), 'front');
    var bangs = bangSet([[62, 86, -6], [74, 94, -6], [88, 92, -4], [101, 97, -2], [119, 97, 2], [132, 92, 4], [146, 94, 6], [158, 86, 6]], [104, 116, 22], { w: 21, tp: 1.6 });
    def.castLocks = bangs.concat(front);
    addLocks(L, bangs, 'bang');
    // red-and-white ribbon at the temple
    [[168, 40, 12, 7, -0.6], [166, 60, 11, 6, 0.6]].forEach(function (b) {
      L.push(shapeLayer('red', function (c) { ellipse(c, b[0], b[1], b[2], b[3], b[4]); }, function (ctx) {
        ctx.fillStyle = grey(0.5); ctx.fillRect(0, 0, W, H);
        ctx.save(); ctx.translate(b[0], b[1]); ctx.rotate(b[4]); ctx.fillStyle = grey(1); ctx.fillRect(-b[2], -1.5, b[2] * 2, 3); ctx.restore();
      }));
    });
    L.push(shapeLayer('red', function (c) { ellipse(c, 158, 50, 5, 5); }, flat(0.4)));
    def.layers = L;
    def.post = function (buf, def) {
      var R = def.ri; nose(buf, R);
      // seigaiha waves on the haori
      for (var row = 0; row < 4; row++) for (var cx = (row % 2) * 7; cx < W + 8; cx += 14) {
        var cy = 240 + row * 9, pts = [];
        for (var a = 0; a <= 12; a++) pts.push([cx + Math.cos(Math.PI + a / 12 * Math.PI) * 6.5, cy + Math.sin(Math.PI + a / 12 * Math.PI) * 5]);
        buf.line(pts, R.h1, function (x, y) { var l = buf.lab[y * W + x]; return l && def.layers[l - 1].name === 'haori' && buf.px[y * W + x] !== R.K; });
      }
    };
    return def;
  };

  // ------------------------------------------------------------------ API
  var ids = ['nagi', 'shiori', 'reika', 'mio', 'kaede', 'mizuha'];
  var expressions = ['neutral', 'happy', 'blush', 'sad', 'angry', 'surprised', 'love'];
  var defCache = {}, baseCache = {}, cache = {}, faceCache = {};
  function getDef(id) {
    if (!defCache[id]) defCache[id] = (DEFS[id] || DEFS.shiori)();
    return defCache[id];
  }
  function get(id, expr) {
    if (ids.indexOf(id) < 0) return null;
    if (expressions.indexOf(expr) < 0) expr = 'neutral';
    var key = id + ':' + expr;
    if (cache[key]) return cache[key];
    var def = getDef(id);
    if (!baseCache[id]) baseCache[id] = renderBase(def);
    var buf = drawExpression(baseCache[id], def, expr);
    cache[key] = toCanvas(buf, def);
    cache[key]._buf = buf;
    return cache[key];
  }
  function face(id, expr) {
    if (ids.indexOf(id) < 0) return null;
    if (expressions.indexOf(expr) < 0) expr = 'neutral';
    var key = id + ':' + expr;
    if (faceCache[key]) return faceCache[key];
    var src = get(id, expr), def = getDef(id), buf = src._buf;
    var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d', { willReadFrequently: true });
    PC.ditherGradient(x, 0, 0, 64, 64, def.faceBg || ['#447', '#225']);
    // 2:1 reduction of the head region, keeping line art: average colours, but keep K where lines dominate
    var sx0 = 46, sy0 = 40, img = x.getImageData(0, 0, 64, 64), d = img.data, cols = def.colors, K = def.ri.K;
    var tmp = document.createElement('canvas'); tmp.width = tmp.height = 64; var tx = tmp.getContext('2d', { willReadFrequently: true }), ti = tx.createImageData(64, 64), td = ti.data, kmask = new Uint8Array(64 * 64);
    for (var y = 0; y < 64; y++) for (var xx = 0; xx < 64; xx++) {
      var r = 0, g = 0, b = 0, n = 0, k = 0;
      for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) {
        var ci = buf.px[(sy0 + y * 2 + j) * W + sx0 + xx * 2 + i]; if (ci === 255) continue;
        var col = cols[ci]; r += col[0]; g += col[1]; b += col[2]; n++; if (ci === K) k++;
      }
      var q = (y * 64 + xx) * 4;
      if (n >= 2) { td[q] = r / n; td[q + 1] = g / n; td[q + 2] = b / n; td[q + 3] = 255; if (k >= 2) kmask[y * 64 + xx] = 1; }
    }
    tx.putImageData(ti, 0, 0);
    PC.quantize(tmp, cols, 24);
    var qd = tx.getImageData(0, 0, 64, 64).data, kc = cols[K];
    for (var p = 0; p < 64 * 64; p++) {
      var o = p * 4; if (!qd[o + 3]) continue;
      if (kmask[p]) { d[o] = kc[0]; d[o + 1] = kc[1]; d[o + 2] = kc[2]; } else { d[o] = qd[o]; d[o + 1] = qd[o + 1]; d[o + 2] = qd[o + 2]; }
    }
    x.putImageData(img, 0, 0);
    faceCache[key] = c;
    return c;
  }
  window.Portraits = {
    ids: ids, expressions: expressions, get: get, face: face,
    preload: function () { ids.forEach(function (id) { expressions.forEach(function (e) { get(id, e); face(id, e); }); }); },
    paletteSize: function (id) { var d = getDef(id); if (!d.colors) get(id, 'neutral'); return d.colors.length; },
  };
})();
