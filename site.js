/* Best Blind Guys mockup: header, hero slider, scroll reveals, reviews, booking form */
(() => {
document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GOOGLE = 'https://www.google.com/maps/place/?q=place_id:ChIJnfhpdMoAjykRFFDhnMY6HZ4';
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>';
const stars = () => `<span class="stars" role="img" aria-label="5 out of 5 stars">${STAR.repeat(5)}</span>`;

/* Real Google reviews (13, all 5 stars, all answered; re-read 2026-12-19). Summaries are in our words. */
const REVIEWS = {
 victoria:['VB','Victoria B.','Dec 2026','Shutters she loves','Victoria says Bobby was easy to work with and very thorough, and she would rate the company above five stars if she could.'],
 karen:['KC','Karen C.','Dec 2026','Installed in about an hour','Karen says Bobby helped her choose shades that look beautiful and fit her budget, and the whole install took about an hour.'],
 nancy:['NC','Nancy C.','Nov 2026','Prompt, neat and honest','Nancy says Bobby and Michael are prompt, do a neat installation and are honest.'],
 el:['EL','E. L.','Aug 2026','He listened first','E. L. says Bobby listened to what they wanted, and his suggestions from years of experience were spot on.'],
 ben:['BW','Ben W.','May 2026','A fair price on a repair','Ben says Bobby repaired blinds another company would not stand behind, at a good price. Now they want all their blinds redone.'],
 mickey:['MM','Mickey M.','Apr 2026','On time, with samples','Mickey says Bobby fixed another company\'s faulty shutter install, then came back on time with samples for new blinds.'],
 rebecca:['RN','Rebecca N.','Feb 2026','Saved the old blinds','Rebecca says Bobby came out fast and fixed her patio blinds instead of selling her new ones.'],
 aryanna:['AR','Aryanna R.','Feb 2026','Attention to detail','Aryanna used the free consultation and installation, and says Bobby pays close attention to detail.'],
 zach:['ZH','Zach H.','Feb 2026','Professional and trustworthy','Zach says Bobby does great work and is professional and trustworthy.'],
 mary:['MC','Mary C.','Jan 2026','Quick to fix it','Mary says Bobby was responsive, timely and knowledgeable when he fixed their blinds.']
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
