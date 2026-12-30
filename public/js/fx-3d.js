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
    const floatTexts = [];
    const cores = [];
    const coreImg = new Image();
    const jadeImg = new Image();
    let coreLoaded = false;
    let jadeLoaded = false;
    coreImg.onload = () => {
      coreLoaded = true;
    };
    jadeImg.onload = () => {
      jadeLoaded = true;
    };
    coreImg.src = '/images/wwm/harmonic-core.webp';
    jadeImg.src = '/images/wwm/echo-jade.webp';

    let caughtCores = 0;
    let caughtJades = 0;
    try {
      caughtCores = Number(localStorage.getItem('wwm_cores_caught') || 0) || 0;
      caughtJades = Number(localStorage.getItem('wwm_jades_caught') || 0) || 0;
    } catch {}

    let nextCoreAt = performance.now() + 3000 + Math.random() * 2000;

    function spawnFloatingDrop() {
      if ((!coreLoaded && !jadeLoaded) || cores.length >= 2) return;
      // ~68% Echo Jade, ~32% rare Harmonic Core
      const wantCore = Math.random() < 0.34;
      const kind = wantCore && coreLoaded ? 'core' : jadeLoaded ? 'jade' : 'core';
      const mode = Math.floor(Math.random() * 3); // 0: fly across, 1: diagonal comet drop, 2: bouncy fall
      const baseSz = kind === 'core' ? (isMobile ? 50 : 64) : isMobile ? 44 : 56;
      const size = baseSz + Math.random() * 18;
      const fromLeft = Math.random() > 0.5;

      if (mode === 0) {
        // Glide horizontally across the screen with gentle sine wave
        const spd = (isMobile ? 2.4 : 3.2) + Math.random() * 1.8;
        cores.push({
          kind,
          mode,
          x: fromLeft ? -size : cw + size,
          y: ch * (0.16 + Math.random() * 0.58),
          baseY: 0,
          vx: fromLeft ? spd : -spd,
          vy: 0,
          waveAmp: 18 + Math.random() * 26,
          waveSpd: 0.035 + Math.random() * 0.025,
          t: Math.random() * Math.PI * 2,
          rot: 0,
          vrot: (fromLeft ? 1 : -1) * (0.035 + Math.random() * 0.03),
          size,
          bounces: 0,
        });
        cores[cores.length - 1].baseY = cores[cores.length - 1].y;
      } else if (mode === 1) {
        // Diagonal comet fall from top
        const spdX = ((isMobile ? 1.8 : 2.6) + Math.random() * 2.2) * (fromLeft ? 1 : -1);
        const spdY = (isMobile ? 2.4 : 3.0) + Math.random() * 1.8;
        cores.push({
          kind,
          mode,
          x: fromLeft ? cw * (0.08 + Math.random() * 0.45) : cw * (0.45 + Math.random() * 0.45),
          y: -size,
          baseY: 0,
          vx: spdX,
          vy: spdY,
          waveAmp: 0,
          waveSpd: 0,
          t: 0,
          rot: 0,
          vrot: (fromLeft ? 1 : -1) * (0.055 + Math.random() * 0.04),
          size,
          bounces: 0,
        });
      } else {
        // Playful drop & bounce along bottom edge
        const spdX = ((isMobile ? 2.5 : 3.4) + Math.random() * 1.6) * (fromLeft ? 1 : -1);
        cores.push({
          kind,
          mode,
          x: fromLeft ? -size * 0.5 : cw + size * 0.5,
          y: ch * (0.12 + Math.random() * 0.24),
          baseY: 0,
          vx: spdX,
          vy: 0.5,
          waveAmp: 0,
          waveSpd: 0,
          t: 0,
          rot: 0,
          vrot: (fromLeft ? 1 : -1) * 0.05,
          size,
          bounces: 0,
        });
      }
    }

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
          if (now - lastTrail > 22 && trails.length < 90) {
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

    // Click energy shockwave + firework sparkle burst + catch flying Harmonic Core!
    window.addEventListener(
      'pointerdown',
      (e) => {
        const bx = e.clientX;
        const by = e.clientY;

        // Check if user caught a flying Harmonic Core or Echo Jade
        let hitCore = false;
        for (let i = cores.length - 1; i >= 0; i--) {
          const c = cores[i];
          if (Math.hypot(bx - c.x, by - c.y) <= c.size * 0.65) {
            hitCore = true;
            cores.splice(i, 1);
            const isCore = c.kind === 'core';
            if (isCore) {
              caughtCores += 1;
              try { localStorage.setItem('wwm_cores_caught', String(caughtCores)); } catch {}
            } else {
              caughtJades += 50;
              try { localStorage.setItem('wwm_jades_caught', String(caughtJades)); } catch {}
            }
            rings.push({ x: c.x, y: c.y, r: 10, maxR: isCore ? 140 : 108, life: 1, ci: isCore ? 1 : 0 });
            rings.push({ x: c.x, y: c.y, r: 6, maxR: isCore ? 95 : 74, life: 1, ci: isCore ? 3 : 4 });
            const nSparks = isCore ? 36 : 24;
            for (let k = 0; k < nSparks; k++) {
              const ang = (Math.PI * 2 * k) / nSparks + (Math.random() - 0.5) * 0.25;
              const spd = 2.0 + Math.random() * (isCore ? 5.2 : 4.2);
              trails.push({
                x: c.x,
                y: c.y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                r: 2.4 + Math.random() * 2.8,
                life: 1,
                decay: 0.022 + Math.random() * 0.015,
                ci: isCore ? k % 5 : k % 2 === 0 ? 0 : 4,
              });
            }
            floatTexts.push({
              x: c.x,
              y: c.y - 12,
              text: isCore ? `✦ +1 Harmonic Core! (${caughtCores})` : `◈ +50 Echo Jade! (${caughtJades})`,
              color: isCore ? '#fde68a' : '#6ee7b7',
              glow: isCore ? 'rgba(245, 196, 107, 0.85)' : 'rgba(52, 211, 153, 0.85)',
              life: 1,
            });
            break;
          }
        }

        if (hitCore) return;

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

    const tick2d = (now) => {
      requestAnimationFrame(tick2d);
      if (!tabVisible) return;

      ctx.clearRect(0, 0, cw, ch);

      // Periodically spawn a glowing spinning Echo Jade or Harmonic Core
      if ((coreLoaded || jadeLoaded) && now >= nextCoreAt) {
        spawnFloatingDrop();
        nextCoreAt = now + 9000 + Math.random() * 9000;
      }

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

      // Update & draw flying/falling Harmonic Cores with iridescent aura & sparkles
      for (let i = cores.length - 1; i >= 0; i--) {
        const c = cores[i];
        c.rot += c.vrot;
        if (c.mode === 0) {
          c.t += c.waveSpd;
          c.x += c.vx;
          c.y = c.baseY + Math.sin(c.t) * c.waveAmp;
        } else if (c.mode === 1) {
          c.x += c.vx;
          c.y += c.vy;
        } else {
          c.vy += 0.16;
          c.x += c.vx;
          c.y += c.vy;
          if (c.y > ch - c.size * 0.55 && c.bounces < 2) {
            c.y = ch - c.size * 0.55;
            c.vy = -Math.abs(c.vy) * 0.72;
            c.bounces += 1;
            rings.push({ x: c.x, y: ch - 6, r: 6, maxR: 54, life: 0.9, ci: 3 });
          }
        }

        // Emit pastel iridescent stardust behind the orb
        if (Math.random() < 0.72 && trails.length < 130) {
          trails.push({
            x: c.x + (Math.random() - 0.5) * c.size * 0.45,
            y: c.y + (Math.random() - 0.5) * c.size * 0.45,
            vx: -c.vx * 0.25 + (Math.random() - 0.5) * 0.9,
            vy: -c.vy * 0.2 + (Math.random() - 0.5) * 0.9,
            r: 2.0 + Math.random() * 2.6,
            life: 1,
            decay: 0.026 + Math.random() * 0.02,
            ci: Math.floor(Math.random() * 5),
          });
        }

        // Soft glowing halo behind the orb/jade
        const haloR = c.size * 0.85;
        const grad = ctx.createRadialGradient(c.x, c.y, c.size * 0.18, c.x, c.y, haloR);
        if (c.kind === 'core') {
          grad.addColorStop(0, 'rgba(244, 114, 182, 0.36)');
          grad.addColorStop(0.5, 'rgba(94, 234, 212, 0.22)');
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        } else {
          grad.addColorStop(0, 'rgba(52, 211, 153, 0.38)');
          grad.addColorStop(0.55, 'rgba(167, 243, 208, 0.2)');
          grad.addColorStop(1, 'rgba(52, 211, 153, 0)');
        }
        ctx.fillStyle = grad;
        ctx.globalAlpha = 0.92;
        ctx.beginPath();
        ctx.arc(c.x, c.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Draw spinning Harmonic Core or Echo Jade
        const img = c.kind === 'core' ? coreImg : jadeImg;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = 0.96;
        ctx.drawImage(img, -c.size / 2, -c.size / 2, c.size, c.size);
        ctx.restore();

        // Despawn once fully off-screen
        if (c.x < -c.size * 1.8 || c.x > cw + c.size * 1.8 || c.y > ch + c.size * 1.8) {
          cores.splice(i, 1);
        }
      }

      // Draw "+1 Harmonic Core!" / "+50 Echo Jade!" catch popups
      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const ft = floatTexts[i];
        ft.y -= 1.25;
        ft.life -= 0.016;
        if (ft.life <= 0) {
          floatTexts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.min(1, ft.life * 1.4);
        ctx.font = '700 15px "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.shadowColor = ft.glow || 'rgba(245, 196, 107, 0.85)';
        ctx.shadowBlur = 12;
        ctx.fillStyle = ft.color || '#fde68a';
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }

      ctx.globalAlpha = 1;
    };

    requestAnimationFrame(tick2d);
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
