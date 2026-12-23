/* The only line added to a sample page when the deck shows it: lets the deck scroll or work the page it holds,
   and hands the deck's own keys back so a click inside the page never leaves the presenter stuck.
   Opened by itself, the page behaves exactly as the AI made it. */
(function () {
  if (parent === window) return;
  var run = 0, timers = [], calm = matchMedia('(prefers-reduced-motion: reduce)');
  function rest() { run++; timers.splice(0).forEach(clearTimeout); }
  function real(e) { if (!e.isTrusted) return; rest(); parent.postMessage({ questTouch: 1 }, '*'); }
  addEventListener('pointerdown', real, true);
  addEventListener('wheel', real, { passive: true });
  addEventListener('keydown', function (e) {
    if (!e.isTrusted || e.ctrlKey || e.metaKey || e.altKey || !/^(ArrowRight|ArrowLeft|PageDown|PageUp)$/.test(e.key)) return;
    e.preventDefault(); e.stopImmediatePropagation(); parent.postMessage({ questKey: e.key }, '*');
  }, true);

  function scroll(y, ms) {
    var me = ++run, end = document.documentElement.scrollHeight - innerHeight, from = scrollY, to = end * y, t0 = performance.now();
    if (!ms || calm.matches) return scrollTo({ top: to, behavior: 'instant' });
    requestAnimationFrame(function step(t) {
      if (me !== run) return;
      var k = Math.min(1, (t - t0) / ms), s = k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k);
      scrollTo({ top: from + (to - from) * s, behavior: 'instant' });
      if (k < 1) requestAnimationFrame(step);
    });
  }
  // One step of a replay: ['click', selector], ['type', selector, words], ['see', selector] (scrolls to it), ['key', key name], ['press', x, y] (0..1 of the page), ['play']
  function act(a) {
    var e = /^(click|type|see)$/.test(a[0]) && document.querySelector(a[1]);
    if (a[0] === 'click' && e) { e.scrollIntoView({ block: 'nearest' }); e.click(); }
    if (a[0] === 'type' && e) { e.value = a[2]; e.dispatchEvent(new Event('input', { bubbles: true })); }
    if (a[0] === 'see' && e) scroll(Math.max(0, Math.min(1, (scrollY + e.getBoundingClientRect().bottom + 24 - innerHeight) / (document.documentElement.scrollHeight - innerHeight || 1))), 900);
    if (a[0] === 'press') {
      var x = innerWidth * a[1], y = innerHeight * a[2], on = document.elementFromPoint(x, y) || document.body;
      ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach(function (n) {
        on.dispatchEvent(new (/^p/.test(n) ? PointerEvent : MouseEvent)(n, { bubbles: true, cancelable: true, clientX: x, clientY: y, isPrimary: true }));
      });
    }
    if (a[0] === 'play') dispatchEvent(new Event('questplay'));
    if (a[0] === 'key') ['keydown', 'keyup'].forEach(function (n) { dispatchEvent(new KeyboardEvent(n, { key: a[1], code: a[1] === ' ' ? 'Space' : a[1], keyCode: a[1] === ' ' ? 32 : 0, bubbles: true })); });
  }
  addEventListener('message', function (e) {
    var d = e.data;
    if (e.source !== parent || !d) return;
    if (typeof d.questScroll === 'number') scroll(d.questScroll, d.ms || 0);
    if (Array.isArray(d.questDo)) { rest(); d.questDo.forEach(function (s) { timers.push(setTimeout(act, s[0], s.slice(1))); }); }
  });
})();
