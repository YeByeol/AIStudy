/* Joins every chapter file into QuestContent.slides, in chapter order.
   Browser: chapter files (loaded first) register into window.QuestContentChapters[n].
   Node: require every sNN-*.js file of part 1. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports && typeof require === 'function';

  if (node) {
    var path = require('path'), dir = path.join(__dirname, 'content-v3');
    require('fs').readdirSync(dir).filter(function (f) { return /^s\d\d-.*\.js$/.test(f); }).sort()
      .forEach(function (f) { require(path.join(dir, f)); });
  }

  var slides = (root.QuestContentChapters || []).reduce(function (all, ch) { return all.concat(ch || []); }, []);

  // 'say' is the line on screen; 'caption' is the same line without copy markup
  // (screen reader and presenter window).
  slides.forEach(function (s) {
    (s.beats || []).forEach(function (b) { b.caption = String(b.say || '').replace(/\*\*|~~/g, '').replace(/\|/g, ' '); });
  });

  root.QuestContent = { slides: slides };
  if (node) module.exports = root.QuestContent;
})(typeof window !== 'undefined' ? window : globalThis);
