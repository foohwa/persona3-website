/* ============================================
   PERSONA 3 RELOAD — Landing interactions
   ============================================ */

// ==== Custom cursor ====
(function cursor() {
  const c = document.getElementById('cursor');
  if (!c) return;
  let x = window.innerWidth / 2, y = window.innerHeight / 2;
  let tx = x, ty = y;

  window.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
  });

  function loop() {
    x += (tx - x) * 0.22;
    y += (ty - y) * 0.22;
    c.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(loop);
  }
  loop();

  document.querySelectorAll('a, button, .tarot, .tar-blocks li, .plat').forEach(el => {
    el.addEventListener('mouseenter', () => c.classList.add('hover'));
    el.addEventListener('mouseleave', () => c.classList.remove('hover'));
  });
})();

// ==== Nav scrolled state ====
(function nav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
})();

// ==== Live nav clock ====
(function navClock() {
  const el = document.getElementById('navClock');
  if (!el) return;
  function tick() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    el.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }
  tick();
  setInterval(tick, 1000);
})();

// ==== Dark Hour countdown (to next midnight) ====
(function darkHour() {
  const el = document.getElementById('darkHourCd');
  const bar = document.getElementById('cdBarFill');
  if (!el) return;

  function tick() {
    const now = new Date();
    const mid = new Date(now);
    mid.setHours(24, 0, 0, 0);
    let diff = Math.max(0, mid - now);
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pad = n => String(n).padStart(2, '0');
    el.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
    if (bar) {
      const dayMs = 24 * 3600 * 1000;
      const pct = (diff / dayMs) * 100;
      bar.style.width = pct + '%';
    }
  }
  tick();
  setInterval(tick, 1000);
})();

// ==== Animated analog clock ====
(function analogClock() {
  const h = document.getElementById('handHour');
  const m = document.getElementById('handMin');
  const s = document.getElementById('handSec');
  const marks = document.getElementById('clockMarks');
  if (!h || !m || !s) return;

  // Generate tick marks
  if (marks) {
    for (let i = 0; i < 60; i++) {
      const mark = document.createElement('i');
      mark.style.setProperty('--a', i);
      if (i % 5 === 0) mark.classList.add('major');
      marks.appendChild(mark);
    }
  }

  function tick() {
    const d = new Date();
    const secs = d.getSeconds() + d.getMilliseconds() / 1000;
    const mins = d.getMinutes() + secs / 60;
    const hrs = (d.getHours() % 12) + mins / 60;
    s.style.transform = `rotate(${secs * 6}deg)`;
    m.style.transform = `rotate(${mins * 6}deg)`;
    h.style.transform = `rotate(${hrs * 30}deg)`;
    requestAnimationFrame(tick);
  }
  tick();
})();

// ==== Stat counter on reveal ====
(function counters() {
  const els = document.querySelectorAll('.stat-num');
  if (!els.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.count, 10);
      let cur = 0;
      const dur = 1600;
      const start = performance.now();
      function step(t) {
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });

  els.forEach(el => io.observe(el));
})();

// ==== Reveal on scroll ====
(function reveal() {
  const targets = document.querySelectorAll('.tarot, .feat, .tar-blocks li, .plat, .closer, .dh-head, .dh-copy, .dh-stats, .clock, .tar-h2, .tar-copy');
  targets.forEach(t => t.classList.add('reveal'));

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(t => io.observe(t));
})();

// ==== Tartarus tower segments ====
(function tower() {
  const t = document.getElementById('towerSegments');
  if (!t) return;
  for (let i = 0; i < 30; i++) {
    const s = document.createElement('div');
    s.className = 'seg';
    t.appendChild(s);
  }
})();

// ==== Evoker button sfx (visual) ====
(function evoker() {
  const btn = document.getElementById('evokerBtn');
  if (!btn) return;
  btn.addEventListener('click', e => {
    e.preventDefault();
    // Flash the screen & glitch the title
    const flash = document.createElement('div');
    Object.assign(flash.style, {
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'radial-gradient(circle at 50% 50%, #ffd300 0%, #ff4f7b 20%, transparent 60%)',
      pointerEvents: 'none', opacity: 0,
      transition: 'opacity .1s'
    });
    document.body.appendChild(flash);
    requestAnimationFrame(() => { flash.style.opacity = '.85'; });

    const title = document.querySelector('.hero-title');
    if (title) {
      title.classList.remove('glitch');
      void title.offsetWidth;
      title.classList.add('glitch');
    }

    setTimeout(() => { flash.style.opacity = '0'; }, 120);
    setTimeout(() => { flash.remove(); }, 400);
  });
})();

// ==== Parallax moon ====
(function parallax() {
  const moon = document.querySelector('.moon');
  const amb = document.querySelector('.ambient-22');
  if (!moon) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    moon.style.transform = `translateY(${y * 0.3}px) scale(${1 - Math.min(y / 2000, 0.3)})`;
    if (amb) amb.style.transform = `translateX(${-y * 0.15}px)`;
  }, { passive: true });
})();

// ==== Tarot card tilt ====
(function tilt() {
  document.querySelectorAll('.tarot').forEach(card => {
    const inner = card.querySelector('.tarot-inner');
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      inner.style.transform = `translateY(-8px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      inner.style.transform = '';
    });
  });
})();
