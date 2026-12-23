// ChrisRecords-Seite /chrisrecords (Englisch). Neue Aufnahme oder neues Video: hier eintragen.
// Dienste: nur Links, die eindeutig zum Album passen. Fehlt einer, einfach weglassen.
import peaks from './studio-peaks.json';

export type Service = 'spotify' | 'applemusic' | 'youtubemusic' | 'deezer' | 'amazonmusic' | 'tidal' | 'soundcloud' | 'youtube';
export const serviceNames: Record<Service, string> = {
  spotify: 'Spotify', applemusic: 'Apple Music', youtubemusic: 'YouTube Music', deezer: 'Deezer',
  amazonmusic: 'Amazon Music', tidal: 'Tidal', soundcloud: 'SoundCloud', youtube: 'YouTube',
};
type Links = Partial<Record<Service, string>>;

const sp = (id: string) => `https://open.spotify.com/album/${id}`;
const am = (path: string) => `https://music.apple.com/at/album/${path}`;
const ym = (id: string) => `https://music.youtube.com/browse/${id}`;
const dz = (id: string) => `https://www.deezer.com/album/${id}`;

// archive = Eintrag im SR-Archiv (sra.at), für CDs, die es auf keinem Dienst gibt
export type Album = { title: string; artist: string; year: string; cover: string; spotify?: string; links: Links; archive?: string };

const albums = {
  noWayOut: { title: 'No Way Out', artist: 'Never Ending Circle', year: '2026', cover: 'cover-no-way-out.jpg', spotify: '3LntcwmCFHwKovqdgVtiQF',
    links: { spotify: sp('3LntcwmCFHwKovqdgVtiQF'), applemusic: am('no-way-out/6803983946'), youtubemusic: ym('MPREb_D7FBHuRL4qA'), deezer: dz('1059879692') } },
  truth: { title: 'When The Truth Disappears', artist: 'Never Ending Circle', year: '2009', cover: 'cover-when-the-truth-disappears.jpg', spotify: '2W24Ew1S6WistEzbMHpFHl',
    links: { spotify: sp('2W24Ew1S6WistEzbMHpFHl'), applemusic: am('when-the-truth-disappears/312863604'), youtubemusic: ym('MPREb_z6AM8IDTnrK'), deezer: dz('6105704') } },
  nowhere: { title: 'Nowhere Is Now Here', artist: 'Never Ending Circle', year: '2005', cover: 'cover-nowhere-is-now-here.jpg', spotify: '0w4dwRBRbxQTtKOwC28FcE',
    links: { spotify: sp('0w4dwRBRbxQTtKOwC28FcE'), youtubemusic: ym('MPREb_CVB7ctUukrn'), deezer: dz('6107493') } },
  spite: { title: 'In Spite Of The Light', artist: 'Original Suntouchers', year: '2007', cover: 'cover-in-spite-of-the-light.jpg', spotify: '1kxScgtYon4Ppm1RUEk1Vx',
    links: { spotify: sp('1kxScgtYon4Ppm1RUEk1Vx'), applemusic: am('in-spile-of-the-light/341981463'), youtubemusic: ym('MPREb_gMxWvk1EEiW') } },
  menyhart: { title: 'Mama Oliver & Original Suntouchers feat. Peter Menyhart', artist: 'Mama Oliver & Original Suntouchers', year: '2010', cover: 'cover-live-menyhart.jpg', spotify: '5dCf7R6kPkcndGWekUqsVX',
    links: { spotify: sp('5dCf7R6kPkcndGWekUqsVX'), applemusic: am('mama-oliver-original-suntouchers-feat-peter-menyhart/389866051'), youtubemusic: ym('MPREb_NbBwfRDTqIT'), deezer: dz('5125501') } },
  jurecki: { title: 'Mama Oliver & Original Suntouchers feat. Mietek Jurecki', artist: 'Mama Oliver & Original Suntouchers', year: '2009', cover: 'cover-live-jurecki.jpg', spotify: '2VEtbiyfqDzScDql0XPlL0',
    links: { spotify: sp('2VEtbiyfqDzScDql0XPlL0'), applemusic: am('mama-oliver-original-suntouchers/313098374'), youtubemusic: ym('MPREb_XdqYHTU1jan'), deezer: dz('6105703') } },
  hart: { title: 'Mama Oliver & Original Suntouchers feat. Charlie Hart', artist: 'Mama Oliver & Original Suntouchers', year: '2009', cover: 'cover-live-hart.jpg',
    links: { applemusic: am('mama-oliver-orginal-suntouchers-live/327563230'), youtubemusic: ym('MPREb_UJGsLE69OCk'), deezer: dz('6107500') } },
  cobb: { title: 'Mama Oliver & Original Suntouchers feat. Rupert Cobb', artist: 'Mama Oliver & Original Suntouchers', year: '2011', cover: 'cover-live-cobb.jpg', links: {}, archive: 'https://sra.at/record/16506' },
  stardust: { title: 'Stardust', artist: 'Original Suntouchers', year: '2006', cover: 'cover-stardust.jpg', links: {}, archive: 'https://sra.at/record/12554' },
  nils: { title: 'Viel zu früh und immer wieder', artist: 'Nils', year: '2009', cover: 'cover-viel-zu-frueh.jpg', spotify: '5ASgtd40o86iEIx6U8xZMH',
    links: { spotify: sp('5ASgtd40o86iEIx6U8xZMH'), applemusic: am('viel-zu-fr%C3%BCh-und-immer-wieder/1765018672'), youtubemusic: ym('MPREb_WlKV7Nt1NTQ'), deezer: dz('635081401') } },
  pump: { title: 'Everything About Nothing', artist: 'Permanent Pump', year: '2003', cover: 'cover-everything-about-nothing.jpg', spotify: '2IhGFoJU9T5N4HtH2QIHuj',
    links: { spotify: sp('2IhGFoJU9T5N4HtH2QIHuj'), applemusic: am('everything-about-nothing/307674220'), youtubemusic: ym('MPREb_HfFn6fnRAOk'), deezer: dz('5125451') } },
  peace: { title: 'Undisputed Peace Festival Vol. 2', artist: 'Various artists', year: '2009', cover: 'cover-undisputed-peace-festival.jpg', spotify: '4A1dsPhP5PBQ4M1PmSwOua',
    links: { spotify: sp('4A1dsPhP5PBQ4M1PmSwOua'), applemusic: am('undisputed-peace-festival-vol-2/487116651'), youtubemusic: ym('MPREb_LY063TzQe18'), deezer: dz('1856721') } },
} satisfies Record<string, Album>;

// ---------- Audio: Studioarbeit. lanes = [von, bis] in Recording 1, Mixing 2, Mastering 3 ----------
export type Work = {
  title: string; artist: string; year: string; cover: string; credit: string; lanes: [number, number];
  links: Links; smart?: string;
  mp3?: string; peaks?: number[]; dur?: number; // eigene Songs, laufen direkt auf der Seite
  from?: string; fromText?: string; // vor diesem Zeitpunkt nicht abspielbar
  spotify?: string; // fremde Alben, Spotify-Player nach Klick
  archive?: string;
  premiere?: string; // Link zur Video-Premiere, solange es noch keinen Smartlink gibt
};
const smart = (ean: string) => `https://smartlinks.artistcamp.com/${ean}/`;
const wnu = (title: string, file: keyof typeof peaks, cover: string, ean: string, sc?: string, extra: Partial<Work> = {}): Work => ({
  title, artist: 'WIR NENNEN UNS', year: '2026', cover: `presse/cover-${cover}-700.jpg`,
  credit: 'Recorded, mixed and mastered', lanes: [1, 3], smart: smart(ean),
  links: sc ? { soundcloud: `https://soundcloud.com/wirnennenuns/${sc}` } : {},
  mp3: `presse/WIR-NENNEN-UNS-${file}.mp3`, ...peaks[file], ...extra,
});
const work = (a: Album, credit: string, lanes: [number, number]): Work => ({ ...a, cover: `img/studio/${a.cover}`, credit, lanes });

export const works: Work[] = [
  // Sobald die EAN da ist: eintragen, smart und premiere hier löschen
  wnu('FRAG MICH MAL', 'FRAG-MICH-MAL', 'frag-mich-mal', '', undefined, { year: '2027', smart: undefined, premiere: 'https://youtu.be/fBN95uAAvQo', from: '2027-01-16T00:00:00+01:00', fromText: 'Out 16 January 2027' }),
  wnu('HALT MICH FEST', 'HALT-MICH-FEST', 'halt-mich-fest', '9008798796663', undefined, { from: '2026-12-28T00:00:00+01:00', fromText: 'Out 28 December 2026' }),
  wnu('REST IN PEACE', 'REST-IN-PEACE', 'rest-in-peace', '9008798776023', 'rip-rest-in-peace'),
  wnu('MAUF', 'MAUF', 'mauf', '9008798776009', 'mauf'),
  wnu('GEDANKENWERDEGANG', 'GEDANKENWERDEGANG', 'gedankenwerdegang', '9008798751587', 'gedankenwerdegang'),
  work(albums.noWayOut, 'Remastered', [3, 3]),
  work(albums.nils, 'Recorded, mixed and mastered', [1, 3]),
  work(albums.truth, 'Recorded', [1, 1]),
  work(albums.spite, 'Recorded and mixed', [1, 2]),
  work(albums.stardust, 'Recorded and mixed', [1, 2]),
];
export const heroTrack = 2; // Song hinter dem Knopf im Kopf der Seite

// ---------- Bass: wo Chris mitspielt ----------
export const played: (Album & { note: string })[] = [
  { ...albums.noWayOut, note: 'Album, 2026' },
  { ...albums.cobb, note: 'Live album, 2011' },
  { ...albums.menyhart, note: 'Live album, 2010' },
  { ...albums.jurecki, note: 'Live album, 2009' },
  { ...albums.hart, note: 'Live album, 2009' },
  { ...albums.truth, note: 'Album, 2009' },
  { ...albums.peace, note: 'Sampler, 2009. Bass on track 5, “1200 Jahre” by Frankfurt Dialog Company' },
  { ...albums.spite, note: 'Album, 2007' },
  { ...albums.stardust, note: 'Single, 2006' },
  { ...albums.nowhere, note: 'Album, 2005' },
  { ...albums.pump, note: 'Album, 2003' },
];
export const bandInstruments: [string, string][] = [
  ['FRAG MICH MAL', 'Bass'],
  ['HALT MICH FEST', 'Bass, drums, guitars'],
  ['REST IN PEACE', 'Bass, guitar'],
  ['MAUF', 'Bass, jew’s harp'],
  ['GEDANKENWERDEGANG', 'Bass, drums, acoustic guitar'],
];

// ---------- Studio: Fotos aus Winzendorf (Familienfotos und Notizen sind weggeschnitten) ----------
// je Zeile gleich hohe Bilder, nichts wird vom Browser beschnitten. Zu jedem Bild gibt es <name>-s.webp mit 900 px
export const rooms: { src: string; w: number; h: number; cap: string; alt: string }[][] = [
  [{ src: 'room-sofa', w: 1856, h: 1280, cap: 'The room, with a sofa for listening back', alt: 'Studio room with an orange-brown leather sofa, guitars on the wall behind it and the painted ChrisRecords logo.' }],
  [
    { src: 'room-desk', w: 1478, h: 1262, cap: 'The desk, for mixing, mastering and video', alt: 'Wooden studio desk with two green Tannoy speakers left and right of a screen with a video project, and a keyboard on a shelf below.' },
    { src: 'room-rack', w: 1558, h: 2000, cap: 'Preamps, mixer and headphones', alt: 'Rack with a red preamp and a mixer, an acoustic guitar in front and headphones at the side.' },
  ],
  [{ src: 'room-guitars', w: 1960, h: 1012, cap: 'The wall: a twelve-string, three electric guitars and two basses', alt: 'Six string instruments on a white wall under a painted ChrisRecords logo on two canvases.' }],
  [
    { src: 'room-drums', w: 1960, h: 1600, cap: 'The kit, miked up and ready', alt: 'Green Basix drum kit with microphones on a brown carpet by the window.' },
    { src: 'room-drums-top', w: 1976, h: 1160, cap: 'The drums from above', alt: 'Drum kit seen from above with cymbals, a tambourine and sticks on the snare.' },
  ],
];

// ---------- Video ----------
export type Clip = { yt: string; title: string; len: string };
export const channels: { id: string; name: string; intro: string; href: string; link: string; ratio: string; clips: Clip[] }[] = [
  {
    id: 'wnu', name: 'WIR NENNEN UNS', ratio: '16 / 9',
    intro: 'Every single gets its own video, made by Chris.',
    href: 'https://www.youtube.com/@wirnennenuns', link: 'WIR NENNEN UNS on YouTube',
    clips: [
      { yt: 'fBN95uAAvQo', title: 'FRAG MICH MAL', len: '16 Jan 2027' },
      { yt: 'XFFq8LqOdJY', title: 'HALT MICH FEST', len: '28 Dec 2026' },
      { yt: 'D2hh5c03bO8', title: 'REST IN PEACE', len: '3:57' },
      { yt: '3YUTvivUr2c', title: 'MAUF', len: '5:31' },
      { yt: 'QiUvZnbwnck', title: 'GEDANKENWERDEGANG', len: '4:05' },
    ],
  },
  {
    id: 'nils', name: 'Nils', ratio: '4 / 3',
    intro: 'The CD release show, song by song, from the ChrisRecords channel.',
    href: 'https://www.youtube.com/@chrisrecords', link: 'ChrisRecords on YouTube',
    clips: [
      { yt: 'U_zbaPEDBso', title: 'LENA', len: '3:45' },
      { yt: '14Un0NK-KHA', title: 'Bob Dylan wundert sich über Tom Schilling', len: '2:52' },
      { yt: 'lXXSZRi3mV0', title: 'Mädchenmusik', len: '3:17' },
      { yt: 'N30OXPAjyrA', title: 'Ein Liebeslied', len: '4:03' },
      { yt: 'nFG3L3kAzcM', title: 'be my baby', len: '3:40' },
      { yt: 'GevE4bcGv4g', title: 'Nora + Lena', len: '2:42' },
      { yt: 'Pw8VsGf8k8k', title: 'heiß ’nd koid', len: '4:20' },
      { yt: 'WEmrnaVxEFo', title: 'Ich hab mein Herz nach Berlin geschickt', len: '2:45' },
      { yt: 'WeI2Q0N9Zh0', title: 'Die Ballade von Nora und Nils', len: '3:41' },
      { yt: 'wWCsoLt0enc', title: 'lässig', len: '4:30' },
      { yt: '3jm6xRTJhWM', title: 'Maybe', len: '3:57' },
      { yt: 'N6JH15JdzFY', title: 'Liebeslieder', len: '3:37' },
      { yt: 'eIUukqgnwYo', title: 'Mit den Gänsen davon', len: '3:28' },
      { yt: '6-Wu0pRNI_M', title: 'Das Mädchen mit dem Piercing', len: '1:57' },
      { yt: 'q-p7Vpa3Sp4', title: 'childlike empress', len: '4:51' },
      { yt: 'twwFguP_oB0', title: 'Tonight I will die', len: '4:22' },
      { yt: 'IAdb20uvMoY', title: 'Die ganze Welt ist verliebt', len: '1:54' },
      { yt: 'ePUDJIro750', title: 'Mitleid', len: '3:12' },
      { yt: 'jYcvYAxLsNM', title: 'Böse', len: '4:04' },
      { yt: 'BMmYUaF-c8w', title: 'you said', len: '3:30' },
    ],
  },
];
