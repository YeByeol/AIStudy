/* The game windows of part 1. Part 2 uses the tools window too, and base.js builds on the same frame.
   tools: one window per kind of tool (bag, skill, gear, agent, harness, orch), filled from tools-data.js.
     data: { win, jobs: [[text, [ids]]], hint, mate, jobsTitle, roomy: nine tools at most, shown with their sentence }
     beats[n].win: { tab, all, at: id under the pointer, on: [equipped ids], cmp: [ids side by side] }
     The pointer shows the description above it; once the tool is on, the description leaves.
   pack: the bag as a grid. data: { cols, rows, things: [{ id, w, h, text, pic, tone, big }] }, beats[n].win: { in: { id: [col, row] }, say, tone }
   hero: app on the left, model on the right. data: { apps, minds }, beats[n].win: { app, mind }
   Arrow keys follow the script. The mouse and Tab work too, and change only this slide until the next arrow key. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var TOOLS = root.QuestTools || (node && require('./tools-data.js'));
  var G = root.QuestGlyphs || (node && require('./glyphs.js'));
  var R = root.QuestRender || (node && require('./render.js'));
  var FEE = { free: '무료', freemium: '무료로 시작', paid: '유료' };
  var SLOTS = 10, W = 1828, TOP = -26, BOTTOM = 706, NARROW = 690;   // room for the description, in window pixels
  var esc = R.esc;

  function compares(win) { return TOOLS[win].rows.length > 0; }
  function find(win, id) {
    for (var t = 0; t < TOOLS[win].tabs.length; t++) {
      var hit = TOOLS[win].tabs[t].items.filter(function (i) { return i.id === id; })[0];
      if (hit) return { item: hit, tab: t, color: TOOLS[win].tabs[t].color };
    }
    return null;
  }
  function brief(name) { return name.replace(/\s*\((옛|Vercel|Codex|ChatGPT|OmO)[^)]*\)/, ''); }
  function tile(item, color, px) { return '<span class="tile" style="--c:' + color + '">' + G.svg(item.pic, px) + '</span>'; }
  function fee(item) { return '<span class="fee" data-fee="' + item.fee + '">' + FEE[item.fee] + '</span>'; }

  // ---------- state: one click, as a pure step ----------
  function act(win, st, cmd) {
    var n = { tab: st.tab, all: !!st.all, at: st.at || null, on: (st.on || []).slice(), cmp: (st.cmp || []).slice() };
    if (cmd.tab !== undefined) { n.tab = cmd.tab; n.at = null; }
    if (cmd.all) { n.all = !n.all; n.at = null; }
    if (cmd.at !== undefined) n.at = cmd.at;
    if (cmd.press) {
      var list = compares(win) ? n.cmp : n.on, i = list.indexOf(cmd.press);
      if (i >= 0) list.splice(i, 1);
      else { list.push(cmd.press); if (list.length > (compares(win) ? 2 : SLOTS)) list.shift(); }
      n.at = cmd.press;
    }
    return n;
  }
  // Every connection brought along takes room in the bag, so the blue orb follows what the presenter equips.
  function load(bag, extra) { return Math.max(0, Math.min(10, bag + extra * .8)); }
  // A job needs every entry of its list. An entry that is a list itself is met by any one of its tools.
  function done(job, on) { return job[1].every(function (id) { return [].concat(id).some(function (x) { return on.indexOf(x) >= 0; }); }); }

  // ---------- pieces ----------
  function card(item, color, mark) {
    return '<button type="button" data-id="' + item.id + '" data-mark="' + mark + '">' + tile(item, color, 88) + '<b>' + esc(brief(item.name)) + '</b>' + fee(item) + '<p>' + esc(item.one) + '</p></button>';
  }
  function cell(item, color, mark, roomy) {
    return '<button type="button" data-id="' + item.id + '" data-mark="' + mark + '">' + tile(item, color, roomy ? 80 : 60) + '<span><b>' + esc(brief(item.name)) + '</b>' + fee(item) + (roomy ? '<small>' + esc(item.one) + '</small>' : '') + '</span></button>';
  }
  function tip(item) {
    return '<div class="marks"><h4>' + esc(item.name) + '</h4>' + fee(item) + (item.kind ? '<span>' + esc(item.kind) + '</span>' : '') + (item.own ? '<span class="own">공식</span>' : '') + (item.up ? '<span class="up">요즘 뜨는</span>' : '') + (item.star ? '<span>GitHub 별 ' + esc(item.star) + '</span>' : '') + '</div>' +
      '<p class="one">' + esc(item.one) + '</p><dl><dt>만든 곳</dt><dd>' + esc(item.by) + '</dd><dt>이런 일에</dt><dd>“' + esc(item.use) + '”</dd>' + (item.free ? '<dt>요금</dt><dd>' + esc(item.free) + '</dd>' : '') + '<dt>조심할 점</dt><dd>' + esc(item.care) + '</dd></dl>';
  }
  function versus(win, ids) {
    var two = [0, 1].map(function (i) { return ids[i] ? find(win, ids[i]) : null; });
    var rows = [['하는 일', function (i) { return i.one; }]].concat(TOOLS[win].rows.map(function (r, k) { return [r, function (i) { return i.rows[k]; }]; }), [['요금', function (i) { return !i.free ? FEE[i.fee] : /^무료/.test(i.free) ? i.free : FEE[i.fee] + '. ' + i.free; }]]);
    return '<table class="versus"><colgroup><col><col><col></colgroup><thead><tr><th scope="col"><span class="sr-only">견줄 점</span></th>' + two.map(function (f) {
      return '<th scope="col">' + (f ? '<span style="fill:' + f.color + '">' + G.svg(f.item.pic, 48) + '</span>' + esc(brief(f.item.name)) : '<span class="none">하나를 골라 보세요</span>') + '</th>';
    }).join('') + '</tr></thead><tbody>' + rows.map(function (r) {
      return '<tr><th scope="row">' + esc(r[0]) + '</th>' + two.map(function (f) { return '<td>' + (f ? esc(r[1](f.item)) : '') + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table>';
  }

  function frame(cls, win, name, term, inner) {
    return '<div class="world hall"><div class="win ' + cls + '"' + (win ? ' data-win="' + win + '"' : '') + '><h2 class="plate">' + esc(name) + '<small>' + esc(term) + '</small></h2>' + inner + '</div></div>';
  }
  // Keep Markdown punctuation literal. R.rich would turn ** into bold text.
  function markdownHtml(s) {
    var d = s.data;
    function part(name) { return '<span data-piece="' + name + '">' + esc(d[name]) + '</span>'; }
    function mark(text, i) { return '<b class="md-sign" style="--sign:' + i + '">' + text + '</b>'; }
    function cue(name, text) { return '<span data-cue="' + name + '">' + text + '</span>'; }
    function heading(name, text) { return cue(name, mark('##', 1) + ' ' + text); }
    function item(name) { return cue(name, mark('-', 2)) + ' ' + part(name); }
    var raw = part('who') + '에게 보낼 ' + part('task') + '. ' + part('when') + ', ' +
      part('fee') + ' ' + part('amount') + '. ' + part('style') + '.';
    var lines = [
      cue('task', mark('#', 0)) + ' ' + part('task'),
      heading('who', '누구에게'), item('who'),
      heading('when', '무엇을'), item('when'),
      item('fee') + ' ' + cue('amount', mark('**', 3)) + part('amount') + cue('amount', mark('**', 3)),
      heading('style', '어떤 모양으로'), item('style')
    ];
    var legend = d.keys.map(function (key, i) {
      return '<div style="--sign:' + i + '"><dt><code aria-hidden="true">' + esc(key[0]) + '</code>' +
        '<span class="sr-only">' + esc(key[3]) + ' </span>' + esc(key[1]) + '</dt><dd>' + esc(key[2]) + '</dd></div>';
    }).join('');
    return frame('md-tip', '', '고수의 팁', '마크다운',
      '<section class="md-start"><h3>' + R.sprite('sheet', 2.5) + '한 문단으로 쓴 부탁</h3>' +
      '<p class="md-source">' + raw + '</p><dl aria-label="마크다운 기호">' + legend + '</dl></section>' +
      '<i class="md-arrow" aria-hidden="true"></i>' +
      '<section class="md-quest"><h3 class="sr-only">같은 부탁을 마크다운으로 정리한 예시</h3>' +
      R.sprite('flag', 3) + '<pre><code>' + lines.map(function (line) {
        return '<span class="md-row">' + line + '</span>';
      }).join('\n') + '</code></pre></section>') + R.dialog(s);
  }

  // Measure once in the scaled stage. The original remains readable while each
  // phrase travels to its new line. Leaving the slide removes its animations.
  function markdownBeat(el) {
    if (!el.animate || root.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = el.querySelector('.md-tip');
    var scale = box.getBoundingClientRect().width / box.offsetWidth;
    if (!scale) return;
    var moves = [].map.call(box.querySelectorAll('.md-quest [data-piece]'), function (to) {
      var from = box.querySelector('.md-source [data-piece="' + to.dataset.piece + '"]');
      var a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
      return { to: to, x: (a.left - b.left) / scale, y: (a.top - b.top) / scale };
    });
    var start = 950, gap = 455;
    box.style.setProperty('--mark-at', (start + moves.length * gap + 400) + 'ms');
    moves.forEach(function (m, i) {
      var delay = start + i * gap;
      var cues = box.querySelectorAll('[data-cue="' + m.to.dataset.piece + '"]');
      [].forEach.call(cues, function (cue) {
        cue.animate([{ opacity: 0 }, { opacity: 1 }], { delay: delay, duration: 220, fill: 'backwards' });
      });
      m.to.animate([
        { opacity: 0, transform: 'translate(' + m.x + 'px,' + m.y + 'px)' },
        { opacity: 1, transform: 'none' }
      ], { delay: delay, duration: 600, easing: 'cubic-bezier(.22,.8,.24,1)', fill: 'backwards' });
    });
  }

  function toolsHtml(s) {
    var d = s.data, t = TOOLS[d.win];
    return frame('tools', d.win, t.name, t.term, '<button type="button" class="more" data-all></button>' +
      '<div class="tabs2" role="group" aria-label="분야">' + t.tabs.map(function (x, i) { return '<button type="button" data-tab="' + i + '">' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="desk">' + (compares(d.win) ? '' : '<div class="mate2">' + R.sprite(d.mate || 'scribe', 10) + '</div><div class="belt"><h3>장착한 것</h3><ol>' + new Array(SLOTS + 1).join('<li></li>') + '</ol><p></p></div>' +
        '<div class="jobs"><h3>' + (d.jobsTitle || '여행 준비') + '</h3><ol>' + d.jobs.map(function (j) { return '<li><span>' + esc(j[0]) + '</span><em></em></li>'; }).join('') + '</ol></div>') + '</div>' +
      '<div class="shelf"></div><div class="wall"></div><div class="tip" role="status"></div><div class="pointer" aria-hidden="true">' + G.svg('hand', 84) + '</div>') + R.dialog(s);
  }

  // ---------- painting ----------
  function calm() { return !root.matchMedia || root.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function place(n, win) {   // box of a node in window pixels, free of the stage scale
    var x = 0, y = 0, w = n.offsetWidth, h = n.offsetHeight;
    for (; n && n !== win; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    return { x: x, y: y, w: w, h: h };
  }
  // Above the pointer first, then below, then beside it.
  function spot(b, w, h) {
    var x = Math.max(12, Math.min(W - w - 12, b.x + b.w / 2 - w / 2));
    if (b.y - h - 16 >= TOP) return { x: x, y: b.y - h - 16 };
    if (b.y + b.h + 16 + h <= BOTTOM) return { x: x, y: b.y + b.h + 16 };
    return { x: b.x + b.w + 20 + w <= W ? b.x + b.w + 20 : b.x - w - 20, y: Math.max(TOP, Math.min(BOTTOM - h, b.y + b.h / 2 - h / 2)) };
  }

  // A tool in the middle of the wall leaves less room on either side, so the description gets narrower there.
  // cards: the target is one card, so the description must fit beside it. Large targets are handled in panel.js.
  function settle(tipEl, b, cards) {
    tipEl.style.width = '';
    var p = spot(b, tipEl.offsetWidth, tipEl.offsetHeight);
    if (p.x >= 0 && p.x + tipEl.offsetWidth <= W) return p;
    var w = cards ? Math.min(NARROW, Math.max(b.x, W - b.x - b.w) - 32) : NARROW;
    tipEl.style.width = w + 'px';
    return spot(b, w, tipEl.offsetHeight);
  }

  function paint(box, slide, st, prev, move) {
    var d = slide.data, cmp = compares(d.win), t = TOOLS[d.win].tabs[st.tab], mine = cmp ? st.cmp : st.on, mark = cmp ? '비교' : '장착', tipEl = box.querySelector('.tip'), hand = box.querySelector('.pointer');
    function each(sel, fn) { [].forEach.call(box.querySelectorAll(sel), fn); }
    if (box.dataset.tab !== String(st.tab)) {
      box.dataset.tab = st.tab;
      box.querySelector('.shelf').innerHTML = t.items.slice(0, 3).map(function (i) { return card(i, t.color, mark); }).join('');
      box.querySelector('.wall').toggleAttribute('data-roomy', !!d.roomy);
      box.querySelector('.wall').innerHTML = t.items.map(function (i) { return cell(i, t.color, mark, d.roomy); }).join('');
    }
    box.toggleAttribute('data-all', !!st.all);
    each('[data-tab]', function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.tab) === st.tab)); });
    var more = box.querySelector('.more');
    more.textContent = st.all ? '돌아가기' : '모두 보기 ' + t.items.length + '개';
    more.setAttribute('aria-pressed', String(!!st.all));
    each('[data-id]', function (b) {
      var on = mine.indexOf(b.dataset.id) >= 0;
      b.setAttribute('aria-pressed', String(on)); b.toggleAttribute('data-on', on); b.toggleAttribute('data-at', b.dataset.id === st.at);
    });
    if (cmp) box.querySelector('.desk').innerHTML = versus(d.win, st.cmp);
    else {
      each('.belt li', function (li, i) {
        var f = st.on[i] && find(d.win, st.on[i]);
        li.toggleAttribute('data-full', !!f); li.style.fill = f ? f.color : ''; li.innerHTML = f ? G.svg(f.item.pic, 72) : '';
      });
      var names = st.on.map(function (id) { return brief(find(d.win, id).item.name); }), short = names.join(', ');
      box.querySelector('.belt p').textContent = !names.length ? d.hint || '아직 비어 있어요' : short.length < 34 ? short : names[names.length - 1] + ' 외 ' + (names.length - 1) + '개';
      each('.jobs li', function (li, i) {
        var ok = done(d.jobs[i], st.on), em = li.querySelector('em');
        if (li.hasAttribute('data-done') !== ok || !em.textContent) { li.toggleAttribute('data-done', ok); em.textContent = ok ? '됨' : '막힘'; }
      });
    }

    // Read every size first, then move things.
    var at = st.at && box.querySelector((st.all ? '.wall' : '.shelf') + ' [data-id="' + st.at + '"]');
    var show = !!at && (box.hasAttribute('data-mouse') || mine.indexOf(st.at) < 0);
    if (at) tipEl.innerHTML = tip(find(d.win, st.at).item);
    var b = at && place(at, box), p = show && settle(tipEl, b, true);
    var fresh = move && !cmp && prev ? st.on.filter(function (id) { return prev.on.indexOf(id) < 0; }) : [];
    var from = fresh.length === 1 && fresh[0] === st.at && !st.all && b, slot = from && place(box.querySelectorAll('.belt li')[st.on.indexOf(fresh[0])], box);
    if (p) tipEl.style.transform = 'translate(' + Math.round(p.x) + 'px,' + Math.round(p.y) + 'px)';
    tipEl.toggleAttribute('data-on', show);
    hand.style.opacity = at ? 1 : 0;
    if (at) hand.style.transform = 'translate(' + Math.round(b.x + b.w - 92) + 'px,' + Math.round(b.y + b.h - 44) + 'px)';   // on the corner, clear of the words
    hand.toggleAttribute('data-press', !!(move && at && mine.indexOf(st.at) >= 0 && prev && (cmp ? prev.cmp : prev.on).indexOf(st.at) < 0));
    if (from && !calm() && box.animate) fly(box, find(d.win, st.at), b, slot, box.querySelectorAll('.belt li')[st.on.indexOf(st.at)]);
  }
  // The picture leaves its card and lands in the slot.
  function fly(box, f, from, to, slot) {
    var n = root.document.createElement('div');
    n.className = 'fly'; n.style.fill = f.color; n.innerHTML = G.svg(f.item.pic, 88);
    box.appendChild(n);
    slot.firstChild.animate([{ opacity: 0 }, { opacity: 0, offset: .99 }, { opacity: 1 }], { duration: 460 });
    n.animate([{ transform: 'translate(' + (from.x + 30) + 'px,' + (from.y + 55) + 'px)' }, { transform: 'translate(' + (to.x + 14) + 'px,' + (to.y + 14) + 'px) scale(.82)' }], { duration: 460, easing: 'cubic-bezier(.3,0,.2,1)' }).onfinish = function () { n.remove(); };
  }

  function norm(w) { return { tab: w.tab || 0, all: !!w.all, at: w.at || null, on: w.on || [], cmp: w.cmp || [] }; }
  // After a mouse click, Space must turn the page again instead of pressing the same button.
  function backToStage(e) { if (e.detail > 0) root.document.getElementById('stage').focus({ preventScroll: true }); }

  function toolsBeat(el, slide, beat, prev) {
    var box = el.querySelector('.win'), st = norm(slide.beats[beat].win), was = prev === undefined ? null : norm(slide.beats[prev].win);
    // In part 3 a window holds apps and skills too, and only connections (MCP) stay in the bag.
    function links(on) { return !slide.data.heavy ? on.length : on.filter(function (id) { return /MCP/.test(find(slide.data.win, id).item.kind); }).length; }
    var script = links(st.on);
    function go(next) {
      var old = st; st = next;
      paint(box, slide, st, old, true);
      if (slide.data.win === 'gear' || slide.data.heavy) root.QuestHud.setContext(load(root.QuestStatus.bagAt(slide, beat), links(st.on) - script));
    }
    box.removeAttribute('data-mouse');
    paint(box, slide, st, was, was && beat === prev + 1);
    box.onclick = function (e) {
      e.stopPropagation();
      var b = e.target.closest('button');
      if (!b) return;
      if (e.detail > 0) box.setAttribute('data-mouse', '');
      go(act(slide.data.win, st, b.dataset.tab !== undefined ? { tab: Number(b.dataset.tab) } : b.dataset.id ? { press: b.dataset.id } : { all: true }));
      backToStage(e);
    };
    function over(e) {
      var b = e.target.closest('[data-id]'), id = b ? b.dataset.id : null;
      // The browser also fires a move when a new slide appears under a resting mouse. That one has no distance, so the script keeps its own pointer.
      if (e.type === 'mousemove') { if (!e.movementX && !e.movementY && !box.hasAttribute('data-mouse')) return; box.setAttribute('data-mouse', ''); }
      else if (!b || !b.matches(':focus-visible')) return;
      else box.setAttribute('data-mouse', '');
      if (id !== st.at) go(act(slide.data.win, st, { at: id }));
    }
    box.onmousemove = over;
    if (box._in) box.removeEventListener('focusin', box._in);
    box._in = over; box.addEventListener('focusin', over);
    box.onmouseleave = function () { if (st.at) go(act(slide.data.win, st, { at: null })); };
  }

  // ---------- the bag ----------
  var CELL = 98;
  function packHtml(s) {
    var d = s.data;
    return frame('packwin', '', '가방', '컨텍스트', '<p class="cap" style="left:40px;top:44px">가방<small>크기는 토큰 수로 재요</small></p><p class="cap" style="left:1186px;top:44px">창고<small>가방 밖, 장기 기억</small></p>' +
      '<div class="pack" style="left:40px;top:110px;width:' + d.cols * CELL + 'px;height:' + d.rows * CELL + 'px"></div><div class="pack" style="left:1186px;top:110px;width:' + 6 * CELL + 'px;height:' + 2 * CELL + 'px"></div>' +
      d.things.map(function (t) {
        return '<div class="thing" data-thing="' + t.id + '"' + (t.h > 1 ? ' data-tall' : '') + ' data-tone="' + (t.tone || 'ai') + '" style="width:' + t.w * CELL + 'px;height:' + t.h * CELL + 'px"><div>' + (t.pic ? G.svg(t.pic, t.h > 1 ? 84 : 60) : '') + '<span>' + R.rich(t.text) + '</span></div></div>';
      }).join('') + '<div class="advice" style="left:1186px;top:372px;width:588px;height:266px"></div>') + R.dialog(s);
  }
  function packBeat(el, slide, beat) {
    var w = slide.beats[beat].win, tip = el.querySelector('.advice');
    [].forEach.call(el.querySelectorAll('.thing'), function (n) {
      var p = w.in[n.dataset.thing];   // [col, row], or [col, row, 'store'] for the shelf outside the bag
      if (p) n.style.transform = 'translate(' + ((p[2] ? 1186 : 40) + p[0] * CELL) + 'px,' + (110 + p[1] * CELL) + 'px)';
      else if (!n.style.transform) n.style.transform = 'translate(560px,-260px)';
      n.style.opacity = p ? 1 : 0;
    });
    tip.innerHTML = R.rich(w.say); tip.dataset.tone = w.tone || '';
  }

  // ---------- app and model ----------
  function heroHtml(s) {
    var d = s.data;
    function pips(n) { return '<dd>' + [1, 2, 3].map(function (i) { return '<i' + (i <= n ? ' data-on' : '') + '></i>'; }).join('') + '</dd>'; }
    return frame('herowin', '', '캐릭터 선택', '앱과 모델', '<div class="apps"><p class="h3">1. 앱<small>누르는 화면</small></p>' + d.apps.map(function (a, i) { return '<button type="button" data-pick="app" data-n="' + i + '">' + R.sprite('phone', 4) + '<span>' + esc(a[0]) + '<small>' + esc(a[1]) + '</small></span></button>'; }).join('') + '</div>' +
      '<div class="hero2"><div class="body2">' + R.sprite('scribe', 15) + '</div><p></p></div>' +
      '<div class="minds"><p class="h3">2. 모델<small>생각하는 두뇌</small></p>' + d.minds.map(function (m, i) {
        return '<button type="button" data-pick="mind" data-n="' + i + '"><span><b>' + esc(m[0]) + '</b><span>' + esc(m[1]) + '</span></span><dl><dt>빠르기</dt>' + pips(m[2]) + '<dt>꼼꼼함</dt>' + pips(m[3]) + '</dl></button>';
      }).join('') + '</div><div class="pointer" aria-hidden="true">' + G.svg('hand', 84) + '</div>') + R.dialog(s);
  }
  function heroPaint(box, slide, w, hot) {
    var hand = box.querySelector('.pointer'), at = hot && box.querySelector('[data-pick="' + hot + '"][data-n="' + w[hot] + '"]'), b = at && place(at, box);
    [].forEach.call(box.querySelectorAll('[data-pick]'), function (n) { var on = w[n.dataset.pick] === Number(n.dataset.n); n.toggleAttribute('data-on', on); n.setAttribute('aria-pressed', String(on)); });
    box.querySelector('.hero2 svg').style.transform = 'scale(' + [.62, .8, 1][w.mind === undefined ? 1 : w.mind] + ')';
    box.querySelector('.hero2 p').textContent = w.app === undefined ? '누구와 떠날까요?' : slide.data.apps[w.app][0] + (w.mind === undefined ? '' : ', ' + slide.data.minds[w.mind][0]);
    hand.style.opacity = at ? 1 : 0;
    if (at) hand.style.transform = 'translate(' + (b.x + b.w * (hot === 'mind' ? .5 : .8)) + 'px,' + (b.y + b.h * .45) + 'px)';   // between the words and the bars
  }
  function heroBeat(el, slide, beat, prev) {
    var box = el.querySelector('.win'), w = Object.assign({}, slide.beats[beat].win), hot = w.at;
    box.removeAttribute('data-mouse');
    heroPaint(box, slide, w, hot);
    box.querySelector('.pointer').toggleAttribute('data-press', !!(hot && prev !== undefined && beat === prev + 1));
    box.onclick = function (e) {
      e.stopPropagation();
      var b = e.target.closest('[data-pick]');
      if (!b) return;
      box.setAttribute('data-mouse', '');
      w[b.dataset.pick] = Number(b.dataset.n);
      heroPaint(box, slide, w, b.dataset.pick);
      backToStage(e);
    };
  }

  var api = { frame: frame, place: place, backToStage: backToStage, act: act, find: find, compares: compares, spot: spot, settle: settle, load: load, done: done, versus: versus, tip: tip, SLOTS: SLOTS, FEE: FEE, W: W, TOP: TOP, BOTTOM: BOTTOM };
  root.QuestWindow = api;
  R.addKind('markdown', markdownHtml, markdownBeat);
  R.addKind('tools', toolsHtml, toolsBeat);
  R.addKind('pack', packHtml, packBeat);
  R.addKind('hero', heroHtml, heroBeat);
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
