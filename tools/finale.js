const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const girl = process.argv[2] || 'nagi';
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: 640, height: 400 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.addInitScript(() => localStorage.setItem('minamo_meta_v1', JSON.stringify({ settings: { speed: 3, muted: true, music: .5, sfx: .5 } })));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(1200);
  let jumped = false, shots = 0, sawCredits = false, backToTitle = false;
  for (let i = 0; i < 4000; i++) {
    if (await p.$('input.name')) { await p.keyboard.press('Enter'); continue; }
    const st = await p.evaluate(() => MINAMO.S ? { w: MINAMO.S.week, ph: MINAMO.S.phase } : null);
    if (st && !jumped && st.ph === 'plan') {
      await p.evaluate(g => { const S = MINAMO.S; S.week = 47; for (const k in S.stats) S.stats[k] = 130; S.girls[g].met = true; S.girls[g].aff = 95; GAME_DATA.girls[g].events.forEach(e => S.done[e.id] = 1); }, girl);
      jumped = true;
    }
    if (await p.$('.credits')) { if (!sawCredits) { await p.screenshot({ path: `/home/claude/game/shots/fin_credits_${girl}.png` }); } sawCredits = true; }
    if (sawCredits && !st) { backToTitle = true; break; }
    if (!globalThis.cgs && await p.evaluate(() => document.querySelector('#screen').classList.contains('cgtext'))) { globalThis.cgs = 1; await p.waitForTimeout(1500); await p.screenshot({ path: `/home/claude/game/shots/fin_cgtext_${girl}.png` }); }
    if (st && st.ph === 'finale' && i % 25 === 0 && shots < 6) await p.screenshot({ path: `/home/claude/game/shots/fin_${girl}_${shots++}.png` });
    // in finale, pick first choice (the top girl) via Enter only
    await p.keyboard.press(st && st.ph === 'finale' ? 'Enter' : (Math.random() < 0.8 ? 'Enter' : 'ArrowDown'));
    await p.waitForTimeout(30);
  }
  const meta = await p.evaluate(() => JSON.parse(localStorage.getItem('minamo_meta_v1')));
  console.log(girl, 'credits', sawCredits, 'title', backToTitle, 'endings', JSON.stringify(meta.endings), 'mizuha', meta.mizuha, 'errors', errs);
  await b.close();
})();
