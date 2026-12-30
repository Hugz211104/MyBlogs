// High-Energy 2D Canvas FX (Constellations, Cursor Stardust, Click Fireworks)
// + 3D Holographic Card Tilt + Magnetic Buttons + Scroll Progress & 3D Reveal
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

  // 2. Smooth 3D Scroll-Reveal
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
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    }
  }

  if (prefersReduced) return;

  // 3. Full-Site Interactive 2D Canvas FX (Floating Embers, Cursor Stardust, Click Fireworks)
  const fxCanvas = document.getElementById('fx-2d-canvas');
  if (fxCanvas && fxCanvas.getContext) {
    const ctx = fxCanvas.getContext('2d');
    const isMobile = window.innerWidth < 768;
    let cw = window.innerWidth;
    let ch = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getPalette = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      return isLight
        ? ['#2563eb', '#06b6d4', '#f59e0b', '#ec4899', '#6366f1']
        : ['#5eead4', '#f5c46b', '#38bdf8', '#f472b6', '#a7f3d0'];
    };

    let colors = getPalette();
    new MutationObserver(() => {
      colors = getPalette();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const resize2d = () => {
      cw = window.innerWidth;
      ch = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      fxCanvas.width = Math.floor(cw * dpr);
      fxCanvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener('resize', resize2d, { passive: true });
    resize2d();

    // Ambient floating constellation embers
    const emberCount = isMobile ? 16 : 36;
    const embers = Array.from({ length: emberCount }, (_, i) => ({
      x: Math.random() * cw,
      y: Math.random() * ch,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.2 - Math.random() * 0.45,
      r: 1.4 + Math.random() * 2.4,
      ci: i % 5,
      a: 0.25 + Math.random() * 0.45,
    }));

    const trails = [];
    const rings = [];
    let mx = -999;
    let my = -999;
    let lastTrail = 0;

    if (finePointer) {
      window.addEventListener(
        'pointermove',
        (e) => {
          mx = e.clientX;
          my = e.clientY;
          const now = performance.now();
          if (now - lastTrail > 22 && trails.length < 70) {
            lastTrail = now;
            trails.push({
              x: mx + (Math.random() - 0.5) * 8,
              y: my + (Math.random() - 0.5) * 8,
              vx: (Math.random() - 0.5) * 1.1,
              vy: -0.4 - Math.random() * 1.0,
              r: 1.8 + Math.random() * 2.4,
              life: 1,
              decay: 0.032 + Math.random() * 0.02,
              ci: Math.floor(Math.random() * 5),
            });
          }
        },
        { passive: true }
      );
    }

    // Click energy shockwave + firework sparkle burst
    window.addEventListener(
      'pointerdown',
      (e) => {
        const bx = e.clientX;
        const by = e.clientY;
        rings.push({
          x: bx,
          y: by,
          r: 6,
          maxR: isMobile ? 52 : 76,
          life: 1,
          ci: Math.floor(Math.random() * 5),
        });
        const burstN = isMobile ? 10 : 16;
        for (let i = 0; i < burstN; i++) {
          const ang = (Math.PI * 2 * i) / burstN + (Math.random() - 0.5) * 0.35;
          const spd = 1.6 + Math.random() * 3.4;
          trails.push({
            x: bx,
            y: by,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 2 + Math.random() * 2.4,
            life: 1,
            decay: 0.028 + Math.random() * 0.018,
            ci: i % 5,
          });
        }
      },
      { passive: true }
    );

    let tabVisible = !document.hidden;
    document.addEventListener('visibilitychange', () => {
      tabVisible = !document.hidden;
    });

    const tick2d = () => {
      requestAnimationFrame(tick2d);
      if (!tabVisible) return;

      ctx.clearRect(0, 0, cw, ch);

      // Update & draw ambient embers + cursor constellation lines
      for (let i = 0; i < embers.length; i++) {
        const p = embers[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = ch + 10;
          p.x = Math.random() * cw;
        }
        if (p.x < -10) p.x = cw + 10;
        if (p.x > cw + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = colors[p.ci];
        ctx.globalAlpha = p.a;
        ctx.fill();

        // Connect embers near mouse cursor with glowing constellation lines
        if (finePointer && mx > 0) {
          const dx = p.x - mx;
          const dy = p.y - my;
          const dist = Math.hypot(dx, dy);
          if (dist < 155) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = colors[p.ci];
            ctx.globalAlpha = (1 - dist / 155) * 0.34;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Update & draw expanding click shockwaves
      for (let i = rings.length - 1; i >= 0; i--) {
        const rg = rings[i];
        rg.r += (rg.maxR - rg.r) * 0.14;
        rg.life -= 0.045;
        if (rg.life <= 0) {
          rings.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
        ctx.strokeStyle = colors[rg.ci];
        ctx.globalAlpha = rg.life * 0.65;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Update & draw cursor stardust & burst sparks
      for (let i = trails.length - 1; i >= 0; i--) {
        const sp = trails[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.96;
        sp.vy = sp.vy * 0.96 + 0.03;
        sp.life -= sp.decay;
        if (sp.life <= 0) {
          trails.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
        ctx.fillStyle = colors[sp.ci];
        ctx.globalAlpha = sp.life * 0.85;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    tick2d();
  }

  if (!finePointer) return;

  // 4. True 3D Parallax Tilt on Hero Collage Window + Specular Glass Sheen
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
        artMain.style.setProperty('--rx', `${(-ny * 11 + 2).toFixed(2)}deg`);
        artMain.style.setProperty('--ry', `${(nx * 14 - 4).toFixed(2)}deg`);
      }
      if (artNote) {
        artNote.style.setProperty('--rx', `${(-ny * 13).toFixed(2)}deg`);
        artNote.style.setProperty('--ry', `${(nx * 16).toFixed(2)}deg`);
      }
      if (heroWin) {
        const wRect = heroWin.getBoundingClientRect();
        heroWin.style.setProperty('--mx', `${(e.clientX - wRect.left).toFixed(1)}px`);
        heroWin.style.setProperty('--my', `${(e.clientY - wRect.top).toFixed(1)}px`);
        heroWin.style.setProperty('--sheen-op', '0.68');
      }
    });

    hero.addEventListener('pointerleave', () => {
      if (artMain) {
        artMain.style.setProperty('--rx', '2.5deg');
        artMain.style.setProperty('--ry', '-4.5deg');
      }
      if (artNote) {
        artNote.style.setProperty('--rx', '0deg');
        artNote.style.setProperty('--ry', '0deg');
      }
      if (heroWin) {
        heroWin.style.setProperty('--sheen-op', '0.36');
      }
    });
  }

  // 5. 3D Holographic Tilt + Foil Sheen on Cards (Home, Builds, Visual Kits, Codes)
  const attachTilt = (card) => {
    if (card.hasAttribute('data-fx-tilt')) return;
    card.setAttribute('data-fx-tilt', '');
    const maxDeg = card.classList.contains('post-card--featured') ? 3.8 : 6.2;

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
      card.style.setProperty('--holo-x', `${(nx * 55).toFixed(1)}%`);
      card.style.setProperty('--holo-y', `${(ny * 40).toFixed(1)}%`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tx', '0deg');
      card.style.setProperty('--ty', '0deg');
    });
  };

  const tiltSelector =
    '.guide-card, .post-card, .surface-interactive, .bvk-card, .bvk-tile, .bvk-gear-card, .bvk-top-pick, .cd-card';
  document.querySelectorAll(tiltSelector).forEach(attachTilt);

  // Also attach to dynamically rendered cards (like /codes/ giftcode cards!)
  const cardObs = new MutationObserver(() => {
    document.querySelectorAll(tiltSelector).forEach(attachTilt);
  });
  cardObs.observe(document.body, { childList: true, subtree: true });

  // 6. Magnetic Pull on Primary Buttons & Theme Switch
  document.querySelectorAll('.btn--primary, .btn-primary, #theme-toggle').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
      btn.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
      btn.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.setProperty('--mag-x', '0px');
      btn.style.setProperty('--mag-y', '0px');
    });
  });
})();
