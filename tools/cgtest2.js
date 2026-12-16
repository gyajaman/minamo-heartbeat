const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: 640, height: 400 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const today = new Date().toISOString().slice(0,10);
  await p.addInitScript(t => localStorage.setItem('minamo_meta_v1', JSON.stringify({ endings: { nagi: 1 }, runs: 1, mizuha: true, lastDay: t, streak: 1, fortune: { date: t, id: 'calm' }, settings: { speed: 3, muted: true, music: .5, sfx: .5 } })), today);
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(2500);
  if (await p.locator('.btn', {hasText:'OK'}).count()) { await p.locator('.btn', {hasText:'OK'}).first().click(); await p.waitForTimeout(400); }
  await p.locator('.menu .mi', { hasText: 'Extras' }).first().click(); await p.waitForTimeout(600);
  await p.screenshot({ path: '/home/claude/game/shots/cg_extras.png' });
  const btn = await p.locator('[data-cg="nagi"]').count(), btn2 = await p.locator('[data-cg="reika"]').count();
  if (btn) { await p.locator('[data-cg="nagi"]').click(); await p.waitForTimeout(2200); }
  const on = await p.evaluate(() => document.getElementById('screen').classList.contains('cg'));
  await p.screenshot({ path: '/home/claude/game/shots/cg_test.png' });
  await p.mouse.click(320, 200); await p.waitForTimeout(1500);
  const off = !(await p.evaluate(() => document.getElementById('screen').classList.contains('cg')));
  await p.screenshot({ path: '/home/claude/game/shots/cg_after.png' });
  console.log('nagiBtn', btn, 'reikaBtn(no art)', btn2, 'cgShown', on, 'closed', off, 'errors', errs);
  await b.close();
})();
