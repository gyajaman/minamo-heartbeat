// Shared PC-98 look utilities. Loaded first. Everyone may use window.PC98.
(function () {
  const BAYER4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
  ];
  function hex(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function canvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const x = c.getContext('2d');
    x.imageSmoothingEnabled = false;
    return c;
  }
  // Snap a 12-bit-ish color (PC-98 had 4096 colours: 4 bits per channel)
  function snap12(r, g, b) {
    return [Math.round(r / 17) * 17, Math.round(g / 17) * 17, Math.round(b / 17) * 17];
  }
  // Ordered-dither quantize a canvas in place to a palette (array of '#rrggbb' or [r,g,b]).
  // spread: dither strength in 0..255 units (default 32). Alpha < 128 becomes fully transparent, else opaque.
  function quantize(cnv, palette, spread) {
    spread = spread == null ? 32 : spread;
    const pal = palette.map(p => (typeof p === 'string' ? hex(p) : p));
    const ctx = cnv.getContext('2d');
    const img = ctx.getImageData(0, 0, cnv.width, cnv.height);
    const d = img.data, W = cnv.width;
    const cache = new Map();
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      if (d[i + 3] < 128) { d[i + 3] = 0; continue; }
      const x = p % W, y = (p / W) | 0;
      const t = (BAYER4[y & 3][x & 3] / 16 - 0.5) * spread;
      const r = d[i] + t, g = d[i + 1] + t, b = d[i + 2] + t;
      const key = ((r >> 2) << 14) | ((g >> 2) << 7) | (b >> 2);
      let best = cache.get(key);
      if (best === undefined) {
        let bd = 1e9; best = 0;
        for (let k = 0; k < pal.length; k++) {
          const c = pal[k];
          const dr = r - c[0], dg = g - c[1], db = b - c[2];
          const dd = dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11;
          if (dd < bd) { bd = dd; best = k; }
        }
        cache.set(key, best);
      }
      const c = pal[best];
      d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return cnv;
  }
  // Fill a rect with a 2-colour ordered dither at level 0..16 (0 = all c1, 16 = all c2)
  function ditherRect(ctx, x, y, w, h, c1, c2, level) {
    ctx.fillStyle = c1; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = c2;
    for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) {
      if (BAYER4[(y + yy) & 3][(x + xx) & 3] < level) ctx.fillRect(x + xx, y + yy, 1, 1);
    }
  }
  // Vertical dithered gradient between a list of colour stops, banded like PC-98 art.
  function ditherGradient(ctx, x, y, w, h, stops) {
    const cols = stops.map(hex);
    const img = ctx.getImageData(x, y, w, h), d = img.data;
    for (let yy = 0; yy < h; yy++) {
      const f = (yy / Math.max(1, h - 1)) * (cols.length - 1);
      const i0 = Math.min(cols.length - 2, Math.floor(f)), t = f - i0;
      for (let xx = 0; xx < w; xx++) {
        const th = (BAYER4[(y + yy) & 3][(x + xx) & 3] + 0.5) / 16;
        const c = t > th ? cols[i0 + 1] : cols[i0];
        const o = (yy * w + xx) * 4;
        d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255;
      }
    }
    ctx.putImageData(img, x, y);
  }
  // Seeded RNG (mulberry32) so procedural art is deterministic.
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  window.PC98 = { BAYER4, hex, canvas, snap12, quantize, ditherRect, ditherGradient, rng };
})();
