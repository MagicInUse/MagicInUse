// What the pictures in ../assets say. Change it here, then run `pnpm build` in this folder.
// The words under the pictures are in ../README.md and are not made from this file.

export const me = {
  prompt: 'guest@jacobnorr:~$',
  command: 'whoami',
  name: 'Jacob Norr',
  headline: ['I build software,', 'and the servers', 'it runs on.'],
  roles: 'full-stack developer · infrastructure engineer',
};

// A status decides the pill on a product. `solid` fills it, anything else outlines it.
export const statuses = {
  released: { label: 'Released', color: '#22dd22', solid: true },
  invite: { label: 'Invite only for now', color: '#22dd22' },
  soon: { label: 'Coming soon', color: '#ffc27a' },
};

// `field` is the colour behind the screenshot, the same one magicapps.dev gives the product.
// `image` is a file in ./img, about twice as wide as it is shown (404 or 380 px).
// `shape: 'tile'` is one picture half the page wide. `shape: 'wide'` is two halves, the
// screenshot and the words, that sit side by side and stack on a phone; `imageSide` picks the side.
export const products = [
  {
    id: 'veriquery',
    name: 'VeriQuery',
    job: 'Surveys',
    tagline: 'Ask a question and understand the answers',
    status: 'released',
    where: 'veriquery.com',
    field: '#2e2f45',
    image: 'veriquery.webp',
    shape: 'tile',
  },
  {
    id: 'stipple',
    name: 'Stipple',
    job: 'Music visuals',
    tagline: 'Moving light for anything your PC plays',
    status: 'released',
    where: 'free and open source',
    field: '#0a7d1c',
    image: 'stipple.webp',
    shape: 'tile',
  },
  {
    id: 'magicstickbot',
    name: 'MagicStickBot',
    job: 'Stream chat',
    tagline: 'Run your stream chat from one window',
    text: 'The bot runs online, so your PC doesn’t have to. Change anything mid-stream from your browser or the Windows app.',
    status: 'invite',
    where: 'magicstick.magicapps.dev',
    field: '#9146ff',
    image: 'magicstickbot.webp',
    shape: 'wide',
    imageSide: 'left',
  },
  {
    id: 'rosterrivals',
    name: 'RosterRivals',
    job: 'Tournaments',
    tagline: 'Teams, brackets and rankings for gaming events',
    text: 'Set up a tournament, report results from a phone and track a rating for every game you play.',
    status: 'soon',
    field: '#fb923c',
    image: 'rosterrivals.webp',
    shape: 'wide',
    imageSide: 'right',
  },
];

// Beside the MagicApps name: what the products are for, and one line per product in its colour.
export const companyLine = 'Surveys, tournaments, music visuals and live streams';
export const companyLines = ['#70748c', '#fb923c', '#0a7d1c', '#9146ff'];

// The road a request for jacobnorr.me takes. Six stops, three to a picture.
export const hops = [
  ['You', 'Ask for jacobnorr.me'],
  ['Cloudflare', 'Takes your request at the edge'],
  ['Cloud server', 'Traefik answers on a public address'],
  ['WireGuard', 'A private tunnel past the double NAT'],
  ['Home server', 'A second Traefik picks the service'],
  ['Container', 'Scanned, read-only, serving the page'],
];
// The tunnel is drawn from this stop to that one (counted from 0).
export const tunnel = [2, 4];

// The headings: a command at a prompt. `lamp` adds a status light: 'on', 'half' or 'off'.
export const headings = [
  { id: 'released', command: 'ls released/', lamp: 'on' },
  { id: 'in-progress', command: 'ls in-progress/', lamp: 'half' },
  { id: 'coming-soon', command: 'ls coming-soon/', lamp: 'off' },
  { id: 'route', command: 'traceroute jacobnorr.me' },
  { id: 'workshop', command: 'ls workshop/' },
  { id: 'stack', command: 'cat stack.txt' },
  { id: 'blog', command: 'ls blog/' },
  { id: 'afk', command: 'cat afk.txt' },
  { id: 'contact', command: './contact' },
  { id: 'end', command: '', cursor: true },
];

// The round link buttons.
export const links = [
  { id: 'portfolio', label: 'jacobnorr.me' },
  { id: 'magicapps', label: 'magicapps.dev' },
  { id: 'blog', label: 'blog' },
  { id: 'linkedin', label: 'linkedin' },
  { id: 'twitch', label: 'twitch' },
  { id: 'contact', label: 'get in touch' },
  { id: 'resume', label: 'ask for my resume' },
];
