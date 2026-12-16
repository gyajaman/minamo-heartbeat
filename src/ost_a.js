// OST overrides (a): 'title', 'ending', 'lowtide'. All melodies original; built on the shared Minamo motif
//   G4 C5 E5 G5:4 F5 E5 | D5 E5 C5 A4 C5:8   (written in C, transposed via tr / key changes below)
(function () {
  'use strict';
  window.SONG_OVERRIDES = window.SONG_OVERRIDES || {};
  window.PATCH_OVERRIDES = window.PATCH_OVERRIDES || {};

  // ---------------- patches ----------------
  // bright FM slap bass: hard index pop on the attack, short body
  window.PATCH_OVERRIDES.a_slap = { a: 0.001, d: 0.28, s: 0.45, r: 0.06, lvl: 0.95,
    ops: [{ cr: 1, mr: 1, i0: 6.0, i1: 1.0, id: 0.035 }, { cr: 1, mr: 3, i0: 3.2, i1: 0, id: 0.01, lvl: 0.28 }] };
  // soft glass bell / celesta for the low-tide night
  window.PATCH_OVERRIDES.a_glass = { a: 0.003, d: 2.2, s: 0, r: 0.8, lvl: 0.34,
    ops: [{ cr: 1, mr: 4, i0: 1.4, i1: 0.1, id: 0.5 }, { cr: 3, mr: 1, i0: 0.5, i1: 0, id: 0.2, lvl: 0.12 }] };
  // warm slow pad (choir-ish detuned pair with an octave sheen)
  window.PATCH_OVERRIDES.a_pad = { a: 0.6, d: 1.5, s: 0.9, r: 0.9, lvl: 0.16, vib: { rate: 4.4, depth: 6, delay: 0.5 },
    ops: [{ cr: 1, mr: 1, i0: 0.7, i1: 0.6, id: 1, det: 6 }, { cr: 1, mr: 1, i0: 0.7, i1: 0.6, id: 1, det: -6 }, { cr: 2, lvl: 0.18 }] };

  // ---------------- helpers ----------------
  function L() { return Array.prototype.slice.call(arguments).join(' | '); }
  function R(n) { var a = []; for (var i = 0; i < n; i++) a.push('r:16'); return a.join(' | '); }
  function rep(bar, n) { var a = []; for (var i = 0; i < n; i++) a.push(bar); return a.join(' | '); }
  var PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var NM = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  // transpose every note token of a line by n semitones (rests, ties and durations kept)
  function tp(line, n) {
    return line.replace(/\b([A-G])(#|b)?(-?\d)\b/g, function (all, l, a, o) {
      var m = 12 * (+o + 1) + PC[l] + (a === '#' ? 1 : a === 'b' ? -1 : 0) + n;
      return NM[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
    });
  }
  // pad line: one long chord per bar, or two halves when the chord bar has two symbols
  function padLine(chords, one, two) {
    return chords.split('|').map(function (b) { return b.trim().split(/\s+/).length > 1 ? two : one; }).join(' | ');
  }

  // =====================================================================================
  // 1. TITLE  "Minamo Heartbeat (Main Theme)"   Bb major (C + tr -2), 140 BPM, 40 bars
  //    Intro 1-4 | A 5-12 | A' 13-20 | Bridge 21-28 | Climax (up a tone) 29-36 | Turnaround 37-40
  // =====================================================================================
  (function () {
    var cI = 'Abmaj7 | Bb6 | Abmaj7 Bb6 | G7sus4 G7';
    var cA = 'Cmaj7 | Am7 | Fmaj7 | G7sus4 G7 | Cmaj7 | Am7 D7 | Dm7 G7 | C6';
    var cA2 = 'Cmaj7 | Am7 | Fmaj7 | G7sus4 G7 | Cmaj7 | Am7 D7 | Fm7 Bb7 | Cmaj7 C7';
    var cB = 'Fmaj7 | G/F | Em7 | Am7 | Dm7 | Fm6 | Em7 | A7sus4 A7';
    var cC = 'Dmaj7 | Bm7 | Gmaj7 | A7sus4 A7 | Dmaj7 | Bm7 E7 | Gmaj7 F#m7 | Em7 A7';
    var cT = 'Bbmaj7 | C6 | D | G7sus4 G7';
    var chords = L(cI, cA, cA2, cB, cC, cT);

    // hook: motif + tresillo answer
    var hook1 = L('G4 C5 E5 G5:4 F5 E5:4', 'D5 E5 C5 A4 C5:8', 'A5:3 G5:3 E5:2 F5:3 E5:3 C5:2', 'D5:3 C5:3 D5:2 G5:4 F5 D5');
    var hook2 = L('G4 C5 E5 G5:4 F5 E5 D5', '~ E5 C5 A4 C5:8');           // pushed (anticipated) restatement
    var mA = L(hook1, hook2, 'A5:3 G5:3 F5:2 D5:3 E5:3 F5:2', 'E5:6 D5:2 C5:4 r:4');
    var mA2 = L(hook1, hook2, 'Ab5:3 G5:3 F5:2 D5:3 F5:3 Ab5:2', 'G5:6 E5:2 C5:4 r:4'); // backdoor cadence
    var mB = L('C6:6 A5:6 E5:4', 'r:16', 'B5:6 G5:6 D5:4', 'r:16', 'A5:6 F5:6 C5:4', 'r:16',
      'E5 F#5 G5 A5 B5:4 D6 B5', 'A5:6 G5:2 E5:4 C#5:2 E5:2');
    var mC = L(tp(hook1, 2), tp(hook2, 2), 'B5:3 A5:3 G5:2 A5:3 F#5:3 E5:2', 'G5:3 F#5:3 E5:2 C#5:3 E5:3 G5:2');
    var mT = L('F5:3 D5:3 F5:2 A5:8', 'G5:3 E5:3 G5:2 C6:8', 'A5:3 F#5:3 A5:2 D6:8', '~:4 r:12');
    var lead = L(R(4), mA, mA2, mB, mC, mT);

    var brass = L(
      // intro fanfare: the motif's rising arpeggio climbing bVI -> bVII
      'Eb4 Ab4 C5 Eb5:6 G5 Eb5', 'F4 Bb4 D5 F5:6 G5 F5', 'Ab5:3 G5:3 Eb5:2 Bb5:3 Ab5:3 F5:2', 'G5:6 F5 D5:4 B4:4',
      R(7), 'r:12 G4:1 A4:1 B4:2',
      // A': answers in the held notes, thirds in the backdoor cadence
      'r:16', 'r:10 E5:1 G5:1 A5:2 G5:2', 'r:16', 'r:16', 'r:16', 'r:10 D5:1 F#5:1 A5:2 F#5:2',
      'F5:3 Eb5:3 C5:2 Bb4:3 D5:3 F5:2', 'E5:6 C5:2 G4:4 G4:1 A4:1 Bb4:2',
      // bridge: call (SSG) and response (brass), then both climb
      'r:16', 'r:2 B4:2 D5:2 G5:6 F5:2 D5:2', 'r:16', 'r:2 C5:2 E5:2 A5:6 G5:2 E5:2', 'r:16', 'r:2 Ab4:2 C5:2 F5:6 D5:2 C5:2',
      'B4 D5 E5 F#5 G5:4 B5 G5', 'E5:6 D5:2 C#5:4 A4:2 C#5:2',
      // climax: an octave under the lead
      tp(mC, -12),
      // turnaround in thirds, then a run down into the intro
      'D5:3 Bb4:3 D5:2 F5:8', 'E5:3 C5:3 E5:2 G5:8', 'F#5:3 D5:3 F#5:2 A5:8', 'G5:3 F5:3 D5:2 B4:2 G4:2 F4:2 D4:2');

    var pA = 'R:3 R:1 O:2 r:1 R:1 R:3 5:1 O:2 A:2';
    var pA2 = 'R:2 O:1 R:1 r:1 R:1 O:2 R:2 5:1 R:1 O:2 7:1 A:1';
    var pBr1 = 'R:6 R:2 r:4 5:2 O:2';
    var pBr2 = 'R:4 3:4 5:4 A:4';
    var pC = 'R:1 r:1 O:1 r:1 R:2 O:2 R:1 r:1 O:1 r:1 5:2 A:2';
    var pT = 'R:3 R:3 R:2 O:3 R:3 A:2';
    var bass = L(rep(pA, 12), rep(pA2, 8), rep(pBr1, 4), rep(pBr2, 4), rep(pC, 8), rep(pT, 3), 'R:3 R:3 R:2 5:2 7:2 O:2 A:2');

    var pE = 'x:3 x:3 r:2 x:3 x:3 r:2';
    var ep = L(rep(pE, 20), rep('x:8 x:8', 4), rep(pE, 12), rep('x:3 x:3 x:2 x:3 x:3 x:2', 3), pE);
    var strings = L(rep('x:8 x:8', 4), R(8), rep('x:8 x:8', 28));
    var bells = L(R(20), rep('2 3 4 5 4 3 2 3', 16), R(4));

    window.SONG_OVERRIDES.title = {
      name: 'Minamo Heartbeat (Main Theme)', tempo: 140, tr: -2, spb: 16, bars: 40,
      echo: { beats: 0.75, fb: 0.3, wet: 0.26 },
      chords: chords,
      ch: [
        { type: 'mel', inst: 'ssg', vol: 0.85, pan: 0.12, send: 0.42, line: lead },
        { type: 'mel', inst: 'brass', vol: 0.52, pan: -0.22, send: 0.14, line: brass },
        { type: 'bass', inst: 'a_slap', vol: 0.72, line: bass },
        { type: 'comp', inst: 'ep', vol: 0.45, lo: 52, pan: -0.35, send: 0.18, gate: 0.8, line: ep },
        { type: 'comp', inst: 'strings', vol: 0.42, lo: 58, pan: 0.35, gate: 1.02, line: strings },
        { type: 'arp', inst: 'bell', vol: 0.22, lo: 74, pan: 0.45, send: 0.4, line: bells },
        { type: 'drums', vol: 0.78, seq: 'IAAF' + 'CAAAAAAF' + 'CPPPPPPF' + 'QQQQBBBG' + 'CPPPCPPF' + 'EEEF',
          pats: {
            I: { k: 'x.....x...x.....', s: '....x.......x...', h: '..x...x...x...x.', c: 'x...............' },
            A: { k: 'x.....x.x.....x.', s: '....x..g....x...', h: 'x.x.x.x.x.x.x...', o: '..............x.' },
            P: { k: 'x.....x.x.....x.', s: '....x..g....x...', p: '....x.......x...', h: 'x.x.X.x.x.x.X...', o: '..............x.' },
            C: { k: 'x.....x.x.....x.', s: '....x..g....x...', h: '..x.x.x.x.x.x...', o: '..............x.', c: 'x...............' },
            F: { k: 'x.....x.x.......', s: '....x.......x.xx', m: '........xx......', t: '..........xx....', h: 'x.x.x.x.........' },
            Q: { k: 'x.........x.....', s: '........x.......', r: 'x.g.x.g.x.g.x.g.' },
            B: { k: 'x...x...x...x...', s: '....x.......x...', h: 'x...x...x...x...', o: '..x...x...x...x.' },
            G: { k: 'x...x...x...x...', s: 'x.x.x.x.xgxgxxXX', t: '..............x.' },
            E: { k: 'x.....x.x.......', s: '....x.......x...', p: '....x.......x...', h: '..x.x.x.x.x.x.x.', c: 'x...............' }
          } }
      ]
    };
  })();

  // =====================================================================================
  // 2. ENDING  "Words at Low Tide (Credits)"   Bb major (C + tr -2), 84 BPM half-time, 30 bars
  //    Intro 1-2 | A (tender, flute) 3-10 | B (swell) 11-18 | Climax (up a tone) 19-26 | Coda 27-30
  // =====================================================================================
  (function () {
    var cI = 'Fmaj7 | G7sus4';
    var cA = 'Cmaj7 | Am7 Am7/G | Fmaj7 | Em7 A7 | Dm7 | G7 | Em7 A7 | Dm7 C7';
    var cB = 'Fmaj7 | G/F | Em7 | A7 | Dm7 | Gm7 C7 | Bbmaj7 | A7sus4 A7';
    var cC = 'Dmaj7 | Bm7 Bm7/A | Gmaj7 | F#m7 B7 | Em7 | A7 | Gmaj7 A7 | D';
    var cK = 'Gmaj7 | Gm6 | Dmaj7 | Gm7 C7sus4';
    var chords = L(cI, cA, cB, cC, cK);

    // A: motif, warm answer, motif sequenced up to ii, soaring cadence
    var mA = L('G4 C5 E5 G5:4 F5 E5:4', 'D5 E5 C5 A4 C5:8', 'A5:4 G5:2 F5:2 E5:4 D5:2 C5:2', 'B4:4 D5:2 E5:2 G5:4 E5:2 C#5:2',
      'A4 D5 F5 A5:4 G5 F5:4', 'E5 F5 D5 B4 D5:8', 'B5:6 A5:2 G5:4 E5:4', 'D5:6 F5:2 E5:4 G5:4');
    // B: new long-note theme, same rhythm each bar so it is easy to sing
    var mB = L('A5:6 G5:2 A5:4 C6:4', 'B5:6 A5:2 G5:8', 'G5:6 F#5:2 G5:4 B5:4', 'A5:6 G5:2 E5:8',
      'F5:6 E5:2 F5:4 A5:4', 'Bb5:6 A5:2 G5:4 E5:4', 'D5:4 F5:4 A5:8', 'G5:4 A5:4 E5:4 C#5:4');
    // climax: A section a whole tone up, peak on the final rising arpeggio
    var mC = L(tp(mA.split(' | ').slice(0, 6).join(' | '), 2), 'D6:6 B5:2 A5:4 G5:2 E5:2', 'D5 F#5 A5 D6:10');
    var mK = L('E5 F#5 D5 B4 D5:8', 'E5 F#5 D5 Bb4 D5:8', 'A4 D5 F#5 A5:10', 'G5:8 F5:8');

    var flute = L(R(2), mA, R(16), mK);
    var ssg = L(R(10), mB, mC, R(4));
    var brass = L(R(14), 'D5:6 C5:2 D5:4 F5:4', 'G5:6 F5:2 E5:4 C5:4', 'Bb4:4 D5:4 F5:8', 'D5:4 E5:4 C#5:4 A4:4',
      tp(mC, -12), R(4));
    var bellm = L('r:8 D5 E5 C5 A4', 'C5:8 r:8', 'r:16', 'r:10 E5 G5 C6', R(3), 'r:10 F5 G5 B5', R(2), R(16),
      'r:10 F#5 A5 D6', 'r:10 G5 Bb5 D6', R(2));

    var fb = L('R:16', 'R:16', rep('R:6 R:2 R:4 5:2 A:2', 8), rep('R:4 R:2 R:2 5:4 R:2 A:2', 8), R(8), rep('R:8 R:8', 4));
    var slap = L(R(18), rep('R:2 R:1 O:1 r:2 R:2 R:2 R:1 O:1 5:2 A:2', 7), 'R:2 r:2 R:1 r:1 R:2 O:8', R(4));
    var arp = L(rep('1 2 3 4 5 4 3 2', 18), R(8), rep('1 2 3 4 5 4 3 2', 4));
    var epc = L(R(18), rep('x:4 x:2 x:2 x:4 x:4', 7), 'x:16', R(4));
    var str1 = padLine(chords, 'x:16', 'x:8 x:8');
    var str2 = L(R(10), padLine(L(cB, cC), 'x:16', 'x:8 x:8'), R(4));

    window.SONG_OVERRIDES.ending = {
      name: 'Words at Low Tide (Ending Theme)', tempo: 84, tr: -2, spb: 16, bars: 30,
      echo: { beats: 0.75, fb: 0.34, wet: 0.3 },
      chords: chords,
      ch: [
        { type: 'mel', inst: 'flute', vol: 0.95, pan: 0.08, send: 0.4, gate: 0.95, line: flute },
        { type: 'mel', inst: 'ssg', vol: 0.85, pan: 0.12, send: 0.42, line: ssg },
        { type: 'mel', inst: 'brass', vol: 0.5, pan: -0.22, send: 0.16, line: brass },
        { type: 'mel', inst: 'bell', vol: 0.38, pan: 0.4, send: 0.5, line: bellm },
        { type: 'arp', inst: 'ep', vol: 0.4, lo: 55, pan: -0.3, send: 0.28, gate: 1.8, line: arp },
        { type: 'comp', inst: 'ep', vol: 0.45, lo: 53, pan: -0.3, send: 0.2, gate: 0.9, line: epc },
        { type: 'bass', inst: 'fbass', vol: 0.6, line: fb },
        { type: 'bass', inst: 'a_slap', vol: 0.7, line: slap },
        { type: 'comp', inst: 'strings', vol: 0.4, lo: 57, pan: 0.3, gate: 1.02, line: str1 },
        { type: 'comp', inst: 'strings', vol: 0.32, lo: 67, pan: -0.15, gate: 1.02, line: str2 },
        { type: 'drums', vol: 0.72, seq: 'NN' + 'LLLLLLLF' + 'HHHHHHHB' + 'CGGGCGGX' + 'RRRN',
          pats: {
            N: {},
            L: { k: 'g.........g.....', b: '........g.......', z: '..g...g...g...g.' },
            F: { k: 'x.........x.....', b: '........x.......', m: '............xx..', t: '..............xx' },
            H: { k: 'x.....x...x.....', s: '........x.......', h: 'x.x.x.x.x.x.x.x.' },
            B: { k: 'x.....x...x.....', s: '........x.g.xxXX', h: 'x.x.x.x.x.......' },
            G: { k: 'x.....x...x.....', s: '........x.......', p: '........x.......', h: 'X.x.X.x.X.x.X.x.', o: '..............x.' },
            C: { k: 'x.....x...x.....', s: '........x.......', p: '........x.......', h: '..x.X.x.X.x.X.x.', o: '..............x.', c: 'x...............' },
            X: { k: 'x.....x...x.....', s: '........x.......', c: 'x...............', m: '............x...', t: '..............x.' },
            R: { r: 'x...g...x...g...' }
          } }
      ]
    };
  })();

  // =====================================================================================
  // 3. LOWTIDE  "The Great Low Tide"   A minor -> C major (tr 0), 90 BPM, 30 bars
  //    Hush 1-8 (glass + pad, motif hidden in minor) | Walk 9-16 (heartbeat pulse) |
  //    Rise 17-22 (climbing arpeggios, bVI-bVII brass) | Glory 23-30 (motif in full, major)
  // =====================================================================================
  (function () {
    var cH = 'Am9 | Fmaj9 | Am9 | Fmaj9 | Dm9 | Bbmaj7 | Fmaj9 | E7sus4';
    var cW = 'Am7 | Fmaj7 | C/E | G | Am7 | Fmaj7 | Dm7 | E7sus4 E7';
    var cR = 'Fmaj7 | G/F | Em7 | A7 | Abmaj7 | Bb6';
    var cG = 'Cmaj7 | Am7 | Fmaj7 | G7sus4 G7 | Cmaj7 | Fmaj7 Fm6 | Dm7 G7sus4 | Cmaj9';
    var chords = L(cH, cW, cR, cG);

    var glassm = L(R(4), 'A4 D5 F5 A5:4 G5 F5:4', 'E5 F5 D5 Bb4 D5:8', 'C5:4 E5:4 G5:8', 'A4:4 B4:4 D5:8', R(21), 'r:8 G5 C6 E6:4');
    var mW = L('E4 A4 C5 E5:4 D5 C5:4', 'B4 C5 A4 F4 A4:8', 'G4 C5 E5 G5:6 E5:4', 'D5:6 B4:2 G4:8',
      'E4 A4 C5 E5:4 D5 C5:4', 'B4 C5 A4 F4 A4:8', 'F4 A4 D5 F5:6 E5 D5', 'E5:6 D5:2 B4:4 G#4:4');
    var mR = L('A4 C5 F5 A5:6 E5:4', 'B4 D5 G5 B5:6 G5:4', 'G4 B4 E5 G5:6 F#5 E5', 'A4 C#5 E5 G5:6 E5:4',
      'C5:4 Eb5:4 G5:8', 'D5:4 F5:4 G5:8');
    var mG = L('G4 C5 E5 G5:4 F5 E5:4', 'D5 E5 C5 A4 C5:8', 'A5:6 C6:2 A5:4 E5:4', 'G5:6 F5:2 D5:8',
      'G4 C5 E5 G5:4 A5 B5:4', 'C6:12 Ab5:2 F5:2', 'D5 E5 C5 A4 C5:8', '~:8 r:8');
    var flute = L(R(8), mW, mR, R(8));
    var ssg = L(R(22), mG);
    var brass = L(R(22), tp(mG.split(' | ').slice(0, 7).join(' | '), -12), 'r:16');
    var bhits = L(R(20), 'x:4 x:4 x:8', 'x:4 x:4 x:8', R(8));

    var arpH = L(rep('2 3 4 5 4 3 2 3', 16), R(14));
    var arp = L(R(16), rep('2 3 4 5 4 3 2 3', 6), rep('2:1 3:1 4:1 5:1 4:1 3:1 2:1 3:1 2:1 3:1 4:1 5:1 4:1 3:1 2:1 3:1', 7), '2:4 3:4 4:8');
    var pad = padLine(chords, 'x:16', 'x:8 x:8');
    var strings = L(R(16), padLine(L(cR, cG), 'x:16', 'x:8 x:8'));
    var epc = L(R(22), rep('x:3 x:3 r:2 x:3 x:3 r:2', 7), 'x:16');
    var fb = L(R(8), rep('R:3 R:1 r:4 R:3 R:1 r:4', 8), rep('R:2 R:2 O:2 R:2 R:2 R:2 O:2 A:2', 6), R(7), 'R:16');
    var slap = L(R(22), rep('R:3 R:1 O:2 R:2 R:3 R:1 O:2 A:2', 7), 'r:16');

    window.SONG_OVERRIDES.lowtide = {
      name: 'The Great Low Tide', tempo: 90, tr: 0, spb: 16, bars: 30,
      echo: { beats: 0.75, fb: 0.4, wet: 0.34 },
      chords: chords,
      ch: [
        { type: 'mel', inst: 'a_glass', vol: 0.6, pan: 0.15, send: 0.55, line: glassm },
        { type: 'mel', inst: 'flute', vol: 0.9, pan: 0.08, send: 0.4, gate: 0.95, line: flute },
        { type: 'mel', inst: 'ssg', vol: 0.85, pan: 0.12, send: 0.42, line: ssg },
        { type: 'mel', inst: 'brass', vol: 0.5, pan: -0.22, send: 0.16, line: brass },
        { type: 'comp', inst: 'brass', vol: 0.24, lo: 55, pan: -0.1, send: 0.2, gate: 0.95, line: bhits },
        { type: 'arp', inst: 'a_glass', vol: 0.26, lo: 69, pan: -0.35, send: 0.5, line: arpH },
        { type: 'arp', inst: 'a_glass', vol: 0.4, lo: 69, pan: -0.35, send: 0.5, line: arp },
        { type: 'comp', inst: 'a_pad', vol: 0.45, lo: 55, pan: 0.2, gate: 1.05, line: pad },
        { type: 'comp', inst: 'strings', vol: 0.45, lo: 58, pan: 0.3, gate: 1.02, line: strings },
        { type: 'comp', inst: 'ep', vol: 0.42, lo: 52, pan: -0.3, send: 0.2, gate: 0.85, line: epc },
        { type: 'bass', inst: 'fbass', vol: 0.75, line: fb },
        { type: 'bass', inst: 'a_slap', vol: 0.72, line: slap },
        { type: 'drums', vol: 0.72, seq: 'NNNN' + 'DDDD' + 'HHHHHHHI' + 'RRRRSZ' + 'CGGFCGFE',
          pats: {
            N: {},
            D: { z: '..g...g...g...g.' },
            H: { k: 'x..g....x..g....', z: '..g...g...g...g.' },
            I: { k: 'x..g....x..g....', z: '..g...g...g.....', b: '............x.x.' },
            R: { k: 'x.......x.......', s: '........x.......', r: 'x.g.x.g.x.g.x.g.' },
            S: { k: 'x.......x.......', s: '........x...x.x.', r: 'x.g.x.g.x.g.....', t: '..............x.' },
            Z: { k: 'x.......x.......', s: 'g.g.g.g.g.xxxxxX', m: '..........x.....', t: '............x...' },
            G: { k: 'x.....x.x.......', s: '....x.......x...', p: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', o: '..............x.' },
            C: { k: 'x.....x.x.......', s: '....x.......x...', p: '....x.......x...', h: '..x.x.x.x.x.x.x.', o: '..............x.', c: 'x...............' },
            F: { k: 'x.....x.x.......', s: '....x.......x.xx', m: '........xx......', t: '..........xx....', h: 'x.x.x.x.........' },
            E: { k: 'x...............', c: 'x...............', r: '....g...g...g...' }
          } }
      ]
    };
  })();
})();
