/* Who and what stands on the beach of cine-set.js: the friends, and the film crew's gear.
   A person is a tree of joints; pose(p, name, t) bends them. Gear lives on layer 1, which only the outside view sees. */
(function (root) {
  'use strict';
  var T = root.THREE, S = root.QuestCineSet;
  if (!T || !S) return;
  var Bake = S.Bake, MAT = S.MAT, PI = Math.PI;

  function joint(parent, x, y, z) { var g = new T.Group(); g.position.set(x, y, z); parent.add(g); return g; }
  function cap(r1, r2, h) { // a limb from y = 0 down to y = -h
    var pts = [], i;
    for (i = 0; i <= 6; i++) { var a = i / 6 * PI / 2; pts.push(new T.Vector2(Math.sin(a) * r2, -h - Math.cos(a) * r2)); }
    for (i = 0; i <= 6; i++) { var b = i / 6 * PI / 2; pts.push(new T.Vector2(Math.cos(b) * r1, Math.sin(b) * r1)); }
    return new T.LatheGeometry(pts, 20);
  }
  function lathe(list) { return new T.LatheGeometry(new T.CatmullRomCurve3(list.map(function (p) { return new T.Vector3(p[0], p[1], 0); })).getPoints(28).map(function (v) { return new T.Vector2(Math.max(0, v.x), v.y); }), 32); }
  function ball(r, d) { return new T.SphereGeometry(r, d || 28, (d || 28) * .75 | 0); }

  // A lock of hair: thick at the root, thin at the tip, curving along three points.
  function lock(b, color, p0, p1, p2, r, flat) {
    var q = new T.QuadraticBezierCurve3(new T.Vector3().fromArray(p0), new T.Vector3().fromArray(p1), new T.Vector3().fromArray(p2)), g = new T.TubeGeometry(q, 12, r, 10), pos = g.attributes.position, c = new T.Vector3(), v = new T.Vector3();
    for (var i = 0; i <= 12; i++) { q.getPoint(i / 12, c); var k = Math.sin(Math.min(1, .28 + i / 12 * .8) * PI) * .9 + .1; if (i > 10) k *= (12 - i) * .45 + .05; for (var j = 0; j <= 10; j++) { var n = i * 11 + j; v.fromBufferAttribute(pos, n).sub(c).multiplyScalar(k); v.z *= flat || 1; v.add(c); pos.setXYZ(n, v.x, v.y, v.z); } }
    g.computeVertexNormals();
    b.add(g, color);
  }

  function hair(b, style, c, c2) {
    var i, a;
    var dome = new T.SphereGeometry(.207, 36, 22, 0, 2 * PI, 0, PI * .56);
    b.add(dome, c, [0, 1.425 - 1.4, -.014], [-.34, 0, 0], [1.03, 1.06, 1.06]);
    if (style === 'bob' || style === 'long') {
      var low = style === 'long' ? -.34 : -.15;
      for (i = 0; i < 15; i++) { a = PI * .54 + i / 14 * PI * 1.92 - PI * .5; var x = Math.cos(a) * .185, z = -Math.sin(a) * .18 - .02; if (z > .09) continue; lock(b, i % 3 ? c : c2, [x * .8, .1, z * .8], [x * 1.22, -.02, z * 1.2], [x * 1.08, low - (i % 2) * .015, z * 1.08 - .01], .062); }
      for (i = 0; i < 6; i++) { var u = i / 5 * 2 - 1; lock(b, i % 2 ? c : c2, [u * .06, .2, .1], [u * .15, .165, .2], [u * .155, .055 + Math.abs(u) * .012, .178 - Math.abs(u) * .055], .046, .8); }
    } else {
      // Short and wind-blown.
      [[-.02, .215, .06, -.13, .19, .19, -.15, .065, .14], [.02, .22, .06, -.05, .21, .215, -.085, .085, .188], [.03, .222, .05, .035, .215, .22, -.012, .082, .2], [.04, .22, .05, .11, .205, .2, .068, .08, .19], [.06, .21, .03, .185, .17, .155, .148, .05, .135]].forEach(function (p, k) { lock(b, k % 2 ? c : c2, p.slice(0, 3), p.slice(3, 6), p.slice(6), .052, .85); });
      for (i = 0; i < 12; i++) { a = i / 12 * PI * 1.3 - PI * .15; var X = Math.cos(a) * .19, Z = -Math.sin(a) * .185 - .02; lock(b, i % 3 ? c : c2, [X * .75, .13, Z * .75], [X * 1.18, .06, Z * 1.18], [X * 1.1, -.075 - (i % 2) * .025, Z * 1.13], .056); }
      [[0, .2, -.03, .03, .285, -.02, .1, .275, .03], [-.05, .2, -.06, -.07, .28, -.07, -.13, .262, -.05], [.02, .19, -.1, .05, .262, -.14, .1, .235, -.2], [-.03, .19, -.1, -.05, .25, -.16, -.03, .2, -.24]].forEach(function (p, k) { lock(b, k % 2 ? c2 : c, p.slice(0, 3), p.slice(3, 6), p.slice(6), .045); });
    }
    if (style === 'cap') { b.add(new T.SphereGeometry(.226, 32, 16, 0, 2 * PI, 0, PI / 2), '#2B3642', [0, .055, -.012], [-.08, 0, 0], [1, .94, 1.03]).add(new T.CylinderGeometry(.15, .16, .016, 32, 1, false, -PI / 2, PI), '#2B3642', [0, .068, .165], [.12, 0, 0], [1, 1, 1.05]); }
  }

  var LOOK = {
    hero:  { hair: ['#7A4A2B', '#8F5A35'], style: 'short', skin: '#F7CDA6', top: '#F3E6CB', trim: '#E9A93A', scarf: '#F2B441', legs: '#3F5F96', shoes: '#7A4A2B', bag: '#B8752E', jacket: true },
    mate:  { hair: ['#2C2B3A', '#3A3A4E'], style: 'bob', skin: '#F9D5B4', top: '#4FA3CB', trim: '#F7F4EC', legs: '#EADFC8', shoes: '#C4503C' },
    mint:  { hair: ['#B5652F', '#C9783B'], style: 'long', skin: '#F6CBA2', top: '#7DBE8B', trim: '#F7F4EC', legs: '#4B5A78', shoes: '#F7F4EC' },
    red:   { hair: ['#33291F', '#43372B'], style: 'short', skin: '#E3AC7F', top: '#DE5F49', trim: '#F7F4EC', legs: '#55606E', shoes: '#2F3A44', scarf: '#F7F4EC' },
    crew:  { hair: ['#2A2A30', '#36363E'], style: 'cap', skin: '#EFBE95', top: '#3A4754', trim: '#F2B441', legs: '#2F3843', shoes: '#1F262D' }
  };

  function person(name) {
    var o = LOOK[name], p = { root: new T.Group() }, b;
    p.hips = joint(p.root, 0, .76, 0);
    p.body = joint(p.hips, 0, 0, 0);

    // Jacket, collar, belt.
    b = new Bake();
    b.add(lathe([[0, -.13], [.172, -.13], [.186, -.09], [.17, .06], [.17, .2], [.18, .31], [.166, .39], [.115, .452], [.066, .482], [.055, .53]]), o.top, null, null, [1, 1, .78]);
    b.add(new T.TorusGeometry(.183, .019, 10, 40), o.jacket ? o.trim : o.top, [0, -.115, 0], [PI / 2, 0, 0], [1, .8, 1]);
    b.add(new T.CylinderGeometry(.056, .062, .12, 20), o.skin, [0, .5, .004]);
    if (o.jacket) { b.add(new T.CapsuleGeometry(.007, .4, 4, 8), '#C98B3C', [0, .15, .139], [.03, 0, 0]); [-1, 1].forEach(function (s) { b.add(new T.RoundedBoxGeometry(.088, .078, .02, 3, .008), '#E8D6B4', [s * .092, .03, .127], [0, s * .42, 0]).add(ball(.008, 10), '#C98B3C', [s * .094, .05, .14]); }); }
    else { b.add(new T.TorusGeometry(.072, .016, 10, 32), o.trim, [0, .478, .004], [PI / 2 + .12, 0, 0], [1, .86, 1]); b.add(new T.TorusGeometry(.193, .012, 8, 40), o.trim, [0, .19, 0], [PI / 2, 0, 0], [1, .77, 1.6]); }
    if (o.scarf) {
      b.add(new T.TorusGeometry(.088, .042, 14, 36), o.scarf, [0, .487, .008], [PI / 2 + .16, 0, 0], [1.02, .92, 1.05]).add(new T.TorusGeometry(.079, .034, 14, 36), o.scarf, [0, .522, .002], [PI / 2 - .1, .12, 0]);
      b.add(ball(.044, 18), o.scarf, [.052, .458, .098], null, [1, .9, .8]);
    }
    if (o.bag) {
      b.add(new T.RoundedBoxGeometry(.27, .33, .13, 5, .05), o.bag, [0, .2, -.2]).add(new T.RoundedBoxGeometry(.285, .12, .145, 5, .045), '#CE8A3C', [0, .325, -.2]).add(new T.RoundedBoxGeometry(.17, .13, .05, 4, .022), '#A5661F', [0, .12, -.275]);
      [-1, 1].forEach(function (s) { b.add(new T.TubeGeometry(new T.CatmullRomCurve3([[.1, .36, -.15], [.108, .428, -.05], [.108, .405, .068], [.112, .3, .128], [.128, .17, .124], [.166, .07, .05], [.15, .05, -.12]].map(function (v) { return new T.Vector3(v[0] * s, v[1], v[2]); })), 36, .0155, 8), '#8A5320', null, null, [1, 1, 1]); });
      b.add(new T.CylinderGeometry(.052, .052, .33, 20), '#E7644C', [0, .43, -.2], [0, 0, PI / 2]);
    }
    p.body.add(b.mesh(MAT.soft));
    if (o.scarf) { p.tail = joint(p.body, .06, .45, .115); b = new Bake(); b.add(new T.CapsuleGeometry(.032, .17, 6, 14), o.scarf, [0, -.1, 0], null, [1.15, 1, .42]).add(new T.CapsuleGeometry(.033, .012, 4, 14), '#D9962C', [0, -.16, 0], null, [1.16, 1, .45]); p.tail.add(b.mesh(MAT.soft)); }

    // Head: round, a little narrow at the chin.
    p.head = joint(p.body, 0, .53, .006);
    var skull = new T.Group(); skull.position.y = .128; p.head.add(skull);
    b = new Bake();
    var h = new T.SphereGeometry(.186, 44, 32), q = h.attributes.position, i;
    for (i = 0; i < q.count; i++) { var y = q.getY(i) / .186, k = y < 0 ? 1 - y * y * .2 : 1; q.setXYZ(i, q.getX(i) * k, q.getY(i) * (y < 0 ? 1.0 : 1.06), q.getZ(i) * (y < 0 ? 1 - y * y * .06 : 1)); }
    h.computeVertexNormals();
    b.add(h, o.skin, null, null, 1, function (c, x, yy, z) { // rosy cheeks
      var d = Math.hypot(Math.abs(x) - .098, yy + .044, (z - .15) * .6); c.lerp(new T.Color('#F08A6E'), Math.max(0, 1 - d / .052) * .5); });
    b.add(ball(.0165, 16), o.skin, [0, -.022, .186], null, [1, .85, .9], function (c) { c.lerp(new T.Color('#EE9A78'), .35); });
    [-1, 1].forEach(function (s) { b.add(ball(.04, 18), o.skin, [s * .186, -.012, -.004], [0, s * .3, 0], [.5, 1, .8]).add(ball(.022, 12), '#EE9F7E', [s * .199, -.012, .008], null, [.4, 1, .8]); });
    skull.add(b.mesh(MAT.soft));
    b = new Bake(); hair(b, o.style, o.hair[0], o.hair[1]);
    var hm = b.mesh(new T.MeshStandardMaterial({ vertexColors: true, roughness: .58, side: T.DoubleSide })); skull.add(hm);
    // Eyes, brows, mouth. The eyes are one joint so that they can blink.
    p.eyes = joint(skull, 0, .012, 0);
    b = new Bake();
    [-1, 1].forEach(function (s) {
      b.add(ball(.027, 36), '#2A1A17', [s * .066, 0, .1655], [0, s * .34, 0], [.86, 1.18, .42]).add(ball(.021, 36), o.hair[0] === '#7A4A2B' ? '#8A5530' : '#5E4636', [s * .0665, -.007, .1705], [0, s * .34, 0], [.86, 1.02, .42]).add(ball(.0118, 28), '#1A1012', [s * .067, -.001, .1794], [0, s * .34, 0], [.92, 1.15, .22]);
      b.add(ball(.0078, 20), '#FFFFFF', [s * .066 - .007, .0125, .1832], [0, s * .34, 0], [1, 1.1, .12]).add(ball(.0038, 14), '#FFFFFF', [s * .066 + .008, -.011, .1825], [0, s * .34, 0], [1, 1, .12]);
      b.add(new T.TorusGeometry(.0275, .0042, 8, 24, PI * .86), '#2A1A17', [s * .066, .0055, .1665], [-.06, s * .34, .22], [.93, 1.12, 1]);
    });
    var eye = b.mesh(new T.MeshStandardMaterial({ vertexColors: true, roughness: .2 })); eye.castShadow = false; p.eyes.add(eye);
    b = new Bake();
    [-1, 1].forEach(function (s) { b.add(new T.CapsuleGeometry(.0058, .036, 4, 10), o.hair[0], [s * .067, .064, .1715], [0, s * .34, PI / 2 - s * .16]); });
    b.add(new T.TorusGeometry(.031, .0052, 8, 24, PI * .8), '#A3432F', [0, -.047, .1725], [.16, 0, PI * 1.1], [1, .8, 1]);
    var mouth = b.mesh(MAT.soft); mouth.castShadow = false; skull.add(mouth);

    // Arms and legs.
    p.arm = []; p.fore = []; p.leg = []; p.shin = [];
    [-1, 1].forEach(function (s, n) {
      p.arm[n] = joint(p.body, s * .172, .368, 0);
      b = new Bake(); b.add(cap(.059, .045, .225), o.top); p.arm[n].add(b.mesh(MAT.soft));
      p.fore[n] = joint(p.arm[n], 0, -.225, 0);
      b = new Bake(); b.add(cap(.047, .044, .17), o.top).add(new T.TorusGeometry(.043, .012, 8, 24), o.trim, [0, -.192, 0], [PI / 2, 0, 0]);
      b.add(ball(.043, 18), o.skin, [0, -.245, .004], null, [.8, 1.12, .95]).add(new T.CapsuleGeometry(.0125, .03, 4, 10), o.skin, [-s * .012, -.236, .038], [.5, 0, 0]); p.fore[n].add(b.mesh(MAT.soft));
      p.leg[n] = joint(p.hips, s * .09, -.055, 0);
      b = new Bake(); b.add(cap(.082, .067, .32), o.legs); p.leg[n].add(b.mesh(MAT.soft));
      p.shin[n] = joint(p.leg[n], 0, -.32, 0);
      b = new Bake(); b.add(cap(.069, .058, .24), o.legs).add(new T.CylinderGeometry(.066, .07, .12, 24), o.shoes, [0, -.275, 0]).add(new T.SphereGeometry(.074, 24, 14, 0, 2 * PI, 0, PI / 2), o.shoes, [0, -.376, .035], null, [.95, 1.12, 1.62]).add(new T.CylinderGeometry(.074, .074, .022, 28), '#F3E9D2', [0, -.376, .035], null, [.98, 1, 1.66]); p.shin[n].add(b.mesh(MAT.soft));
    });
    return p;
  }

  function swing(j, x, z, y) { j.rotation.set(x || 0, y || 0, z || 0); }
  // Poses. t is time in seconds; a walker's t is how far it has gone.
  function pose(p, name, t, off) {
    var a = t * 1 + (off || 0), br = Math.sin(a * 1.7) * .012, n;
    p.hips.position.set(0, .76, 0); p.hips.rotation.set(0, 0, 0); p.body.rotation.set(0, 0, 0); p.head.rotation.set(0, 0, 0);
    if (name === 'walk' || name === 'run') {
      var run = name === 'run', w = t * (run ? 3.4 : 4.3), A = run ? .85 : .52;
      p.hips.position.y = .745 + Math.abs(Math.cos(w)) * (run ? .06 : .022) - (run ? .02 : 0);
      p.body.rotation.set(run ? .2 : .05, Math.sin(w) * .09, 0); p.head.rotation.set(run ? -.12 : 0, -Math.sin(w) * .06, 0);
      [0, 1].forEach(function (i) { var s = i ? 1 : -1, f = Math.sin(w) * s; swing(p.leg[i], -f * A); swing(p.shin[i], .12 + Math.max(0, Math.cos(w) * s) * (run ? 1.5 : .85)); swing(p.arm[i], f * A * .95, s * .13); swing(p.fore[i], run ? -1.45 : -.35 - Math.max(0, -f) * .3); });
    } else if (name === 'sit') {
      p.hips.position.y = .15; p.body.rotation.x = -.07 + br; p.head.rotation.set(.1 + Math.sin(a * .8) * .06, Math.sin(a * .45) * .4, 0);
      swing(p.leg[0], -1.78, -.2); swing(p.leg[1], -1.95, .22); swing(p.shin[0], 1.35); swing(p.shin[1], 1.75);
      swing(p.arm[0], -.72, -.12); swing(p.arm[1], -.8 + Math.sin(a * 1.1) * .1, .14); swing(p.fore[0], -.75); swing(p.fore[1], -.95 + Math.sin(a * 1.9) * .18);
    } else if (name === 'film') { // standing behind a camera
      p.body.rotation.x = .1 + br; p.head.rotation.x = .06; swing(p.arm[0], -.95, -.16); swing(p.arm[1], -.95, .16); swing(p.fore[0], -.75, .25); swing(p.fore[1], -.75, -.25); swing(p.leg[0], -.16, -.07); swing(p.leg[1], .14, .07); swing(p.shin[0], .1); swing(p.shin[1], .06);
    } else {
      p.hips.rotation.set(0, -.1, .045); p.hips.position.x = -.016; p.body.rotation.set(br, .16, -.075); p.head.rotation.set(-.02 + Math.sin(a * .9) * .02, -.05 + Math.sin(a * .5) * .08, .07);
      swing(p.leg[0], .02, -.085, .1); swing(p.leg[1], -.17, .03, .3); swing(p.shin[0], .02); swing(p.shin[1], .24);
      swing(p.arm[0], .1 + br, -.24, .3); swing(p.fore[0], -.42, .12); swing(p.arm[1], .02 - br, .22, -.3); swing(p.fore[1], -.5, -.14);
      if (name === 'strap') { swing(p.arm[1], -.42, .3); swing(p.fore[1], -2.05, -.5); }
      if (name === 'wave') { swing(p.arm[1], .1, 2.55 + Math.sin(a * 6) * .1); swing(p.fore[1], -.25, .3 + Math.sin(a * 6) * .38); }
      if (name === 'hold') { swing(p.arm[1], -2.2, .12); swing(p.fore[1], -.5); p.head.rotation.x = -.38; }
      if (name === 'talk') { swing(p.arm[1], -.45 + Math.sin(a * 2.1) * .12, .2); swing(p.fore[1], -1.15 + Math.sin(a * 3) * .25); }
    }
    n = (a * .29) % 1; p.eyes.scale.y = n > .965 && !api.awake ? .12 : 1;
    if (p.tail) p.tail.rotation.set(-.1 + Math.sin(a * 2.3) * .08 + (name === 'walk' ? .15 : 0), 0, .1 + Math.sin(a * 1.6) * .1);
  }

  /* ---------- gear ---------- */
  function onLayer1(o) { o.traverse(function (x) { x.layers.set(1); }); return o; }
  function filmCamera() {
    var b = new Bake(), g = new T.Group();
    b.add(new T.RoundedBoxGeometry(.2, .24, .36, 4, .03), '#2C3640', [0, 0, .12]).add(new T.CylinderGeometry(.075, .075, .2, 32), '#141A20', [0, .01, -.15], [PI / 2, 0, 0]).add(new T.CylinderGeometry(.09, .09, .05, 32), '#F2B441', [0, .01, -.12], [PI / 2, 0, 0]).add(new T.CylinderGeometry(.098, .088, .09, 32), '#1D252D', [0, .01, -.27], [PI / 2, 0, 0]);
    b.add(new T.CylinderGeometry(.078, .078, .01, 32), '#6FB8E8', [0, .01, -.318], [PI / 2, 0, 0]).add(new T.RoundedBoxGeometry(.3, .22, .02, 3, .008), '#1D252D', [0, .015, -.235]);
    b.add(new T.CylinderGeometry(.115, .115, .075, 36), '#3A4754', [0, .235, .02], [0, 0, PI / 2]).add(new T.CylinderGeometry(.115, .115, .075, 36), '#3A4754', [0, .235, .25], [0, 0, PI / 2]).add(new T.CylinderGeometry(.04, .04, .09, 20), '#F2B441', [0, .235, .02], [0, 0, PI / 2]).add(new T.CylinderGeometry(.04, .04, .09, 20), '#F2B441', [0, .235, .25], [0, 0, PI / 2]);
    b.add(new T.RoundedBoxGeometry(.02, .13, .2, 3, .008), '#1D252D', [-.17, .06, .16], [0, .25, 0]).add(new T.BoxGeometry(.006, .1, .16), '#7FD6E8', [-.184, .06, .163], [0, .25, 0]).add(ball(.016, 14), '#E5563B', [.07, .125, -.03]);
    g.add(b.mesh(MAT.shiny)); g.scale.setScalar(1.25);
    return g;
  }
  function bar(b, c, p, q, r) { var u = new T.Vector3().fromArray(p), v = new T.Vector3().fromArray(q), d = v.clone().sub(u), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.clone().normalize())); b.add(new T.CylinderGeometry(r, r, d.length(), 10), c, u.add(v).multiplyScalar(.5).toArray(), [e.x, e.y, e.z]); }
  var DARK = '#2C3640', GOLD = '#F2B441', STEEL = '#8FA0AC';
  var GEAR = {
    // Three legs under the camera; h is the height of the lens.
    tripod: function (h) { var b = new Bake(); for (var i = 0; i < 3; i++) { var a = i * 2.094 + .52; bar(b, DARK, [0, h - .3, 0], [Math.cos(a) * h * .42, .02, Math.sin(a) * h * .42], .022); bar(b, STEEL, [Math.cos(a) * h * .16, h * .55, Math.sin(a) * h * .16], [Math.cos(a) * h * .3, h * .24, Math.sin(a) * h * .3], .027); } b.add(new T.CylinderGeometry(.06, .075, .16, 20), GOLD, [0, h - .25, 0]); return b.mesh(MAT.shiny); },
    cart: function (h) { var b = new Bake(); b.add(new T.RoundedBoxGeometry(.95, .08, 1.25, 3, .03), DARK, [0, .26, .3]).add(new T.CylinderGeometry(.05, .07, h - .5, 18), STEEL, [0, .3 + (h - .5) / 2, 0]).add(new T.CylinderGeometry(.07, .07, .1, 18), GOLD, [0, h - .24, 0]); [[-1, -.2], [1, -.2], [-1, .8], [1, .8]].forEach(function (w) { b.add(new T.CylinderGeometry(.11, .11, .07, 24), '#4B5A66', [w[0] * .36, .16, w[1]], [0, 0, PI / 2]).add(new T.CylinderGeometry(.045, .045, .09, 14), GOLD, [w[0] * .36, .16, w[1]], [0, 0, PI / 2]); }); return b.mesh(MAT.shiny); },
    drone: function () { var g = new T.Group(), b = new Bake(); b.add(new T.RoundedBoxGeometry(.42, .14, .5, 4, .06), '#F7F4EC', [0, .24, 0]).add(ball(.05), GOLD, [0, .3, .2]); g.userData.fans = []; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) { bar(b, DARK, [s[0] * .1, .26, s[1] * .1], [s[0] * .46, .32, s[1] * .46], .025); b.add(new T.CylinderGeometry(.035, .035, .08, 14), GOLD, [s[0] * .46, .36, s[1] * .46]); var f = new T.Mesh(new T.CylinderGeometry(.27, .27, .008, 32), new T.MeshBasicMaterial({ color: '#4B5A66', transparent: true, opacity: .32 })); f.position.set(s[0] * .46, .41, s[1] * .46); g.add(f); }); g.add(b.mesh(MAT.shiny)); return g; },
    crane: function () { var g = new T.Group(), b = new Bake(); b.add(new T.RoundedBoxGeometry(1.1, .14, 1.1, 3, .04), DARK, [0, .16, 0]).add(new T.CylinderGeometry(.09, .16, 1.5, 20), STEEL, [0, .95, 0]).add(ball(.15), GOLD, [0, 1.75, 0]); g.add(b.mesh(MAT.shiny)); var arm = new T.Group(); arm.position.y = 1.75; b = new Bake(); b.add(new T.BoxGeometry(.12, .16, 1), DARK, [0, 0, .5]); arm.userData.boom = b.mesh(MAT.shiny); arm.add(arm.userData.boom); b = new Bake(); b.add(new T.BoxGeometry(.1, .12, 1.7), DARK, [0, 0, -.85]).add(new T.RoundedBoxGeometry(.42, .42, .36, 3, .05), GOLD, [0, 0, -1.7]); arm.add(b.mesh(MAT.shiny)); g.userData.arm = arm; g.add(arm); return g; }
  };
  // Rails under a moving cart: straight from a to b, or an arc.
  function rails(path) {
    var b = new Bake(), n = path.length;
    [-.36, .36].forEach(function (o) { var pts = path.map(function (p, i) { var q = path[Math.min(n - 1, i + 1)], r = path[Math.max(0, i - 1)], dx = q[0] - r[0], dz = q[1] - r[1], l = Math.hypot(dx, dz) || 1; return new T.Vector3(p[0] - dz / l * o, .06, p[1] + dx / l * o); }); b.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts), n * 5, .028, 8), '#B9C6CE'); });
    for (var i = 0; i < n; i++) { var q = path[Math.min(n - 1, i + 1)], r = path[Math.max(0, i - 1)]; b.add(new T.BoxGeometry(1.05, .045, .13), '#A9764B', [path[i][0], .025, path[i][1]], [0, Math.atan2(q[0] - r[0], q[1] - r[1]), 0]); }
    return b.mesh(MAT.soft);
  }

  // What the camera can see: a pale gold pyramid that ends at the subject.
  function cone() {
    var g = new T.Group(), geo = new T.BufferGeometry(), line = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(new Float32Array(54), 3)); line.setAttribute('position', new T.BufferAttribute(new Float32Array(48), 3));
    var fill = new T.Mesh(geo, new T.MeshBasicMaterial({ color: '#FFC83D', transparent: true, opacity: .13, side: T.DoubleSide, depthWrite: false, fog: false }));
    var edge = new T.LineSegments(line, new T.LineBasicMaterial({ color: '#FFB000', transparent: true, opacity: .95, fog: false }));
    fill.frustumCulled = edge.frustumCulled = false; g.add(fill, edge);
    g.userData.set = function (cam, dist) {
      var h = Math.tan(cam.fov * PI / 360) * dist, w = h * cam.aspect, o = [0, 0, -.35], c = [[-w, h, -dist], [w, h, -dist], [w, -h, -dist], [-w, -h, -dist]], f = [], l = [], i;
      for (i = 0; i < 4; i++) { var n = c[(i + 1) % 4]; f.push.apply(f, o.concat(c[i], n)); l.push.apply(l, o.concat(c[i], c[i], n)); }
      f.push.apply(f, c[0].concat(c[1], c[2], c[0], c[2], c[3]));
      geo.attributes.position.array.set(f); line.attributes.position.array.set(l); geo.attributes.position.needsUpdate = line.attributes.position.needsUpdate = true;
      g.position.copy(cam.position); g.quaternion.copy(cam.quaternion);
    };
    return g;
  }

  var api = root.QuestCineCast = { awake: false, person: person, pose: pose, filmCamera: filmCamera, gear: GEAR, rails: rails, cone: cone, onLayer1: onLayer1 };
})(typeof window !== 'undefined' ? window : globalThis);
