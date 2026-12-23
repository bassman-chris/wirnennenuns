// Alle Inhalte der Seite an einer Stelle. Neuer Song oder neues Video: hier eintragen, fertig.

// Smartlinks: EAN aus artistcamp.com
const smart = (ean: string) => `https://smartlinks.artistcamp.com/${ean}/`;

export const services = ['Spotify', 'iTunes', 'Amazon', 'Deezer', 'Tidal', 'YouTube Music'];

// Künstlerseiten mit allen Songs, dazu der YouTube-Kanal (Logo-Leiste oben). icon = Schlüssel in icons.ts.
export const streaming: { name: string; icon: string; href: string }[] = [
  { name: 'Spotify', icon: 'spotify', href: 'https://open.spotify.com/artist/6vElxctzr4IaeUYe3SUqMR' },
  { name: 'Apple Music', icon: 'applemusic', href: 'https://music.apple.com/at/artist/wir-nennen-uns/1881683492' },
  { name: 'YouTube Music', icon: 'youtubemusic', href: 'https://music.youtube.com/channel/UCRhOTxk-hJRGfJie38FboYA' },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/@wirnennenuns' },
  { name: 'Amazon Music', icon: 'amazonmusic', href: 'https://www.amazon.de/music/player/artists/B0GQW23CS3/wir-nennen-uns' },
  { name: 'Deezer', icon: 'deezer', href: 'https://www.deezer.com/artist/376956681' },
  { name: 'Tidal', icon: 'tidal', href: 'https://tidal.com/artist/75307149' },
  { name: 'SoundCloud', icon: 'soundcloud', href: 'https://soundcloud.com/wirnennenuns' },
];

export type Song = {
  nr: string;
  title: string;
  display?: string; // Anzeige mit Trennhilfe, z. B. weicher Trennstrich
  yt: string; // YouTube-ID
  cover: string; // public/img/cover, 360 px, WebP
  info: string; // Länge oder Datum
  tag?: string;
  premiere?: { at: string; day: string }; // Aufkleber mit Countdown am Video, Wiener Zeit
  smart?: string; // Smartlink zu allen Streaming-Diensten (Artistcamp)
  presave?: string; // Spotify-Vormerkung vor dem Release, danach durch smart ersetzen
  sc?: string; // SoundCloud-Track (nicht im Smartlink)
  text: string;
};

// Bis zur Premiere von HALT MICH FEST steht der Song vor FRAG MICH MAL, danach gilt wieder die normale Reihenfolge.
// Entschieden wird beim Bauen. Der Zeitplan in .github/workflows/deploy.yml baut kurz nach jeder Premiere neu.
// Zum Testen: BUILD_NOW=2026-12-28T00:05:00+01:00 npm run build
const now = process.env.BUILD_NOW ? Date.parse(process.env.BUILD_NOW) : Date.now();
// '28.12.2026' liegt noch in der Zukunft (Wiener Zeit, gilt für Winterzeit)
export const isSoon = (date: string) => now < Date.parse(`${date.split('.').reverse().join('-')}T00:00:00+01:00`);
export const inOrder = <T extends { title: string }>(list: T[]): T[] =>
  now < Date.parse('2026-12-28T00:00:00+01:00')
    ? [...list.filter((x) => x.title === 'HALT MICH FEST'), ...list.filter((x) => x.title !== 'HALT MICH FEST')]
    : list;

// Reihenfolge: neuester Release oben, ältester unten. nr = Release-Nummer (01 = erster Release).
export const songs: Song[] = inOrder<Song>([
  {
    nr: '05',
    title: 'FRAG MICH MAL',
    cover: 'img/cover/frag-mich-mal.webp',
    tag: 'Single',
    premiere: { at: '2027-01-16T00:00:00+01:00', day: '16.01.' },
    yt: 'fBN95uAAvQo',
    info: '16.01.2027',
    text: 'Es war einmal an der Weinstraße. Das Video feiert am 16. Jänner 2027 um Mitternacht Premiere auf YouTube.',
  },
  {
    nr: '04',
    title: 'HALT MICH FEST',
    cover: 'img/cover/halt-mich-fest.webp',
    tag: 'Single',
    premiere: { at: '2026-12-28T00:00:00+01:00', day: '28.12.' },
    yt: 'XFFq8LqOdJY',
    info: '28.12.2026',
    presave: smart('9008798796663'),
    text: 'Der nächste Song. Das Video feiert am 28. Dezember 2026 um Mitternacht Premiere auf YouTube.',
  },
  {
    nr: '03',
    title: 'REST IN PEACE',
    cover: 'img/cover/rest-in-peace.webp',
    tag: 'Single',
    yt: 'D2hh5c03bO8',
    smart: smart('9008798776023'),
    sc: 'https://soundcloud.com/wirnennenuns/rip-rest-in-peace',
    info: '3:57',
    text: 'Erschienen im August 2026.',
  },
  {
    nr: '02',
    title: 'MAUF',
    cover: 'img/cover/mauf.webp',
    tag: 'Single',
    yt: '3YUTvivUr2c',
    smart: smart('9008798776009'),
    sc: 'https://soundcloud.com/wirnennenuns/mauf',
    info: '5:31',
    text: 'Das Video ist KI-gepromptet und trotzdem von Hand geschnitten.',
  },
  {
    nr: '01',
    title: 'GEDANKENWERDEGANG',
    cover: 'img/cover/gedankenwerdegang.webp',
    tag: 'Single',
    display: 'GEDANKEN\u00ADWERDEGANG',
    yt: 'QiUvZnbwnck',
    smart: smart('9008798751587'),
    sc: 'https://soundcloud.com/wirnennenuns/gedankenwerdegang',
    info: '4:05',
    text: 'Hier hat alles angefangen: 1999 beim ersten Auftritt im Ayers Rock gespielt, 27 Jahre später neu interpretiert.',
  },
]);

// Aufkleber ganz oben, Wiener Zeit: der erste groß und gelb, der zweite kleiner und rot. Vergangene Premieren fallen beim nächsten Bauen weg.
export const premieres = [
  { title: 'HALT MICH FEST', yt: 'XFFq8LqOdJY', at: '2026-12-28T00:00:00+01:00', day: '28.12.' },
  { title: 'FRAG MICH MAL', yt: 'fBN95uAAvQo', at: '2027-01-16T00:00:00+01:00', day: '16.01.' },
].filter((x) => now < Date.parse(x.at));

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
// Archiv 1999: Fotos von Stuard, Proben in den Black Lagoon Studios Wien und danach in der Bar.
// Foto 06 bewusst nicht dabei (unbekannte Person). Andi und Manfred sind gefragt.
export const archiv: { n: string; w: number; h: number; cap: string; alt: string }[] = [
  { n: '01', w: 1400, h: 877, cap: 'Probe: Chris, Andi, Manfred', alt: 'Proberaum 1999: Chris mit Bass links, Andi am roten Schlagzeug, Manfred rechts am Notenständer, dahinter ein Marshall-Verstärker.' },
  { n: '18', w: 995, h: 1474, cap: 'Die Setliste vom Auftritt, 18.12.1999', alt: 'Ausgedruckte Setliste, WIR NENNEN UNS am 18.12.1999 im Ayers Rock: Melancholischer Beginn ohne Gesang, Conceited, Anything, Chill Out, Gedicht und GEDANKENWERDEGANG, Be Stubborn, Ask Your Self, Read My Mind. Darunter die Besetzung.' },
  { n: '11', w: 1156, h: 1400, cap: 'Chris am Bass', alt: 'Chris mit schwarzem Bass, Augen geschlossen, vor weißer Wand.' },
  { n: '09', w: 1168, h: 1400, cap: 'Manfred', alt: 'Manfred salutiert mit der Gitarre in der Hand, von unten fotografiert.' },
  { n: '03', w: 1400, h: 914, cap: 'Andi am Schlagzeug', alt: 'Andi lacht hinter dem Schlagzeug, Sticks in beiden Händen.' },
  { n: '13', w: 1016, h: 1400, cap: 'Chris', alt: 'Chris mit Bass, Kopf im Nacken, im Proberaum.' },
  { n: '05', w: 1400, h: 874, cap: 'Danach: Manfred, Chris, Andi', alt: 'In der Bar nach der Probe: Manfred vorne, Chris und Andi lachend auf der blauen Sitzbank, Bierflaschen am Tisch.' },
  { n: '17', w: 952, h: 1400, cap: 'Diese Gitarren haben wir 1999 live gespielt', alt: 'Rote Washburn-Gitarre im Ständer, daneben eine schwarze E-Gitarre mit Union-Jack-Aufkleber, dahinter eine Akustikgitarre, Beatles-Bilder an der Wand.' },
  { n: '12', w: 1050, h: 1400, cap: 'Stuard in seinem Zimmer: Langeweile des Gedankenwerdeganges', alt: 'Stuard in seinem Zimmer vor einer Wand voller Zeitungsausschnitte, hält einen Zettel mit der Aufschrift Langeweile des Gedankenwerdeganges.' },
  { n: '16', w: 1090, h: 1400, cap: 'Manfred am Marshall', alt: 'Manfred spielt Gitarre vor einem Marshall-Turm, Kabel am Boden.' },
  { n: '19', w: 1140, h: 1400, cap: 'Ask Your Self, Originaltext, Mödling, 10.10.1999', alt: 'Handgeschriebener englischer Songtext auf kariertem Papier, Überschrift Ask Your Self, datiert Mödling, 10.10.1999, 22:15 Uhr.' },
  { n: '08', w: 1232, h: 1400, cap: 'Chris, Manfred, Andi', alt: 'Chris, Manfred und Andi auf der Sitzbank in der Bar, mit Bierflaschen.' },
  { n: '14', w: 1400, h: 1042, cap: 'Stuard in seinem Zimmer', alt: 'Stuard in seinem Zimmer mit Akustikgitarre auf dem Bett vor einer Wand voller Beatles-Ausschnitte.' },
  { n: '07', w: 1400, h: 992, cap: 'Irgendwann später', alt: 'Stark überbelichtetes, verschwommenes Foto aus der Bar, Personen nicht erkennbar.' },
];
export const interview = 'https://indiecharts.at/magazin/wir-nennen-uns-mauf-passt-eh';

export const links: { name: string; sub: string; href?: string }[] = [
  { name: 'YouTube', sub: '@wirnennenuns', href: youtube },
  { name: 'Indiecharts', sub: 'Interview', href: interview },
  { name: 'Facebook', sub: '/wirnennenuns', href: facebook },
  { name: 'Instagram', sub: '@wirnennenuns', href: instagram },
];

export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const watch = (id: string) => `https://youtu.be/${id}`;
