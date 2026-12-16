// Random-walk playtest bot. usage: node play.js seconds [shotPrefix]
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const secs = +process.argv[2] || 60, pre = process.argv[3] || 'run';
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 640, height: 400 } });
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ' ' + m.text()); });
  await p.addInitScript(() => { if (!localStorage.getItem('minamo_meta_v1')) localStorage.setItem('minamo_meta_v1', JSON.stringify({ settings: { speed: 3, music: 0.5, sfx: 0.6, muted: false } })); });
  await p.goto('file:///home/claude/game/index.html');
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `/home/claude/game/shots/${pre}_title.png` });
  const t0 = Date.now(); let n = 0, lastWeek = 0;
  while (Date.now() - t0 < secs * 1000) {
    const r = Math.random();
    const inp = await p.$('.nament');
    if (inp) { await p.keyboard.press('Enter'); continue; }
    const k = r < 0.62 ? 'Enter' : r < 0.9 ? 'ArrowDown' : r < 0.97 ? 'Escape' : 'ArrowUp';
    await p.keyboard.press(k);
    await p.waitForTimeout(25);
    if (++n % 150 === 0) {
      const st = await p.evaluate(() => window.MINAMO && MINAMO.S ? { w: MINAMO.S.week, ph: MINAMO.S.phase, m: MINAMO.S.money, st: MINAMO.S.stats, met: Object.entries(MINAMO.S.girls).filter(([k, v]) => v.met).map(([k, v]) => k + ':' + v.aff) } : null);
      console.log(n, JSON.stringify(st));
      if (st && st.w !== lastWeek && st.w % 4 === 0) { lastWeek = st.w; await p.screenshot({ path: `/home/claude/game/shots/${pre}_w${st.w}.png` }); }
    }
  }
  await p.screenshot({ path: `/home/claude/game/shots/${pre}_end.png` });
  console.log('ERRORS:', errs.length); [...new Set(errs)].slice(0, 30).forEach(e => console.log(e));
  await b.close();
})();
