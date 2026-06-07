document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 0. TYPEWRITER HERO NAME ANIMATION
  // ==========================================
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    const titleText = "SHINAD ALI P.S";
    heroTitle.textContent = '';
    
    // Create typewriter blinking caret cursor
    const cursorSpan = document.createElement('span');
    cursorSpan.className = 'typewriter-cursor';
    cursorSpan.textContent = '|';
    heroTitle.appendChild(cursorSpan);
    
    let charIndex = 0;
    function typeWriterEffect() {
      if (charIndex < titleText.length) {
        // Create character text node and insert it before the cursor
        const charNode = document.createTextNode(titleText[charIndex]);
        heroTitle.insertBefore(charNode, cursorSpan);
        charIndex++;
        
        // Randomize typing speed slightly for realism (between 80ms and 150ms)
        const speed = Math.random() * 70 + 80;
        setTimeout(typeWriterEffect, speed);
      } else {
        // Typing complete - let the cursor blink for 3.5 seconds, then fade it out
        setTimeout(() => {
          cursorSpan.style.opacity = '0';
          cursorSpan.style.transition = 'opacity 0.8s ease';
          setTimeout(() => {
            cursorSpan.remove(); // Clean up from DOM
          }, 800);
        }, 3500);
      }
    }
    
    // Start typing after initial loading delay
    setTimeout(typeWriterEffect, 400);
  }

  // ==========================================
  // 1. MOUSE PARALLAX EFFECT & GRAVITY MODE
  // ==========================================
  let gravityMode = 'zerog'; // 'zerog' or 'earthg'
  
  const heroContent = document.querySelector('.hero-content');
  const heroDecorations = document.querySelector('.hero-decorations');

  window.addEventListener('mousemove', (e) => {
    // Zero-G Mouse Parallax Effect
    if (gravityMode === 'zerog') {
      const normX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const normY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);

      if (heroContent) {
        heroContent.style.transform = `translate3d(${normX * 18}px, ${normY * 18}px, 0)`;
      }
      if (heroDecorations) {
        heroDecorations.style.transform = `translate3d(${normX * -35}px, ${normY * -35}px, 0)`;
      }
    }
  });

  window.addEventListener('mouseleave', () => {
    if (heroContent) heroContent.style.transform = 'translate3d(0, 0, 0)';
    if (heroDecorations) heroDecorations.style.transform = 'translate3d(0, 0, 0)';
  });


  // ==========================================
  // 2. GRAVITY STABILIZER CONTROL ENGINE
  // ==========================================
  const btnZeroG = document.getElementById('btnZeroG');
  const btnEarthG = document.getElementById('btnEarthG');
  const gaugeBar = document.getElementById('gaugeBar');
  const gaugeValue = document.getElementById('gaugeValue');
  
  // Set default body state
  document.body.classList.add('zerog-active');

  function setGravityMode(mode) {
    gravityMode = mode;
    localStorage.setItem('portfolio-gravity', mode);

    if (mode === 'zerog') {
      document.body.classList.add('zerog-active');
      btnZeroG.classList.add('active');
      btnEarthG.classList.remove('active');
      gaugeBar.style.width = '0%';
      gaugeValue.textContent = '0.0G (ZERO-G ACTIVE)';
      gaugeValue.style.color = 'var(--accent-cyan)';
    } else {
      document.body.classList.remove('zerog-active');
      btnZeroG.classList.remove('active');
      btnEarthG.classList.add('active');
      gaugeBar.style.width = '100%';
      gaugeValue.textContent = '1.0G (EARTH-G STABLE)';
      gaugeValue.style.color = '#ffffff';
      
      // Reset any pending 3D tilt effects
      document.querySelectorAll('.software-card').forEach(card => {
        card.style.transform = 'none';
      });
    }
  }

  // Load saved state or default
  const savedGravity = localStorage.getItem('portfolio-gravity');
  if (savedGravity) {
    setGravityMode(savedGravity);
  } else {
    setGravityMode('zerog');
  }

  btnZeroG.addEventListener('click', () => setGravityMode('zerog'));
  btnEarthG.addEventListener('click', () => setGravityMode('earthg'));


  // ==========================================
  // 3. 3D CARD TILT INTERACTION
  // ==========================================
  const cards = document.querySelectorAll('.software-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      if (gravityMode !== 'zerog') return; // Only tilt in weightless environments

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Calculate tilt percentages (-1 to 1)
      const xc = rect.width / 2;
      const yc = rect.height / 2;
      const tiltX = (yc - y) / yc * 12; // Max 12 degrees
      const tiltY = (x - xc) / xc * 12;

      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.03, 1.03, 1.03)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });


  // ==========================================
  // 4. SCROLL REVEAL & NAV LINKS WATCHER
  // ==========================================
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  const revealOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Toggle reveal class
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Active Nav Indicator update
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, revealOptions);

  sections.forEach(section => {
    observer.observe(section);
  });


  // ==========================================
  // 5. NAVBAR SCROLL EFFECT
  // ==========================================
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });


  // ==========================================
  // 6. MOBILE NAVIGATION TOGGLE
  // ==========================================
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const navLinksContainer = document.querySelector('.nav-links');

  mobileNavToggle.addEventListener('click', () => {
    mobileNavToggle.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
  });

  // Close mobile nav when link clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNavToggle.classList.remove('active');
      navLinksContainer.classList.remove('active');
    });
  });


  // ==========================================
  // 7. SECURE DIRECT LINK TRANSMISSION FORM
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formFeedback.textContent = '';
    formFeedback.className = 'form-feedback';

    // Disable button during submit
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Broadcasting packet... <i class="fa-solid fa-spinner fa-spin"></i>';

    // Mock transmission delay
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      
      // Validation Check (Mock)
      const nameVal = document.getElementById('formName').value;
      if (nameVal.trim() === '') {
        formFeedback.textContent = 'TRANSMISSION ERROR: SENDER IDENTIFIER EMPTY.';
        formFeedback.classList.add('error');
      } else {
        formFeedback.textContent = 'TRANSMISSION SUCCESSFUL: MESSAGE ENCRYPTED AND LOGGED.';
        formFeedback.classList.add('success');
        contactForm.reset();
      }
    }, 1500);
  });

  // ==========================================
  // 8. SOLAR / COSMIC THEME ENGINE (LIGHT/DARK)
  // ==========================================
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;

  function toggleTheme() {
    if (!themeToggleBtn) return;
    const isLight = document.body.classList.toggle('light-mode');
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
    
    // Saved theme update
    
    if (isLight) {
      if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
      themeToggleBtn.title = 'Switch to Cosmic mode';
    } else {
      if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
      themeToggleBtn.title = 'Switch to Solar mode';
    }
  }

  // Load saved theme or default to cosmic dark
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
    if (themeToggleBtn) themeToggleBtn.title = 'Switch to Cosmic mode';
  } else {
    document.body.classList.remove('light-mode');
    if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
    if (themeToggleBtn) themeToggleBtn.title = 'Switch to Solar mode';
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }
});
