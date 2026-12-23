/* Shop slides for steps 1, 5, 7, 8, 9, 10 (step 6 has its own file).
   Facts: docs/brainstorm/2026-12-22-shop-basics.md, 2026-12-22-shop-advanced.md. Anything unverified says "앱에서 확인해요". */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PRICES = root.QuestPrices || require('../prices.js');

  // The price line comes from prices.js, so one product says the same thing in every shop.
  function it(id, icon, name, one, use, care) { var p = PRICES.of(id); return { id: id, icon: icon, name: name, one: one, use: use, fee: p[0], free: p[1], care: care }; }
  function lv(level, item, kind) { item.lv = level; if (kind) item.kind = kind; return item; }
  function shop(o) {
    return { id: 's' + String(o.ch).padStart(2, '0') + '-' + (o.id || 'shop'), chapter: o.ch, place: o.place, kind: 'shop', title: o.title, equipped: o.equipped, bag: o.bag === undefined ? 3 : o.bag,
      data: { tabs: o.tabs, look: o.look },
      beats: o.beats.map(function (b) { return { say: b[0], note: b[1], shop: { tab: b[2], pick: b[3], on: b[4] } }; }) };
  }

  root.QuestShops = { make: shop, item: it, lv: lv };
  if (node) module.exports = root.QuestShops;
})(typeof window !== 'undefined' ? window : globalThis);
