// OST overrides (b): town / night / radio.  All melodies original.
// Shared Minamo motif (C major): G4 C5 E5 G5:4 F5 E5 | D5 E5 C5 A4 C5:8 -- quoted (transformed) in town's B section.
(function () {
  'use strict';
  window.SONG_OVERRIDES = window.SONG_OVERRIDES || {};
  window.PATCH_OVERRIDES = window.PATCH_OVERRIDES || {};
  var P = window.PATCH_OVERRIDES, S = window.SONG_OVERRIDES;

  function L() { return Array.prototype.slice.call(arguments).join(' | '); }
  function rests(n) { var a = []; for (var i = 0; i < n; i++) a.push('r:16'); return a.join(' | '); }
  function rep(bar, n) { var a = []; for (var i = 0; i < n; i++) a.push(bar); return a.join(' | '); }
  // build a per-bar line from the chord string: pats[k] is used for bars with k chords
  function byChords(chords, pats) {
    return chords.split('|').map(function (b) {
      var k = b.trim().split(/\s+/).filter(Boolean).length;
      return pats[k] || pats[1];
    }).join(' | ');
  }

  // ---------------------------------------------------------------- patches
  // punchy slap bass with a bright "pop" partial
  P.b_slap = { a: 0.002, d: 0.3, s: 0.45, r: 0.06, lvl: 0.95,
    ops: [{ cr: 1, mr: 1, i0: 5.2, i1: 1.0, id: 0.045 }, { cr: 1, mr: 2, i0: 3.0, i1: 0, id: 0.012, lvl: 0.22 }] };
  // warm Rhodes-style EP for leads (a little longer body, softer tine)
  P.b_ep = { a: 0.003, d: 1.8, s: 0.22, r: 0.35, lvl: 0.45, vib: { rate: 4.6, depth: 5, delay: 0.35 },
    ops: [{ cr: 1, mr: 1, i0: 1.4, i1: 0.28, id: 0.4 }, { cr: 1, mr: 14, i0: 0.8, i1: 0, id: 0.03, lvl: 0.26 }] };
  // vibraphone-ish mallet
  P.b_vibe = { a: 0.002, d: 2.0, s: 0, r: 0.5, lvl: 0.38, vib: { rate: 5.5, depth: 6, delay: 0.05 },
    ops: [{ cr: 1, mr: 4, i0: 0.9, i1: 0.05, id: 0.15 }, { cr: 4, lvl: 0.06 }] };
  // short FM brass stab
  P.b_stab = { a: 0.012, d: 0.2, s: 0.55, r: 0.08, lvl: 0.42,
    ops: [{ cr: 1, mr: 1, i0: 0.5, ip: 3.2, ia: 0.03, i1: 1.7, id: 0.1, det: 5 },
      { cr: 1, mr: 1, i0: 0.5, ip: 2.8, ia: 0.03, i1: 1.4, id: 0.1, det: -6, lvl: 0.7 }] };

  // =====================================================================================
  // TOWN - "Ripples Round Every Corner". Written in C, played in A major (tr -3). 126 BPM, light 16th swing.
  // Form (32 bars): A (hook) | A' (hook again, cycles into F) | B (lighter, in F -> Bb, Minamo motif) | A'' + turnaround
  // =====================================================================================
  (function () {
    var cA = 'Cmaj7 | E7/B | Am7 | C7/G | Fmaj7 | Fm6 | Em7 A7 | Dm7 G7';
    var cA2 = 'Cmaj7 | E7/B | Am7 | C7/G | Fmaj7 | Em7 | Am7 D7 | Gm7 C7';
    var cB = 'Fmaj7 | Gm7 C7 | Am7 Dm7 | Cm7 F7 | Bbmaj7 | Ebmaj7:8 Bm7b5:4 E7:4 | Am7 D7 | Dm7:8 G7sus4:4 G7:4';
    var chords = L(cA, cA2, cB, cA);

    // the hook: a chromatic "bounce" (E-D#-E-G) answered by a falling third, then sequenced
    var h1 = 'E5:3 D#5:1 E5:2 G5:2 r:1 A5:1 G5:2 E5:2 C5:2';
    var h2 = 'D5:3 B4:1 G#4:2 B4:2 E5:3 r:5';
    var h3 = 'C5:3 B4:1 C5:2 E5:2 r:1 G5:1 A5:2 C6:2 A5:2';
    var h4 = 'G5:3 E5:1 Bb4:2 C5:2 E5:3 r:5';
    var a5 = 'A5:2 r:1 A5:1 G5:2 A5:2 C6:3 A5:1 F5:2 E5:2';
    var a6 = 'Ab5:2 r:1 Ab5:1 G5:2 Ab5:2 D6:3 Ab5:1 F5:2 D5:2';
    var a7 = 'G5:3 E5:1 r:1 B4:1 D5:2 C#5:3 E5:1 r:1 G5:1 A5:2';
    var a8 = 'F5:3 E5:1 D5:2 A4:2 B4:2 D5:2 G5:4';
    var mA = L(h1, h2, h3, h4, a5, a6, a7, a8);
    var mA2 = L(h1, h2, h3, h4, a5,
      'G5:2 r:1 G5:1 F#5:2 G5:2 B5:3 G5:1 E5:2 D5:2',
      'C5:2 E5:2 A5:3 G5:1 F#5:2 A5:2 C6:4',
      'Bb5:3 A5:1 G5:2 D5:2 E5:2 G5:2 C6:4');
    var mA3 = L(h1, h2, h3, h4, a5, a6, a7, 'F5:2 A5:2 C6:2 B5:1 A5:1 G5:2 F5:2 D5:2 D#5:2');
    // B: the Minamo motif in F, then in Bb, with shifted rhythm and new endings
    var mB = L('C5:2 F5:2 A5:2 C6:7 Bb5:1 A5:2', 'G5:2 A5:2 F5:2 D5:2 E5:8',
      'E5:6 D5:2 C5:2 D5:2 F5:4', 'Eb5:6 D5:2 C5:4 A4:4',
      'F4:2 Bb4:2 D5:2 F5:7 Eb5:1 D5:2', 'C5:2 D5:2 Bb4:2 G4:2 A4:4 G#4:4',
      'A4:2 C5:2 E5:2 A5:6 F#5:2 A5:2', 'F5:2 E5:2 D5:2 A4:2 C5:4 B4:2 D5:1 D#5:1');
    // brass answers in the gaps of the hook bars
    var resp = L('r:16', 'r:10 B4:1 D5:1 r:1 E5:1 G#5:2', 'r:16', 'r:10 C5:1 E5:1 r:1 G5:1 Bb5:2', rests(3), 'r:12 A5:1 r:1 B5:2');
    var resp2 = resp.replace('r:12 A5:1 r:1 B5:2', 'r:12 G5:1 r:1 Bb5:2');
    var brass = L(resp, resp2, rests(8), resp);

    var bA = byChords(chords.split('|').slice(0, 16).join('|'), { 1: 'R:2 r:1 R:1 O:2 R:2 5:2 r:1 5:1 O:2 A:2', 2: 'R:2 r:1 R:1 O:2 A:2 R:2 r:1 R:1 O:2 A:2' });
    var bB = byChords(cB, { 1: 'R:4 3:4 5:4 A:4', 2: 'R:4 A:4 R:4 A:4', 3: 'R:4 A:4 R:4 A:4' });
    var bA3 = byChords(cA, { 1: 'R:2 r:1 R:1 O:2 R:2 5:2 r:1 5:1 O:2 A:2', 2: 'R:2 r:1 R:1 O:2 A:2 R:2 r:1 R:1 O:2 A:2' });
    var compA = 'r:2 x:2 r:1 x:1 r:2 r:2 x:2 r:1 x:1 r:2', compB = 'x:6 r:2 r:2 x:4 r:2';

    S.town = {
      name: 'Ripples Round Every Corner', tempo: 126, tr: -3, spb: 16, bars: 32, swing: 0.14, swingUnit: 1,
      echo: { beats: 0.75, fb: 0.25, wet: 0.2 },
      chords: chords,
      ch: [
        { type: 'mel', inst: 'ssg', vol: 0.8, pan: 0.1, send: 0.3, gate: 0.72, line: L(mA, mA2, rests(8), mA3) },
        { type: 'mel', inst: 'marimba', vol: 0.5, oct: -12, pan: -0.3, send: 0.15, line: L(rests(8), mA2, rests(8), mA3) },
        { type: 'mel', inst: 'flute', vol: 0.85, pan: 0.05, send: 0.35, gate: 0.95, line: L(rests(16), mB, rests(8)) },
        { type: 'mel', inst: 'bell', vol: 0.2, oct: 12, pan: 0.35, send: 0.45, line: L(rests(16), mB, rests(8)) },
        { type: 'mel', inst: 'b_stab', vol: 0.55, pan: -0.2, send: 0.2, gate: 0.8, line: brass },
        { type: 'bass', inst: 'b_slap', vol: 0.78, lo: 36, line: L(bA, bB, bA3) },
        { type: 'comp', inst: 'ep', vol: 0.5, lo: 55, pan: -0.3, send: 0.15, gate: 0.7, line: L(rep(compA, 16), rep(compB, 8), rep(compA, 8)) },
        { type: 'comp', inst: 'strings', vol: 0.3, lo: 60, pan: 0.35, gate: 1.02, line: L(rests(8), rep('x:8 x:8', 24)) },
        { type: 'drums', vol: 0.72, seq: 'CAAAAAAFCAAAAAAGLBBBBBBHCAAAAAAF',
          pats: {
            A: { k: 'x.....x.x.......', s: '....x.......x...', h: 'X.x.X.x.X.x.X.x.', z: '.x.x.x.x.x.x.x.x' },
            C: { k: 'x.....x.x.......', s: '....x.......x...', h: '..x.X.x.X.x.X.x.', c: 'x...............', g: '..........x.....' },
            F: { k: 'x.....x.x.......', s: '....x.....x.x.xx', h: 'X.x.X.x.........', m: '........xx......', t: '............x.x.' },
            G: { k: 'x.......x.......', s: '....x...gxgxxxxx', h: 'X.x.X.x.........', o: '......x.........' },
            L: { k: 'x.......x.......', b: '....x.......x...', z: 'x.x.x.x.x.x.x.x.', c: 'g...............' },
            B: { k: 'x.......x.x.....', b: '....x.......x...', z: 'x.x.x.x.x.x.x.x.', h: '..g...g...g...g.' },
            H: { k: 'x.......x.......', b: '....x...........', s: '..........x.xxxx', m: '......x.x.......', z: 'x.x.x.x.........' }
          } }
      ]
    };
  })();

  // =====================================================================================
  // NIGHT - "Rooftop, After the Lamps". Written in C, played in Bb major (tr -2). 80 BPM, swung 8ths.
  // Form (24 bars): A (hook) | B (bridge, modulates to Eb via Bbm7-Eb7, returns via ii-V) | A' (+ vibes, turnaround)
  // =====================================================================================
  (function () {
    var cA = 'Fmaj9 | Em7 A7b9 | Dm9 | G13 | Em7 | Am9 | Fm9 Bb13 | Cmaj9:8 Bbm7:4 Eb7:4';
    var cB = 'Abmaj9 | Gm7 C7 | Fm9 | Bb13 | Ebmaj9 | Cm9 | Am7b5 D7b9 | Gm9 C13';
    var cA2 = 'Fmaj9 | Em7 A7b9 | Dm9 | G13 | Em7 | Am9 | Fm9 Bb13 | Cmaj9:8 Gm7:4 C13:4';
    var chords = L(cA, cB, cA2);

    // the hook: a lazy rising sixth that sighs back down, answered, then sequenced a third lower
    var core = L('A4:2 C5:2 A5:6 G5:2 E5:4', 'r:2 G5:1 F5:1 E5:2 D5:2 C#5:6 r:2',
      'F4:2 A4:2 F5:6 E5:2 C5:4', 'r:2 F5:1 E5:1 D5:2 C5:2 B4:6 r:2',
      'r:2 B4:1 D5:1 G5:3 B5:5 A5:2 G5:2', 'A5:3 G5:1 E5:2 C5:2 D5:2 E5:2 G5:4',
      'Ab5:3 G5:1 F5:2 C5:2 D5:4 Ab5:4');
    var mA = L(core, 'E5:2 D5:2 E5:4 Db5:3 F5:1 G5:4');
    var mA2 = L(core, 'E5:2 D5:2 E5:4 D5:3 F5:1 Bb4:4');
    var mB = L('r:3 Eb5:1 F5:2 G5:2 Ab5:3 G5:1 Eb5:4', 'D5:3 Eb5:1 F5:2 G5:2 E5:4 C5:2 Bb4:2',
      'r:3 Ab4:1 C5:2 Eb5:2 G5:4 F5:2 Eb5:2', 'D5:6 F5:2 Ab5:4 G5:4',
      'G5:3 F5:1 G5:2 Bb5:2 D6:4 C6:2 Bb5:2', 'D6:2 C6:2 Bb5:2 G5:6 Eb5:4',
      'Eb5:3 D5:1 C5:2 A4:2 F#5:4 Eb5:4', 'F5:3 D5:1 A5:4 G5:3 E5:1 r:4');

    var bass = byChords(chords, { 1: 'R:6 5:2 O:4 r:2 A:2', 2: 'R:6 A:2 R:6 A:2', 3: 'R:6 A:2 R:4 R:2 A:2' });

    S.night = {
      name: 'Rooftop, After the Lamps', tempo: 80, tr: -2, spb: 16, bars: 24, swing: 0.42, swingUnit: 2,
      echo: { beats: 0.75, fb: 0.36, wet: 0.32 },
      chords: chords,
      ch: [
        { type: 'mel', inst: 'b_ep', vol: 1.25, pan: 0.12, send: 0.45, gate: 1.0, line: L(mA, mB, mA2) },
        { type: 'mel', inst: 'b_vibe', vol: 0.3, oct: 12, pan: -0.3, send: 0.55, line: L(rests(16), mA2) },
        { type: 'mel', inst: 'flute', vol: 0.4, oct: -12, pan: -0.25, send: 0.4, gate: 0.95, line: L(rests(8), mB, rests(8)) },
        { type: 'bass', inst: 'fbass', vol: 0.82, lo: 36, line: bass },
        { type: 'comp', inst: 'ep', vol: 0.42, lo: 52, pan: -0.3, send: 0.25, gate: 0.9, line: 'x:6 r:2 x:6 r:2' },
        { type: 'comp', inst: 'strings', vol: 0.32, lo: 58, pan: 0.3, gate: 1.02, line: 'x:8 x:8' },
        { type: 'drums', vol: 0.55, seq: 'AAAAAAAF',
          pats: {
            A: { k: 'x.........g.....', b: '....x.......x...', r: 'x...x.x.x...x.x.', h: '....g.......g...' },
            F: { k: 'x.........g.....', b: '....x.......x.gx', r: 'x...x.x.x...x...', m: '..........g.....' }
          } }
      ]
    };
  })();

  // =====================================================================================
  // RADIO - "Radio Minamo, 88.9 Underwater". Written in A dorian, played in G minor (tr -2). 96 BPM, lazy 16th swing.
  // Form (24 bars): A (jingle hook over Am9-D9 vamp) | A' (hook again, to G13) | B (call & response bridge, bII7-i)
  // =====================================================================================
  (function () {
    var cA = 'Am9 | D9 | Am9 | D9 | Fmaj7 | Em7 A7 | Dm9 | E7sus4 E7#9';
    var cA2 = 'Am9 | D9 | Am9 | D9 | Fmaj7 | Em7 A7 | Dm9 | G13';
    var cB = 'Cmaj9 | Bm7b5 E7 | Am9 | Gm7 C9 | Fmaj9 | Fm9 Bb13 | Am9 A7 | Dm9 E7#9';
    var chords = L(cA, cA2, cB);

    // jingle: "Ra-di-o ... Mi-na-MO!" then a cheeky answer
    var j1 = 'A4:1 C5:1 E5:2 r:2 G5:1 E5:1 A5:4 r:2 G5:1 A5:1';
    var j2 = 'C6:2 A5:1 F#5:1 r:1 E5:1 D5:2 r:2 E5:1 F#5:1 A5:2 r:2';
    var j4 = 'C6:2 A5:1 F#5:1 r:1 E5:1 D5:1 C5:1 r:2 A4:1 C5:1 D5:4';
    var r5 = 'r:2 A5:1 G5:1 A5:2 C6:2 r:1 B5:1 A5:2 E5:4';
    var r6 = 'G5:2 r:1 E5:1 G5:2 B5:2 A5:3 G5:1 E5:2 C#5:2';
    var r7 = 'D5:1 E5:1 F5:2 r:1 A5:3 C6:2 A5:1 F5:1 r:2 E5:2';
    var mA = L(j1, j2, j1, j4, r5, r6, r7, 'D5:2 r:1 E5:1 A5:2 r:2 G#5:2 r:1 G5:1 E5:2 D5:2');
    var mA2 = L(j1, j2, j1, j4, r5, r6, r7, 'F5:2 r:1 G5:1 B5:2 r:2 A5:2 r:1 G5:1 E5:2 D5:2');
    var mB = L('E5:1 G5:1 B5:2 r:1 A5:1 G5:2 r:8', 'D5:1 F5:1 A5:2 r:1 F5:1 D5:2 r:8',
      'C5:1 E5:1 G5:2 r:1 B5:1 A5:2 r:8', 'Bb4:1 D5:1 F5:2 r:1 A5:1 G5:2 E5:1 F5:1 G5:2 Bb5:2 A5:2',
      'A5:4 G5:2 E5:2 r:2 C5:1 E5:1 G5:4', 'Ab5:4 G5:2 Eb5:2 r:2 D5:1 F5:1 Ab5:4',
      'G5:3 E5:1 C5:2 A4:2 C#5:2 E5:2 G5:2 Bb5:2', 'A5:2 F5:1 E5:1 D5:2 C5:2 B4:2 G#4:2 G5:2 r:2');
    // brass: punches at the ends of A phrases, answers in the bridge
    var brA = L(rests(7), 'r:12 G#4:1 r:1 B4:2');
    var brA2 = L(rests(7), 'r:12 B4:1 r:1 D5:2');
    var brB = L('r:8 D5:1 r:1 E5:1 r:1 G5:2 r:2', 'r:8 G#4:1 r:1 B4:1 r:1 D5:2 r:2', 'r:8 E5:1 r:1 G5:1 r:1 A5:2 r:2', rests(5));

    var grooveA = { 1: 'R:3 R:1 r:2 O:1 R:1 r:2 7:1 O:1 r:1 5:1 3:1 A:1', 2: 'R:3 R:1 r:2 O:1 A:1 R:3 R:1 r:2 O:1 A:1' };
    var grooveB = { 1: 'R:2 r:1 O:1 r:2 R:1 O:1 r:2 5:2 7:2 A:2', 2: 'R:3 R:1 r:2 O:1 A:1 R:3 R:1 r:2 O:1 A:1' };
    var bass = L(byChords(L(cA, cA2), grooveA), byChords(cB, grooveB));

    S.radio = {
      name: 'Radio Minamo, 88.9 Underwater', tempo: 96, tr: -2, spb: 16, bars: 24, swing: 0.2, swingUnit: 1,
      echo: { beats: 0.75, fb: 0.3, wet: 0.24 },
      chords: chords,
      ch: [
        { type: 'mel', inst: 'ssg', vol: 0.78, pan: 0.1, send: 0.32, gate: 0.8, line: L(mA, mA2, mB) },
        { type: 'mel', inst: 'b_vibe', vol: 0.3, pan: -0.35, send: 0.4, line: L(rests(8), mA2, rests(8)) },
        { type: 'mel', inst: 'b_stab', vol: 0.6, pan: -0.2, send: 0.2, gate: 0.8, line: L(brA, brA2, brB) },
        { type: 'bass', inst: 'b_slap', vol: 0.85, lo: 36, line: bass },
        { type: 'comp', inst: 'b_ep', vol: 0.55, lo: 55, pan: 0.3, send: 0.2, gate: 0.85, line: 'x:3 r:3 x:1 r:3 x:2 r:4' },
        { type: 'comp', inst: 'strings', vol: 0.22, lo: 60, pan: -0.3, gate: 1.02, line: 'x:16' },
        { type: 'drums', vol: 0.78, seq: 'CAAAAAAFAAAAAAAFDBBBBBBF',
          pats: {
            A: { k: 'x......x..x.....', s: '....x..g....x..g', h: 'x.gxx.g.x.gxx.g.' },
            C: { k: 'x......x..x.....', s: '....x..g....x..g', h: '..gxx.g.x.gxx.g.', c: 'g...............' },
            F: { k: 'x......x..x.....', s: '....x..g.g.gxxxx', h: 'x.gxx.g.x.g.....', o: '......x.........' },
            D: { k: 'x......x..x.....', s: '....x..g....x..g', h: '..gxx.g.x.gxx.g.', o: 'x...............', z: '..x...x...x...x.' },
            B: { k: 'x......x..x.....', s: '....x..g....x..g', h: 'x.gxx.g.x.gxx.g.', z: '..x...x...x...x.', p: '............x...' }
          } }
      ]
    };
  })();
})();
