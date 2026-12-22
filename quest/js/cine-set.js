/* The beach where every 3D film term is shot: sky, sea, sand, lighthouse, pines, lamps, camp.
   Metres, y up. The sea lies towards -z, the usual camera stands at +z. Needs vendor/three.min.js. */
(function (root) {
  'use strict';
  var T = root.THREE;
  if (!T) return;

  /* ---------- helpers ---------- */
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function step(a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function C(c) { return new T.Color(c); }

  // Many small shapes, one draw call. Colour lives in the vertices.
  function Bake() { this.list = []; }
  Bake.prototype.add = function (geo, color, p, r, s, shade) {
    var g = geo.index ? geo.toNonIndexed() : geo.clone(), m = new T.Matrix4();
    s = s === undefined ? 1 : s;
    m.compose(new T.Vector3().fromArray(p || [0, 0, 0]), new T.Quaternion().setFromEuler(new T.Euler().fromArray(r || [0, 0, 0])), typeof s === 'number' ? new T.Vector3(s, s, s) : new T.Vector3().fromArray(s));
    g.applyMatrix4(m);
    Object.keys(g.attributes).forEach(function (k) { if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); });
    var c = C(color), pos = g.attributes.position, out = new Float32Array(pos.count * 3), t = new T.Color();
    for (var i = 0; i < pos.count; i++) {
      t.copy(c);
      if (shade) shade(t, pos.getX(i), pos.getY(i), pos.getZ(i));
      t.toArray(out, i * 3);
    }
    g.setAttribute('color', new T.BufferAttribute(out, 3));
    this.list.push(g);
    return this;
  };
  Bake.prototype.mesh = function (mat, flat) {
    var g = T.mergeGeometries(this.list);
    if (flat) g.computeVertexNormals();
    var m = new T.Mesh(g, mat);
    m.castShadow = m.receiveShadow = true;
    return m;
  };
  // Push the points of a ball in and out so that it looks grown, not made.
  function lump(geo, amount, seed) {
    var p = geo.attributes.position, v = new T.Vector3(), a = seed * 1.7;
    for (var i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      var n = Math.sin(v.x * 3.1 + a) * Math.cos(v.y * 2.7 - a) + Math.sin(v.z * 3.7 + a * 2) * .7 + Math.sin((v.x + v.z) * 5.3 + a) * .35;
      v.multiplyScalar(1 + n * amount);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }

  var MAT = {
    soft: new T.MeshStandardMaterial({ vertexColors: true, roughness: .78 }),
    leaf: new T.MeshStandardMaterial({ vertexColors: true, roughness: .95 }),
    shiny: new T.MeshStandardMaterial({ vertexColors: true, roughness: .35, metalness: .25 })
  };

  /* ---------- light of the day ---------- */
  var MOODS = {
    day:    { top: '#3E8FD6', mid: '#8CC9EE', low: '#DDF0F2', cloud: '#FFFFFF', shade: '#C3D9E8', sun: '#FFF1D8', dir: [-.55, .72, .62], power: 3.3, glow: .5, rim: .5, hemi: ['#CFE8F8', '#D9BE93', 1.15], env: .55, fog: '#D5E9EE', deep: '#176F92', shallow: '#66C7C5', lamp: 0 },
    golden: { top: '#5479B8', mid: '#F0B48E', low: '#FFE3B0', cloud: '#FFEACB', shade: '#CF9C9E', sun: '#FFC188', dir: [-.86, .32, .3], power: 4.1, glow: 1, rim: 1.4, hemi: ['#F3D6C4', '#C9A78A', .95], env: .55, fog: '#F8D8B2', deep: '#2C6684', shallow: '#E9AE8B', lamp: .75 },
    back:   { top: '#5B7DB8', mid: '#F3B082', low: '#FFE0A0', cloud: '#FFE9C4', shade: '#C4858C', sun: '#FFB45E', dir: [.23, .2, -1], power: 6.5, glow: 1.5, rim: 7, hemi: ['#A68A9C', '#5E4A44', .2], env: .17, fog: '#F9CF9A', deep: '#315C7C', shallow: '#F0A878', lamp: .4 },
    dusk:   { top: '#16244F', mid: '#59568F', low: '#F2A27E', cloud: '#A46F92', shade: '#3C3A6E', sun: '#8EA4E8', dir: [-.5, .55, .5], power: .9, glow: 0, rim: 1.2, hemi: ['#8593D0', '#4A4460', 1], env: .55, fog: '#8E7C9C', deep: '#1B3560', shallow: '#8A6E92', lamp: 1 }
  };

  var NOISE = 'float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}' +
    'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}' +
    'float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+17.7;a*=.5;}return s;}';
  var U = { top: { value: C('#fff') }, mid: { value: C('#fff') }, low: { value: C('#fff') }, cloud: { value: C('#fff') }, shade: { value: C('#fff') }, sun: { value: C('#fff') }, sunDir: { value: new T.Vector3(0, 1, 0) },
    glow: { value: 1 }, fog: { value: C('#fff') }, deep: { value: C('#fff') }, shallow: { value: C('#fff') }, time: { value: 0 }, star: { value: 0 }, power: { value: 1 } };

  function sky() {
    return new T.Mesh(new T.SphereGeometry(420, 40, 24), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: U,
      vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 d;uniform vec3 top,mid,low,cloud,shade,sun,sunDir;uniform float glow,time,star;' + NOISE +
        'void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec3 c=mix(low,mid,smoothstep(0.,.2,h));c=mix(c,top,smoothstep(.12,.72,h));' +
        'float s=max(dot(v,sunDir),0.);c+=sun*glow*(pow(s,7.)*.16+pow(s,42.)*.3);' +
        'if(v.y>.0){vec2 p=v.xz/(v.y+.2);p.x+=time*.006;float n=fbm(p*1.15+3.),lit=fbm(p*1.15+3.+sunDir.xz*.16);float m=smoothstep(.5,.72,n)*smoothstep(.015,.16,v.y);c=mix(c,mix(cloud,shade,smoothstep(-.06,.16,lit-.5)*.8),m*.92);' +
        'vec2 q=v.xz/(v.y+.4)*60.;float r=h2(floor(q));c+=star*step(.985,r)*smoothstep(.45,.0,length(fract(q)-.5))*(1.-m)*smoothstep(.15,.5,v.y);}' +
        'c+=sun*glow*smoothstep(.99955,.99975,s)*9.;gl_FragColor=vec4(c,1.);}' }));
  }

  function sea() {
    var g = new T.PlaneGeometry(900, 420, 1, 1); g.rotateX(-Math.PI / 2); g.translate(0, 0, -215);
    var m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, uniforms: U,
      vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
      fragmentShader: 'varying vec3 w;uniform vec3 deep,shallow,mid,low,sun,sunDir,fog;uniform float time,glow,power;' + NOISE +
        'float hgt(vec2 p){float t=time;return sin(p.x*.32+p.y*.9+t*1.1)*.5+sin(p.x*-.5+p.y*1.7+t*1.6)*.28+ns(p*1.6+vec2(t*.5,t*.8))*.55+ns(p*4.2-vec2(t*.7,-t))*.22;}' +
        'void main(){vec3 e=cameraPosition-w;float far=length(e);e/=far;float k=.09/(1.+far*.018);vec2 p=w.xz;float a=hgt(p);' +
        'vec3 n=normalize(vec3((a-hgt(p+vec2(.08,0)))*k/.08*4.,1.,(a-hgt(p+vec2(0,.08)))*k/.08*4.));' +
        'float run=sin(time*.55)*.45+sin(w.x*.35+time*.3)*.35+ns(vec2(w.x*.8,time*.2))*.5;float dep=(-8.1-w.z+run)*.1;' +
        'vec3 c=mix(shallow,deep,smoothstep(.0,1.5,dep));float f=.04+.96*pow(1.-max(dot(n,e),0.),5.);c=mix(c,mix(low,mid,.45),clamp(f,0.,1.)*.72);' +
        'vec3 h=normalize(sunDir+e);float sp=pow(max(dot(n,h),0.),340.);c+=sun*sp*power*(.55+glow);' +
        'float line=smoothstep(.13,.02,dep)+smoothstep(.09,.0,abs(dep-.33-sin(w.x*.3+time*.4)*.05))*.55+smoothstep(.07,.0,abs(dep-.78-sin(w.x*.22-time*.3)*.09))*.4;' +
        'float foam=line*smoothstep(.28,.62,ns(w.xz*vec2(2.2,3.4)+time*.25)+.18*smoothstep(.1,.0,dep));c=mix(c,vec3(1.)*(.55+.45*min(power,1.5))*mix(vec3(1.),sun,.25),clamp(foam,0.,1.)*.85);' +
        'c=mix(c,fog,smoothstep(60.,360.,far)*.8);gl_FragColor=vec4(c,smoothstep(-.015,.05,dep)*mix(.72,1.,smoothstep(0.,.5,dep)));}' }));
    m.position.y = -.3;
    return m;
  }

  function sandY(x, z) {
    var near = step(.6, 5, Math.hypot(x, z)), camp = step(1.6, 4, Math.hypot(x + 9, z - 1.5));
    return (Math.sin(x * .5 + z * .3) * .06 + Math.sin(x * .21 - z * .47 + 1.3) * .07 + Math.sin(x * 1.3 + z * 1.1) * .018) * near * camp * step(-9, -4, z) +
      step(11, 26, z) * 2.2 + step(15, 34, Math.abs(x)) * 1.5 * step(-9, 2, z) - Math.max(0, -5 - z) * .1;
  }
  function speckle() {
    var c = document.createElement('canvas'), r = rnd(11), x = c.getContext('2d');
    c.width = c.height = 256; x.fillStyle = '#e9e9e9'; x.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 5200; i++) { var v = 190 + r() * 65 | 0; x.fillStyle = 'rgba(' + v + ',' + v + ',' + (v - 8) + ',.7)'; x.fillRect(r() * 256, r() * 256, 1 + r() * 1.6, 1 + r() * 1.6); }
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(70, 45); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    return t;
  }
  function sand() {
    var g = new T.PlaneGeometry(110, 70, 220, 140); g.rotateX(-Math.PI / 2); g.translate(0, 0, 6);
    var p = g.attributes.position, col = new Float32Array(p.count * 3), a = C('#EBCB95'), b = C('#D9B27A'), wet = C('#A9845C'), t = new T.Color();
    for (var i = 0; i < p.count; i++) {
      var x = p.getX(i), z = p.getZ(i);
      p.setY(i, sandY(x, z));
      t.copy(a).lerp(b, .5 + .5 * Math.sin(x * .7 + Math.sin(z * .9) * 1.4)).lerp(wet, step(-5.4, -7.4, z) * .85);
      t.toArray(col, i * 3);
    }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); g.computeVertexNormals();
    var tex = speckle(), m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, map: tex, bumpMap: tex, bumpScale: 1.4, roughness: .96 }));
    m.receiveShadow = true;
    return m;
  }

  function land() {
    var b = new Bake(), r = rnd(5), i;
    // The headland behind the bay, three ridges deep.
    [[-34, -92, 15, 30, '#7FA98C'], [-62, -84, 21, 34, '#6F9E80'], [-12, -100, 8.5, 26, '#93B79A'], [-92, -74, 26, 38, '#5F9172'], [-46, -72, 9, 22, '#5C9468'], [-76, -58, 13, 26, '#4F8A5E'], [66, -118, 10, 40, '#9DBBAA'], [98, -104, 17, 44, '#8BAF9D']].forEach(function (h, k) {
      b.add(lump(new T.IcosahedronGeometry(1, 5), .07, k + 1), h[4], [h[0], -1, h[1]], [0, k, 0], [h[3], h[2], h[3] * .55], function (c, x, y) { c.offsetHSL(0, 0, (y / h[2] - .4) * .1 + (Math.sin(x * .9 + y) * .012)); });
      for (i = 0; i < 26; i++) { var u = r() * 1.8 - .9, y = Math.sqrt(1 - u * u) * h[2] * .86; if (h[1] > -90) b.add(new T.IcosahedronGeometry(1, 1), i % 2 ? '#3F7A50' : '#4C8858', [h[0] + u * h[3], y * (.6 + r() * .4) - 1, h[1] + h[3] * .3 * (1 - r() * .5)], [r(), r(), 0], [1.4 + r(), 1.5 + r() * 1.4, 1.4 + r()]); }
    });
    // The breakwater under the lighthouse.
    for (i = 0; i < 120; i++) { var x = 4.2 + i * .34, w = 1.6 + r(); b.add(lump(new T.IcosahedronGeometry(.75 + r() * .5, 1), .1, i), ['#8E979B', '#A5ADAE', '#767F85'][i % 3], [x + r(), -.3 + r() * .9, -36 + (r() - .5) * 2 * w], [r() * 3, r() * 3, r() * 3]); }
    var m = b.mesh(MAT.leaf, true); m.castShadow = false;
    return m;
  }

  function lighthouse() {
    var g = new T.Group(), b = new Bake(), pts = [], i;
    function ring(r1, r2, h, y, c, n) { b.add(new T.CylinderGeometry(r2, r1, h, n || 40), c, [0, y + h / 2, 0]); }
    function rad(y) { return 1.55 - y * .078; }
    ring(2.3, 2.1, .7, 0, '#C9CFD0');
    [['#F7F4EC', .7, 3.1], ['#DE4F3C', 3.1, 5.1], ['#F7F4EC', 5.1, 7.4], ['#DE4F3C', 7.4, 9.2]].forEach(function (s) { ring(rad(s[1]), rad(s[2]), s[2] - s[1], s[1], s[0]); });
    ring(1.25, 1.35, .22, 9.2, '#F7F4EC'); ring(.62, .62, .3, 9.42, '#4B5A66'); ring(.95, .1, .75, 11.05, '#DE4F3C'); ring(.09, .09, .5, 11.75, '#4B5A66', 10);
    for (i = 0; i < 8; i++) { var a = i / 8 * Math.PI * 2; b.add(new T.CylinderGeometry(.04, .04, 1.35, 6), '#4B5A66', [Math.cos(a) * .66, 10.4, Math.sin(a) * .66]); }
    for (i = 0; i < 16; i++) { var q = i / 16 * Math.PI * 2; b.add(new T.CylinderGeometry(.025, .025, .6, 5), '#F7F4EC', [Math.cos(q) * 1.26, 9.7, Math.sin(q) * 1.26]); }
    b.add(new T.TorusGeometry(1.26, .03, 6, 40), '#F7F4EC', [0, 10, 0], [Math.PI / 2, 0, 0]);
    b.add(new T.BoxGeometry(.8, 1.5, .3), '#3E5564', [0, 1.45, 1.42]);
    [2.6, 4.6, 6.6].forEach(function (y, k) { b.add(new T.BoxGeometry(.36, .56, .2), '#3E5564', [k % 2 ? .3 : -.2, y, rad(y) - .06]); });
    g.add(b.mesh(MAT.soft));
    g.userData.lamp = new T.Mesh(new T.CylinderGeometry(.5, .5, 1.1, 20), new T.MeshBasicMaterial({ color: '#FFF3C4' }));
    g.userData.lamp.position.y = 10.35; g.add(g.userData.lamp);
    g.position.set(6.4, .3, -36);
    return g;
  }

  function pines() {
    var b = new Bake(), i;
    // Beach pines: a leaning trunk and flat clouds of needles.
    [[-6.2, -3.4, 6.4, 1], [-13.5, -1.4, 7.6, 2], [-15.5, 5, 7, 3], [11.6, -3, 7.2, 4], [15.2, .5, 8, 5], [19, 8, 6.8, 6], [-9.5, 14.5, 6.6, 7], [18.5, -4, 7, 8], [-19, .5, 8, 9], [-22, -5, 7, 10], [22, 4, 7.6, 11], [5.5, 20, 7.2, 12], [-15, 13, 8, 13], [17, 16, 7.4, 14]].forEach(function (t) {
      var r = rnd(t[3] * 97), h = t[2], lean = (r() - .5) * 1.6, x = t[0], z = t[1], y0 = sandY(x, z) - .1;
      var curve = new T.CatmullRomCurve3([new T.Vector3(0, 0, 0), new T.Vector3(lean * .35, h * .35, lean * .2), new T.Vector3(lean * .5, h * .65, -lean * .2), new T.Vector3(lean, h * .92, 0)]);
      b.add(new T.TubeGeometry(curve, 10, .15, 8), '#8A5A3C', [x, y0, z], null, 1, function (c, a, yy) { c.offsetHSL(0, 0, Math.sin(yy * 9) * .025); });
      for (i = 0; i < 9; i++) {
        var k = i / 8, q = curve.getPoint(.52 + k * .48), a = i * 2.4 + r(), s = (1.55 - k * .75) * (h / 7);
        b.add(lump(new T.IcosahedronGeometry(1, 2), .09, t[3] * 10 + i), ['#2F7A4E', '#3B8A57', '#4C9A5E'][i % 3], [x + q.x + Math.cos(a) * (1.25 - k) * .95, y0 + q.y + .15 + r() * .25, z + q.z + Math.sin(a) * (1.25 - k) * .95], [r() * .3, a, r() * .3], [s, s * .42, s],
          function (c, xx, yy, zz) { c.offsetHSL(Math.sin(xx * 7 + zz * 5) * .008, 0, Math.sin(xx * 13 + yy * 9 + zz * 11) * .025); });
      }
    });
    return b.mesh(MAT.leaf, true);
  }

  function litter() {
    var g = new T.Group(), b = new Bake(), r = rnd(31), i, j;
    // Rocks, grass, a rope fence that passes close to a tracking camera.
    [[-4.6, -5.6, .5], [-5.4, -5.2, .32], [4.9, -5.9, .62], [5.8, -5.4, .36], [9.4, -6.6, .8], [-9.8, -6.7, .7], [2.6, 7.6, .3], [-3.6, 8, .36]].forEach(function (s, k) { b.add(lump(new T.IcosahedronGeometry(1, 2), .1, k + 3), '#A7A49C', [s[0], sandY(s[0], s[1]), s[1]], [0, k, 0], [s[2], s[2] * .66, s[2] * .85]); });
    var m = b.mesh(MAT.leaf, true); g.add(m);
    var grass = new Bake();
    [[-4.4, 3.1], [-2.3, 3.5], [2.5, 3.3], [4.6, 2.9], [-7, 6], [6.6, 4], [-5.4, -3], [6, -3.2], [-12, -3], [12, 1], [8, 8], [-9, 8], [0.6, 11], [3.4, -4.2], [-3.1, -4.4]].forEach(function (p) {
      for (j = 0; j < 26; j++) { var a = r() * 6.28, d = r() * .3, h = .22 + r() * .3; grass.add(new T.ConeGeometry(.014, h, 3), ['#7FA65A', '#A3B565', '#5F9150'][j % 3], [p[0] + Math.cos(a) * d, sandY(p[0], p[1]) + h * .42, p[1] + Math.sin(a) * d], [Math.sin(a) * .45, 0, -Math.cos(a) * .45]); }
    });
    g.add(grass.mesh(MAT.leaf));
    return g;
  }
  function fence() {
    var b = new Bake();
    for (var i = -5; i <= 5; i++) {
      var x = i * 1.9, y = sandY(x, 2.5);
      b.add(new T.CylinderGeometry(.055, .07, .95, 9), '#A9764B', [x, y + .4, 2.5], [0, i, .03 * (i % 2)]);
      if (i < 5) { var y2 = sandY(x + 1.9, 2.5), q = new T.QuadraticBezierCurve3(new T.Vector3(x, y + .74, 2.5), new T.Vector3(x + .95, (y + y2) / 2 + .42, 2.5), new T.Vector3(x + 1.9, y2 + .74, 2.5)); b.add(new T.TubeGeometry(q, 10, .018, 5), '#E8D7B0'); }
    }
    return b.mesh(MAT.soft);
  }

  function lamps() {
    var g = new T.Group(), b = new Bake(), at = [], posts = [[-10.5, -4.2], [-5.4, -3.7], [-1.9, -4], [1.9, -4], [5.4, -3.7], [10.5, -4.2]], i, k;
    posts.forEach(function (p) { b.add(new T.CylinderGeometry(.045, .06, 3.1, 8), '#7D5638', [p[0], sandY(p[0], p[1]) + 1.5, p[1]]); });
    for (i = 0; i < posts.length - 1; i++) {
      var p = posts[i], q = posts[i + 1], y1 = sandY(p[0], p[1]) + 3, y2 = sandY(q[0], q[1]) + 3;
      var c = new T.QuadraticBezierCurve3(new T.Vector3(p[0], y1, p[1]), new T.Vector3((p[0] + q[0]) / 2, (y1 + y2) / 2 - .95, (p[1] + q[1]) / 2), new T.Vector3(q[0], y2, q[1]));
      b.add(new T.TubeGeometry(c, 14, .012, 4), '#3A4650');
      var n = Math.round(Math.abs(q[0] - p[0]) / .62); for (k = 1; k < n; k++) at.push(c.getPoint(k / n));
    }
    g.add(b.mesh(MAT.soft));
    var bulbs = new T.InstancedMesh(new T.SphereGeometry(.06, 12, 10), new T.MeshBasicMaterial({ color: '#FFD58A' }), at.length), m = new T.Matrix4();
    at.forEach(function (v, j) { bulbs.setMatrixAt(j, m.makeTranslation(v.x, v.y - .07, v.z)); });
    bulbs.computeBoundingSphere(); g.add(bulbs); g.userData.bulbs = bulbs;
    return g;
  }

  // The camp: a mat with lunch, or a fire. Friends sit around it.
  function camp() {
    var g = new T.Group(), mat = new Bake(), fire = new Bake(), i, a, r = rnd(8);
    for (i = 0; i < 8; i++) mat.add(new T.BoxGeometry(.4, .02, 3), i % 2 ? '#FFF6E2' : '#E7644C', [-1.4 + i * .4, .02, 0]);
    mat.add(new T.RoundedBoxGeometry(.62, .34, .42, 3, .05), '#3F86B8', [.62, .2, -.5], [0, .4, 0]).add(new T.RoundedBoxGeometry(.64, .07, .44, 3, .03), '#F7F4EC', [.62, .39, -.5], [0, .4, 0]);
    [[-.35, .2, '#F2B441'], [.15, .5, '#F7F4EC'], [-.1, -.35, '#8DCB7C']].forEach(function (d, k) { mat.add(new T.CylinderGeometry(.2, .15, .05, 24), '#F7F4EC', [d[0], .055, d[1]]); for (i = 0; i < 6; i++) { a = i * 1.05 + k; mat.add(new T.SphereGeometry(.05, 12, 10), [d[2], '#E7644C', '#5B9B57'][k ? i % 3 : 0], [d[0] + Math.cos(a) * .09, .1, d[1] + Math.sin(a) * .09]); } });
    [[.5, .15], [-.62, -.1], [.1, -.7]].forEach(function (d) { mat.add(new T.CylinderGeometry(.045, .035, .12, 16), '#55B6CB', [d[0], .09, d[1]]); });
    g.userData.mat = mat.mesh(MAT.soft); g.add(g.userData.mat);
    for (i = 0; i < 11; i++) { a = i / 11 * 6.283; fire.add(lump(new T.IcosahedronGeometry(.13, 1), .1, i), '#8D9093', [Math.cos(a) * .48, .05, Math.sin(a) * .48], [r(), r(), r()]); }
    for (i = 0; i < 5; i++) { a = i / 5 * 6.283; fire.add(new T.CylinderGeometry(.05, .06, .72, 9), '#6B452C', [Math.cos(a) * .15, .2, Math.sin(a) * .15], [Math.sin(a) * .8, 0, -Math.cos(a) * .8]); }
    var f = new T.Group(); f.add(fire.mesh(MAT.soft));
    f.userData.flames = [['#FF5A0A', .2, .62], ['#FF9A1A', .15, .5], ['#FFD85A', .085, .36]].map(function (s) { var m = new T.Mesh(lump(new T.ConeGeometry(s[1], s[2], 14, 6), .1, s[1] * 20), new T.MeshBasicMaterial({ color: C(s[0]).multiplyScalar(1.15), transparent: true, opacity: [.72, .85, 1][[.2, .15, .085].indexOf(s[1])], depthWrite: false })); m.position.y = .14 + s[2] / 2; f.add(m); return m; });
    f.userData.light = new T.PointLight('#FFA25C', 0, 14, 1.5); f.userData.light.position.y = .75; f.add(f.userData.light);
    g.userData.fire = f; g.add(f);
    g.position.set(-9, .01, 1.5);
    return g;
  }

  function kite() {
    var g = new T.Group(), s = [[0, .9, '#E7644C'], [1, .9, '#F2B441'], [2, .9, '#55B6CB'], [3, .9, '#FFF6E2']], b = new Bake();
    s.forEach(function (q, i) { var p = [[0, .75], [.55, 0], [0, -1], [-.55, 0]], a = p[i], c = p[(i + 1) % 4], geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute([0, 0, .1, c[0], c[1], 0, a[0], a[1], 0, 0, 0, .1, a[0], a[1], 0, c[0], c[1], 0], 3)); geo.computeVertexNormals(); b.add(geo, q[2]); });
    for (var i = 0; i < 6; i++) b.add(new T.ConeGeometry(.08, .16, 4), i % 2 ? '#F2B441' : '#E7644C', [Math.sin(i * .9) * .16, -1.25 - i * .3, 0], [0, 0, Math.PI / 2 * (i % 2 ? 1 : -1)]);
    g.add(b.mesh(MAT.soft));
    return g;
  }
  function boat() {
    var g = new T.Group(), b = new Bake(), tri = new T.BufferGeometry();
    b.add(lump(new T.SphereGeometry(1, 20, 10, 0, 6.283, Math.PI / 2, Math.PI / 2), 0, 1), '#F7F4EC', [0, .5, 0], null, [2.3, .8, .7]).add(new T.CylinderGeometry(.05, .05, 4.6, 6), '#7D5638', [0, 2.7, 0]);
    tri.setAttribute('position', new T.Float32BufferAttribute([.15, .9, 0, 2, .9, 0, .15, 4.8, 0, .15, .9, 0, .15, 4.8, 0, 2, .9, 0, -.15, .9, 0, -.15, 4.2, 0, -1.6, .9, 0, -.15, .9, 0, -1.6, .9, 0, -.15, 4.2, 0], 3)); tri.computeVertexNormals();
    b.add(tri, '#FFFDF5'); g.add(b.mesh(MAT.soft)); g.position.set(-13, -.5, -64);
    return g;
  }
  // Lunch table close to the camera, for the change of focus from cup to face.
  function table() {
    var g = new T.Group(), b = new Bake();
    b.add(new T.RoundedBoxGeometry(.78, .045, .42, 3, .02), '#B5794A', [0, .92, 0]);
    [[-.32, -.15], [.32, -.15], [-.32, .15], [.32, .15]].forEach(function (p) { b.add(new T.CylinderGeometry(.02, .02, .9, 8), '#6B452C', [p[0], .46, p[1]]); });
    b.add(new T.CylinderGeometry(.052, .043, .125, 28), '#E7644C', [0, 1.008, 0]).add(new T.TorusGeometry(.035, .009, 8, 20), '#E7644C', [.062, 1.008, 0]).add(new T.CylinderGeometry(.045, .045, .004, 24), '#5A3520', [0, 1.066, 0]).add(new T.TorusGeometry(.051, .004, 8, 28), '#FFF6E2', [0, 1.07, 0], [Math.PI / 2, 0, 0]).add(new T.TorusGeometry(.049, .006, 8, 28), '#FFF6E2', [0, 1.02, 0], [Math.PI / 2, 0, 0]);
    g.add(b.mesh(MAT.soft));
    return g;
  }

  /* ---------- the whole place ---------- */
  function build(renderer) {
    var scene = new T.Scene(), s = { scene: scene, camp: camp(), kite: kite(), table: table(), fence: fence(), lamps: lamps(), house: lighthouse(), boat: boat(), sky: sky() }, envs = {};
    var sun = new T.DirectionalLight('#fff', 1), rim = new T.DirectionalLight('#fff', 1), rim2 = new T.DirectionalLight('#fff', 1), hemi = new T.HemisphereLight('#fff', '#fff', 1);
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = .03; sun.shadow.bias = -.0002; sun.shadow.radius = 3;
    Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 70 });
    scene.fog = new T.Fog('#fff', 45, 330);
    scene.add(s.sky, sea(), sand(), land(), pines(), litter(), s.fence, s.lamps, s.house, s.camp, s.kite, s.table, s.boat, sun, sun.target, hemi, rim, rim2);
    rim.position.set(7, 2.7, -9); rim2.position.set(-8, 2.3, -8);
    s.kite.visible = s.table.visible = false;

    var pm = new T.PMREMGenerator(renderer), only = new T.Scene(), dome = sky(); only.add(dome);
    function set(m, n, k) {
      function mix(key) { return C(m[key]).lerp(C(n[key]), k); }
      function num(key) { return m[key] + (n[key] - m[key]) * k; }
      ['top', 'mid', 'low', 'cloud', 'shade', 'sun', 'fog', 'deep', 'shallow'].forEach(function (key) { U[key].value.copy(mix(key)); });
      U.sunDir.value.fromArray(m.dir).normalize().lerp(new T.Vector3().fromArray(n.dir).normalize(), k).normalize();
      U.glow.value = num('glow'); U.power.value = num('power'); U.star.value = Math.max(0, num('lamp') - .8) * 5;
      sun.color.copy(U.sun.value); sun.intensity = num('power');
      rim.color.copy(U.sun.value).lerp(C('#fff'), .3); rim2.color.copy(rim.color); rim.intensity = num('rim'); rim2.intensity = num('rim') * .55;
      hemi.color.copy(C(m.hemi[0]).lerp(C(n.hemi[0]), k)); hemi.groundColor.copy(C(m.hemi[1]).lerp(C(n.hemi[1]), k)); hemi.intensity = m.hemi[2] + (n.hemi[2] - m.hemi[2]) * k;
      scene.environmentIntensity = num('env'); scene.fog.color.copy(U.fog.value);
      var on = num('lamp');
      s.lamps.userData.bulbs.material.color.set('#FFD9A0').multiplyScalar(.55 + on * 3.4);
      s.house.userData.lamp.material.color.set('#FFF0C0').multiplyScalar(.8 + on * 2.6);
    }
    // The light of the sky, once per time of day.
    s.mood = function (a, b, k) {
      var near = !b || k < .5 ? a : b;
      if (!envs[near]) { set(MOODS[near], MOODS[near], 0); only.background = null; envs[near] = pm.fromScene(only, .02, .1, 1000).texture; }
      scene.environment = envs[near];
      set(MOODS[a], MOODS[b || a], k || 0);
    };
    // Shadows are sharp because they only cover the place where something happens.
    s.light = function (x, z) { sun.target.position.set(x, 0, z); sun.position.copy(U.sunDir.value).multiplyScalar(34).add(sun.target.position); };
    s.tick = function (t) {
      U.time.value = t;
      s.boat.position.x = -13 + Math.sin(t * .05) * 3; s.boat.rotation.z = Math.sin(t * .9) * .03;
      var f = s.camp.userData.fire;
      if (f.visible) { f.userData.flames.forEach(function (m, i) { m.scale.set(1 + Math.sin(t * 9 + i * 2) * .12, 1 + Math.sin(t * 13 + i) * .2, 1 + Math.cos(t * 11 + i) * .12); m.rotation.y = t * (2 + i); }); f.userData.light.intensity = 6.5 + Math.sin(t * 17) * .7 + Math.sin(t * 7.3) * .9; }
      if (s.kite.visible) s.kite.rotation.set(.25, Math.sin(t * .7) * .3, Math.sin(t * 1.3) * .16);
    };
    return s;
  }

  root.QuestCineSet = { build: build, Bake: Bake, lump: lump, MAT: MAT, sandY: sandY, step: step, CAMP: [-9, 1.5] };
})(typeof window !== 'undefined' ? window : globalThis);
