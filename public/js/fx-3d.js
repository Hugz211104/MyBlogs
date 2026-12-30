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

    const RAINBOW = ['#ff3b5c', '#ff9f1c', '#ffe600', '#22e58b', '#38bdf8', '#a855f7', '#f472b6'];
    const TAUNTS = ['É né nè! 😜', 'Đuổi theo ta nào! ✨', 'Suýt trúng! 💨', 'Chậm quá! ⚡', 'Bắt đi bắt đi! 🌟'];
    const trails = [];
    const rings = [];
    const starbursts = [];
    const edgeBeacons = [];
    const floatTexts = [];
    const cores = [];
    const coreImg = new Image();
    const jadeImg = new Image();
    let coreLoaded = false;
    let jadeLoaded = false;
    let firstSpawnDone = false;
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

    let nextCoreAt = performance.now() + 2800 + Math.random() * 1400;

    function launchCoreFromBeacon(b) {
      const size = isMobile ? 54 : 68;
      let x = b.x;
      let y = b.y;
      let vx = 0;
      let vy = 0;
      if (b.edge === 'left') {
        x = size * 0.65;
        vx = isMobile ? 3.8 : 5.2;
        vy = (Math.random() - 0.5) * 3.2;
      } else if (b.edge === 'right') {
        x = cw - size * 0.65;
        vx = -(isMobile ? 3.8 : 5.2);
        vy = (Math.random() - 0.5) * 3.2;
      } else {
        y = size * 0.7;
        vx = (Math.random() - 0.5) * 4.4;
        vy = isMobile ? 3.6 : 4.6;
      }
      rings.push({ x, y, r: 10, maxR: 90, life: 1, decay: 0.025, color: '#fde047', width: 3, glow: true });
      cores.push({
        kind: 'core',
        mode: 'chase',
        x,
        y,
        baseY: y,
        vx,
        vy,
        waveAmp: 0,
        waveSpd: 0,
        t: 0,
        rot: 0,
        vrot: 0.06,
        size,
        bounces: 0,
        ttl: 560, // ~9.3s chase window before escape
        maxTtl: 560,
        dodges: 0,
        dashCd: 0,
        tauntCd: 0,
        escaping: false,
        escapeEdge: null,
      });
    }

    function spawnFloatingDrop() {
      if ((!coreLoaded && !jadeLoaded) || cores.length + edgeBeacons.length >= 2) return;
      // First drop is always a Harmonic Core Edge-Blink Chase event; after that ~45% Core / ~55% Echo Jade
      const wantCore = !firstSpawnDone || Math.random() < 0.45;
      firstSpawnDone = true;
      const kind = wantCore && coreLoaded ? 'core' : jadeLoaded ? 'jade' : 'core';

      if (kind === 'core') {
        // Trigger blinking edge warning beacon before Core darts onto screen!
        const edges = ['left', 'right', 'top'];
        const edge = edges[Math.floor(Math.random() * edges.length)];
        const bx = edge === 'left' ? 0 : edge === 'right' ? cw : cw * (0.2 + Math.random() * 0.6);
        const by = edge === 'top' ? 0 : ch * (0.2 + Math.random() * 0.56);
        edgeBeacons.push({
          type: 'peek',
          edge,
          x: bx,
          y: by,
          life: 1,
          decay: 0.0092, // ~1.8s blinking warning
          phase: 0,
        });
        return;
      }

      // Echo Jade: chill glide / comet / bounce drop
      const mode = Math.floor(Math.random() * 3);
      const size = (isMobile ? 44 : 56) + Math.random() * 16;
      const fromLeft = Math.random() > 0.5;

      if (mode === 0) {
        const spd = (isMobile ? 2.4 : 3.2) + Math.random() * 1.8;
        cores.push({
          kind: 'jade',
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
        const spdX = ((isMobile ? 1.8 : 2.6) + Math.random() * 2.2) * (fromLeft ? 1 : -1);
        const spdY = (isMobile ? 2.4 : 3.0) + Math.random() * 1.8;
        cores.push({
          kind: 'jade',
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
        const spdX = ((isMobile ? 2.5 : 3.4) + Math.random() * 1.6) * (fromLeft ? 1 : -1);
        cores.push({
          kind: 'jade',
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
            // Spectacular 7-color Rainbow Gacha Burst for Harmonic Core vs Emerald Burst for Echo Jade
            if (isCore) {
              starbursts.push({ x: c.x, y: c.y, life: 1, rot: Math.random() * Math.PI, rainbow: true });
              // 7 concentric vibrant rainbow shockwave rings
              for (let b = 0; b < RAINBOW.length; b++) {
                rings.push({
                  x: c.x,
                  y: c.y,
                  r: 8 + b * 6,
                  maxR: 135 + b * 14,
                  life: 1,
                  decay: 0.016 + b * 0.0012,
                  color: RAINBOW[b],
                  width: 3.5,
                  glow: true,
                });
              }
              // 56 bright rainbow star & comet sparks
              for (let k = 0; k < 56; k++) {
                const ang = (Math.PI * 2 * k) / 56 + (Math.random() - 0.5) * 0.22;
                const spd = 2.6 + Math.random() * 6.8;
                trails.push({
                  x: c.x,
                  y: c.y,
                  px: c.x,
                  py: c.y,
                  vx: Math.cos(ang) * spd,
                  vy: Math.sin(ang) * spd - 0.8,
                  r: 3.2 + Math.random() * 3.4,
                  life: 1,
                  decay: 0.011 + Math.random() * 0.009,
                  color: RAINBOW[k % RAINBOW.length],
                  star: k % 2 === 0,
                  comet: true,
                });
              }
            } else {
              starbursts.push({ x: c.x, y: c.y, life: 1, rot: Math.random() * Math.PI, rainbow: false });
              const jadeCols = ['#10b981', '#34d399', '#6ee7b7', '#fde68a'];
              for (let b = 0; b < 3; b++) {
                rings.push({
                  x: c.x,
                  y: c.y,
                  r: 8 + b * 6,
                  maxR: 98 + b * 18,
                  life: 1,
                  decay: 0.022,
                  color: jadeCols[b],
                  width: 3,
                  glow: true,
                });
              }
              for (let k = 0; k < 30; k++) {
                const ang = (Math.PI * 2 * k) / 30 + (Math.random() - 0.5) * 0.25;
                const spd = 2.2 + Math.random() * 5.0;
                trails.push({
                  x: c.x,
                  y: c.y,
                  px: c.x,
                  py: c.y,
                  vx: Math.cos(ang) * spd,
                  vy: Math.sin(ang) * spd - 0.5,
                  r: 2.8 + Math.random() * 2.8,
                  life: 1,
                  decay: 0.015 + Math.random() * 0.01,
                  color: jadeCols[k % jadeCols.length],
                  star: k % 3 === 0,
                  comet: true,
                });
              }
            }
            floatTexts.push({
              x: c.x,
              y: c.y - 16,
              text: isCore ? `✦ +1 Harmonic Core! (${caughtCores})` : `◈ +50 Echo Jade! (${caughtJades})`,
              rainbow: isCore,
              color: isCore ? '#fde68a' : '#6ee7b7',
              glow: isCore ? 'rgba(244, 114, 182, 0.95)' : 'rgba(52, 211, 153, 0.9)',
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

      // Update & draw expanding shockwaves & rainbow rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const rg = rings[i];
        rg.r += (rg.maxR - rg.r) * (rg.glow ? 0.1 : 0.14);
        rg.life -= rg.decay || 0.045;
        if (rg.life <= 0) {
          rings.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
        const col = rg.color || colors[rg.ci];
        ctx.strokeStyle = col;
        ctx.globalAlpha = Math.min(1, rg.life * (rg.glow ? 0.95 : 0.65));
        ctx.lineWidth = rg.width || 2;
        if (rg.glow) {
          ctx.shadowColor = col;
          ctx.shadowBlur = 16;
        }
        ctx.stroke();
        ctx.restore();
      }

      // Draw rotating gacha starburst rays & rainbow arc
      for (let i = starbursts.length - 1; i >= 0; i--) {
        const sb = starbursts[i];
        sb.life -= 0.022;
        sb.rot += 0.035;
        if (sb.life <= 0) {
          starbursts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(sb.x, sb.y);
        // Rainbow arch crowning above Core catch point
        if (sb.rainbow) {
          const arcScale = 1 + (1 - sb.life) * 0.65;
          for (let b = 0; b < RAINBOW.length; b++) {
            ctx.beginPath();
            ctx.arc(0, 14, (58 + b * 6.5) * arcScale, Math.PI * 1.08, Math.PI * 1.92);
            ctx.strokeStyle = RAINBOW[b];
            ctx.lineWidth = 4.5;
            ctx.globalAlpha = Math.min(0.95, sb.life * 1.25);
            ctx.shadowColor = RAINBOW[b];
            ctx.shadowBlur = 14;
            ctx.stroke();
          }
        }
        // Rotating prismatic light beams
        ctx.rotate(sb.rot);
        const rayCount = sb.rainbow ? 14 : 8;
        const rayLen = (sb.rainbow ? 118 : 78) * (0.45 + (1 - sb.life) * 0.85);
        for (let r = 0; r < rayCount; r++) {
          const a = (Math.PI * 2 * r) / rayCount;
          const col = sb.rainbow ? RAINBOW[r % RAINBOW.length] : '#6ee7b7';
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * rayLen, Math.sin(a) * rayLen);
          ctx.strokeStyle = col;
          ctx.lineWidth = sb.rainbow ? 2.6 : 2;
          ctx.globalAlpha = sb.life * 0.78;
          ctx.shadowColor = col;
          ctx.shadowBlur = 12;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Update & draw cursor stardust, rainbow comets & 4-point star sparks
      for (let i = trails.length - 1; i >= 0; i--) {
        const sp = trails[i];
        sp.px = sp.x;
        sp.py = sp.y;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= sp.comet ? 0.965 : 0.96;
        sp.vy = sp.vy * (sp.comet ? 0.965 : 0.96) + (sp.comet ? 0.055 : 0.03);
        sp.life -= sp.decay;
        if (sp.life <= 0) {
          trails.splice(i, 1);
          continue;
        }
        const col = sp.color || colors[sp.ci];
        ctx.save();
        ctx.globalAlpha = Math.min(1, sp.life * (sp.comet ? 1.1 : 0.85));
        if (sp.comet) {
          ctx.beginPath();
          ctx.moveTo(sp.px, sp.py);
          ctx.lineTo(sp.x, sp.y);
          ctx.strokeStyle = col;
          ctx.lineWidth = Math.max(1.5, sp.r * sp.life * 0.85);
          ctx.lineCap = 'round';
          ctx.shadowColor = col;
          ctx.shadowBlur = 10;
          ctx.stroke();
        }
        ctx.fillStyle = col;
        if (sp.star) {
          const sr = sp.r * (0.45 + sp.life * 0.85);
          ctx.translate(sp.x, sp.y);
          ctx.beginPath();
          ctx.moveTo(0, -sr * 1.4);
          ctx.lineTo(sr * 0.4, -sr * 0.4);
          ctx.lineTo(sr * 1.4, 0);
          ctx.lineTo(sr * 0.4, sr * 0.4);
          ctx.lineTo(0, sr * 1.4);
          ctx.lineTo(-sr * 0.4, sr * 0.4);
          ctx.lineTo(-sr * 1.4, 0);
          ctx.lineTo(-sr * 0.4, -sr * 0.4);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw blinking screen-edge warning & escape portal beacons!
      for (let i = edgeBeacons.length - 1; i >= 0; i--) {
        const b = edgeBeacons[i];
        b.phase += 0.22;
        b.life -= b.decay;
        const blink = 0.4 + 0.6 * Math.abs(Math.sin(b.phase));
        const isEscape = b.type === 'escape';
        const colA = isEscape ? '#f472b6' : '#fde047';
        const colB = isEscape ? '#38bdf8' : '#5eead4';

        ctx.save();
        // Blinking neon rim glow strip along screen border
        let gx = b.x;
        let gy = b.y;
        const rad = isEscape ? 115 : 105;
        const rg = ctx.createRadialGradient(gx, gy, 8, gx, gy, rad);
        rg.addColorStop(0, isEscape ? `rgba(244, 114, 182, ${0.85 * blink * b.life})` : `rgba(253, 224, 71, ${0.85 * blink})`);
        rg.addColorStop(0.45, isEscape ? `rgba(56, 189, 248, ${0.42 * blink * b.life})` : `rgba(244, 114, 182, ${0.38 * blink})`);
        rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(gx, gy, rad, 0, Math.PI * 2);
        ctx.fill();

        // Peeking half-Core + blinking chevron + label right at the rim
        if (!isEscape && coreLoaded) {
          const peekDist = 14 + Math.sin(b.phase * 1.4) * 10;
          const px = b.edge === 'left' ? peekDist : b.edge === 'right' ? cw - peekDist : b.x;
          const py = b.edge === 'top' ? peekDist : b.y;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(b.phase * 0.4);
          ctx.globalAlpha = 0.72 + 0.28 * blink;
          ctx.drawImage(coreImg, -22, -22, 44, 44);
          ctx.restore();

          // Blinking edge label + arrow
          const tx = b.edge === 'left' ? 78 : b.edge === 'right' ? cw - 78 : Math.min(cw - 90, Math.max(90, b.x));
          const ty = b.edge === 'top' ? 58 : b.y + 4;
          const arrow = b.edge === 'left' ? '▶▶ CORE!' : b.edge === 'right' ? 'CORE! ◀◀' : '▼▼ CORE!';
          ctx.font = '800 13px "Segoe UI", system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.globalAlpha = 0.55 + 0.45 * blink;
          ctx.lineWidth = 3.5;
          ctx.strokeStyle = 'rgba(7, 11, 16, 0.88)';
          ctx.strokeText(arrow, tx, ty);
          ctx.fillStyle = blink > 0.7 ? colA : colB;
          ctx.shadowColor = colA;
          ctx.shadowBlur = 12;
          ctx.fillText(arrow, tx, ty);
        } else if (isEscape) {
          // Blinking warp portal ring at escape edge
          ctx.beginPath();
          ctx.arc(gx, gy, 24 + (1 - b.life) * 58, 0, Math.PI * 2);
          ctx.strokeStyle = colA;
          ctx.lineWidth = 3.5;
          ctx.globalAlpha = b.life * blink;
          ctx.shadowColor = colB;
          ctx.shadowBlur = 16;
          ctx.stroke();
        }
        ctx.restore();

        if (b.life <= 0) {
          edgeBeacons.splice(i, 1);
          if (!isEscape) launchCoreFromBeacon(b);
        }
      }

      // Update & draw flying/chasing Harmonic Cores & Echo Jades
      for (let i = cores.length - 1; i >= 0; i--) {
        const c = cores[i];
        c.rot += c.vrot;

        if (c.kind === 'core' && c.mode === 'chase') {
          c.ttl -= 1;
          if (c.dashCd > 0) c.dashCd -= 1;
          if (c.tauntCd > 0) c.tauntCd -= 1;

          // Escape trigger when chase timer runs out!
          if (!c.escaping && c.ttl <= 0) {
            c.escaping = true;
            const dL = c.x;
            const dR = cw - c.x;
            const dT = c.y;
            if (dL <= dR && dL <= dT) c.escapeEdge = 'left';
            else if (dR <= dL && dR <= dT) c.escapeEdge = 'right';
            else c.escapeEdge = 'top';

            floatTexts.push({
              x: Math.min(cw - 95, Math.max(95, c.x)),
              y: Math.max(36, c.y - 24),
              text: '💨 Bái bai nha!',
              color: '#f472b6',
              glow: 'rgba(244, 114, 182, 0.9)',
              life: 0.95,
            });
          }

          if (c.escaping) {
            // Hyper-dash out through nearest edge!
            const tx = c.escapeEdge === 'left' ? -c.size * 2 : c.escapeEdge === 'right' ? cw + c.size * 2 : c.x;
            const ty = c.escapeEdge === 'top' ? -c.size * 2 : c.y;
            const ang = Math.atan2(ty - c.y, tx - c.x);
            c.vx += (Math.cos(ang) * 12.5 - c.vx) * 0.18;
            c.vy += (Math.sin(ang) * 12.5 - c.vy) * 0.18;
            c.vrot = 0.24;
            c.x += c.vx;
            c.y += c.vy;

            // Check border crossing -> Escape Portal Flash + Escaped message!
            if (c.x < -c.size * 0.5 || c.x > cw + c.size * 0.5 || c.y < -c.size * 0.5) {
              const ex = Math.min(cw, Math.max(0, c.x));
              const ey = Math.min(ch - 30, Math.max(20, c.y));
              edgeBeacons.push({ type: 'escape', edge: c.escapeEdge, x: ex, y: ey, life: 1, decay: 0.022, phase: 0 });
              floatTexts.push({
                x: Math.min(cw - 125, Math.max(125, ex)),
                y: Math.min(ch - 40, Math.max(48, ey)),
                text: '💨 Core trốn thoát rồi!',
                color: '#fda4af',
                glow: 'rgba(244, 114, 182, 0.95)',
                life: 1.15,
              });
              cores.splice(i, 1);
              continue;
            }
          } else {
            // Active Chase & Dodge AI!
            const pad = c.size * 0.72;
            const distMouse = mx > 0 ? Math.hypot(c.x - mx, c.y - my) : 9999;
            // Core tires slightly over time so skilled players can catch it!
            const fatigue = Math.max(0.68, 1 - c.dodges * 0.045);
            const maxSpd = (isMobile ? 4.8 : 7.2) * fatigue;

            if (distMouse < 160) {
              const fleeAng = Math.atan2(c.y - my, c.x - mx) + (c.dodges % 2 === 0 ? 0.32 : -0.32);
              const boost = c.dashCd <= 0 ? 1.55 : 0.65;
              c.vx += Math.cos(fleeAng) * boost;
              c.vy += Math.sin(fleeAng) * boost;
              c.vrot = (c.vx >= 0 ? 1 : -1) * 0.16;

              if (c.dashCd <= 0) {
                c.dashCd = 26;
                c.dodges += 1;
                rings.push({ x: c.x, y: c.y, r: 8, maxR: 58, life: 0.85, decay: 0.04, color: '#fde047', width: 2.5, glow: true });
              }
              if (c.tauntCd <= 0) {
                c.tauntCd = 115;
                floatTexts.push({
                  x: Math.min(cw - 95, Math.max(95, c.x)),
                  y: Math.max(36, c.y - c.size * 0.65),
                  text: TAUNTS[Math.floor(Math.random() * TAUNTS.length)],
                  color: '#fef08a',
                  glow: 'rgba(250, 204, 21, 0.85)',
                  life: 0.85,
                });
              }
            } else {
              // Playful drift + subtle bobbing while teasing player
              c.vx += (Math.random() - 0.5) * 0.24;
              c.vy += (Math.random() - 0.5) * 0.24;
              c.vx *= 0.985;
              c.vy *= 0.985;
              c.vrot += ((c.vx >= 0 ? 0.055 : -0.055) - c.vrot) * 0.08;
            }

            const curSpd = Math.hypot(c.vx, c.vy);
            if (curSpd > maxSpd) {
              c.vx = (c.vx / curSpd) * maxSpd;
              c.vy = (c.vy / curSpd) * maxSpd;
            } else if (curSpd < 1.6) {
              c.vx *= 1.06;
              c.vy *= 1.06;
            }

            c.x += c.vx;
            c.y += c.vy;

            // Bounce cleanly off all 4 screen borders with edge sparks
            let bounced = false;
            if (c.x < pad) { c.x = pad; c.vx = Math.abs(c.vx) * 0.95 + 1.2; bounced = true; }
            else if (c.x > cw - pad) { c.x = cw - pad; c.vx = -Math.abs(c.vx) * 0.95 - 1.2; bounced = true; }
            if (c.y < pad + 48) { c.y = pad + 48; c.vy = Math.abs(c.vy) * 0.95 + 1.0; bounced = true; }
            else if (c.y > ch - pad) { c.y = ch - pad; c.vy = -Math.abs(c.vy) * 0.95 - 1.0; bounced = true; }
            if (bounced) {
              rings.push({ x: c.x, y: c.y, r: 6, maxR: 46, life: 0.75, decay: 0.045, color: '#38bdf8', width: 2, glow: true });
            }

            // Blinking edge rim hint whenever Core is near left/right/top edge
            const nearRim = c.x < 120 || c.x > cw - 120 || c.y < 120;
            if (nearRim) {
              const ex = c.x < 120 ? 0 : c.x > cw - 120 ? cw : c.x;
              const ey = c.y < 120 && c.x >= 120 && c.x <= cw - 120 ? 0 : c.y;
              const pulse = 0.35 + 0.45 * Math.abs(Math.sin(now * 0.012));
              const rimGrad = ctx.createRadialGradient(ex, ey, 4, ex, ey, 90);
              rimGrad.addColorStop(0, `rgba(253, 224, 71, ${pulse})`);
              rimGrad.addColorStop(0.5, `rgba(244, 114, 182, ${pulse * 0.4})`);
              rimGrad.addColorStop(1, 'rgba(0,0,0,0)');
              ctx.fillStyle = rimGrad;
              ctx.beginPath();
              ctx.arc(ex, ey, 90, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        } else if (c.mode === 0) {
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

        // Emit bright trail behind orb (rainbow warp trail while escaping!)
        if (Math.random() < (c.escaping ? 0.98 : 0.78) && trails.length < 180) {
          trails.push({
            x: c.x + (Math.random() - 0.5) * c.size * 0.4,
            y: c.y + (Math.random() - 0.5) * c.size * 0.4,
            px: c.x,
            py: c.y,
            vx: -c.vx * 0.28 + (Math.random() - 0.5) * 1.1,
            vy: -c.vy * 0.24 + (Math.random() - 0.5) * 1.1,
            r: (c.escaping ? 3.2 : 2.1) + Math.random() * 2.5,
            life: 1,
            decay: c.escaping ? 0.022 : 0.028,
            color: c.kind === 'core' ? RAINBOW[Math.floor(Math.random() * RAINBOW.length)] : undefined,
            ci: Math.floor(Math.random() * 5),
            comet: Boolean(c.escaping),
          });
        }

        // Soft glowing halo + chase countdown ring around Harmonic Core
        const haloR = c.size * 0.88;
        const grad = ctx.createRadialGradient(c.x, c.y, c.size * 0.18, c.x, c.y, haloR);
        if (c.kind === 'core') {
          grad.addColorStop(0, c.escaping ? 'rgba(255, 59, 92, 0.55)' : 'rgba(244, 114, 182, 0.42)');
          grad.addColorStop(0.5, 'rgba(94, 234, 212, 0.24)');
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        } else {
          grad.addColorStop(0, 'rgba(52, 211, 153, 0.38)');
          grad.addColorStop(0.55, 'rgba(167, 243, 208, 0.2)');
          grad.addColorStop(1, 'rgba(52, 211, 153, 0)');
        }
        ctx.fillStyle = grad;
        ctx.globalAlpha = 0.94;
        ctx.beginPath();
        ctx.arc(c.x, c.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Draw subtle golden countdown arc around chasing Core (blinks fast in last 2.5s!)
        if (c.kind === 'core' && c.mode === 'chase' && !c.escaping && c.maxTtl) {
          const frac = Math.max(0, c.ttl / c.maxTtl);
          const urgent = frac < 0.28;
          ctx.save();
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.size * 0.62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
          ctx.strokeStyle = urgent ? '#fb7185' : '#fde047';
          ctx.lineWidth = 2.6;
          ctx.globalAlpha = urgent ? 0.5 + 0.5 * Math.abs(Math.sin(now * 0.02)) : 0.72;
          ctx.shadowColor = urgent ? '#fb7185' : '#fde047';
          ctx.shadowBlur = 10;
          ctx.stroke();
          ctx.restore();
        }

        // Draw spinning Harmonic Core or Echo Jade
        const img = c.kind === 'core' ? coreImg : jadeImg;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = 0.97;
        ctx.drawImage(img, -c.size / 2, -c.size / 2, c.size, c.size);
        ctx.restore();

        // Despawn Echo Jade once off-screen
        if (c.kind !== 'core' && (c.x < -c.size * 1.8 || c.x > cw + c.size * 1.8 || c.y > ch + c.size * 1.8)) {
          cores.splice(i, 1);
        }
      }

      // Draw "+1 Harmonic Core!" / "+50 Echo Jade!" catch popups
      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const ft = floatTexts[i];
        ft.y -= 1.05;
        ft.life -= 0.011;
        if (ft.life <= 0) {
          floatTexts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.min(1, ft.life * 1.6);
        ctx.font = ft.rainbow
          ? '800 18px "Segoe UI", system-ui, sans-serif'
          : '700 16px "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(7, 11, 16, 0.85)';
        ctx.strokeText(ft.text, ft.x, ft.y);
        if (ft.rainbow) {
          const tg = ctx.createLinearGradient(ft.x - 110, ft.y, ft.x + 110, ft.y);
          tg.addColorStop(0, '#ff6b8b');
          tg.addColorStop(0.25, '#fde047');
          tg.addColorStop(0.5, '#5eead4');
          tg.addColorStop(0.75, '#60a5fa');
          tg.addColorStop(1, '#e879f9');
          ctx.fillStyle = tg;
        } else {
          ctx.fillStyle = ft.color || '#6ee7b7';
        }
        ctx.shadowColor = ft.glow || 'rgba(245, 196, 107, 0.9)';
        ctx.shadowBlur = 14;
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
