const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const scenes = [['nagi','happy','dock','night','summer'],['shiori','blush','library','night','autumn'],['reika','angry','ginza','evening','autumn'],['mio','love','cafe','evening','spring'],['kaede','surprised','garage','evening','summer'],['mizuha','sad','shrine','evening','winter']];
const _old = [
  ['nagi', 'happy', 'divepoint', 'day', 'summer'], ['shiori', 'neutral', 'library', 'evening', 'autumn'],
  ['reika', 'angry', 'ginza', 'night', 'winter'], ['mio', 'blush', 'cafe', 'day', 'spring'],
  ['kaede', 'happy', 'garage', 'night', 'summer'], ['mizuha', 'love', 'shrine', 'night', 'spring'],
  ['nagi', 'love', 'crossing', 'night', 'spring'], ['reika', 'blush', 'wheel', 'evening', 'autumn'], ['mio', 'happy', 'lantern', 'night', 'summer'],
];
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: 640, height: 400 } });
  await p.addInitScript(() => localStorage.setItem('minamo_meta_v1', JSON.stringify({ fortune: { date: new Date().toISOString().slice(0, 10), id: 'calm' }, lastDay: 'x', settings: { speed: 3, muted: true, music: .5, sfx: .5 } })));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(1500);
  await p.evaluate(() => { document.querySelectorAll('.menu,.win.pink,#title-ui').forEach(e => e.remove()); MINAMO.newRun('Sora'); for (const g in MINAMO.S.girls) MINAMO.S.girls[g].met = true; });
  let i = 0;
  for (const [id, e, bg, t, se] of scenes) {
    await p.evaluate(([id, e, bg, t, se]) => {
      const S = MINAMO.S; S.week = { spring: 3, summer: 15, autumn: 25, winter: 40 }[se];
      MINAMO.setBg(bg, t); MINAMO.showPort(id, e);
      const g = GAME_DATA.girls[id]; const line = g.talk[2][1].find(c => c.t && c.c === id) || { t: '...' };
      MINAMO.say(id, line.t);
    }, [id, e, bg, t, se]);
    await p.waitForTimeout(700);
    await p.screenshot({ path: `/home/claude/game/shots/st_${i++}.png` });
  }
  await b.close();
})();
