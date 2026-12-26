/* OUR STORY: a private streaming service for two. Edit assets/config.js, not this file. */
(function () {
'use strict';
var X = window.OUR_STORY, IMG = 'assets/images/', VID = 'assets/videos/', MUS = 'assets/music/';
var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
var RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
var mobile = function () { return innerWidth <= 760; };
var fmt = function (s) { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
var ME = X.names.me || 'Me', HER = X.names.her || 'You';

/* ---------- icons ---------- */
var IC = {
  play: '<path class="f" d="M6 3.500v17l15-8.500z"/>', pause: '<path class="f" d="M5 3h5v18H5zM14 3h5v18h-5z"/>', info: '<circle cx="12" cy="12" r="9.500"/><path d="M12 11v6M12 7.200v.1"/>',
  plus: '<path d="M12 4v16M4 12h16"/>', check: '<path d="M4 12.500l5.500 5.500L20 7"/>', heart: '<path d="M12 20.500C2 14 4 5 9 5c2 0 3 1.500 3 2.500C12 6.500 13 5 15 5c5 0 7 9-3 15.500z"/>', down: '<path d="M5 9l7 7 7-7"/>',
  search: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>', home: '<path d="M3 11l9-8 9 8M5.500 9.500V20h13V9.500"/>', series: '<rect x="3" y="7" width="18" height="13" rx="1.500"/><path d="M8 3l4 4 4-4"/>', film: '<rect x="3" y="4" width="18" height="16" rx="1.500"/><path d="M8 4v16M16 4v16M3 9h5M3 15h5M16 9h5M16 15h5"/>',
  back: '<path d="M20 12H4M11 5l-7 7 7 7"/>', x: '<path d="M5 5l14 14M19 5L5 19"/>', left: '<path d="M15 4l-8 8 8 8"/>', right: '<path d="M9 4l8 8-8 8"/>',
  rew: '<path d="M4 12.500a8 8 0 108-8H7M10 1.500l-3 3 3 3"/><text class="f" x="12" y="16" font-size="8" font-weight="700" text-anchor="middle" font-family="Hanken Grotesk,sans-serif">10</text>', fwd: '<path d="M20 12.500a8 8 0 11-8-8h5M14 1.500l3 3-3 3"/><text class="f" x="12" y="16" font-size="8" font-weight="700" text-anchor="middle" font-family="Hanken Grotesk,sans-serif">10</text>',
  replay: '<path d="M4 5v5h5M4.500 10a8 8 0 11-.5 4"/>', next: '<path class="f" d="M4 4v16l12-8z"/><path d="M19 4v16"/>', full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', vol: '<path class="f" d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8.500a5 5 0 010 7M18.500 5.500a9 9 0 010 13"/>', mute: '<path class="f" d="M3 9v6h4l6 5V4L7 9z"/><path d="M16.500 9.500l5 5M21.500 9.500l-5 5"/>',
  photo: '<rect x="3" y="4" width="18" height="16" rx="1.500"/><circle cx="8.500" cy="9.500" r="1.700"/><path d="M4 18l6-6 4 4 2.500-2.500L21 18"/>', spark: '<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/>', bell: '<path d="M6 16V11a6 6 0 0112 0v5l1.500 2h-15zM10 21h4"/>'
};
var ic = function (n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; };
$$('[data-ic]').forEach(function (e) { e.insertAdjacentHTML('afterbegin', ic(e.getAttribute('data-ic'))); });

/* a photo that is missing never shows a broken icon */
var BLANK = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#5a0f1a"/><stop offset="1" stop-color="#1a1a1a"/></linearGradient></defs><rect width="16" height="9" fill="url(#g)"/></svg>');
document.addEventListener('error', function (e) { var t = e.target; if (t.tagName === 'IMG' && t.src !== BLANK) t.src = BLANK; }, true);

/* ---------- library ---------- */
var LIB = {}, ORDER = [];
function add(o) { o.focus = o.focus || '50% 50%'; o.tags = o.tags || []; LIB[o.id] = o; ORDER.push(o.id); return o; }
X.seasons.forEach(function (s, si) { s.n = si + 1; s.ids = s.episodes.map(function (e, ei) { var id = 'S' + (si + 1) + 'E' + (ei + 1); add({ id: id, kind: 'ep', s: si, e: ei, title: e.title, image: e.image, desc: e.desc, video: e.video, photos: e.photos, focus: e.focus, tags: ['Season ' + (si + 1), s.title] }); return id; }); });
add({ id: 'us', kind: 'movie', hero: 1, title: X.featured.title, image: X.featured.image, desc: X.featured.desc, video: X.featured.video, photos: X.featured.photos, captions: X.featured.captions, focus: X.featured.focus, tags: X.featured.tags, next: 'newyear' });
X.movies.forEach(function (m) { add({ id: m.id, kind: 'movie', title: m.title, image: m.image, desc: m.desc, video: m.video, photos: m.photos, captions: m.captions, focus: m.focus, tags: m.tags }); });
add({ id: 'newyear', kind: 'special', title: X.newYear.title, image: X.newYear.image, desc: X.newYear.desc, tags: ['New Year', 'Special', '2027'] });
X.comingSoon.forEach(function (m) { add({ id: m.id, kind: 'soon', title: m.title, image: m.image, desc: m.desc, focus: m.focus, tags: ['Coming in 2027'] }); });
var SEC = 5.2;
function shots(o) { return (o.photos && o.photos.length ? o.photos : [o.image]).map(function (p) { return LIB[p] ? LIB[p].image : p; }); }
function length(o) { var n = shots(o).length; return o.kind === 'special' ? 64 : (n < 3 ? 3 : n) * SEC; }
function minutes(o) { return o.video ? 'Video' : o.kind === 'special' ? '1 min' : Math.round(length(o)) + ' sec'; }
var label = function (o) { return o.kind === 'ep' ? 'S' + (o.s + 1) + ' E' + (o.e + 1) : ''; };
function title(o) { var m = /^(US):\s*(.+)$/i.exec(o.title); return m ? '<em>' + esc(m[1]) + ':</em> ' + esc(m[2]) : esc(o.title); }

/* ---------- saved per profile ---------- */
var who = 'me', DB;
function load(p) { who = p; try { DB = JSON.parse(localStorage.getItem('our-story:' + p)); } catch (e) { } if (!DB || !DB.prog) DB = { list: ['us', 'newyear'], like: {}, prog: {}, seen: [] }; if (!DB.init) { DB.init = 1; for (var k in X.continueWatching) if (LIB[k]) { DB.prog[k] = X.continueWatching[k]; DB.seen.push(k); } } }
function save() { try { localStorage.setItem('our-story:' + who, JSON.stringify(DB)); } catch (e) { } }
function inList(id) { return DB.list.indexOf(id) > -1; }
function toggleList(id) { var i = DB.list.indexOf(id); if (i > -1) DB.list.splice(i, 1); else DB.list.unshift(id); save(); toast(i > -1 ? 'Removed from My List' : 'Added to My List'); $$('[data-act=list][data-id="' + id + '"]').forEach(function (b) { b.innerHTML = ic(inList(id) ? 'check' : 'plus'); b.setAttribute('aria-pressed', inList(id)); }); if (route === 'list') render(); }
var tT; function toast(s) { var t = $('#toast'); t.textContent = s; t.className = 'on'; clearTimeout(tT); tT = setTimeout(function () { t.className = ''; }, 2200); }

/* ---------- overlays close with the phone's Back button too ---------- */
var stack = [];
function open(el, close, name) { stack.push({ el: el, close: close, foc: document.activeElement, name: name }); el.hidden = false; document.body.classList.add('lock'); history.pushState({ o: stack.length }, ''); }
function shut(n) { while (stack.length > n) { var s = stack.pop(); s.el.hidden = true; if (s.close) s.close(); if (s.foc && s.foc.isConnected) s.foc.focus({ preventScroll: true }); } if (!stack.length) document.body.classList.remove('lock'); }
function back() { if (stack.length) history.back(); }
addEventListener('popstate', function (e) { shut(e.state && e.state.o || 0); });

/* =====================================================================
   INTRO: light condenses into the title, then the camera flies into the
   first letter and it bursts into streaks of every color
   ===================================================================== */
function intro(done) {
  var box = $('#intro'), cv = $('#introC'), g = cv.getContext('2d'), D = Math.min(devicePixelRatio || 1, 1.75), W, H, m, fs, over = false, t0;
  var PAL = [[255, 32, 52], [255, 70, 40], [255, 150, 30], [255, 214, 70], [60, 226, 130], [30, 214, 220], [50, 130, 255], [110, 80, 255], [196, 60, 255], [255, 50, 170]];
  /* one soft vertical streak per color: white-hot core, colored edges, uneven along its length */
  var LS = PAL.map(function (c, n) {
    var k = document.createElement('canvas'), q = k.getContext('2d'), rgb = c.join(','); k.width = 48; k.height = 256; var a = q.createLinearGradient(0, 0, 48, 0);
    [[0, 0], [.2, .06], [.38, .36], [.46, .95], [.54, .95], [.62, .36], [.8, .06], [1, 0]].forEach(function (s) { a.addColorStop(s[0], 'rgba(' + rgb + ',' + s[1] + ')'); }); q.fillStyle = a; q.fillRect(0, 0, 48, 256);
    q.fillStyle = 'rgba(255,255,255,.3)'; q.fillRect(23.5, 0, 1, 256); q.globalCompositeOperation = 'destination-in'; a = q.createLinearGradient(0, 0, 0, 256); for (var i = 0; i <= 8; i++) a.addColorStop(i / 8, 'rgba(0,0,0,' + (i % 8 ? .45 + .55 * Math.abs(Math.sin(i * 2.1 + n * 1.3)) : .25) + ')'); q.fillStyle = a; q.fillRect(0, 0, 48, 256); return k;
  });
  var rnd = function (i) { var v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); }, ST = [], i;
  for (i = 0; i < 150; i++) ST.push({ x: (rnd(i) - .5) * 2.3, z: rnd(i + 500), w: .006 + Math.pow(rnd(i + 900), 3) * .045, c: rnd(i + 1300) * PAL.length | 0, r: rnd(i + 1700), v: (rnd(i + 2100) - .5) * 2 });
  box.hidden = false; function end() { if (over) return; over = true; box.hidden = true; removeEventListener('resize', size); done(); }
  $('#introSkip').onclick = end; if (RM) setTimeout(end, 1500);
  function size() { W = cv.width = innerWidth * D; H = cv.height = innerHeight * D; fs = Math.min(W * .24, H * .5); m = document.createElement('canvas'); var q = m.getContext('2d'); q.font = fs + 'px "Bebas Neue"'; m.width = Math.ceil(q.measureText('OUR STORY').width + 8); m.height = Math.ceil(fs * .82); q.font = fs + 'px "Bebas Neue"'; var gr = q.createLinearGradient(0, 0, 0, m.height); gr.addColorStop(0, '#ff3a48'); gr.addColorStop(1, '#b30f1f'); q.fillStyle = gr; q.textBaseline = 'alphabetic'; q.fillText('OUR STORY', 4, fs * .76); }
  size(); addEventListener('resize', size);
  var ez = function (x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 4); }, ss = function (x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  requestAnimationFrame(function f(n) {
    if (over) return; t0 = t0 || n; var t = RM ? 1.96 : (n - t0) / 1000, N = Math.min(110, m.width / 4 | 0), cw = m.width / N, x0 = (W - m.width) / 2, y0 = (H - m.height) / 2, i;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    /* 1. the title. From 2.2 s the camera dives into the left side of the O */
    var dive = clamp((t - 2.2) / 1.05, 0, 1), k = (1 + t * .014) * Math.pow(46, dive * dive * dive), fx = x0 + fs * .085, fy = H / 2, pull = ss(dive * 1.5), ta = 1 - ss((t - 2.86) / .4);
    if (ta > 0) {
      var cx = W / 2 + (fx - W / 2) * pull; g.translate(W / 2, fy); g.scale(k, k); g.translate(-cx, -fy);
      g.globalCompositeOperation = 'lighter'; g.globalAlpha = ta;
      if (t > 1.95) g.drawImage(m, x0, y0); else for (i = 0; i < N; i++) {
        var r = rnd(i), d = .1 + r * .75, a = ez((t - d) / 1.05); if (t < d) continue; var h = m.height * (1 + (1 - a) * (7 + r * 9)), y = y0 + m.height / 2 - h / 2 + (1 - a) * (r > .5 ? -1 : 1) * H * .5;
        g.globalAlpha = Math.min(1, a * 1.6); g.drawImage(m, i * cw, 0, cw, m.height, x0 + i * cw, y, cw, h);
        if (a < 1) { g.globalAlpha = (1 - a) * .8; var bw = cw * (1.2 + rnd(i + 60) * 2.4); g.drawImage(LS[rnd(i + 30) * PAL.length | 0], x0 + i * cw - bw / 2, 0, bw, H); }
      }
    }
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'lighter';
    var sw = (t - 1.5) / .7; if (sw > 0 && sw < 1) { var sx = x0 + m.width * (sw * 1.3 - .15), s = g.createRadialGradient(sx, H / 2, 0, sx, H / 2, m.height); s.addColorStop(0, 'rgba(255,190,170,.45)'); s.addColorStop(1, 'rgba(255,60,60,0)'); g.fillStyle = s; g.fillRect(0, 0, W, H); }
    /* 2. flying through the light: red first, then every color */
    var b = t - 2.72; if (b > 0) {
      g.globalCompositeOperation = 'screen';
      var cam = b * .5 + b * b * .2, color = ss(b / .75), out = 1 - ss((t - 4.75) / .55), S = Math.max(W, H * .9);
      for (i = 0; i < ST.length; i++) {
        var p = ST[i], z = ((p.z - cam) % 1 + 1) % 1, dz = .07 + z * 1.25, X0 = W / 2 + (p.x + p.v * b * .035) * S * .5 / dz, w = p.w * S / dz * (1 + color * .5); if (X0 < -w || X0 > W + w) continue;
        var al = Math.min(1, (1 - z) * 2.6) * Math.min(1, z * 9 + .12) * Math.min(1, b * 3.2) * out * (.72 + .28 * Math.sin(t * 9 * p.r + i)); if (al <= .01) continue;
        g.globalAlpha = al; g.drawImage(LS[p.r < color * 1.15 ? p.c : i % 2], X0 - w / 2, -H * (.1 + p.r * .9), w, H * (2.1 + p.r));
      }
      var gl = Math.sin(clamp(b / 1.1, 0, 1) * Math.PI) * .5; if (gl > 0) { g.globalAlpha = gl; s = g.createLinearGradient(W * .2, 0, W * .8, 0); s.addColorStop(0, 'rgba(255,30,60,0)'); s.addColorStop(.5, 'rgba(255,60,70,.8)'); s.addColorStop(1, 'rgba(255,30,60,0)'); g.fillStyle = s; g.fillRect(0, 0, W, H); }
    }
    if (t > 5.35) return end(); requestAnimationFrame(f);
  });
}
function loading(ms, then) { $('#loader').hidden = false; setTimeout(function () { $('#loader').hidden = true; then(); }, ms); }

/* ---------- who's watching ---------- */
function pic(p) { return '<img src="' + IMG + esc(X.profiles[p].image) + '" alt="">'; }
function profiles() {
  document.body.classList.add('booting'); $('#app').hidden = true; $('#music').hidden = true; $('#profiles').hidden = false; scrollTo(0, 0);
  $('#profileList').innerHTML = ['me', 'her'].map(function (p) { return '<button class="prof" data-p="' + p + '"><span>' + pic(p) + '</span>' + esc(X.profiles[p].label) + '</button>'; }).join('');
  $$('.prof').forEach(function (b) { b.onclick = function () { Music.start(); b.classList.add('go'); setTimeout(function () { $('#profiles').hidden = true; loading(850, function () { enter(b.dataset.p); }); }, 380); }; });
}
function enter(p) { load(p); document.body.classList.remove('booting'); $('#app').hidden = false; $('#avatar').innerHTML = pic(p); Music.show(); render(); }

/* =====================================================================
   PIECES
   ===================================================================== */
function img(o) { return '<img src="' + IMG + esc(o.image) + '" alt="" loading="lazy" draggable="false" style="object-position:' + esc(o.focus) + '">'; }
function card(id, opt) {
  var o = LIB[id]; if (!o) return ''; opt = opt || {}; var pr = DB.prog[id];
  if (opt.top) return '<button class="card" data-id="' + id + '" aria-label="Number ' + opt.top + ': ' + esc(o.title) + '"><span class="num" aria-hidden="true">' + opt.top + '</span><span class="ph">' + img(o) + '<span class="n">' + esc(o.title) + '</span></span></button>';
  return '<button class="card' + (opt.cw ? ' cw' : '') + '" data-id="' + id + '"' + (opt.cw ? ' data-play="1"' : '') + ' aria-label="' + esc((opt.cw ? 'Resume ' : '') + (label(o) ? label(o) + ' ' : '') + o.title) + '">' + img(o) +
    (o.kind === 'special' || opt.tag ? '<span class="tag">' + (o.kind === 'special' ? 'Special' : opt.tag) + '</span>' : '') + (opt.cw ? '<span class="pl">' + ic('play') + '</span>' : '') +
    '<span class="n">' + (label(o) ? '<small>' + label(o) + '</small>' : '') + esc(o.title) + '</span>' + (pr && (opt.cw || opt.prog) ? '<span class="pg"><i style="width:' + pr * 100 + '%"></i></span>' : '') + '</button>';
}
function row(t, ids, c, opt) {
  ids = ids.filter(function (i) { return LIB[i]; }); if (!ids.length) return '';
  return '<section class="row ' + (c || '') + '"><h2>' + esc(t) + '</h2><button class="arr l" tabindex="-1" aria-label="Scroll left" disabled>' + ic('left') + '</button><div class="trk">' + ids.map(function (i, n) { return card(i, c === 'top' ? { top: n + 1 } : opt); }).join('') + '</div><button class="arr r" tabindex="-1" aria-label="Scroll right">' + ic('right') + '</button></section>';
}
function meta(o, full) { return '<div class="meta"><span class="m x">100% Match</span><span class="b x">US+</span>' + (full ? '<span>' + (o.kind === 'soon' ? 'Coming in 2027' : minutes(o)) + '</span>' : '') + '<span class="dots">' + o.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</span></div>'; }
var listB = function (id) { return '<button class="rnd" data-act="list" data-id="' + id + '" aria-label="My List" aria-pressed="' + inList(id) + '">' + ic(inList(id) ? 'check' : 'plus') + '</button>'; };
var likeB = function (id) { return '<button class="rnd' + (DB.like[id] ? ' on' : '') + '" data-act="like" data-id="' + id + '" aria-label="Love this" aria-pressed="' + !!DB.like[id] + '">' + ic('heart') + '</button>'; };
function playLabel(o) { var p = DB.prog[o.id]; return p > .02 && p < .96 ? 'Resume' : 'Play'; }
function epList(si) {
  var s = X.seasons[si]; return s.ids.map(function (id, i) {
    var o = LIB[id], p = DB.prog[id];
    return '<div class="ep"><span class="no">' + (i + 1) + '</span><button class="th" data-act="play" data-id="' + id + '" aria-label="Play episode ' + (i + 1) + ', ' + esc(o.title) + '">' + img(o) + '<i class="p">' + ic('play') + '</i>' + (p ? '<span class="pg"><i style="width:' + p * 100 + '%"></i></span>' : '') + '</button><div class="tt"><h3>' + (mobile() ? (i + 1) + '. ' : '') + esc(o.title) + '<span>' + minutes(o) + '</span></h3><p>' + esc(o.desc) + '</p></div><button class="rnd" data-act="view" data-id="' + id + '" aria-label="View photo from ' + esc(o.title) + '">' + ic('photo') + '</button><p class="mo">' + esc(o.desc) + '</p></div>';
  }).join('');
}
function seasonUI(si) { return '<div class="eph"><h2>Episodes</h2><span class="sel"><select aria-label="Season">' + X.seasons.map(function (s, i) { return '<option value="' + i + '"' + (i === si ? ' selected' : '') + '>Season ' + (i + 1) + ': ' + esc(s.title) + '</option>'; }).join('') + '</select></span></div><div class="eps">' + epList(si) + '</div>'; }
document.addEventListener('change', function (e) { if (e.target.matches('.sel select')) { curSeason = +e.target.value; e.target.closest('.eph').nextElementSibling.innerHTML = epList(curSeason); } });

/* =====================================================================
   PAGES
   ===================================================================== */
var route = 'home', heroT, clockT, curSeason = 0, query = '';
var PAGES = {
  home: function () {
    var u = LIB.us, cw = DB.seen.filter(function (i) { return LIB[i] && DB.prog[i] > .01 && DB.prog[i] < .97; }), ny = LIB.newyear;
    var rows = X.rows.map(function (r) { return row(r.title, r.items, r.top ? 'top' : r.poster ? 'poster' : ''); }); rows.splice(3, 0, bill(ny));
    return '<section class="hero"><div class="bg"></div><div class="tx"><p class="orig"><b>OUR STORY</b> Film</p><h1 class="ttl">' + title(u) + '</h1>' + meta(u) + '<p class="ds">' + esc(u.desc) + '</p><div class="btns"><button class="btn" data-act="play" data-id="us">' + ic('play') + playLabel(u) + '</button><button class="btn alt" data-act="info" data-id="us">' + ic('info') + 'More Info</button></div></div></section>' +
      row('Continue Watching for ' + (who === 'me' ? ME : X.names.her || 'Babe'), cw, '', { cw: 1 }) + rows.join('') + row('Coming in 2027', ['newyear'].concat(X.comingSoon.map(function (c) { return c.id; })), '', { tag: '2027' });
  },
  series: function () {
    var o = X.series, r = DB.seen.filter(function (i) { return LIB[i] && LIB[i].kind === 'ep'; })[0] || 'S1E1';
    return '<section class="hero serh"><div class="bg"><img class="on" src="' + IMG + esc(o.image) + '" alt=""></div><div class="tx"><p class="orig"><b>OUR STORY</b> Series</p><h1 class="ttl">' + esc(o.title) + '</h1><div class="meta"><span class="m">100% Match</span><span>' + X.seasons.length + ' Seasons</span><span class="b">US+</span></div><p class="ds">' + esc(o.desc) + '</p><div class="btns"><button class="btn" data-act="play" data-id="' + r + '">' + ic('play') + (DB.prog[r] ? 'Resume ' : 'Play ') + label(LIB[r]) + '</button></div></div></section><div style="padding:0 var(--pad);max-width:1180px">' + seasonUI(curSeason) + '</div>';
  },
  movies: function () { return '<div class="page"><h1>Movies</h1></div>' + row('Romance, Mostly', ['us'].concat(X.movies.map(function (m) { return m.id; })), 'poster') + bill(LIB.newyear) + '<div class="page" style="padding-top:0"><h1>All Films</h1><div class="grid">' + ['us', 'newyear'].concat(X.movies.map(function (m) { return m.id; })).map(function (i) { return card(i, { prog: 1 }); }).join('') + '</div></div>'; },
  list: function () { var l = DB.list.filter(function (i) { return LIB[i]; }); return '<div class="page"><h1>My List</h1>' + (l.length ? '<div class="grid">' + l.map(function (i) { return card(i, { prog: 1 }); }).join('') + '</div>' : '<div class="empty">Nothing here yet. Tap the plus on anything you want to keep.<br><a class="btn" href="#/home">Find something</a></div>') + '</div>'; },
  search: function () { return '<div class="page"><label class="sbox">' + ic('search') + '<input id="q" type="search" placeholder="Search our moments" aria-label="Search" autocomplete="off" value="' + esc(query) + '"></label><div id="res"></div></div>'; }
};
function bill(o) { return '<section class="bill">' + img(o) + '<div><p class="orig"><b>OUR STORY</b> Special</p><h2>' + esc(o.title) + '</h2><div class="clock" data-clock></div><p style="margin-top:8px">' + esc(o.desc) + '</p><div class="btns"><button class="btn red" data-act="play" data-id="newyear">' + ic('play') + 'Start the countdown</button></div></div></section>'; }
function results() {
  var q = query.trim().toLowerCase(), h = ORDER.filter(function (i) { var o = LIB[i]; return !q || (o.title + ' ' + o.desc + ' ' + o.tags.join(' ') + ' ' + label(o)).toLowerCase().indexOf(q) > -1; }); if (!q) h = ['us', 'newyear', 'cringe', 'S5E4', 'S3E1', 'S4E2', 'office', 'S2E4'];
  $('#res').innerHTML = (q ? '' : '<h1 style="font-size:20px">Top Searches</h1>') + (h.length ? '<div class="grid">' + h.map(function (i) { return card(i, { prog: 1 }); }).join('') + '</div>' : '<div class="empty">No results for “' + esc(query) + '”. Maybe we should go make that memory.</div>');
}
function render() {
  route = (location.hash.replace(/^#\/?/, '') || 'home'); if (!PAGES[route]) route = 'home'; var v = $('#view'); clearInterval(heroT); hideHover(); $('#menu').hidden = true;
  v.innerHTML = PAGES[route](); v.style.animation = 'none'; void v.offsetWidth; v.style.animation = '';
  $$('#nav nav a,#tabs a').forEach(function (a) { var on = a.getAttribute('href') === '#/' + route; a.classList.toggle('act', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  $$('.trk', v).forEach(arrows);
  if (route === 'home') heroShow(); if (route === 'search') { results(); var q = $('#q'); q.focus({ preventScroll: true }); q.oninput = function () { query = q.value; results(); }; }
  clearInterval(clockT); clock(); if ($('[data-clock]')) clockT = setInterval(clock, 1000);
}
addEventListener('hashchange', function () { if ($('#app').hidden) return; render(); scrollTo(0, 0); });
function clock() { var ms = new Date(X.newYear.midnight) - Date.now(), s = Math.floor(ms / 1000); $$('[data-clock]').forEach(function (e) { e.innerHTML = ms > 0 ? [[Math.floor(s / 86400), 'days'], [Math.floor(s / 3600) % 24, 'hours'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 'sec']].map(function (p) { return '<span><b>' + ('0' + p[0]).slice(-2) + '</b>' + p[1] + '</span>'; }).join('') : '<span><b>Now streaming</b></span>'; }); }
function heroShow() {
  var b = $('.hero .bg'), l = shots(LIB.us).slice(0, 7), i = 0; if (!l.length) return;
  b.innerHTML = '<img class="on" src="' + IMG + esc(LIB.us.image) + '" alt="" style="object-position:' + esc(LIB.us.focus) + '">'; if (RM) return;
  heroT = setInterval(function () { if (document.hidden || stack.length) return; i = (i + 1) % l.length; var n = new Image(); n.alt = ''; n.src = IMG + l[i]; var src = ORDER.map(function (k) { return LIB[k]; }).filter(function (o) { return o.image === l[i]; })[0]; n.style.objectPosition = src ? src.focus : '50% 50%'; n.onload = function () { b.appendChild(n); void n.offsetWidth; n.className = 'on'; setTimeout(function () { while (b.children.length > 1) b.removeChild(b.firstChild); }, 2000); }; }, 8000);
}
function arrows(t) { var l = t.previousElementSibling, r = t.nextElementSibling; function u() { l.disabled = t.scrollLeft < 8; r.disabled = t.scrollLeft > t.scrollWidth - t.clientWidth - 8; } l.onclick = function () { t.scrollBy({ left: -t.clientWidth * .82 }); }; r.onclick = function () { t.scrollBy({ left: t.clientWidth * .82 }); }; t.addEventListener('scroll', function () { hideHover(); u(); }, { passive: true }); u(); }
addEventListener('scroll', function () { $('#nav').classList.toggle('solid', scrollY > 30); }, { passive: true });

/* ---------- clicks ---------- */
document.addEventListener('click', function (e) {
  var a = e.target.closest('[data-act]'), id;
  if (a) { id = a.dataset.id; var k = a.dataset.act; if (k === 'play') play(id); if (k === 'info') detail(id); if (k === 'list') toggleList(id); if (k === 'view') viewer(id); if (k === 'like') { DB.like[id] = !DB.like[id]; save(); a.classList.toggle('on', DB.like[id]); a.setAttribute('aria-pressed', DB.like[id]); if (DB.like[id]) toast('We love this one too'); } return; }
  var c = e.target.closest('.card'); if (c) { hideHover(); if (c.dataset.play) play(c.dataset.id); else detail(c.dataset.id); return; }
  if (!e.target.closest('#menuWrap')) { $('#menu').hidden = true; $('#avatar').setAttribute('aria-expanded', false); }
});
$('#avatar').onclick = function () {
  var m = $('#menu'), o = who === 'me' ? 'her' : 'me'; m.hidden = !m.hidden; this.setAttribute('aria-expanded', !m.hidden);
  m.innerHTML = '<button data-m="sw">' + pic(o) + 'Switch to ' + esc(X.profiles[o].label) + '</button><hr><button data-m="ny">' + ic('spark') + 'New Year special</button><button data-m="cr">' + ic('film') + 'End credits</button><button data-m="in">' + ic('replay') + 'Replay the intro</button><hr><button data-m="out">' + ic('back') + 'Who’s watching?</button>';
  $$('button', m).forEach(function (b) { b.onclick = function () { m.hidden = true; var k = b.dataset.m; if (k === 'sw') { loading(700, function () { enter(o); scrollTo(0, 0); }); } if (k === 'ny') special(0); if (k === 'cr') special(CREDITS); if (k === 'in') { $('#app').hidden = true; intro(profiles); } if (k === 'out') profiles(); }; });
};

/* ---------- hover preview (mouse only) ---------- */
var hvT, hvC; function hideHover() { clearTimeout(hvT); hvC = null; $('#hover').hidden = true; }
document.addEventListener('pointerover', function (e) {
  if (e.pointerType !== 'mouse' || mobile() || stack.length) return; if (e.target.closest('#hover')) { clearTimeout(hvT); return; }
  var c = e.target.closest('.card'); if (!c) { clearTimeout(hvT); if (!$('#hover').hidden) hvT = setTimeout(hideHover, 160); return; } if (c === hvC) return; clearTimeout(hvT);
  hvT = setTimeout(function () {
    if (!c.isConnected) return; hvC = c; var o = LIB[c.dataset.id], h = $('#hover'), r = c.getBoundingClientRect(), w = Math.max(320, Math.min(400, r.width * 1.32)), x = clamp(r.left + r.width / 2 - w / 2, 12, innerWidth - w - 12);
    h.innerHTML = '<div class="im" data-act="info" data-id="' + o.id + '">' + img(o) + '<b>' + esc(o.title) + '</b></div><div class="bd"><div class="ac">' + (o.kind === 'soon' ? '' : '<button class="rnd w" data-act="play" data-id="' + o.id + '" aria-label="Play">' + ic('play') + '</button>') + listB(o.id) + likeB(o.id) + '<span class="sp"></span><button class="rnd" data-act="info" data-id="' + o.id + '" aria-label="More info">' + ic('down') + '</button></div>' + meta(o, 1) + '<p>' + esc(o.desc) + '</p></div>';
    h.style.width = w + 'px'; h.style.left = x + 'px'; h.style.top = Math.max(scrollY + 74, scrollY + r.top - (w * 9 / 16 + 130 - r.height) / 2) + 'px'; h.style.setProperty('--ox', (r.left + r.width / 2 - x) / w * 100 + '%'); h.hidden = true; void h.offsetWidth; h.hidden = false;
  }, 420);
});

/* ---------- details ---------- */
function detail(id) {
  hideHover(); var o = LIB[id], d = $('#detail'), s = $('.sheet', d), isOpen = !d.hidden && stack.length && stack[stack.length - 1].name === 'detail';
  var more = ORDER.filter(function (i) { var m = LIB[i]; return i !== id && (o.kind === 'ep' ? m.kind === 'movie' : m.kind === (o.kind === 'soon' ? 'soon' : 'movie') || m.kind === 'special'); }).slice(0, 6);
  s.innerHTML = '<button class="cls" aria-label="Close">' + ic('x') + '</button><div class="dh">' + img(o) + '<div><h1 class="ttl">' + title(o) + '</h1><div class="btns">' + (o.kind === 'soon' ? '' : '<button class="btn" data-act="play" data-id="' + id + '">' + ic('play') + playLabel(o) + '</button>') + listB(id) + likeB(id) + (o.kind === 'special' ? '' : '<button class="rnd" data-act="view" data-id="' + id + '" aria-label="View photos">' + ic('photo') + '</button>') + '</div></div></div><div class="db">' + meta(o, 1) + '<p class="big">' + esc(o.desc) + '</p><p class="g">Starring: <span>' + esc(ME) + ', ' + esc(HER) + '</span></p><p class="g">This title is: <span>' + (o.kind === 'soon' ? 'Not filmed yet. Clear your calendar.' : 'Warm, Personal, Based on a True Story') + '</span></p>' + (o.kind === 'ep' ? seasonUI(curSeason = o.s) : '') + '<h2 class="mr">More Like This</h2><div class="grid">' + more.map(function (i) { return card(i); }).join('') + '</div></div>';
  $('.cls', s).onclick = back; d.setAttribute('aria-label', o.title); d.scrollTop = 0; if (!isOpen) open(d, null, 'detail'); $('.cls', s).focus({ preventScroll: true });
}
$('#detail').addEventListener('click', function (e) { if (e.target === this) back(); });

/* ---------- full-screen photo viewer ---------- */
function viewer(id) {
  var o = LIB[id], v = $('#viewer'), L = o.kind === 'ep' && !(o.photos && o.photos.length) ? X.seasons[o.s].ids.map(function (i) { return { src: LIB[i].image, t: LIB[i].title, d: LIB[i].desc, id: i }; }) : shots(o).map(function (p, i) { return { src: p, t: o.title, d: o.captions ? o.captions[i] : o.desc }; }), n = Math.max(0, L.map(function (l) { return l.id; }).indexOf(id)), sx;
  function draw() { v.innerHTML = '<img src="' + IMG + esc(L[n].src) + '" alt="' + esc(L[n].t) + '" draggable="false"><div class="vc"><b>' + esc(L[n].t) + '</b><span>' + esc(L[n].d) + (L.length > 1 ? ' &nbsp; ' + (n + 1) + ' / ' + L.length : '') + '</span></div><button class="cls" aria-label="Close">' + ic('x') + '</button>' + (L.length > 1 ? '<button class="av l" aria-label="Previous photo">' + ic('left') + '</button><button class="av r" aria-label="Next photo">' + ic('right') + '</button>' : ''); $('.cls', v).onclick = back; if (L.length > 1) { $('.av.l', v).onclick = function () { go(-1); }; $('.av.r', v).onclick = function () { go(1); }; } }
  function go(d) { n = (n + d + L.length) % L.length; draw(); } v.go = go; v.onpointerdown = function (e) { sx = e.clientX; }; v.onpointerup = function (e) { var d = e.clientX - sx; if (Math.abs(d) > 50 && L.length > 1) go(d < 0 ? 1 : -1); }; draw(); open(v, function () { v.innerHTML = ''; }, 'viewer');
}

/* =====================================================================
   VIDEO PLAYER: plays an MP4, or a moving film made from the photos
   ===================================================================== */
var P = { on: false }, pl = $('#player'), vid = $('#vid'), seek = $('#seek'), vol = $('#vol');
function play(id) { hideHover(); if (id === 'newyear') return special(0); if (!LIB[id] || LIB[id].kind === 'soon') return; if (pl.hidden) { open(pl, stopP, 'player'); document.body.classList.add('watch'); } startP(id); }
function startP(id) {
  clearTimeout(P.endT); cancelAnimationFrame(P.raf); vid.pause(); vid.removeAttribute('src'); $('#pend').hidden = true;
  var o = P.o = LIB[id], tk = P.tk = {}; P.on = true; P.ended = false; P.playing = false; P.t = 0; P.last = 0; P.saved = 0; var pr = DB.prog[id] || 0; if (pr > .95) pr = 0;
  P.next = o.next || (o.kind === 'ep' ? (X.seasons[o.s].ids[o.e + 1] || (X.seasons[o.s + 1] && X.seasons[o.s + 1].ids[0]) || 'newyear') : null);
  $('#ptitle').innerHTML = '<b>' + (o.kind === 'ep' ? 'Our Story' : esc(o.title)) + '</b>' + (o.kind === 'ep' ? ' &nbsp;' + label(o).replace(' ', ':') + ' &nbsp;' + esc(o.title) : ''); $('[data-a=next]', pl).style.display = P.next ? '' : 'none';
  pl.classList.add('load'); pl.classList.remove('quiet'); DB.seen = [id].concat(DB.seen.filter(function (x) { return x !== id; })).slice(0, 12); save(); volUI();
  if (o.video) {
    P.mode = 'video'; vid.style.display = ''; $('#reel').style.display = 'none'; Music.hold(true); vid.src = VID + o.video; vid.muted = P.muted || false;
    vid.onloadedmetadata = function () { P.dur = vid.duration; if (pr) vid.currentTime = pr * vid.duration; };
    vid.onplaying = function () { pl.classList.remove('load'); }; vid.onwaiting = function () { pl.classList.add('load'); }; vid.onended = function () { endP(); };
    vid.onplay = vid.onpause = function () { P.playing = !vid.paused; btns(); };
    vid.onerror = function () { if (P.tk === tk && P.o === o) reel(o, pr, tk); };
    var q = vid.play(); if (q && q.catch) q.catch(function () { if (P.tk === tk && P.mode === 'video' && vid.readyState > 1) { pl.classList.remove('load'); btns(); } });
  } else reel(o, pr, tk);
  btns(); wakeP(); P.raf = requestAnimationFrame(tickP);
}
function reel(o, pr, tk) {
  P.mode = 'reel'; vid.style.display = 'none'; $('#reel').style.display = ''; Music.hold(false); Music.start(); var s = shots(o), n = Math.max(3, s.length); P.sl = [];
  for (var i = 0; i < n; i++) P.sl.push({ src: IMG + s[i % s.length], v: i, one: s.length < 3 });
  P.dur = n * SEC; P.t = pr * P.dur; P.shown = [-1, -1]; var left = s.length, ok = function () { if (--left <= 0) go(); }, t0 = Date.now(), went = false;
  function go() { if (went || P.tk !== tk) return; went = true; setTimeout(function () { if (P.tk !== tk) return; pl.classList.remove('load'); P.playing = true; btns(); wakeP(); }, Math.max(0, 750 - (Date.now() - t0))); }
  P.dim = {}; s.forEach(function (x) { var m = new Image(); m.onload = function () { P.dim[IMG + x] = m.naturalWidth / m.naturalHeight; ok(); }; m.onerror = ok; m.src = IMG + x; }); setTimeout(go, 6000);
}
var RI = $$('#reel img'), RB = $$('#reel .bgr'), CAP = $('#cap');
function drawReel() {
  var t = Math.min(P.t, P.dur - .01), i = Math.floor(t / SEC), u = t - i * SEC, X0 = 1.1, a = P.sl[i], b = u > SEC - X0 ? P.sl[i + 1] : null, slot = i % 2;
  function put(k, s, lt, al) {
    if (!s) { RI[k].style.opacity = RB[k].style.opacity = 0; return; }
    if (P.shown[k] !== s.v) { P.shown[k] = s.v; RI[k].src = s.src; var ra = (P.dim[s.src] || 1.7) / (innerWidth / innerHeight), tall = ra < .65 || ra > 1.55; RI[k].className = tall ? 'tall' : ''; RB[k].style.backgroundImage = tall ? 'url("' + s.src + '")' : 'none'; }
    var q = lt / (SEC + X0), d = s.v % 4, z = s.one ? [1.02, 1.34, 1.2][s.v % 3] + q * .09 : d % 2 ? 1.14 - q * .1 : 1.03 + q * .11, x = (d < 2 ? 1 : -1) * (q - .5) * 2.2 + (s.one ? [0, -7, 6][s.v % 3] : 0), y = (d === 1 || d === 2 ? 1 : -1) * (q - .5) * 1.4; if (RM) { z = 1.02; x = y = 0; } if (RI[k].className) { z = 1 + q * .05; x = y = 0; }
    RI[k].style.transform = 'translate(' + x + '%,' + y + '%) scale(' + z + ')'; RI[k].style.opacity = al; RB[k].style.opacity = al; RI[k].style.zIndex = RB[k].style.zIndex = 0;
  }
  var f = b ? (u - (SEC - X0)) / X0 : 0; put(slot, a, u + (i ? X0 : 0), i === 0 ? Math.min(1, u / .8) : slot ? 1 : 1 - f); put(1 - slot, b, b ? u - (SEC - X0) : 0, slot ? 1 : f); if (slot && b) { RI[1].style.opacity = RB[1].style.opacity = 1 - f; RI[0].style.opacity = 1; }
  var end = clamp((P.dur - P.t) / .9, 0, 1); $('#reel').style.opacity = end;
  var o = P.o, c = i === 0 ? o.title : o.captions ? o.captions[i] || '' : i === 1 ? o.desc : '', ca = Math.min(clamp((u - .5) / .6, 0, 1), clamp((SEC - .5 - u) / .5, 0, 1)); if (CAP.textContent !== c) { CAP.textContent = c; CAP.className = i === 0 ? 't' : ''; } CAP.style.opacity = ca;
}
function tickP(n) {
  if (!P.on) return; P.raf = requestAnimationFrame(tickP); var dt = P.last ? Math.min(.1, (n - P.last) / 1000) : 0; P.last = n;
  if (P.mode === 'video') P.t = vid.currentTime || 0; else if (P.sl && P.dim) { if (P.playing && !P.drag) P.t += dt; drawReel(); if (P.playing && P.t >= P.dur) endP(); }
  if (!P.drag && P.dur) { var f = P.t / P.dur * 1000; seek.value = f; seek.style.setProperty('--p', f / 10 + '%'); } $('#left').textContent = fmt((P.dur || 0) - P.t);
  if (P.dur && n - P.saved > 2500) { P.saved = n; keepP(); }
}
function keepP() { if (P.o && P.dur && !P.ended) { DB.prog[P.o.id] = clamp(P.t / P.dur, 0, 1); save(); } }
function toggleP() { if (P.ended) return replayP(); if (pl.classList.contains('load') && P.mode !== 'video') return; if (P.mode === 'video') { if (vid.paused) vid.play().catch(function () { }); else vid.pause(); } else P.playing = !P.playing; btns(); wakeP(); }
function seekP(t) { t = clamp(t, 0, (P.dur || 1) - .05); P.t = t; if (P.mode === 'video') try { vid.currentTime = t; } catch (e) { } if (P.ended) { P.ended = false; clearTimeout(P.endT); $('#pend').hidden = true; if (P.mode === 'video') vid.play().catch(function () { }); else P.playing = true; btns(); } wakeP(); }
function replayP() { P.ended = true; seekP(0); }
function btns() { $$('[data-a=play]', pl).forEach(function (b) { b.innerHTML = ic(P.playing ? 'pause' : 'play'); }); }
function wakeP() { pl.classList.remove('quiet'); clearTimeout(P.idle); P.idle = setTimeout(function () { if (P.playing && !P.drag) pl.classList.add('quiet'); }, 3000); }
function endP() {
  if (P.ended) return; P.ended = true; P.playing = false; DB.prog[P.o.id] = 0; delete DB.prog[P.o.id]; save(); btns(); pl.classList.add('quiet'); var o = P.next && LIB[P.next], e = $('#pend');
  e.innerHTML = '<div class="nx">' + (o ? '<small>' + (o.kind === 'special' ? 'Up next: a special' : 'Next episode') + '</small><h2>' + esc(o.title) + '</h2><div class="im">' + img(o) + '</div>' : '<small>You watched</small><h2>' + esc(P.o.title) + '</h2>') + '<div class="btns">' + (o ? '<button class="btn cd" data-n>' + ic('play') + 'Play next</button>' : '') + '<button class="btn alt" data-r>' + ic('replay') + 'Replay</button>' + (o ? '' : '<button class="btn" data-b>Back to browse</button>') + '</div></div>'; e.hidden = false; pl.style.cursor = 'auto';
  var a = $('[data-n]', e); if (a) { a.onclick = nextP; P.endT = setTimeout(nextP, 6000); a.focus(); } $('[data-r]', e).onclick = replayP; if ($('[data-b]', e)) $('[data-b]', e).onclick = back;
}
function nextP() { clearTimeout(P.endT); if (!P.next || !P.on) return; if (P.next === 'newyear') { P.after = true; back(); setTimeout(function () { special(0); }, 260); return; } keepP(); startP(P.next); }
function stopP() { keepP(); P.on = false; P.playing = false; P.tk = null; P.sl = null; clearTimeout(P.endT); clearTimeout(P.idle); cancelAnimationFrame(P.raf); vid.pause(); vid.removeAttribute('src'); vid.load(); vid.onerror = null; document.body.classList.remove('watch'); if (document.fullscreenElement) document.exitFullscreen().catch(function () { }); Music.hold(false); if (!$('#app').hidden) { var y = scrollY; render(); scrollTo(0, y); } }
var FS = pl.requestFullscreen || pl.webkitRequestFullscreen;
function full() { if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else if (FS) { var q = FS.call(pl); if (q && q.catch) q.catch(function () { }); } else if (P.mode === 'video' && vid.webkitEnterFullscreen) try { vid.webkitEnterFullscreen(); } catch (e) { } else toast('Turn your phone sideways for full screen'); }
function volUI() { var v = P.mode === 'video' || (P.o && P.o.video) ? (vid.muted ? 0 : vid.volume) : Music.vol(); vol.value = v * 100; vol.style.setProperty('--p', v * 100 + '%'); $('[data-a=mute]', pl).innerHTML = ic(v ? 'vol' : 'mute'); }
vol.oninput = function () { var v = vol.value / 100; if (P.mode === 'video') { vid.muted = P.muted = !v; if (v) vid.volume = v; } else Music.vol(v); volUI(); wakeP(); };
$$('[data-a]', pl).forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); var a = b.dataset.a; if (a === 'play') toggleP(); if (a === 'rew') seekP(P.t - 10); if (a === 'fwd') seekP(P.t + 10); if (a === 'replay') replayP(); if (a === 'next') nextP(); if (a === 'full') full(); if (a === 'mute') { if (P.mode === 'video') vid.muted = P.muted = !vid.muted; else Music.mute(); volUI(); } wakeP(); }; });
$('#pback').onclick = back; seek.oninput = function () { P.drag = true; P.t = seek.value / 1000 * (P.dur || 0); seek.style.setProperty('--p', seek.value / 10 + '%'); wakeP(); }; seek.onchange = function () { P.drag = false; seekP(seek.value / 1000 * (P.dur || 0)); };
$('#stage').addEventListener('click', function () { if (matchMedia('(hover:hover)').matches) toggleP(); else if (pl.classList.contains('quiet')) wakeP(); else pl.classList.add('quiet'); }); pl.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') wakeP(); }); $('#stage').addEventListener('dblclick', full);

/* =====================================================================
   NEW YEAR SPECIAL + END CREDITS (one timeline)
   ===================================================================== */
var CREDITS = 41, SP = {}, sp = $('#special'), sg = $('#spC').getContext('2d'), cg = $('#spF').getContext('2d');
var CUES = (function () {
  var N = X.newYear, q = [[.3, 2.9, 'pre', 'A New Year special<b>OUR STORY</b>']], i; for (i = 10; i > 0; i--) q.push([3.2 + (10 - i), 4.19 + (10 - i), 'cnt', i]);
  q.push([13.3, 19, 'y27', '2027']); N.lines.forEach(function (l, i) { q.push([19.8 + i * 3.4, 22.6 + i * 3.4, 'say', esc(l)]); }); q.push([31.5, 40, 'fin', esc(N.finale)]);
  var P2 = function (p, n) { return '<div>' + pic(p) + '<b>' + esc(n) + '</b></div>'; };
  q.push([CREDITS + 1, CREDITS + 6, 'cr', '<small>STARRING</small><div class="cast">' + P2('her', HER) + P2('me', ME) + '</div>']);
  q.push([CREDITS + 7, CREDITS + 12.5, 'cr', '<dl>' + X.credits.map(function (c) { return '<div><dt>' + esc(c[0]) + '</dt><dd>' + esc(c[1]) + '</dd></div>'; }).join('') + '</dl>']);
  q.push([CREDITS + 13.4, CREDITS + 16.4, 'cr', '<b>PRODUCED WITH LOVE</b>']); q.push([CREDITS + 17.2, CREDITS + 20.4, 'cr', '<b class="lg">OUR STORY</b>']); q.push([CREDITS + 21.2, CREDITS + 25.5, 'cr', '<small>TO BE CONTINUED</small><b>SEASON 2027 — COMING SOON.</b>']); return q;
})(), ENDS = CREDITS + 27.5;
function special(at) {
  Music.hold(false); Music.start(); if (sp.hidden) { open(sp, function () { SP.on = false; cancelAnimationFrame(SP.raf); $('#sptext').innerHTML = ''; $('#sphoto').className = ''; document.body.classList.remove('watch'); }, 'special'); document.body.classList.add('watch'); }
  cancelAnimationFrame(SP.raf); $('#sptext').innerHTML = ''; $('#sphoto').className = ''; $('#sphoto').style.backgroundImage = 'url("' + IMG + X.newYear.photo + '")'; $('#sphoto').style.backgroundPosition = X.newYear.focus || '50% 50%'; $('#spctl').style.display = '';
  SP = { on: true, t: at || 0, last: 0, on2: {}, sparks: [], rock: [], conf: [], fire: 0, flash: 0 }; var c = sg.canvas; SP.D = Math.min(devicePixelRatio || 1, 1.5); c.width = innerWidth * SP.D; c.height = innerHeight * SP.D; cg.canvas.width = c.width; cg.canvas.height = c.height; SP.raf = requestAnimationFrame(tickS);
}
function jump() { var a = [13.2, 31.4, CREDITS, ENDS].filter(function (x) { return x > SP.t + .3; })[0]; if (a) { SP.t = a; $('#sptext').innerHTML = ''; SP.on2 = {}; } }
$('#spskip').onclick = jump; $('#spclose').onclick = back; addEventListener('resize', function () { if (SP.on) { sg.canvas.width = innerWidth * SP.D; sg.canvas.height = innerHeight * SP.D; cg.canvas.width = sg.canvas.width; cg.canvas.height = sg.canvas.height; } });
var FC = [[255, 206, 110], [255, 236, 190], [255, 70, 90], [255, 150, 90], [255, 190, 200]];
function boom(x, y, r, big) { var c = FC[Math.random() * FC.length | 0], n = (big ? 130 : 70) * (RM ? .4 : 1), ring = Math.random() < .25; for (var i = 0; i < n; i++) { var u = Math.random() * 2 - 1, a = Math.random() * 6.283, s = ring ? 1 : Math.sqrt(1 - u * u), v = r * 2.1; SP.sparks.push({ x: x, y: y, vx: Math.cos(a) * s * v, vy: Math.sin(a) * s * v * (ring ? .45 : 1), l: 1.5 + Math.random() * .7, m: 2, c: i % 5 ? c : FC[1] }); } SP.glow = [x, y, r * 2.2, 1, c]; }
function tickS(n) {
  if (!SP.on) return; SP.raf = requestAnimationFrame(tickS); var dt = SP.last ? Math.min(.05, (n - SP.last) / 1000) : 0; SP.last = n; if (document.hidden) return; SP.t += dt; var t = SP.t, g = sg, W = g.canvas.width, H = g.canvas.height, U = Math.min(W, H * 1.2), i, tx = $('#sptext');
  CUES.forEach(function (c, i) { var on = t >= c[0] && t < c[1], e = SP.on2[i]; if (on && !e) { e = document.createElement('div'); e.className = c[2]; e.innerHTML = c[3]; tx.appendChild(e); SP.on2[i] = e; } else if (!on && e && e !== 1) { e.classList.add('bye'); setTimeout(function () { e.remove(); }, 750); SP.on2[i] = t < c[0] ? 0 : 1; } });
  var ph = $('#sphoto'), show = t > 30 && t < CREDITS - .8; if (show !== (ph.className === 'on')) ph.className = show ? 'on' : '';
  if (t >= ENDS && !SP.done) { SP.done = 1; var e = document.createElement('div'); e.className = 'cr spend'; e.innerHTML = '<div class="btns"><button class="btn" data-r>' + ic('replay') + 'Watch again</button><button class="btn alt" data-b>Back to browse</button></div>'; tx.innerHTML = ''; tx.appendChild(e); $('[data-r]', e).onclick = function () { special(0); }; $('[data-b]', e).onclick = back; $('#spctl').style.display = 'none'; }
  /* countdown dial */
  g.globalCompositeOperation = 'source-over';
  if (t < 13.2) { cg.clearRect(0, 0, W, H); g.clearRect(0, 0, W, H); if (t > 3.2) { var f = (t - 3.2) % 1, k = Math.floor(t - 3.2), R = Math.min(W, H) * .43; g.save(); g.translate(W / 2, H / 2); var gr = g.createRadialGradient(0, 0, 0, 0, 0, R * 1.9); gr.addColorStop(0, 'rgba(150,14,30,' + (.2 + k * .05) + ')'); gr.addColorStop(1, 'rgba(60,0,10,0)'); g.fillStyle = gr; g.fillRect(-W / 2, -H / 2, W, H); g.lineWidth = 2 * SP.D; g.strokeStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.arc(0, 0, R, 0, 6.283); g.stroke(); g.strokeStyle = k > 6 ? '#ffd27a' : '#e21b2c'; g.lineWidth = 6 * SP.D; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, R, -1.571, -1.571 + f * 6.283); g.stroke(); for (i = 0; i < 60; i++) { var a = i / 60 * 6.283 - 1.571, l = i % 5 ? .02 : .05; g.strokeStyle = 'rgba(255,255,255,' + (i / 60 < f ? .7 : .18) + ')'; g.lineWidth = 2 * SP.D; g.beginPath(); g.moveTo(Math.cos(a) * R * 1.05, Math.sin(a) * R * 1.05); g.lineTo(Math.cos(a) * R * (1.05 + l), Math.sin(a) * R * (1.05 + l)); g.stroke(); } g.restore(); } return; }
  if (!SP.hit && t < 19) { SP.hit = 1; SP.flash = 1; for (i = 0; i < 6; i++) boom(W * (.1 + i * .16), H * (.2 + (i % 3) * .13), U * .2, 1); for (i = 0; i < (RM ? 50 : 190); i++) SP.conf.push({ x: Math.random() * W, y: -Math.random() * H * 1.1, vx: (Math.random() - .5) * 40, vy: (70 + Math.random() * 120) * SP.D, r: Math.random() * 6, w: (4 + Math.random() * 6) * SP.D, c: ['#ffd27a', '#fff0c0', '#d99a35', '#e21b2c'][i % 9 === 0 ? 3 : i % 3], s: 1 + Math.random() * 3 }); }
  /* fading trails */
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,' + (1 - Math.exp(-dt * 5.5)) + ')'; g.fillRect(0, 0, W, H); if (t > CREDITS) { cg.clearRect(0, 0, W, H); SP.sparks.length = SP.conf.length = 0; if (t > CREDITS + .9) { g.clearRect(0, 0, W, H); return; } return; }
  SP.fire -= dt; if (SP.fire < 0 && t < CREDITS - 1.5) { SP.fire = RM ? 1.6 : t < 19 ? .28 : t > 31 && t < 37 ? .42 : .85; var bx = t > 31 ? (Math.random() < .5 ? Math.random() * .3 : .7 + Math.random() * .3) : Math.random(); boom(W * bx, H * (.1 + Math.random() * .36), U * (.09 + Math.random() * .13)); }
  g.globalCompositeOperation = 'lighter'; if (SP.glow && SP.glow[3] > 0) { var q = SP.glow; q[3] -= dt * 2; g.globalAlpha = Math.max(0, q[3]) * .1; gr = g.createRadialGradient(q[0], q[1], 0, q[0], q[1], q[2]); gr.addColorStop(0, 'rgb(' + q[4] + ')'); gr.addColorStop(1, 'rgba(' + q[4] + ',0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  g.lineCap = 'round'; var dr = Math.exp(-2.1 * dt); for (i = SP.sparks.length - 1; i >= 0; i--) { var s = SP.sparks[i]; s.l -= dt; if (s.l <= 0) { SP.sparks[i] = SP.sparks[SP.sparks.length - 1]; SP.sparks.pop(); continue; } var ox = s.x, oy = s.y; s.vx *= dr; s.vy = s.vy * dr + 46 * SP.D * dt; s.x += s.vx * dt; s.y += s.vy * dt; g.globalAlpha = Math.min(1, s.l) * (s.l < .8 && Math.random() < .4 ? .2 : 1); g.strokeStyle = 'rgb(' + s.c + ')'; g.lineWidth = 2 * SP.D * Math.min(1, .4 + s.l * .5); g.beginPath(); g.moveTo(ox, oy); g.lineTo(s.x + .1, s.y); g.stroke(); }
  cg.clearRect(0, 0, W, H); cg.globalAlpha = t > 28 ? Math.max(0, 1 - (t - 28) / 3) : 1; if (t < 31) SP.conf.forEach(function (c) { c.y += c.vy * dt; c.x += (c.vx + Math.sin(t * c.s + c.r) * 40) * dt; c.r += c.s * dt; if (c.y > H + 20 && t < 24) c.y = -20; cg.save(); cg.translate(c.x, c.y); cg.rotate(c.r); cg.scale(1, Math.cos(t * c.s * 2 + c.r)); cg.fillStyle = c.c; cg.fillRect(-c.w / 2, -c.w, c.w, c.w * 2); cg.restore(); }); g.globalCompositeOperation = 'source-over';
  g.globalAlpha = 1; if (SP.flash > 0) { SP.flash -= dt * 1.5; if (!RM) { g.fillStyle = 'rgba(255,244,214,' + Math.max(0, SP.flash) * .9 + ')'; g.fillRect(0, 0, W, H); } }
}

/* =====================================================================
   MUSIC: one audio element that keeps playing across every page
   ===================================================================== */
var Music = (function () {
  var a = $('#song'), el = $('#music'), M = X.music, T = M, started = false, wanted = true, held = false, fixed, v = .7, last = .7, ui = {};
  function use(t) { T = t; a.src = MUS + t.file; if (ui.b) names(); }
  use(M); a.addEventListener('error', function () { if (T !== M.placeholder && M.placeholder) { use(M.placeholder); if (started && wanted) go(); } });
  /* find out early whether our-song.mp3 is there, so the first tap plays the right file */
  if (/^http/.test(location.protocol) && window.fetch) fetch(MUS + M.file, { method: 'HEAD' }).then(function (r) { if (!r.ok && T === M && M.placeholder) use(M.placeholder); }).catch(function () { });
  a.volume = .3; fixed = Math.abs(a.volume - .3) > .01; a.volume = v;   /* iPhones only allow the side buttons to change volume */
  function go() { if (held) return; var p = a.play(); if (p && p.catch) p.catch(function () { state(); }); }
  function names() { ui.b.textContent = T.title; ui.s.textContent = T.artist || (ME + ' & ' + HER); if ('mediaSession' in navigator && window.MediaMetadata) try { navigator.mediaSession.metadata = new MediaMetadata({ title: T.title, artist: T.artist || 'Our Story', artwork: [{ src: new URL(IMG + M.cover, location.href).href }] }); } catch (e) { } }
  function state() { var p = !a.paused; el.classList.toggle('playing', p); el.classList.toggle('ask', !p && wanted && !held); if (ui.pp) { ui.pp.innerHTML = ic(p ? 'pause' : 'play'); ui.pp.setAttribute('aria-label', p ? 'Pause music' : 'Play music'); } }
  ['play', 'pause', 'playing'].forEach(function (e) { a.addEventListener(e, state); });
  function build() {
    var bars = '', i; for (i = 0; i < 46; i++) bars += '<i style="--h:' + (.28 + .72 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .53 + 1))).toFixed(2) + '"></i>';
    el.innerHTML = '<button class="sm exp" aria-label="Close player">' + ic('down') + '</button><button class="who" aria-label="Open music player"><img src="' + IMG + esc(M.cover) + '" alt=""><div><b></b><span></span></div></button><div class="mid"><button class="pp"></button><div class="wave" aria-hidden="true">' + bars + '</div><div class="mt"><span>0:00</span><input type="range" min="0" max="1000" value="0" aria-label="Song position"><span>0:00</span></div></div><div class="end"><button class="sm mu" aria-label="Mute music"></button><input type="range" min="0" max="100" aria-label="Music volume"><button class="sm col" aria-label="Shrink player">' + ic('down') + '</button></div><div class="bar"><i></i></div>';
    ui = { b: $('.who b', el), s: $('.who span', el), pp: $('.pp', el), w: $('.wave', el), wi: $$('.wave i', el), t: $$('.mt span', el), sk: $('.mt input', el), mu: $('.mu', el), vo: $('.end input', el), col: $('.col', el), bar: $('.bar i', el) };
    if (fixed) ui.vo.style.display = 'none';
    ui.pp.onclick = function () { if (a.paused) { wanted = started = true; go(); } else { wanted = false; a.pause(); } state(); };
    $('.who', el).onclick = function () { if (mobile()) { if (!el.classList.contains('open')) { el.classList.add('open'); document.body.classList.add('lock'); } } else { el.classList.remove('mini'); space(); } };
    $('.exp', el).onclick = function () { el.classList.remove('open'); if (!stack.length) document.body.classList.remove('lock'); };
    ui.col.onclick = function () { el.classList.toggle('mini'); ui.col.innerHTML = ic(el.classList.contains('mini') ? 'full' : 'down'); ui.col.setAttribute('aria-label', el.classList.contains('mini') ? 'Expand player' : 'Shrink player'); space(); };
    ui.w.onclick = function (e) { var r = ui.w.getBoundingClientRect(); if (a.duration) a.currentTime = (e.clientX - r.left) / r.width * a.duration; }; ui.sk.oninput = function () { if (a.duration) a.currentTime = ui.sk.value / 1000 * a.duration; }; ui.vo.oninput = function () { api.vol(ui.vo.value / 100); }; ui.mu.onclick = function () { api.mute(); }; names(); volu(); state(); time();
  }
  function volu() { var x = a.muted ? 0 : v; if (!ui.vo) return; ui.vo.value = x * 100; ui.vo.style.setProperty('--p', x * 100 + '%'); ui.mu.innerHTML = ic(x ? 'vol' : 'mute'); }
  function time() { if (!ui.sk) return; var d = a.duration || 0, f = d ? a.currentTime / d : 0; ui.sk.value = f * 1000; ui.sk.style.setProperty('--p', f * 100 + '%'); ui.t[0].textContent = fmt(a.currentTime); ui.t[1].textContent = fmt(d); ui.bar.style.width = f * 100 + '%'; ui.wi.forEach(function (b, i) { b.className = i / 46 < f ? 'on' : ''; }); } a.addEventListener('timeupdate', time); a.addEventListener('loadedmetadata', time);
  function space() { document.documentElement.style.setProperty('--mus', el.hidden || el.classList.contains('mini') ? '0px' : mobile() ? '64px' : '76px'); } addEventListener('resize', space);
  var api = {
    start: function () { started = true; if (wanted && a.paused) go(); }, show: function () { if (!ui.b) build(); el.hidden = false; space(); state(); },
    hold: function (h) { if (h === held) return; held = h; if (h) a.pause(); else if (started && wanted) go(); state(); }, vol: function (n) { if (n === undefined) return a.muted ? 0 : v; v = n; a.muted = !n; if (n) last = n; a.volume = n; volu(); return n; }, mute: function () { if (a.muted || !v) { a.muted = false; v = v || last; a.volume = v; } else a.muted = true; volu(); }
  }; return api;
})();

/* ---------- keyboard ---------- */
addEventListener('keydown', function (e) {
  var top = stack.length && stack[stack.length - 1], n = top && top.name, k = e.key; if (k === 'Escape' && $('#music').classList.contains('open')) return $('.exp', $('#music')).click(); if (k === 'Escape' && top) { e.preventDefault(); return back(); }
  if (n === 'viewer') { if (k === 'ArrowLeft' && $('.av')) $('#viewer').go(-1); if (k === 'ArrowRight' && $('.av')) $('#viewer').go(1); }
  if (n === 'player') { if (P.ended && (k === 'Enter' || k === ' ')) return; var h = { ' ': toggleP, k: toggleP, ArrowLeft: function () { seekP(P.t - 10); }, ArrowRight: function () { seekP(P.t + 10); }, f: full, m: function () { $('[data-a=mute]', pl).click(); }, n: nextP }[k]; if (h && !(e.target.type === 'range' && /Arrow/.test(k))) { e.preventDefault(); h(); } }
  /* keep Tab inside the open window */
  if (k === 'Tab' && top) { var f = $$('button,a,input,select', top.el).filter(function (x) { return x.offsetParent !== null; }); if (f.length) { if (e.shiftKey && (document.activeElement === f[0] || !top.el.contains(document.activeElement))) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (document.activeElement === f[f.length - 1] || !top.el.contains(document.activeElement))) { e.preventDefault(); f[0].focus(); } } }
});

/* ---------- begin ---------- */
if (history.state && history.state.o) history.replaceState(null, '');
var begun = false; function begin() { if (begun) return; begun = true; ['me', 'her'].forEach(function (p) { new Image().src = IMG + X.profiles[p].image; }); new Image().src = IMG + X.featured.image; intro(function () { loading(900, profiles); }); }
if (document.fonts && document.fonts.load) document.fonts.load('60px "Bebas Neue"').then(begin, begin); setTimeout(begin, 1500);
})();
