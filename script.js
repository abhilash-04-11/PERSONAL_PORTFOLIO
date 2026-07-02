/* ============================================
   ABHILASH C S — PORTFOLIO SCRIPTS
   Typing Effect | Scroll Reveal | Navigation
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initTypingEffect();
  initScrollReveal();
  initNavbarScroll();
  initHamburgerMenu();
  initBackToTop();
  initActiveNavLink();
  init3DCard();
  initFloatingDock();
});

/* ===== CODE EDITOR TYPING EFFECT ===== */
function initTypingEffect() {
  const editorBody = document.getElementById('codeEditor');
  if (!editorBody) return;

  const codeLines = [
    [
      { text: 'const', cls: 'syn-keyword' },
      { text: ' abhilash', cls: 'syn-variable' },
      { text: ' = {', cls: 'syn-bracket' },
    ],
    [
      { text: '    name', cls: 'syn-property' },
      { text: ': ', cls: 'syn-punctuation' },
      { text: '"Abhilash C S"', cls: 'syn-string' },
      { text: ',', cls: 'syn-punctuation' },
    ],
    [
      { text: '    title', cls: 'syn-property' },
      { text: ': ', cls: 'syn-punctuation' },
      { text: '"Full Stack Developer"', cls: 'syn-string' },
      { text: ',', cls: 'syn-punctuation' },
    ],
    [
      { text: '    location', cls: 'syn-property' },
      { text: ': ', cls: 'syn-punctuation' },
      { text: '"Bengaluru, India"', cls: 'syn-string' },
      { text: ',', cls: 'syn-punctuation' },
    ],
    [
      { text: '    academy', cls: 'syn-property' },
      { text: ': ', cls: 'syn-punctuation' },
      { text: '"TAP Academy"', cls: 'syn-string' },
      { text: ',', cls: 'syn-punctuation' },
    ],
    [
      { text: '    skills', cls: 'syn-property' },
      { text: ': [', cls: 'syn-bracket' },
      { text: '"Java"', cls: 'syn-string' },
      { text: ', ', cls: 'syn-punctuation' },
      { text: '"Spring Boot"', cls: 'syn-string' },
      { text: ',', cls: 'syn-punctuation' },
    ],
    [
      { text: '             ', cls: '' },
      { text: '"React"', cls: 'syn-string' },
      { text: ', ', cls: 'syn-punctuation' },
      { text: '"MySQL"', cls: 'syn-string' },
      { text: ']', cls: 'syn-bracket' },
      { text: ',', cls: 'syn-punctuation' },
    ],
    [
      { text: '    passion', cls: 'syn-property' },
      { text: ': ', cls: 'syn-punctuation' },
      { text: '"Building scalable apps"', cls: 'syn-string' },
      { text: ',', cls: 'syn-punctuation' },
    ],
    [
      { text: '    status', cls: 'syn-property' },
      { text: ': ', cls: 'syn-punctuation' },
      { text: '"Open to opportunities"', cls: 'syn-string' },
    ],
    [
      { text: '};', cls: 'syn-bracket' },
    ],
    [], // empty line
    [
      { text: '// Let\'s build something amazing! 🚀', cls: 'syn-comment' },
    ],
  ];

  let lineIdx = 0;
  let tokenIdx = 0;
  let charIdx = 0;
  let currentLineContent = null;
  let currentSpan = null;
  let cursorEl = null;
  const speed = 38;

  function createLine() {
    const lineEl = document.createElement('div');
    lineEl.className = 'code-line';

    const lineNum = document.createElement('span');
    lineNum.className = 'line-number';
    lineNum.textContent = lineIdx + 1;
    lineEl.appendChild(lineNum);

    const content = document.createElement('span');
    content.className = 'line-content';
    lineEl.appendChild(content);

    editorBody.appendChild(lineEl);
    currentLineContent = content;

    // Move cursor to current line
    if (cursorEl) cursorEl.remove();
    cursorEl = document.createElement('span');
    cursorEl.className = 'cursor';
    currentLineContent.appendChild(cursorEl);
  }

  function typeNext() {
    if (lineIdx >= codeLines.length) {
      // Done typing — cursor stays blinking
      return;
    }

    const line = codeLines[lineIdx];

    // New line — create DOM element
    if (tokenIdx === 0 && charIdx === 0) {
      createLine();
    }

    // Empty line — advance
    if (line.length === 0) {
      lineIdx++;
      tokenIdx = 0;
      charIdx = 0;
      setTimeout(typeNext, speed);
      return;
    }

    const token = line[tokenIdx];

    // New token — create span
    if (charIdx === 0) {
      currentSpan = document.createElement('span');
      if (token.cls) currentSpan.className = token.cls;
      // Insert before cursor
      currentLineContent.insertBefore(currentSpan, cursorEl);
    }

    // Type one character
    currentSpan.textContent += token.text[charIdx];
    charIdx++;

    // Token complete
    if (charIdx >= token.text.length) {
      charIdx = 0;
      tokenIdx++;

      // Line complete
      if (tokenIdx >= line.length) {
        tokenIdx = 0;
        lineIdx++;
      }
    }

    const delay = token.cls === '' ? speed / 3 : speed;
    setTimeout(typeNext, delay);
  }

  // Start after a short delay
  setTimeout(typeNext, 1000);
}

/* ===== SCROLL REVEAL (Intersection Observer) ===== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* ===== NAVBAR GLASSMORPHISM ON SCROLL ===== */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* ===== HAMBURGER MENU (Mobile) ===== */
function initHamburgerMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  if (!hamburger || !navMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on nav link click
  navMenu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('open') &&
      !hamburger.contains(e.target) &&
      !navMenu.contains(e.target)
    ) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/* ===== BACK TO TOP BUTTON ===== */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener(
    'scroll',
    () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    },
    { passive: true }
  );

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  window.addEventListener(
    'scroll',
    () => {
      const scrollPos = window.scrollY + 160;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach((l) => l.classList.remove('active'));
          const active = document.querySelector(`.nav-link[href="#${id}"]`);
          if (active) active.classList.add('active');
        }
      });
    },
    { passive: true }
  );
}

/* ===== 3D CARD EFFECT ===== */
function init3DCard() {
  const container = document.querySelector('.hero-content');
  const editor = document.querySelector('.code-editor');

  if (!container || !editor) return;

  const header = editor.querySelector('.editor-header');
  const body = editor.querySelector('.editor-body');

  container.addEventListener('mousemove', (e) => {
    const { left, top, width, height } = container.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 25;
    const y = (e.clientY - top - height / 2) / 25;
    editor.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
  });

  container.addEventListener('mouseenter', () => {
    editor.style.transition = 'none';
    if (header) {
      header.style.transition = 'transform 0.2s ease-out';
      header.style.transform = 'translateZ(30px)';
    }
    if (body) {
      body.style.transition = 'transform 0.2s ease-out';
      body.style.transform = 'translateZ(50px)';
    }
  });

  container.addEventListener('mouseleave', () => {
    editor.style.transition = 'transform 0.2s ease-out';
    editor.style.transform = `rotateY(0deg) rotateX(0deg)`;
    if (header) {
      header.style.transform = 'translateZ(0px)';
    }
    if (body) {
      body.style.transform = 'translateZ(0px)';
    }
  });
}

/* ===== FLOATING DOCK EFFECT ===== */
function initFloatingDock() {
  const dock = document.getElementById('floatingDock');
  if (!dock) return;
  const items = dock.querySelectorAll('.dock-item');
  
  dock.addEventListener('mousemove', (e) => {
    items.forEach(item => {
      const rect = item.getBoundingClientRect();
      const itemCenterX = rect.left + rect.width / 2;
      const distance = Math.abs(e.clientX - itemCenterX);
      
      let scale = 1;
      if (distance < 150) {
        scale = 1 + (150 - distance) / 150 * 0.5; // Max scale 1.5
      }
      
      item.style.transform = `scale(${scale}) translateY(${-(scale - 1) * 15}px)`;
      item.style.margin = `0 ${scale * 8 - 8}px`; // Push adjacent items slightly
    });
  });
  
  dock.addEventListener('mouseleave', () => {
    items.forEach(item => {
      item.style.transform = `scale(1) translateY(0)`;
      item.style.margin = `0`;
    });
  });
}
