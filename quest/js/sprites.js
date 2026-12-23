/* AI 원정대 — pixel sprites, v2 (32x32, three-tone shading, two-frame idles).

   A sprite is a character map: one character = one pixel, '.' = transparent, keys in KEYS.
   Characters are painted part by part (back to front), then one outline pass rings the
   silhouette. `over()` rings a part while painting it, so arms and props read clearly.
   Frame 2 is painted by the same function with b = 1 (body sinks one pixel, prop sways).

   Size contract: spriteSvg() still returns an element of 24 x scale px. The viewBox starts
   a third of a pixel down, so the outline under the feet ends at 23/24 of the height.

   Colour meaning: gold = the player "나", blue = AI companions, red = danger,
   green = verified and tool accents. Colours live in css/sprites.css (--spr-*); the same hex
   is the fallback here so a page without that stylesheet still shows frame 1 in colour.
   All designs are original to this deck. */
(function (root) {
  'use strict';

  var SIZE = 32, UNITS = 24, SHIFT = 0.3333;

  // key: [custom property, fallback]. Ramps run light / base / shadow.
  var KEYS = {
    o: ['ink', '#1B2233'],
    G: ['gold-1', '#FFE28C'], g: ['gold-2', '#F2B640'], '1': ['gold-3', '#BC7A1C'],
    B: ['blue-1', '#A6DEFA'], b: ['blue-2', '#4CA9E0'], '2': ['blue-3', '#2A6CA8'],
    N: ['navy-1', '#5776A8'], n: ['navy-2', '#38517F'], '3': ['navy-3', '#253658'],
    R: ['red-1', '#FF9E83'], r: ['red-2', '#E5563B'], '4': ['red-3', '#A3301F'],
    V: ['green-1', '#BCEBA6'], v: ['green-2', '#62B968'], '5': ['green-3', '#2F7A4A'],
    S: ['skin-1', '#FFE2C2'], s: ['skin-2', '#F3BD92'], '6': ['skin-3', '#C98560'],
    T: ['tan-1', '#DDA26C'], t: ['tan-2', '#BC7C4B'], '7': ['tan-3', '#8A5433'],
    C: ['brown-1', '#B87A48'], c: ['brown-2', '#86532F'], '8': ['brown-3', '#583421'],
    K: ['black-1', '#606784'], k: ['black-2', '#3C4159'], '9': ['black-3', '#282B3E'],
    J: ['ginger-1', '#F9AE66'], j: ['ginger-2', '#DB7A35'], l: ['ginger-3', '#A04F22'],
    M: ['steel-1', '#F1F6F9'], m: ['steel-2', '#BAC9D4'], '0': ['steel-3', '#7B8FA0'],
    W: ['paper-1', '#FFFDF5'], w: ['paper-2', '#EDE5D0'], q: ['paper-3', '#C4B797'],
    e: ['eye', '#2B2236'], a: ['blush', '#F2A08A'], u: ['mouth', '#A9483C'],
    z: ['screen', '#20344B'], Z: ['glow', '#8FF0DC']
  };

  // ---------- painting ----------

  function blank() {
    var g = [];
    for (var y = 0; y < SIZE; y++) { g.push([]); for (var x = 0; x < SIZE; x++) g[y].push('.'); }
    return g;
  }

  function set(g, x, y, ch) { if (x >= 0 && x < SIZE && y >= 0 && y < SIZE) g[y][x] = ch; }

  // Paint a part at (x, y). The optional map swaps letters (hair, cloth, skin slots).
  function put(g, x, y, lines, map) {
    lines.forEach(function (line, r) {
      for (var c = 0; c < line.length; c++) {
        var ch = line[c];
        if (ch !== '.') set(g, x + c, y + r, (map && map[ch]) || ch);
      }
    });
  }

  // Paint a part with its own outline, for pieces that overlap the body.
  function over(g, x, y, lines, map, ring) {
    lines.forEach(function (line, r) {
      for (var c = 0; c < line.length; c++) {
        if (line[c] === '.') continue;
        [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(function (d) {
          var v = g[y + r + d[1]] && g[y + r + d[1]][x + c + d[0]];
          if (v && v !== '.') set(g, x + c + d[0], y + r + d[1], ring || 'o');
        });
      }
    });
    put(g, x, y, lines, map);
  }

  function rect(g, x, y, w, h, ch) {
    for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) set(g, x + i, y + j, ch);
  }

  function outline(g) {
    var out = g.map(function (row) { return row.slice(); });
    for (var y = 0; y < SIZE; y++) {
      for (var x = 0; x < SIZE; x++) {
        if (g[y][x] !== '.') continue;
        var near = [[0, -1], [0, 1], [-1, 0], [1, 0]].some(function (d) {
          var v = g[y + d[1]] && g[y + d[1]][x + d[0]];
          return v && v !== '.' && v !== 'o';
        });
        if (near) out[y][x] = 'o';
      }
    }
    return out.map(function (r) { return r.join(''); });
  }

  var SPRITES = {};

  function still(name, paint) {
    var g = blank();
    paint(g, 0);
    SPRITES[name] = { w: SIZE, h: SIZE, rows: outline(g), palette: KEYS };
  }

  function idle(name, paint) {
    still(name, paint);
    var g = blank();
    paint(g, 1);
    SPRITES[name].rows2 = outline(g);
  }

  // ---------- people: shared parts ----------
  // Head x 8-23, y 3-17. Torso x 11-20, y 18-23. Legs y 24-29.

  var TAN = { S: 'T', s: 't', '6': '7', a: 't', u: '8' };

  // Three-quarter face looking right. At (10, 9).
  var FACE = [
    '.SSSSSSSSss.',
    'SSSSSSSSSSss',
    'SSSSSSSSSSss',
    '6SSSWeSSSWes',
    's6SSeeSSSees',
    'ssSSeeSSSees',
    '.saaS6SS6aa.',
    '..sSSSuuSs..',
    '...ssssss...'
  ];

  // P/p/x trousers, H/h/y boots. At (11, 24): weight on one leg, other foot forward.
  var LEGS = [
    '.PPpppppx.',
    '.PPpxxPpx.',
    '.Ppx..Ppx.',
    '.HHh..HHh.',
    '.Hhy..Hhhy',
    'Hhhy..hhhyy'
  ];
  var NAVY = { P: 'N', p: 'n', x: '3', H: 'C', h: 'c', y: '8' };

  // L/l/d cloth, A belt. At (11, 18).
  var TORSO = [
    '.LLLlllld.',
    'LLLlllllld',
    'LLLlllllld',
    'LLlllllldd',
    'AAAAAAAAAA',
    'LLlllllldd'
  ];

  var BLUE = { L: 'B', l: 'b', d: '2', A: 'c' };

  // ---------- people ----------

  idle('player', function (g, b) {
    // Short cape, caught by the wind on the left.
    put(g, 3 - b, 18 + b, [
      '......GGGggggggg1......',
      '....GGGGggggggggg1.....',
      '...GGGGgggggggggg11....',
      '..GGGGggggggggggg11....',
      '..GGGgggggggggggg111...',
      '.GGGggggggggggggg111...',
      '.GGGgg1ggggggggg1g11...',
      'GGGgg11ggggggggg1gg11..',
      '.GGg11.11gg1111.1.g11..',
      '..11.....11........1...'
    ]);
    put(g, 11, 24, LEGS, NAVY);
    put(g, 11, 18 + b, [
      '.WWWwwwwq.',
      'WWWwwwwwqq',
      'WWwwwwwwqq',
      'WWwwwwwqqq',
      'cccGGccc88',
      'WWwwwwwwqq'
    ]);
    // Fist on the hip.
    over(g, 7, 19 + b, ['..WWw', '.WWwq', 'WWwq.', 'wwq..', '.wSSs', '..Ss6']);
    // Other arm raised: "this way".
    over(g, 19, 14 + b, ['......SS', '.....SSs', '....WSs.', '..WWwq..', '.WWwq...', 'WWwq....', 'wwq.....']);
    // Scarf collar.
    put(g, 11, 17 + b, ['gGGGgggg11', '.1gGGgg11.', '...1gg1...']);
    put(g, 10, 9 + b, FACE);
    put(g, 8, 2 + b, [
      '.......CC.......',
      '.....CCC...CC...',
      '..C.CCCCCCCCc...',
      '..CCCCCCcCccccc.',
      '.CCCCCccCccccc8.',
      'CCCCcccCcccc8cc8',
      '.CCccccccccc8cc8',
      'CCccc8cccc8ccc8.',
      '.cc8c8.cc8.8cc8.',
      '.cc88...8...8c8.',
      'Ccc8..........8.',
      '.c8.............',
      '..8.............'
    ]);
  });

  // The player's friend: gold scarf too, but curls, a long coat and a canvas backpack.
  idle('friend', function (g, b) {
    // Backpack with a rolled blanket, seen past the near shoulder.
    put(g, 3, 16 + b, [
      '..WWWww....',
      '.WqWwwwq...',
      '.wWqwwqq...',
      '.CCCCccccc.',
      'CCCccccccc.',
      'CCcccccccc.',
      'C88888888c.',
      'CCcMmccccc.',
      'Cccccccc88.',
      '.cccc8888..'
    ]);
    put(g, 11, 24, LEGS, { P: 'N', p: 'n', x: '3', H: 'C', h: 'c', y: '8' });
    // Knee-length coat, open at the front.
    put(g, 10, 18 + b, [
      '..WWWwwwwq..',
      '.WWWWwwwwqq.',
      '.WWWWqwwwqq.',
      '.WWWWqwwwqq.',
      '.WWWWqwwwqq.',
      'WWWWwqwwwwqq',
      'WWWww33wwwqq',
      'wwwwq..wqqqq'
    ]);
    // Near arm hangs relaxed, far hand holds the backpack strap.
    over(g, 8, 19 + b, ['.WWw', 'WWwq', 'WWwq', '.Wq.', '.TTt', '.Tt7']);
    over(g, 18, 19 + b, ['...ww.', 'TTtwwq', 'Tt7wqq', '..wqq.']);
    put(g, 10, 9 + b, FACE, TAN);
    // Travel scarf, one end hanging over the coat.
    put(g, 11, 18 + b, ['GGGGggggg1', '.1GGggg11.', '..GGg1....', '..Ggg1....', '..G1g1....']);
    // Round cloud of curls.
    put(g, 6, 1 + b, [
      '......KKK.kkk.....',
      '...KKKKKKkkkkkk...',
      '..KKKkKKkkkKkkkk..',
      '.KKKkkKkkKKkkk9kk.',
      '.KKkkKKkkkkkkKkk9.',
      'KKKkKKkkk9kkKkkk9.',
      'KKkkkkk9kkkkkk9kk9',
      'KKKkk9kkkkk9kkkk99',
      '.KKkkk99k9999k9kk9',
      'KKkkk9.........k99',
      'KKKk9...........9.',
      'KKkk9...........9.',
      '.KKk9.............',
      '.Kkk9.............',
      '..k9..............'
    ]);
  });

  idle('scribe', function (g, b) {
    put(g, 11, 24, LEGS, NAVY);
    put(g, 11, 18 + b, TORSO, BLUE);
    put(g, 13, 17 + b, ['WWwwwq', '.WWwq.', '..22..']);
    // Raised quill, taller than the head.
    put(g, 24 + b, 1 + b, [
      '....WW',
      '..WWWw',
      '.WWWwq',
      '.WWqwq',
      'WWqwwq',
      'WWqwq.',
      'WqwWq.',
      'Wqwq..',
      'wqq...',
      'q0....',
      'q0....',
      '.0....',
      '.0....',
      '.0....',
      '0.....'
    ]);
    over(g, 20, 15 + b, ['...SSs', '...SSs', '..BBb.', 'BBBb2.', 'bbb2..']);
    // Manuscript in the other hand.
    over(g, 3, 17 + b, [
      'WWWWWWWw',
      'WNNNNNWw',
      'WWWWWWWw',
      'WNNNWWWw',
      'WWWWWWWw',
      'WNNNNWWw',
      'wwwwwwwq'
    ]);
    over(g, 10, 20 + b, ['BBb', 'Bb2']);
    put(g, 9, 21 + b, ['SS', 'Ss']);
    put(g, 10, 9 + b, FACE);
    // Bob cut with a side parting and a bun.
    put(g, 7, 2 + b, [
      '...KKK...........',
      '..KKkkk..........',
      '..KkkkkKKKkk.....',
      '..KkkKKKKKkkkk...',
      '...KKKKkkkkkkkk..',
      '..KKKKkkkkkkkkk9.',
      '..KKkkkkkkkkkkk9.',
      '.KKkkkkkkkkkkkk99',
      '.KKkkk99kkkkk9k99',
      '.Kkkk9....999.9k9',
      '.Kkk9..........99',
      '.Kkk9..........99',
      '.Kkk9..........99',
      '.kkk9...........9',
      '..k99............'
    ]);
  });

  idle('scout', function (g, b) {
    // Short travelling cloak.
    put(g, 8, 18 + b, [
      '...BBbbbbbb2...',
      '..BBbbbbbbbb2..',
      '.BBbbbbbbbbb22.',
      '.BBbbbbbbbbb22.',
      'BBbbbbbbbbbb222',
      'Bbb2bbbb2bbb22.',
      '.2...22...22...'
    ]);
    put(g, 11, 24, LEGS, { P: 'C', p: 'c', x: '8', H: 'K', h: 'k', y: '9' });
    // Satchel strap.
    put(g, 11, 19 + b, ['cc......', '.cc.....', '..cc....', '...cc...']);
    over(g, 13, 22 + b, ['CCCCc', 'CcMc8', 'cccc8']);
    put(g, 10, 9 + b, FACE, TAN);
    // Hood with a peak that falls back.
    put(g, 6, 1 + b, [
      '....BB............',
      '...BBbb...........',
      '...BbbbBBbbb......',
      '....BBBBBbbbbb....',
      '...BBBBbbbbbbbb...',
      '..BBBBbbbbbbbbb2..',
      '..BBBbbbbbbbbbbb2.',
      '.BBBbbb222222bbb2.',
      '.BBbb22999999922b2',
      '.BBb2.9..99..9.2b2',
      '.BBb2...........22',
      '.Bbb2...........22',
      '.Bbb2...........22',
      '.Bbb2............2',
      '.Bbbb2..........2.',
      '..bbbb2........2..',
      '...bbbb22222222...'
    ]);
    // Spyglass at the far eye.
    over(g, 19, 11 + b, [
      '........MMm',
      '..CCCMMmMmm',
      'mmCccMmmMm0',
      'm0ccc0mmmm0',
      '..88800000.'
    ]);
    over(g, 20, 16 + b, ['.TTt', '.Ttt', 'BBb.', 'Bb2.', 'b2..']);
  });

  idle('painter', function (g, b) {
    put(g, 11, 24, LEGS, NAVY);
    put(g, 11, 18 + b, TORSO, BLUE);
    // Apron with dabs of paint.
    put(g, 13, 18 + b, ['W....w', 'WWWwwq', 'WWWvwq', 'WBWwwq', 'WbwwVq', 'wwwwqq']);
    // Long brush.
    put(g, 24, 2 + b, [
      '....VV.', '...VVvv', '...Vvv5', '...vv55', '...mM0.', '..mm0..',
      '..cC...', '..Cc...', '.cC....', '.Cc....', 'cC.....', 'Cc.....', 'C......', 'c......'
    ]);
    over(g, 20, 14 + b, ['...SSs', '...SSs', '..BBb.', 'BBBb2.', 'bbb2..']);
    // Palette.
    over(g, 2, 18 + b, [
      '..CCCCC..',
      '.CCVVCCc.',
      'CCCVvCBBc',
      'CWWCCCBbc',
      'CWwCCCCcc',
      '.CCC..cc.',
      '..cccc8..'
    ]);
    over(g, 10, 19 + b, ['BBb', 'Bb2']);
    put(g, 8, 20 + b, ['SSs', '.Ss']);
    put(g, 10, 9 + b, FACE);
    // Ginger curls under a beret.
    put(g, 8, 8 + b, [
      '.JJjjjjjjjjjjjl.',
      'JJjjjjjjjjjjjjjl',
      'JJjjljjljjjljjjl',
      'Jjjl.l..l.l..ljl',
      'JJjl..........jl',
      'jJjl..........l.',
      '.Jjjl...........',
      '.jjl............'
    ]);
    put(g, 6, 2 + b, [
      '..........22......',
      '......BBBBbbb.....',
      '...BBBBBbbbbbbb...',
      '.BBBBBbbbbbbbbbb..',
      'BBBBbbbbbbbbbbbb2.',
      'BBbbbbbbbbbbbbb22.',
      '.bbbbbbbb2222222..',
      '..222222222222....'
    ]);
  });

  idle('strategist', function (g, b) {
    // Long coat: only the boots show.
    put(g, 11, 24, LEGS, NAVY);
    put(g, 10, 18 + b, [
      '..NNNnnnn3..',
      '.NNNnnnnnn3.',
      '.NNNnnnnnn3.',
      'NNNnnnnnnn33',
      'NNnnnnnnnn33',
      'NNnnnnnnnn33',
      'NNnnn33nnn33',
      'Nnnn3..3nn3.'
    ]);
    put(g, 10, 9 + b, FACE);
    // Silver hair and short beard.
    put(g, 9, 9 + b, [
      'MMm.........mm',
      'MMm.........m0',
      'Mm0..........0',
      'Mm0...........',
      'Mm............',
      'Mmm...........',
      'MMMm......mmm0',
      '.MMMMMMMMmmm0.',
      '..MMMMuummm0..',
      '...MMMMmm00...',
      '....MMmm0.....'
    ]);
    put(g, 14, 11 + b, ['mm...mm']);
    // Wide hat with a folded tip.
    put(g, 3, 0 + b, [
      '..........................',
      '.................bb.......',
      '............BBBbbbb2......',
      '..........BBBBbbbb.22.....',
      '.........BBBBbbbbb2.......',
      '........BBBBbbbbbbb2......',
      '........BBBbbbbbbbb2......',
      '.......MMMMmmmmmmmm00.....',
      '..BBBBBBBBBbbbbbbbbbbbb2..',
      '.BBBBBBBbbbbbbbbbbbbbbb22.',
      '...22222222222222222222...'
    ]);
    // Campaign map held open in both hands.
    over(g, 7, 20 + b, [
      'WWWWWwWWWWWWwWWWWw',
      'WVvWWwWWWWWWwWrWrw',
      'VvvvWw2W2WWWwWWrWw',
      'WWvWWwWWW2W2wWrWrw',
      'WWWWWwWVVWWWw2WWWw',
      'wwwwwqwwwwwwqwwwwq'
    ]);
    over(g, 5, 19 + b, ['..NNN', '.NNn.', 'SSs..', 'SSs..']);
    over(g, 22, 19 + b, ['nnn..', '.nn3.', '..SSs', '..Sss']);
  });

  idle('tank', function (g, b) {
    put(g, 11, 24, [
      '.MMmm0Mm0.',
      '.Mm000Mm0.',
      '.Mm0..Mm0.',
      '.NNn..NNn.',
      '.Nn3..Nnn3',
      'Nnn3..nnn33'
    ]);
    // Broad breastplate.
    put(g, 11, 18 + b, [
      'MMMMmmmm00',
      'MMMMmmmm00',
      'bMMMmmm002',
      'BbMmmm00b2',
      'BBbbbbbb22',
      'BbB2bb2b22'
    ]);
    // Far arm with pauldron, fist closed.
    over(g, 20, 18 + b, ['MMm0.', 'MMmm0', 'Mmm00', '.Bb2.', '.MMm.', '.Mm0.']);
    put(g, 10, 9 + b, FACE, TAN);
    // Open helmet with a plume.
    put(g, 7, 1 + b, [
      '.BBBb.............',
      'BBbbbbBBb.........',
      'Bbb2bbbbbb........',
      'bb2..MMMMmmmm.....',
      'b2.MMMMMmmmmmm0...',
      '2.MMMMMmmmmmmm00..',
      '.MMMMmmmmmmmmmm00.',
      '.MMMmmmmmmmmmmm00.',
      '.MM0000000000000m0',
      '.MMm0.........0mm0',
      '.MMm0..........0m0',
      '.MMm0..........0m0',
      '.MMm0..........0m0',
      '.MMmm0.........0m0',
      '.MMmmm0.......0m0.',
      '..Mmmm0......0m0..',
      '...000............'
    ]);
    // Tower shield, nearly as tall as the bearer.
    over(g, 1, 15 + b, [
      '...MMMMMMMm..',
      '.MMMBBBBbMm0.',
      'MMBBBBBBbbbm0',
      'MBBBBWWbbbbm0',
      'MBBBWWWWbbbm0',
      'MBBWWbbWWbbm0',
      'MBBWbbbbWbbm0',
      'MBbbbWWbbb2m0',
      'MmbbWWWWb22m0',
      '.MbWWbbWW2m0.',
      '.Mmbbbbb22m0.',
      '..Mmbbb22m0..',
      '...Mmbb2m0...',
      '....mmm00....'
    ].slice(0, 15 - b));
  });

  idle('dealer', function (g, b) {
    put(g, 11, 24, LEGS, { P: 'K', p: 'k', x: '9', H: 'C', h: 'c', y: '8' });
    put(g, 11, 18 + b, TORSO, { L: 'B', l: 'b', d: '2', A: 'k' });
    put(g, 13, 18 + b, ['TTTtt7', '.TTt7.', '..T7..']);
    // Headband tails.
    put(g, 1, 9 + 2 * b, ['...BB...', '.BBbbbB.', 'BBb..bbb', 'b......2']);
    // Greatsword raised over the shoulder.
    put(g, 23, 1 + b, [
      '....M..',
      '...MM0.',
      '..MMm00',
      '..MMm00',
      '..MMm00',
      '..MMm00',
      '..MMm00',
      '..MMm00',
      '..MMm00',
      '..MMm00',
      '..MMm00',
      '.BBbbb2',
      '.22cC22',
      '...Cc..',
      '...cC..'
    ]);
    over(g, 20, 15 + b, ['.....TTt', '.....TTt', '..BBTt7.', 'BBBb2...', 'bb2.....']);
    // Fist on the near side.
    over(g, 8, 19 + b, ['.BBb', 'BBb2', 'Bb2.', 'TTt.', 'Tt7.']);
    put(g, 10, 9 + b, FACE, TAN);
    put(g, 14, 11 + b, ['kkk..kk']);
    // Swept spikes and headband.
    put(g, 7, 1 + b, [
      '..........K......',
      '....K...KKk..K...',
      '....KKKKKkkKKk...',
      '.KKKKKKkkkkkkkk..',
      '..KKKkkkkkkkkkk9.',
      '.KKKkkkkkkkkkkk9.',
      'KKKkkkkkkkkkkkk99',
      '.BBBBBbbbbbbbbbb2',
      '.Bbbbbbbbbbbbb222',
      '.KKk9.........99.',
      'KKk9...........9.',
      '.Kk9.............',
      'KKk9.............',
      '..k9.............'
    ]);
  });

  idle('healer', function (g, b) {
    // Robe with a white panel.
    put(g, 11, 26, ['.HHh..HHh.', '.Hhy..Hhy.', '.Hhy..Hhhy', 'Hhhy..hhhyy'], NAVY);
    put(g, 9, 18 + b, [
      '...BBbbbbb2...',
      '..BBWWWwwb22..',
      '..BBWWWwwbb2..',
      '..BBWWWwwbb2..',
      '..BbWWWwwbb2..',
      '.BBbWWWwwbb22.',
      '.BBbWWWwwbbb2.',
      'BBbbWWWwwbbb22',
      'BMMMMMMmmmmm02'
    ]);
    put(g, 14, 21 + b, ['.vv.', 'vVVv', '.vv.']);
    // Staff: a leaf cradle round a green orb.
    put(g, 23, 1 + b, [
      '..CC...',
      '.CC.cc.',
      'CC.VV.c',
      'C.VVvv.',
      'C.Vvv5.',
      'cc.v5.c',
      '.cc..cc',
      '..cccc.'
    ]);
    rect(g, 25, 9 + b, 1, 21 - b, 'C');
    rect(g, 26, 9 + b, 1, 21 - b, '8');
    over(g, 19, 18 + b, ['.BBb...', 'BBBbbSS', 'bbbb2SS', '.22..Ss']);
    // Open palm.
    over(g, 6, 18 + b, ['....BB', '..BBBb', 'SSBbb2', 'SSs22.', '.Ss...']);
    // Long hair falls behind the shoulders.
    put(g, 7, 13 + b, ['Cc', 'CCc', 'CCc', 'CCcc', 'Cccc', '.ccc8', '.Ccc8', '..c8']);
    put(g, 10, 9 + b, FACE);
    put(g, 7, 2 + b, [
      '......CCCCccc....',
      '....CCCCCCcccc...',
      '...CCCCCCcccccc..',
      '..CCCCCcccccccc8.',
      '..CCCCccccccccc8.',
      '.CCCCcccccccccc88',
      '.CCCcccccccccccc8',
      '.CCcccccccc8cccc8',
      '.CCccccc88...8cc8',
      '.CCcc88.......8c8',
      '.CCc8..........c8',
      '.CCc8..........c8',
      '.CCc8..........c8',
      '.CCc8..........8.'
    ]);
    // Leaf pin.
    over(g, 8, 6 + b, ['VV..', 'VvvV', '.vv5']);
  });

  idle('npc-bluff', function (g, b) {
    put(g, 11, 24, LEGS, { P: 'K', p: 'k', x: '9', H: 'R', h: 'r', y: '4' });
    put(g, 11, 18 + b, TORSO, { L: 'R', l: 'r', d: '4', A: 'k' });
    // Frilled collar and coat buttons.
    put(g, 12, 17 + b, ['WWWWwwwq', '.WwWwqw.', '..W.w...']);
    put(g, 16, 20 + b, ['W', '.', 'W']);
    // Wagging finger.
    over(g, 19, 12 + b, ['.....S.', '.....S.', '....SSs', '....SSs', '....Ww.', '..RRr..', 'RRRr4..', 'rrr4...']);
    over(g, 7, 19 + b, ['..RRr', '.RRr4', 'RRr4.', 'rr4..', '.WSSs', '..Ss6']);
    put(g, 10, 9 + b, [
      '.SSSSSSSSss.',
      'SkkSSSSSSSkk',
      'SSSkkSSSkkss',
      '6SSSSSSSSSSs',
      's6SeeeSSeees',
      'ssSSWeSSSWes',
      '.SSSSSSSSSs.',
      '..S4WWWW4s..',
      '...ssssss...'
    ]);
    // Curled moustache over a salesman's grin.
    put(g, 11, 14 + b, ['k.........k', '.kkkk.kkkk.']);
    // Side hair and an oversized hat with a plume.
    put(g, 8, 10 + b, ['KKk', 'Kkk', 'Kk9', 'Kk9', '.k9']);
    put(g, 5, 0 + b, [
      '.................WWW..',
      '...............WWWwwq.',
      '.......RRRRrr.WWwwq.q.',
      '......RRRRrrrrWwwq....',
      '.....RRRRrrrrrwwq.....',
      '.....RRRrrrrrrwq4.....',
      '....RRRrrrrrrrr44.....',
      '....KKkkkkkkkkk99.....',
      '.RRRRRRRrrrrrrrrrrr4..',
      'RRRRrrrrrrrrrrrrrrr444',
      '..4444444444444444....'
    ]);
  });

  idle('bot', function (g, b) {
    // Feet and legs.
    put(g, 10, 26, ['..00...00..', '..M0...M0..', '.BBb2.BBb2.', 'BBbb2.Bbbb2']);
    // Body.
    put(g, 10, 19 + b, [
      '.BBBbbbbb2.',
      'BBBbbbbbb22',
      'BBMMMMmmbb2',
      'BBMvVMvmbb2',
      'BBMMMMmmbb2',
      'Bbbbbbbbb22',
      '.b2222222..'
    ]);
    over(g, 6, 20 + b, ['.Mm0', 'Mm0.', 'BBb.', 'BBb2', 'MM00']);
    // Waving claw.
    over(g, 21, 15 + b, b ? ['....M.M', '....MM0', '....BB2', '..Mm0..', 'Mm0....', 'm0.....'] : ['...M.M.', '...MM0.', '...BB2.', '..Mm0..', 'Mm0....', 'm0.....']);
    // Antenna.
    put(g, 14, 2 + b, ['.VV.', 'VVv5', '.v5.', '.M0.', '.M0.']);
    // Head: one big screen.
    put(g, 6, 6 + b, [
      '...BBBBBBBbbbbb....',
      '..BBBBBBbbbbbbbb2..',
      '.BBBBbbbbbbbbbbbb2.',
      '.BBzzzzzzzzzzzzb22.',
      'mBBzzzzzzzzzzzzzb2m',
      'mBbzzzZZzzzzZZzzb20',
      'mBbzzzZZzzzzZZzzb20',
      'mBbzzzZZzzzzZZzzb20',
      '0Bbzzzzzzzzzzzzzb20',
      '.BbzzzzZzzzZzzzzb2.',
      '.BbbzzzzZZZzzzzb22.',
      '..bbbbbbbbbbbbb22..',
      '...2222222222222...'
    ]);
  });

  // ---------- items ----------

  // 가방: a backpack with a rolled blanket.
  still('bag', function (g) {
    put(g, 12, 3, ['.CCCCcc.', 'CC....c8', 'C......8']);
    put(g, 5, 6, [
      '....WWWWWWwwwwwq......',
      '...WWqWWwwwwwwwqq.....',
      '...WqWqwwwwwwwqqq.....'
    ]);
    put(g, 5, 8, [
      '...BBBBBBBBbbbbbbb2...',
      '..BBBBBBBbbbbbbbbbb2..',
      '..BBCcBBbbbbbbbbCcb2..',
      '..BBCcBbbbbbbbbbCcb2..',
      '..BBCcbbbbbbbbbbCc22..',
      '..BbCcbbbbbbbbbbCc22..',
      '..2bCcbbbbbbbbbbCc22..',
      '.BB2Mm2222222222Mm2b2.',
      'BBBBMmBBbbbbbbbbMmbb22',
      'BBBBCcBbbbbbbbbbCcbb22',
      'BBBBbbbbbbbbbbbbbbbb22',
      'BBbNNNNNNNnnnnnnnnbb22',
      'BBbNNNNNnnnnnnnnn3bb22',
      'Bbb3333333M03333333b22',
      'BbbNNNNnnnM0nnnnn3bb22',
      'BbbNNNnnnnnnnnnnn3b222',
      'BbbNnnnnnnnnnnnnn3b222',
      '.bb333333333333333222.',
      '..bbbbbbbbbbbb222222..'
    ]);
  });

  // 토큰: a faceted bead that fits one bag slot.
  function bead(L, l, d) {
    return function (g) {
      put(g, 9, 9, [
        '....LLLLLl....',
        '..LLLLLLLlll..',
        '.LLLWWLLLllll.',
        '.LLWWLLLlllll.',
        'LLLWLLLLllllld',
        'LLLLLLLllllldd',
        'LLLLLLlllllldd',
        'LLLLLllllllldd',
        'LLlllllllllddd',
        'llllllllllLddd',
        '.lllllllLLddd.',
        '.llllllllddddd'.slice(0, 13),
        '..ddlldddddd..',
        '....dddddd....'
      ], { L: L, l: l, d: d });
    };
  }
  still('token', bead('B', 'b', '2'));
  still('token-mine', bead('G', 'g', '1'));

  // A closed book seen slightly from above: cover, spine, page block.
  function book(g, x, y, w, h, L, l, d) {
    rect(g, x + 2, y + h, w - 1, 3, 'w');
    rect(g, x + 2, y + h + 1, w - 1, 1, 'q');
    rect(g, x + w, y + 2, 2, h, 'w');
    rect(g, x + w + 1, y + 3, 1, h - 1, 'q');
    rect(g, x + 1, y + h + 2, w, 1, d);
    rect(g, x, y, w, h, l);
    rect(g, x + 4, y, w - 4, 1, L);
    rect(g, x, y + 1, 1, h + 1, L);
    rect(g, x + 1, y, 2, h + 2, l);
    rect(g, x + 3, y, 1, h, d);
    rect(g, x + w - 1, y + 1, 1, h - 1, d);
    rect(g, x + 4, y + h - 1, w - 4, 1, d);
  }

  still('skillbook', function (g) {
    rect(g, 20, 24, 3, 5, 'v'); rect(g, 22, 24, 1, 5, '5'); set(g, 21, 28, '.');
    book(g, 5, 4, 19, 20, 'B', 'b', '2');
    put(g, 11, 7, [
      'WWWWWWWWWw', 'WNNNNNNWWw', 'WWWWWWWWWw', 'WNNNNWWWWw', 'wwwwwwwwwq'
    ]);
    // Star seal: this one works.
    put(g, 12, 14, ['...MM...', '...MM...', 'MMMMMMmm', '.MMMMmm.', '..MMmm..', '.MMmmmm.', '.Mm..m0.']);
  });

  // Shop shelf: the same working book in other covers.
  [['book-ginger', 'J', 'j', 'l'], ['book-green', 'V', 'v', '5'], ['book-navy', 'N', 'n', '3'], ['book-red', 'R', 'r', '4'], ['book-gold', 'G', 'g', '1']].forEach(function (c) {
    still(c[0], function (g) {
      book(g, 5, 4, 19, 20, c[1], c[2], c[3]);
      put(g, 11, 7, ['WWWWWWWWWw', 'WNNNNNNWWw', 'WWWWWWWWWw', 'WNNNNWWWWw', 'wwwwwwwwwq']);
      put(g, 13, 15, ['..MM..', '.MMMm.', 'MMMMmm', '.MMmm.', '..mm..']);
    });
  });

  still('fake-book', function (g) {
    book(g, 5, 5, 19, 18, 'R', 'r', '4');
    // Glaring eyes and a toothy grin.
    put(g, 9, 9, [
      'oo.........oo',
      '.ooo.....ooo.',
      '.WWooo.oooWW.',
      '.WWoW...WoWW.',
      '..WWW...WWW..'
    ]);
    put(g, 9, 16, [
      'ooooooooooooo',
      'oWWoWWoWWoWWo',
      'oWooWooWooWoo',
      '.ooooooooooo.'
    ]);
  });

  still('shelf', function (g) {
    rect(g, 2, 6, 28, 20, 'c'); rect(g, 2, 6, 28, 1, 'C'); rect(g, 2, 6, 1, 20, 'C'); rect(g, 29, 6, 1, 20, '8');
    rect(g, 4, 8, 24, 7, '8'); rect(g, 4, 17, 24, 7, '8');
    rect(g, 3, 15, 26, 1, 'C'); rect(g, 3, 24, 26, 1, 'C');
    function spine(x, y, w, h, L, l, d) {
      rect(g, x, y, w, h, l); rect(g, x, y, 1, h, L); if (w > 2) rect(g, x + w - 1, y, 1, h, d);
      rect(g, x, y + 2, w, 1, l === 'w' ? 'b' : 'W');
    }
    spine(4, 9, 3, 6, 'B', 'b', '2'); spine(7, 8, 3, 7, 'V', 'v', '5'); spine(10, 10, 2, 5, 'W', 'w', 'q');
    spine(12, 8, 4, 7, 'N', 'n', '3'); spine(17, 9, 3, 6, 'B', 'b', '2'); spine(20, 8, 3, 7, 'W', 'w', 'q'); spine(24, 9, 4, 6, 'V', 'v', '5');
    spine(4, 17, 4, 7, 'W', 'w', 'q'); spine(8, 18, 3, 6, 'V', 'v', '5'); spine(12, 17, 3, 7, 'B', 'b', '2');
    spine(15, 18, 3, 6, 'N', 'n', '3'); spine(18, 17, 2, 7, 'W', 'w', 'q'); spine(21, 18, 4, 6, 'B', 'b', '2'); spine(25, 17, 3, 7, 'V', 'v', '5');
  });

  // 손잡이(MCP): one grip that takes any tool head. Heads are painted over its prongs.
  function handle(g, y) {
    put(g, 10, y, [
      'MM..MMm..m0.',
      'MM..MMm..m0.',
      'MMMMMMmmmm0.',
      '.BBBbbbbb2..',
      '..Bbbbbb2...',
      '...CCcc8....',
      '...8CCc8....',
      '...C8cc8....',
      '...CC8c8....',
      '...cCc88....',
      '...ccc88....',
      '..BBbbb2....',
      '..Bbbb22....',
      '...222......'
    ]);
  }

  still('weapon-handle', function (g) { handle(g, 9); });

  still('weapon-drive', function (g) {
    handle(g, 16);
    over(g, 6, 2, [
      '.VVVVVV............',
      'VVVVVVVv...........',
      'VVvvvvvvvvvvvvvvv5.',
      'VWWWWWWWWWWWWWWWw5.',
      'VWmmmmmWWWWWWWWWw5.',
      'VWWWWWWWWWWWWWWWw5.',
      'VVVVVVVVVVVVVVVVVv5',
      'VVvvvvvvvvvvvvvvvv5',
      'VVvvvvvvvvvvvvvvvv5',
      'Vvvvvvvvvvvvvvvvv55',
      'VvvWWWWWWwvvvvvvv55',
      'VvvWWWWWWwvvvvvvv5.',
      'Vvvvvvvvvvvvvvvvv5.',
      'vvvvvvvvvvvvvvvvv5.',
      '.55555555555555555.'
    ]);
  });

  still('weapon-notion', function (g) {
    handle(g, 16);
    over(g, 8, 2, [
      'WWWWWWWWWWWWWw...',
      'WWWWWWWWWWWWWwq..',
      'WNNNNNNWWWWWWwqq.',
      'WWWWWWWWWWWWWwwwq',
      'WWWWWWWWWWWWWWWwq',
      'WvvWNNNNNNNNNWWwq',
      'WvvWWWWWWWWWWWWwq',
      'WWWWWWWWWWWWWWWwq',
      'WvvWNNNNNNWWWWWwq',
      'WvvWWWWWWWWWWWWwq',
      'WWWWWWWWWWWWWWWwq',
      'WmmWmmmmmmmmWWWwq',
      'WmmWWWWWWWWWWWwwq',
      'wwwwwwwwwwwwwwwqq',
      '.qqqqqqqqqqqqqqqq'
    ]);
  });

  still('weapon-slack', function (g) {
    handle(g, 16);
    // Two overlapping speech bubbles.
    over(g, 4, 2, [
      '.VVVVVVVVVVVv.',
      'VVVvvvvvvvvvv5',
      'VVvvvvvvvvvvv5',
      'VvvWWvWWvWWvv5',
      'VvvWWvWWvWWvv5',
      'Vvvvvvvvvvvvv5',
      'vvvvvvvvvvvv55',
      '.v55555555555.',
      '.vv5..........',
      '.v5...........'
    ]);
    over(g, 11, 8, [
      '.BBBBBBBBBBBBb..',
      'BBBbbbbbbbbbbb2.',
      'BBbWWWWWWWWWbb2.',
      'Bbbbbbbbbbbbbb2.',
      'BbbWWWWWWbbbbb2.',
      'Bbbbbbbbbbbbbb2.',
      'Bbbbbbbbbbbbbb2.',
      'bbbbbbbbbbbbb22.',
      '.22222222222bb2.',
      '............bb2.',
      '.............b2.'
    ]);
  });

  still('weapon-figma', function (g) {
    handle(g, 16);
    // Pen nib.
    over(g, 9, 1, [
      '......MM......',
      '......M0......',
      '.....MMm0.....',
      '.....MMm0.....',
      '....MMom00....',
      '....MMom00....',
      '...MMMomm00...',
      '...MMMomm00...',
      '..MMMMomm000..',
      '..MMMooommm0..',
      '.MMMMooommm00.',
      '.MMMMMommmm00.',
      '..MMMmmmmm00..',
      '...MMmmmm00...',
      '..VVVvvvvv55..',
      '..VVvvvvvv55..',
      '...vvvvvv55...'
    ]);
  });

  // v3 shop heads. Generic objects, not brand logos.
  still('weapon-office', function (g) {
    handle(g, 16);
    // Two office papers: a table in front of a chart.
    over(g, 12, 1, [
      'WWWWWWWWWWWWw',
      'WWWWWWWWWrWWw',
      'WWWWWWgWWrWWw',
      'WWWbWWgWWrWWw',
      'WWWbWWgWWrWWw',
      'WwwwwwwwwwwWw',
      'WWWWWWWWWWWWw',
      'WWWWWWWWWWWWw',
      'wwwwwwwwwwwwq'
    ]);
    over(g, 5, 5, [
      'WWWWWWWWWWWWWWw',
      'VVVVvvvvvvvvvvw',
      'VVVVvvvvvvvvvvw',
      'WWWWqWWWWqWWWWw',
      'WmmWqWmmWqWmmWw',
      'WqqqqqqqqqqqqWw',
      'WmmWqWmmWqWmmWw',
      'WqqqqqqqqqqqqWw',
      'WmmWqWmmWqVVVWw',
      'WWWWqWWWWqWWWWw',
      'wwwwwwwwwwwwwwq'
    ]);
  });

  still('weapon-mail', function (g) {
    handle(g, 16);
    over(g, 6, 3, [
      'WWWWWWWWWWWWWWWWWWWw',
      'WqWWWWWWWWWWWWWWWqww',
      'WWqWWWWWWWWWWWWWqWww',
      'WWWqWWWWWWWWWWWqWWww',
      'WWWWqWWWWWWWWWqWWWww',
      'WWWWWqqWWWWWqqWWWWww',
      'WWWWqWWqRrrqWWqWWWww',
      'WWWqWWWRrrrrWWWqWWww',
      'WWqWWWWrrrr4WWWWqWww',
      'WqWWWWWWr44WWWWWWqww',
      'WWWWWWWWWWWWWWWWWWww',
      'wwwwwwwwwwwwwwwwwwwq'
    ]);
  });

  still('weapon-calendar', function (g) {
    handle(g, 16);
    over(g, 7, 1, [
      '...mm.......mm...',
      '...m0.......m0...',
      'RRRm0RRRRRRRm0rr4',
      'Rrrrrrrrrrrrrrrr4',
      'rrrrrrrrrrrrrrr44',
      'WWWWWWWWWWWWWWWWw',
      'WmmWmmWmmWmmWmmWw',
      'WWWWWWWWWWWWWWWWw',
      'WmmWmmWmmWGgWmmWw',
      'WWWWWWWWWWgg1WWWw',
      'WmmWmmWmmWmmWmmWw',
      'WWWWWWWWWWWWWWWWw',
      'WmmWmmWmmWWWWWWWw',
      'WWWWWWWWWWWWWWWww',
      'wwwwwwwwwwwwwwwwq'
    ]);
  });

  still('weapon-poster', function (g) {
    handle(g, 16);
    over(g, 8, 1, [
      'WWWWWWWWWWWWWWWw',
      'WBBBBBBBBBBBBBWw',
      'WBBBBBBBBBGGBBWw',
      'WBBWWBBBBGGggBWw',
      'WBWWWWBBBGgggBWw',
      'WBBBBBBBBBggBBWw',
      'WbbbbbVVbbbbbbWw',
      'WbbbVVVVVbbbVbWw',
      'WbVVVvvvvvVVvvWw',
      'WvvvvvvvvvvvvvWw',
      'W555vvvvv5555vWw',
      'WWWWWWWWWWWWWWWw',
      'WWrrrrrrrrrrWWWw',
      'WWWWWWWWWWWWWWWw',
      'wwwwwwwwwwwwwwwq'
    ]);
  });

  still('weapon-stage', function (g) {
    handle(g, 16);
    // A presentation screen with a chart slide.
    over(g, 5, 1, [
      'CCCCCCCCCCCCCCCCCCCCc8',
      'cccccccccccccccccccc88',
      '.WWWWWWWWWWWWWWWWWWw..',
      '.WnnnnnnnnWWWWWWWWWw..',
      '.WWWWWWWWWWWWWWWWWWw..',
      '.WmmmmmWWWWWWWWWjjWw..',
      '.WWWWWWWWWWWWWWWjjWw..',
      '.WmmmmmWWWWWbbWWjjWw..',
      '.WWWWWWWWWWWbbWWjjWw..',
      '.WmmmWWWvvWWbbWWjjWw..',
      '.WWWWWWWvvWWbbWWjjWw..',
      '.WWWWWWnnnnnnnnnnnWw..',
      '.WWWWWWWWWWWWWWWWWWw..',
      '.wwwwwwwwwwwwwwwwwwq..'
    ]);
  });

  // Knowledge tree: a trunk, three crowns of leaves, one gold fruit you were looking for.
  still('tree', function (g) {
    put(g, 13, 17, ['..Cc8..', '..Cc8..', '..Cc8..', '..Cc8..', '..Cc8..', '..Cc8..', '..Cc8..', '..Cc8..', '.CCcc8.', 'CCcccc8']);
    put(g, 7, 15, ['Cc.....', '.Cc....', '..CCcc.', '....CCc']);
    put(g, 19, 15, ['.....c8', '....c8.', '.CCc8..', 'Cc8....']);
    [[2, 7], [19, 7], [10, 2]].forEach(function (p) {
      put(g, p[0], p[1], ['...VVVVV...', '..VVVVvvv..', '.VVVVvvvvv.', '.VVvvvvvv5.', 'VVvvvvvvv55', '.vvvvvvv55.', '.vvvvv5555.', '..v55555...']);
    });
    put(g, 14, 9, ['.GG.', 'Gggg', 'ggg1', '.11.']);
  });

  // Folded map with a dotted route to one marked spot.
  still('map', function (g) {
    for (var x = 0; x < 24; x++) {
      var fold = Math.floor(x / 8), step = Math.floor((x % 8) / 3), top = 6 + (fold === 1 ? 2 - step : step);
      rect(g, 4 + x, top, 1, 19, x % 8 === 7 ? 'q' : fold === 1 ? 'w' : 'W');
      set(g, 4 + x, top + 18, 'q');
    }
    put(g, 5, 9, ['VVV..', 'VVvv.', '.vvv.']); put(g, 21, 18, ['.VVv.', 'VVvvv', '.vvv.']);
    put(g, 13, 8, ['bb..', 'bb..', '.bb.', '.bb.', '..bb', '..bb']);
    [[7, 21], [9, 20], [11, 18], [13, 17], [15, 16], [17, 15], [19, 14]].forEach(function (p) { rect(g, p[0], p[1], 1, 1, '4'); });
    over(g, 20, 9, ['r...r', '.r.r.', '..r..', '.r.r.', 'r...r']);
  });

  // Open scissors, points up.
  still('scissors', function (g) {
    for (var i = 0; i < 15; i++) {
      var a = 8 + Math.floor(i / 2), b = 21 - Math.floor(i / 2);
      put(g, b, 3 + i, [i < 2 ? '.m0' : 'Mm0']); put(g, a, 3 + i, [i < 2 ? 'Mm.' : 'Mm0']);
    }
    var ring = ['.RRrr..', 'Rrrrrr.', 'Rr..rr4', 'Rr..rr4', 'rr..rr4', '.rrrr4.', '..444..'];
    put(g, 6, 20, ring); put(g, 19, 20, ring);
    put(g, 12, 17, ['rr..', '.rr.']); put(g, 17, 17, ['..rr', '.rr.']);
    over(g, 14, 14, ['Gg', 'g1']);
  });

  // Knowledge graph: dots joined every which way.
  still('graph', function (g) {
    function run(x1, y1, x2, y2) { for (var i = 0, n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)); i <= n; i++) { var x = Math.round(x1 + (x2 - x1) * i / n), y = Math.round(y1 + (y2 - y1) * i / n); set(g, x, y, 'm'); set(g, x + 1, y, '0'); } }
    [[7, 8, 22, 6], [7, 8, 15, 16], [22, 6, 15, 16], [15, 16, 6, 25], [15, 16, 24, 23], [22, 6, 24, 23]].forEach(function (l) { run(l[0], l[1], l[2], l[3]); });
    [[7, 8, 'V', 'v', '5'], [22, 6, 'B', 'b', '2'], [6, 25, 'B', 'b', '2'], [24, 23, 'V', 'v', '5']].forEach(function (d) { over(g, d[0] - 2, d[1] - 2, ['.XXY.', 'XXYYY', 'XYYYZ', 'YYYZZ', '.YZZ.'], { X: d[2], Y: d[3], Z: d[4] }); });
    over(g, 12, 13, ['..GGG..', '.GGGgg.', 'GGGgggg', 'GGgggg1', 'Gggggg1', '.gggg1.', '..g11..']);
  });

  still('lens', function (g) {
    put(g, 4, 3, [
      '.....ggggggg.........',
      '...ggGGGGGgggg.......',
      '..gGGBBBBBBbggg......',
      '.gGBBWWBBBBBBbg1.....',
      '.gGBWWBBBBBBBbg1.....',
      'gGBWWBBBBBBBBBbg1....',
      'gGBWBBBBBBBBBBbg1....',
      'gGBBBBBBBBBBBBbg1....',
      'gGBBBBBBBBBBBWbg1....',
      'ggBBBBBBBBBBWWbg1....',
      '.gbBBBBBBBBWWbg1.....',
      '.ggbBBBBBBBBbbg1.....',
      '..ggbbBBBBbbgg1......',
      '...1gggggggg11cc.....',
      '.....1111111.CCcc....',
      '..............CCcc...',
      '...............CCcc..',
      '................CCcc.',
      '.................CCc8',
      '..................c88'
    ]);
  });

  still('weapon-browser', function (g) {
    handle(g, 16);
    // Browser window with a pointer.
    over(g, 5, 3, [
      '.BBBBBBBBBBbbbbbbbbb..',
      'BBWBWBWBbbbbbbbbbbbb2.',
      'BBBBBBBbbbbbbbbbbbbb2.',
      'BWWWWWWWWWWWWWWWWWbb2.',
      'BWmmmmmmmmmmmmmmmWbb2.',
      'BWWWWWWWWWWWWWWWWWWb2.',
      'BWBBBBBBWWNNNNNNNWwb2.',
      'BWBBBvBBWWWWWWWWWWwb2.',
      'BWBBvvvBWWNNNNNWWWwb2.',
      'BWBvvvvvWWWWWWWWWWwb2.',
      'BWvvvvvvWWNNNNNNWWwb2.',
      'BWWWWWWWWWWWWWWWWWwb2.',
      'bwwwwwwwwwwwwwwwwwwb2.',
      '.2222222222222222222..'
    ]);
    over(g, 19, 11, ['W......', 'WW.....', 'WWW....', 'WWWW...', 'WWWWW..', 'WWWWWW.', 'WWWWWWW', 'WWWWww.', 'W.WWw..', '...Ww..', '...ww..']);
  });

  // 직업 옷: a field coat on a hanger.
  still('outfit', function (g) {
    put(g, 13, 3, ['.MMm..', '.M.m0.', '...m0.', '..m0..', '..M0..']);
    put(g, 4, 8, [
      '.........CCcccc.........',
      '......CCBB....bb88......',
      '....BBBBBBWWwwbbbb22....',
      '...BBBBBBbbWwbbbbbb22...',
      '..BBBBBBbbbNnbbbbbbb22..',
      '.BBBBb2Bbbb3nbbbb2bbb22.',
      '.BBBb2.Bbbb3Mbbbb2.bbb2.',
      'BBBb2..Bbbb3nbbbb2..bbb2',
      'MMm02..Bbbb3nbbbb2..MMm0',
      '.......CCcccMM0c88......'.slice(0, 18) + '......',
      '.......Bbbbb3Mbbb2......',
      '.......BVVVv3nbbb2......',
      '......BBVvv53nbbb22.....',
      '......BBbbbb3nbbbb2.....',
      '......BBbbbb3nbbbb2.....',
      '......BMMMMm3mmmm02.....',
      '......22222233222222....'.slice(0, 19) + '.....'
    ]);
  });

  // 발자국: a left and a right footprint, one step apart.
  still('footprint', function (g) {
    var right = [
      '.BB.......',
      'BBbb.Bb...',
      'BBbb.bb.Bb',
      '.bb.....b2',
      '..BBBBbb..',
      '.BBBbbbbb2',
      '.BBbbbbbb2',
      '.BBbbbbb2.',
      '..Bbbbb2..',
      '..Bbbb2...',
      '..Bbbb2...',
      '.BBbbbb2..',
      '.Bbbbbb2..',
      '..bbb22...'
    ];
    put(g, 17, 4, right);
    put(g, 5, 14, right.map(function (r) { return r.split('').reverse().join(''); }));
  });

  // 목표 깃발: the cloth is a sine wave, so frame 2 is the same flag half a gust later.
  idle('flag', function (g, b) {
    rect(g, 7, 5, 1, 20, 'C'); rect(g, 8, 5, 1, 20, '8');
    put(g, 6, 3, ['.MM.', 'MMm0']);
    put(g, 5, 24, ['.0mm0.', '0mmmm0']);
    for (var x = 0; x < 16; x++) {
      var a = x / 15 * Math.PI * 2 + (b ? Math.PI * 0.8 : 0);
      var lift = Math.min(1, x / 4);
      var dy = Math.round(-Math.sin(a) * 1.4 * lift), slope = -Math.cos(a) * lift;
      for (var y = 0; y < 11; y++) {
        if (x > 12 && Math.abs(y - 5) < x - 12) continue;
        var ch = slope > 0.55 ? (y > 8 ? '5' : 'v') : slope < -0.55 && y < 8 ? 'V' : 'v';
        if (y === 0) ch = 'V';
        if (y === 10) ch = '5';
        set(g, 9 + x, 7 + y + dy, ch);
      }
    }
    put(g, 13, b ? 11 : 9, ['..W..', '..W..', 'WWWWW', '.WWW.', '.W.W.']);
  });

  still('guild-hall', function (g) {
    // Timber hall: walls, roof, door, windows, banner.
    rect(g, 4, 15, 24, 11, 'w'); rect(g, 4, 15, 9, 11, 'W'); rect(g, 26, 15, 2, 11, 'q'); rect(g, 4, 15, 24, 1, 'q');
    [4, 10, 20, 26].forEach(function (x) { rect(g, x, 15, 1, 11, 'C'); rect(g, x + 1, 15, 1, 11, 'c'); });
    rect(g, 3, 25, 26, 1, '0');
    put(g, 12, 16, ['..8888..', '.8CCcc8.', '8CC8cc88', '8CC8cc88', '8CC8cM88', '8CC8cc88', '8CC8cc88', '8CC8cc88', '8CC8cc88']);
    put(g, 6, 18, ['8888', '8BB8', '8Bb8', '8888']);
    put(g, 22, 18, ['8888', '8BB8', '8Bb8', '8888']);
    put(g, 21, 3, ['MMm', 'M00', 'Mm0', 'Mm0', 'Mm0', 'Mm0']);
    put(g, 2, 4, [
      '............BBbb............',
      '..........BBBBbbbb..........',
      '.........BBBBBbbbbb.........',
      '........B2BBB2bbb2b2........',
      '.......BBBBBBbbbbbbb2.......',
      '......BB2BBBB2bbb2bbb2......',
      '.....BBBBBBBbbbbbbbbbb2.....',
      '....BBB2BBBB2bbbb2bbbb22....',
      '...BBBBBBBBbbbbbbbbbbbbb2...',
      '..BBB2BBBBB2bbbb2bbbb2bb22..',
      '.BBBBBBBBBbbbbbbbbbbbbbbb22.',
      '.2222222222222222222222222..'
    ]);
    put(g, 14, 9, ['VVvv', 'VWWv', 'VWWv', 'vv55', '.v5.']);
  });

  // Castle: two stone towers, a keep, a gate and a gold flag, because the one who gives orders is me.
  still('castle', function (g) {
    rect(g, 15, 1, 1, 6, 'c'); put(g, 16, 1, ['GGgg.', 'GGgg1', 'Ggg1.']);
    rect(g, 11, 9, 10, 9, 'm'); rect(g, 11, 9, 3, 9, 'M'); rect(g, 19, 9, 2, 9, '0');
    [11, 14, 17, 20].forEach(function (x) { rect(g, x === 20 ? 19 : x, 7, 2, 2, x < 14 ? 'M' : x > 17 ? '0' : 'm'); });
    rect(g, 9, 17, 14, 11, 'm'); rect(g, 9, 17, 14, 1, 'M');
    [3, 22].forEach(function (x) {
      rect(g, x, 13, 7, 15, 'm'); rect(g, x, 13, 2, 15, 'M'); rect(g, x + 5, 13, 2, 15, '0');
      rect(g, x - 1, 11, 9, 2, 'm'); rect(g, x - 1, 11, 3, 2, 'M'); rect(g, x + 6, 11, 2, 2, '0');
      [x - 1, x + 2, x + 5].forEach(function (c, i) { rect(g, c, 9, 2 + (i === 2 ? 1 : 0), 2, ['M', 'm', '0'][i]); });
      put(g, x + 3, 16, ['G', 'g', 'g']);
    });
    put(g, 15, 11, ['GG', 'gg', 'gg']);
    put(g, 13, 20, ['..88..', '.8Cc8.', '8CCcc8', '8CCcc8', '8CCcM8', '8CCcc8', '8CCcc8', '8CCcc8']);
    [[11, 19], [21, 21], [10, 24], [21, 25], [12, 13], [17, 15]].forEach(function (p) { rect(g, p[0], p[1], 2, 1, '0'); });
    rect(g, 2, 28, 28, 1, '0');
  });

  // 공동 창고 상자: an open-ready chest.
  still('crate', function (g) {
    put(g, 3, 6, [
      '..BBBBBBBBBBbbbbbbbbbbb2..',
      '.BCCCBCCCCCCCCcccccc2cc82.',
      'BCCCCBCCCCCCCCcccccc2ccc82',
      'BCCCCBCCCCcccccccccc2ccc82',
      'BCcccBcccccccccccccc2cc882',
      'B8888B88888888888888288882',
      'BBBBBBBBBBMMMMmmbbbbbbbb22',
      '2222222222MVvvm02222222222'.slice(0, 26),
      'BCCCCBCCCCMv55m0cccc2ccc82',
      'BCCCCBCCCCMMmm00cccc2ccc82',
      'BCcccBccccc00ccccccc2ccc82',
      'B8888B88888888888888288882',
      'BCCCCBCCCCCCCccccccc2ccc82',
      'BCcccBcccccccccccccc2ccc82',
      'B8888B88888888888888288882',
      'BCCCCBCCCCCCCccccccc2ccc82',
      'BCcccBcccccccccccccc2cc882',
      'BBBBBBBBBBBbbbbbbbbbbbbb22',
      '22222222222222222222222222'
    ]);
  });

  still('clock', function (g) {
    // Alarm clock at eight.
    put(g, 5, 2, ['.BBBb.', 'BBBbb2', 'BBbb2.', 'Bb2...']);
    put(g, 21, 2, ['.bbb2.', 'Bbbb22', '.bbb22', '...b22']);
    put(g, 14, 2, ['.MM0', 'MMm0', '.M0.']);
    put(g, 6, 26, ['BB2...', 'B2....']); put(g, 22, 26, ['...bb2', '....b2'].map(function (r) { return r.slice(2); }));
    var x, y, d;
    for (y = 0; y < SIZE; y++) for (x = 0; x < SIZE; x++) {
      d = Math.sqrt(Math.pow(x - 15.5, 2) + Math.pow(y - 16.5, 2));
      if (d <= 11.6) g[y][x] = x + y < 27 ? 'B' : x + y < 37 ? 'b' : '2';
      if (d <= 8.9) g[y][x] = 'o';
      if (d <= 8.1) g[y][x] = d > 6.9 && x + y < 30 ? 'q' : 'W';
    }
    [[15, 9], [22, 16], [15, 23], [8, 16]].forEach(function (p) { rect(g, p[0], p[1], p[0] === 15 ? 2 : 1, p[0] === 15 ? 1 : 2, '0'); });
    rect(g, 15, 10, 2, 8, 'o');
    put(g, 10, 16, ['.....oo', '...oooo', '.ooo...', 'oo.....']);
    rect(g, 15, 16, 2, 2, 'v');
  });

  idle('coin', function (g, b) {
    put(g, 5, 5, [
      '.......GGGGGGgg.......',
      '.....GGGGGGGGgggg.....',
      '...GGGGgggggggggg11...',
      '..GGGgg111111111gg11..',
      '..GGg11gggggggggGgg1..',
      '.GGg1ggggggggggggGg11.',
      '.GGg1gggggggggggggG11.',
      'GGg1ggggggggggggggGg11',
      'GGg1ggggggggggggggGg11',
      'GGg1ggggggggggggggGg11',
      'GGg1ggggggggggggggGg11',
      'GGg1ggggggggggggggGg11',
      'Ggg1ggggggggggggggGg11',
      'Ggg1ggggggggggggggGg11',
      'Ggg1ggggggggggggggGg11',
      '.gg11gggggggggggggG11.',
      '.ggg1ggggggggggggGg11.',
      '..ggg1ggggggggggGgg1..',
      '..1gggGGGGGGGGGGgg11..',
      '...11gggggggggggg11...',
      '.....111ggggg1111.....',
      '.......11111111.......'
    ]);
    // Raised star: shadow first, one pixel down and right.
    var star = ['....11....', '....11....', '...1111...', '1111111111', '.11111111.', '..111111..', '..111111..', '.111..111.', '.11....11.'];
    put(g, 12, 12, star);
    put(g, 11, 11, star, { '1': 'G' });
    if (b) { // a glint on the rim
      put(g, 7, 7, ['...WW', '..WW.', '.WW..', 'WW...', 'W....']);
      put(g, 23, 3, ['..W..', '..W..', 'WWWWW', '..W..', '..W..']);
    }
  });

  still('throne', function (g) {
    // Tall gold back with a jewel, blue cushions, clawed feet.
    put(g, 6, 2, [
      '.........GG.........',
      '..GG....GGgg....g1..',
      '..GGG..GGBbgg..gg1..',
      '..GGGGGGGb2gggggg1..',
      '..GGggggGgggggggg1..',
      '..Gg222222222222g1..',
      '..Gg2BBBBBBbbbbbg1..',
      '..Gg2BBBBBbbbbbbg1..',
      '..Gg2BBBBGGbbbbbg1..',
      '..Gg2BBGGGGGGbbbg1..',
      '..Gg2BBBGGGGbbbbg1..',
      '..Gg2BBBGbbGbbbbg1..',
      '..Gg2BBBBbbbbbbbg1..',
      '..Gg2BBBbbbbbbbbg1..',
      'GGGg222222222222ggg1',
      'GggGBBBBBBbbbbbbGgg1',
      'Ggg1BBBBBbbbbbbb1gg1',
      '.G11bbbbbbbbbb221g1.',
      '.G11222222222222111.',
      '.GGGGGGGGgggggggg11.',
      '.Ggg1gggg11gggg1g11.',
      '.Gg1111111111111g11.',
      '.GG1............gg1.',
      'GGg1............Ggg1',
      'Ggg1............gg11'
    ]);
  });

  function tall(rows) { // repeat three body rows
    return rows.slice(0, 9).concat(rows[8], rows.slice(9, 12), [rows[11]], rows.slice(12, 16), [rows[15]], rows.slice(16));
  }

  idle('flame', function (g, b) {
    put(g, 6, 6, tall(b ? [
      '........RR..........',
      '.......RRr.....R....',
      '.......RRrr...Rr....',
      '......RRRrr...rr....',
      '...R..RRrrrr.Rrr....',
      '..RR.RRRrrrrrRrr4...',
      '..Rr.RRrggrrrrrr4...',
      '..RrrRRrgggrrrrrr...',
      '.RRrrRrggggrrrrrr4..',
      '.RRrrrrgGggggrrrr4..',
      'RRRrrrggGGgggrrrr4..',
      'RRrrrggGGGgggggrrr4.',
      'RRrrgggGGGGggggrrr4.',
      'RRrrggGGWWGGgggrrr4.',
      'RrrrggGWWWWGgggrrr4.',
      'RrrrggGWWWWGGggrrr4.',
      '.rrrggGWWWWWGggrr4..',
      '.rrrrgGGWWWGGgrrr4..',
      '..rrrrgGGWGGgrrr4...',
      '...4rrrgggggrrr4....',
      '.....444rrr444......'
    ] : [
      '.........R..........',
      '........RR..........',
      '.......RRrr.........',
      '......RRRrr....R....',
      '.....RRRrrrr...Rr...',
      '.R...RRrrrrrr.Rrr...',
      '.RR.RRRrggrrr.Rrr4..',
      '.RrRRRrrgggrrrRrr4..',
      '.RrrRRrggggrrrrrr4..',
      'RRrrRrrgGgggrrrrrr..',
      'RRrrrrggGGggggrrrr4.',
      'RRrrrggGGGGgggrrrr4.',
      'RRrrgggGGGGGgggrrr4.',
      'RRrrggGGWWGGgggrrr4.',
      'RrrrggGWWWWGgggrrr4.',
      'RrrrggGWWWWGGggrrr4.',
      '.rrrggGWWWWWGggrr4..',
      '.rrrrgGGWWWGGgrrr4..',
      '..rrrrgGGWGGgrrr4...',
      '...4rrrgggggrrr4....',
      '.....444rrr444......'
    ]));
  });

  // 메모리 일기장: soft cover, strap and pen, clearly not a skill book.
  still('diary', function (g) {
    rect(g, 26, 7, 2, 15, 'C'); rect(g, 27, 7, 1, 15, '8'); put(g, 26, 5, ['Mm', 'Mm']); put(g, 26, 22, ['mm', '0.']);
    book(g, 5, 5, 19, 19, 'W', 'w', 'q');
    rect(g, 5, 5, 3, 20, 'b'); rect(g, 5, 5, 1, 20, 'B'); rect(g, 8, 5, 1, 19, '2');
    rect(g, 11, 8, 9, 1, 'N'); rect(g, 11, 10, 6, 1, 'N');
    // A pressed leaf on the cover.
    put(g, 11, 13, ['.....VVV.', '...VVvvv.', '..VVv5vv.', '..Vv5vv5.', '..v5vv5..', '..5555...', '.5.......']);
    rect(g, 21, 5, 2, 19, 'C'); rect(g, 22, 5, 1, 19, '8');
    put(g, 20, 13, ['MMm0', 'M00m', 'Mmm0']);
  });

  still('phone', function (g) {
    rect(g, 7, 3, 18, 25, 'k'); rect(g, 7, 3, 1, 25, 'K'); rect(g, 7, 3, 18, 1, 'K'); rect(g, 24, 4, 1, 24, '9'); rect(g, 7, 27, 18, 1, '9');
    [[7, 3], [24, 3], [7, 27], [24, 27]].forEach(function (p) { set(g, p[0], p[1], '.'); });
    rect(g, 9, 5, 14, 20, 'W'); rect(g, 9, 5, 14, 3, 'b'); rect(g, 10, 6, 5, 1, 'W'); rect(g, 21, 6, 1, 1, 'W');
    put(g, 10, 9, ['BBBBBBBB.', 'B222222B.', 'BBBBBBBB.', 'B2222BBB.', 'BBBBBBBB.', 'B........']);
    put(g, 14, 15, ['GGGGGGGG', 'G111111G', 'GGGGGGGG', '.......G']);
    put(g, 10, 20, ['mmmmmmmmmm0.', 'mWWWWWWWWm0b', 'mmmmmmmmmm0.'].map(function (r) { return r.slice(0, 12); }));
    rect(g, 20, 20, 2, 3, 'b');
    rect(g, 14, 26, 4, 1, 'm');
  });

  still('sheet', function (g) {
    put(g, 6, 4, [
      'WWWWWWWWWWWWWWw.....',
      'WWWWWWWWWWWWWWwq....',
      'WWWWWWWWWWWWWWwwq...',
      'WWnnnnnnnWWWWWwWwq..',
      'WWnnnnnnnWWWWWwWWwq.',
      'WWWWWWWWWWWWWWwwwwwq',
      'WWWWWWWWWWWWWWWqqqqq',
      'WWmmmmmmmmmmmmmmWWwq',
      'WWWWWWWWWWWWWWWWWWwq',
      'WWmmmmmmmmmmmmWWWWwq',
      'WWWWWWWWWWWWWWWWWWwq',
      'WWmmmmmmmmmmmmmmWWwq',
      'WWWWWWWWWWWWWWWWWWwq',
      'WWmmmmmmmmmWWWWWWWwq',
      'WWWWWWWWWWWWWWWWWWwq',
      'WWmmmmmmmmmmmmmWWWwq',
      'WWWWWWWWWWWWWWWWWWwq',
      'WWmmmmmmmWWWWWWWWWwq',
      'WWWWWWWWWWWWWWWWWWwq',
      'wwwwwwwwwwwwwwwwwwwq',
      'qqqqqqqqqqqqqqqqqqqq'
    ]);
  });

  still('folder', function (g) {
    put(g, 4, 6, [
      '.VVVVVVVVv..............',
      'VVVVVVVVVvv.............',
      'VVvvvvvvvvvvvvvvvvvvvv..',
      'Vv5WWWWWWWWWWWWWWWWw55..',
      'Vv5WmmmmmmWWWWWWWWWw55..',
      'Vv5WWWWWWWWWWWWWWWWw55..',
      'VVVVVVVVVVVVVVVVVVVVVVv5',
      'VVVVVVvvvvvvvvvvvvvvvvv5',
      'VVvvvvvvvvvvvvvvvvvvvv55',
      'VVvvvvvvvvvvvvvvvvvvvv55',
      'VVvvvvvvvvvvvvvvvvvvvv5.',
      'Vvvvvvvvvvvvvvvvvvvvv55.',
      'VvvWWWWWWWwvvvvvvvvvv55.',
      'VvvWWWWWWWwvvvvvvvvvv55.',
      'Vvvvvvvvvvvvvvvvvvvvv55.',
      'Vvvvvvvvvvvvvvvvvvvvv5..',
      'vvvvvvvvvvvvvvvvvvvv55..',
      '.5555555555555555555....'
    ]);
  });

  still('lock', function (g) {
    put(g, 10, 5, [
      '...MMMMmm...',
      '..MMMMmmm0..',
      '.MMm0..mm00.',
      '.MM0....m00.',
      '.MM0....m00.',
      '.Mm0....m00.',
      '.Mm0....m00.'
    ]);
    put(g, 7, 12, [
      '.RRRRRRRRRRRRrrrr.',
      'RRRRRRRRRRrrrrrrr4',
      'RRrrrrrrrrrrrrrrr4',
      'RRrrrrroooorrrrrr4',
      'RRrrrroooooorrrrr4',
      'Rrrrrroooooorrrr44',
      'Rrrrrrroooorrrrr44',
      'Rrrrrrrroorrrrrr44',
      'Rrrrrrrroorrrrrr44',
      'Rrrrrrrroorrrrr444',
      'rrrrrrrrrrrrrrr444',
      'rrrrrrrrrrrrr44444',
      '.4444444444444444.'
    ]);
  });

  // ---------- rendering ----------

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;')
      .replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // One path per colour; equal runs on consecutive rows merge into one box.
  function paths(rows, palette) {
    var d = {}, open = {};
    function close(k) { var r = open[k]; d[r.ch] = (d[r.ch] || '') + 'M' + r.x + ' ' + r.y + 'h' + r.w + 'v' + r.h + 'h-' + r.w + 'z'; delete open[k]; }
    rows.forEach(function (row, y) {
      var seen = {}, x = 0;
      while (x < row.length) {
        var ch = row[x], end = x + 1;
        while (end < row.length && row[end] === ch) end++;
        if (ch !== '.') {
          var k = ch + x + '_' + (end - x);
          seen[k] = true;
          if (open[k]) open[k].h++;
          else open[k] = { ch: ch, x: x, y: y, w: end - x, h: 1 };
        }
        x = end;
      }
      Object.keys(open).forEach(function (k) { if (!seen[k]) close(k); });
    });
    Object.keys(open).forEach(close);
    return Object.keys(d).map(function (ch) {
      return '<path fill="var(--spr-' + palette[ch][0] + ',' + palette[ch][1] + ')" d="' + d[ch] + '"/>';
    }).join('');
  }

  function spriteSvg(name, opts) {
    var sp = SPRITES[name];
    if (!sp) throw new Error('unknown sprite: ' + name);
    opts = opts || {};
    var scale = opts.scale === undefined ? 8 : opts.scale;
    var label = opts.label === undefined ? name : opts.label;
    var body;
    if (sp.rows2) {
      // Each group is a whole frame: browsers may rasterise an animated group on its own
      // layer, and pixels split across layers show hairline seams at fractional scales.
      body = '<g class="spr-f1">' + paths(sp.rows, sp.palette) + '</g>' +
        '<g class="spr-f2" opacity="0">' + paths(sp.rows2, sp.palette) + '</g>';
    } else body = paths(sp.rows, sp.palette);
    return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(label) +
      '" class="spr spr-' + name + '" width="' + UNITS * scale + '" height="' + UNITS * scale +
      '" viewBox="0 ' + SHIFT + ' ' + sp.w + ' ' + sp.h + '" shape-rendering="crispEdges">' + body + '</svg>';
  }

  var api = { SPRITES: SPRITES, spriteSvg: spriteSvg };

  root.QuestSprites = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
