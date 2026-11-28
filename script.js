/**
 * ZOOTOPIA 3D MAGICAL PORTFOLIO — INTERACTIVE SCRIPT
 * Author: Suhani Rai (Newton School Of Technology)
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. WEB AUDIO API SYNTHESIZER (NO EXTERNAL AUDIO DEPENDENCY)
     ========================================================================== */
  let audioCtx = null;
  let soundEnabled = true;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playMagicChime() {
    if (!soundEnabled || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      // Arpeggiated golden chord (C5, E5, G5, B5, C6)
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.50];
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0.001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.6);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.65);
      });
    } catch (e) {
      // Audio fallback silent
    }
  }

  function playGateWhoosh() {
    if (!soundEnabled || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.35);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.4);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.42);
    } catch (e) {}
  }

  // Sound Toggle Button
  const soundToggleBtn = document.getElementById('sound-toggle');
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      initAudio();
      soundEnabled = !soundEnabled;
      const icon = soundToggleBtn.querySelector('.sound-icon');
      const label = soundToggleBtn.querySelector('.sound-label');
      if (soundEnabled) {
        icon.textContent = '🔊';
        label.textContent = 'Sound FX: ON';
        playMagicChime();
      } else {
        icon.textContent = '🔇';
        label.textContent = 'Sound FX: OFF';
      }
    });
  }

  /* ==========================================================================
     2. GRAND METROPOLIS PORTAL (CINEMATIC 3D GATE)
     ========================================================================== */
  const grandGateScene = document.getElementById('grand-gate-scene');
  const btnOpenGrandGate = document.getElementById('btn-open-grand-gate');

  if (btnOpenGrandGate && grandGateScene) {
    btnOpenGrandGate.addEventListener('click', () => {
      initAudio();
      playGateWhoosh();
      setTimeout(playMagicChime, 300);

      const isOpened = grandGateScene.classList.contains('opened');
      if (!isOpened) {
        grandGateScene.classList.add('opened');
        btnOpenGrandGate.innerHTML = '<span class="sparkle">✨</span> Metropolis Gates Open! <span class="arrow">▼</span>';
        
        // Graceful scroll down after opening doors
        setTimeout(() => {
          const aboutSection = document.getElementById('about');
          if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 900);
      } else {
        grandGateScene.classList.remove('opened');
        btnOpenGrandGate.innerHTML = '<span class="sparkle">✨</span> Open Metropolis Gates <span class="arrow">➔</span>';
      }
    });
  }

  /* ==========================================================================
     3. SECTION 1: 5 MAGICAL OPENING GATES INTERACTION
     ========================================================================== */
  const gateButtons = document.querySelectorAll('.btn-toggle-door');

  gateButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      initAudio();
      playGateWhoosh();

      const gateId = btn.getAttribute('data-gate');
      const gateCard = document.getElementById(gateId);
      if (gateCard) {
        const isOpen = gateCard.classList.contains('gate-open');
        if (isOpen) {
          gateCard.classList.remove('gate-open');
          btn.textContent = btn.textContent.replace('Close', 'Open');
        } else {
          gateCard.classList.add('gate-open');
          playMagicChime();
          btn.textContent = btn.textContent.replace('Open', 'Close');
        }
      }
    });
  });

  // Make doorframes themselves clickable too for intuitive interaction
  const doorFrames = document.querySelectorAll('.door-frame-3d');
  doorFrames.forEach(frame => {
    frame.addEventListener('click', () => {
      const card = frame.closest('.magical-gate-card');
      const btn = card ? card.querySelector('.btn-toggle-door') : null;
      if (btn) btn.click();
    });
  });

  /* ==========================================================================
     4. SECTION 3: S&AI PULL REQUESTS FILTERING & SEARCH
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.pr-filter-btn');
  const prCards = document.querySelectorAll('.pr-card');
  const searchInput = document.getElementById('pr-search-input');

  function applyPRFilters() {
    const activeBtn = document.querySelector('.pr-filter-btn.active');
    const selectedFilter = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
    const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';

    prCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const textContent = card.textContent.toLowerCase();

      const matchesFilter = (selectedFilter === 'all') || (category === selectedFilter);
      const matchesSearch = !searchQuery || textContent.includes(searchQuery);

      if (matchesFilter && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      initAudio();
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyPRFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyPRFilters);
  }

  /* ==========================================================================
     5. SECTION 4: NEXUSGUARD SIH PRESENTATION SLIDE VIEWER
     ========================================================================== */
  const slides = document.querySelectorAll('.slide-inner');
  const btnPrevSlide = document.getElementById('btn-prev-slide');
  const btnNextSlide = document.getElementById('btn-next-slide');
  const slideCounter = document.getElementById('slide-counter-indicator');
  let currentSlideIndex = 0;

  function updateSlide(index) {
    slides.forEach((s, idx) => {
      s.classList.toggle('active', idx === index);
    });
    if (slideCounter) {
      slideCounter.textContent = `Slide ${index + 1} of ${slides.length} preview`;
    }
  }

  if (btnPrevSlide && btnNextSlide && slides.length > 0) {
    btnPrevSlide.addEventListener('click', () => {
      currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
      updateSlide(currentSlideIndex);
    });

    btnNextSlide.addEventListener('click', () => {
      currentSlideIndex = (currentSlideIndex + 1) % slides.length;
      updateSlide(currentSlideIndex);
    });
  }

  /* ==========================================================================
     6. SECTION 6: ARTWORK LIGHTBOX MODAL
     ========================================================================== */
  const lightboxModal = document.getElementById('art-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxBackdrop = document.querySelector('.lightbox-backdrop');
  const artCards = document.querySelectorAll('.art-card');

  artCards.forEach(card => {
    card.addEventListener('click', () => {
      initAudio();
      playMagicChime();
      const img = card.querySelector('.art-image');
      const caption = card.querySelector('.art-caption strong');
      if (lightboxModal && img && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        if (lightboxCaption && caption) {
          lightboxCaption.textContent = caption.textContent;
        }
        lightboxModal.classList.add('active');
        lightboxModal.setAttribute('aria-hidden', 'false');
      }
    });
  });

  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      lightboxModal.setAttribute('aria-hidden', 'true');
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal && lightboxModal.classList.contains('active')) {
      closeLightbox();
    }
  });

  /* ==========================================================================
     7. SECTION 7: COPY TO CLIPBOARD BUTTONS
     ========================================================================== */
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      initAudio();
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          playMagicChime();
          const alertSpan = btn.closest('.contact-card').querySelector('.copy-alert');
          if (alertSpan) {
            alertSpan.textContent = '✓ Copied to clipboard!';
            setTimeout(() => {
              alertSpan.textContent = '';
            }, 3000);
          }
        }).catch(() => {
          // Fallback if clipboard permission is denied
          prompt('Copy to clipboard: Ctrl+C, Enter', textToCopy);
        });
      }
    });
  });

  /* ==========================================================================
     8. MOBILE NAVIGATION TOGGLE
     ========================================================================== */
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.contains('open');
      navLinks.classList.toggle('open', !isOpen);
      mobileToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ==========================================================================
     9. AMBIENT BACKGROUND PARTICLES & EMBER CANVAS
     ========================================================================== */
  const canvas = document.getElementById('ambient-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 0.6,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 0.6 + 0.2),
        alpha: Math.random() * 0.6 + 0.2,
        color: Math.random() > 0.4 ? '#f59e0b' : '#38bdf8'
      });
    }

    function renderParticles() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(renderParticles);
    }

    requestAnimationFrame(renderParticles);
  }

});
