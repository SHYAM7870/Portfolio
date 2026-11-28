// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  const isMobile = window.innerWidth < 1024;

  initThemeSwitcher();
  initPreloader();
  if (!isMobile) {
    initCustomCursor();
    initMagneticButtons();
  }
  initScrollProgress();
  initTypewriter();
  initCardTilts();
  initScrollAnimations();
  initAboutTerminal();
  initSkillFilter();
  initProjectFilter();
  initQuiglyInteractiveDemo();
  initSmartMedTrackDemo();
  initCopyUtilities();
  initCvDownload();
  initCommandPalette();
  initCvModal();
  initContactForm();
  initNavbarScroll();
  initAnimatedCharacter();
});

/* ==========================================================================
   0. TOAST HELPER
   ========================================================================== */
let toastTimeout = null;
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const toastText = document.getElementById('toast-text');
  if (!toast || !toastText) return;

  toastText.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2600);
}

/* ==========================================================================
   1. PRELOADER & INTRO TRANSITION
   ========================================================================== */
function initPreloader() {
  const percentEl = document.getElementById('loader-percent');
  const preloader = document.getElementById('preloader');

  if (!percentEl || !preloader) return;

  let count = 0;
  const target = 100;
  const duration = 800;
  const intervalTime = duration / target;

  const counter = setInterval(() => {
    count += 2;
    if (count > target) count = target;
    percentEl.textContent = count.toString().padStart(2, '0');

    if (count >= target) {
      clearInterval(counter);

      setTimeout(() => {
        const introTl = gsap.timeline({
          onComplete: () => {
            preloader.style.display = 'none';
          }
        });

        introTl.to('#loader-content', {
          opacity: 0,
          y: -40,
          duration: 0.4,
          ease: 'power3.in'
        })
        .to(preloader, {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
          duration: 0.85,
          ease: 'power4.inOut'
        }, '-=0.15')
        .from('.hero-reveal', {
          y: 60,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power4.out'
        }, '-=0.45')
        .from('#hero-canvas-container', {
          opacity: 0,
          scale: 0.96,
          duration: 1.2,
          ease: 'power2.out'
        }, '-=1.0')
        .from('.navbar-reveal', {
          y: -16,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out'
        }, '-=0.8')
        .from('#scroll-indicator', {
          opacity: 0,
          y: -10,
          duration: 0.6,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut'
        }, '-=0.3');
      }, 180);
    }
  }, intervalTime);
}

/* ==========================================================================
   1B. SCROLL PROGRESS & HERO TYPEWRITER
   ========================================================================== */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  });
}

function initTypewriter() {
  const el = document.getElementById('hero-role-typewriter');
  if (!el) return;

  const roles = [
    'PHP / Laravel Full-Stack Developer',
    'MySQL Schema & Backend Architect',
    'E-Commerce & AI Integration Builder',
    'BCA Student @ CCLMS (MAKAUT)'
  ];

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let isDeleting = true;

  function tick() {
    const current = roles[roleIdx];
    if (isDeleting) {
      charIdx--;
      el.textContent = current.substring(0, charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 28);
    } else {
      charIdx++;
      el.textContent = current.substring(0, charIdx);
      if (charIdx === current.length) {
        isDeleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 52);
    }
  }

  setTimeout(tick, 2400);
}

/* ==========================================================================
   2. CUSTOM CURSOR
   ========================================================================== */
function initCustomCursor() {
  const dot = document.querySelector('.custom-cursor-dot');
  const glow = document.querySelector('.custom-cursor-glow');

  if (!dot || !glow) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let dotX = mouseX;
  let dotY = mouseY;
  let glowX = mouseX;
  let glowY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  gsap.ticker.add(() => {
    dotX += (mouseX - dotX) * 0.25;
    dotY += (mouseY - dotY) * 0.25;
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;

    gsap.set(dot, { x: dotX, y: dotY });
    gsap.set(glow, { x: glowX, y: glowY });
  });

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, [role="button"], .interactive-node, .premium-card, input, textarea')) {
      dot.classList.add('is-hovering');
      glow.classList.add('is-hovering');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, [role="button"], .interactive-node, .premium-card, input, textarea')) {
      dot.classList.remove('is-hovering');
      glow.classList.remove('is-hovering');
    }
  });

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
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(btn, {
        x: x * 0.28,
        y: y * 0.28,
        duration: 0.3,
        ease: 'power2.out'
      });

      const text = btn.querySelector('.btn-magnetic-text');
      if (text) {
        gsap.to(text, {
          x: x * 0.12,
          y: y * 0.12,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });

    btn.addEventListener('mouseleave', () => {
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

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 4.5;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 4.5;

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
        duration: 0.12,
        ease: 'power1.out'
      });
    });
  }
}

/* ==========================================================================
   5. SCROLL TRIGGER REVEALS
   ========================================================================== */
function initScrollAnimations() {
  const scrollElements = [
    { target: '.section-title-reveal', y: 35, duration: 0.9, stagger: 0.1 },
    { target: '.about-item-reveal', y: 28, duration: 0.8, stagger: 0.12 },
    { target: '.tech-category-card', y: 32, duration: 0.75, stagger: 0.08 },
    { target: '.project-reveal', y: 40, duration: 0.95, stagger: 0.15 },
    { target: '.feature-card-reveal', y: 26, duration: 0.7, stagger: 0.06 },
    { target: '.timeline-card-reveal', y: 36, duration: 0.85, stagger: 0.15 },
    { target: '.mini-card-reveal', y: 24, duration: 0.65, stagger: 0.05 }
  ];

  scrollElements.forEach(item => {
    const elList = document.querySelectorAll(item.target);
    if (elList.length === 0) return;

    elList.forEach((el, idx) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none'
        },
        y: item.y,
        opacity: 0,
        duration: item.duration,
        delay: (idx % 4) * (item.stagger * 0.5),
        ease: 'power3.out'
      });
    });
  });

  const statsList = document.querySelectorAll('.stat-count');
  statsList.forEach(stat => {
    const targetVal = parseFloat(stat.getAttribute('data-value'));
    const isDecimal = stat.getAttribute('data-decimal') === 'true';

    gsap.fromTo(stat, { textContent: 0 }, {
      scrollTrigger: {
        trigger: stat,
        start: 'top 88%',
        toggleActions: 'play none none none'
      },
      textContent: targetVal,
      duration: 1.8,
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

  const timelineLine = document.querySelector('.timeline-line-filled');
  const timelineSection = document.querySelector('#education');

  if (timelineLine && timelineSection) {
    gsap.fromTo(timelineLine,
      { height: '0%' },
      {
        scrollTrigger: {
          trigger: timelineSection,
          start: 'top 45%',
          end: 'bottom 65%',
          scrub: true
        },
        height: '100%',
        ease: 'none'
      }
    );
  }

  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 700) {
        gsap.to(backToTopBtn, { opacity: 1, scale: 1, y: 0, duration: 0.3, pointerEvents: 'auto' });
      } else {
        gsap.to(backToTopBtn, { opacity: 0, scale: 0.8, y: 10, duration: 0.3, pointerEvents: 'none' });
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();
        const offset = 80;
        const targetPos = targetSection.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });

        const mobileMenu = document.getElementById('mobile-menu');
        const burgerBtn = document.getElementById('burger-btn');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
          if (burgerBtn) burgerBtn.classList.remove('is-active');
        }
      }
    });
  });
}

/* ==========================================================================
   5B. INTERACTIVE ABOUT TERMINAL TABS
   ========================================================================== */
function initAboutTerminal() {
  const tabs = document.querySelectorAll('[data-code-tab]');
  const panes = document.querySelectorAll('[data-code-pane]');
  const runArtisanBtn = document.getElementById('run-artisan-btn');
  const artisanOutput = document.getElementById('artisan-live-output');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-code-tab');
      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('bg-blue-600/15', active);
        t.classList.toggle('dark:bg-cyan-500/15', active);
        t.classList.toggle('text-blue-600', active);
        t.classList.toggle('dark:text-cyan-300', active);
        t.classList.toggle('border-blue-500/30', active);
        t.classList.toggle('dark:border-cyan-400/30', active);
        t.classList.toggle('text-neutral-400', !active);
      });

      panes.forEach(p => {
        p.classList.toggle('hidden', p.getAttribute('data-code-pane') !== target);
      });
    });
  });

  if (runArtisanBtn && artisanOutput) {
    const lines = [
      '✓ Environment ........ PHP 8.x / Laravel / MySQL',
      '✓ Projects ........... Quigly (Completed) • SmartMedTrack (Dev) • Flavoro (Live)',
      '✓ Core Focus ......... RBAC Workflows, E-Commerce, AI Support Integration',
      '✓ Education .......... BCA (2024–2027 Expected) • Avg SGPA 8.00/10',
      '✓ Availability ....... Ready for Internships & Fresher Full-Stack Roles'
    ];

    runArtisanBtn.addEventListener('click', () => {
      artisanOutput.innerHTML = '<div class="text-cyan-400 animate-pulse">$ php artisan developer:status --verify</div>';
      lines.forEach((line, idx) => {
        setTimeout(() => {
          const row = document.createElement('div');
          row.className = idx === lines.length - 1 ? 'text-emerald-400 font-semibold' : 'text-slate-300';
          row.textContent = line;
          artisanOutput.appendChild(row);
        }, (idx + 1) * 180);
      });
    });
  }
}

/* ==========================================================================
   5C. TECH STACK CATEGORY FILTER
   ========================================================================== */
function initSkillFilter() {
  const filterBtns = document.querySelectorAll('[data-skill-filter]');
  const cards = document.querySelectorAll('[data-skill-category]');
  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-skill-filter');
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));

      cards.forEach(card => {
        const match = cat === 'all' || card.getAttribute('data-skill-category') === cat;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

/* ==========================================================================
   5D. PROJECT FILTER MATRIX
   ========================================================================== */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('[data-project-filter]');
  const cards = document.querySelectorAll('[data-project-type]');
  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-project-filter');
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));

      cards.forEach(card => {
        const cardType = card.getAttribute('data-project-type');
        const match = type === 'all' || cardType === type;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

/* ==========================================================================
   5E. QUIGLY INTERACTIVE BROWSER DEMO (STOREFRONT, ADMIN, AI CHATBOT)
   ========================================================================== */
function initQuiglyInteractiveDemo() {
  const modeBtns = document.querySelectorAll('[data-quigly-mode]');
  const views = document.querySelectorAll('[data-quigly-view]');
  const urlBar = document.getElementById('quigly-browser-url');
  const cartBadge = document.getElementById('demo-cart-count');
  const wishlistBadge = document.getElementById('demo-wish-count');
  const addCartBtns = document.querySelectorAll('.demo-add-cart');
  const wishBtns = document.querySelectorAll('.demo-wish-toggle');

  let cartCount = 2;
  let wishCount = 3;

  const urls = {
    storefront: 'https://quigly.gt.tc/Quigly/shop',
    admin: 'https://quigly.gt.tc/Quigly/admin/dashboard',
    chatbot: 'https://quigly.gt.tc/Quigly/support-ai'
  };

  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-quigly-mode');
      modeBtns.forEach(b => b.classList.toggle('active', b === btn));
      views.forEach(v => v.classList.toggle('hidden', v.getAttribute('data-quigly-view') !== mode));
      if (urlBar && urls[mode]) urlBar.textContent = urls[mode];
    });
  });

  addCartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cartCount++;
      if (cartBadge) cartBadge.textContent = cartCount;
      const itemName = btn.getAttribute('data-item') || 'Item';
      showToast(`Added "${itemName}" to Quigly demo cart (${cartCount})`);
    });
  });

  wishBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const icon = btn.querySelector('i');
      const isLiked = btn.classList.toggle('text-rose-500');
      if (icon) {
        icon.className = isLiked ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
      }
      wishCount += isLiked ? 1 : -1;
      if (wishlistBadge) wishlistBadge.textContent = wishCount;
    });
  });

  // Interactive AI Chatbot Demo
  const chatLog = document.getElementById('quigly-chat-log');
  const chatPrompts = document.querySelectorAll('[data-chat-prompt]');
  const chatInput = document.getElementById('quigly-chat-input');
  const chatSendBtn = document.getElementById('quigly-chat-send');

  const botReplies = {
    'Track Order #QG-402': 'Order #QG-402 (Mech Keyboard) is currently Dispatched via Express Logistics — estimated arrival tomorrow by 6 PM.',
    'Return Policy': 'Quigly supports 7-day return & refund requests directly from your Orders panel, verified by Admin workflow.',
    'Payment & Addresses': 'Customers can manage multiple saved delivery addresses and review order invoices securely inside their profile.',
    default: 'I am Quigly AI Support! Built with Laravel backend integration to assist with order tracking, product info, and return requests.'
  };

  function appendChatMessage(text, isUser) {
    if (!chatLog) return;
    const bubble = document.createElement('div');
    bubble.className = isUser
      ? 'bg-blue-600/15 dark:bg-cyan-500/20 border border-blue-500/20 dark:border-cyan-400/20 px-2.5 py-1.5 rounded-lg self-end max-w-[85%] text-slate-800 dark:text-cyan-200 text-[10px]'
      : 'bg-slate-200/80 dark:bg-neutral-800/80 px-2.5 py-1.5 rounded-lg self-start max-w-[85%] text-slate-700 dark:text-gray-300 text-[10px]';
    bubble.textContent = text;
    chatLog.appendChild(bubble);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function sendChat(promptText) {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    appendChatMessage(trimmed, true);

    setTimeout(() => {
      const lower = trimmed.toLowerCase();
      let reply = botReplies[trimmed] || botReplies.default;
      if (lower.includes('track') || lower.includes('order')) {
        reply = botReplies['Track Order #QG-402'];
      } else if (lower.includes('return') || lower.includes('refund')) {
        reply = botReplies['Return Policy'];
      } else if (lower.includes('address') || lower.includes('save')) {
        reply = botReplies['Payment & Addresses'];
      }
      appendChatMessage(reply, false);
    }, 350);
  }

  chatPrompts.forEach(btn => {
    btn.addEventListener('click', () => {
      sendChat(btn.getAttribute('data-chat-prompt'));
    });
  });

  if (chatSendBtn && chatInput) {
    chatSendBtn.addEventListener('click', () => {
      sendChat(chatInput.value);
      chatInput.value = '';
    });
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendChat(chatInput.value);
        chatInput.value = '';
      }
    });
  }
}

/* ==========================================================================
   5F. SMARTMEDTRACK SUPPLY-CHAIN ROLE STEPPER
   ========================================================================== */
function initSmartMedTrackDemo() {
  const roleBtns = document.querySelectorAll('[data-med-role]');
  const roleDetail = document.getElementById('med-role-detail');
  if (roleBtns.length === 0 || !roleDetail) return;

  const details = {
    admin: 'Admin Portal: Oversees user verification, global medicine registry, compliance reports, and supply-chain audit trails.',
    manufacturer: 'Manufacturer Portal: Registers medicine batches, expiry dates, batch numbers, and initial dispatch records.',
    distributor: 'Distributor Portal: Logs transit checkpoints, stock transfers, and verified handoffs across regional warehouses.',
    pharmacy: 'Pharmacy Portal: Verifies batch authenticity on receipt, tracks local stock, and flags recalled or expiring batches.'
  };

  roleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const role = btn.getAttribute('data-med-role');
      roleBtns.forEach(b => b.classList.toggle('active', b === btn));
      roleDetail.textContent = details[role] || '';
    });
  });
}

/* ==========================================================================
   5G. ONE-CLICK COPY UTILITIES
   ========================================================================== */
function initCopyUtilities() {
  document.querySelectorAll('[data-copy-value]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy-value');
      const label = btn.getAttribute('data-copy-label') || 'Value';
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label} copied: ${value}`);
      } catch {
        showToast(`${label}: ${value}`);
      }
    });
  });
}

/* ==========================================================================
   5G-B. DIRECT CV PDF DOWNLOAD (FORCES DOWNLOAD INSTEAD OF OPENING IN TAB)
   ========================================================================== */
async function triggerCvDownload() {
  const pdfUrl = 'assets/cv/Shyamsankar_Kamila_CV.pdf';
  const fileName = 'Shyamsankar_Kamila_CV.pdf';

  showToast('Starting CV PDF download...');

  try {
    const response = await fetch(pdfUrl);
    if (!response.ok) throw new Error('Network response was not ok');
    const arrayBuffer = await response.arrayBuffer();
    const forceDownloadBlob = new Blob([arrayBuffer], { type: 'application/octet-stream' });
    const blobUrl = URL.createObjectURL(forceDownloadBlob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
  } catch {
    // Fallback for file:// or restricted environments
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.setAttribute('download', fileName);
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
}

function initCvDownload() {
  document.querySelectorAll('a[href*="Shyamsankar_Kamila_CV.pdf"], [data-download-cv]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      triggerCvDownload();
    });
  });
}

/* ==========================================================================
   5H. COMMAND PALETTE (CTRL+K / CMD+K)
   ========================================================================== */
function initCommandPalette() {
  const modal = document.getElementById('command-palette');
  const openBtns = document.querySelectorAll('[data-open-palette]');
  const closeBtn = document.getElementById('palette-close-btn');
  const searchInput = document.getElementById('palette-search');
  const items = document.querySelectorAll('[data-palette-action]');

  if (!modal) return;

  function openPalette() {
    modal.classList.remove('hidden');
    if (searchInput) {
      searchInput.value = '';
      filterItems('');
      setTimeout(() => searchInput.focus(), 50);
    }
  }

  function closePalette() {
    modal.classList.add('hidden');
  }

  function filterItems(query) {
    const q = query.toLowerCase().trim();
    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      item.classList.toggle('hidden', q !== '' && !text.includes(q));
    });
  }

  openBtns.forEach(btn => btn.addEventListener('click', openPalette));
  if (closeBtn) closeBtn.addEventListener('click', closePalette);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closePalette();
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => filterItems(e.target.value));
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('hidden')) openPalette();
      else closePalette();
    } else if (e.key === 'Escape') {
      closePalette();
      const cvModal = document.getElementById('cv-modal');
      if (cvModal) cvModal.classList.add('hidden');
    }
  });

  items.forEach(item => {
    item.addEventListener('click', () => {
      const action = item.getAttribute('data-palette-action');
      closePalette();

      if (action.startsWith('#')) {
        const target = document.querySelector(action);
        if (target) {
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY - 80,
            behavior: 'smooth'
          });
        }
      } else if (action === 'toggle-theme') {
        const themeBtn = document.querySelector('.theme-toggle-btn');
        if (themeBtn) themeBtn.click();
      } else if (action === 'download-cv') {
        triggerCvDownload();
      } else if (action === 'open-cv') {
        const cvModal = document.getElementById('cv-modal');
        if (cvModal) cvModal.classList.remove('hidden');
      } else if (action === 'copy-email') {
        navigator.clipboard?.writeText('kamilashyamsankar@gmail.com');
        showToast('Email copied: kamilashyamsankar@gmail.com');
      } else if (action === 'copy-phone') {
        navigator.clipboard?.writeText('+91 7863911670');
        showToast('Phone copied: +91 7863911670');
      }
    });
  });
}

/* ==========================================================================
   5I. PRINTABLE CV / RESUME MODAL
   ========================================================================== */
function initCvModal() {
  const modal = document.getElementById('cv-modal');
  const openBtns = document.querySelectorAll('[data-open-cv]');
  const closeBtns = document.querySelectorAll('[data-close-cv]');
  const printBtn = document.getElementById('cv-print-btn');

  if (!modal) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', () => modal.classList.remove('hidden'));
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => modal.classList.add('hidden'));
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* ==========================================================================
   6. CONTACT FORM HANDLING
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const alertEl = document.getElementById('form-alert');
  const mailtoFallback = document.getElementById('mailto-fallback-link');

  if (!form || !alertEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      showAlert('Please fill in all fields.', 'error');
      return;
    }

    if (!emailRegex.test(email)) {
      showAlert('Please enter a valid email address.', 'error');
      return;
    }

    const btnText = document.getElementById('submit-btn-text');
    const btnIcon = document.getElementById('submit-btn-icon');
    const originalText = btnText.textContent;

    btnText.textContent = 'Preparing Email...';
    btnIcon.className = 'fas fa-spinner animate-spin ml-2';

    const mailtoUrl = `mailto:kamilashyamsankar@gmail.com?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(`Name: ${name}\nReply-To: ${email}\n\n${message}`)}`;

    if (mailtoFallback) {
      mailtoFallback.href = mailtoUrl;
      mailtoFallback.classList.remove('hidden');
    }

    setTimeout(() => {
      showAlert('Ready! Opening your mail client — or use the direct email button below.', 'success');
      btnText.textContent = originalText;
      btnIcon.className = 'fas fa-paper-plane ml-2';
      window.location.href = mailtoUrl;
    }, 600);
  });

  function showAlert(msg, type) {
    alertEl.textContent = msg;
    alertEl.className = 'text-xs font-medium text-center py-2.5 px-4 rounded-lg border transition-all duration-300 ';

    if (type === 'success') {
      alertEl.classList.add('bg-emerald-500/10', 'border-emerald-500/30', 'text-emerald-600', 'dark:text-emerald-400');
    } else {
      alertEl.classList.add('bg-rose-500/10', 'border-rose-500/30', 'text-rose-600', 'dark:text-rose-400');
    }

    alertEl.classList.remove('hidden');
    gsap.fromTo(alertEl, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.25 });
  }
}

/* ==========================================================================
   7. STICKY NAVBAR GLASSPHISM (LIGHT & DARK SAFE)
   ========================================================================== */
function initNavbarScroll() {
  const header = document.querySelector('header');
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');
  const burgerBtn = document.getElementById('burger-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!header) return;

  function updateHeaderStyle() {
    const isDark = document.documentElement.classList.contains('dark');
    if (window.scrollY > 40) {
      header.classList.add('backdrop-blur-md', 'border-b');
      header.classList.remove('bg-transparent');
      if (isDark) {
        header.classList.add('bg-[#050506]/80', 'border-white/10');
        header.classList.remove('bg-white/85', 'border-slate-200');
      } else {
        header.classList.add('bg-white/85', 'border-slate-200');
        header.classList.remove('bg-[#050506]/80', 'border-white/10');
      }
    } else {
      header.classList.remove('backdrop-blur-md', 'border-b', 'bg-[#050506]/80', 'bg-white/85', 'border-white/10', 'border-slate-200');
      header.classList.add('bg-transparent');
    }

    let currentSectionId = 'home';
    sections.forEach(sec => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      const isActive = item.getAttribute('href') === `#${currentSectionId}`;
      item.classList.toggle('text-blue-600', isActive);
      item.classList.toggle('dark:text-cyan-400', isActive);
      item.classList.toggle('text-glow', isActive);
      item.classList.toggle('text-slate-600', !isActive);
      item.classList.toggle('dark:text-gray-400', !isActive);
    });
  }

  window.addEventListener('scroll', updateHeaderStyle);
  window.addEventListener('themechanged', updateHeaderStyle);
  updateHeaderStyle();

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      burgerBtn.classList.toggle('is-active');

      if (!mobileMenu.classList.contains('hidden')) {
        gsap.from('#mobile-menu a', {
          x: -20,
          opacity: 0,
          stagger: 0.06,
          duration: 0.28,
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
        if (icon) icon.className = 'fa-solid fa-moon text-slate-800';
      });
      const dot = document.querySelector('.custom-cursor-dot');
      if (dot) dot.style.backgroundColor = '#2563eb';
    } else {
      htmlEl.classList.add('dark');
      themeToggleBtns.forEach(btn => {
        const icon = btn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-sun text-cyan-400';
      });
      const dot = document.querySelector('.custom-cursor-dot');
      if (dot) dot.style.backgroundColor = '#00f0ff';
    }
    window.dispatchEvent(new CustomEvent('themechanged', { detail: { theme } }));
  }

  let savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const nextTheme = htmlEl.classList.contains('dark') ? 'light' : 'dark';
      localStorage.setItem('theme', nextTheme);
      applyTheme(nextTheme);
    });
  });
}

/* ==========================================================================
   9. INTERACTIVE ANIMATED CHARACTER & QUICK ASSISTANT
   ========================================================================== */
function initAnimatedCharacter() {
  const charContainer = document.querySelector('.character-container');
  const bubbleText = document.getElementById('char-bubble-text');
  const charBody = document.querySelector('.character-body');
  const quickMenu = document.getElementById('char-quick-menu');

  if (!charContainer || !bubbleText) return;

  const phrases = [
    'Try Ctrl+K for Command Palette!',
    'Need a PHP / Laravel developer?',
    'Test the Quigly AI Demo inside Projects!',
    'Explore SmartMedTrack supply-chain flow!',
    'SGPA: 8.18 • 8.23 • 7.70 • 7.90',
    'Click me for quick recruiter shortcuts!'
  ];

  charContainer.addEventListener('mouseenter', () => {
    const randomIndex = Math.floor(Math.random() * phrases.length);
    bubbleText.textContent = phrases[randomIndex];
  });

  if (charBody) {
    charBody.addEventListener('click', () => {
      gsap.to(charBody, {
        rotateY: '+=360',
        duration: 0.75,
        ease: 'power2.out',
        onComplete: () => gsap.set(charBody, { rotateY: 0 })
      });
      bubbleText.textContent = 'Quick shortcuts unlocked! 🤖';
      if (quickMenu) {
        quickMenu.classList.toggle('hidden');
      }
    });
  }

  document.addEventListener('click', (e) => {
    if (quickMenu && !charContainer.contains(e.target)) {
      quickMenu.classList.add('hidden');
    }
  });
}
