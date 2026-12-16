// OST overrides (d): 'tension' (replacement) and 'rival' (new). All melodies original.
(function () {
  'use strict';
  function L() { return Array.prototype.slice.call(arguments).join(' | '); }
  function rep(bar, n) { var a = []; for (var i = 0; i < n; i++) a.push(bar); return a.join(' | '); }
  function rests(n) { return rep('r:16', n); }

  // ---------------------------------------------------------------- patches
  window.PATCH_OVERRIDES = window.PATCH_OVERRIDES || {};
  var P = window.PATCH_OVERRIDES;
  // slap bass: hard thumb transient (fast-decaying high index + 2:1 pop), short body
  P.d_slap = { a: 0.001, d: 0.22, s: 0.42, r: 0.05, lvl: 0.95,
    ops: [{ cr: 1, mr: 1, i0: 7, i1: 1.0, id: 0.035 }, { cr: 1, mr: 2, i0: 3, i1: 0, id: 0.012, lvl: 0.35 }, { cr: 2, lvl: 0.1 }] };
  // orchestra-hit-ish stab: detuned brass pair + octave above + octave below + noise burst
  P.d_hit = { a: 0.002, d: 0.32, s: 0.06, r: 0.12, lvl: 0.2, breath: 0.3,
    ops: [{ cr: 1, mr: 1, i0: 5, i1: 0.6, id: 0.08, det: 9 }, { cr: 1, mr: 1, i0: 5, i1: 0.6, id: 0.08, det: -9 },
      { cr: 2, mr: 1, i0: 3, i1: 0.2, id: 0.06, lvl: 0.5 }, { cr: 0.5, mr: 1, i0: 2, i1: 0.3, id: 0.1, lvl: 0.7 }] };
  // bold FM lead brass, quick bite
  P.d_lead = { a: 0.012, d: 0.3, s: 0.8, r: 0.1, lvl: 0.45, vib: { rate: 5.5, depth: 12, delay: 0.2 },
    ops: [{ cr: 1, mr: 1, i0: 1.0, ip: 3.6, ia: 0.04, i1: 2.2, id: 0.2, det: 5 },
      { cr: 1, mr: 1, i0: 1.0, ip: 3.0, ia: 0.04, i1: 1.8, id: 0.2, det: -6, lvl: 0.7 }] };
  // menacing low brass with a sub-octave
  P.d_lowbrass = { a: 0.02, d: 0.5, s: 0.8, r: 0.12, lvl: 0.48,
    ops: [{ cr: 1, mr: 1, i0: 1.2, ip: 3.2, ia: 0.06, i1: 2.4, id: 0.3, det: 4 },
      { cr: 1, mr: 1, i0: 1.0, ip: 2.5, ia: 0.06, i1: 1.8, id: 0.3, det: -5, lvl: 0.7 }, { cr: 0.5, lvl: 0.3 }] };
  // short brass comp stab
  P.d_stab = { a: 0.008, d: 0.18, s: 0.3, r: 0.07, lvl: 0.4,
    ops: [{ cr: 1, mr: 1, i0: 1.0, ip: 3.4, ia: 0.025, i1: 1.4, id: 0.1, det: 6 }, { cr: 1, mr: 1, i0: 1.0, ip: 2.8, ia: 0.025, i1: 1.2, id: 0.1, det: -6, lvl: 0.7 }] };
  // sassy SSG square that scoops up into every note (rival #2)
  P.d_sass = { a: 0.004, d: 0.3, s: 0.72, r: 0.06, lvl: 0.2, bend: -60, vib: { rate: 6.2, depth: 22, delay: 0.16 }, ops: [{ cr: 1, wave: 'square' }] };

  window.SONG_OVERRIDES = window.SONG_OVERRIDES || {};

  // ================================================================ TENSION
  // "Undertow": D minor, 136 BPM, 32 bars. Intro riff (4) | A hook (8) | B chromatic climb (8) | C defiant release (8) | turnaround (4)
  (function () {
    var chords = L('Dm | Dm | Dm | A7',
      'Dm | Bb | Gm | A7 | Dm | Bb | Em7b5 | A7b9',
      'Gm | A7 | Bb | Bdim7 | C | C#dim7 | Dm | A7',
      'Bbmaj7 | C | Am7 | Dm | Gm7 | C | F | A7',
      'Bb | Gm | Eb | A7b9');
    var hook = 'D5:1 r:1 D5:1 r:1 F5:2 A5:3 G#5:1 A5:2 r:2 D6:2';
    var mel = L(
      // intro: high answers in the riff's gaps
      'r:16', 'r:8 A5:1 r:1 A5:1 r:1 D6:4', 'r:16', 'r:8 G5:1 r:1 A5:1 r:1 Bb5:2 C#6:2',
      // A
      hook, 'C6:3 Bb5:3 A5:2 F5:4 r:2 D5:2',
      'D5:1 r:1 D5:1 r:1 G5:2 Bb5:3 A5:1 Bb5:2 r:2 D6:2', 'E6:3 D6:3 C#6:2 A5:4 G5:2 E5:2',
      hook, 'C6:3 Bb5:3 A5:2 Bb5:2 C6:2 D6:4',
      'E6:3 D6:3 Bb5:2 G5:4 E5:2 G5:2', 'A5:1 r:1 A5:1 r:1 Bb5:2 A5:2 G5:2 F5:2 E5:2 C#5:2',
      // B: stabbing sequence riding the chromatic bass
      'G5:1 r:1 G5:1 r:1 Bb5:2 D5:2 r:2 G5:2 A5:2 Bb5:2',
      'A5:1 r:1 A5:1 r:1 C#6:2 E5:2 r:2 A5:2 Bb5:2 C#6:2',
      'Bb5:1 r:1 Bb5:1 r:1 D6:2 F5:2 r:2 Bb5:2 C6:2 D6:2',
      'B5:1 r:1 B5:1 r:1 D6:2 F5:2 r:2 Ab5:2 B5:2 D6:2',
      'C6:1 r:1 C6:1 r:1 E6:2 G5:2 r:2 C6:2 D6:2 E6:2',
      'C#6:1 r:1 C#6:1 r:1 E6:2 G5:2 r:2 Bb5:2 C#6:2 E6:2',
      'F6:4 E6:2 D6:2 A5:4 r:2 D6:2', 'C#6:2 r:2 E6:2 r:2 A5:1 r:1 A5:1 r:1 G5:2 C#5:2',
      // C: broad, defiant release in the relative major
      'D6:6 C6:2 A5:4 F5:4', 'E6:6 D6:2 C6:4 G5:4', 'C6:6 A5:2 E5:4 G5:4', 'F5:3 E5:3 D5:2 A5:8',
      'Bb5:6 A5:2 G5:4 D6:4', 'C6:3 Bb5:3 G5:2 E5:4 C6:4', 'A5:6 C6:2 F6:4 E6:2 D6:2', 'C#6:4 E6:4 A5:2 G5:2 E5:2 C#5:2',
      // turnaround
      'D5:1 r:1 D5:1 r:1 F5:2 Bb5:3 A5:1 Bb5:2 r:2 F5:2',
      'D5:1 r:1 D5:1 r:1 G5:2 Bb5:3 A5:1 G5:2 r:2 D5:2',
      'Eb5:1 r:1 Eb5:1 r:1 G5:2 Bb5:3 A5:1 Bb5:2 r:2 G5:2',
      'E5:2 r:2 F5:2 r:2 G5:2 r:2 Bb5:2 C#6:2');
    var riff1 = 'D3:3 D3:3 F3:2 A3:3 G#3:1 G3:2 F3:2';
    var low = L(
      riff1, 'E3:3 F3:3 D3:2 r:4 C#3:2 D3:2', riff1, 'E3:3 E3:3 G3:2 Bb3:3 A3:1 G3:2 C#3:2',
      'D3:8 C3:4 A2:4', 'Bb2:8 D3:4 F3:4', 'G2:8 Bb2:4 D3:4', 'C#3:8 E3:4 G3:4',
      'D3:8 F3:4 A3:4', 'Bb2:8 C3:4 D3:4', 'Bb2:8 G2:4 E2:4', 'A3:1 r:1 A3:1 r:1 Bb3:2 A3:2 G3:2 F3:2 E3:2 C#3:2',
      'G3:16', 'A3:16', 'Bb3:16', 'B3:16', 'C4:16', 'C#4:16', 'D4:8 F4:8', 'E4:8 C#4:8',
      'F3:8 D3:8', 'G3:8 E3:8', 'E3:8 C3:8', 'F3:8 A3:8', 'Bb3:8 F3:8', 'G3:8 E3:8', 'A3:8 C4:8', 'G3:8 E3:4 C#3:4',
      'Bb2:3 Bb2:3 D3:2 F3:3 E3:1 Eb3:2 D3:2', 'G2:3 G2:3 Bb2:2 D3:3 C#3:1 C3:2 Bb2:2',
      'Eb3:3 Eb3:3 G3:2 Bb3:3 A3:1 Ab3:2 G3:2', 'A2:3 A2:3 C#3:2 E3:2 G3:2 Bb3:2 C#4:2');
    var hitRiff = 'x:3 x:3 x:2 r:8', hitEnd = 'x:3 x:3 x:2 x:2 x:2 x:2 x:2', ham = 'x:1 r:1 x:1 r:13', stab = 'x:1 r:1 x:1 r:1 x:2 r:10';
    var hits = L(hitRiff, 'r:12 x:2 x:2', hitRiff, hitEnd,
      ham, 'r:16', ham, 'r:16', ham, 'r:16', ham, ham,
      rep(stab, 6), 'x:4 r:12', 'x:2 r:2 x:2 r:2 x:1 r:1 x:1 r:1 r:4',
      rep('x:4 r:12', 7), 'x:4 x:4 r:8',
      hitRiff, hitRiff, hitRiff, hitEnd);
    var groove = 'R:1 r:1 O:1 R:1 r:2 R:1 O:1 r:1 R:1 5:1 r:1 O:2 7:1 A:1';
    var riffBass = 'R:3 R:3 R:2 R:1 r:1 O:2 R:2 A:2';
    var bass = L(rep(riffBass, 4), rep(groove, 8), rep('R:1 R:1 O:1 R:1 r:1 R:1 O:1 R:1 R:1 R:1 O:1 R:1 r:1 O:1 5:1 A:1', 8),
      rep('R:2 r:1 R:1 O:2 R:1 r:1 r:1 R:1 5:2 O:2 A:2', 8), rep(riffBass, 4));
    window.SONG_OVERRIDES.tension = {
      name: 'Undertow', tempo: 136, tr: 0, spb: 16, bars: 32,
      echo: { beats: 0.75, fb: 0.28, wet: 0.2 },
      chords: chords,
      ch: [
        { type: 'mel', inst: 'd_lead', vol: 0.62, oct: -12, pan: -0.12, send: 0.15, gate: 0.85, line: mel },
        { type: 'mel', inst: 'ssg', vol: 0.5, oct: 0, pan: 0.2, send: 0.35, gate: 0.75, line: mel },
        { type: 'mel', inst: 'd_lowbrass', vol: 0.55, pan: -0.2, send: 0.1, gate: 0.9, line: low },
        { type: 'comp', inst: 'd_hit', vol: 0.5, lo: 58, pan: 0.05, send: 0.2, gate: 0.85, line: hits },
        { type: 'arp', inst: 'ssgs', vol: 0.26, lo: 62, pan: 0.4, send: 0.25, gate: 0.5, line: '2:1 2:1 4:1 2:1 3:1 2:1 4:1 2:1 2:1 2:1 4:1 2:1 3:1 4:1 5:1 4:1' },
        { type: 'bass', inst: 'd_slap', vol: 0.75, line: bass },
        { type: 'comp', inst: 'strings', vol: 0.32, lo: 55, pan: -0.3, gate: 1.0,
          line: L(rests(4), rep('x:16', 8), rep('x:8 x:8', 8), rep('x:16', 8), rests(4)) },
        { type: 'drums', vol: 0.8, seq: 'JIIF' + 'CAAAAAAF' + 'DBBBBBBG' + 'ERRRERRF' + 'JIIG',
          pats: {
            I: { k: 'x..x..x.....x.x.', s: '............x...', h: 'x.x.x.x.x.x.x.x.', T: 'x..x..x.........' },
            J: { k: 'x..x..x.....x.x.', s: '............x...', h: '..x.x.x.x.x.x.x.', T: 'x..x..x.........', c: 'x...............' },
            A: { k: 'x..x..x...x..x..', s: '....x.......x...', h: 'xXxxxXxxxXxxxXxx', o: '..............x.' },
            C: { k: 'x..x..x...x..x..', s: '....x.......x...', h: '..xxxXxxxXxxxXxx', c: 'x...............' },
            F: { k: 'x..x..x.........', s: '....x...x.x.xxxx', h: 'xXxxxXxx........', m: '..........x.....', t: '............x.x.' },
            B: { k: 'x.x.x.x.x.x.x.x.', s: '....x..g....x..x', h: 'xXxxxXxxxXxxxXxx' },
            D: { k: 'x.x.x.x.x.x.x.x.', s: '....x..g....x..x', h: '..xxxXxxxXxxxXxx', c: 'x...............' },
            G: { k: 'x...x...x.......', s: '..x...x.xxxxxxxx', m: '........x.x.....', t: '............x.x.', T: '..............x.' },
            R: { k: 'x.....x.x.....x.', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', o: '......x.......x.' },
            E: { k: 'x.....x.x.....x.', s: '....x.......x...', h: '..x.x.x.x.x.x.x.', c: 'x...............' }
          } }
      ]
    };
  })();

  // ================================================================ RIVAL
  // "Objection, Darling!": C minor, 144 BPM, 32 bars. Hook (4) | A call-and-response (8) | B bickering (4) |
  // stop-time break w/ Minamo motif in minor (4) | C triumphant duet in Eb (8) | turnaround (4)
  (function () {
    var chords = L('Cm | Cm7 | Ab7 G7 | Cm',
      'Cm7 | F7 | Cm7 | F7 | Abmaj7 | G7 | Ab7 | G7#9',
      'Fm7 | F#dim7 | Cm/G | Ab7 G7',
      'Cm | Fm6 | Ab | G7',
      'Ab | Bb | Gm7 | Cm7 | Fm7 | Bb7 | Ebmaj7 | Abmaj7',
      'Fm7 | G7sus4 G7 | Ab7 | G7#9');
    var hook = L('G4:2 C5:2 r:1 C5:1 G5:4 F#5:1 F5:1 Eb5:2 C5:2',
      'Bb4:1 r:1 C5:1 r:1 Eb5:2 r:2 F5:1 r:1 F#5:1 r:1 G5:4',
      'C6:3 Bb5:3 Gb5:2 F5:3 D5:3 B4:2',
      'C5:2 r:2 G4:1 r:1 C5:2 r:8');
    var duetTop = L('C6:3 Bb5:1 C6:2 Eb6:6 C6:2 Ab5:2', 'D6:3 C6:1 D6:2 F6:6 D6:2 Bb5:2', 'F6:3 Eb6:3 D6:2 Bb5:4 G5:4',
      'Bb5:2 C6:2 Eb6:2 G5:2 C6:8', 'Ab5:3 G5:1 Ab5:2 C6:6 Ab5:2 F5:2', 'Bb5:3 A5:1 Bb5:2 D6:6 Bb5:2 Ab5:2',
      'G5:2 Bb5:2 Eb6:4 D6:2 Eb6:2 G6:4', 'Eb6:4 C6:4 Ab5:4 G5:4');
    var duetLow = L('Ab5:3 G5:1 Ab5:2 C6:6 Ab5:2 Eb5:2', 'Bb5:3 A5:1 Bb5:2 D6:6 Bb5:2 F5:2', 'D6:3 C6:3 Bb5:2 G5:4 D5:4',
      'G5:2 G5:2 C6:2 Eb5:2 G5:8', 'F5:3 Eb5:1 F5:2 Ab5:6 F5:2 C5:2', 'F5:3 F5:1 F5:2 Bb5:6 F5:2 D5:2',
      'Eb5:2 G5:2 Bb5:4 Bb5:2 Bb5:2 Eb6:4', 'C6:4 Ab5:4 Eb5:4 Eb5:4');
    var tutti = L('Eb6:1 r:1 Eb6:1 r:1 C6:2 Gb5:2 Ab5:2 Eb5:2 C5:2 Eb5:2', 'D5:1 r:1 F5:1 r:1 Ab5:1 r:1 B5:1 r:1 D6:4 r:4');
    // rival #1: brass (sounds an octave below written)
    var r1 = L(hook,
      'r:2 G5:1 r:1 Bb5:2 C6:2 r:1 Bb5:1 G5:2 Eb5:2 F5:2', 'Eb5:1 r:1 Eb5:1 r:1 F5:2 A5:2 C6:4 r:4',
      'r:16', 'r:12 C5:1 r:1 C6:2',
      'Eb5:2 Ab5:2 r:1 C6:1 Bb5:2 G5:3 Ab5:1 Eb5:4', 'D5:1 r:1 D5:1 r:1 F5:2 Ab5:2 B5:4 r:4',
      'r:16', 'r:12 G4:1 r:1 G5:2',
      'Ab5:1 r:1 C6:1 r:1 Eb6:2 C6:2 r:8', 'A5:1 r:1 C6:1 r:1 Eb6:2 C6:2 r:8',
      'Eb6:2 C6:2 r:4 Eb6:2 C6:2 r:4', 'Eb6:2 C6:2 r:4 D6:2 B5:2 r:4',
      'r:16', 'r:12 Eb5:1 r:1 F5:1 r:1',
      'Eb5 Ab5 C6 Eb6:6 Db6 C6', 'D6:2 Eb6:2 D6:2 B5:2 G5:1 r:1 G5:1 r:1 r:4',
      duetTop,
      'Ab5:1 r:1 Ab5:1 r:1 C6:2 r:2 r:8', 'C6:1 r:1 C6:1 r:1 D6:2 r:2 r:8', tutti);
    // rival #2: sassy square (sounds as written)
    var r2 = L(hook,
      'r:16', 'r:12 G5:1 r:1 Gb5:1 r:1',
      'Bb5:1 r:1 Bb5:1 r:1 G5:2 Bb5:2 r:1 C6:1 Eb6:2 C6:2 Bb5:2', 'A5:1 r:1 A5:1 r:1 F5:2 Eb5:2 C5:4 r:4',
      'r:16', 'r:12 Ab5:1 r:1 G5:1 r:1',
      'Gb5:1 r:1 Gb5:1 r:1 Eb5:2 C5:2 r:1 Eb5:1 Ab5:2 C6:2 Eb6:2', 'D6:1 r:1 Bb5:1 r:1 B5:2 G5:2 F5:4 r:4',
      'r:8 F5:1 r:1 Ab5:1 r:1 C6:2 Ab5:2', 'r:8 F#5:1 r:1 A5:1 r:1 C6:2 A5:2',
      'r:4 G5:2 Eb5:2 r:4 G5:2 Eb5:2', 'r:4 Gb5:2 Eb5:2 r:4 F5:2 D5:2',
      // the Minamo motif, slyly turned to minor
      'G4 C5 Eb5 G5:6 F5 Eb5', 'D5 Eb5 C5 Ab4 C5:8',
      'r:16', 'r:12 F5:1 G5:1 Ab5:1 B5:1',
      duetLow,
      'r:8 F5:1 r:1 F5:1 r:1 Ab5:2 r:2', 'r:8 B5:1 r:1 B5:1 r:1 D6:2 r:2', tutti);
    var hits = L('x:2 x:4 x:10', 'r:8 x:2 x:2 x:4', 'x:3 x:3 x:2 x:3 x:3 x:2', 'x:2 r:2 x:1 r:1 x:2 r:8',
      rep('r:16 | r:8 x:4 r:4', 4),
      rep('x:1 r:7 x:1 r:7', 2), rep('x:1 r:3 x:1 r:3 x:1 r:3 x:1 r:3', 2),
      rep('x:2 r:14', 3), 'x:2 r:6 x:2 x:2 x:2 x:2',
      rep('x:4 r:12', 7), 'x:4 r:4 x:2 x:2 x:4',
      rep('x:1 r:7 x:1 r:7', 2), 'x:1 r:1 x:1 r:13', 'x:1 r:1 x:1 r:1 x:1 r:1 x:1 r:1 x:4 r:4');
    var funk = 'r:2 x:1 r:5 r:2 x:1 r:1 x:1 r:3';
    var stabs = L(rests(4), rep(funk, 12), rests(4), rep('x:8 x:8', 8), rep(funk, 4));
    var swag = 'R:2 r:1 R:1 O:1 r:1 R:1 r:1 r:1 R:1 r:1 O:1 7:1 r:1 5:1 A:1';
    var bass = L('R:2 R:4 O:2 r:2 7:2 5:2 R:2', 'R:2 R:2 R:2 r:2 5:2 r:2 O:2 A:2', 'R:3 R:3 O:2 R:3 R:3 A:2', 'R:2 r:2 R:1 r:1 R:2 O:2 7:2 5:2 A:2',
      rep(swag, 12), rep('R:2 r:14', 3), 'R:2 r:6 R:2 R:2 R:2 A:2',
      rep('R:2 r:1 R:1 O:2 R:2 r:1 R:1 5:2 O:2 A:2', 8), rep(swag, 2), 'R:1 r:1 R:1 r:1 O:2 R:2 O:2 R:2 5:2 A:2', 'R:1 r:1 R:1 r:1 R:1 r:1 R:1 r:1 R:4 r:2 A:2');
    window.SONG_OVERRIDES.rival = {
      name: 'Objection, Darling!', tempo: 144, tr: 0, spb: 16, bars: 32, swing: 0.1, swingUnit: 1,
      echo: { beats: 0.75, fb: 0.26, wet: 0.2 },
      chords: chords,
      ch: [
        { type: 'mel', inst: 'd_lead', vol: 0.7, oct: -12, pan: -0.3, send: 0.15, gate: 0.85, line: r1 },
        { type: 'mel', inst: 'd_sass', vol: 0.75, oct: 0, pan: 0.3, send: 0.3, gate: 0.8, line: r2 },
        { type: 'comp', inst: 'd_hit', vol: 0.5, lo: 58, pan: 0, send: 0.2, gate: 0.85, line: hits },
        { type: 'comp', inst: 'd_stab', vol: 0.4, lo: 57, pan: 0.15, send: 0.1, gate: 0.8, line: stabs },
        { type: 'arp', inst: 'ssgs', vol: 0.22, lo: 64, pan: 0.45, send: 0.25, gate: 0.5,
          line: L(rests(12), rep('2:1 3:1 4:1 5:1 4:1 3:1 2:1 3:1 2:1 3:1 4:1 5:1 6:1 5:1 4:1 3:1', 4), rests(4), rep('2:1 3:1 4:1 3:1 2:1 3:1 4:1 5:1 2:1 3:1 4:1 3:1 2:1 3:1 4:1 5:1', 8), rests(4)) },
        { type: 'bass', inst: 'd_slap', vol: 0.75, line: bass },
        { type: 'drums', vol: 0.8, seq: 'CAAF' + 'CAAAAAAF' + 'DDDF' + 'KKKF' + 'CAAAEAAF' + 'AAAG',
          pats: {
            A: { k: 'x.....x...x..x..', s: '....x..g.g..x..g', h: 'x.xxX.xxx.xxX.xx', o: '..............x.' },
            C: { k: 'x.....x...x..x..', s: '....x..g.g..x..g', h: '..xxX.xxx.xxX.xx', c: 'x...............' },
            E: { k: 'x.....x...x..x..', s: '....x..g.g..x..g', h: '..xxX.xxx.xxX.xx', c: 'x...............' },
            D: { k: 'x.x...x.x.x...x.', s: '....x..g....x.xx', h: 'xxxxXxxxxxxxXxxx' },
            K: { k: 'x...............', c: 'x...............', h: '....g...g...g...' },
            F: { k: 'x.....x.........', s: '....x...xxx.xxxx', h: 'x.xxX.xx........', m: '..........x.....', t: '............x.x.' },
            G: { k: 'x.x.x.x.x...x...', s: 'x.x.x.x.....xxxx', m: '........x.x.....', t: '............x.x.', T: '..............x.' }
          } }
      ]
    };
  })();
})();
