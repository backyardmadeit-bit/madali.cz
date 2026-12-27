(function(){
/* Příběh na madali.cz: dvanáct polí šachovnice provází celou stránkou. Data: SACHY = [vrcholy, indexy, těžiště x y z] jezdce a 14 střepů pěšce, SITES = 43 míst z OreOrbit. */
var B='/pribeh/2612a/',ASSET={sachy:B+'sachy.bin',mramor:B+'mramor.webp',tmavy:B+'mramor-tmavy.webp',relief:B+'jezdec-relief.webp',svetloA:B+'svetlo-a.webp',svetloB:B+'svetlo-b.webp',night:B+'zeme-noc.jpg',evropa:B+'europa.webp',day:B+'zeme-den.jpg',water:B+'zeme-voda.jpg',kniha:B+(document.documentElement.lang==='cs'?'kniha-cs.webp':'kniha-en.webp')},
SACHY={"n":25525,"dily":[[10177,55254,-0.043,0.0208,1.1562],[1611,8016,0.0002,-0.0072,0.4496],[1173,6060,0.0159,0.0644,0.3441],[905,4626,-0.0116,0.1633,0.1409],[1908,9660,-0.0268,-0.0185,0.7503],[1026,5367,0.1173,-0.0095,0.246],[797,4026,0.1603,-0.0154,0.0936],[1080,5712,0.0131,-0.1594,0.1512],[1047,5478,-0.0699,-0.0685,0.2525],[1594,8730,0.0039,0.0023,0.9616],[1819,9162,0.0244,0.0187,0.6279],[689,3432,0.1426,0.1191,0.1166],[662,3234,-0.1486,0.1007,0.1441],[312,1497,-0.1805,-0.122,0.104],[725,3405,0.0921,-0.1263,0.0901]]},
SITES=[[41.8028,109.9736],[35.47861,-115.5325],[-28.86,122.54778],[3.97,103.38],[59.39306,27.77417],[59.37583,28.19611],[26.623,101.7546],[58.33444,6.42278],[50.75139,28.72111],[48.47806,34.02806],[-28.7,32.05],[47.22598,12.48871],[40.17,-7.75],[25.83,114.93],[27.7698,111.494],[44.91,-115.33],[38.366,22.687],[51.17,4.9],[-11.76722,27.23694],[-33.86,116.06],[-23.474,-68.3526],[50.735,13.795],[44.53,19.22],[-10.568411,26.195633],[-10.79,25.8],[63.85,23.03],[69.333,88.217],[-2.83,122.16],[63.98,28.02],[-13.313,38.652],[67.68,21.63],[39.03,111.07],[31.03,35.39],[-17.11,-43.81],[59.63,56.77],[49.98,82.65],[40.88,-112.74],[-27.2,22.95],[-1.56,13.27],[5.28,-1.97],[-13.97,136.45],[28.17,109.2],[50.03,15.43]];
(function () {
  'use strict';
  var root = document.documentElement, T = window.THREE, cv = document.getElementById('c'), ren;
  // bez WebGL zůstane stránka obyčejným čitelným textem
  try { ren = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { root.classList.remove('js', 'wide'); return; }
  // „Omezit pohyb“: děj dál řídí prst, vypne se jen to, co se hýbe samo, přiblížení fotky a průjezd při skoku na kotvu
  var klid = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var scene = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, 0.1, 100);
  cam.position.z = 16;
  var W = 0, H = 0, VH = 0, probe = document.getElementById('sonda');
  // H = výška plátna (telefon bez lišty prohlížeče), VH = nejmenší viditelná výška (s lištou): text se nikdy nepřekryje
  // ostrost scény: začíná naplno, a když zařízení nestíhá, ubere (nejníž na 1 bod obrazu na 1 bod stránky)
  var ubrat = 1, soucet = 0, pocet = 0, drive = 0, hlidat = true;
  function hustota() { var p = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.6e6 / (W * H))); return Math.max(Math.min(1, p), p * ubrat); }
  function hlidej(dt) {
    if (!hlidat) return;
    soucet += dt; if (++pocet < 24) return;
    var d = soucet / pocet; soucet = pocet = 0;
    if (drive && d > drive * 0.85) { ubrat = 1; hlidat = false; } // nepomohlo to (brzdí prohlížeč nebo úsporný režim): zpět na plnou ostrost
    else if (d > 23 && hustota() > 1) { drive = d; ubrat *= 0.6; }
    else { drive = 0; return; }
    zmenit = true;
  }
  var zmenit = false, plochy = false, pw = 0, ph = 0; // plochy = texty se do okna nevejdou (velká lupa): obyčejná stránka pod sebou
  function size(force) {
    if (plochy) { if (force !== true && innerWidth === pw && innerHeight === ph) return; plochy = false; force = true; root.classList.add('js'); }
    var w = innerWidth, h = cv.clientHeight, v = Math.min(probe.offsetHeight || h, h);
    if (force !== true && w === W && h === H && v === VH) return;
    W = w; H = h; VH = v;
    ren.setPixelRatio(hustota());
    ren.setSize(W, H, false);
    cam.aspect = W / H;
    var wide = W >= 700 && W > H * 1.15 || W >= 560 && W > H * 1.6; // stejná podmínka je v hlavičce stránek
    root.classList.toggle('wide', wide);
    var nej = Math.max.apply(null, [].map.call(document.querySelectorAll('.card,#intro p'), function (el) { return el.offsetHeight; }));
    if (nej > VH - 62) { plochy = true; pw = innerWidth; ph = innerHeight; root.classList.remove('js', 'wide'); return; }
    evMat.uniforms.wide.value = wide ? 1 : 0; evMat.uniforms.box.value.set(W, H, wide ? H : 0.74 * H);
    document.querySelectorAll('.card').forEach(function (el) { el.style.bottom = wide ? Math.max(20, (VH - 56 - el.offsetHeight) / 2) + 'px' : ''; });
    // každá kapitola: scéna se vejde mezi hlavičku a horní okraj svého textu
    var hh = 2 * 16 * Math.tan(cam.fov * Math.PI / 360), zw = Math.min(W < 700 ? 1 : 1.4, hh * cam.aspect / 4.7);
    if (wide) {
      var x0 = W * 0.46, x1 = W * 0.96, roomW = VH - 56;
      fit = NEED.map(function (n, k) {
        var z = Math.min(1.75, (x1 - x0) * hh / (4.9 * H), roomW * 0.8 * hh / ((k === 1 ? 3.7 : n[0]) * H)), ppw = H * z / hh;
        return [z, H / 2 - n[1] * ppw - (56 + roomW / 2), W / 2 - (x0 + x1) / 2];
      });
      layArc(); dirty = true; return;
    }
    fit = NEED.map(function (n, k) {
      var el = document.querySelector('.card[data-k="' + Math.max(1, k) + '"]');
      var top = VH - el.offsetHeight - parseFloat(getComputedStyle(el).bottom), room = top - 56;
      var z = Math.min(zw, room * 0.88 * hh / (n[0] * H)), ppw = H * z / hh;
      return [z, H / 2 - n[1] * ppw - (56 + room / 2), 0];
    });
    layArc(); dirty = true;
  }
  // [výška scény, svislý střed] v kapitolách 0 až 8
  var NEED = [[3, 0], [3, 0], [2.8, 0], [3.9, 0], [4.2, -0.2], [3.8, 0.05], [1.6, 0.3], [4.1, 0], [3.6, 0]], fit;
  function aim(u) {
    var k = Math.min(7, Math.floor(u)), e = sm(0.1, 0.9, u - k);
    cam.zoom = mix(fit[k][0], fit[k + 1][0], e);
    cam.setViewOffset(W, H, mix(fit[k][2], fit[k + 1][2], e), mix(fit[k][1], fit[k + 1][1], e), W, H);
  }
  var dirty = true, chybi = 0, loader = new T.TextureLoader();
  function tex(k) { chybi++; var t = loader.load(ASSET[k], function () { dirty = true; chybi--; ren.initTexture(t); }); t.anisotropy = 4; return t; }
    var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var sm = function (a, b, v) { var t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  var mix = function (a, b, t) { return a + (b - a) * t; };
  var rnd = function (i) { var s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  /* ---------- šachovnice 4×3, jezdec a pěšec ---------- */
  // skupina deska: x doprava, y od diváka, z nahoru; postavená čelem k divákovi je z ní znak Bohemia Defense
  var SIDE = 0.78, sv = { mramor: { value: tex('mramor') }, tmavy: { value: tex('tmavy') }, relief: { value: tex('relief') }, svA: { value: tex('svetloA') }, svB: { value: tex('svetloB') } };
  [sv.mramor, sv.tmavy].forEach(function (x) { x.value.wrapS = x.value.wrapT = T.RepeatWrapping; x.value.anisotropy = 8; });
  // společné pro všechny díly: oko diváka a poloha figur (x, y, výška nad deskou, síla stínu) v souřadnicích desky
  var oko = { value: new T.Vector3() }, stinJ = { value: new T.Vector4() }, stinP = { value: new T.Vector4() }, zapojit = { value: 0 }, rozestup = { value: 0.8 }, rozbity = { value: 0 };
  var ZILA = 'vec3 zila(sampler2D s, vec3 p, vec3 w){ return texture2D(s,p.yz).rgb*w.x+texture2D(s,p.xz+0.37).rgb*w.y+texture2D(s,p.xy+0.71).rgb*w.z; }';
  var vs = 'attribute vec4 pos; attribute vec4 nor; uniform vec3 stred; uniform mat4 naDesku; varying vec3 vO, vN, vP, vD; varying vec2 vUv; varying float vA, vW;' +
    'void main(){ vec3 p=pos.xyz*2.0; vO=p; vN=nor.xyz; vW=nor.w; vA=pos.w; vUv=uv; vD=(naDesku*vec4(p-stred,1.0)).xyz; vec4 mv=modelViewMatrix*vec4(p-stred,1.0); vP=mv.xyz; gl_Position=projectionMatrix*mv; }';
  var fs = 'uniform sampler2D kamen, relief, svA, svB; uniform mat3 normalMatrix; uniform vec3 oko; uniform float op, tah, tma, zrc, rozestup, rozbity; varying vec3 vO, vN, vP, vD; varying vec2 vUv; varying float vA, vW;' + ZILA +
    'void main(){' +
    // odraz je vidět jen skrz pole šachovnice
    'if(zrc>0.5){ vec3 d=vD-oko; vec2 q=oko.xy-d.xy*oko.z/d.z; vec2 g=q/rozestup+vec2(2.0,1.5); if(g.x<0.0||g.y<0.0||g.x>4.0||g.y>3.0) discard; vec2 e=abs(fract(g)-0.5)*rozestup; if(max(e.x,e.y)>0.39) discard; }' +
    'vec3 N=normalize(vN), w=pow(abs(N),vec3(4.0)); w/=w.x+w.y+w.z; float lom=smoothstep(0.9,0.98,vW), hlava=1.0-smoothstep(0.02,0.2,vW);' +
    'vec3 o=vec3(0.80*vO.x+0.60*vO.y,-0.60*vO.x+0.80*vO.y,vO.z)*0.52; vec3 t=zila(kamen,o,w); vec3 n=normalize(normalMatrix*N);' +
    'vec3 q0=dFdx(vP), q1=dFdy(vP); vec2 s0=dFdx(vUv), s1=dFdy(vUv); float dt=s0.x*s1.y-s1.x*s0.y;' +
    'if(hlava>0.0 && abs(dt)>1e-12){ vec3 r=texture2D(relief,vUv).xyz*2.0-1.0; vec3 S=(q0*s1.y-q1*s0.y)*sign(dt), V=(q1*s0.x-q0*s1.x)*sign(dt); S=normalize(S-n*dot(n,S)); V=normalize(V-n*dot(n,V)); n=normalize(mix(n,normalize(S*r.x+V*r.y+n*r.z),hlava)); }' +
    'if(lom>0.0){ vec3 g=zila(kamen,vO*3.4,w)-0.5; n=normalize(n+(g-dot(g,n)*n)*0.5*lom); }' +
    'vec3 v=normalize(vP), x=normalize(vec3(v.z,0.0,-v.x)), y=cross(v,x); vec2 mc=vec2(dot(x,n),dot(y,n)); float cs=cos(tah), sn=sin(tah); mc=vec2(mc.x*cs-mc.y*sn,mc.x*sn+mc.y*cs)*0.485+0.5;' +
    'vec3 al=mix(pow(t,vec3(1.25))*1.25,mix(t*0.8+0.02,t*0.9+0.34,lom),tma); vec3 c=al*(texture2D(svA,mc).rgb*mix(0.30,1.0,vA)+0.035)*mix(1.0,0.82,lom)+texture2D(svB,mc).rgb*mix(vA*0.85,0.06,lom);' +
    'gl_FragColor=rozbity>0.5?vec4(c,op):vec4(c*op,smoothstep(0.0,0.12,op)); }';
  var KULISY = 'vec3 svetlo=vec3(-2.6,-3.2,5.6);' +
    // stín figury: měkká kapsle od paty po směru světla, s výškou se vzdaluje a rozplývá; k tomu tma těsně pod patou
    'float stin(vec4 f, float vys, vec2 p){ if(f.w<0.004) return 0.0; vec2 s=vec2(0.40,0.46); vec2 a=f.xy+s*f.z, q=p-a, b=s*vys; float k=clamp(dot(q,b)/dot(b,b),0.0,1.0), r=length(q-b*k), m=0.05+0.20*k+0.16*f.z; float d=1.0-smoothstep(0.23-m*0.5,0.23+m,r); float pata=(1.0-smoothstep(0.26,0.46,length(p-f.xy)))*exp(-f.z*7.0); return f.w*max(d*0.72*exp(-f.z*0.55),pata*0.85); }';
  var vsC = 'uniform mat4 naDesku; varying vec3 vB, vD, vN; varying float vF; void main(){ vB=position; vF=normal.z; vD=(naDesku*vec4(position,1.0)).xyz; vN=normalize((naDesku*vec4(normal,0.0)).xyz); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }';
  // líc pole je papírově bílá (znak), rub a hrany jsou mramor (šachovnice)
  var fsC = 'uniform sampler2D mramor, tmavy; uniform float hollow, op, tma, zapojit; uniform vec3 oko; uniform vec4 stinJ, stinP; uniform vec2 misto; varying vec3 vB, vD, vN; varying float vF;' + KULISY +
    'void main(){ vec3 papir=vec3(0.925,0.933,0.914); float lic=step(0.5,vF); vec3 c=papir*(lic>0.5?1.0:0.55); if(hollow>0.5 && max(abs(vB.x),abs(vB.y))<0.2574 && lic>0.5) c=vec3(0.02,0.024,0.027); float a=1.0;' +
    'if(zapojit>0.0){ vec3 n=normalize(vN), L=svetlo-vD, V=normalize(oko-vD); float d2=dot(L,L); L=normalize(L); vec3 H=normalize(L+V);' +
    'vec2 q=abs(vF)>0.5?vB.xy:vec2(vB.x+vB.y,vB.z); vec3 t=tma>0.5?texture2D(tmavy,q*0.55+misto).rgb*0.80+0.014:pow(texture2D(mramor,q*0.42+misto).rgb,vec3(1.3))*1.05;' +
    'float dif=max(dot(n,L),0.0)*47.0/d2, st=n.z>0.5?1.0-max(stin(stinJ,1.75,vD.xy),stin(stinP,1.0,vD.xy)):1.0; float hr=smoothstep(0.39,0.374,max(abs(vB.x),abs(vB.y)));' +
    'float fr=pow(1.0-max(dot(n,V),0.0),4.0); vec3 al=mix(t*mix(1.25,1.0,hr),c,lic); vec3 k=al*(0.07+dif*st)+(pow(max(dot(n,H),0.0),90.0)*0.55*st+fr*0.05)*(1.0-lic);' +
    'c=mix(c,k,zapojit); a*=mix(1.0,1.0-mix(0.10,0.42,fr)*step(0.5,n.z)*(1.0-lic),zapojit); }' +
    'gl_FragColor=vec4(c*op,a*smoothstep(0.0,0.12,op)); }';
  var deska = new T.Group(), figury = new T.Group(), odraz = new T.Group(); scene.add(deska); deska.add(odraz); deska.add(figury); odraz.scale.z = -1;
  var poleGeo = new T.BoxGeometry(SIDE, SIDE, 0.18), pieces = [];
  for (var pi0 = 0; pi0 < 12; pi0++) (function (i) {
    var c = i % 4, r = Math.floor(i / 4), mesh = new T.Mesh(poleGeo, null);
    var uni = { hollow: { value: i >= 10 ? 1 : 0 }, tma: { value: (c + r) % 2 }, op: { value: 1 }, zapojit: zapojit, oko: oko, stinJ: stinJ, stinP: stinP, mramor: sv.mramor, tmavy: sv.tmavy, misto: { value: new T.Vector2(rnd0(i), rnd0(i + 20)) }, naDesku: { value: mesh.matrix } };
    mesh.material = new T.ShaderMaterial({ vertexShader: vsC, fragmentShader: fsC, transparent: true, uniforms: uni });
    mesh.frustumCulled = false; mesh.renderOrder = 4; deska.add(mesh);
    pieces.push({ mesh: mesh, uni: uni, i: i, c: c, r: r, dal: Math.hypot(c - 1, r - 1) });
  })(pi0);
  function rnd0(i) { var s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); }
  // figury a jejich odraz sdílejí geometrii; odraz je celá skupina zrcadlená podle desky
  function figura(k) {
    var d = SACHY.dily[k], tm = k > 0 ? 1 : 0, g = new T.BufferGeometry(), op = { value: 1 }, tah = { value: 0 };
    var o = [figury, odraz].map(function (kam, z) {
      var m = new T.Mesh(g, null);
      m.material = new T.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, transparent: true, extensions: { derivatives: true }, uniforms: { kamen: tm ? sv.tmavy : sv.mramor, relief: sv.relief, svA: sv.svA, svB: sv.svB, tma: { value: tm }, op: op, tah: tah, zrc: { value: z }, oko: oko, rozestup: rozestup, rozbity: rozbity, stred: { value: k ? new T.Vector3(d[2], d[3], d[4]) : new T.Vector3() }, naDesku: { value: new T.Matrix4() } } });
      m.frustumCulled = false; m.renderOrder = z ? 2 : 5; kam.add(m); return m;
    });
    return { g: g, op: op, tah: tah, m: o[0], z: o[1], home: new T.Vector3(d[2], d[3], d[4]), i: k };
  }
  var fig = SACHY.dily.map(function (d, k) { return figura(k); }), kun = fig[0], pesec = fig.slice(1);
  chybi++;
  fetch(ASSET.sachy).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) {
    var n = SACHY.n, A = new Int16Array(b, 0, n * 4), Nn = new Int8Array(b, n * 8, n * 4), U = new Uint16Array(b, n * 12, n * 2), I = new Uint16Array(b, n * 16), v = 0, i = 0;
    fig.forEach(function (p, k) {
      var d = SACHY.dily[k];
      p.g.setAttribute('pos', new T.BufferAttribute(A.subarray(v * 4, (v + d[0]) * 4), 4, true));
      p.g.setAttribute('nor', new T.BufferAttribute(Nn.subarray(v * 4, (v + d[0]) * 4), 4, true));
      p.g.setAttribute('uv', new T.BufferAttribute(U.subarray(v * 2, (v + d[0]) * 2), 2, true));
      p.g.setIndex(new T.BufferAttribute(I.subarray(i, i + d[1]), 1)); v += d[0]; i += d[1];
    });
    dirty = true; chybi--;
  }).catch(function () { chybi--; });

  /* ---------- tah jezdce: s = 0 až 1 mezi portrétem a znakem ---------- */
  var ss = function (a, b, v) { var x = clamp((v - a) / (b - a)); return x * x * x * (x * (6 * x - 15) + 10); }; // rozjezd i dojezd bez škubnutí
  var OSA_X = new T.Vector3(1, 0, 0), OSA_Y = new T.Vector3(0, 1, 0), cil = new T.Vector3(), inv = new T.Matrix4();
  function pole(c, r, roz) { return [(c - 1.5) * roz, (1 - r) * roz]; }
  // dráha střepu pěšce: vějíř doleva a k divákovi
  function letmo(p, b, h) {
    var q = p.home, v = 1 - Math.pow(1 - Math.min(1, h), 1.7), th = 2.0 + rnd(p.i + 40) * 3.1, sp = 2.0 + rnd(p.i + 50) * 1.2;
    return [b[0] + q.x + (Math.cos(th) * sp + q.x * 1.4) * v, b[1] + q.y + (Math.sin(th) * sp * 0.9 + q.y * 1.4) * v, q.z + (p.skok + rnd(p.i + 60) * 0.7) * h - 3.3 * h * h, v];
  }
  // každý střep dostane právě takový odraz, aby desku přeletěl: ležící tmavý střep vypadá na světlém poli jako díra
  pesec.forEach(function (p) {
    var b = pole(1, 1, 0.8), h, v; p.skok = 1.1;
    for (h = 0; h <= 1; h += 0.004) { v = letmo(p, b, h); if (Math.abs(v[0]) > 1.7 || Math.abs(v[1]) > 1.3) break; if (v[2] < Math.min(0.16, p.home.z)) { p.skok += 0.1; h = 0; if (p.skok > 5) break; } }
  });
  function tahni(u, t) {
    var s = clamp(u - 1), born = sm(0.45, 0.93, u), kA = ss(0.01, 0.25, s), kS = ss(0, 0.2, s), vedle = root.classList.contains('wide') ? 1 : 0, kB = ss(0.47, 0.88, s);
    var roz = mix(0.8, 0.9, ss(0.56, 0.9, s)); rozestup.value = roz;
    // jezdec: první tah sebere pěšce, druhým odskočí z desky do tmy
    var a = pole(3, 2, roz), b = pole(1, 1, roz), c = pole(-1, 0, roz);
    var j1 = clamp((s - 0.24) / 0.18), j2 = clamp((s - 0.53) / 0.2), e1 = ss(0, 1, j1) * 0.5 + sm(0, 1, j1) * 0.5, e2 = ss(0, 1, j2) * 0.5 + sm(0, 1, j2) * 0.5;
    var x = j2 > 0 ? mix(b[0], c[0], e2) : mix(a[0], b[0], e1), y = j2 > 0 ? mix(b[1], c[1], e2) : mix(a[1], b[1], e1);
    var z = 1.2 * 4 * e1 * (1 - e1) + 1.1 * 4 * e2 * (1 - e2);
    var pred = sm(0.17, 0.235, s) * (1 - sm(0.24, 0.3, s)) + sm(0.47, 0.525, s) * (1 - sm(0.53, 0.6, s));
    var naklon = -0.13 * pred + 0.34 * Math.sin(e1 * 6.28318) * (1 - 0.3 * e1) + 0.3 * Math.sin(e2 * 6.28318);
    var kym = Math.sin(t * 0.5) * 0.035 * (1 - sm(0.12, 0.2, s));
    var yaw = mix(-0.72, -2.03, ss(0.05, 0.26, s)) + (1 - born) * 0.7 + kym;
    [kun.m, kun.z].forEach(function (m) { m.position.set(x, y, z); m.rotation.order = 'ZXY'; m.rotation.set(naklon, 0, yaw); });
    kun.op.value = born * (1 - sm(0.45, 0.9, j2)); kun.tah.value = Math.sin(t * 0.25) * 0.08;
    stinJ.value.set(x, y, z, born * (1 - sm(0.3, 0.8, j2)));
    // pěšec: rozbije se v okamžiku, kdy na něj jezdec dopadne
    var h = (s - 0.374) / 0.2, hit = h > 0; rozbity.value = hit && h < 1 ? 1 : 0; var pa = sm(0.08, 0.19, s);
    stinP.value.set(b[0], b[1], 0, pa * (1 - sm(0.374, 0.395, s)));
    pesec.forEach(function (p) {
      var q = p.home, X = b[0] + q.x, Y = b[1] + q.y, Zz = q.z, rx = 0, ry = 0, o = pa;
      if (hit) {
        var v = letmo(p, b, h); X = v[0]; Y = v[1]; Zz = v[2]; v = v[3];
        rx = (rnd(p.i + 70) - 0.5) * 7 * v; ry = (rnd(p.i + 80) - 0.5) * 7 * v; o = 1 - sm(0.55, 1, h);
      }
      p.op.value = o; [p.m, p.z].forEach(function (m) { m.visible = o > 0.004; m.position.set(X, Y, Zz); m.rotation.set(rx, ry, 0); }); if (hit) p.z.visible = false;
    });
    // pole: dopad jimi projde jako vlna, po odskoku se jedno po druhém otočí lícem nahoru
    zapojit.value = 1 - sm(0.8, 0.93, s);
    pieces.forEach(function (p) {
      var w = pole(p.c, p.r, roz), dk = Math.hypot(p.c - 3, p.r - 2), fl = ss(0.565 + p.dal * 0.05, 0.725 + p.dal * 0.05, s), g = (s - 0.405 - p.dal * 0.022) / 0.1;
      var vlna = g > 0 && g < 1 ? -Math.sin(g * 6.28318) * (1 - g) * 0.11 / (0.7 + p.dal) : 0;
      p.mesh.position.set(w[0], w[1], -0.09 * (1 - fl) + vlna + Math.sin(Math.PI * fl) * 0.36);
      p.mesh.quaternion.setFromAxisAngle(Math.abs(p.c - 1) >= Math.abs(p.r - 1) && p.dal > 0 ? OSA_Y : OSA_X, Math.PI * (1 - fl));
      p.mesh.scale.setScalar(1); p.uni.op.value = p.i === 11 ? born : sm(0.02 + dk * 0.03, 0.09 + dk * 0.045, s); p.mesh.visible = p.uni.op.value > 0.004;
    });
    // pohled: zblízka na jezdce, potom nad celou desku a nakonec kolmo na znak
    var elev = mix(mix(0.13, 0.66, kA), Math.PI / 2, kB), S = mix(mix(1.86 * mix(0.62, 1, born), vedle ? 0.98 : 1.1, kS), 1, kB);
    deska.rotation.set(-(Math.PI / 2 - elev), 0, mix(mix(0.1, 0.42, kA), 0, kB)); deska.scale.setScalar(S);
    cil.set(mix(mix(a[0], x * 0.42, kA), 0, kB), mix(mix(a[1], y * 0.2 + 0.03, kA), 0, kB), mix(mix(0.93, 0.36 + z * 0.3, kA), 0, kB)).multiplyScalar(-S).applyEuler(deska.rotation); deska.position.copy(cil);
    figury.visible = kun.op.value > 0.004 || (s > 0.03 && s < 0.6); odraz.visible = figury.visible && s < 0.75;
    deska.updateMatrixWorld(true); inv.copy(deska.matrixWorld).invert(); oko.value.copy(cam.position).applyMatrix4(inv);
    fig.forEach(function (p) { p.m.material.uniforms.naDesku.value.copy(p.m.matrix); p.z.material.uniforms.naDesku.value.multiplyMatrices(odraz.matrix, p.z.matrix); });
  }
  function odlozit() { if (!figury.visible && deska.scale.x === 1 && !deska.position.lengthSq() && !zapojit.value) return; figury.visible = odraz.visible = false; zapojit.value = 0; deska.rotation.set(0, 0, 0); deska.position.set(0, 0, 0); deska.scale.setScalar(1); }

  /* ---------- zeměkoule, která se rozbalí do mapy ---------- */
  var R = 1.85;
  var BW = 2.3, BH = 3.45; // kniha; mapa leží na její dvoustraně
  // flat1 = rozvinutí: koule se rozevírá od zadního poledníku (poloměr roste, přední bod drží), nic se nepřekládá a textura neskáče
  // fold = zavírání knihy: levá půlka mapy se otáčí s deskou kolem hřbetu
  var globeMat = new T.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: { night: { value: tex('night') }, day: { value: tex('day') }, water: { value: tex('water') }, flat1: { value: 0 }, op: { value: 0 }, lon0: { value: 0 }, fold: { value: 0 }, sc: { value: 1 } },
    vertexShader: 'uniform float flat1, lon0, fold, sc; varying vec2 vUv; varying float vF;' +
      'void main(){ float d=(uv.x-0.5)*6.28318, lat=(uv.y-0.5)*3.14159, k=max(1.0-flat1,0.002), r=' + R.toFixed(2) + '/k*sc;' +
      'vec3 p=vec3(cos(k*lat)*sin(k*d)*r, sin(k*lat)*r, (cos(k*lat)*cos(k*d)-1.0)*r+mix(' + R.toFixed(2) + '*sc,-0.03,flat1));' +
      'if(fold>0.0 && p.x<0.0){ float a=(fold-1.0)*3.14159, q=-p.x; p=vec3(q*cos(a)+0.03*sin(a), p.y, 0.03*cos(a)-q*sin(a)); }' +
      'p.x-=' + (BW / 2).toFixed(2) + '; vF=cos(k*lat)*cos(k*d); vUv=vec2(uv.x+lon0/6.28318, uv.y);' +
      'gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0); }',
    fragmentShader: 'uniform sampler2D night, day, water; uniform float flat1, op; varying vec2 vUv; varying float vF;' +
      'void main(){ float w=texture2D(water,vUv).r; vec3 d=texture2D(day,vUv).rgb; vec3 n=texture2D(night,vUv).rgb;' +
      'vec3 land=mix(vec3(0.25,0.27,0.26),vec3(0.035,0.045,0.055),w);' +
      'vec3 c=land+d*0.12+pow(n,vec3(1.4))*1.1;' +
      'c*=mix(0.35+0.75*clamp(vF,0.0,1.0),1.0,flat1);' +
      'gl_FragColor=vec4(c,op); }' });
  ['night', 'day', 'water'].forEach(function (k) { globeMat.uniforms[k].value.wrapS = T.RepeatWrapping; });
  var globe = new T.Mesh(new T.PlaneGeometry(4.2, 2.1, 128, 64), globeMat);
  globe.frustumCulled = false; globe.renderOrder = 1; scene.add(globe); // kreslí se před čtverci, nikdy je neořízne

  var dotGeo = new T.PlaneGeometry(0.07, 0.07);
  var dots = SITES.map(function (s) {
    var m = new T.Mesh(dotGeo, new T.MeshBasicMaterial({ color: 0xeceee9, transparent: true, depthTest: false }));
    m.renderOrder = 3; scene.add(m);
    return { m: m, lat: s[0] * Math.PI / 180, lon: s[1] * Math.PI / 180 };
  });
  var TARGET = [12, 22, 5, 0, 39, 32, 38, 6, 24, 37, 29, 3], PORADI = [5, 8, 11, 3, 6, 9, 0, 10, 4, 2, 1, 7]; // 12 ze 43 míst, na která díly dosednou: jsou vidět po celou dobu a cesty k nim se nekříží
  // stejný výpočet jako ve vertexovém shaderu, aby body držely na mapě; vrací, jak moc je místo přivrácené
  function place(lat, lon, lon0, flat, out) {
    var d = lon - lon0; d = ((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    var k = Math.max(1 - flat, 0.002), r = R / k * roll(flat), v = Math.cos(k * lat) * Math.cos(k * d);
    out.set(Math.cos(k * lat) * Math.sin(k * d) * r, Math.sin(k * lat) * r, (v - 1) * r + mix(R * roll(flat), -0.03, flat) + 0.02);
    return v;
  }
  // měřítko při rozvíjení: šířka na obrazovce jde plynule od koule (1,85) k mapě (2,1)
  function roll(flat) { var k = Math.max(1 - flat, 0.002), a = k >= 0.5 ? R / k : R / k * Math.sin(k * Math.PI); return mix(R, 2.1, flat) / a; }

  /* ---------- kniha ---------- */
  var book = new T.Group(); scene.add(book);
  var coverTex = tex('kniha');
  // list papíru, který se ke hřbetu ztmavuje; strana 1 = pravá stránka, -1 = levá (vnitřek desky)
  function list(strana, barva) {
    var g = new T.PlaneGeometry(BW * 0.97, BH * 0.97, 24, 1), x = g.attributes.position, c = [], b = new T.Color(barva);
    for (var i = 0; i < x.count; i++) { var v = 0.66 + 0.34 * sm(0, 0.3, x.getX(i) / (BW * 0.97) + 0.5); c.push(b.r * v, b.g * v, b.b * v); }
    g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
    return new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: strana > 0 ? T.FrontSide : T.BackSide, transparent: true }));
  }
  var page = list(1, 0xd9d8d0), pageMat = page.material; page.position.set(-BW * 0.015, 0, -0.06); book.add(page);
  var hinge = new T.Group(); hinge.position.x = -BW / 2; book.add(hinge);
  var cover = new T.Mesh(new T.PlaneGeometry(BW, BH), new T.MeshBasicMaterial({ map: coverTex, side: T.FrontSide, transparent: true }));
  cover.position.x = BW / 2; hinge.add(cover);
  var inside = list(-1, 0xd3d2c9); // otevřená deska leží ve stejné rovině jako stránka
  inside.position.set(BW * 0.485, 0, 0.055); hinge.add(inside);

  /* ---------- start z Prahy: světelná dráha jako na snímku s dlouhou expozicí ---------- */
  var P0 = new T.Vector2(), P1 = new T.Vector2(), P2 = new T.Vector2(), SEG = 90;
  function arcAt(s, out) {
    var a = (1 - s) * (1 - s), b = 2 * s * (1 - s), c = s * s;
    out.x = a * P0.x + b * P1.x + c * P2.x; out.y = a * P0.y + b * P1.y + c * P2.y; return out;
  }
  function layArc() { // Praha v obrázku noční Evropy leží na [463, 597] z 960 × 1080
    var hh = 2 * 16 * Math.tan(cam.fov * Math.PI / 360), ppw = H * fit[8][0] / hh, sc = Math.max(W / 1920, (root.classList.contains('wide') ? 1 : 0.74) * H / 1080);
    var toW = function (x, y, o) { o.set((x - W / 2 + fit[8][2]) / ppw, (H / 2 - fit[8][1] - y) / ppw); };
    var px = W / 2 + (463 - 480) * sc, py = 597 * sc;
    toW(px, py, P0); toW(px + W * 0.03, py - (py - 56) * 0.78, P1); toW(W * 0.93, 56 + (py - 56) * 0.12, P2);
    var pos = trail.geometry.attributes.position, p = new T.Vector2(), n = new T.Vector2();
    for (var i = 0; i <= SEG; i++) {
      var s = i / SEG; arcAt(s, p); arcAt(Math.min(1, s + 0.01), n); if (s > 0.99) { arcAt(0.98, n); n.sub(p).multiplyScalar(-1); } else n.sub(p);
      n.normalize(); var w = 0.16;
      pos.setXYZ(i * 2, p.x - n.y * w, p.y + n.x * w, -0.1); pos.setXYZ(i * 2 + 1, p.x + n.y * w, p.y - n.x * w, -0.1);
    }
    pos.needsUpdate = true;
  }
  var tg0 = new T.BufferGeometry(), tuv = [], tin = [];
  for (var ti = 0; ti <= SEG; ti++) { tuv.push(0, ti / SEG, 1, ti / SEG); if (ti < SEG) { var tb = ti * 2; tin.push(tb, tb + 1, tb + 2, tb + 2, tb + 1, tb + 3); } }
  tg0.setAttribute('position', new T.Float32BufferAttribute(new Float32Array((SEG + 1) * 6), 3));
  tg0.setAttribute('uv', new T.Float32BufferAttribute(tuv, 2)); tg0.setIndex(tin);
  /* noční Evropa přes celé plátno (na výšku 74 % a dole do ztracena, na šířku ztmavená pod textem) */
  var evMat = new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false,
    uniforms: { map: { value: tex('evropa') }, box: { value: new T.Vector3() }, wide: { value: 0 }, op: { value: 0 }, ty: { value: 0 }, sc: { value: 1 } },
    vertexShader: 'varying vec2 v; void main(){ v = vec2(uv.x, 1.0 - uv.y); gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'varying vec2 v; uniform sampler2D map; uniform vec3 box; uniform float wide, op, ty, sc; void main(){' +
      'vec2 c = vec2(box.x, box.z) * 0.5, q = (v * box.xy - c - vec2(0.0, ty)) / sc + c; if (q.y < 0.0 || q.y > box.z) discard;' +
      'float s = max(box.x / 1920.0, box.z / 1080.0); vec3 col = texture2D(map, vec2((q.x - c.x) / (1920.0 * s) + 0.5, 1.0 - q.y / (1080.0 * s))).rgb;' +
      'float x = q.x / box.x, a = x < 0.34 ? mix(1.0, 0.72, clamp((x - 0.08) / 0.26, 0.0, 1.0)) : 0.72 * (1.0 - clamp((x - 0.34) / 0.24, 0.0, 1.0));' +
      'col = mix(col, vec3(0.0196, 0.0235, 0.0275), a * wide); gl_FragColor = vec4(col, op * (wide > 0.5 ? 1.0 : 1.0 - clamp((q.y / box.z - 0.62) / 0.38, 0.0, 1.0))); }' });
  var evr = new T.Mesh(new T.PlaneGeometry(2, 2), evMat); evr.frustumCulled = false; evr.renderOrder = -10; evr.visible = false; scene.add(evr);
  var trail = new T.Mesh(tg0, new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
    uniforms: { head: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'uniform float head; varying vec2 vUv; void main(){ if(vUv.y>head) discard; float x=abs(vUv.x-0.5)*2.0;' +
      'float core=exp(-x*x*34.0)*1.25, glow=exp(-x*x*7.0)*0.32*(1.0-x); float near=exp(-(head-vUv.y)*5.0);' +
      'vec3 c=mix(vec3(1.0,0.62,0.28),vec3(1.0,0.95,0.86),near); float k=(core+glow)*(0.72+0.5*near)*smoothstep(0.0,0.03,head-vUv.y+0.02);' +
      'gl_FragColor=vec4(c*k,k); }' }));
  trail.frustumCulled = false; trail.renderOrder = 2; scene.add(trail);

  /* ---------- díly v jednotlivých kapitolách ---------- */
  var tmp = new T.Vector3(), ap = new T.Vector2();
  function unroll(u) { return sm(3.16, 3.56, u); }
  // stav dílu v kapitole k: [x, y, z, měřítko, m (0 kámen, 1 čtverec), rotY]
  function state(p, k, u, t, lon0) {
    var i = p.i, c = p.c, rr = p.r;
    if (k === 2) return [(c - 1.5) * 0.9, (1 - rr) * 0.9, 0, 1, 1, 0];
    if (k === 3) { var s = dots[TARGET[i]]; place(s.lat, s.lon, lon0, unroll(u), tmp); return [tmp.x, tmp.y, tmp.z + 0.05, 0.17, 1, 0]; }
    if (k === 4) return [(i - 5.5) * 0.3, -BH / 2 - 0.35, 0, 0.24, 1, 0];
    if (k === 5) { var lit = sm(-0.05, 0.05, (u - 4.55) * 1.3 - i / 12); return [-1.3 + i * 0.24 + Math.sin(i * 1.3) * 0.22, 1.75 - i * 0.31, 0, 0.16 + 0.09 * lit, 1, 0]; }
    if (k === 6) return [(i % 6 - 2.5) * 0.62, 0.6 - Math.floor(i / 6) * 0.62, 0, 0.62, 1, 0];
    if (k === 7) { var a = i / 12 * 6.28318 + (u - 7) * 2.2 + t * 0.12; return [Math.cos(a) * 1.75, Math.sin(a) * 1.75, Math.sin(a * 2) * 0.3, 0.3, 1, a]; }
    // díly letí po dráze za sebou, první je nejvýš
    var sp = 1 - i * 0.072; arcAt(sp, ap); return [ap.x, ap.y, 0, mix(0.17, 0.07, sp), 1, 0];
  }

  var cur = { u: 0 };
  function render(u, t) {
    aim(u);
    var k = Math.floor(u), f = u - k;
    var e = sm(0.12, 0.88, f);
    var lon0 = mix(1.75, 0.17, sm(2.3, 3.6, u)); // od Číny k Evropě a Africe
    var flat = unroll(u);
    if (u < 2) tahni(u, t); else { odlozit();
    pieces.forEach(function (p) {
      var a = state(p, k, u, t, lon0), b = state(p, Math.min(k + 1, 8), u, t, lon0);
      var d = k === 4 ? sm(0.4 + rnd(p.i) * 0.08, 0.84 + rnd(p.i + 5) * 0.12, f) // čtverce počkají, až kniha zmizí
        : k === 2 ? sm(0.34, 0.86, f) // nejdřív se zmenší na místě, až potom se rozejdou po zeměkouli
        : k === 3 ? sm(0.14 + PORADI[p.i] * 0.018, 0.6 + PORADI[p.i] * 0.026, f) // jeden po druhém sjedou z mapy do řady pod knihou, pořadí hlídá, aby se nepřekryly
        : sm(0.08 + rnd(p.i) * 0.14, 0.82 + rnd(p.i + 5) * 0.14, f);
      var arc = k > 3 ? Math.sin(Math.PI * d) : 0;
      p.mesh.position.set(mix(a[0], b[0], d), mix(a[1], b[1], d),
        mix(a[2], b[2], d) + arc * (rnd(p.i + 9) * 1.4));
      p.mesh.scale.setScalar(mix(a[3], b[3], k === 2 ? sm(0.06, 0.46, f) : d));
      if (k === 7) { // nejdřív se kruh stáhne do Prahy, potom díly vyletí po dráze
        var go = clamp((f - 0.08) / 0.34), g2 = go * go * (3 - 2 * go), fly = sm(0.42 + p.i * 0.018, 0.78 + p.i * 0.018, f), sp = (1 - p.i * 0.072) * fly;
        arcAt(sp, ap);
        p.mesh.position.set(mix(a[0], ap.x, g2), mix(a[1], ap.y, g2), mix(a[2], 0, g2));
        p.mesh.scale.setScalar(mix(mix(a[3], 0.1, g2), b[3], fly));
      }
      p.uni.op.value = 1;
      p.mesh.rotation.set(k === 2 || k === 5 ? Math.sin(t * 0.8 + p.i) * 0.06 * sm(0, 0.12, f) * (1 - sm(0.88, 1, f)) : 0, mix(a[5], b[5], d), 0);
      p.mesh.visible = p.mesh.scale.x > 0.005;
    }); }
    /* zeměkoule: objeví se, až jsou čtverce malé, a rozvine se do mapy */
    var gin = sm(2.3, 2.75, u), close = sm(3.64, 3.95, u);
    globeMat.uniforms.op.value = gin;
    globeMat.uniforms.flat1.value = flat;
    globeMat.uniforms.lon0.value = lon0;
    globeMat.uniforms.fold.value = close;
    globeMat.uniforms.sc.value = roll(flat);
    globe.visible = gin > 0 && u < 3.96;
    var gs = mix(0.86, 1, gin);
    globe.scale.setScalar(gs);
    dots.forEach(function (d, i) {
      var front = place(d.lat, d.lon, lon0, flat, tmp);
      d.m.position.copy(tmp).multiplyScalar(gs);
      var on = sm(0, 0.04, sm(2.6, 3.05, u) - i / 46);
      d.m.material.opacity = on * clamp(front * 3) * (1 - sm(3.46, 3.6, u));
      d.m.visible = d.m.material.opacity > 0.01;
    });
    /* kniha: mapa leží na dvoustraně, levá půlka se i s deskou zavře do obálky */
    var bin = sm(3.5, 3.64, u), bout = sm(4.12, 4.48, u); // odchod: neprůhledná se zmenší k řadě čtverců
    book.visible = bin > 0 && bout < 1;
    pageMat.opacity = inside.material.opacity = bin;
    cover.visible = close > 0.4;
    page.scale.y = hinge.scale.y = mix(0.72, 1, bin);
    hinge.rotation.y = -Math.PI * (1 - close);
    book.position.x = BW / 2 * (1 - close); // otevřená má uprostřed hřbet, zavřená obálku
    globe.position.x = BW / 2 * (1 - close) + (gs - 1) * BW / 2;
    book.rotation.y = Math.sin(t * 0.45) * 0.06 * sm(3.96, 4.1, u) + bout * -0.5;
    book.scale.setScalar(1 - bout); book.position.y = bout * (-BH / 2 - 0.15);
    /* raketa a výstup nad noční Evropu */
    trail.material.uniforms.head.value = sm(7.42, 7.78, u); trail.visible = u > 7.42;
    var es = sm(7.14, 7.5, u);
    evr.visible = es > 0; evMat.uniforms.op.value = es; evMat.uniforms.ty.value = (1 - es) * 0.38 * H; evMat.uniforms.sc.value = mix(1.35, 1, es);
    ren.render(scene, cam);
  }

  /* ---------- DOM: úvodní fotka a texty ---------- */
  var foto = document.getElementById('foto'), secs = [].slice.call(document.querySelectorAll('.sp'));
  var intro = document.getElementById('intro'), cards = [].slice.call(document.querySelectorAll('.card'));
  var over = 0; // o kolik je stránka posunutá za poslední kapitolu (patička)
  function dom(u) {
    cv.style.transform = over > 0 ? 'translate3d(0,' + (-over) + 'px,0)' : 'none'; // konec stránky: s patičkou odjede celá scéna
    var fo = 1 - sm(0.2, 0.58, u), io = 1 - sm(0.06, 0.34, u);
    foto.style.visibility = fo > 0 ? 'visible' : 'hidden'; foto.style.opacity = fo;
    if (fo > 0) foto.style.transform = klid ? 'none' : 'scale(' + (1 + sm(0.02, 0.66, u) * 4.5) + ')';
    intro.style.opacity = io; intro.style.pointerEvents = io > 0.5 ? 'auto' : 'none';
    intro.style.transform = 'translate3d(0,' + (klid ? 0 : -u * 90) + 'px,0)';
    cards.forEach(function (el) {
      var k = +el.dataset.k, d = u - k;
      var o = k === 8 ? sm(-0.3, -0.05, d) : k === 1 && d > 0 ? 1 - sm(0.40, 0.50, d) : k === 2 && d < 0 ? sm(-0.24, -0.1, d) : 1 - sm(0.2, k === 7 ? 0.32 : 0.42, Math.abs(d));
      el.style.opacity = o; el.style.pointerEvents = o > 0.5 ? 'auto' : 'none';
      el.style.transform = 'translate3d(0,' + (k === 8 && over > 0 ? -over : klid ? 0 : -d * (k === 1 && d > 0 || k === 2 && d < 0 ? 150 : 70)) + 'px,0)';
    });
  }
  // kapitoly nejsou stejně dlouhé: tah jezdce má víc místa, aby se dal v klidu přečíst
  function mista() { var o = secs[0].offsetTop; return secs.map(function (e) { return e.offsetTop - o; }); }
  function kam(u) { var o = mista(), k = Math.min(o.length - 2, Math.floor(u)); return o[k] + (o[k + 1] - o[k]) * (u - k); }
  var krok = 0, misto = 0;
  function target() {
    var o = mista(), n = o.length - 1, y, k = 0;
    if (krok && Math.abs(o[n] - krok) > 1) scrollTo({ top: kam(misto), behavior: 'instant' }); // otočení displeje: zůstat ve stejné kapitole
    krok = o[n]; y = Math.max(0, scrollY); over = Math.max(0, y - o[n]);
    while (k < n - 1 && y >= o[k + 1]) k++;
    return misto = Math.min(n, k + (y - o[k]) / (o[k + 1] - o[k]));
  }
  // klávesnice: odkaz, na který se přejde tabulátorem, přivolá svou kapitolu
  document.addEventListener('focusin', function (e) {
    var c = e.target.closest && e.target.closest('.card'); if (!c || !e.target.matches(':focus-visible')) return;
    if (Math.abs(target() - c.dataset.k) > 0.25) scrollTo({ top: kam(+c.dataset.k), behavior: 'instant' });
  });
  // při otevření uprostřed stránky (kotva, návrat) scéna naskočí rovnou na místo, nepřehrává se od začátku
  var nacteno = 0; addEventListener('load', function () { nacteno = performance.now(); setTimeout(function () { root.classList.add('hladce'); }, 400); });
  // příprava předem: každá část scény se po načtení jednou vykreslí do jediného bodu, jinak by se posouvání zaseklo, když se poprvé objeví
  var predem = [0.7, 1.33, 1.45, 1.7, 2.9, 3.75, 4.2, 7.6];
  function priprav() {
    ren.setScissorTest(true); ren.setScissor(0, 0, 1, 1); render(predem.shift(), 0); ren.setScissorTest(false); dirty = true;
  }
  // totéž pro vrstvy stránky: prohlížeč si zvětšení a průhlednost připraví hned po načtení, ne až při prvním posunu
  var zahrato = 0;
  function zahrat() {
    if (++zahrato > 15) return;
    foto.style.transform = 'scale(1.0015)'; intro.style.opacity = 0.995; if (zahrato > 5) foto.style.opacity = 0.995; if (zahrato > 9) cards[0].style.opacity = 0.004;
  }
  var last = 0, t = 0, lastU = -1, lastOver = -1, rych = 0, klidu = 0, dotyk = false;
  addEventListener('touchstart', function () { dotyk = true; }, { passive: true }); addEventListener('wheel', function () { dotyk = false; }, { passive: true });
  function loop(now) {
    requestAnimationFrame(loop); if (plochy) return;
    var dt = last ? Math.min(100, now - last) : 16.7; last = now;
    var tg = target();
    if ((klid && Math.abs(tg - cur.u) > 1.2) || !nacteno || now < nacteno + 250 || Math.abs(tg - cur.u) < 0.0004 && Math.abs(rych) < 0.004) { cur.u = tg; rych = 0; }
    else { // kriticky tlumená pružina: na rozdíl od prostého dojíždění neškubne při každém zoubku kolečka
      var om = 2 / (dotyk ? 0.075 : 0.15), h = dt / 1000, x0 = cur.u - tg, ex = Math.exp(-om * h), pom = (rych + om * x0) * h;
      cur.u = tg + (x0 + pom) * ex; rych = (rych - om * pom) * ex;
    }
    klidu = Math.abs(tg - cur.u) > 0.0004 || dirty ? 0 : klidu + dt / 1000;
    var ziv = klid ? 0 : 1 - sm(10, 13, klidu);
    t += dt / 1000 * ziv;
    if (nacteno && now > nacteno + 800 && Math.abs(tg - cur.u) > 0.002) hlidej(dt); // jen za pohybu, po načtení
    if (zmenit && klidu > 0.15) { zmenit = false; ren.setPixelRatio(hustota()); dirty = true; } // ostrost se mění jen vstoje
    if (predem.length && !chybi && nacteno) priprav();
    var stoji = cur.u === lastU && over === lastOver && !dirty;
    if (stoji && !ziv) return;
    lastU = cur.u; lastOver = over; dirty = false;
    dom(cur.u); render(cur.u, t);
    if (zahrato < 16 && nacteno && !klid && cur.u < 0.004) zahrat();
  }
  cv.addEventListener('webglcontextrestored', function () { dirty = true; });
  addEventListener('resize', function () { size(); });
  size();
  if (document.fonts) document.fonts.ready.then(function () { size(true); });
  addEventListener('load', function () { size(true); });
  requestAnimationFrame(loop);
})();
})();
