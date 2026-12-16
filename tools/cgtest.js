const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: 640, height: 400 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => localStorage.setItem('minamo_meta_v1', JSON.stringify({ settings: { speed: 3, muted: true, music: .5, sfx: .5 } })));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(1500);
  let jumped=false, sawCG=false, credits=false;
  for (let i = 0; i < 4000; i++) {
    if (await p.$('input.name')) { await p.keyboard.press('Enter'); continue; }
    const st = await p.evaluate(() => MINAMO.S ? { w: MINAMO.S.week, ph: MINAMO.S.phase } : null);
    if (st && !jumped && st.ph === 'plan') { await p.evaluate(() => { const S = MINAMO.S; S.week = 47; for (const k in S.stats) S.stats[k] = 130; S.girls.nagi.met = true; S.girls.nagi.aff = 95; GAME_DATA.girls.nagi.events.forEach(e => S.done[e.id] = 1); }); jumped = true; }
    const cg = await p.evaluate(() => document.getElementById('screen').classList.contains('cg'));
    if (cg && !sawCG) { await p.waitForTimeout(900); await p.screenshot({ path: '/home/claude/game/shots/cg_test.png' }); sawCG = true; }
    if (await p.$('.credits')) { credits = true; break; }
    await p.keyboard.press('Enter'); await p.waitForTimeout(30);
  }
  console.log('meta', await p.evaluate(() => localStorage.getItem('minamo_meta_v1').slice(0,300)));
  // extras: view CG from endings tab
  for (let i=0;i<40 && !(await p.$('.menu .mi'));i++){ await p.keyboard.press('Enter'); await p.waitForTimeout(150); }
  await p.waitForTimeout(800);
  const ok = await p.locator('.btn', {hasText:'OK'}).count(); if (ok) await p.locator('.btn', {hasText:'OK'}).first().click();
  await p.locator('.menu .mi', { hasText: 'Extras' }).first().click(); await p.waitForTimeout(500);
  const btn = await p.locator('[data-cg="nagi"]').count();
  if (btn) { await p.locator('[data-cg="nagi"]').click(); await p.waitForTimeout(2000); }
  const cg2 = await p.evaluate(() => document.getElementById('screen').classList.contains('cg'));
  await p.screenshot({ path: '/home/claude/game/shots/cg_gallery.png' });
  await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
  const after = await p.evaluate(() => document.getElementById('screen').classList.contains('cg'));
  console.log('sawCG', sawCG, 'credits', credits, 'galleryBtn', btn, 'galleryCG', cg2, 'closed', !after, 'errors', errs);
  await b.close();
})();
