// Flüssige Oberfläche hinter den schwarzen Abschnitten: Wellensimulation auf der GPU, das Logo wird darin gebrochen.
// Zeiger und Musik werfen Tropfen hinein. Ohne WebGL2 oder bei reduzierter Bewegung bleibt das SVG-Logo stehen.
import { logoBox, rOutline, rFill, letters } from '../../data/studio-logo';

const VERT = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;

const SIM = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D t; uniform vec2 px; uniform vec4 drops[12]; uniform int n;
void main(){
  vec2 c=texture(t,uv).rg;
  float a=texture(t,uv+vec2(px.x,0.)).r+texture(t,uv-vec2(px.x,0.)).r+texture(t,uv+vec2(0.,px.y)).r+texture(t,uv-vec2(0.,px.y)).r;
  float h=(a*.5-c.g)*.984;
  for(int i=0;i<n;i++){ vec2 d=(uv-drops[i].xy)/px; h+=drops[i].w*exp(-dot(d,d)/(drops[i].z*drops[i].z)); }
  o=vec4(clamp(h,-2.,2.),c.r,0.,1.);
}`;

const DRAW = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D t, logo; uniform vec2 px, res; uniform vec4 box; uniform float dim;
const vec3 orange=vec3(.969,.576,.118);
void main(){
  vec2 g=vec2(texture(t,uv+vec2(px.x,0.)).r-texture(t,uv-vec2(px.x,0.)).r, texture(t,uv+vec2(0.,px.y)).r-texture(t,uv-vec2(0.,px.y)).r);
  vec2 q=vec2(uv.x,1.-uv.y)*res + vec2(g.x,-g.y)*90.*clamp(box.z/1300.,.3,1.);
  vec2 l=(q-box.xy)/box.zw;
  // immer lesen und erst dann ausblenden, sonst zeichnet die Mipmap-Wahl Linien an den Rand
  vec3 m=texture(logo,clamp(l,.001,.999)).rgb*step(0.,l.x)*step(l.x,1.)*step(0.,l.y)*step(l.y,1.);
  float slope=dot(g,normalize(vec2(-.6,.8)));
  vec3 n=normalize(vec3(-g*7.,1.));
  float spec=pow(max(dot(n,normalize(vec3(-.42,.5,1.))),0.),48.)-.0008;
  vec3 oil=orange*max(slope,0.)*2.6 + vec3(.42,.13,.0)*max(-slope,0.)*2.2 + vec3(1.,.86,.66)*max(spec,0.)*.55;
  float ink=clamp(m.r+m.g+m.b,0.,1.);
  vec3 face=vec3(1.)*m.r+orange*m.g+vec3(.549)*m.b;
  face*=1.+slope*1.6;
  o=vec4(oil*(1.-ink)*dim+face+spec*ink*.35,1.);
}`;

const MAX = 12;

export type Liquid = { level: (bass: number, mid: number) => void };

export function startLiquid(canvas: HTMLCanvasElement, slot: HTMLElement): Liquid | null {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return null;

  const program = (fs: string) => {
    const pr = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s);
    }
    gl.bindAttribLocation(pr, 0, 'p');
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('ChrisRecords shader', gl.getProgramInfoLog(pr)); return null; }
    return pr;
  };
  const sim = program(SIM), draw = program(DRAW);
  if (!sim || !draw) return null;
  const u = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);
  const S = { t: u(sim, 't'), px: u(sim, 'px'), drops: u(sim, 'drops'), n: u(sim, 'n') };
  const D = { t: u(draw, 't'), logo: u(draw, 'logo'), px: u(draw, 'px'), res: u(draw, 'res'), box: u(draw, 'box'), dim: u(draw, 'dim') };

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  // Logo als Maske: Rot = Buchstaben, Grün = oranges R, Blau = graue Kontur
  const c2 = document.createElement('canvas');
  c2.width = 2048; c2.height = Math.round((2048 * logoBox[3]) / logoBox[2]);
  const k = c2.getContext('2d')!;
  k.fillStyle = '#000'; k.fillRect(0, 0, c2.width, c2.height);
  k.scale(2048 / logoBox[2], 2048 / logoBox[2]); k.translate(-logoBox[0], -logoBox[1]);
  for (const [col, d] of [['#00f', rOutline], ['#0f0', rFill], ['#f00', letters]]) { k.fillStyle = col; k.fill(new Path2D(d), 'evenodd'); }
  const logoTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, logoTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c2);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  let w = 0, h = 0, sw = 0, sh = 0, cell = 4, cur = 0;
  let buf: { tex: WebGLTexture; fb: WebGLFramebuffer }[] = [];
  const resize = () => {
    const nw = canvas.clientWidth, nh = canvas.clientHeight;
    if (!nw || !nh || (nw === w && nh === h)) return;
    w = nw; h = nh;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    cell = Math.max(2.5, Math.max(w, h) / 400);
    sw = Math.round(w / cell); sh = Math.round(h / cell);
    buf.forEach((b) => { gl.deleteTexture(b.tex); gl.deleteFramebuffer(b.fb); });
    buf = [0, 1].map(() => {
      const tex = gl.createTexture()!, fb = gl.createFramebuffer()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, sw, sh, 0, gl.RG, gl.HALF_FLOAT, null);
      for (const f of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, f, gl.LINEAR);
      for (const f of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, f, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
      return { tex, fb };
    });
  };
  resize();
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) return null;

  // Tropfen in Bildschirm-Pixeln, Stärke positiv oder negativ
  let queue: [number, number, number, number][] = [];
  const drop = (x: number, y: number, r: number, s: number) => { if (queue.length < 40) queue.push([x / w, 1 - y / h, r, s]); };
  // Punkt im Logo (Koordinaten des SVG) auf den Bildschirm umrechnen
  const at = (r: DOMRect, x: number, y: number): [number, number] => [r.left + ((x - logoBox[0]) / logoBox[2]) * r.width, r.top + ((y - logoBox[1]) / logoBox[3]) * r.height];

  let lx = 0, ly = 0;
  addEventListener('pointermove', (e) => {
    const v = Math.hypot(e.clientX - lx, e.clientY - ly);
    lx = e.clientX; ly = e.clientY;
    if (v > 2) drop(lx, ly, 3.2, Math.min(v, 40) * 0.0035);
  }, { passive: true });
  addEventListener('pointerdown', (e) => drop(e.clientX, e.clientY, 5, -0.7), { passive: true });

  let visible = true;
  const open = new Set<Element>();
  const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? open.add(e.target) : open.delete(e.target))); visible = open.size > 0; });
  document.querySelectorAll('[data-liquid]').forEach((el) => io.observe(el));

  let bass = 0, mid = 0, avg = 0, lastBeat = 0, lastIdle = performance.now() - 5200, last = performance.now(), acc = 0;
  const data = new Float32Array(MAX * 4);

  const step = () => {
    const d = queue.splice(0, MAX);
    d.forEach((v, i) => data.set(v, i * 4));
    gl.useProgram(sim);
    gl.viewport(0, 0, sw, sh);
    gl.bindFramebuffer(gl.FRAMEBUFFER, buf[1 - cur].fb);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, buf[cur].tex);
    gl.uniform1i(S.t, 0); gl.uniform2f(S.px, 1 / sw, 1 / sh); gl.uniform4fv(S.drops, data); gl.uniform1i(S.n, d.length);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    cur = 1 - cur;
  };

  const frame = (now: number) => {
    requestAnimationFrame(frame);
    const dt = Math.min(now - last, 50); last = now;
    if (!visible) return;
    resize();
    const r = slot.getBoundingClientRect();
    const hero = r.bottom > 0, sc = Math.min(1, Math.max(0.42, r.width / 1300)); // am Handy kleinere Tropfen
    if (bass > 0.02) {
      // Kick: Ausschlag deutlich über dem Mittel wirft einen großen Tropfen aus dem Punkt des R
      if (bass > avg * 1.06 && now - lastBeat > 200) {
        lastBeat = now;
        const [x, y] = hero ? at(r, 1652, 321) : [w * 0.5, h];
        drop(x, y, 8 * sc, -0.7 - bass * 1.1);
      }
      if (mid > 0.12 && Math.random() < mid * 0.6) {
        const [x, y] = hero ? at(r, 109 + Math.random() * 2950, 250 + Math.random() * 480) : [Math.random() * w, Math.random() * h];
        drop(x, y, 3.4 * Math.max(0.7, sc), mid * 0.8);
      }
      avg += (bass - avg) * 0.08;
      lastIdle = now;
    } else if (hero && now - lastIdle > 6000) {
      lastIdle = now;
      drop(...at(r, 1652, 321), 7 * sc, -1.1);
    }
    acc += dt;
    for (let i = 0; acc >= 8 && i < 6; i++) { acc -= 8.33; step(); }

    gl.useProgram(draw);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, buf[cur].tex);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, logoTex);
    gl.uniform1i(D.t, 0); gl.uniform1i(D.logo, 1);
    gl.uniform2f(D.px, 1 / sw, 1 / sh); gl.uniform2f(D.res, w, h);
    gl.uniform4f(D.box, r.left, r.top, r.width, r.height);
    gl.uniform1f(D.dim, hero ? 1 - 0.6 * Math.min(1, Math.max(0, scrollY / h)) : 0.4);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  canvas.addEventListener('webglcontextlost', () => document.documentElement.classList.remove('gl'));
  requestAnimationFrame(frame);
  return { level: (b, m) => { bass = b; mid = m; } };
}
