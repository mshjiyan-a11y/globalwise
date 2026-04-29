# Global Wise – Integration Guide & API Documentation

## Overview
Global Wise is a professional immigration consultancy website built with HTML5, CSS3, and vanilla JavaScript. This guide explains how to integrate third-party services and APIs.

## 1. Google Analytics Setup

### Installation
1. Get your Google Analytics 4 property ID (format: G-XXXXXXXXXX)
2. Replace `G-XXXXXXXXXX` in all HTML files with your actual ID
3. Or use the included placeholder tags and configure in Google Analytics console

### Tracking Events
The website automatically tracks:
- Page views (via Google Analytics)
- Form submissions (via `gtag()` events)
- User interactions (scroll, clicks)

### Form Submission Tracking
```javascript
gtag('event', 'form_submit', {
  form_name: 'contact_form',
  form_location: '/contact.html'
});
```

---

## 2. Google Search Console

### Setup
1. Add your website to Google Search Console
2. Replace `INSERT_YOUR_VERIFICATION_CODE_HERE` in HTML meta tag with your verification code
3. Submit sitemap.xml for faster indexing

### Sitemap Location
- `/sitemap.xml` – Complete URL list for search engines

---

## 3. Email & Contact Integration

### Newsletter Subscription
The newsletter form on footer requires backend integration:

```javascript
// Current implementation: Local validation only
// To enable email capture:

fetch('/api/subscribe', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'user@example.com' })
});
```

### Contact Form API
Forms are ready for backend integration:

```javascript
fetch('/api/form-submit', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+49123456789',
    message: 'Message content'
  })
});
```

---

## 4. Email Service Provider Integration

### Recommended Platforms
- **Mailchimp** – Newsletter management and automation
- **SendGrid** – Transactional emails
- **Mailgun** – SMTP and email API
- **AWS SES** – Cost-effective email sending

### Implementation
Add API endpoints for:
1. Newsletter subscription (`/api/subscribe`)
2. Contact form submission (`/api/contact-submit`)
3. Application form processing (`/api/application-submit`)

---

## 5. CRM Integration

### Recommended Platforms
- **HubSpot** – Free CRM with email tracking
- **Pipedrive** – Sales pipeline management
- **Salesforce** – Enterprise CRM
- **Zoho CRM** – Cost-effective alternative

### Implementation
Send form data to CRM API after client submission.

---

## 6. Form Validation & Security

### Current Implementation
- HTML5 validation (pattern, maxlength, type attributes)
- JavaScript validation (email, phone, required fields)
- XSS prevention via input sanitization
- CSRF protection ready (implement on backend)

### Backend Validation Required
Always validate and sanitize on server side:
- Email format verification
- Phone number validation
- Rate limiting (prevent abuse)
- Spam detection

---

## 7. Security Headers

### Implemented Headers
- `Content-Security-Policy` – XSS prevention
- `X-Content-Type-Options` – MIME type sniffing prevention
- `X-Frame-Options` – Clickjacking prevention
- `Referrer-Policy` – Privacy control

### Additional Recommendations
- Enable HTTPS only (configure in server)
- Set `Strict-Transport-Security` header
- Implement CORS properly if using APIs

---

## 8. Analytics Events

### Predefined Events
```javascript
// Form submission
gtag('event', 'form_submit', {
  form_name: 'contact_form',
  form_location: '/contact.html'
});

// Page view (automatic)
// Scroll depth (can be added)
// Outbound link clicks (can be added)
```

### Custom Events to Add
```javascript
gtag('event', 'service_click', { service: 'eu-blue-card' });
gtag('event', 'blog_filter', { filter: 'visa-guide' });
gtag('event', 'modal_open', { modal_name: 'application' });
```

---

## 9. Recommended Backend Stack

### Languages
- **Node.js/Express** – Fast, JavaScript-based
- **Python/Flask** – Simple and scalable
- **Python/Django** – Full-featured framework
- **Ruby on Rails** – Rapid development

### Database
- **PostgreSQL** – Relational, robust
- **MongoDB** – Document-based, flexible
- **Firebase** – Serverless option

---

## 10. Deployment Checklist

- [ ] Update Google Analytics ID
- [ ] Add Google Search Console verification code
- [ ] Configure email service provider
- [ ] Set up contact form backend endpoint
- [ ] Implement CSRF token validation
- [ ] Enable HTTPS
- [ ] Configure proper security headers on server
- [ ] Set up database for form submissions
- [ ] Configure CORS (if needed)
- [ ] Test all forms on production
- [ ] Monitor error logs
- [ ] Set up automated backups

---

## 11. Useful Resources

- [Google Analytics Documentation](https://support.google.com/analytics)
- [Web.dev Security Guide](https://web.dev/secure/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## 12. Support & Updates

For issues or updates:
- Email: dev@globalwise.com
- Documentation: See included README files
- Last Updated: January 2024
