/* ============================================================
   FC REGALIA — MAIN.JS
   UI rendering, interactions, animations
   ============================================================ */

'use strict';

/* ── Header Scroll Behavior ────────────────────────────────── */
(function () {
  const header = document.getElementById('header');
  let lastY = 0;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastY = y;
  }, { passive: true });
})();

/* ── Hamburger Menu ─────────────────────────────────────────── */
(function () {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('mobileNav');

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ── Scroll Reveal ──────────────────────────────────────────── */
(function () {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  const observe = () => {
    document.querySelectorAll('.scroll-reveal').forEach(el => io.observe(el));
  };

  // observe after DOM renders
  requestAnimationFrame(observe);
})();

/* ── Count-up Animation ─────────────────────────────────────── */
(function () {
  const statNums = document.querySelectorAll('.stat-num[data-target]');
  let animated = false;

  const ease = (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

  const animateCount = (el, target, duration = 2000) => {
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(ease(t) * target);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver((entries) => {
    if (!animated && entries.some(e => e.isIntersecting)) {
      animated = true;
      statNums.forEach(el => {
        animateCount(el, parseInt(el.dataset.target, 10));
      });
    }
  }, { threshold: 0.3 });

  if (statNums.length) io.observe(document.getElementById('hero'));
})();

/* ── NEWS ───────────────────────────────────────────────────── */
(function () {
  const grid = document.getElementById('newsGrid');
  if (!grid) return;

  NEWS_DATA.forEach((item, i) => {
    const delay = i < 3 ? `delay-${(i + 1) * 100}` : '';
    const card = document.createElement('article');
    card.className = `news-card scroll-reveal ${delay}`;
    card.innerHTML = `
      <div class="news-meta">
        <span class="news-date">${item.date}</span>
        <span class="news-tag">${item.tag}</span>
      </div>
      <p class="news-title">${item.title}</p>
    `;
    grid.appendChild(card);
  });
})();

/* ── MATCH RESULTS ──────────────────────────────────────────── */
(function () {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const list = document.getElementById('resultList');
  if (!list || !tabBtns.length) return;

  let currentCategory = 'U-15';

  const badgeLabel = { win: '勝', lose: '負', draw: '分' };
  const badgeClass = { win: 'badge-win', lose: 'badge-lose', draw: 'badge-draw' };

  const renderResults = (category) => {
    const data = MATCH_DATA[category] || [];
    list.innerHTML = '';
    data.forEach((item, i) => {
      const el = document.createElement('div');
      el.className = 'result-item scroll-reveal';
      if (i < 3) el.classList.add(`delay-${(i + 1) * 100}`);
      el.innerHTML = `
        <span class="result-date">${item.date}</span>
        <span class="result-competition">${item.competition}</span>
        <div class="result-score-wrap">
          <span class="result-team">${item.home}</span>
          <span class="result-score">${item.score}</span>
          <span class="result-team away">${item.away}</span>
          <span class="result-badge ${badgeClass[item.result]}">${badgeLabel[item.result]}</span>
        </div>
      `;
      list.appendChild(el);
    });

    // Re-trigger scroll reveal for newly added elements
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    list.querySelectorAll('.scroll-reveal').forEach(el => io.observe(el));
  };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.category;
      renderResults(currentCategory);
    });
  });

  renderResults(currentCategory);
})();

/* ── ACHIEVEMENT ────────────────────────────────────────────── */
(function () {
  const grid = document.getElementById('achievementGrid');
  if (grid) {
    ACHIEVEMENT_DATA.forEach((item, i) => {
      const card = document.createElement('div');
      card.className = `ach-card scroll-reveal delay-${(i + 1) * 100}`;
      card.innerHTML = `
        <div class="ach-num" data-ach-target="${item.num}">${item.num}<span class="ach-unit">${item.unit}</span></div>
        <div class="ach-label">${item.label}</div>
        <div class="ach-sub">${item.sub.replace(/\n/g, '<br>')}</div>
      `;
      grid.appendChild(card);
    });
  }

  const timeline = document.getElementById('timeline');
  if (timeline) {
    TIMELINE_DATA.forEach((item, i) => {
      const el = document.createElement('div');
      el.className = `tl-item scroll-reveal delay-${(i + 1) * 100}`;
      el.innerHTML = `
        <div class="tl-year">${item.year}</div>
        <div class="tl-text">${item.text}</div>
        <div class="tl-detail">${item.detail}</div>
      `;
      timeline.appendChild(el);
    });
  }
})();

/* ── PLAYERS ────────────────────────────────────────────────── */
(function () {
  const grid = document.getElementById('playersGrid');
  if (!grid) return;

  PLAYER_DATA.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = `player-card scroll-reveal delay-${(i + 1) * 100}`;
    card.innerHTML = `
      <img
        src="${p.img}"
        alt="${p.name}"
        loading="lazy"
      />
      <div class="player-overlay">
        <div class="player-num">${p.num}</div>
        <div class="player-pos">${p.pos}</div>
        <div class="player-name">${p.name}</div>
        <div class="player-name-en">${p.nameEn}</div>
        <div class="player-category">${p.category}</div>
      </div>
    `;
    grid.appendChild(card);
  });
})();

/* ── STAFF ──────────────────────────────────────────────────── */
(function () {
  const grid = document.getElementById('staffGrid');
  if (!grid) return;

  STAFF_DATA.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = `staff-card scroll-reveal delay-${(i + 1) * 100}`;
    card.innerHTML = `
      <div class="staff-img-wrap">
        <img src="${s.img}" alt="${s.name}" loading="lazy" />
      </div>
      <div class="staff-role">${s.role}</div>
      <div class="staff-name">${s.name}</div>
      <div class="staff-name-en">${s.nameEn}</div>
      <div class="staff-career">${s.career.replace(/\n/g, '<br>')}</div>
      <span class="staff-license">${s.license}</span>
    `;
    grid.appendChild(card);
  });
})();

/* ── PARTNER ────────────────────────────────────────────────── */
(function () {
  const grid = document.getElementById('partnerGrid');
  if (!grid) return;

  PARTNER_DATA.forEach((p, i) => {
    const item = document.createElement('div');
    item.className = `partner-item scroll-reveal delay-${(i % 4) * 100}`;
    item.innerHTML = `
      <div class="partner-icon">${p.icon}</div>
      <div class="partner-name">${p.name}</div>
      <div class="partner-cat">${p.cat}</div>
    `;
    grid.appendChild(item);
  });
})();

/* ── Active nav highlight on scroll ─────────────────────────── */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-desktop a[href^="#"]');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--white)'
            : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(s => io.observe(s));
})();

/* ── Smooth scroll for all anchors ──────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
