/* One place per step, painted on a 240 x 94 cell grid (one cell = 8px) and merged into flat blocks.
   The place is a memory cue, and a stage: detail sits at the edges, on the horizon and in the
   ground band, while the middle stays pale and quiet behind cards. Light comes from the top left.
   Tone lists run [light, mid, dark]. Everything is deterministic. */
(function (root) {
  'use strict';
  var W = 240, H = 94, FLOOR = 82;
  var UP = 25, DOWN = 6; // spare rows above and below, shown by the taller title slide

  /* ---------- canvas ---------- */
  var cv; // current layer
  function layer(w, h, up) { return { w: w, h: h, up: up || 0, px: new Array(w * h) }; }
  function dot(x, y, c) {
    x = Math.round(x); y = Math.round(y) + cv.up;
    if (x >= 0 && x < cv.w && y >= 0 && y < cv.h) cv.px[y * cv.w + x] = c;
  }
  function at(x, y) { return cv.px[(y + cv.up) * cv.w + x]; }
  function R(x, y, w, h, c) { for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) dot(x + i, y + j, c); }
  function noise(x, y) {
    var t = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0;
    t = Math.imul(t ^ (t >>> 13), 1274126177);
    return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
  }

  /* Colours are painted from the most to the least common, so a common colour may run underneath
     the ones that follow. That keeps the number of blocks small. */
  function paths(l) {
    var count = {}, rank = {}, seen = [], out = '', w = l.w, h = l.h, px = l.px;
    px.forEach(function (c) { if (c) count[c] = (count[c] || 0) + 1; });
    var order = Object.keys(count).sort(function (a, b) { return count[b] - count[a] || (a < b ? -1 : 1); });
    order.forEach(function (c, i) { rank[c] = i; });
    order.forEach(function (c, k) {
      var d = '', x, y, i, e, b, last, own;
      function free(q) { return px[q] && rank[px[q]] >= k; }
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        i = y * w + x;
        if (px[i] !== c || seen[i]) continue;
        for (e = x, last = x; e < w && free(y * w + e); e++) if (px[y * w + e] === c && !seen[y * w + e]) last = e;
        e = last + 1;
        for (b = y + 1, last = y; b < h; b++) {
          for (own = false, i = x; i < e && free(b * w + i); i++) if (px[b * w + i] === c && !seen[b * w + i]) own = true;
          if (i < e) break;
          if (own) last = b;
        }
        for (b = y; b <= last; b++) for (i = x; i < e; i++) if (px[b * w + i] === c) seen[b * w + i] = 1;
        d += 'M' + x + ' ' + (y - l.up) + 'h' + (e - x) + 'v' + (last - y + 1) + 'H' + x + 'z';
      }
      out += '<path fill="' + c + '" d="' + d + '"/>';
    });
    return out;
  }
  function svg(l, vh, css) {
    return '<svg viewBox="0 0 ' + l.w + ' ' + vh + '" shape-rendering="crispEdges" style="position:absolute;' + css + '">' + paths(l) + '</svg>';
  }
  /* A small separate layer that moves on its own (see backdrop.css). */
  function fx(cls, x, y, w, h, draw) {
    var keep = cv;
    cv = layer(w, h); draw();
    var s = svg(cv, h, 'left:' + x * 8 + 'px;top:' + y * 8 + 'px;width:' + w * 8 + 'px;height:' + h * 8 + 'px').replace('<svg', '<svg class="' + cls + '"');
    cv = keep;
    return s;
  }

  /* ---------- shapes ---------- */
  function disc(cx, cy, r, c, squash) {
    var q = squash || 1;
    for (var y = -Math.ceil(r); y <= r; y++) for (var x = -Math.ceil(r); x <= r; x++) if (x * x + y * y / (q * q) <= r * r) dot(cx + x, cy + y, c);
  }
  function sky(top, bands) { // bands: [row, colour]; edges broken into long streaks, no dither noise
    R(0, -UP, W, H + UP + DOWN, top);
    bands.forEach(function (b, k) {
      R(0, b[0], W, H - b[0], b[1]);
      for (var x = (k * 37) % 50; x < W; x += 40 + noise(x, k) * 40) R(x, b[0] - 2, 10 + noise(k, x) * 16, 1, b[1]);
    });
  }
  function cloud(x, y, s, t) { // puffs on a flat base, lit from the top left
    var puffs = [[0, 2, 2], [4, 0, 4], [10, -2, 6], [17, 0, 4], [22, 2, 2]], on = {}, i, j;
    puffs.forEach(function (p) {
      var r = p[2] * s;
      for (j = -Math.ceil(r); j <= r; j++) for (i = -Math.ceil(r); i <= r; i++)
        if (i * i + j * j <= r * r + 1 && p[1] * s + j <= 3 * s) on[Math.round(p[0] * s + i) + ',' + Math.round(p[1] * s + j)] = 1;
    });
    Object.keys(on).forEach(function (k) {
      var q = k.split(','), a = +q[0], b = +q[1];
      dot(x + a, y + b, on[(a + 2) + ',' + (b + 2)] ? t[0] : t[1]);
    });
  }
  function hill(f, t, to) { // rolling land: lit crest, body, soft shade on slopes that face right
    for (var x = 0; x < W; x++) {
      var y0 = Math.round(f(x)), slope = f(x + 3) - f(x - 3);
      for (var y = y0; y < (to || FLOOR); y++) {
        var d = y - y0;
        dot(x, y, slope > 1 && d < 2 + slope * 2.4 ? t[2] : slope <= 1 && d < (slope < -1 ? 3 : 1) ? t[0] : t[1]);
      }
    }
  }
  function peaks(list, t) { // faceted mountains: left face lit, right face in shade; t[3] = snow
    list.forEach(function (p) {
      for (var y = p[1]; y < FLOOR; y++) {
        var d = y - p[1], half = d * p[2] + 1, mid = p[0] + (noise(p[0], y >> 2) - 0.5) * d * 0.55;
        for (var x = Math.round(p[0] - half); x <= p[0] + half; x++) {
          var snow = t[3] && d < p[3] + (noise(x >> 1, p[0]) * 4 | 0);
          dot(x, y, x < mid ? (snow ? t[3] : t[0]) : snow ? t[0] : t[1]);
        }
      }
    });
  }
  function leaf(cx, cy, r, t) { // one foliage clump
    disc(cx, cy, r, t[2]); disc(cx - 1, cy - 1, r - 1, t[1]);
    disc(cx - r * 0.35, cy - r * 0.45, r * 0.45, t[0]);
    for (var i = 0; i < r; i++) dot(cx - r + noise(i, cx) * r * 1.8, cy - r * 0.5 + noise(cx, i) * r * 1.3, i % 3 ? t[0] : t[2]);
  }
  function tree(x, base, s, t, w) {
    R(x - s / 6, base - s * 1.1, Math.max(2, s / 3), s * 1.1, w[1]); R(x - s / 6, base - s * 1.1, 1, s * 1.1, w[0]);
    leaf(x + s * 0.55, base - s * 1.3, s * 0.55, t); leaf(x - s * 0.55, base - s * 1.25, s * 0.6, t); leaf(x, base - s * 1.8, s * 0.75, t);
  }
  function pine(x, base, h, t, w) {
    R(x - 1, base - 3, 2, 3, w[1]);
    for (var y = 0; y < h - 2; y++) {
      var tier = Math.max(4, h / 4 | 0), half = Math.round((y % tier) * 0.5 + y * 0.24);
      for (var i = -half; i <= half; i++) dot(x + i, base - h + y, i > half * 0.35 || y % tier === tier - 1 && i > -half ? t[2] : i < -half * 0.4 ? t[0] : t[1]);
    }
  }
  function bush(x, base, r, t) { leaf(x + r * 1.2, base - r * 0.55, r * 0.8, t); leaf(x, base - r * 0.8, r, t); }
  function rock(x, base, w, h, t) {
    for (var y = 0; y < h; y++) {
      var a = Math.round((h - y) * 0.5 * (y < 2 ? 1.6 : 1)), b = Math.round((h - y) * 0.35);
      R(x + a, base - h + y, w - a - b, 1, t[1]); R(x + a, base - h + y, Math.max(1, (w - a - b) * 0.35), 1, t[0]); R(x + w - b - 2 - (y >> 1), base - h + y, 2 + (y >> 1), 1, t[2]);
    }
  }
  function tuft(x, y, t) { dot(x, y - 1, t[0]); dot(x, y - 2, t[0]); dot(x + 1, y - 1, t[1]); dot(x + 2, y - 1, t[2]); dot(x + 2, y - 3, t[1]); dot(x + 2, y - 2, t[1]); dot(x + 4, y - 1, t[1]); }
  function flower(x, y, c, t) { dot(x, y - 1, t[2]); dot(x, y - 2, t[2]); dot(x - 1, y - 3, c); dot(x + 1, y - 3, c); dot(x, y - 4, c); dot(x, y - 3, '#FFF6D8'); }

  /* ---------- ground bands ---------- */
  function grass(t, soil) { // t: light, mid, dark
    var x, y;
    R(0, FLOOR, W, H - FLOOR + DOWN, t[1]);
    for (x = 0; x < W; x += 1) { R(x, FLOOR, 1, 1 + noise(x >> 1, 5) * 2, t[0]); if (noise(x >> 1, 9) > 0.8) dot(x, FLOOR - 1, t[0]); }
    for (x = 3; x < W; x += 9 + noise(x, 1) * 9) { y = 86 + (noise(x, 2) * 6 | 0); R(x, y, 4 + noise(x, 3) * 5, 1, t[2]); dot(x + 1, y - 1, t[2]); dot(x + 4, y - 1, t[0]); }
    if (soil) for (x = 0; x < W; x++) R(x, 92 - noise(x / 3, 4) * 2, 1, 10, soil);
    if (soil) for (x = 8; x < W; x += 15 + noise(x, 11) * 18) { y = 94 + (noise(x, 12) * 5 | 0); R(x, y, 4 + noise(x, 13) * 6, 1, t[2]); }
    for (x = 5; x < W; x += 13 + noise(x, 7) * 17) tuft(x, FLOOR, t);
  }
  function sand(t, g) { // packed earth with pebbles; g: grass tones for a few tufts
    var x, y;
    R(0, FLOOR, W, H - FLOOR, t[1]); R(0, FLOOR, W, 1, t[0]);
    for (x = 0; x < W; x += 7 + noise(x, 1) * 12) { y = 85 + (noise(x, 2) * 8 | 0); R(x, y, 3 + noise(x, 3) * 9, 1, noise(x, 8) > 0.5 ? t[0] : t[2]); }
    for (x = 9; x < W; x += 21 + noise(x, 6) * 16) { y = 85 + (noise(x, 5) * 7 | 0); R(x, y, 3, 2, t[2]); R(x, y, 2, 1, t[0]); }
    for (x = 0; x < W; x++) if (noise(x >> 2, 3) > 0.45) R(x, 92 + (noise(x, 1) * 2 | 0), 1, 2, t[2]);
    if (g) for (x = 4; x < W; x += 24 + noise(x, 7) * 26) tuft(x, FLOOR, g);
  }
  function planks(t, line) { // boards in perspective: rows grow towards the viewer
    R(0, FLOOR, W, H - FLOOR, t[1]);
    [[82, 2], [84, 3], [87, 3], [90, 4]].forEach(function (b, k) {
      R(0, b[0], W, 1, k ? line : t[0]); if (k) R(0, b[0] + 1, W, 1, t[0]);
      for (var x = 9 + (k * 23) % 40; x < W; x += 38 + noise(x, k) * 14) {
        R(x, b[0], 1, b[1], line); R(x + 6 + noise(k, x) * 14, b[0] + b[1] - 1, 7, 1, t[2]);
      }
    });
  }
  function flags(t, line) { // flagstones in perspective
    R(0, FLOOR, W, H - FLOOR, t[1]); R(0, FLOOR, W, 1, t[0]);
    [[83, 3, 19], [86, 4, 25], [90, 4, 32]].forEach(function (b, k) {
      R(0, b[0], W, 1, line);
      for (var x = -((k * 11) % 20), i = 0; x < W; x += b[2], i++) {
        var q = noise(i, k + 3);
        if (q > 0.72) R(x, b[0] + 1, b[2], b[1] - 1, t[2]); else if (q < 0.3) R(x, b[0] + 1, b[2], b[1] - 1, t[0]);
        R(x, b[0], 1, b[1], line); R(x + 1, b[0] + 1, b[2] - 2, 1, t[0]);
      }
    });
  }

  /* ---------- walls and props ---------- */
  function bricks(x0, y0, x1, y1, t, density) { // sparse courses: pale, clustered, never a full grid
    for (var y = y0, k = 0; y < y1; y += 5, k++) for (var x = x0 - (k % 2) * 7, i = 0; x < x1; x += 14, i++) {
      if (noise(i * 3 + k, k * 7 + 1) > density) continue;
      var a = Math.max(x, x0), b = Math.min(x + 13, x1), top = noise(i, k) > 0.5;
      if (b - a < 3) continue;
      R(a, y, b - a, 4, top ? t[1] : t[0]); R(a, y + 4, b - a, 1, t[2]); R(b - 1, y + 1, 1, 3, t[2]);
    }
  }
  function beam(x, y, w, h, t) { // timber
    var i, flat = w >= h;
    R(x, y, w, h, t[1]);
    if (flat) { R(x, y, w, 1, t[0]); R(x, y + h - 1, w, 1, t[2]); for (i = x + 5; i < x + w - 8; i += 23 + noise(i, y) * 15) R(i, y + (h >> 1), 8, 1, t[2]); }
    else { R(x, y, 1, h, t[0]); R(x + w - 1, y, 1, h, t[2]); for (i = y + 4; i < y + h - 6; i += 13 + noise(i, x) * 9) R(x + (w >> 1), i, 1, 5, t[2]); }
  }
  function skirting(y, t, line) { // panelled lower wall
    R(0, y, W, FLOOR - y, t[1]); R(0, y, W, 2, line); R(0, y + 2, W, 1, t[0]);
    for (var x = 4; x < W; x += 29) { R(x, y + 5, 24, FLOOR - y - 9, t[2]); R(x + 1, y + 6, 23, FLOOR - y - 10, t[1]); R(x + 1, FLOOR - 5, 23, 1, t[0]); }
    R(0, FLOOR - 2, W, 2, line);
  }
  function windowPane(x, y, w, h, fr, glass, arch) {
    var i, j;
    for (j = -1; j <= h; j++) for (i = -1; i <= w; i++) {
      var cut = arch ? Math.max(0, Math.round(w / 2 - Math.sqrt(Math.max(0, w * w / 4 - Math.pow(Math.max(0, w / 2 - j), 2))))) : 0;
      if (i < cut - 1 || i > w - cut) continue;
      var edge = i < cut || i >= w - cut || j < 0 || j >= h || (arch && j === 0);
      dot(x + i, y + j, edge ? (i < w / 2 ? fr[0] : fr[2]) : i === (w >> 1) || j === (h * 0.55 | 0) ? fr[1] : (i + j) % 17 < 4 ? glass[0] : j > h * 0.6 ? glass[2] : glass[1]);
    }
    R(x - 3, y + h + 1, w + 6, 2, fr[1]); R(x - 3, y + h + 1, w + 6, 1, fr[0]); R(x - 2, y + h + 3, w + 5, 1, fr[2]);
  }
  function lantern(x, y, drop, metal) {
    R(x, y, 1, drop, metal[2]); R(x - 1, y + drop, 3, 1, metal[1]); R(x - 2, y + drop + 1, 5, 1, metal[2]);
    R(x - 2, y + drop + 2, 5, 5, '#FFD98A'); R(x - 1, y + drop + 3, 2, 3, '#FFF3C9'); R(x - 2, y + drop + 2, 1, 5, metal[1]); R(x + 2, y + drop + 2, 1, 5, metal[2]); R(x - 2, y + drop + 7, 5, 1, metal[2]);
  }
  function halo(cls, x, y, r, c, cut) { // soft light around a source; cut = [[x, y, w, h]] areas it must not tint
    return fx(cls, x - r, y - r, r * 2 + 1, r * 2 + 1, function () {
      disc(r, r, r - 0.4, c);
      cut.forEach(function (q) { R(q[0] - x + r, q[1] - y + r, q[2], q[3], undefined); });
    });
  }
  function barrel(x, base, t, hoop) {
    R(x + 1, base - 15, 10, 15, t[1]); R(x, base - 12, 12, 9, t[1]); R(x + 1, base - 15, 3, 15, t[0]); R(x, base - 12, 2, 9, t[0]); R(x + 9, base - 15, 2, 15, t[2]); R(x + 10, base - 12, 2, 9, t[2]);
    R(x, base - 12, 12, 1, hoop); R(x, base - 4, 12, 1, hoop); R(x + 1, base - 15, 10, 1, t[2]); R(x + 6, base - 11, 1, 7, t[2]);
  }
  function crate(x, base, s, t) {
    R(x, base - s, s, s, t[1]); R(x, base - s, s, 2, t[0]); R(x, base - s, 2, s, t[0]); R(x + s - 2, base - s, 2, s, t[2]); R(x, base - 2, s, 2, t[2]);
    for (var i = 2; i < s - 2; i++) { dot(x + i, base - s + i, t[2]); dot(x + i + 1, base - s + i, t[0]); }
  }
  function banner(x, y, w, h, t, trim) { // swallow-tailed cloth with a plain diamond
    var i, j, m = w >> 1;
    for (i = 0; i < w; i++) {
      var len = h - Math.round((1 - Math.abs(i - (w - 1) / 2) / (w / 2)) * 5), fold = i % 5;
      R(x + i, y, 1, len, i === 0 || fold === 1 && i < m ? t[0] : fold === 3 || i === w - 1 ? t[2] : t[1]); dot(x + i, y + len - 1, trim);
    }
    R(x - 1, y, w + 2, 1, trim);
    for (j = -3; j <= 3; j++) R(x + m - 3 + Math.abs(j), y + (h * 0.42 | 0) + j, 7 - Math.abs(j) * 2 - (w % 2 ? 0 : 1), 1, j < 0 ? t[0] : trim);
  }
  function pennant(x, base, h, t, pole) { // flag on a pole, streaming right
    R(x, base - h, 1, h, pole[0]); R(x + 1, base - h, 1, h, pole[2]);
    for (var i = 0; i < 12; i++) { var s = i > 3 && i < 9 ? 1 : 0; R(x + 2 + i, base - h + 1 + s + (i >> 2), 1, 8 - (i >> 1), i % 6 < 3 ? t[0] : i % 6 < 5 ? t[1] : t[2]); }
  }
  function castle(x, base, t, roof) { // distant silhouette
    function tower(a, top, w) {
      R(a, base - top, w, top, t[1]); R(a, base - top, Math.ceil(w / 3), top, t[0]); R(a + w - 2, base - top, 2, top, t[2]);
      for (var j = 0; j < w; j++) R(a - 1 + (j * 0.5 | 0) + (j % 2 ? 0 : 0), base - top - 1 - j, Math.max(1, w + 2 - j), 1, roof[1]);
      for (j = 0; j < w; j++) dot(a - 1 + (j * 0.5 | 0), base - top - 1 - j, roof[0]);
    }
    R(x, base - 9, 34, 9, t[1]); R(x, base - 9, 34, 1, t[0]);
    for (var i = 0; i < 34; i += 4) { R(x + i, base - 11, 2, 2, t[1]); dot(x + i, base - 11, t[0]); }
    tower(x + 13, 19, 8); tower(x - 2, 13, 6); tower(x + 30, 14, 6); tower(x + 23, 15, 4);
    R(x + 15, base - 6, 4, 6, t[2]); R(x + 16, base - 7, 2, 1, t[2]); dot(x + 16, base - 15, t[2]); dot(x + 16, base - 14, t[2]);
  }
  function pillar(x, top, base, w, t) { // stone column with cap and foot
    R(x, top, w, base - top, t[1]); R(x, top, Math.max(1, w * 0.3), base - top, t[0]); R(x + w - 2, top, 2, base - top, t[2]);
    for (var y = top + 11; y < base - 6; y += 12) { R(x, y, w, 1, t[2]); R(x, y + 1, w - 2, 1, t[0]); }
    [[top, 0], [base - 5, 0]].forEach(function (c) { R(x - 2, c[0], w + 4, 4, t[1]); R(x - 2, c[0], w + 4, 1, t[0]); R(x - 2, c[0] + 4, w + 4, 1, t[2]); });
  }
  function fence(x0, x1, y, t) {
    R(x0, y + 3, x1 - x0, 2, t[1]); R(x0, y + 3, x1 - x0, 1, t[0]); R(x0, y + 8, x1 - x0, 2, t[1]); R(x0, y + 9, x1 - x0, 1, t[2]);
    for (var x = x0; x < x1; x += 13) { R(x, y, 3, FLOOR - y, t[1]); R(x, y, 1, FLOOR - y, t[0]); R(x + 2, y, 1, FLOOR - y, t[2]); }
  }

  /* ---------- places ---------- */
  var WOOD = ['#C79A6C', '#AD7F55', '#8A6242'], PALEWOOD = ['#DCC29D', '#CFB28A', '#BD9E76'];
  var STONE = ['#C9D0D2', '#B2BBBF', '#98A3A9'], IRON = ['#8B979E', '#6D7982', '#525E68'];
  var GREEN = ['#A9D68F', '#86BF7C', '#68A56C'], CLOUD = ['#FFFFFF', '#E9F3F8'];
  function wave(b, a, s, p) { return function (x) { return b - a * (Math.sin((x + s) / p) + 0.5 * Math.sin((x + s * 3) / (p * 0.47))); }; }

  var SCENES = {
    // Opening: a road from the meadow to a far castle. The upper left stays empty for the title.
    0: function () {
      sky('#CFE8F3', [[56, '#DCEFF5']]);
      cloud(206, 14, 1.1, CLOUD); cloud(222, 32, 0.7, CLOUD);
      peaks([[150, 50, 1.3, 4], [236, 46, 1.4, 5], [186, 52, 1.5, 3], [22, 58, 2, 2], [70, 60, 2.2, 2]], ['#C2DDE4', '#AFCFDA', '#AFCFDA', '#EAF5F8']);
      castle(192, 62, ['#EDF0EA', '#D6DFDF', '#BBCACF'], ['#E3A59A', '#CF8C86']);
      hill(wave(62, 3, 20, 21), ['#C3E1C4', '#B1D6B8', '#A2CBAD']);
      hill(wave(69, 3, 94, 29), ['#B5DCA6', '#A0CF99', '#8FC28E']);
      for (var i = 0; i < 9; i++) leaf(84 + i * 5 + noise(i, 1) * 3, 69 - (i % 3), 3, ['#A5D29A', '#8DC18B', '#7BB07F']);
      for (i = 0; i < 24; i++) R(196 - i * 1.6 + Math.sin(i / 4) * 5, 58 + i, 2 + i * 0.32, 1, i < 5 ? '#DCE3C0' : '#EADFB8'); // road
      tree(228, FLOOR, 13, GREEN, WOOD); bush(9, FLOOR, 7, GREEN); bush(122, FLOOR, 4, GREEN); bush(205, FLOOR, 4, GREEN);
      R(29, 70, 2, 12, WOOD[1]); R(29, 70, 1, 12, WOOD[0]); R(25, 71, 12, 4, WOOD[0]); R(25, 74, 12, 1, WOOD[2]); dot(37, 72, WOOD[0]); dot(37, 73, WOOD[1]); // blank signpost
      grass(GREEN, '#5D9763');
      [17, 60, 101, 143, 170, 216].forEach(function (x, k) { flower(x, FLOOR + 1 + k % 3, k % 2 ? '#F6D98A' : '#FFFFFF', GREEN); });
      return fx('bd-drift', 138, 6, 27, 12, function () { cloud(3, 7, 0.9, CLOUD); });
    },
    // Inn: beams, lanterns, daylight windows, a counter with bottles.
    1: function () {
      var wall = '#F2E6D0', s = '';
      R(0, 0, W, H, wall);
      [[30, 24], [96, 40], [170, 19], [150, 50], [60, 50], [205, 45]].forEach(function (p) { R(p[0], p[1], 9, 1, '#E9DABF'); R(p[0] + 4, p[1] + 1, 11, 1, '#E9DABF'); });
      [62, 118, 174].forEach(function (x) { beam(x, 5, 4, 56, ['#E6D4B6', '#DFCAA8', '#D3BB95']); });
      [[14, 20], [77, 20], [133, 20]].forEach(function (p) { windowPane(p[0], p[1], 28, 27, ['#E3CDA8', '#D9C097', '#C9AE84'], ['#F4FAF6', '#E3F1F0', '#D9EBDD']); });
      skirting(61, ['#E7D3B2', '#DEC7A2', '#CFB58D'], '#BC9C73');
      R(186, 20, 48, 2, PALEWOOD[1]); R(186, 22, 48, 1, PALEWOOD[2]); R(186, 38, 48, 2, PALEWOOD[1]); R(186, 40, 48, 1, PALEWOOD[2]); // shelves
      ['#A9CBB4', '#E2B79A', '#B4C8D8', '#E8CF98', '#C5B4CE', '#A9CBB4', '#E2B79A'].forEach(function (c, i) {
        R(189 + i * 6, 32, 4, 6, c); R(190 + i * 6, 30, 2, 2, c); R(189 + i * 6, 32, 1, 6, '#F6EEDD');
        if (i % 3) { R(190 + i * 6, 14, 4, 6, '#DDBE94'); R(190 + i * 6, 14, 4, 1, '#F8F1E2'); }
      });
      beam(0, 0, W, 5, WOOD); beam(0, 5, 4, 77, WOOD); beam(236, 5, 4, 77, WOOD);
      R(192, 58, 48, 4, WOOD[0]); R(192, 61, 48, 1, WOOD[2]); R(195, 62, 45, 20, WOOD[1]); // counter
      for (var x = 197; x < 240; x += 14) { R(x, 65, 11, 14, WOOD[2]); R(x + 1, 66, 10, 13, '#B98A5E'); R(x, 65, 11, 1, '#7C573A'); }
      R(224, 51, 6, 7, '#E9D3A6'); R(224, 51, 2, 7, '#F7EBCB'); R(230, 53, 2, 3, '#CDB07E'); R(224, 50, 6, 1, '#FFFFFF');
      barrel(6, FLOOR, WOOD, IRON[2]); barrel(19, FLOOR, WOOD, IRON[2]); barrel(12, FLOOR - 15, WOOD, IRON[2]);
      planks(['#C89E74', '#B98D63', '#A67B54'], '#8F6846');
      [54, 126, 182].forEach(function (x, i) { lantern(x, 5, 1, IRON); s += halo('bd-glow d' + i, x, 11, 8, '#FFDC8C', [[0, 0, W, 5], [x - 2, 5, 5, 9]]); });
      return s;
    },
    // Training field: palisade, straw dummies, round targets, a sanded yard.
    2: function () {
      sky('#D6EDF6', [[44, '#E2F2F6']]);
      cloud(100, 9, 0.7, CLOUD);
      peaks([[30, 40, 1.5, 4], [84, 46, 1.6, 3], [206, 38, 1.5, 5], [160, 48, 1.7, 2]], ['#CDE3DF', '#BFDAD6', '#BFDAD6', '#EDF7F6']);
      hill(wave(60, 3, 55, 24), ['#C9E3B7', '#BAD9AA', '#ABCD9E']);
      for (var i = 0; i < 48; i++) { // palisade
        var x = i * 5, y = 62 + (noise(i, 2) * 2 | 0);
        R(x, y, 5, 20, '#D9BD90'); R(x, y, 1, 20, '#E6CFA8'); R(x + 4, y - 1, 1, 21, '#CBAD81'); R(x + 1, y - 1, 3, 1, '#E6CFA8'); dot(x + 2, y - 2, '#E6CFA8');
      }
      R(0, 67, W, 2, '#C9AB7E'); R(0, 69, W, 1, '#B39468');
      pennant(3, 62, 30, ['#F0B5A0', '#E39C88', '#CF8573'], WOOD); pennant(224, 62, 30, ['#F0B5A0', '#E39C88', '#CF8573'], WOOD);
      function dummy(a) {
        R(a, 58, 3, 24, WOOD[1]); R(a, 58, 1, 24, WOOD[0]); R(a - 8, 65, 19, 2, WOOD[1]); R(a - 8, 65, 19, 1, WOOD[0]);
        R(a - 4, 63, 11, 12, '#E3C27D'); R(a - 4, 63, 3, 12, '#F0D79B'); R(a + 5, 63, 2, 12, '#C6A15C'); R(a - 4, 68, 11, 1, '#B4683F'); R(a - 4, 73, 11, 1, '#C6A15C');
        disc(a + 1, 57, 4, '#C6A15C'); disc(a, 56, 3.4, '#E3C27D'); disc(a - 1, 55, 1.5, '#F0D79B');
      }
      function target(a, b) {
        for (var k = 0; k < 12; k++) { dot(a - 5 - k / 3, b + 5 + k, WOOD[2]); dot(a + 5 + k / 3, b + 5 + k, WOOD[2]); }
        disc(a, b, 9, '#B98C5C'); disc(a - 0.5, b, 8, '#F5EBD5'); disc(a, b, 6, '#E59F8B'); disc(a, b, 4, '#F5EBD5'); disc(a, b, 2, '#D9735F');
      }
      target(206, 66); target(227, 66); dummy(108); dummy(178); crate(8, FLOOR, 12, WOOD); crate(21, FLOOR, 9, WOOD);
      sand(['#E9D5A6', '#DCC38F', '#C5A972'], GREEN);
      return fx('bd-drift', 168, 3, 27, 12, function () { cloud(3, 7, 0.9, CLOUD); });
    },
    // Camp: warm morning, a canvas tent, packs and crates, pines.
    3: function () {
      var P = ['#B7C68E', '#9DB27C', '#849C6C'], s;
      sky('#FBE6D6', [[30, '#FCECDC'], [50, '#FDF2E2']]);
      cloud(170, 9, 0.7, ['#FFFAF3', '#F9E7DA']);
      peaks([[52, 40, 1.6, 4], [130, 44, 1.8, 3], [206, 36, 1.6, 5]], ['#F2D2BF', '#E9C2AE', '#E9C2AE', '#FDF1E6']);
      hill(wave(62, 3, 12, 26), ['#E4D3AC', '#D9C69D', '#CBB78E']);
      for (var i = 0; i < 26; i++) pine(i * 10 + noise(i, 4) * 6, 74, 11 + noise(i, 1) * 7, ['#CBCB9E', '#BCC092', '#ACB285'], ['#B39A78', '#A78C6C']);
      hill(wave(74, 1.5, 70, 19), ['#CBD19C', '#BBC48D', '#AAB57F']);
      pine(8, FLOOR, 38, P, WOOD); pine(23, FLOOR, 26, P, WOOD); pine(236, FLOOR, 40, P, WOOD);
      for (var y = 0; y < 28; y++) { // tent
        var h = Math.round(y * 0.72), a = 205;
        R(a - h, 54 + y, h * 2 + 1, 1, '#EAD9B8'); R(a - h, 54 + y, Math.max(1, h * 0.6), 1, '#F8EDD6'); R(a + h * 0.45, 54 + y, h * 0.55 + 1, 1, '#D2BC95');
        if (y > 7) R(a - (y - 7) * 0.28, 54 + y, (y - 7) * 0.56 + 1, 1, '#A78A6B');
        dot(a - h, 54 + y, '#C1905F'); dot(a + h, 54 + y, '#A97849');
      }
      R(204, 50, 2, 5, WOOD[2]); R(181, 80, 3, 2, WOOD[2]); R(228, 80, 3, 2, WOOD[2]);
      crate(168, FLOOR, 11, WOOD); R(152, 73, 13, 9, '#C98F62'); R(152, 73, 4, 9, '#DDAA7B'); R(163, 73, 2, 9, '#A8714A'); R(151, 70, 15, 4, '#B7C9A0'); R(151, 70, 15, 1, '#CFDCB8'); R(157, 74, 3, 4, '#F0D9A4'); // pack and bedroll
      R(36, 77, 18, 5, WOOD[1]); R(36, 77, 18, 1, WOOD[0]); R(36, 81, 18, 1, WOOD[2]); disc(54, 79, 2, '#E0BE8F'); dot(54, 79, WOOD[2]); // log seat
      grass(['#C7CC8E', '#AEB87A', '#939F65'], '#87905A');
      s = fx('bd-drift', 84, 1, 27, 12, function () { cloud(3, 7, 0.8, ['#FFFAF3', '#F9E7DA']); });
      return s;
    },
    // Library: bays of shelves, tall windows, a ladder, a reading table.
    4: function () {
      var sh = ['#DAE2EB', '#C9D4E0', '#B6C4D3'], B = ['#CBD6E3', '#D8D3DF', '#D1DDD9', '#DDD6CD', '#C3D0DF'];
      R(0, 0, W, H, '#E6ECF3');
      function books(x, w, y, h) {
        R(x, y, w, h + 2, '#D3DDE8');
        for (var a = x + 1, i = 0; a < x + w - 3; i++) {
          var bw = 3 + (noise(a, y) * 3 | 0), bh = h - 1 - (noise(y, a) * 4 | 0);
          if (noise(a, y + 1) > 0.86) { a += 5; continue; }
          bw = Math.min(bw, x + w - 1 - a);
          R(a, y + h - bh, bw, bh, B[noise(a, y + 2) * 5 | 0]); R(a, y + h - bh, 1, bh, '#DBE4EC'); a += bw;
        }
        R(x, y + h, w, 2, sh[1]); R(x, y + h, w, 1, sh[0]); R(x, y + h + 2, w, 1, sh[2]);
      }
      [[0, 46], [74, 92], [194, 46]].forEach(function (b) {
        for (var y = 8; y < 78; y += 15) books(b[0], b[1], y, 12);
        beam(b[0], 4, 3, 78, sh); beam(b[0] + b[1] - 3, 4, 3, 78, sh); if (b[1] > 60) beam(b[0] + 44, 4, 3, 78, sh);
        R(b[0], 3, b[1], 5, sh[1]); R(b[0], 3, b[1], 1, sh[0]); R(b[0], 7, b[1], 1, sh[2]);
      });
      windowPane(51, 13, 18, 44, ['#D3DCE6', '#C6D1DD', '#B3C1D0'], ['#FFFFFF', '#F1F8FA', '#E6F1EE'], true);
      windowPane(171, 13, 18, 44, ['#D3DCE6', '#C6D1DD', '#B3C1D0'], ['#FFFFFF', '#F1F8FA', '#E6F1EE'], true);
      beam(0, 0, W, 3, WOOD);
      for (var i = 0; i < 70; i++) { R(214 + i * 0.16, 12 + i, 2, 1, PALEWOOD[0]); R(227 + i * 0.16, 12 + i, 2, 1, PALEWOOD[2]); if (i % 8 === 5) R(216 + i * 0.16, 12 + i, 11, 1, PALEWOOD[2]); } // ladder
      R(46, 70, 28, 2, WOOD[0]); R(46, 72, 28, 1, WOOD[2]); R(49, 73, 2, 9, WOOD[1]); R(69, 73, 2, 9, WOOD[2]); // table
      R(52, 67, 9, 3, '#9DB7CF'); R(52, 67, 9, 1, '#BDD0E1'); R(53, 64, 8, 3, '#D9B79A'); R(53, 64, 8, 1, '#EBD2BB'); R(66, 65, 2, 5, '#F7F1DF'); R(65, 69, 4, 1, WOOD[2]); dot(66, 63, '#F6C667'); dot(66, 64, '#F6C667');
      R(0, 72, 7, 10, '#9DB7CF'); R(0, 72, 7, 1, '#C3D5E4'); R(0, 75, 9, 2, '#D9B79A'); R(0, 79, 10, 3, '#A9C4B2'); R(0, 79, 10, 1, '#C7DBCD'); // floor piles
      planks(['#BBA48D', '#AB937C', '#988069'], '#836D58');
      R(88, 86, 66, 6, '#8FA9C4'); R(88, 86, 66, 1, '#D9C79A'); R(88, 91, 66, 1, '#D9C79A'); for (i = 92; i < 152; i += 8) R(i, 88, 4, 2, '#A9BFD5'); // rug
      return fx('bd-shine', 28, 14, 46, 68, function () { for (var y = 0; y < 68; y++) R(42 - y * 0.55 - 5, y, 14, 1, '#FFFFFF'); });
    },
    // Smithy: stone wall, tool rail, a big forge at the right, anvil and quench barrel.
    5: function () {
      R(0, 0, W, H, '#ECE6E0');
      bricks(0, 7, 204, 60, ['#E8E1DA', '#E5DDD5', '#DED5CB'], 0.42);
      R(0, 60, W, 22, '#DCD1C6'); R(0, 60, W, 2, '#C2B4A6'); R(0, 62, W, 1, '#E8DFD6'); bricks(0, 64, 204, 81, ['#D8CCC0', '#D3C7BA', '#C8BAAC'], 0.6);
      R(54, 15, 104, 2, PALEWOOD[1]); R(54, 17, 104, 1, PALEWOOD[2]); // tool rail
      var T = ['#DCD6D1', '#CFC8C2', '#C0B8B1'];
      [62, 80, 98, 116, 134, 150].forEach(function (x, i) {
        R(x, 18, 2, 14, PALEWOOD[1]); R(x, 18, 1, 14, PALEWOOD[0]);
        if (i % 3 === 0) { R(x - 4, 30, 10, 5, T[1]); R(x - 4, 30, 10, 1, T[0]); R(x - 4, 34, 10, 1, T[2]); }
        else if (i % 3 === 1) { R(x - 2, 28, 1, 9, T[1]); R(x + 3, 28, 1, 9, T[2]); R(x - 1, 37, 1, 2, T[1]); R(x + 2, 37, 1, 2, T[2]); }
        else { R(x - 1, 22, 4, 15, T[0]); R(x + 1, 22, 2, 15, T[1]); R(x - 3, 21, 8, 1, T[2]); dot(x, 37, T[1]); dot(x + 1, 37, T[1]); }
      });
      beam(0, 0, W, 5, WOOD); beam(0, 5, 4, 77, WOOD);
      for (var y = 5; y < 46; y++) R(214 - Math.max(0, y - 26) * 0.6, y, 40, 1, STONE[1]); // hood
      bricks(216, 7, W, 30, STONE, 0.55); for (y = 31; y < 46; y++) R(214 - (y - 26) * 0.6, y, 4, 1, STONE[0]);
      R(200, 46, 40, 4, STONE[0]); R(200, 49, 40, 1, STONE[2]); R(203, 50, 37, 32, STONE[1]); bricks(203, 51, W, 82, STONE, 0.7); R(203, 50, 1, 32, STONE[0]);
      for (y = 0; y < 17; y++) { var c = Math.max(0, 5 - y); R(210 + c, 55 + y, 26 - c * 2, 1, y < 5 ? '#8E6A60' : y < 10 ? '#A3705F' : '#B97A60'); } // hearth
            function flames(c, scale) { [[215, 8], [220, 12], [225, 10], [230, 7]].forEach(function (p) { for (var j = 0, n = p[1] * scale; j < n; j++) { var q = j / n * 3.4; R(p[0] - q + (j < n / 2 ? 1 : 0), 72 - n + j, q * 2, 1, c); } }); }
      flames('#EB8A55', 1); flames('#FFC76B', 0.6); R(211, 71, 24, 1, '#D9693F');
      R(207, 72, 33, 3, STONE[0]); R(207, 74, 33, 1, STONE[2]); R(211, 77, 24, 3, STONE[2]); R(211, 77, 24, 1, '#84909A'); // lip and ash slot
      R(182, 73, 12, 9, WOOD[1]); R(182, 73, 3, 9, WOOD[0]); R(191, 73, 3, 9, WOOD[2]); R(182, 77, 12, 1, IRON[2]); // anvil on a stump
      R(185, 69, 7, 4, IRON[1]); R(180, 65, 17, 4, IRON[1]); R(176, 65, 4, 2, IRON[1]); R(176, 65, 21, 1, '#B4BEC3'); R(180, 68, 17, 1, IRON[2]);
      barrel(6, FLOOR, WOOD, IRON[2]); R(7, 66, 10, 2, '#9CC3D3'); R(24, 77, 12, 5, IRON[2]); for (var i = 0; i < 5; i++) { R(24 + i * 2.4, 75 + (i % 2), 3, 3, IRON[1]); dot(24 + i * 2.4, 75 + (i % 2), IRON[0]); } // coal
      flags(['#B7ABA3', '#A79B93', '#988B83'], '#84776F');
      return fx('bd-glow fire', 211, 58, 24, 14, function () { [[4, 5], [9, 8], [14, 6], [19, 4]].forEach(function (p) { for (var j = 0; j < p[1]; j++) R(p[0] - j / 2.6, 14 - p[1] + j, j / 1.3 + 1, 1, '#FFF1BE'); }); });
    },
    // Class change: an old shrine in a mint meadow, a ring of pillars and a lit dais.
    6: function () {
      var S = ['#EAF2EC', '#D6E4DC', '#BDD1C8'], N = ['#E6ECE2', '#C9D6CC', '#A9BCB2'], G = ['#A8DAB0', '#86C49A', '#69AC86'];
      sky('#D9F1EA', [[40, '#E4F6F0']]);
      cloud(158, 9, 0.7, ['#FFFFFF', '#E9F7F3']);
      peaks([[40, 42, 1.7, 3], [208, 40, 1.6, 4], [120, 48, 2, 2]], ['#CBE7DE', '#BBDDD3', '#BBDDD3', '#F0FAF7']);
      hill(wave(62, 3, 33, 25), ['#C4E6CF', '#B1DBC2', '#A1CFB5']);
      for (var i = 0; i < 40; i++) leaf(i * 6 + noise(i, 1) * 3, 70 + noise(i, 2) * 2, 4, ['#BCE2C5', '#A5D3B5', '#93C5A7']);
      hill(function () { return 74; }, ['#B4DDB9', '#A2D1AD', '#94C5A2']);
      [[86, 40], [104, 33], [130, 33], [148, 40]].forEach(function (p) { pillar(p[0], p[1], 76, 6, S); });
      R(100, 28, 40, 5, S[1]); R(100, 28, 40, 1, S[0]); R(100, 32, 40, 1, S[2]); R(106, 25, 28, 3, S[1]); R(106, 25, 28, 1, S[0]); R(112, 22, 16, 3, S[0]); // lintel
      [[82, 76, 76], [87, 73, 66]].forEach(function (p) { R(p[0], p[1], p[2], 3, S[1]); R(p[0], p[1], p[2], 1, S[0]); R(p[0], p[1] + 2, p[2], 1, S[2]); }); R(78, 79, 84, 3, S[1]); R(78, 79, 84, 1, S[0]);
      pillar(8, 30, FLOOR, 9, N); pillar(30, 58, FLOOR, 8, N); R(31, 56, 3, 2, N[1]); pillar(222, 26, FLOOR, 9, N); pillar(204, 64, FLOOR, 8, N); R(207, 62, 4, 2, N[1]);
      [[7, 34], [9, 44], [11, 38], [223, 30], [225, 41], [228, 35]].forEach(function (v) { R(v[0], v[1] - 4, 1, 14, G[2]); R(v[0] + 1, v[1], 1, 8, G[1]); dot(v[0] - 1, v[1] + 3, G[1]); dot(v[0] + 2, v[1] + 6, G[0]); }); // ivy
      bush(0, FLOOR, 6, G); bush(236, FLOOR, 6, G); bush(188, FLOOR, 4, G); rock(48, FLOOR, 13, 6, N);
      grass(G); R(62, 85, 116, 5, '#DCE4D3'); for (i = 62; i < 178; i += 17) { R(i, 85, 1, 5, '#A9C4AC'); R(i + 1, 85, Math.min(15, 177 - i), 1, '#EFF3E6'); } R(62, 90, 116, 1, '#7FB493'); // path
      return fx('bd-shine', 104, 33, 32, 41, function () { R(6, 0, 20, 41, '#FFFFFF'); });
    },
    // Guild hall: arches, hanging banners, a candle ring, trophy shields, a carpet.
    7: function () {
      var S = ['#EFE8F3', '#E3D9EA', '#D4C7DE'], V = ['#C6B2D8', '#B49DC9', '#9E86B5'], V2 = ['#EBCB95', '#DDB77C', '#C79F65'], s = '', x, i;
      R(0, 0, W, H, '#F1EBF5');
      bricks(0, 12, W, 58, ['#EEE7F3', '#ECE4F1', '#E6DCED'], 0.22);
      for (x = 42; x < 190; x += 52) { // arches with daylight
        for (var y = 0; y < 44; y++) { var c = y < 16 ? Math.round(16 - Math.sqrt(256 - (16 - y) * (16 - y))) : 0; R(x + 10 + c, 18 + y, 32 - c * 2, 1, S[2]); if (y > 1) R(x + 12 + c, 18 + y, 29 - c * 2, 1, y > 33 ? '#D3E6CF' : y > 27 + Math.round(noise(x, 1) * 3) ? '#DCEBDD' : '#E6F2F7'); }
        R(x + 25, 20, 2, 42, S[1]); R(x + 25, 20, 1, 42, S[0]); R(x + 12, 42, 29, 1, S[1]); R(x + 8, 61, 36, 1, S[0]);
      }
      [42, 94, 146, 198].forEach(function (a) { pillar(a - 4, 9, 64, 8, S); });
      skirting(62, ['#DCCFE4', '#D2C3DC', '#C2B1CF'], '#AE9ABF');
      beam(0, 0, W, 5, ['#B491A0', '#9C7A8A', '#7F6172']); R(0, 5, W, 2, '#D9C79A');
      banner(4, 7, 17, 44, V, '#EBD49B'); banner(219, 7, 17, 44, V, '#EBD49B'); banner(24, 7, 11, 28, V2, '#FFF1CF'); banner(205, 7, 11, 28, V2, '#FFF1CF');
      function shield(a, b, t) { for (var j = 0; j < 13; j++) { var w = j < 7 ? 5 : 5 - (j - 6) * 0.8; R(a - w, b + j, w * 2 + 1, 1, t[1]); R(a - w, b + j, w, 1, t[0]); dot(a + w, b + j, t[2]); } R(a - 5, b, 11, 1, t[2]); }
      shield(12, 65, V2); shield(232, 65, V2);
      R(196, 72, 30, 2, '#C39A7E'); R(196, 74, 30, 1, '#8D6B58'); R(199, 75, 3, 7, '#AE886E'); R(220, 75, 3, 7, '#8D6B58'); R(204, 69, 4, 3, '#EBD49B'); R(204, 69, 1, 3, '#FFF1CF'); R(213, 67, 5, 5, '#DDB77C'); R(213, 67, 2, 5, '#FFF1CF'); R(215, 65, 1, 2, '#C79F65'); // trophy table
      flags(['#BFAEC9', '#AE9BBA', '#9E8AAB'], '#8A7698');
      R(34, 86, 172, 6, '#C98D94'); R(34, 86, 172, 1, '#EBD49B'); R(34, 91, 172, 1, '#EBD49B'); R(34, 87, 172, 1, '#D9A3A6'); // carpet
      R(118, 5, 2, 3, IRON[2]); R(103, 8, 32, 1, IRON[1]); R(105, 9, 28, 1, IRON[2]); // candle ring
      for (i = 0; i < 5; i++) { R(104 + i * 7, 6, 2, 2, '#FFF6DF'); dot(104 + i * 7, 5, '#F5B957'); }
      return halo('bd-glow', 119, 8, 13, '#FFE2A2', [[0, -9, W, 16], [103, 6, 32, 4]]);
    },
    // Dungeon entrance: a sunlit cliff, a barred stone gate, torches, moss.
    8: function () {
      var C = ['#E3E9EA', '#D7DFE2', '#C7D1D6'], M = ['#B9D0A8', '#A0BC95', '#86A580'], s = '', x, y, i;
      sky('#DCECF2', []);
      R(0, 9, W, 73, C[1]);
      for (x = 0; x < W; x++) { var top = 9 - Math.round(noise(x >> 4, 2) * 4 + noise(x >> 2, 3) * 2); R(x, top, 1, 20, C[1]); R(x, top, 1, 2, M[0]); if (noise(x >> 1, 8) > 0.45) R(x, top + 2, 1, 1 + noise(x, 3) * 4, M[1]); }
      for (i = 0; i < 26; i++) { // cliff facets
        x = noise(i, 1) * 236; y = 18 + noise(i, 5) * 40; if (x > 82 && x < 150) continue;
        var w = 9 + noise(i, 2) * 10; R(x, y, w, 1, C[0]); R(x - 2, y + 1, w, 2, C[0]); R(x + w - 2, y + 1, 3, 5, C[2]); R(x + 2, y + 5, w - 2, 1, C[2]);
      }
      R(0, 64, W, 18, '#CBD5D9'); R(0, 64, W, 1, '#E0E7E9'); bricks(0, 66, W, 81, ['#C6D0D5', '#C1CCD1', '#B1BEC5'], 0.7);
      function arch(cx, top, half, c) { for (var j = 0; j < FLOOR - top; j++) { var h = j < half ? Math.sqrt(half * half - (half - j) * (half - j)) : half; R(cx - h, top + j, h * 2, 1, c); } }
      arch(120, 24, 29, '#A7B4BB'); arch(119, 24, 28, '#D3DBDE'); arch(120, 30, 22, '#97A5AE'); arch(121, 32, 20, '#AFBBC2');
      for (i = 1; i < 8; i++) { var a = Math.PI * i / 8; for (var r = 23; r < 29; r++) dot(120 - Math.cos(a) * r, 53 - Math.sin(a) * r, '#A7B4BB'); } // voussoirs
      for (y = 58; y < 82; y += 6) { R(92, y, 6, 1, '#B1BEC5'); R(142, y, 6, 1, '#A7B4BB'); }
      for (x = 104; x < 140; x += 6) { for (y = 32; y < 60; y++) if (at(x, y) === '#AFBBC2') { dot(x, y, '#8D9BA4'); if (at(x + 1, y) === '#AFBBC2') dot(x + 1, y, '#C0CAD0'); } dot(x, 60, '#8D9BA4'); dot(x, 61, '#8D9BA4'); } // raised bars
      R(102, 44, 38, 1, '#8D9BA4'); R(101, 54, 40, 1, '#8D9BA4');
      R(101, 74, 40, 3, '#C3CDD2'); R(99, 77, 44, 3, '#CFD8DB'); R(101, 74, 40, 1, '#DCE3E5'); R(99, 77, 44, 1, '#E3E9EA'); R(97, 80, 48, 2, '#D8E0E2'); // steps
      R(114, 25, 12, 7, '#E3E9EA'); R(114, 31, 12, 1, '#A7B4BB'); R(125, 25, 1, 7, '#A7B4BB'); R(118, 27, 4, 3, '#97A5AE'); // blank keystone
      [80, 160].forEach(function (a, k) { // torches
        R(a - 2, 50, 5, 1, IRON[1]); R(a - 1, 51, 3, 9, WOOD[1]); R(a - 1, 51, 1, 9, WOOD[0]); disc(a, 47, 2.4, '#F09A55'); R(a, 43, 1, 3, '#F09A55'); R(a - 1, 47, 2, 2, '#FFE19A');
        s += halo('bd-glow d' + k, a, 47, 8, '#FFE0A0', [[a - 2, 43, 5, 17]]);
      });
      pillar(4, 28, FLOOR, 11, STONE); pillar(225, 28, FLOOR, 11, STONE); R(5, 24, 9, 4, STONE[1]); R(5, 24, 9, 1, STONE[0]); R(226, 24, 9, 4, STONE[1]); R(226, 24, 9, 1, STONE[0]);
      rock(20, FLOOR, 16, 9, STONE); rock(33, FLOOR, 9, 5, STONE); rock(203, FLOOR, 17, 10, STONE); rock(194, FLOOR, 9, 5, STONE);
      [3, 9, 228, 233].forEach(function (v) { R(v, 29, 1, 9 + noise(v, 1) * 9, M[1]); R(v + 1, 29, 1, 5, M[2]); });
      flags(['#B4C0C5', '#A3B0B7', '#94A2AA'], '#7D8C95');
      [2, 44, 86, 152, 190, 222].forEach(function (v) { tuft(v, FLOOR, M); R(v - 2, FLOOR, 9, 1, M[1]); });
      return s;
    },
    // Night hunting ground: moon at the top left, moonlit ridges, glowing mushrooms.
    9: function () {
      var D = ['#3F5680', '#2C3E63', '#22304F'], s;
      sky('#22304F', [[34, '#263659'], [52, '#2B3D63']]);
      [[56, 24], [88, 5], [98, 13], [128, 7], [163, 4], [181, 9], [226, 6], [84, 30], [12, 22], [28, 34], [144, 26], [234, 34], [110, 38]].forEach(function (p, i) { dot(p[0], p[1], i % 3 ? '#8FA3C4' : '#DCE5F0'); });
      disc(71, 7, 6.3, '#D3DCD6'); disc(70, 6, 5.3, '#F1F1DD'); disc(74, 5, 5.3, '#22304F'); // crescent
      peaks([[34, 44, 1.6, 0], [92, 50, 1.9, 0], [150, 46, 1.7, 0], [214, 40, 1.6, 0]], ['#354A74', '#2D4069', '#2D4069']);
      hill(wave(65, 3, 80, 23), ['#40588A', '#32476F', '#2C3F64']);
      for (var i = 0; i < 25; i++) pine(i * 10 + noise(i, 7) * 6, 76, 10 + noise(i, 3) * 8, ['#3C537F', '#2E4269', '#283A5E'], ['#283A5E', '#283A5E']);
      hill(wave(75, 1.4, 10, 17), ['#4A6590', '#3A527B', '#334870']);
      for (i = 0; i < 40; i++) R(9 + Math.sin(i / 7) * 2 - i * 0.02, 42 + i, 3 + i / 12, 1, D[2]); // bare tree
      for (i = 0; i < 40; i++) dot(9 + Math.sin(i / 7) * 2 - i * 0.02, 42 + i, D[0]);
      [[12, 54, 1, 14], [9, 50, -1, 9], [11, 46, 1, 9], [18, 48, 1, 5]].forEach(function (b) { for (var k = 0; k < b[3]; k++) { dot(b[0] + b[2] * k, b[1] - k * 0.8, D[2]); dot(b[0] + b[2] * k, b[1] - k * 0.8 - 1, k % 3 ? D[2] : D[0]); } });
      pine(233, FLOOR, 42, D, [D[1], D[2]]); pine(218, FLOOR, 27, D, [D[1], D[2]]); rock(196, FLOOR, 15, 8, ['#6E88AD', '#4C648C', '#38507A']); rock(24, FLOOR, 12, 6, ['#6E88AD', '#4C648C', '#38507A']);
      grass(['#6E93A8', '#4B6A86', '#3C5874'], '#324A65');
      function shroom(x, h) { R(x, FLOOR - h, 2, h, '#B9CFD6'); R(x - 2, FLOOR - h - 2, 6, 2, '#7FD0D6'); R(x - 1, FLOOR - h - 3, 4, 1, '#B4ECEA'); dot(x + 3, FLOOR - h - 1, '#58A9BB'); }
      shroom(42, 4); shroom(47, 2); shroom(188, 3); shroom(212, 5);
      s = fx('bd-twinkle', 0, 0, W, 40, function () { [[104, 8], [150, 11], [196, 5], [212, 24], [50, 30], [20, 14]].forEach(function (p) { dot(p[0], p[1], '#FFFFFF'); dot(p[0] - 1, p[1], '#7D92B8'); dot(p[0] + 1, p[1], '#7D92B8'); dot(p[0], p[1] - 1, '#7D92B8'); dot(p[0], p[1] + 1, '#7D92B8'); }); });
      return s + halo('bd-glow', 213, 76, 6, '#8FE3E0', [[211, 74, 6, 9], [0, FLOOR, W, 9]]);
    },
    // Commander's terrace: balustrade and banners above the whole land.
    10: function () {
      var S = ['#FBF1DC', '#EBDCBF', '#D3BF9B'], V = ['#E9A98F', '#D98F78', '#BF7563'];
      sky('#FFF0CF', [[36, '#FFF4DB'], [52, '#FFF8E8']]);
      cloud(182, 12, 0.7, ['#FFFDF6', '#FBECCF']);
      peaks([[60, 42, 1.7, 4], [118, 48, 1.9, 2], [186, 40, 1.6, 4]], ['#F6DDB6', '#EFD0A5', '#EFD0A5', '#FFFAED']);
      hill(wave(60, 2.5, 10, 24), ['#EFDDAE', '#E6D19F', '#DAC390']);
      castle(142, 60, ['#FCF1DC', '#F0DFC2', '#DFCAA7'], ['#E9BBA0', '#DDA78D']);
      hill(wave(66, 2, 50, 20), ['#DDD6A0', '#D0CB92', '#C2BE85']);
      for (var i = 0; i < 9; i++) { var x = 34 + i * 20 + noise(i, 2) * 7; for (var j = 0; j < 7; j++) { R(x - j, 59 + j, j * 2 + 1, 1, '#E3C9A0'); R(x - j, 59 + j, j + 1, 1, '#FBF0DA'); } } // army tents
      R(0, 66, W, 3, S[1]); R(0, 66, W, 1, S[0]); R(0, 69, W, 1, S[2]); // balustrade
      for (x = 3; x < W; x += 9) { R(x, 70, 4, 8, S[1]); R(x - 1, 72, 6, 3, S[1]); R(x - 1, 72, 2, 3, S[0]); R(x, 70, 1, 8, S[0]); R(x + 3, 70, 1, 8, S[2]); dot(x + 4, 73, S[2]); }
      R(0, 78, W, 4, S[1]); R(0, 78, W, 1, S[0]); R(0, 81, W, 1, S[2]);
      [64, 122, 180].forEach(function (a) { R(a, 64, 8, 18, S[1]); R(a, 64, 2, 18, S[0]); R(a + 6, 64, 2, 18, S[2]); R(a - 1, 62, 10, 2, S[0]); });
      pillar(4, 0, FLOOR, 12, S); pillar(224, 0, FLOOR, 12, S); beam(0, 0, W, 4, ['#E8D3AE', '#D9C09A', '#C2A67F']);
      banner(18, 11, 13, 40, V, '#F5D48E'); banner(209, 4, 13, 47, V, '#F5D48E');
      flags(['#DCCB9F', '#CDBA8D', '#BDA97C'], '#A8946A');
      return fx('bd-drift', 78, 4, 27, 12, function () { cloud(3, 7, 0.7, ['#FFFDF6', '#FBECCF']); });
    },
    // Finale: sunrise over the same land as the opening, now seen from the top. Quiet sky for the last line.
    11: function () {
      var G = ['#D3DB93', '#B4C67D', '#96AE6B'];
      sky('#FFEFC9', [[42, '#FFF3D6'], [54, '#FFF9E6']]);
      disc(120, 60, 17, '#FFF9E6'); disc(120, 60, 13, '#FFFDF5');
      peaks([[34, 44, 1.6, 5], [78, 53, 1.8, 2], [164, 52, 1.8, 2], [208, 42, 1.6, 5]], ['#F7DDB4', '#F0CFA3', '#F0CFA3', '#FFFAED']);
      hill(function (x) { return 65 - Math.abs(x - 120) / 22 + Math.sin(x / 9); }, ['#F0E0AE', '#E7D39F', '#DBC590']);
      castle(178, 62, ['#FFF6E4', '#F3E3C7', '#E0CCA9'], ['#EBB59B', '#DD9F87']);
      hill(wave(70, 2, 30, 22), ['#DDDDA2', '#CDD092', '#BDC283']);
      for (var i = 0; i < 46; i++) if (Math.abs(i * 5.3 - 120) > 26) leaf(i * 5.3, 73 + noise(i, 2) * 2, 3.4, ['#D0D596', '#BBC584', '#A8B575']);
      for (i = 0; i < 18; i++) R(120 - 1 - i * 0.55 + Math.sin(i / 3) * 3, 64 + i, 3 + i * 1.1, 1, '#F5E6BC');
      pennant(6, FLOOR, 46, ['#F3C878', '#E5B25C', '#CB9546'], WOOD); pennant(20, FLOOR, 34, ['#A9CFE2', '#8CBAD3', '#729FBB'], WOOD); pennant(222, FLOOR, 46, ['#F3C878', '#E5B25C', '#CB9546'], WOOD); pennant(208, FLOOR, 34, ['#A9CFE2', '#8CBAD3', '#729FBB'], WOOD);
      bush(0, FLOOR, 6, G); bush(234, FLOOR, 6, G);
      grass(G, '#86A062');
      [30, 52, 74, 96, 150, 171, 190, 201].forEach(function (x, k) { flower(x, FLOOR + 1 + k % 3, k % 2 ? '#F2A98F' : '#FFFFFF', G); });
      return fx('bd-drift', 6, 10, 27, 12, function () { cloud(3, 7, 0.7, ['#FFFDF6', '#FBECCF']); });
    }
  };

  var cache = {};
  function markup(chapter) {
    var k = SCENES[chapter] ? chapter : 0;
    if (cache[k]) return cache[k];
    cv = layer(W, H + (k ? 0 : UP + DOWN), k ? 0 : UP);
    var extra = SCENES[k]();
    return (cache[k] = '<div class="backdrop" data-place="' + k + '" aria-hidden="true">' + svg(cv, H, 'left:0;top:0;width:100%;height:100%').replace('<svg', '<svg class="bd-base" preserveAspectRatio="none"') + extra + '</div>');
  }

  var api = { markup: markup, PLACES: SCENES };
  root.QuestBackdrop = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
