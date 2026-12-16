// Mouse-only playtest at a laptop-sized window: clicks menus and text like a player would
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 760 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.addInitScript(() => localStorage.setItem('minamo_meta_v1', JSON.stringify({ settings: { speed: 3, muted: false, music: .5, sfx: .5 } })));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(1500);
  let shot = 0;
  const snap = async n => p.screenshot({ path: `/home/claude/game/shots/m_${String(shot++).padStart(2, '0')}_${n}.png` });
  await snap('title');
  for (let i = 0; i < 700; i++) {
    const btn = await p.$('.win .btn'); if (btn) { await btn.click(); continue; }
    if (await p.$('.nament')) { await p.click('.nament .nk.ok'); continue; }
    const cl = await p.$('.panel .close'); if (cl) { await snap('panel'); await cl.click(); continue; }
    const onTitle = await p.$('#title-ui');
    const items = await p.$$('.menu .mi:not(.dis)');
    if (onTitle && items.length) { await items[0].click(); await p.waitForTimeout(300); continue; }
    if (items.length) {
      const pick = items[Math.floor(Math.random() * Math.min(items.length, 4))];
      if (i % 40 === 0) await snap('menu');
      await pick.click(); await p.waitForTimeout(60); continue;
    }
    const mg = await p.$('.mg'); if (mg) { await mg.click(); await p.waitForTimeout(700); continue; }
    const tb = await p.$('#textbox'); const vis = tb && await tb.isVisible();
    if (vis) { if (i % 45 === 0) await snap('text'); await tb.click({ position: { x: 300, y: 50 } }); }
    else await p.mouse.click(640, 380);
    await p.waitForTimeout(60);
  }
  const st = await p.evaluate(() => MINAMO.S && { w: MINAMO.S.week, met: Object.keys(MINAMO.S.girls).filter(k => MINAMO.S.girls[k].met) });
  console.log('state', JSON.stringify(st), 'errors', errs.slice(0, 5));
  await b.close();
})();
