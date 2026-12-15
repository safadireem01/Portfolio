// Mobile menu
const burger = document.getElementById('burger'), links = document.getElementById('links');
burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o) });
// Image carousels
document.querySelectorAll('.carousel-wrapper').forEach(w => {
  const s = w.querySelector('.project-images');
  w.querySelector('.prev')?.addEventListener('click', () => s.scrollBy({ left: -s.clientWidth * .8 }));
  w.querySelector('.next')?.addEventListener('click', () => s.scrollBy({ left: s.clientWidth * .8 }));
});

// ===== Animations =====
document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// nav shadow on scroll
const navEl = document.querySelector('.nav');
addEventListener('scroll', () => navEl.classList.toggle('scrolled', scrollY > 8), { passive: true });
// scroll reveal with stagger
const targets = document.querySelectorAll('.card,.case,.tl li,.head,.page-title,.skill-group,.contact .wrap,.two>div');
targets.forEach((el, i) => { el.classList.add('reveal'); el.style.setProperty('--d', (i % 3) * 0.1 + 's') });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12 });
targets.forEach(el => io.observe(el));
// count-up stats
document.querySelectorAll('[data-count]').forEach(el => {
  const end = +el.dataset.count, suf = el.dataset.suffix || '';
  if (reduce) { el.textContent = end + suf; return }
  el.textContent = '0' + suf;
  const t0 = performance.now() + 600, dur = 1200;
  const tick = now => {
    const p = Math.min(Math.max((now - t0) / dur, 0), 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(tick)
  };
  requestAnimationFrame(tick);
});

// ===== Lightbox: click a screen to enlarge =====
const lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Enlarged image');
lb.innerHTML = '<img alt="">'; document.body.appendChild(lb);
const lbi = lb.querySelector('img'),
  openLb = img => { lbi.src = img.src; lbi.alt = img.alt; lb.classList.add('open') },
  closeLb = () => lb.classList.remove('open');
document.querySelectorAll('.shots img, .cs-figure-frame img').forEach(i => i.addEventListener('click', () => openLb(i)));
document.querySelectorAll('.wf-shot').forEach(btn => btn.addEventListener('click', () => {
  const img = btn.querySelector('img');
  if (img) openLb(img);
}));
document.querySelectorAll('.cs-zoom-btn').forEach(btn => btn.addEventListener('click', () => {
  const img = btn.closest('.cs-figure')?.querySelector('img');
  if (img) openLb(img);
}));
lb.addEventListener('click', closeLb); addEventListener('keydown', e => { if (e.key === 'Escape') closeLb() });

// ===== Light / dark toggle =====
(() => {
  const b = document.getElementById('theme'); if (!b) return; const r = document.documentElement;
  const sync = () => b.setAttribute('aria-label', r.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); sync();
  b.addEventListener('click', () => { const t = r.dataset.theme === 'dark' ? 'light' : 'dark'; r.dataset.theme = t; try { localStorage.setItem('theme', t) } catch (e) { } sync() })
})();
