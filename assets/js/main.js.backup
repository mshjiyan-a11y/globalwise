/* ═══════════════════════════════════════════════════════
   Global Wise – Main JavaScript
   English-only version - All language switching removed
════════════════════════════════════════════════════════ */

// Stub function - language switching disabled
window.setLanguage = function (lang) {
  // English only - no language switching
};

window.getCurrentLanguage = function () {
  return 'en';
};

// Initialize Intersection Observer for reveal animations
function initializeRevealAnimation() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', function() {
  // Initialize reveal animations
  initializeRevealAnimation();
});

/* ═══════════════════════════════════════════════════════
   MODAL & POPUP FUNCTIONS
════════════════════════════════════════════════════════ */

window.openModal = function() {
  const modal = document.getElementById('modal-overlay');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
};

window.closeModal = function() {
  const modal = document.getElementById('modal-overlay');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    // Reset form
    document.querySelectorAll('#modal .form-input, #modal .form-select').forEach(el => el.value = '');
    nextStep(1);
  }
};

window.handleOverlayClick = function(e) {
  if (e.target.id === 'modal-overlay') {
    window.closeModal();
  }
};

window.nextStep = function(stepNumber) {
  // Hide all steps
  document.querySelectorAll('.step-content').forEach(el => {
    el.classList.remove('active');
  });
  
  // Show selected step
  const step = document.getElementById('step-' + stepNumber);
  if (step) {
    step.classList.add('active');
  }
  
  // Update step indicators
  document.querySelectorAll('.modal-step-dot').forEach((dot, index) => {
    if (index + 1 <= stepNumber) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
};

window.closeSmartPopup = function() {
  const popup = document.getElementById('smart-popup');
  if (popup) {
    popup.classList.remove('show');
  }
};

// Smart popup auto-show after 6 seconds
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(function() {
    const popup = document.getElementById('smart-popup');
    if (popup) {
      popup.classList.add('show');
    }
  }, 6000);
});

/* ═══════════════════════════════════════════════════════
   SCROLL ANIMATIONS & INTERACTIVE EFFECTS
════════════════════════════════════════════════════════ */

// Scroll-triggered reveal animations
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-up');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply scroll animations to cards, sections
document.addEventListener('DOMContentLoaded', function() {
  // Reveal animations for cards
  document.querySelectorAll('.service-card, .blog-card, .team-card, .benefit-card, .overview-card').forEach(el => {
    el.classList.add('reveal-up');
    el.style.opacity = '0';
    revealObserver.observe(el);
  });

  // Stagger animations for lists
  document.querySelectorAll('.footer-links li, .feature-item').forEach((el, index) => {
    el.classList.add('stagger-item');
    el.style.animationDelay = (index * 0.1) + 's';
  });

  // Floating elements
  document.querySelectorAll('.floating-hero-shape, .floating-element').forEach(el => {
    el.classList.add('floating-element');
  });
});

// Counter animation for numbers
window.animateCounter = function(element, target, duration = 2000) {
  let current = 0;
  const increment = target / (duration / 50);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 50);
};

// Parallax scroll effect
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  parallaxElements.forEach(el => {
    const speed = el.getAttribute('data-parallax') || 0.5;
    el.style.backgroundPosition = `0 ${scrolled * speed}px`;
  });
});

// Enhanced link interactions
document.querySelectorAll('a:not([class])').forEach(link => {
  if (!link.classList.contains('footer-social-link')) {
    link.classList.add('glow-link');
  }
});

// Card flip animation on click
document.querySelectorAll('.flip-card').forEach(card => {
  card.addEventListener('click', function() {
    this.classList.toggle('flipped');
  });
});

// Typing effect for hero title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle && heroTitle.textContent.length > 20) {
  const text = heroTitle.textContent;
  heroTitle.textContent = '';
  heroTitle.classList.add('typing-text');
  let i = 0;
  const typeInterval = setInterval(() => {
    heroTitle.textContent += text[i];
    i++;
    if (i === text.length) {
      clearInterval(typeInterval);
      heroTitle.classList.remove('typing-text');
    }
  }, 50);
}

// Add glow effect to primary buttons on hover
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.animation = 'pulse 0.5s ease-out';
  });
});

// Animate numbers when in view
const numberObserver = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.target.classList.contains('counter')) {
      const target = parseInt(entry.target.getAttribute('data-target')) || 0;
      if (target > 0) {
        window.animateCounter(entry.target, target);
        numberObserver.unobserve(entry.target);
      }
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => {
  numberObserver.observe(el);
});

/* ═══════════════════════════════════════════════════════
   MEGA MENU TOGGLE (Mobile & Desktop)
════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function() {
  const servicesWrapper = document.querySelector('.nav-services-wrapper');
  const servicesLink = servicesWrapper ? servicesWrapper.querySelector('.nav-link') : null;
  const megaMenu = servicesWrapper ? servicesWrapper.querySelector('.mega-menu') : null;

  if (!servicesWrapper || !servicesLink || !megaMenu) return;

  // Mobile: Toggle mega menu on click
  if (window.innerWidth <= 900) {
    servicesLink.addEventListener('click', function(e) {
      e.preventDefault();
      servicesWrapper.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!servicesWrapper.contains(e.target)) {
        servicesWrapper.classList.remove('active');
      }
    });

    // Close menu when clicking on a service card
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('click', function() {
        servicesWrapper.classList.remove('active');
      });
    });
  }

  // Handle window resize to switch between mobile/desktop
  window.addEventListener('resize', function() {
    if (window.innerWidth > 900) {
      servicesWrapper.classList.remove('active');
      servicesLink.removeEventListener('click', arguments.callee);
    }
  });
});

/* ═══════════════════════════════════════════════════════
   MOBILE NAVIGATION TOGGLE
════════════════════════════════════════════════════════ */
function toggleMobileNav() {
  const nav = document.getElementById('main-nav');
  const hamburger = document.getElementById('hamburger');
  const body = document.body;
  
  if (nav) {
    nav.classList.toggle('active');
    hamburger.classList.toggle('active');
    body.classList.toggle('nav-open');
  }
}

// Close mobile nav when clicking overlay or link
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('#main-nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      const nav = document.getElementById('main-nav');
      const hamburger = document.getElementById('hamburger');
      if (nav && nav.classList.contains('active')) {
        nav.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.classList.remove('nav-open');
      }
    });
  });
});

/* ═══════════════════════════════════════════════════════
   FAQ ACCORDION FUNCTIONS
════════════════════════════════════════════════════════ */

function switchFaqTab(tabNumber) {
  // Hide all tabs
  const tabs = document.querySelectorAll('.faq-tab-content');
  tabs.forEach(tab => tab.classList.remove('active'));
  
  // Show selected tab
  const selected = document.getElementById('faq-tab-' + tabNumber);
  if (selected) {
    selected.classList.add('active');
  }
  
  // Update buttons
  const buttons = document.querySelectorAll('.faq-tab-btn');
  buttons.forEach((btn, index) => {
    if (index + 1 === tabNumber) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// Toggle FAQ items
document.addEventListener('DOMContentLoaded', function() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', function() {
        item.classList.toggle('open');
      });
    }
  });
});
