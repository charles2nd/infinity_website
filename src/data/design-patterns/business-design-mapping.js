// Business Type to Design Pattern Mapping
// Maps business types to appropriate design patterns, color schemes, and typography

export const businessDesignMapping = {
  ecommerce: {
    name: 'E-commerce',
    layouts: [
      'grid-hero-sidebar', 'featured-collections', 'category-showcase', 
      'product-gallery', 'minimal-grid', 'magazine-style', 'masonry-products',
      'split-hero-catalog', 'carousel-featured', 'layered-categories',
      'product-story', 'brand-showcase', 'collections-grid', 'lifestyle-focus',
      'minimalist-store'
    ],
    colorSchemes: [
      'modern-minimal', 'vibrant-retail', 'luxury-dark', 'fresh-spring',
      'earth-tones', 'tech-blue', 'warm-autumn', 'monochrome-elegant'
    ],
    typography: [
      'modern-sans', 'elegant-serif', 'clean-geometric', 'friendly-rounded'
    ],
    components: {
      navigation: ['mega-menu', 'category-tabs', 'search-focused', 'minimal-nav'],
      productCards: ['image-focus', 'info-overlay', 'compact-grid', 'detailed-card'],
      buttons: ['primary-action', 'add-to-cart', 'wishlist-toggle', 'quick-view'],
      forms: ['newsletter-signup', 'checkout-flow', 'search-filters', 'user-account']
    }
  },

  restaurant: {
    name: 'Restaurant & Food',
    layouts: [
      'hero-menu-split', 'story-driven', 'gallery-focus', 'location-centered',
      'chef-featured', 'ambiance-showcase', 'menu-categories', 'reservation-focused',
      'social-feed', 'seasonal-menu', 'farm-to-table', 'fine-dining',
      'casual-friendly', 'delivery-focused', 'catering-services'
    ],
    colorSchemes: [
      'warm-rustic', 'elegant-dining', 'fresh-organic', 'cozy-bistro',
      'upscale-modern', 'family-friendly', 'artisan-craft', 'vibrant-ethnic'
    ],
    typography: [
      'handwritten-script', 'classic-serif', 'modern-clean', 'rustic-display'
    ],
    components: {
      navigation: ['sticky-reservation', 'menu-tabs', 'location-finder', 'social-links'],
      menuCards: ['dish-gallery', 'price-elegant', 'category-sections', 'seasonal-highlight'],
      buttons: ['reserve-table', 'order-online', 'view-menu', 'contact-info'],
      forms: ['reservation-booking', 'contact-inquiry', 'newsletter', 'feedback']
    }
  },

  professional: {
    name: 'Professional Services',
    layouts: [
      'expertise-showcase', 'team-centered', 'case-study-grid', 'service-focused',
      'testimonial-driven', 'process-timeline', 'authority-builder', 'consultation-flow',
      'portfolio-grid', 'thought-leadership', 'industry-specific', 'results-focused',
      'trust-building', 'contact-prominent', 'referral-system'
    ],
    colorSchemes: [
      'corporate-blue', 'trustworthy-navy', 'professional-gray', 'success-green',
      'premium-purple', 'confident-red', 'sophisticated-black', 'approachable-teal'
    ],
    typography: [
      'authoritative-serif', 'clean-sans', 'professional-condensed', 'readable-modern'
    ],
    components: {
      navigation: ['service-dropdown', 'contact-prominent', 'case-studies', 'about-team'],
      serviceCards: ['icon-featured', 'process-steps', 'benefit-focused', 'expertise-grid'],
      buttons: ['schedule-consultation', 'get-quote', 'learn-more', 'contact-us'],
      forms: ['consultation-request', 'project-inquiry', 'newsletter', 'contact-form']
    }
  },

  creative: {
    name: 'Creative Portfolio',
    layouts: [
      'portfolio-masonry', 'project-showcase', 'story-telling', 'minimal-gallery',
      'process-reveal', 'behind-scenes', 'client-stories', 'skill-demonstration',
      'creative-timeline', 'inspiration-board', 'work-categories', 'personal-brand',
      'artistic-expression', 'collaboration-focus', 'experimental-layout'
    ],
    colorSchemes: [
      'artistic-bold', 'minimal-mono', 'creative-rainbow', 'earthy-natural',
      'vibrant-pop', 'sophisticated-muted', 'high-contrast', 'pastel-soft'
    ],
    typography: [
      'creative-display', 'artistic-script', 'modern-geometric', 'editorial-serif'
    ],
    components: {
      navigation: ['portfolio-categories', 'project-filter', 'about-work', 'contact-hire'],
      portfolioCards: ['hover-reveal', 'project-preview', 'category-tags', 'client-info'],
      buttons: ['view-project', 'hire-me', 'see-process', 'get-in-touch'],
      forms: ['project-inquiry', 'collaboration', 'newsletter', 'contact-form']
    }
  },

  technology: {
    name: 'Technology & SaaS',
    layouts: [
      'feature-focused', 'demo-centered', 'pricing-prominent', 'integration-showcase',
      'solution-oriented', 'developer-friendly', 'enterprise-grade', 'startup-agile',
      'api-documentation', 'use-case-driven', 'security-focused', 'scalability-emphasis',
      'innovation-highlight', 'customer-success', 'technical-specs'
    ],
    colorSchemes: [
      'tech-blue-gradient', 'innovation-purple', 'startup-orange', 'enterprise-gray',
      'developer-green', 'security-red', 'data-visualization', 'modern-neon'
    ],
    typography: [
      'tech-mono', 'modern-sans', 'futuristic-display', 'code-friendly'
    ],
    components: {
      navigation: ['product-features', 'pricing-tiers', 'documentation', 'developer-portal'],
      featureCards: ['icon-benefit', 'demo-preview', 'integration-logos', 'metric-highlight'],
      buttons: ['start-free-trial', 'book-demo', 'view-pricing', 'contact-sales'],
      forms: ['trial-signup', 'demo-request', 'contact-sales', 'newsletter']
    }
  },

  healthcare: {
    name: 'Healthcare & Medical',
    layouts: [
      'trust-building', 'service-categories', 'doctor-profiles', 'appointment-focused',
      'patient-centered', 'facility-showcase', 'insurance-friendly', 'emergency-contact',
      'wellness-education', 'treatment-options', 'patient-portal', 'location-services',
      'telehealth-ready', 'specialist-referral', 'health-resources'
    ],
    colorSchemes: [
      'medical-blue', 'healing-green', 'calm-teal', 'trustworthy-navy',
      'wellness-purple', 'clean-white', 'soothing-gray', 'professional-burgundy'
    ],
    typography: [
      'trustworthy-serif', 'clean-medical', 'readable-sans', 'professional-condensed'
    ],
    components: {
      navigation: ['services-dropdown', 'find-doctor', 'patient-portal', 'emergency-contact'],
      serviceCards: ['specialty-focus', 'doctor-profile', 'treatment-info', 'insurance-accepted'],
      buttons: ['book-appointment', 'patient-portal', 'emergency-contact', 'insurance-check'],
      forms: ['appointment-booking', 'patient-registration', 'insurance-verification', 'contact-form']
    }
  },

  nonprofit: {
    name: 'Non-Profit & Charity',
    layouts: [
      'mission-driven', 'impact-showcase', 'donation-focused', 'volunteer-recruitment',
      'story-telling', 'transparency-first', 'call-to-action', 'community-centered',
      'progress-tracking', 'event-calendar', 'partnership-highlight', 'testimonial-driven',
      'awareness-campaign', 'fundraising-goal', 'program-overview'
    ],
    colorSchemes: [
      'hope-blue', 'charity-red', 'nature-green', 'community-orange',
      'compassion-purple', 'earth-brown', 'peace-teal', 'unity-yellow'
    ],
    typography: [
      'inspirational-serif', 'friendly-sans', 'impactful-display', 'readable-humanist'
    ],
    components: {
      navigation: ['about-mission', 'ways-to-help', 'programs', 'donate-now'],
      impactCards: ['story-highlight', 'donation-impact', 'volunteer-opportunity', 'program-result'],
      buttons: ['donate-now', 'volunteer', 'learn-more', 'get-involved'],
      forms: ['donation-form', 'volunteer-signup', 'newsletter', 'contact-form']
    }
  }
};

export const getBusinessTypes = () => Object.keys(businessDesignMapping);

export const getDesignOptions = (businessType) => {
  return businessDesignMapping[businessType] || null;
};

export const getRandomLayout = (businessType) => {
  const business = businessDesignMapping[businessType];
  if (!business) return null;
  
  const layouts = business.layouts;
  return layouts[Math.floor(Math.random() * layouts.length)];
};

export const getRandomColorScheme = (businessType) => {
  const business = businessDesignMapping[businessType];
  if (!business) return null;
  
  const colorSchemes = business.colorSchemes;
  return colorSchemes[Math.floor(Math.random() * colorSchemes.length)];
};

export const getRandomTypography = (businessType) => {
  const business = businessDesignMapping[businessType];
  if (!business) return null;
  
  const typography = business.typography;
  return typography[Math.floor(Math.random() * typography.length)];
};