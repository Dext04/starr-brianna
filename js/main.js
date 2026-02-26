/* ============================================
   STARR-BRIANNA — Main JavaScript
   Premium Interactions & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Sticky Header with Background Change on Scroll ---
  const header = document.querySelector('.header');
  let lastScrollY = 0;
  let ticking = false;

  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScrollY = scrollY;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(handleScroll);
      ticking = true;
    }
  }, { passive: true });

  handleScroll();

  // --- Mobile Navigation with Smooth Animation ---
  const hamburger = document.querySelector('.hamburger');
  const navOverlay = document.querySelector('.nav-overlay');
  const navOverlayLinks = document.querySelectorAll('.nav-overlay__link');

  if (hamburger && navOverlay) {
    hamburger.addEventListener('click', () => {
      const isActive = hamburger.classList.toggle('active');
      navOverlay.classList.toggle('active');
      document.body.style.overflow = isActive ? 'hidden' : '';
    });

    navOverlayLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navOverlay.classList.contains('active')) {
        hamburger.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // --- Active Navigation Link ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav__link, .nav-overlay__link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // --- Smooth Scroll with Offset for Fixed Header ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 24;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Close mobile nav if open
        if (navOverlay && navOverlay.classList.contains('active')) {
          hamburger.classList.remove('active');
          navOverlay.classList.remove('active');
          document.body.style.overflow = '';
        }
      }
    });
  });

  // --- Intersection Observer for Scroll Animations ---
  const animatedElements = document.querySelectorAll(
    '.animate-on-scroll, .animate-on-scroll--left, .animate-on-scroll--right, .animate-on-scroll--scale'
  );

  if (animatedElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -60px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all elements immediately
    animatedElements.forEach(el => el.classList.add('visible'));
  }

  // --- Accordion Functionality ---
  const accordionHeaders = document.querySelectorAll('.accordion__header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isOpen = item.classList.contains('active');

      // Close all accordion items in same parent
      const accordion = item.closest('.accordion');
      if (accordion) {
        accordion.querySelectorAll('.accordion__item').forEach(otherItem => {
          otherItem.classList.remove('active');
        });
      }

      // Toggle clicked item
      if (!isOpen) {
        item.classList.add('active');
      }
    });
  });

  // --- Form Validation with Nice Feedback ---
  const forms = document.querySelectorAll('.form, .lead-magnet__form');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Clear previous errors
      form.querySelectorAll('.form__group').forEach(group => {
        group.classList.remove('has-error');
      });

      // Validate required fields
      const requiredFields = form.querySelectorAll('[required]');
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          markFieldError(field, 'This field is required');
        }
      });

      // Email validation
      const emailFields = form.querySelectorAll('input[type="email"]');
      emailFields.forEach(field => {
        if (field.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          isValid = false;
          markFieldError(field, 'Please enter a valid email address');
        }
      });

      if (!isValid) {
        // Scroll to first error
        const firstError = form.querySelector('.has-error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      // Show success message
      const successMsg = form.querySelector('.form__success');
      const submitBtn = form.querySelector('button[type="submit"]');

      if (submitBtn) {
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate send delay for better UX
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;

          if (successMsg) {
            successMsg.classList.add('visible');
            form.reset();
            setTimeout(() => {
              successMsg.classList.remove('visible');
            }, 6000);
          } else {
            // For lead magnet form
            showToast('Thank you! Check your email for your free resource.');
            form.reset();
          }
        }, 800);
      }
    });

    // Real-time validation on blur
    form.querySelectorAll('.form__input, .form__textarea, .form__select').forEach(field => {
      field.addEventListener('blur', () => {
        const group = field.closest('.form__group');
        if (group) group.classList.remove('has-error');

        if (field.hasAttribute('required') && !field.value.trim()) {
          markFieldError(field, 'This field is required');
        } else if (field.type === 'email' && field.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          markFieldError(field, 'Please enter a valid email address');
        }
      });

      // Remove error on input
      field.addEventListener('input', () => {
        const group = field.closest('.form__group');
        if (group) group.classList.remove('has-error');
      });
    });
  });

  function markFieldError(field, message) {
    const group = field.closest('.form__group');
    if (group) {
      group.classList.add('has-error');
      let errorEl = group.querySelector('.form__error');
      if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'form__error';
        group.appendChild(errorEl);
      }
      errorEl.textContent = message;
      errorEl.style.display = 'block';
    } else {
      // For inputs outside form groups (lead magnet)
      field.style.borderColor = '#C0392B';
      field.addEventListener('input', () => {
        field.style.borderColor = '';
      }, { once: true });
    }
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: #1A1A1A;
      color: #FEFCF9;
      padding: 1rem 2rem;
      border-radius: 8px;
      font-size: 0.9rem;
      font-family: 'Cormorant Garamond', serif;
      font-style: italic;
      z-index: 9999;
      opacity: 0;
      transition: all 0.4s ease;
      box-shadow: 0 8px 30px rgba(0,0,0,0.2);
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  // --- Video Placeholder Click Handler ---
  const videoPlaceholders = document.querySelectorAll('.hero__video-placeholder');
  videoPlaceholders.forEach(placeholder => {
    placeholder.addEventListener('click', () => {
      const video = placeholder.querySelector('video');
      if (video) {
        if (video.paused) {
          video.play();
        } else {
          video.pause();
        }
      }
    });
  });

  // --- Year in Footer ---
  const yearElements = document.querySelectorAll('.current-year');
  const currentYear = new Date().getFullYear();
  yearElements.forEach(el => {
    el.textContent = currentYear;
  });

  // --- Parallax-lite for elements with data-parallax ---
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  if (parallaxElements.length > 0) {
    const handleParallax = () => {
      parallaxElements.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.2;
        const rect = el.getBoundingClientRect();
        const scrolled = window.innerHeight - rect.top;
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.style.transform = `translateY(${scrolled * speed * -0.15}px)`;
        }
      });
    };

    window.addEventListener('scroll', () => {
      requestAnimationFrame(handleParallax);
    }, { passive: true });
  }

  // --- Counter animation for stats (if any) ---
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const duration = 2000;
          const start = 0;
          const startTime = performance.now();

          const animateCount = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(start + (target - start) * eased);
            if (progress < 1) {
              requestAnimationFrame(animateCount);
            }
          };

          requestAnimationFrame(animateCount);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => counterObserver.observe(el));
  }

});
