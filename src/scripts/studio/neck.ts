// Spielbarer Basshals: vier Saiten mit echter Bundgeometrie. Klang per Karplus-Strong, nichts wird geladen.
import { audioCtx } from './audio';

const OPEN = [98.0, 73.42, 55.0, 41.2]; // G D A E, von oben nach unten wie in der Tabulatur
const FRETS = 20;
const cache = new Map<string, AudioBuffer>();

function pluckSound(f: number, vol: number) {
  const ctx = audioCtx(), sr = ctx.sampleRate, key = f.toFixed(2);
  let b = cache.get(key);
  if (!b) {
    const n = Math.floor(sr * 2.6), N = Math.round(sr / f);
    b = ctx.createBuffer(1, n, sr);
    const y = b.getChannelData(0);
    let lp = 0, peak = 0;
    for (let i = 0; i < N; i++) { lp += (Math.random() * 2 - 1 - lp) * 0.35; y[i] = lp; }
    for (let i = N; i < n; i++) y[i] = 0.9975 * 0.5 * (y[i - N] + y[i - N - 1 < 0 ? 0 : i - N - 1]);
    for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(y[i]));
    for (let i = 0; i < n; i++) y[i] *= (0.8 / peak) * Math.min(1, i / 60) * Math.min(1, (n - i) / (sr * 0.4));
    cache.set(key, b);
  }
  const src = ctx.createBufferSource(), low = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = b; low.type = 'lowpass'; low.frequency.value = 1400; g.gain.value = vol;
  src.connect(low).connect(g).connect(ctx.destination);
  src.start();
}

export function startNeck(root: HTMLElement, still: boolean) {
  const canvas = root.querySelector('canvas')!, k = canvas.getContext('2d')!;
  let w = 0, h = 0, raf = 0;
  const str = OPEN.map(() => ({ t: -1e9, a: 0, from: 0, at: 0.8 }));
  const yOf = (i: number) => h * (0.17 + i * 0.22);
  const fretX = (n: number) => w * (1 - 2 ** (-n / 12));

  const draw = (now: number) => {
    raf = 0;
    k.clearRect(0, 0, w, h);
    k.fillStyle = '#d9d9d9';
    for (let n = 1; n <= FRETS; n++) k.fillRect(Math.round(fretX(n)), 0, 2, h);
    k.fillStyle = '#c4c4c4';
    for (const n of [3, 5, 7, 9, 12, 15, 17, 19]) {
      const x = (fretX(n - 1) + fretX(n)) / 2;
      for (const y of n === 12 ? [0.28, 0.72] : [0.5]) { k.beginPath(); k.arc(x, h * y, Math.min(9, w / 90), 0, 7); k.fill(); }
    }
    k.fillStyle = '#000'; k.fillRect(0, 0, 6, h);
    let alive = false;
    str.forEach((s, i) => {
      const age = (now - s.t) / 1000, amp = s.a * Math.exp(-age * (2 + (3 - i) * 0.35)), y = yOf(i);
      const on = amp > 0.25; alive ||= on;
      k.lineWidth = 2 + i * 1.5;
      k.strokeStyle = on ? '#F7931E' : '#000';
      k.beginPath(); k.moveTo(0, y); k.lineTo(s.from, y);
      if (on && !still) {
        const L = w - s.from, f = 34 - i * 4;
        for (let x = s.from; x <= w; x += 6) {
          const u = (x - s.from) / L; let d = 0;
          for (let m = 1; m < 5; m++) d += (Math.sin(m * Math.PI * u) * Math.sin(m * Math.PI * s.at) * Math.cos(m * f * age) * Math.exp(-age * m * 0.8)) / m;
          k.lineTo(x, y + d * amp);
        }
      }
      k.lineTo(w, y); k.stroke();
    });
    if (alive) raf = requestAnimationFrame(draw);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };

  const pluck = (i: number, x: number, sound: boolean) => {
    // rechts vom letzten Bund wird die leere Saite gezupft, wie mit der Schlaghand
    let n = 0; if (x < fretX(FRETS)) while (fretX(n) < x) n++;
    const from = n ? fretX(n) : 0;
    str[i] = { t: performance.now(), a: sound ? h * 0.075 : h * 0.03, from: sound ? from : 0, at: n ? 0.8 : Math.min(0.92, Math.max(0.5, x / w)) };
    if (sound) pluckSound(OPEN[i] * 2 ** (n / 12), 0.9);
    kick();
  };

  let py = 0, down = false;
  const pos = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  canvas.addEventListener('pointerdown', (e) => {
    const [x, y] = pos(e); down = true; py = y;
    let i = 0; OPEN.forEach((_, j) => { if (Math.abs(yOf(j) - y) < Math.abs(yOf(i) - y)) i = j; });
    pluck(i, x, true);
  });
  canvas.addEventListener('pointerenter', (e) => { py = pos(e)[1]; });
  canvas.addEventListener('pointermove', (e) => {
    const [x, y] = pos(e);
    OPEN.forEach((_, i) => { if ((yOf(i) - py) * (yOf(i) - y) < 0) pluck(i, x, down); });
    py = y;
  });
  for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => { down = false; });
  root.querySelectorAll<HTMLButtonElement>('[data-string]').forEach((b) => b.addEventListener('click', () => pluck(Number(b.dataset.string), w * 0.85, true)));

  new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * d; canvas.height = h * d; k.setTransform(d, 0, 0, d, 0, 0);
    kick();
  }).observe(canvas);
}
