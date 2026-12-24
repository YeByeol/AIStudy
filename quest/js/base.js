/* The HQ windows of part 2, built with panel.js.
   tour  look around the Orca window          { seen: [ids] }
   save  go back to a save point (Git)        { cur: save id }
   party build one request, see who works     { on: [phrases], crew: [AI per room] }
   watch what each room's sign asks of me     { rooms: { id: state }, open: room id }
   pick  three drafts side by side            { cur: draft id }
   pass  what the AI may do without asking    { cur: level id } */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var R = root.QuestRender || (node && require('./render.js'));
  var Panel = root.QuestPanel || (node && require('./panel.js'));
  var Backdrop = root.QuestBackdrop || (node && require('./backdrop.js'));
  var esc = R.esc, rich = R.rich, add = Panel.add, has = Panel.has, byId = Panel.byId, each = Panel.each, pressed = Panel.pressed, swap = Panel.swap;

  // ---------- the Orca window, redrawn, with places to look at ----------
  add('tour', {
    html: function (d) {
      return '<div class="t-app"><div class="cam">' + d.app + '</div>' + d.spots.map(function (s) {
        return '<button type="button" class="t-spot" data-id="' + s.id + '" aria-label="' + esc(s.name) + '" style="left:' + s.box[0] + 'px;top:' + s.box[1] + 'px;width:' + s.box[2] + 'px;height:' + s.box[3] + 'px"></button>';
      }).join('') + '</div><div class="t-list"><p class="h3">둘러볼 곳</p>' + d.spots.map(function (s) {
        return '<button type="button" class="t-row" data-id="' + s.id + '"><i></i>' + esc(s.name) + '<small>' + esc(s.where) + '</small></button>';
      }).join('') + '</div>';
    },
    paint: function (box, d, st) { each(box, '.t-row', function (b) { b.toggleAttribute('data-seen', has(st.seen, b.dataset.id)); }); },
    press: function () { return null; },
    tip: function (d, id) { return byId(d.spots, id); }
  });

  // ---------- save points ----------
  add('save', {
    html: function (d) {
      return '<div class="s-list"><p class="h3">저장 지점<small>눌러서 돌아가 보기</small></p>' + d.saves.map(function (s) {
        return '<button type="button" class="s-row" data-id="' + s.id + '"' + (s.now ? ' data-now' : '') + '>' + R.sprite(s.now ? 'sheet' : 'flag', 4) + '<span><b>' + esc(s.name) + '</b>' + esc(s.msg) + '</span><em>보는 중</em></button>';
      }).join('') + '</div><div class="s-page"><p class="h3">폴더 안 안내 페이지</p><div class="paper"></div></div>';
    },
    paint: function (box, d, st) {
      each(box, '.s-row', function (b) { pressed(b, b.dataset.id === st.cur); });
      swap(box.querySelector('.paper'), '<h3>' + esc(d.title) + '</h3><ol>' + byId(d.saves, st.cur).lines.map(function (l, i) { return '<li' + (l[1] ? ' data-tone="' + l[1] + '"' : '') + ' style="--d:' + i * 70 + 'ms">' + esc(l[0]) + '</li>'; }).join('') + '</ol>');
    },
    press: function (d, st, id) { st.cur = id; return st; },
    tip: function (d, id) { return byId(d.saves, id); }
  });

  // ---------- one request, one party ----------
  // How the work is spread, from the phrases in the request.
  function spread(on) { return !has(on, 'split') ? 'solo' : has(on, 'apart') ? 'rooms' : 'mess'; }
  function crewOf(d, st) { return has(st.on, 'who') ? st.crew : [0, 0, 0]; }
  function verdict(d, st) {
    if (!st.on.length) return d.says.none;
    var how = spread(st.on);
    if (how !== 'rooms') return d.says[how];
    return !has(st.on, 'who') ? d.says.same : !has(st.on, 'report') ? d.says.quiet : d.says.all;
  }
  add('party', {
    html: function (d) {
      return '<div class="p-words"><p class="h3">한 번에 적어 보낼 말</p>' + d.phrases.map(function (p) {
        return '<button type="button" class="p-word" data-id="' + p.id + '"><b>' + esc(p.name) + '</b><span>' + esc(p.text) + '</span></button>';
      }).join('') + '</div><div class="p-lead">' + R.sprite('tank', 5) + '<p><b>파티장 AI</b><span></span></p></div><div class="p-rooms">' + d.rooms.map(function (n, i) {
        return '<button type="button" class="den" data-id="room' + i + '"><span class="den-lit">' + Backdrop.markup(1) + '</span><span class="den-crew"></span><span class="den-name"></span></button>';
      }).join('') + '<b class="p-crash">덮어쓰기!</b></div><div class="advice"></div>';
    },
    paint: function (box, d, st) {
      var how = spread(st.on), crew = crewOf(d, st), v = verdict(d, st), rooms = box.querySelector('.p-rooms');
      each(box, '.p-word', function (b) { pressed(b, has(st.on, b.dataset.id)); });
      rooms.dataset.how = st.on.length ? how : 'none';
      each(box, '.den', function (b, i) {
        var who = d.crew[crew[i]], live = st.on.length && (how !== 'solo' || !i);
        b.disabled = how !== 'rooms';
        swap(b.querySelector('.den-crew'), !live ? '' : R.sprite(how === 'solo' ? 'tank' : who.sprite, 6));
        swap(b.querySelector('.den-name'), how === 'mess' ? (i ? '' : '<b>방 하나</b>셋이 함께') : how === 'solo' ? (i || !live ? '' : '<b>방 하나</b>파티장 혼자') : '<b>' + d.rooms[i] + '</b>' + who.who);
      });
      swap(box.querySelector('.p-lead span'), rich(!st.on.length ? '무엇을 도와줄까요?' : how === 'rooms' && has(st.on, 'report') ? '“셋을 비교해서 알려 줄게요.”' : how === 'solo' ? '“혼자 해 볼게요.”' : '“나눠 줄게요.”'));
      var a = box.querySelector('.advice'); swap(a, '<p>' + rich(v[0]) + '</p>'); a.dataset.tone = v[1];
    },
    press: function (d, st, id) {
      var room = /^room(\d)$/.exec(id), i;
      if (room) {
        if (!has(st.on, 'who')) st.on.push('who');
        else st.crew[room[1]] = (st.crew[room[1]] + 1) % d.crew.length;
        return st;
      }
      i = st.on.indexOf(id);
      if (i < 0) st.on.push(id); else st.on.splice(i, 1);
      return st;
    },
    tip: function (d, id, st) {
      var room = /^room(\d)$/.exec(id);
      if (!room) return byId(d.phrases, id);
      return { name: d.rooms[room[1]], mark: d.crew[crewOf(d, st)[room[1]]].who, one: '폴더가 따로 있는 방이에요', rows: [['누르면', '이 방을 맡을 AI가 바뀌어요'], ['조심할 점', '설치하고 로그인한 AI만 부를 수 있어요']] };
    },
    use: function (st) { return st.on.length ? { solo: 7, mess: 5, rooms: 5 }[spread(st.on)] : 8; }   // three at work empty the limit faster
  });

  // ---------- signs in the room list ----------
  // fix = at work again after I explained once more. It shows the same sign as busy.
  var NEXT = { busy: 'done', fix: 'done', ask: 'busy', done: 'seen', stop: 'fix' };
  function sign(s) { return s === 'fix' ? 'busy' : s; }
  var SIGN = { busy: '<i class="o-dot loop"></i>', ask: '<i class="w-ask">?</i>', done: '<i class="w-done"></i>', seen: '<i class="w-seen"></i>', stop: '<i class="w-stop"></i>' };
  add('watch', {
    html: function (d) {
      return '<div class="w-list"><p class="h3">방 목록<small></small></p>' + d.rooms.map(function (r) {
        return '<button type="button" class="w-room" data-id="' + r.id + '"><span class="w-sign"></span><span><b>' + esc(r.name) + '</b>' + esc(r.who) + '</span><em></em></button>';
      }).join('') + '</div><div class="w-chat"><p class="h3"></p><div class="w-lines"></div><div class="w-acts"><button type="button" class="w-act" data-id="act"></button><button type="button" class="w-act stop" data-id="stop">중지</button></div></div>';
    },
    paint: function (box, d, st) {
      var open = st.open && byId(d.rooms, st.open), now = open && st.rooms[open.id];
      each(box, '.w-room', function (b) {
        var s = sign(st.rooms[b.dataset.id]);
        pressed(b, b.dataset.id === st.open); b.dataset.sign = s;
        swap(b.querySelector('.w-sign'), SIGN[s]); b.querySelector('em').textContent = d.signs[s].label;
      });
      box.querySelector('.w-list small').textContent = '확인한 방 ' + d.rooms.filter(function (r) { return st.rooms[r.id] === 'seen'; }).length + ' / ' + d.rooms.length;
      swap(box.querySelector('.w-chat .h3'), open ? esc(open.name) + '<small>' + esc(open.who) + '</small>' : '어느 방부터 볼까요?');
      swap(box.querySelector('.w-lines'), open ? open.lines[now].map(function (l, i) { return '<p' + (l[1] ? ' data-who="me"' : '') + ' style="--d:' + i * 160 + 'ms">' + rich(l[0]) + '</p>'; }).join('') : '');
      var act = box.querySelector('[data-id="act"]');
      act.hidden = !open || now === 'seen'; act.textContent = open ? d.signs[sign(now)].act || '' : '';
      var halt = box.querySelector('[data-id="stop"]');
      halt.hidden = !now || (sign(now) !== 'busy' && now !== 'stop'); halt.disabled = now === 'stop';
    },
    press: function (d, st, id) {
      if (id === 'act') st.rooms[st.open] = NEXT[st.rooms[st.open]];
      else if (id === 'stop') st.rooms[st.open] = 'stop';
      else st.open = id;
      return st;
    },
    tip: function (d, id, st) {
      if (id === 'stop') return { name: '중지', one: '하던 일을 바로 멈춰요', rows: [['언제', '엉뚱한 길로 갈 때. 기다리면 사용 한도만 줄어요']] };
      var s = d.signs[sign(st.rooms[id === 'act' ? st.open : id])];
      return { name: s.label, mark: '신호', one: s.one, rows: s.rows };
    }
  });

  // ---------- three drafts side by side ----------
  add('pick', {
    html: function (d) {
      return '<table class="picks"><colgroup><col><col><col><col></colgroup><thead><tr><th scope="col"><span class="sr-only">볼 것</span></th>' + d.cols.map(function (c) {
        return '<th scope="col"><button type="button" class="k-col" data-id="' + c.id + '">' + R.sprite(c.sprite, 4) + '<span><b>' + esc(c.name) + '</b>' + esc(c.who) + '</span><em>고름</em></button></th>';
      }).join('') + '</tr></thead><tbody>' + d.rows.map(function (r) {
        return '<tr><th scope="row"><button type="button" class="k-row" data-id="' + r.id + '">' + esc(r.name) + '</button></th>' + r.cells.map(function (c, i) { return '<td data-col="' + d.cols[i].id + '" data-tone="' + (c[1] || '') + '">' + esc(c[0]) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table><div class="advice"></div>';
    },
    paint: function (box, d, st) {
      var v = st.cur ? byId(d.cols, st.cur).verdict : [d.hint, ''];
      each(box, '.k-col', function (b) { pressed(b, b.dataset.id === st.cur); });
      each(box, 'td', function (c) { c.toggleAttribute('data-cur', c.dataset.col === st.cur); });
      each(box, 'tbody tr', function (tr) { tr.toggleAttribute('data-row', tr.querySelector('button').dataset.id === (st.at || st.press)); });
      var a = box.querySelector('.advice'); swap(a, '<p>' + rich(v[0]) + '</p>'); a.dataset.tone = v[1];
    },
    press: function (d, st, id) { if (!byId(d.cols, id)) return null; st.cur = st.cur === id ? null : id; return st; },
    tip: function (d, id) { return byId(d.rows, id) || byId(d.cols, id); }
  });

  // ---------- what the AI may do alone ----------
  var DOOR = { ask: '나에게 물어요', review: '대신 봐 줘요', open: '그냥 지나가요' };
  // A 20 x 24 pixel gate: stone arch, dark way through, wooden leaf that slides up.
  var GATE = '<svg viewBox="0 0 20 24" width="240" height="288" shape-rendering="crispEdges" aria-hidden="true"><path fill="#0B0805" d="M4 4h12v20H4z"/><path fill="#3A3024" d="M4 20h12v4H4z"/>' +
    '<g class="leaf"><path fill="#7A5530" d="M4 4h12v20H4z"/><path fill="#5C3E22" d="M7 4h1v20H7zM12 4h1v20h-1z"/><path fill="#2B231A" d="M4 8h12v1H4zM4 18h12v1H4z"/><path fill="#D9A441" d="M13 13h1v2h-1z"/></g>' +
    '<path fill="#6B6257" d="M2 2h16v2H2zM2 4h2v20H2zM16 4h2v20h-2zM4 0h12v2H4z"/><path fill="#8D8374" d="M4 0h4v1H4zM2 2h5v1H2zM10 2h4v1h-4zM2 6h2v1H2zM16 9h2v1h-2zM2 14h2v1H2zM16 18h2v1h-2z"/></svg>';
  add('pass', {
    html: function (d) {
      return '<div class="d-list"><p class="h3">출입증<small>하나를 골라 보기</small></p>' + d.levels.map(function (l) {
        return '<button type="button" class="d-card" data-id="' + l.id + '"><b>' + esc(l.name) + '</b><span>' + esc(l.line) + '</span></button>';
      }).join('') + '</div><div class="d-gates"><p class="h3">AI가 가려는 곳</p>' + d.doors.map(function (n) {
        return '<div class="d-gate">' + GATE + '<span class="d-sign"></span><p><b>' + esc(n) + '</b><em></em></p></div>';
      }).join('') + '</div><p class="d-mine"><b>결제, 삭제, 남에게 보내기</b>이 셋은 AI에게 맡기지 않고 내가 직접 눌러요</p>';
    },
    paint: function (box, d, st) {
      var l = byId(d.levels, st.cur);
      each(box, '.d-card', function (b) { pressed(b, b.dataset.id === st.cur); });
      each(box, '.d-gate', function (g, i) {
        var s = l.doors[i];
        g.dataset.door = s; g.querySelector('em').textContent = DOOR[s];
        swap(g.querySelector('.d-sign'), s === 'open' ? R.sprite('scribe', 6) : s === 'review' ? R.sprite('tank', 5) : '<i>?</i>');
      });
    },
    press: function (d, st, id) { st.cur = id; return st; },
    tip: function (d, id) { return byId(d.levels, id); }
  });

  var api = { KINDS: Panel.KINDS, tipHtml: Panel.tipHtml, spread: spread, verdict: verdict, NEXT: NEXT };
  root.QuestBase = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
