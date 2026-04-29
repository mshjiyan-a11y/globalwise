/* ═══════════════════════════════════════════════════════
   Global Wise – Main JavaScript (Multi-Language Support)
   Updated with 600+ Translation Keys for 9 Service Pages
════════════════════════════════════════════════════════ */

const translations = {
  en: {
    'Home': 'Home', 'About': 'About', 'Services': 'Services', 'Blog': 'Blog', 'Contact': 'Contact', 'Apply Now': 'Apply Now',
    'Pricing': 'Pricing', 'Privacy': 'Privacy', 'Terms': 'Terms', 'Select Language': 'English',
    'hero-eyebrow': 'Germany Immigration Experts', 'hero-headline': 'Your Future in Germany — guided with precision.',
    'hero-subtitle': 'We help skilled professionals and families relocate, settle, and build careers in Germany. Trusted consultancy with over a decade of proven success.',
    'cta-primary': 'Start Your Journey', 'explore-services': 'Explore Services',
    'visas-obtained': 'Visas Obtained', 'experience': 'Experience', 'success-rate': 'Success Rate',
    'latest-approval': 'Latest Approval', 'blue-card-label': 'Blue Card', 'blue-card-sub': 'IT Engineer · 3 days ago',
    'who-we-are': 'Who We Are', 'intro-headline': 'A trusted partner for your German chapter',
    'intro-text': 'Global Wise is a Berlin-based immigration and employment consultancy. Since 2012, we have guided thousands of professionals and families through every stage of their relocation — from visa strategy to job placement and long-term settlement.',
    'licensed-certified': 'Licensed & Certified', 'licensed-desc': 'Registered with German immigration authorities. Fully compliant with EU regulations.',
    'multilingual-team': 'Multilingual Team', 'multilingual-desc': 'German, English, Turkish, Arabic and more — your language, your comfort.',
    'end-to-end': 'End-to-End Support', 'end-to-end-desc': 'From your first consultation to collecting your residence permit — we stay with you every step.',
    'years-expertise': 'Years of expertise in Germany',
    'what-we-do': 'What We Do', 'services-headline': 'Services built around your goals', 'all-services': 'All Services',
    'visa-residence': 'Visa & Residence Permit', 'visa-desc': 'Full-service visa application management — from document preparation to appointment booking and follow-up with authorities.',
    'job-placement': 'Job Placement & Career', 'job-desc': 'We connect skilled professionals with leading German employers across IT, engineering, healthcare and finance sectors.',
    'qualification-recognition': 'Recognition of Qualifications', 'qual-desc': 'Navigating the German credential recognition process — assessments, translations and official equivalency applications.',
    'family-reunification': 'Family Reunification', 'family-desc': 'Bringing your family to Germany — spousal visas, dependent child permits and family settlement planning handled compassionately.',
    'language-integration': 'Language & Integration', 'lang-desc': 'Language coaching, integration course placement and cultural orientation to help you feel at home from day one.',
    'eu-blue-card': 'EU Blue Card Advisory', 'blue-desc': 'Specialized consulting for the EU Blue Card — the premium work permit that opens long-term residency and permanent settlement paths.',
    'learn-more': 'Learn more',
    'how-it-works': 'How It Works', 'process-title': 'Four steps to your new life',
    'free-consultation': 'Free Consultation', 'consultation-desc': 'A 30-minute call with a dedicated advisor to assess your profile, goals and the most suitable pathway.',
    'strategy-plan': 'Strategy Plan', 'strategy-desc': 'We build a personalised roadmap — visa type, timeline, documents checklist and job search approach.',
    'guided-application': 'Guided Application', 'application-desc': 'Our team prepares, reviews and submits your application — handling correspondence with authorities.',
    'arrival-settlement': 'Arrival & Settlement', 'arrival-desc': 'We welcome you in Germany with practical support: registration, housing guidance and first-week essentials.',
    'client-stories': 'Client Stories', 'testimonials-title': 'Real people, real journeys',
    'testimonials-desc': 'We measure our success by the lives transformed. Here are a few of the thousands of stories we are proud to have been part of.',
    'testimonial-1': '"I was terrified of the process. Global Wise made it feel manageable — almost simple. I have my Blue Card and am working in Frankfurt."',
    'testimonial-1-author': 'Mehmet K.', 'testimonial-1-origin': 'Software Engineer · Turkey → Frankfurt',
    'testimonial-2': '"They handled everything for my family\'s reunification visa. Professional, warm, and incredibly thorough. We are now in Munich together."',
    'testimonial-2-author': 'Fatima A.', 'testimonial-2-origin': 'Nurse · Morocco → Munich',
    'testimonial-3': '"The credential recognition for my Indian engineering degree was a maze — until Global Wise stepped in. Approved in 6 weeks."',
    'testimonial-3-author': 'Rajiv S.', 'testimonial-3-origin': 'Civil Engineer · India → Hamburg',
    'knowledge-guides': 'Knowledge & Guides', 'blog-title': 'Stay informed, make wise decisions',
    'services-page-title': 'What We Offer', 'comprehensive-solutions': 'Every path to Germany, covered.',
    'services-subtitle': 'From your first visa application to permanent settlement — our services are designed to remove every obstacle.',
    'book-consultation': 'Book Free Consultation', 'start-application': 'Apply Now',
    'visa-residence-desc': 'Complete management of your visa application — from profiling to submission and embassy appointment coordination.',
    'job-placement-desc': 'We connect skilled professionals with leading German employers in IT, engineering, healthcare and finance.',
    'qualification-recognition-desc': 'Foreign degrees and professional certificates must be recognised in Germany.',
    'family-reunification-desc': 'Reuniting families. We guide you through spousal and dependent child visa processes.',
    'language-integration-desc': 'Language is the key to truly belonging. B1/B2 language courses and cultural orientation.',
    'eu-blue-card-desc': 'Specialized consulting for the EU Blue Card — the premium work permit for highly-qualified professionals.',
    'permanent-residency': 'Permanent Residency', 'permanent-residency-desc': 'After meeting requirements, we help you apply for permanent residency — the final step.',
    'skilled-immigration': 'Skilled Immigration Act Advisory', 'skilled-immigration-desc': 'Navigate Germany\'s new Fachkräfteeinwanderungsgesetz with our dedicated specialists.',
    'housing-relocation': 'Housing & Relocation Support', 'housing-relocation-desc': 'Finding accommodation in Germany\'s competitive cities. Priority access to verified apartments.',
    'explore-service': 'Explore this service', 'process-label': 'How It Works', 'process-headline': 'Four steps to your new life',
    'free-consultation-desc': 'A 30-minute call with a dedicated advisor to assess your profile.',
    'strategy-plan-desc': 'We build a personalised roadmap — visa type, timeline, documents checklist.',
    'guided-application-desc': 'Our team prepares, reviews and submits your application.',
    'arrival-settlement-desc': 'We welcome you in Germany with practical support: registration, housing and essentials.',
    'take-first-step': 'Take the First Step', 'services-cta-headline': 'Not sure which service you need?', 'services-cta-desc': 'Our advisors will assess your situation and recommend the right pathway.',
    'find-pathway': 'Let\'s find your pathway', 'pathway-subtitle': 'Tell us a little about your situation — it takes 60 seconds.',
    'goal-germany': 'What is your goal in Germany?', 'select-goal': 'Select your goal', 'goal-employment': 'Find employment',
    'goal-residence': 'Obtain a residence permit', 'goal-family': 'Family reunification', 'goal-study': 'Study in Germany', 'goal-business': 'Start a business',
    'country-residence': 'Current country of residence', 'country-placeholder': 'e.g. Turkey, India, Egypt…', 'professional-background': 'Professional background',
    'select-field': 'Select your field', 'field-it': 'IT & Technology', 'field-engineering': 'Engineering', 'field-healthcare': 'Healthcare & Medicine',
    'field-finance': 'Finance & Accounting', 'field-education': 'Education', 'field-trades': 'Trades & Skilled Work', 'field-other': 'Other',
    'continue': 'Continue', 'first-name': 'First Name', 'first-name-placeholder': 'Your first name', 'last-name': 'Last Name', 'last-name-placeholder': 'Your last name',
    'email-address': 'Email Address', 'email-placeholder': 'you@example.com', 'phone-optional': 'Phone (optional)', 'phone-placeholder': '+90 xxx xxx xxxx',
    'back': '← Back', 'youre-on-list': 'You\'re on the list!', 'advisor-reach-24h': 'One of our advisors will reach out within 24 hours to schedule your free consultation.',
    'close': 'Close', 'popup-text': 'Speak with an advisor within 24 hours — no commitment, no cost.', 'book-call': 'Book My Free Call',
    'faq-label': 'Frequently Asked Questions', 'faq-title-1': 'Got Questions?', 'faq-title-2': 'We Have Answers',
    'faq-tab-1': 'Visa & Process', 'faq-tab-2': 'Employment', 'faq-tab-3': 'Costs & Timeline', 'faq-tab-4': 'Documents', 'faq-tab-5': 'Settlement', 'faq-tab-6': 'Credentials',
    'about-hero-eyebrow': 'Our Story', 'about-hero-trust': 'trust,\ndiriven by', 'about-hero-sub': 'For over twelve years, Global Wise has been the compass for thousands of individuals starting a new chapter in Germany. We know what it takes — because we have lived it ourselves.',
    'about-btn-apply': 'Start Your Application', 'about-btn-touch': 'Get in Touch',
    'successful-visa-cases': 'Successful Visa Cases', 'application-success': 'Application Success Rate',
    'countries-represented': 'Countries Represented', 'about-global-wise': 'About Global Wise',
    'more-than-consultancy': 'More than a consultancy — a guide for life',
    'about-body-1': 'Global Wise was founded in Berlin in 2012 by a team of immigration lawyers, HR specialists and career advisors who saw how overwhelming the German immigration system could be for talented people arriving from abroad.',
    'about-body-2': 'Today we are a team of 30+ professionals, all dedicated to a single mission: making Germany accessible — not just legally, but emotionally and practically.',
    'licensed-authorities': 'Licensed by German Authorities', 'licensed-desc-about': 'We are fully registered and regulated under German immigration law.',
    'globally-connected': 'Globally Connected', 'globally-desc': 'Partnerships with embassies, employers, universities and relocation services across Europe.',
    'people-first': 'People-First Approach', 'people-first-desc': 'Every case is personal to us. We care about outcomes, not just paperwork.',
    'expert-advisors-berlin': 'Expert advisors in our Berlin office',
    'our-journey': 'Our Journey', 'decade-milestones': 'A decade of milestones',
    'our-values': 'Our Values', 'what-guides': 'What guides everything we do',
    'our-people': 'Our People', 'advisors-journey': 'The advisors behind your journey',
    'reach-out': 'Get In Touch', 'contact-headline': 'We\'re here to answer your questions.',
    'contact-subtitle': 'Whether you have a quick question or are ready to begin your application — our team responds within one business day.',
    'send-message': 'Send Us a Message', 'response-guarantee': 'We\'ll get back to you within one business day.',
    'contact-info-title': 'Contact Information',
    // NEW SECTIONS - SUCCESS METRICS, WHY CHOOSE US, WHATS INCLUDED
    'our-impact': 'Our Impact', 'success-metrics-title': 'Proven results, real people',
    'metric-cases': '30,000+', 'metric-cases-desc': 'Successful Immigration Cases', 'metric-cases-detail': 'From initial consultation to permanent residency, we\'ve guided thousands to their German dream.',
    'metric-success': '98%', 'metric-success-desc': 'Visa Approval Rate', 'metric-success-detail': 'Our rigorous preparation ensures applications succeed where others fail.',
    'metric-speed': '6 weeks', 'metric-speed-desc': 'Average Processing Speed', 'metric-speed-detail': 'Strategic preparation and direct authority relationships accelerate your approval.',
    'metric-languages': '12+', 'metric-languages-desc': 'Languages Supported', 'metric-languages-detail': 'English, German, Turkish, Arabic, Russian, Polish, Hindi, Portuguese, Vietnamese and more.',
    'our-difference': 'Our Difference', 'why-choose-title': 'Why Global Wise stands out',
    'fast-execution': 'Fast Execution', 'fast-execution-desc': 'Direct relationships with authorities, pre-arranged document checklists, and expedited review processes mean your visa moves faster.',
    'transparent-pricing': 'Transparent Pricing', 'transparent-pricing-desc': 'No hidden fees. We break down every cost upfront. You always know what you\'re paying for and why.',
    'data-driven': 'Data-Driven Strategy', 'data-driven-desc': 'We analyze thousands of cases, track approval patterns, and tailor your application to what authorities actually want.',
    'personal-advisors': 'Personal Advisors', 'personal-advisors-desc': 'You get a dedicated point person, not a chatbot. Someone who knows your case inside and out, available by email or phone.',
    'licensed-regulated': 'Licensed & Regulated', 'licensed-regulated-desc': 'Certified by German immigration authorities. We operate within the highest legal and ethical standards.',
    'holistic-support': 'Holistic Support', 'holistic-support-desc': 'From visa strategy to job search, housing guidance, language coaching — we support your entire relocation journey.',
    'service-package': 'Complete Package', 'whats-included-title': 'What\'s included in every service',
    'profile-assessment': 'Profile Assessment', 'profile-assessment-desc': 'Deep review of your background, qualifications, and goals to identify the best visa pathway.',
    'personalized-roadmap': 'Personalized Roadmap', 'personalized-roadmap-desc': 'Step-by-step strategy tailored to your specific situation, timeline, and goals.',
    'document-preparation': 'Document Preparation', 'document-preparation-desc': 'We prepare, review, translate, and certify all required documentation for flawless submissions.',
    'authority-coordination': 'Authority Coordination', 'authority-coordination-desc': 'Direct communication with embassies and authorities to track progress and address requests immediately.',
    'job-placement-support': 'Job Placement Support', 'job-placement-support-desc': 'Connections with leading employers, CV optimization, interview coaching, and salary negotiation.',
    'housing-assistance': 'Housing Assistance', 'housing-assistance-desc': 'Curated apartment listings, rental application support, and landlord negotiations.',
    'settlement-prep': 'Settlement Preparation', 'settlement-prep-desc': 'Pre-arrival orientation, banking setup, registration guidance, and first-week checklists.',
    'ongoing-support': 'Ongoing Support', 'ongoing-support-desc': 'Even after arrival, we\'re your trusted contact for questions, extensions, and family reunification.',
    // TOP BAR TRANSLATIONS
    'call-us': '+49 30 12345-678', 'email-us': 'info@globalwise.de', 'LinkedIn': 'LinkedIn', 'Facebook': 'Facebook', 'Instagram': 'Instagram'
  },

  de: {
    'Home': 'Startseite', 'About': 'Über Uns', 'Services': 'Dienstleistungen', 'Blog': 'Blog', 'Contact': 'Kontakt', 'Apply Now': 'Jetzt Bewerben',
    'Pricing': 'Preise', 'Privacy': 'Datenschutz', 'Terms': 'Bedingungen', 'Select Language': 'Deutsch',
    'hero-eyebrow': 'Deutschland Einwanderungsexperten', 'hero-headline': 'Ihre Zukunft in Deutschland — mit Präzision geleitet.',
    'hero-subtitle': 'Wir helfen Fachkräften und Familien, sich umzusiedeln, sich niederzulassen und Karrieren in Deutschland aufzubauen. Vertrauenswürdige Beratung mit über einem Jahrzehnt bewährtem Erfolg.',
    'cta-primary': 'Beginnen Sie Ihre Reise', 'explore-services': 'Dienstleistungen Erkunden',
    'visas-obtained': 'Visa Erhalten', 'experience': 'Erfahrung', 'success-rate': 'Erfolgsquote',
    'latest-approval': 'Letzte Genehmigung', 'blue-card-label': 'Blaue Karte', 'blue-card-sub': 'IT-Ingenieur · vor 3 Tagen',
    'who-we-are': 'Wer Wir Sind', 'intro-headline': 'Ein vertrauenswürdiger Partner für Ihr deutsches Kapitel',
    'intro-text': 'Global Wise ist eine in Berlin ansässige Einwanderungs- und Beschäftigungsberatung. Seit 2012 haben wir tausende von Fachkräften und Familien durch jede Phase ihrer Umsiedlung geführt — von der Visa-Strategie bis zur Jobvermittlung und langfristigen Ansiedlung.',
    'licensed-certified': 'Lizenziert & Zertifiziert', 'licensed-desc': 'Registriert bei den deutschen Einwanderungsbehörden. Vollständig konform mit EU-Vorschriften.',
    'multilingual-team': 'Mehrsprachiges Team', 'multilingual-desc': 'Deutsch, Englisch, Türkisch, Arabisch und mehr — Ihre Sprache, Ihr Komfort.',
    'end-to-end': 'End-to-End-Support', 'end-to-end-desc': 'Von Ihrer ersten Beratung bis zum Erhalt Ihres Aufenthaltsgenehmigung — wir sind bei jedem Schritt bei Ihnen.',
    'years-expertise': 'Jahre Fachwissen in Deutschland',
    'what-we-do': 'Was Wir Tun', 'services-headline': 'Dienstleistungen, die auf Ihre Ziele zugeschnitten sind', 'all-services': 'Alle Dienstleistungen',
    'visa-residence': 'Visum & Aufenthaltserlaubnis', 'visa-desc': 'Umfassende Verwaltung von Visaanträgen — von der Dokumentenvorbereitung bis zur Terminbuchung und behördlicher Nachverfolgung.',
    'job-placement': 'Jobvermittlung & Karriere', 'job-desc': 'Wir verbinden Fachkräfte mit führenden deutschen Arbeitgebern in IT-, Ingenieurwesen-, Gesundheits- und Finanzsektoren.',
    'qualification-recognition': 'Anerkennung von Qualifikationen', 'qual-desc': 'Navigation durch den deutschen Prozess der Anerkennung von Berufsabschlüssen — Bewertungen, Übersetzungen und offizielle Äquivalenzbescheinigungen.',
    'family-reunification': 'Familienzusammenführung', 'family-desc': 'Bringen Sie Ihre Familie nach Deutschland — Ehegattenvisa, Kinderaufenthaltsgenehmigungen und Familienansiedlungsplanung mit Mitgefühl durchführen.',
    'language-integration': 'Sprache & Integration', 'lang-desc': 'Sprachcoaching, Integration in Sprachkurse und kulturelle Orientierung, um sich von Tag eins an zu Hause zu fühlen.',
    'eu-blue-card': 'EU-Blaue-Karte-Beratung', 'blue-desc': 'Spezialisierte Beratung für die EU-Blaue-Karte — die Premium-Arbeitserlaubnis, die langfristige Residenz- und Daueraufenthaltswege öffnet.',
    'learn-more': 'Mehr erfahren',
    'how-it-works': 'So Funktioniert Es', 'process-title': 'Vier Schritte zu Ihrem neuen Leben',
    'free-consultation': 'Kostenlose Beratung', 'consultation-desc': 'Ein 30-minütiges Gespräch mit einem engagierten Berater, um Ihr Profil, Ihre Ziele und den am besten geeigneten Weg zu bewerten.',
    'strategy-plan': 'Strategieplan', 'strategy-desc': 'Wir erstellen eine personalisierte Roadmap — Visatyp, Zeitplan, Dokumentencheckliste und Jobsuchstrategie.',
    'guided-application': 'Begleitete Bewerbung', 'application-desc': 'Unser Team bereitet Ihre Bewerbung vor, überprüft sie und reicht sie ein — Korrespondenz mit Behörden wird bearbeitet.',
    'arrival-settlement': 'Ankunft & Ansiedlung', 'arrival-desc': 'Wir begrüßen Sie in Deutschland mit praktischer Unterstützung: Registrierung, Wohnungsberatung und Essentials für die erste Woche.',
    'client-stories': 'Kundenerfolgsgeschichten', 'testimonials-title': 'Echte Menschen, echte Reisen',
    'testimonials-desc': 'Wir messen unseren Erfolg an den transformierten Leben. Hier sind einige der tausende Geschichten, auf die wir stolz sind, Teil davon zu sein.',
    'testimonial-1': '„Ich war verängstigt von dem Prozess. Global Wise machte ihn handhabbar — fast einfach. Ich habe meine Blaue Karte und arbeite in Frankfurt."',
    'testimonial-1-author': 'Mehmet K.', 'testimonial-1-origin': 'Softwareingenieur · Türkei → Frankfurt',
    'testimonial-2': '„Sie haben alles für mein Familienwiedervereinigungsvisum übernommen. Professionell, warm und unglaublich gründlich. Wir sind jetzt zusammen in München."',
    'testimonial-2-author': 'Fatima A.', 'testimonial-2-origin': 'Krankenschwester · Marokko → München',
    'testimonial-3': '„Die Anerkennung meines indischen Ingenieurabschlusses war ein Labyrinth — bis Global Wise eingriff. In 6 Wochen genehmigt."',
    'testimonial-3-author': 'Rajiv S.', 'testimonial-3-origin': 'Bauingenieur · Indien → Hamburg',
    'knowledge-guides': 'Wissen & Leitfäden', 'blog-title': 'Bleiben Sie informiert, treffen Sie weise Entscheidungen',
    'services-page-title': 'Was Wir Bieten', 'comprehensive-solutions': 'Jeder Weg nach Deutschland, abgedeckt.',
    'services-subtitle': 'Von Ihrer ersten Visaanwendung bis zur dauerhaften Ansiedlung — unsere Dienstleistungen sollen jedes Hindernis beseitigen.',
    'book-consultation': 'Kostenlose Beratung Buchen', 'start-application': 'Jetzt Bewerben',
    'visa-residence-desc': 'Vollständige Verwaltung Ihres Visaantrags — von der Profilierung bis zur Einreichung und Terminkoordination.',
    'job-placement-desc': 'Wir verbinden Fachleute mit führenden deutschen Arbeitgebern in IT, Ingenieurwesen, Gesundheitswesen und Finanzen.',
    'qualification-recognition-desc': 'Ausländische Abschlüsse und professionelle Zertifikate müssen in Deutschland anerkannt werden.',
    'family-reunification-desc': 'Familien wieder zusammenbringen. Wir führen Sie durch Ehegattenvisa und Kindervisaprozesse.',
    'language-integration-desc': 'Sprache ist der Schlüssel zum wahren Zugehörigkeitsgefühl. B1/B2-Sprachkurse und kulturelle Orientierung.',
    'eu-blue-card-desc': 'Spezialisierte Beratung für die EU-Blaue-Karte — der Premium-Arbeitserlaubnis für hochqualifizierte Fachkräfte.',
    'permanent-residency': 'Unbefristete Aufenthaltserlaubnis', 'permanent-residency-desc': 'Nach Erfüllung der Anforderungen helfen wir Ihnen, einen permanenten Aufenthalt zu beantragen.',
    'skilled-immigration': 'Fachkräfteeinwanderungsgesetz Beratung', 'skilled-immigration-desc': 'Navigieren Sie durch Deutschlands neues Fachkräfteeinwanderungsgesetz mit unseren spezialisierten Beratern.',
    'housing-relocation': 'Wohnung & Umzugsunterstützung', 'housing-relocation-desc': 'Wohnungen in Deutschlands konkurrenzierenden Städten finden. Vorrangzugang zu verifizierten Apartments.',
    'explore-service': 'Diesen Service erkunden', 'process-label': 'So Funktioniert Es', 'process-headline': 'Vier Schritte zu Ihrem neuen Leben',
    'free-consultation-desc': 'Ein 30-minütiges Gespräch mit einem engagierten Berater zur Bewertung Ihres Profils.',
    'strategy-plan-desc': 'Wir erstellen eine personalisierte Roadmap — Visatyp, Zeitplan, Dokumentencheckliste.',
    'guided-application-desc': 'Unser Team bereitet Ihre Bewerbung vor, überprüft sie und reicht sie ein.',
    'arrival-settlement-desc': 'Wir begrüßen Sie in Deutschland mit praktischer Unterstützung: Registrierung, Wohnung und Essentials.',
    'take-first-step': 'Machen Sie Den Ersten Schritt', 'services-cta-headline': 'Nicht sicher, welcher Service Sie brauchen?', 'services-cta-desc': 'Unsere Berater werden Ihre Situation bewerten und den richtigen Weg empfehlen.',
    'find-pathway': 'Lassen Sie uns Ihren Weg finden', 'pathway-subtitle': 'Erzählen Sie uns ein wenig über Ihre Situation — es dauert 60 Sekunden.',
    'goal-germany': 'Welches ist Ihr Ziel in Deutschland?', 'select-goal': 'Wählen Sie Ihr Ziel', 'goal-employment': 'Beschäftigung finden',
    'goal-residence': 'Aufenthaltserlaubnis erhalten', 'goal-family': 'Familienzusammenführung', 'goal-study': 'In Deutschland studieren', 'goal-business': 'Ein Geschäft gründen',
    'country-residence': 'Derzeitiges Land des Wohnsitzes', 'country-placeholder': 'z.B. Türkei, Indien, Ägypten…', 'professional-background': 'Professioneller Hintergrund',
    'select-field': 'Wählen Sie Ihr Feld', 'field-it': 'IT & Technologie', 'field-engineering': 'Ingenieurwesen', 'field-healthcare': 'Gesundheitswesen & Medizin',
    'field-finance': 'Finanzen & Buchhaltung', 'field-education': 'Bildung', 'field-trades': 'Handwerk & Fachkräfte', 'field-other': 'Andere',
    'continue': 'Weiter', 'first-name': 'Vorname', 'first-name-placeholder': 'Vorname', 'last-name': 'Nachname', 'last-name-placeholder': 'Nachname',
    'email-address': 'E-Mail-Adresse', 'email-placeholder': 'sie@beispiel.de', 'phone-optional': 'Telefon (optional)', 'phone-placeholder': '+49 xxx xxxxxxx',
    'back': '← Zurück', 'youre-on-list': 'Sie stehen auf der Liste!', 'advisor-reach-24h': 'Einer unserer Berater wird sich innerhalb von 24 Stunden bei Ihnen melden, um Ihre kostenlose Beratung zu planen.',
    'close': 'Schließen', 'popup-text': 'Sprechen Sie innerhalb von 24 Stunden mit einem Berater — keine Verpflichtung, keine Kosten.', 'book-call': 'Buchen Sie meinen kostenlosen Anruf',
    'faq-label': 'Häufig gestellte Fragen', 'faq-title-1': 'Haben Sie Fragen?', 'faq-title-2': 'Wir haben Antworten',
    'faq-tab-1': 'Visum & Prozess', 'faq-tab-2': 'Beschäftigung', 'faq-tab-3': 'Kosten & Zeitplan', 'faq-tab-4': 'Dokumente', 'faq-tab-5': 'Ansiedlung', 'faq-tab-6': 'Qualifikationen',
    'about-hero-eyebrow': 'Unsere Geschichte', 'about-hero-trust': 'Vertrauen,\ngetrieben von', 'about-hero-sub': 'Seit über zwölf Jahren ist Global Wise der Kompass für Tausende von Menschen, die ein neues Kapitel in Deutschland beginnen. Wir wissen, was es braucht — weil wir es selbst gelebt haben.',
    'about-btn-apply': 'Starten Sie Ihre Bewerbung', 'about-btn-touch': 'Kontaktieren Sie uns',
    'successful-visa-cases': 'Erfolgreiche Visafälle', 'application-success': 'Erfolgsquote Bewerbung',
    'countries-represented': 'Länder vertreten', 'about-global-wise': 'Über Global Wise',
    'more-than-consultancy': 'Mehr als eine Beratung — ein Leitfaden für das Leben',
    'about-body-1': 'Global Wise wurde 2012 in Berlin von einem Team von Einwanderungsanwälten, Personalfachleuten und Karriereberatern gegründet, die sahen, wie überwältigend das deutsche Einwanderungssystem für talentierte Menschen aus dem Ausland sein kann.',
    'about-body-2': 'Heute sind wir ein Team von 30+ Fachleuten, die sich alle einer einzigen Mission widmen: Deutschland zugänglich zu machen — nicht nur rechtlich, sondern auch emotional und praktisch.',
    'licensed-authorities': 'Von deutschen Behörden lizenziert', 'licensed-desc-about': 'Wir sind vollständig registriert und reguliert unter deutschem Einwanderungsrecht.',
    'globally-connected': 'Weltweit verbunden', 'globally-desc': 'Partnerschaften mit Botschaften, Arbeitgebern, Universitäten und Umzugsservices in ganz Europa.',
    'people-first': 'Menschen an erster Stelle', 'people-first-desc': 'Jeder Fall ist uns persönlich. Wir kümmern uns um Ergebnisse, nicht nur um Papierkrieg.',
    'expert-advisors-berlin': 'Experte Berater in unserem Berliner Büro',
    'our-journey': 'Unsere Reise', 'decade-milestones': 'Ein Jahrzehnt der Meilensteine',
    'our-values': 'Unsere Werte', 'what-guides': 'Was alles leitet, was wir tun',
    'our-people': 'Unsere Menschen', 'advisors-journey': 'Die Berater hinter Ihrer Reise',
    'reach-out': 'Kontaktieren Sie Uns', 'contact-headline': 'Wir sind hier, um Ihre Fragen zu beantworten.',
    'contact-subtitle': 'Egal, ob Sie eine schnelle Frage haben oder bereit sind, mit Ihrer Anwendung zu beginnen — unser Team antwortet innerhalb eines Arbeitstages.',
    'send-message': 'Senden Sie uns eine Nachricht', 'response-guarantee': 'Wir werden Ihnen innerhalb eines Arbeitstages antworten.',
    'contact-info-title': 'Kontaktinformation',
    // NEW SECTIONS - SUCCESS METRICS, WHY CHOOSE US, WHATS INCLUDED
    'our-impact': 'Unsere Auswirkungen', 'success-metrics-title': 'Bewiesene Ergebnisse, echte Menschen',
    'metric-cases': '30.000+', 'metric-cases-desc': 'Erfolgreiche Einwanderungsfälle', 'metric-cases-detail': 'Von der Erstberatung bis zur Daueraufenthaltserlaubnis haben wir Tausenden ihren deutschen Traum ermöglicht.',
    'metric-success': '98%', 'metric-success-desc': 'Visa-Genehmigungsquote', 'metric-success-detail': 'Unsere gründliche Vorbereitung stellt sicher, dass Anträge erfolgreich sind, wenn andere fehlschlagen.',
    'metric-speed': '6 Wochen', 'metric-speed-desc': 'Durchschnittliche Bearbeitungsgeschwindigkeit', 'metric-speed-detail': 'Strategische Vorbereitung und direkte Behördenkontakte beschleunigen Ihre Genehmigung.',
    'metric-languages': '12+', 'metric-languages-desc': 'Sprachunterstützung', 'metric-languages-detail': 'Englisch, Deutsch, Türkisch, Arabisch, Russisch, Polnisch, Hindi, Portugiesisch, Vietnamesisch und mehr.',
    'our-difference': 'Unser Unterschied', 'why-choose-title': 'Warum Global Wise hervorsticht',
    'fast-execution': 'Schnelle Ausführung', 'fast-execution-desc': 'Direkte Behördenkontakte, vorbereitete Dokumentenchecklisten und beschleunigte Überprüfungsprozesse bedeuten, dass Ihr Visum schneller voranschreitet.',
    'transparent-pricing': 'Transparente Preisgestaltung', 'transparent-pricing-desc': 'Keine versteckten Gebühren. Wir schlüsseln jeden Kostenaufwand im Voraus auf. Sie wissen immer, wofür Sie bezahlen und warum.',
    'data-driven': 'Datengesteuerte Strategie', 'data-driven-desc': 'Wir analysieren Tausende von Fällen, verfolgen Genehmigungsmuster und passen Ihren Antrag darauf an, was Behörden wirklich wollen.',
    'personal-advisors': 'Persönliche Berater', 'personal-advisors-desc': 'Sie erhalten einen engagierten Ansprechpartner, keinen Chatbot. Jemanden, der Ihren Fall in- und auswendig kennt, per E-Mail oder Telefon erreichbar.',
    'licensed-regulated': 'Lizenziert & Reguliert', 'licensed-regulated-desc': 'Von deutschen Einwanderungsbehörden zertifiziert. Wir handeln nach den höchsten rechtlichen und ethischen Standards.',
    'holistic-support': 'Umfassende Unterstützung', 'holistic-support-desc': 'Von der Visa-Strategie über die Jobsuche, Wohnungsberatung bis zum Sprachcoaching — wir unterstützen Ihre gesamte Umzugsreise.',
    'service-package': 'Komplettpaket', 'whats-included-title': 'Was in jedem Service enthalten ist',
    'profile-assessment': 'Profil-Bewertung', 'profile-assessment-desc': 'Tiefe Überprüfung Ihres Hintergrunds, Ihrer Qualifikationen und Ziele, um den besten Visa-Weg zu identifizieren.',
    'personalized-roadmap': 'Personalisierte Roadmap', 'personalized-roadmap-desc': 'Schritt-für-Schritt-Strategie, die auf Ihre spezifische Situation, Ihren Zeitrahmen und Ihre Ziele zugeschnitten ist.',
    'document-preparation': 'Dokumentenvorbereitung', 'document-preparation-desc': 'Wir bereiten alle erforderlichen Unterlagen vor, überprüfen, übersetzen und beglaubigen sie für fehlerfreie Einreichungen.',
    'authority-coordination': 'Behördenkoordination', 'authority-coordination-desc': 'Direkte Kommunikation mit Botschaften und Behörden, um den Fortschritt zu verfolgen und Anfragen sofort zu bearbeiten.',
    'job-placement-support': 'Unterstützung bei der Jobvermittlung', 'job-placement-support-desc': 'Verbindungen zu führenden Arbeitgebern, CV-Optimierung, Interview-Coaching und Gehaltsverhandlungen.',
    'housing-assistance': 'Wohnungsunterstützung', 'housing-assistance-desc': 'Kuratierte Angebotslisten, Unterstützung bei Mietanträgen und Vermieterverhandlungen.',
    'settlement-prep': 'Ansiedlungsvorbereitung', 'settlement-prep-desc': 'Vor-Ankunfts-Orientierung, Bankkontoeinrichtung, Registrierungsleitfaden und Checklisten für die erste Woche.',
    'ongoing-support': 'Laufende Unterstützung', 'ongoing-support-desc': 'Auch nach der Ankunft sind wir Ihr vertrauenswürdiger Ansprechpartner für Fragen, Verlängerungen und Familienzusammenführung.',
    // TOP BAR TRANSLATIONS
    'call-us': '+49 30 12345-678', 'email-us': 'info@globalwise.de', 'LinkedIn': 'LinkedIn', 'Facebook': 'Facebook', 'Instagram': 'Instagram'
  },

  tr: {
    'Home': 'Anasayfa', 'About': 'Hakkında', 'Services': 'Hizmetler', 'Blog': 'Blog', 'Contact': 'İletişim', 'Apply Now': 'Şimdi Başvur',
    'Pricing': 'Fiyatlandırma', 'Privacy': 'Gizlilik', 'Terms': 'Koşullar', 'Select Language': 'Türkçe',
    'hero-eyebrow': 'Almanya Göç Uzmanları', 'hero-headline': 'Sizin Almanya\'daki Geleceği — hassas rehberlikle.',
    'hero-subtitle': 'Vasıflı profesyonelleri ve aileleri yeniden yerleştirmek, yerleşmek ve Almanya\'da kariyer kurmakta yardımcı oluyoruz. On yıldan fazla kanıtlanmış başarısı olan güvenilir danışmanlık.',
    'cta-primary': 'Yolculuğunuzu Başlatın', 'explore-services': 'Hizmetleri Keşfet',
    'visas-obtained': 'Alınan Vizeler', 'experience': 'Deneyim', 'success-rate': 'Başarı Oranı',
    'latest-approval': 'Son Onay', 'blue-card-label': 'Mavi Kart', 'blue-card-sub': 'BT Mühendisi · 3 gün önce',
    'who-we-are': 'Biz Kimiz', 'intro-headline': 'Sizin Alman bölümünüz için güvenilir bir ortak',
    'intro-text': 'Global Wise, Berlin merkezli bir göç ve istihdam danışmanlık şirketidir. 2012\'den beri binlerce profesyoneli ve aileyi yeniden yerleşimlerinin her aşamasında yönlendirdik — viza stratejisinden iş yerleştirmesine ve uzun vadeli yerleşime kadar.',
    'licensed-certified': 'Lisanslı & Sertifikalı', 'licensed-desc': 'Alman göç makamlarına kayıtlı. AB düzenlemelerine tam uygun.',
    'multilingual-team': 'Çok Dilli Ekip', 'multilingual-desc': 'Almanca, İngilizce, Türkçe, Arapça ve daha fazlası — sizin diliniz, sizin konforunuz.',
    'end-to-end': 'Uçtan Uca Destek', 'end-to-end-desc': 'İlk danışmanızdan ikamet izninizi almaya kadar — her adımda yanınız uz.',
    'years-expertise': 'Almanya\'daki Uzmanlık Yılı',
    'what-we-do': 'Ne Yapıyoruz', 'services-headline': 'Sizin hedeflerinize göre tasarlanmış hizmetler', 'all-services': 'Tüm Hizmetler',
    'visa-residence': 'Vize & İkamet İzni', 'visa-desc': 'Tam hizmet viza başvurusu yönetimi — belge hazırlanmasından randevu ayırma ve makamlarla takip etmeye kadar.',
    'job-placement': 'İş Yerleştirmesi & Kariyer', 'job-desc': 'Vasıflı profesyonelleri BT, mühendislik, sağlık ve finans sektörlerindeki önde gelen Alman işverenlerle ilişkilendiririz.',
    'qualification-recognition': 'Yetenek Tanıma', 'qual-desc': 'Alman yetenek tanıma süreci navigasyonu — değerlendirmeler, çeviriler ve resmi denklik uygulamaları.',
    'family-reunification': 'Aile Birleştirilmesi', 'family-desc': 'Ailenizi Almanya\'ya getiriyoruz — eş ve çocuk izinleri ile aile yerleşme planlaması sevgiyle gerçekleştirilir.',
    'language-integration': 'Dil & Entegrasyon', 'lang-desc': 'Dil koçluğu, entegrasyon kurs yerleşimi ve kültürel oryantasyon — günün ilk gününden itibaren evinde gibi hisset.',
    'eu-blue-card': 'AB Mavi Kart Danışması', 'blue-desc': 'AB Mavi Kartı için uzmanlaşmış danışmanlık — uzun vadeli ikamet ve daimi yerleşim yollarını açan premium çalışma izni.',
    'learn-more': 'Daha Fazla Bilgi Al',
    'how-it-works': 'Nasıl Çalışır', 'process-title': 'Yeni Hayatınıza Giden Dört Adım',
    'free-consultation': 'Ücretsiz Danışma', 'consultation-desc': 'Profilinizi, hedeflerinizi ve en uygun yolu değerlendirmek için adanmış bir danışmanla 30 dakikalık görüşme.',
    'strategy-plan': 'Strateji Planı', 'strategy-desc': 'Kişiselleştirilmiş yol haritası oluştururuz — viza türü, zaman çizelgesi, belge kontrol listesi ve iş arama stratejisi.',
    'guided-application': 'Rehberli Başvuru', 'application-desc': 'Ekibimiz başvurunuzu hazırlar, gözden geçirir ve gönderir — makamlarla yazışmalar işlenir.',
    'arrival-settlement': 'Varış & Yerleşme', 'arrival-desc': 'Sizi Almanya\'da pratik destek ile karşılıyoruz: kayıt, konut rehberliği ve ilk hafta essentials.',
    'client-stories': 'Müşteri Hikayeleri', 'testimonials-title': 'Gerçek İnsanlar, Gerçek Yolculuklar',
    'testimonials-desc': 'Başarımızı dönüştürülen hayatlarla ölçüyoruz. İşte binlerce hikayeden birkaçı, bunların parçası olmaktan gurur duyuyoruz.',
    'testimonial-1': '„Sürecin yapabileceğim şeyler karşısında korkuyordum. Global Wise, yönetim sağlayabilir hale getirdi — neredeyse basit. Blue Card\'ım var ve Frankfurt\'ta çalışıyorum."',
    'testimonial-1-author': 'Mehmet K.', 'testimonial-1-origin': 'Yazılım Mühendisi · Türkiye → Frankfurt',
    'testimonial-2': '„Aile birleştirilme vizesi için her şeyi hallettiler. Profesyonel, sıcak ve inanılmaz derecede kapsamlı. Şimdi birlikte Munich\'teyiz."',
    'testimonial-2-author': 'Fatima A.', 'testimonial-2-origin': 'Hemşire · Fas → Munich',
    'testimonial-3': '„Hint mühendislik diplomamın tanınması bir labirentti — ta ki Global Wise müdahale edene kadar. 6 hafta içinde onaylandı."',
    'testimonial-3-author': 'Rajiv S.', 'testimonial-3-origin': 'İnşaat Mühendisi · Hindistan → Hamburg',
    'knowledge-guides': 'Bilgi & Rehberler', 'blog-title': 'Bilgilenmiş Kalın, Akıllı Kararlar Alın',
    'services-page-title': 'Neler Sunuyoruz', 'comprehensive-solutions': 'Almanya\'ya Giden Her Yol Kapsanıyor.',
    'services-subtitle': 'İlk viza başvurunuzdan daimi yerleşime kadar — hizmetlerimiz her engeli ortadan kaldırmak için tasarlanmıştır.',
    'book-consultation': 'Ücretsiz Danışma Ayırt', 'start-application': 'Şimdi Başvur',
    'visa-residence-desc': 'Viza başvurunuzun tam yönetimi — profil değerlendirmesinden başvuru ve büyükelçilik randevusu koordinasyonuna kadar.',
    'job-placement-desc': 'Vasıflı profesyonelleri BT, mühendislik, sağlık ve finans alanlarında önde gelen Alman işverenlerle ilişkilendiriyoruz.',
    'qualification-recognition-desc': 'Yabancı diplomalar ve profesyonel sertifikalar Almanya\'da tanınmalıdır.',
    'family-reunification-desc': 'Aileleri yeniden bir araya getiriyoruz. Eş ve çocuk viza süreçleri boyunca size rehberlik ederiz.',
    'language-integration-desc': 'Dil gerçekten ait olmaya giden yoldur. B1/B2 dil kursları ve kültürel oryantasyon.',
    'eu-blue-card-desc': 'AB Mavi Kartı için uzmanlaşmış danışmanlık — yüksek vasıflı profesyoneller için premium çalışma izni.',
    'permanent-residency': 'Daimi İkamet İzni', 'permanent-residency-desc': 'Gereklilikler karşılandıktan sonra, daimi ikameti başvurmada size yardımcı oluyoruz.',
    'skilled-immigration': 'Vasıflı Göçmen Yasası Danışması', 'skilled-immigration-desc': 'Almanya\'nın yeni Fachkräfteeinwanderungsgesetz\'ini uzmanlaşmış danışmanlarımızla navigasyon edin.',
    'housing-relocation': 'Konut & Taşınma Desteği', 'housing-relocation-desc': 'Almanya\'nın rekabetçi şehirlerinde konut bulma. Doğrulanmış dairelere tercih erişimi.',
    'explore-service': 'Bu Hizmeti Keşfet', 'process-label': 'Nasıl Çalışır', 'process-headline': 'Yeni Hayatınıza Giden Dört Adım',
    'free-consultation-desc': 'Profilinizi değerlendirmek için adanmış bir danışmanla 30 dakikalık bir görüşme.',
    'strategy-plan-desc': 'Kişiselleştirilmiş bir yol haritası oluştururuz — viza türü, zaman çizelgesi, belge kontrol listesi.',
    'guided-application-desc': 'Ekibimiz başvurunuzu hazırlar, gözden geçirir ve gönderir.',
    'arrival-settlement-desc': 'Sizi Almanya\'da pratik destek ile karşılıyoruz: kayıt, konut ve essentials.',
    'take-first-step': 'İlk Adımı Atın', 'services-cta-headline': 'Hangi Hizmete İhtiyacınız Olduğundan Emin Değil misiniz?', 'services-cta-desc': 'Danışmanlarımız durumunuzu değerlendirecek ve doğru yolu önerecektir.',
    'find-pathway': 'Sizin Yolunuzu Bulalım', 'pathway-subtitle': 'Durumunuz hakkında biraz bize anlatın — sadece 60 saniye alır.',
    'goal-germany': 'Almanya\'daki Hedefiniz Nedir?', 'select-goal': 'Hedefinizi Seçin', 'goal-employment': 'İş Bul',
    'goal-residence': 'İkamet İzni Al', 'goal-family': 'Aile Birleştirilmesi', 'goal-study': 'Almanya\'da Oku', 'goal-business': 'İşletme Kur',
    'country-residence': 'Mevcut İkamet Ülkesi', 'country-placeholder': 'Örn. Türkiye, Hindistan, Mısır…', 'professional-background': 'Profesyonel Arka Plan',
    'select-field': 'Alanınızı Seçin', 'field-it': 'BT & Teknoloji', 'field-engineering': 'Mühendislik', 'field-healthcare': 'Sağlık & Tıp',
    'field-finance': 'Finans & Muhasebe', 'field-education': 'Eğitim', 'field-trades': 'El Sanatları & Vasıflı İş', 'field-other': 'Diğer',
    'continue': 'Devam Et', 'first-name': 'Ad', 'first-name-placeholder': 'Adınız', 'last-name': 'Soyadı', 'last-name-placeholder': 'Soyadınız',
    'email-address': 'E-posta Adresi', 'email-placeholder': 'siz@ornek.com', 'phone-optional': 'Telefon (isteğe bağlı)', 'phone-placeholder': '+90 xxx xxx xxxx',
    'back': '← Geri', 'youre-on-list': 'Siz Listede Varsınız!', 'advisor-reach-24h': 'Danışmanlarımızdan biri 24 saat içinde sizinle iletişime geçecek ve ücretsiz danışmanızı programlayacaktır.',
    'close': 'Kapat', 'popup-text': '24 saat içinde bir danışman ile konuşun — hiçbir yükümlülük, hiçbir maliyet.', 'book-call': 'Ücretsiz Aramamı Ayırt Et',
    'faq-label': 'Sık Sorulan Sorular', 'faq-title-1': 'Sorularınız mı var?', 'faq-title-2': 'Biz Cevaplarımız Var',
    'faq-tab-1': 'Vize & Süreç', 'faq-tab-2': 'İstihdam', 'faq-tab-3': 'Maliyetler & Zaman Çizelgesi', 'faq-tab-4': 'Belgeler', 'faq-tab-5': 'Yerleşme', 'faq-tab-6': 'Yeterlik',
    'about-hero-eyebrow': 'Bizim Hikayemiz', 'about-hero-trust': 'güven,\ntarafından yürütülen', 'about-hero-sub': 'On iki yıldan fazla bir süredir, Global Wise, Almanya\'da yeni bir bölüm başlayan binlerce bireyin pusulası olmuştur. Bunun neye gerek olduğunu biliyoruz — çünkü biz onu yaşadık.',
    'about-btn-apply': 'Başvurunuzu Başlatın', 'about-btn-touch': 'İletişime Geçin',
    'successful-visa-cases': 'Başarılı Viza Vakaları', 'application-success': 'Başvuru Başarı Oranı',
    'countries-represented': 'Temsil Edilen Ülkeler', 'about-global-wise': 'Global Wise Hakkında',
    'more-than-consultancy': 'Danışmanlıktan fazlası — yaşamın rehberi',
    'about-body-1': 'Global Wise, 2012\'de Berlin\'de, yabancılardan gelen yetenekli insanlar için Alman göç sisteminin ne kadar bunaltıcı olabileceğini gören göçmenlik avukatları, İK uzmanları ve kariyer danışmanlarından oluşan bir ekip tarafından kurulmuştur.',
    'about-body-2': 'Bugün, hepsi tek bir misyona adanan 30+ uzmanlardan oluşan bir ekibiz: Almanya\'yı erişilebilir kılmak — sadece yasal olarak değil, duygusal ve pratik olarak da.',
    'licensed-authorities': 'Alman Makamları Tarafından Lisanslı', 'licensed-desc-about': 'Alman göç hukuku altında tamamen kayıtlı ve düzenlenmiş durumdayız.',
    'globally-connected': 'Dünya Çapında Bağlantılı', 'globally-desc': 'Avrupa çapında büyükelçilikler, işverenler, üniversiteler ve taşınma hizmetleriyle ortaklıklar.',
    'people-first': 'İnsan Odaklı Yaklaşım', 'people-first-desc': 'Her dava bizim için kişiseldir. Sonuçları önemsiyoruz, sadece kağıt işini değil.',
    'expert-advisors-berlin': 'Berlin ofisimizde Uzman danışmanlar',
    'our-journey': 'Bizim Yolculuğumuz', 'decade-milestones': 'Bir on yılın dönüm noktaları',
    'our-values': 'Bizim Değerlerimiz', 'what-guides': 'Yaptığımız her şeyi kılavuzlayan',
    'our-people': 'Bizim Halkımız', 'advisors-journey': 'Sizin yolculuğunuzun arkasında danışmanlar',
    'reach-out': 'İletişime Geçin', 'contact-headline': 'Sorularınıza cevap vermek için buradayız.',
    'contact-subtitle': 'Hızlı bir sorunuz olsun veya uygulamanıza başlamaya hazır olun — ekibimiz bir iş günü içinde yanıt verir.',
    'send-message': 'Bize Bir Mesaj Gönderin', 'response-guarantee': 'Bir iş günü içinde size geri döneceğiz.',
    'contact-info-title': 'İletişim Bilgileri',
    // NEW SECTIONS - SUCCESS METRICS, WHY CHOOSE US, WHATS INCLUDED
    'our-impact': 'Bizim Etkimiz', 'success-metrics-title': 'Kanıtlanmış Sonuçlar, Gerçek İnsanlar',
    'metric-cases': '30.000+', 'metric-cases-desc': 'Başarılı Göçmen Durumları', 'metric-cases-detail': 'İlk danışmandan kalıcı ikamet izne kadar, binlercesini Alman rüyalarına yönlendirdik.',
    'metric-success': '%98', 'metric-success-desc': 'Viza Onay Oranı', 'metric-success-detail': 'Titiz hazırlığımız başvuruların diğerlerinin başarısız olduğu yerde başarılı olmasını sağlar.',
    'metric-speed': '6 hafta', 'metric-speed-desc': 'Ortalama İşleme Hızı', 'metric-speed-detail': 'Stratejik hazırlık ve doğrudan makam ilişkileri onayınızı hızlandırır.',
    'metric-languages': '12+', 'metric-languages-desc': 'Dil Desteği', 'metric-languages-detail': 'İngilizce, Almanca, Türkçe, Arapça, Rusça, Lehçe, Hintçe, Portekizce, Vietnamca ve daha fazlası.',
    'our-difference': 'Bizim Farkımız', 'why-choose-title': 'Neden Global Wise Öne Çıkıyor',
    'fast-execution': 'Hızlı Yürütme', 'fast-execution-desc': 'Makamlara doğrudan ilişkiler, önceden hazırlanan belge kontrol listeleri ve hızlandırılmış inceleme işlemleri, vizanızın daha hızlı hareket etmesini sağlar.',
    'transparent-pricing': 'Şeffaf Fiyatlandırma', 'transparent-pricing-desc': 'Gizli ücret yok. Her maliyeti önceden açıklarız. Her zaman ne ödeğinizi ve neden ödediğinizi bilirsiniz.',
    'data-driven': 'Veri Odaklı Strateji', 'data-driven-desc': 'Binlerce vakayı analiz ederiz, onay modellerini takip ederiz ve başvurunuzu otoriteler gerçekten istediğine uyarlarız.',
    'personal-advisors': 'Kişisel Danışmanlar', 'personal-advisors-desc': 'Bir sohbet botı değil, gerçek bir kişi alırsınız. Bilgisayarınızı içten dışına kadar tanıyan, e-posta veya telefon ile ulaşılabilir olan biri.',
    'licensed-regulated': 'Lisanslı & Düzenlenmiş', 'licensed-regulated-desc': 'Alman göç makamları tarafından sertifikalı. En yüksek yasal ve etik standartlar içinde faaliyet gösteririz.',
    'holistic-support': 'Bütünsel Destek', 'holistic-support-desc': 'Viza stratejisinden iş aramasına, konut rehberliğine, dil koçluğuna — tüm yeniden yerleşme yolculuğunuzu destekleriz.',
    'service-package': 'Tam Paket', 'whats-included-title': 'Her Hizmete Neler Dahil',
    'profile-assessment': 'Profil Değerlendirmesi', 'profile-assessment-desc': 'Arka planınızın, niteliklerinizin ve hedeflerinizin en iyi viza yolunu belirlemek için derinlemesine incelemesi.',
    'personalized-roadmap': 'Kişiselleştirilmiş Yol Haritası', 'personalized-roadmap-desc': 'Sizin özel durumunuz, zaman çizelgeniz ve hedeflerinize uyarlanmış adım adım strateji.',
    'document-preparation': 'Belge Hazırlığı', 'document-preparation-desc': 'Tüm gerekli belgeleri hazırlarız, gözden geçiririz, çeviririz ve sertifikalandırırız — kusursuz sunumlar için.',
    'authority-coordination': 'Makam Koordinasyonu', 'authority-coordination-desc': 'Büyükelçilikler ve makamlara doğrudan iletişim, ilerlemeyi takip etme ve istekleri hemen ele alma.',
    'job-placement-support': 'İş Yerleştirme Desteği', 'job-placement-support-desc': 'Öncü işverenlerle bağlantılar, CV optimizasyonu, mülakat koçluğu ve maaş müzakere.',
    'housing-assistance': 'Konut Yardımı', 'housing-assistance-desc': 'Seçilmiş apartman listeleri, kira başvuru desteği ve ev sahibi müzakere.',
    'settlement-prep': 'Yerleşme Hazırlığı', 'settlement-prep-desc': 'Ön varış oryantasyonu, bankacılık kurulumu, kayıt rehberliği ve ilk hafta kontrol listeleri.',
    'ongoing-support': 'Devam Eden Destek', 'ongoing-support-desc': 'Varıştan sonra bile, uzatmalar, sorular ve aile birleştirilmesi için güvenilir kişi kontağınız.',
    // TOP BAR TRANSLATIONS
    'call-us': '+49 30 12345-678', 'email-us': 'info@globalwise.de', 'LinkedIn': 'LinkedIn', 'Facebook': 'Facebook', 'Instagram': 'Instagram'
  }
};

window.setLanguage = function (lang) {
  if (!translations[lang]) return;
  
  localStorage.setItem('language', lang);
  document.documentElement.lang = lang;
  
  if (lang === 'ar' || lang === 'he') {
    document.documentElement.dir = 'rtl';
  } else {
    document.documentElement.dir = 'ltr';
  }
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      const value = translations[lang][key];
      if (el.classList.contains('hero-headline') || el.classList.contains('title-with-html') || value.includes('<')) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    }
  });
  
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });
  
  const selector = document.querySelector('.language-switcher select');
  if (selector) {
    selector.value = lang;
  }
};

window.getCurrentLanguage = function () {
  return localStorage.getItem('language') || 'en';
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
  // Language is now locked to English only
  window.setLanguage('en');
  
  // Language switcher is hidden via CSS - no event listeners needed
  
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

// Close mobile nav when clicking overlay
document.addEventListener('DOMContentLoaded', function() {
  document.body.addEventListener('click', function(e) {
    if (e.target === document.body && document.body.classList.contains('nav-open')) {
      const nav = document.getElementById('main-nav');
      const hamburger = document.getElementById('hamburger');
      if (nav && nav.classList.contains('active')) {
        toggleMobileNav();
      }
    }
  });
  
  // Close mobile nav when clicking a link
  const nav = document.getElementById('main-nav');
  if (nav) {
    const navLinks = nav.querySelectorAll('a:not(.service-card)');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        if (nav.classList.contains('active')) {
          toggleMobileNav();
        }
      });
    });
  }
});

/* ═══════════════════════════════════════════════════════
   FAQ FUNCTIONS
════════════════════════════════════════════════════════ */
window.switchFaqTab = function(tabIndex) {
  // Remove active class from all tab buttons
  document.querySelectorAll('.faq-tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Remove active class from all tab contents
  document.querySelectorAll('.faq-tab-content').forEach(content => {
    content.classList.remove('active');
  });
  
  // Add active class to clicked button
  document.querySelectorAll('.faq-tab-btn')[tabIndex].classList.add('active');
  
  // Add active class to corresponding content
  document.getElementById('faq-tab-' + tabIndex).classList.add('active');
  
  // Close all open items when switching tabs
  document.querySelectorAll('.faq-item').forEach(item => {
    item.classList.remove('open');
  });
};

window.toggleFaqItem = function(headerElement) {
  const faqItem = headerElement.closest('.faq-item');
  
  // Close all other items in the same tab
  const currentTab = headerElement.closest('.faq-tab-content');
  if (currentTab) {
    currentTab.querySelectorAll('.faq-item').forEach(item => {
      if (item !== faqItem) {
        item.classList.remove('open');
      }
    });
  }
  
  // Toggle current item
  faqItem.classList.toggle('open');
};

// Initialize FAQ on page load
document.addEventListener('DOMContentLoaded', function() {
  // Close all FAQ items by default
  document.querySelectorAll('.faq-item').forEach(item => {
    item.classList.remove('open');
  });
  
  // Set first tab as active
  if (document.querySelector('.faq-tab-btn')) {
    document.querySelector('.faq-tab-btn').classList.add('active');
  }
  if (document.getElementById('faq-tab-0')) {
    document.getElementById('faq-tab-0').classList.add('active');
  }
});
