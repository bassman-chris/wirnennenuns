# WIR NENNEN UNS

Homepage der Band. Live: https://bassman-chris.github.io/wirnennenuns

Gebaut mit [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), [GSAP](https://gsap.com) und [Lenis](https://lenis.darkroom.engineering).
Look: Kopierladen-Flyer. Papier, Erpresserbrief-Buchstaben, Klebeband, Stempel, Rasterpunkte.

## Inhalte ändern

Songs, Videos, Premiere und Links stehen alle in `src/data/band.ts`. Dort eintragen, committen, pushen. Den Rest erledigt die GitHub Action, nach ein bis zwei Minuten ist die Seite aktuell.

## Lokal starten

```
npm install
npm run dev
```

Hinweis für den Windows-Rechner von Chris: Smart App Control blockiert die nativen Build-Werkzeuge. Dort in WSL (Ubuntu) bauen.

## Eigene Domain

Wenn wirnennenuns.at gekauft ist: in `astro.config.mjs` `site` auf `https://wirnennenuns.at` setzen, `base` entfernen, Datei `public/CNAME` mit `wirnennenuns.at` anlegen.
