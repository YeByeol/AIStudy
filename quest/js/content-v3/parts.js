/* Shared scene builders for v3. Every step uses the same five scenes, so only words and props differ. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var K = root.QuestKit || require('../kit.js');

  function beats(say, note) { return say.map(function (s, i) { return { say: s, note: note[i] }; }); }
  function slide(o, id, kind, extra) {
    var s = { id: 's' + String(o.ch).padStart(2, '0') + '-' + id, chapter: o.ch, place: o.place, kind: kind, title: o.title || '', bag: o.bag === undefined ? 2 : o.bag };
    if (o.equipped !== undefined) s.equipped = o.equipped;
    if (o.use !== undefined) s.use = o.use;
    s.beats = beats(o.say, o.note);
    for (var k in extra) s[k] = extra[k];
    return s;
  }

  // A framed column: gear on top, name, result paper.
  function column(x, w, name, gear, lines, tone, on) {
    var out = [K.box(x, 40, w, 590, { on: on, cls: 'col', still: true })];
    gear.forEach(function (g, i) { out.push(K.item(g, x + w / 2 - gear.length * 80 + i * 160, 56, 6.5, { on: on })); });
    out.push(K.card('**' + name + '**', x + 10, 218, w - 20, { on: on, cls: 'bare center big' }));
    out.push(K.card(lines, x + 36, 314, w - 72, { on: on, tone: tone }));
    return out;
  }

  function lists() { return root.QuestFieldTerms || require('../field-terms.js'); }
  // The first words of one trade, from field-terms.js. Beat 1 the problem, one beat per word, then the result.
  // o.intro: [say, note, lead, key], o.outro: [say, note, key, sub]
  function terms(o) {
    var list = lists().field(o.field).terms.filter(function (t) { return t.feel && t.short; });
    return slide(Object.assign({}, o, {
      say: [o.intro[0]].concat(list.map(function (t) { return '“' + t.ask + '”'; }), o.outro[0]),
      note: [o.intro[1]].concat(list.map(function (t) { return t.note; }), o.outro[1])
    }), 'terms', 'field', { data: { field: o.field, terms: list.map(function (t) { return t.term; }),
      words: [[[o.intro[2], 'lead'], [o.intro[3], 'key mid']]].concat(list.map(function (t) {
        return [['“' + t.feel + '”', 'lead'], [t.term, 'key' + (t.term.length > 3 ? ' sm' : '')], [t.short, 'sub']];
      }), [[[o.outro[2], 'key mid'], [o.outro[3], 'sub']]]) } });
  }

  // Professional terms, each with its own moving picture (demos.js). Same beats as terms().
  // o.pick: the terms in order. o.versus: { term: other term } puts two pictures side by side.
  // o.intro: [say, note, lead, key, demo], o.outro: [say, note, key, sub, demo]
  function jargon(o) {
    var f = lists().field(o.field), vs = o.versus || {};
    function find(name) { return f.terms.filter(function (t) { return t.term === name; })[0]; }
    var list = o.pick.map(find);
    // Two lines never fit at full size, however short they are.
    function size(t) { var l = (t.show || t.term).split('|'), n = Math.max.apply(null, l.map(function (x) { return x.replace(/ /g, '').length; })); return n > 5 ? ' xs' : n > 4 || l.length > 1 ? ' md' : n > 3 ? ' sm' : ''; }
    return slide(Object.assign({}, o, {
      say: [o.intro[0]].concat(list.map(function (t) { return '“' + t.ask + '”'; }), o.outro[0]),
      note: [o.intro[1]].concat(list.map(function (t) { return t.note; }), o.outro[1])
    }), o.id, 'jargon', { data: { field: o.field, terms: o.pick,
      demos: [[[o.intro[4]]]].concat(list.map(function (t) { return (vs[t.term] ? [[find(vs[t.term]).demo, vs[t.term]]] : []).concat([[t.demo, t.term]]); }), [[[o.outro[4]]]]),
      words: [[[o.intro[2], 'lead'], [o.intro[3], 'key mid']]].concat(list.map(function (t) {
        return [[t.read || t.en, 'lead'], [t.show || t.term, 'key' + size(t)], [t.short, 'sub']];
      }), [[[o.outro[2], 'key mid'], [o.outro[3], 'sub']]]) } });
  }

  var P = {
    beats: beats, slide: slide, column: column, terms: terms, jargon: jargon,
    // Scene 1. Beat 1 question, beat 2 one-line answer, then o.extra (on: 3+).
    ask: function (o) {
      return slide(o, 'ask', 'play', { actors: [
        K.who(o.ai ? 'scribe' : 'friend', 300, 13, { on: [1, 2] }), K.tag(o.ai ? 'AI 동료' : '친구', 300, { on: [1, 2], tone: o.ai ? 'ai' : undefined }),
        K.who('player', 1620, 13, { on: [1, 2], flip: true }), K.tag('나', 1620, { on: [1, 2], tone: 'me' }),
        K.say(o.q, 90, 320, 540, { on: [1, 2], tail: 170, tone: o.ai ? 'ai' : undefined }),
        K.say(o.me, 1390, 320, 420, { on: [1, 1], tone: 'me', tail: 200 }),
        K.card('**' + o.term + '**', 510, 372, 900, { on: [2, 2], cls: 'finale center bare' + (o.place === 9 ? ' on-night' : '') }),
        K.card(o.def, 560, 510, 800, { on: [2, 2], cls: 'big center', tone: 'ai' })
      ].concat(o.extra || []) });
    },
    // A game window (window.js). o.win: one state per beat; data: what the window holds.
    window: function (o, id, kind, data) {
      var s = slide(o, id, kind, { data: data });
      s.beats.forEach(function (b, i) { b.win = o.win[i]; });
      return s;
    },
    // Workshops: a vague request gets clearer, one part per beat. o.vague, o.parts: [{ id, key, text, q, why, more } x 3]
    order: function (o) {
      var on = [], win = [{ on: [] }].concat(o.parts.map(function (x) { on = on.concat(x.id); return { on: on, press: x.id }; }));
      return P.window(Object.assign({ win: win }, o), 'words', 'ask', { name: '부탁창', term: '프롬프트', heading: o.heading, vague: o.vague, parts: o.parts });
    },
    // Workshops: from an idea to something finished, one step per beat. o.name: the piece, o.preview: its pictures (previews.js), o.stops: five steps
    road: function (o) {
      return P.window(Object.assign({ win: o.stops.map(function (x, i) { return i ? { cur: i, press: 's' + i } : { cur: 0 }; }) }, o), 'road', 'road', { name: '제작창', term: o.name, preview: o.preview, stops: o.stops });
    },
    // Workshops: the tools of one trade (world-tools.js). o.tools: the window, o.jobs, o.mate, o.hint
    tools: function (o) {
      return P.window(o, 'tools', 'tools', { win: o.tools, jobs: o.jobs, jobsTitle: o.jobsTitle || '할 수 있는 일', mate: o.mate, hint: o.hint, roomy: true, heavy: true });
    },
    // Scene 4. Three columns, one per beat. o.cols: [name, gear, lines, tone]
    pair: function (o) {
      return slide(o, 'pair', 'play', { actors: [].concat.apply([], o.cols.map(function (c, i) { return column(80 + i * 610, 540, c[0], c[1], c[2], c[3], i + 1); })) });
    },
    // Scene 5a.
    need: function (o) {
      return slide(o, 'need', 'need', { data: { yes: o.yes, no: o.no, heads: o.heads, tips: [['잘 쓰는 법', o.tips[0]], ['아끼는 법', o.tips[1]]] } });
    }
  };

  // Registers a chapter for the browser and for node.
  P.register = function (n, slides) {
    (root.QuestContentChapters = root.QuestContentChapters || [])[n] = slides;
    return slides;
  };

  root.QuestParts = P;
  if (node) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
