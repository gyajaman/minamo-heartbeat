const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const order = ['pc98.js', 'backgrounds.js', 'portraits.js', 'portrait_art.js', 'bg_art.js', 'logo_art.js', 'art_shim.js', 'ost_a.js', 'ost_b.js', 'ost_c.js', 'ost_d.js', 'audio.js', 'data_common.js', 'data_girls_a.js', 'data_girls_b.js', 'data_girls_c.js', 'data_extra_a.js', 'data_extra_b.js', 'data_extra_c.js', 'data_extra_dates.js', 'data_extra_spots.js', 'data_rivals.js', 'engine.js'];
const font = fs.readFileSync(path.join(__dirname, 'node_modules/@fontsource/dotgothic16/files/dotgothic16-latin-400-normal.woff2')).toString('base64');
let js = '';
for (const f of order) {
  const p = path.join(root, 'src', f);
  if (!fs.existsSync(p)) { console.log('missing', f); continue; }
  const src = fs.readFileSync(p, 'utf8');
  js += `<script>/* ===== ${f} ===== */\n${src.replace(/<\/script/gi, '<\\/script')}\n</script>\n`;
}
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="theme-color" content="#05050f">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Minamo">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png">
<title>Minamo Heartbeat</title>
${['16','32','64'].map(n => `<link rel="icon" type="image/png" sizes="${n}x${n}" href="data:image/png;base64,${fs.readFileSync(path.join(__dirname, '..', 'art', 'favicon' + n + '.png')).toString('base64')}">`).join('\n')}
<meta name="claude:search" content="A retro PC-98 style dating simulation game set in a flooded, cozy Tokyo of 2089. You plan weeks as a water-taxi courier, raise stats, go on salvage dives, give gifts and date six women before the Great Low Tide confession. Pixel-art portraits, dithered backgrounds and FM-synth chiptune music, in the style of 90s Japanese visual novels like Tokimeki Memorial.">
<style>@font-face{font-family:'DotGothic16';src:url(data:font/woff2;base64,${font}) format('woff2');font-display:block}</style>
</head><body><div id="boot" style="position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#05050f;color:#9ab;font:16px/1.6 monospace;text-align:center;z-index:99"><div style="color:#ff4d8d;font-size:40px;line-height:1">&#9829;</div><div style="color:#6fd3ff;margin-top:10px;letter-spacing:2px">MINAMO HEARTBEAT</div><div style="margin-top:6px">Loading&hellip;</div><div style="margin-top:4px;font-size:12px;color:#667">The first load is about 13 MB.</div></div><div id="wrap"></div>
${js}</body></html>`;
const out = process.env.OUT || process.argv[2] || path.join(root, 'index.html');
fs.writeFileSync(out, html);
console.log('wrote', out, (html.length / 1024).toFixed(0) + ' KB');
