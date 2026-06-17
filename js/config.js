/**
 * Real Estate Template — Site Configuration
 * Copyright © 2026 D-GITALCODE
 *
 * Customize this file to replace agency branding, content, and media paths.
 */
var SITE_CONFIG = {
  agency: {
    name: "Aurelia Estates",
    tagline: "Curating Exceptional Properties",
    description:
      "Aurelia Estates is a premier luxury real estate agency specializing in exceptional residences, investment properties, and bespoke advisory services for discerning clients worldwide.",
    founded: "2008",
    logo: "images/newlogo.png",
    logoAlt: "D-GITALCODE logo",
    showAgencyNameNextToLogo: false,
  },

  contact: {
    phone: "+1 (212) 555-0198",
    email: "concierge@aureliaestates.com",
    address: "745 Fifth Avenue, New York, NY 10151",
    hours: "Mon–Fri 9:00 AM – 6:00 PM",
  },

  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
    youtube: "https://youtube.com/",
  },

  hero: {
    headline: "Discover Your Next Extraordinary Residence",
    subheadline:
      "Exclusive properties curated for those who appreciate refined architecture, prime locations, and lasting value.",
    image: "images/hero-luxury.jpg",
    imageAlt: "Luxury modern mansion at twilight with warm interior lighting",
  },

  properties: [
    {
      id: "prop-1",
      title: "Skyline Penthouse",
      location: "Manhattan, New York",
      price: "$12,450,000",
      bedrooms: 4,
      bathrooms: 5,
      area: "4,200 sq ft",
      image: "images/property-1.jpg",
      featured: true,
    },
    {
      id: "prop-2",
      title: "Azure Coast Villa",
      location: "Malibu, California",
      price: "$18,750,000",
      bedrooms: 6,
      bathrooms: 7,
      area: "8,500 sq ft",
      image: "images/property-2.jpg",
      featured: true,
    },
    {
      id: "prop-3",
      title: "Marble Residence",
      location: "Beverly Hills, California",
      price: "$9,200,000",
      bedrooms: 5,
      bathrooms: 6,
      area: "6,100 sq ft",
      image: "images/property-3.jpg",
      featured: true,
    },
    {
      id: "prop-4",
      title: "Serenity Suite",
      location: "Miami Beach, Florida",
      price: "$6,850,000",
      bedrooms: 3,
      bathrooms: 4,
      area: "3,400 sq ft",
      image: "images/property-4.jpg",
      featured: false,
    },
    {
      id: "prop-5",
      title: "Grand Estate",
      location: "Greenwich, Connecticut",
      price: "$24,500,000",
      bedrooms: 8,
      bathrooms: 10,
      area: "12,000 sq ft",
      image: "images/property-5.jpg",
      featured: false,
    },
    {
      id: "prop-6",
      title: "Urban Loft Tower",
      location: "Chicago, Illinois",
      price: "$4,950,000",
      bedrooms: 3,
      bathrooms: 3,
      area: "2,800 sq ft",
      image: "images/property-6.jpg",
      featured: false,
    },
  ],

  categories: [
    {
      name: "Penthouses",
      count: "24 Listings",
      image: "images/category-penthouses.jpg",
      description: "Sky-high living with panoramic views",
    },
    {
      name: "Private Estates",
      count: "18 Listings",
      image: "images/category-estates.jpg",
      description: "Grand residences on expansive grounds",
    },
    {
      name: "Waterfront",
      count: "32 Listings",
      image: "images/category-waterfront.jpg",
      description: "Coastal and lakeside luxury homes",
    },
    {
      name: "Luxury Condos",
      count: "45 Listings",
      image: "images/category-condos.jpg",
      description: "Designer residences in prime districts",
    },
  ],

  statistics: [
    { value: 2500, suffix: "+", label: "Properties Sold" },
    { value: 18, suffix: "", label: "Years of Excellence" },
    { value: 98, suffix: "%", label: "Client Satisfaction" },
    { value: 45, suffix: "", label: "Global Markets" },
  ],

  agents: [
    {
      name: "Victoria Ashford",
      role: "Managing Director",
      phone: "+1 (212) 555-0101",
      email: "v.ashford@aureliaestates.com",
      image: "images/agent-1.jpg",
      bio: "Twenty years guiding ultra-high-net-worth clients through landmark transactions.",
    },
    {
      name: "James Whitmore",
      role: "Senior Broker",
      phone: "+1 (212) 555-0102",
      email: "j.whitmore@aureliaestates.com",
      image: "images/agent-2.jpg",
      bio: "Specialist in heritage estates and private off-market acquisitions.",
    },
    {
      name: "Elena Marquez",
      role: "Luxury Specialist",
      phone: "+1 (212) 555-0103",
      email: "e.marquez@aureliaestates.com",
      image: "images/agent-3.jpg",
      bio: "Expert in waterfront properties and international buyer representation.",
    },
    {
      name: "David Chen",
      role: "Investment Advisor",
      phone: "+1 (212) 555-0104",
      email: "d.chen@aureliaestates.com",
      image: "images/agent-4.jpg",
      bio: "Advises on portfolio diversification through premium real estate assets.",
    },
  ],

  testimonials: [
    {
      quote:
        "Aurelia Estates understood our vision immediately. They presented properties we would never have discovered on our own and negotiated with remarkable discretion.",
      author: "Catherine & Robert Langley",
      role: "Private Clients, New York",
      rating: 5,
    },
    {
      quote:
        "The level of professionalism and market insight exceeded every expectation. Our waterfront acquisition closed seamlessly within our timeline.",
      author: "Marcus Albright",
      role: "CEO, Albright Holdings",
      rating: 5,
    },
    {
      quote:
        "From first consultation to closing, the experience felt bespoke. They treated our search as a partnership, not a transaction.",
      author: "Sophia Laurent",
      role: "Art Collector, Paris",
      rating: 5,
    },
  ],

  gallery: [
    { image: "images/gallery-1.jpg", alt: "Rooftop terrace with city panorama" },
    { image: "images/gallery-2.jpg", alt: "Grand staircase in luxury mansion" },
    { image: "images/gallery-3.jpg", alt: "Luxury spa bathroom with marble finishes" },
    { image: "images/showcase-luxury.jpg", alt: "Grand living hall with double height ceilings" },
    { image: "images/property-2.jpg", alt: "Villa with infinity pool" },
    { image: "images/property-5.jpg", alt: "Prestigious estate entrance" },
  ],

  investments: [
    {
      title: "Metropolitan Towers",
      location: "Downtown Miami",
      roi: "12.4% projected ROI",
      price: "From $2.5M",
      image: "images/investment-1.jpg",
      description:
        "Mixed-use luxury development in a high-growth urban corridor with strong rental demand.",
    },
    {
      title: "Palm Coast Residences",
      location: "Palm Beach, Florida",
      roi: "9.8% projected ROI",
      price: "From $1.8M",
      image: "images/investment-2.jpg",
      description:
        "Resort-style residential complex offering premium amenities and consistent occupancy.",
    },
  ],

  showcase: {
    title: "The Langley Collection",
    subtitle: "An Architectural Masterpiece",
    description:
      "This extraordinary residence represents the pinnacle of contemporary design — soaring volumes, bespoke materials, and seamless indoor-outdoor living across 12,000 square feet of refined elegance.",
    price: "$24,500,000",
    location: "Greenwich, Connecticut",
    image: "images/showcase-luxury.jpg",
    features: [
      "12,000 sq ft living space",
      "8 bedrooms, 10 bathrooms",
      "Private wine cellar",
      "Heated infinity pool",
      "Smart home integration",
      "3-car garage",
    ],
  },

  about: {
    image: "images/about-agency.jpg",
    imageAlt: "Aurelia Estates luxury office interior",
  },
};
