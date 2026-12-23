/* Only for the deck: plays the game by itself until someone touches it, pressing Space the way a person would,
   and leaves out the screen shake when the computer asks for less motion. The game itself is as the AI made it. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) Phaser.Cameras.Scene2D.Camera.prototype.shake = function () { return this; };
  var id = 0;
  function press() { ['keydown', 'keyup'].forEach(function (n) { dispatchEvent(new KeyboardEvent(n, { key: ' ', code: 'Space', keyCode: 32, bubbles: true })); }); }
  function stop() { clearInterval(id); }
  function step() {
    var s = game.scene.getScene('wave');
    if (s.state === 'over') return stop();
    if (s.state === 'ready') return press();
    var near = s.waves.some(function (w) { var gap = (w.x - PLAYER_X) / s.speed; return gap > 0 && gap < .3; });
    if (near && s.y >= SEA_Y) press();
  }
  addEventListener('questplay', function () { stop(); id = setInterval(step, 30); });
  ['pointerdown', 'keydown'].forEach(function (n) { addEventListener(n, function (e) { if (e.isTrusted) stop(); }, true); });
})();
