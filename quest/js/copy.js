/* Copy buttons on the pages people take home. The text is in data-copy and also shown right before the button. */
(function (root) {
  'use strict';
  var doc = root.document;
  // Clipboard needs https or a local page; the text box way covers the rest.
  function copy(text) {
    if (root.navigator.clipboard && root.isSecureContext) return root.navigator.clipboard.writeText(text).catch(function () { return oldCopy(text); });
    return oldCopy(text);
  }
  function oldCopy(text) {
    var back = doc.activeElement, box = doc.createElement('textarea'), ok = false;
    box.value = text;
    box.style.cssText = 'position:fixed;top:0;opacity:0';
    doc.body.appendChild(box);
    box.select();
    try { ok = doc.execCommand('copy'); } catch (e) { /* reported below */ }
    box.remove();
    if (back && back.focus) back.focus({ preventScroll: true });
    return ok ? Promise.resolve() : Promise.reject(new Error('copy'));
  }
  root.QuestCopy = function (b, status) {
    b.dataset.label = b.dataset.label || b.textContent;
    function show(short, long) {
      b.textContent = short;
      status.textContent = long;
      clearTimeout(b.timer);
      b.timer = setTimeout(function () { b.textContent = b.dataset.label; status.textContent = ''; }, 2000);
    }
    copy(b.dataset.copy).then(function () { show('복사됨', '문장을 복사했어요.'); }, function () {
      root.getSelection().selectAllChildren(b.previousElementSibling);
      show('직접 복사', '자동으로 복사하지 못했어요. 문장을 선택해 두었으니 직접 복사해 주세요.');
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
