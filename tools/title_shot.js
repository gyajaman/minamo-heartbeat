const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: 640, height: 400 } });
  await p.addInitScript(() => localStorage.setItem('minamo_meta_v1', JSON.stringify({ fortune: { date: new Date().toISOString().slice(0, 10), id: 'calm' }, lastDay: new Date().toISOString().slice(0,10), streak:1, settings: { speed: 3, muted: true, music: .5, sfx: .5 } })));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(3000);
  const ok = await p.locator('.btn', {hasText:'OK'}).count(); if (ok) { await p.locator('.btn', {hasText:'OK'}).first().click(); await p.waitForTimeout(600); }
  await p.screenshot({ path: '/home/claude/game/shots/title.png' });
  await b.close();
})();
