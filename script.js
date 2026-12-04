/* =========================================================
   Prasiddha Adhikari — Interactive Portfolio Script
   Domain: prasiddhaadhikari.info.np
   ========================================================= */

(() => {
  'use strict';

  const CV_DATA = {
    name: 'Prasiddha Adhikari',
    domain: 'prasiddhaadhikari.info.np',
    location: 'Sudharshan Tole, Bharatpur-4, Chitwan, Nepal',
    phone: '+977 9741661134',
    email: 'prasiddhaadhikari056@gmail.com',
    links: {
      linkedin: 'https://www.linkedin.com/in/prasiddhaadhikari/',
      facebook: 'https://www.facebook.com/prasiddha.adhikari.559666',
      youtube: 'https://www.youtube.com/@prasiddhaadhikari478/featured'
    }
  };

  /* ---------- Theme Toggle ---------- */
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('pa-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  themeBtn?.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('pa-theme', next);
    showToast(next === 'dark' ? 'Evening Ledger theme enabled' : 'Daylight Paper theme enabled');
  });

  /* ---------- Print CV ---------- */
  document.getElementById('print-cv')?.addEventListener('click', () => {
    window.print();
  });

  /* ---------- Mobile Menu ---------- */
  const menuBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  menuBtn?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Active Nav & Scroll Reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navAnchors.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  /* ---------- Honors Category Filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const honorCards = document.querySelectorAll('.honor-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      honorCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !matches);
      });
    });
  });

  /* ---------- Participation Live Search ---------- */
  const searchInput = document.getElementById('participation-search');
  const activityCards = document.querySelectorAll('.activity-card');
  const emptyState = document.getElementById('participation-empty');

  searchInput?.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    let visibleCount = 0;

    activityCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const match = !query || text.includes(query);
      card.classList.toggle('hidden', !match);
      if (match) visibleCount += 1;
    });

    emptyState?.classList.toggle('hidden', visibleCount > 0);
  });

  /* ---------- Copy Contact Details ---------- */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast('Copy unavailable in this browser');
      }
    });
  });

  /* ---------- Contact Form (Mailto Composer) ---------- */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const subject = document.getElementById('sender-subject').value.trim();
    const message = document.getElementById('sender-message').value.trim();

    if (!name || !email || !subject || !message) {
      if (formFeedback) {
        formFeedback.textContent = 'Please complete all fields before sending.';
      }
      return;
    }

    const emailBody = `Hello Prasiddha,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
    const mailtoUrl =
      `mailto:${CV_DATA.email}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoUrl;

    if (formFeedback) {
      formFeedback.textContent =
        'Opening your default email client addressed to prasiddhaadhikari056@gmail.com.';
    }
    showToast('Email draft ready');
  });

  /* ---------- Toast Utility ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  }
})();
