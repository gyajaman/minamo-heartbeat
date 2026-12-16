// Usage: node validate.js ../src/data_girls_a.js [more files]
const fs = require('fs');
const vm = require('vm');
const ctx = { window: {}, console };
ctx.window = ctx;
vm.createContext(ctx);
for (const f of process.argv.slice(2)) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
const D = ctx.GAME_DATA;
if (!D) { console.error('GAME_DATA missing'); process.exit(1); }
const EXPR = ['neutral', 'happy', 'blush', 'sad', 'angry', 'surprised', 'love'];
const SPEAK = ['nagi', 'shiori', 'reika', 'mio', 'kaede', 'mizuha', 'daigo', 'me', 'ume', 'kurage'];
const BGS = ['room', 'dock', 'market', 'library', 'divepoint', 'garage', 'ginza', 'cafe', 'radio', 'rooftop', 'shrine', 'arcade', 'observatory', 'wheel', 'cinema', 'lantern', 'crossing', 'title'];
const BGM = ['title', 'town', 'date', 'night', 'festival', 'sad', 'tender', 'tension', 'ending', 'radio'];
const SFX = ['select', 'cancel', 'cursor', 'heart', 'heartdown', 'ripple', 'break', 'phone', 'coin', 'door', 'splash', 'fanfare', 'chime', 'blip'];
const FX = ['shake', 'flash', 'pinkflash', 'rain', 'norain', 'sparkle'];
const STATS = ['smarts', 'fitness', 'style', 'art', 'charm', 'stress'];
const ITEMS = 'melonpan takoyaki cake flowers book starchart tea perfume ribbon seaglass plush vinyl cassette wrench goggles omamori scarf catfood r_bottlecap r_coin r_sign r_toy r_photo r_handheld r_cassette r_camera r_compass r_musicbox r_letter r_ring r_bell r_helmet'.split(' ');
let errors = 0, warns = 0, lines = 0;
const err = (p, m) => { errors++; console.log('ERROR', p, m); };
const warn = (p, m) => { warns++; if (warns < 60) console.log('warn ', p, m); };
function text(p, t) {
  if (typeof t !== 'string' || !t.trim()) return err(p, 'empty text');
  lines++;
  if (t.length > 170) warn(p, 'text long (' + t.length + '): ' + t.slice(0, 50));
  if (/[\u{1F300}-\u{1FAFF}]/u.test(t)) err(p, 'emoji');
}
function script(p, s) {
  if (!Array.isArray(s)) return err(p, 'script not array');
  if (!s.length) err(p, 'empty script');
  s.forEach((c, i) => {
    const q = p + '[' + i + ']';
    if (!c || typeof c !== 'object') return err(q, 'bad cmd');
    const k = Object.keys(c);
    if ('n' in c) text(q, c.n);
    else if ('c' in c) { if (!SPEAK.includes(c.c)) err(q, 'bad speaker ' + c.c); text(q, c.t); if (c.e && !EXPR.includes(c.e)) err(q, 'bad expr ' + c.e); }
    else if ('show' in c) { if (!SPEAK.includes(c.show)) err(q, 'bad show'); if (c.e && !EXPR.includes(c.e)) err(q, 'bad expr ' + c.e); }
    else if ('hide' in c) { }
    else if ('bg' in c) { if (!BGS.includes(c.bg)) err(q, 'bad bg ' + c.bg); if (c.time && !['day', 'evening', 'night'].includes(c.time)) err(q, 'bad time'); }
    else if ('bgm' in c) { if (!BGM.includes(c.bgm)) err(q, 'bad bgm ' + c.bgm); }
    else if ('sfx' in c) { if (!SFX.includes(c.sfx)) err(q, 'bad sfx ' + c.sfx); }
    else if ('fx' in c) { if (!FX.includes(c.fx)) err(q, 'bad fx ' + c.fx); }
    else if ('choice' in c) {
      if (!Array.isArray(c.choice) || c.choice.length < 2) err(q, 'choice needs >=2');
      (c.choice || []).forEach((o, j) => { text(q + '.opt' + j, o.t); if (o.then) script(q + '.opt' + j, o.then); if (o.stat) Object.keys(o.stat).forEach(s => STATS.includes(s) || err(q, 'bad stat ' + s)); if (o.affs) Object.keys(o.affs).forEach(k => (D.girls || {})[k] || err(q, 'bad affs girl ' + k)); if (typeof o.t === 'string' && /\{(?!name\}|he\}|him\}|his\}|He\}|His\}|himself\}|guy\}|man\}|boy\}|son\}|SON\}|girl\})[^}]*\}/.test(o.t)) err(q, 'unknown token in ' + o.t); });
    }
    else if ('aff' in c) { if (typeof c.aff !== 'number') err(q, 'aff num'); }
    else if ('affOf' in c) { }
    else if ('stat' in c) { Object.keys(c.stat).forEach(s => STATS.includes(s) || err(q, 'bad stat ' + s)); }
    else if ('money' in c || 'stress' in c) { }
    else if ('item' in c) { if (!ITEMS.includes(c.item)) err(q, 'bad item ' + c.item); }
    else if ('flag' in c) { }
    else if ('if' in c) { if (c.then) script(q + '.then', c.then); if (c.else) script(q + '.else', c.else); }
    else err(q, 'unknown cmd ' + JSON.stringify(c).slice(0, 80));
  });
}
const strs = (p, a, min) => { if (!Array.isArray(a) || a.length < (min || 1)) return err(p, 'need string array len>=' + (min || 1)); a.forEach((t, i) => text(p + i, t)); };
for (const [id, g] of Object.entries(D.girls || {})) {
  const P = 'girls.' + id;
  ['name', 'full', 'role', 'blurb', 'stat', 'weekday', 'color', 'endingTitle'].forEach(k => g[k] || err(P, 'missing ' + k));
  script(P + '.meet', g.meet);
  if (!Array.isArray(g.talk) || g.talk.length !== 5) err(P, 'talk must have 5 tiers'); else g.talk.forEach((t, i) => { if (t.length < 5) warn(P, 'talk tier ' + i + ' only ' + t.length); t.forEach((s, j) => script(P + '.talk' + i + '.' + j, s)); });
  (g.weekdayTalk || []).forEach((s, j) => script(P + '.weekdayTalk' + j, s));
  const gf = g.gifts || {}; ['love', 'like', 'dislike'].forEach(k => (gf[k] || []).forEach(it => ITEMS.includes(it) || err(P, 'bad gift item ' + it)));
  ['love', 'like', 'neutral', 'dislike', 'birthday'].forEach(k => strs(P + '.gifts.lines.' + k, (gf.lines || {})[k]));
  const d = g.dates || {};
  Object.keys(d.spots || {}).forEach(s => BGS.includes(s) || err(P, 'bad spot ' + s));
  ['2', '1', '0', '-1', '-2'].forEach(k => strs(P + '.dates.arrive.' + k, (d.arrive || {})[k]));
  if (!d.questions || d.questions.length < 10) err(P, 'need >=10 questions');
  (d.questions || []).forEach((q, i) => { text(P + '.q' + i, q.q); (q.a || []).forEach((a, j) => { text(P + '.q' + i + 'a' + j, a.t); text(P + '.q' + i + 'r' + j, a.r); if (a.re && !EXPR.includes(a.re)) err(P, 'bad re expr'); }); });
  ['great', 'good', 'bad'].forEach(k => strs(P + '.dates.end.' + k, (d.end || {})[k]));
  Object.entries(d.spotScenes || {}).forEach(([sp, arr]) => { BGS.includes(sp) || err(P, 'bad spotScene spot ' + sp); (arr || []).forEach((s, j) => script(P + '.spot.' + sp + j, s)); });
  ['hello', 'accept', 'decline', 'chat'].forEach(k => strs(P + '.phone.' + k, (g.phone || {})[k]));
  ['accept', 'decline'].forEach(k => strs(P + '.invite.' + k, (g.invite || {})[k]));
  if (!g.events || g.events.length < 6) err(P, 'need >=6 events');
  (g.events || []).forEach(e => { if (!e.id || !e.where) err(P, 'event missing id/where'); script(P + '.' + e.id, e.script); });
  ['lantern', 'race', 'christmas', 'newyear', 'valentine'].forEach(k => script(P + '.fest.' + k, (g.fest || {})[k]));
  script(P + '.ripple', g.ripple); text(P + '.rumor', g.rumor); script(P + '.confess', g.confess); script(P + '.friendEnd', g.friendEnd);
}
(D.rivals || []).forEach(r => { (r.pair || []).forEach(k => (D.girls || {})[k] || err('rival ' + r.id, 'bad pair ' + k)); (BGS.includes(r.where) || r.where === 'any') || err('rival ' + r.id, 'bad where ' + r.where); script('rival.' + r.id, r.script); JSON.stringify(r.script).includes('affs') || err('rival ' + r.id, 'no affs choice'); });
const C = D.common;
if (C) {
  ['prologue', 'tutorial', 'lowTide', 'soloEnd', 'sick', 'exhausted', 'newGamePlus', 'mizuhaHint'].forEach(k => script('common.' + k, C[k]));
  (C.weekdayEvents || []).forEach(e => script('common.wd.' + e.id, e.script));
  (C.radio || []).forEach((s, i) => script('common.radio' + i, s));
  ['lantern', 'race', 'christmas', 'newyear', 'valentine'].forEach(k => script('common.festAlone.' + k, (C.festAlone || {})[k]));
}
console.log(`\n${errors} errors, ${warns} warnings, ${lines} text lines`);
process.exit(errors ? 1 : 0);
