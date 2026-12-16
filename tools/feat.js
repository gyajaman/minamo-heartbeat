const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: 640, height: 400 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const t = new Date().toISOString().slice(0,10);
  await p.addInitScript(t => localStorage.setItem('minamo_meta_v1', JSON.stringify({ lastDay: t, streak: 1, fortune: { date: t, id: 'calm' }, settings: { speed: 3, muted: true } })), t);
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(2500);
  const texts = []; let shot = 0;
  const drive = async (n, pickRe, shotRe) => { for (let i = 0; i < n; i++) {
      const s = await p.evaluate(() => { const ms = document.querySelectorAll('.menu'); const m = ms[ms.length-1]; const tx = document.querySelector('#text'); return { menu: m ? [...m.querySelectorAll('.mi')].map(e => e.innerText) : null, title: m && m.querySelector('.mtitle') ? m.querySelector('.mtitle').innerText : '', text: tx ? tx.innerText : '' }; });
      if (s.text && texts[texts.length-1] !== s.text) { texts.push(s.text); if (shotRe && shotRe.test(s.text) && shot < 6) await p.screenshot({ path: `shots/feat_${shot++}.png` }); }
      if (s.menu) { if (shotRe && shot < 6 && s.menu.some(x => /asked you|\+/.test(x))) await p.screenshot({ path: `shots/feat_${shot++}.png` });
        let idx = s.menu.findIndex(x => pickRe && pickRe.test(x)); if (idx < 0) idx = 0; texts.push('[MENU ' + s.title + '] ' + s.menu.join(' | ') + ' -> ' + s.menu[idx]);
        await p.evaluate(i => { const ms = document.querySelectorAll('.menu'); ms[ms.length-1].querySelectorAll('.mi')[i].click(); }, idx); }
      else await p.keyboard.press('Enter');
      await p.waitForTimeout(40);
      if (await p.evaluate(() => window.__done)) break; } };
  await p.locator('.menu .mi', { hasText: 'New Game' }).click(); await p.waitForTimeout(300);
  await p.fill('input.name', 'Aoi'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  await p.locator('.menu .mi', { hasText: 'A woman' }).click();
  for (let i = 0; i < 400; i++) { const t = await p.evaluate(() => { const ms = document.querySelectorAll('.menu'); const m = ms[ms.length-1]; return m && m.querySelector('.mtitle') ? m.querySelector('.mtitle').innerText : ''; }); if (/^Monday/.test(t)) break; const hasM = await p.evaluate(() => !!document.querySelector('.menu')); if (hasM) await p.evaluate(() => { const ms = document.querySelectorAll('.menu'); ms[ms.length-1].querySelector('.mi').click(); }); else await p.keyboard.press('Enter'); await p.waitForTimeout(30); }
  await p.evaluate(() => { const M = MINAMO; const S = M.S; S.week = 20; S.money = 50000; for (const k of ['nagi','reika','mio','shiori','kaede']) { S.girls[k].met = true; S.girls[k].aff = 60; } });
  const mode = process.argv[2];
  if (mode === 'rival') {
    for (let k = 0; k < 8; k++) { await p.evaluate(() => { window.__done = false; MINAMO.S.seenRival = {}; MINAMO.S.week += 4; MINAMO.visit('market').then(() => window.__done = true); }); await drive(120, /\+|Help|together/i, /Nagi|Reika|Kaede/); if (await p.evaluate(() => Object.keys(MINAMO.S.seenRival || {}).length)) break; }
    console.log('seenRival', await p.evaluate(() => JSON.stringify(MINAMO.S.seenRival)));
  } else if (mode === 'fest') {
    await p.evaluate(() => { window.__done = false; MINAMO.festival('lantern').then(() => window.__done = true); }); await drive(150, /Go with Mio/, /asked you|across the water|each asked/);
    console.log('aff', await p.evaluate(() => JSON.stringify(Object.fromEntries(Object.entries(MINAMO.S.girls).map(([k,v]) => [k, v.aff])))));
  } else if (mode === 'date') {
    await p.evaluate(() => { const S = MINAMO.S; S.date = { g: 'nagi', week: S.week, day: 'sat', spot: 'arcade' }; window.__done = false; MINAMO.doDate().then(() => window.__done = true); }); await drive(150, null, /KDE|arcade|score/i);
    console.log('seen', await p.evaluate(() => JSON.stringify(Object.keys(MINAMO.S.seen || {}).filter(k => /spot/.test(k)))));
  }
  console.log(texts.slice(0, 60).join('\n')); console.log('errors', errs);
  await b.close();
})();
