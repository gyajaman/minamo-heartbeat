const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: 640, height: 400 } });
  await p.addInitScript(() => localStorage.setItem('minamo_meta_v1', JSON.stringify({ settings: { speed: 3, music: 0.5, sfx: 0.6, muted: true } })));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(1200);
  let n = 0;
  for (let i = 0; i < 900; i++) {
    if (await p.$('input.name')) { await p.keyboard.press('Enter'); continue; }
    await p.keyboard.press(Math.random() < 0.75 ? 'Enter' : 'ArrowDown'); await p.waitForTimeout(40);
    if (i % 30 === 0) await p.screenshot({ path: `/home/claude/game/shots/s_${String(n++).padStart(2, '0')}.png` });
  }
  await b.close();
})();
