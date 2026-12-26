# Changelog

All notable changes to the Real Estate Template are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Copyright © 2026 D-GITALCODE

---

## [Unreleased]

### Changed
- The code and texts are now under the MIT License alone. The sample pictures and the fonts are not part of it

## [2.1.0] - 2026-12-24

### Added
- The top bar stays on the screen on every page, with a visit button always in reach
- Menu of all homes with their plans at one scale, prices and bedrooms, usable without JavaScript
- Phone number in the bar

## [2.0.0] - 2026-12-24

### Changed
- New design built on floor plans, all drawn to one scale
- One source for homes, texts and contact details in `content/`, written to plain pages by `tools/build.mjs`
- Pictures as WebP in three sizes, fonts served from the site

### Added
- A page for each home, with its plan, list of rooms, payment estimate and printed sheet
- Plans drawn from a list of rooms in metres; living area and room counts come from the same list
- Comparison with the size of the visitor's own home
- French and Arabic pages, with a right-to-left layout for Arabic
- Visit requests through WhatsApp or a form service
- Tests

### Removed
- Invented sales figures, client reviews and projected returns
- Portraits of invented agents
- The success message of a form that sent nothing

## [1.0.0] - 2026-06-17

### Added

- Initial commercial release of Real Estate Template
- Complete single-page layout with 12 sections:
  - Hero with search showcase UI
  - Featured Properties with filter
  - About Agency
  - Property Categories
  - Luxury Property Showcase
  - Interactive Statistics with animated counters
  - Meet The Agents
  - Client Testimonials carousel
  - Property Gallery with lightbox
  - Investment Opportunities
  - Contact form with validation
  - Footer with social links
- Central configuration file (`js/config.js`) for easy customization
- CSS design system with custom properties
- Mobile-first 12-column responsive grid
- Smooth reveal animations with Intersection Observer
- Subtle hero parallax effect
- Property card hover effects
- Lazy image loading with native fallback
- SEO optimization:
  - Semantic HTML5 structure
  - Meta description and keywords
  - Open Graph tags
  - JSON-LD RealEstateAgent schema
- Accessibility features:
  - Skip navigation link
  - ARIA labels and landmarks
  - Keyboard-navigable lightbox
  - Focus-visible styles
  - Reduced motion support
- 24 luxury real estate demo images
- Commercial documentation package:
  - Premium README.md with D-GITALCODE branding
  - LICENSE (Commercial Template License)
  - PROJECT_SHOWCASE.md
  - CHANGELOG.md
  - RELEASE_NOTES.md
  - FINAL_REPORT.md
  - DEMO_CONTENT.md
- Real website screenshot captures in `docs/screenshots/`
- Premium product cover image (`docs/screenshots/cover.jpg`)
- Automated screenshot capture script (`npm run screenshots`)
- D-GITALCODE brand assets (`docs/assets/d-gitalcode-logo.svg`)
- Vercel production deployment

### Technical

- Pure HTML5, CSS3, Vanilla JavaScript
- No frameworks or runtime build dependencies
- Google Fonts: Playfair Display + Inter
- Color palette: Primary #0F172A, Secondary #D4AF37, Accent #C08457

---

[1.0.0]: https://github.com/dgitalcode/Real-Estate-Template/releases/tag/v1.0.0
