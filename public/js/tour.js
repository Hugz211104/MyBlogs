// Lightweight Interactive Spotlight Onboarding Tour (Zero Dependencies)
// Highlights UI regions step-by-step with a smooth golden cutout ring + smart floating card.
(() => {
  const STORAGE_PREFIX = 'hungblog_tour_seen_v1_';

  const TOURS = {
    codes: [
      {
        selector: '#cd-stats',
        title: 'Theo dõi tiến độ nhập code',
        body: 'Xem nhanh tổng số mã còn hạn, mã bạn chưa dùng, đã dùng và đã hết hạn — tự lưu ngay trên trình duyệt.',
        pad: 10,
      },
      {
        selector: '#cd-quick',
        title: 'Nhập siêu tốc & Chế độ nổi (PiP)',
        body: 'Bấm "Chế độ nổi (PiP)" để bật cửa sổ nhỏ đè lên game, copy từng mã chỉ với 1 chạm mà không cần Alt+Tab.',
        pad: 10,
      },
      {
        selector: '.cd-controls',
        title: 'Tìm kiếm và lọc',
        body: 'Lọc nhanh mã Còn hạn, Chưa dùng, Đã dùng, Hết hạn hoặc gõ từ khóa để tìm mã sự kiện mới nhất.',
        pad: 10,
      },
      {
        selector: '.cd-card',
        title: 'Copy & đánh dấu từng mã',
        body: 'Bấm Copy để sao chép ngay hoặc bấm Đánh dấu sau khi đổi thưởng thành công để không nhập trùng.',
        pad: 8,
      },
    ],
    home: [
      {
        selector: '.nav__links',
        title: 'Điều hướng nhanh toàn bộ blog',
        body: 'Mở nhanh kho Giáo án Build Global 2.5, Công cụ CodeLoader PC/Android, danh sách Giftcode và Changelog.',
        pad: 10,
      },
      {
        selector: '#search-trigger',
        title: 'Tìm bài siêu tốc (Ctrl + K)',
        body: 'Gõ tên vũ khí, tâm pháp, kỳ thuật hay công cụ bất kỳ để nhảy thẳng tới bài viết bạn cần.',
        pad: 8,
      },
      {
        selector: '#theme-toggle',
        title: 'Đổi chủ đề Sáng / Tối',
        body: 'Gạt công tắc Trăng · Mặt Trời để chuyển giao diện kèm hiệu ứng lan tỏa vòng tròn và đổi màu 3D.',
        pad: 8,
      },
      {
        selector: '.nav__actions a[href="/builds/calculator"]',
        title: 'Máy tính Hit Roll Lv.100',
        body: 'Mô phỏng trực tiếp tỷ lệ Chí mạng, Ý hội và 40 dòng chỉ số Where Winds Meet trước khi tẩy đồ.',
        pad: 8,
      },
    ],
    build: [
      {
        selector: '.bvk',
        title: 'Bảng tổng quan nhìn 3 giây',
        body: 'Tóm tắt trọn bộ 2 Vũ khí trấn phái, 4 Tâm Pháp, Bộ 4+4 Trang Bị và Kỳ Thuật bằng icon chính thức.',
        pad: 10,
      },
      {
        selector: '.bvk-rot-grid',
        title: 'Vòng lặp đánh boss nhanh',
        body: 'Xem nhanh thứ tự ra chiêu, đổi vũ khí và mẹo cắt hậu chiêu trước khi đọc phân tích chi tiết bên dưới.',
        pad: 10,
      },
    ],
  };

  function getPageKey() {
    const p = window.location.pathname;
    if (p.startsWith('/codes')) return 'codes';
    if (p === '/' || p === '/index.html') return 'home';
    if (p.startsWith('/builds/') && document.querySelector('.bvk')) return 'build';
    return null;
  }

  function resolveSteps(pageKey) {
    const raw = TOURS[pageKey] || [];
    return raw.filter((s) => {
      const el = document.querySelector(s.selector);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && !el.hidden;
    });
  }

  let active = false;
  let steps = [];
  let idx = 0;
  let currentKey = null;
  let backdropEl = null;
  let spotEl = null;
  let popEl = null;
  let rafPos = 0;

  function ensureDom() {
    if (backdropEl) return;

    backdropEl = document.createElement('div');
    backdropEl.className = 'fx-tour-backdrop';
    backdropEl.setAttribute('aria-hidden', 'true');
    backdropEl.addEventListener('click', () => finish(true));

    spotEl = document.createElement('div');
    spotEl.className = 'fx-tour-spot';
    spotEl.setAttribute('aria-hidden', 'true');

    popEl = document.createElement('div');
    popEl.className = 'fx-tour-pop';
    popEl.setAttribute('role', 'dialog');
    popEl.setAttribute('aria-modal', 'true');
    popEl.setAttribute('aria-live', 'polite');

    document.body.append(backdropEl, spotEl, popEl);
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function positionStep(scrollIntoView = false) {
    if (!active || !steps[idx]) return;
    const step = steps[idx];
    const target = document.querySelector(step.selector);
    if (!target) return;

    if (scrollIntoView) {
      const r0 = target.getBoundingClientRect();
      const outOfView = r0.top < 88 || r0.bottom > window.innerHeight - 160;
      if (outOfView) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    const r = target.getBoundingClientRect();
    const pad = step.pad ?? 8;
    const left = clamp(r.left - pad, 6, window.innerWidth - 12);
    const top = clamp(r.top - pad, 6, window.innerHeight - 12);
    const width = Math.min(r.width + pad * 2, window.innerWidth - left - 6);
    const height = Math.min(r.height + pad * 2, window.innerHeight - top - 6);

    spotEl.style.left = `${left}px`;
    spotEl.style.top = `${top}px`;
    spotEl.style.width = `${Math.max(24, width)}px`;
    spotEl.style.height = `${Math.max(24, height)}px`;

    // Measure popover & place smartly above or below target
    const pw = Math.min(340, window.innerWidth - 24);
    popEl.style.width = `${pw}px`;
    const ph = popEl.offsetHeight || 156;
    const gap = 16;

    const spaceBelow = window.innerHeight - (top + height);
    const spaceAbove = top;
    let popTop;
    let placement = 'bottom';

    if (spaceBelow >= ph + gap + 12) {
      popTop = top + height + gap;
      placement = 'bottom';
    } else if (spaceAbove >= ph + gap + 12) {
      popTop = top - ph - gap;
      placement = 'top';
    } else {
      popTop = clamp(window.innerHeight - ph - 18, 14, window.innerHeight - ph - 14);
      placement = 'float';
    }

    const centerX = left + width / 2;
    const popLeft = clamp(centerX - pw / 2, 12, window.innerWidth - pw - 12);

    popEl.style.left = `${popLeft}px`;
    popEl.style.top = `${popTop}px`;
    popEl.dataset.placement = placement;
    const arrowX = clamp(centerX - popLeft, 22, pw - 22);
    popEl.style.setProperty('--arrow-x', `${arrowX}px`);
  }

  function renderPopover() {
    const step = steps[idx];
    if (!step) return;
    const isLast = idx === steps.length - 1;
    const dots = steps
      .map((_, i) => `<span class="fx-tour-dot ${i === idx ? 'is-active' : ''}"></span>`)
      .join('');

    popEl.innerHTML = `
      <div class="fx-tour-arrow" aria-hidden="true"></div>
      <h3 class="fx-tour-title">${step.title}</h3>
      <p class="fx-tour-body">${step.body}</p>
      <div class="fx-tour-foot">
        <div class="fx-tour-dots" aria-label="Bước ${idx + 1} trên ${steps.length}">${dots}</div>
        <div class="fx-tour-btns">
          <button type="button" class="fx-tour-btn" data-act="skip">Bỏ qua</button>
          ${idx > 0 ? '<button type="button" class="fx-tour-btn" data-act="prev">Quay lại</button>' : ''}
          <button type="button" class="fx-tour-btn fx-tour-btn--primary" data-act="next">${isLast ? 'Xong' : 'Tiếp theo'}</button>
        </div>
      </div>
    `;

    popEl.querySelector('[data-act="skip"]')?.addEventListener('click', () => finish(true));
    popEl.querySelector('[data-act="prev"]')?.addEventListener('click', () => go(idx - 1));
    popEl.querySelector('[data-act="next"]')?.addEventListener('click', () => {
      if (isLast) finish(true);
      else go(idx + 1);
    });
  }

  function go(nextIdx) {
    idx = clamp(nextIdx, 0, steps.length - 1);
    renderPopover();
    positionStep(true);
    // Re-sync after smooth scroll settles
    setTimeout(() => positionStep(false), 380);
  }

  function onReposition() {
    if (!active) return;
    cancelAnimationFrame(rafPos);
    rafPos = requestAnimationFrame(() => positionStep(false));
  }

  function onKey(e) {
    if (!active) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      finish(true);
    } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
      e.preventDefault();
      if (idx === steps.length - 1) finish(true);
      else go(idx + 1);
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      go(idx - 1);
    }
  }

  function start(force = false) {
    const key = getPageKey();
    if (!key) return false;
    if (!force) {
      try {
        if (localStorage.getItem(STORAGE_PREFIX + key) === '1') return false;
      } catch {}
    }

    const valid = resolveSteps(key);
    if (!valid.length) return false;

    ensureDom();
    currentKey = key;
    steps = valid;
    idx = 0;
    active = true;

    backdropEl.classList.add('is-open');
    spotEl.classList.add('is-open');
    popEl.classList.add('is-open');
    go(0);

    window.addEventListener('resize', onReposition, { passive: true });
    window.addEventListener('scroll', onReposition, { passive: true });
    document.addEventListener('keydown', onKey);
    return true;
  }

  function finish(markSeen = true) {
    if (!active) return;
    active = false;
    if (markSeen && currentKey) {
      try {
        localStorage.setItem(STORAGE_PREFIX + currentKey, '1');
      } catch {}
    }
    backdropEl?.classList.remove('is-open');
    spotEl?.classList.remove('is-open');
    popEl?.classList.remove('is-open');
    window.removeEventListener('resize', onReposition);
    window.removeEventListener('scroll', onReposition);
    document.removeEventListener('keydown', onKey);
  }

  // Expose API for replay button and async-loaded pages (like /codes/)
  window.hungTour = { start, finish, getPageKey };

  // Wire replay buttons
  function wireButtons() {
    const key = getPageKey();
    const headerBtn = document.getElementById('tour-replay');
    if (headerBtn) {
      headerBtn.hidden = !key;
      headerBtn.addEventListener('click', () => start(true));
    }
    const codesBtn = document.getElementById('cd-tour-btn');
    if (codesBtn) {
      codesBtn.addEventListener('click', () => start(true));
    }
  }

  function boot() {
    wireButtons();
    const key = getPageKey();
    // On /codes/, start immediately if cards already rendered, otherwise wait for 'wwm-codes-ready'
    if (key === 'codes') {
      if (document.querySelector('.cd-card')) {
        setTimeout(() => start(false), 350);
      } else {
        window.addEventListener('wwm-codes-ready', () => setTimeout(() => start(false), 350), { once: true });
      }
    } else if (key === 'home' || key === 'build') {
      setTimeout(() => start(false), 950);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
