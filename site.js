/* Best Blind Guys mockup: header, hero slider, scroll reveals, reviews, booking form */
(() => {
document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GOOGLE = 'https://www.google.com/maps/place/?q=place_id:ChIJnfhpdMoAjykRFFDhnMY6HZ4';
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>';
const stars = () => `<span class="stars" role="img" aria-label="5 out of 5 stars">${STAR.repeat(5)}</span>`;

/* Real Google reviews (all 5 stars; re-read 2026-12-19). Summaries are in our words. */
const REVIEWS = {
 victoria:['VB','Victoria B.','Dec 2026','Shutters she loves','Victoria says Bobby was easy to work with and very thorough, and she would rate the company above five stars if she could.'],
 karen:['KC','Karen C.','Dec 2026','Installed in about an hour','Karen says Bobby helped her choose shades that look beautiful and fit her budget, and the whole install took about an hour.'],
 nancy:['NC','Nancy C.','Nov 2026','Prompt, neat and honest','Nancy says Bobby and Michael are prompt, do a neat installation and are honest.'],
 el:['EL','E. L.','Aug 2026','He listened first','E. L. says Bobby listened to what they wanted, and his suggestions from years of experience were spot on.'],
 aryanna:['AR','Aryanna R.','Feb 2026','Attention to detail','Aryanna used the free consultation and installation, and says Bobby pays close attention to detail.'],
 zach:['ZH','Zach H.','Feb 2026','Professional and trustworthy','Zach says Bobby does great work and is professional and trustworthy.']
};
const card = id => { const [i,n,d,h,t] = REVIEWS[id];
 return `<article class="rcard">${stars()}<h3>${h}</h3><p>${t}</p><div class="who"><span class="av" aria-hidden="true">${i}</span><span><b>${n}</b><br>Google · ${d}</span><a href="${GOOGLE}" target="_blank" rel="noopener" aria-label="Read ${n}'s review on Google">Read it</a></div></article>`; };
const pull = id => { const [i,n,d,h,t] = REVIEWS[id];
 return `<article class="pull"><span class="av" aria-hidden="true">${i}</span><div>${stars()}<h3>${h}</h3><p>${t}</p><small>${n} on Google, ${d} · <a href="${GOOGLE}" target="_blank" rel="noopener">Read the review</a></small></div></article>`; };
const ARROW = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

document.querySelectorAll('[data-rail]').forEach(el => {
 el.innerHTML = Object.keys(REVIEWS).map(card).join('');
 const nav = document.querySelector(el.dataset.rail); if (!nav) return;
 nav.innerHTML = `<span>Customer names and dates are from Google; each card sums up the review in our words.</span><div><button type="button" aria-label="Previous reviews">${ARROW('M15 5l-7 7 7 7')}</button><button type="button" aria-label="More reviews">${ARROW('M9 5l7 7-7 7')}</button></div>`;
 const [prev, next] = nav.querySelectorAll('button');
 const step = () => el.querySelector('.rcard').offsetWidth + 24;
 prev.onclick = () => el.scrollBy({left: -step(), behavior: reduce ? 'auto' : 'smooth'});
 next.onclick = () => el.scrollBy({left: step(), behavior: reduce ? 'auto' : 'smooth'});
 const sync = () => { prev.disabled = el.scrollLeft < 8; next.disabled = el.scrollLeft + el.clientWidth > el.scrollWidth - 8; };
 el.addEventListener('scroll', sync, {passive:true}); addEventListener('resize', sync); sync();
});
document.querySelectorAll('[data-pulls]').forEach(el => { el.innerHTML = el.dataset.pulls.split(',').map(pull).join(''); });
document.querySelectorAll('[data-stars]').forEach(el => { el.outerHTML = stars(); });
document.querySelectorAll('a[data-google]').forEach(a => { a.href = GOOGLE; a.target = '_blank'; a.rel = 'noopener'; });

/* header shadow + reading progress bar */
const head = document.querySelector('.site-head'), bar = document.querySelector('.progress');
const onScroll = () => {
 head && head.classList.toggle('scrolled', scrollY > 24);
 if (bar) { const max = document.documentElement.scrollHeight - innerHeight; bar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max) : 0); }
};
addEventListener('scroll', onScroll, {passive:true}); addEventListener('resize', onScroll); onScroll();

/* hero slider: cross-fade, slow zoom, progress dots, pause */
document.querySelectorAll('.hh').forEach(hh => {
 const slides = [...hh.querySelectorAll('.hh__slide')]; if (slides.length < 2) return;
 const DUR = 7000; hh.style.setProperty('--dur', DUR + 'ms');
 const dots = hh.querySelector('.hh__dots'), pauseBtn = hh.querySelector('[data-pause]');
 dots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Show slide ${i+1} of ${slides.length}"><span></span></button>`).join('');
 const dotBtns = [...dots.children];
 let cur = 0, timer = null, paused = reduce;
 const go = n => {
  const prev = slides[cur]; n = (n + slides.length) % slides.length;
  if (n !== cur) { prev.classList.remove('is-active'); prev.classList.add('is-leaving'); setTimeout(() => prev.classList.remove('is-leaving'), 1500); }
  slides.forEach((s, i) => { s.toggleAttribute('inert', i !== n); s.setAttribute('aria-hidden', i !== n); });
  slides[n].classList.add('is-active');
  dotBtns.forEach((b, i) => { b.removeAttribute('aria-current'); if (i === n) { void b.offsetWidth; b.setAttribute('aria-current', 'true'); } });
  cur = n; schedule();
 };
 const schedule = () => { clearTimeout(timer); if (!paused) timer = setTimeout(() => go(cur + 1), DUR); };
 const setPaused = p => {
  paused = p; hh.classList.toggle('paused', p);
  pauseBtn.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow');
  pauseBtn.innerHTML = p ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
  schedule();
 };
 hh.querySelector('[data-prev]').onclick = () => go(cur - 1);
 hh.querySelector('[data-next]').onclick = () => go(cur + 1);
 pauseBtn.onclick = () => setPaused(!paused);
 dotBtns.forEach((b, i) => b.onclick = () => go(i));
 hh.addEventListener('focusin', () => { clearTimeout(timer); });
 hh.addEventListener('focusout', () => schedule());
 setPaused(paused); go(0);
});

/* scroll reveal with stagger */
const rv = document.querySelectorAll('.rv');
if (!reduce && 'IntersectionObserver' in window) {
 const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'});
 rv.forEach(el => io.observe(el));
} else rv.forEach(el => el.classList.add('in'));

/* ---------- premium motion ---------- */
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* dust motes drifting in the sunlight */
document.querySelectorAll('.motes').forEach(m => {
 if (reduce) return;
 const n = innerWidth < 620 ? 8 : 16;
 for (let i = 0; i < n; i++) {
  const d = document.createElement('i');
  d.style.cssText = `left:${40 + Math.random() * 58}%;top:${Math.random() * 90}%;--s:${(1.5 + Math.random() * 3).toFixed(1)}px;--t:${(10 + Math.random() * 12).toFixed(1)}s;--dl:-${(Math.random() * 20).toFixed(1)}s;--dx:${(Math.random() * 60 - 30).toFixed(0)}px`;
  m.appendChild(d);
 }
});

/* headlines rise in word by word */
document.querySelectorAll('.hh__title, .phero h1').forEach(h => {
 const walk = node => [...node.childNodes].forEach(c => {
  if (c.nodeType === 3) {
   const frag = document.createDocumentFragment();
   c.textContent.split(/(\s+)/).forEach(w => {
    if (!w) return;
    if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
    const o = document.createElement('span'); o.className = 'w';
    const i = document.createElement('span'); i.textContent = w; o.appendChild(i); frag.appendChild(o);
   });
   c.replaceWith(frag);
  } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
 });
 walk(h);
 h.querySelectorAll('.w').forEach((w, k) => w.style.setProperty('--i', k));
});

/* count-up on the 5.0 rating */
const counters = document.querySelectorAll('[data-count]');
if (!reduce && 'IntersectionObserver' in window) {
 const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, to = parseFloat(el.dataset.count), t0 = performance.now(), dur = 1400;
  const tick = now => { const p = Math.min(1, (now - t0) / dur), v = to * (1 - Math.pow(1 - p, 3)); el.textContent = v.toFixed(1); if (p < 1) requestAnimationFrame(tick); };
  el.textContent = '0.0'; requestAnimationFrame(tick);
 }), {threshold: .6});
 counters.forEach(c => cio.observe(c));
}

/* soft spotlight that follows the cursor on dark panels */
if (fine && !reduce) document.querySelectorAll('.spot, .proof .panel, .motor .panel, .bookbox .pitch').forEach(el => {
 el.classList.add('spot');
 const g = document.createElement('span'); g.className = 'glow'; g.setAttribute('aria-hidden', 'true'); el.prepend(g);
 el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
});

/* product cards tilt toward the cursor, with a glare highlight */
if (fine && !reduce) document.querySelectorAll('.pcard, .glass > div, .trio > div').forEach(c => {
 const glare = document.createElement('span'); glare.className = 'glare'; glare.setAttribute('aria-hidden', 'true'); c.appendChild(glare);
 c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  c.style.setProperty('--rx', ((.5 - y) * 8).toFixed(2) + 'deg'); c.style.setProperty('--ry', ((x - .5) * 10).toFixed(2) + 'deg');
  c.style.setProperty('--gx', (x * 100) + '%'); c.style.setProperty('--gy', (y * 100) + '%'); c.classList.add('tilting');
 });
 c.addEventListener('pointerleave', () => { c.classList.remove('tilting'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
});

/* gentle parallax on wide photo bands */
const pars = [...document.querySelectorAll('[data-par]')];
if (pars.length && !reduce) {
 let ticking = false;
 const par = () => { ticking = false; pars.forEach(p => { const r = p.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; p.style.translate = `0 ${(k * -70).toFixed(1)}px`; }); };
 addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(par); } }, {passive: true}); par();
}

/* motorized screen demo */
document.querySelectorAll('[data-screen]').forEach(box => {
 const r = box.querySelector('input[type=range]'), out = box.querySelector('output');
 const words = v => v < 8 ? ['Up · full sun', 'Screen up'] : v < 45 ? ['Partly down · less glare', 'Screen partly down'] : v < 85 ? ['Mostly down · soft shade', 'Screen mostly down'] : ['Down · shade and privacy', 'Screen all the way down'];
 const set = v => { box.style.setProperty('--drop', (v / 100).toFixed(3)); const [a, b] = words(v); out.textContent = a; r.setAttribute('aria-valuetext', b); };
 r.addEventListener('input', () => set(+r.value)); set(+r.value);
 if (reduce || !('IntersectionObserver' in window)) return;
 const sio = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; sio.disconnect();
  const t0 = performance.now(), to = 78, dur = 2600;
  const step = now => { if (r.dataset.touched) return; const p = Math.min(1, (now - t0) / dur), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; r.value = Math.round(to * e); set(+r.value); if (p < 1) requestAnimationFrame(step); };
  setTimeout(() => requestAnimationFrame(step), 600);
 }, {threshold: .5});
 r.addEventListener('pointerdown', () => r.dataset.touched = 1); r.addEventListener('keydown', () => r.dataset.touched = 1);
 sio.observe(box);
});

/* booking form (mockup: nothing is sent) */
document.querySelectorAll('.form').forEach(box => {
 const f = box.querySelector('form'); if (!f) return;
 const check = (name, ok) => { const fld = f.querySelector(`[name=${name}]`).closest('.field'); ok ? fld.removeAttribute('data-bad') : fld.setAttribute('data-bad',''); return ok; };
 f.addEventListener('submit', e => {
  e.preventDefault();
  const nEl = f.elements['name'], pEl = f.elements['phone'];
  const name = nEl.value.trim(), phone = pEl.value.replace(/\D/g,'');
  const okN = check('name', name.length > 1), okP = check('phone', phone.length >= 10);
  if (!okN) { nEl.focus(); return; } if (!okP) { pEl.focus(); return; }
  const pretty = phone.length === 10 ? `(${phone.slice(0,3)}) ${phone.slice(3,6)}-${phone.slice(6)}` : pEl.value;
  box.querySelector('[data-thanks]').textContent = `Thanks, ${name.split(' ')[0]}! Bobby or Michael will call you at ${pretty} to set up your free visit.`;
  box.classList.add('sent');
  box.querySelector('.done').focus();
 });
 f.querySelectorAll('input').forEach(i => i.addEventListener('input', () => i.closest('.field')?.removeAttribute('data-bad')));
});
})();
