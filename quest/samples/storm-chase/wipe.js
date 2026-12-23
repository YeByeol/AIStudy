/* Made for the deck: the finished film with the grey model of the same moment under it. The handle wipes between the two.
   data-play="sweep" moves the handle by itself, cut by cut. */
(function () {
  var box = document.querySelector('.film'), film = box.querySelector('.done'), grey = box.querySelector('.grey'), bar = box.querySelector('input'), stop = box.querySelector('button');
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, sweep = box.dataset.play === 'sweep', used = false;
  function put(v) { bar.value = v; box.style.setProperty('--at', v + '%'); }
  function align() { if (Math.abs(grey.currentTime - film.currentTime) > .08) grey.currentTime = Math.min(film.currentTime, grey.duration || 0); }
  function both(on) { [film, grey].forEach(function (v) { if (on) v.play(); else v.pause(); }); align(); box.classList.toggle('off', !on); }
  film.addEventListener('timeupdate', align); film.addEventListener('seeked', align);
  film.addEventListener('ended', function () { film.currentTime = grey.currentTime = 0; both(true); });
  bar.addEventListener('input', function () { used = true; put(bar.value); });
  stop.addEventListener('click', function () { both(film.paused); });
  if (sweep) film.addEventListener('timeupdate', function () {   // each cut opens as the grey model and turns into the film
    if (used || calm) return;
    var cut = film.duration / Math.round(film.duration / 4), k = (film.currentTime % cut) / cut;
    put(Math.round(100 * Math.max(0, Math.min(1, (.62 - k) / .36))));
  });
  put(calm && sweep ? 50 : sweep ? 100 : 0);
  if (calm) { film.currentTime = grey.currentTime = 2.6; box.classList.add('off'); }
  else { film.addEventListener('canplay', function () { both(true); }, { once: true }); }
})();
