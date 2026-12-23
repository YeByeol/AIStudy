/* Small pixel pictures for the tool windows, 12 x 12, drawn by hand for this deck.
   One picture, one meaning: what the tool deals with, never a company logo.
   w = light part, a = accent (field colour), d = dark part, . = empty. */
(function (root) {
  'use strict';
  var G = {
    slides: '............/dddddddddddd/wwwwwwwwwwww/wwwwwwwwaaww/wwaawwwwaaww/wwaawaawaaww/wwaawaawaaww/wwwwwwwwwwww/dddddddddddd/.....dd...../....d..d..../...d....d...',
    doc: '..wwwwww..../..wwwwwwdw../..wwwwwwdww./..wwwwwwddd./..waaaawwww./..wwwwwwwww./..waaaaaaww./..wwwwwwwww./..waaaaaaww./..wwwwwwwww./..waaaawwww./..wwwwwwwww.',
    table: '............/wwwwwwwwwwww/waaaaaaaaaaw/waaaaaaaaaaw/wwwdwwwdwwww/dddddddddddd/wwwdwwwdwwww/dddddddddddd/wwwdwaadwwww/dddddddddddd/wwwdwwwdwwww/............',
    pen: '.........ww./........waaw/.......waaaw/......waaaw./.....waaaw../....waaaw.../...waaaw..../..wdaaw...../..wddw....../.wwww......./.w........../ddddddddddd.',
    globe: '....wwww..../..wwawwaww../.wwawwwwaww./.wwawwwwaww./waaaaaaaaaaw/wwawwwwwwaww/wwawwwwwwaww/waaaaaaaaaaw/.wwawwwwaww./.wwawwwwaww./..wwawwaww../....wwww....',
    horn: '............/.........ww./.......wwww./.....wwwwww./aawwwwwwwww./aawwwwwwwwwa/aawwwwwwwwwa/aawwwwwwwww./..dwwwwwwww./..dd...wwww./..dd.....ww./............',
    brush: '..........aa/.........aaa/........aaa./.......aaa../......aaa.../.....ddd..../....ddd...../..wwwd....../.wwwww....../.wwwww....../wwwww......./www.........',
    layout: 'wwwwwwwwwwww/wawawwwwwwww/dddddddddddd/wwwwwwwwwwww/waaaawwwwwww/waaaawdddddw/waaaawwwwwww/waaaawdddddw/wwwwwwwwwwww/wdddwdddwddw/wwwwwwwwwwww/............',
    motion: '............/.....wwwwwww/aaa..wwwwwww/.....wwwwwww/..aa.wwwwwww/.....wwwwwww/aaaa.wwwwwww/.....wwwwwww/..aa.wwwwwww/.....wwwwwww/aaa..wwwwwww/............',
    check: '..........aa/.........aaa/wwwwwwwwaaa./wwwwwwwaaa../waawwwaaaw../waaawaaaww../wwaaaaawww../wwwaaawwww../wwwwawwwww../wwwwwwwwww../wwwwwwwwww../............',
    palette: '....wwwwww../..wwwwwwwww./.wwaawwddwww/.wwaawwddwww/wwwwwwwwwwww/waawwwwwwwww/waawwwwwwww./wwwwwww...../wwddwww...../.wddwwwww.../..wwwwwww.../....wwww....',
    badge: '....aaaa..../..aaaaaaaa../.aaaawwaaaa./.aaaawwaaaa./aawwwwwwwwaa/aaawwwwwwaaa/aaaawwwwaaaa/aaawwwwwwaaa/.aawwaawwaa./.aaaaaaaaaa./..aaaaaaaa../....aaaa....',
    film: 'dwdwdwdwdwdw/wwwwwwwwwwww/waaaaaaaaaaw/waaawaaaaaaw/waaawwaaaaaw/waaawwwaaaaw/waaawwwaaaaw/waaawwaaaaaw/waaawaaaaaaw/waaaaaaaaaaw/wwwwwwwwwwww/dwdwdwdwdwdw',
    sound: '............/.....w....../....ww...a../...www.a..a./wwwwww..a.a./wwwwww..a.a./wwwwww..a.a./wwwwww..a.a./...www.a..a./....ww...a../.....w....../............',
    cube: '.....ww...../...wwwwww.../.wwwwwwwwww./aawwwwwwwwdd/aaaawwwwdddd/aaaaaadddddd/aaaaaadddddd/aaaaaadddddd/aaaaaadddddd/.aaaaaddddd./...aaaddd.../.....ad.....',
    image: 'wwwwwwwwwwww/wddddddddddw/wdddddddaadw/wdddddddaadw/wddddddddddw/wdddwwdddddw/wddwwwwddwdw/wdwwwwwwwwww/wwwwwwwwwwww/wwwwwwwwwwww/wwwwwwwwwwww/............',
    hammer: '............/..aaaaaa..../.aaaaaaaa.../.aaaaaaaaa../..aaaaaa..../....ww....../....ww....../....ww....../....ww....../....ww....../....ww....../....ww......',
    shield: 'wwwwwwwwwwww/waaaaawwwwww/waaaaawwwwww/waaaaawwwwww/waaaaawwwwww/wwwwwwaaaaaw/wwwwwwaaaaaw/.wwwwwaaaaw./.wwwwwaaaaw./..wwwwaaaw../...wwwaaw.../.....ww.....',
    book: '............/wwwww.wwwww./wwwwwdwwwwww/waaawdwaaaww/wwwwwdwwwwww/waaawdwaaaww/wwwwwdwwwwww/waaawdwaaaww/wwwwwdwwwwww/wwwwwdwwwwww/aaaaadaaaaaa/............',
    bookpen: '..........aa/wwwww.wwwaaa/wwwwwdwwaaaw/wdddwdwaaaww/wwwwwdaaawww/wdddwdaawwww/wwwwwdwwwwww/wdddwdwdddww/wwwwwdwwwwww/wwwwwdwwwwww/aaaaadaaaaaa/............',
    boxes: '....aaaa..../....awwa..../....aaaa..../....aaaa..../............/aaaaa..wwwww/awwaa..waaww/aaaaa..wwwww/aaaaa..wwwww/aaaaa..wwwww/aaaaa..wwwww/............',
    folder: '............/aaaaa......./aaaaaa....../aaaaaaaaaaaa/wwwwwwwwwwww/wwwwwwwwwwww/wwwwwwwwwwww/wwwwwwwwwwww/wwwwwwwwwwww/wwwwwwwwwwww/wwwwwwwwwwww/............',
    mail: '............/............/wwwwwwwwwwww/waawwwwwwaaw/wwaawwwwaaww/wwwaawwaawww/wwwwaaaawwww/wwwwwaawwwww/wwwwwwwwwwww/wwwwwwwwwwww/wwwwwwwwwwww/............',
    note: '.d.d.d.d.d../wwwwwwwwwwww/wdwdwdwdwdww/wwwwwwwwwwww/waaaaaaaawww/wwwwwwwwwwww/waaaaaawwwww/wwwwwwwwwwww/waaaaaaaawww/wwwwwwwwwwww/wwwwwwwwwwww/............',
    chat: '............/wwwwwwwwww../wwwwwwwwww../waawaawaaw../wwwwwwwwww../wwwwwwwwaaaa/..ww.aaaaaaa/..w..awawawa/.....aaaaaaa/.....aaaaaaa/.........aa./.........a..',
    plug: '...w....w.../...w....w.../...w....w.../.aaaaaaaaaa./.aaaaaaaaaa./.aaaaaaaaaa./..aaaaaaaa../...aaaaaa.../.....dd...../.....dd...../.....dd...../.....ww.....',
    pin: '....aaaa..../..aaaaaaaa../..aaawwaaa../..aawwwwaa../..aawwwwaa../..aaawwaaa../...aaaaaa.../....aaaa..../.....aa...../wwww.aa.wwww/wwwwwwwwwwww/wwwwwwwwwwww',
    db: '..wwwwwwww../.wwwwwwwwww./.wwwwwwwwww./.aawwwwwwaa./.aaaaaaaaaa./.wwaaaaaaww./.aawwwwwwaa./.aaaaaaaaaa./.wwaaaaaaww./.aawwwwwwaa./.aaaaaaaaaa./..aaaaaaaa..',
    rocket: '.....ww...../....wwww..../....wwww..../...wwddww.../...wwddww.../...wwwwww.../...wwwwww.../..awwwwwwa../.aawwwwwwaa./.aa.wwww.aa./.a..aaaa..a./.....aa.....',
    chart: '............/w........aa./w........aa./w.....ww.aa./w.....ww.aa./w..aa.ww.aa./w..aa.ww.aa./w..aa.ww.aa./w..aa.ww.aa./w..aa.ww.aa./wwwwwwwwwwww/............',
    pay: '............/............/wwwwwwwwwwww/wwwwwwwwwwww/dddddddddddd/dddddddddddd/wwwwwwwwwwww/waaawwwwwwww/waaawwwdddww/wwwwwwwwwwww/............/............',
    browser: 'wwwwwwwwwwww/wawawwddddww/dddddddddddd/waaaaaaaaaaw/waaaaaaaaaaw/waaaaawaaaaw/waaaaawwaaaw/waaaaawwwaaw/waaaaawwwwaw/waaaaawwaaaw/waaaaawawaaw/wwwwwwwwwwww',
    screen: 'wwwwwwwwwwww/waaaaaaaaaaw/waawaaaaaaaw/waawwaaaaaaw/waawwwaaaaaw/waawwwwaaaaw/waawwaaaaaaw/waawawaaaaaw/wwwwwwwwwwww/....dddd..../..wwwwwwww../............',
    feather: '........www./......wwwwww/.....wwwwwaw/....wwwwwaww/...wwwwwawww/...wwwwawww./..wwwwawww../..wwwawww.../..wwaww...../..waw......./.a........../a...........',
    squeeze: '.....aa...../.....aa...../...aaaaaa.../....aaaa..../.....aa...../wwwwwwwwwwww/wwwwwwwwwwww/.....aa...../....aaaa..../...aaaaaa.../.....aa...../.....aa.....',
    diary: '.wwwwwwwwww./.aawwwwwwww./.aawwwwwwww./.aawddddwww./.aawwwwwwww./.aawddddddw./.aawwwwwwww./.aawwwwwwaa./.aawwwwwwaa./.aawwwwwwaa./.aaaaaaaaaa./..........a.',
    nodes: '..aa......../.aaaa....ww./.aaaaddddwww/..aa....wwww/...d.....ww./...d....d.../....d..d..../....wwww..../...wwwwww.aa/...wwwwwdaaa/....wwww.aaa/..........a.',
    tree: '....wwww..../....wwww..../.....dd...../..dddddddd../..d..dd..d../.aa..aa..aa./.aa..aa..aa./..d......d../..d......d../.www....www./.www....www./............',
    clock: '....wwww..../..wwwwwwww../.wwwwaawwww./.wwwwaawwww./wwwwwaawwwww/wwwwwaawwwww/wwwwwaaaaaww/wwwwwaaaaaww/.wwwwwwwwww./.wwwwwwwwww./..wwwwwwww../....wwww....',
    bell: '.....aa...../....aaaa..../...aaaaaa.../..aaawwaaa../..aawaaaaa../..aawaaaaa../..aaaaaaaa../.aaaaaaaaaa./aaaaaaaaaaaa/............/.....ww...../.....ww.....',
    phone: '..wwwwwwww../..waaaaaaw../..waaaaaaw../..waaaaaaw../..waawwaaw../..waawwaaw../..waaaaaaw../..waaaaaaw../..waaaaaaw../..wwwwwwww../..wwwddwww../..wwwwwwww..',
    gear: '.....ww...../.ww.wwww.ww./.wwwwwwwwww./..wwwwwwww../.wwwaaaawww./wwwaaaaaawww/wwwaaaaaawww/.wwwaaaawww./..wwwwwwww../.wwwwwwwwww./.ww.wwww.ww./.....ww.....',
    puzzle: '....ww....../....ww....../wwwwwwaaaaaa/wwwwwwaaaaaa/wwwwwwwwaaaa/wwwwwwwwaaaa/wwwwwwaaaaaa/aaaaaawwwwww/aaaaaawwwwww/aaaawwwwwwww/aaaawwwwwwww/aaaaaawwwwww',
    terminal: 'wwwwwwwwwwww/wwwwwwwwwwww/wddddddddddw/wdaadddddddw/wddaaddddddw/wdddaadddddw/wddaaddddddw/wdaaddaaaadw/wddddddddddw/wddddddddddw/wwwwwwwwwwww/............',
    team: '............/..ww....ww../..ww.aa.ww../.wwwaaaawww./.wwwaaaawww./wwwwwaawwwww/wwwwaaaawwww/wwwaaaaaawww/wwwaaaaaawww/wwwaaaaaawww/...aaaaaa.../............',
    bot: '.....aa...../.....ww...../..wwwwwwww../.wwwwwwwwww./.wwaawwaaww./awwaawwaawwa/awwwwwwwwwwa/.wwwddddwww./.wwwwwwwwww./..wwwwwwww../...ww..ww.../...ww..ww...',
    castle: 'ww..wwww..ww/ww..wwww..ww/wwwwwwwwwwww/wwwwwwwwwwww/wwddwwwwddww/wwddwwwwddww/wwwwwwwwwwww/wwwwwaawwwww/wwwwaaaawwww/wwwwaaaawwww/wwwwaaaawwww/wwwwaaaawwww',
    meter: '............/....wwww..../..wwwwwwww../.wwwwwwwaww./.wwwwwwaaww./wwwwwwaawwww/wwwwwaawwwww/wwwwddddwwww/wwwwddddwwww/wwwwwwwwwwww/............/............',
    calendar: '..d......d../wwwwwwwwwwww/aaaaaaaaaaaa/aaaaaaaaaaaa/wwwwwwwwwwww/wdwdwdwdwdww/wwwwwwwwwwww/wdwdwaawdwww/wwwwwaawwwww/wdwdwdwdwdww/wwwwwwwwwwww/............',
    pad: '............/............/..wwwwwwww../.wwwwwwwwww./wwdwwwwwwaww/wdddwwwwawaw/wwdwwwwwwaww/wwwwwwwwwwww/wwww....wwww/www......www/............/............',
    hand: '....www...../....wdw...../....wdw...../....wdwww.../....wdwdwww./.www.dwdwdww/.wddwddddddw/.wwddddddddw/..wwdddddddw/...wwdddddw./....wdddddw./....wwwwwww.'
  };
  var TONE = { w: '#F4EBD6', d: '#1A1410' };
  var cache = {};

  // Same-colour runs in a row become one rect, so a picture stays around 30 nodes.
  function rects(name) {
    if (cache[name]) return cache[name];
    var out = '';
    G[name].split('/').forEach(function (row, y) {
      for (var x = 0; x < row.length;) {
        var c = row[x], n = 1;
        while (row[x + n] === c) n++;
        if (c !== '.') out += '<rect x="' + x + '" y="' + y + '" width="' + n + '" height="1"' + (c === 'a' ? '' : ' fill="' + TONE[c] + '"') + '/>';
        x += n;
      }
    });
    return (cache[name] = out);
  }
  // Accent parts take the fill of the svg, set with the css variable --c.
  function svg(name, px) {
    return '<svg class="glyph" viewBox="0 0 12 12" width="' + px + '" height="' + px + '" shape-rendering="crispEdges" aria-hidden="true">' + rects(name) + '</svg>';
  }

  var api = { GLYPHS: G, svg: svg };
  root.QuestGlyphs = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
