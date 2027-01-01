// Disko kugla: svako ogledalce je jedan artikal. Čisti WebGL, bez biblioteka.
// Svjetlo koje ogledalca bacaju na zid je izračunato iz istog okretanja, pa se zrake miču kad kupac zavrti kuglu.
const VS_OGLEDALO = `
attribute vec2 q; attribute vec4 a; attribute vec3 b; attribute vec3 u;
uniform mat3 R; uniform vec2 C; uniform vec2 S; uniform float r, t, dur, izb, izv, had, hav;
varying vec2 vUv; varying vec3 vN; varying vec3 vP; varying float vK; varying vec2 vQ; varying float vB;
void main(){
  float la=a.x, lo=a.y; vec3 n=vec3(cos(la)*sin(lo),sin(la),cos(la)*cos(lo));
  vec3 tx=vec3(cos(lo),0.,-sin(lo)); vec3 ty=cross(n,tx);
  float p=clamp((t-u.z)/dur,0.,1.); p=p*p*(3.-2.*p); float g=p*3.14159265;
  float k=p<.5?u.x:u.y; if(p>=.5) g-=3.14159265;
  vec3 nn=normalize(n+tx*b.x+ty*b.y); vec3 yy=normalize(ty-nn*dot(ty,nn)); vec3 xx=cross(yy,nn);
  vec3 y2=yy*cos(g)+nn*sin(g); vec3 n2=nn*cos(g)-yy*sin(g);
  float jeh=1.-step(.5,abs(b.z-had)); float jei=1.-step(.5,abs(b.z-izb));
  float dig=jeh*hav*.07+jei*izv*.3; float uv=1.+jeh*hav*.14+jei*izv*.9;
  vec3 P=n*(1.+dig+sin(p*3.14159265)*.05)+(xx*q.x*a.z+y2*q.y*a.w)*uv;
  P=R*P; vN=R*n2; vP=P; vK=k; vQ=q; vB=fract(b.z*.6180339);
  vUv=vec2(q.x*.5+.5,.5-q.y*.5);
  float z=4./(4.-P.z); vec2 s=C+P.xy*r*z*vec2(1.,1.);
  gl_Position=vec4(s/S*2.-1.,-P.z*.3,1.);
}`
const FS_OGLEDALO = `
precision mediump float; uniform sampler2D T; uniform float N; uniform vec3 boja; uniform float ima;
varying vec2 vUv; varying vec3 vN; varying vec3 vP; varying float vK; varying vec2 vQ; varying float vB;
vec3 soba(vec3 d){
  vec3 sr=vec3(.80,.79,.84); vec3 c=mix(mix(boja,sr,.3)*.55,mix(mix(boja,sr,.45),vec3(1.),.45),smoothstep(-.55,.7,d.y));
  c=mix(c,vec3(1.),smoothstep(.86,.93,dot(d,normalize(vec3(-.55,.6,.58)))));
  c=mix(c,vec3(1.),.75*smoothstep(.93,.97,dot(d,normalize(vec3(.75,.15,.6)))));
  c=mix(c,vec3(.13,.09,.17),.8*smoothstep(.25,.75,-d.y)*(1.-abs(d.x)*.5));
  c=mix(c,vec3(.13,.09,.17),.55*smoothstep(.78,.9,dot(d,normalize(vec3(.1,-.05,1.)))));
  return c;
}
void main(){
  vec3 n=normalize(vN); vec3 v=normalize(vec3(0.,0.,4.)-vP); float f=dot(n,v); if(f<.02) discard;
  vec3 d=reflect(-v,n); vec3 og=soba(d)*(.9+.16*vB)+.03;
  float sj=pow(max(dot(d,normalize(vec3(-.5,.62,.6))),0.),38.);
  vec3 c=og;
  if(vK>=0.&&ima>.5){
    vec2 uv=clamp(vUv,.03,.97); vec2 cel=vec2(mod(vK,N),floor(vK/N+.001));
    vec3 s=texture2D(T,(cel+uv)/N).rgb; float sv=.58+.5*clamp(dot(n,normalize(vec3(-.35,.5,.8))),0.,1.);
    c=mix(og,s*sv+.02,smoothstep(.12,.5,f)*.93); c+=og*.07;
  }
  c+=sj*.85;
  vec2 e=smoothstep(.86,1.,abs(vQ)); float rub=max(e.x,e.y); c=mix(c,c*1.25+.1,rub*.55*step(-.2,vQ.y-vQ.x));
  gl_FragColor=vec4(c,1.);
}`
const VS_ZRAKA = `
attribute vec2 q; attribute vec4 a; attribute vec3 b;
uniform mat3 R; uniform vec2 C; uniform vec2 S; uniform float r, zid; uniform vec3 L;
varying vec2 vQ; varying float vA;
void main(){
  float la=a.x, lo=a.y; vec3 n=vec3(cos(la)*sin(lo),sin(la),cos(la)*cos(lo)); vec3 tx=vec3(cos(lo),0.,-sin(lo)); vec3 ty=cross(n,tx);
  n=R*normalize(n+tx*b.x+ty*b.y); float l=dot(n,L); vec3 d=reflect(-L,n); vA=0.; vQ=q;
  gl_Position=vec4(2.,2.,0.,1.);
  if(l>.03&&d.z<-.12){
    float k=(-zid-n.z)/d.z; vec2 h=n.xy+d.xy*k; float w=.055+.011*k; vec2 os=normalize(d.xy+.0001); float ist=1./max(-d.z,.3);
    vec2 o=os*q.x*w*ist+vec2(-os.y,os.x)*q.y*w; vec2 s=C+(h+o)*r*.92;
    gl_Position=vec4(s/S*2.-1.,.9,1.); vA=clamp(1.5/(1.+k*.35),0.,1.)*smoothstep(.03,.25,l)*(.45+.55*fract(b.z*.377));
  }
}`
const FS_ZRAKA = `
precision mediump float; varying vec2 vQ; varying float vA; uniform float jac;
void main(){ vec2 e=1.-smoothstep(.45,1.,abs(vQ)); gl_FragColor=vec4(vec3(1.),1.)*(e.x*e.y*vA*jac); }`

const VS_TIJELO = `attribute vec2 q; uniform vec2 C; uniform vec2 S; uniform float r; varying vec2 v; void main(){ v=q*1.04; gl_Position=vec4((C+q*r*1.04)/S*2.-1.,.5,1.); }`
const FS_TIJELO = `precision mediump float; varying vec2 v; uniform vec3 boja; void main(){ float d=length(v); float a=1.-smoothstep(1.012,1.026,d); gl_FragColor=vec4(mix(vec3(.11,.063,.133),boja*.55,smoothstep(.75,1.03,d)*.5)*a,a); }`

const izlaz = (x) => 1 - Math.pow(1 - x, 4)
const pi = Math.PI
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
const umjereno = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function napraviKuglu(platno, o) {
  const gl = platno.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true })
  const ang = gl && gl.getExtension('ANGLE_instanced_arrays')
  if (!gl || !ang) return null
  const prog = (v, f) => {
    const p = gl.createProgram()
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x)
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x))
      gl.attachShader(p, x)
    }
    ;['q', 'a', 'b', 'u'].forEach((n, i) => gl.bindAttribLocation(p, i, n))
    gl.linkProgram(p)
    const u = {}
    for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n) }
    return { p, u }
  }
  const pT = prog(VS_TIJELO, FS_TIJELO), pO = prog(VS_OGLEDALO, FS_OGLEDALO), pZ = prog(VS_ZRAKA, FS_ZRAKA)

  // ---------- ogledalca po prstenovima ----------
  const PRST = o.prstenova || 20, F = []
  let sj = 11; const rnd = () => ((sj = (sj * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < PRST; i++) {
    const la = ((i + .5) / PRST - .5) * pi, n = Math.max(4, Math.round(2 * PRST * Math.cos(la))), pom = rnd() * .5
    for (let j = 0; j < n; j++) F.push([la, ((j + pom) / n) * 2 * pi, Math.cos(la) * pi / n * .945, pi / PRST / 2 * .945])
  }
  const BR = F.length
  const stat = new Float32Array(BR * 7), din = new Float32Array(BR * 3)
  F.forEach((f, i) => { stat.set([...f, (rnd() - .5) * .07, (rnd() - .5) * .07, i], i * 7); din.set([-1, -1, -99], i * 3) })
  const buf = (d, v) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, v); return b }
  const bQ = buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW), bS = buf(stat, gl.STATIC_DRAW), bD = buf(din, gl.DYNAMIC_DRAW)
  for (let i = 0; i < 4; i++) gl.enableVertexAttribArray(i)
  gl.bindBuffer(gl.ARRAY_BUFFER, bQ); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.bindBuffer(gl.ARRAY_BUFFER, bS); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 28, 16)
  gl.bindBuffer(gl.ARRAY_BUFFER, bD); gl.vertexAttribPointer(3, 3, gl.FLOAT, false, 12, 0)
  for (let i = 1; i < 4; i++) ang.vertexAttribDivisorANGLE(i, 1)

  // ---------- atlas ----------
  const tex = gl.createTexture()
  const aniz = gl.getExtension('EXT_texture_filter_anisotropic')
  let imaSlike = 0, dopis = []
  const stavi = (izvor) => {
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, izvor)
    for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    if (aniz) gl.texParameterf(gl.TEXTURE_2D, aniz.TEXTURE_MAX_ANISOTROPY_EXT, 4)
    imaSlike = 1
  }
  // Atlas se drži na 2D platnu, da se novi artikal (iz WordPressa) može ucrtati u praznu ćeliju.
  let mapa = null
  const ucitaj = (src) => new Promise((ok, ne) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => {
    if (!ziva) return
    mapa = document.createElement('canvas'); mapa.width = i.naturalWidth; mapa.height = i.naturalHeight; mapa.getContext('2d').drawImage(i, 0, 0)
    dopis.forEach(ucrtaj); stavi(mapa); probudi(); ok()
  }; i.onerror = ne; i.src = src })
  // Bez gotovog atlasa (artikli stižu iz WordPressa): prazno platno koje se puni sliku po sliku.
  const prazno = (px = 96) => { mapa = document.createElement('canvas'); mapa.width = mapa.height = px * o.N; const g = mapa.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, mapa.width, mapa.height); dopis.forEach(ucrtaj); stavi(mapa); probudi() }
  const ucrtaj = ([k, im]) => { const c = mapa.width / o.N, g = mapa.getContext('2d'), m = Math.min(im.width, im.height); g.drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, (k % o.N) * c, Math.floor(k / o.N) * c, c, c) }

  // ---------- stanje ----------
  let ziva = true, W = 0, H = 0, dpr = 1, cx = 0, cy = 0, rr = 100
  let yaw = -.5, pitch = .16, vy = 0, vp = 0, hvat = null, had = -1, hav = 0, izb = -1, izv = 0, izvC = 0
  let t0 = performance.now(), t = 0, zadnji = 0, tok = null, vidi = true, raf = 0, boja = hex(o.boja || '#FFC21A'), bojaC = boja.slice(), jac = 0
  const dur = .62
  const R = () => { const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch); return [a, d * b, -c * b, 0, c, d, b, -d * a, c * a] }
  const mjeri = () => {
    const b = platno.getBoundingClientRect(); W = b.width; H = b.height; dpr = Math.min(devicePixelRatio || 1, 2)
    const w = Math.round(W * dpr), h = Math.round(H * dpr)
    if (platno.width !== w || platno.height !== h) { platno.width = w; platno.height = h }
    const m = o.mjesto(W, H); cx = m.x; cy = m.y; rr = m.r; probudi()
  }
  const nacrtaj = () => {
    gl.viewport(0, 0, platno.width, platno.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    const M = new Float32Array(R()), zaj = ({ p, u }) => { gl.useProgram(p); u.R && gl.uniformMatrix3fv(u.R, false, M); gl.uniform2f(u.C, cx, H - cy); gl.uniform2f(u.S, W, H); gl.uniform1f(u.r, rr) }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST)
    zaj(pZ); gl.uniform1f(pZ.u.zid, 1.9)
    for (const [L, j] of [[[-.52, .5, .69], .78], [[.66, .28, .7], .5]]) { gl.uniform3fv(pZ.u.L, L); gl.uniform1f(pZ.u.jac, j * jac); ang.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 4, BR) }
    zaj(pT); gl.uniform3fv(pT.u.boja, boja); ang.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 4, 1)
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST)
    zaj(pO); const u = pO.u
    gl.uniform1f(u.t, t); gl.uniform1f(u.dur, dur); gl.uniform1f(u.izb, izb); gl.uniform1f(u.izv, izv); gl.uniform1f(u.had, had); gl.uniform1f(u.hav, hav)
    gl.uniform1f(u.N, o.N); gl.uniform3fv(u.boja, boja); gl.uniform1f(u.ima, imaSlike); gl.bindTexture(gl.TEXTURE_2D, tex)
    ang.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 4, BR)
  }
  const pas = (sad) => {
    raf = 0; if (!ziva) return
    const dt = Math.min(.05, (sad - zadnji) / 1000 || .016); zadnji = sad; t = (sad - t0) / 1000
    const mirno = umjereno()
    if (tok) {
      const p = Math.min(1, (sad - tok.t) / tok.d), e = izlaz(p); yaw = tok.y0 + (tok.y1 - tok.y0) * e; pitch = tok.p0 + (tok.p1 - tok.p0) * e
      if (p >= 1) { const g = tok.gotovo; tok = null; vy = 0; vp = 0; g && g() }
    } else if (!hvat) {
      const cilj = mirno || izb >= 0 || had >= 0 ? 0 : .13
      vy += (cilj - vy) * Math.min(1, dt * 1.6); vp *= Math.exp(-dt * 3); yaw += vy * dt; pitch += vp * dt; if (izb < 0) pitch += (.16 - pitch) * Math.min(1, dt * .9)
    }
    hav += ((had >= 0 ? 1 : 0) - hav) * Math.min(1, dt * 14); izv += (izvC - izv) * Math.min(1, dt * 7)
    jac += (1 - jac) * Math.min(1, dt * 1.5); let bd = 0
    for (let i = 0; i < 3; i++) { boja[i] += (bojaC[i] - boja[i]) * Math.min(1, dt * 5); bd += Math.abs(bojaC[i] - boja[i]) }
    nacrtaj()
    const radi = !mirno || tok || hvat || Math.abs(vy) > .002 || bd > .01 || Math.abs(izvC - izv) > .005 || jac < .99 || t < okretanjeDo || (had >= 0 && hav < .99)
    if (vidi && !document.hidden && radi) probudi()
  }
  let okretanjeDo = 0
  const probudi = () => { if (!raf && ziva) raf = requestAnimationFrame(pas) }

  // ---------- sadržaj ogledalaca ----------
  const naOgledalu = (i) => din[i * 3 + 1]
  const okreni = (daj, { od = null, val = .55 } = {}) => {
    const M = R(), c = od == null ? null : smjer(od); let ima = false
    for (let i = 0; i < BR; i++) {
      const n = daj(i), s = din[i * 3 + 1]; if (n === s) continue
      ima = true; const v = smjer(i), x = M[0] * v[0] + M[3] * v[1] + M[6] * v[2], y = M[1] * v[0] + M[4] * v[1] + M[7] * v[2]
      const k = c ? Math.acos(Math.max(-1, Math.min(1, c[0] * v[0] + c[1] * v[1] + c[2] * v[2]))) / pi : (x - y + 2) / 4
      din[i * 3] = s; din[i * 3 + 1] = n; din[i * 3 + 2] = umjereno() ? -99 : t + k * val + (i % 7) * .012
    }
    if (ima) { gl.bindBuffer(gl.ARRAY_BUFFER, bD); gl.bufferSubData(gl.ARRAY_BUFFER, 0, din); okretanjeDo = t + val + dur + .3; probudi() }
  }
  const smjer = (i) => { const [la, lo] = F[i]; return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)] }
  // Koje je ogledalce pod prstom: presjek zrake i kugle, pa najbliže ogledalce.
  const pod = (x, y) => {
    const X = (x - cx) / rr, Y = (cy - y) / rr, d = [X, Y, -4], A = X * X + Y * Y + 16, B = -32, Cc = 15, D = B * B - 4 * A * Cc
    if (D < 0) return -1
    const k = (-B - Math.sqrt(D)) / (2 * A), P = [d[0] * k, d[1] * k, 4 + d[2] * k], M = R()
    const q = [M[0] * P[0] + M[1] * P[1] + M[2] * P[2], M[3] * P[0] + M[4] * P[1] + M[5] * P[2], M[6] * P[0] + M[7] * P[1] + M[8] * P[2]]
    let n = -1, m = -2; for (let i = 0; i < BR; i++) { const s = smjer(i), v = s[0] * q[0] + s[1] * q[1] + s[2] * q[2]; if (v > m) { m = v; n = i } } return n
  }
  const okvir = (i, uv = 1) => {
    const s = smjer(i), M = R(), P = [0, 1, 2].map((k) => (M[k] * s[0] + M[k + 3] * s[1] + M[k + 6] * s[2]) * (1 + (uv > 1 ? .3 : 0))), z = 4 / (4 - P[2])
    const w = F[i][2] * rr * z * uv, h = F[i][3] * rr * z * uv, b = platno.getBoundingClientRect()
    return { left: b.left + cx + P[0] * rr * z - w, top: b.top + cy - P[1] * rr * z - h, width: 2 * w, height: 2 * h }
  }

  // ---------- miš i prst ----------
  const el = o.hvataljka || platno, poz = (e) => { const b = platno.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] }
  const dolje = (e) => { if (e.button) return; const [x, y] = poz(e); if (pod(x, y) < 0) return; if (tok) { const g = tok.prekid; tok = null; g && g() }
    hvat = { x, y, x0: x, y0: y, t: performance.now(), pomak: 0, zx: x, zy: y, zt: performance.now() }; el.setPointerCapture && el.setPointerCapture(e.pointerId); probudi() }
  const mice = (e) => {
    const [x, y] = poz(e)
    if (!hvat) { const i = e.pointerType === 'touch' ? -1 : pod(x, y), n = i >= 0 && naOgledalu(i) >= 0 && !tok ? i : -1; el.style.cursor = i >= 0 ? 'grab' : ''; if (n !== had) { had = n; if (n >= 0) hav = 0; o.nad && o.nad(n < 0 ? null : naOgledalu(n), n < 0 ? null : okvir(n)); probudi() } return }
    const dx = x - hvat.x, dy = y - hvat.y; hvat.x = x; hvat.y = y; hvat.pomak += Math.abs(dx) + Math.abs(dy)
    if (hvat.pomak > 6) { if (had >= 0) { had = -1; o.nad && o.nad(null) } if (izb >= 0) pusti(); el.style.cursor = 'grabbing'; o.vrti && o.vrti() }
    yaw += dx / rr; pitch = Math.max(-.9, Math.min(.9, pitch + dy / rr)); const s = performance.now(), d = Math.max(8, s - hvat.zt) / 1000; vy = .6 * vy + .4 * dx / rr / d; vp = .6 * vp + .4 * dy / rr / d; hvat.zt = s; probudi()
  }
  const gore = (e) => { if (!hvat) return; const h = hvat; hvat = null; el.style.cursor = ''; if (performance.now() - h.zt > 90) vy = 0; vy = Math.max(-9, Math.min(9, vy))
    if (h.pomak <= 6 && e.type === 'pointerup') { const i = pod(h.x, h.y), k = i < 0 ? -1 : naOgledalu(i); if (k >= 0) { vy = 0; vp = 0; uzmi(i) } } probudi() }
  const van = () => { if (had >= 0) { had = -1; o.nad && o.nad(null); probudi() } }
  el.addEventListener('pointerdown', dolje); el.addEventListener('pointermove', mice); el.addEventListener('pointerup', gore); el.addEventListener('pointercancel', gore); el.addEventListener('pointerleave', van)
  const uzmi = (i) => { had = -1; o.nad && o.nad(null); izb = i; izvC = 1; izv = 0; probudi(); setTimeout(() => ziva && izb === i && o.uzet && o.uzet(naOgledalu(i), okvir(i, 1.9)), umjereno() ? 0 : 260) }
  const pusti = () => { izvC = 0; const i = izb; if (i < 0) return; o.pusten && o.pusten(); setTimeout(() => { if (izb === i && izvC === 0) { izb = -1; probudi() } }, 420); probudi() }

  // Zavrti i stani na ogledalcu koje nosi neki od ponuđenih artikala.
  const zavrti = (smije, krugova = 3) => {
    pusti(); const m = []; for (let i = 0; i < BR; i++) if (Math.abs(F[i][0]) < .62 && smije(naOgledalu(i))) m.push(i)
    if (!m.length) return false
    const i = m[Math.floor(Math.random() * m.length)], [la, lo] = F[i], cilj = -lo + (o.nagib || 0), k = Math.ceil((yaw - cilj) / (2 * pi)) + krugova
    tok = { t: performance.now(), d: umjereno() ? 1 : 2600, y0: yaw, y1: cilj + 2 * pi * k, p0: pitch, p1: la * .85, gotovo: () => uzmi(i) }; izb = -1; izvC = 0; probudi(); return true
  }

  const ro = new ResizeObserver(mjeri); ro.observe(platno)
  const io = new IntersectionObserver((e) => { vidi = e[0].isIntersecting; if (vidi) { zadnji = performance.now(); probudi() } }); io.observe(platno)
  const vid = () => { if (!document.hidden) { zadnji = performance.now(); probudi() } }; document.addEventListener('visibilitychange', vid)
  gl.useProgram(pO.p); mjeri(); zadnji = performance.now()
  return {
    BR, ucitaj, prazno, okreni, zavrti, pusti, naOgledalu, okvir, mjeri, t: () => t,
    boja: (h) => { bojaC = hex(h); probudi() },
    gurni: (v) => { vy += v; probudi() },
    // Ogledalca koja se sada vide, od sredine prema rubu.
    vidljiva: () => { const M = R(); return F.map((_, i) => { const s = smjer(i); return [M[2] * s[0] + M[5] * s[1] + M[8] * s[2], i] }).filter((x) => x[0] > .3).sort((a, b) => b[0] - a[0]).map((x) => x[1]) },
    dodajSliku: (k, im) => { dopis = dopis.filter((d) => d[0] !== k).concat([[k, im]]); if (mapa) { ucrtaj([k, im]); stavi(mapa); probudi() } },
    unisti: () => { ziva = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vid)
      for (const [n, f] of [['pointerdown', dolje], ['pointermove', mice], ['pointerup', gore], ['pointercancel', gore], ['pointerleave', van]]) el.removeEventListener(n, f); const g = gl.getExtension('WEBGL_lose_context'); g && setTimeout(() => g.loseContext(), 0) },
  }
}
