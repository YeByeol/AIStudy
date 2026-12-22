/* Draws one slide. Kinds: title, map, play (world + dialogue box), terms, tools, rule, clear.
   renderSlide() builds the slide, setBeat() moves it to a beat (0-based, like the engine). */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  var K = root.QuestKit || (node && require('./kit.js'));
  var Sprites = root.QuestSprites || (node && require('./sprites.js'));
  var Backdrop = root.QuestBackdrop || (node && require('./backdrop.js'));
  var AppWin = root.QuestAppWin || (node && require('./appwin.js'));
  var STEPS = root.QuestSteps || (node && require('./steps-v3.js'));

  function esc(s) {
    return String(s === undefined ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Copy markup: **key phrase**, ~~struck~~, "|" = line break.
  function rich(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/~~(.+?)~~/g, '<s>$1</s>').replace(/\|/g, '<br>');
  }
  function plain(s) { return String(s || '').replace(/\*\*|~~/g, '').replace(/\|/g, ' '); }
  function sprite(name, scale) { return Sprites.spriteSvg(name, { scale: scale, label: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"'); }

  function actorHtml(a, i) {
    var tone = a.tone ? ' tone-' + a.tone : '';
    var cls = 'actor a-' + a.type + tone + (a.cls ? ' ' + a.cls : '');
    var style = a.w ? 'width:' + a.w + 'px;' : '';
    if (a.h) style += 'height:' + a.h + 'px;';
    var inner = '';
    if (a.type === 'sprite') inner = '<span class="flip"' + (a.flip ? ' data-flip' : '') + '>' + sprite(a.sprite, a.scale) + '</span>';
    else if (a.type === 'line') {
      var dx = a.x2 - a.x, dy = a.y2 - a.y;
      style += 'width:' + Math.round(Math.sqrt(dx * dx + dy * dy)) + 'px;';
      inner = '<i' + (a.arrow === false ? '' : ' data-arrow') + (a.dash ? ' data-dash' : '') + '></i>';
    } else if (a.type === 'say') inner = '<div class="bubble" style="--tail:' + (a.tail === undefined ? 60 : a.tail) + 'px"' + (a.tail === null ? ' data-no-tail' : '') + '>' + rich(a.text) + '</div>';
    else if (a.type === 'app') inner = AppWin.html(a.spec, rich);
    else if (a.text !== undefined) inner = rich(a.text);
    return '<div class="' + cls + '" data-i="' + i + '"' + (a.hot ? ' data-hot="' + [].concat(a.hot).join(' ') + '"' : '') + ' style="' + style + '">' + inner + '</div>';
  }

  function transformOf(a, st, hidden) {
    var y = st.y + (hidden && !st.past && !a.still ? (a.type === 'line' ? 0 : 26) : 0);
    var t = 'translate(' + st.x + 'px,' + y + 'px)';
    if (a.type === 'line') return t + ' rotate(' + Math.atan2(a.y2 - a.y, a.x2 - a.x) + 'rad) scaleX(' + (hidden && !st.past ? 0.02 : 1) + ')';
    if (st.r) t += ' rotate(' + st.r + 'deg)';
    return t + ' scale(' + st.s + ')';
  }

  function placeActors(el, slide, beat, prev, held) {
    var order = 0;
    slide.actors.forEach(function (a, i) {
      var node = el.querySelector('[data-i="' + i + '"]');
      var st = K.stateAt(a, beat + 1);
      var tf = transformOf(a, st, !st.vis), op = st.vis ? String(st.o) : '0';
      var changed = node.style.transform !== '' && (node.dataset.k !== tf + op);
      node.dataset.k = tf + op;
      // Forward steps read as one wave: what changes follows declaration order.
      node.style.transitionDelay = changed && prev !== undefined && beat > prev && st.vis ? held + Math.min(order++ * 90, 450) + 'ms' : '0ms';
      node.style.transform = tf;
      node.style.opacity = op;
      node.setAttribute('aria-hidden', st.vis ? 'false' : 'true');
      if (a.hop) node.classList.toggle('hop', st.vis && [].concat(a.hop).indexOf(beat + 1) >= 0);
    });
  }

  function chip(slide) {
    return slide.title ? '<p class="scene-title">' + esc(slide.title) + '</p>' : '';
  }

  var KINDS = {
    play: function (s) {
      return '<div class="world">' + Backdrop.markup(s.place === undefined ? s.chapter : s.place) + chip(s) + '<div class="actors">' + s.actors.map(actorHtml).join('') + '</div></div>' +
        dialog(s);
    }
  };

  var watchers = [];   // fn(el, slide, beat, prev) on every beat of every kind
  function onBeat(fn) { watchers.push(fn); }
  var hooks = {};   // kind -> fn(el, slide, beat, prev), for kinds added with addKind
  function addKind(name, markup, onBeat) { KINDS[name] = markup; if (onBeat) hooks[name] = onBeat; }
  function dialog(s) {
    return '<div class="dialog"><p class="line"></p><ol class="dots" aria-hidden="true">' + s.beats.map(function () { return '<li></li>'; }).join('') + '</ol></div>';
  }

  function html(slide, opts) { return KINDS[slide.kind](slide, opts || {}); }

  function setBeat(slide, beat, prev) {
    var el = root.document.getElementById('slide-root');
    // While a loud card covers the scene, the scene waits for it to leave.
    var held = 0;
    watchers.forEach(function (fn) { held = Math.max(held, fn(el, slide, beat, prev) || 0); });
    if (slide.actors) placeActors(el, slide, beat, prev, held);
    if (el.querySelector('.dialog')) {
      el.querySelector('.dialog .line').innerHTML = rich(slide.beats[beat].say);
      [].forEach.call(el.querySelectorAll('.dots li'), function (d, i) { d.toggleAttribute('data-on', i <= beat); });
    }
    [].forEach.call(el.querySelectorAll('[data-only]'), function (n) { n.toggleAttribute('data-off', Number(n.dataset.only) !== beat); });
    [].forEach.call(el.querySelectorAll('[data-from]'), function (n) { n.toggleAttribute('data-off', Number(n.dataset.from) > beat); });
    [].forEach.call(el.querySelectorAll('[data-until]'), function (n) { n.toggleAttribute('data-off', Number(n.dataset.until) < beat); });
    AppWin.setBeat(el, beat + 1);
    if (hooks[slide.kind]) hooks[slide.kind](el, slide, beat, prev, held);
    [].forEach.call(el.querySelectorAll('.tabs li'), function (n, i) { n.toggleAttribute('data-on', i === beat); });
  }

  function renderSlide(slide, beat, opts) {
    var el = root.document.getElementById('slide-root');
    el.innerHTML = html(slide, opts);
    el.setAttribute('data-kind', slide.kind);
    setBeat(slide, beat);
  }

  var api = { actors: function (s) { return s.actors.map(actorHtml).join(''); }, renderSlide: renderSlide, setBeat: setBeat, html: html, rich: rich, plain: plain, addKind: addKind, onBeat: onBeat, dialog: dialog, sprite: sprite, esc: esc };
  root.QuestRender = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
