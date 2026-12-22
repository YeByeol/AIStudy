/* Film terms in 3D. One renderer draws every picture; each picture owns two plain canvases:
   what the camera records, and the same moment seen from outside with the camera, its rails and its field of view.
   Takes over the matching names of QuestDemos.mount. Without WebGL the flat pictures of demos.js stay. */
(function (root) {
  'use strict';
  var T = root.THREE, S = root.QuestCineSet, A = root.QuestCineCast, Demos = root.QuestDemos;
  if (!T || !S || !A || !Demos) return;
  var PI = Math.PI, CAMP = S.CAMP, PLAYS = 3, step = S.step;

  function ease(a, b, u) { u = Math.min(1, Math.max(0, (u - a) / (b - a))); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
  function mix(a, b, k) { return a + (b - a) * k; }
  function mix3(a, b, k) { return [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)]; }
  function aim(p, yaw, pitch) { yaw *= PI / 180; pitch *= PI / 180; return [p[0] + Math.sin(yaw) * Math.cos(pitch) * 5, p[1] + Math.sin(pitch) * 5, p[2] - Math.cos(yaw) * Math.cos(pitch) * 5]; }
  function fovFor(h, d) { return Math.atan(h / 2 / d) * 360 / PI; }
  function straight(a, b) { var out = [], n = Math.max(3, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / .5)); for (var i = 0; i <= n; i++) out.push([mix(a[0], b[0], i / n), mix(a[1], b[1], i / n)]); return out; }
  function around(r, a, b) { var out = [], n = Math.round(Math.abs(b - a) * r / .5); for (var i = 0; i <= n; i++) { var q = mix(a, b, i / n); out.push([CAMP[0] + Math.sin(q) * r, CAMP[1] + Math.cos(q) * r]); } return out; }

  /* ---------- the shots ----------
     at(u, t): u runs 0..1 over one take, t is the clock for wind and waves.
     Returns p (camera), look or yaw/pitch, fov, d (distance to the subject), and what else changes.
     out: camera of the outside view [position, look, fov]. gear: what holds the camera. still: nothing travels. */
  var FACE = [0, 1.42, 0];
  function still(p, look, fov, o) { return Object.assign({ still: true, gear: 'tripod', out: [[3.1 + p[2] * .55, 1.9 + p[2] * .2, p[2] * 1.05 + 2.4], [0, .95, p[2] * .5 + .15], 40], at: function () { return { p: p, look: look, fov: fov, shift: o && o.shift }; } }, o); }
  // Starts from an ordinary eye-level picture and goes to the angle, so that the difference shows.
  function from(p, look, o) { var P0 = [0, 1.45, 4.1], L0 = [0, 1.12, 0]; return Object.assign({ gear: 'tripod', dur: 6, out: [[4.8, 2.6, 6.2], [0, .95, 2], 42], at: function (u) { var k = ease(.2, .5, u); return Object.assign({ p: mix3(P0, p, k), look: mix3(L0, look, k), fov: mix(34, o.fov || 34, k), roll: (o.roll || 0) * k }, o.more ? o.more(k, u) : null); } }, o); }

  var SHOTS = {
    pan: { gear: 'tripod', out: [[5.6, 6, 12.6], [-.7, .5, 3], 44], at: function (u) { var p = [0, 1.5, 6]; return { p: p, look: aim(p, mix(-46, 30, ease(.1, .84, u)), -2), fov: 38, d: 6 }; } },
    tilt: { gear: 'tripod', kite: true, out: [[11.4, 3.2, 8.4], [.4, 3.4, .6], 50], at: function (u) { var p = [0, 1.5, 5]; return { p: p, look: aim(p, mix(0, 8, ease(.14, .8, u)), mix(-5, 33, ease(.14, .8, u))), fov: 38, d: 5 }; } },
    zoom: { gear: 'tripod', out: [[6.8, 4.6, 9.6], [.2, .6, 3.7], 46], at: function (u) { return { p: [0, 1.4, 7], look: [0, 1.22, 0], fov: fovFor(mix(5.4, 1.75, ease(.14, .82, u)), 7) }; } },
    zoomout: { gear: 'tripod', out: [[6.8, 4.6, 9.6], [.2, .6, 3.7], 46], at: function (u) { return { p: [0, 1.4, 7], look: [0, 1.22, 0], fov: fovFor(mix(1.75, 5.4, ease(.14, .82, u)), 7) }; } },
    dolly: { gear: 'cart', rails: straight([0, 8.4], [0, 2.2]), out: [[6.8, 4.6, 9.6], [.2, .6, 3.7], 46], at: function (u) { return { p: [0, 1.4, mix(7, 2.27, ease(.14, .82, u))], look: [0, 1.22, 0], fov: fovFor(5.4, 7) }; } },
    track: { gear: 'cart', fence: true, rails: straight([-5, 5.2], [5, 5.2]), out: [[1.2, 5.2, 11.6], [0, .4, 1.4], 44], at: function (u) { var x = mix(-4, 4, u * .92 + .04); return { p: [x, 1.35, 5.2], look: [x, 1.02, 0], fov: 32, hero: { x: x, ry: PI / 2, pose: 'walk', t: x } }; }, dur: 6.4 },
    crane: { gear: 'crane', camp: 'mat', out: [[11.5, 5.2, 13.5], [-.4, 3, 2.6], 44], at: function (u) { var k = ease(.12, .84, u); return { p: [0, mix(1.3, 7.8, k), mix(5.4, 7.4, k)], look: [mix(0, .9, k), mix(1.15, .2, k), mix(0, -1.4, k)], fov: 40, hero: { pose: 'wave' }, d: mix(5.4, 9, k) }; } },
    arc: { gear: 'cart', camp: 'fire', mood: ['dusk'], rails: around(4.4, -1.5, 1.9), hero: false, out: [[-3, 5.6, 9.4], [-8.6, .3, 1.8], 44], at: function (u) { var a = mix(-1.35, 1.75, ease(.08, .88, u)); return { p: [CAMP[0] + Math.sin(a) * 4.4, 1.35, CAMP[1] + Math.cos(a) * 4.4], look: [CAMP[0], .62, CAMP[1]], fov: 36, light: CAMP }; }, dur: 7.5 },
    handheld: { gear: 'hand', out: [[4.2, 2.6, 5.4], [0, 1, 1.6], 40], at: function (u, t) { return { p: [Math.sin(t * 1.9) * .05 + Math.sin(t * 5.3) * .014, 1.48 + Math.sin(t * 3.7) * .035 + Math.sin(t * 8.1) * .008, 3.1 + Math.sin(t * 1.1) * .07], look: [Math.sin(t * 2.3 + 1) * .075 + Math.sin(t * 7) * .014, 1.2 + Math.cos(t * 2.9) * .05 + Math.sin(t * 9.1) * .01, 0], roll: Math.sin(t * 1.7) * 1.7, fov: 36, hero: { pose: 'strap' } }; }, still: true, moves: true },
    whip: { gear: 'tripod', out: [[6.4, 5.4, 9.6], [-.6, .7, 1.4], 42], at: function (u) { var p = [0, 1.5, 6], f = function (x) { return ease(.4, .5, x); }; return { p: p, look: aim(p, mix(-52, 10, f(u)), -4), fov: 34, d: 6, post: { smear: (f(u + .006) - f(u - .006)) * 1.9 } }; }, dur: 5 },
    dollyzoom: { gear: 'cart', rails: straight([0, 8.6], [0, 1.6]), out: [[6.4, 4.8, 9], [0, .8, 3.2], 42], at: function (u) { var d = mix(8, 2, ease(.14, .84, u)); return { p: [0, 1.42, d], look: [0, 1.2, 0], fov: fovFor(1.72, d) }; } },
    combo_camera: { gear: 'cart', rails: straight([0, 7.2], [0, 1.9]), out: [[6.4, 5, 9], [-.4, .7, 2], 42], at: function (u) { var a = ease(.04, .42, u), b = ease(.5, .94, u), p = [0, 1.42, mix(6.6, 2.35, b)]; return { p: p, look: aim(p, mix(-46, 0, a), mix(-2, -4.5, b)), fov: 40, d: p[2] }; }, dur: 7.4 },
    // Two shots joined by a cut: the lighthouse from below, then the face.
    combo_shot: { gear: 'tripod', out: [[3.9, 2.1, 5], [0, .95, 1], 42], at: function (u) { return u < .5 ? { p: [-1.15, .22, 2.35], look: [.42, 1.62, 0], fov: 46 } : { p: [0, 1.43, 1.05], look: [0, 1.44, 0], fov: 27, shift: .1 }; }, dur: 6.4 },
    combo_light: { gear: 'tripod', mood: ['day', 'golden'], out: [[3.6, 2.2, 3.6], [0, 1, .6], 42], at: function (u) { return { p: [.35, 1.42, 1.9], look: [.22, 1.34, 0], fov: 32, focus: 1.77, mood: ease(.1, .44, u), post: { aperture: ease(.54, .8, u) * 24 }, hero: { pose: 'strap' } }; }, dur: 7 },
    // One place, three hours of the day.
    light_open: { plain: true, gear: 'tripod', at: function (u) { return { p: [-1.4, 1.35, 5.4], look: [.5, 1.6, 0], fov: 40, moods: u < .5 ? ['day', 'golden', ease(.08, .42, u)] : ['golden', 'dusk', ease(.56, .92, u)] }; }, dur: 7.2, plays: 2 },
    // The opening picture: the crew itself at work.
    cine_open: { gear: 'cart', plain: true, seen: true, mood: ['golden'], rails: straight([2.2, 4.6], [-2.4, 4.6]), hero: { pose: 'wave' }, at: function (u, t) { var k = ease(0, 1, u); return { p: [mix(5.6, 4.5, k), mix(1.4, 2.4, k), mix(7.4, 8.2, k)], look: [-.2, mix(1.15, 1.05, k), 2], fov: 38, unit: { p: [mix(1.5, -1.9, .5 + .5 * Math.sin(t * .45)), 1.4, 4.6], look: [0, 1.15, 0], fov: 32 } }; }, dur: 14, plays: 1 },

    long: still([0, 2.1, 11.5], [0, 1.75, 0], 40, { out: [[9, 5.4, 17], [0, .4, 6], 46] }),
    full: still([0, 1.05, 3.9], [0, .85, 0], 30),
    medium: still([0, 1.3, 2.02], [0, 1.23, 0], 30, { pose: 'strap', shift: .05 }),
    bust: still([0, 1.4, 1.42], [0, 1.365, 0], 30, { shift: .08 }),
    closeup: still([0, 1.43, 1.02], [0, 1.44, 0], 27, { shift: .1 }),
    xcu: still([.0, 1.44, .66], [.0, 1.425, 0], 16, { shift: .03 }),

    eye: still([0, 1.43, 2.5], [0, 1.3, 0], 34, { pose: 'talk' }),
    low: from([-1.15, .22, 2.35], [.42, 1.62, 0], { fov: 46, out: [[-4.4, 1.5, 4.7], [-.2, .95, .9], 40] }),
    high: from([0, 4.3, 3.3], [0, .55, 0], { fov: 32, gear: 'crane', out: [[8, 3.4, 8.6], [-.4, 2, 2.2], 46] }),
    birdseye: { gear: 'drone', camp: 'mat', hero: false, still: true, moves: true, out: [[-3.4, 4.8, 8.4], [-9, 2.6, 1.5], 46], at: function (u, t) { return { p: [CAMP[0], 6.1 + Math.sin(t * .8) * .08, CAMP[1] + .01], look: [CAMP[0], 0, CAMP[1]], fov: 38, shift: .06, up: [Math.sin(t * .06), 0, -Math.cos(t * .06)], light: CAMP }; } },
    dutch: from([0, 1.4, 3.6], [0, 1.16, 0], { roll: 17, more: function () { return { hero: { pose: 'strap' } }; } }),
    shoulder: still([-.1, 1.56, 2.75], [.04, 1.3, 0], 34, { pose: 'talk', mate: [-.55, 1.12, PI - .35], out: [[4.6, 2.5, 4.4], [.1, 1, 1.3], 42] }),

    focus: { gear: 'tripod', mood: ['golden'], out: [[3.6, 2.2, 3.6], [0, 1, .6], 42], at: function (u) { return { p: [.35, 1.42, 1.75], look: [.22, 1.36, 0], fov: 32, focus: 1.62, post: { aperture: ease(.3, .55, u) * 24 }, hero: { pose: 'strap' } }; }, dur: 6 },
    rack: { gear: 'tripod', mood: ['golden'], table: [-.3, 1.42], out: [[3.8, 2.3, 3.8], [0, 1, .9], 42], at: function (u) { var k = ease(.36, .6, u); return { p: [.02, 1.27, 2.5], look: [-.02, 1.2, 0], fov: 32, focus: mix(1.1, 2.4, k), post: { aperture: 22 } }; }, dur: 6 },
    backlight: { gear: 'tripod', mood: ['golden', 'back'], out: [[4.4, 2.6, 5], [0, 1.1, .3], 46], at: function (u) { return { p: [-.25, 1.2, 3.1], look: [.12, 1.3, 0], fov: 34, mood: ease(.24, .6, u), post: { bloom: .9 } }; }, dur: 7 },
    goldenhour: { gear: 'tripod', mood: ['day', 'golden'], out: [[4.6, 2.8, 6], [0, 1.1, .5], 46], at: function (u) { return { p: [.3, 1.35, 4.2], look: [0, 1.22, 0], fov: 36, mood: ease(.24, .66, u) }; }, dur: 7 },
    grade: { gear: 'tripod', noOut: true, at: function (u) { var k = ease(.34, .56, u); return { p: [.25, 1.38, 3], look: [.1, 1.24, 0], fov: 36, post: { sat: mix(.92, .62, k), gain: [mix(1, 1.13, k), 1, mix(1, .78, k)], lift: [.022 * k, .012 * k, .016 * k], contrast: mix(.94, 1.12, k), vig: mix(.12, .62, k), grain: mix(0, .075, k) }, hero: { pose: 'strap' } }; }, dur: 6 },

    thirds: { gear: 'tripod', noOut: true, grid: true, at: function (u) { var k = ease(.24, .56, u); return { p: [0, 1.38, 3.3], look: [mix(0, -.62, k), mix(1.2, 1.12, k), 0], fov: 34 }; }, dur: 6 },
    headroom: { gear: 'tripod', noOut: true, at: function (u) { var k = ease(.3, .58, u); return { p: [0, 1.36, 1.8], look: [0, mix(1.02, 1.3, k), 0], fov: 30, hero: { pose: 'strap' } }; }, dur: 6 },
    leadroom: { gear: 'cart', noOut: true, at: function (u) { var x = u * 15 - 7.5, k = ease(.34, .62, u); return { p: [x + mix(-1.05, .95, k), 1.25, 4.4], look: [x + mix(-1.05, .95, k), 1.02, 0], fov: 32, hero: { x: x, ry: PI / 2, pose: 'run', t: x } }; }, dur: 7 }
  };

  /* ---------- the picture after the lens ---------- */
  var QUAD = 'varying vec2 uv_;void main(){uv_=uv;gl_Position=vec4(position.xy,0.,1.);}';
  var FINAL = 'varying vec2 uv_;uniform sampler2D tColor,tDepth,tBloom;uniform vec2 px;uniform float near,far,focus,aperture,smear,bloom,sat,contrast,vig,grain,fade,time;uniform vec3 gain,lift;' +
    'float lin(vec2 p){float z=texture2D(tDepth,p).r*2.-1.;return 2.*near*far/(far+near-z*(far-near));}' +
    'float coc(float z){return clamp(aperture*abs(z-focus)/z,0.,aperture);}' +
    'vec3 lens(){float z=lin(uv_),own=coc(z),n=1.,r=1.4;vec3 sum=min(texture2D(tColor,uv_).rgb,vec3(9.));' +
    'for(int i=0;i<150;i++){if(r>aperture)break;float a=float(i)*2.39996;vec2 q=uv_+vec2(cos(a),sin(a))*px*r;vec3 c=min(texture2D(tColor,q).rgb,vec3(9.));float d=lin(q),s=coc(d);if(d>z)s=min(s,own*2.);sum+=mix(sum/n,c,smoothstep(r-.7,r+.7,s));n+=1.;r+=1.5/r*1.35;}return sum/n;}' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' +
    'void main(){vec3 c;if(abs(smear)>.002){c=vec3(0.);float j=h(uv_*917.);for(int i=0;i<26;i++)c+=texture2D(tColor,vec2(clamp(uv_.x+smear*((float(i)+j)/26.-.5),0.,1.),uv_.y)).rgb;c/=26.;}else c=aperture>1.5?lens():texture2D(tColor,uv_).rgb;' +
    'c+=texture2D(tBloom,uv_).rgb*bloom;c*=gain;c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,sat);c=pow(max(c,0.)/.18,vec3(contrast))*.18+lift;' +
    'vec2 e=uv_-.5;c*=1.-vig*smoothstep(.18,.62,dot(e,e)*1.9);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n' +
    'gl_FragColor.rgb+=(h(uv_*613.+fract(time)*7.)-.5)*grain;gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.094,.141,.184),fade);}';
  var BRIGHT = 'varying vec2 uv_;uniform sampler2D tColor;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int x=0;x<2;x++)for(int y=0;y<2;y++)c+=min(texture2D(tColor,uv_+(vec2(x,y)-.5)*px*2.).rgb,vec3(12.));c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.95,2.4,l),1.);}';
  var BLUR = 'varying vec2 uv_;uniform sampler2D tColor;uniform vec2 dir;void main(){vec3 c=texture2D(tColor,uv_).rgb*.1633;c+=(texture2D(tColor,uv_+dir*1.41).rgb+texture2D(tColor,uv_-dir*1.41).rgb)*.2;c+=(texture2D(tColor,uv_+dir*3.3).rgb+texture2D(tColor,uv_-dir*3.3).rgb)*.13;c+=(texture2D(tColor,uv_+dir*5.2).rgb+texture2D(tColor,uv_-dir*5.2).rgb)*.066;c+=(texture2D(tColor,uv_+dir*7.1).rgb+texture2D(tColor,uv_-dir*7.1).rgb)*.022;gl_FragColor=vec4(c,1.);}';

  var E = null, dead = false, views = [], ticking = false, top = 1500, last = 0, slow = 0, seen = 0, lost = 0;
  function engine() {
    if (E || dead) return E;
    var gl, cv = document.createElement('canvas');
    try { gl = new T.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }); } catch (e) { dead = true; return null; }
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); E = null; dead = ++lost > 2; views.splice(0).forEach(function (v) { if (v.box.isConnected) Demos.mount(v.box, v.name, 0); }); });
    gl.setPixelRatio(1); gl.toneMapping = T.NeutralToneMapping; gl.toneMappingExposure = 1; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap;
    var set = S.build(gl), scene = set.scene, e = { gl: gl, cv: cv, set: set, targets: {}, rails: {}, gear: {} };
    e.hero = A.person('hero'); e.mate = A.person('mate'); e.crew = A.person('crew');
    e.pals = [['mate', 0], ['red', 1.62], ['mint', 3.14], ['hero', 4.65]].map(function (q) { var p = A.person(q[0]), a = q[1] + .5; p.root.position.set(CAMP[0] + Math.sin(a) * 1.3, .02, CAMP[1] + Math.cos(a) * 1.3); p.root.rotation.y = a + PI; scene.add(p.root); return p; });
    scene.add(e.hero.root, e.mate.root);
    e.unit = new T.Group(); e.body = A.filmCamera(); e.cone = A.cone(); e.unit.add(e.body, e.cone, e.crew.root); scene.add(e.unit); A.onLayer1(e.unit);
    e.cam = new T.PerspectiveCamera(40, 1.77, .08, 600); e.eye = new T.PerspectiveCamera(40, 1.77, .1, 600); e.eye.layers.enable(1); e.show = new T.PerspectiveCamera(40, 1.77, .1, 600);
    e.flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); e.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); e.quad.frustumCulled = false; e.stage = new T.Scene(); e.stage.add(e.quad);
    function mat(f, u) { return new T.ShaderMaterial({ vertexShader: QUAD, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false }); }
    function v(x) { return { value: x }; }
    e.bright = mat(BRIGHT, { tColor: v(null), px: v(new T.Vector2()) }); e.blur = mat(BLUR, { tColor: v(null), dir: v(new T.Vector2()) });
    e.final = mat(FINAL, { tColor: v(null), tDepth: v(null), tBloom: v(null), px: v(new T.Vector2()), near: v(.1), far: v(600), focus: v(3), aperture: v(0), smear: v(0), bloom: v(.35), sat: v(1), contrast: v(1), vig: v(0), grain: v(0), fade: v(0), time: v(0), gain: v(new T.Vector3(1, 1, 1)), lift: v(new T.Vector3()) });
    return (E = e);
  }
  function target(e, w, h) {
    var k = w + 'x' + h, half = { type: T.HalfFloatType };
    if (e.targets[k]) return e.targets[k];
    var a = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, samples: 4 }), q = [Math.ceil(w / 4), Math.ceil(h / 4)];
    a.depthTexture = new T.DepthTexture(w, h, T.UnsignedIntType);
    // Sizes only change when the window does. Old ones go.
    var keys = Object.keys(e.targets); if (keys.length > 5) { var o = e.targets[keys[0]]; delete e.targets[keys[0]]; o.all.dispose(); o.b1.dispose(); o.b2.dispose(); }
    return (e.targets[k] = { all: a, b1: new T.WebGLRenderTarget(q[0], q[1], half), b2: new T.WebGLRenderTarget(q[0], q[1], half), w: w, h: h });
  }
  function pass(e, m, to) { e.quad.material = m; e.gl.setRenderTarget(to); e.gl.render(e.stage, e.flat); }
  // Draw one camera into one page canvas.
  function shoot(e, cam, box, post, t, fade) {
    var w = box.width, h = box.height, r = target(e, w, h), u = e.final.uniforms, gl = e.gl;
    var sv = cam.view && cam.view.enabled ? cam.view.offsetX : 0; cam.aspect = w / h; if (sv) { cam.setViewOffset(1000, 1000, sv, 0, 1000, 1000); cam.aspect = w / h; } cam.updateProjectionMatrix();
    if (e.cv.width < w || e.cv.height < h) gl.setSize(Math.max(e.cv.width, w), Math.max(e.cv.height, h), false);
    gl.setRenderTarget(r.all); gl.render(e.set.scene, cam);
    e.bright.uniforms.tColor.value = r.all.texture; e.bright.uniforms.px.value.set(1 / w, 1 / h); pass(e, e.bright, r.b1);
    for (var i = 0; i < 2; i++) { var s = (i * 1.6 + 1); e.blur.uniforms.tColor.value = r.b1.texture; e.blur.uniforms.dir.value.set(s / r.b1.width, 0); pass(e, e.blur, r.b2); e.blur.uniforms.tColor.value = r.b2.texture; e.blur.uniforms.dir.value.set(0, s / r.b1.height); pass(e, e.blur, r.b1); }
    u.tColor.value = r.all.texture; u.tDepth.value = r.all.depthTexture; u.tBloom.value = r.b1.texture; u.px.value.set(1 / w, 1 / h); u.near.value = cam.near; u.far.value = cam.far;
    u.focus.value = post.focus || 3; u.aperture.value = (post.aperture || 0) * h / 720; u.smear.value = post.smear || 0; u.bloom.value = post.bloom === undefined ? .4 : post.bloom; u.sat.value = post.sat === undefined ? 1.06 : post.sat; u.contrast.value = post.contrast || 1.04; u.vig.value = post.vig || 0; u.grain.value = post.grain || 0; u.time.value = t; u.fade.value = fade || 0;
    u.gain.value.fromArray(post.gain || [1, 1, 1]); u.lift.value.fromArray(post.lift || [0, 0, 0]);
    gl.setViewport(0, 0, w, h); pass(e, e.final, null);
    box.getContext('2d').drawImage(e.cv, 0, e.cv.height - h, w, h, 0, 0, w, h);
  }

  // Put everything where this moment of this shot needs it.
  function place(e, sh, m, t) {
    var set = e.set, h = sh.hero === false ? null : Object.assign({ x: 0, z: 0, ry: 0, pose: sh.pose || 'stand', t: t }, typeof sh.hero === 'object' ? sh.hero : null, m.hero), mood = sh.mood || ['day'];
    if (m.moods) set.mood(m.moods[0], m.moods[1], m.moods[2]); else set.mood(mood[0], mood[1], m.mood || 0); set.tick(t);
    var c = m.light || [h ? h.x : 0, 1]; set.light(c[0], c[1]);
    set.fence.visible = !!sh.fence; set.table.visible = !!sh.table; if (sh.table) set.table.position.set(sh.table[0], 0, sh.table[1]);
    var u = set.camp.userData; u.mat.visible = sh.camp !== 'fire'; u.fire.visible = sh.camp === 'fire'; u.fire.userData.light.intensity = sh.camp === 'fire' ? u.fire.userData.light.intensity : 0;
    set.kite.visible = !!sh.kite;
    e.pals.forEach(function (p, i) { A.pose(p, 'sit', t, i * 2.3); });
    e.hero.root.visible = !!h;
    if (h) { e.hero.root.position.set(h.x, S.sandY(h.x, h.z), h.z); e.hero.root.rotation.y = h.ry; A.pose(e.hero, sh.kite ? 'hold' : h.pose, h.t, 0); }
    e.mate.root.visible = !!sh.mate; if (sh.mate) { e.mate.root.position.set(sh.mate[0], 0, sh.mate[1]); e.mate.root.rotation.y = sh.mate[2]; A.pose(e.mate, 'stand', t, 4); }
    if (sh.kite) { set.kite.position.set(1.7 + Math.sin(t * .6) * .35, 8.1 + Math.sin(t * .9) * .2, -5.6); string(e, set.kite.position); }
    if (e.line) e.line.visible = !!sh.kite;
  }
  function string(e, k) {
    if (!e.line) { e.line = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({ color: '#FFFFFF' })); e.line.geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(24 * 6), 3)); e.line.frustumCulled = false; e.set.scene.add(e.line); }
    var a = new T.Vector3(.24, 1.72, .33), p = e.line.geometry.attributes.position, i, q = function (f) { return [mix(a.x, k.x, f), mix(a.y, k.y, f) - Math.sin(f * PI) * .5, mix(a.z, k.z, f)]; };
    for (i = 0; i < 24; i++) { p.setXYZ.apply(p, [i * 2].concat(q(i / 24))); p.setXYZ.apply(p, [i * 2 + 1].concat(q((i + 1) / 24))); } p.needsUpdate = true;
  }
  function point(cam, m) { cam.position.fromArray(m.p); cam.up.fromArray(m.up || [0, 1, 0]); cam.lookAt(m.look[0], m.look[1], m.look[2]); if (m.roll) cam.rotateZ(m.roll * PI / 180); cam.fov = m.fov; cam.view = null; if (m.shift) cam.setViewOffset(1000, 1000, m.shift * 1000, 0, 1000, 1000); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }

  // The film camera, what holds it, who works it, and what it sees.
  function outfit(e, sh, name, m, t, wide) {
    var p = m.p, kind = sh.gear, ground = S.sandY(p[0], p[2]), k, g, yaw = Math.atan2(-(m.look[0] - p[0]), -(m.look[2] - p[2]));
    point(e.cam, m); e.cam.aspect = wide;
    e.body.position.copy(e.cam.position); e.body.quaternion.copy(e.cam.quaternion); e.body.translateZ(.42);
    e.cone.userData.set(e.cam, m.d || Math.hypot(p[0] - m.look[0], p[1] - m.look[1], p[2] - m.look[2]));
    if (sh.rails && !e.rails[name]) { e.rails[name] = A.onLayer1(A.rails(sh.rails)); e.unit.add(e.rails[name]); }
    for (k in e.rails) e.rails[k].visible = k === name;
    var id = kind === 'tripod' || kind === 'cart' ? kind + Math.round(Math.max(.3, p[1] - ground) * 10) : kind;
    if (kind !== 'hand' && !e.gear[id]) { e.gear[id] = A.onLayer1(A.gear[kind](Math.max(.3, p[1] - ground))); e.unit.add(e.gear[id]); }
    for (k in e.gear) e.gear[k].visible = k === id;
    g = e.gear[id];
    var bx = e.body.position.x, bz = e.body.position.z;
    if (kind === 'crane') { var base = [m.p[0] - 3.4, m.p[2] + 3.2]; if (!sh.base) sh.base = base; base = sh.base; g.position.set(base[0], S.sandY(base[0], base[1]), base[1]); var arm = g.userData.arm, d = new T.Vector3(bx - base[0], e.body.position.y - .22 - g.position.y - 1.75, bz - base[1]), L = d.length(); arm.lookAt(bx, e.body.position.y - .22, bz); arm.userData.boom.scale.z = L; }
    else if (kind === 'drone') g.position.copy(e.cam.position).add(new T.Vector3(0, .3, 0));
    else if (g) { g.position.set(bx, ground, bz); g.rotation.y = kind === 'cart' && sh.rails ? cartYaw(sh.rails, p) : yaw; }
    var man = e.crew.root; man.visible = kind !== 'drone' && kind !== 'crane' && p[1] > .8 && p[1] < 2;
    if (man.visible) { var back = kind === 'cart' ? .98 : .86; man.position.set(p[0] + Math.sin(yaw) * back, ground + (kind === 'cart' && sh.rails ? .3 : 0) * 0, p[2] + Math.cos(yaw) * back); man.rotation.y = yaw + PI; A.pose(e.crew, 'film', t, 1); }
  }
  function cartYaw(r, p) { var best = 0, d = 1e9; r.forEach(function (q, i) { var k = Math.hypot(q[0] - p[0], q[1] - p[2]); if (k < d) { d = k; best = i; } }); var a = r[Math.max(0, best - 1)], b = r[Math.min(r.length - 1, best + 1)]; return Math.atan2(b[0] - a[0], b[1] - a[1]); }

  function fit(c) { // page pixels, whatever the deck is scaled to
    var r = c.getBoundingClientRect(), k = Math.min(root.devicePixelRatio || 1, 2), w = Math.round(r.width * k), h = Math.round(r.height * k);
    if (w > top) { h = Math.round(h * top / w); w = top; }
    if (w < 8 || h < 8) return false;
    if (Math.abs(c.width - w) > 1 || Math.abs(c.height - h) > 1) { c.width = w; c.height = h; }
    return true;
  }
  function draw(v, now) {
    var e = E, sh = v.shot, dur = (sh.dur || 6.5) * 1000, plays = sh.still ? 1 : sh.plays || PLAYS, run = Math.max(0, now - v.start), all = sh.still ? 12000 : dur * plays, n = Math.min(plays - 1, Math.floor(run / dur));
    // After the last take the wind dies down and the picture rests.
    var over = Math.max(0, run - all) / 1000, t = (v.calm ? 1500 : Math.min(run, all) + 1500 * (1 - Math.exp(-over / 1.5))) / 1000 + 3, u = v.calm || run >= all ? 1 : sh.still ? 0 : (run - n * dur) / dur, fade = 0;
    if (!sh.still && !v.calm && run < all) { if (n < plays - 1) fade = step(.965, 1, u); if (n > 0) fade = Math.max(fade, 1 - step(0, .035, u)); }
    var m = sh.at(u, t); m.post = m.post || {}; if (m.focus) m.post.focus = m.focus;
    if (!fit(v.film)) return true;
    A.awake = v.calm || run >= all; // nobody rests with closed eyes
    place(e, sh, m, t);
    if (v.out && fit(v.out)) { outfit(e, sh, v.name, m, t, v.film.width / v.film.height); e.eye.position.fromArray(sh.out[0]); e.eye.lookAt(sh.out[1][0], sh.out[1][1], sh.out[1][2]); e.eye.fov = sh.out[2]; e.unit.visible = true; shoot(e, e.eye, v.out, { bloom: .25 }, t, fade); }
    if (sh.seen) { outfit(e, sh, v.name, m.unit, t, 1.77); e.cone.visible = false; point(e.eye, m); shoot(e, e.eye, v.film, m.post, t, fade); e.cone.visible = true; }
    else { point(e.cam, m); shoot(e, e.cam, v.film, m.post, t, fade); }
    return !v.calm && over < 7;
  }
  function loop(now) {
    ticking = false;
    // A slow computer gets a smaller picture, not a stuttering one.
    var gap = now - last; last = now;
    if (gap < 250) { seen++; slow += gap; if (seen === 50) { if (slow / seen > 25 && top > 640) top = Math.round(top * .72); seen = slow = 0; } }
    views = views.filter(function (v) { return v.box.isConnected && v.box.querySelector('.cn-film') === v.film && !dead; });
    var on = false;
    views.forEach(function (v) { if (v.rest) return; if (draw(v, now)) on = true; else v.rest = true; });
    if (on) { ticking = true; root.requestAnimationFrame(loop); }
  }
  function go() { if (!ticking) { ticking = true; root.requestAnimationFrame(loop); } }

  function calm() { return (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches) || !!document.querySelector('[data-instant]'); }
  function mount(el, name, delay) {
    var sh = SHOTS[name];
    if (!engine()) return false;
    var out = !sh.plain && !sh.noOut;
    el.classList.add('dm', 'cn'); el.toggleAttribute('data-out', out); el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="cn-main"><canvas class="cn-film"></canvas>' + (sh.grid ? '<i class="cn-grid"></i>' : '') + (sh.plain ? '' : '<i class="cn-mark"></i><b>찍힌 화면</b>') + '</div>' + (out ? '<div class="cn-side"><canvas></canvas><b>밖에서 본 모습</b></div>' : '');
    views.push({ box: el, name: name, shot: sh, film: el.querySelector('.cn-film'), out: out ? el.querySelector('.cn-side canvas') : null, start: root.performance.now() + (delay || 0), calm: calm() });
    go();
    return true;
  }

  var flat = Demos.mount;
  Demos.mount = function (el, name, delay) {
    el.classList.remove('cn'); el.removeAttribute('data-out');
    if (!SHOTS[name] || !mount(el, name, delay)) flat(el, name, delay);
  };
  root.addEventListener('resize', function () { views.forEach(function (v) { v.rest = false; }); go(); });

  // Building the beach takes a moment. Do it before the first film word is on screen.
  function warm() { if (E || dead || !engine()) return; var c = document.createElement('canvas'); c.width = 64; c.height = 36; var sh = SHOTS.dolly, m = sh.at(0, 3); place(E, sh, m, 3); outfit(E, sh, 'dolly', m, 3, 1.77); point(E.eye, { p: sh.out[0], look: sh.out[1], fov: 40 }); shoot(E, E.eye, c, {}, 3, 0); }

  root.addEventListener('load', function () {
    root.setTimeout(function () { if (((root.QuestContent || {}).slides || []).some(function (s) { return s.data && s.data.field === 'camera'; })) (root.requestIdleCallback || root.setTimeout)(warm); }, 2500);
  });

  root.QuestCine = { names: Object.keys(SHOTS), mount: mount, warm: warm, engine: engine, SHOTS: SHOTS };
})(typeof window !== 'undefined' ? window : globalThis);
