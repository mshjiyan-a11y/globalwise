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
        <span class="top-bar-icon"><i class="fas fa-phone"></i></span>
        <span class="top-bar-text">0545 663 64 99</span>
      </a>
      <div class="top-bar-divider"></div>
      <a href="https://wa.me/905456636499" class="top-bar-item" title="WhatsApp us">
        <span class="top-bar-icon"><i class="fab fa-whatsapp"></i></span>
        <span class="top-bar-text">WhatsApp</span>
      </a>
    </div>
    <div class="top-bar-right">
      <div class="top-bar-socials">
        <a href="https://linkedin.com/company/globalwise" target="_blank" rel="noopener noreferrer" class="social-link" title="LinkedIn"><i class="fab fa-linkedin"></i></a>
        <a href="https://facebook.com/globalwise.germany" target="_blank" rel="noopener noreferrer" class="social-link" title="Facebook"><i class="fab fa-facebook"></i></a>
        <a href="https://www.instagram.com/globalwisecom/" target="_blank" rel="noopener noreferrer" class="social-link" title="Instagram"><i class="fab fa-instagram"></i></a>
      </div>
    </div>
  </div>
</div>`;

// HEADER HTML (will be dynamically updated with base path)
const HEADER_HTML_TEMPLATE = `<!-- ═══ HEADER ═══════════════════════════════════════════ -->
<header class="site-header" id="site-header">
  <div class="header-inner">
    <a href="{BASE}index.html" class="logo">
      <div class="logo-mark">
        <svg fill="none" stroke="#ffffff" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M8 12h8M12 8v8"/></svg>
      </div>
      <span class="logo-text">Global<span>Wise</span></span>
    </a>
    <nav id="main-nav">
      <a href="{BASE}index.html" class="nav-link" id="nav-home">Home</a>
      <a href="{BASE}about.html" class="nav-link" id="nav-about">About</a>
      <div class="nav-services-wrapper">
        <a href="{BASE}services.html" class="nav-link" id="nav-services">Services <i class="fas fa-chevron-down"></i></a>
        <div class="mega-menu">
          <div class="mega-menu-grid">
            <a href="{BASE}service-detail-visa-residence.html" class="service-card">
              <img src="{BASE}assets/img/almanya-galeri/153.jpg" alt="Visa & Residence" class="service-card-image">
              <div class="service-card-title">Visa & Residence</div>
              <div class="service-card-desc">German visas and residence permits</div>
            </a>
            <a href="{BASE}service-detail-eu-blue-card.html" class="service-card">
              <img src="{BASE}assets/img/almanya-galeri/20900.jpg" alt="EU Blue Card" class="service-card-image">
              <div class="service-card-title">EU Blue Card</div>
              <div class="service-card-desc">Skilled worker immigration</div>
            </a>
            <a href="{BASE}service-detail-job-placement.html" class="service-card">
              <img src="{BASE}assets/img/almanya-galeri/20916%20(1).jpg" alt="Job Placement" class="service-card-image">
              <div class="service-card-title">Job Placement</div>
              <div class="service-card-desc">Career and employment services</div>
            </a>
            <a href="{BASE}service-detail-skilled-immigration.html" class="service-card">
              <img src="{BASE}assets/img/almanya-galeri/20916%20(2).jpg" alt="Skilled Immigration" class="service-card-image">
              <div class="service-card-title">Skilled Immigration</div>
              <div class="service-card-desc">Professional relocation programs</div>
            </a>
            <a href="{BASE}service-detail-family-reunification.html" class="service-card">
              <img src="{BASE}assets/img/almanya-galeri/20919.jpg" alt="Family Reunification" class="service-card-image">
              <div class="service-card-title">Family Reunification</div>
              <div class="service-card-desc">Bring your family together</div>
            </a>
            <a href="{BASE}service-detail-permanent-residency.html" class="service-card">
              <img src="{BASE}assets/img/almanya-galeri/2149373947.jpg" alt="Permanent Residency" class="service-card-image">
              <div class="service-card-title">Permanent Residency</div>
              <div class="service-card-desc">Long-term residency solutions</div>
            </a>
            <a href="{BASE}service-detail-qualification-recognition.html" class="service-card">
              <img src="{BASE}assets/img/almanya-galeri/2149512371.jpg" alt="Qualification Recognition" class="service-card-image">
              <div class="service-card-title">Qualification Recognition</div>
              <div class="service-card-desc">Credential validation services</div>
            </a>
            <a href="{BASE}service-detail-language-integration.html" class="service-card">
              <img src="{BASE}assets/img/almanya-galeri/2151525849.jpg" alt="Language & Integration" class="service-card-image">
              <div class="service-card-title">Language & Integration</div>
              <div class="service-card-desc">German language programs</div>
            </a>
            <a href="{BASE}service-detail-housing-relocation.html" class="service-card">
              <img src="{BASE}assets/img/almanya-galeri/2640.jpg" alt="Housing & Relocation" class="service-card-image">
              <div class="service-card-title">Housing & Relocation</div>
              <div class="service-card-desc">Find your perfect home</div>
            </a>
          </div>
        </div>
      </div>
      <a href="{BASE}blog.html" class="nav-link" id="nav-blog">Blog</a>
      <a href="{BASE}contact.html" class="nav-link" id="nav-contact">Contact</a>
      <a href="{BASE}application.html" class="nav-apply">Apply Now</a>
    </nav>
    <div class="hamburger" id="hamburger" onclick="toggleMobileNav()">
      <span></span><span></span><span></span>
    </div>
  </div>
</header>`;

// FOOTER HTML (will be dynamically updated with base path)
const FOOTER_HTML_TEMPLATE = `<!-- ═══ FOOTER ════════════════════════════════════════════ -->
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="footer-logo"><div class="footer-logo-mark"><svg fill="none" stroke="#fff" stroke-width="1.8" viewBox="0 0 24 24" width="16" height="16"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M8 12h8M12 8v8"/></svg></div><span class="footer-logo-text">GlobalWise</span></div>
        <p class="footer-desc">Turkey's trusted immigration and employment consultancy. Guiding professionals and families to their future since 2012.</p>
        <div class="footer-contact-item"><i class="fas fa-map-marker-alt"></i><span class="footer-contact-text">Veysel Karani, Ceyhan Sk. No:6, 34885 Sancaktepe/İstanbul</span></div>
        <div class="footer-contact-item"><i class="fas fa-envelope"></i><span class="footer-contact-text">info@globalwise.com</span></div>
        <div class="footer-contact-item"><i class="fas fa-phone"></i><span class="footer-contact-text">0545 663 64 99</span></div>
        <div class="footer-social-links"><a href="https://www.linkedin.com/company/globalwise-immigration/" class="footer-social-link" title="LinkedIn"><i class="fab fa-linkedin"></i></a><a href="https://www.facebook.com/globalwise.germany/" class="footer-social-link" title="Facebook"><i class="fab fa-facebook"></i></a><a href="https://twitter.com/globalwise_de" class="footer-social-link" title="Twitter"><i class="fab fa-twitter"></i></a><a href="https://www.instagram.com/globalwisecom/" class="footer-social-link" title="Instagram"><i class="fab fa-instagram"></i></a><a href="mailto:info@globalwise.com" class="footer-social-link" title="Email"><i class="fas fa-envelope"></i></a></div>
      </div>
      <div><div class="footer-col-title">Services</div><ul class="footer-links"><li><a href="{BASE}service-detail-visa-residence.html">Visa & Residence</a></li><li><a href="{BASE}service-detail-job-placement.html">Job Placement</a></li><li><a href="{BASE}service-detail-eu-blue-card.html">EU Blue Card</a></li><li><a href="{BASE}service-detail-family-reunification.html">Family Reunification</a></li><li><a href="{BASE}service-detail-qualification-recognition.html">Qualification Recognition</a></li><li><a href="{BASE}service-detail-language-integration.html">Language & Integration</a></li></ul></div>
      <div><div class="footer-col-title">Company</div><ul class="footer-links"><li><a href="{BASE}about.html">About Us</a></li><li><a href="{BASE}blog.html">Blog & Guides</a></li><li><a href="{BASE}faq.html">FAQ</a></li><li><a href="{BASE}contact.html">Contact</a></li></ul></div>
      <div class="footer-newsletter"><div class="footer-col-title">Stay Updated</div><p>Immigration news, policy changes and tips — delivered monthly. No spam.</p><div class="newsletter-form"><input type="email" class="newsletter-input" placeholder="Your email" maxlength="254" pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"/><button class="newsletter-btn">Join</button></div></div>
    </div>
    <div class="footer-badges">
      <div class="footer-badge">
        <div class="footer-badge-icon"><i class="fas fa-scale-balanced"></i></div>
        <div class="footer-badge-text">
          <div class="footer-badge-label">Officially Licensed</div>
          <div class="footer-badge-sub">German Immigration</div>
        </div>
      </div>
      <div class="footer-badge">
        <div class="footer-badge-icon"><i class="fas fa-hourglass-half"></i></div>
        <div class="footer-badge-text">
          <div class="footer-badge-label">12+ Years</div>
          <div class="footer-badge-sub">Of Experience</div>
        </div>
      </div>
      <div class="footer-badge">
        <div class="footer-badge-icon"><i class="fas fa-users"></i></div>
        <div class="footer-badge-text">
          <div class="footer-badge-label">5000+</div>
          <div class="footer-badge-sub">Clients Served</div>
        </div>
      </div>
      <div class="footer-badge">
        <div class="footer-badge-icon"><i class="fas fa-circle-check"></i></div>
        <div class="footer-badge-text">
          <div class="footer-badge-label">98%</div>
          <div class="footer-badge-sub">Success Rate</div>
        </div>
      </div>
      <div class="footer-badge">
        <div class="footer-badge-icon"><i class="fas fa-lock"></i></div>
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
    <div class="footer-bottom"><div class="footer-copy">© 2025 Global Wise GmbH. All rights reserved.</div><div class="footer-legal"><a href="{BASE}imprint.html">Imprint</a><a href="{BASE}privacy.html">Privacy</a><a href="{BASE}terms.html">Terms</a></div></div>
  </div>
</footer>`;

/**
 * GET BASE PATH - Detects directory depth and returns proper relative path
 * Examples: 
 * - /index.html returns ""
 * - /visa-guide/job-seeker-visa-germany.html returns "../"
 * - /some/deep/path/page.html returns "../../"
 */
function getBasePath() {
  const pathname = window.location.pathname;
  
  // Handle both file:// and http(s):// protocols
  // For file://, pathname looks like: /c:/path/to/globalwise/page.html or /c:/path/to/globalwise/subdirectory/page.html
  // For http(s)://, pathname looks like: /path/to/page.html
  
  // Split by forward slash
  const parts = pathname.split('/').filter(p => p);
  
  // Find the index of 'globalwise' folder (our project root indicator)
  const globalwiseIndex = parts.findIndex(p => p.toLowerCase() === 'globalwise');
  
  if (globalwiseIndex === -1) {
    // Fallback: count parts from the end, assuming standard structure
    // For root pages: page.html (0 subdirs)
    // For subdirectory pages: subdir/page.html (1 subdir)
    const filename = parts[parts.length - 1];
    const isRootPage = parts[parts.length - 2]?.toLowerCase() === 'globalwise';
    
    // Count subdirectories from the filename backwards
    let depth = 0;
    for (let i = parts.length - 2; i >= 0; i--) {
      const part = parts[i].toLowerCase();
      if (part === 'globalwise') break;
      if (!part.includes('.')) depth++; // Don't count file extensions
    }
    return depth > 0 ? Array(depth + 1).join('../') : '';
  }
  
  // Calculate depth from globalwise folder to current page
  // Example: globalwise/contact.html = 0 (root) = ""
  // Example: globalwise/visa-guide/slug.html = 1 (subdirectory) = "../"
  const depthFromRoot = parts.length - globalwiseIndex - 2; // -2 for globalwise and filename
  return depthFromRoot > 0 ? Array(depthFromRoot + 1).join('../') : '';
}

/**
 * REPLACE BASE PATHS - Replaces {BASE} placeholder with actual relative path
 */
function replaceBasePaths(html) {
  const basePath = getBasePath();
  return html.replace(/{BASE}/g, basePath);
}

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

  // Replace {BASE} placeholders with actual paths
  const headerHTML = replaceBasePaths(HEADER_HTML_TEMPLATE);
  const footerHTML = replaceBasePaths(FOOTER_HTML_TEMPLATE);

  // Insert top bar and header at the very beginning of body
  const skipLink = document.querySelector('.skip-to-main');
  if (skipLink && skipLink.nextElementSibling) {
    skipLink.insertAdjacentHTML('afterend', TOP_BAR_HTML + headerHTML);
  } else {
    document.body.insertAdjacentHTML('afterbegin', TOP_BAR_HTML + headerHTML);
  }

  // Insert footer before closing body tag
  document.body.insertAdjacentHTML('beforeend', footerHTML);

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

  // For blog pages and blog post pages (any page in subdirectories pointing to blog)
  if (currentPage.includes('blog') || currentPage.includes('faq') || 
      window.location.pathname.includes('/visa-guide/') || 
      window.location.pathname.includes('/career/') || 
      window.location.pathname.includes('/settlement/') || 
      window.location.pathname.includes('/integration/') || 
      window.location.pathname.includes('/law-update/')) {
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
