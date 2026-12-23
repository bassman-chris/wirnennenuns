// Presse-Seite /presse: alles, was Radios und Redaktionen brauchen.
// Downloads, die noch fehlen, einfach leer lassen. Die Seite zeigt dann "folgt".
// Dropbox-Links: beim Teilen-Link am Ende ?dl=1 statt ?dl=0, dann lädt er direkt herunter.

import { inOrder, isSoon } from './band';

export type PressTrack = {
  title: string;
  display?: string;
  released: string; // Erscheinungsdatum
  length: string;
  isrc?: string;
  ean?: string;
  explicit?: boolean;
  cover?: string; // Pfad unter public/presse
  coverWeb?: string;
  yt: string;
  smart?: string;
  mp3?: string; // Pfad unter public/presse oder Link
  wav?: string; // Dropbox-Link
  note: string;
  credits?: [string, string][]; // aus der YouTube-Beschreibung
};

export const tracks: PressTrack[] = inOrder<PressTrack>([
  {
    title: 'FRAG MICH MAL',
    credits: [['Text, Gesang', 'Stuard (2026)'], ['Bass', 'Christian Rieger'], ['Gitarre', 'Freak Weber'], ['Schlagzeug', 'Oliver Woller'], ['Aufgenommen', 'Wiener Neudorf 2013, Andelsbuch 2026'], ['Mix, Master', 'Christian Rieger 2026'], ['Storyboard', 'Stuard'], ['Kamera', 'Clara'], ['Video-Postproduktion', 'Christian Rieger 2026']],
    released: '16.01.2027',
    length: '4:28',
    cover: 'cover-frag-mich-mal.jpg',
    coverWeb: 'cover-frag-mich-mal-700.jpg',
    mp3: 'WIR-NENNEN-UNS-FRAG-MICH-MAL.mp3',
    wav: 'https://www.dropbox.com/scl/fi/wc5gla0do3ouu4xwuts2f/WIR-NENNEN-UNS-FRAG-MICH-MAL.wav?rlkey=9f8b901ezrysurqod8bv7b5vp&dl=1',
    yt: 'fBN95uAAvQo',
    note: 'Die erste Single 2027. Das Video hat am 16.01.2027 um Mitternacht Premiere auf YouTube.',
  },
  {
    title: 'HALT MICH FEST',
    credits: [['Text, Gesang', 'Stuard'], ['Schlagzeug, Bass, Gitarren', 'Christian Rieger'], ['Aufgenommen', 'Winzendorf, Andelsbuch 2026'], ['Mix, Master', 'Christian Rieger 2026'], ['Video', 'Christian Rieger 2026']],
    released: '28.12.2026',
    length: '5:13',
    isrc: 'ATQ122602812',
    ean: '9008798796663',
    cover: 'cover-halt-mich-fest.jpg',
    coverWeb: 'cover-halt-mich-fest-700.jpg',
    mp3: 'WIR-NENNEN-UNS-HALT-MICH-FEST.mp3',
    wav: 'https://www.dropbox.com/scl/fi/o747hvq0zxcwuxjjxwn99/WIR-NENNEN-UNS-HALT-MICH-FEST.wav?rlkey=0oh3singdkk8h9zqrsw5ieu1e&dl=1',
    yt: 'XFFq8LqOdJY',
    note: 'Die neue Single. Das Video hat am 28.12.2026 um Mitternacht Premiere auf YouTube, am selben Tag erscheint der Song auf allen Diensten.',
  },
  {
    title: 'REST IN PEACE',
    credits: [['Gesang', 'Stuard'], ['Text', 'Christian Rieger (2012)'], ['Bass, Gitarre', 'Christian Rieger'], ['Schlagzeug', 'Oliver Woller'], ['Aufgenommen', 'Wiener Neudorf 2013, Winzendorf, Andelsbuch 2025'], ['Mix, Master', 'Christian Rieger 2026'], ['Kamera', 'Clara, Christian Rieger, Stuard'], ['Video-Postproduktion', 'Christian Rieger 2026']],
    released: '15.08.2026',
    length: '3:55',
    isrc: 'ATQ122615826',
    ean: '9008798776023',
    cover: 'cover-rest-in-peace.jpg',
    coverWeb: 'cover-rest-in-peace-700.jpg',
    mp3: 'WIR-NENNEN-UNS-REST-IN-PEACE.mp3',
    wav: 'https://www.dropbox.com/scl/fi/mlhbsztjx8vqwkyw6c9y1/WIR-NENNEN-UNS-REST-IN-PEACE.wav?rlkey=n0kqosv0wlfve5c5ljyc8yegx&dl=1',
    yt: 'D2hh5c03bO8',
    smart: 'https://smartlinks.artistcamp.com/9008798776023/',
    note: 'Auf den Diensten als „Rip (Rest in Peace)“.',
  },
  {
    title: 'MAUF',
    credits: [['Text, Gesang', 'Stuard (2026)'], ['Bass, Maultrommel', 'Christian Rieger'], ['E-Gitarre', 'Thomas Kellner'], ['Schlagzeug', 'Oliver Woller'], ['Aufgenommen', 'Wiener Neudorf 2016, Andelsbuch 2026'], ['Mix, Master', 'Christian Rieger 2026'], ['Video', 'Christian Rieger 2026']],
    released: '01.08.2026',
    length: '5:25',
    isrc: 'ATQ122601826',
    ean: '9008798776009',
    explicit: true,
    cover: 'cover-mauf.jpg',
    coverWeb: 'cover-mauf-700.jpg',
    wav: 'https://www.dropbox.com/scl/fi/sjintxbo2xo1mbcoyex3i/WIR-NENNEN-UNS-MAUF.wav?rlkey=v28fztmaqrkn9bkllmjs0pfjn&dl=1',
    mp3: 'WIR-NENNEN-UNS-MAUF.mp3',
    yt: '3YUTvivUr2c',
    smart: 'https://smartlinks.artistcamp.com/9008798776009/',
    note: '„Wieso? MAUF passt eh!“ Auf den Diensten als Explicit markiert.',
  },
  {
    title: 'GEDANKENWERDEGANG',
    credits: [['Text, Gesang', 'Stuard (Text 1999)'], ['Bass, Schlagzeug, Akustikgitarre', 'Christian Rieger'], ['E-Gitarre, Akustikgitarre', 'Christian Sieglhuber'], ['Aufgenommen', 'Salzburg, Winzendorf, Andelsbuch 2025'], ['Mix, Master', 'Christian Rieger 2026'], ['Video', 'Christian Rieger 2026']],
    display: 'GEDANKEN\u00ADWERDEGANG',
    released: '11.04.2026',
    length: '4:04',
    isrc: 'ATQ122611426',
    ean: '9008798751587',
    cover: 'cover-gedankenwerdegang.jpg',
    coverWeb: 'cover-gedankenwerdegang-700.jpg',
    wav: 'https://www.dropbox.com/scl/fi/y685gq241y16mv6eio9fq/WIR-NENNEN-UNS-GEDANKENWERDEGANG.wav?rlkey=5w29p53jvkssr3k5jsynyl7sj&dl=1',
    mp3: 'WIR-NENNEN-UNS-GEDANKENWERDEGANG.mp3',
    yt: 'QiUvZnbwnck',
    smart: 'https://smartlinks.artistcamp.com/9008798751587/',
    note: 'Der Anfang: 1999 beim einzigen Auftritt im Ayers Rock in Baden gespielt, 27 Jahre später neu aufgenommen.',
  },
]);

// Dropbox-Ordner mit den WAV-Dateien (dl=0: Ordner ansehen, dl=1: alles als ZIP laden)
export const wavFolder = 'https://www.dropbox.com/scl/fo/id8m2nttmzxnw536hvw08/AJJw0BVXbHES3txrccc1bvg?rlkey=vfh7rb94gwm7hw3fhngren8al&dl=0';

// Alles auf einmal (Songs, Cover, Fotos, Infotext) als ZIP, Dropbox-Link
export const zip = '';

export const credits = [
  ['Chris', 'Schlagzeug, Gitarre, Bass, Musik, Texte, Aufnahme, Mix, Master, Video'],
  ['Stuard', 'Gesang, Sprechgesang, Texte'],
  ['Studio', 'ChrisRecords, Winzendorf (früher Wiener Neudorf)'],
  ['Label', '34TO7RECORDS'],
];

// nächster Release, ergibt sich beim Bauen aus dem Datum
const next = tracks.filter((t) => isSoon(t.released)).sort((a, b) => a.released.split('.').reverse().join('').localeCompare(b.released.split('.').reverse().join('')))[0];

export const facts = [
  ['Herkunft', 'Baden bei Wien, Niederösterreich'],
  ['Stil', 'Indie, Alternative, Post-Punk, deutschsprachig, Sprechgesang'],
  ['Seit', '1999, neu gestartet 2026'],
  ['Releases', '4 Singles mit Video, 2026'],
  ...(next ? [['Als Nächstes', `${next.title}, ${next.released}`]] : []),
];

export const photos = [
  { src: 'img/foto-1999.jpg', label: 'Foto 1999, nach den Proben in Wien' },
  { src: 'img/flyer-1999.jpg', label: 'Flyer vom Auftritt 18.12.1999, Ayers Rock Baden' },
];
