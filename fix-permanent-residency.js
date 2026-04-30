const fs = require('fs');

// Permanent Residency HTML
const permanentResidencyHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="description" content="German permanent residency services. Obtain Unbegrenzte Aufenthaltserlaubnis (unlimited residence permit) with settlement status and full rights."/>
  <title>German Permanent Residency Services - Global Wise</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"/>
  <link rel="stylesheet" href="assets/css/style.css"/>
  <link rel="stylesheet" href="assets/css/responsive.css"/>
  <link rel="stylesheet" href="assets/css/animations.css"/>
  <style>
    :root {
      --color-primary: #2563eb;
      --color-secondary: #7c3aed;
      --color-accent: #06b6d4;
      --color-dark: #1e293b;
      --color-light: #f8fafc;
      --color-border: #e2e8f0;
    }
    .service-hero { background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%); color: white; padding: 5rem 2rem; min-height: 60vh; display: flex; align-items: center; position: relative; overflow: hidden; }
    .service-hero::before { content: ''; position: absolute; top: -50%; right: -20%; width: 500px; height: 500px; background: rgba(255, 255, 255, 0.1); border-radius: 50%; animation: float 8s ease-in-out infinite; }
    @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(30px); } }
    .service-hero-content { max-width: 900px; margin: 0 auto; position: relative; z-index: 2; text-align: center; }
    .service-hero-content h1 { font-size: 3rem; font-weight: 600; margin-bottom: 1rem; line-height: 1.2; }
    .service-hero-content p { font-size: 1.25rem; margin-bottom: 2rem; opacity: 0.95; line-height: 1.6; }
    .breadcrumb { display: flex; justify-content: center; gap: 0.5rem; margin-bottom: 1rem; opacity: 0.9; font-size: 0.95rem; }
    .section-pad { padding: 6rem 2rem; }
    .section-content { max-width: 1200px; margin: 0 auto; }
    .section-title { font-size: 2.5rem; font-weight: 600; color: var(--color-dark); margin-bottom: 1rem; text-align: center; }
    .section-subtitle { text-align: center; color: #64748b; font-size: 1.1rem; max-width: 600px; margin: 0 auto 3rem; }
    .section-overview { background: var(--color-light); }
    .overview-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 3rem; }
    .overview-card { background: white; padding: 2rem; border-radius: 1.5rem; border: 1px solid var(--color-border); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05); transition: all 0.3s ease; }
    .overview-card:hover { box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1); transform: translateY(-5px); }
    .overview-card h3 { font-size: 1.3rem; margin-bottom: 0.5rem; color: var(--color-dark); }
    .section-benefits { background: white; }
    .benefits-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2.5rem; margin-top: 3rem; }
    .benefit-card { text-align: center; padding: 2.5rem 2rem; background: #f8fafc; border-radius: 1.5rem; border: 2px solid transparent; transition: all 0.3s ease; }
    .benefit-card:hover { border-color: var(--color-primary); background: white; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1); }
    .benefit-icon { font-size: 2.5rem; margin-bottom: 1rem; color: white; width: 80px; height: 80px; background: linear-gradient(135deg, var(--color-primary), var(--color-secondary)); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-left: auto; margin-right: auto; animation: iconPulse 2s ease-in-out infinite; }
    @keyframes iconPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
    .benefit-card h3 { font-size: 1.2rem; margin-bottom: 0.5rem; color: var(--color-dark); font-weight: 600; }
    .benefit-card p { color: #64748b; font-size: 0.9rem; line-height: 1.6; }
    .section-process { background: var(--color-light); }
    .process-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; margin-top: 3rem; }
    .process-step { background: white; padding: 2rem; border-radius: 1.5rem; border: 1px solid var(--color-border); text-align: center; transition: all 0.3s ease; }
    .process-step:hover { box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1); transform: translateY(-8px); border-color: var(--color-primary); }
    .step-number { display: inline-flex; align-items: center; justify-content: center; width: 60px; height: 60px; background: linear-gradient(135deg, var(--color-primary), var(--color-secondary)); color: white; border-radius: 50%; font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; }
    .process-step h3 { font-size: 1.2rem; margin-bottom: 0.5rem; color: var(--color-dark); }
    .process-step p { color: #64748b; font-size: 0.9rem; line-height: 1.6; }
    .section-faq { background: var(--color-light); }
    .faq-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 3rem; }
    .faq-item { background: white; border: 1px solid var(--color-border); border-radius: 1.5rem; overflow: hidden; transition: all 0.3s ease; }
    .faq-item:hover { box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1); border-color: var(--color-primary); }
    .faq-question { padding: 1.5rem; background: #f8fafc; cursor: pointer; font-weight: 600; color: var(--color-dark); display: flex; justify-content: space-between; align-items: center; }
    .faq-question:hover { background: var(--color-light); }
    .faq-icon { font-size: 1.5rem; color: var(--color-primary); transition: transform 0.3s ease; }
    .faq-item.active .faq-icon { transform: rotate(180deg); }
    .faq-answer { padding: 1.5rem; color: #64748b; line-height: 1.7; max-height: 0; overflow: hidden; transition: max-height 0.3s ease; background: white; }
    .faq-item.active .faq-answer { max-height: 500px; }
    .section-whatsapp { background: linear-gradient(135deg, #25d366 0%, #20a856 100%); padding: 4rem 2rem; color: white; text-align: center; margin: 4rem 0; }
    .whatsapp-content { max-width: 600px; margin: 0 auto; }
    .whatsapp-icon { font-size: 3rem; margin-bottom: 1rem; }
    .whatsapp-content h2 { font-size: 2rem; margin-bottom: 1rem; }
    .whatsapp-content p { font-size: 1.1rem; margin-bottom: 2rem; opacity: 0.95; }
    .btn-whatsapp { display: inline-flex; align-items: center; gap: 0.75rem; background: white; color: #25d366; padding: 1rem 2.5rem; border-radius: 1rem; font-weight: 600; text-decoration: none; transition: all 0.3s ease; border: none; cursor: pointer; font-size: 1rem; }
    .btn-whatsapp:hover { transform: scale(1.05); box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2); }
    .section-form { background: white; }
    .form-container { max-width: 700px; margin: 0 auto; background: #f8fafc; padding: 3rem; border-radius: 1.5rem; border: 1px solid var(--color-border); }
    .form-group { margin-bottom: 1.5rem; }
    .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--color-dark); font-size: 0.9rem; }
    .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--color-border); border-radius: 0.5rem; font-size: 0.95rem; transition: all 0.3s ease; background: white; color: var(--color-dark); font-family: inherit; }
    .form-group input:focus, .form-group select:focus, .form-group textarea:focus { outline: none; border-color: var(--color-primary); box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
    .form-group textarea { resize: vertical; min-height: 120px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    .btn-submit { background: linear-gradient(135deg, var(--color-primary), var(--color-secondary)); color: white; padding: 1rem 3rem; border: none; border-radius: 1rem; font-weight: 600; font-size: 1rem; cursor: pointer; transition: all 0.3s ease; width: 100%; }
    .btn-submit:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1); }
    .section-final-cta { background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%); color: white; padding: 5rem 2rem; text-align: center; }
    .final-cta-content { max-width: 700px; margin: 0 auto; }
    .final-cta-content h2 { font-size: 2.5rem; margin-bottom: 1rem; }
    .final-cta-content p { font-size: 1.2rem; margin-bottom: 2rem; opacity: 0.95; }
    .cta-buttons { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
    .btn-primary { background: white; color: var(--color-primary); padding: 1rem 2.5rem; border-radius: 1rem; text-decoration: none; font-weight: 600; transition: all 0.3s ease; border: 2px solid white; cursor: pointer; font-size: 1rem; }
    .btn-primary:hover { transform: scale(1.05); box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2); }
    .btn-secondary { background: transparent; color: white; padding: 1rem 2.5rem; border-radius: 1rem; text-decoration: none; font-weight: 600; transition: all 0.3s ease; border: 2px solid white; cursor: pointer; font-size: 1rem; }
    .btn-secondary:hover { background: white; color: var(--color-primary); }
    @media (max-width: 768px) { .service-hero-content h1 { font-size: 2rem; } .service-hero-content p { font-size: 1rem; } .section-title { font-size: 1.8rem; } .form-row { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
<script src="assets/js/shared-layout.js"></script>

<main>
  <section class="service-hero">
    <div class="service-hero-content">
      <div class="breadcrumb">
        <a href="services.html" style="color: rgba(255,255,255,0.8);">Services</a>
        <span>/</span>
        <strong>Permanent Residency</strong>
      </div>
      <h1>German Permanent Residency Services</h1>
      <p>Obtain unlimited residence status in Germany with settlement security. Complete legal guidance to achieve Unbegrenzte Aufenthaltserlaubnis and build a permanent future.</p>
      <div class="cta-buttons" style="justify-content: center; gap: 1rem; margin-top: 2rem;">
        <button class="btn-primary" onclick="document.querySelector('.section-form').scrollIntoView({behavior: 'smooth'});">Apply Now</button>
        <a href="contact.html" class="btn-secondary">Free Consultation</a>
      </div>
    </div>
  </section>

  <section class="section-overview section-pad">
    <div class="section-content">
      <h2 class="section-title">Path to Permanent Residency</h2>
      <p class="section-subtitle">Permanent residence (Unbegrenzte Aufenthaltserlaubnis) provides unlimited work rights, family reunification, and settlement security in Germany.</p>
      <div class="overview-grid">
        <div class="overview-card reveal">
          <h3><i class="fas fa-check-circle" style="color: var(--color-primary); margin-right: 0.5rem;"></i>Legal Certainty</h3>
          <p>Permanent visa independent of work permits or temporary visas. Transfer between jobs freely without immigration restrictions.</p>
        </div>
        <div class="overview-card reveal">
          <h3><i class="fas fa-family" style="color: var(--color-primary); margin-right: 0.5rem;"></i>Family Rights</h3>
          <p>Bring spouse and children easily. Full family reunification rights and dependents allowed to work and study.</p>
        </div>
        <div class="overview-card reveal">
          <h3><i class="fas fa-passport" style="color: var(--color-primary); margin-right: 0.5rem;"></i>Citizenship Path</h3>
          <p>Permanent residency qualifies you for German citizenship within 3-5 years with path to dual citizenship.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section-benefits section-pad">
    <div class="section-content">
      <h2 class="section-title">Benefits of Permanent Residency</h2>
      <p class="section-subtitle">Complete settlement rights with unlimited opportunities</p>
      <div class="benefits-grid">
        <div class="benefit-card reveal">
          <div class="benefit-icon"><i class="fas fa-briefcase"></i></div>
          <h3>Unlimited Work Rights</h3>
          <p>Work in any job, start businesses, freelance without requiring employer sponsorship or work permits.</p>
        </div>
        <div class="benefit-card reveal">
          <div class="benefit-icon"><i class="fas fa-bank"></i></div>
          <h3>Social Benefits</h3>
          <p>Full access to German social insurance, healthcare, unemployment benefits and pension contributions count.</p>
        </div>
        <div class="benefit-card reveal">
          <div class="benefit-icon"><i class="fas fa-graduation-cap"></i></div>
          <h3>Education Access</h3>
          <p>Children attend German schools, trade apprenticeships and universities at resident tuition rates.</p>
        </div>
        <div class="benefit-card reveal">
          <div class="benefit-icon"><i class="fas fa-home"></i></div>
          <h3>Property Ownership</h3>
          <p>Buy real estate, mortgages, own businesses and assets without restrictions or special licenses.</p>
        </div>
        <div class="benefit-card reveal">
          <div class="benefit-icon"><i class="fas fa-shield-alt"></i></div>
          <h3>Legal Protection</h3>
          <p>Cannot be deported except for serious crimes. Full rights under German law and constitutions.</p>
        </div>
        <div class="benefit-card reveal">
          <div class="benefit-icon"><i class="fas fa-passport"></i></div>
          <h3>Citizenship Eligible</h3>
          <p>After 3-5 years permanent residency, eligible for German citizenship with passport benefits.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section-process section-pad">
    <div class="section-content">
      <h2 class="section-title">Path to Permanent Status</h2>
      <p class="section-subtitle">Typical progression from initial visa to permanent residency</p>
      <div class="process-grid">
        <div class="process-step reveal">
          <div class="step-number">1</div>
          <h3>Initial Visa</h3>
          <p>Work visa, student visa, or family visa (2-4 years) - foundation for permanent residency eligibility.</p>
        </div>
        <div class="process-step reveal">
          <div class="step-number">2</div>
          <h3>Residence Permit</h3>
          <p>Befristete Aufenthaltserlaubnis - temporary residence permit renewable during work or study period.</p>
        </div>
        <div class="process-step reveal">
          <div class="step-number">3</div>
          <h3>Eligibility Check</h3>
          <p>After 5 years continuous residence and income requirements, apply for permanent settlement status.</p>
        </div>
        <div class="process-step reveal">
          <div class="step-number">4</div>
          <h3>Application</h3>
          <p>Submit documents proving legal residence, income, language skills and integration in Germany.</p>
        </div>
        <div class="process-step reveal">
          <div class="step-number">5</div>
          <h3>Permanent Visa</h3>
          <p>Unbegrenzte Aufenthaltserlaubnis granted - unlimited residence with full work and family rights.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section-faq section-pad">
    <div class="section-content">
      <h2 class="section-title">Permanent Residency Questions</h2>
      <p class="section-subtitle">Get answers about settlement and long-term status</p>
      <div class="faq-grid">
        <div class="faq-item">
          <div class="faq-question" onclick="toggleFaq(this)">
            <span>How long until I can apply for permanent residency?</span>
            <span class="faq-icon">+</span>
          </div>
          <div class="faq-answer">Generally 5 years continuous legal residence in Germany with stable income. For skilled workers or EU citizens, faster pathways exist (3 years for some categories).</div>
        </div>
        <div class="faq-item">
          <div class="faq-question" onclick="toggleFaq(this)">
            <span>What income do I need for permanent residency?</span>
            <span class="faq-icon">+</span>
          </div>
          <div class="faq-answer">No specific amount required, but must prove self-sufficient income covering living expenses without welfare. Typically €1500+/month depending on city and family size.</div>
        </div>
        <div class="faq-item">
          <div class="faq-question" onclick="toggleFaq(this)">
            <span>Do I need German language skills?</span>
            <span class="faq-icon">+</span>
          </div>
          <div class="faq-answer">Language requirements vary. Basic B1 German often required for skilled workers. Language integration courses available if not yet proficient.</div>
        </div>
        <div class="faq-item">
          <div class="faq-question" onclick="toggleFaq(this)">
            <span>Can I bring family on permanent residency?</span>
            <span class="faq-icon">+</span>
          </div>
          <div class="faq-answer">Yes. Spouse and children can immigrate with dependent visas. Family reunification much simpler once you have permanent status.</div>
        </div>
        <div class="faq-item">
          <div class="faq-question" onclick="toggleFaq(this)">
            <span>What's the difference with citizenship?</span>
            <span class="faq-icon">+</span>
          </div>
          <div class="faq-answer">Permanent residency is unlimited residence with work rights. Citizenship includes voting, passport, and protection abroad. Permanent residents can apply for citizenship after 3-5 more years.</div>
        </div>
        <div class="faq-item">
          <div class="faq-question" onclick="toggleFaq(this)">
            <span>What documents do I need to apply?</span>
            <span class="faq-icon">+</span>
          </div>
          <div class="faq-answer">Proof of residence, income statements, employment contracts, language certificates, and health insurance. We provide complete documentation checklist.</div>
        </div>
      </div>
    </div>
  </section>

  <section class="section-whatsapp">
    <div class="whatsapp-content">
      <div class="whatsapp-icon"><i class="fab fa-whatsapp"></i></div>
      <h2>Questions About Permanent Residency? Message WhatsApp</h2>
      <p>Get instant answers about permanent visa requirements, eligibility and applications. Available in English, German, Turkish, and more.</p>
      <a href="https://wa.me/491234567890?text=Hello%20Global%20Wise" target="_blank" class="btn-whatsapp">
        <i class="fab fa-whatsapp"></i>
        Message on WhatsApp
      </a>
    </div>
  </section>

  <section class="section-form section-pad" id="application-form">
    <div class="section-content">
      <h2 class="section-title">Start Your Permanent Residency Application</h2>
      <p class="section-subtitle">Check eligibility and begin your path to permanent settlement status.</p>
      <div class="form-container">
        <form onsubmit="handleFormSubmit(event)">
          <div class="form-row">
            <div class="form-group">
              <label>First Name</label>
              <input type="text" placeholder="Your first name" required/>
            </div>
            <div class="form-group">
              <label>Last Name</label>
              <input type="text" placeholder="Your last name" required/>
            </div>
          </div>
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="you@example.com" required/>
          </div>
          <div class="form-group">
            <label>Phone</label>
            <input type="tel" placeholder="+49 xxx xxx xxxx"/>
          </div>
          <div class="form-group">
            <label>Current Residence Status</label>
            <select required>
              <option value="">Select status...</option>
              <option value="work-visa">Work Visa</option>
              <option value="startup">Business Visa</option>
              <option value="family">Family Visa</option>
              <option value="student">Student Visa</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div class="form-group">
            <label>Years in Germany</label>
            <select required>
              <option value="">Select years...</option>
              <option value="1-2">1-2 Years</option>
              <option value="2-3">2-3 Years</option>
              <option value="3-4">3-4 Years</option>
              <option value="4-5">4-5 Years</option>
              <option value="5-plus">5+ Years (Eligible Now)</option>
            </select>
          </div>
          <div class="form-group">
            <label>German Language Level</label>
            <select required>
              <option value="">Select level...</option>
              <option value="none">No German</option>
              <option value="a1">A1</option>
              <option value="a2">A2</option>
              <option value="b1">B1</option>
              <option value="b2">B2+</option>
            </select>
          </div>
          <button type="submit" class="btn-submit">Start Application</button>
          <p style="text-align: center; color: #64748b; font-size: 0.85rem; margin-top: 1rem;">By submitting this form, you agree to our privacy policy.</p>
        </form>
      </div>
    </div>
  </section>

  <section class="section-final-cta">
    <div class="final-cta-content">
      <h2>Secure Your Future. Obtain Permanent Residency in Germany.</h2>
      <p>Five years is within reach. We guide you through every step to achieve unlimited residence and settlement security.</p>
      <div class="cta-buttons">
        <a href="#application-form" class="btn-primary">Start Application</a>
        <a href="contact.html" class="btn-secondary">Contact Us</a>
      </div>
    </div>
  </section>
</main>

<script src="assets/js/main.js"></script>
<script>
function toggleFaq(element) { element.parentElement.classList.toggle('active'); }
function handleFormSubmit(e) { e.preventDefault(); alert('Thank you for your interest! An advisor will contact you within 24 hours.'); }
</script>
</body>
</html>`;

fs.writeFileSync('service-detail-permanent-residency.html', permanentResidencyHTML, 'utf8');
console.log('✓ Fixed service-detail-permanent-residency.html');
