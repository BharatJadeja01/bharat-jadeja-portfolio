// ---------------------------------------------------------------
// EDIT HERE. INTRO is your own intro video, hosted with the site.
// INTRO_POSTER is the thumbnail on the hero tile and in the player;
// INTRO_LOOP plays silently over it while the mouse is on the tile.
// ---------------------------------------------------------------
const INTRO = 'video/intro.mp4';
const INTRO_LOOP = 'video/intro-loop.mp4';
const INTRO_POSTER = 'video/intro-thumbnail-web.jpg';
// PROOF: the numbers on the line under the hero (views, clients, biggest client's subscribers)
const PROOF = { views: '128.4M+', clients: '21', subscribers: '3.06M' };
const LINKEDIN ='https://www.linkedin.com/in/bharat-jadeja/';
// Discord: when the server link is ready, add a Discord icon to the header
// SELECTED WORK: only your 6 main videos. img = file in assets/work, yt = YouTube id.
const PROJECTS = [
  { img: 'nate-herk', yt: '99VHENEKA9o', channel: 'Nate Herk', subs: '1.16M subscribers' },
  { img: 'fit-father', yt: 'HeS3WRQbtTk', channel: 'Fit Father Project', subs: '808K subscribers' },
  { img: 'alex-ziskind', yt: 'B7GDr-VFuEo', channel: 'Alex Ziskind', subs: '590K subscribers' },
  { img: 'dr-jockers', yt: 'I115pr36Ywo', channel: 'Dr David Jockers', subs: '500K subscribers' },
  { img: 'henry-shaq', yt: 'jenMK1aFmNo', channel: 'Henry Hoops', subs: '355K subscribers' },
  { img: 'aromatix', yt: 'BQf9I5BncHA', channel: 'AROMATIX', subs: '267K subscribers' },
];
// LONG FORM and SHORTS rows: add as many as you like, one line each.
// For a new YouTube video you only need: { yt: 'VIDEO_ID', channel: 'Name', subs: '10K subscribers', views: '50K views' }  (the picture comes from YouTube)
const LONG = [
  { img: 'chris-colebank', yt: 'iRM36bm_xyg', channel: 'Chris Colebank', subs: '87.2K subscribers', views: '94K views' },
  { img: 'spencer-iphone', yt: 'ZAV4gfFGxwc', channel: 'Spencer Scott Pugh', subs: '52.9K subscribers', views: '53K views' },
  { img: 'dinosaur', yt: 'fKc6xtQEb8Q', channel: 'BrachioTitan', subs: '17.6K subscribers', views: '672K views' },
  { img: 'aff', yt: 'EMKYu0P3NcU', channel: 'AFF', subs: '261K subscribers', views: '27K views' },
  { img: 'vyve', yt: 'pixiXJaOi2A', channel: 'VYVE Wellness', subs: '8.22K subscribers', views: '107K views' },
  { img: 'fastfit', yt: '_AgutX62GUs', channel: 'FastFit', subs: '1.68K subscribers', views: '34K views' },
];
const SHORTS = [
  { img: 'tech-guy', yt: 'Q1dHMKz-cuo', channel: 'The YouTube Tech Guy', subs: '670K subscribers', views: '11K views' },
  { img: 'colebank-short', yt: '6x_ukcgpOxc', channel: 'Chris Colebank', subs: '87.2K subscribers', views: '254K views' },
  { img: 'harrison-how', yt: 'aWGv-0yEvYg', channel: 'Harrison How', subs: '638K subscribers', views: '162K views' },
  { img: 'gary-walker', yt: 'H0EIRWJNFYo', channel: 'Gary Walker', subs: '105K subscribers', views: '1.4K views' },
  { img: 'jerome-puryear', yt: 'AAJODT2sfqs', channel: 'Jerome Puryear, M.D.', subs: '594 subscribers', views: '1.2K views' },
  { img: 'fit-father-short', yt: 'zC21zNg2GUA', channel: 'Fit Father Project', subs: '808K subscribers', views: '10K views' },
  { img: 'westcoastmanny-tall', ig: 'DXHZgW7DMpm', channel: 'westcoastmanny', subs: '29K followers' },
  { img: 'spencer-pugh-tall', yt: 'YSgkv5ZySVk', channel: 'Spencer Scott Pugh', subs: '52.9K subscribers', views: '1.3K views' },
  { img: 'joesleepwalk-tall', ig: 'DQE8K50EYnB', channel: 'joesleepwalk', subs: 'Instagram reel' },
  { img: 'ishavision', yt: '3RSzTjvEDIE', channel: 'IshaVision', subs: '6.41K subscribers', views: '1.3K views' },
];
const PODS = [
  { img: 'ana-lawson', yt: 'PgKrqY-iG_c', channel: 'Ana Lawson', subs: '35K subscribers', views: '21K views' },
  { img: 'hassan-bash', yt: 'QE7ldbUzCr4', channel: 'Hassan Bash', subs: '181 subscribers', views: '252 views' },
  { img: 'henry-interview', yt: '-RoQm_KePJE', channel: 'Henry Hoops', subs: '355K subscribers', views: '38K views' },
];
// numbers under 5K are left off the cards (the video still shows), so small counts never undersell the big ones
const big = s => parseFloat(s) * ({ K: 1e3, M: 1e6 }[(s.match(/[\d.]+\s*([KM])/) || [])[1]] || 1);
const stats = p => [p.subs, p.views].filter(s => s && (!/\d/.test(s) || big(s) >= 5000));
const $ = s => document.querySelector(s);const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide = matchMedia('(min-width: 761px)');
const thumb = p => `assets/work/${p.img}.webp`;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pic = (p, eager) => `<img src="${thumb(p)}" alt="Video edited for ${p.channel}" width="1280" height="720"${eager ? '' : ' loading="lazy"'}>`;

/* ---------- smooth scroll ---------- */
const lenis = !calm && window.Lenis ? new Lenis({ lerp: .09 }) : null;
const goTo = y => lenis ? lenis.scrollTo(y) : scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' });
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = $(a.getAttribute('href'));
  if (t) { e.preventDefault(); goTo(t.getBoundingClientRect().top + scrollY); }
}));

/* ---------- editor's kit: play key, timeline clips, keyframe, waveform, reel ---------- */
const KIT = [
  // x %, y %, width %, tilt, depth, drawing
  [-6, 2, 27, -8, 16, `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="100" fill="url(#k1)"/><path d="M78 62l62 38-62 38z" fill="#f5f5f9"/></svg>`],
  [20, 26, 29, -24, 34, `<svg viewBox="0 0 300 110"><rect width="300" height="110" rx="26" fill="url(#k2)"/><g stroke="#f5f5f9" stroke-width="7" stroke-linecap="round">${[14, 30, 46, 24, 60, 38, 18, 50, 34, 62, 26, 44, 16].map((h, i) => `<path d="M${36 + i * 19} ${55 - h / 2}v${h}"/>`).join('')}</g></svg>`],
  [40, 34, 29, 10, 22, `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="100" fill="url(#k3)"/><circle cx="100" cy="100" r="13" fill="#eff0f5"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="100" cy="46" r="24" fill="#eff0f5" transform="rotate(${a} 100 100)"/>`).join('')}</svg>`],
  [71, 6, 22, 14, 44, `<svg viewBox="0 0 200 200"><rect x="32" y="32" width="136" height="136" rx="26" fill="url(#k1)" transform="rotate(45 100 100)"/><path d="M70 100h60M100 70v60" stroke="#f5f5f9" stroke-width="9" stroke-linecap="round"/></svg>`],
  [74, 56, 25, -9, 26, `<svg viewBox="0 0 300 130"><rect width="140" height="56" rx="14" fill="#9a9fb4"/><rect x="150" width="150" height="56" rx="14" fill="#d5d7e5"/><rect y="68" width="210" height="56" rx="14" fill="#6c6f7f"/><rect x="220" y="68" width="80" height="56" rx="14" fill="#c41f30"/><path d="M178-16v156" stroke="#191b22" stroke-width="5"/><path d="M164-24h28v14l-14 12-14-12z" fill="#191b22"/></svg>`],
  [13, 68, 15, -7, 52, `<svg viewBox="0 0 160 120"><rect width="160" height="120" rx="20" fill="url(#k2)"/><path d="M40 78V60h-8M72 60H60v22h12V72M0 0" fill="none"/><path d="M34 46h30M34 46v28h30M126 46H96v28h30" fill="none" stroke="#f5f5f9" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`],
  [57, 8, 3.2, 0, 70, `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#c41f30"/></svg>`],
  [36, 84, 3.6, 0, 80, `<svg viewBox="0 0 40 40"><rect x="7" y="7" width="26" height="26" rx="4" fill="#c41f30" transform="rotate(45 20 20)"/></svg>`]
];
$('#kit').innerHTML = `<svg width="0" height="0" style="width:0"><defs><linearGradient id="k1" x2=".7" y2="1"><stop stop-color="#e5e6ef"/><stop offset=".6" stop-color="#b6b9c8"/><stop offset="1" stop-color="#c12232"/></linearGradient><linearGradient id="k2" y2="1"><stop stop-color="#b0b3c2"/><stop offset=".55" stop-color="#6c6f7f"/><stop offset="1" stop-color="#b6b9c8"/></linearGradient><linearGradient id="k3" x2="1" y2="1"><stop stop-color="#d5d7e5"/><stop offset=".5" stop-color="#9194a3"/><stop offset="1" stop-color="#43465a"/></linearGradient></defs></svg>`
  + KIT.map(([x, y, w, r, k, s]) => s.replace('<svg', `<svg style="--x:${x};--y:${y};--w:${w};--r:${r};--k:${k}"`)).join('');

/* ---------- service strips ---------- */
const tile = (bg, inner) => `<svg viewBox="0 0 250 200" style="background:${bg}" aria-hidden="true">${inner}</svg>`;
const word = (t, c, size, y = 122) => `<text x="125" y="${y}" text-anchor="middle" font-size="${size}" font-weight="600" letter-spacing="-2" fill="${c}">${t}</text>`;
// clip = a real video, plays on click. design = a thumbnail only.
const clip = (p, tall) => `<button type="button" class="clip${tall ? ' up' : ''}" ${p.ig ? `data-ig="${p.ig}"` : `data-yt="${p.yt}"`} aria-label="Play the ${tall ? 'short' : 'video'} edited for ${[p.channel, ...stats(p)].join(', ')}"><span class="face"><img src="${p.img ? thumb(p) : `https://i.ytimg.com/vi/${p.yt}/${tall ? 'oardefault' : 'maxresdefault'}.jpg`}" alt="" width="${tall ? 450 : 1280}" height="${tall ? 800 : 720}" loading="lazy" draggable="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></span><span class="cap"><b>${p.channel}</b>${stats(p).map(s => `<span>${s}</span>`).join('')}</span></button>`;
const design = (img, who) => `<img src="assets/work/${img}.webp" alt="Thumbnail designed for ${who}" width="800" height="450" loading="lazy">`;
const STRIPS = {
  long: LONG.map(p => clip(p)),
  short: SHORTS.map(p => clip(p, true)),
  pod: PODS.map(p => clip(p)),
  motion: [design('thumb-riverwand', 'Riverwand'), design('thumb-jockers', 'Dr David Jockers'), design('thumb-pahuus', 'Frederik Pahuus'), design('thumb-ricky', 'Ricky Flicks')]
};
document.querySelectorAll('[data-strip]').forEach(s => {
  s.innerHTML = STRIPS[s.dataset.strip].join('');
  [...s.children].forEach((c, i) => c.style.setProperty('--i', i));
});

/* ---------- hero: an editor's detective board. The drawing is 1600 x 900; a "camera" tours the clues ---------- */
{
  const hand = (x, y, size, text, fill = '#23242d', more = '') => `<text x="${x}" y="${y}" font-family="Caveat, cursive" font-weight="700" font-size="${size}" fill="${fill}" ${more}>${text}</text>`;
  const type = (x, y, text, fill = '#3b3e4e', size = 13) => `<text x="${x}" y="${y}" font-family="Courier New, monospace" font-weight="700" font-size="${size}" fill="${fill}">${text}</text>`;
  const sheet = (w, h, fill, inner) => `<rect x="7" y="12" width="${w}" height="${h}" fill="#000" opacity=".28"/><rect x="3" y="5" width="${w}" height="${h}" fill="#000" opacity=".3"/><rect width="${w}" height="${h}" fill="${fill}"/>${inner}`;
  const photo = (w, img, note) => { const h = w * .5625; return [w + 20, h + 46, sheet(w + 20, h + 46, '#e9eaf0', `<image href="assets/board/${img}.webp" x="10" y="10" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>${hand(16, h + 36, 25, note)}`)]; };
  const sticky = (w, lines, fill = '#e8dca9') => [w, w, sheet(w, w, fill, `<path d="M0 0h${w}v20H0z" fill="#000" opacity=".06"/>` + lines.map((l, i) => hand(14, 48 + i * 30, 30, l)).join(''))];

  const script = [230, 296, sheet(230, 296, '#eceef4', type(18, 32, 'SCRIPT_v3', '#14151b', 17) + `<rect x="14" y="48" width="196" height="24" fill="#c41f30" opacity=".28"/>` + type(18, 65, 'HOOK: first 3 sec') + type(18, 98, 'Nobody knew what') + type(18, 118, 'was in the box.') + type(18, 152, 'Hi guys, welcome') + type(18, 172, 'back to my channel') + `<path d="M14 148h170M14 168h182" stroke="#c41f30" stroke-width="3"/>` + type(18, 206, 'Cut to: the box.') + type(18, 226, 'Hold. Then music.') + hand(24, 272, 32, 'no slow intros!', '#c41f30', 'transform="rotate(-4 24 272)"'))];

  let rings = ''; for (let i = 0; i < 7; i++) rings += `<ellipse cx="${108 + i * 3}" cy="${92 + i * 2}" rx="${18 + i * 21}" ry="${12 + i * 14}"/><ellipse cx="${318 - i * 2}" cy="${176 - i * 2}" rx="${14 + i * 18}" ry="${10 + i * 13}"/>`;
  const stop = (x, y, t, dx = -22, dy = -20) => `<circle cx="${x}" cy="${y}" r="9" fill="#c41f30"/><circle cx="${x}" cy="${y}" r="3.500" fill="#fff"/>${hand(x + dx, y + dy, 29, t)}`;
  const map = [400, 262, sheet(400, 262, '#d9dce6', `<clipPath id="mapc"><path d="M0 0h400v262H0z"/></clipPath><g clip-path="url(#mapc)"><g fill="none" stroke="#9a9fb4" stroke-width="1.400" opacity=".75">${rings}</g><path d="M-10 214q90-50 170-18t250-44" fill="none" stroke="#b4c3d6" stroke-width="15"/></g><path d="M133 0v262M266 0v262M0 131h400" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M56 206C90 150 110 120 158 118s62 70 112 62 62-62 76-104" fill="none" stroke="#c41f30" stroke-width="5" stroke-dasharray="12 9"/>` + type(84, 30, 'STORY MAP', '#14151b', 17) + stop(56, 206, 'Hook', -22, 38) + stop(158, 118, 'Problem', -34, -18) + stop(270, 180, 'Twist', -20, 42) + stop(346, 76, 'Payoff', -46, -18))];

  const graph = [330, 214, sheet(330, 214, '#f1f2f6', type(16, 28, 'AUDIENCE RETENTION', '#14151b', 15) + `<path d="M28 50v130h282M28 94h282M28 137h282" fill="none" stroke="#b9bccb" stroke-width="1.500"/><path d="M28 56c20 10 34 12 56 14s38 2 52 8 14 60 30 66 60 10 144 14" fill="none" stroke="#3b3e4e" stroke-width="4"/><path d="M28 56c40 12 90 14 140 16s90 8 142 14" fill="none" stroke="#c41f30" stroke-width="4" stroke-dasharray="9 6"/><ellipse cx="152" cy="112" rx="30" ry="42" fill="none" stroke="#c41f30" stroke-width="4" transform="rotate(-12 152 112)"/>` + hand(190, 130, 27, 'they left here', '#c41f30') + hand(40, 204, 22, 'why? too slow'))];

  const clip = (x, y, w, c) => `<rect x="${x}" y="${y}" width="${w - 4}" height="24" rx="3" fill="${c}"/>`;
  const timeline = [350, 200, sheet(350, 200, '#1d1e27', type(16, 26, 'TIMELINE  00:04:12', '#d3d6e3', 14) + clip(16, 44, 90, '#9a9fb4') + clip(106, 44, 60, '#c41f30') + clip(166, 44, 168, '#9a9fb4') + clip(16, 74, 150, '#555a70') + clip(166, 74, 80, '#d3d6e3') + clip(246, 74, 88, '#555a70') + clip(16, 104, 318, '#3b3e4e') + `<path d="${Array.from({ length: 50 }, (_, i) => { const a = 2 + Math.abs(Math.sin(i * 1.9) * Math.cos(i * .4)) * 8; return `M${22 + i * 6.2} ${116 - a}v${a * 2}`; }).join('')}" stroke="#9a9fb4" stroke-width="2.500"/><path d="M166 36v100" stroke="#fff" stroke-width="3"/><path d="M158 32h16v7l-8 8-8-8z" fill="#fff"/>` + hand(24, 174, 30, 'cut on the beat', '#ff6b79') + `<g fill="none" stroke="#d3d6e3" stroke-width="4" stroke-linecap="round"><circle cx="270" cy="178" r="8"/><circle cx="270" cy="156" r="8"/><path d="M277 173l42-22M277 161l42 22"/></g>`)];

  const scene = (x, inner) => `<svg x="${x}" y="22" width="92" height="62" viewBox="0 0 92 62"><rect width="92" height="62" fill="#b9bccb"/>${inner}</svg>`;
  const film = [420, 106, `<rect x="6" y="10" width="420" height="106" fill="#000" opacity=".35"/><rect width="420" height="106" fill="#0f1014"/><path d="M10 11h400M10 95h400" stroke="#d3d6e3" stroke-width="9" stroke-dasharray="10 10"/>` + scene(12, '<circle cx="58" cy="26" r="13" fill="#f5f5f9"/><path d="M0 46q24-22 46-6t46-6v28H0z" fill="#3b3e4e"/>') + scene(113, '<circle cx="46" cy="26" r="13" fill="#3b3e4e"/><path d="M20 62a26 24 0 0 1 52 0z" fill="#3b3e4e"/>') + scene(214, '<rect width="92" height="62" fill="#c41f30"/><path d="M36 18l26 13-26 13z" fill="#fff"/>') + scene(315, '<path d="M0 62V30h18V16h16v22h14V8h20v26h24v28z" fill="#3b3e4e"/>')];

  const grade = [250, 116, sheet(250, 116, '#eceef4', ['#14151b', '#3b3e4e', '#9a9fb4', '#d3d6e3', '#c41f30'].map((c, i) => `<rect x="${14 + i * 45}" y="14" width="42" height="52" fill="${c}"/>`).join('') + hand(16, 98, 28, 'grade: cold, then red'))];
  const wave = [310, 132, sheet(310, 132, '#f1f2f6', `<path d="${Array.from({ length: 46 }, (_, i) => { const a = i < 24 ? 3 + Math.abs(Math.sin(i * 2)) * 8 : 10 + Math.abs(Math.sin(i * 1.3)) * 26; return `M${18 + i * 6} ${52 - a}v${a * 2}`; }).join('')}" stroke="#3b3e4e" stroke-width="3.500"/><path d="M161 8v86" stroke="#c41f30" stroke-width="3"/>` + hand(74, 120, 29, 'music drops here', '#c41f30'))];

  // [x, y, tilt, clue, pin colour]. The first eight are joined by string, in this order.
  const CLUES = [
    [120, 84, -5, script], [400, 62, 3, photo(262, 'nate-herk', 'hook works. why?')], [640, 268, -1.5, map, 60], [752, 46, -3, photo(236, 'henry-shaq', '355K want more'), 22],
    [1076, 84, 3, graph, 306], [1200, 346, -3, timeline], [884, 560, 3, wave], [470, 566, -5, film],
    [432, 322, -6, sticky(150, ['start with', 'the payoff!'])], [1058, 346, 6, sticky(122, ['cut this', '2 sec'], '#e9b9bd')], [112, 424, 4, photo(250, 'alex-ziskind', 'show, then tell')],
    [1262, 596, 4, photo(240, 'aff', 'who is next?')], [150, 668, -4, photo(230, 'dr-jockers', 'day 1 vs day 7')], [448, 718, 3, sticky(140, ['sound', 'is half', 'the edit'])], [640, 726, -3, grade], [1428, 150, 7, sticky(136, ['thumbnail', 'first!'])]
  ];
  CLUES.forEach(c => { c[1] += 24; c[4] = c[4] || c[3][0] / 2; }); // room for the menu; c[4] is where the pin sits
  const pins = CLUES.map(([x, y, , , p]) => [x + p, y + 10]);
  const cards = CLUES.map(([x, y, r, [, , inner], p], i) => `<g transform="translate(${x} ${y}) rotate(${r} ${p} 10)">${inner}</g>${i > 7 ? `<circle cx="${pins[i][0] + 2}" cy="${pins[i][1] + 3}" r="8" fill="#000" opacity=".4"/><circle cx="${pins[i][0]}" cy="${pins[i][1]}" r="8" fill="#9a9fb4"/><circle cx="${pins[i][0] - 2}" cy="${pins[i][1] - 3}" r="2.500" fill="#fff"/>` : ''}`).join('');
  const line = i => { const [a, b] = pins[i], [c, d] = pins[i + 1]; return `M${a} ${b}Q${(a + c) / 2} ${(b + d) / 2 + 26} ${c} ${d}`; };
  const seg = [0, 1, 2, 3, 4, 5, 6];
  const threads = seg.map(i => `<path class="shade" d="${line(i)}" pathLength="1" style="--i:${i}"/><path class="thread" d="${line(i)}" pathLength="1" style="--i:${i}"/>`).join('') + '<path class="spark" pathLength="1" d="M0 0"/>'
    + pins.slice(0, 8).map(([x, y]) => `<circle cx="${x + 2}" cy="${y + 4}" r="10" fill="#000" opacity=".4"/><circle cx="${x}" cy="${y}" r="10" fill="#d52637"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#ffc4ca"/>`).join('');

  const cut = $('.cut'), cam = $('.cam'), torch = $('.torch'), hero = $('.hero');
  cam.innerHTML = `<svg viewBox="0 0 1600 900">${cards}</svg><svg class="threads" viewBox="0 0 1600 900">${threads}</svg>`;
  const spark = $('.spark');
  // the camera glides round one oval track at a constant speed: it never stops, speeds up or turns sharply
  const SPEED = 0, M = 34; // 0 = the board holds still; only the mouse sways it a little // board units per second; room left at the board's edge for the mouse sway
  let W = 1, H = 1, u = 1, R = 1, small = false, on = false, id = 0, then = 0, angle = .35, pace = 0, clock = 0, sent = -1;
  const sway = { x: 0, y: 0, sx: 0, sy: 0, tx: 0, ty: 0 };
  const fit = () => {
    W = cut.clientWidth; H = cut.clientHeight; small = W < 700; u = Math.max(W / 1600, H / 900) * (small ? .9 : 1); R = small ? 1.15 : 1.4;
    cam.style.width = 1600 * u * R + 'px'; cam.style.height = 900 * u * R + 'px'; look();
  };
  const zoom = () => (small ? 1.26 : 1.4) + .06 * Math.sin(clock / 11);
  const reach = z => [Math.max(0, (1600 * z - W) / 2 - M), Math.max(0, (900 * z - H) / 2 - M)];
  function look() {
    const z = zoom() * u, [rx, ry] = reach(z);
    const x = (W - 1600 * z) / 2 + rx * Math.cos(angle) - sway.x * 22, y = (H - 900 * z) / 2 + ry * Math.sin(angle) - sway.y * 16;
    cam.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotateX(${(-sway.y * .7).toFixed(3)}deg) rotateY(${(sway.x * .9).toFixed(3)}deg) scale(${(z / u / R).toFixed(5)})`;
    torch.style.transform = `translate3d(${(sway.x * W * .3).toFixed(1)}px,${(sway.y * H * .2).toFixed(1)}px,0)`;
  }
  const roll = t => {
    const dt = Math.min(64, then ? t - then : 16) / 1000; then = t; clock += dt;
    pace += (1 - pace) * (1 - Math.exp(-dt / 1.2)); // one soft start, then steady
    const [rx, ry] = reach(zoom() * u);
    angle += SPEED * u * 1.4 * pace * dt / Math.max(40, Math.hypot(rx * Math.sin(angle), ry * Math.cos(angle), small ? rx * .4 : 0));
    if (small) { sway.tx = Math.sin(clock / 2.6) * .5; sway.ty = Math.cos(clock / 3.3) * .5; }
    const m = 1 - Math.exp(-dt / .3); // eased twice, so the mouse never jerks the board
    sway.sx += (sway.tx - sway.sx) * m; sway.sy += (sway.ty - sway.sy) * m;
    sway.x += (sway.sx - sway.x) * m; sway.y += (sway.sy - sway.y) * m;
    look();
    const leg = Math.floor((clock - 5) / 2.4); // a light keeps running along the string
    if (leg >= 0 && leg !== sent) { sent = leg; spark.setAttribute('d', line(leg % 7)); spark.animate([{ strokeDashoffset: .1, opacity: 1 }, { strokeDashoffset: -1, opacity: 1 }], 2400); }
    if (on) id = requestAnimationFrame(roll);
  };
  new ResizeObserver(fit).observe(cut); fit();
  if (!calm) {
    hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { sway.tx = e.clientX / W * 2 - 1; sway.ty = e.clientY / H * 2 - 1; } }, { passive: true });
    new IntersectionObserver(([e]) => { on = e.isIntersecting; cancelAnimationFrame(id); if (on) { then = 0; id = requestAnimationFrame(roll); } }).observe(hero);
  }
}

/* ---------- monthly plan: one month of videos on a timeline; a playhead keeps running over them ---------- */
{
  const clips = (names, tall) => names.map(n => `<i${tall ? ' class="up"' : ''}><img src="assets/work/${n}.webp" alt="" loading="lazy" width="${tall ? 360 : 1280}" height="${tall ? 640 : 720}"></i>`).join('');
  $('.long').innerHTML = clips(['nate-herk', 'fit-father', 'chris-colebank', 'aromatix']);
  $('.brief').innerHTML = clips(['tech-guy', 'colebank-short', 'harrison-how', 'gary-walker', 'fit-father-short'], true);
  const track = $('.month'), mark = () => { const b = track.getBoundingClientRect(); track.querySelectorAll('i').forEach(c => { const r = c.getBoundingClientRect(); c.style.setProperty('--at', ((r.left + r.width / 2 - b.left) / b.width).toFixed(3)); }); };
  new ResizeObserver(mark).observe(track); mark();
}
/* ---------- hero name: the two words stretch around the intro tile ---------- */
$('.shots').innerHTML = `<img src="${INTRO_POSTER}" alt="" width="1280" height="720">` // the thumbnail
  + (calm ? '' : `<video src="${INTRO_LOOP}" muted loop playsinline preload="metadata" width="1280" height="720"></video>`); // the silent loop, shown on hover
{
  const tile = $('#intro'), v = $('.shots video');
  let release = 0;
  tile.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(release); tile.classList.add('hold'); } });
  tile.addEventListener('pointerleave', () => { release = setTimeout(() => tile.classList.remove('hold'), 350); }); // starts moving again once the loop has faded out
  if (v && matchMedia('(hover: hover)').matches) {
    tile.addEventListener('pointerenter', () => { v.play().then(() => tile.classList.add('live')).catch(() => {}); });
    tile.addEventListener('pointerleave', () => { tile.classList.remove('live'); setTimeout(() => { if (!tile.classList.contains('live')) v.pause(); }, 300); });
  }
}
$('.pics').innerHTML = PROJECTS.slice(0, 3).map(p => pic(p)).join('');
const box = $('#name'), w1 = $('.w1'), w2 = $('.w2'), shot = $('#intro');
let W = 0, n1 = 1, n2 = 1, share = .5, gap = 0, aim = .5, held = 0, beat = 0;
const measure = () => { W = box.clientWidth; n1 = w1.offsetWidth; n2 = w2.offsetWidth; gap = shot.offsetHeight * 16 / 9 / W; };
// re-measure whenever the box or either word changes size (e.g. when the web font finishes loading),
// so the words never overlap the tile or leave a gap beside it
const nameFit = new ResizeObserver(() => { measure(); place(); });
[box, w1, w2].forEach(el => nameFit.observe(el));
document.fonts.ready.then(() => { measure(); place(); });
document.fonts.addEventListener?.('loadingdone', () => { measure(); place(); });
function place() {
  const g = gap * W, pad = W * .012, free = W - g - pad * 2, a = free * share;
  w1.style.transform = `scaleX(${a / n1})`;
  w2.style.transform = `scaleX(${(free - a) / n2})`;
  shot.style.width = g + 'px';
  shot.style.transform = `translateX(${a + pad}px)`;
}
if (!calm) {
  setInterval(() => {
    if (document.hidden || scrollY > innerHeight) return;
    beat++;
    if (performance.now() - held > 2500) { aim = (W < 660 ? [.5, .45, .54, .48] : [.5, .3, .66, .42])[beat % 4]; }
  }, 1700);
  // the tile glides towards the mouse (like a playhead you can catch), and holds still while the mouse is on it
  $('.hero').addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || shot.classList.contains('hold')) return;
    held = performance.now();
    const g = gap * W, pad = W * .012, free = W - g - pad * 2, x = e.clientX - box.getBoundingClientRect().left;
    aim = clamp((x - pad - g / 2) / free, .22, .76);
  }, { passive: true });
}

/* ---------- one frame loop ---------- */
const top_ = $('.top'), tones = [...document.querySelectorAll('[data-tone]')], kit = $('#kit');
let reel = null, mx = 0, my = 0, tx = 0, ty = 0;
function frame(t) {
  lenis?.raf(t);
  const at = tones.findLast(s => s.getBoundingClientRect().top <= 40);
  top_.classList.toggle('light', !at || at.dataset.tone === 'light');
  if (!calm) {
    // the name holds completely still while the mouse is on the tile, so the playing loop never slides under the cursor
    if (scrollY < innerHeight && W && !shot.classList.contains('hold') && Math.abs(aim - share) > .0008) { share += (aim - share) * .07; place(); }
    const r = kit.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) {
      mx += (tx - mx) * .07; my += (ty - my) * .07;
      kit.style.setProperty('--mx', mx.toFixed(3)); kit.style.setProperty('--my', my.toFixed(3));
      kit.style.setProperty('--sc', ((r.top + r.height / 2 - innerHeight / 2) / innerHeight * 2).toFixed(3));
    }
  }
  reel?.tick();
  requestAnimationFrame(frame);
}
if (!calm) addEventListener('pointermove', e => {
  tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1;
}, { passive: true });

/* ---------- the character: one picture in three layers (body, hand, puppy), moved by a small shader ---------- */
const ninja = (() => {
  const still = $('.bop'), cv = document.createElement('canvas'), gl = !calm && cv.getContext('webgl2', { premultipliedAlpha: true });
  if (!gl) return null; // no WebGL or reduced motion: the normal picture stays
  cv.className = 'live'; cv.setAttribute('aria-hidden', 'true');
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `#version 300 es
    in vec2 a;out vec2 v;void main(){v=vec2(a.x*448.+368.,446.-a.y*526.);gl_Position=vec4(a,0.,1.);}`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float;in vec2 v;out vec4 o;uniform sampler2D body,hand,pup;
    uniform vec4 ear,arm,dog,eye;uniform vec3 head;uniform float breath,hair,gaze;
    #define S smoothstep
    vec2 rot(vec2 p,vec2 c,float a){p-=c;float s=sin(a),k=cos(a);return vec2(k*p.x+s*p.y,k*p.y-s*p.x)+c;}
    vec4 tex(sampler2D t,vec2 p){vec2 u=p/vec2(736.,972.);vec4 c=texture(t,u,-.6);return u.x<0.||u.y<0.||u.x>1.||u.y>1.?vec4(0.):c;}
    vec3 iris(vec2 q,float spin){
      float r=length(q);vec3 c=mix(vec3(.80,.10,.15),vec3(.50,.03,.08),S(14.,-16.,q.y));
      c*=mix(1.,.55,S(1.7,.7,abs(r-14.)));
      for(int i=0;i<3;i++){vec2 t=rot(q,vec2(0.),spin+float(i)*2.0944);
        float d=length(t-vec2(0.,-14.))-4.3;float an=atan(t.x,-t.y);float k=clamp(an/1.05,0.,1.);
        if(an>0.&&an<1.05)d=min(d,abs(length(t)-14.-k*3.5)-3.4*(1.-k));
        c=mix(c,vec3(.03,0.,.01),S(.8,-.8,d));}
      c=mix(c,vec3(.02,0.,.01),S(6.4,5.,r));return mix(c,vec3(.04,0.,.01),S(23.5,25.5,r));}
    void main(){
      vec2 p=v;p.y=972.-(972.-p.y)/(1.+breath);
      vec2 b=p;
      // head
      float w=S(800.,600.,b.y);b=mix(b,rot(b-head.yz*w,vec2(375.,720.),head.x),w);
      // hood ears
      float e=dot(b-vec2(165.,195.),vec2(-.896,-.448));
      float l=S(0.,75.,e)*S(215.,170.,distance(b,vec2(70.,280.)))*(1.-S(100.,130.,b.x)*S(202.,182.,b.y));
      b=mix(b,rot(b,vec2(115.,290.),ear.x),l);
      e=dot(b-vec2(400.,118.),vec2(.538,-.843));b=mix(b,rot(b,vec2(500.,180.),ear.y),S(0.,85.,e));
      // loose hair
      b-=vec2(hair,hair*.5)*S(530.,680.,b.x)*S(200.,270.,b.y)*S(510.,420.,b.y);
      // blink: the upper lid slides down, the skin above it stretches
      float f=eye.x*S(404.,414.,b.x)*S(527.,519.,b.x);
      float lid=446.+40.*pow(clamp((505.-b.x)/97.,0.,1.),2.6),low=506.-18.*pow(abs((b.x-455.)/52.),2.);
      if(f>.001&&b.y>425.&&b.y<low){float D=max(0.,low-lid-9.)*f,y=b.y;
        b.y=y<lid+D?425.+(y-425.)*(lid-425.)/(lid+D-425.):y<lid+D+9.?y-D:lid+9.+(y-lid-D-9.)*(low-lid-9.)/max(.5,low-lid-D-9.);}
      vec4 c=tex(body,b);
      // sharingan
      vec2 q=b-vec2(461.,477.);float r=length(q);
      float m=S(25.8,24.4,r)*S(0.,2.,b.y-(467.-(b.x-435.)*.217))*S(.62,.42,c.g);
      c.rgb=mix(c.rgb,iris(q-vec2(gaze,0.),eye.y)*(1.+eye.z*.75),m);
      c.rgb+=vec3(1.,.07,.1)*eye.z*c.a*.55*exp(-r*r/1500.);
      // puppy: bounce, tilt, ears, panting mouth
      vec2 d=rot(p+vec2(0.,dog.y),vec2(530.,985.),dog.x);
      float n=S(800.,700.,d.y);d=mix(d,rot(d,vec2(470.,745.),dog.z),S(500.,440.,d.x)*S(770.,710.,d.y));
      d=mix(d,rot(d,vec2(632.,775.),-dog.z),S(618.,660.,d.x)*S(810.,750.,d.y));
      float mw=S(490.,502.,d.x)*S(556.,544.,d.x);
      if(d.y>824.&&d.y<880.){float L=861.,M=L+dog.w*mw;d.y=d.y<M?824.+(d.y-824.)*(L-824.)/(M-824.):L+(d.y-M)*(880.-L)/(880.-M);}
      vec4 g=tex(pup,d);c=g+c*(1.-g.a);
      // hand: wave from the wrist, the two fingers open and close
      vec2 h=rot(p-vec2(0.,arm.y),vec2(121.,812.),arm.x);
      float u=S(655.,615.,h.y);h=h.x<177.?mix(h,rot(h,vec2(150.,645.),-arm.z),u):mix(h,rot(h,vec2(200.,645.),arm.z),u);
      g=tex(hand,h);o=g+c*(1.-g.a);
    }`));
  gl.linkProgram(pr); gl.useProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n), u = {}; for (const n of ['ear', 'arm', 'dog', 'eye', 'head', 'breath', 'hair', 'gaze']) u[n] = U(n);

  // a short burst that starts at `at` seconds in every `every` seconds and lasts `len`: 0 → 1 → 0
  const burst = (t, every, at, len) => { const k = ((t - at) % every + every) % every / len; return k < 1 ? Math.sin(k * Math.PI) ** 2 : 0; };
  const ease = k => k * k * (3 - 2 * k), { sin, PI } = Math;
  let mx = 0, my = 0, hi = -9;
  function draw(t) {
    const hello = t - hi < 2.4 ? sin((t - hi) / 2.4 * PI) ** 2 : 0, wave = Math.max(burst(t, 7, 1, 2.6), hello);
    const blink = Math.max(burst(t, 4.3, 2.2, .26), burst(t, 11.7, 6.5, .24), burst(t, 11.7, 6.8, .24));
    const turn = (t % 8.6 - 2.3) / 2.6, fast = turn > 0 && turn < 1 ? ease(turn) : turn >= 1 ? 1 : 0; // right after a blink the sharingan spins up
    const glow = .16 + .1 * sin(t * 1.7) + (turn > 0 && turn < 1 ? sin(turn * PI) : 0);
    const flick = (every, at) => burst(t, every, at, .22) + .8 * burst(t, every, at + .26, .2), happy = burst(t, 6.2, 4, 2);
    gl.uniform4f(u.ear, -.03 * sin(t * 1.1) - .24 * flick(5.1, 1.4), .025 * sin(t * 1.3 + 1) + .2 * flick(6.7, 3.2), 0, 0);
    gl.uniform4f(u.arm, .025 * sin(t * 1.4) + .2 * wave * sin(t * 8.5), 3 * sin(t * 1.6 + .6) - 8 * wave, .03 * sin(t * 2.1) + .09 * burst(t, 7, 4.6, .5) + .09 * burst(t, 7, 5.2, .5), 0);
    gl.uniform4f(u.dog, .035 * sin(t * 1.9) + .05 * happy * sin(t * 7), 3 + 3 * sin(t * 3.8) + 9 * happy * Math.abs(sin(t * 7)), .05 * sin(t * 3.8) + .28 * flick(4.4, 2.6), 3 + 4.5 * sin(t * 11));
    gl.uniform4f(u.eye, blink, t * .7 + (Math.floor(t / 8.6) + fast) * PI * 6, glow, 0);
    gl.uniform3f(u.head, .016 * sin(t * .9) + mx * .035 + .02 * wave, 3 * sin(t * .7) + mx * 9, 2 * sin(t * 1.6) + my * 5);
    gl.uniform1f(u.breath, .006 + .006 * sin(t * 1.6)); gl.uniform1f(u.hair, 4 * sin(t * 1.5) + 2.5 * sin(t * 2.7)); gl.uniform1f(u.gaze, mx * 1.8);
    gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  const fit = () => { const d = Math.min(devicePixelRatio, 2); cv.width = Math.max(1, cv.clientWidth * d); cv.height = Math.max(1, cv.clientHeight * d); gl.viewport(0, 0, cv.width, cv.height); };
  let on = false, id = 0, ready = false, asked = false;
  const run = t => { mx += (tx - mx) * .06; my += (ty - my) * .06; draw(t / 1000); if (on) id = requestAnimationFrame(run); };
  const load = () => { asked = true; Promise.all(['body', 'hand', 'pup'].map(async (n, i) => {
    const im = new Image(); im.src = `assets/ninja-${n}.webp`; await im.decode();
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
    for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
    gl.uniform1i(U(n), i);
  })).then(() => { still.after(cv); fit(); new ResizeObserver(fit).observe(cv); still.classList.add('off'); ready = true; if (on) id = requestAnimationFrame(run); }).catch(() => {}); };
  new IntersectionObserver(([e]) => { on = e.isIntersecting; cancelAnimationFrame(id); if (on && !asked) load(); if (on && ready) id = requestAnimationFrame(run); }, { rootMargin: '300px' }).observe($('#night'));
  $('.sit').addEventListener('pointerenter', () => { const t = performance.now() / 1000; if (t - hi > 3) hi = t; }); // point at him and he waves
  return { cv, draw };
})();

/* ---------- coffee steam: a tiny smoke shader, only runs while the footer is on screen ---------- */
{
  const cv = $('#steam'), gl = cv.getContext('webgl', { premultipliedAlpha: true });
  if (gl) {
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform float t;
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float f(vec2 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
      void main(){
        float y=v.y, x=v.x-.5;
        x-=(n(vec2(y*2.2-t*.32,3.))-.5)*.55*y;
        vec2 p=vec2(x*3.6,y*2.1-t*.34);
        vec2 q=vec2(f(p+vec2(0.,t*.05)),f(p+vec2(5.2,1.3)));
        float c=f(p+1.7*q);
        float wisp=smoothstep(.42,.0,abs(c-.44)*1.9)*smoothstep(.12,.6,f(p*.6+9.));
        float w=mix(.13,.27,y);
        float a=wisp*exp(-x*x/(w*w))*smoothstep(0.,.07,y)*pow(1.-y,1.3)*smoothstep(.5,.28,abs(v.x-.5));
        gl_FragColor=vec4(.9,.92,.97,1.)*a*.62;
      }`));
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    const u = gl.getUniformLocation(pr, 't');
    let on = false, id = 0;
    const draw = ms => { gl.uniform1f(u, 20 + ms / 1000 % 600); gl.drawArrays(gl.TRIANGLES, 0, 3); if (on && !calm) id = requestAnimationFrame(draw); };
    new IntersectionObserver(([e]) => { on = e.isIntersecting; cancelAnimationFrame(id); if (on) draw(performance.now()); }).observe(cv);
  }
}
/* ---------- video ---------- */
function embed(p) {
  if (p.src) { // a video file hosted with the site
    const v = document.createElement('video');
    Object.assign(v, { src: p.src, poster: p.poster || '', controls: true, autoplay: true, playsInline: true, preload: 'auto' });
    return v;
  }
  const f = document.createElement('iframe');
  f.src = p.ig ? `https://www.instagram.com/reel/${p.ig}/embed/` : `https://www.youtube-nocookie.com/embed/${p.yt}?autoplay=1&rel=0`;
  f.title = 'Video player'; f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.referrerPolicy = 'strict-origin-when-cross-origin';
  return f;
}
const player = $('#player');
const play = p => { player.classList.toggle('tall', !!p.tall); $('#frame').replaceChildren(embed(p)); player.showModal(); lenis?.stop(); $('#intro').classList.remove('live'); $('.shots video')?.pause(); };
const watch = i => play(PROJECTS[i]);
player.addEventListener('close', () => { $('#frame').replaceChildren(); lenis?.start(); });
player.addEventListener('click', e => { if (e.target === player) player.close(); });
$('#intro').onclick = () => play({ src: INTRO, poster: INTRO_POSTER });
document.querySelectorAll('.clip').forEach(b => { b.onclick = () => play({ yt: b.dataset.yt, ig: b.dataset.ig, tall: b.classList.contains('up') }); });
/* sideways rows: swipe, trackpad, arrows, or drag with the mouse */
document.querySelectorAll('.row').forEach(r => {
  const [back, fwd] = r.nextElementSibling.children;
  const edge = () => { back.disabled = r.scrollLeft < 8; fwd.disabled = r.scrollLeft > r.scrollWidth - r.clientWidth - 8; };
  const move = d => r.scrollBy({ left: d * r.clientWidth * .7, behavior: calm ? 'auto' : 'smooth' });
  back.onclick = () => move(-1); fwd.onclick = () => move(1);
  r.addEventListener('scroll', edge, { passive: true }); new ResizeObserver(edge).observe(r);
  let from = null, left = 0, moved = false;
  r.addEventListener('pointerdown', e => { moved = false; if (e.pointerType === 'mouse' && e.button === 0) { from = e.clientX; left = r.scrollLeft; } });
  addEventListener('pointermove', e => { if (from === null) return; if (Math.abs(e.clientX - from) > 6) { moved = true; r.classList.add('drag'); } if (moved) r.scrollLeft = left - (e.clientX - from); });
  addEventListener('pointerup', () => { from = null; r.classList.remove('drag'); });
  addEventListener('pointercancel', () => { from = null; r.classList.remove('drag'); });
  r.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
});
$('#clap').onclick = () => goTo($('#work').offsetTop);

const work = $('#work');
/* ---------- work ---------- */
const cards = $('#cards'), last = PROJECTS.length - 1;
let now = -1;
PROJECTS.forEach((p, i) => {
  const li = document.createElement('li'), b = document.createElement('button'), im = new Image();
  im.loading = 'lazy'; im.width = 1280; im.height = 720; im.src = thumb(p); im.alt = `Watch project ${i + 1} for ${p.channel}`;
  b.type = 'button'; b.onclick = () => watch(i); b.append(im); li.append(b); cards.append(li);
});
function show(i) {
  if (i === now) return;
  now = i;
  $('#c-name').textContent = PROJECTS[i].channel;
  $('#c-subs').textContent = PROJECTS[i].subs;
  $('#prev').disabled = i === 0; $('#next').disabled = i === last;
  const w = $('.who'); w.classList.remove('roll'); void w.offsetWidth; w.classList.add('roll');
}
function jump(i) {
  i = clamp(i, 0, last);
  if (root.classList.contains('gl')) goTo(work.offsetTop + i / last * (work.offsetHeight - innerHeight));
  else { const li = cards.children[i]; cards.scrollTo({ left: li.offsetLeft - (cards.clientWidth - li.clientWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); }
}
$('#prev').onclick = () => jump(now - 1);
$('#next').onclick = () => jump(now + 1);
$('#watch').onclick = () => watch(now);
cards.addEventListener('scroll', () => {
  const step = cards.children[1].offsetLeft - cards.children[0].offsetLeft;
  if (!step) return; // cards hidden while the layout changes
  show(clamp(Math.round(cards.scrollLeft / step), 0, last));
}, { passive: true });

// Curved reel: thumbnails wrapped around a cylinder. Small raw WebGL instead of a 3D library.
function makeReel(cv) {
  const gl = cv.getContext('webgl', { alpha: true, antialias: true });
  if (!gl) return null;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `attribute vec2 p;uniform float off,asp,size;varying vec2 uv;
    void main(){uv=vec2(p.x+.5,.5-p.y);float a=(p.x*1.7778+off)/2.9;float x=sin(a)*2.9,z=(cos(a)-1.)*2.9;float d=3.2;
    gl_Position=vec4(x*size*d*2./asp,p.y*size*d*2.,0.,d-z);}`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision mediump float;varying vec2 uv;uniform sampler2D t;uniform float dim;
    void main(){vec2 q=abs(uv-.5)*vec2(1.7778,1.)-vec2(.8889,.5)+.045;float r=length(max(q,0.))-.045;
    float a=1.-smoothstep(-.004,.002,r);gl_FragColor=vec4(mix(texture2D(t,uv).rgb,vec3(.88,.89,.93),dim)*a,a);}`));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  const N = 32, v = [];
  for (let i = 0; i <= N; i++) v.push(i / N - .5, -.5, i / N - .5, .5);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p');
  gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const U = n => gl.getUniformLocation(pr, n), u = { off: U('off'), asp: U('asp'), size: U('size'), dim: U('dim') };
  const cache = {}, GAP = 1.92;
  let dirty = true, pos = 0, drawn = -1, size = .8;
  const tex = p => cache[thumb(p)] ??= (() => {
    const t = gl.createTexture(), im = new Image();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([211, 214, 227]));
    im.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
      dirty = true;
    };
    im.src = thumb(p);
    return t;
  })();
  const fit = () => {
    const d = Math.min(devicePixelRatio, 2), w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    cv.width = w * d; cv.height = h * d; gl.viewport(0, 0, cv.width, cv.height);
    size = Math.min(.86, .62 * w / h / 1.7778); dirty = true;
  };
  new ResizeObserver(fit).observe(cv); fit();
  cv.onclick = e => { const x = e.offsetX / cv.clientWidth - .5, half = size * 1.7778 * cv.clientHeight / cv.clientWidth / 2; Math.abs(x) < half ? watch(now) : jump(now + Math.sign(x)); };
  return {
    tick() {
      const r = work.getBoundingClientRect();
      if (!root.classList.contains('gl') || r.top > innerHeight * 1.5 || r.bottom < 0) return;
      const raw = clamp(-r.top / (r.height - innerHeight), 0, 1) * last, i = Math.floor(raw), f = clamp((raw - i - .2) / .6, 0, 1);
      pos = i + f * f * (3 - 2 * f); // each project rests for a moment before the next
      show(Math.round(pos));
      if (!dirty && Math.abs(pos - drawn) < .0005) return;
      dirty = false; drawn = pos;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(u.asp, cv.width / cv.height); gl.uniform1f(u.size, size);
      PROJECTS.map((p, k) => [p, k - pos]).filter(([, o]) => Math.abs(o) < 2.2).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).forEach(([p, o]) => {
        gl.bindTexture(gl.TEXTURE_2D, tex(p));
        gl.uniform1f(u.off, o * GAP); gl.uniform1f(u.dim, clamp(Math.abs(o) * .5 - .2, 0, .6));
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, v.length / 2);
      });
    }
  };
}
root.style.setProperty('--n', last);
function layout() {
  const on = wide.matches && !calm;
  root.classList.toggle('gl', on);
  if (on && !reel) { reel = makeReel($('#reel')); if (!reel) root.classList.remove('gl'); }
}
wide.addEventListener('change', layout);
layout(); show(0);
requestAnimationFrame(frame);

/* ---------- contact ---------- */
let hide;
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(hide); hide = setTimeout(() => t.classList.remove('on'), 2200); };
$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText('bharatjadeja.media@gmail.com'); toast('Email copied'); }
  catch { toast('bharatjadeja.media@gmail.com'); }
};
$('[data-linkedin]').onclick = () => LINKEDIN ? open(LINKEDIN, '_blank', 'noopener') : toast('LinkedIn link coming soon');
const tell = () => $('#clock').textContent = `${new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date())} at my desk in India`;
tell(); setInterval(tell, 20000);
/* ---------- scroll scenes: the page plays like a film. Each section is a shot, and scrolling is the camera ---------- */
// Uses GSAP + ScrollTrigger + SplitText. Without them, or with reduced motion, the page simply scrolls as before.
if (!calm && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const cut3 = !!window.SplitText; if (cut3) gsap.registerPlugin(SplitText);
  lenis?.on('scroll', ScrollTrigger.update);
  const small = innerWidth < 761;

  // headlines rise line by line out of a mask, tied to the scroll
  const rise = (sel, opts = {}) => document.querySelectorAll(sel).forEach(el => {
    if (!cut3) return;
    SplitText.create(el, { type: opts.type || 'lines', mask: opts.type || 'lines', autoSplit: true, linesClass: 'ln', charsClass: 'ch', onSplit: s => gsap.from(s[opts.type || 'lines'], {
      yPercent: 115, rotate: opts.tilt ?? 3, transformOrigin: '0 0', stagger: opts.stagger ?? .12, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: opts.start || 'top 88%', end: opts.end || 'top 45%', scrub: 1 }
    }) });
  });

  // 1. Opening: the home screen stays put and sinks back like a card into the dark, while the next section slides up over it
  const hero = $('.hero');
  ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom top', pin: true, pinSpacing: false, onLeave: () => hero.style.visibility = 'hidden', onEnterBack: () => hero.style.visibility = '' }); // hidden once fully covered
  gsap.timeline({ scrollTrigger: { trigger: '.say', start: 'top bottom', end: 'top top', scrub: true } })
    .to('.cut', { scale: .88, borderRadius: small ? 22 : 40, ease: 'none' }, 0)
    .to('.name, .under', { yPercent: -60, opacity: 0, ease: 'power1.in' }, 0)
    .to(hero, { '--dim': .75, ease: 'none' }, 0);

  // 2. Statement: one line at a time
  rise('.say h2', { start: 'top 92%', end: 'top 30%', stagger: .18 });

  // 3. Services: the big line rises, every block drifts up into place
  rise('.big', { stagger: .15 });
  gsap.utils.toArray('.does article').forEach(a => gsap.from(a.querySelectorAll('h3, p, .turn'), {
    y: 50, opacity: 0, stagger: .08, ease: 'power2.out',
    scrollTrigger: { trigger: a, start: 'top 90%', end: 'top 55%', scrub: 1 }
  }));

  // 4. Plan: the card grows to full size like a screen being pulled closer, the price counts up
  gsap.fromTo('.sheet', { scale: .84, y: 90, borderRadius: small ? 40 : 110 }, { scale: 1, y: 0, borderRadius: small ? 28 : 60, ease: 'none', scrollTrigger: { trigger: '.plan', start: 'top bottom', end: 'top 15%', scrub: 1 } });
  // it starts at $0 and counts the moment the number itself comes into view, so nobody sees $700 jump back to 0;
  // it resets only once the number is off screen again (scrolled back above it), then counts again next time
  const price = $('.price b'), cash = { v: 0 };
  price.textContent = '$0';
  gsap.to(cash, { v: 700, duration: 1.6, ease: 'power3.out', onUpdate: () => price.textContent = '$' + Math.round(cash.v),
    scrollTrigger: { trigger: price, start: 'top bottom', toggleActions: 'play none none reset' } });
  gsap.from('.gets li, .plan dl > *', { y: 40, opacity: 0, stagger: .06, ease: 'power2.out', scrollTrigger: { trigger: '.gets', start: 'top 92%', end: 'top 60%', scrub: 1 } });

  // 5. Slate: the giant letters drift at different depths, the clapperboard swings in
  gsap.utils.toArray('.giant span').forEach((s, i) => gsap.fromTo(s, { yPercent: [40, 0, -30, 55][i] }, { yPercent: [-30, 0, 35, -40][i], ease: 'none', scrollTrigger: { trigger: '.slate', start: 'top bottom', end: 'bottom top', scrub: true } }));
  gsap.from('.clap', { scale: .6, rotate: -14, y: 120, ease: 'power2.out', scrollTrigger: { trigger: '.slate', start: 'top 85%', end: 'center 55%', scrub: 1 } });

  // 6. Work: title rises
  rise('#work-h', { type: 'chars', stagger: .04, tilt: 0 });

  // 7. About: the night scene settles from a slow zoom, then the story lines slide in one by one
  gsap.fromTo('.shot img', { scale: 1.3, filter: 'brightness(.45)' }, { scale: 1, filter: 'brightness(1)', ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'top top', scrub: true } });
  rise('.why h2', { stagger: .2 });
  gsap.from('.why li', { x: -60, opacity: 0, stagger: .1, ease: 'power2.out', scrollTrigger: { trigger: '.why ul', start: 'top 88%', end: 'bottom 75%', scrub: 1 } });

  // 8. Contact: the card rises and opens up
  gsap.fromTo('.card', { scale: .88, y: 80, rotate: -2 }, { scale: 1, y: 0, rotate: 0, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'top 20%', scrub: 1 } });
  rise('.card h2', { stagger: .14 });

  // 9. Last shot: the camera pushes into the night room as the lights come up, the name rises from the floor
  const night = $('#night');
  gsap.timeline({ scrollTrigger: { trigger: night, start: 'top bottom', end: 'bottom bottom', scrub: true } })
    .fromTo('.room', { scale: 1.3, filter: 'brightness(.3)' }, { scale: 1, filter: 'brightness(1)', ease: 'none' }, 0)
    .fromTo('.sit, .back', { y: 160 }, { y: 0, ease: 'power2.out' }, 0)
    .fromTo('.mug', { y: 220, x: 60 }, { y: 0, x: 0, ease: 'power2.out' }, 0)
    .fromTo('.tools', { x: 120, opacity: 0 }, { x: 0, opacity: 1, ease: 'power2.out' }, .2);
  gsap.from('.sign span', { yPercent: 100, stagger: .15, ease: 'power3.out', scrollTrigger: { trigger: night, start: 'top 60%', end: 'bottom bottom', scrub: 1 } });

  // menu: a dot sits under the section you are in, and a thin red line fills as you scroll the whole page
  const line = document.createElement('i'); line.className = 'progress'; $('.top nav').append(line);
  gsap.to(line, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });
  [['#work', 'a[href="#work"]'], ['#about', 'a[href="#about"]']].forEach(([s, a]) => ScrollTrigger.create({ trigger: s, start: 'top 50%', end: 'bottom 50%', toggleClass: { targets: $('.top nav ' + a), className: 'on' } }));

  document.fonts.ready.then(() => ScrollTrigger.refresh());
}


// proof line: your own totals, set in PROOF at the top of this file
{
  const el = $('#proof');
  if (el) el.innerHTML = `<span><b>${PROOF.views}</b> views</span><span><b>${PROOF.clients}</b> clients</span><span>up to <b>${PROOF.subscribers}</b> subscribers</span>`;
}
/* ---------- cursor: a red dot that sits on the pointer and a ring that trails it.
   The ring grows on links and buttons, turns into a red "Play" badge on videos and "Drag" on the sideways rows.
   Only with a mouse (not touch) and not when the visitor asks for less motion; the normal cursor comes back in the video player. ---------- */
if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const root = document.documentElement, dot = document.createElement('div'), ring = document.createElement('div'), word = document.createElement('b');
  dot.className = 'cur'; ring.className = 'ring'; ring.append(word); document.body.append(dot, ring);
  root.classList.add('has-cur');
  let mx = -100, my = -100, rx = -100, ry = -100, raf = 0;
  const PLAY = '.clip, #intro, #watch, #cards button, #reel', DRAG = '.row', LINK = 'a, button, [role="button"], label, summary, .pill';
  const set = (cls, text) => { root.classList.remove('cur-link', 'cur-play', 'cur-drag'); if (cls) root.classList.add(cls); if (text) word.textContent = text; };
  const tick = () => {
    rx += (mx - rx) * .2; ry += (my - ry) * .2;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    raf = Math.abs(mx - rx) + Math.abs(my - ry) > .1 ? requestAnimationFrame(tick) : 0;
  };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    if (!root.classList.contains('cur-on')) { rx = mx; ry = my; root.classList.add('cur-on'); }
    if (!raf) raf = requestAnimationFrame(tick);
    const t = e.target.closest?.(`${PLAY}, ${DRAG}, ${LINK}`);
    if (!t) set();
    else if (t.matches(PLAY)) set('cur-play', 'Play');
    else if (t.matches(LINK)) set('cur-link');
    else set('cur-drag', 'Drag');
  }, { passive: true });
  document.addEventListener('pointerleave', () => root.classList.remove('cur-on'));
  addEventListener('blur', () => root.classList.remove('cur-on'));
  addEventListener('pointerdown', () => root.classList.add('cur-down'));
  addEventListener('pointerup', () => root.classList.remove('cur-down'));
  // the player sits above everything, so the page cursor hides while it is open
  player.addEventListener('close', () => set());
  new MutationObserver(() => root.classList.toggle('cur-off', player.open)).observe(player, { attributes: true, attributeFilter: ['open'] });
}
