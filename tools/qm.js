const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(2500);
  for (let i = 0; i < 4; i++) { await p.keyboard.press('Enter'); await p.waitForTimeout(400); }
  await p.waitForTimeout(500); await p.keyboard.type('Sora'); await p.keyboard.press('Enter');
  for (let i = 0; i < 12; i++) { await p.keyboard.press('Enter'); await p.waitForTimeout(250); }
  await p.click('#tbtns span[data-b=menu]'); await p.waitForTimeout(600);
  await p.screenshot({ path: 'qm1.png' });
  await p.keyboard.press('Backspace'); await p.waitForTimeout(300);
  for (let i = 0; i < 120; i++) { await p.keyboard.press('Enter'); await p.waitForTimeout(120); if (await p.evaluate(() => window.MINAMO && MINAMO.S && MINAMO.S.phase === 'plan')) break; }
  await p.keyboard.press('m'); await p.waitForTimeout(600);
  await p.screenshot({ path: 'qm2.png' });
  console.log('errors', errs, await p.evaluate(() => JSON.stringify(MINAMO.S && { w: MINAMO.S.week, ph: MINAMO.S.phase })), await p.evaluate(() => localStorage.length));
  await b.close();
})();
