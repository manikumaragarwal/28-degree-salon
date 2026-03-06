/* ========================================
   28 DEGREE SALON — SCRIPT.JS
   All GSAP animations, custom cursor,
   and micro-interactions.
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // ============ CUSTOM CURSOR ============
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let followerX = 0, followerY = 0;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  if (!isTouch) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      followerX += (mouseX - followerX) * 0.1;
      followerY += (mouseY - followerY) * 0.1;

      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';

      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Expand cursor on interactive elements
    const interactives = document.querySelectorAll('a, button, .filter-pill, .gallery-item, .diptych-slider');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('expanded');
        follower.classList.add('expanded');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('expanded');
        follower.classList.remove('expanded');
      });
    });
  }

  // ============ NAVBAR SCROLL ============
  const navbar = document.getElementById('navbar');
  const hero = document.getElementById('hero');

  ScrollTrigger.create({
    trigger: hero,
    start: 'bottom top',
    onEnter: () => navbar.classList.add('scrolled'),
    onLeaveBack: () => navbar.classList.remove('scrolled'),
  });

  // Also check on scroll for immediate feedback
  window.addEventListener('scroll', () => {
    if (window.scrollY > window.innerHeight * 0.8) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ============ MOBILE MENU ============
  const hamburger = document.getElementById('navHamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ============ HERO ANIMATIONS ============
  const heroTL = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.2 } });

  heroTL
    .to('.hero-part1', { opacity: 1, y: 0, duration: 1 }, 0.3)
    .from('.hero-part1', { y: 50 }, 0.3)
    .to('.hero-part2', { opacity: 1, y: 0, duration: 1.2 }, 0.5)
    .from('.hero-part2', { y: 60 }, 0.5)
    .to('.hero-sub', { opacity: 0.6, y: 0, duration: 1 }, 0.7)
    .from('.hero-sub', { y: 40 }, 0.7)
    .to('.hero-cta', { opacity: 1, y: 0, duration: 1 }, 0.9)
    .from('.hero-cta', { y: 30 }, 0.9)
    .to('.scroll-indicator', { opacity: 1, duration: 0.8 }, 1.2);

  // Hide scroll indicator after first scroll
  const scrollIndicator = document.getElementById('scrollIndicator');
  let hasScrolled = false;
  window.addEventListener('scroll', () => {
    if (!hasScrolled && window.scrollY > 50) {
      hasScrolled = true;
      scrollIndicator.classList.add('hidden');
    }
  }, { passive: true });

  // ============ RITUAL CARDS ENTRANCE ============
  gsap.utils.toArray('.ritual-card').forEach((card, i) => {
    gsap.to(card, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
      },
      delay: i * 0.12,
    });
  });

  // ============ COLOUR DIAL SWATCH NAMES ============
  const swatchNames = ['Warm Ash', 'Cool Platinum', 'Rich Brunette', 'Vibrant Copper', 'Rose Gold'];
  const swatchDescs = ['Undertone: Neutral Warm', 'Undertone: Cool Blue', 'Undertone: Deep Warm', 'Undertone: Warm Red', 'Undertone: Pink Warm'];
  const swatchEl = document.getElementById('swatchName');
  const descEl = swatchEl?.nextElementSibling;
  let swatchIdx = 0;

  setInterval(() => {
    swatchIdx = (swatchIdx + 1) % swatchNames.length;
    if (swatchEl) {
      gsap.to(swatchEl, {
        opacity: 0, duration: 0.3, onComplete: () => {
          swatchEl.textContent = swatchNames[swatchIdx];
          if (descEl) descEl.textContent = swatchDescs[swatchIdx];
          gsap.to(swatchEl, { opacity: 1, duration: 0.3 });
        }
      });
    }
  }, 1600);

  // ============ DIPTYCH SLIDER ============
  const diptychSlider = document.getElementById('diptychSlider');
  if (diptychSlider) {
    const diptych = diptychSlider.parentElement;
    let isDragging = false;

    function updateSlider(clientX) {
      const rect = diptych.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(5, Math.min(95, pct));
      diptychSlider.style.left = pct + '%';
      diptych.querySelector('.diptych-before').style.width = pct + '%';
      diptych.querySelector('.diptych-after').style.width = (100 - pct) + '%';
    }

    diptychSlider.addEventListener('mousedown', () => isDragging = true);
    diptychSlider.addEventListener('touchstart', () => isDragging = true, { passive: true });

    document.addEventListener('mousemove', (e) => { if (isDragging) updateSlider(e.clientX); });
    document.addEventListener('touchmove', (e) => { if (isDragging) updateSlider(e.touches[0].clientX); }, { passive: true });
    document.addEventListener('mouseup', () => isDragging = false);
    document.addEventListener('touchend', () => isDragging = false);

    // Auto-sweep
    let autoSweep;
    function startAutoSweep() {
      let pos = 20;
      let dir = 1;
      autoSweep = setInterval(() => {
        pos += dir * 0.5;
        if (pos >= 80) dir = -1;
        if (pos <= 20) dir = 1;
        const rect = diptych.getBoundingClientRect();
        updateSlider(rect.left + (pos / 100) * rect.width);
      }, 30);
    }

    startAutoSweep();

    diptychSlider.addEventListener('mousedown', () => clearInterval(autoSweep));
    diptychSlider.addEventListener('touchstart', () => clearInterval(autoSweep), { passive: true });
  }

  // ============ SKIN MONITOR ANIMATION ============
  const monitorBars = document.querySelectorAll('.bar-fill');
  function animateMonitor() {
    monitorBars.forEach(bar => {
      const baseVal = parseInt(bar.style.getPropertyValue('--fill'));
      const randomVal = baseVal + Math.floor(Math.random() * 10 - 5);
      const clamped = Math.max(40, Math.min(99, randomVal));
      bar.style.setProperty('--fill', clamped + '%');
      const valEl = bar.closest('.monitor-row')?.querySelector('.monitor-val');
      if (valEl) valEl.textContent = clamped + '%';
    });
  }
  setInterval(animateMonitor, 2500);

  // ============ PHILOSOPHY WORD-BY-WORD ============
  function splitWords(el) {
    const text = el.textContent;
    el.innerHTML = '';
    text.split(' ').forEach(word => {
      const span = document.createElement('span');
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      span.style.transform = 'translateY(30px)';
      span.innerHTML = word === 'ritual.' ? '<em>ritual.</em>' : word;
      span.innerHTML += '&nbsp;';
      el.appendChild(span);
    });
    return el.querySelectorAll('span');
  }

  const manifesto1 = document.getElementById('manifesto1');
  const manifesto2 = document.getElementById('manifesto2');

  if (manifesto1 && manifesto2) {
    const words1 = splitWords(manifesto1);
    const words2 = splitWords(manifesto2);

    gsap.to(words1, {
      opacity: 1, y: 0, duration: 0.6,
      stagger: 0.05,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.manifesto', start: 'top 80%' },
    });

    gsap.to(words2, {
      opacity: 1, y: 0, duration: 0.8,
      stagger: 0.07,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.manifesto', start: 'top 70%' },
    });
  }

  // ============ PROCESS STICKY STACK ============
  const processCards = gsap.utils.toArray('.process-card');

  processCards.forEach((card, i) => {
    if (i < processCards.length - 1) {
      ScrollTrigger.create({
        trigger: card,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        pinSpacing: false,
      });

      gsap.to(card, {
        scale: 0.92,
        filter: 'blur(12px)',
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: {
          trigger: processCards[i + 1],
          start: 'top bottom',
          end: 'top top',
          scrub: true,
        },
      });
    }
  });

  // ============ GALLERY FILTER ============
  const filterPills = document.querySelectorAll('.filter-pill');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filter = pill.dataset.filter;
      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.classList.remove('filtered-out');
        } else {
          item.classList.add('filtered-out');
        }
      });
    });
  });

  // Gallery items entrance
  gsap.utils.toArray('.gallery-item').forEach((item, i) => {
    gsap.from(item, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
      delay: i * 0.06,
      scrollTrigger: {
        trigger: item,
        start: 'top 90%',
      },
    });
  });

  // ============ REVIEW CARDS ENTRANCE ============
  gsap.utils.toArray('.review-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'power3.out',
      delay: i * 0.15,
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
      },
    });
  });

  // ============ BOOKING CARD ENTRANCE ============
  gsap.from('.booking-card', {
    opacity: 0,
    y: 60,
    scale: 0.95,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.booking',
      start: 'top 70%',
    },
  });

  // ============ SECTION HEADINGS ENTRANCE ============
  gsap.utils.toArray('.section-heading').forEach(heading => {
    gsap.from(heading, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: heading,
        start: 'top 85%',
      },
    });
  });

  gsap.utils.toArray('.micro-label').forEach(label => {
    gsap.from(label, {
      opacity: 0,
      x: -20,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: label,
        start: 'top 85%',
      },
    });
  });

  // ============ FLOATING WHATSAPP ============
  const floatingWA = document.getElementById('floatingWA');
  setTimeout(() => {
    floatingWA.classList.add('visible');
  }, 3000);

  // ============ SMOOTH SCROLL NAV ============
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ============ LASER GRID DOTS (Canvas 2) ============
  const laserSvg = document.querySelector('.laser-grid');
  if (laserSvg) {
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 8; col++) {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', 30 + col * 50);
        circle.setAttribute('cy', 50 + row * 55);
        circle.setAttribute('r', '3');
        circle.setAttribute('fill', '#2C2C2C');
        circle.classList.add('grid-dot');
        laserSvg.appendChild(circle);
      }
    }

    // Animate dots
    const dots = laserSvg.querySelectorAll('.grid-dot');
    function illuminateDots() {
      dots.forEach((dot, i) => {
        setTimeout(() => {
          dot.setAttribute('fill', '#C9A84C');
          setTimeout(() => dot.setAttribute('fill', '#2C2C2C'), 500);
        }, i * 60);
      });
    }
    illuminateDots();
    setInterval(illuminateDots, 3000);
  }

  // ============ MANIFESTO CREDITS ENTRANCE ============
  gsap.from('.manifesto-credits', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.manifesto-credits',
      start: 'top 85%',
    },
  });

  gsap.from('.manifesto-sub', {
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.manifesto-sub',
      start: 'top 85%',
    },
  });

});
