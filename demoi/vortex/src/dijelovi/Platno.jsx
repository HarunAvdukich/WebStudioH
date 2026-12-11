// Prava fotografija kreveta na kojoj se štof prebojava u WebGL-u. Nova boja se razlije
// od uzglavlja. Bez WebGL-a ostaje obična fotografija.
import { useEffect, useRef, useState } from 'react'
import MASKE from '../maske.json'
import { slika } from '../slike.js'

const VRH = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}'
// Isti račun kao u maske.py (pregled).
const FRAG = `precision mediump float;
varying vec2 v;
uniform sampler2D uFoto,uMaska;
uniform vec3 uStara,uNova;
uniform float uStaraIma,uNovaIma,uTok,uLm;
uniform vec2 uOmjer,uPomak,uIzvor;
float sum(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 uv=vec2(v.x,1.-v.y)*uOmjer+uPomak;
  vec3 a=texture2D(uFoto,uv).rgb;
  float m=texture2D(uMaska,uv).r;
  float L=dot(a,vec3(.299,.587,.114));
  float k=1.+(L/uLm-1.)*.85;
  vec3 stara=mix(a,clamp(uStara*k+(L-uLm)*.16,0.,1.),uStaraIma);
  vec3 nova=mix(a,clamp(uNova*k+(L-uLm)*.16,0.,1.),uNovaIma);
  float d=distance(uv*vec2(1.,1.2),uIzvor*vec2(1.,1.2))+(sum(floor(uv*220.))-.5)*.05;
  float t=1.-smoothstep(uTok*1.7-.16,uTok*1.7,d);
  gl_FragColor=vec4(mix(a,mix(stara,nova,t),m),1.);
}`

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
const ucitaj = (src) => new Promise((ok, ne) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ne; i.src = src })

function pripremi(gl) {
  const sh = (vrsta, kod) => { const s = gl.createShader(vrsta); gl.shaderSource(s, kod); gl.compileShader(s); return s }
  const prog = gl.createProgram()
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VRH))
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const p = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(p)
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
  const u = {}
  for (const n of ['uFoto', 'uMaska', 'uStara', 'uNova', 'uStaraIma', 'uNovaIma', 'uTok', 'uLm', 'uOmjer', 'uPomak', 'uIzvor']) u[n] = gl.getUniformLocation(prog, n)
  gl.uniform1i(u.uFoto, 0)
  gl.uniform1i(u.uMaska, 1)
  const tekstura = (jedinica, img) => {
    const t = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0 + jedinica)
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
  }
  return { u, tekstura }
}

export default function Platno({ model, boja, alt, prioritet = false }) {
  const ref = useRef(null)
  const gl = useRef(null)
  const stanje = useRef({ stara: null, nova: null, tok: 1, raf: 0 })
  const [spremno, setSpremno] = useState(false)
  const info = MASKE[model]
  // Okvir nikad nije širi nego što dopušta visina kreveta, pa se uzglavlje i noge ne sijeku.
  const visina = info.y1 - info.y0
  const fokus = info.y0 / (info.h - visina)

  const crtaj = () => {
    const g = gl.current
    const c = ref.current
    if (!g || !c) return
    const { ctx, u } = g
    const s = stanje.current
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const W = Math.round(c.clientWidth * dpr)
    const H = Math.round(c.clientHeight * dpr)
    if (!W || !H) return
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H }
    ctx.viewport(0, 0, W, H)
    // isto što i object-fit: cover s object-position: 50% fokus
    const r = (W / H) / (info.w / info.h)
    const om = r > 1 ? [1, 1 / r] : [r, 1]
    ctx.uniform2f(u.uOmjer, om[0], om[1])
    ctx.uniform2f(u.uPomak, (1 - om[0]) * 0.5, (1 - om[1]) * fokus)
    ctx.uniform2f(u.uIzvor, 0.5, info.y0 / info.h + 0.12)
    ctx.uniform1f(u.uLm, info.l)
    ctx.uniform3fv(u.uStara, rgb(s.stara || '#000000'))
    ctx.uniform3fv(u.uNova, rgb(s.nova || '#000000'))
    ctx.uniform1f(u.uStaraIma, s.stara ? 1 : 0)
    ctx.uniform1f(u.uNovaIma, s.nova ? 1 : 0)
    ctx.uniform1f(u.uTok, s.tok)
    ctx.drawArrays(ctx.TRIANGLES, 0, 3)
  }
  const crtajRef = useRef(crtaj)
  crtajRef.current = crtaj

  useEffect(() => {
    let ziv = true
    setSpremno(false)
    stanje.current.stara = null
    stanje.current.tok = 0
    const c = ref.current
    const ctx = c.getContext('webgl', { antialias: false, preserveDrawingBuffer: true })
    if (!ctx) return undefined
    Promise.all([ucitaj(slika(model)), ucitaj(slika(`${model}-maska`))]).then(([foto, maska]) => {
      if (!ziv) return
      const p = pripremi(ctx)
      if (!p) return
      p.tekstura(0, foto)
      p.tekstura(1, maska)
      gl.current = { ctx, u: p.u }
      setSpremno(true)
    }).catch(() => {})
    const ro = new ResizeObserver(() => crtajRef.current())
    ro.observe(c)
    return () => { ziv = false; ro.disconnect(); cancelAnimationFrame(stanje.current.raf); gl.current = null }
  }, [model])

  useEffect(() => {
    if (!spremno) return
    const s = stanje.current
    cancelAnimationFrame(s.raf)
    if (s.nova !== boja) s.stara = s.tok > 0.5 ? s.nova : s.stara
    s.nova = boja
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { s.tok = 1; crtajRef.current(); return }
    const pocetak = performance.now()
    const korak = (t) => {
      const x = Math.min(1, (t - pocetak) / 850)
      s.tok = 1 - (1 - x) ** 3
      crtajRef.current()
      if (x < 1) s.raf = requestAnimationFrame(korak)
    }
    s.tok = 0
    s.raf = requestAnimationFrame(korak)
  }, [boja, spremno])

  return (
    <div className="platno-okvir" style={{ '--omjer': info.w / visina }}>
      <div className="platno">
        <img src={slika(model)} alt={alt} width={info.w} height={info.h} style={{ objectPosition: `50% ${fokus * 100}%` }} fetchpriority={prioritet ? 'high' : undefined} />
        <canvas ref={ref} aria-hidden="true" className={spremno ? 'je' : ''} />
      </div>
    </div>
  )
}
