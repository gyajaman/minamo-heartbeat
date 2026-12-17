(function () {
'use strict';
// ============================================================ CONSTANTS
const W = 640, H = 400, VH = 272;
const VR = { x: 12, y: 12, w: 440, h: 252 }; // picture window
const PX = 462, PW = 166; // right panel
const GIRLS = ['nagi', 'shiori', 'reika', 'mio', 'kaede', 'mizuha'];
const STATS = ['smarts', 'fitness', 'style', 'art', 'charm'];
const STATN = { smarts: 'Smarts', fitness: 'Fitness', style: 'Style', art: 'Art', charm: 'Charm' };
const MON = ['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR'];
const MONL = ['April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March'];
const TIERN = ['Acquaintance', 'Friend', 'Close', 'Crush', 'In Love'];
const OUTDOOR = ['dock', 'market', 'divepoint', 'ginza', 'rooftop', 'shrine', 'wheel', 'lantern'];
const LOCS = {
  dock: { name: 'Otter Express Pier', act: 'shift', actName: 'Pick up an extra shift' },
  market: { name: 'Floating Market', act: 'shop', actName: 'Browse the stalls' },
  library: { name: 'Floating Library', act: 'read', actName: 'Read for a while' },
  divepoint: { name: 'Sunken Street', act: 'dive', actName: 'Salvage dive' },
  garage: { name: 'Fujimura Garage', act: 'tinker', actName: 'Help out with repairs' },
  ginza: { name: 'Upper Ginza', act: 'window', actName: 'Window-shop (-1000 yen)' },
  cafe: { name: 'Cafe Kurage', act: 'coffee', actName: 'Order coffee (-600 yen)' },
  radio: { name: 'Radio Tower', act: 'listen', actName: 'Listen to Radio Minamo' },
  rooftop: { name: 'Rooftop Gardens', act: 'garden', actName: 'Lend a hand in the garden' },
  shrine: { name: 'Sunken Shrine', act: 'pray', actName: 'Draw a fortune (100 yen)' },
  arcade: { name: 'Drowned Arcade', act: 'play', actName: 'Play a cabinet (500 yen)' },
};
const SPOTS = {
  market: { name: 'Floating Market', cost: 1000 }, observatory: { name: 'Sea Window Observatory', cost: 2500 },
  wheel: { name: 'Drowned Ferris Wheel', cost: 1500 }, cinema: { name: 'Floating Cinema', cost: 1800 },
  arcade: { name: 'Drowned Arcade', cost: 1000 }, rooftop: { name: 'Rooftop Gardens', cost: 500 },
  shrine: { name: 'Sunken Shrine', cost: 300 }, ginza: { name: 'Upper Ginza', cost: 4000 },
  divepoint: { name: 'Sunken Street', cost: 800 },
};
const ACTS = {
  deliver: { name: 'Courier Shifts', bg: 'dock', gain: { charm: 2 }, money: 7000, stress: 12, desc: '+7000 yen, Charm +2' },
  study: { name: 'Study at the Library', bg: 'library', gain: { smarts: 8 }, stress: 9, desc: 'Smarts +8' },
  swim: { name: 'Swim and Dive Training', bg: 'divepoint', gain: { fitness: 8 }, stress: 11, desc: 'Fitness +8' },
  ginza: { name: 'Grooming in Upper Ginza', bg: 'ginza', gain: { style: 7 }, money: -3000, stress: 6, desc: 'Style +7, -3000 yen' },
  create: { name: 'Rooftop Sketching and Busking', bg: 'rooftop', gain: { art: 8 }, stress: 7, desc: 'Art +8' },
  market: { name: 'Night Market and Garages', bg: 'market', gain: { charm: 7 }, money: -1000, stress: 6, desc: 'Charm +7, -1000 yen' },
  rest: { name: 'Rest at Home', bg: 'room', gain: {}, stress: -30, desc: 'Stress -30' },
};
const ITEMS = {
  melonpan: ['Melon Bread', 600], takoyaki: ['Takoyaki Boat', 800], cake: ['Strawberry Shortcake', 1500],
  flowers: ['Rooftop Bouquet', 3000], book: ['Paperback Mystery', 1200], starchart: ['Star Chart', 2500],
  tea: ['Fine Tea Tin', 3500], perfume: ['Upper Ginza Perfume', 9000], ribbon: ['Silk Ribbon', 2000],
  seaglass: ['Sea-glass Necklace', 6000], plush: ['Jellyfish Plush', 2500], vinyl: ['Vintage Vinyl', 5000],
  cassette: ['Blank Cassettes', 900], wrench: ['Titanium Wrench Set', 7000], goggles: ['Pro Dive Goggles', 6500],
  omamori: ['Omamori Charm', 1000], scarf: ['Hand-knit Scarf', 3500], catfood: ['Gourmet Cat Treats', 700],
};
const USABLE = {
  energy: ['Energy Drink', 800, { stress: -20 }, 'Stress -20'],
  magazine: ['Fashion Magazine', 1500, { style: 4 }, 'Style +4'],
  encyclopedia: ['Pre-flood Encyclopedia', 1500, { smarts: 4 }, 'Smarts +4'],
  protein: ['Protein Bars', 1500, { fitness: 4 }, 'Fitness +4'],
  sketchbook: ['Sketchbook', 1500, { art: 4 }, 'Art +4'],
  jokebook: ['Joke Book', 1500, { charm: 4 }, 'Charm +4'],
};
const RELICS = {
  r_bottlecap: ['Old Bottle Cap', 'c', 'A crown cap from a cola that stopped existing before you were born.'],
  r_coin: ['500-Yen Coin', 'c', 'Still technically legal tender. Nobody will take it.'],
  r_sign: ['Neon Sign Letter', 'c', 'A glass letter "K" from a sign. Kissaten? Karaoke? Kingdom?'],
  r_toy: ['Tin Robot Toy', 'c', 'Wind-up key rusted solid. He still looks ready for battle.'],
  r_photo: ['Faded Photograph', 'r', 'Strangers on a dry street, squinting into a summer that is gone.'],
  r_handheld: ['Pre-flood Handheld Console', 'r', 'Four AA batteries and a dream. A cartridge is still inside.'],
  r_cassette: ["City Pop Mixtape '86", 'r', 'Hand-written label: "for driving to the sea". The sea came to them.'],
  r_camera: ['Waterlogged Film Camera', 'r', 'There is film inside. Whatever it saw is still in there.'],
  r_compass: ['Brass Compass', 'r', 'Points north stubbornly, as if nothing ever changed.'],
  r_musicbox: ['Music Box', 'r', 'Wind it and it plays four notes of a song nobody can name.'],
  r_letter: ['Sealed Love Letter', 'l', 'Wax-sealed, never delivered. The ink inside survived. Do not open it.'],
  r_ring: ['Pearl Ring', 'l', 'The sea made the pearl twice: once in an oyster, once in a drawer.'],
  r_bell: ['Shrine Bell', 'l', 'It rings under water. People say you can hear it at the Low Tide.'],
  r_helmet: ['Old Diving Helmet', 'l', 'Copper, dented, initials scratched inside: K.K.'],
};
const FESTS = { 18: 'lantern', 30: 'race', 36: 'christmas', 37: 'newyear', 42: 'valentine' };
const FESTN = { lantern: 'Lantern Float', race: 'Canal Cup', christmas: 'Christmas Eve in Upper Ginza', newyear: 'New Year at the Sunken Shrine', valentine: "Valentine's Day" };
const FESTBG = { lantern: ['lantern', 'night'], race: ['dock', 'day'], christmas: ['ginza', 'night'], newyear: ['shrine', 'night'], valentine: ['room', 'evening'] };
const SPEAKN = { me: null, daigo: 'Daigo', ume: 'Granny Ume', kurage: 'DJ Kurage' };

const ACH = {
  first_meet: ['First Contact', 'Meet someone new in the drowned city.'],
  all_met: ['Full Manifest', 'Meet all five regulars in one year.'],
  first_date: ['Rendezvous', 'Go on your first date.'],
  great_date: ['Perfect Tide', 'Have a flawless date.'],
  dates10: ['Regular', 'Go on 10 dates in one year.'],
  gift_love: ['Exactly Right', 'Give a gift she loves.'],
  birthday: ['Remembered', 'Give a gift on her birthday week.'],
  diver: ['Bottom Feeder', 'Make 10 salvage dives in one year.'],
  legend: ['Deep Luck', 'Salvage a legendary relic.'],
  museum: ['Curator', 'Complete the Relic Museum.'],
  rich: ['Otter Tycoon', 'Hold 100,000 yen at once.'],
  scholar: ['Specialist', 'Raise any stat to 150.'],
  renaissance: ['Renaissance Courier', 'Raise all five stats to 100.'],
  shipwreck: ['Shipwreck', 'Let a ripple break.'],
  festivals: ['Festival Season', 'Attend all four invitation festivals with a date in one year.'],
  streak7: ['Tide Watcher', 'Check the Tide Fortune 7 days in a row.'],
  ng: ['Second Year', 'Begin another year in the drowned city.'],
  end_nagi: ['Surfacing', "Reach Nagi's ending."], end_shiori: ['Final Chapter', "Reach Shiori's ending."],
  end_reika: ['Below the Wall', "Reach Reika's ending."], end_mio: ['On Air', "Reach Mio's ending."],
  end_kaede: ['Full Throttle', "Reach Kaede's ending."], end_mizuha: ['The Ledger', "Reach Mizuha's ending."],
  end_solo: ['Otter Express Forever', 'Reach the solo ending.'],
  end_friend: ['Still Friends', 'Reach a friendship ending.'],
};

// ============================================================ UTIL
const $ = (s, r) => (r || document).querySelector(s);
let GEN = 0;
const sleep = ms => { const g = GEN; return new Promise(r => setTimeout(() => { if (g === GEN) r(); }, ms)); };
const rand = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const yen = n => (n < 0 ? '-' : '') + Math.abs(n).toLocaleString('en-US') + ' yen';
const todayStr = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const DATA = () => window.GAME_DATA || { girls: {}, common: {} };
const G = id => DATA().girls[id];
const COMMON = () => DATA().common || {};
const A98 = () => window.Audio98;
function music(id) { try { A98() && A98().play(id); } catch (e) { } }
function snd(id) { try { A98() && A98().sfx(id); } catch (e) { } }
function weekInfo(w) {
  const m = Math.floor((w - 1) / 4), wk = (w - 1) % 4 + 1;
  const season = w <= 8 ? 'spring' : w <= 20 ? 'summer' : w <= 32 ? 'autumn' : 'winter';
  return { m, wk, season, mon: MON[m], monl: MONL[m], year: m < 9 ? 2089 : 2090 };
}
function birthdayWeek(b) { if (!b) return -1; const m = (b[0] - 4 + 12) % 12; return m * 4 + Math.min(4, Math.ceil(b[1] / 7.75)); }
function heartSVG(fill, color) {
  const px = ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'];
  let r = '';
  px.forEach((row, y) => [...row].forEach((c, x) => { if (c === 'X') { const on = x / 7 < fill; r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${on ? color : '#334'}"/>`; } }));
  return `<svg class="hrt" viewBox="0 0 7 6" shape-rendering="crispEdges">${r}</svg>`;
}
function hearts(aff, color) { let s = ''; for (let i = 0; i < 5; i++) s += heartSVG(clamp((aff - i * 20) / 20, 0, 1), color || '#ff5c8a'); return `<span class="hearts">${s}</span>`; }

// ============================================================ PERSISTENCE
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } },
};
const META_KEY = 'minamo_meta_v1';
let META = Object.assign({ endings: {}, relics: {}, memories: {}, ach: {}, runs: 0, started: 0, streak: 0, lastDay: null, fortune: null, mizuha: false, settings: { speed: 2, music: 0.5, sfx: 0.6, muted: false } }, LS.get(META_KEY, {}));
function saveMeta() { LS.set(META_KEY, META); }
let S = null; // run state

// ============================================================ STYLE + DOM
const CSS = `
html,body{margin:0;height:100%;background:#000;overflow:hidden;touch-action:manipulation;overscroll-behavior:none}
:root{--sat:env(safe-area-inset-top,0px);--sab:env(safe-area-inset-bottom,0px);--sal:env(safe-area-inset-left,0px);--sar:env(safe-area-inset-right,0px)}
#wrap{position:fixed;inset:0;overflow:hidden;background:#05050f}
#mobtip{position:absolute;left:0;right:0;display:none;text-align:center;color:#9ab;font-family:'DotGothic16',monospace;font-size:14px;line-height:20px;padding:0 18px}
#mobtip b{color:#ffd36f;font-weight:normal}
#fsbtn{position:absolute;display:none;font-family:'DotGothic16',monospace;font-size:13px;line-height:16px;color:#fff;background:#0a0a3a;border:2px solid #6fd3ff;padding:6px 8px;cursor:pointer;text-align:center;z-index:5}
#screen{position:absolute;left:0;top:0;flex-shrink:0;width:640px;height:400px;transform-origin:0 0;overflow:hidden;background:#000;font-family:'DotGothic16','MS Gothic','Osaka',monospace;font-size:16px;line-height:20px;color:#fff;user-select:none;-webkit-user-select:none;cursor:default}
#screen canvas,#screen img.px{image-rendering:pixelated;image-rendering:crisp-edges}
#view{position:absolute;left:0;top:0;width:640px;height:400px}
.win{position:absolute;background:#0a0a3a;border:2px solid #fff;box-shadow:inset 0 0 0 2px #0a0a3a,inset 0 0 0 4px #6fd3ff,3px 3px 0 #000;padding:8px 10px;box-sizing:border-box}
.win.pink{box-shadow:inset 0 0 0 2px #0a0a3a,inset 0 0 0 4px #ff7fb0,3px 3px 0 #000}
#textbox{left:8px;top:276px;width:624px;height:118px;padding:12px 16px 8px 16px;display:none}
#textbox.withface{padding-left:96px}
#tface{position:absolute;left:14px;top:22px;width:64px;height:64px;border:2px solid #fff;display:none}
#namebox{position:absolute;left:16px;top:256px;padding:1px 10px;height:24px;line-height:20px;display:none;background:#0a0a3a;border:2px solid #fff;z-index:3}
#text{white-space:pre-wrap;word-break:break-word;height:60px;overflow:hidden}
#tnext{position:absolute;right:14px;bottom:6px;color:#6fd3ff;animation:blink .8s steps(2) infinite;display:none}
#tbtns{position:absolute;right:10px;bottom:6px;display:flex;gap:4px}
#tnext{right:196px !important}
#tbtns span{font-size:12px;line-height:14px;padding:1px 5px;background:#0a0a3a;border:1px solid #6fd3ff;color:#6fd3ff;cursor:pointer}
#tbtns span.on{background:#6fd3ff;color:#0a0a3a}
@keyframes blink{50%{opacity:0}}
.menu{z-index:10;overscroll-behavior:contain}
.menu.scrolly{overflow-y:auto}
.menu.scrolly .mtitle{position:sticky;top:-8px;margin-top:-8px;padding-top:8px;background:#0a0a3a;z-index:1}
.menu.scrolly .mdesc{position:sticky;bottom:-8px;margin-bottom:-8px;padding-bottom:8px;background:#0a0a3a;z-index:1}
.scroll,.panel{overscroll-behavior:contain}
.menu .mi{padding:1px 6px 1px 18px;position:relative;cursor:pointer;white-space:nowrap}
.menu .mi.sel{background:#6fd3ff;color:#0a0a3a}
.menu .mi.sel:before{content:'';position:absolute;left:5px;top:5px;border:5px solid transparent;border-left:7px solid #0a0a3a}
.menu .mi.dis{color:#667}
.menu.side{max-height:166px;overflow-y:auto;padding:6px 6px}
.menu.side .mi{white-space:normal;line-height:18px}
.menu.side::-webkit-scrollbar{width:4px}.menu.side::-webkit-scrollbar-thumb{background:#6fd3ff}
.menu.side .mdesc{display:none}
.menu .mi.dis.sel{background:#445;color:#99a}
.menu .mi{display:flex;align-items:flex-start}
.menu .mi .lab{flex:1 1 auto;min-width:0;white-space:normal;overflow-wrap:anywhere}
.menu .mi .hint{flex:0 0 auto;margin-left:12px;white-space:nowrap;color:#ffd36f}
.menu .mi.sel .hint{color:#0a0a3a}
.menu .mtitle{color:#ffd36f;margin-bottom:4px;border-bottom:1px dashed #6fd3ff;padding-bottom:3px}
.menu .mdesc{color:#9ab;font-size:12px;line-height:15px;margin-top:5px;border-top:1px dashed #445;padding-top:4px;min-height:15px;white-space:normal}
#hud{position:absolute;left:462px;top:12px;width:166px;height:76px;display:none;z-index:4;font-size:14px;line-height:17px;padding:4px 8px;box-sizing:border-box}
#hud .bar{width:96px;height:7px}
#hud b{color:#ffd36f;font-weight:normal}
#hudr{position:absolute;right:6px;top:6px;display:none !important;z-index:4;font-size:14px;line-height:16px;padding:4px 8px;text-align:right}
.hrt{width:14px;height:12px;margin-right:1px;vertical-align:-1px}
.hearts{white-space:nowrap}
#toasts{position:absolute;left:12px;width:440px;top:30px;display:flex;flex-direction:column;align-items:center;gap:3px;z-index:40;pointer-events:none}
.toast{background:#0a0a3a;border:2px solid #ffd36f;padding:2px 10px;font-size:14px;animation:tin .25s steps(3),tout .4s steps(3) 1.9s forwards}
.toast.pink{border-color:#ff7fb0}.toast.blue{border-color:#6fd3ff}
@keyframes tin{from{transform:translateY(-8px);opacity:0}}@keyframes tout{to{opacity:0}}
#fade{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:30}
.panel{position:absolute;inset:0;background:#0a0a3a;z-index:20;padding:10px 14px;box-sizing:border-box;overflow:hidden}
.panel h2{margin:0 0 6px 0;font-size:18px;font-weight:normal;color:#ffd36f;border-bottom:2px solid #6fd3ff;padding-bottom:3px}
.panel .close{position:absolute;right:12px;top:8px;color:#6fd3ff;cursor:pointer}
.tabs{display:flex;gap:4px;margin-bottom:6px}.tabs span{padding:0 8px;border:1px solid #6fd3ff;color:#6fd3ff;cursor:pointer}.tabs span.on{background:#6fd3ff;color:#0a0a3a}
.bar{height:10px;background:#223;border:1px solid #6fd3ff;position:relative;display:inline-block;width:220px;vertical-align:middle}
.bar i{position:absolute;left:0;top:0;bottom:0;background:repeating-linear-gradient(90deg,#6fd3ff 0 3px,#3a8fbf 3px 4px)}
.bar.red i{background:repeating-linear-gradient(90deg,#ff6f7f 0 3px,#bf3a4a 3px 4px)}
.row{display:flex;align-items:center;gap:8px;margin:3px 0}
.lbl{width:80px;color:#9cf}
.gcard{display:flex;gap:8px;border:1px solid #445;padding:4px;margin-bottom:4px;font-size:13px;line-height:16px}
.gcard img{width:64px;height:64px;border:1px solid #fff;flex:none}
.small{font-size:12px;line-height:15px;color:#9ab}
.gold{color:#ffd36f}.cyan{color:#6fd3ff}.pinkc{color:#ff7fb0}.dim{color:#667}
.scroll{overflow-y:auto;height:330px;padding-right:6px}
.scroll::-webkit-scrollbar{width:6px}.scroll::-webkit-scrollbar-thumb{background:#6fd3ff}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:4px}
.cell{border:1px solid #445;padding:3px 6px;font-size:13px;line-height:16px}
.cell.got{border-color:#6fd3ff}
.btn{display:inline-block;border:2px solid #fff;padding:2px 12px;background:#0a0a3a;cursor:pointer;margin:4px}
.btn:hover,.btn.sel{background:#6fd3ff;color:#0a0a3a}
.nament .nfield{display:inline-block;min-width:240px;font-size:22px;line-height:30px;background:#000;border:2px solid #6fd3ff;padding:2px 10px;margin-bottom:8px;letter-spacing:2px;white-space:pre}
.nament .nfield.fresh{color:#ffd36f}
.nament .ncur{animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.nament .nrow{display:flex;justify-content:center;gap:4px;margin-bottom:4px}
.nament .nk{display:inline-block;width:44px;height:32px;line-height:32px;font-size:18px;background:#1a1a5a;border:2px solid #6fd3ff;box-sizing:border-box;cursor:pointer;user-select:none}
.nament .nk:hover,.nament .nk:active{background:#6fd3ff;color:#0a0a3a}
.nament .nk.wide{width:110px;font-size:16px}
.nament .nk.ok{border-color:#ffd36f;color:#ffd36f}
.nament .nk.ok:hover,.nament .nk.ok:active{background:#ffd36f;color:#0a0a3a}
.nament .nbot{margin-top:6px;margin-bottom:0}
.mg{position:absolute;left:32px;top:70px;width:400px;height:150px;z-index:25}
.mgbar{position:relative;height:24px;margin:14px 0 8px;background:#123;border:2px solid #fff;overflow:hidden}
.mgbar .zone{position:absolute;top:0;bottom:0;background:#2a6a8a}
.mgbar .gz{position:absolute;top:0;bottom:0;background:#ffd36f}
.mgbar .needle{position:absolute;top:-2px;bottom:-2px;width:4px;background:#ff5c8a;box-shadow:0 0 0 1px #000}
#screen.cg #hud,#screen.cg #idle,#screen.cg #hint,#screen.cg #textbox,#screen.cg #namebox,#screen.cg #toasts{visibility:hidden}
#screen.cg.cgtext #textbox,#screen.cg.cgtext #namebox{visibility:visible}
#screen.cg.cgtext #textbox{opacity:.92}
#hint{position:absolute;left:8px;top:276px;width:624px;height:118px;box-sizing:border-box;padding:14px 18px;color:#9ab;font-size:14px;line-height:20px;display:none;z-index:2}
#idle{position:absolute;left:462px;top:98px;width:166px;height:166px;z-index:3;display:none;text-align:center;font-size:13px;line-height:16px;color:#6fd3ff;box-sizing:border-box;padding:8px}
#idle img{width:64px;height:64px;border:2px solid #fff;margin:4px auto;display:block}
#title-ui{position:absolute;inset:0;z-index:5;display:none}
.logo{position:absolute;left:0;right:0;top:34px;text-align:center}
.logo .l1{font-size:40px;line-height:44px;color:#fff;letter-spacing:4px;text-shadow:3px 3px 0 #ff5c8a,-2px -2px 0 #1a1a6a,0 0 0 #000}
.logo .l2{font-size:18px;color:#ffd36f;letter-spacing:6px;margin-top:6px;text-shadow:2px 2px 0 #000}
.cast{position:absolute;bottom:10px;left:0;right:0;display:flex;justify-content:center;gap:8px}
.cast img{width:56px;height:56px;border:2px solid #fff;box-shadow:2px 2px 0 #000}
.lockface{width:56px;height:56px;border:2px solid #445;box-shadow:2px 2px 0 #000;background:repeating-linear-gradient(45deg,#0a0a3a 0 4px,#14145a 4px 8px);color:#6fd3ff;font-size:30px;line-height:56px;text-align:center}
.credits{position:absolute;inset:0;z-index:30;background:#000;display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center}
.shake{animation:shk .35s steps(6)}@keyframes shk{0%,100%{translate:0 0}20%{translate:-6px 2px}40%{translate:5px -3px}60%{translate:-4px 3px}80%{translate:3px -2px}}
.mood{position:absolute;left:20px;top:20px;z-index:6;padding:4px 8px;font-size:13px}
`;
let screen, view, vctx, textbox, namebox, textEl, tnext, tface, hud, hudr, toasts, fadeEl, layer;
function buildDOM() {
  const boot = document.getElementById('boot'); if (boot) boot.remove();
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  let wrap = $('#wrap'); if (!wrap) { wrap = el('div'); wrap.id = 'wrap'; document.body.appendChild(wrap); }
  screen = el('div'); screen.id = 'screen'; wrap.appendChild(screen);
  view = el('canvas'); view.id = 'view'; view.width = W; view.height = H; screen.appendChild(view);
  vctx = view.getContext('2d'); vctx.imageSmoothingEnabled = false;
  hud = el('div', 'win'); hud.id = 'hud'; screen.appendChild(hud);
  hudr = el('div', 'win'); hudr.id = 'hudr'; screen.appendChild(hudr);
  namebox = el('div'); namebox.id = 'namebox'; screen.appendChild(namebox);
  textbox = el('div', 'win'); textbox.id = 'textbox'; screen.appendChild(textbox);
  tface = el('img', 'px'); tface.id = 'tface'; textbox.appendChild(tface);
  textEl = el('div'); textEl.id = 'text'; textbox.appendChild(textEl);
  tnext = el('div', null, '&#9660;'); tnext.id = 'tnext'; textbox.appendChild(tnext);
  const tb = el('div'); tb.id = 'tbtns';
  tb.innerHTML = '<span data-b="menu">MENU</span><span data-b="log">LOG</span><span data-b="auto">AUTO</span><span data-b="skip">SKIP</span>';
  textbox.appendChild(tb);
  tb.addEventListener('click', e => { e.stopPropagation(); const b = e.target.dataset.b; if (b === 'menu') quickMenu(); if (b === 'log') showLog(); if (b === 'auto') { TXT.auto = !TXT.auto; e.target.classList.toggle('on', TXT.auto); if (TXT.auto) TXT.advance && TXT.done && TXT.advance(); } if (b === 'skip') { TXT.skip = !TXT.skip; e.target.classList.toggle('on', TXT.skip); if (TXT.skip && TXT.advance) TXT.advance(true); } });
  const idle = el('div', 'win'); idle.id = 'idle'; screen.appendChild(idle);
  const hint = el('div', 'win'); hint.id = 'hint'; screen.appendChild(hint);
  layer = el('div'); layer.style.cssText = 'position:absolute;inset:0;z-index:10;pointer-events:none'; screen.appendChild(layer);
  toasts = el('div'); toasts.id = 'toasts'; screen.appendChild(toasts);
  fadeEl = el('div'); fadeEl.id = 'fade'; screen.appendChild(fadeEl);
  const tip = el('div'); tip.id = 'mobtip'; wrap.appendChild(tip);
  const fsb = el('div'); fsb.id = 'fsbtn'; wrap.appendChild(fsb);
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const touch = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
  const standalone = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true;
  const canFS = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
  const isFS = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  fsb.innerHTML = canFS ? '&#9974;<br>Full<br>screen' : 'Full<br>screen?';
  fsb.addEventListener('click', e => {
    e.stopPropagation();
    if (canFS) {
      const de = document.documentElement, rq = de.requestFullscreen || de.webkitRequestFullscreen;
      try { const pr = rq.call(de, { navigationUI: 'hide' }); if (pr && pr.then) pr.then(() => { try { const so = window.screen.orientation; so && so.lock && so.lock('landscape').catch(() => { }); } catch (err) { } }).catch(() => { }); } catch (err) { }
    } else alert(isIOS ? 'iPhone and iPad browsers cannot hide their toolbars for a web page.\n\nFor a full-screen game: tap Share, then "Add to Home Screen", and open Minamo Heartbeat from your home screen.' : 'Use your browser menu: "Install app" or "Add to Home screen", then open the game from there for full screen.');
  });
  const fit = () => {
    const vv = window.visualViewport, vw = vv ? vv.width : innerWidth, vh = vv ? vv.height : innerHeight;
    const cs = getComputedStyle(document.documentElement), sa = k => parseFloat(cs.getPropertyValue('--sa' + k)) || 0;
    const L = sa('l'), Rr = sa('r'), T = sa('t'), B = sa('b'), aw = vw - L - Rr, ah = vh - T - B;
    let s = Math.min(aw / W, ah / H); if (s >= 1) s = Math.max(1, Math.floor(s * 4) / 4);
    const gw = W * s, gh = H * s, portrait = vh > vw * 1.1;
    const x = L + (aw - gw) / 2, y = portrait ? T + Math.max(10, Math.min((ah - gh) / 2, ah * 0.12)) : T + (ah - gh) / 2;
    screen.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px) scale(${s})`;
    if (portrait && touch) {
      tip.style.display = 'block'; tip.style.top = Math.round(y + gh + 18) + 'px';
      tip.innerHTML = '<b>Turn your phone sideways</b> for a bigger screen.' + (standalone ? '' : isIOS ? '<br><br>For full screen with no browser bars: tap Share, then <b>Add to Home Screen</b>, and play from your home screen.' : '<br><br>For full screen: turn sideways and tap <b>Full screen</b>, or use <b>Install app</b> in your browser menu.');
    } else tip.style.display = 'none';
    const side = vw - L - Rr - gw;
    if (touch && !portrait && !standalone && !isFS() && side >= 90) { fsb.style.display = 'block'; fsb.style.right = Math.round(Rr + 6) + 'px'; fsb.style.bottom = Math.round(B + 8) + 'px'; }
    else fsb.style.display = 'none';
  };
  addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 150));
  if (window.visualViewport) visualViewport.addEventListener('resize', fit);
  document.addEventListener('fullscreenchange', fit); document.addEventListener('webkitfullscreenchange', fit);
  fit();
  if ('serviceWorker' in navigator && location.protocol === 'https:' && /github\.io$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => { });
  textbox.addEventListener('click', () => TXT.advance && TXT.advance());
  view.addEventListener('click', () => TXT.advance && TXT.advance());
  addEventListener('keydown', onKey);
  addEventListener('keyup', e => { if (e.key === 'Control') TXT.ctrl = false; });
  const unlock = () => { try { A98() && A98().init(); applyAudioSettings(); } catch (e) { } };
  addEventListener('pointerdown', unlock, { once: false }); addEventListener('keydown', unlock, { once: false });
}
function applyAudioSettings() { const a = A98(); if (!a) return; try { a.setVolume(META.settings.music, META.settings.sfx); a.muted = !!META.settings.muted; } catch (e) { } }

// ============================================================ RENDERER
const R = { bg: null, bgKey: '', port: null, portKey: '', rain: false, sparkle: 0, trans: null, frame: null, next: null, tmp: null, drops: [], full: false, dim: 0 };
const patCache = [];
function maskPat(level) {
  if (patCache[level]) return patCache[level];
  const c = PC98.canvas(4, 4), x = c.getContext('2d'); x.fillStyle = '#fff';
  for (let y = 0; y < 4; y++) for (let xx = 0; xx < 4; xx++) if (PC98.BAYER4[y][xx] < level) x.fillRect(xx, y, 1, 1);
  return (patCache[level] = vctx.createPattern(c, 'repeat'));
}
let bottomPanel = null;
function getBottom() {
  if (bottomPanel) return bottomPanel;
  const c = PC98.canvas(W, H - VH), x = c.getContext('2d');
  PC98.ditherGradient(x, 0, 0, W, H - VH, ['#10104a', '#05051c']);
  x.fillStyle = '#6fd3ff'; x.fillRect(0, 0, W, 1); x.fillStyle = '#fff'; x.fillRect(0, 1, W, 1);
  return (bottomPanel = c);
}
function fallbackBg(id, time) {
  const c = PC98.canvas(W, id === 'title' ? H : VH), x = c.getContext('2d');
  const sky = time === 'night' ? ['#05052a', '#1a1a5a'] : time === 'evening' ? ['#3a1a5a', '#ff8a5a'] : ['#3a7adf', '#bfe6ff'];
  PC98.ditherGradient(x, 0, 0, c.width, c.height, sky.concat(['#1a4a7a', '#0a2a4a']));
  x.fillStyle = 'rgba(255,255,255,.5)'; x.font = '16px monospace'; x.fillText(id, 10, 20);
  return c;
}
function getBg(id, time, season) {
  try { if (window.Backgrounds) { const c = Backgrounds.get(id, time, season); if (c) return c; } } catch (e) { console.warn('bg', id, e); }
  return fallbackBg(id, time);
}
function getPortrait(id, expr) {
  try { if (window.Portraits) { let c = Portraits.get(id, expr || 'neutral'); if (!c && expr !== 'neutral') c = Portraits.get(id, 'neutral'); if (c) return c; } } catch (e) { console.warn('portrait', id, e); }
  const c = PC98.canvas(220, 272), x = c.getContext('2d');
  x.fillStyle = (G(id) && G(id).color) || '#88a'; x.beginPath(); x.ellipse(110, 80, 50, 60, 0, 0, 7); x.fill(); x.fillRect(40, 150, 140, 122);
  return c;
}
const faceCache = {};
function faceURL(id, expr) {
  const k = id + ':' + (expr || 'neutral');
  if (faceCache[k]) return faceCache[k];
  let c = null;
  try { if (window.Portraits && Portraits.face) c = Portraits.face(id, expr || 'neutral'); } catch (e) { }
  if (!c) { c = PC98.canvas(64, 64); const x = c.getContext('2d'); x.fillStyle = (G(id) && G(id).color) || '#556'; x.fillRect(0, 0, 64, 64); x.drawImage(getPortrait(id, expr), 50, 10, 120, 120, 0, 0, 64, 64); }
  return (faceCache[k] = c.toDataURL());
}
let chrome = null;
function frameBox(x, ctx, bx, by, bw, bh) {
  x.fillStyle = '#000'; x.fillRect(bx - 4, by - 4, bw + 8, bh + 8);
  x.fillStyle = '#fff'; x.fillRect(bx - 3, by - 3, bw + 6, bh + 6);
  x.fillStyle = '#10104a'; x.fillRect(bx - 2, by - 2, bw + 4, bh + 4);
  x.fillStyle = '#6fd3ff'; x.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
  x.fillStyle = '#000'; x.fillRect(bx, by, bw, bh);
}
function getChrome() {
  if (chrome) return chrome;
  const c = PC98.canvas(W, H), x = c.getContext('2d');
  PC98.ditherGradient(x, 0, 0, W, H, ['#1a1a5e', '#0c0c34', '#06061e']);
  // faint diagonal weave like PC-98 desktop patterns
  x.fillStyle = 'rgba(111,211,255,0.07)';
  for (let yy = 0; yy < H; yy += 4) for (let xx = (yy / 4) % 2 * 2; xx < W; xx += 4) x.fillRect(xx, yy, 1, 1);
  frameBox(x, null, VR.x, VR.y, VR.w, VR.h);
  frameBox(x, null, PX, 12, PW, 76);
  frameBox(x, null, PX, 98, PW, 166);
  // corner rivets
  x.fillStyle = '#ffd36f';
  for (const [rx, ry] of [[VR.x - 3, VR.y - 3], [VR.x + VR.w + 1, VR.y - 3], [VR.x - 3, VR.y + VR.h + 1], [VR.x + VR.w + 1, VR.y + VR.h + 1]]) x.fillRect(rx, ry, 2, 2);
  return (chrome = c);
}
function compose(ctx) {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  if (R.full) {
    if (R.bg) ctx.drawImage(R.bg, 0, 0);
    if (R.dim) { ctx.fillStyle = `rgba(0,0,20,${R.dim})`; ctx.fillRect(0, 0, W, H); }
    return;
  }
  ctx.drawImage(getChrome(), 0, 0);
  ctx.save(); ctx.beginPath(); ctx.rect(VR.x, VR.y, VR.w, VR.h); ctx.clip();
  if (R.bg) ctx.drawImage(R.bg, Math.round((R.bg.width - VR.w) / 2), Math.max(0, R.bg.height - VR.h - 8), VR.w, VR.h, VR.x, VR.y, VR.w, VR.h);
  if (R.port) ctx.drawImage(R.port, VR.x + Math.round((VR.w - R.port.width) / 2), VR.y + VR.h - R.port.height + 6);
  if (R.dim) { ctx.fillStyle = `rgba(0,0,20,${R.dim})`; ctx.fillRect(VR.x, VR.y, VR.w, VR.h); }
  ctx._clipped = true;
}
function beginTrans(dur) {
  if (!R.frame) return;
  R.trans = { from: PC98.canvas(W, H), t0: performance.now(), dur: dur || 380 };
  R.trans.from.getContext('2d').drawImage(view, 0, 0);
}
function render() {
  if (!R.next) { R.next = PC98.canvas(W, H); R.tmp = PC98.canvas(W, H); }
  const nx = R.next.getContext('2d');
  compose(nx);
  if (R.rain) drawRain(nx);
  if (R.sparkle > 0) drawSparkle(nx);
  if (nx._clipped) { nx.restore(); nx._clipped = false; }
  if (R.trans) {
    const k = (performance.now() - R.trans.t0) / R.trans.dur;
    if (k >= 1) { R.trans = null; vctx.drawImage(R.next, 0, 0); }
    else {
      const lvl = clamp(Math.floor(k * 17), 0, 16);
      vctx.drawImage(R.trans.from, 0, 0);
      const tx = R.tmp.getContext('2d');
      tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, W, H); tx.drawImage(R.next, 0, 0);
      tx.globalCompositeOperation = 'destination-in'; tx.fillStyle = maskPat(lvl); tx.fillRect(0, 0, W, H);
      tx.globalCompositeOperation = 'source-over';
      vctx.drawImage(R.tmp, 0, 0);
    }
  } else vctx.drawImage(R.next, 0, 0);
  R.frame = true;
}
function drawRain(x) {
  if (R.drops.length < 90) for (let i = 0; i < 90; i++) R.drops.push({ x: VR.x + Math.random() * VR.w, y: Math.random() * VH, s: 6 + Math.random() * 5 });
  x.fillStyle = '#9fc8ff';
  for (const d of R.drops) { d.y += d.s; d.x -= d.s * 0.25; if (d.y > VR.y + VR.h) { d.y = VR.y - 8; d.x = VR.x + Math.random() * (VR.w + 60); } const len = Math.round(d.s * 1.1); for (let k = 0; k < len; k++) x.fillRect((d.x + k * 0.25) | 0, (d.y - k) | 0, 1, 1); }
}
function drawSparkle(x) {
  R.sparkle--;
  x.fillStyle = '#fff';
  for (let i = 0; i < 14; i++) { const px = VR.x + (Math.sin(i * 77.7 + R.sparkle * 0.05) * 0.5 + 0.5) * VR.w, py = VR.y + (Math.cos(i * 31.3) * 0.5 + 0.5) * VR.h * 0.8; if ((R.sparkle + i * 3) % 12 < 6) { x.fillRect(px | 0, (py - 2) | 0, 1, 5); x.fillRect((px - 2) | 0, py | 0, 5, 1); } }
}
let lastT = 0;
function loop(t) { requestAnimationFrame(loop); if (t - lastT < 30) return; lastT = t; render(); }
let curTime = 'day';
function setBg(id, time, opts) {
  time = time || curTime; curTime = time;
  const season = S ? weekInfo(S.week).season : 'spring';
  const key = id + '/' + time + '/' + season;
  if (key === R.bgKey && !(opts && opts.force)) return;
  beginTrans(opts && opts.fast ? 200 : 420);
  R.bg = getBg(id, time, season); R.bgKey = key; R.bgId = id;
  R.full = id === 'title' || id.indexOf('cg_') === 0;
  const rainy = S && S.week >= 9 && S.week <= 12 && OUTDOOR.includes(id) && !(opts && opts.norain);
  R.rain = !!(rainy || (opts && opts.rain)); if (!R.rain) R.drops = [];
}
function showPort(id, expr, opts) {
  if (id && R.noPort) return;
  if (!id) { if (R.port) { beginTrans(200); R.port = null; R.portKey = ''; R.portId = null; updIdle(); } return; }
  expr = expr || (R.portId === id ? R.portExpr : 'neutral') || 'neutral';
  const key = id + ':' + expr; if (key === R.portKey) return;
  if (R.portId !== id) beginTrans(260);
  R.port = getPortrait(id, expr); R.portKey = key; R.portId = id; R.portExpr = expr;
  updIdle();
}
async function fx(kind) {
  if (kind === 'shake') { screen.classList.remove('shake'); void screen.offsetWidth; screen.classList.add('shake'); await sleep(360); screen.classList.remove('shake'); }
  else if (kind === 'flash' || kind === 'pinkflash') { fadeEl.style.background = kind === 'flash' ? '#fff' : '#ff9fc8'; fadeEl.style.transition = 'none'; fadeEl.style.opacity = 0.9; await sleep(60); fadeEl.style.transition = 'opacity .45s steps(5)'; fadeEl.style.opacity = 0; await sleep(300); }
  else if (kind === 'rain') R.rain = true;
  else if (kind === 'norain') { R.rain = false; R.drops = []; }
  else if (kind === 'sparkle') R.sparkle = 70;
}
async function fadeBlack(on, ms) { fadeEl.style.background = '#000'; fadeEl.style.transition = `opacity ${(ms || 400) / 1000}s steps(6)`; fadeEl.style.opacity = on ? 1 : 0; await sleep(ms || 400); }

// ============================================================ TEXT
const TXT = { advance: null, done: false, auto: false, skip: false, ctrl: false, log: [] };
function speedCps() { return [18, 35, 70, 999][META.settings.speed] || 35; }
const PRON = { m: { he: 'he', him: 'him', his: 'his', He: 'He', His: 'His', himself: 'himself', guy: 'guy', man: 'man', boy: 'boy', son: 'son', SON: 'SON' }, f: { he: 'she', him: 'her', his: 'her', He: 'She', His: 'Her', himself: 'herself', guy: 'girl', man: 'woman', boy: 'girl', son: 'daughter', SON: 'DAUGHTER' } };
PRON.n = { he: 'they', him: 'them', his: 'their', He: 'They', His: 'Their', himself: 'themself', guy: 'person', man: 'person', boy: 'kid', son: 'child', SON: 'CHILD' };
const THEY_VERB = { is: 'are', was: 'were', has: 'have', does: 'do', "isn't": "aren't", "wasn't": "weren't", "hasn't": "haven't", "doesn't": "don't", appears: 'appear', eats: 'eat', knows: 'know', says: 'say', likes: 'like', looks: 'look', seems: 'seem', gets: 'get', goes: 'go', wants: 'want', thinks: 'think', needs: 'need', sees: 'see', makes: 'make', takes: 'take', comes: 'come', keeps: 'keep', works: 'work', lives: 'live', walks: 'walk', talks: 'talk', tells: 'tell', means: 'mean', feels: 'feel', loves: 'love', hates: 'hate', tries: 'try', carries: 'carry', delivers: 'deliver' };
function fmt(t) {
  const g = (S && S.gender) || 'm', P = PRON[g];
  t = String(t == null ? '' : t).replace(/\{name\}/g, S ? S.name : 'Sora');
  if (g === 'n') t = t.replace(/\b(is|was|does|has|Is|Was|Does|Has|isn't|wasn't|doesn't|hasn't) \{(he|He)\}/g, (m, v, k) => { const lw = v.toLowerCase(), r = THEY_VERB[lw]; return (v[0] === v[0].toUpperCase() ? r[0].toUpperCase() + r.slice(1) : r) + ' ' + P[k]; });
  if (g === 'n') t = t.replace(/\{(he|He)\}(?:'s( +)([A-Za-z]+)|( +)([A-Za-z']+))/g, (m, k, sp1, w1, sp2, w2) => {
    if (w1 !== undefined) return P[k] + (/^(been|got|gotten|[a-z]+ed|[a-z]+en)$/.test(w1) ? "'ve" : "'re") + sp1 + w1;
    const lw = w2.toLowerCase(); return P[k] + sp2 + (THEY_VERB[lw] ? (w2[0] === w2[0].toUpperCase() ? THEY_VERB[lw][0].toUpperCase() + THEY_VERB[lw].slice(1) : THEY_VERB[lw]) : w2);
  });
  return t.replace(/\{(he|him|his|He|His|himself|guy|man|boy|son|SON)\}/g, (m, k) => P[k]);
}
function speakerName(c) {
  if (c === 'me') return S ? S.name : 'Sora';
  if (SPEAKN[c]) return SPEAKN[c];
  const g = G(c); if (!g) return c;
  if (S && S.girls[c] && !S.girls[c].met && !S.girls[c].known) return '???';
  return g.name;
}
function say(speaker, text, opts) {
  opts = opts || {};
  text = fmt(text);
  textbox.style.display = 'block'; tnext.style.display = 'none'; showHint(null);
  if (speaker && S && S.girls[speaker] && !S.girls[speaker].met && !S.girls[speaker].known && G(speaker) && text.includes(G(speaker).name)) { S.girls[speaker].known = true; updIdle(); }
  const nm = speaker ? speakerName(speaker) : null;
  if (nm) { namebox.style.display = 'block'; namebox.textContent = nm; const g = G(speaker); namebox.style.borderColor = g ? g.color : speaker === 'me' ? '#6fd3ff' : '#fff'; namebox.style.color = '#fff'; namebox.style.background = g ? `linear-gradient(90deg, ${g.color}cc, #0a0a3a 85%)` : '#0a0a3a'; }
  else namebox.style.display = 'none';
  const showFace = opts.face;
  textbox.classList.toggle('withface', !!showFace); tface.style.display = showFace ? 'block' : 'none';
  if (showFace) tface.src = faceURL(opts.face, opts.expr);
  TXT.log.push((nm ? nm + ': ' : '') + text); if (TXT.log.length > 80) TXT.log.shift();
  return new Promise(resolve => {
    let i = 0, finished = false, autoTimer = null;
    const cps = speedCps();
    textEl.textContent = '';
    const fast = () => TXT.skip || TXT.ctrl;
    const finish = () => { finished = true; TXT.done = true; textEl.textContent = text; tnext.style.display = 'block'; if (TXT.auto || fast()) autoTimer = setTimeout(() => TXT.advance && TXT.advance(), fast() ? 60 : 900 + text.length * 30); };
    TXT.done = false;
    TXT.advance = () => {
      if (!finished) { clearInterval(iv); finish(); return; }
      clearTimeout(autoTimer); TXT.advance = null; TXT.done = false; tnext.style.display = 'none'; snd('cursor'); resolve();
    };
    if (cps >= 999 || fast()) { finish(); var iv = null; return; }
    var iv = setInterval(() => {
      if (fast()) { clearInterval(iv); finish(); return; }
      i += Math.max(1, Math.round(cps / 30));
      textEl.textContent = text.slice(0, i);
      if (speaker && i % 3 === 0) snd('blip');
      if (i >= text.length) { clearInterval(iv); finish(); }
    }, 33);
  });
}
function hideText() { textbox.style.display = 'none'; namebox.style.display = 'none'; }
function showLog() {
  const p = el('div', 'panel'); p.style.pointerEvents = 'auto';
  p.innerHTML = '<h2>Backlog</h2><div class="close">[X] Close</div><div class="scroll"></div>';
  const sc = $('.scroll', p); TXT.log.forEach(l => { const d = el('div', null, esc(l)); d.style.marginBottom = '6px'; sc.appendChild(d); });
  layer.appendChild(p); setTimeout(() => sc.scrollTop = 1e9, 0);
  const prevAdv = TXT.advance; TXT.advance = null;
  const close = () => { p.remove(); TXT.advance = prevAdv; popKey(); };
  $('.close', p).onclick = close; pushKey(e => { if (['Escape', 'x', 'l', 'Enter', ' '].includes(e.key)) close(); return true; });
}
function toast(html, cls) { const t = el('div', 'toast ' + (cls || ''), html); toasts.appendChild(t); setTimeout(() => t.remove(), 2400); }

// ============================================================ INPUT / MENUS
const keyStack = [];
function pushKey(fn) { keyStack.push(fn); }
function popKey() { keyStack.pop(); }
function onKey(e) {
  if (e.key === 'Control') TXT.ctrl = true;
  if (e.target && e.target.tagName === 'INPUT') return;
  const top = keyStack[keyStack.length - 1];
  if (top && top(e)) { e.preventDefault(); return; }
  if (TXT.advance && [' ', 'Enter', 'z', 'Z'].includes(e.key)) { e.preventDefault(); TXT.advance(); }
  else if (TXT.advance && (e.key === 'l' || e.key === 'L')) showLog();
  else if (S && (e.key === 'm' || e.key === 'M' || e.key === 'Tab')) { e.preventDefault(); quickMenu(); }
}
// items: [{label, value, disabled, hint, desc}] or strings. opts: {x,y,w,title,cancel,cls,center}
function menu(items, opts) {
  opts = opts || {};
  items = items.map(it => typeof it === 'string' ? { label: it, value: it } : it);
  return new Promise(resolve => {
    const m = el('div', 'win menu ' + (opts.cls || ''));
    m.style.pointerEvents = 'auto';
    if (opts.w) m.style.width = opts.w + 'px';
    if (opts.title) m.appendChild(el('div', 'mtitle', opts.title));
    const rows = items.map((it, i) => {
      const r = el('div', 'mi' + (it.disabled ? ' dis' : ''), `<span class="lab">${esc(it.label)}</span>` + (it.hint ? `<span class="hint">${it.hint}</span>` : ''));
      r.onmouseenter = () => setSel(i);
      r.onpointerdown = e => { r._touch = e.pointerType === 'touch' || e.pointerType === 'pen'; r._wasSel = sel === i && r.classList.contains('sel'); };
      r.onclick = e => {
        e.stopPropagation();
        if (r._touch && desc && !r._wasSel) { r._touch = false; setSel(i); snd('cursor'); desc.innerHTML = (items[i].desc || '') + `<div class="dim" style="font-size:12px">Tap again to choose</div>`; return; }
        r._touch = false; setSel(i); pick();
      };
      m.appendChild(r); return r;
    });
    const desc = items.some(it => it.desc) ? el('div', 'mdesc') : null;
    if (desc) m.appendChild(desc);
    layer.appendChild(m);
    if (m.offsetHeight > H - 8) { m.style.maxHeight = (H - 8) + 'px'; m.classList.add('scrolly'); }
    const bw = m.offsetWidth, bh = m.offsetHeight;
    let x = opts.x != null ? opts.x : (W - bw) / 2, y = opts.y != null ? opts.y : (opts.above ? VH - bh - 4 : (VH - bh) / 2);
    if (opts.right) x = W - bw - opts.right;
    if (!R.full) {
      if (opts.x != null && opts.x >= 250 && bw <= PW + 2) { m.style.width = PW + 'px'; m.classList.add('side'); x = PX; y = 98; }
      else if (opts.above || opts.x != null || opts.y == null || true) { if (bw <= VR.w) x = VR.x + (VR.w - bw) / 2; if (opts.above) y = VR.y + VR.h - bh - 6; else if (bh <= VR.h) y = VR.y + Math.max(4, (VR.h - bh) / 2); }
    }
    m.style.left = clamp(x, 2, W - bw - 2) + 'px'; m.style.top = clamp(y, 2, H - bh - 2) + 'px';
    if (opts.hint) showHint(opts.hint);
    let sel = Math.max(0, items.findIndex(it => !it.disabled));
    if (opts.start != null) sel = opts.start;
    function setSel(i) { if (i === sel && rows[i].classList.contains('sel')) return; rows.forEach(r => r.classList.remove('sel')); sel = i; rows[i].classList.add('sel'); if (desc) desc.innerHTML = items[i].desc || ''; keepVisible(rows[i]); }
    function keepVisible(r) {
      if (m.scrollHeight <= m.clientHeight) return;
      const t = m.querySelector('.mtitle'), th = t && m.classList.contains('scrolly') ? t.offsetHeight : 0, dh = desc && m.classList.contains('scrolly') ? desc.offsetHeight : 0;
      const top = r.offsetTop - th - 4, bot = r.offsetTop + r.offsetHeight + dh + 4;
      if (top < m.scrollTop) m.scrollTop = top; else if (bot > m.scrollTop + m.clientHeight) m.scrollTop = bot - m.clientHeight;
    }
    function done(v) { popKey(); m.remove(); if (opts.hint) showHint(null); resolve(v); }
    function pick() { const it = items[sel]; if (it.disabled) { snd('cancel'); if (it.why) toast(esc(it.why), 'blue'); return; } snd('select'); done(it.value !== undefined ? it.value : sel); }
    setSel(sel);
    pushKey(e => {
      if (['ArrowDown', 's', 'S'].includes(e.key)) { snd('cursor'); setSel((sel + 1) % items.length); }
      else if (['ArrowUp', 'w', 'W'].includes(e.key)) { snd('cursor'); setSel((sel - 1 + items.length) % items.length); }
      else if (['Enter', ' ', 'z', 'Z'].includes(e.key)) pick();
      else if (opts.cancel !== undefined && ['Escape', 'x', 'X', 'Backspace'].includes(e.key)) { snd('cancel'); done(opts.cancel); }
      else return false;
      return true;
    });
    if (opts.cancel !== undefined) m.addEventListener('contextmenu', e => { e.preventDefault(); snd('cancel'); done(opts.cancel); });
  });
}
function panel(title, opts) {
  opts = opts || {};
  const p = el('div', 'panel' + (opts.cls ? ' ' + opts.cls : '')); p.style.pointerEvents = 'auto';
  p.innerHTML = `<h2>${title}</h2><div class="close">[X] Close</div>`;
  const body = el('div'); p.appendChild(body); layer.appendChild(p);
  let closer;
  const closed = new Promise(r => closer = r);
  const close = () => { popKey(); p.remove(); snd('cancel'); closer(); };
  $('.close', p).onclick = close;
  pushKey(e => { if (['Escape', 'x', 'X'].includes(e.key)) { close(); return true; } return opts.keys ? opts.keys(e) : true; });
  return { p, body, closed, close };
}
function tabs(names, cb) {
  const t = el('div', 'tabs'); let cur = 0;
  names.forEach((n, i) => { const s = el('span', i === 0 ? 'on' : '', n); s.onclick = () => { snd('cursor'); [...t.children].forEach(c => c.classList.remove('on')); s.classList.add('on'); cur = i; cb(i); }; t.appendChild(s); });
  t.go = d => { const n = (cur + d + names.length) % names.length; t.children[n].click(); };
  return t;
}
async function inputName(def) {
  // In-game name entry keyboard: no browser text box, so phones never open their own keyboard.
  return new Promise(resolve => {
    const MAX = 10, UP = ['ABCDEFGHIJ', 'KLMNOPQRST', "UVWXYZ-'. ", '1234567890'];
    let val = def, fresh = true, lower = false;
    const w = el('div', 'win nament'); w.style.cssText = 'left:60px;top:44px;width:520px;pointer-events:auto;text-align:center';
    layer.appendChild(w);
    const keys = () => UP.map(r => [...r].map(c => lower && /[A-Z]/.test(c) ? c.toLowerCase() : c));
    function draw() {
      const shown = esc(val) + (val.length < MAX ? '<span class="ncur">_</span>' : '');
      w.innerHTML = '<div class="gold" style="margin-bottom:6px">Your name?</div>'
        + `<div class="nfield${fresh ? ' fresh' : ''}">${shown}</div>`
        + '<div class="ngrid">' + keys().map(r => '<div class="nrow">' + r.map(c => `<span class="nk" data-c="${c === ' ' ? 'SP' : esc(c)}">${c === ' ' ? '<span style="font-size:13px">spc</span>' : esc(c)}</span>`).join('') + '</div>').join('') + '</div>'
        + `<div class="nrow nbot"><span class="nk wide" data-a="case">${lower ? 'ABC' : 'abc'}</span><span class="nk wide" data-a="del">&#9003; Del</span><span class="nk wide" data-a="def">Reset</span><span class="nk wide ok" data-a="ok">OK</span></div>`;
    }
    function add(c) { if (fresh) { val = ''; fresh = false; } if (val.length >= MAX) { snd('cancel'); return; } if (c === ' ' && (!val.length || val.endsWith(' '))) return; val += c; snd('cursor'); if (val.length === 1 && !lower && /[A-Za-z]/.test(c)) lower = true; draw(); }
    function del() { if (fresh) { val = ''; fresh = false; } else val = val.slice(0, -1); if (!val.length) lower = false; snd('cancel'); draw(); }
    function ok() { const v = val.trim().replace(/[<>{}]/g, '').slice(0, MAX) || def; w.remove(); popKey(); snd('select'); resolve(v); }
    w.addEventListener('click', e => {
      e.stopPropagation(); const k = e.target.closest('.nk'); if (!k) return;
      if (k.dataset.c) add(k.dataset.c === 'SP' ? ' ' : k.dataset.c);
      else if (k.dataset.a === 'case') { lower = !lower; snd('cursor'); draw(); }
      else if (k.dataset.a === 'del') del();
      else if (k.dataset.a === 'def') { val = def; fresh = true; lower = false; snd('cursor'); draw(); }
      else if (k.dataset.a === 'ok') ok();
    });
    pushKey(e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return false;
      if (e.key === 'Enter') ok();
      else if (e.key === 'Backspace') del();
      else if (e.key.length === 1 && /[A-Za-z0-9 '.\-]/.test(e.key)) add(e.key);
      else if (!['Tab', 'Escape'].includes(e.key)) return false;
      e.preventDefault && e.preventDefault(); return true;
    });
    draw();
  });
}

// ============================================================ META: achievements, fortune
function ach(id) {
  if (!ACH[id] || META.ach[id]) return;
  META.ach[id] = Date.now(); saveMeta();
  toast('<span class="gold">ACHIEVEMENT</span> ' + esc(ACH[id][0]), ''); snd('fanfare');
}
function checkAch() {
  if (!S) return;
  if (S.money >= 100000) ach('rich');
  if (STATS.some(k => S.stats[k] >= 150)) ach('scholar');
  if (STATS.every(k => S.stats[k] >= 100)) ach('renaissance');
  if (['nagi', 'shiori', 'reika', 'mio', 'kaede'].every(id => S.girls[id].met)) ach('all_met');
  if (Object.keys(RELICS).every(r => META.relics[r])) ach('museum');
}
const FORTUNES = {
  great: { name: 'Great Tide', kanji: 'Daikichi', desc: 'Stat gains +25%, affection gains +20%, dive luck up.', stat: 1.25, aff: 1.2, dive: 1 },
  rising: { name: 'Rising Tide', kanji: 'Kichi', desc: 'Stat gains +15%.', stat: 1.15, aff: 1, dive: 0 },
  calm: { name: 'Calm Water', kanji: 'Chukichi', desc: 'Dive luck up, stress builds 30% slower.', stat: 1, aff: 1, dive: 1, stress: 0.7 },
  warm: { name: 'Warm Current', kanji: 'Shokichi', desc: 'Affection gains +15%.', stat: 1, aff: 1.15, dive: 0 },
};
function fortuneNow() { const f = META.fortune; return f && f.date === todayStr() ? FORTUNES[f.id] : null; }
function fmult(kind) {
  const f = fortuneNow(); let m = 1;
  if (f && f[kind]) m = f[kind];
  if (kind === 'stat') m += Math.min(10, META.streak || 0) * 0.01;
  return m;
}
function rollFortune() {
  const t = todayStr();
  if (META.fortune && META.fortune.date === t) return null;
  const y = todayStr(new Date(Date.now() - 864e5));
  META.streak = META.lastDay === y ? (META.streak || 0) + 1 : 1;
  META.lastDay = t;
  const r = Math.random() + Math.min(0.15, META.streak * 0.01);
  const id = r > 0.92 ? 'great' : r > 0.6 ? 'rising' : r > 0.3 ? 'calm' : 'warm';
  META.fortune = { date: t, id };
  let gift = null;
  if ([3, 7, 14, 30, 60, 100].includes(META.streak)) {
    const pool = Object.keys(RELICS).filter(k => RELICS[k][1] !== 'c' && !META.relics[k]);
    gift = rand(pool.length ? pool : Object.keys(RELICS).filter(k => RELICS[k][1] !== 'c'));
    META.relics[gift] = (META.relics[gift] || 0) + 1;
    META.pending = (META.pending || []).concat(gift);
  }
  saveMeta();
  if (META.streak >= 7) ach('streak7');
  return { f: FORTUNES[id], streak: META.streak, gift };
}

// ============================================================ RUN STATE
function avail(id) { return !!G(id) && (id !== 'mizuha' || META.mizuha); }
function newRun(name, gender) {
  const rank = Math.min(5, META.runs || 0);
  S = {
    v: 1, name, gender: gender || META.lastGender || 'm', week: 1, phase: 'start', rank,
    stats: { smarts: 6 + rank * 6, fitness: 6 + rank * 6, style: 6 + rank * 6, art: 6 + rank * 6, charm: 6 + rank * 6 },
    stress: 0, money: 10000 + rank * 5000, girls: {}, flags: {}, inv: {}, date: null,
    seenTalk: {}, seenQ: {}, seenWd: {}, seenRadio: {}, done: {}, gifted: {}, fest: {},
    cnt: { dates: 0, dives: 0, festDates: 0, gifts: 0 }, visit: null,
  };
  GIRLS.forEach(id => S.girls[id] = { met: false, known: false, aff: 0, last: 1, ripple: 0, likes: {} });
  (META.pending || []).forEach(r => S.inv[r] = (S.inv[r] || 0) + 1);
  META.pending = []; META.started = (META.started || 0) + 1; META.lastName = name; saveMeta();
  if ((META.runs || 0) >= 1) ach('ng');
}
function tier(id) { return Math.min(4, Math.floor(S.girls[id].aff / 20)); }
function touch(id) { const g = S.girls[id]; g.last = S.week; }
function storyIndex(id) { const ev = (G(id) || {}).events || []; const i = ev.findIndex(e => !S.done[e.id]); return { ev, i, e: i >= 0 ? ev[i] : null }; }
function earliestWeek(id, i) { const n = ((G(id) || {}).events || []).length || 1; return 3 + Math.floor(i * 36 / Math.max(1, n - 1)); }
function affCap(id) { const { e } = storyIndex(id); return e ? Math.min(100, (e.minAff || 0) + 8) : 100; }
function addAff(id, d, quiet) {
  if (!S || !S.girls[id] || !d) return;
  const g = S.girls[id];
  if (d > 0) d = Math.round(d * fmult('aff'));
  const before = g.aff;
  if (d > 0) g.aff = Math.max(before, Math.min(before + d, affCap(id))); else g.aff = clamp(g.aff + d, 0, 100);
  const real = g.aff - before; touch(id);
  if (!quiet && real) { toast(heartSVG(1, d > 0 ? '#ff5c8a' : '#6fd3ff') + ' ' + esc(G(id).name) + ' ' + (real > 0 ? (real >= 5 ? '&#9829;&#9829;&#9829;' : real >= 3 ? '&#9829;&#9829;' : '&#9829;') : (real <= -3 ? '...' : '.')), real > 0 ? 'pink' : 'blue'); snd(real > 0 ? 'heart' : 'heartdown'); }
  if (Math.floor(before / 20) < Math.floor(g.aff / 20) && g.aff >= 20) setTimeout(() => toast(esc(G(id).name) + ' now sees you as: <span class="pinkc">' + TIERN[tier(id)] + '</span>', 'pink'), 500);
}
function addStats(o, quiet, noMult) {
  const parts = [];
  for (const k in o) {
    let v = o[k];
    if (k === 'stress') { if (v > 0) v = Math.round(v * fmult('stress')); S.stress = clamp(S.stress + v, 0, 100); parts.push('Stress ' + (v > 0 ? '+' : '') + v); continue; }
    if (k === 'money') { S.money += v; parts.push(yen(v)); continue; }
    if (!STATS.includes(k)) continue;
    if (v > 0 && !noMult) v = Math.max(1, Math.round(v * fmult('stat')));
    S.stats[k] = clamp(S.stats[k] + v, 0, 200); parts.push(STATN[k] + ' ' + (v > 0 ? '+' : '') + v);
  }
  if (!quiet && parts.length) toast(parts.join('  '), 'blue');
  checkAch(); updHud();
}
function giveItem(id, n) {
  S.inv[id] = (S.inv[id] || 0) + (n || 1);
  if (RELICS[id]) { const first = !META.relics[id]; META.relics[id] = (META.relics[id] || 0) + 1; saveMeta(); toast((first ? '<span class="gold">NEW</span> ' : '') + 'Relic: ' + esc(RELICS[id][0]), ''); if (RELICS[id][1] === 'l') ach('legend'); checkAch(); }
  else toast('Got: ' + esc(itemName(id)), 'blue');
}
function itemName(id) { return (ITEMS[id] || USABLE[id] || RELICS[id] || [id])[0]; }
function reqOk(req) { if (!req) return true; return Object.keys(req).every(k => (k === 'money' ? S.money : S.stats[k] || 0) >= req[k]); }
const HINTS = {
  plan: 'Monday. Choose <b class="gold">Plan this week</b> to pick what you do Monday to Friday: each activity raises one stat, and might run you into someone. <span class="small">Phone: set up a weekend date, or call Daigo for gossip. Notebook: stats, hearts, hints.</span>',
  sat: 'The weekend. <b class="gold">Go out</b> somewhere to meet people, talk, give gifts and ask them out. Each outing takes the day. <span class="small">The Notebook\'s People page hints where each girl\'s next story scene is waiting.</span>',
  sun: 'Sunday. One more outing before the week ends. <span class="small">Someone you have not seen in weeks may be getting upset with you.</span>',
};
function showHint(key) { const h = $('#hint'); if (!h) return; if (!key) { h.style.display = 'none'; return; } h.innerHTML = HINTS[key] || key; h.style.display = 'block'; }
function updIdle() {
  const box = $('#idle'); if (!box) return;
  if (!S || R.full || !hud || hud.style.display === 'none') { box.style.display = 'none'; return; }
  const id = R.portId;
  if (id && G(id) && S.girls[id]) {
    const st = S.girls[id];
    box.innerHTML = `<img class="px" src="${faceURL(id, R.portExpr)}"><div style="color:${G(id).color}">${esc(speakerName(id))}</div>${st.met ? hearts(st.aff, G(id).color) + `<div class="small">${TIERN[tier(id)]}</div>` : ''}`;
  } else box.innerHTML = '<div style="margin-top:50px" class="small">MINAMO<br>HEARTBEAT</div>';
  box.style.display = 'block';
}
function updHud(show) {
  if (show !== undefined) { hud.style.display = hudr.style.display = show ? 'block' : 'none'; updIdle(); }
  if (!S) return;
  const wi = weekInfo(S.week);
  const day = { start: 'MON', plan: 'MON', sat: 'SAT', sun: 'SUN', end: 'SUN' }[S.phase] || '';
  hud.innerHTML = `<div><b>${wi.monl}</b> wk${wi.wk} <b>${day}</b></div><div class="small">${wi.season[0].toUpperCase() + wi.season.slice(1)} ${wi.year} &middot; Week ${S.week}/48</div><div class="gold">${yen(S.money)}</div><div class="small">Stress <span class="bar ${S.stress >= 70 ? 'red' : ''}"><i style="width:${S.stress}%"></i></span></div>`;
  updIdle();
}

// ============================================================ SCRIPT RUNNER
const PORTRAITED = ['nagi', 'shiori', 'reika', 'mio', 'kaede', 'mizuha'];
async function run(script, ctx) {
  ctx = ctx || {};
  if (!Array.isArray(script)) return;
  for (const c of script) {
    if (!c) continue;
    if (c.n != null) { await say(null, c.n); }
    else if (c.c) {
      if (PORTRAITED.includes(c.c) && !ctx.phone) showPort(c.c, c.e);
      await say(c.c, c.t, ctx.phone && PORTRAITED.includes(c.c) ? { face: c.c, expr: c.e } : null);
    }
    else if (c.show) { if (!ctx.phone && PORTRAITED.includes(c.show)) showPort(c.show, c.e); }
    else if (c.hide) showPort(null);
    else if (c.bg) setBg(c.bg, c.time || curTime);
    else if (c.bgm) music(c.bgm);
    else if (c.sfx) snd(c.sfx);
    else if (c.fx) await fx(c.fx);
    else if (c.choice) {
      const opts = c.choice.map((o, i) => ({ label: fmt(o.t), value: i, disabled: !reqOk(o.req), why: o.req ? 'Requires ' + Object.keys(o.req).map(k => (STATN[k] || k) + ' ' + o.req[k]).join(', ') : '', hint: o.req ? Object.keys(o.req).map(k => (STATN[k] || k) + ' ' + o.req[k]).join(' ') : '' }));
      if (!opts.some(o => !o.disabled)) continue;
      tnext.style.display = 'none';
      const i = await menu(opts, { above: true, w: Math.min(560, 40 + Math.max(...opts.map(o => (o.label.length + (o.hint ? o.hint.length + 3 : 0)) * 8))) });
      const o = c.choice[i];
      TXT.log.push('> ' + fmt(o.t));
      if (!ctx.replay) {
        if (o.aff && ctx.girl) addAff(ctx.girl, o.aff);
        if (o.affs) for (const k in o.affs) if (S.girls[k] && S.girls[k].met) addAff(k, o.affs[k]);
        if (o.stat) addStats(o.stat);
        if (o.money) addStats({ money: o.money });
        if (o.flag) S.flags[o.flag] = true;
      }
      if (o.then) await run(o.then, ctx);
    }
    else if (c.aff != null) { if (!ctx.replay && ctx.girl) addAff(ctx.girl, c.aff); }
    else if (c.affOf) { if (!ctx.replay) for (const k in c.affOf) if (S.girls[k] && S.girls[k].met) addAff(k, c.affOf[k]); }
    else if (c.stat) { if (!ctx.replay) addStats(c.stat); }
    else if (c.money != null) { if (!ctx.replay) addStats({ money: c.money }); }
    else if (c.stress != null) { if (!ctx.replay) addStats({ stress: c.stress }); }
    else if (c.item) { if (!ctx.replay) giveItem(c.item); }
    else if (c.flag) { if (!ctx.replay) S.flags[c.flag] = true; }
    else if (c.if) {
      const neg = c.if[0] === '!', f = neg ? c.if.slice(1) : c.if;
      const ok = neg ? !S.flags[f] : !!S.flags[f];
      await run(ok ? c.then : c.else, ctx);
    }
  }
}
function subst(t, map) { return String(t).replace(/\{(\w+)\}/g, (m, k) => map[k] != null ? map[k] : m); }
async function line(id, t, e) { if (t == null) return; showPort(id, e); await say(id, t); }

// ============================================================ JUMPS / MAIN
class Jump { constructor(to) { this.to = to; } }
async function main() {
  try { if (window.ART_READY) await window.ART_READY; } catch (e) { }
  buildDOM();
  requestAnimationFrame(loop);
  try { if (document.fonts && document.fonts.load) await Promise.race([document.fonts.load('16px DotGothic16'), sleep(1500)]); } catch (e) { }
  // warm caches in the background
  setTimeout(() => { try { if (window.Portraits) Portraits.ids.filter(id => id !== 'daigo').forEach(id => Portraits.get(id, 'neutral')); } catch (e) { } }, 50);
  runMain(GEN);
}
function hardRestart() {
  GEN++; S = null; HUB = false; QM = false;
  try { cleanupUI(); showPort(null); TXT.auto = false; $('#tbtns span[data-b=auto]') && $('#tbtns span[data-b=auto]').classList.remove('on'); } catch (e) { }
  runMain(GEN);
}
async function runMain(gen) {
  let next = 'title';
  for (; ;) {
    if (gen !== GEN) return;
    try {
      if (next === 'title') next = await titleScreen();
      else if (next === 'play') { await gameLoop(); next = 'title'; }
      else next = 'title';
    } catch (e) {
      if (gen !== GEN) return;
      if (e instanceof Jump) next = e.to;
      else { console.error(e); toast('Something went wrong: ' + esc(e.message || e), 'blue'); await sleep(1500); next = 'title'; }
      cleanupUI();
    }
  }
}
function cleanupUI() {
  keyStack.length = 0; layer.innerHTML = ''; hideText(); TXT.advance = null; TXT.skip = false;
  $('#tbtns span[data-b=skip]') && $('#tbtns span[data-b=skip]').classList.remove('on');
  const t = $('#title-ui'); if (t) t.remove();
  fadeEl.style.opacity = 0; R.dim = 0;
}

// ============================================================ SAVE / LOAD
function slotKey(n) { return 'minamo_save_' + n; }
function saveTo(n) { const d = JSON.parse(JSON.stringify(S)); d.savedAt = Date.now(); LS.set(slotKey(n), d); }
function slotInfo(n) { const d = LS.get(slotKey(n), null); if (!d) return null; const wi = weekInfo(d.week); return `${d.name}  W${d.week} ${wi.mon}  ${yen(d.money)}  ${new Date(d.savedAt).toLocaleDateString()}`; }
function loadFrom(n) { const d = LS.get(slotKey(n), null); if (!d) return false; S = d; GIRLS.forEach(id => { if (!S.girls[id]) S.girls[id] = { met: false, aff: 0, last: S.week, ripple: 0, likes: {} }; }); return true; }
async function saveLoadMenu(mode) {
  const items = ['auto', 1, 2, 3].map(n => ({ label: (n === 'auto' ? 'Auto' : 'Slot ' + n) + ': ' + (slotInfo(n) || '-- empty --'), value: n, disabled: mode === 'save' ? n === 'auto' : !slotInfo(n) }));
  const n = await menu(items, { title: mode === 'save' ? 'Save to which slot?' : 'Load which file?', cancel: null, w: 520 });
  if (n == null) return false;
  if (mode === 'save') { saveTo(n); snd('chime'); toast('Saved to slot ' + n, 'blue'); return true; }
  if (loadFrom(n)) { snd('chime'); return true; }
  return false;
}
async function settingsMenu() {
  for (; ;) {
    const s = META.settings;
    const sp = ['Slow', 'Normal', 'Fast', 'Instant'][s.speed];
    const v = await menu([
      { label: 'Text speed', hint: sp, value: 'speed' },
      { label: 'Music volume', hint: Math.round(s.music * 10) + '/10', value: 'music' },
      { label: 'Sound volume', hint: Math.round(s.sfx * 10) + '/10', value: 'sfx' },
      { label: 'Sound', hint: s.muted ? 'OFF' : 'ON', value: 'mute' },
      { label: 'Erase ALL data', value: 'wipe' },
      { label: 'Back', value: null },
    ], { title: 'Settings', cancel: null, w: 300 });
    if (v == null) break;
    if (v === 'speed') s.speed = (s.speed + 1) % 4;
    if (v === 'music') s.music = s.music >= 1 ? 0 : Math.round((s.music + 0.1) * 10) / 10;
    if (v === 'sfx') s.sfx = s.sfx >= 1 ? 0 : Math.round((s.sfx + 0.1) * 10) / 10;
    if (v === 'mute') s.muted = !s.muted;
    if (v === 'wipe') {
      const ok = await menu([{ label: 'No, keep everything', value: false }, { label: 'Yes, erase saves and progress', value: true }], { title: 'Really erase everything?', cancel: false });
      if (ok) {
        try { Object.keys(localStorage).filter(k => k.startsWith('minamo_')).forEach(k => localStorage.removeItem(k)); } catch (e) { }
        ['auto', 1, 2, 3].forEach(n => LS.del(slotKey(n))); LS.del(META_KEY);
        const keep = META.settings;
        Object.keys(META).forEach(k => delete META[k]);
        Object.assign(META, { endings: {}, relics: {}, memories: {}, ach: {}, runs: 0, started: 0, streak: 0, lastDay: null, fortune: null, mizuha: false, settings: keep });
        saveMeta(); snd('cancel'); toast('All saves and progress erased.', 'blue');
        hardRestart(); await new Promise(() => { });
      }
    }
    saveMeta(); applyAudioSettings();
  }
}
let HUB = false, QM = false;
async function quickMenu() {
  if (QM || !S || !$('#tbtns')) return; QM = true; snd('select');
  try {
    const v = await menu([
      { label: 'Save', value: 'save', disabled: !HUB, why: 'You can save from the weekly planner or weekend menu. The game also auto-saves every week.' },
      { label: 'Settings', value: 'set' },
      { label: 'Message log', value: 'log' },
      { label: 'Controls', value: 'help' },
      { label: 'Return to title', value: 'title' },
      { label: 'Back', value: null },
    ], { title: 'Menu', cancel: null, w: 240 });
    if (v === 'save') await saveLoadMenu('save');
    if (v === 'set') await settingsMenu();
    if (v === 'log') showLog();
    if (v === 'help') await menu([{ label: 'OK', value: 1 }], { title: 'Click or Enter: advance text. Arrows: choose. M, Tab or the MENU button: this menu. Right-click or Backspace: back. Hold Ctrl: skip read text. L: message log.', cancel: 1, w: 420 });
    if (v === 'title') { const ok = await menu([{ label: 'Cancel', value: false }, { label: 'Quit to title (progress since the last auto-save is lost)', value: true }], { cancel: false, w: 520 }); if (ok) hardRestart(); }
  } finally { QM = false; }
}
async function systemMenu() {
  const v = await menu(['Save', 'Load', 'Settings', 'Return to title', 'Back'], { title: 'System', cancel: 'Back', w: 220 });
  if (v === 'Save') await saveLoadMenu('save');
  if (v === 'Load') { if (await saveLoadMenu('load')) throw new Jump('play'); }
  if (v === 'Settings') await settingsMenu();
  if (v === 'Return to title') { const ok = await menu([{ label: 'Cancel', value: false }, { label: 'Quit to title (unsaved progress since the last auto-save is lost)', value: true }], { cancel: false, w: 560 }); if (ok) throw new Jump('title'); }
}

// ============================================================ GAME LOOP
async function gameLoop() {
  updHud(true); textbox.style.display = 'none';
  if (S.phase === 'prologue') {
    S.phase = 'start';
    const C = COMMON();
    music('town');
    if (META.started > 1 && C.newGamePlus) await run(C.newGamePlus);
    else { await run(C.prologue || [{ n: 'You arrive in the drowned city.' }]); await run(C.tutorial || []); }
    showPort(null); hideText();
  }
  while (S.week <= 48) {
    if (S.week === 48) { await finale(); return; }
    if (S.phase === 'start') { await weekStart(); S.phase = 'plan'; }
    if (S.phase === 'plan') { saveTo('auto'); await weekdayHub(); }
    if (S.phase === 'sat' || S.phase === 'sun') { saveTo('auto'); await weekendDay(); }
    if (S.phase === 'end') await weekEnd();
  }
}
async function weekStart() {
  const wi = weekInfo(S.week);
  showPort(null); hideText(); setBg('room', 'day'); music('town'); updHud();
  const card = el('div', 'win'); card.style.cssText = 'left:112px;top:80px;width:240px;text-align:center;z-index:12';
  card.innerHTML = `<div class="small">${wi.year}</div><div style="font-size:26px;line-height:32px;color:#ffd36f">${wi.monl.toUpperCase()}</div><div>Week ${wi.wk} &middot; ${wi.season[0].toUpperCase() + wi.season.slice(1)}</div><div class="small">${48 - S.week} weeks until the Great Low Tide</div>`;
  layer.appendChild(card); snd('chime'); await sleep(1300); card.remove();
  if (wi.wk === 1 && S.week > 1) await payRent();
  const nf = FESTS[S.week]; if (nf) toast('This Saturday: <span class="gold">' + FESTN[nf] + '</span>', '');
  if (S.week === 9) toast('Rainy season has begun.', 'blue');
  if (S.week === 47) toast('Next week: <span class="gold">The Great Low Tide</span>', '');
  for (const id of GIRLS) { const b = G(id) && G(id).birthday; if (avail(id) && S.girls[id].met && tier(id) >= 1 && birthdayWeek(b) === S.week) toast(esc(G(id).name) + "'s birthday is this week.", 'pink'); }
}
async function weekdayHub() {
  setBg('room', 'day'); music('town'); updHud();
  for (; ;) {
    showPort(null); hideText();
    HUB = true;
    const v = await menu([
      { label: 'Plan this week', value: 'plan', desc: 'Choose what to do Monday to Friday.' },
      { label: 'Phone', value: 'phone', desc: 'Call someone. Arrange a weekend date.' },
      { label: 'Notebook', value: 'note', desc: 'Stats, people, items, relics.' },
      { label: 'Items', value: 'items', desc: 'Use self-improvement items.', disabled: !Object.keys(USABLE).some(k => S.inv[k] > 0), why: 'No usable items yet. The Floating Market sells them.' },
      { label: 'System', value: 'sys', desc: 'Save, load, settings.' },
    ], { x: 440, y: 70, w: 160, title: 'Monday', hint: 'plan' });
    HUB = false;
    if (v === 'plan') { const done = await planWeek(); if (done) return; }
    if (v === 'phone') await phone('weekday');
    if (v === 'note') await notebook();
    if (v === 'items') await useItems();
    if (v === 'sys') await systemMenu();
  }
}
async function planWeek() {
  const items = Object.keys(ACTS).map(k => {
    const a = ACTS[k]; const lacks = a.money < 0 && S.money < -a.money;
    return { label: a.name, value: k, hint: a.stress > 0 ? 'Stress+' + a.stress : a.stress < 0 ? '<span style="color:#7fe08a">Stress' + a.stress + '</span>' : '', desc: a.desc + (lacks ? '  (not enough money)' : ''), disabled: lacks, why: 'Not enough money.' };
  });
  items.push({ label: 'Back', value: null });
  const k = await menu(items, { title: 'Weekday plan', cancel: null, w: 372, x: 260, y: 20 });
  if (!k) return false;
  await runWeek(k); return true;
}
async function runWeek(k) {
  const a = ACTS[k];
  setBg(a.bg, k === 'market' ? 'night' : 'day'); music(k === 'rest' ? 'night' : 'town');
  const C = COMMON(); const flav = (C.weekdayFlavor || {})[k];
  const strip = el('div', 'win'); strip.style.cssText = 'left:32px;top:96px;width:400px;text-align:center;z-index:12';
  layer.appendChild(strip);
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
  const gain = {}; for (const s in a.gain) gain[s] = 0;
  for (let i = 0; i < 5; i++) {
    strip.innerHTML = `<div class="gold">${esc(a.name)}</div><div style="letter-spacing:6px;margin:4px 0">${days.map((d, j) => j <= i ? `<span class="cyan">${d}</span>` : `<span class="dim">${d}</span>`).join(' ')}</div>`;
    snd('blip'); await sleep(TXT.skip || TXT.ctrl ? 60 : 260);
  }
  strip.remove();
  const tired = S.stress >= 70 ? 0.7 : 1;
  const gs = {}; for (const s in a.gain) gs[s] = Math.max(1, Math.round(a.gain[s] * tired * Math.max(0.4, 1 - Math.max(0, S.stats[s] - 100) / 160)) + (Math.random() < 0.5 ? 1 : 0));
  if (a.money) gs.money = a.money;
  if (a.stress) gs.stress = a.stress;
  addStats(gs); snd('coin');
  if (flav && flav.length) await say(null, rand(flav));
  // girl bump-in
  const gid = GIRLS.find(id => avail(id) && G(id).weekday === k);
  if (gid && k !== 'deliver') {
    const g = S.girls[gid];
    if (!g.met) { if (gid !== 'mizuha' && Math.random() < 0.45) await meetGirl(gid); }
    else if (Math.random() < 0.55) {
      if (g.ripple) await doRipple(gid);
      else { const ev = nextEvent(gid, 'weekday'); if (ev) await playEvent(gid, ev); else { const pool = G(gid).weekdayTalk || []; if (pool.length) { await run(pickUnseen('wd_' + gid, pool), { girl: gid }); addAff(gid, 1, true); } } }
    }
  }
  // random common event
  if (Math.random() < 0.38) {
    const wi = weekInfo(S.week);
    const pool = (C.weekdayEvents || []).filter(e => !S.seenWd[e.id] && (!e.cond || ((!e.cond.minWeek || S.week >= e.cond.minWeek) && (!e.cond.maxWeek || S.week <= e.cond.maxWeek) && (!e.cond.season || e.cond.season === wi.season) && reqOk(e.cond.stat))));
    if (pool.length) { const e = rand(pool); S.seenWd[e.id] = 1; showPort(null); await run(e.script, {}); }
  }
  // radio
  if (Math.random() < 0.35 && (C.radio || []).length) await radioNight();
  showPort(null); hideText();
  // stress
  if (S.stress >= 100) { await run(C.exhausted || [{ n: 'You collapse into bed for the whole weekend.' }]); S.stress = Math.min(S.stress, 55); S.phase = 'end'; return; }
  if (S.stress >= 80 && Math.random() < 0.4) { await run(C.sick || [{ n: 'You catch a cold and spend Saturday in bed.' }]); if (S.stress >= 80) S.stress = 60; S.phase = 'sun'; return; }
  S.phase = 'sat';
}
async function radioNight() {
  const C = COMMON(); const r = pickUnseen('radio', C.radio);
  setBg('room', 'night'); music('radio'); showPort(null);
  await say(null, 'Friday night. You tune the old radio to Radio Minamo.');
  await run(r, {});
  music('town');
}
function pickUnseen(key, pool) {
  if (!pool || !pool.length) return [];
  const seen = S.seenTalk[key] = S.seenTalk[key] || [];
  let idx = pool.map((_, i) => i).filter(i => !seen.includes(i));
  if (!idx.length) { S.seenTalk[key] = []; idx = pool.map((_, i) => i); }
  const i = rand(idx); S.seenTalk[key].push(i); return pool[i];
}
async function weekEnd() {
  for (const id of GIRLS) {
    if (!avail(id)) continue;
    const g = S.girls[id]; if (!g.met) continue;
    const gap = S.week - g.last;
    if (!g.ripple && g.aff >= 20 && gap >= 5) {
      g.ripple = 1; snd('ripple');
      const t = (COMMON().ripple || {}).warn; toast('<span class="cyan">~</span> ' + esc(subst(t ? rand(t) : '{girl} seems upset with you.', { girl: G(id).name })), 'blue');
    } else if (g.ripple && gap >= 8) {
      g.ripple = 0; g.last = S.week; snd('break'); await fx('shake'); ach('shipwreck');
      setBg('room', 'evening'); showPort(null);
      const t = (COMMON().ripple || {}).break;
      await say(null, subst(t ? rand(t) : "The ripple broke. {girl} has been telling people how you treat your friends.", { girl: G(id).name }));
      if (G(id).rumor) await say(null, '"' + fmt(G(id).rumor) + '"');
      addAff(id, -10);
      for (const o of GIRLS) if (o !== id && avail(o) && S.girls[o].met) addAff(o, -5);
    }
  }
  S.stress = clamp(S.stress - 3, 0, 100);
  S.week++; S.phase = 'start'; S.date = S.date && (S.date.week >= S.week) ? S.date : null;
}

// ============================================================ WEEKEND
async function weekendDay() {
  const day = S.phase; updHud();
  const fest = FESTS[S.week];
  if (fest && day === 'sat') { await festival(fest); S.phase = 'sun'; return; }
  if (S.date && S.date.week === S.week && S.date.day === day) { await doDate(); S.phase = day === 'sat' ? 'sun' : 'end'; return; }
  setBg('room', 'day'); music('town');
  for (; ;) {
    showPort(null); hideText(); updHud();
    HUB = true;
    const v = await menu([
      { label: 'Go out', value: 'out', desc: 'Visit somewhere in the city. Takes the day.' },
      { label: 'Phone', value: 'phone', desc: 'Call someone.' },
      { label: 'Notebook', value: 'note', desc: 'Stats, people, items, relics.' },
      { label: 'Items', value: 'items', desc: 'Use self-improvement items.', disabled: !Object.keys(USABLE).some(k => S.inv[k] > 0), why: 'No usable items yet. The Floating Market sells them.' },
      { label: 'Stay in and rest', value: 'rest', desc: 'Stress -15. Takes the day.' },
      { label: 'System', value: 'sys', desc: 'Save, load, settings.' },
    ], { x: 440, y: 70, w: 160, title: day === 'sat' ? 'Saturday' : 'Sunday', hint: day });
    HUB = false;
    if (v === 'out') { const loc = await chooseLoc(); if (loc) { await visit(loc); break; } }
    if (v === 'phone') { await phone(day); if (S.date && S.date.week === S.week && S.date.day === day) { await doDate(); break; } }
    if (v === 'note') await notebook();
    if (v === 'items') await useItems();
    if (v === 'rest') { addStats({ stress: -15 }); await say(null, 'You spend the day listening to the boats go by under your window.'); break; }
    if (v === 'sys') await systemMenu();
  }
  S.phase = day === 'sat' ? 'sun' : 'end';
}
async function chooseLoc() {
  const items = Object.keys(LOCS).map(k => {
    const who = GIRLS.filter(id => avail(id) && S.girls[id].met && tier(id) >= 1 && ((G(id).haunts || {})[k] || 0) >= 0.4).map(id => G(id).name);
    return { label: LOCS[k].name, value: k, desc: who.length ? 'Often here: ' + who.join(', ') : LOCS[k].actName };
  });
  items.push({ label: 'Back', value: null });
  return menu(items, { title: 'Where to?', cancel: null, w: 160, x: 360, y: 10 });
}
function seeded(...a) { let h = 2166136261; for (const s of a.join('|')) h = Math.imul(h ^ s.charCodeAt(0), 16777619); return ((h >>> 0) % 10000) / 10000; }
function whoIsAt(loc) {
  const c = [];
  for (const id of GIRLS) {
    if (!avail(id)) continue;
    let p = (G(id).haunts || {})[loc] || 0;
    const evHere = S.girls[id].met && nextEvent(id, loc);
    if (evHere) p = Math.max(p, 0.85);
    if (!p) continue;
    if (!S.girls[id].met) p *= 0.85;
    const r = seeded(S.week, S.phase, loc, id, S.name);
    if (r < p) c.push({ id, k: (nextEvent(id, loc) ? -1 : 0) + r / p });
  }
  c.sort((a, b) => a.k - b.k);
  return c.length ? c[0].id : null;
}
function pickRival(loc, gid) {
  const R = (window.GAME_DATA && GAME_DATA.rivals) || [];
  const seen = S.seenRival || {};
  if (Object.values(seen).some(w => S.week - w < 3)) return null;
  const ok = R.filter(r => !seen[r.id] && (r.where === loc || r.where === 'any') && r.pair.every(id => avail(id) && S.girls[id] && S.girls[id].met && S.girls[id].aff >= (r.minAff || 0)) && (!gid || r.pair.includes(gid)));
  if (!ok.length || Math.random() > 0.45) return null;
  return ok[Math.floor(Math.random() * ok.length)];
}
async function visit(loc) {
  const time = S.phase === 'sun' ? 'evening' : 'day';
  setBg(loc, time); music(loc === 'radio' ? 'radio' : time === 'evening' ? 'night' : 'town'); hideText();
  S.visit = { loc, talked: false, acted: false };
  await sleep(350);
  if (!META.mizuha && loc === 'shrine' && S.week >= 12 && S.phase === 'sun' && !S.flags._mizuhaHint && COMMON().mizuhaHint) {
    S.flags._mizuhaHint = true; setBg('shrine', 'night'); await run(COMMON().mizuhaHint, {}); showPort(null); setBg('shrine', time);
  }
  let gid = whoIsAt(loc);
  if (gid) {
    if (!S.girls[gid].met) { await meetGirl(gid); S.visit.talked = true; }
    else if (S.girls[gid].ripple) { await doRipple(gid); S.visit.talked = true; }
    else { const ev = nextEvent(gid, loc); if (ev) { await playEvent(gid, ev); S.visit.talked = true; } }
    setBg(loc, time);
  } else {
    const fl = (COMMON().locationFlavor || {})[loc];
    await say(null, fl && fl.length ? rand(fl) : 'Nobody you know is around.');
  }
  if (!S.visit.talked) {
    const rv = pickRival(loc, gid);
    if (rv) { S.seenRival = S.seenRival || {}; S.seenRival[rv.id] = S.week; hideText(); const pm = A98() ? A98().current : null; music('rival'); await run(rv.script, {}); if (pm) music(pm); S.visit.talked = true; showPort(null); setBg(loc, time); }
  }
  for (; ;) {
    if (gid) showPort(gid, 'neutral');
    hideText();
    const L = LOCS[loc];
    const items = [];
    if (gid) {
      const nm = G(gid).name;
      items.push({ label: 'Talk to ' + nm, value: 'talk', disabled: S.visit.talked, why: 'You already talked today.' });
      items.push({ label: 'Give ' + nm + ' a gift', value: 'gift', disabled: S.gifted[gid] === S.week, why: 'You already gave her something this week.' });
      items.push({ label: 'Ask ' + nm + ' out', value: 'ask', disabled: !!S.date, why: 'You already have a date planned.' });
    }
    items.push({ label: L.actName, value: 'act', disabled: S.visit.acted && L.act !== 'shop', why: 'Once per visit.' });
    items.push({ label: 'Head home', value: 'home' });
    const v = await menu(items, { title: L.name, x: 420, y: 40, w: 160 });
    if (v === 'home') break;
    if (v === 'talk') { await talkTo(gid); S.visit.talked = true; }
    if (v === 'gift') await giveGift(gid);
    if (v === 'ask') await askOut(gid, false);
    if (v === 'act') { await locAction(loc, gid); if (L.act !== 'shop') S.visit.acted = true; }
  }
  showPort(null); hideText();
}
async function meetGirl(id) {
  const g = G(id); showPort(id, 'neutral');
  if (id === 'mizuha') setBg('shrine', 'night');
  await run(g.meet || [{ c: id, t: "Hi. I'm " + g.name + '.' }], { girl: id });
  const st = S.girls[id]; st.met = true; st.known = true; st.aff = Math.max(st.aff, 5); st.last = S.week;
  toast('Met <span style="color:' + g.color + '">' + esc(g.full) + '</span>', 'pink'); snd('chime'); ach('first_meet'); checkAch();
}
function nextEvent(id, where) {
  const g = G(id); if (!g || !S.girls[id].met) return null;
  const wi = weekInfo(S.week);
  for (const e of g.events || []) {
    if (S.done[e.id]) continue;
    if (e.after && !S.done[e.after]) return null; // strictly ordered
    const okWhere = e.where === where || (e.where === 'any' && where !== 'date' && where !== 'weekday');
    if (!okWhere) return null;
    if (S.girls[id].aff < (e.minAff || 0)) return null;
    if (S.week < earliestWeek(id, (g.events || []).indexOf(e))) return null;
    if (e.stats && !Object.keys(e.stats).every(k => k === 'all' ? STATS.every(s => S.stats[s] >= e.stats.all) : (S.stats[k] || 0) >= e.stats[k])) return null;
    if (e.season && e.season !== wi.season) return null;
    if (e.week && (S.week < e.week[0] || S.week > e.week[1])) return null;
    return e;
  }
  return null;
}
async function playEvent(id, e) {
  music('town');
  const t0 = el('div', 'win pink'); t0.style.cssText = 'left:82px;top:100px;width:300px;text-align:center;z-index:12';
  t0.innerHTML = `<div class="small">EVENT</div><div style="color:${G(id).color};font-size:18px">${esc(e.title || '')}</div>`;
  layer.appendChild(t0); snd('chime'); await sleep(1100); t0.remove();
  await run(e.script, { girl: id });
  S.done[e.id] = S.week; touch(id); S.girls[id].ripple = 0;
  META.memories[e.id] = { g: id, t: e.title, w: S.week }; saveMeta();
}
async function doRipple(id) {
  showPort(id, 'sad'); snd('ripple'); music('tension');
  await run(G(id).ripple || [{ c: id, e: 'sad', t: 'Oh. You remembered I exist.' }], { girl: id });
  S.girls[id].ripple = 0; touch(id); music('town');
}
async function talkTo(id) {
  const g = G(id), t = tier(id);
  const pool = (g.talk || [])[t] || (g.talk || [])[0] || [];
  showPort(id, 'neutral');
  await run(pickUnseen('talk_' + id + '_' + t, pool), { girl: id });
  const st_ = S.girls[id]; if (st_.talkW !== S.week) { st_.talkW = S.week; addAff(id, 1); } else addAff(id, 1, true);
  touch(id);
}
function giftItems() { return Object.keys(S.inv).filter(k => S.inv[k] > 0 && (ITEMS[k] || RELICS[k])); }
async function giveGift(id) {
  const items = giftItems().map(k => ({ label: itemName(k) + (S.inv[k] > 1 ? ' x' + S.inv[k] : ''), value: k, hint: RELICS[k] ? ({ c: 'relic', r: 'rare relic', l: 'LEGENDARY' })[RELICS[k][1]] : '', desc: S.girls[id].likes[k] ? 'Last time: ' + S.girls[id].likes[k] : '' }));
  if (!items.length) { await say(null, 'You have nothing to give. The Floating Market sells gifts.'); return; }
  items.push({ label: 'Never mind', value: null });
  const k = await menu(items, { title: 'Give what?', cancel: null, w: 330, x: 290, y: 10 });
  if (!k) return;
  S.inv[k]--; S.gifted[id] = S.week; S.cnt.gifts++;
  const g = G(id), gf = g.gifts || {}, L = gf.lines || {};
  let kind = (gf.love || []).includes(k) ? 'love' : (gf.like || []).includes(k) ? 'like' : (gf.dislike || []).includes(k) ? 'dislike' : 'neutral';
  let d = { love: 8, like: 4, neutral: 1, dislike: -4 }[kind];
  if (RELICS[k] && kind !== 'dislike') d += { c: 0, r: 2, l: 5 }[RELICS[k][1]];
  const bday = birthdayWeek(g.birthday) === S.week;
  const e = { love: 'love', like: 'happy', neutral: 'neutral', dislike: 'angry' }[kind];
  showPort(id, e);
  if (kind === 'love') await fx('pinkflash');
  await say(id, rand(L[kind] || ['Thanks.']));
  if (bday && kind !== 'dislike') { d *= 2; showPort(id, 'blush'); await say(id, rand(L.birthday || ['You remembered my birthday?'])); ach('birthday'); }
  S.girls[id].likes[k] = { love: 'she loved it', like: 'she liked it', neutral: 'polite thanks', dislike: 'she hated it' }[kind];
  addAff(id, d); if (kind === 'love') ach('gift_love');
}
async function askOut(id, viaPhone) {
  // pick day
  let opts = [];
  if (S.phase === 'plan') opts = [{ label: 'This Saturday', value: { week: S.week, day: 'sat' } }, { label: 'This Sunday', value: { week: S.week, day: 'sun' } }];
  else if (S.phase === 'sat') opts = [{ label: 'Tomorrow (Sunday)', value: { week: S.week, day: 'sun' } }, { label: 'Next Saturday', value: { week: S.week + 1, day: 'sat' } }];
  else opts = [{ label: 'Next Saturday', value: { week: S.week + 1, day: 'sat' } }, { label: 'Next Sunday', value: { week: S.week + 1, day: 'sun' } }];
  opts = opts.filter(o => !(FESTS[o.value.week] && o.value.day === 'sat') && o.value.week < 48);
  if (!opts.length) { await say(null, 'There is no free day for a date right now.'); return; }
  opts.push({ label: 'Never mind', value: null });
  const when = await menu(opts, { title: 'When?', cancel: null, x: 380, y: 30, w: 160 });
  if (!when) return;
  const spots = Object.keys(SPOTS).map(k => ({ label: SPOTS[k].name, value: k, hint: yen(SPOTS[k].cost), disabled: S.money < SPOTS[k].cost, why: 'Not enough money.' }));
  spots.push({ label: 'Never mind', value: null });
  const spot = await menu(spots, { title: 'Where?', cancel: null, x: 300, y: 10, w: 320 });
  if (!spot) return;
  const g = G(id), st = S.girls[id];
  let p = 0.2 + st.aff / 100 * 0.95; if (st.aff < 8) p = 0.12; if (st.ripple) p -= 0.35;
  const yes = Math.random() < p;
  const P = g.phone || {};
  const e = yes ? 'happy' : 'sad';
  if (viaPhone) await say(id, rand(yes ? P.accept || ['Sure.'] : P.decline || ['Sorry, I am busy.']), { face: id, expr: e });
  else { showPort(id, e); await say(id, rand(yes ? P.accept || ['Sure.'] : P.decline || ['Sorry, I am busy.'])); }
  if (yes) { S.date = { g: id, week: when.week, day: when.day, spot }; toast('Date with ' + esc(g.name) + ': ' + (when.day === 'sat' ? 'Saturday' : 'Sunday') + ', ' + esc(SPOTS[spot].name), 'pink'); snd('heart'); touch(id); if (st.ripple) st.ripple = 0; }
}
async function locAction(loc, gid) {
  const act = LOCS[loc].act;
  if (act === 'shop') return shop();
  if (act === 'dive') return dive();
  if (act === 'shift') { await say(null, 'Granny Ume hands you a manifest without looking up. Six stops, two of them on rooftops with no ladder.'); addStats({ money: 4000, charm: 1, stress: 6 }); return; }
  if (act === 'read') { await say(null, 'You lose an afternoon in the stacks, between a 2031 tide almanac and a cookbook for a restaurant that is now a reef.'); addStats({ smarts: 3, stress: -3 }); return; }
  if (act === 'tinker') { await say(null, 'You hold a torch, pass spanners, and learn eleven new swear words for outboard motors.'); addStats({ fitness: 1, charm: 2, money: 1500 }); return; }
  if (act === 'window') { if (S.money < 1000) { await say(null, 'You cannot afford to even look at things up here.'); return; } await say(null, 'You study how Upper Ginza people stand, walk and fold their sleeves. You buy one very good pair of socks.'); addStats({ style: 3, money: -1000 }); return; }
  if (act === 'coffee') { if (S.money < 600) { await say(null, 'Your wallet says no.'); return; } await say(null, 'The coffee is strong, the melon bread is shaped like a jellyfish, and the houseboat rocks you half to sleep.'); addStats({ stress: -10, money: -600 }); return; }
  if (act === 'listen') { const C = COMMON(); if ((C.radio || []).length) { music('radio'); await run(pickUnseen('radio', C.radio), {}); } addStats({ art: 1, stress: -4 }); return; }
  if (act === 'garden') { await say(null, 'You haul water up to the tomato beds while gulls supervise. The view of the canals from up here is unreal.'); addStats({ fitness: 1, stress: -5 }); return; }
  if (act === 'pray') {
    if (S.money < 100) { await say(null, 'Not even a hundred yen for the box.'); return; }
    addStats({ money: -100 }, true); snd('chime');
    const r = Math.random();
    if (r < 0.15) { await say(null, 'Great blessing. "The current carries you." You feel lighter than you have in weeks.'); addStats({ stress: -15, charm: 2 }); }
    else if (r < 0.6) { await say(null, 'Blessing. "Mend your nets before the storm." Practical advice, at least.'); addStats({ stress: -6 }); }
    else if (r < 0.9) { await say(null, 'Small blessing. "Lost things return with the tide." You tie it to the rope anyway.'); addStats({ stress: -3 }); }
    else { await say(null, 'Curse. "Beware of otters." You think of Chikuwa and shiver.'); }
    return;
  }
  if (act === 'play') {
    if (S.money < 500) { await say(null, 'You need 500 yen for a credit.'); return; }
    addStats({ money: -500 }, true);
    const res = await timingGame('NEON RACER 2061', 'Stop the needle in the zone to win tickets!', 70, 14, 1.25);
    if (res === 2) { await say(null, 'High score! The cabinet spits out a ribbon of tickets and a small crowd cheers.'); addStats({ charm: 3, money: 2500 }); }
    else if (res === 1) { await say(null, 'Respectable. You win enough tickets for a sad keychain.'); addStats({ charm: 1, money: 600 }); }
    else await say(null, 'Game over. The machine plays a mocking jingle.');
  }
}

// ============================================================ SHOP / ITEMS
function usablePrice(k) { const n = (S.bought && S.bought[k]) || 0; return Math.min(USABLE[k][1] * 3, Math.round(USABLE[k][1] * (1 + 0.35 * n) / 100) * 100); }
const RENT = 4000;
async function payRent() {
  if (S.money >= RENT) { addStats({ money: -RENT }, true); updHud(); await say(null, `First of the month. Granny Ume takes ${yen(RENT)} out of your pay for the rooftop cabin and writes it in a ledger older than you.`); }
  else { const had = S.money; S.money = 0; addStats({ stress: 12 }, true); updHud(); await say(null, `Rent day, and you are short. Granny Ume takes the ${yen(had)} you have and gives you a look that costs more than the rest.`); }
  hideText();
}
async function shop() {
  for (; ;) {
    const cat = await menu([{ label: 'Gifts', value: 'g' }, { label: 'Self-improvement', value: 'u' }, { label: 'Done', value: null }], { title: 'Floating Market  ' + yen(S.money), cancel: null, x: 400, y: 30, w: 220 });
    if (!cat) return;
    const src = cat === 'g' ? ITEMS : USABLE;
    for (; ;) {
      const pr = k => cat === 'u' ? usablePrice(k) : src[k][1];
      const items = Object.keys(src).map(k => ({ label: src[k][0] + (S.inv[k] ? ' (' + S.inv[k] + ')' : ''), value: k, hint: yen(pr(k)), disabled: S.money < pr(k), why: 'Not enough money.', desc: cat === 'u' ? src[k][3] + (S.bought && S.bought[k] ? '  (the stall raises the price each time you buy one)' : '') : '' }));
      items.push({ label: 'Back', value: null });
      const k = await menu(items, { title: (cat === 'g' ? 'Gifts' : 'Self-improvement') + '  ' + yen(S.money), cancel: null, x: 270, y: 4, w: 350 });
      if (!k) break;
      S.money -= pr(k); S.inv[k] = (S.inv[k] || 0) + 1; if (cat === 'u') { S.bought = S.bought || {}; S.bought[k] = (S.bought[k] || 0) + 1; } snd('coin'); updHud(); toast('Bought ' + esc(src[k][0]), 'blue');
    }
  }
}
async function useItems() {
  for (; ;) {
    const items = Object.keys(USABLE).filter(k => S.inv[k] > 0).map(k => ({ label: USABLE[k][0] + ' x' + S.inv[k], value: k, hint: USABLE[k][3] }));
    if (!items.length) { toast('No usable items. The Floating Market sells them.', 'blue'); return; }
    items.push({ label: 'Back', value: null });
    const k = await menu(items, { title: 'Use an item', cancel: null, w: 320 });
    if (!k) return;
    S.inv[k]--; addStats(USABLE[k][2], false, true); snd('fanfare');
  }
}

// ============================================================ MINIGAME (dive / arcade)
function timingGame(title, sub, zone, gold, speed) {
  return new Promise(resolve => {
    const w = el('div', 'win mg'); w.style.pointerEvents = 'auto';
    w.innerHTML = `<div class="gold">${esc(title)}</div><div class="small">${esc(sub)}</div><div class="mgbar"><div class="zone"></div><div class="gz"></div><div class="needle"></div></div><div class="small" style="text-align:center">[SPACE] / CLICK</div>`;
    layer.appendChild(w);
    const bar = $('.mgbar', w), z = $('.zone', w), gz = $('.gz', w), nd = $('.needle', w);
    const BW = 376; const zx = 30 + Math.random() * (BW - zone - 60); const gx = zx + Math.random() * (zone - gold);
    z.style.left = zx + 'px'; z.style.width = zone + 'px'; gz.style.left = gx + 'px'; gz.style.width = gold + 'px';
    let t = 0, x = 0, stopped = false, last = performance.now();
    function step(now) { if (stopped) return; t += (now - last) / 1000 * speed; last = now; x = (Math.sin(t * 2.6 + Math.sin(t * 0.9) * 0.8) * 0.5 + 0.5) * (BW - 4); nd.style.left = x + 'px'; requestAnimationFrame(step); }
    requestAnimationFrame(step);
    function stop() { if (stopped) return; stopped = true; popKey(); const c = x + 2; const r = c >= gx && c <= gx + gold ? 2 : c >= zx && c <= zx + zone ? 1 : 0; snd(r === 2 ? 'fanfare' : r === 1 ? 'select' : 'cancel'); nd.style.background = '#fff'; setTimeout(() => { w.remove(); resolve(r); }, 650); }
    w.onclick = stop; pushKey(e => { if ([' ', 'Enter', 'z', 'Z'].includes(e.key)) stop(); return true; });
  });
}
async function dive() {
  const C = COMMON(), D = C.dive || {};
  if (D.flavor && D.flavor.length) await say(null, rand(D.flavor));
  snd('splash');
  const zone = Math.round(50 + S.stats.fitness / 200 * 90), gold = Math.round(8 + S.stats.fitness / 200 * 14);
  const res = await timingGame('SALVAGE DIVE', 'Release your grip when the light hits something good.', zone, gold, 1 + S.week / 80);
  S.cnt.dives++; if (S.cnt.dives >= 10) ach('diver');
  addStats({ stress: 5, fitness: 1 }, true);
  const luck = res + (fortuneNow() ? fortuneNow().dive || 0 : 0) * 0.5;
  const w = [[30, 52, 15, 3], [8, 52, 32, 8], [0, 35, 45, 20]][Math.min(2, Math.floor(luck))];
  if (luck % 1) { w[0] = Math.max(0, w[0] - 6); w[3] += 3; w[2] += 3; }
  let r = Math.random() * (w[0] + w[1] + w[2] + w[3]), rar = 'n';
  if ((r -= w[0]) < 0) rar = 'n'; else if ((r -= w[1]) < 0) rar = 'c'; else if ((r -= w[2]) < 0) rar = 'r'; else rar = 'l';
  if (rar === 'n') { await say(null, rand(D.nothing || ['Nothing but silt and a confused crab.'])); return; }
  const pool = Object.keys(RELICS).filter(k => RELICS[k][1] === rar);
  const unseen = pool.filter(k => !META.relics[k]);
  const item = rand(unseen.length && Math.random() < 0.6 ? unseen : pool);
  if (rar === 'l') { await fx('flash'); R.sparkle = 70; }
  await say(null, subst(rand((D.find || {})[rar] || ['You surface with something: {item}.']), { item: RELICS[item][0] }));
  giveItem(item);
}

// ============================================================ PHONE
async function phone(when) {
  snd('phone');
  const items = [{ label: 'Daigo (intel)', value: 'daigo' }].concat(GIRLS.filter(id => avail(id) && S.girls[id].met).map(id => ({ label: G(id).full, value: id })));
  items.push({ label: 'Hang up', value: null });
  const who = await menu(items, { title: 'Phone book', cancel: null, x: 380, y: 30, w: 160 });
  if (!who) return;
  if (who === 'daigo') return daigoCall();
  const g = G(who), P = g.phone || {}, st = S.girls[who];
  hideText();
  if (Math.random() < 0.12 && st.aff < 60) { await say(null, 'It rings and rings. Nobody picks up.'); return; }
  if (st.ripple) { await say(who, 'Oh. It is you.', { face: who, expr: 'sad' }); await run(g.ripple || [], { girl: who, phone: true }); st.ripple = 0; touch(who); return; }
  await say(who, rand(P.hello || ['Hello?']), { face: who, expr: 'happy' });
  for (; ;) {
    const v = await menu([{ label: 'Chat', value: 'chat', disabled: st.chatW === S.week, why: 'You already called her this week.' }, { label: 'Ask her out', value: 'ask', disabled: !!S.date || when === 'sun' && false, why: 'You already have a date planned.' }, { label: 'Say goodbye', value: null }], { above: true, w: 220, x: 400, cancel: null });
    if (!v) break;
    if (v === 'chat') { await say(who, rand(P.chat || ['Mm.']), { face: who, expr: 'neutral' }); st.chatW = S.week; addAff(who, 1); }
    if (v === 'ask') { await askOut(who, true); break; }
  }
  hideText();
}
async function daigoCall() {
  const C = COMMON(), I = C.daigoIntel || {};
  await say('daigo', rand(C.daigoChat || ['Yo! Chikuwa says hi.']));
  for (; ;) {
    const list = GIRLS.filter(id => avail(id) && S.girls[id].met).map(id => ({ label: G(id).full, value: id, hint: S.girls[id].ripple ? '~' : '' }));
    if (!list.length) { await say('daigo', subst(rand(I.unmet || ['You have not met anyone yet. Go out more.']), { girl: 'anyone' }).replace(/^\?+\s*/, '')); break; }
    list.push({ label: 'Thanks, bye', value: null });
    const id = await menu(list, { title: 'Ask Daigo...', cancel: null, x: 380, y: 20, w: 160 });
    if (!id) break;
    const st = S.girls[id];
    if (!st.met) { await say('daigo', subst(rand(I.unmet || ['Never heard of her. Go out more.']), { girl: '???' })); continue; }
    const t = (I[id] || [])[tier(id)];
    await say('daigo', subst(t || '{girl}? She seems fine with you.', { girl: G(id).name }));
    if (st.ripple) await say('daigo', subst(rand(I.ripple || ['Also... {girl} has been asking where you went. Call her, man.']), { girl: G(id).name }));
    const pref = G(id).stat;
    if (pref === 'all') await say('daigo', 'Honestly? She seems to want someone good at everything. Balanced, she said. Like a boat.');
    else await say('daigo', `Word is she notices ${STATN[pref].toLowerCase()}. You're at ${S.stats[pref]}. ${S.stats[pref] >= 100 ? 'Solid.' : 'Keep at it.'}`);
  }
  hideText();
}

// ============================================================ DATES
async function doDate() {
  const d = S.date; S.date = null;
  const id = d.g, g = G(id), D = g.dates || {}, st = S.girls[id];
  const spot = d.spot, time = S.phase === 'sun' ? 'evening' : 'day';
  const cost = SPOTS[spot].cost;
  setBg(spot, time); music('date'); showPort(id, 'happy'); updHud();
  const mood = el('div', 'win pink mood'); layer.appendChild(mood);
  let score = 0;
  const upd = () => { mood.innerHTML = `<span class="small">Date mood</span><br>${heartSVG(clamp((score + 4) / 12, 0, 1), '#ff5c8a')} <span class="pinkc">${score > 5 ? 'Amazing' : score > 2 ? 'Great' : score > 0 ? 'Good' : score > -2 ? 'Awkward' : 'Rough'}</span>`; };
  upd();
  await say(null, `You meet ${g.name} at the ${SPOTS[spot].name}.`);
  if (S.money < cost) { await say(null, 'At the ticket booth you realise you cannot pay. She covers it, and does not let you forget it.'); addAff(id, -3); S.money = 0; }
  else addStats({ money: -cost }, true);
  const sp = clamp((D.spots || {})[spot] || 0, -2, 2);
  showPort(id, sp > 0 ? 'happy' : sp < 0 ? 'sad' : 'neutral');
  await say(id, rand((D.arrive || {})[sp] || ['So. Here we are.']));
  score += sp; upd();
  const ssc = (D.spotScenes || {})[spot];
  if (ssc && ssc.length) { const sc = pickUnseen('spot_' + id + '_' + spot, ssc); if (sc && sc.length) { await run(sc, { girl: id }); showPort(id, 'happy'); } }
  const qs = (D.questions || []).slice();
  const seen = S.seenQ[id] = S.seenQ[id] || [];
  let avail_ = qs.map((_, i) => i).filter(i => !seen.includes(i));
  if (avail_.length < 3) { S.seenQ[id] = []; avail_ = qs.map((_, i) => i); }
  for (let n = 0; n < 3 && avail_.length; n++) {
    const qi = avail_.splice(Math.floor(Math.random() * avail_.length), 1)[0]; S.seenQ[id].push(qi);
    const q = qs[qi];
    showPort(id, q.e || 'neutral'); await say(id, q.q);
    const ans = (q.a || []).map((a, i) => ({ label: fmt(a.t), value: i })).sort(() => Math.random() - 0.5);
    const ai = await menu(ans, { above: true, w: Math.min(580, 40 + Math.max(...ans.map(a => a.label.length * 8))) });
    const a = q.a[ai];
    showPort(id, a.re || (a.v > 0 ? 'happy' : a.v < 0 ? 'angry' : 'neutral'));
    await say(id, a.r);
    score += a.v; upd(); if (a.v) addAff(id, a.v * 2);
  }
  const ev = nextEvent(id, 'date');
  if (ev) { mood.style.display = 'none'; await playEvent(id, ev); mood.style.display = ''; setBg(spot, time); }
  const res = score >= 5 ? 'great' : score >= 1 ? 'good' : 'bad';
  showPort(id, res === 'great' ? 'love' : res === 'good' ? 'happy' : 'sad');
  await say(id, rand((D.end || {})[res] || ['See you.']));
  addAff(id, res === 'great' ? 5 : res === 'good' ? 2 : -2);
  if (res === 'great') ach('great_date');
  S.cnt.dates++; ach('first_date'); if (S.cnt.dates >= 10) ach('dates10');
  st.ripple = 0; touch(id);
  mood.remove(); showPort(null); hideText();
}

// ============================================================ FESTIVALS
async function festival(key) {
  const [bg, time] = FESTBG[key];
  setBg(bg, time); music(key === 'valentine' ? 'tender' : 'festival'); showPort(null); updHud();
  const banner = el('div', 'win pink'); banner.style.cssText = 'left:62px;top:100px;width:340px;text-align:center;z-index:12';
  banner.innerHTML = `<div class="small">FESTIVAL</div><div class="gold" style="font-size:20px">${FESTN[key]}</div>`;
  layer.appendChild(banner); snd('fanfare'); await sleep(1500); banner.remove();
  const C = COMMON(); const alone = (C.festAlone || {})[key];
  if (key === 'valentine') {
    const vis = GIRLS.filter(id => avail(id) && S.girls[id].met && S.girls[id].aff >= 50).sort((a, b) => S.girls[b].aff - S.girls[a].aff);
    if (!vis.length) { await run(alone || [{ n: 'Nobody knocks. Daigo sends you a photo of Chikuwa holding a chocolate.' }], {}); return; }
    for (const id of vis) { showPort(id, 'blush'); snd('door'); await run((G(id).fest || {}).valentine || [{ c: id, e: 'blush', t: 'Here. Chocolate. Do not read into it.' }], { girl: id }); addAff(id, 3); showPort(null); }
    return;
  }
  const met = GIRLS.filter(id => avail(id) && S.girls[id].met);
  const askers = met.filter(id => S.girls[id].aff >= 55 && !S.girls[id].ripple).sort((a, b) => S.girls[b].aff - S.girls[a].aff);
  if (askers.length === 1) await say(null, `${G(askers[0]).name} caught you earlier in the week. "So. ${FESTN[key]}. You're going with me, right?"`);
  else if (askers.length > 1) { await say(null, `${askers.map(a => G(a).name).join(' and ').replace(/ and (?=.* and )/g, ', ')} each asked you to the ${FESTN[key]}. Separately. ${askers.length > 2 ? 'None of them knows about the others' : 'Neither knows about the other'}.`); await say(null, 'Whoever you choose, the others will know by morning. This city is very small and very wet.'); }
  const items = met.map(id => ({ label: (askers.includes(id) ? 'Go with ' : 'Invite ') + G(id).full, value: id, hint: askers.includes(id) ? 'asked you' : '' }));
  items.push({ label: 'Go alone (Daigo will be there)', value: null });
  await say(null, 'Who do you want to go with?');
  const id = await menu(items, { above: true, w: 380 });
  for (const a of askers) if (a !== id) { S.girls[a].aff = Math.max(0, S.girls[a].aff - 5); }
  const snubbed = askers.filter(a => a !== id);
  if (id) {
    const st = S.girls[id]; let p = askers.includes(id) ? 1 : st.aff >= 60 ? 1 : st.aff >= 25 ? 0.55 + st.aff / 200 : 0.2; if (st.ripple) p -= 0.4;
    const I = G(id).invite || {};
    snd('phone');
    if (Math.random() < p) {
      await say(id, rand(I.accept || ["I'd love to."]), { face: id, expr: 'happy' });
      hideText(); setBg(bg, time);
      await run((G(id).fest || {})[key] || [{ c: id, e: 'happy', t: 'This is wonderful.' }], { girl: id });
      addAff(id, 6); S.fest[key] = id; S.cnt.festDates++; st.ripple = 0; touch(id);
      if (['lantern', 'race', 'christmas', 'newyear'].every(k => S.fest[k])) ach('festivals');
      for (const a of snubbed) { showPort(a, 'sad'); await say(null, `Across the water you catch sight of ${G(a).name}. She sees you. She sees who you are with. She smiles a small, polite smile and turns back to the lanterns.`); toast(heartSVG(1, '#6fd3ff') + ' ' + esc(G(a).name) + ' ...', 'blue'); snd('heartdown'); }
      showPort(null); return;
    }
    await say(id, rand(I.decline || ['Sorry, I already have plans.']), { face: id, expr: 'sad' });
  }
  hideText();
  await run(alone || [{ n: 'You spend the festival with Daigo and Chikuwa. It is fun. Mostly.' }], {});
  showPort(null);
}

// ============================================================ FINALE / ENDINGS
function hasCG(id) { try { return !!(window.hasArtBg && window.hasArtBg('cg_' + id)); } catch (e) { return false; } }
async function showCG(id, tail, gid) {
  if (!hasCG(id)) return;
  const prevKey = R.bgKey, prevId = R.bgId, prevTime = curTime;
  hideText(); showPort(null);
  await fadeBlack(true, 500);
  screen.classList.add('cg'); setBg('cg_' + id, 'night', { force: true, fast: true });
  await fadeBlack(false, tail ? 1100 : 700);
  META.cgSeen = META.cgSeen || {}; META.cgSeen[id] = 1; saveMeta();
  if (tail && tail.length) {
    screen.classList.add('cgtext'); R.noPort = true;
    try { await run(tail, { girl: gid, replay: false }); } finally { R.noPort = false; hideText(); screen.classList.remove('cgtext'); }
  }
  await new Promise(r => {
    const done = () => { screen.removeEventListener('click', done); r(); };
    setTimeout(() => screen.addEventListener('click', done), 400);
    pushKey(e => { if ([' ', 'Enter', 'z', 'Z', 'Escape', 'x'].includes(e.key)) { screen.removeEventListener('click', done); r(); } return true; });
  });
  keyStack.pop();
  await fadeBlack(true, 500);
  screen.classList.remove('cg');
  if (prevId) setBg(prevId, prevTime, { force: true, fast: true });
  await fadeBlack(false, 400);
}
async function finale() {
  const C = COMMON();
  S.phase = 'finale'; updHud(false); hideText(); showPort(null);
  setBg('crossing', 'night'); music('lowtide');
  await fadeBlack(false, 600);
  await run(C.lowTide || [{ n: 'The tide draws back. The old crossing rises from the water under the moon.' }], {});
  showPort(null);
  const met = GIRLS.filter(id => avail(id) && S.girls[id].met).sort((a, b) => S.girls[b].aff - S.girls[a].aff);
  const items = met.map(id => ({ label: 'Look for ' + G(id).name, value: id }));
  items.push({ label: 'Find Daigo and Chikuwa', value: null });
  await say(null, 'Somewhere on the crossing, someone is waiting. Who do you look for?');
  const id = await menu(items, { above: true, w: 320 });
  let key, title, script;
  if (id) {
    const g = G(id), st = S.girls[id];
    const statOk = g.stat === 'all' ? STATS.every(k => S.stats[k] >= 55) : S.stats[g.stat] >= 100;
    if (st.aff >= 85 && statOk) { key = id; title = g.endingTitle; script = g.confess; music('tender'); }
    else if (st.aff >= 50) { key = 'friend_' + id; title = g.name + ': Friends'; script = g.friendEnd; music('sad'); }
    else { key = 'solo'; title = 'Otter Express Forever'; script = [{ n: `You find ${g.name} in the crowd. She waves, smiles politely, and turns back to her friends.` }].concat(C.soloEnd || []); }
  } else { key = 'solo'; title = 'Otter Express Forever'; script = C.soloEnd; }
  let tail = null;
  if (GIRLS.includes(key) && hasCG(key) && script && script.length > 6) {
    let n = 0, i = script.length; while (i > 0 && n < 3) { i--; if (script[i].t || script[i].n) n++; }
    tail = script.slice(i); script = script.slice(0, i);
  }
  await run(script || [{ n: 'The water comes back in.' }], { girl: id || undefined, replay: false });
  showPort(null); hideText();
  if (GIRLS.includes(key)) await showCG(key, tail, id);
  // record
  const firstEnding = !Object.keys(META.endings).length;
  META.endings[key] = (META.endings[key] || 0) + 1; META.runs = (META.runs || 0) + 1;
  if (!META.mizuha) META.mizuha = true;
  saveMeta();
  if (GIRLS.includes(key)) ach('end_' + key); else if (key === 'solo') ach('end_solo'); else ach('end_friend');
  LS.del(slotKey('auto'));
  await credits(title, key, firstEnding);
  throw new Jump('title');
}
async function credits(title, key, firstEnding) {
  music('ending');
  const c = el('div', 'credits'); c.style.pointerEvents = 'auto'; layer.appendChild(c);
  const roll = [
    ['ENDING', title || 'The End'], ['', ''], ['MINAMO HEARTBEAT', 'Tokyo, 2089 - 2090'],
    ['Starring', GIRLS.filter(avail).map(id => G(id).full).join('  /  ')], ['With', 'Daigo Kawauso, Chikuwa the otter, Granny Ume, DJ Kurage'],
    ['Courier of the year', S.name], ['Dates', String(S.cnt.dates)], ['Salvage dives', String(S.cnt.dives)],
    ['Relics in museum', Object.keys(META.relics).length + ' / ' + Object.keys(RELICS).length],
  ];
  for (const [a, b] of roll) { c.innerHTML = `<div class="small">${esc(a)}</div><div style="font-size:22px;line-height:30px;color:#ffd36f;margin-top:6px">${esc(b)}</div>`; await sleep(a === 'ENDING' ? 2600 : 1900); }
  c.innerHTML = `<div class="gold" style="font-size:20px">Thank you for playing</div><div style="margin-top:14px">Endings found: ${Object.keys(META.endings).length}</div>${firstEnding ? '<div class="pinkc" style="margin-top:10px">A new figure waits at the Sunken Shrine.<br>She will remember you next year.</div>' : ''}<div class="small" style="margin-top:20px">Click to continue</div>`;
  await new Promise(r => { c.onclick = r; pushKey(e => { if ([' ', 'Enter', 'Escape', 'z'].includes(e.key)) r(); return true; }); });
  popKey(); c.remove();
}

// ============================================================ NOTEBOOK
async function notebook() {
  const pn = panel('Notebook  <span class="small">' + esc(S.name) + ', courier, Otter Express</span>');
  const content = el('div');
  const tb = tabs(['Stats', 'People', 'Items', 'Relics'], i => draw(i));
  pn.body.appendChild(tb); pn.body.appendChild(content);
  function draw(i) {
    if (i === 0) {
      let h = '';
      for (const k of STATS) h += `<div class="row"><span class="lbl">${STATN[k]}</span><span class="bar"><i style="width:${S.stats[k] / 2}%"></i></span><span>${S.stats[k]}</span></div>`;
      h += `<div class="row"><span class="lbl">Stress</span><span class="bar red"><i style="width:${S.stress}%"></i></span><span>${S.stress}</span></div>`;
      h += `<div class="row"><span class="lbl">Money</span><span class="gold">${yen(S.money)}</span></div>`;
      h += `<div class="row"><span class="lbl">Week</span><span>${S.week} / 48</span></div>`;
      h += `<div class="row"><span class="lbl">Dates</span><span>${S.cnt.dates}</span><span class="lbl" style="margin-left:30px">Dives</span><span>${S.cnt.dives}</span></div>`;
      const f = fortuneNow();
      h += `<div class="small" style="margin-top:8px">Today's Tide Fortune: ${f ? '<span class="gold">' + f.name + '</span> - ' + f.desc : 'none'}${META.streak > 1 ? ' &middot; Streak ' + META.streak + ' days (+' + Math.min(10, META.streak) + '% stats)' : ''}</div>`;
      h += `<div class="small">Stress above 70 slows learning. Above 80 you may fall ill.</div>`;
      content.innerHTML = h;
    } else if (i === 1) {
      let h = '<div class="scroll">';
      for (const id of GIRLS) {
        if (!avail(id)) continue;
        const g = G(id), st = S.girls[id];
        if (!st.met) { h += `<div class="gcard"><img class="px" style="filter:brightness(0)" src="${faceURL(id)}"><div><div class="dim">??? </div><div class="small">You have not met her yet.</div></div></div>`; continue; }
        const facts = (g.profile || []).slice(0, tier(id) + 1).map(f => '&middot; ' + esc(f)).join('<br>');
        const bw = birthdayWeek(g.birthday);
        const liked = Object.keys(st.likes).filter(k => st.likes[k] === 'she loved it' || st.likes[k] === 'she liked it').map(itemName);
        h += `<div class="gcard"><img class="px" src="${faceURL(id, st.ripple ? 'sad' : 'happy')}"><div style="flex:1"><div><span style="color:${g.color}">${esc(g.full)}</span> <span class="small">${g.age} &middot; ${esc(g.role)}</span> ${st.ripple ? '<span class="cyan">~ upset</span>' : ''}</div>`
          + `<div>${hearts(st.aff, g.color)} <span class="small">${TIERN[tier(id)]}</span></div>`
          + `<div class="small">${esc(g.blurb || '')}</div><div class="small">${facts}</div>${eventHint(id)}`
          + `<div class="small">${tier(id) >= 1 ? 'Values: <span class="gold">' + (g.stat === 'all' ? 'balance in everything' : STATN[g.stat]) + '</span>' : ''}${bw > 0 && tier(id) >= 1 ? ' &middot; Birthday: ' + MONL[(g.birthday[0] + 8) % 12] + ' ' + g.birthday[1] : ''}${liked.length ? ' &middot; Liked: ' + esc(liked.join(', ')) : ''}</div></div></div>`;
      }
      content.innerHTML = h + '</div>';
    } else if (i === 2) {
      const ks = Object.keys(S.inv).filter(k => S.inv[k] > 0);
      content.innerHTML = ks.length ? '<div class="grid">' + ks.map(k => `<div class="cell">${esc(itemName(k))} x${S.inv[k]}${USABLE[k] ? ' <span class="small">(' + USABLE[k][3] + ')</span>' : ''}</div>`).join('') + '</div>' : '<div class="small">Your pockets are empty. Visit the Floating Market.</div>';
    } else content.innerHTML = relicHTML();
  }
  draw(0);
  await pn.closed;
}
function eventHint(id) {
  const g = G(id); if (!g || !g.events) return '';
  const e = g.events.find(e => !S.done[e.id]);
  if (!e) return '<div class="small gold">Her story is complete. The Low Tide awaits.</div>';
  if (e.after && !S.done[e.after]) return '';
  const st = S.girls[id];
  const need = [];
  const ew = earliestWeek(id, g.events.indexOf(e));
  if (S.week < ew) need.push('more time (around ' + MONL[weekInfo(ew).m] + ')');
  if (st.aff < (e.minAff || 0)) { const h = Object.entries(g.haunts || {}).sort((x, y) => y[1] - x[1])[0]; need.push('a closer bond' + (h && LOCS[h[0]] ? ' (spend time with her; she is often at ' + LOCS[h[0]].name + ')' : '')); }
  if (e.stats) for (const k in e.stats) { if (k === 'all') { if (!STATS.every(s => S.stats[s] >= e.stats.all)) need.push('all stats ' + e.stats.all); } else if ((S.stats[k] || 0) < e.stats[k]) need.push(STATN[k] + ' ' + e.stats[k]); }
  const where = e.where === 'date' ? 'on a date' : e.where === 'weekday' ? 'during the week (' + ((ACTS[g.weekday] || {}).name || '') + ')' : e.where === 'any' ? 'anywhere she hangs out' : 'at ' + ((LOCS[e.where] || {}).name || e.where);
  return need.length ? `<div class="small cyan">Next story beat needs: ${need.join(', ')}</div>` : `<div class="small pinkc">Something is waiting ${esc(where)}.</div>`;
}
function relicHTML() {
  const ks = Object.keys(RELICS);
  return `<div class="small" style="margin-bottom:4px">Relic Museum: ${ks.filter(k => META.relics[k]).length} / ${ks.length} (kept across every year)</div><div class="scroll" style="height:300px"><div class="grid">` + ks.map(k => {
    const r = RELICS[k], got = META.relics[k];
    const rc = { c: 'cyan', r: 'gold', l: 'pinkc' }[r[1]];
    return `<div class="cell ${got ? 'got' : ''}"><span class="${got ? rc : 'dim'}">${got ? esc(r[0]) : '? ? ?'}</span> <span class="small">${{ c: 'common', r: 'rare', l: 'legendary' }[r[1]]}</span><br><span class="small">${got ? esc(r[2]) : 'Still somewhere under the water.'}</span></div>`;
  }).join('') + '</div></div>';
}

// ============================================================ TITLE
async function titleScreen() {
  S = null; cleanupUI(); updHud(false); showPort(null); hideText();
  setBg('title', 'evening'); music('title');
  const ui = el('div'); ui.id = 'title-ui'; ui.style.display = 'block';
  const cast = GIRLS.map(id => !G(id) ? '' : id === 'mizuha' && !META.mizuha ? `<div class="lockface" title="???">?</div>` : `<img class="px" src="${faceURL(id, 'happy')}" title="${esc(G(id).name)}">`).join('');
  ui.innerHTML = (window.LOGO_ART ? `<img class="px" src="${window.LOGO_ART}" style="position:absolute;left:100px;top:14px;width:440px" alt="MINAMO HEARTBEAT">` : `<div class="logo"><div class="l1">MINAMO HEARTBEAT</div><div class="l2">&#27700;&#38754;&#12495;&#12540;&#12488;&#12499;&#12540;&#12488; &middot; TOKYO 2089</div></div>`) + `<div class="cast">${cast}</div>`
    + `<div class="small" style="position:absolute;left:8px;bottom:74px;text-shadow:1px 1px 0 #000,-1px -1px 0 #000">Endings ${Object.keys(META.endings).length} &middot; Relics ${Object.keys(META.relics).length}/${Object.keys(RELICS).length} &middot; Courier rank ${Math.min(5, META.runs || 0)}${META.streak > 1 ? ' &middot; Tide streak ' + META.streak : ''}</div><div class="small" style="position:absolute;right:8px;bottom:94px;text-align:right;text-shadow:1px 1px 0 #000,-1px -1px 0 #000">Click / Enter: advance &middot; Arrows: choose<br>M / Tab: menu &middot; Right-click: back &middot; hold Ctrl: skip</div>`;
  screen.insertBefore(ui, layer);
  await sleep(200);
  const fr = rollFortune();
  if (fr) await fortunePopup(fr);
  for (; ;) {
    const hasAuto = !!slotInfo('auto');
    const v = await menu([
      { label: 'New Game', value: 'new' },
      { label: 'Continue', value: 'cont', disabled: !hasAuto, why: 'No auto-save yet.' },
      { label: 'Load', value: 'load', disabled: ![1, 2, 3, 'auto'].some(slotInfo), why: 'No saves yet.' },
      { label: 'Extras', value: 'extras' },
      { label: 'Settings', value: 'settings' },
    ], { x: 250, y: 150, w: 140 });
    if (v === 'new') {
      const name = await inputName(META.lastName || 'Sora');
      const gopts = [{ label: 'A man', value: 'm', desc: 'he / him' }, { label: 'A woman', value: 'f', desc: 'she / her' }, { label: 'Neither of those', value: 'n', desc: 'they / them' }];
      const li = gopts.findIndex(o => o.value === META.lastGender);
      const gender = await menu(gopts, { title: 'And you are...', w: 220, start: li > 0 ? li : 0 });
      META.lastGender = gender; saveMeta();
      ui.remove(); newRun(name, gender); S.phase = 'prologue'; await fadeBlack(true, 500); setBg('dock', 'day'); await fadeBlack(false, 400); return 'play';
    }
    if (v === 'cont' && loadFrom('auto')) { ui.remove(); return 'play'; }
    if (v === 'load') { const ok = await saveLoadMenu('load'); if (ok) { ui.remove(); return 'play'; } }
    if (v === 'extras') await extras();
    if (v === 'settings') await settingsMenu();
  }
}
async function fortunePopup(fr) {
  const w = el('div', 'win pink'); w.style.cssText = 'left:150px;top:80px;width:340px;text-align:center;z-index:25;pointer-events:auto';
  w.innerHTML = `<div class="small">TODAY'S TIDE FORTUNE</div><div class="gold" style="font-size:24px;line-height:30px;margin:6px 0">${fr.f.name}</div><div class="small">${fr.f.kanji}</div><div style="margin:6px 0">${fr.f.desc}</div><div class="cyan">Daily streak: ${fr.streak} day${fr.streak > 1 ? 's' : ''} (+${Math.min(10, fr.streak)}% stat gains)</div>${fr.gift ? `<div class="pinkc" style="margin-top:6px">Streak gift: ${esc(RELICS[fr.gift][0])}<br><span class="small">Added to the museum and to your next year's pockets.</span></div>` : `<div class="small" style="margin-top:6px">Come back tomorrow to keep the streak. Gifts at 3, 7, 14 and 30 days.</div>`}<div class="btn" style="margin-top:8px">OK</div>`;
  layer.appendChild(w); snd('fanfare');
  await new Promise(r => { $('.btn', w).onclick = r; pushKey(e => { if ([' ', 'Enter', 'z', 'Escape'].includes(e.key)) r(); return true; }); });
  popKey(); w.remove(); snd('select');
}
async function extras() {
  const pn = panel('Extras');
  const content = el('div');
  pn.body.appendChild(tabs(['Endings', 'Memories', 'Relics', 'Achievements', 'Music'], i => draw(i)));
  pn.body.appendChild(content);
  let replayId = null, cgId = null;
  function draw(i) {
    if (i === 0) {
      let h = '<div class="scroll">';
      for (const id of GIRLS) {
        const g = G(id); if (!g) continue;
        const hidden = id === 'mizuha' && !META.mizuha;
        h += `<div class="gcard"><img class="px" style="${hidden ? 'filter:brightness(0)' : ''}" src="${faceURL(id, META.endings[id] ? 'love' : 'neutral')}"><div><div style="color:${hidden ? '#667' : g.color}">${hidden ? '???' : esc(g.full)}</div><div>${META.endings[id] ? '<span class="gold">' + esc(g.endingTitle) + '</span>' : '<span class="dim">True ending not reached</span>'}</div><div class="small">${META.endings['friend_' + id] ? 'Friendship ending reached' : ''}</div>${META.endings[id] && hasCG(id) ? `<div class="btn" data-cg="${id}" style="margin-top:3px">View CG</div>` : ''}</div></div>`;
      }
      h += `<div class="gcard"><div>Solo ending: ${META.endings.solo ? '<span class="gold">Otter Express Forever</span>' : '<span class="dim">not reached</span>'}</div></div>`;
      content.innerHTML = h + '</div>';
      content.querySelectorAll('[data-cg]').forEach(d => d.onclick = () => { cgId = d.dataset.cg; pn.close(); });
    } else if (i === 1) {
      const ms = Object.entries(META.memories);
      if (!ms.length) { content.innerHTML = '<div class="small">Story events you witness are kept here to replay.</div>'; return; }
      content.innerHTML = '<div class="small">Click a memory to replay it.</div><div class="scroll" style="height:310px"><div class="grid">' + ms.map(([k, m]) => `<div class="cell got" data-k="${k}" style="cursor:pointer"><span style="color:${(G(m.g) || {}).color || '#fff'}">${esc((G(m.g) || {}).name || '')}</span> ${esc(m.t || k)}</div>`).join('') + '</div></div>';
      content.querySelectorAll('[data-k]').forEach(d => d.onclick = () => { replayId = d.dataset.k; pn.close(); });
    } else if (i === 2) content.innerHTML = relicHTML();
    else if (i === 4) {
      const tl = (A98() && A98().trackList) ? A98().trackList() : [];
      const cur = A98() ? A98().current : null;
      content.innerHTML = '<div class="small">Music Room: click a track to play it.</div><div class="scroll" style="height:310px">' + tl.map((t, n) => `<div class="cell got" data-t="${t.id}" style="cursor:pointer;margin:2px 0">${t.id === cur ? '<span class="gold">&#9654;</span> ' : ''}${String(n + 1).padStart(2, '0')}. ${esc(t.name)}</div>`).join('') + '</div>';
      content.querySelectorAll('[data-t]').forEach(d => d.onclick = () => { music(d.dataset.t); draw(4); });
    } else {
      const ks = Object.keys(ACH);
      content.innerHTML = `<div class="small">${ks.filter(k => META.ach[k]).length} / ${ks.length} unlocked</div><div class="scroll" style="height:310px"><div class="grid">` + ks.map(k => `<div class="cell ${META.ach[k] ? 'got' : ''}"><span class="${META.ach[k] ? 'gold' : 'dim'}">${esc(ACH[k][0])}</span><br><span class="small">${esc(ACH[k][1])}</span></div>`).join('') + '</div></div>';
    }
  }
  draw(0);
  await pn.closed;
  music('title');
  if (replayId) await replayMemory(replayId);
  if (cgId) { const ui = $('#title-ui'); if (ui) ui.style.display = 'none'; try { await showCG(cgId); } finally { if (ui) ui.style.display = 'block'; } }
}
async function replayMemory(k) {
  const m = META.memories[k]; const g = G(m.g); if (!g) return;
  const ev = (g.events || []).find(e => e.id === k); if (!ev) return;
  const ui = $('#title-ui'); if (ui) ui.style.display = 'none';
  const saved = S; newRunShadow(); S.girls[m.g].met = true;
  const prevBg = R.bgKey;
  try { setBg('room', 'day'); music('tender'); await run(ev.script, { girl: m.g, replay: true }); }
  finally { S = saved; showPort(null); hideText(); setBg('title', 'evening'); music('title'); if (ui) ui.style.display = 'block'; }
}
function newRunShadow() {
  S = { name: META.lastName || 'Sora', week: 20, phase: 'replay', stats: { smarts: 200, fitness: 200, style: 200, art: 200, charm: 200 }, stress: 0, money: 0, girls: {}, flags: {}, inv: {}, cnt: {} };
  GIRLS.forEach(id => S.girls[id] = { met: true, known: true, aff: 100, last: 20, ripple: 0, likes: {} });
}

// ============================================================ BOOT
window.MINAMO = { get S() { return S; }, set S(v) { S = v; }, META, run, say, menu, setBg, showPort, ach, newRun, weekInfo, birthdayWeek, nextEvent, showCG, ITEMS, RELICS, visit, festival, pickRival, doDate: typeof doDate === "function" ? doDate : null };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', main); else main();
})();
