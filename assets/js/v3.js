(function () {
'use strict';
if (window.__pc3Booted) return;
window.__pc3Booted = true;
document.documentElement.classList.add('pc2-js');
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var $ = function (s, c) { return (c || document).querySelector(s); };
var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
var clamp01 = function (v) { return Math.min(1, Math.max(0, v)); };
var hd = $('[data-hd]'), mn = $('#mn3'), mb = $('.hd3-menu'), mbt = mb && $('.hd3-menu-t', mb), lastFocus = null;
var FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';
function menuOpen() { return !!mn && mn.classList.contains('open'); }
function setMenu(open) {
if (!mn || !mb || menuOpen() === open) return;
document.body.classList.toggle('menu-open', open);
mn.classList.toggle('open', open);
mn.setAttribute('aria-hidden', String(!open));
if (open) mn.removeAttribute('inert'); else mn.setAttribute('inert', '');
mb.setAttribute('aria-expanded', String(open));
if (mbt) mbt.textContent = open ? 'Close' : 'Menu';
document.body.style.overflow = open ? 'hidden' : '';
$$('.mn3-big > a, .mn3-r > a, .mn3-side > div', mn).forEach(function (a, i) { a.style.transitionDelay = open && !reduce ? (0.25 + i * 0.045) + 's' : '0s'; });
if (open) {
lastFocus = document.activeElement;
if (hd) hd.classList.remove('hd3--hide');
var first = $('.mn3-big a', mn); if (first) first.focus({ preventScroll: true });
} else if (lastFocus && lastFocus.focus) {
lastFocus.focus({ preventScroll: true });
}
}
if (mn && mb) {
mb.addEventListener('click', function () { setMenu(!menuOpen()); });
mn.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
$$('.mn3-x', mn).forEach(function (b) {
b.addEventListener('click', function () {
var g = b.closest('.mn3-g'), open = !g.classList.contains('open');
$$('.mn3-g.open', mn).forEach(function (o) { if (o !== g) { o.classList.remove('open'); $('.mn3-x', o).setAttribute('aria-expanded', 'false'); } });
g.classList.toggle('open', open);
b.setAttribute('aria-expanded', String(open));
});
});
document.addEventListener('keydown', function (e) {
if (!menuOpen()) return;
if (e.key === 'Escape') { setMenu(false); return; }
if (e.key !== 'Tab') return;
var f = [mb].concat($$(FOCUSABLE, mn).filter(function (el) { return el.offsetParent !== null; }));
var first = f[0], last = f[f.length - 1];
if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
var wide = window.matchMedia('(min-width: 1241px)');
var onWide = function (m) { if (m.matches) setMenu(false); };
if (wide.addEventListener) wide.addEventListener('change', onWide); else if (wide.addListener) wide.addListener(onWide);
}
var hv = $('[data-hero-video]'), vt = $('.hero3-vt');
var saveData = navigator.connection && navigator.connection.saveData;
if (hv && !reduce && !saveData) {
$$('source[data-src]', hv).forEach(function (s) { s.src = s.getAttribute('data-src'); });
hv.load();
hv.addEventListener('playing', function () { hv.classList.add('is-playing'); }, { once: true });
var pr = hv.play(); if (pr && pr.catch) pr.catch(function () {});
var userPaused = false;
if (vt) {
vt.hidden = false;
vt.addEventListener('click', function () {
userPaused = !hv.paused;
if (userPaused) hv.pause(); else hv.play();
vt.classList.toggle('is-paused', userPaused);
vt.setAttribute('aria-label', userPaused ? 'Play background video' : 'Pause background video');
});
}
if ('IntersectionObserver' in window) {
new IntersectionObserver(function (es) {
es.forEach(function (e) {
if (!e.isIntersecting) hv.pause();
else if (!userPaused) { var r = hv.play(); if (r && r.catch) r.catch(function () {}); }
});
}).observe(hv.closest('section') || hv);
}
}
$$('[data-anim], .rv').forEach(function (el) { el.classList.add('on'); });
var motion = 'IntersectionObserver' in window && !reduce;
var revealed = [], pending = [];
if (motion) {
document.addEventListener('transitionend', function (e) {
var t = e.target;
if (e.propertyName === 'transform' && t.classList.contains('vx-in') && t.classList.contains('vx-pre')) { t.classList.remove('vx-pre', 'vx-in'); t.style.transitionDelay = ''; }
if (e.propertyName === 'clip-path' && t.classList.contains('vx-in')) t.classList.remove('vx-clip', 'vx-clip-l', 'vx-in');
});
}
function reveal(sel, stagger) {
if (!motion) return;
var vh = window.innerHeight;
var list = $$(sel).filter(function (el) { return revealed.indexOf(el) < 0 && el.getBoundingClientRect().top > vh * 0.92; });
if (!list.length) return;
list.forEach(function (el) { revealed.push(el); pending.push({ el: el }); el.classList.add('vx-pre'); });
var io = new IntersectionObserver(function (es) {
es.forEach(function (e) {
if (!e.isIntersecting) return;
io.unobserve(e.target);
var sib = e.target.parentElement ? [].indexOf.call(e.target.parentElement.children, e.target) : 0;
e.target.style.transitionDelay = (stagger * Math.min(sib, 6)) + 's';
e.target.classList.add('vx-in');
});
}, { rootMargin: '0px 0px -10% 0px' });
list.forEach(function (el) { io.observe(el); });
}
function clip(sel, fromLeft) {
if (!motion) return;
var vh = window.innerHeight;
$$(sel).forEach(function (el) {
if (el.getBoundingClientRect().top <= vh * 0.92 || !el.parentElement || el.classList.contains('vx-clip')) return;
el.classList.add(fromLeft ? 'vx-clip-l' : 'vx-clip'); pending.push({ el: el });
var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); el.classList.add('vx-in'); } }, { rootMargin: '0px 0px -12% 0px' });
io.observe(el.parentElement);
});
}
reveal('.hdr3 > div > *, .hdr3 > p, .ap3-txt > *, .fq3-side > *, .ct3-in > div:first-child > *, .fc3-in > *, .cl3-in > *, ' +
'.rv3-q > *, .process-sticky > *, .head-row > div > *, .head-row > p, .prose > *, .pp3 > div > *, .lgl3-prose > *, ' +
'.sv3-foot, .ft4-top > .ft4-card, .ft4-col', 0.07);
reveal('.as5-track, .tl3-i, .ac4, .pc3 > .pc3-i, .wy3 > li, .sp3-i, .acc-i, .card, .blog-card, .side-card, .checklist li, .ap3-vals li, ' +
'.pg3 > *, .grid-2 > *, .grid-3 > *, .grid-4 > *', 0.08);
clip('.ap3-fig', true);
clip('.rv3-clip, .sp3-media, .ct3-form, .pc3 .pc3-m, .ac4-m, .map, .intro-photos .photo, .split .photo, .gallery .photo');
var sweepT = null;
function sweep() {
var vh = window.innerHeight;
pending = pending.filter(function (it) {
var c = it.el.classList;
if (c.contains('vx-in') || (!c.contains('vx-pre') && !c.contains('vx-clip') && !c.contains('vx-clip-l'))) return false;
if (it.el.getBoundingClientRect().top < vh * 0.9) { c.add('vx-in'); return false; }
return true;
});
}
if (motion) window.addEventListener('scroll', function () { clearTimeout(sweepT); sweepT = setTimeout(sweep, 180); }, { passive: true });
var scrubs = [];
function scrub(el, box, fn, startFrac, endFrac) { if (motion && el) scrubs.push({ el: el, box: box || el, fn: fn, s: startFrac == null ? 1 : startFrac, e: endFrac == null ? 0 : endFrac, top: 0, h: 0 }); }
function absTop(n) { var t = 0; while (n) { t += n.offsetTop || 0; n = n.offsetParent; } return t; }
function measureScrubs() { scrubs.forEach(function (s) { s.top = absTop(s.box); s.h = s.box.offsetHeight; }); }
var desk = function () { return window.innerWidth > 980; };
$$('.hero3').forEach(function (h) {
scrub($('.hero3-media', h), h, function (p) { return { translate: '0 ' + (12 * p).toFixed(2) + '%' }; }, 0, 0);
scrub($('.hero3-in', h), h, function (p) { return { translate: '0 ' + (-70 * p).toFixed(1) + 'px', opacity: (1 - 0.65 * p).toFixed(3) }; }, 0, 0);
});
$$('.ct3-media img, .pr3-bg img').forEach(function (img) {
scrub(img, img.closest('section'), function (p) { return { transform: 'translateY(' + (-7 + 14 * p).toFixed(2) + '%) scale(1.12)' }; });
});
$$('.ap3-fig').forEach(function (f) { scrub(f, f, function (p) { return { scale: desk() ? (0.92 + 0.08 * p).toFixed(4) : '' }; }, 0.95, 0.4); });
$$('.pc3 > .pc3-i:nth-child(3n+2)').forEach(function (c) {
scrub(c, c.parentElement, function (p) { return { translate: desk() ? '0 ' + (80 * p * p).toFixed(1) + 'px' : '' }; }, 0.85, 0);
});
measureScrubs();
window.addEventListener('resize', measureScrubs);
window.addEventListener('load', measureScrubs);
function count(el) {
var to = +el.getAttribute('data-count'), from = +(el.getAttribute('data-from') || 0), t0 = null, d = 1700;
function step(ts) {
if (!t0) t0 = ts;
var k = Math.min(1, (ts - t0) / d); k = 1 - Math.pow(1 - k, 4);
el.textContent = Math.round(from + (to - from) * k);
if (k < 1) requestAnimationFrame(step);
}
requestAnimationFrame(step);
}
if ('IntersectionObserver' in window && !reduce) {
var co = new IntersectionObserver(function (es) {
es.forEach(function (en) { if (en.isIntersecting) { count(en.target); co.unobserve(en.target); } });
}, { threshold: 0.6 });
$$('[data-count]').forEach(function (el) { co.observe(el); });
}
var par = $$('[data-parallax]');
var lines = $$('[data-progress]').map(function (l) { var w = l.closest('.sp3'); var m = $('.sp3-media', w);
return { el: l, wrap: $('.sp3-list', w) || w, steps: $$('.sp3-i', w), imgs: m ? $$('img', m) : [], cap: m && $('.sp3-cap', m), cur: 0 }; });
var prog = $('.hd3-prog');
var fl = $('.fl3'), hero = $('.hero3, .ph3');
var flHide = $$('.ct3, .ft3, form.form');   // the pill hides wherever an estimate form, the estimate section or the footer is on screen
var lastY = window.scrollY;
function frame() {
var y = window.scrollY, vh = window.innerHeight, w = [];
if (hd) {
var solid = y > 80, hide = y > 420 && y > lastY + 2 && !menuOpen() && !hd.contains(document.activeElement);
var show = y < lastY - 2 || y <= 420;
w.push(function () { hd.classList.toggle('hd3--solid', solid); if (hide) hd.classList.add('hd3--hide'); else if (show) hd.classList.remove('hd3--hide'); });
}
if (fl) {
var past = hero ? hero.getBoundingClientRect().bottom < vh * 0.35 : y > vh;
var nearEnd = flHide.some(function (el) { var r = el.getBoundingClientRect(); return r.top < vh * 0.92 && r.bottom > 0; });
w.push(function () { fl.classList.toggle('on', past && !nearEnd && !menuOpen()); });
}
lastY = y;
if (prog) { var dh = document.documentElement.scrollHeight - vh, sp = dh > 0 ? Math.min(1, y / dh) : 0; w.push(function () { prog.style.transform = 'scaleX(' + sp.toFixed(4) + ')'; }); }
scrubs.forEach(function (sc) {
var a = sc.top - vh * sc.s, b2 = sc.top + sc.h - vh * sc.e;
if (y < a - vh || y > b2 + vh) return;
var st = sc.fn(Math.max(0, Math.min(1, (y - a) / Math.max(1, b2 - a))));
w.push(function () { for (var k in st) sc.el.style[k] = st[k]; });
});
lines.forEach(function (L) {
var wr = L.wrap.getBoundingClientRect();
if (wr.bottom < -vh || wr.top > vh * 2) return;
var mark = vh * 0.6, lp = reduce ? 1 : clamp01((mark - wr.top) / wr.height);
var on = L.steps.map(function (s) { return reduce || s.getBoundingClientRect().top + 30 < mark; });
var idx = Math.max(0, on.lastIndexOf(true));
w.push(function () {
L.el.style.setProperty('--p', (lp * 100).toFixed(2) + '%');
L.steps.forEach(function (s, i) { s.classList.toggle('on', on[i]); s.classList.toggle('is-cur', i === idx && on[i]); });
if (L.imgs.length && idx !== L.cur && L.imgs[idx]) {
L.imgs[L.cur].classList.remove('on'); L.imgs[idx].classList.add('on'); L.cur = idx;
if (L.cap) L.cap.textContent = $('h3', L.steps[idx]).textContent;
}
});
});
if (!reduce) {
par.forEach(function (el) {
var r = el.parentElement.getBoundingClientRect();
if (r.bottom < 0 || r.top > vh) return;
var s = +el.getAttribute('data-parallax') || 0.2, t = r.top * -s;
w.push(function () { el.style.transform = 'translate3d(0,' + t.toFixed(1) + 'px,0)'; });
});
}
for (var i = 0; i < w.length; i++) w[i]();
}
var ticking = false;
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; frame(); }); } }
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
frame();
$$('[data-slider]').forEach(function (sl) {
var tr = $('.sl-track', sl), cs = $$('.sl-card', tr), cur = $('[data-cur]', sl), bar = $('[data-bar]', sl);
var prev = $('[data-prev]', sl), next = $('[data-next]', sl);
var behavior = reduce ? 'auto' : 'smooth';
if (!tr || !cs.length) return;
function stepW() { return cs[0].getBoundingClientRect().width + 16; }
function update() {
var max = tr.scrollWidth - tr.clientWidth, p = max > 0 ? tr.scrollLeft / max : 0;
if (bar) bar.style.setProperty('--sp', (100 / cs.length + p * (100 - 100 / cs.length)) + '%');
var idx = tr.scrollLeft >= max - 2 && max > 0 ? cs.length : Math.min(cs.length, Math.round(tr.scrollLeft / stepW()) + 1);
if (cur) cur.textContent = ('0' + Math.max(1, idx)).slice(-2);
if (prev) prev.disabled = tr.scrollLeft <= 2;
if (next) next.disabled = tr.scrollLeft >= max - 2;
}
if (prev) prev.addEventListener('click', function () { tr.scrollBy({ left: -stepW(), behavior: behavior }); });
if (next) next.addEventListener('click', function () { tr.scrollBy({ left: stepW(), behavior: behavior }); });
tr.addEventListener('keydown', function (e) {
if (e.target !== tr) return;
if (e.key === 'ArrowRight') { e.preventDefault(); tr.scrollBy({ left: stepW(), behavior: behavior }); }
if (e.key === 'ArrowLeft') { e.preventDefault(); tr.scrollBy({ left: -stepW(), behavior: behavior }); }
});
tr.addEventListener('scroll', update, { passive: true });
window.addEventListener('resize', update);
update();
var down = false, sx = 0, sl0 = 0, moved = false;
tr.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl0 = tr.scrollLeft; });
window.addEventListener('pointermove', function (e) {
if (!down) return;
var dx = e.clientX - sx;
if (!moved && Math.abs(dx) > 4) { moved = true; tr.classList.add('drag'); }
if (moved) tr.scrollLeft = sl0 - dx;
});
window.addEventListener('pointerup', function () { if (!down) return; down = false; tr.classList.remove('drag'); });
tr.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
$$('img, svg', tr).forEach(function (i) { i.setAttribute('draggable', 'false'); });
});
$$('[data-fp3]').forEach(function (ph) {
if (ph.getAttribute('data-fp3-on')) return;
ph.setAttribute('data-fp3-on', '1');
var stage = $('.fp3-stage', ph), track = $('.fp3-track', ph), row = $('.fp3-row', ph);
if (!stage || !track || !row) return;
var sec = ph.closest('section') || ph.parentElement;
var pin = false, top = 0, len = 1, travel = 0, raf = 0;
function pos() { return Math.max(0, Math.min(1, (window.pageYOffset - top) / len)); }
function paint() { raf = 0; if (pin) row.style.transform = 'translate3d(' + (-travel * pos()).toFixed(1) + 'px,0,0)'; }
function setPin(on) {
pin = on;
ph.classList.toggle('is-pin', on); sec.classList.toggle('pj3--pin', on);
if (!on) { ph.style.height = ''; row.style.transform = ''; }
}
function measure() {
var want = !reduce && window.innerWidth > 980 && window.innerHeight >= 700;
if (want !== pin) setPin(want);
if (!pin) return;
row.style.transform = '';
track.scrollLeft = 0;
travel = Math.max(0, row.scrollWidth - track.clientWidth);
if (!travel) { setPin(false); return; }
len = Math.round(travel * 1.15);
ph.style.height = (stage.offsetHeight + len) + 'px';
top = absTop(ph);
paint();
measureScrubs();
}
window.addEventListener('scroll', function () { if (pin && !raf) raf = requestAnimationFrame(paint); }, { passive: true });
window.addEventListener('resize', measure);
window.addEventListener('load', measure);
track.addEventListener('focusin', function (e) {
if (!pin) return;
var li = e.target.closest('.fp3-i'); if (!li) return;
track.scrollLeft = 0;
var x = Math.max(0, Math.min(travel, li.offsetLeft - row.offsetLeft - (track.clientWidth - li.offsetWidth) / 2));
window.scrollTo({ top: top + len * (travel ? x / travel : 0), behavior: 'auto' });
paint();
});
measure();
});
$$('[data-sm3]').forEach(function (m) {
if (m.getAttribute('data-sm3-on')) return; m.setAttribute('data-sm3-on', '1');
var fig = $('.sm3-fig', m), svg = fig && $('svg', fig), bar = $('.sm3-pills', m);
if (!svg) return;
var tags = $$('.sm3-tag', m), pills = $$('.sm3-pill-b', m), anim = 0;
var num = function (s) { return s.split(' ').map(Number); };
var want = num(svg.getAttribute('viewBox')), cur = want.slice();
function fit(v) {
var a = (fig.clientWidth || 1) / (fig.clientHeight || 1), x = v[0], y = v[1], w = v[2], h = v[3];
if (w / h < a) { var nw = h * a; x -= (nw - w) / 2; w = nw; } else { var nh = w / a; y -= (nh - h) / 2; h = nh; }
return [x, y, w, h];
}
function set(v) {
cur = v; var f = fit(v);
svg.setAttribute('viewBox', f.map(function (n) { return n.toFixed(1); }).join(' '));
tags.forEach(function (t) {
t.style.left = ((+t.getAttribute('data-x') - f[0]) / f[2] * 100).toFixed(2) + '%';
t.style.top = ((+t.getAttribute('data-y') - f[1]) / f[3] * 100).toFixed(2) + '%';
});
}
function zoom(to) {
cancelAnimationFrame(anim);
if (reduce) { set(to); return; }
var from = cur.slice(), t0 = performance.now();
(function step(now) {
var k = Math.min(1, (now - t0) / 750), e = 1 - Math.pow(1 - k, 4);
set(from.map(function (a, i) { return a + (to[i] - a) * e; }));
if (k < 1) anim = requestAnimationFrame(step);
})(t0);
}
function hl(k, on) { $$('[data-k="' + k + '"]', m).forEach(function (el) { el.classList.toggle('on', on); }); }
$$('.sm3-card', m).forEach(function (c) {
var k = c.getAttribute('data-k');
c.addEventListener('mouseenter', function () { hl(k, true); });
c.addEventListener('mouseleave', function () { hl(k, false); });
c.addEventListener('focus', function () { hl(k, true); });
c.addEventListener('blur', function () { hl(k, false); });
});
$$('.sm3-c', m).forEach(function (sh) {
var k = sh.getAttribute('data-k'), card = $('.sm3-card[data-k="' + k + '"]', m);
sh.addEventListener('mouseenter', function () { hl(k, true); });
sh.addEventListener('mouseleave', function () { hl(k, false); });
if (card) sh.addEventListener('click', function () { window.location.href = card.href; });
});
pills.forEach(function (pl) {
pl.addEventListener('click', function () {
pills.forEach(function (o) { o.setAttribute('aria-pressed', o === pl ? 'true' : 'false'); });
var r = pl.getAttribute('data-r');
if (r === 'all') m.removeAttribute('data-region'); else m.setAttribute('data-region', r);
want = num(pl.getAttribute('data-vb')); zoom(want);
});
});
if (bar) bar.hidden = false;
set(want);
var rt = 0;
function refit() { clearTimeout(rt); rt = setTimeout(function () { cancelAnimationFrame(anim); set(want); }, 60); }
if (window.ResizeObserver) new ResizeObserver(refit).observe(fig); else window.addEventListener('resize', refit);
});
$$('[data-as5]').forEach(function (sl) {
if (sl.getAttribute('data-as5-on')) return;
sl.setAttribute('data-as5-on', '1');
var tr = $('.as5-track', sl), real = $$('.as5-i', tr), ctl = $('.as5-ctl', sl), cur = $('[data-cur]', sl);
var prev = $('[data-prev]', sl), next = $('[data-next]', sl), behavior = reduce ? 'auto' : 'smooth';
var sec = sl.closest('section') || sl.parentElement;
if (!tr || !real.length) return;
var n = real.length;
function copy(it) {
var c = it.cloneNode(true);
c.classList.add('as5-clone'); c.setAttribute('aria-hidden', 'true');
$$('a', c).forEach(function (a) { a.setAttribute('tabindex', '-1'); });
return c;
}
if (n > 1) {
real.slice().reverse().forEach(function (it) { tr.insertBefore(copy(it), tr.firstChild); });
real.forEach(function (it) { tr.appendChild(copy(it)); });
}
var items = $$('.as5-i', tr), base = n > 1 ? n : 0;
if (ctl) ctl.hidden = false;
var centers = [], half = 0, unit = 1, idx = -1, raf = 0, settleT = 0;
var pin = false, pinTop = 0, pinLen = 0, startX = 0, endX = 0;
function paint(pos) {
raf = 0;
if (pos == null) pos = tr.scrollLeft;
var c = pos + half, best = 0, bd = Infinity;
var ss = centers.map(function (x, i) { var d = Math.abs(x - c); if (d < bd) { bd = d; best = i; } return Math.max(-1, Math.min(1, (x - c) / unit)); });
items.forEach(function (it, i) { it.style.setProperty('--d', Math.abs(ss[i]).toFixed(3)); it.style.setProperty('--s', ss[i].toFixed(3)); });
if (best !== idx) {
idx = best;
items.forEach(function (it, i) { it.classList.toggle('is-on', i === idx); });
if (cur) cur.textContent = ('0' + ((idx % n) + 1)).slice(-2);
}
}
function jumpTo(i) {
tr.classList.add('jump');
tr.scrollLeft = centers[i] - half;
paint();
requestAnimationFrame(function () { requestAnimationFrame(function () { tr.classList.remove('jump'); }); });
}
function settle() {
if (down || pin || !base) return;
if (idx < base) jumpTo(idx + n); else if (idx >= base + n) jumpTo(idx - n);
}
function pinPos() {
var p = Math.max(0, Math.min(1, (window.pageYOffset - pinTop) / pinLen));
return startX + (endX - startX) * p;
}
function onPageScroll() { if (pin && !raf) raf = requestAnimationFrame(function () { var x = pinPos(); tr.scrollLeft = x; paint(x); }); }
function measure() {
var want = !reduce && window.innerWidth > 980 && window.innerHeight >= 600 && n > 1;
if (want !== pin) {
pin = want;
sl.classList.toggle('is-pin', pin); sec.classList.toggle('ar3--pin', pin);
if (!pin) sl.style.height = '';
}
half = tr.clientWidth / 2;
centers = items.map(function (it) { return it.offsetLeft + it.offsetWidth / 2; });
unit = items.length > 1 ? centers[1] - centers[0] : 1;
if (pin) {
startX = centers[base] - half; endX = centers[base + n - 1] - half;
pinLen = Math.round((endX - startX) * 1.1);
sl.style.height = (sl.firstElementChild.offsetHeight + pinLen) + 'px';
pinTop = absTop(sl);
var x = pinPos(); tr.scrollLeft = x; paint(x);
measureScrubs();
} else {
jumpTo(idx < 0 ? base : (idx % n) + base);
}
}
function go(i) {
i = Math.max(0, Math.min(items.length - 1, i));
if (pin) {
var r = ((i - base) % n + n) % n;
window.scrollTo({ top: pinTop + pinLen * (r / (n - 1)), behavior: behavior });
} else {
tr.scrollTo({ left: centers[i] - half, behavior: behavior });
}
}
tr.addEventListener('scroll', function () {
if (pin) return;
if (!raf) raf = requestAnimationFrame(function () { paint(); });
clearTimeout(settleT); settleT = setTimeout(settle, 160);
}, { passive: true });
window.addEventListener('scroll', onPageScroll, { passive: true });
window.addEventListener('resize', measure);
window.addEventListener('load', measure);
if (prev) prev.addEventListener('click', function () { go(pin && idx % n === 0 ? base + n - 1 : idx - 1); });
if (next) next.addEventListener('click', function () { go(pin && idx % n === n - 1 ? base : idx + 1); });
var focusT = 0;
tr.addEventListener('focusin', function (e) {
var it = e.target.closest('.as5-i'); if (!it) return;
clearTimeout(focusT); focusT = setTimeout(function () { go(items.indexOf(it)); }, 30);
});
tr.addEventListener('keydown', function (e) {
var it = e.target.closest('.as5-i'), i = real.indexOf(it);
if (i < 0 || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
e.preventDefault();
$('a', real[(i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n]).focus({ preventScroll: true });
});
var down = false, sx = 0, sl0 = 0, moved = false;
tr.addEventListener('pointerdown', function (e) { if (pin || e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl0 = tr.scrollLeft; });
window.addEventListener('pointermove', function (e) {
if (!down) return;
var dx = e.clientX - sx;
if (!moved && Math.abs(dx) > 5) { moved = true; tr.classList.add('drag'); }
if (moved) tr.scrollLeft = sl0 - dx;
});
window.addEventListener('pointerup', function () { if (!down) return; down = false; if (moved) { tr.classList.remove('drag'); go(idx); } });
tr.addEventListener('click', function (e) {
if (moved) { e.preventDefault(); moved = false; return; }
var it = e.target.closest('.as5-i'), i = items.indexOf(it);
if (it && i !== idx && e.detail > 0) { e.preventDefault(); go(i); }
}, true);
$$('img, svg', tr).forEach(function (m) { m.setAttribute('draggable', 'false'); });
measure();
});
$$('.ar3-in, .areas').forEach(function (box) {
var current = null, track = $('.sl-track', box);
function mark(city, fromList) {
if (city === current) return;
current = city;
$$('[data-city]', box).forEach(function (el) { el.classList.toggle('is-active', !!city && el.getAttribute('data-city') === city); });
if (city && fromList && track) {
var card = $('.sl-card[data-city="' + city + '"]', track);
if (card) track.scrollTo({ left: card.offsetLeft - track.firstElementChild.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
}
}
['mouseover', 'focusin'].forEach(function (ev) {
box.addEventListener(ev, function (e) {
var el = e.target.closest && e.target.closest('[data-city]');
mark(el ? el.getAttribute('data-city') : null, !!(el && el.closest('.ar3-list')));
});
});
box.addEventListener('mouseleave', function () { mark(null); });
});
$$('[data-reviews]').forEach(function (rv) {
var sl = $$('.qt3-s', rv), dots = $$('.qt3-dots button', rv), stage = $('.qt3-stage', rv), pb = $('.qt3-pause', rv);
var i = 0, timer = null, paused = reduce, hovering = false;
function go(n) {
sl[i].classList.remove('on'); sl[i].setAttribute('aria-hidden', 'true');
dots[i].classList.remove('on'); dots[i].removeAttribute('aria-current');
i = (n + sl.length) % sl.length;
sl[i].classList.add('on'); sl[i].removeAttribute('aria-hidden');
dots[i].classList.add('on'); dots[i].setAttribute('aria-current', 'true');
}
function run() {
clearInterval(timer); timer = null;
var auto = !paused && !hovering;
if (auto) timer = setInterval(function () { go(i + 1); }, 7000);
stage.setAttribute('aria-live', auto ? 'off' : 'polite');   // announce only visitor-driven changes
}
function setPaused(v) {
paused = v;
if (pb) { pb.classList.toggle('is-paused', v); pb.setAttribute('aria-label', v ? 'Play automatic review rotation' : 'Pause automatic review rotation'); }
run();
}
dots.forEach(function (d, n) { d.addEventListener('click', function () { go(n); run(); }); });
var p = $('[data-rv-prev]', rv), nx = $('[data-rv-next]', rv);
if (p) p.addEventListener('click', function () { go(i - 1); run(); });
if (nx) nx.addEventListener('click', function () { go(i + 1); run(); });
if (pb) pb.addEventListener('click', function () { setPaused(!paused); });
rv.addEventListener('mouseenter', function () { hovering = true; run(); });
rv.addEventListener('mouseleave', function () { hovering = false; run(); });
rv.addEventListener('focusin', function () { hovering = true; run(); });
rv.addEventListener('focusout', function (e) { if (!rv.contains(e.relatedTarget)) { hovering = false; run(); } });
if (sl.length < 2) $$('.qt3-ctl', rv).forEach(function (c) { c.hidden = true; });
setPaused(paused);
});
$$('.acc-q').forEach(function (q) {
q.addEventListener('click', function () {
var it = q.closest('.acc-i'), open = !it.classList.contains('open');
it.classList.toggle('open', open); q.setAttribute('aria-expanded', String(open));
});
});
var MSG = { name: 'Please enter your name.', phone: 'Please enter a phone number we can reach you on.', email: 'Please enter a valid email address, like name@example.com.',
sms_service: 'Please tick this box to continue.', sms_marketing: 'Please tick this box to continue.' };
function fieldError(input) {
var v = input.validity;
if (v.valid) return '';
if (input.name === 'phone' && !v.valueMissing) return 'Please enter a valid phone number.';
return MSG[input.name] || 'Please fill in this field.';
}
function showError(input, msg) {
var slot = document.getElementById(input.id + '-err');
if (slot) slot.textContent = msg;
if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
}
function mailtoFrom(form) {
var d = new FormData(form), out = [];
[['Name', 'name'], ['Phone', 'phone'], ['Email', 'email'], ['Project type', 'service'], ['Project city', 'city'],
['Planning stage', 'stage'], ['Non-marketing SMS consent', 'sms_service'], ['Marketing SMS consent', 'sms_marketing'], ['Sent from', 'page']].forEach(function (f) { if (d.get(f[1])) out.push(f[0] + ': ' + d.get(f[1])); });
if (d.get('message')) out.push('', d.get('message'));
return 'mailto:' + form.getAttribute('data-recipients') + '?subject=' + encodeURIComponent(d.get('_subject') || 'Website inquiry') +
'&body=' + encodeURIComponent(out.join('\n'));
}
$$('form.form').forEach(function (form) {
var ok = $('.form-ok', form), err = $('.form-err', form), btn = $('button[type="submit"]', form);
var phoneLink = $('a[href^="tel:"]'), recips = (form.getAttribute('data-recipients') || '').split(',');
$$('[required]', form).forEach(function (input) {
input.addEventListener('input', function () { if (input.getAttribute('aria-invalid')) showError(input, fieldError(input)); });
input.addEventListener('blur', function () { if (input.value) showError(input, fieldError(input)); });
if (input.type === 'checkbox') input.addEventListener('change', function () { showError(input, fieldError(input)); });
});
function sent(text) { form.classList.remove('has-error'); form.classList.add('sent'); ok.textContent = text; form.reset(); ok.focus(); }
function fail() {
err.innerHTML = 'Sorry, your inquiry couldn’t be sent. Please try again, call <a href="' + (phoneLink ? phoneLink.getAttribute('href') : '#') + '">' +
(phoneLink ? phoneLink.textContent.trim() : '') + '</a>, or email <a href="mailto:' + recips[0] + '">' + recips[0] + '</a>.';
form.classList.add('has-error'); err.focus();
}
form.addEventListener('submit', function (e) {
e.preventDefault();
form.classList.remove('has-error');
var firstBad = null;
$$('[required]', form).forEach(function (input) { var m = fieldError(input); showError(input, m); if (m && !firstBad) firstBad = input; });
if (firstBad) { firstBad.focus(); return; }
var hp = $('[name="_gotcha"]', form);
if (hp && hp.value) { sent('Thanks, your inquiry has been sent.'); return; }   // bot: pretend success
var ep = form.getAttribute('data-endpoint');
if (!ep) {
window.location.href = mailtoFrom(form);
sent('Your email app should open with your inquiry addressed to Connor and Rob. Press send there to finish. If nothing opened, email ' + recips.join(' and ') + '.');
return;
}
btn.disabled = true; btn.setAttribute('aria-busy', 'true');
fetch(ep, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
.then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); sent('Thanks, your inquiry has been sent. Connor or Rob will be in touch during business hours.'); })
.catch(fail)
.then(function () { btn.disabled = false; btn.removeAttribute('aria-busy'); });
});
});
var ICO = {
zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6"/></svg>',
x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>',
arw: '<svg viewBox="0 0 26 12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M0 6h24M19 1l5 5-5 5"/></svg>'
};
$$('[data-gallery]').forEach(function (gal) {
if (gal.__pcLb) return;
gal.__pcLb = true;
var figs = $$('.pg3-i', gal), imgs = figs.map(function (f) { return $('img', f); });
var n = imgs.length, cur = 0, opener = null;
if (!n) return;
var lb = document.createElement('div');
lb.className = 'lb3';
lb.hidden = true;
lb.setAttribute('role', 'dialog');
lb.setAttribute('aria-modal', 'true');
lb.setAttribute('aria-label', 'Project photo viewer');
lb.innerHTML = '<div class="lb3-top"><p class="lb3-count" aria-live="polite"></p>' +
'<button type="button" class="lb3-btn lb3-x" aria-label="Close photo viewer">' + ICO.x + '</button></div>' +
'<figure class="lb3-stage"><img alt="" decoding="async">' +
(n > 1 ? '<button type="button" class="lb3-btn lb3-prev" aria-label="Previous photo">' + ICO.arw + '</button>' +
'<button type="button" class="lb3-btn lb3-next" aria-label="Next photo">' + ICO.arw + '</button>' : '') +
'</figure><p class="lb3-cap"></p>';
gal.appendChild(lb);
var big = $('img', lb), cap = $('.lb3-cap', lb), cnt = $('.lb3-count', lb);
function show(i) {
cur = (i + n) % n;
var t = imgs[cur], set = t.getAttribute('srcset') || '';
big.width = +t.getAttribute('width') || 1600;
big.height = +t.getAttribute('height') || 1200;
big.sizes = '100vw';
big.srcset = set;
big.src = t.currentSrc || t.src;
big.alt = t.alt || '';
cap.textContent = t.alt || '';
cnt.textContent = 'Photo ' + (cur + 1) + ' of ' + n;
}
function open(i, btn) {
opener = btn;
show(i);
lb.hidden = false;
document.documentElement.style.overflow = 'hidden';
$('.lb3-x', lb).focus();
}
function close() {
if (lb.hidden) return;
lb.hidden = true;
document.documentElement.style.overflow = '';
if (opener) opener.focus();
}
figs.forEach(function (f, i) {
var b = document.createElement('button');
b.type = 'button';
b.className = 'pg3-open';
b.setAttribute('aria-haspopup', 'dialog');
b.setAttribute('aria-label', 'View larger: ' + (imgs[i].alt || 'photo ' + (i + 1)));
b.innerHTML = '<span class="pg3-zoom">' + ICO.zoom + '</span>';
b.addEventListener('click', function () { open(i, b); });
f.appendChild(b);
});
$('.lb3-x', lb).addEventListener('click', close);
if (n > 1) {
$('.lb3-prev', lb).addEventListener('click', function () { show(cur - 1); });
$('.lb3-next', lb).addEventListener('click', function () { show(cur + 1); });
}
lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb3-stage')) close(); });
lb.addEventListener('keydown', function (e) {
if (e.key === 'Escape') { e.preventDefault(); close(); return; }
if (n > 1 && e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); return; }
if (n > 1 && e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); return; }
if (e.key === 'Tab') {
var f = $$('button', lb), first = f[0], last = f[f.length - 1];
if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
});
var tx = null;
lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', function (e) {
if (tx === null || n < 2) return;
var dx = e.changedTouches[0].clientX - tx; tx = null;
if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
}, { passive: true });
});
var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
})();