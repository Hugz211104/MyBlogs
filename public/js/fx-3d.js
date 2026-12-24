// Lightweight 3D perspective tilt, cursor spotlight, scroll progress & 3D scroll reveal
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Scroll progress bar
  const bar = document.querySelector('.fx-scroll-bar');
  if (bar) {
    let ticking = false;
    const updateScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / max));
      document.documentElement.style.setProperty('--scroll-pct', pct.toFixed(4));
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateScroll();
  }

  // 2. Smooth 3D Scroll-Reveal via IntersectionObserver
  const reveals = document.querySelectorAll('[data-fx-reveal]');
  if (reveals.length > 0) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    }
  }

  if (prefersReduced || !finePointer) return;

  // 3. True 3D Parallax Tilt on Hero Collage Window + Specular Glass Sheen
  const hero = document.querySelector('.hero--3d-enhanced');
  if (hero) {
    const artMain = hero.querySelector('.ly-piece--main');
    const artNote = hero.querySelector('.ly-piece--note');
    const heroWin = hero.querySelector('.hero-win');

    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;

      if (artMain) {
        artMain.style.setProperty('--rx', `${(-ny * 8 + 1.5).toFixed(2)}deg`);
        artMain.style.setProperty('--ry', `${(nx * 10 - 3).toFixed(2)}deg`);
      }
      if (artNote) {
        artNote.style.setProperty('--rx', `${(-ny * 10).toFixed(2)}deg`);
        artNote.style.setProperty('--ry', `${(nx * 12).toFixed(2)}deg`);
      }
      if (heroWin) {
        const wRect = heroWin.getBoundingClientRect();
        heroWin.style.setProperty('--mx', `${(e.clientX - wRect.left).toFixed(1)}px`);
        heroWin.style.setProperty('--my', `${(e.clientY - wRect.top).toFixed(1)}px`);
        heroWin.style.setProperty('--sheen-op', '0.55');
      }
    });

    hero.addEventListener('pointerleave', () => {
      if (artMain) {
        artMain.style.setProperty('--rx', '2deg');
        artMain.style.setProperty('--ry', '-4deg');
      }
      if (artNote) {
        artNote.style.setProperty('--rx', '0deg');
        artNote.style.setProperty('--ry', '0deg');
      }
      if (heroWin) {
        heroWin.style.setProperty('--sheen-op', '0.28');
      }
    });
  }

  // 4. Subtle 3D Tilt + Cursor Spotlight on Cards
  const tiltTargets = document.querySelectorAll('.guide-card, .post-card, .surface-interactive');
  tiltTargets.forEach((card) => {
    card.setAttribute('data-fx-tilt', '');
    const maxDeg = card.classList.contains('post-card--featured') ? 3 : 4.5;

    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      const nx = px / Math.max(1, r.width) - 0.5;
      const ny = py / Math.max(1, r.height) - 0.5;

      card.style.setProperty('--mx', `${px.toFixed(1)}px`);
      card.style.setProperty('--my', `${py.toFixed(1)}px`);
      card.style.setProperty('--tx', `${(-ny * maxDeg * 2).toFixed(2)}deg`);
      card.style.setProperty('--ty', `${(nx * maxDeg * 2).toFixed(2)}deg`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tx', '0deg');
      card.style.setProperty('--ty', '0deg');
    });
  });
})();
