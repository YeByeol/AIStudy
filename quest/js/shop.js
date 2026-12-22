/* Shop slide. Each beat scripts a state; the presenter may also click items to answer a question.
   Clicks change only this slide's state: the next arrow key returns to the script.
   data.look (optional): mate = companion sprite, swap = the companion turns into the picked item,
   single = one item at a time, weight = bag cells per item (negative lightens the bag), base, load = gauge name (null hides it), on/off/badge = button words.
   data: { tabs: [{ name, items: [{ id, icon, name, one, use, free, care }] }] }
   beats[n].shop: { tab, pick, on: [ids] } */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var Status = root.QuestStatus || (node && require('./status.js'));
  // base 2: the conversation itself already weighs something.
  var LOOK = { mate: 'scribe', load: '가방', weight: 1, base: 2, on: '장착하기', off: '빼기', badge: '장착 중' };
  // How hard it is to start, easiest first. Shown beside the name so nobody feels they must install everything.
  var LEVELS = ['바로 써요', '설치가 필요해요', '개발자용'];
  function look(slide) { return Object.assign({}, LOOK, slide.data.look); }

  function items(slide) { return [].concat.apply([], slide.data.tabs.map(function (t) { return t.items; })); }
  function level(count, lk) { lk = lk || LOOK; return Math.max(1, Math.min(Status.CELLS, lk.base + Math.round(count * lk.weight))); }

  // Where the n-th equipped weapon sits: first one in hand, the rest pile up behind.
  function spot(n) {
    if (n === 0) return { x: 296, y: 470, s: 1 };
    var i = n - 1;
    return { x: 20 + (i % 4) * 112, y: 176 + Math.floor(i / 4) * 120, s: 0.72 };
  }

  // Pure step: what one click does to the state.
  function act(slide, st, cmd) {
    var next = { tab: st.tab, pick: st.pick, on: st.on.slice() };
    if (cmd.tab !== undefined) { next.tab = cmd.tab; next.pick = slide.data.tabs[cmd.tab].items[0].id; }
    if (cmd.pick) next.pick = cmd.pick;
    if (cmd.toggle) {
      var at = next.on.indexOf(cmd.toggle);
      if (at >= 0) next.on.splice(at, 1);
      else if (look(slide).single) next.on = [cmd.toggle];
      else next.on.push(cmd.toggle);
    }
    return next;
  }

  function html(s) {
    var R = root.QuestRender, all = items(s), lk = look(s);
    return '<div class="world">' + root.QuestBackdrop.markup(s.place) + '<div class="shop">' +
      '<div class="hold">' + (lk.load ? '<div class="load"><span>' + R.esc(lk.load) + '</span>' + Status.gauge() + '</div>' : '') +
      '<div class="mate" data-mate="">' + R.sprite(lk.mate, 11) + '</div>' +
      (lk.swap ? all.map(function (t) { return '<div class="mate" data-mate="' + t.id + '">' + R.sprite(t.icon, 13) + '</div>'; }).join('') : all.map(function (t) { return '<div class="held" data-id="' + t.id + '">' + R.sprite(t.icon, 6) + '</div>'; }).join('')) + '</div>' +
      '<div class="counter"><div class="shop-tabs" role="group" aria-label="상점 갈래">' + s.data.tabs.map(function (t, i) {
        return '<button type="button" data-tab="' + i + '">' + R.esc(t.name) + '</button>';
      }).join('') + '</div>' +
      s.data.tabs.map(function (t, i) {
        return '<div class="rack" data-rack="' + i + '">' + t.items.map(function (it) {
          return '<button type="button" data-pick="' + it.id + '">' + R.sprite(it.icon, 5) + '<span>' + R.esc(it.name) + '</span><em>' + R.esc(lk.badge) + '</em></button>';
        }).join('') + '</div>';
      }).join('') +
      all.map(function (it) {
        return '<section class="info" data-info="' + it.id + '"><h3>' + R.esc(it.name) + (it.lv ? '<small data-lv="' + LEVELS.indexOf(it.lv) + '">' + R.esc(it.lv) + '</small>' : '') + '</h3><p class="one">' + (it.kind ? '<i>' + R.esc(it.kind) + '</i>' : '') + R.rich(it.one) + '</p>' +
          '<dl><dt>이런 일에</dt><dd>' + R.rich(it.use) + '</dd><dt>무료로</dt><dd>' + R.rich(it.free) + '</dd><dt>조심할 점</dt><dd>' + R.rich(it.care) + '</dd></dl>' +
          '<button type="button" class="equip-btn" data-toggle="' + it.id + '"></button></section>';
      }).join('') + '</div></div></div>' + R.dialog(s);
  }

  function paint(el, slide, st) {
    var lk = look(slide);
    function each(sel, fn) { [].forEach.call(el.querySelectorAll(sel), fn); }
    each('[data-tab]', function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.tab) === st.tab)); });
    each('[data-rack]', function (r) { r.hidden = Number(r.dataset.rack) !== st.tab; });
    each('[data-pick]', function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.pick === st.pick));
      b.toggleAttribute('data-on', st.on.indexOf(b.dataset.pick) >= 0);
    });
    each('[data-info]', function (n) { n.hidden = n.dataset.info !== st.pick; });
    each('[data-toggle]', function (b) {
      var on = st.on.indexOf(b.dataset.toggle) >= 0;
      b.textContent = on ? lk.off : lk.on;
      b.toggleAttribute('data-on', on);
    });
    each('.held', function (h) {
      var n = st.on.indexOf(h.dataset.id), p = n >= 0 ? spot(n) : { x: 760, y: 300, s: 1 };
      h.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px) scale(' + p.s + ')';
      h.style.opacity = n >= 0 ? 1 : 0;
      h.style.transitionDelay = n > 0 ? Math.min(n * 60, 420) + 'ms' : '0ms';
    });
    var who = lk.swap && st.on.length ? st.on[0] : '';
    each('[data-mate]', function (m) { m.hidden = m.dataset.mate !== who; });
    var lv = level(st.on.length, lk), gauge = el.querySelector('.load');
    if (gauge) Status.fill(gauge, lv);
    // Only a real bag moves the bag in the top bar; gold and hidden gauges leave it alone.
    Status.setBag(lk.load === '가방' ? lv : Status.bagAt(slide, 0));
    el.querySelector('.shop').toggleAttribute('data-heavy', lv >= Status.HEAVY);
  }

  function onBeat(el, slide, beat) {
    var st = slide.beats[beat].shop;
    paint(el, slide, st);
    el.querySelector('.shop').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var d = b.dataset;
      st = act(slide, st, d.tab !== undefined ? { tab: Number(d.tab) } : d.pick ? { pick: d.pick } : { toggle: d.toggle });
      paint(el, slide, st);
      // After a mouse click, Space must advance the deck again, not press this button twice.
      if (e.detail > 0) root.document.getElementById('stage').focus({ preventScroll: true });
    };
  }

  var api = { act: act, items: items, level: level, look: look, LEVELS: LEVELS, spot: spot };
  root.QuestShop = api;
  if (root.QuestRender && root.document) root.QuestRender.addKind('shop', html, onBeat);
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
