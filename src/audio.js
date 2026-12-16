// MINAMO HEARTBEAT - audio.js
// window.Audio98: live-synthesised PC-98 (YM2608 / OPNA style) music and sound effects.
// FM voices = OscillatorNodes modulating each other's frequency (modulator -> GainNode(index) -> carrier.frequency),
// SSG = square oscillators with software envelopes and delayed vibrato, rhythm = noise and pitch-swept sines.
// All songs are original compositions stored as data and played by a small look-ahead sequencer.
(function () {
  'use strict';

  // =====================================================================================
  // Music theory helpers
  // =====================================================================================
  var PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function acc(a) { return a === '#' ? 1 : a === 'b' ? -1 : 0; }
  function noteNum(s) {
    var m = /^([A-G])(#|b)?(-?\d)$/.exec(s);
    if (!m) return null;
    return 12 * (+m[3] + 1) + PC[m[1]] + acc(m[2]);
  }
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function mod12(x) { return ((x % 12) + 12) % 12; }

  // chord qualities as semitone intervals above the root
  var QUAL = {
    '': [0, 4, 7], 'm': [0, 3, 7], '6': [0, 4, 7, 9], 'm6': [0, 3, 7, 9], '7': [0, 4, 7, 10],
    'maj7': [0, 4, 7, 11], 'm7': [0, 3, 7, 10], 'm7b5': [0, 3, 6, 10], 'dim': [0, 3, 6], 'dim7': [0, 3, 6, 9],
    'aug': [0, 4, 8], 'sus4': [0, 5, 7], '7sus4': [0, 5, 7, 10], 'add9': [0, 4, 7, 14], 'madd9': [0, 3, 7, 14],
    'maj9': [0, 4, 7, 11, 14], 'm9': [0, 3, 7, 10, 14], '9': [0, 4, 7, 10, 14], '13': [0, 4, 10, 14, 21],
    '7b9': [0, 4, 7, 10, 13], '7#9': [0, 4, 7, 10, 15]
  };
  function parseChord(sym, tr) {
    var m = /^([A-G])(#|b)?([^/]*)(?:\/([A-G])(#|b)?)?$/.exec(sym);
    if (!m || !QUAL[m[3]]) throw new Error('bad chord ' + sym);
    var root = mod12(PC[m[1]] + acc(m[2]) + tr);
    var bass = m[4] ? mod12(PC[m[4]] + acc(m[5]) + tr) : root;
    var iv = QUAL[m[3]];
    return { sym: sym, q: m[3], root: root, bass: bass, iv: iv, pcs: iv.map(function (i) { return mod12(root + i); }) };
  }
  function place(pc, lo) { return lo + mod12(pc - lo); } // lowest midi >= lo with this pitch class
  function voicing(ch, lo) {
    var iv = ch.iv.length >= 5 ? ch.iv.filter(function (i) { return i !== 7; }) : ch.iv;
    var out = [];
    iv.forEach(function (i) { var n = place(ch.root + i, lo); if (out.indexOf(n) < 0) out.push(n); });
    return out.sort(function (a, b) { return a - b; });
  }
  function arpVoicing(ch, lo) { return [place(ch.bass, lo - 12)].concat(voicing(ch, lo)); }
  function degree(ch, which) { // interval above root for chord degree 3/5/7
    var iv = ch.iv, k;
    var want = which === '3' ? [4, 3, 5, 2] : which === '5' ? [7, 6, 8] : [10, 11, 9];
    for (k = 0; k < want.length; k++) if (iv.indexOf(want[k]) >= 0) return want[k];
    return which === '7' ? 7 : 0;
  }

  // =====================================================================================
  // Instruments (patches). FM ops: carrier ratio cr, optional modulator ratio mr with index
  // envelope i0 -> (ip over ia) -> i1 (time constant id). lvl = carrier level. wave = carrier wave.
  // =====================================================================================
  var PATCH = {
    // punchy FM slap bass
    bass: { a: 0.002, d: 0.35, s: 0.5, r: 0.07, lvl: 0.95,
      ops: [{ cr: 1, mr: 1, i0: 4.5, i1: 1.1, id: 0.05 }, { cr: 1, mr: 3, i0: 2.2, i1: 0, id: 0.015, lvl: 0.22 }] },
    // round fretless-ish FM bass
    fbass: { a: 0.012, d: 0.5, s: 0.55, r: 0.12, lvl: 0.95, ops: [{ cr: 1, mr: 1, i0: 1.5, i1: 0.45, id: 0.12 }] },
    // FM electric piano: body pair + tine pair
    ep: { a: 0.003, d: 1.4, s: 0.12, r: 0.3, lvl: 0.42,
      ops: [{ cr: 1, mr: 1, i0: 1.6, i1: 0.3, id: 0.35 }, { cr: 1, mr: 14, i0: 1.0, i1: 0, id: 0.035, lvl: 0.3 }] },
    // bell / music box
    bell: { a: 0.002, d: 1.6, s: 0, r: 0.4, lvl: 0.4,
      ops: [{ cr: 1, mr: 3.5, i0: 2.2, i1: 0.25, id: 0.35 }, { cr: 2, mr: 7, i0: 0.8, i1: 0, id: 0.08, lvl: 0.2 }] },
    // FM brass with index swell
    brass: { a: 0.035, d: 0.4, s: 0.75, r: 0.14, lvl: 0.42, vib: { rate: 5.2, depth: 9, delay: 0.25 },
      ops: [{ cr: 1, mr: 1, i0: 0.4, ip: 3.0, ia: 0.07, i1: 2.0, id: 0.25, det: 4 },
        { cr: 1, mr: 1, i0: 0.4, ip: 2.6, ia: 0.07, i1: 1.6, id: 0.25, det: -5, lvl: 0.7 }] },
    // FM strings pad (detuned pair, slow attack)
    strings: { a: 0.2, d: 1.0, s: 0.85, r: 0.5, lvl: 0.2,
      ops: [{ cr: 1, mr: 1, i0: 1.1, i1: 1.1, id: 1, det: 7 }, { cr: 1, mr: 1, i0: 1.1, i1: 1.1, id: 1, det: -7 }] },
    // soft FM flute
    flute: { a: 0.06, d: 0.4, s: 0.8, r: 0.16, lvl: 0.55, breath: 0.05, vib: { rate: 5, depth: 14, delay: 0.22 },
      ops: [{ cr: 1, mr: 1, i0: 0.2, ip: 0.9, ia: 0.06, i1: 0.45, id: 0.3 }, { cr: 2, lvl: 0.1 }] },
    // breathy bamboo flute (festival): bends up into each note
    shaku: { a: 0.03, d: 0.3, s: 0.8, r: 0.1, lvl: 0.5, breath: 0.12, bend: -70, vib: { rate: 5.8, depth: 20, delay: 0.16 },
      ops: [{ cr: 1, mr: 1, i0: 0.3, ip: 1.2, ia: 0.04, i1: 0.6, id: 0.2 }, { cr: 2, lvl: 0.14 }] },
    // koto-like FM pluck
    koto: { a: 0.001, d: 0.7, s: 0, r: 0.2, lvl: 0.42,
      ops: [{ cr: 1, mr: 3, i0: 2.4, i1: 0.2, id: 0.07 }, { cr: 1, mr: 1, i0: 1.2, i1: 0.2, id: 0.2, lvl: 0.5 }] },
    // marimba-ish
    marimba: { a: 0.001, d: 0.4, s: 0, r: 0.1, lvl: 0.5, ops: [{ cr: 1, mr: 4, i0: 1.6, i1: 0, id: 0.025 }] },
    // SSG square lead with vibrato
    ssg: { a: 0.004, d: 0.35, s: 0.7, r: 0.06, lvl: 0.2, vib: { rate: 5.6, depth: 18, delay: 0.26 }, ops: [{ cr: 1, wave: 'square' }] },
    // SSG staccato / ostinato
    ssgs: { a: 0.002, d: 0.12, s: 0.35, r: 0.04, lvl: 0.2, ops: [{ cr: 1, wave: 'square' }] }
  };

  // =====================================================================================
  // Songs (all original). Written in a home key, shifted by tr semitones.
  // Lines: bars separated by '|', tokens NAME[:steps] (default 2 steps = an eighth when spb=16).
  // 'r' rest, '~' tie. Bass tokens may be chord degrees: R root, 3, 5, 7, O octave, A approach.
  // Comp tokens: 'x' = chord; arp tokens: 1..n = voicing index (root first).
  // =====================================================================================
  function L() { return Array.prototype.slice.call(arguments).join(' | '); }
  function rests(n, spb) { var a = []; for (var i = 0; i < n; i++) a.push('r:' + spb); return a.join(' | '); }
  function rep(bar, n) { var a = []; for (var i = 0; i < n; i++) a.push(bar); return a.join(' | '); }

  var SONGS = {};

  // ---------- TITLE: hopeful city-pop opening. Eb major, 138 BPM, 32 bars ----------
  (function () {
    var cA = 'Cmaj7 | Bm7b5 E7 | Am7 | Gm7 C7 | Fmaj7 | Em7 A7 | Dm7 | G7sus4 G7';
    var cB = 'Fmaj7 | G6 | Em7 | Am7 | Dm7 | Em7 | Fmaj7 | G7sus4 G7';
    var mA = 'r E5 G5 B5:4 A5 G5 E5 | F5:3 E5:1 D5 F5 E5:4 D5 B4 | C5:6 B4 A4:4 r E5 | D5 F5 Bb5 A5 G5:4 E5 Bb4 | ' +
      'A4:4 C5 E5 G5:4 F5 E5 | E5:4 D5 B4 C#5:4 E5 G5 | F5:6 E5 D5:4 C5 A4 | C5:4 D5 r B4 D5 G5:4';
    var mB7 = 'C6:3 A5:3 G5 A5:4 C6 D6 | D6:3 B5:3 A5 B5:4 D6 E6 | E6:6 D6 B5:4 G5 E5 | A5:4 G5 A5 E5:8 | ' +
      'F5:3 A5:3 C6 D6:4 C6 A5 | G5:3 B5:3 D6 E6:4 D6 B5 | C6:4 A5 C6 E6:6 D6';
    var mB = mB7 + ' | D6:4 C6:4 B5:4 G5:4';
    var mB2 = mB7 + ' | D6 C6 D6 F6 G6:8';
    SONGS.title = {
      name: 'Minamo Heartbeat (Opening)', tempo: 138, tr: 3, spb: 16, bars: 32,
      echo: { beats: 0.75, fb: 0.32, wet: 0.3 },
      chords: L(cA, cB, cA, cB),
      ch: [
        { type: 'mel', inst: 'ssg', vol: 0.85, oct: -12, pan: 0.12, send: 0.45, line: L(mA, mB, mA, mB2) },
        { type: 'mel', inst: 'brass', vol: 0.5, oct: -12, pan: -0.25, send: 0.12, line: L(rests(16, 16), mA, mB2) },
        { type: 'bass', inst: 'bass', vol: 0.8, line: 'R:3 R:1 O:2 R:2 R:3 R:1 O:2 A:2' },
        { type: 'comp', inst: 'ep', vol: 0.5, lo: 57, pan: -0.35, send: 0.2, gate: 0.8, line: 'r x r:1 x:3 r x r:1 x:3' },
        { type: 'comp', inst: 'strings', vol: 0.55, lo: 62, pan: 0.35, gate: 1.02, line: 'x:8 x:8' },
        { type: 'drums', vol: 0.8, seq: 'CAAAAAAF',
          pats: {
            A: { k: 'x.....x.x.....x.', s: '....x.......x...', h: 'X.x.X.x.X.x.X...', o: '..............x.' },
            C: { k: 'x.....x.x.....x.', s: '....x.......x...', h: '..x.X.x.X.x.X...', o: '..............x.', c: 'x...............' },
            F: { k: 'x.....x.x.......', s: '....x.......x.xx', m: '........xx......', t: '..........xx....', h: 'X.x.X.x.........' }
          } }
      ]
    };
  })();

  // ---------- TOWN: bright, bouncy canal life. F major, 124 BPM, 16 bars, light shuffle ----------
  (function () {
    var m = L('G4 C5 E5 G5:4 E5 D5 C5', 'C#5 E5 A5:4 G5 E5 C#5 A4', 'D5:3 F5:1 A5 C6 A5 G5 F5:4', 'G5 r F5 r D5 B4 G4:4',
      'E5 G5 B5:4 A5 G5 E5:4', 'A5 G5 E5 C#5 E5:4 r:4', 'F5 E5 D5 A4 B4 D5 F5 G5', 'E5:4 C5 G4 r G4:1 A4:1 B4 D5',
      'A5:4 G5 A5 C6:4 A5 F5', 'Ab5:4 G5 F5 D5:4 F5 Ab5', 'G5:6 E5 B4:4 D5 E5', 'C#5:4 E5 G5 A5:4 G5 E5',
      'F5 A5 D6:4 C6 A5 F5:4', 'G5 F5 D5 B4 D5 F5 A5 G5', 'E5:4 G5 E5 C#5:4 E5 A4', 'D5 F5 A5 F5 G5 F5 D5 B4');
    SONGS.town = {
      name: 'Canal Morning', tempo: 124, tr: 5, spb: 16, bars: 16, swing: 0.18, swingUnit: 1,
      echo: { beats: 0.75, fb: 0.25, wet: 0.22 },
      chords: 'Cmaj7 | A7 | Dm7 | G7 | Em7 | A7 | Dm7 G7 | C6 G7 | Fmaj7 | Fm7 Bb7 | Em7 | A7 | Dm7 | G7 | C6 A7 | Dm7 G7',
      ch: [
        { type: 'mel', inst: 'ssg', vol: 0.85, oct: -12, pan: 0.1, send: 0.35, gate: 0.7, line: m },
        { type: 'mel', inst: 'marimba', vol: 0.55, oct: 0, pan: -0.3, send: 0.2, line: L(rests(8, 16), m.split(' | ').slice(8).join(' | ')) },
        { type: 'bass', inst: 'bass', vol: 0.8, line: 'R r:1 R:1 O R R r:1 R:1 O A' },
        { type: 'comp', inst: 'ep', vol: 0.55, lo: 57, pan: -0.3, gate: 0.9, line: 'r x:1 r:1 r x:1 r:1 r x:1 r:1 r x:1 r:1' },
        { type: 'comp', inst: 'strings', vol: 0.35, lo: 60, pan: 0.35, gate: 1.02, line: 'x:8 x:8' },
        { type: 'drums', vol: 0.75, seq: 'CAAAAAAF',
          pats: {
            A: { k: 'x.....x.x.......', s: '....x.......x...', p: '....x.......x...', h: 'X.x.X.x.X.x.X.x.', z: '.x.x.x.x.x.x.x.x' },
            C: { k: 'x.....x.x.......', s: '....x.......x...', p: '....x.......x...', h: '..x.X.x.X.x.X.x.', c: 'x...............' },
            F: { k: 'x.....x.x.......', s: '....x.....g.xgxx', h: 'X.x.X.x.X.x.....', m: '..........x.....' }
          } }
      ]
    };
  })();

  // ---------- DATE: romantic upbeat. Bb major, 116 BPM, 16 bars ----------
  (function () {
    var m = L('r G4 C5 D5 E5:6 D5', 'C5:4 A4 C5 E5:4 C5 D5', 'E5:6 B4 D5:4 E5 G5', 'G5:6 E5 C5:8',
      'r A4 D5 E5 F5:6 E5', 'D5:4 B4 D5 F5:4 E5 D5', 'G5:4 E5 D5 C#5:4 E5 G5', 'F5:6 E5 D5:4 B4 G4',
      'A5:4 G5 A5 C6:6 A5', 'B5:4 A5 B5 D6:6 B5', 'E6:4 D6 B5 G5:4 A5 B5', 'C6:6 B5 A5:8',
      'A5 G5 F5 D5 A5:4 G5 F5', 'Ab5:4 G5 F5 C5:4 D5:4', 'E5:4 G5 B5 A5:4 G5 E5', 'F5:4 E5 D5 C5:4 D5:4');
    SONGS.date = {
      name: 'Two Boats, One Sunset', tempo: 116, tr: -2, spb: 16, bars: 16, swing: 0.12, swingUnit: 1,
      echo: { beats: 0.75, fb: 0.3, wet: 0.28 },
      chords: 'Cmaj9 | Fmaj7 | Em7 | Am7 | Dm7 | G7 | Em7 A7 | Dm7 G7 | Fmaj7 | G/F | Em7 | Am7 | Dm7 | Fm6 | Em7 A7 | Dm7 G7sus4',
      ch: [
        { type: 'mel', inst: 'flute', vol: 0.9, pan: 0.1, send: 0.35, line: m },
        { type: 'mel', inst: 'ssg', vol: 0.4, oct: 12, pan: -0.2, send: 0.4, gate: 0.6, line: L(rests(8, 16), m.split(' | ').slice(8).join(' | ')) },
        { type: 'bass', inst: 'bass', vol: 0.75, line: 'R:3 R:1 r R O R 5 R' },
        { type: 'comp', inst: 'ep', vol: 0.55, lo: 55, pan: -0.3, send: 0.2, gate: 0.85, line: 'x:3 x:3 r x:3 x:3 r' },
        { type: 'comp', inst: 'strings', vol: 0.4, lo: 62, pan: 0.35, gate: 1.02, line: 'x:8 x:8' },
        { type: 'drums', vol: 0.7, seq: 'CAAAAAAF',
          pats: {
            A: { k: 'x.....x...x.....', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx' },
            C: { k: 'x.....x...x.....', s: '....x.......x...', h: '..xxx.xxx.xxx.xx', c: 'x...............' },
            F: { k: 'x.....x...x.....', s: '....x.......x.gx', h: 'x.xxx.xxx.xx....', m: '............x...', t: '..............x.' }
          } }
      ]
    };
  })();

  // ---------- NIGHT: calm jazzy neon and water. Ab major, 84 BPM swing, 16 bars ----------
  (function () {
    var m = L('r:4 A4 C5 E5:6 D5', 'F5:4 E5:4 D5:4 B4:4', 'D5:6 E5 B4:8', 'r:4 C5 E5 G5:6 E5',
      'F5:4 A5 C6 E6:6 D6', 'D6:4 B5 G5 F5:4 Ab5:4', 'G5:8 r E5 F#5 G5', 'A5:4 G5 E5 C#5:8',
      'r C5 E5 G5 A5:6 G5', 'Ab5:4 G5 F5 D5:4 F5:4', 'E5:4 G5 B5 D6:6 B5', 'Db6:4 Bb5 Gb5 C6:4 Gb5:4',
      'F5:6 E5 D5:4 C5 A4', 'B4:4 D5 F5 E5:8', 'D5:4 E5 G5 B5:6 r', 'r:4 G5 E5 C#5 E5 G5 A4');
    SONGS.night = {
      name: 'Neon on the Water', tempo: 84, tr: -4, spb: 16, bars: 16, swing: 0.6, swingUnit: 2,
      echo: { beats: 1, fb: 0.38, wet: 0.35 },
      chords: 'Dm9 | G13 | Cmaj9 | Am7 | Dm9 | G7 | Em7 | A7 | Fmaj7 | Fm7 Bb7 | Em7 | Ebm7 Ab7 | Dm9 | G13 | Cmaj9 | Em7 A7',
      ch: [
        { type: 'mel', inst: 'ep', vol: 1.25, pan: 0.15, send: 0.5, gate: 1.0, line: m },
        { type: 'mel', inst: 'bell', vol: 0.3, oct: 12, pan: -0.25, send: 0.6, line: L(rests(8, 16), m.split(' | ').slice(8).join(' | ')) },
        { type: 'bass', inst: 'fbass', vol: 0.85, line: 'R:6 5:2 R:6 A:2' },
        { type: 'comp', inst: 'ep', vol: 0.45, lo: 53, pan: -0.3, send: 0.25, gate: 0.9, line: 'x:6 r:4 x:6' },
        { type: 'comp', inst: 'strings', vol: 0.35, lo: 60, pan: 0.3, gate: 1.02, line: 'x:8 x:8' },
        { type: 'drums', vol: 0.55, seq: 'AAAAAAAF',
          pats: {
            A: { k: 'g.......g.......', b: '....x.......x...', r: 'x...x.x.x...x.x.' },
            F: { k: 'g.......g.......', b: '....x.......x.gx', r: 'x...x.x.x...x...' }
          } }
      ]
    };
  })();

  // ---------- FESTIVAL: Japanese pentatonic, taiko. B minor-ish (A minor + 2), 140 BPM, 16 bars ----------
  (function () {
    var m = L('A5 A5 G5 A5 C6:4 A5 G5', 'E5 G5 A5 G5 E5:4 D5 E5', 'G5:4 E5 D5 D5:4 G4:4', 'A4 C5 D5 E5 G5 E5 A5:4',
      'C6:4 A5 C6 D6:4 C6 A5', 'G5 A5 G5 E5 D5:4 G5:4', 'E5:4 G5 A5 G5:4 E5 D5', 'E5 D5 C5 D5 A4:8',
      'D5 E5 G5 A5 C6:4 A5:4', 'G5 A5 G5 E5 D5:4 E5:4', 'A5:4 C6:4 E6:4 D6 C6', 'D6:4 G5 A5 G5:8',
      'A5 C6 A5 G5 E5 G5 A5:4', 'G5 E5 D5 E5 G5:4 D5:4', 'C5 D5 E5 G5 G5 E5 D5:4', 'E5:4 D5:4 B4:8');
    SONGS.festival = {
      name: 'Lanterns Down the Canal', tempo: 140, tr: 2, spb: 16, bars: 16,
      echo: { beats: 0.5, fb: 0.25, wet: 0.2 },
      chords: 'Am7 | Am7 | G | Am7 | Fmaj7 | G | Em7 | Am7 | Dm7 | Em7 | Fmaj7 | G | Am7 | G | Fmaj7 G | E7sus4 E7',
      ch: [
        { type: 'mel', inst: 'shaku', vol: 0.95, pan: 0.1, send: 0.3, line: m },
        { type: 'mel', inst: 'koto', vol: 0.55, oct: -12, pan: -0.3, send: 0.15, line: L(rests(8, 16), m.split(' | ').slice(8).join(' | ')) },
        { type: 'arp', inst: 'koto', vol: 0.45, lo: 60, pan: 0.35, send: 0.2, gate: 1.4, line: '1 3 2 3 1 3 2 4' },
        { type: 'bass', inst: 'bass', vol: 0.75, line: 'R:4 5 R R:4 5 O' },
        { type: 'drums', vol: 0.85, seq: 'AAAAAAAF',
          pats: {
            A: { T: 'X..x..x.X...x.x.', S: 'x.x.x.xxx.x.x.xx', g: '..x...x...x...x.', p: '....x.......x...' },
            F: { T: 'X.x.X.x.XxxxXxxx', S: 'xxxxxxxxxxxxxxxx', g: '..x...x...x...x.', p: '....x...x.x.x...' }
          } }
      ]
    };
  })();

  // ---------- SAD: slow minor. D minor, 72 BPM, 16 bars ----------
  (function () {
    var m = L('E5:6 D5 C5:4 B4:4', 'A4:6 G4 A4:4 C5:4', 'D5:6 E5 F5:4 A5:4', 'A5:6 B5 G#5:8',
      'A5:6 G5 E5:4 C5:4', 'D5:4 E5:4 F5:4 E5:4', 'D5:6 C5 B4:4 A4:4', 'G#4:8 B4:4 E5:4',
      'C5:6 E5 A5:8', 'B5:4 A5 G5 D5:8', 'E5:6 G5 B5:4 A5:4', 'C6:8 B5:4 A5:4',
      'A5:6 G5 F5:4 E5:4', 'G5:6 E5 D5:4 B4:4', 'C5:6 D5 E5:4 A5:4', 'A5:4 B5:4 G#5:8');
    SONGS.sad = {
      name: 'Low Water', tempo: 72, tr: -7, spb: 16, bars: 16,
      echo: { beats: 0.75, fb: 0.35, wet: 0.35 },
      chords: 'Am | Fmaj7 | Dm7 | E7sus4 E7 | Am7 | Dm9 | Bm7b5 | E7 | Fmaj7 | G | Em7 | Am7 | Dm9 | Em7 | Fmaj7 | E7sus4 E7',
      ch: [
        { type: 'mel', inst: 'flute', vol: 1.0, pan: 0.05, send: 0.45, gate: 0.95, line: m },
        { type: 'arp', inst: 'ep', vol: 0.7, lo: 55, pan: -0.25, send: 0.3, gate: 2.2, line: '1 2 3 4 5 4 3 2' },
        { type: 'bass', inst: 'fbass', vol: 0.7, line: 'R:8 R:8' },
        { type: 'comp', inst: 'strings', vol: 0.5, lo: 57, pan: 0.3, gate: 1.02, line: 'x:8 x:8' }
      ]
    };
  })();

  // ---------- TENDER: gentle waltz for love scenes. E major, 3/4, 76 BPM, 16 bars ----------
  (function () {
    var m = L('E5:4 D5 E5 G5:4', 'D5:8 B4:4', 'C5:4 B4 C5 E5:4', 'G5:8 E5 D5',
      'A5:4 G5 F5 E5:4', 'E5:6 G5 B5:4', 'A5:4 F5:4 D5:4', 'D5:8 r G4',
      'A4 C5 F5:4 E5:4', 'D5 G5 B5:6 A5', 'G5:4 E5 D5 B4:4', 'C5:8 E5:4',
      'F5:4 E5:4 D5:4', 'Ab5:4 G5 F5 D5:4', 'E5:6 D5 C5:4', 'D5:6 F5 G5:4');
    SONGS.tender = {
      name: 'What the Tide Remembers', tempo: 76, tr: -8, spb: 12, bars: 16,
      echo: { beats: 1, fb: 0.3, wet: 0.3 },
      chords: 'Cadd9 | G/B | Am7 | Em7 | Fmaj7 | Cmaj7/E | Dm7 | G7sus4 | Fmaj7 | G | Em7 | Am7 | Dm9 | Fm6 | C/G | G7sus4',
      ch: [
        { type: 'mel', inst: 'flute', vol: 1.0, pan: 0.05, send: 0.35, gate: 0.95, line: m },
        { type: 'mel', inst: 'bell', vol: 0.35, oct: 12, pan: 0.3, send: 0.5, line: L(rests(8, 12), m.split(' | ').slice(8).join(' | ')) },
        { type: 'arp', inst: 'ep', vol: 0.65, lo: 55, pan: -0.25, send: 0.25, gate: 2.0, line: '1 2 3 4 3 2' },
        { type: 'bass', inst: 'fbass', vol: 0.65, line: 'R:12' },
        { type: 'comp', inst: 'strings', vol: 0.45, lo: 59, pan: 0.25, gate: 1.02, line: 'x:12' }
      ]
    };
  })();

  // ---------- TENSION: uneasy confrontation. G minor, 104 BPM, 16 bars ----------
  (function () {
    var m = L('E5 r E5 F5 E5:4 r:4', 'F5 r F5 E5 D5:4 r:4', 'E5 r E5 F5 A5:4 G#5:4', 'A5:4 F5:4 D5:8',
      'r D5 F5 A5 C6:4 A5:4', 'B5:4 G#5:4 D5:4 E5:4', 'C6:4 A5 F5 E5:8', 'G#5 r G#5 A5 B5:4 D6:4',
      'A5 r A5 Bb5 A5:4 E5:4', 'G5 r G5 A5 Bb5:4 E5:4', 'F5 r F5 G5 A5:4 C6:4', 'B5:6 A5 G#5:8',
      'F5:4 E5:4 D5:4 C5:4', 'C5:4 D#5:4 F#5:4 A5:4', 'E5:4 A5:4 C6:8', 'B5:4 G#5:4 F5:4 E5:4');
    SONGS.tension = {
      name: 'Seawall Shadows', tempo: 104, tr: -2, spb: 16, bars: 16,
      echo: { beats: 0.5, fb: 0.3, wet: 0.22 },
      chords: 'Am | Bbmaj7 | Am | Bbmaj7 | Dm7 | E7 | Fmaj7 | E7 | Am | Gm6 | Fmaj7 | E7 | Dm7 | D#dim7 | Am/E | E7b9',
      ch: [
        { type: 'mel', inst: 'ssg', vol: 0.8, oct: -12, pan: 0.1, send: 0.35, gate: 0.75, line: m },
        { type: 'arp', inst: 'ssgs', vol: 0.3, lo: 57, pan: -0.35, send: 0.25, gate: 0.5, line: '2:1 3:1 4:1 3:1 2:1 3:1 4:1 3:1 2:1 3:1 4:1 3:1 2:1 3:1 4:1 3:1' },
        { type: 'bass', inst: 'bass', vol: 0.8, line: 'R:1 R:1 r R R R:1 R:1 r O A' },
        { type: 'comp', inst: 'brass', vol: 0.4, lo: 55, pan: 0.25, send: 0.15, gate: 0.9, line: 'x:3 r:5 r:3 x:3 r' },
        { type: 'comp', inst: 'strings', vol: 0.45, lo: 50, pan: -0.15, gate: 1.0, line: 'x:16' },
        { type: 'drums', vol: 0.75, seq: 'AAAAAAAF',
          pats: {
            A: { k: 'x..x..x...x.....', s: '........x.......', h: 'XgxgXgxgXgxgXgxg' },
            F: { k: 'x..x..x...x.....', s: '........x...xxxx', h: 'XgxgXgxgXgxg....', t: '..............x.' }
          } }
      ]
    };
  })();

  // ---------- ENDING: big emotional finale. D major, 112 BPM, 32 bars ----------
  (function () {
    var cA = 'Cmaj7 | G/B | Am7 | Em7 | Fmaj7 | Cmaj7/E | Dm7 | G7sus4 G7';
    var cB = 'Fmaj7 | G/F | Em7 | A7 | Dm7 | G7 | Cmaj7 Am7 | Dm7 G7';
    var cB2 = 'Fmaj7 | G/F | Em7 | A7 | Dm7 | Fm6 | C/G | G7sus4 G7';
    var mA = L('G4:4 C5 D5 E5:6 G5', 'D5:6 C5 B4:4 G4:4', 'A4:4 C5 E5 A5:6 G5', 'G5:6 E5 B4:8',
      'A4:4 C5 F5 A5:6 G5', 'G5:6 E5 C5:4 E5:4', 'F5:4 E5 D5 A5:4 C6:4', 'C6:4 D6:4 B5:4 G5:4');
    var mB4 = L('A5:4 C6:4 E6:6 D6', 'D6:4 B5 G5 D6:6 C6', 'B5:4 G5 E5 B5:6 D6', 'C#6:6 B5 A5:4 E5:4');
    var mB = L(mB4, 'F5:4 A5:4 D6:6 C6', 'B5:6 A5 G5:4 F5:4', 'E5:4 G5:4 C6:4 B5 A5', 'A5:4 F5:4 G5:8');
    var mB2 = L(mB4, 'F5:4 A5:4 D6:6 E6', 'Ab5:4 C6:4 D6:6 C6', 'E6:4 D6 C6 G5:8', 'C6:4 D6:4 B5:8');
    SONGS.ending = {
      name: 'Words on the Crossing', tempo: 112, tr: 2, spb: 16, bars: 32,
      echo: { beats: 0.75, fb: 0.34, wet: 0.3 },
      chords: L(cA, cB, cA, cB2),
      ch: [
        { type: 'mel', inst: 'ssg', vol: 0.8, pan: 0.1, oct: -12, send: 0.45, line: L(mA, mB, mA, mB2) },
        { type: 'mel', inst: 'brass', vol: 0.5, oct: -12, pan: -0.25, send: 0.15, line: L(rests(16, 16), mA, mB2) },
        { type: 'arp', inst: 'bell', vol: 0.35, lo: 67, pan: 0.4, send: 0.4,
          line: L(rests(8, 16), rep('1 2 3 4 5 4 3 2', 8), rests(8, 16), rep('1 2 3 4 5 4 3 2', 8)) },
        { type: 'bass', inst: 'bass', vol: 0.8, line: 'R:3 R:1 r R R:3 R:1 O A' },
        { type: 'comp', inst: 'ep', vol: 0.45, lo: 57, pan: -0.35, send: 0.2, gate: 0.8, line: 'x:3 x:3 r x:3 x:3 r' },
        { type: 'comp', inst: 'strings', vol: 0.55, lo: 60, pan: 0.3, gate: 1.02, line: 'x:8 x:8' },
        { type: 'drums', vol: 0.8, seq: 'CAAAAAAF',
          pats: {
            A: { k: 'x.......x.x.....', s: '....x.......x...', h: 'X.x.X.x.X.x.X.x.' },
            C: { k: 'x.......x.x.....', s: '....x.......x...', h: '..x.X.x.X.x.X.x.', c: 'x...............' },
            F: { k: 'x.......x.......', s: '....x...x.xx.x.x', m: '........x.x.....', t: '............x.x.', h: 'X.x.X.x.........' }
          } }
      ]
    };
  })();

  // ---------- RADIO: cheeky pirate-radio funk jingle. Eb, 108 BPM, 16th swing, 16 bars ----------
  (function () {
    var m = L('C5:1 r:1 E5:1 G5:1 Bb5 A5 G5:4 r:4', 'r G5:1 A5:1 C6 A5:1 Eb5:1 E5 G5 C5:4',
      'F5:1 r:1 A5:1 C6:1 Eb6 D6 C6:4 r:4', 'r C6:1 D6:1 F6 D6:1 Ab5:1 A5 C6 F5:4',
      'G5 E5:1 C5:1 r Bb4 C5:4 r E5:1 G5:1', 'A5 G5:1 E5:1 r C#5 E5:4 r:4',
      'F5 E5:1 D5:1 A5 F5 G5 F5:1 D5:1 B4 G4', 'C5 r E5 G5 B5:1 Bb5:1 G5 r:4',
      'A5:3 G5:1 A5 C6 r A5 G5 F5', 'E5:3 D5:1 E5 G5 r E5 C#5 A4',
      'D5 F5:1 A5:1 C6 A5 r F5 D5 C5', 'B4 D5:1 F5:1 G5:4 r F5:1 G5:1 A5 B5',
      'C6:4 A5 F5 E5 F5 A5:4', 'G5:4 E5 B4 C#5 E5 G5 A5', 'F5 A5 C6 A5 B5 G5 F5 D5', 'C5 r C6 r G5 F5:1 r:1 D5 B4');
    SONGS.radio = {
      name: 'Radio Minamo Jingle', tempo: 108, tr: 3, spb: 16, bars: 16, swing: 0.28, swingUnit: 1,
      echo: { beats: 0.75, fb: 0.28, wet: 0.25 },
      chords: 'C9 | C9 | F9 | F9 | C9 | A7 | Dm7 G7 | C9 G7#9 | Fmaj7 | Em7 A7 | Dm7 | G7 | Fmaj7 | Em7 A7 | Dm7 G7 | C6 G7',
      ch: [
        { type: 'mel', inst: 'ssg', vol: 0.8, oct: -12, pan: 0.1, send: 0.35, gate: 0.8, line: m },
        { type: 'comp', inst: 'brass', vol: 0.4, lo: 58, pan: -0.25, send: 0.15, gate: 0.9, line: 'x:1 r:1 x:1 r:3 x r x:1 r:1 x:1 r:3' },
        { type: 'comp', inst: 'ep', vol: 0.45, lo: 55, pan: 0.3, gate: 0.9, line: 'r x:1 r:1 r x:1 r:1 r x:1 r:1 r x:1 r:1' },
        { type: 'bass', inst: 'bass', vol: 0.85, line: 'R r:1 R:1 O:1 r:1 R:1 r:1 R r:1 R:1 O:1 7:1 A' },
        { type: 'drums', vol: 0.8, seq: 'AAAAAAAF',
          pats: {
            A: { k: 'x..x......x..x..', s: '....x..g.g..x..g', p: '............x...', h: 'xxxxXxxxxxxxXx.x', o: '..............x.' },
            F: { k: 'x..x......x.....', s: '....x..g.g..xxxx', p: '....x.......x...', h: 'xxxxXxxxxxxx....' }
          } }
      ]
    };
  })();

  if (window.PATCH_OVERRIDES) Object.keys(window.PATCH_OVERRIDES).forEach(function (k) { PATCH[k] = window.PATCH_OVERRIDES[k]; });
  if (window.SONG_OVERRIDES) Object.keys(window.SONG_OVERRIDES).forEach(function (k) { SONGS[k] = window.SONG_OVERRIDES[k]; });
  var TRACKS = ['title', 'town', 'date', 'night', 'festival', 'sad', 'tender', 'tension', 'ending', 'radio', 'rival', 'lowtide'].filter(function (k) { return SONGS[k]; });

  // =====================================================================================
  // Compiler: song data -> sorted event list (no AudioContext needed)
  // =====================================================================================
  function splitBars(str) { return str.split('|').map(function (b) { return b.trim(); }); }
  function toks(bar) {
    return bar.split(/\s+/).filter(Boolean).map(function (t) {
      var p = t.split(':');
      return { n: p[0], d: p[1] ? +p[1] : 2 };
    });
  }

  function compile(id) {
    var S = SONGS[id];
    if (S._c) return S._c;
    var spbar = S.spb, bars = S.bars, total = spbar * bars, tr = S.tr || 0, errs = [];
    // chord timeline
    var chordAt = new Array(total);
    var cb = splitBars(S.chords);
    if (cb.length !== bars) errs.push('chords: ' + cb.length + ' bars, expected ' + bars);
    cb.forEach(function (bar, bi) {
      var items = bar.split(/\s+/).filter(Boolean).map(function (t) { var p = t.split(':'); return { sym: p[0], d: p[1] ? +p[1] : 0 }; });
      var fixed = 0, free = 0;
      items.forEach(function (it) { if (it.d) fixed += it.d; else free++; });
      var each = free ? (spbar - fixed) / free : 0;
      if (each !== Math.floor(each)) errs.push('chord bar ' + (bi + 1) + ' uneven split');
      var s = bi * spbar;
      items.forEach(function (it) {
        var ch = parseChord(it.sym, tr), d = it.d || each;
        for (var k = 0; k < d && s + k < total; k++) chordAt[s + k] = ch;
        s += d;
      });
      if (s !== (bi + 1) * spbar) errs.push('chord bar ' + (bi + 1) + ' sums to ' + (s - bi * spbar));
    });
    for (var z = 0; z < total; z++) if (!chordAt[z]) { errs.push('no chord at step ' + z); chordAt[z] = chordAt[z - 1] || parseChord('C', 0); }

    var evs = [];
    S.ch.forEach(function (spec, ci) {
      var b, s;
      if (spec.type === 'drums') {
        for (b = 0; b < bars; b++) {
          var pat = spec.pats[spec.seq.charAt(b % spec.seq.length)];
          if (!pat) { errs.push('drum pattern missing'); continue; }
          Object.keys(pat).forEach(function (lane) {
            var str = pat[lane];
            if (str.length !== spbar) errs.push('drum lane ' + lane + ' length ' + str.length);
            for (var k = 0; k < spbar; k++) {
              var c = str.charAt(k);
              if (c === '.' || !c) continue;
              evs.push({ s: b * spbar + k, c: ci, m: lane, d: 1, v: c === 'X' ? 1 : c === 'g' ? 0.35 : 0.75 });
            }
          });
        }
        return;
      }
      var lb = splitBars(spec.line);
      lb.forEach(function (bar, bi) {
        var sum = 0; toks(bar).forEach(function (t) { sum += t.d; });
        if (sum !== spbar) errs.push('ch' + ci + ' (' + spec.type + ') bar ' + (bi + 1) + ' sums to ' + sum);
      });
      if (bars % lb.length !== 0) errs.push('ch' + ci + ' has ' + lb.length + ' bars, not a divisor of ' + bars);
      var last = null, oct = spec.oct || 0, lo = spec.lo || (spec.type === 'bass' ? 33 : 55);
      for (b = 0; b < bars; b++) {
        s = b * spbar;
        toks(lb[b % lb.length]).forEach(function (t) {
          if (t.n === 'r') { last = null; }
          else if (t.n === '~') { if (last) last.d += t.d; }
          else {
            var ch = chordAt[s % total], ev = { s: s, c: ci, d: t.d, v: 0.82 + (s % 4 === 0 ? 0.12 : 0) + (s % spbar === 0 ? 0.06 : 0) };
            var nn = noteNum(t.n);
            if (spec.type === 'mel') {
              if (nn === null) errs.push('ch' + ci + ' bad note ' + t.n); else ev.m = nn + tr + oct;
            } else if (spec.type === 'bass') {
              if (nn !== null) ev.m = nn + tr + oct;
              else if (t.n === 'R') ev.m = place(ch.bass, lo);
              else if (t.n === 'O') ev.m = place(ch.bass, lo) + 12;
              else if (t.n === '3' || t.n === '5' || t.n === '7') ev.m = place(ch.root, lo) + degree(ch, t.n);
              else if (t.n === 'A') ev.m = place(chordAt[(s + t.d) % total].bass, lo) - 1;
              else errs.push('ch' + ci + ' bad bass token ' + t.n);
            } else if (spec.type === 'comp') {
              ev.notes = voicing(ch, lo); ev.v = 0.8;
            } else if (spec.type === 'arp') {
              var vo = arpVoicing(ch, lo), idx = (+t.n) - 1;
              if (!(idx >= 0)) errs.push('ch' + ci + ' bad arp token ' + t.n);
              else ev.m = vo[idx % vo.length] + 12 * Math.floor(idx / vo.length) + oct;
              ev.v = 0.7 + (s % 4 === 0 ? 0.12 : 0);
            }
            if (ev.m != null || ev.notes) { evs.push(ev); last = ev; } else last = null;
          }
          s += t.d;
        });
      }
    });
    evs.forEach(function (e) { if (e.s + e.d > total) e.d = total - e.s; });
    evs.sort(function (a, b) { return a.s - b.s || a.c - b.c; });
    S._c = { evs: evs, chordAt: chordAt, total: total, errs: errs };
    return S._c;
  }

  // =====================================================================================
  // Engine (works on AudioContext or OfflineAudioContext)
  // =====================================================================================
  function makeEngine(ac, vols, mutedNow) {
    var E = { ac: ac };
    var len = ac.sampleRate, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0), seed = 22695477;
    for (var i = 0; i < len; i++) { seed = (seed * 1103515245 + 12345) & 0x7fffffff; d[i] = seed / 0x3fffffff - 1; }
    E.noise = buf;
    E.comp = ac.createDynamicsCompressor();
    E.comp.threshold.value = -16; E.comp.knee.value = 10; E.comp.ratio.value = 3.5;
    E.comp.attack.value = 0.005; E.comp.release.value = 0.2;
    E.lim = ac.createDynamicsCompressor();
    E.lim.threshold.value = -3; E.lim.knee.value = 0; E.lim.ratio.value = 20;
    E.lim.attack.value = 0.001; E.lim.release.value = 0.1;
    E.trim = ac.createGain(); E.trim.gain.value = 0.7;
    E.mute = ac.createGain(); E.mute.gain.value = mutedNow ? 0 : 1;
    E.master = ac.createGain();
    E.master.connect(E.comp); E.comp.connect(E.trim); E.trim.connect(E.lim); E.lim.connect(E.mute); E.mute.connect(ac.destination);
    E.music = ac.createGain(); E.music.gain.value = vols.music; E.music.connect(E.master);
    E.sfx = ac.createGain(); E.sfx.gain.value = vols.sfx; E.sfx.connect(E.master);
    return E;
  }

  function tc(x) { return Math.max(0.001, x); }

  function noiseSrc(E, t, dur) {
    var src = E.ac.createBufferSource();
    src.buffer = E.noise; src.loop = true;
    src.start(t, (t * 7.31) % 0.9); src.stop(t + dur);
    return src;
  }
  function cleanupOn(node, list) { node.onended = function () { list.forEach(function (n) { try { n.disconnect(); } catch (e) { /* ignore */ } }); }; }

  // Generic FM / SSG voice
  function voice(E, out, t, midi, dur, vel, P) {
    var ac = E.ac, f = mtof(midi);
    var a = Math.min(P.a, Math.max(0.001, dur * 0.7));
    var tEnd = t + Math.max(dur, a + 0.004), stopAt = tEnd + P.r + 0.03;
    var amp = ac.createGain(), g = amp.gain, pk = vel * P.lvl;
    g.setValueAtTime(0, t);
    g.linearRampToValueAtTime(pk, t + a);
    if (P.s < 1) g.setTargetAtTime(pk * P.s, t + a, tc(P.d / 3));
    g.setTargetAtTime(0, tEnd, tc(P.r / 4));
    amp.connect(out);
    var srcs = [], nodes = [amp], lfo = null, lg;
    if (P.vib && dur > P.vib.delay + 0.08) {
      lfo = ac.createOscillator(); lfo.frequency.value = P.vib.rate;
      lg = ac.createGain(); lg.gain.setValueAtTime(0, t);
      lg.gain.setValueAtTime(0, t + P.vib.delay); lg.gain.linearRampToValueAtTime(P.vib.depth, t + P.vib.delay + 0.2);
      lfo.connect(lg); srcs.push(lfo); nodes.push(lg);
    }
    var ks = f > 500 ? Math.pow(500 / f, 0.5) : 1, vs = 0.65 + 0.35 * vel;
    P.ops.forEach(function (op) {
      var c = ac.createOscillator();
      if (op.wave) c.type = op.wave;
      c.frequency.value = f * op.cr;
      var det = op.det || 0;
      if (P.bend) { c.detune.setValueAtTime(det + P.bend, t); c.detune.linearRampToValueAtTime(det, t + 0.07); } else if (det) c.detune.value = det;
      var cg = ac.createGain(); cg.gain.value = op.lvl == null ? 1 : op.lvl;
      c.connect(cg); cg.connect(amp);
      if (lg) lg.connect(c.detune);
      srcs.push(c); nodes.push(cg);
      if (op.mr) {
        var m = ac.createOscillator();
        m.frequency.value = f * op.mr;
        if (P.bend) { m.detune.setValueAtTime(det + P.bend, t); m.detune.linearRampToValueAtTime(det, t + 0.07); } else if (det) m.detune.value = det;
        if (lg) lg.connect(m.detune);
        var mg = ac.createGain(), dev = f * op.mr * ks * vs, mgg = mg.gain;
        mgg.setValueAtTime(op.i0 * dev, t);
        if (op.ia) { mgg.linearRampToValueAtTime(op.ip * dev, t + op.ia); mgg.setTargetAtTime(op.i1 * dev, t + op.ia, tc(op.id)); }
        else if (op.i1 !== op.i0) mgg.setTargetAtTime(op.i1 * dev, t, tc(op.id));
        m.connect(mg); mg.connect(c.frequency);
        srcs.push(m); nodes.push(mg);
      }
    });
    if (P.breath) {
      var ns = noiseSrc(E, t, stopAt - t), bp = ac.createBiquadFilter(), bg = ac.createGain();
      bp.type = 'bandpass'; bp.frequency.value = Math.min(9000, f * 2); bp.Q.value = 1.5;
      bg.gain.setValueAtTime(0, t); bg.gain.linearRampToValueAtTime(P.breath * vel, t + 0.02);
      bg.gain.setTargetAtTime(P.breath * vel * 0.3, t + 0.02, 0.06); bg.gain.setTargetAtTime(0, tEnd, tc(P.r / 4));
      ns.connect(bp); bp.connect(bg); bg.connect(out); nodes.push(bp, bg);
    }
    srcs.forEach(function (o) { o.start(t); o.stop(stopAt); });
    cleanupOn(srcs[0], nodes);
  }

  // Rhythm section
  function sweepOsc(E, out, t, type, f0, f1, sweep, peak, decay, len) {
    var ac = E.ac, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + sweep);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + 0.002); g.gain.setTargetAtTime(0, t + 0.004, decay);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + len); cleanupOn(o, [g]);
  }
  function noiseHit(E, out, t, ftype, freq, q, peak, decay, len) {
    var ac = E.ac, src = noiseSrc(E, t, len), f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = ftype; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + 0.001); g.gain.setTargetAtTime(0, t + 0.002, decay);
    src.connect(f); f.connect(g); g.connect(out); cleanupOn(src, [f, g]);
  }
  function drum(E, out, t, id, v) {
    switch (id) {
      case 'k': sweepOsc(E, out, t, 'sine', 160, 45, 0.09, v * 0.95, 0.08, 0.45); noiseHit(E, out, t, 'lowpass', 2500, 0.7, v * 0.12, 0.004, 0.03); break;
      case 's': noiseHit(E, out, t, 'highpass', 1400, 0.7, v * 0.42, 0.05, 0.3); sweepOsc(E, out, t, 'triangle', 200, 165, 0.05, v * 0.4, 0.04, 0.2); break;
      case 'h': noiseHit(E, out, t, 'highpass', 7500, 0.7, v * 0.16, 0.012, 0.1); break;
      case 'o': noiseHit(E, out, t, 'highpass', 7000, 0.7, v * 0.14, 0.08, 0.45); break;
      case 'c': noiseHit(E, out, t, 'highpass', 4200, 0.5, v * 0.25, 0.35, 1.8); break;
      case 'r': noiseHit(E, out, t, 'bandpass', 8000, 0.9, v * 0.16, 0.1, 0.5); sweepOsc(E, out, t, 'square', 3150, 3100, 0.1, v * 0.012, 0.08, 0.4); break;
      case 'b': noiseHit(E, out, t, 'bandpass', 2600, 0.8, v * 0.22, 0.03, 0.2); break;
      case 'p':
        noiseHit(E, out, t, 'bandpass', 1300, 1.2, v * 0.3, 0.008, 0.05);
        noiseHit(E, out, t + 0.012, 'bandpass', 1300, 1.2, v * 0.3, 0.008, 0.05);
        noiseHit(E, out, t + 0.024, 'bandpass', 1300, 1.2, v * 0.35, 0.05, 0.3); break;
      case 't': sweepOsc(E, out, t, 'sine', 140, 85, 0.15, v * 0.7, 0.12, 0.5); break;
      case 'm': sweepOsc(E, out, t, 'sine', 210, 130, 0.15, v * 0.6, 0.1, 0.45); break;
      case 'T': sweepOsc(E, out, t, 'sine', 105, 55, 0.25, v * 1.0, 0.18, 0.8); noiseHit(E, out, t, 'lowpass', 500, 0.7, v * 0.35, 0.04, 0.2); break;
      case 'S': sweepOsc(E, out, t, 'sine', 420, 330, 0.05, v * 0.3, 0.035, 0.2); noiseHit(E, out, t, 'bandpass', 2800, 1, v * 0.2, 0.025, 0.15); break;
      case 'g': sweepOsc(E, out, t, 'square', 1250, 1240, 0.1, v * 0.05, 0.06, 0.35); sweepOsc(E, out, t, 'square', 1795, 1785, 0.1, v * 0.04, 0.05, 0.35); break;
      case 'z': noiseHit(E, out, t, 'bandpass', 6000, 1, v * 0.1, 0.025, 0.12); break;
    }
  }

  // =====================================================================================
  // Song player + look-ahead scheduler
  // =====================================================================================
  function Player(E, id, t0, fadeIn) {
    var ac = E.ac, S = SONGS[id];
    this.E = E; this.id = id; this.S = S; this.C = compile(id);
    this.step = 60 / S.tempo / 4;
    this.loopDur = this.C.total * this.step;
    this.t0 = t0; this.i = 0; this.n = 0; this.endAt = Infinity;
    this.out = ac.createGain();
    this.out.gain.setValueAtTime(0, Math.max(0, t0 - 0.06));
    this.out.gain.linearRampToValueAtTime(1, t0 + (fadeIn || 0.02));
    this.out.connect(E.music);
    var ec = S.echo || { beats: 0.75, fb: 0.3, wet: 0.25 };
    this.dly = ac.createDelay(2);
    this.dly.delayTime.value = Math.min(1.9, ec.beats * 60 / S.tempo);
    this.fb = ac.createGain(); this.fb.gain.value = ec.fb;
    this.dlp = ac.createBiquadFilter(); this.dlp.type = 'lowpass'; this.dlp.frequency.value = 2600;
    this.wet = ac.createGain(); this.wet.gain.value = ec.wet;
    this.dly.connect(this.dlp); this.dlp.connect(this.fb); this.fb.connect(this.dly);
    this.dlp.connect(this.wet); this.wet.connect(this.out);
    var self = this;
    this.chs = S.ch.map(function (spec) {
      var g = ac.createGain(); g.gain.value = spec.vol == null ? 0.7 : spec.vol;
      var node = g;
      if (ac.createStereoPanner && spec.pan) { var p = ac.createStereoPanner(); p.pan.value = spec.pan; g.connect(p); node = p; }
      node.connect(self.out);
      if (spec.send) { var sg = ac.createGain(); sg.gain.value = spec.send; node.connect(sg); sg.connect(self.dly); }
      var gate = spec.gate || (spec.type === 'bass' ? 0.85 : spec.type === 'comp' ? 0.85 : 0.9);
      return { spec: spec, node: g, gate: gate, patch: PATCH[spec.inst] };
    });
  }
  Player.prototype.stepTime = function (s) {
    var S = this.S, u = S.swingUnit || 1, t = s * this.step;
    if (S.swing && (s % (2 * u)) === u) t += S.swing * this.step;
    return t;
  };
  Player.prototype.pump = function (until, now) {
    var evs = this.C.evs;
    if (!evs.length) return;
    // if we fell far behind (sleep / heavy throttling), jump forward whole loops
    if (now - (this.t0 + (this.n + 1) * this.loopDur) > 0) {
      var skip = Math.floor((now - this.t0) / this.loopDur);
      if (skip > this.n) { this.n = skip; this.i = 0; }
    }
    var lim = Math.min(until, this.endAt), guard = 0;
    while (guard++ < 4000) {
      var ev = evs[this.i];
      var t = this.t0 + this.n * this.loopDur + this.stepTime(ev.s);
      if (t >= lim) break;
      if (t >= now - 0.005) this.fire(ev, t);
      this.i++;
      if (this.i >= evs.length) { this.i = 0; this.n++; }
    }
  };
  Player.prototype.fire = function (ev, t) {
    var ch = this.chs[ev.c], E = this.E;
    try {
      if (ch.spec.type === 'drums') { drum(E, ch.node, t, ev.m, ev.v); return; }
      var dur = ev.d * this.step * ch.gate;
      if (ev.notes) for (var k = 0; k < ev.notes.length; k++) voice(E, ch.node, t, ev.notes[k], dur, ev.v, ch.patch);
      else voice(E, ch.node, t, ev.m, dur, ev.v, ch.patch);
    } catch (e) { /* never let one note kill the scheduler */ }
  };
  Player.prototype.fadeOut = function (now, len) {
    var g = this.out.gain;
    try { g.cancelScheduledValues(now); } catch (e) { /* ignore */ }
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(0, now + len);
    this.endAt = now + len;
  };
  Player.prototype.dispose = function () {
    var self = this;
    try { this.out.disconnect(); } catch (e) { /* ignore */ }
    try { this.fb.disconnect(); } catch (e) { /* ignore */ }
    this.chs.forEach(function (c) { try { c.node.disconnect(); } catch (e) { /* ignore */ } });
    self.dead = true;
  };

  // =====================================================================================
  // Sound effects
  // =====================================================================================
  function tone(E, out, t, freq, dur, vol, type, f1) {
    var ac = E.ac, o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(freq, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.003);
    g.gain.setValueAtTime(vol, t + Math.max(0.004, dur - 0.015)); g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.01); cleanupOn(o, [g]);
  }
  var lastSfx = {};
  var SFX = {
    blip: function (E, o, t) {
      var ac = E.ac, osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'square'; osc.frequency.value = 1180;
      g.gain.setValueAtTime(0.13, t); g.gain.setTargetAtTime(0, t + 0.008, 0.005);
      osc.connect(g); g.connect(o); osc.start(t); osc.stop(t + 0.03); cleanupOn(osc, [g]);
    },
    cursor: function (E, o, t) { tone(E, o, t, 1760, 0.035, 0.3, 'square', 1500); },
    select: function (E, o, t) { tone(E, o, t, 1318.5, 0.05, 0.28); tone(E, o, t + 0.055, 1975.5, 0.1, 0.28); },
    cancel: function (E, o, t) { tone(E, o, t, 987.8, 0.05, 0.28); tone(E, o, t + 0.06, 659.3, 0.1, 0.28); },
    heart: function (E, o, t) {
      [76, 80, 83, 88, 92, 95].forEach(function (m, i) {
        voice(E, o, t + i * 0.055, m, 0.25, 0.9, PATCH.bell);
        tone(E, o, t + i * 0.055, mtof(m + 12), 0.04, 0.05);
      });
      voice(E, o, t + 0.36, 100, 0.4, 0.6, PATCH.bell);
    },
    heartdown: function (E, o, t) {
      [83, 79, 76, 71].forEach(function (m, i) { tone(E, o, t + i * 0.09, mtof(m), 0.08, 0.25); });
      tone(E, o, t + 0.36, mtof(68), 0.35, 0.25, 'square', mtof(61));
    },
    ripple: function (E, o, t) {
      var ac = E.ac;
      [[560, 8, 70, 0.16, 'sine'], [374, 6.3, 40, 0.1, 'triangle']].forEach(function (p) {
        var osc = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain();
        osc.type = p[4]; osc.frequency.setValueAtTime(p[0], t); osc.frequency.linearRampToValueAtTime(p[0] * 0.72, t + 0.9);
        lfo.frequency.value = p[1]; lg.gain.value = p[2]; lfo.connect(lg); lg.connect(osc.frequency);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(p[3], t + 0.08); g.gain.setTargetAtTime(0, t + 0.6, 0.12);
        osc.connect(g); g.connect(o); osc.start(t); lfo.start(t); osc.stop(t + 1.1); lfo.stop(t + 1.1); cleanupOn(osc, [lg, g]);
      });
      [0.15, 0.42, 0.7].forEach(function (d, i) { tone(E, o, t + d, 320 + i * 90, 0.05, 0.06, 'sine', 900 + i * 150); });
    },
    break: function (E, o, t) {
      var ac = E.ac, osc = ac.createOscillator(), trem = ac.createOscillator(), tg = ac.createGain(), g = ac.createGain();
      osc.type = 'square'; osc.frequency.setValueAtTime(1400, t); osc.frequency.exponentialRampToValueAtTime(70, t + 0.8);
      trem.type = 'square'; trem.frequency.value = 18; tg.gain.value = 0.06;
      g.gain.setValueAtTime(0.08, t); g.gain.setTargetAtTime(0, t + 0.6, 0.1);
      trem.connect(tg); tg.connect(g.gain);
      osc.connect(g); g.connect(o); osc.start(t); trem.start(t); osc.stop(t + 1.1); trem.stop(t + 1.1); cleanupOn(osc, [tg, g]);
      noiseHit(E, o, t, 'highpass', 1800, 0.6, 0.35, 0.25, 1.4);
      drum(E, o, t, 'k', 1);
      voice(E, o, t, 59, 0.5, 0.8, PATCH.brass); voice(E, o, t, 65, 0.5, 0.8, PATCH.brass);
    },
    phone: function (E, o, t) {
      var ac = E.ac;
      [0, 0.55].forEach(function (d) {
        var tt = t + d, osc = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), lp = ac.createBiquadFilter();
        osc.type = 'square'; osc.frequency.value = 1320;
        lfo.type = 'square'; lfo.frequency.value = 16; lg.gain.value = 170; lfo.connect(lg); lg.connect(osc.frequency);
        lp.type = 'lowpass'; lp.frequency.value = 3500;
        g.gain.setValueAtTime(0, tt); g.gain.linearRampToValueAtTime(0.22, tt + 0.01);
        g.gain.setValueAtTime(0.22, tt + 0.4); g.gain.linearRampToValueAtTime(0, tt + 0.43);
        osc.connect(lp); lp.connect(g); g.connect(o); osc.start(tt); lfo.start(tt); osc.stop(tt + 0.45); lfo.stop(tt + 0.45);
        cleanupOn(osc, [lg, lp, g]);
      });
    },
    coin: function (E, o, t) {
      voice(E, o, t, 88, 0.06, 0.8, PATCH.bell); tone(E, o, t, mtof(88), 0.06, 0.08);
      voice(E, o, t + 0.07, 93, 0.4, 0.9, PATCH.bell); tone(E, o, t + 0.07, mtof(93), 0.25, 0.08);
    },
    door: function (E, o, t) {
      var ac = E.ac, src = noiseSrc(E, t, 0.5), bp = ac.createBiquadFilter(), g = ac.createGain();
      bp.type = 'bandpass'; bp.Q.value = 3; bp.frequency.setValueAtTime(500, t); bp.frequency.exponentialRampToValueAtTime(1500, t + 0.32);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.35, t + 0.04); g.gain.setValueAtTime(0.35, t + 0.28); g.gain.linearRampToValueAtTime(0, t + 0.34);
      src.connect(bp); bp.connect(g); g.connect(o); cleanupOn(src, [bp, g]);
      sweepOsc(E, o, t + 0.34, 'sine', 140, 60, 0.1, 0.6, 0.06, 0.3);
      noiseHit(E, o, t + 0.34, 'lowpass', 900, 0.7, 0.25, 0.03, 0.15);
    },
    splash: function (E, o, t) {
      var ac = E.ac, src = noiseSrc(E, t, 0.8), lp = ac.createBiquadFilter(), g = ac.createGain();
      lp.type = 'lowpass'; lp.frequency.setValueAtTime(7000, t); lp.frequency.exponentialRampToValueAtTime(400, t + 0.6);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.7, t + 0.01); g.gain.setTargetAtTime(0, t + 0.03, 0.15);
      src.connect(lp); lp.connect(g); g.connect(o); cleanupOn(src, [lp, g]);
      [0.12, 0.2, 0.31, 0.45, 0.58].forEach(function (d, i) { tone(E, o, t + d, 380 + (i * 173) % 400, 0.045, 0.14, 'sine', 1000 + (i * 211) % 500); });
    },
    fanfare: function (E, o, t) {
      // D major: D5 F#5 A5 (triplet) then D6 chord
      [74, 78, 81].forEach(function (m, i) { voice(E, o, t + i * 0.085, m, 0.08, 0.85, PATCH.brass); tone(E, o, t + i * 0.085, mtof(m + 12), 0.07, 0.06); });
      [74, 78, 81, 86].forEach(function (m) { voice(E, o, t + 0.27, m, 0.55, 0.9, PATCH.brass); });
      tone(E, o, t + 0.27, mtof(90), 0.5, 0.07);
      voice(E, o, t + 0.3, 98, 0.5, 0.6, PATCH.bell);
      drum(E, o, t + 0.27, 'c', 0.7);
    },
    chime: function (E, o, t) { voice(E, o, t, 79, 0.3, 0.7, PATCH.bell); voice(E, o, t + 0.18, 86, 0.6, 0.7, PATCH.bell); }
  };
  var SFX_IDS = Object.keys(SFX);

  // =====================================================================================
  // Public API
  // =====================================================================================
  var ac = null, E = null, players = [], cur = null, curId = null, pending = null, timer = null;
  var vols = { music: 0.5, sfx: 0.6 }, muted = false;
  var LOOK = 0.2, LOOK_HIDDEN = 1.6;

  function hidden() { try { return !!document.hidden; } catch (e) { return false; } }
  function tick() {
    if (!ac) return;
    var now = ac.currentTime, until = now + (hidden() ? LOOK_HIDDEN : LOOK);
    for (var i = players.length - 1; i >= 0; i--) {
      var p = players[i];
      if (now > p.endAt + 0.05) { p.dispose(); players.splice(i, 1); continue; }
      p.pump(until, now);
    }
    if (!players.length && timer) { clearInterval(timer); timer = null; }
  }
  function ensureTimer() { if (!timer) timer = setInterval(tick, 25); }

  function startTrack(id) {
    var now = ac.currentTime, hadOld = false;
    if (cur) { cur.fadeOut(now, 0.6); hadOld = true; }
    cur = new Player(E, id, now + 0.06, hadOld ? 0.5 : 0.03);
    curId = id;
    players.push(cur);
    ensureTimer();
    tick();
  }

  var Audio98 = {
    tracks: TRACKS.slice(),
    sfxIds: SFX_IDS.slice(),
    init: function () {
      if (ac) { if (ac.state === 'suspended' && ac.resume) ac.resume().catch(function () { /* ignore */ }); return true; }
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        ac = new AC();
        E = makeEngine(ac, vols, muted);
        if (ac.state === 'suspended' && ac.resume) ac.resume().catch(function () { /* ignore */ });
        try {
          document.addEventListener('visibilitychange', function () { if (ac && players.length) tick(); });
        } catch (e) { /* ignore */ }
        if (pending) { var p = pending; pending = null; startTrack(p); }
        return true;
      } catch (e) { ac = null; E = null; return false; }
    },
    play: function (id) {
      if (!id) { this.stop(); return; }
      if (!SONGS[id]) return;
      if (!ac) { pending = id; return; }
      if (id === curId && cur) return;
      try {
        if (ac.state === 'suspended' && ac.resume) ac.resume().catch(function () { /* ignore */ });
        startTrack(id);
      } catch (e) { /* ignore */ }
    },
    stop: function () {
      pending = null;
      if (!ac || !cur) { curId = null; cur = null; return; }
      cur.fadeOut(ac.currentTime, 0.4);
      cur = null; curId = null;
    },
    sfx: function (id) {
      if (!ac || muted || !SFX[id]) return;
      var now = ac.currentTime;
      if (lastSfx[id] != null && now - lastSfx[id] < (id === 'blip' ? 0.03 : 0.02) && now >= lastSfx[id]) return;
      lastSfx[id] = now;
      try {
        if (ac.state === 'suspended' && ac.resume) ac.resume().catch(function () { /* ignore */ });
        SFX[id](E, E.sfx, now + 0.005);
      } catch (e) { /* ignore */ }
    },
    setVolume: function (music, sfx) {
      if (typeof music === 'number' && isFinite(music)) vols.music = Math.max(0, Math.min(1, music));
      if (typeof sfx === 'number' && isFinite(sfx)) vols.sfx = Math.max(0, Math.min(1, sfx));
      if (E) {
        var now = ac.currentTime;
        E.music.gain.setTargetAtTime(vols.music, now, 0.03);
        E.sfx.gain.setTargetAtTime(vols.sfx, now, 0.03);
      }
    },
    getVolume: function () { return { music: vols.music, sfx: vols.sfx }; }
  };
  Object.defineProperty(Audio98, 'muted', {
    enumerable: true,
    get: function () { return muted; },
    set: function (v) {
      muted = !!v;
      if (E) {
        var g = E.mute.gain, now = ac.currentTime;
        try { g.cancelScheduledValues(now); } catch (e) { /* ignore */ }
        g.setValueAtTime(g.value, now);
        g.linearRampToValueAtTime(muted ? 0 : 1, now + 0.01);
      }
    }
  });
  Audio98.trackList = function () { return TRACKS.map(function (id) { return { id: id, name: SONGS[id].name || id }; }); };
  Object.defineProperty(Audio98, 'current', { enumerable: true, get: function () { return curId; } });

  // ---- internals for tests (offline rendering, data checks) ----
  function stats(buf) {
    var peak = 0, sum = 0, n = 0, clip = 0;
    for (var c = 0; c < buf.numberOfChannels; c++) {
      var d = buf.getChannelData(c);
      for (var i = 0; i < d.length; i++) { var x = Math.abs(d[i]); if (x > peak) peak = x; if (x >= 0.999) clip++; sum += d[i] * d[i]; n++; }
    }
    // quietest 200 ms window (after the first 0.3 s): detects dropouts / gaps at loop seams
    var d0 = buf.getChannelData(0), w = Math.floor(buf.sampleRate * 0.2), minWin = Infinity;
    for (var s0 = Math.floor(buf.sampleRate * 0.3); s0 + w <= d0.length; s0 += w) {
      var acc2 = 0; for (var j = s0; j < s0 + w; j++) acc2 += d0[j] * d0[j];
      minWin = Math.min(minWin, Math.sqrt(acc2 / w));
    }
    return { peak: +peak.toFixed(4), rms: +Math.sqrt(sum / n).toFixed(4), minWinRms: +(isFinite(minWin) ? minWin : 0).toFixed(4), clipped: clip, seconds: buf.duration };
  }
  function offline(secs, fn) {
    var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext, sr = 44100;
    var oac = new OAC(2, Math.ceil(sr * secs), sr);
    var oe = makeEngine(oac, { music: vols.music, sfx: vols.sfx }, false);
    fn(oe, oac);
    return oac.startRendering().then(stats);
  }
  Audio98._test = {
    SONGS: SONGS, PATCH: PATCH, compile: compile, parseChord: parseChord, noteNum: noteNum,
    renderTrack: function (id, secs, fromBar) {
      secs = secs || 8;
      return offline(secs, function (oe) {
        var p = new Player(oe, id, 0.02, 0.02);
        if (fromBar) { p.t0 = 0.02 - fromBar * p.S.spb * p.step; }
        p.pump(secs, 0);
      });
    },
    renderPCM: function (id, secs) {
      var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext, sr = 32000;
      var oac = new OAC(2, Math.ceil(sr * secs), sr), oe = makeEngine(oac, { music: 0.8, sfx: 0.8 }, false);
      var p = new Player(oe, id, 0.02, 0.02); p.pump(secs, 0);
      return oac.startRendering().then(function (b) { var L = b.getChannelData(0), R = b.getChannelData(1), o = new Int16Array(L.length * 2); for (var i = 0; i < L.length; i++) { o[2 * i] = Math.max(-1, Math.min(1, L[i])) * 32767; o[2 * i + 1] = Math.max(-1, Math.min(1, R[i])) * 32767; } var bin = '', u = new Uint8Array(o.buffer); for (var j = 0; j < u.length; j += 32768) bin += String.fromCharCode.apply(null, u.subarray(j, j + 32768)); return btoa(bin); });
    },
    renderSfx: function (id) { return offline(2, function (oe) { SFX[id](oe, oe.sfx, 0.01); }); },
    state: function () { return { ctx: ac ? ac.state : null, players: players.length, current: curId, timer: !!timer, muted: muted, vols: vols }; }
  };

  window.Audio98 = Audio98;
})();
