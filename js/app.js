// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  // Check if mobile device
  const isMobile = window.innerWidth < 1024;

  // Initialize all interaction managers
  initThemeSwitcher();
  initPreloader();
  if (!isMobile) {
    initCustomCursor();
    initMagneticButtons();
  }
  initCardTilts();
  initScrollAnimations();
  initContactForm();
  initNavbarScroll();
  initAnimatedCharacter();
});

/* ==========================================================================
   1. PRELOADER & INTRO TRANSITION
   ========================================================================== */
function initPreloader() {
  const percentEl = document.getElementById('loader-percent');
  const preloader = document.getElementById('preloader');
  
  if (!percentEl || !preloader) return;

  let count = 0;
  const target = 100;
  const duration = 1200; // Total loading time in ms
  const intervalTime = duration / target;

  const counter = setInterval(() => {
    count++;
    percentEl.textContent = count.toString().padStart(2, '0');

    if (count >= target) {
      clearInterval(counter);
      
      // Delay slightly before transition
      setTimeout(() => {
        // Timeline for intro transition
        const introTl = gsap.timeline({
          onComplete: () => {
            preloader.style.display = 'none';
          }
        });

        introTl.to('#loader-content', {
          opacity: 0,
          y: -50,
          duration: 0.5,
          ease: 'power3.in'
        })
        .to(preloader, {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)', // Slide up clip-path
          duration: 1,
          ease: 'power4.inOut'
        }, '-=0.2')
        .from('.hero-reveal', {
          y: 80,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power4.out'
        }, '-=0.5')
        .from('#hero-canvas-container', {
          opacity: 0,
          scale: 0.95,
          duration: 1.5,
          ease: 'power2.out'
        }, '-=1.2')
        .from('.navbar-reveal', {
          y: -20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out'
        }, '-=1.0')
        .from('#scroll-indicator', {
          opacity: 0,
          y: -10,
          duration: 0.6,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut'
        }, '-=0.4');
      }, 300);
    }
  }, intervalTime);
}

/* ==========================================================================
   2. CUSTOM CURSOR
   ========================================================================== */
function initCustomCursor() {
  const dot = document.querySelector('.custom-cursor-dot');
  const glow = document.querySelector('.custom-cursor-glow');
  
  if (!dot || !glow) return;

  // Track mouse coordinates
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  // Interpolated coordinates (lag effect)
  let dotX = mouseX;
  let dotY = mouseY;
  let glowX = mouseX;
  let glowY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Render loop using gsap ticker for 60fps smoothing
  gsap.ticker.add(() => {
    // 0.25 speed for dot, 0.12 speed for glow (creates lag)
    dotX += (mouseX - dotX) * 0.25;
    dotY += (mouseY - dotY) * 0.25;
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;

    gsap.set(dot, { x: dotX, y: dotY });
    gsap.set(glow, { x: glowX, y: glowY });
  });

  // Hover states
  const hoverElements = document.querySelectorAll('a, button, [role="button"], .interactive-node, .premium-card, input, textarea');
  
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.classList.add('is-hovering');
      glow.classList.add('is-hovering');
    });
    
    el.addEventListener('mouseleave', () => {
      dot.classList.remove('is-hovering');
      glow.classList.remove('is-hovering');
    });
  });

  // Clicking states
  window.addEventListener('mousedown', () => {
    dot.classList.add('is-clicking');
    glow.classList.add('is-clicking');
  });

  window.addEventListener('mouseup', () => {
    dot.classList.remove('is-clicking');
    glow.classList.remove('is-clicking');
  });
}

/* ==========================================================================
   3. MAGNETIC BUTTONS
   ========================================================================== */
function initMagneticButtons() {
  const magnets = document.querySelectorAll('.btn-magnetic');

  magnets.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      // Calculate mouse position relative to button center
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Magnetic pull (max 15px movement)
      gsap.to(btn, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      // Pull inner text/content slightly faster
      const text = btn.querySelector('.btn-magnetic-text');
      if (text) {
        gsap.to(text, {
          x: x * 0.15,
          y: y * 0.15,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });

    btn.addEventListener('mouseleave', () => {
      // Reset position
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      });
      
      const text = btn.querySelector('.btn-magnetic-text');
      if (text) {
        gsap.to(text, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: 'elastic.out(1, 0.3)'
        });
      }
    });
  });
}

/* ==========================================================================
   4. 3D CARD TILT EFFECT & MOUSE GLOW PATH
   ========================================================================== */
function initCardTilts() {
  const cards = document.querySelectorAll('.premium-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Set custom properties for hover radial shine overlay
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // 3D Rotation Math (max 6 degrees tilt)
      const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 6;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;

      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        transformPerspective: 1000,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: 'power2.out'
      });
    });
  });

  // Mouse Flashlight Glow on Hero Background Grid
  const heroSection = document.getElementById('home');
  const flashlight = document.querySelector('.radial-flashlight');
  
  if (heroSection && flashlight) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      gsap.to(flashlight, {
        left: x,
        top: y,
        duration: 0.1,
        ease: 'power1.out'
      });
    });
  }
}

/* ==========================================================================
   5. SCROLL TRIGGER REVEALS
   ========================================================================== */
function initScrollAnimations() {
  // Fade and slide reveals for sections and items
  const scrollElements = [
    { target: '.section-title-reveal', y: 40, duration: 1, stagger: 0.1 },
    { target: '.about-item-reveal', y: 30, duration: 0.8, stagger: 0.15 },
    { target: '.tech-category-card', y: 40, duration: 0.8, stagger: 0.1 },
    { target: '.project-reveal', y: 50, duration: 1.2, stagger: 0.2 },
    { target: '.feature-card-reveal', y: 30, duration: 0.8, stagger: 0.08 },
    { target: '.timeline-card-reveal', y: 40, duration: 0.9, stagger: 0.2 },
    { target: '.mini-card-reveal', y: 30, duration: 0.7, stagger: 0.05 }
  ];

  scrollElements.forEach(item => {
    const elList = document.querySelectorAll(item.target);
    if (elList.length === 0) return;

    gsap.from(elList, {
      scrollTrigger: {
        trigger: elList[0].parentElement,
        start: 'top 82%',
        toggleActions: 'play none none none'
      },
      y: item.y,
      opacity: 0,
      duration: item.duration,
      stagger: item.stagger,
      ease: 'power3.out'
    });
  });

  // Animated Counting Statistics (About Section)
  const statsList = document.querySelectorAll('.stat-count');
  if (statsList.length > 0) {
    statsList.forEach(stat => {
      const targetVal = parseFloat(stat.getAttribute('data-value'));
      const isDecimal = stat.getAttribute('data-decimal') === 'true';

      gsap.fromTo(stat, { textContent: 0 }, {
        scrollTrigger: {
          trigger: stat,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        textContent: targetVal,
        duration: 2,
        ease: 'power2.out',
        snap: { textContent: isDecimal ? 0.01 : 1 },
        onUpdate: function() {
          if (isDecimal) {
            stat.textContent = parseFloat(this.targets()[0].textContent).toFixed(2);
          } else {
            stat.textContent = Math.floor(this.targets()[0].textContent);
          }
        }
      });
    });
  }

  // Draw Vertical Education Timeline Progress Bar
  const timelineLine = document.querySelector('.timeline-line-filled');
  const timelineSection = document.querySelector('#education');
  
  if (timelineLine && timelineSection) {
    gsap.fromTo(timelineLine, 
      { height: '0%' },
      {
        scrollTrigger: {
          trigger: timelineSection,
          start: 'top 40%',
          end: 'bottom 60%',
          scrub: true
        },
        height: '100%',
        ease: 'none'
      }
    );
  }

  // Floating Back-to-top button show/hide
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 800) {
        gsap.to(backToTopBtn, { opacity: 1, scale: 1, y: 0, duration: 0.3, pointerEvents: 'auto' });
      } else {
        gsap.to(backToTopBtn, { opacity: 0, scale: 0.8, y: 10, duration: 0.3, pointerEvents: 'none' });
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Smooth Scroll Anchor Links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        const offset = 80; // Navbar offset
        const targetPos = targetSection.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });

        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobile-menu');
        const burgerBtn = document.getElementById('burger-btn');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
          burgerBtn.classList.remove('is-active');
        }
      }
    });
  });
}

/* ==========================================================================
   6. CONTACT FORM HANDLING
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const alertEl = document.getElementById('form-alert');
  
  if (!form || !alertEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    // Simple Regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      showAlert('Please fill in all fields.', 'error');
      return;
    }

    if (!emailRegex.test(email)) {
      showAlert('Please enter a valid email address.', 'error');
      return;
    }

    // Submit state loading simulation
    const btnText = document.getElementById('submit-btn-text');
    const btnIcon = document.getElementById('submit-btn-icon');
    const originalText = btnText.textContent;
    
    btnText.textContent = 'Sending Message...';
    btnIcon.className = 'fas fa-spinner animate-spin ml-2';

    // Simulate sending message
    setTimeout(() => {
      showAlert('Message sent successfully! Thank you.', 'success');
      form.reset();
      
      btnText.textContent = originalText;
      btnIcon.className = 'fas fa-paper-plane ml-2';
    }, 1500);
  });

  function showAlert(msg, type) {
    alertEl.textContent = msg;
    alertEl.className = 'text-sm text-center py-2 px-4 rounded border transition-all duration-300 ';
    
    if (type === 'success') {
      alertEl.classList.add('bg-emerald-950/40', 'border-emerald-500/30', 'text-emerald-400');
    } else {
      alertEl.classList.add('bg-rose-950/40', 'border-rose-500/30', 'text-rose-400');
    }
    
    alertEl.classList.remove('hidden');
    gsap.fromTo(alertEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3 });

    setTimeout(() => {
      gsap.to(alertEl, {
        opacity: 0,
        y: -10,
        duration: 0.3,
        onComplete: () => alertEl.classList.add('hidden')
      });
    }, 4000);
  }
}

/* ==========================================================================
   7. STICKY NAVBAR GLASSPHISM
   ========================================================================== */
function initNavbarScroll() {
  const header = document.querySelector('header');
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-link');
  const burgerBtn = document.getElementById('burger-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!header) return;

  // On Scroll changes
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('backdrop-blur-md', 'bg-black/60', 'border-b', 'border-white/10');
      header.classList.remove('bg-transparent');
    } else {
      header.classList.remove('backdrop-blur-md', 'bg-black/60', 'border-b', 'border-white/10');
      header.classList.add('bg-transparent');
    }

    // Active Section Indicator
    let currentSectionId = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('text-cyan-400', 'text-glow');
      item.classList.add('text-gray-400');
      
      if (item.getAttribute('href') === `#${currentSectionId}`) {
        item.classList.remove('text-gray-400');
        item.classList.add('text-cyan-400', 'text-glow');
      }
    });
  });

  // Mobile Hamburger Toggle
  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      burgerBtn.classList.toggle('is-active');
      
      if (!mobileMenu.classList.contains('hidden')) {
        gsap.from('#mobile-menu a', {
          x: -20,
          opacity: 0,
          stagger: 0.08,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });
  }
}

/* ==========================================================================
   8. DARK & LIGHT MODE THEME SWITCHER
   ========================================================================== */
function initThemeSwitcher() {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const htmlEl = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'light') {
      htmlEl.classList.remove('dark');
      themeToggleBtns.forEach(btn => {
        const icon = btn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-moon text-slate-800 dark:text-cyan-400';
      });
      // Adjust cursor color
      const dot = document.querySelector('.custom-cursor-dot');
      if (dot) dot.style.backgroundColor = '#2563eb';
    } else {
      htmlEl.classList.add('dark');
      themeToggleBtns.forEach(btn => {
        const icon = btn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-sun text-slate-800 dark:text-cyan-400';
      });
      // Adjust cursor color
      const dot = document.querySelector('.custom-cursor-dot');
      if (dot) dot.style.backgroundColor = '#00f0ff';
    }
    window.dispatchEvent(new CustomEvent('themechanged', { detail: { theme } }));
  }

  // Determine current theme
  let savedTheme = localStorage.getItem('theme');
  if (!savedTheme) {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      savedTheme = 'light';
    } else {
      savedTheme = 'dark'; // default
    }
  }
  applyTheme(savedTheme);

  // Bind clicks
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = htmlEl.classList.contains('dark') ? 'light' : 'dark';
      localStorage.setItem('theme', currentTheme);
      applyTheme(currentTheme);
    });
  });
}

/* ==========================================================================
   9. INTERACTIVE ANIMATED CHARACTER
   ========================================================================== */
function initAnimatedCharacter() {
  const charContainer = document.querySelector('.character-container');
  const bubbleText = document.getElementById('char-bubble-text');
  
  if (!charContainer || !bubbleText) return;

  const phrases = [
    "Let's build something!",
    "Need a PHP/Laravel expert?",
    "Hover cards to tilt them!",
    "I craft 60 FPS interfaces.",
    "BCA + Web Dev = 🚀",
    "Clean database schemas rule!",
    "Hello from West Bengal!",
    "Check out Quigly below!",
    "Light or Dark theme? Toggle it!"
  ];

  // Pick random phrase on hover
  charContainer.addEventListener('mouseenter', () => {
    const randomIndex = Math.floor(Math.random() * phrases.length);
    bubbleText.textContent = phrases[randomIndex];
  });

  // Clicking character triggers y-axis rotation
  const charBody = document.querySelector('.character-body');
  if (charBody) {
    charBody.addEventListener('click', () => {
      gsap.to(charBody, {
        rotateY: '+=360',
        duration: 0.8,
        ease: 'power2.out',
        onComplete: () => {
          gsap.set(charBody, { rotateY: 0 });
        }
      });
      bubbleText.textContent = "Hahaha, that tickles! 🤖";
    });
  }
}
