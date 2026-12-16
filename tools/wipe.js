const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(2500);
  await p.evaluate(() => { localStorage.setItem('minamo_save_1', JSON.stringify({name:'X',week:5,money:1,savedAt:1})); localStorage.setItem('minamo_meta_v1', JSON.stringify({runs:2,started:3,ach:{ng:1},endings:{nagi:1},relics:{},memories:{},settings:{speed:2,music:.5,sfx:.6,muted:false}})); });
  await p.reload(); await p.waitForTimeout(2500);
  if (await p.locator('.btn', {hasText:'OK'}).count()) await p.locator('.btn', {hasText:'OK'}).first().click(); await p.waitForTimeout(500);
  const click = async t => { await p.locator('.menu .mi', { hasText: t }).last().click(); await p.waitForTimeout(400); };
  const list = async () => p.$$eval('.menu .mi', e => e.map(x => x.textContent));
  console.log('title', await list());
  await click('Settings'); await click('Erase ALL data'); await click('Yes, erase'); await p.waitForTimeout(1500);
  if (await p.locator('.btn', {hasText:'OK'}).count()) await p.locator('.btn', {hasText:'OK'}).first().click(); await p.waitForTimeout(500);
  console.log('after', await list(), await p.evaluate(() => Object.keys(localStorage)), await p.evaluate(()=>localStorage.getItem('minamo_meta_v1').slice(0,80)));
  // start game, then quit to title via quick menu
  await click('New Game'); await p.waitForTimeout(500); await p.keyboard.press('Enter');
  for (let i=0;i<6;i++){ await p.keyboard.press('Enter'); await p.waitForTimeout(250);}
  await p.click('#tbtns span[data-b=menu]'); await p.waitForTimeout(400);
  await click('Return to title'); await click('Quit to title'); await p.waitForTimeout(1500);
  for (let i=0;i<2;i++){ await p.keyboard.press('ArrowDown'); await p.waitForTimeout(200);}
  console.log('title2', await list(), (await p.$$('.menu')).length, 'errors', errs);
  await p.screenshot({ path: '/home/claude/game/wipe.png' });
  await b.close();
})();
