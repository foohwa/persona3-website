/* ==============================================
   PERSONA 3 RELOAD V2 — 死を想え — Interactions
   ============================================== */

// Live HUD clock
(function hudClock() {
  const el = document.getElementById('hudTime');
  if (!el) return;
  function tick() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    el.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  tick();
  setInterval(tick, 30000);
})();

// Nav hide on scroll down / show on up
(function navHide() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  let last = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 120 && y > last) nav.classList.add('hidden');
    else nav.classList.remove('hidden');
    last = y;
  }, { passive: true });
})();

// Intersection reveal
(function reveal() {
  const targets = document.querySelectorAll('.aoa-card, .s-card, .block-list li, .pf, .final-quote, .hud-bar, .floating-tarot');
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

// Tarot flip on click (tap for mobile)
(function cardFlip() {
  document.querySelectorAll('.s-card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('flip'));
  });
})();

// Battle button — speed lines + screen flash
(function startBtn() {
  const btn = document.getElementById('startBtn');
  if (!btn) return;
  btn.addEventListener('click', e => {
    e.preventDefault();
    const fx = document.querySelector('.speed-fx');
    if (fx) {
      fx.classList.add('on');
      setTimeout(() => fx.classList.remove('on'), 900);
    }
    // Yellow flash + burst
    const f = document.createElement('div');
    Object.assign(f.style, {
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'radial-gradient(circle at center, #ffd200, #ff2d4d 30%, transparent 70%)',
      opacity: '0', transition: 'opacity .1s',
      pointerEvents: 'none'
    });
    document.body.appendChild(f);
    requestAnimationFrame(() => f.style.opacity = '.7');

    // Floating onomatopoeia
    const words = ['ドン!', 'バン!', 'ズガン', 'キラ☆', '全力!'];
    for (let i = 0; i < 6; i++) {
      const span = document.createElement('span');
      span.textContent = words[Math.floor(Math.random() * words.length)];
      Object.assign(span.style, {
        position: 'fixed',
        left: (20 + Math.random() * 60) + '%',
        top: (20 + Math.random() * 60) + '%',
        fontFamily: "'Rampart One', serif",
        fontSize: (40 + Math.random() * 60) + 'px',
        color: i % 2 ? '#ffd200' : '#ff2d4d',
        webkitTextStroke: '3px #030617',
        textShadow: '4px 4px 0 #030617',
        transform: `rotate(${(Math.random() - .5) * 40}deg) scale(.3)`,
        opacity: '0',
        zIndex: '10000',
        pointerEvents: 'none',
        transition: 'all .5s cubic-bezier(.3,1.6,.6,1)'
      });
      document.body.appendChild(span);
      setTimeout(() => {
        span.style.opacity = '1';
        span.style.transform = span.style.transform.replace('scale(.3)', 'scale(1)');
      }, i * 60);
      setTimeout(() => {
        span.style.opacity = '0';
        span.style.transform = span.style.transform.replace('scale(1)', 'scale(1.4)');
      }, 800 + i * 60);
      setTimeout(() => span.remove(), 1500 + i * 60);
    }

    setTimeout(() => f.style.opacity = '0', 160);
    setTimeout(() => f.remove(), 400);
  });
})();

// Parallax mega kanji in hero
(function kanjiParallax() {
  const k1 = document.querySelector('.mk-1');
  const k2 = document.querySelector('.mk-2');
  const burst = document.querySelectorAll('.burst');
  if (!k1) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    k1.style.transform = `rotate(-3deg) translate(${y * -0.1}px, ${y * 0.2}px)`;
    if (k2) k2.style.transform = `rotate(5deg) translate(${y * 0.08}px, ${y * -0.15}px)`;
    burst.forEach((b, i) => {
      b.style.transform = `translateY(${y * (i + 1) * -0.05}px)`;
    });
  }, { passive: true });
})();

// Mouse-based floating tarot tilt
(function tarotTilt() {
  const wrap = document.querySelector('.ft-wrap');
  const scene = document.querySelector('.floating-tarot');
  if (!wrap || !scene) return;
  scene.addEventListener('mousemove', e => {
    const r = scene.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    wrap.style.transform = `rotateY(${x * 30 - 14}deg) rotateX(${-y * 20 + 5}deg) scale(1.05)`;
  });
  scene.addEventListener('mouseleave', () => {
    wrap.style.transform = '';
  });
})();

// Auto-flip a random SEES card every few seconds for motion
(function autoFlip() {
  const cards = document.querySelectorAll('.s-card');
  if (!cards.length) return;
  let last = null;
  setInterval(() => {
    if (document.hidden) return;
    // Only auto-flip if user isn't hovering the deck
    const deck = document.getElementById('seesDeck');
    if (deck && deck.matches(':hover')) return;

    if (last) last.classList.remove('flip');
    const next = cards[Math.floor(Math.random() * cards.length)];
    next.classList.add('flip');
    last = next;
    setTimeout(() => next.classList.remove('flip'), 2500);
  }, 4000);
})();

// Rail marquee pause on hover
(function railPause() {
  const rail = document.querySelector('.rail-track');
  if (!rail) return;
  rail.addEventListener('mouseenter', () => rail.style.animationPlayState = 'paused');
  rail.addEventListener('mouseleave', () => rail.style.animationPlayState = 'running');
})();

// Spawn an onomatopoeia burst on any button hover
(function hoverPop() {
  const words = ['カッ', 'ドン', 'ズザ', 'バッ', 'ヒュ'];
  document.querySelectorAll('.battle-btn, .ghost-btn, .pf').forEach(el => {
    el.addEventListener('mouseenter', () => {
      const r = el.getBoundingClientRect();
      const s = document.createElement('span');
      s.textContent = words[Math.floor(Math.random() * words.length)];
      Object.assign(s.style, {
        position: 'fixed',
        left: (r.left + r.width * .3) + 'px',
        top: (r.top - 8) + 'px',
        fontFamily: "'Rampart One', serif",
        fontSize: '26px',
        color: '#ff2d4d',
        webkitTextStroke: '2px #fff7e0',
        textShadow: '3px 3px 0 #030617',
        transform: 'rotate(-8deg) translateY(0)',
        opacity: '0',
        zIndex: '10000',
        pointerEvents: 'none',
        transition: 'all .45s cubic-bezier(.2,1,.3,1)'
      });
      document.body.appendChild(s);
      requestAnimationFrame(() => {
        s.style.opacity = '1';
        s.style.transform = 'rotate(-8deg) translateY(-28px) scale(1.1)';
      });
      setTimeout(() => { s.style.opacity = '0'; }, 380);
      setTimeout(() => s.remove(), 900);
    });
  });
})();
