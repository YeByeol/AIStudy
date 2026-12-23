/* Made for the deck: three films of the same moment, laid on each other: the real-looking one, the Blender one, the grey model.
   The handle uncovers what is underneath. A button shows one film whole, and the lit button is the film that fills most of the picture. data-play="sweep" shows all three by itself, cut by cut. */
(function () {
  var box = document.querySelector('.film'), real = box.querySelector('.real'), under = [].slice.call(box.querySelectorAll('.blend, .grey')), grey = box.querySelector('.grey');
  var bar = box.querySelector('input'), stop = box.querySelector('.stop'), picks = [].slice.call(box.querySelectorAll('p button')), pick = 1;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, sweep = box.dataset.play === 'sweep', tick = 0;
  function put(a, b) { box.style.setProperty('--a', a + '%'); box.style.setProperty('--b', b + '%'); }
  function show() { put(pick === 1 ? bar.value : 0, pick === 2 ? bar.value : 0); picks.forEach(function (b, i) { b.setAttribute('aria-pressed', i === (bar.value > 50 ? pick : 0)); }); }
  function align() { under.forEach(function (v) { if (Math.abs(v.currentTime - real.currentTime) > .08) v.currentTime = Math.min(real.currentTime, v.duration || 0); }); }
  function all(on) { [real].concat(under).forEach(function (v) { if (on) v.play(); else v.pause(); }); align(); box.classList.toggle('off', !on); if (on && sweep) step(); }
  function step() {   // every cut opens as the grey model when there is one, turns into the Blender picture, then into the real-looking film
    var cut = (real.duration || 12) / 3, k = (real.currentTime % cut) / cut;
    if (grey) put(ramp(k, .46, .66), ramp(k, .14, .34)); else put(ramp(k, .2, .5), 0);
    cancelAnimationFrame(tick);
    if (!real.paused || !real.currentTime) tick = requestAnimationFrame(step);
  }
  function ramp(k, from, to) { return Math.round(1000 * Math.max(0, Math.min(1, (to - k) / (to - from)))) / 10; }
  real.addEventListener('timeupdate', align); real.addEventListener('seeked', align);
  real.addEventListener('ended', function () { real.currentTime = 0; align(); all(true); });
  stop.addEventListener('click', function () { all(real.paused); });
  if (bar) bar.addEventListener('input', function () { box.classList.remove('glide'); show(); });
  picks.forEach(function (b, i) { b.addEventListener('click', function () { if (i) pick = i; bar.value = i ? 100 : 0; box.classList.add('glide'); show(); }); });
  if (!sweep) show(); else put(calm ? (grey ? 66 : 50) : 100, grey ? (calm ? 33 : 100) : 0);
  if (calm) { real.currentTime = 6.2; align(); box.classList.add('off'); }
  else real.addEventListener('canplay', function () { all(true); }, { once: true });
})();
