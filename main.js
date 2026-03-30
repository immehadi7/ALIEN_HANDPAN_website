/* ============================================
   ALIEN HANDPAN — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Navbar scroll effect ---- */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Mobile hamburger menu ---- */
  const hamburger    = document.querySelector('.nav__hamburger');
  const mobileMenu   = document.querySelector('.nav__mobile-menu');
  const mobileLinks  = document.querySelectorAll('.nav__mobile-link');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Smooth scroll ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--nav-height')) || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset - 20;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- Active nav link highlighting ---- */
  const navLinks = document.querySelectorAll('.nav__link');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === 'index.html' && href === '../index.html')) {
      link.classList.add('active');
    }
  });

  /* ---- Scroll reveal ---- */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    reveals.forEach(el => observer.observe(el));
  }

  /* ---- Scale Tabs (Home Page) ---- */
  const scaleTabs    = document.querySelectorAll('.scale-tab');
  const scaleDisplay = document.querySelector('.scale-display');

  const scaleData = {
    'kurd': {
      name: 'D Kurd',
      notes: 'D3 — A3 Bb3 C4 D4 E4 F4 G4 A4',
      desc: 'The Kurd scale is one of the most popular scales for handpan, known for its deeply meditative and slightly melancholic tone. Perfect for solo performances and meditation sessions.',
      color: 'rgba(200, 151, 74, 0.15)'
    },
    'amara': {
      name: 'E Amara',
      notes: 'E3 — B3 C#4 D4 E4 F#4 G4 A4 B4',
      desc: 'The Amara scale carries a hauntingly beautiful, introspective quality. Rooted in E, it bridges Eastern and Western musical sensibilities with extraordinary grace.',
      color: 'rgba(106, 143, 168, 0.15)'
    },
    'pygmy': {
      name: 'C# Pygmy',
      notes: 'C#3 — G#3 A3 B3 C#4 D#4 E4 F#4 G#4',
      desc: 'Deeply rooted in African musical traditions, the Pygmy scale evokes the essence of ancient forests and primal rhythms. Hypnotic, earthy, and profoundly moving.',
      color: 'rgba(80, 160, 100, 0.1)'
    },
    'celtic': {
      name: 'D Celtic Minor',
      notes: 'D3 — A3 C4 D4 E4 F4 G4 A4 C5',
      desc: 'With its distinctive modal flavour, the Celtic Minor scale transports the listener to misty highlands and ancient stone circles. Evocative and timeless.',
      color: 'rgba(160, 100, 200, 0.1)'
    },
    'integral': {
      name: 'F# Integral',
      notes: 'F#3 — C#4 D4 E4 F#4 G#4 A4 B4 C#5',
      desc: 'The Integral scale offers a bright, joyful counterpart to the minor scales. Its major quality uplifts and energises, making it ideal for collaborative and celebratory music.',
      color: 'rgba(200, 160, 74, 0.15)'
    }
  };

  if (scaleTabs.length && scaleDisplay) {
    scaleTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        scaleTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const key  = tab.dataset.scale;
        const data = scaleData[key];
        if (!data) return;

        const nameEl  = scaleDisplay.querySelector('.scale-display__name');
        const notesEl = scaleDisplay.querySelector('.scale-display__notes');
        const descEl  = scaleDisplay.querySelector('.scale-display__desc');

        if (nameEl)  nameEl.textContent  = data.name;
        if (notesEl) notesEl.textContent = data.notes;
        if (descEl)  descEl.textContent  = data.desc;

        // Update pan glow colour
        const panSvg = scaleDisplay.querySelector('.handpan-svg');
        if (panSvg) {
          panSvg.style.filter = `drop-shadow(0 0 40px ${data.color.replace('rgba', 'rgb').replace(/, 0\.\d+\)/, ')')})`;
        }
      });
    });
  }

  /* ---- Shop View Toggle ---- */
  const viewBtns   = document.querySelectorAll('.view-toggle-btn');
  const productsGrid = document.querySelector('.shop__products-grid');

  if (viewBtns.length && productsGrid) {
    viewBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        viewBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        productsGrid.classList.toggle('list-view', btn.dataset.view === 'list');
      });
    });
  }

  /* ---- Contact Form Submit ---- */
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn    = contactForm.querySelector('[type="submit"]');
      const orig   = btn.innerHTML;
      btn.innerHTML = '<span>Sending…</span>';
      btn.disabled  = true;

      setTimeout(() => {
        btn.innerHTML = '<span>Message Sent ✓</span>';
        btn.style.background = '#2a6040';
        setTimeout(() => {
          btn.innerHTML = orig;
          btn.disabled  = false;
          btn.style.background = '';
          contactForm.reset();
        }, 3000);
      }, 1400);
    });
  }

  /* ---- Price Range Filter ---- */
  const priceRange = document.querySelector('.price-range input[type="range"]');
  const priceMax   = document.querySelector('.price-range .max-val');
  if (priceRange && priceMax) {
    priceRange.addEventListener('input', () => {
      priceMax.textContent = '$' + parseInt(priceRange.value).toLocaleString();
      const pct = ((priceRange.value - priceRange.min) / (priceRange.max - priceRange.min)) * 100;
      priceRange.style.background =
        `linear-gradient(90deg, var(--color-primary) ${pct}%, var(--color-border) ${pct}%)`;
    });
  }

  /* ---- Page Enter Animation ---- */
  document.body.classList.add('page-enter');

});
