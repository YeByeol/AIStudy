/* "나에게 필요할까?" sheet: when you need it, when you do not, how to use it well. */
(function (root) {
  'use strict';
  var R = root.QuestRender;
  if (!R) return;
  function list(a) { return '<ul>' + a.map(function (t) { return '<li>' + R.rich(t) + '</li>'; }).join('') + '</ul>'; }
  R.addKind('need', function (s) {
    var together = s.beats.length === 1;
    var d = s.data, STEPS = root.QuestSteps, heads = d.heads || ['이럴 때 필요해요', '이러면 없어도 돼요'];
    return '<div class="sheet need"><h2>' + R.esc(s.title) + '</h2><div class="cols">' +
      '<div class="yes" data-from="0"><h3>' + R.esc(heads[0]) + '</h3>' + list(d.yes) + '</div>' +
      '<div class="no" data-from="' + (together ? 0 : 1) + '"><h3>' + R.esc(heads[1]) + '</h3>' + list(d.no) + '</div></div>' +
      // Until the tips come: this step's own picture. Part 3 has no numbered path, so friends weigh it up there.
      (together ? '' : '<div class="cast" data-until="1" aria-hidden="true">' + (STEPS.anyOrder ? ['friend', 'player', 'scribe'] : [STEPS[s.chapter - 1].icon]).map(function (n) { return R.sprite(n, 9); }).join('') + '</div>') +
      '<div class="tips" data-from="' + (together ? 0 : 2) + '"><h3>고수의 공략</h3><dl>' + d.tips.map(function (t) { return '<dt>' + R.esc(t[0]) + '</dt><dd>' + R.rich(t[1]) + '</dd>'; }).join('') + '</dl></div></div>';
  });

  // List sheets. rows: [situation, [gear], what to do]; gear is step numbers; `per` rows appear on each beat.
  R.addKind('finder', function (s) {
    var d = s.data, STEPS = root.QuestSteps;
    return '<div class="sheet finder' + (d.wide ? ' wide' : '') + '"><h2>' + R.esc(s.title) + '</h2><ol>' + d.rows.map(function (r, i) {
      return '<li data-from="' + Math.floor(i / d.per) + '"><strong>' + R.esc(r[0]) + '</strong><span class="gear">' + r[1].map(function (n) {
        var t = STEPS[n - 1];
        return '<span>' + R.sprite(t.icon, 3) + '<em>' + R.esc(t.tool || t.short || t.term) + '</em></span>';
      }).join('') + '</span><span class="do">' + R.esc(r[2]) + '</span></li>';
    }).join('') + '</ol></div>';
  });
  // One app, several jobs. cols: [step number, name]; rows: [app, [word per column]]; focus per beat: { rows: [i] } or { heads: true }.
  R.addKind('roles', function (s) {
    var d = s.data, STEPS = root.QuestSteps;
    return '<div class="world roles"><p class="scene-title">' + R.esc(s.title) + '</p><table><thead><tr><th scope="col"><span class="sr-only">앱</span></th>' + d.cols.map(function (c) {
      return '<th scope="col">' + R.sprite(STEPS[c[0] - 1].icon, 2.5) + '<span>' + R.esc(c[1]) + '</span></th>';
    }).join('') + '</tr></thead><tbody>' + d.rows.map(function (r) {
      return '<tr><th scope="row">' + R.esc(r[0]) + '</th>' + r[1].map(function (w) { return '<td>' + (w ? '<b>' + R.esc(w) + '</b>' : '') + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>' + R.dialog(s);
  }, function (el, s, beat) {
    var f = s.data.focus[beat] || {}, box = el.querySelector('.roles');
    box.toggleAttribute('data-heads', !!f.heads);
    box.toggleAttribute('data-focus', !!f.rows);
    [].forEach.call(el.querySelectorAll('tbody tr'), function (tr, i) { tr.toggleAttribute('data-now', !!f.rows && f.rows.indexOf(i) >= 0); });
  });
})(typeof window !== 'undefined' ? window : globalThis);
