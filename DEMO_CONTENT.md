# Demo Content & Customization Guide

> **D-GITALCODE Real Estate Template v1.0.0**  
> Copyright © 2026 D-GITALCODE. All Rights Reserved.

This guide explains how licensed buyers customize the demo content shipped with this template. The demo site uses **fictional agency content** for **Aurelia Estates** — replace everything below before deploying for a real client.

---

## Quick Reference

| What to change | Primary file(s) |
|---|---|
| Agency name & tagline | `js/config.js` → `agency` |
| Logo | `js/config.js` → `agency.logo`, `images/` |
| Contact details | `js/config.js` → `contact` |
| Social links | `js/config.js` → `social` |
| Hero content | `js/config.js` → `hero` |
| Properties | `js/config.js` → `properties` |
| Agents | `js/config.js` → `agents` |
| Testimonials | `js/config.js` → `testimonials` |
| Gallery | `js/config.js` → `gallery` |
| Investments | `js/config.js` → `investments` |
| Categories | `js/config.js` → `categories` |
| Statistics | `js/config.js` → `statistics` |
| Colors & fonts | `css/variables.css` |
| Page title & meta | `index.html` |

---

## 1. Replace Agency Branding

Open `js/config.js` and update the `agency` object:

```javascript
agency: {
  name: "Your Agency Name",
  tagline: "Your Tagline Here",
  description: "Your agency description for SEO and about sections.",
  founded: "2010",
  logo: "images/your-logo.png",
  logoAlt: "Your Agency Name logo",
  showAgencyNameNextToLogo: true,
}
```

### Logo recommendations

- **Format:** PNG with transparency (recommended) or SVG
- **Size:** 200×60px display area (header)
- **Location:** Place file in `images/` folder

---

## 2. Replace Images

All demo images are in `images/`. **Replace every image with properly licensed photography before production deployment.**

### Image inventory

| File | Section | Recommended Size |
|------|---------|------------------|
| `hero-luxury.jpg` | Hero background | 1920×1080 |
| `about-agency.jpg` | About section | 800×600 |
| `showcase-luxury.jpg` | Luxury showcase | 1200×800 |
| `property-1.jpg` – `property-6.jpg` | Property cards | 800×600 |
| `agent-1.jpg` – `agent-4.jpg` | Agent portraits | 400×500 |
| `category-*.jpg` | Category cards | 600×400 |
| `gallery-*.jpg` | Gallery grid | 600×400+ |
| `investment-*.jpg` | Investment cards | 800×600 |

### Steps

1. Add your images to `images/`
2. Update paths in `js/config.js` if filenames change
3. Update `alt` text in config for accessibility
4. Compress images (WebP recommended for production)

---

## 3. Update Property Listings

Edit the `properties` array in `js/config.js`:

```javascript
{
  id: "prop-1",
  title: "Skyline Penthouse",
  location: "Manhattan, New York",
  price: "$12,450,000",
  bedrooms: 4,
  bathrooms: 5,
  area: "4,200 sq ft",
  image: "images/property-1.jpg",
  imageAlt: "Description for accessibility",
  category: "penthouse",
  featured: true,
}
```

Each property supports filtering by `category` (penthouse, estate, waterfront, condo).

---

## 4. Update Agent Profiles

Edit the `agents` array:

```javascript
{
  name: "Agent Name",
  role: "Senior Broker",
  bio: "Brief professional biography.",
  image: "images/agent-1.jpg",
  imageAlt: "Agent Name portrait",
  phone: "+1 (555) 000-0001",
  email: "agent@youragency.com",
}
```

---

## 5. Update Testimonials

Edit the `testimonials` array:

```javascript
{
  quote: "Client testimonial text here.",
  author: "Client Name",
  role: "Property Buyer",
  rating: 5,
}
```

---

## 6. Update Contact Information

```javascript
contact: {
  phone: "+1 (555) 000-0000",
  email: "info@youragency.com",
  address: "123 Main Street, City, State ZIP",
  hours: "Mon–Fri 9:00 AM – 6:00 PM",
},

social: {
  instagram: "https://instagram.com/youragency",
  facebook: "https://facebook.com/youragency",
  linkedin: "https://linkedin.com/company/youragency",
  youtube: "https://youtube.com/youragency",
},
```

---

## 7. Modify Colors & Typography

Edit `css/variables.css`:

```css
:root {
  --color-primary: #0F172A;
  --color-secondary: #D4AF37;
  --color-accent: #C08457;
  --color-background: #FFFFFF;
  --color-text: #1E293B;
}
```

Fonts are loaded from Google Fonts in `index.html`:
- **Playfair Display** — headings
- **Inter** — body text

---

## 8. Update SEO & Meta Tags

In `index.html`, update:

```html
<title>Your Agency — Luxury Real Estate</title>
<meta name="description" content="Your agency description...">
<meta property="og:title" content="Your Agency">
<meta property="og:description" content="Your description...">
<meta property="og:image" content="images/hero-luxury.jpg">
```

JSON-LD structured data is in `index.html` — update agency name, URL, and contact details.

---

## 9. Connect Contact Form

The contact form in `js/main.js` performs client-side validation only. For production:

### Option A — Formspree
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option B — Netlify Forms
Add `netlify` attribute to the form element.

### Option C — Custom API
Update the form submit handler in `js/main.js`.

---

## 10. Remove Template Credit (Client Deployment)

Before going live for a client, update or remove the D-GITALCODE footer credit in `index.html` as appropriate for your license agreement.

---

## Demo Content Summary

The shipped demo represents **Aurelia Estates**, a fictional luxury agency with:

- 6 featured property listings
- 4 agent profiles
- 4 property categories
- 6 gallery images
- 2 investment opportunities
- 3 client testimonials
- Fictional contact details (New York address)

**All demo content must be replaced before production use.**

---

**D-GITALCODE** — Premium Digital Templates

Copyright © 2026 D-GITALCODE
