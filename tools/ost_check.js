// usage: node tools/ost_check.js [--wav] id [id...]   (run node tools/build.js first)
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs = require('fs');
(async () => {
  const args = process.argv.slice(2), wav = args.includes('--wav'), ids = args.filter(a => a !== '--wav');
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + (process.env.OUT || '/home/claude/game/index.html')); await p.waitForTimeout(1500);
  for (const id of ids) {
    const r = await p.evaluate(async id => {
      const T = Audio98._test, S = T.SONGS[id]; if (!S) return { error: 'no song ' + id };
      let c; try { delete S._c; c = T.compile(id); } catch (e) { return { error: String(e) }; }
      const loop = c.total * 60 / S.tempo / 4;
      const st = await T.renderTrack(id, Math.min(loop + 4, 90));
      return { name: S.name, tempo: S.tempo, bars: S.bars, loopSeconds: +loop.toFixed(1), compileErrors: c.errs.slice(0, 12), events: c.evs.length, ...st };
    }, id);
    console.log(id, JSON.stringify(r));
    if (wav && !r.error) {
      const secs = Math.min(r.loopSeconds + 3, 120);
      const b64 = await p.evaluate(([id, s]) => Audio98._test.renderPCM(id, s), [id, secs]);
      const pcm = Buffer.from(b64, 'base64'), h = Buffer.alloc(44), sr = 32000;
      h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22);
      h.writeUInt32LE(sr, 24); h.writeUInt32LE(sr * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
      fs.mkdirSync('/home/claude/game/ost', { recursive: true }); fs.writeFileSync(`/home/claude/game/ost/${id}.wav`, Buffer.concat([h, pcm]));
    }
  }
  if (errs.length) console.log('PAGE ERRORS', errs);
  await b.close();
})();
