import { audioCtx } from './audio';
import { startLiquid, type Liquid } from './liquid';
import { startNeck } from './neck';

const $ = <T extends HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const $$ = <T extends HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Oberfläche ----------
let liquid: Liquid | null = null;
if (!still) {
  liquid = startLiquid($<HTMLCanvasElement>('#liquid'), $('#logo-slot'));
  if (liquid) document.documentElement.classList.add('gl');
}
startNeck($('#neck'), still);

// Kleines R in der Leiste, sobald das große Logo weg ist
new IntersectionObserver(([e]) => document.documentElement.classList.toggle('past', !e.isIntersecting)).observe($('#logo-slot'));

// ---------- Songs, die erst ab einem Datum laufen ----------
$$('[data-from]').forEach((el) => {
  if (Date.now() < Date.parse(el.dataset.from!)) return;
  $('[data-wait]', el).hidden = true;
  $('[data-play]', el).hidden = false;
});

// ---------- Player ----------
const audio = new Audio();
audio.preload = 'none';
const bar = $('#player'), seek = $<HTMLInputElement>('#seek'), time = $('#time'), toggle = $('#toggle'), msg = $('#player-msg');
let active: HTMLElement | null = null, analyser: AnalyserNode | undefined, bins: Uint8Array<ArrayBuffer>;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const length = () => audio.duration || Number(active?.dataset.dur) || 1;

const paint = () => {
  const p = audio.currentTime / length();
  active?.style.setProperty('--p', String(p));
  seek.value = String(Math.round(p * 1000));
  seek.setAttribute('aria-valuetext', `${clock(audio.currentTime)} of ${clock(length())}`);
  time.textContent = `${clock(audio.currentTime)} / ${clock(length())}`;
};
const label = () => {
  const on = !audio.paused;
  $$('[data-play]').forEach((b) => {
    const mine = b.dataset.src === active?.dataset.src && on;
    b.classList.toggle('on', mine);
    b.setAttribute('aria-label', `${mine ? 'Pause' : 'Play'} ${b.dataset.title}`);
  });
  toggle.classList.toggle('on', on);
  toggle.setAttribute('aria-label', on ? 'Pause' : 'Play');
  $$('[data-hero-word]').forEach((w) => (w.textContent = on && active?.dataset.src === w.closest<HTMLElement>('[data-play]')!.dataset.src ? 'Pause' : 'Play'));
};
const loop = () => {
  if (audio.paused) { liquid?.level(0, 0); return; }
  requestAnimationFrame(loop);
  paint();
  if (!analyser) return;
  analyser.getByteFrequencyData(bins);
  const mean = (a: number, b: number) => { let s = 0; for (let i = a; i < b; i++) s += bins[i]; return s / (b - a) / 255; };
  liquid?.level(mean(1, 5), mean(12, 90));
};
const play = async () => {
  const ctx = audioCtx();
  if (!analyser) {
    analyser = ctx.createAnalyser(); analyser.fftSize = 1024; analyser.smoothingTimeConstant = 0.55;
    bins = new Uint8Array(analyser.frequencyBinCount);
    ctx.createMediaElementSource(audio).connect(analyser).connect(ctx.destination);
  }
  try { await audio.play(); } catch (e) { if ((e as Error).name !== 'AbortError') fail(); }
};
const fail = () => { msg.textContent = 'This song did not load. Check your connection and press play again.'; msg.hidden = false; };

function start(btn: HTMLElement) {
  if (active?.dataset.src === btn.dataset.src) { audio.paused ? void play() : audio.pause(); return; }
  active?.style.removeProperty('--p');
  // Der Knopf im Kopf teilt sich den Song mit der Zeile in der Liste
  active = $$(`.lanes [data-play]`).find((b) => b.dataset.src === btn.dataset.src) ?? btn;
  closeEmbeds(); stopVideo();
  msg.hidden = true;
  audio.src = btn.dataset.src!;
  $('#player-title').textContent = btn.dataset.title!;
  $<HTMLImageElement>('#player-cover').src = btn.dataset.cover!;
  bar.hidden = false;
  document.documentElement.classList.add('playing');
  void play();
}
$$('[data-play]').forEach((b) => b.addEventListener('click', (e) => {
  // Klick in die Wellenform des laufenden Songs springt an die Stelle, Tastatur schaltet Pause
  if (b === active && !audio.paused && e.detail > 0 && b.closest('.lanes')) {
    const r = $('.wave', b).getBoundingClientRect(), p = (e.clientX - r.left) / r.width;
    if (p >= 0 && p <= 1) { audio.currentTime = p * length(); paint(); return; }
  }
  start(b);
}));
toggle.addEventListener('click', () => (audio.paused ? void play() : audio.pause()));
seek.addEventListener('input', () => { audio.currentTime = (Number(seek.value) / 1000) * length(); paint(); });
$('#player-close').addEventListener('click', () => {
  audio.pause(); active?.style.removeProperty('--p'); const back = active; active = null; bar.hidden = true;
  document.documentElement.classList.remove('playing'); label(); back?.focus({ preventScroll: true });
});
audio.addEventListener('play', () => { msg.hidden = true; label(); loop(); });
audio.addEventListener('pause', label);
audio.addEventListener('ended', () => { audio.currentTime = 0; paint(); label(); });
audio.addEventListener('error', () => { if (active) fail(); });

// ---------- Spotify-Player erst nach Klick ----------
function closeEmbeds() {
  $$('[data-embed]').forEach((b) => { b.setAttribute('aria-expanded', 'false'); const d = $(`#${b.getAttribute('aria-controls')}`); d.hidden = true; d.replaceChildren(); });
}
const frame = (src: string, title: string, allow: string) => {
  const f = document.createElement('iframe');
  f.src = src; f.title = title; f.allow = allow; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
  return f;
};
$$('[data-embed]').forEach((b) => b.addEventListener('click', () => {
  const open = b.getAttribute('aria-expanded') === 'true';
  closeEmbeds();
  if (open) return;
  audio.pause(); stopVideo();
  const d = $(`#${b.getAttribute('aria-controls')}`);
  d.append(frame(`https://open.spotify.com/embed/album/${b.dataset.embed}?theme=0`, `Spotify player: ${b.dataset.title}`, 'autoplay; encrypted-media; clipboard-write'));
  d.hidden = false;
  b.setAttribute('aria-expanded', 'true');
}));

// ---------- Video: Reiter und Bühne ----------
function stopVideo() { $$('.stage').forEach((s) => { $('.screen', s).replaceChildren(); s.classList.remove('live'); }); }
const show = (panel: HTMLElement, b: HTMLElement) => {
  stopVideo(); closeEmbeds(); audio.pause();
  const stage = $('.stage', panel);
  $('.screen', stage).append(frame(`https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`, b.dataset.title!, 'autoplay; encrypted-media; picture-in-picture; fullscreen'));
  stage.classList.add('live');
  $$('[data-clip]', panel).forEach((c) => c.toggleAttribute('aria-current', c.dataset.yt === b.dataset.yt));
  const big = $('[data-start]', stage);
  big.dataset.yt = b.dataset.yt; big.dataset.title = b.dataset.title;
  $<HTMLImageElement>('img', stage).src = b.dataset.thumb ?? $<HTMLImageElement>('img', stage).src;
  const r = stage.getBoundingClientRect();
  if (r.top < 0 || r.bottom > innerHeight + 80) stage.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' });
};
$$('[role=tabpanel]').forEach((p) => $$('[data-clip],[data-start]', p).forEach((b) => b.addEventListener('click', () => show(p, b))));
const tabs = $$('[role=tab]');
const pick = (t: HTMLElement) => {
  stopVideo();
  tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $(`#${x.getAttribute('aria-controls')}`).hidden = !on; });
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => pick(t));
  t.addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus();
  });
});
