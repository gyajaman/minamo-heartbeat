// OST overrides (c): date / tender / sad / festival.  All melodies original.
// Shared Minamo motif (C major): G4 C5 E5 G5:4 F5 E5 | D5 E5 C5 A4 C5:8
//  - the heart of 'tender' (stated in C, lifted to D for the climax),
//  - quoted playfully high on the bell at the end of the B section of 'date'.
// (The motif's first bar holds 14 steps, so it is written with a leading eighth rest: 'r G4 C5 E5 G5:4 F5 E5'.)
(function () {
  'use strict';
  window.SONG_OVERRIDES = window.SONG_OVERRIDES || {};
  window.PATCH_OVERRIDES = window.PATCH_OVERRIDES || {};
  var S = window.SONG_OVERRIDES;

  function L() { return Array.prototype.slice.call(arguments).join(' | '); }
  function rests(n, spb) { var a = []; for (var i = 0; i < n; i++) a.push('r:' + (spb || 16)); return a.join(' | '); }
  function rep(bar, n) { var a = []; for (var i = 0; i < n; i++) a.push(bar); return a.join(' | '); }
  // transpose a melody line by n semitones (sharps spelling)
  var PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var NM = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  function shift(line, n) {
    return line.replace(/\b([A-G])(#|b)?(\d)\b/g, function (all, l, a, o) {
      var m = 12 * (+o + 1) + PC[l] + (a === '#' ? 1 : a === 'b' ? -1 : 0) + n;
      return NM[m % 12] + (Math.floor(m / 12) - 1);
    });
  }

  // =====================================================================================
  // DATE: "Hearts Afloat" - giddy city-pop. Written in C, played in Bb (tr -2), 130 BPM, 32 bars.
  // Form: A (hook x2) | A' (hook + borrowed iv) | B (call & response, Minamo motif tag) | A'
  // =====================================================================================
  (function () {
    var hook = L('E5:1 F5:1 G5:2 C6:3 B5:3 G5:2 A5:4', 'r:2 G5:1 A5:1 C#6:3 A5:3 E5:2 G5:4',
      'F5:1 G5:1 A5:2 D6:3 C6:3 A5:2 F5:4', 'G5:3 C6:5 B5:2 G5:1 A5:1 B5:2 D6:2');
    var mA = L(hook, 'A5:3 G5:3 A5:2 C6:4 A5:2 G5:2', 'G#5:3 B5:3 D6:2 E6:4 D6:2 B5:2',
      'C6:3 B5:3 A5:2 F#5:4 A5:2 C6:2', 'D6:3 C6:3 A5:2 B5:6 r:2');
    var mA2 = L(hook, 'A5:3 G5:3 A5:2 C6:4 A5:2 G5:2', 'Ab5:3 G5:3 Ab5:2 C6:4 Ab5:2 F5:2',
      'G5:3 E5:3 B4:2 C#5:4 E5:2 G5:2', 'F5:3 A5:3 C6:2 B5:3 G5:3 r:2');
    var mB = L('A5:4 C6:4 E6:6 r:2', 'D6:4 B5:2 G5:2 r:8', 'G5:4 B5:4 D6:6 r:2', 'C6:4 A5:2 E5:2 r:8',
      'F5:4 A5:4 C6:4 D6:4', 'Ab5:6 G5:2 F5:4 D6:4',
      'r G5 C6 E6 G6:4 F6 E6', 'D6 E6 C6 A5 C6:8');           // Minamo motif, an octave up, as a wink
    var cA = 'Cmaj7 | A7 | Dm7 | G7sus4 G7 | Fmaj7 | E7 | Am7 D7 | Dm7 G7';
    var cA2 = 'Cmaj7 | A7 | Dm7 | G7sus4 G7 | Fmaj7 | Fm6 | Em7 A7 | Dm7 G7';
    var cB = 'Fmaj7 | G7 | Em7 | Am7 | Dm7 | Fm6 | Cmaj7 | Dm7 G7sus4';
    var respA = L('r:12 C5:1 D5:1 E5:2', 'r:12 C#5:1 D5:1 E5:2', 'r:12 A4:1 C5:1 D5:2', rests(5));
    var respB = L('r:16', 'r:8 B5:1 D6:1 G6:2 F6:2 D6:2', 'r:16', 'r:8 A5:1 C6:1 E6:2 D6:2 C6:2', rests(4));
    var counter = L('B4:16', 'C#5:16', 'C5:16', 'C5:8 B4:8', 'A4:8 C5:8', 'Ab4:8 C5:8', 'B4:8 C#5:8', 'C5:8 B4:8');
    S.date = {
      name: 'Hearts Afloat', tempo: 130, tr: -2, spb: 16, bars: 32, swing: 0.12, swingUnit: 1,
      echo: { beats: 0.75, fb: 0.3, wet: 0.26 },
      chords: L(cA, cA2, cB, cA2),
      ch: [
        { type: 'mel', inst: 'bell', vol: 0.95, pan: 0.12, send: 0.35, line: L(mA, mA2, mB, mA2) },
        { type: 'mel', inst: 'ep', vol: 0.75, pan: -0.05, send: 0.2, gate: 0.85, line: L(mA, mA2, mB, mA2) },
        { type: 'mel', inst: 'ssg', vol: 0.32, oct: -12, pan: -0.2, send: 0.3, gate: 0.7, line: L(rests(8), mA2, mB, mA2) },
        { type: 'mel', inst: 'marimba', vol: 0.5, pan: 0.35, send: 0.25, line: L(rests(8), respA, respB, respA) },
        { type: 'mel', inst: 'strings', vol: 0.55, pan: -0.3, send: 0.1, gate: 1.0, line: L(rests(24), counter) },
        { type: 'bass', inst: 'bass', vol: 0.78, line: 'R:3 R:1 O:2 5:2 R:3 R:1 O:2 A:2' },
        { type: 'comp', inst: 'ep', vol: 0.42, lo: 55, pan: -0.35, send: 0.15, gate: 0.8, line: 'r:2 x:2 r:1 x:1 r:2 r:2 x:2 r:1 x:1 r:2' },
        { type: 'comp', inst: 'strings', vol: 0.28, lo: 60, pan: 0.3, gate: 1.02, line: 'x:8 x:8' },
        { type: 'drums', vol: 0.72, seq: 'LLLLLLLFCAAAAAAFDHHHHHHFCAAAAAAF',
          pats: {
            L: { k: 'x.......x.......', s: '....x.......x...', h: '..x...x...x...x.', z: 'g.g.g.g.g.g.g.g.' },
            A: { k: 'x.....x...x.....', s: '....x.......x...', p: '....x.......x...', h: 'x.xxx.xxx.xxx.xx', o: '..............x.' },
            C: { k: 'x.....x...x.....', s: '....x.......x...', p: '....x.......x...', h: '..xxx.xxx.xxx.xx', c: 'x...............' },
            H: { k: 'x..x......x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', z: '.g.g.g.g.g.g.g.g' },
            D: { k: 'x..x......x.....', s: '....x.......x...', h: '..x.x.x.x.x.x.x.', c: 'x...............' },
            F: { k: 'x.....x.........', s: '....x.....g.xgxx', h: 'x.x.x.x.x.x.....', m: '........x.......', t: '..........x.x...' }
          } }
      ]
    };
  })();

  // =====================================================================================
  // TENDER: "Minamo (Love Theme)". Written in C, played in A major (tr -3), climax lifts to B. 72 BPM, 24 bars.
  // Form: A (motif + sequence, borrowed iv, 8) | B bridge (secondary dominants, bVI-bVII rising sequence, A7sus4, 8)
  //       | A'' climax a whole step up (8) -> bVI-free pivot D | G7 back home.
  // =====================================================================================
  (function () {
    var mA = L('r G4 C5 E5 G5:4 F5 E5', 'D5 E5 C5 A4 C5:8',               // the Minamo motif
      'r A4 C5 F5 A5:4 G5 F5', 'E5 G5 D5 B4 C#5:8',                         // answered a third higher
      'D5:4 F5 A5 C6:4 B5 A5', 'G5:6 F5 E5:4 D5 C5',
      'A4 C5 F5 A5 Ab5:8', 'G5:6 E5 D5 C5 Bb4:4');                         // iv -> I, then C7 into the bridge
    var mB = L('A4:4 C5 E5 A5:6 G5', 'G5:6 E5 C#5:4 E5 G5', 'F5:6 E5 D5 F5 A5 C6', 'C6:8 B5:4 G5 F5',
      'Eb5:6 G5 C6:4 Bb5 G5', 'F5:6 A5 D6:4 C6 A5', 'G5:6 C6 E6:4 D6 C6', 'D6:4 C#6:4 A5 G5 E5 C#5');
    var mC = L('r A4 D5 F#5 A5:4 G5 F#5', 'E5 F#5 D5 B4 D5:8',
      'r B4 D5 G5 B5:4 A5 G5', 'F#5 A5 E5 C#5 D#5:8',
      'E5:4 G5 B5 D6:4 C#6 B5', 'A5:4 E6:4 D6:4 C#6 B5',
      'B4 D5 G5 B5 Bb5:8', 'A5:6 F#5 D5:4 B4:4');
    var cA = 'Cmaj7 | Dm7 Am7 | Fmaj7 | Em7 A7 | Dm7:8 G7sus4:4 G7:4 | Em7 Am7 | Fmaj7 Fm6 | C C7';
    var cB = 'Fmaj7 | Em7 A7 | Dm7 | G7sus4 G7 | Abmaj7 | Bbmaj7 | C | A7sus4:4 A7:12';
    var cC = 'Dmaj7 | Em7 Bm7 | Gmaj7 | F#m7 B7 | Em7:8 A7sus4:4 A7:4 | F#m7 Bm7 | Gmaj7 Gm6 | D:8 G7sus4:4 G7:4';
    var bellFill = L('r:16', 'r:8 E6 C6 A5:4', 'r:16', 'r:8 E6 C#6 A5:4', 'r:16', 'r:16', 'r:8 C6 Ab5 F5:4', 'r:16',
      rests(8),
      'r:16', 'r:8 F#6 D6 B5:4', 'r:16', 'r:8 F#6 D#6 B5:4', 'r:16', 'r:16', 'r:8 D6 Bb5 G5:4', 'r:16');
    var counter = L('F#4:16', 'G4:8 F#4:8', 'D4:8 F#4:8', 'E4:8 D#4:8', 'D4:12 C#4:4', 'C#4:8 D4:8', 'B3:8 Bb3:8', 'A3:8 C4:4 B3:4');
    S.tender = {
      name: 'Minamo (Love Theme)', tempo: 72, tr: -3, spb: 16, bars: 24,
      echo: { beats: 1, fb: 0.32, wet: 0.32 },
      chords: L(cA, cB, cC),
      ch: [
        { type: 'mel', inst: 'flute', vol: 0.95, pan: 0.05, send: 0.4, gate: 0.96, line: L(mA, mB, mC) },
        { type: 'mel', inst: 'bell', vol: 0.3, pan: 0.25, send: 0.5, line: L(mA.split(' | ').slice(0, 2).join(' | '), rests(14), mC) },
        { type: 'mel', inst: 'bell', vol: 0.32, pan: -0.3, send: 0.55, line: bellFill },
        { type: 'mel', inst: 'strings', vol: 0.6, pan: -0.15, send: 0.15, gate: 1.0, line: L(rests(16), counter) },
        { type: 'arp', inst: 'ep', vol: 0.6, lo: 55, pan: -0.25, send: 0.25, gate: 2.0,
          line: L(rep('1 2 3 4 5 4 3 2', 16), rep('1 3 4 5 6 5 4 3', 8)) },
        { type: 'bass', inst: 'fbass', vol: 0.65, line: 'R:6 5:2 R:6 A:2' },
        { type: 'comp', inst: 'strings', vol: 0.3, lo: 60, pan: 0.3, gate: 1.02, line: 'x:8 x:8' },
        { type: 'comp', inst: 'strings', vol: 0.26, lo: 67, pan: -0.3, gate: 1.02, line: L(rests(8), rep('x:8 x:8', 16)) },
        { type: 'drums', vol: 0.6, seq: 'EEEEEEEEEEEEEEERCAAAAAAA',
          pats: {
            E: {},
            R: { T: '........g.g.gggg' },
            C: { c: 'x...............', k: 'g.g.....g.g.....', b: '....g.......g...' },
            A: { k: 'g.g.....g.g.....', b: '....g.......g...' }
          } }
      ]
    };
  })();

  // =====================================================================================
  // SAD: "When the Tide Goes Out". Written in A minor, played in G minor (tr -2), 72 BPM, 20 bars.
  // Form: intro (EP alone, 2) | A flute over a lament bass A-G-F-E-D (8) | A' EP sings, flute echoes (7)
  //       | coda: Dm9 -> G7sus4 -> Cadd9, the flute climbs to a hopeful high C, then the loop sinks back to Am.
  // =====================================================================================
  (function () {
    var m7 = L('C5:4 B4 C5 E5:8', 'D5:4 E5 D5 B4:8', 'A4:4 C5 F5 E5:8', 'G5:6 E5 D5:4 C5:4',
      'F5:4 E5 D5 A5:6 G5', 'F5:6 D5 E5:4 B4:4', 'C5:4 B4 C5 A5:8');
    var mA = L(m7, 'B5:4 A5:4 G#5:2 E5:6');
    var echo = L('r:8 C6:4 B5:2 A5:2', 'r:8 G5:4 F#5:2 E5:2', 'r:8 C6:4 A5:4', 'r:16', 'r:16', 'r:8 D6:4 B5:4', 'r:8 C6:8');
    var coda = L('A5:6 G5 F5:4 E5:4', 'D5:4 G5:4 B5:6 A5', 'G5:4 C6:12');
    var cA = 'Am | Em/G | Fmaj7 | Cmaj7/E | Dm7 | Bm7b5 E7 | Fmaj7';
    S.sad = {
      name: 'When the Tide Goes Out', tempo: 72, tr: -2, spb: 16, bars: 20,
      echo: { beats: 0.75, fb: 0.36, wet: 0.34 },
      chords: L('Amadd9 | Fmaj7', cA, 'E7sus4 E7', cA, 'Dm9 | G7sus4 G | Cadd9'),
      ch: [
        { type: 'mel', inst: 'flute', vol: 0.95, pan: 0.1, send: 0.45, gate: 0.95, line: L(rests(2), mA, echo, coda) },
        { type: 'mel', inst: 'ep', vol: 1.1, pan: -0.05, send: 0.35, gate: 1.1, line: L(rests(10), m7, rests(3)) },
        { type: 'mel', inst: 'bell', vol: 0.3, pan: 0.3, send: 0.6, line: L(rests(18), 'r:8 B5 D6 G6:4', 'r:8 E6:4 G6:4') },
        { type: 'arp', inst: 'ep', vol: 0.62, lo: 55, pan: -0.25, send: 0.3, gate: 2.2, line: '1 2 3 4 5 4 3 2' },
        { type: 'bass', inst: 'fbass', vol: 0.68, line: L(rests(2), rep('R:8 R:6 A:2', 18)) },
        { type: 'comp', inst: 'strings', vol: 0.22, lo: 57, pan: 0.3, gate: 1.02, line: L(rests(2), rep('x:8 x:8', 8), rep('x:8 x:8', 10)) },
        { type: 'comp', inst: 'strings', vol: 0.25, lo: 64, pan: -0.3, gate: 1.02, line: L(rests(10), rep('x:8 x:8', 10)) }
      ]
    };
  })();

  // =====================================================================================
  // FESTIVAL: "Lantern Night Matsuri". Written in C (major pentatonic), played in D (tr +2), 144 BPM, 32 bars.
  // Form: A (shakuhachi hook x2, koto answers) | A' (koto doubles, EP skank) | B city-pop break (brass + koto,
  //       shakuhachi answers, bVII Bb6 and F/G) | A'
  // =====================================================================================
  (function () {
    var hook = L('A5:2 G5:1 A5:1 C6:3 A5:3 G5:2 E5:2 G5:2', 'A5:3 C6:3 D6:2 E6:4 D6:2 C6:2');
    var mA = L(hook, 'C6:2 A5:1 C6:1 D6:3 C6:3 A5:2 G5:2 A5:2', 'G5:4 A5:2 C6:2 D6:6 r:2',
      'A5:2 G5:1 A5:1 C6:3 A5:3 G5:2 E5:2 G5:2', 'A5:3 C6:3 E6:2 D6:4 C6:2 A5:2',
      'D6:3 C6:3 A5:2 G5:3 A5:3 C6:2', 'E6:2 D6:2 C6:4 r:8');
    var mB = L('C6:3 A5:3 C6:2 r:2 A5:1 C6:1 D6:2 E6:2', 'D6:3 B5:3 G5:2 r:2 G5:1 A5:1 B5:2 D6:2',
      'E6:3 D6:3 B5:2 G5:4 E5:4', 'A5:3 G5:3 E5:2 A5:8', 'D6:3 C6:3 A5:2 F5:4 A5:4',
      'F5:3 G5:3 Bb5:2 D6:4 C6:2 Bb5:2', 'C6:4 A5:2 C6:2 D6:8', 'r:4 G5:1 A5:1 C6:2 D6:4 B5:4');
    var shakuB = L(rests(3), 'r:8 E6:2 D6:2 C6:2 A5:2', rests(2), 'r:8 C6:2 A5:2 G5:4', 'r:16');
    var resp = 'G4:1 A4:1 C5:2 D5:2 F5:2';
    var kotoA = L(rests(7), 'r:8 ' + resp);
    var kotoA2 = L(shift(mA, -12).split(' | ').slice(0, 7).join(' | '), 'E5:2 D5:2 C5:4 ' + resp);
    var cA = 'C6 | Am7 | Fmaj7 | G7sus4 G | C6 | Am7 | Dm7 G7sus4 | C6 G7sus4';
    var cB = 'Fmaj7 | G6 | Em7 | Am7 | Dm7 | Bb6 | F/G | G7sus4 G';
    S.festival = {
      name: 'Lantern Night Matsuri', tempo: 144, tr: 2, spb: 16, bars: 32,
      echo: { beats: 0.75, fb: 0.25, wet: 0.2 },
      chords: L(cA, cA, cB, cA),
      ch: [
        { type: 'mel', inst: 'shaku', vol: 0.95, pan: 0.1, send: 0.3, line: L(mA, mA, shakuB, mA) },
        { type: 'mel', inst: 'koto', vol: 0.6, pan: -0.3, send: 0.15, line: L(kotoA, kotoA2, mB, kotoA2) },
        { type: 'mel', inst: 'brass', vol: 0.42, oct: -12, pan: 0.25, send: 0.15, line: L(rests(16), mB, rests(8)) },
        { type: 'arp', inst: 'koto', vol: 0.36, lo: 60, pan: 0.35, send: 0.2, gate: 1.4, line: '1 4 3 4 2 4 3 5' },
        { type: 'bass', inst: 'bass', vol: 0.78, line: 'R:2 r:1 R:1 O:2 R:2 R:2 r:1 R:1 O:2 A:2' },
        { type: 'comp', inst: 'ep', vol: 0.4, lo: 57, pan: -0.15, send: 0.15, gate: 0.8,
          line: L(rests(8), rep('r:2 x:2 r:2 x:1 x:1 r:2 x:2 r:2 x:2', 24)) },
        { type: 'comp', inst: 'strings', vol: 0.22, lo: 60, pan: 0.2, gate: 1.02, line: 'x:8 x:8' },
        { type: 'drums', vol: 0.82, seq: 'CAAAAAAFCAAAAAAFDBBBBBBFCAAAAAAF',
          pats: {
            A: { T: 'X.....x.X.....x.', S: 'x.x.x.xxx.x.x.xx', g: '..x...x...x...x.', p: '....x.......x...' },
            C: { T: 'X.....x.X.....x.', S: 'x.x.x.xxx.x.x.xx', g: '..x...x...x...x.', p: '....x.......x...', c: 'x...............' },
            B: { k: 'x.....x...x.....', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx', g: '..x...x...x...x.', T: 'X...............' },
            D: { k: 'x.....x...x.....', s: '....x.......x...', h: '..xxx.xxx.xxx.xx', g: '..x...x...x...x.', T: 'X...............', c: 'x...............' },
            F: { T: 'X...X...XxXxXXXX', S: 'xxxxxxxxxxxxxxxx', g: '..x...x...x...x.' }
          } }
      ]
    };
  })();
})();
