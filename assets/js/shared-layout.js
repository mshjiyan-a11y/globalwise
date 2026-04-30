/* ═══════════════════════════════════════════════════════
   Shared Layout System - Top Bar + Header + Footer
   All pages load the same navigation and footer structure
   Any changes here automatically apply to ALL pages
════════════════════════════════════════════════════════ */

// TOP BAR HTML
const TOP_BAR_HTML = `<!-- ═══ TOP BAR ═════════════════════════════════════════ -->
<div class="top-bar">
  <div class="top-bar-inner">
    <div class="top-bar-left">
      <a href="tel:+905456636499" class="top-bar-item" title="Call us">
        <span class="top-bar-icon">📞</span>
        <span class="top-bar-text">0545 663 64 99</span>
      </a>
      <div class="top-bar-divider"></div>
      <a href="https://wa.me/905456636499" class="top-bar-item" title="WhatsApp us">
        <span class="top-bar-icon">💬</span>
        <span class="top-bar-text">WhatsApp</span>
      </a>
    </div>
    <div class="top-bar-right">
      <div class="top-bar-socials">
        <a href="https://linkedin.com/company/globalwise" target="_blank" rel="noopener noreferrer" class="social-link" title="LinkedIn">🔗</a>
        <a href="https://facebook.com/globalwise.germany" target="_blank" rel="noopener noreferrer" class="social-link" title="Facebook">f</a>
        <a href="https://www.instagram.com/globalwisecom/" target="_blank" rel="noopener noreferrer" class="social-link" title="Instagram">📷</a>
      </div>
    </div>
  </div>
</div>`;

// HEADER HTML
const HEADER_HTML = `<!-- ═══ HEADER ═══════════════════════════════════════════ -->
<header class="site-header" id="site-header">
  <div class="header-inner">
    <a href="index.html" class="logo">
      <div class="logo-mark">
        <svg fill="none" stroke="#ffffff" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M8 12h8M12 8v8"/></svg>
      </div>
      <span class="logo-text">Global<span>Wise</span></span>
    </a>
    <nav id="main-nav">
      <a href="index.html" class="nav-link" id="nav-home">Home</a>
      <a href="about.html" class="nav-link" id="nav-about">About</a>
      <div class="nav-services-wrapper">
        <a href="services.html" class="nav-link" id="nav-services">Services <i class="fas fa-chevron-down"></i></a>
        <div class="mega-menu">
          <div class="mega-menu-grid">
            <a href="service-detail-visa-residence.html" class="service-card">
              <img src="assets/img/almanya-galeri/153.jpg" alt="Visa & Residence" class="service-card-image">
              <div class="service-card-title">Visa & Residence</div>
              <div class="service-card-desc">German visas and residence permits</div>
            </a>
            <a href="service-detail-eu-blue-card.html" class="service-card">
              <img src="assets/img/almanya-galeri/20900.jpg" alt="EU Blue Card" class="service-card-image">
              <div class="service-card-title">EU Blue Card</div>
              <div class="service-card-desc">Skilled worker immigration</div>
            </a>
            <a href="service-detail-job-placement.html" class="service-card">
              <img src="assets/img/almanya-galeri/20916%20(1).jpg" alt="Job Placement" class="service-card-image">
              <div class="service-card-title">Job Placement</div>
              <div class="service-card-desc">Career and employment services</div>
            </a>
            <a href="service-detail-skilled-immigration.html" class="service-card">
              <img src="assets/img/almanya-galeri/20916%20(2).jpg" alt="Skilled Immigration" class="service-card-image">
              <div class="service-card-title">Skilled Immigration</div>
              <div class="service-card-desc">Professional relocation programs</div>
            </a>
            <a href="service-detail-family-reunification.html" class="service-card">
              <img src="assets/img/almanya-galeri/20919.jpg" alt="Family Reunification" class="service-card-image">
              <div class="service-card-title">Family Reunification</div>
              <div class="service-card-desc">Bring your family together</div>
            </a>
            <a href="service-detail-permanent-residency.html" class="service-card">
              <img src="assets/img/almanya-galeri/2149373947.jpg" alt="Permanent Residency" class="service-card-image">
              <div class="service-card-title">Permanent Residency</div>
              <div class="service-card-desc">Long-term residency solutions</div>
            </a>
            <a href="service-detail-qualification-recognition.html" class="service-card">
              <img src="assets/img/almanya-galeri/2149512371.jpg" alt="Qualification Recognition" class="service-card-image">
              <div class="service-card-title">Qualification Recognition</div>
              <div class="service-card-desc">Credential validation services</div>
            </a>
            <a href="service-detail-language-integration.html" class="service-card">
              <img src="assets/img/almanya-galeri/2151525849.jpg" alt="Language & Integration" class="service-card-image">
              <div class="service-card-title">Language & Integration</div>
              <div class="service-card-desc">German language programs</div>
            </a>
            <a href="service-detail-housing-relocation.html" class="service-card">
              <img src="assets/img/almanya-galeri/2640.jpg" alt="Housing & Relocation" class="service-card-image">
              <div class="service-card-title">Housing & Relocation</div>
              <div class="service-card-desc">Find your perfect home</div>
            </a>
          </div>
        </div>
      </div>
      <a href="blog.html" class="nav-link" id="nav-blog">Blog</a>
      <a href="contact.html" class="nav-link" id="nav-contact">Contact</a>
      <a href="application.html" class="nav-apply">Apply Now</a>
    </nav>
    <div class="hamburger" id="hamburger" onclick="toggleMobileNav()">
      <span></span><span></span><span></span>
    </div>
  </div>
</header>`;

// FOOTER HTML
const FOOTER_HTML = `<!-- ═══ FOOTER ════════════════════════════════════════════ -->
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="footer-logo"><div class="footer-logo-mark"><svg fill="none" stroke="#fff" stroke-width="1.8" viewBox="0 0 24 24" width="16" height="16"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M8 12h8M12 8v8"/></svg></div><span class="footer-logo-text">GlobalWise</span></div>
        <p class="footer-desc">Turkey's trusted immigration and employment consultancy. Guiding professionals and families to their future since 2012.</p>
        <div class="footer-contact-item"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg><span class="footer-contact-text">Veysel Karani, Ceyhan Sk. No:6, 34885 Sancaktepe/İstanbul</span></div>
        <div class="footer-contact-item"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg><span class="footer-contact-text">info@globalwise.de</span></div>
        <div class="footer-contact-item"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg><span class="footer-contact-text">0545 663 64 99</span></div>
        <div class="footer-social-links"><a href="https://www.linkedin.com/company/globalwise-immigration/" class="footer-social-link" title="LinkedIn"><svg fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.725-2.004 1.424-.103.249-.129.597-.129.946v5.435h-3.554s.047-8.814 0-9.737h3.554v1.38c.43-.664 1.199-1.608 2.920-1.608 2.134 0 3.734 1.393 3.734 4.385v5.58zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.77-1.71 1.952-1.71 1.18 0 1.913.755 1.938 1.71 0 .951-.758 1.71-1.975 1.71zm1.946 11.597H3.392V9.715h3.891v10.737zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a><a href="https://www.facebook.com/globalwise.germany/" class="footer-social-link" title="Facebook"><svg fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a><a href="https://twitter.com/globalwise_de" class="footer-social-link" title="Twitter"><svg fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417a9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg></a><a href="https://www.instagram.com/globalwisecom/" class="footer-social-link" title="Instagram"><svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0m5.521 17.354h-2.994v-5.96c0-3.159-1.35-5.297-3.872-5.297-1.948 0-3.081 1.308-3.574 2.57-.184.446-.231 1.068-.231 1.69v6.997H4.9V9h2.894l.111 1.547h.051c1.045-1.577 2.908-3.88 7.18-3.88 5.069 0 8.863 3.268 8.863 10.299l-.004 8.389zM5.937 8.863c-.924 0-1.674-.75-1.674-1.675s.75-1.674 1.674-1.674 1.674.75 1.674 1.674-.75 1.675-1.674 1.675zm12.29 5.287c0-5.514-3.3-8.319-8.176-8.319-3.756 0-6.304 2.25-6.304 5.958v5.505H8.56v-5.563c0-1.387.646-2.806 2.278-2.806 1.694 0 2.407 1.309 2.407 2.926v5.443h2.879c0-.035.001-4.716.001-5.141zm-13.483-1.297h2.766v8.994H4.544z"/></svg></a><a href="mailto:info@globalwise.de" class="footer-social-link" title="Email"><svg fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg></a></div>
      </div>
      <div><div class="footer-col-title">Services</div><ul class="footer-links"><li><a href="service-detail-visa-residence.html">Visa & Residence</a></li><li><a href="service-detail-job-placement.html">Job Placement</a></li><li><a href="service-detail-eu-blue-card.html">EU Blue Card</a></li><li><a href="service-detail-family-reunification.html">Family Reunification</a></li><li><a href="service-detail-qualification-recognition.html">Qualification Recognition</a></li><li><a href="service-detail-language-integration.html">Language & Integration</a></li></ul></div>
      <div><div class="footer-col-title">Company</div><ul class="footer-links"><li><a href="about.html">About Us</a></li><li><a href="blog.html">Blog & Guides</a></li><li><a href="faq.html">FAQ</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div class="footer-newsletter"><div class="footer-col-title">Stay Updated</div><p>Immigration news, policy changes and tips — delivered monthly. No spam.</p><div class="newsletter-form"><input type="email" class="newsletter-input" placeholder="Your email" maxlength="254" pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"/><button class="newsletter-btn">Join</button></div></div>
    </div>
    <div class="footer-badges">
      <div class="footer-badge">
        <div class="footer-badge-icon">⚖️</div>
        <div class="footer-badge-text">
          <div class="footer-badge-label">Officially Licensed</div>
          <div class="footer-badge-sub">German Immigration</div>
        </div>
      </div>
      <div class="footer-badge">
        <div class="footer-badge-icon">⏱️</div>
        <div class="footer-badge-text">
          <div class="footer-badge-label">12+ Years</div>
          <div class="footer-badge-sub">Of Experience</div>
        </div>
      </div>
      <div class="footer-badge">
        <div class="footer-badge-icon">👥</div>
        <div class="footer-badge-text">
          <div class="footer-badge-label">5000+</div>
          <div class="footer-badge-sub">Clients Served</div>
        </div>
      </div>
      <div class="footer-badge">
        <div class="footer-badge-icon">✓</div>
        <div class="footer-badge-text">
          <div class="footer-badge-label">98%</div>
          <div class="footer-badge-sub">Success Rate</div>
        </div>
      </div>
      <div class="footer-badge">
        <div class="footer-badge-icon">🔒</div>
        <div class="footer-badge-text">
          <div class="footer-badge-label">GDPR</div>
          <div class="footer-badge-sub">Compliant</div>
        </div>
      </div>
      <div class="footer-badge">
        <div class="footer-badge-icon">⏰</div>
        <div class="footer-badge-text">
          <div class="footer-badge-label">24/7</div>
          <div class="footer-badge-sub">Support</div>
        </div>
      </div>
    </div>
    <div style="text-align: center; margin: 30px 0; padding: 20px 0; border-top: 1px solid rgba(255,255,255,0.1);">
      <div class="germany-badge">
        <span class="germany-badge-flag"></span>
        Made for Germany
      </div>
    </div>
    <div class="footer-bottom"><div class="footer-copy">© 2025 Global Wise GmbH. All rights reserved.</div><div class="footer-legal"><a href="imprint.html">Imprint</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a></div></div>
  </div>
</footer>`;

/**
 * INJECT LAYOUT - Call this at the beginning of body
 * This function:
 * 1. Removes any existing header and footer
 * 2. Injects the unified top bar, header, and footer into the page
 * 3. Automatically highlights the current page in navigation
 */
function injectSharedLayout() {
  // Remove old header if it exists
  const oldHeader = document.querySelector('header.site-header');
  if (oldHeader) {
    oldHeader.remove();
  }

  // Remove old footer if it exists
  const oldFooter = document.querySelector('footer.site-footer');
  if (oldFooter) {
    oldFooter.remove();
  }

  // Remove old top bar if it exists
  const oldTopBar = document.querySelector('.top-bar');
  if (oldTopBar) {
    oldTopBar.remove();
  }

  // Insert top bar and header at the very beginning of body
  const skipLink = document.querySelector('.skip-to-main');
  if (skipLink && skipLink.nextElementSibling) {
    skipLink.insertAdjacentHTML('afterend', TOP_BAR_HTML + HEADER_HTML);
  } else {
    document.body.insertAdjacentHTML('afterbegin', TOP_BAR_HTML + HEADER_HTML);
  }

  // Insert footer before closing body tag
  document.body.insertAdjacentHTML('beforeend', FOOTER_HTML);

  // Highlight current page in navigation
  highlightCurrentNav();
}

/**
 * HIGHLIGHT CURRENT NAV - Sets active class on current page link
 */
function highlightCurrentNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  const navMap = {
    'index.html': '#nav-home',
    'about.html': '#nav-about',
    'services.html': '#nav-services',
    'blog.html': '#nav-blog',
    'contact.html': '#nav-contact',
  };

  // Remove all active classes
  document.querySelectorAll('#main-nav .nav-link').forEach(link => {
    link.classList.remove('active');
  });

  // Add active class to current page
  const selector = navMap[currentPage];
  if (selector) {
    const activeLink = document.querySelector(selector);
    if (activeLink) {
      activeLink.classList.add('active');
    }
  }

  // For service pages
  if (currentPage.includes('service-detail')) {
    const servicesLink = document.querySelector('#nav-services');
    if (servicesLink) {
      servicesLink.classList.add('active');
    }
  }

  // For blog/FAQ pages
  if (currentPage.includes('blog') || currentPage.includes('faq')) {
    const blogLink = document.querySelector('#nav-blog');
    if (blogLink) {
      blogLink.classList.add('active');
    }
  }
}

// Auto-inject layout when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  injectSharedLayout();
  
  // Add sticky WhatsApp button
  const whatsappButton = document.createElement('a');
  whatsappButton.href = 'https://wa.me/905456636499';
  whatsappButton.target = '_blank';
  whatsappButton.rel = 'noopener noreferrer';
  whatsappButton.className = 'sticky-whatsapp-btn';
  whatsappButton.title = 'Chat with us on WhatsApp';
  whatsappButton.innerHTML = '<svg fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.2-5.01 5.97-5.01 9.75 0 1.02.11 2.047.323 3.052.78 3.585 3.922 6.328 7.82 6.528.52.028 1.054.041 1.585.041 1.331 0 2.647-.108 3.933-.32 3.341-.534 6.157-2.676 7.627-5.498.864-1.686 1.309-3.577 1.309-5.5 0-5.507-4.487-9.98-10.002-9.98m8.556-7.886C19.671 0 12 0 12 0S4.329 0 3.443 1.11c-1.11 1.111-1.11 8.89-1.11 8.89s0 7.779 1.11 8.889C4.33 20 12 20 12 20s7.671 0 8.557-1.11c1.11-1.11 1.11-8.889 1.11-8.889s0-7.779-1.11-8.889z"/></svg>';
  whatsappButton.style.cssText = 'position:fixed;left:20px;top:50%;transform:translateY(-50%);width:60px;height:60px;background:#25d366;color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(37,211,102,0.3);z-index:9999;transition:all 0.3s ease;text-decoration:none;';
  
  whatsappButton.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-50%) scale(1.1)';
    this.style.boxShadow = '0 6px 20px rgba(37,211,102,0.4)';
  });
  
  whatsappButton.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(-50%) scale(1)';
    this.style.boxShadow = '0 4px 12px rgba(37,211,102,0.3)';
  });
  
  document.body.appendChild(whatsappButton);
});

// Alternative: if called before DOM is ready, inject immediately
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectSharedLayout);
} else {
  injectSharedLayout();
}
