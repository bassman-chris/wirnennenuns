// Alle Inhalte der Seite an einer Stelle. Neuer Song oder neues Video: hier eintragen, fertig.

// Smartlinks: EAN aus artistcamp.com
const smart = (ean: string) => `https://smartlinks.artistcamp.com/${ean}/`;

export const services = ['Spotify', 'iTunes', 'Amazon', 'Deezer', 'Tidal', 'YouTube Music'];

export type Song = {
  nr: string;
  title: string;
  display?: string; // Anzeige mit Trennhilfe, z. B. weicher Trennstrich
  yt: string; // YouTube-ID
  info: string; // Länge oder Datum
  tag?: string;
  premiere?: boolean;
  smart?: string; // Smartlink zu allen Streaming-Diensten (Artistcamp)
  text: string;
};

// Reihenfolge: neuester Release oben, ältester unten. nr = Release-Nummer (01 = erster Release).
export const songs: Song[] = [
  {
    nr: '04',
    title: 'HALT MICH FEST',
    tag: 'Single',
    premiere: true,
    yt: 'XFFq8LqOdJY',
    info: '28.12.2026',
    text: 'Der nächste Song. Das Video feiert am 28. Dezember 2026 um Mitternacht Premiere auf YouTube.',
  },
  {
    nr: '03',
    title: 'REST IN PEACE',
    tag: 'Single',
    yt: 'D2hh5c03bO8',
    smart: smart('9008798776023'),
    info: '3:57',
    text: 'Erschienen im August 2026.',
  },
  {
    nr: '02',
    title: 'MAUF',
    tag: 'Single',
    yt: '3YUTvivUr2c',
    smart: smart('9008798776009'),
    info: '5:31',
    text: 'Das Video ist KI-gepromptet und trotzdem von Hand geschnitten, von Chris.',
  },
  {
    nr: '01',
    title: 'GEDANKENWERDEGANG',
    tag: 'Single',
    display: 'GEDANKEN\u00ADWERDEGANG',
    yt: 'QiUvZnbwnck',
    smart: smart('9008798751587'),
    info: '4:05',
    text: 'Hier hat alles angefangen: 1999 beim ersten Auftritt im Ayers Rock gespielt, 27 Jahre später neu interpretiert.',
  },
];

// Premiere HALT MICH FEST, Wiener Zeit
export const premiere = { title: 'HALT MICH FEST', yt: 'XFFq8LqOdJY', at: '2026-12-28T00:00:00+01:00' };

export const youtube = 'https://www.youtube.com/@wirnennenuns';
export const playlist = 'https://www.youtube.com/playlist?list=PLWrqBEIShTrM';
export const facebook = 'https://www.facebook.com/wirnennenuns';
export const instagram = 'https://www.instagram.com/wirnennenuns/';
export const email = 'wirnennenuns@hotmail.com';
export const labelEmail = 'label34to7records@hotmail.com';

// Der erste und einzige Live-Auftritt
export const live = {
  yt: 's_Y0DfisW4Y', venue: 'Ayers Rock', city: 'Baden', year: '1999', date: '18.12.1999', len: '10:19',
  event: 'Das Wirrspiel', lineup: ['Vegetation', 'WIR NENNEN UNS', 'Rosarot'],
  flyer: 'img/flyer-1999.jpg', foto: 'img/foto-1999.jpg',
};
export const interview = 'https://indiecharts.at/magazin/wir-nennen-uns-mauf-passt-eh';

export const links: { name: string; sub: string; href?: string }[] = [
  { name: 'YouTube', sub: '@wirnennenuns', href: youtube },
  { name: 'Indiecharts', sub: 'Interview', href: interview },
  { name: 'Facebook', sub: '/wirnennenuns', href: facebook },
  { name: 'Instagram', sub: '@wirnennenuns', href: instagram },
];

export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const watch = (id: string) => `https://youtu.be/${id}`;
