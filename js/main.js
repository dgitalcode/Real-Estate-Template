/**
 * Real Estate Template — Main Application
 * Copyright © 2026 D-GITALCODE
 */

(function () {
  "use strict";

  const config =
    (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG) ||
    (typeof window !== "undefined" && window.SITE_CONFIG) ||
    {};
  let currentTestimonial = 0;
  let currentGalleryIndex = 0;
  let galleryImages = [];

  /* ─── Initialization ─── */
  function init() {
    applySiteConfig();
    renderProperties("all");
    renderCategories();
    renderShowcase();
    renderStatistics();
    renderAgents();
    renderTestimonials();
    renderGallery();
    renderInvestments();
    renderFooter();

    initHeader();
    initMobileNav();
    initRevealAnimations();
    initParallax();
    initPropertyFilter();
    initTestimonialControls();
    initGalleryLightbox();
    initContactForm();
    initSearchForm();
    initLazyLoad();
    initActiveNav();
  }

  /* ─── Apply Config ─── */
  function applySiteConfig() {
    const agency = config.agency || {};
    const contact = config.contact || {};
    const hero = config.hero || {};

    setText("header-agency-name", agency.name);
    setText("footer-brand", agency.name);
    setText("hero-headline", hero.headline);
    setText("hero-subheadline", hero.subheadline);
    setText("about-description", agency.description);
    setText("contact-address", contact.address);
    setText("contact-phone", contact.phone);
    setText("contact-email", contact.email);
    setText("contact-hours", contact.hours);
    setText("footer-desc", agency.tagline + ". Trust, luxury, and lasting value.");

    const logoImg = document.getElementById("header-logo-img");
    if (logoImg && agency.logo) {
      logoImg.src = agency.logo;
      logoImg.alt = agency.logoAlt || agency.name;
    }

    const agencyNameEl = document.getElementById("header-agency-name");
    if (agencyNameEl) {
      agencyNameEl.hidden = agency.showAgencyNameNextToLogo === false;
    }

    const heroImg = document.getElementById("hero-image");
    if (heroImg && hero.image) {
      heroImg.src = hero.image;
      heroImg.alt = hero.imageAlt || "";
    }

    const aboutImg = document.getElementById("about-image");
    if (aboutImg && config.about?.image) {
      aboutImg.src = config.about.image;
      aboutImg.alt = config.about.imageAlt || "";
    }

    const phoneLink = document.querySelector("#contact-phone");
    if (phoneLink && contact.phone) {
      phoneLink.href = "tel:" + contact.phone.replace(/[^\d+]/g, "");
    }

    const emailLink = document.querySelector("#contact-email");
    if (emailLink && contact.email) {
      emailLink.href = "mailto:" + contact.email;
    }
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && text) el.textContent = text;
  }

  /* ─── Render: Properties ─── */
  function renderProperties(filter) {
    const grid = document.getElementById("properties-grid");
    if (!grid || !config.properties) return;

    const filtered =
      filter === "featured"
        ? config.properties.filter((p) => p.featured)
        : config.properties;

    grid.innerHTML = filtered
      .map(
        (prop) => `
      <article class="col-span-4 property-card" role="listitem" data-featured="${prop.featured}">
        <div class="property-card__image-wrap">
          <img
            src="${prop.image}"
            alt="${prop.title} — ${prop.location}"
            class="property-card__image"
            loading="lazy"
            width="600"
            height="450"
          >
          ${prop.featured ? '<span class="property-card__badge">Featured</span>' : ""}
        </div>
        <div class="property-card__body">
          <p class="property-card__price">${prop.price}</p>
          <h3 class="property-card__title">${prop.title}</h3>
          <p class="property-card__location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${prop.location}
          </p>
          <div class="property-card__meta">
            <span class="property-card__meta-item"><strong>${prop.bedrooms}</strong> Beds</span>
            <span class="property-card__meta-item"><strong>${prop.bathrooms}</strong> Baths</span>
            <span class="property-card__meta-item"><strong>${prop.area}</strong></span>
          </div>
        </div>
      </article>`
      )
      .join("");

    observeRevealStagger(grid);
  }

  /* ─── Render: Categories ─── */
  function renderCategories() {
    const grid = document.getElementById("categories-grid");
    if (!grid || !config.categories) return;

    grid.innerHTML = config.categories
      .map(
        (cat) => `
      <article class="col-span-3 category-card" role="listitem">
        <img src="${cat.image}" alt="${cat.name}" class="category-card__image" loading="lazy" width="400" height="533">
        <div class="category-card__overlay">
          <span class="category-card__count">${cat.count}</span>
          <h3 class="category-card__name">${cat.name}</h3>
          <p class="category-card__desc">${cat.description}</p>
        </div>
      </article>`
      )
      .join("");

    observeRevealStagger(grid);
  }

  /* ─── Render: Showcase ─── */
  function renderShowcase() {
    const container = document.getElementById("showcase-container");
    const showcase = config.showcase;
    if (!container || !showcase) return;

    container.innerHTML = `
      <img src="${showcase.image}" alt="${showcase.title}" class="showcase__image" loading="lazy" width="1400" height="800">
      <div class="showcase__overlay"></div>
      <div class="showcase__content">
        <span class="showcase__subtitle">${showcase.subtitle}</span>
        <h2 class="showcase__title" id="showcase-heading">${showcase.title}</h2>
        <p class="showcase__price">${showcase.price}</p>
        <p class="showcase__location">${showcase.location}</p>
        <p class="showcase__description">${showcase.description}</p>
        <ul class="showcase__features" aria-label="Property features">
          ${showcase.features.map((f) => `<li class="showcase__feature">${f}</li>`).join("")}
        </ul>
        <a href="#contact" class="btn btn--primary">Request Private Viewing</a>
      </div>`;
  }

  /* ─── Render: Statistics ─── */
  function renderStatistics() {
    const grid = document.getElementById("stats-grid");
    if (!grid || !config.statistics) return;

    grid.innerHTML = config.statistics
      .map(
        (stat, i) => `
      <div class="stats__item" role="listitem">
        <p class="stats__value" data-target="${stat.value}" data-suffix="${stat.suffix}" id="stat-${i}">0${stat.suffix}</p>
        <p class="stats__label">${stat.label}</p>
      </div>`
      )
      .join("");

    observeRevealStagger(grid);
    initStatCounters();
  }

  /* ─── Render: Agents ─── */
  function renderAgents() {
    const grid = document.getElementById("agents-grid");
    if (!grid || !config.agents) return;

    grid.innerHTML = config.agents
      .map(
        (agent) => `
      <article class="col-span-3 agent-card" role="listitem">
        <div class="agent-card__image-wrap">
          <img src="${agent.image}" alt="${agent.name}" class="agent-card__image" loading="lazy" width="140" height="140">
        </div>
        <h3 class="agent-card__name">${agent.name}</h3>
        <p class="agent-card__role">${agent.role}</p>
        <p class="agent-card__bio">${agent.bio}</p>
        <div class="agent-card__contact">
          <a href="tel:${agent.phone.replace(/[^\d+]/g, "")}">${agent.phone}</a>
          <a href="mailto:${agent.email}">${agent.email}</a>
        </div>
      </article>`
      )
      .join("");

    observeRevealStagger(grid);
  }

  /* ─── Render: Testimonials ─── */
  function renderTestimonials() {
    const container = document.getElementById("testimonials-container");
    if (!container || !config.testimonials) return;

    showTestimonial(0);
  }

  function showTestimonial(index) {
    const container = document.getElementById("testimonials-container");
    const testimonials = config.testimonials;
    if (!container || !testimonials?.length) return;

    currentTestimonial = index;
    const t = testimonials[index];
    const stars = "★".repeat(t.rating);

    container.innerHTML = `
      <div class="testimonial-card">
        <div class="testimonial-card__stars" aria-label="${t.rating} out of 5 stars">${stars}</div>
        <blockquote class="testimonial-card__quote">"${t.quote}"</blockquote>
        <p class="testimonial-card__author">${t.author}</p>
        <p class="testimonial-card__role">${t.role}</p>
      </div>
      <div class="testimonials__controls" role="tablist" aria-label="Testimonial navigation">
        ${testimonials
          .map(
            (_, i) =>
              `<button type="button" class="testimonials__dot${i === index ? " testimonials__dot--active" : ""}" data-index="${i}" aria-label="Testimonial ${i + 1}" ${i === index ? "aria-selected=true" : ""}></button>`
          )
          .join("")}
    `;

    container.querySelectorAll(".testimonials__dot").forEach((dot) => {
      dot.addEventListener("click", () => showTestimonial(Number(dot.dataset.index)));
    });
  }

  /* ─── Render: Gallery ─── */
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid || !config.gallery) return;

    galleryImages = config.gallery;

    grid.innerHTML = config.gallery
      .map(
        (item, i) => `
      <button type="button" class="gallery__item${i === 0 ? " gallery__item--wide" : ""}" data-index="${i}" aria-label="View ${item.alt}">
        <img src="${item.image}" alt="${item.alt}" class="gallery__image" loading="lazy" width="600" height="600">
      </button>`
      )
      .join("");

    observeRevealStagger(grid);
  }

  /* ─── Render: Investments ─── */
  function renderInvestments() {
    const grid = document.getElementById("investments-grid");
    if (!grid || !config.investments) return;

    grid.innerHTML = config.investments
      .map(
        (inv) => `
      <article class="col-span-6 investment-card reveal">
        <div class="investment-card__image-wrap">
          <img src="${inv.image}" alt="${inv.title}" class="investment-card__image" loading="lazy" width="700" height="440">
        </div>
        <div class="investment-card__body">
          <span class="investment-card__roi">${inv.roi}</span>
          <h3 class="investment-card__title">${inv.title}</h3>
          <p class="investment-card__location">${inv.location}</p>
          <p class="investment-card__price">${inv.price}</p>
          <p class="investment-card__desc">${inv.description}</p>
          <a href="#contact" class="btn btn--dark">Investment Inquiry</a>
        </div>
      </article>`
      )
      .join("");
  }

  /* ─── Render: Footer ─── */
  function renderFooter() {
    const social = document.getElementById("footer-social");
    const contact = document.getElementById("footer-contact");
    const socialLinks = config.social || {};
    const contactInfo = config.contact || {};

    if (social) {
      const icons = {
        instagram: '<svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.227-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>',
        facebook: '<svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
        linkedin: '<svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.537H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.536v9.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
        youtube: '<svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
      };

      social.innerHTML = Object.entries(socialLinks)
        .map(
          ([key, url]) =>
            `<a href="${url}" class="footer__social-link" target="_blank" rel="noopener noreferrer" aria-label="${key}">${icons[key] || ""}</a>`
        )
        .join("");
    }

    if (contact) {
      contact.innerHTML = `
        <li><span class="footer__link">${contactInfo.address || ""}</span></li>
        <li><a href="tel:${(contactInfo.phone || "").replace(/[^\d+]/g, "")}" class="footer__link">${contactInfo.phone || ""}</a></li>
        <li><a href="mailto:${contactInfo.email || ""}" class="footer__link">${contactInfo.email || ""}</a></li>`;
    }
  }

  /* ─── Header Scroll ─── */
  function initHeader() {
    const header = document.getElementById("header");
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle("header--scrolled", window.scrollY > 60);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ─── Mobile Navigation ─── */
  function initMobileNav() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("mobile-nav");
    if (!toggle || !nav) return;

    const close = () => {
      toggle.classList.remove("menu-toggle--open");
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("mobile-nav--open");
      nav.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.classList.toggle("menu-toggle--open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      nav.classList.toggle("mobile-nav--open", isOpen);
      nav.setAttribute("aria-hidden", String(!isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    nav.querySelectorAll(".mobile-nav__link").forEach((link) => {
      link.addEventListener("click", close);
    });
  }

  /* ─── Reveal Animations ─── */
  function revealElement(el) {
    el.classList.add("reveal--visible", "reveal-stagger--visible");
  }

  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }

  function initRevealAnimations() {
    const elements = document.querySelectorAll(".reveal, .reveal-stagger");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      elements.forEach(revealElement);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 0px 0px" }
    );

    elements.forEach((el) => {
      if (isInViewport(el)) {
        revealElement(el);
      } else {
        observer.observe(el);
      }
    });

    // Safety fallback: ensure no element stays in pre-animation state
    window.addEventListener(
      "load",
      () => {
        document.querySelectorAll(".reveal:not(.reveal--visible), .reveal-stagger:not(.reveal-stagger--visible)").forEach(revealElement);
      },
      { once: true }
    );
  }

  function observeRevealStagger(el) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || isInViewport(el)) {
      revealElement(el);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 0px 0px" }
    );

    observer.observe(el);
  }

  /* ─── Parallax ─── */
  function initParallax() {
    const heroImage = document.querySelector(".hero__bg-image");
    if (!heroImage) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let ticking = false;

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            const heroHeight = document.getElementById("hero")?.offsetHeight || 0;
            if (scrollY < heroHeight) {
              heroImage.style.transform = `translateY(${scrollY * 0.3}px)`;
            }
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ─── Stat Counters ─── */
  function initStatCounters() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const statElements = document.querySelectorAll(".stats__value[data-target]");

    const animateCounter = (el) => {
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || "";
      if (prefersReduced) {
        el.textContent = target + suffix;
        return;
      }

      const duration = 2000;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statElements.forEach((el) => observer.observe(el));
  }

  /* ─── Property Filter ─── */
  function initPropertyFilter() {
    const buttons = document.querySelectorAll(".properties__filter-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("properties__filter-btn--active"));
        btn.classList.add("properties__filter-btn--active");
        renderProperties(btn.dataset.filter);
      });
    });
  }

  /* ─── Testimonial Auto-rotate ─── */
  function initTestimonialControls() {
    if (!config.testimonials?.length) return;

    setInterval(() => {
      const next = (currentTestimonial + 1) % config.testimonials.length;
      showTestimonial(next);
    }, 8000);
  }

  /* ─── Gallery Lightbox ─── */
  function initGalleryLightbox() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-image");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const grid = document.getElementById("gallery-grid");

    if (!lightbox || !grid) return;

    const open = (index) => {
      currentGalleryIndex = index;
      const item = galleryImages[index];
      lightboxImg.src = item.image;
      lightboxImg.alt = item.alt;
      lightbox.classList.add("lightbox--open");
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    };

    const close = () => {
      lightbox.classList.remove("lightbox--open");
      lightbox.hidden = true;
      document.body.style.overflow = "";
    };

    const navigate = (dir) => {
      currentGalleryIndex = (currentGalleryIndex + dir + galleryImages.length) % galleryImages.length;
      const item = galleryImages[currentGalleryIndex];
      lightboxImg.src = item.image;
      lightboxImg.alt = item.alt;
    };

    grid.addEventListener("click", (e) => {
      const item = e.target.closest(".gallery__item");
      if (item) open(Number(item.dataset.index));
    });

    closeBtn?.addEventListener("click", close);
    prevBtn?.addEventListener("click", () => navigate(-1));
    nextBtn?.addEventListener("click", () => navigate(1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("lightbox--open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
    });
  }

  /* ─── Contact Form ─── */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById("contact-name");
      const email = document.getElementById("contact-email-input");
      const message = document.getElementById("contact-message");
      const errorName = document.getElementById("error-name");
      const errorEmail = document.getElementById("error-email");
      const errorMessage = document.getElementById("error-message");
      const success = document.getElementById("form-success");

      errorName.hidden = true;
      errorEmail.hidden = true;
      errorMessage.hidden = true;
      success.hidden = true;

      if (!name.value.trim()) {
        errorName.hidden = false;
        valid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim() || !emailPattern.test(email.value)) {
        errorEmail.hidden = false;
        valid = false;
      }

      if (!message.value.trim()) {
        errorMessage.hidden = false;
        valid = false;
      }

      if (valid) {
        success.hidden = false;
        form.reset();
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  /* ─── Search Form ─── */
  function initSearchForm() {
    const form = document.getElementById("search-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const propertiesSection = document.getElementById("properties");
      if (propertiesSection) {
        propertiesSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  /* ─── Lazy Load Enhancement ─── */
  function initLazyLoad() {
    if ("loading" in HTMLImageElement.prototype) return;

    const images = document.querySelectorAll("img[loading='lazy']");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          observer.unobserve(img);
        }
      });
    });

    images.forEach((img) => observer.observe(img));
  }

  /* ─── Active Navigation ─── */
  function initActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav__link");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle("nav__link--active", link.getAttribute("href") === "#" + entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ─── Boot ─── */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
