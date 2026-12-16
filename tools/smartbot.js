// Goal-directed playtest: courts one girl for a full year through the real menus.
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const girl = process.argv[2] || 'nagi';
const SEED = +(process.argv[3] || 1);
let rs = SEED; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: 640, height: 400 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const today = new Date().toISOString().slice(0, 10);
  await p.addInitScript(([t, g]) => localStorage.setItem('minamo_meta_v1', JSON.stringify({ mizuha: true, runs: 1, lastDay: t, streak: 1, fortune: { date: t, id: 'calm' }, settings: { speed: 3, muted: true, music: .5, sfx: .5 } })), [today, girl]);
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(2500);
  const info = await p.evaluate(g => { const G = GAME_DATA.girls[g], I = MINAMO.ITEMS, R = MINAMO.RELICS; const nm = k => (I[k] || R[k] || [k])[0]; return { name: G.name, full: G.full, stat: G.stat, love: G.gifts.love, like: G.gifts.like, loveNames: G.gifts.love.concat(G.gifts.like).map(nm), haunts: G.haunts, spots: (G.dates || {}).spots || G.spots, weekday: G.weekday }; }, girl);
  const ACTSTAT = { smarts: 'Study at the Library', fitness: 'Swim and Dive Training', style: 'Grooming in Upper Ginza', art: 'Rooftop Sketching and Busking', charm: 'Night Market and Garages' };
  const LOCNAME = { dock: 'Otter Express Pier', market: 'Floating Market', library: 'Floating Library', divepoint: 'Sunken Street', garage: 'Fujimura Garage', ginza: 'Upper Ginza', cafe: 'Cafe Kurage', radio: 'Radio Tower', rooftop: 'Rooftop Gardens', shrine: 'Sunken Shrine', arcade: 'Drowned Arcade' };
  const SPOTNAME = { market: 'Floating Market', observatory: 'Sea Window Observatory', wheel: 'Drowned Ferris Wheel', cinema: 'Floating Cinema', arcade: 'Drowned Arcade', rooftop: 'Rooftop Gardens', shrine: 'Sunken Shrine', ginza: 'Upper Ginza', divepoint: 'Sunken Street' };
  const bestHaunt = Object.entries(info.haunts || {}).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  const spotOrder = Object.entries(info.spots || {}).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  const log = []; let visitActs = {}; let lastWeek = 0; let steps = 0, stuck = 0, lastSig = '';
  const statRoll = { stat: 0 };
  while (steps++ < 60000) {
    if (process.argv[4] && lastWeek > +process.argv[4]) break;
    if (await p.$('input.name')) { await p.keyboard.press('Enter'); continue; }
    if (await p.$('.credits')) { await p.waitForTimeout(500); break; }
    const okb = p.locator('.btn', { hasText: 'OK' }); if (await okb.count()) { await okb.first().click().catch(() => { }); continue; }
    const st = await p.evaluate(() => { const S = MINAMO.S; if (!S) return null; return { dates: S.cnt.dates, done: Object.keys(S.done).filter(k => k.indexOf('') === 0).length, w: S.week, ph: S.phase, m: S.money, stress: S.stress, stats: S.stats, date: S.date, inv: S.inv, girls: Object.fromEntries(Object.entries(S.girls).map(([k, v]) => [k, { met: v.met, aff: v.aff }])) }; });
    if (st && st.w !== lastWeek) { lastWeek = st.w; visitActs = {}; log.push({ w: st.w, minStat: Math.min(...Object.values(st.stats)), dates: st.dates, done: st.done, aff: st.girls[girl].aff, met: st.girls[girl].met, stat: st.stats[info.stat], m: st.m, stress: st.stress }); }
    const menu = await p.evaluate(() => { const ms = document.querySelectorAll('.menu'); const m = ms[ms.length - 1]; if (!m) return null; const t = m.querySelector('.mtitle'); return { title: t ? t.innerText : '', items: [...m.querySelectorAll('.mi')].map(e => ({ text: e.childNodes[0] ? e.childNodes[0].textContent : e.innerText, dis: e.classList.contains('dis') })) }; });
    if (!menu) { await p.keyboard.press('Enter'); await p.waitForTimeout(15); continue; }
    const sig = JSON.stringify(menu) + (st ? st.w + st.ph : ''); if (sig === lastSig) { if (++stuck > 40) { log.push({ stuck: menu }); break; } } else { stuck = 0; lastSig = sig; }
    const en = menu.items.map((it, i) => ({ ...it, i })).filter(it => !it.dis);
    const find = re => en.find(it => re.test(it.text));
    let pick = null;
    const g = st && st.girls[girl];
    const loveHave = st ? info.love.concat(info.like).filter(k => st.inv[k] > 0) : [];
    const T = menu.title;
    if (/^Monday/.test(T)) {
      if (g && g.met && g.aff >= 15 && !st.date && !visitActs.phoned) { visitActs.phoned = 1; pick = find(/^Phone$/); }
      if (!pick) pick = find(/^Plan this week/);
    } else if (T === 'When?') { pick = en.find(it => !/Never mind/.test(it.text));
    } else if (/Phone book/.test(T)) {
      pick = (g && g.met && !visitActs.called) ? find(new RegExp(info.full)) : null; visitActs.called = 1; if (!pick) pick = find(/Hang up/);
    } else if (menu.items.some(it => /^Ask her out/.test(it.text))) {
      pick = (!st.date && st.m > 3000) ? find(/^Ask her out/) : find(/^Chat/); if (!pick) pick = find(/Say goodbye/);
    } else if (menu.items.some(it => Object.values(SPOTNAME).includes(it.text)) && !/Where to/.test(T)) {
      for (const s of spotOrder) { pick = find(new RegExp('^' + SPOTNAME[s] + '$')); if (pick) break; }
    } else if (/^(Saturday|Sunday)/.test(T)) {
      if (st.stress >= 75) pick = find(/Stay in and rest/);
      if (!pick && !visitActs.out) { visitActs.out = 1; pick = find(/^Go out/); }
      if (!pick) pick = find(/Stay in and rest/) || find(/^Go out/);
    } else if (/Where to/.test(T)) {
      const ev = await p.evaluate(g => { const G = GAME_DATA.girls[g], S = MINAMO.S; const e = (G.events || []).find(e => !S.done[e.id]); return e && S.girls[g].aff >= (e.minAff || 0) ? e.where : null; }, girl);
      let target = (ev && LOCNAME[ev]) ? ev : null;
      if (!target) target = (st.m > 4000 && loveHave.length === 0 && info.love.some(k => !k.startsWith('r_'))) ? 'market' : bestHaunt[0];
      if (rnd() < 0.15 && !g.met) target = bestHaunt[0];
      pick = find(new RegExp('^' + LOCNAME[target] + '$')) || find(new RegExp('^' + LOCNAME[bestHaunt[0]] + '$'));
    } else if (menu.items.some(it => /^Head home/.test(it.text))) {
      const talk = find(new RegExp('^Talk to ' + info.name)), gift = find(new RegExp('^Give ' + info.name)), ask = find(new RegExp('^Ask ' + info.name));
      if (talk && !visitActs.talk) { visitActs.talk = 1; pick = talk; }
      else if (gift && loveHave.length && !visitActs.gift) { visitActs.gift = 1; pick = gift; }
      else if (ask && !st.date && g.aff >= 20 && !visitActs.ask && st.m > 3000) { visitActs.ask = 1; pick = ask; }
      else if (!visitActs.act && (/Browse the stalls/.test(en.map(e => e.text).join('|')) ? (st.m > 3000 && loveHave.length === 0) : rnd() < 0.5)) { visitActs.act = 1; pick = en.find(it => !/^(Talk|Give|Ask|Head home)/.test(it.text)); }
      if (!pick) pick = find(/^Head home/);
    } else if (/Floating Market/.test(T)) {
      pick = (!visitActs.bought && st.m > 2000) ? find(/^Gifts$/) : find(/^Done$/);
    } else if (/^Gifts/.test(T)) {
      pick = visitActs.bought ? null : en.find(it => info.loveNames.some(n => it.text.startsWith(n)) && !/\(\d+\)/.test(it.text));
      visitActs.bought = 1; if (!pick) pick = find(/^Back$/);
    } else if (/^Give|gift/i.test(T) || menu.items.some(it => /\(\d+\)$/.test(it.text))) {
      pick = en.find(it => info.loveNames && info.loveNames.some(n => it.text.startsWith(n))) || en[0];
    } else if (menu.items.some(it => /^Courier Shifts/.test(it.text))) {
      const wev = await p.evaluate(g => { const G = GAME_DATA.girls[g], S = MINAMO.S; const e = (G.events || []).find(e => !S.done[e.id]); return !!(e && e.where === 'weekday' && S.girls[g].aff >= (e.minAff || 0)); }, girl);
      const WK = { study: 'Study at the Library', swim: 'Swim and Dive Training', ginza: 'Grooming in Upper Ginza', create: 'Rooftop Sketching and Busking', market: 'Night Market and Garages', rest: 'Rest at Home', deliver: 'Courier Shifts' };
      const want = wev ? WK[info.weekday] : st.m < 5000 ? 'Courier Shifts' : st.stress >= 65 ? 'Rest at Home' : (rnd() < 0.8 ? ACTSTAT[info.stat === 'all' ? Object.entries(st.stats).sort((a, b) => a[1] - b[1])[0][0] : info.stat] : 'Night Market and Garages');
      pick = find(new RegExp('^' + want)) || find(/^Courier Shifts/);
    } else if (menu.items.some(it => /^Look for /.test(it.text))) {
      pick = find(new RegExp('^Look for ' + info.name));
    } else if (/Ask Daigo/.test(T)) { pick = find(/Thanks/) || en[en.length - 1]; }
    else if (/Settings|System|Menu/.test(T)) { pick = find(/^Back$/) || en[en.length - 1]; }
    else { pick = en[Math.floor(rnd() * en.length)]; }
    if (!pick) pick = find(/^Back$/) || en[en.length - 1] || null;
    if (!pick) { await p.keyboard.press('Enter'); continue; }
    if (false && /Monday|Phone|When|Where\?|Ask|Chat/.test(T + menu.items.map(x => x.text).join())) log.push({ dbg: st.w + ' ' + st.ph + ' | ' + T + ' -> ' + pick.text + ' | aff ' + st.girls[girl].aff });
    await p.evaluate(i => { const ms = document.querySelectorAll('.menu'); const m = ms[ms.length - 1]; m.querySelectorAll('.mi')[i].click(); }, pick.i);
    await p.waitForTimeout(10);
  }
  const meta = await p.evaluate(() => JSON.parse(localStorage.getItem('minamo_meta_v1')));
  const pts = log.filter(l => l.w && (l.w % 4 === 0 || l.w === 47));
  console.log(JSON.stringify({ girl, endings: meta.endings, steps, errors: errs.slice(0, 5) }));
  for (const l of pts) console.log(JSON.stringify(l));
  for (const l of log.filter(l => l.dbg)) console.log(l.dbg);
  const sx = log.find(l => l.stuck); if (sx) console.log('STUCK', JSON.stringify(sx));
  await b.close();
})();
