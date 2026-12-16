(function () {
  const ART = window.PORTRAIT_ART || {};
  const FALL = { love: ['blush', 'happy'], blush: ['love', 'happy'], surprised: ['blush'], angry: ['sad'], sad: ['neutral'], happy: ['neutral'] };
  const canv = {};
  function load(url) { return new Promise(r => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(im, 0, 0); r(c); }; im.onerror = () => r(null); im.src = url; }); }
  const jobs = [];
  for (const g in ART) for (const kind in ART[g]) for (const e in ART[g][kind]) jobs.push(load(ART[g][kind][e]).then(c => { (canv[g] = canv[g] || {}); (canv[g][kind] = canv[g][kind] || {})[e] = c; }));
  function pick(g, kind, e) {
    const set = canv[g] && canv[g][kind]; if (!set) return null;
    if (set[e]) return set[e];
    for (const f of (FALL[e] || [])) if (set[f]) return set[f];
    return set.neutral || Object.values(set)[0] || null;
  }
  const BG = window.BG_ART || {}, bgc = {}, bgDerived = {};
  for (const id in BG) for (const t in BG[id]) jobs.push(load(BG[id][t]).then(c => { (bgc[id] = bgc[id] || {})[t] = c; }));
  function tint(src, time) {
    const c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
    const x = c.getContext('2d'); x.drawImage(src, 0, 0);
    x.globalCompositeOperation = 'multiply';
    x.fillStyle = time === 'night' ? 'rgb(70,80,150)' : time === 'evening' ? 'rgb(255,170,130)' : 'rgb(255,255,255)';
    x.fillRect(0, 0, c.width, c.height);
    if (time === 'evening') { x.globalCompositeOperation = 'soft-light'; x.fillStyle = 'rgba(255,120,60,0.35)'; x.fillRect(0, 0, c.width, c.height); }
    x.globalCompositeOperation = 'source-over';
    try { if (window.PC98) PC98.quantize(c, quantPal(src), 20); } catch (e) { }
    return c;
  }
  function quantPal(src) {
    // 16-colour palette sampled from the source image, shifted by the tint later through quantize's nearest match
    const x = src.getContext('2d'), d = x.getImageData(0, 0, src.width, src.height).data, seen = new Map();
    for (let i = 0; i < d.length; i += 4 * 97) { const k = (d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | (d[i + 2] >> 4); seen.set(k, (seen.get(k) || 0) + 1); }
    return [...seen.entries()].sort((a, b) => b[1] - a[1]).slice(0, 24).map(([k]) => [((k >> 8) & 15) * 17, ((k >> 4) & 15) * 17, (k & 15) * 17]).map(c => c).concat([[0, 0, 34], [17, 17, 51], [255, 221, 136]]);
  }
  function pickBg(id, time) {
    const set = bgc[id]; if (!set) return null;
    if (set[time]) return set[time];
    const key = id + '/' + time; if (bgDerived[key]) return bgDerived[key];
    const base = set.day || set.evening || set.night;
    return (bgDerived[key] = time === 'day' ? base : tint(base, time));
  }
  window.hasArtBg = id => !!(bgc[id] && Object.keys(bgc[id]).length);
  window.ART_READY = Promise.all(jobs).then(() => {
    const B = window.Backgrounds;
    if (B) { const ogb = B.get.bind(B); B.get = (id, time, season) => pickBg(id, time || 'day') || ogb(id, time, season); }
    const P = window.Portraits; if (!P) return;
    const og = P.get.bind(P), of = P.face && P.face.bind(P);
    P.get = (g, e) => pick(g, 'port', e || 'neutral') || og(g, e);
    if (of) P.face = (g, e) => pick(g, 'face', e || 'neutral') || of(g, e);
  });
})();
