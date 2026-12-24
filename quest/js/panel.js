/* What the windows of parts 2 and 3 have in common: the frame, the pointer and the description of part 1 (window.js).
   A window is one entry of KINDS. beats[n].win: { at: id the pointer explains, press: id it has just pressed, ...what that window remembers }
   A description opens above the pointer. A press shows its result instead, so the result is never covered. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var R = root.QuestRender || (node && require('./render.js'));
  var W = root.QuestWindow || (node && require('./window.js'));
  var G = root.QuestGlyphs || (node && require('./glyphs.js'));
  var esc = R.esc, rich = R.rich, KINDS = {};

  function has(list, x) { return (list || []).indexOf(x) >= 0; }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function byId(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
  function each(box, sel, fn) { [].forEach.call(box.querySelectorAll(sel), fn); }
  function pressed(b, on) { b.setAttribute('aria-pressed', String(!!on)); }
  function swap(el, html) { if (el._html !== html) { el._html = html; el.innerHTML = html; } }   // only what changed plays its entrance

  // t: { name, mark, one, rows: [[label, text]] }
  function tipHtml(t) {
    return '<div class="marks"><h4>' + esc(t.name) + '</h4>' + (t.mark ? '<span>' + esc(t.mark) + '</span>' : '') + '</div><p class="one">' + rich(t.one) + '</p>' +
      (t.rows ? '<dl>' + t.rows.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + rich(r[1]) + '</dd>'; }).join('') + '</dl>' : '');
  }

  // k: { html(data), paint(box, data, st), press(data, st, id) -> new state or null when a press only explains, tip(data, id, st) -> { name, mark, one, rows } or ready HTML, use(st) }
  function add(name, k) {
    KINDS[name] = k;
    R.addKind(name, function (s) {
      return W.frame('base ' + name + 'win', '', s.data.name, s.data.term, k.html(s.data) + '<div class="tip" role="status"></div><div class="pointer" aria-hidden="true">' + G.svg('hand', 84) + '</div>') + R.dialog(s);
    }, function (el, slide, beat, prev) {
      var box = el.querySelector('.win'), d = slide.data, st = copy(slide.beats[beat].win), anchor = null, quiet = null;
      box.removeAttribute('data-mouse');
      paint(prev !== undefined && beat === prev + 1);

      function paint(move) {
        var id = st.at || st.press, tipEl = box.querySelector('.tip'), hand = box.querySelector('.pointer');
        k.paint(box, d, st);
        each(box, '[data-id]', function (b) { b.toggleAttribute('data-at', b.dataset.id === id); });
        var at = id && (anchor || box.querySelector('[data-id="' + id + '"]:not([hidden])')), t = at && st.at && k.tip(d, id, st);
        if (t) tipEl.innerHTML = typeof t === 'string' ? t : tipHtml(t);
        var b = at && W.place(at, box), p = t && W.settle(tipEl, b);
        if (p && (p.x < 0 || p.x + tipEl.offsetWidth > box.clientWidth)) {   // a target as big as this one keeps the description inside itself
          tipEl.style.width = Math.min(920, b.w - 32) + 'px';
          p = { x: Math.max(12, Math.min(box.clientWidth - tipEl.offsetWidth - 12, b.x + (b.w - tipEl.offsetWidth) / 2)), y: b.y + b.h - tipEl.offsetHeight - 16 };
        }
        if (p) tipEl.style.transform = 'translate(' + Math.round(p.x) + 'px,' + Math.round(p.y) + 'px)';
        tipEl.toggleAttribute('data-on', !!t);
        hand.style.opacity = at ? 1 : 0;
        if (at) hand.style.transform = 'translate(' + Math.round(b.x + b.w - 92) + 'px,' + Math.round(b.y + b.h - 44) + 'px)';
        hand.toggleAttribute('data-press', !!(move && st.press));
      }
      function explain(id, b) {
        st.at = id; st.press = null; anchor = b;
        if (id && st.seen && !has(st.seen, id)) st.seen.push(id);
        paint(false);
      }
      box.onclick = function (e) {
        if (e.target.closest('[data-go-chapter]')) return;   // a door: the stage goes there
        e.stopPropagation();
        var b = e.target.closest('[data-id]');
        if (!b) return;
        if (e.detail > 0) box.setAttribute('data-mouse', '');
        var next = k.press(d, copy(st), b.dataset.id);
        if (!next) explain(b.dataset.id, b);
        else {
          st = next; st.at = st.press = null; anchor = null; quiet = b.dataset.id;   // the result stays in view until the pointer moves on
          paint(false);
          if (k.use) root.QuestHud.setUse(k.use(st));
        }
        W.backToStage(e);
      };
      function over(e) {
        var b = e.target.closest('[data-id]'), id = b ? b.dataset.id : null;
        // A new slide under a resting mouse also sends a move, one without distance. The script keeps its pointer then.
        if (e.type === 'mousemove') { if (!e.movementX && !e.movementY && !box.hasAttribute('data-mouse')) return; box.setAttribute('data-mouse', ''); }
        else if (!b || !b.matches(':focus-visible')) return;
        else box.setAttribute('data-mouse', '');
        if (id === quiet) return;
        quiet = null;
        if (id !== st.at || (b && b !== anchor)) explain(id, b);
      }
      box.onmousemove = over;
      if (box._in) box.removeEventListener('focusin', box._in);
      box._in = over; box.addEventListener('focusin', over);
      box.onmouseleave = function () { quiet = null; if (st.at) explain(null, null); };
    });
  }

  var api = { KINDS: KINDS, add: add, tipHtml: tipHtml, has: has, byId: byId, each: each, pressed: pressed, swap: swap };
  root.QuestPanel = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
