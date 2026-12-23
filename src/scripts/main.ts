import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

const $$ = <T extends Element = HTMLElement>(sel: string) => [...document.querySelectorAll<T>(sel as any)] as T[];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

/* ---------- Countdown zur Premiere ---------- */
function tick() {
  for (const el of $$('[data-countdown]')) {
    const diff = new Date(el.dataset.countdown!).getTime() - Date.now();
    if (diff <= 0) { el.textContent = 'Jetzt ansehen ▶'; continue; }
    const d = Math.floor(diff / 864e5);
    const h = Math.floor(diff / 36e5) % 24;
    const m = Math.floor(diff / 6e4) % 60;
    const s = Math.floor(diff / 1e3) % 60;
    const p = (n: number) => String(n).padStart(2, '0');
    el.textContent = `${d}T ${p(h)}:${p(m)}:${p(s)}`;
  }
}
tick();
setInterval(tick, 1000);

/* ---------- Video-Player (youtube-nocookie, lädt erst beim Klick) ---------- */
const dlg = document.querySelector<HTMLDialogElement>('#player');
const frame = dlg?.querySelector<HTMLElement>('[data-frame]');
const ptitle = dlg?.querySelector<HTMLElement>('[data-player-title]');
let lenis: Lenis | undefined;

function closePlayer() {
  if (!dlg || !frame) return;
  frame.innerHTML = '';
  if (dlg.open) dlg.close();
  lenis?.start();
}
for (const btn of $$('[data-play]')) {
  btn.addEventListener('click', () => {
    if (!dlg || !frame) return;
    const id = btn.dataset.play!;
    const ifr = document.createElement('iframe');
    ifr.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    ifr.title = btn.dataset.title || 'Video';
    ifr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    ifr.allowFullscreen = true;
    ifr.className = 'h-full w-full';
    frame.replaceChildren(ifr);
    if (ptitle) ptitle.textContent = btn.dataset.title || '';
    lenis?.stop();
    dlg.showModal();
  });
}
dlg?.querySelector('[data-close]')?.addEventListener('click', closePlayer);
dlg?.addEventListener('close', closePlayer);
dlg?.addEventListener('click', (e) => { if (e.target === dlg) closePlayer(); });

/* ---------- Fotos vom Archiv groß ansehen ---------- */
const fdlg = document.querySelector<HTMLDialogElement>('#foto');
const fimg = fdlg?.querySelector<HTMLImageElement>('[data-foto-img]');
const fcap = fdlg?.querySelector<HTMLElement>('[data-foto-cap]');
for (const btn of $$('[data-foto]')) {
  btn.addEventListener('click', () => {
    if (!fdlg || !fimg) return;
    fimg.src = btn.dataset.foto!;
    fimg.alt = btn.dataset.alt || '';
    if (fcap) fcap.textContent = btn.dataset.cap || '';
    lenis?.stop();
    fdlg.showModal();
  });
}
fdlg?.querySelector('[data-foto-close]')?.addEventListener('click', () => fdlg.close());
// Klick oder Tippen aufs Foto oder daneben schließt
fdlg?.addEventListener('click', (e) => { if (e.target === fdlg || e.target === fimg) fdlg.close(); });
fdlg?.addEventListener('close', () => { lenis?.start(); if (fimg) fimg.removeAttribute('src'); });

/* ---------- Ab hier nur Bewegung ---------- */
if (!reduce) {
  lenis = new Lenis({ anchors: true, lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Hero: Buchstaben fallen wie ausgeschnittene Schnipsel aufs Papier
  const letters = $$('[data-hero] [data-letter]');
  const tilt = (el: HTMLElement) => parseFloat(el.style.getPropertyValue('--r')) || 0; // Schräglage aus Ransom.astro
  const intro = gsap.timeline({ defaults: { ease: 'back.out(1.6)' } });
  intro
    .from(letters, {
      y: () => gsap.utils.random(-420, -160),
      x: () => gsap.utils.random(-80, 80),
      rotation: () => gsap.utils.random(-70, 70),
      opacity: 0,
      duration: 0.9,
      stagger: { each: 0.045, from: 'random' },
      clearProps: 'x,y,opacity',
    })
    // Hero beim Scrollen leicht zerlegen. Erst nach dem Fallen anlegen und immer von 0 aus,
    // sonst merkt sich GSAP die Startwerte des Fallens und die Buchstaben fliegen über die Sticker.
    .add(() => {
      if (!document.querySelector('.wordmark')) return; // nur auf der Startseite
      const em = parseFloat(getComputedStyle(document.querySelector('.wordmark')!).fontSize);
      const scrollTrigger = { trigger: '.wordmark', start: () => Math.max(1, document.querySelector('.wordmark')!.getBoundingClientRect().top + scrollY - innerHeight * 0.1), end: 'bottom top', scrub: true };
      gsap.fromTo(letters, { y: 0, rotation: (_, el) => tilt(el) }, {
        y: (i) => (i % 2 ? -1 : 1) * gsap.utils.random(0.04, 0.12) * em,
        rotation: (_, el) => tilt(el) + gsap.utils.random(-6, 6), ease: 'none', immediateRender: false, scrollTrigger,
      });
      // Die Sticker weichen dabei aus (nur wo sie neben dem Schriftzug hängen)
      if (matchMedia('(min-width: 768px)').matches) {
        gsap.fromTo('.sticker-a', { x: 0, y: 0 }, { x: 0.15 * em, y: -0.3 * em, ease: 'none', immediateRender: false, scrollTrigger: { ...scrollTrigger } });
        gsap.fromTo('.sticker-b', { x: 0 }, { x: 0.5 * em, ease: 'none', immediateRender: false, scrollTrigger: { ...scrollTrigger } });
      }
    })
    .from('[data-fade]', { opacity: 0, y: 20, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '-=.4')
    .from('[data-sticker]', { scale: 0, rotation: -140, duration: 0.9, ease: 'elastic.out(1,.55)' }, '-=.4');

  // Schreibmaschinen-Effekt. Der ganze Text liegt von Anfang an unsichtbar da und wird nur aufgedeckt,
  // damit der Platz reserviert ist und darunter nichts springt.
  const typeEl = document.querySelector<HTMLElement>('[data-type]');
  if (typeEl) {
    const full = typeEl.textContent!.trim();
    typeEl.setAttribute('aria-label', full);
    const [shown, caret, rest] = [0, 1, 2].map(() => {
      const span = document.createElement('span');
      span.setAttribute('aria-hidden', 'true');
      return span;
    });
    caret.textContent = '▌';
    caret.style.position = 'absolute'; // nimmt keinen Platz weg
    rest.style.visibility = 'hidden';
    rest.textContent = full;
    typeEl.replaceChildren(shown, caret, rest);
    const st = { n: 0 };
    intro.to(st, {
      n: full.length, duration: Math.min(full.length * 0.028, 4), ease: 'none',
      onUpdate: () => {
        const n = Math.round(st.n);
        shown.textContent = full.slice(0, n);
        rest.textContent = full.slice(n);
      },
      onComplete: () => { typeEl.textContent = full; },
    }, 0.8);
  }

  // Startzustand steht, jetzt dürfen die Buchstaben sichtbar werden
  document.documentElement.classList.remove('intro');

  // Buchstaben zappeln, wenn die Maus drüberfährt
  for (const l of letters) {
    l.addEventListener('pointerenter', () => {
      gsap.to(l, { rotation: gsap.utils.random(-25, 25), y: gsap.utils.random(-14, 8), duration: 0.25, ease: 'power2.out', overwrite: true });
      gsap.to(l, { rotation: tilt(l), y: 0, duration: 1.2, delay: 0.25, ease: 'elastic.out(1,.3)' });
    });
  }

  // Laufbänder, schneller beim Scrollen
  const belts = $$('[data-marquee]').map((el) => {
    const rev = el.dataset.marquee === 'rev';
    return gsap.fromTo(el, { xPercent: rev ? -50 : 0 }, { xPercent: rev ? 0 : -50, duration: rev ? 38 : 30, ease: 'none', repeat: -1 });
  });
  lenis.on('scroll', ({ velocity }: { velocity: number }) => {
    const v = 1 + Math.min(Math.abs(velocity) / 6, 5);
    for (const t of belts) {
      gsap.to(t, { timeScale: v, duration: 0.15, overwrite: true, onComplete: () => { gsap.to(t, { timeScale: 1, duration: 1.2 }); } });
    }
  });

  // Allgemeines Auftauchen
  for (const el of $$('[data-reveal]')) {
    gsap.from(el, {
      y: 60, opacity: 0, rotation: gsap.utils.random(-2, 2), duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  }

  // Karten werden aufs Papier geklatscht und kippen beim Scrollen
  for (const el of $$('[data-card]')) {
    const tilt = (parseFloat(getComputedStyle(el).getPropertyValue('--tilt')) || 0) * (innerWidth < 640 ? 0.35 : 1);
    gsap.fromTo(el, { y: 120, rotation: tilt * 4, scale: 0.9, opacity: 0 }, {
      y: 0, rotation: tilt, scale: 1, opacity: 1, duration: 1, ease: 'back.out(1.4)',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
    gsap.to(el, {
      yPercent: tilt > 0 ? -6 : 6, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  }

  // Stempel knallen drauf
  for (const el of $$('[data-stamp]')) {
    gsap.from(el, {
      scale: 3, opacity: 0, rotation: 20, duration: 0.45, ease: 'power4.in',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  }

  // Zitat: Wort für Wort beim Scrollen
  gsap.fromTo('[data-quote] [data-word]', { opacity: 0.12 }, {
    opacity: 1, stagger: 0.3, ease: 'none',
    scrollTrigger: { trigger: '[data-quote]', start: 'top 80%', end: 'bottom 45%', scrub: true },
  });
}

// Wenn keine Bewegung gewünscht ist: Karten trotzdem schräg
if (reduce) for (const el of $$('[data-card]')) el.style.transform = `rotate(${getComputedStyle(el).getPropertyValue('--tilt')})`;

/* ---------- Vorschaubild folgt der Maus in der Setlist ---------- */
const peek = document.querySelector<HTMLElement>('.peek');
const peekImg = peek?.querySelector('img');
if (peek && peekImg && finePointer) {
  gsap.set(peek, { xPercent: -50, yPercent: -115 });
  const xTo = gsap.quickTo(peek, 'x', { duration: 0.45, ease: 'power3' });
  const yTo = gsap.quickTo(peek, 'y', { duration: 0.45, ease: 'power3' });
  addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); });
  for (const row of $$('[data-peek]')) {
    row.addEventListener('pointerenter', () => {
      peekImg.src = row.dataset.peek!;
      gsap.to(peek, { autoAlpha: 1, scale: 1, rotation: gsap.utils.random(-7, 7), duration: reduce ? 0 : 0.3, ease: 'back.out(2)' });
    });
    row.addEventListener('pointerleave', () => gsap.to(peek, { autoAlpha: 0, scale: 0.7, duration: reduce ? 0 : 0.2 }));
  }
}
