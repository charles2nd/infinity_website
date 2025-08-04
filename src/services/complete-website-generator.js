/**
 * Complete Website Generator - Creates fully self-contained functional websites
 * Generates complete multi-page websites where every button and link works
 */

import PageAgent from '../agents/page-agent/index.js';

class CompleteWebsiteGenerator {
  constructor(options = {}) {
    this.options = {
      enableLogging: true,
      maxPagesPerSite: 8,
      generateAllCTAPages: true,
      ...options
    };

    this.pageAgent = new PageAgent({ enableLogging: this.options.enableLogging });
    this.websiteCache = new Map();
    
    this.log('Complete Website Generator initialized');
  }

  /**
   * Generate a complete self-contained website
   */
  async generateCompleteWebsite(businessContext, options = {}) {
    try {
      this.log(`Generating complete website for ${businessContext.business.name}`);

      // Extract CTA buttons from existing content to determine what pages to generate
      const ctaButtons = this.extractCTAButtons(businessContext);
      this.log(`Found ${ctaButtons.length} CTA buttons to generate pages for`);

      // Generate the main homepage
      const homepage = this.generateHomepage(businessContext);
      
      // Generate all internal pages based on CTAs
      const internalPages = await this.generateInternalPages(businessContext, ctaButtons);
      
      // Create navigation structure
      const navigation = this.generateSiteNavigation(homepage, internalPages);
      
      // Generate website metadata
      const metadata = this.generateWebsiteMetadata(businessContext, homepage, internalPages);

      const completeWebsite = {
        id: this.generateWebsiteId(),
        business: businessContext.business,
        homepage,
        pages: internalPages,
        navigation,
        metadata,
        routing: this.generateRoutingConfig(homepage, internalPages),
        forms: this.generateFormConfigurations(internalPages),
        interactions: this.generateInteractionHandlers(internalPages),
        generated: new Date().toISOString()
      };

      // Cache for performance
      this.websiteCache.set(completeWebsite.id, completeWebsite);

      this.log(`Complete website generated with ${internalPages.length + 1} pages`);
      
      return completeWebsite;

    } catch (error) {
      this.log(`Error generating complete website: ${error.message}`, 'error');
      throw error;
    }
  }

  /**
   * Extract CTA buttons from business content to determine what pages to generate
   */
  extractCTAButtons(businessContext) {
    const ctaButtons = [];
    const { content, business } = businessContext;

    // Common CTA patterns based on business type
    const businessTypeCTAs = {
      'software': ['Start Free Trial', 'View Demo', 'Get Pricing', 'Contact Sales'],
      'saas': ['Start Free Trial', 'View Pricing', 'Book Demo', 'Contact Us'],
      'restaurant': ['Make Reservation', 'Order Online', 'View Menu', 'Contact Us'],
      'hotel': ['Book Now', 'Check Availability', 'View Rooms', 'Contact Us'],
      'spa': ['Book Appointment', 'View Services', 'Gift Cards', 'Contact Us'],
      'fitness': ['Start Free Trial', 'Class Schedule', 'Membership Plans', 'Contact Us'],
      'consulting': ['Get Consultation', 'View Services', 'Case Studies', 'Contact Us'],
      'ecommerce': ['Shop Now', 'New Arrivals', 'Sale Items', 'Customer Service'],
      'healthcare': ['Book Appointment', 'Our Services', 'Patient Portal', 'Contact Us'],
      'education': ['Enroll Now', 'Course Catalog', 'Admissions', 'Contact Us'],
      'real-estate': ['View Properties', 'Schedule Showing', 'Market Analysis', 'Contact Agent'],
      'finance': ['Get Quote', 'Our Services', 'Schedule Consultation', 'Contact Us'],
      'marketing': ['Get Started', 'Our Services', 'Case Studies', 'Contact Us'],
      'creative': ['View Portfolio', 'Our Services', 'Get Quote', 'Contact Us']
    };

    // Get business-specific CTAs
    const primaryCTAs = businessTypeCTAs[business.type] || 
                       businessTypeCTAs[business.subtype] || 
                       ['Get Started', 'Our Services', 'About Us', 'Contact Us'];

    // Map CTAs to page types
    primaryCTAs.forEach((cta, index) => {
      const pageType = this.mapCTAToPageType(cta, business.type);
      if (pageType) {
        ctaButtons.push({
          text: cta,
          pageType,
          priority: index + 1,
          source: 'business-type-default'
        });
      }
    });

    // Always include essential pages
    const essentialPages = ['about', 'contact'];
    essentialPages.forEach(pageType => {
      if (!ctaButtons.find(cta => cta.pageType === pageType)) {
        ctaButtons.push({
          text: this.getPageDisplayName(pageType),
          pageType,
          priority: 99,
          source: 'essential'
        });
      }
    });

    return ctaButtons.slice(0, this.options.maxPagesPerSite - 1); // -1 for homepage
  }

  /**
   * Map CTA button text to page types
   */
  mapCTAToPageType(ctaText, businessType) {
    const ctaMapping = {
      'Start Free Trial': 'trial',
      'Free Trial': 'trial',
      'Try Free': 'trial',
      'Make Reservation': 'reservation',
      'Book Now': 'reservation',
      'Reserve Table': 'reservation',
      'Book Appointment': 'reservation',
      'Schedule Appointment': 'reservation',
      'Shop Now': 'shop',
      'View Products': 'shop',
      'Our Store': 'shop',
      'Buy Now': 'shop',
      'Get Consultation': 'consultation',
      'Book Consultation': 'consultation',
      'Schedule Consultation': 'consultation',
      'Free Consultation': 'consultation',
      'View Portfolio': 'portfolio',
      'Our Work': 'portfolio',
      'Case Studies': 'portfolio',
      'Projects': 'portfolio',
      'Contact Us': 'contact',
      'Get in Touch': 'contact',
      'Contact': 'contact',
      'About Us': 'about',
      'About': 'about',
      'Our Services': 'services',
      'Services': 'services',
      'What We Do': 'services',
      'View Pricing': 'pricing',
      'Pricing': 'pricing',
      'Plans': 'pricing',
      'Get Pricing': 'pricing',
      'Testimonials': 'testimonials',
      'Reviews': 'testimonials',
      'Client Reviews': 'testimonials',
      'Blog': 'blog',
      'News': 'blog',
      'Resources': 'blog'
    };

    return ctaMapping[ctaText] || null;
  }

  /**
   * Generate homepage content
   */
  generateHomepage(businessContext) {
    const { business, content, design } = businessContext;

    return {
      type: 'homepage',
      title: `${business.name} | ${business.tagline || `Premium ${business.type} Services`}`,
      slug: '/',
      content: {
        hero: content.hero || this.generateDefaultHero(business),
        about: content.about || this.generateDefaultAbout(business),
        services: content.services || this.generateDefaultServices(business),
        testimonials: content.testimonials || this.generateDefaultTestimonials(business),
        contact: content.contact || this.generateDefaultContact(business),
        footer: content.footer || this.generateDefaultFooter(business)
      },
      design: design || this.generateDefaultDesign(business),
      metadata: {
        description: `${business.name} - Premium ${business.type} services. ${business.tagline || ''}`,
        keywords: this.generateSEOKeywords(business),
        canonical: '/'
      }
    };
  }

  /**
   * Generate all internal pages based on CTAs
   */
  async generateInternalPages(businessContext, ctaButtons) {
    const pages = [];

    for (const cta of ctaButtons) {
      try {
        this.log(`Generating ${cta.pageType} page from CTA: "${cta.text}"`);
        
        const page = await this.pageAgent.generatePage(
          cta.pageType, 
          businessContext, 
          { source: cta.source, originalText: cta.text }
        );

        // Add routing information
        page.slug = `/${cta.pageType}`;
        page.navLabel = cta.text;
        page.priority = cta.priority;

        pages.push(page);

      } catch (error) {
        this.log(`Failed to generate ${cta.pageType} page: ${error.message}`, 'error');
        // Continue with other pages even if one fails
      }
    }

    return pages.sort((a, b) => a.priority - b.priority);
  }

  /**
   * Generate site navigation structure
   */
  generateSiteNavigation(homepage, internalPages) {
    const mainNav = [
      {
        label: 'Home',
        slug: '/',
        type: 'homepage',
        priority: 1
      }
    ];

    // Add internal pages to navigation
    internalPages.forEach(page => {
      if (page.type !== 'contact') { // Contact usually goes in footer or secondary nav
        mainNav.push({
          label: page.navLabel || this.getPageDisplayName(page.type),
          slug: page.slug,
          type: page.type,
          priority: page.priority
        });
      }
    });

    // Always put contact last
    const contactPage = internalPages.find(p => p.type === 'contact');
    if (contactPage) {
      mainNav.push({
        label: 'Contact',
        slug: contactPage.slug,
        type: 'contact',
        priority: 999
      });
    }

    return {
      main: mainNav.sort((a, b) => a.priority - b.priority),
      footer: this.generateFooterNavigation(internalPages),
      breadcrumbs: this.generateBreadcrumbConfig(homepage, internalPages)
    };
  }

  /**
   * Generate footer navigation
   */
  generateFooterNavigation(internalPages) {
    return [
      { label: 'Privacy Policy', slug: '/privacy', external: false },
      { label: 'Terms of Service', slug: '/terms', external: false },
      { label: 'About Us', slug: internalPages.find(p => p.type === 'about')?.slug || '/about' },
      { label: 'Contact', slug: internalPages.find(p => p.type === 'contact')?.slug || '/contact' }
    ];
  }

  /**
   * Generate breadcrumb configuration
   */
  generateBreadcrumbConfig(homepage, internalPages) {
    const config = {};
    
    internalPages.forEach(page => {
      config[page.slug] = [
        { label: 'Home', slug: '/' },
        { label: page.navLabel || this.getPageDisplayName(page.type), slug: page.slug }
      ];
    });

    return config;
  }

  /**
   * Generate website metadata
   */
  generateWebsiteMetadata(businessContext, homepage, internalPages) {
    const { business } = businessContext;

    return {
      siteName: business.name,
      siteDescription: `${business.name} - Premium ${business.type} services`,
      siteUrl: `https://${business.name.toLowerCase().replace(/\s+/g, '')}.com`,
      businessType: business.type,
      businessSubtype: business.subtype,
      totalPages: internalPages.length + 1,
      pageTypes: ['homepage', ...internalPages.map(p => p.type)],
      features: this.extractSiteFeatures(internalPages),
      socialMedia: this.generateSocialMediaConfig(business),
      seo: {
        keywords: this.generateSEOKeywords(business),
        author: business.name,
        robots: 'index,follow',
        language: 'en-US'
      }
    };
  }

  /**
   * Generate routing configuration for SPA navigation
   */
  generateRoutingConfig(homepage, internalPages) {
    const routes = [
      {
        path: '/',
        component: 'Homepage',
        data: homepage,
        exact: true
      }
    ];

    internalPages.forEach(page => {
      routes.push({
        path: page.slug,
        component: this.getPageComponent(page.type),
        data: page,
        exact: true
      });
    });

    return {
      routes,
      defaultRoute: '/',
      errorRoute: '/404'
    };
  }

  /**
   * Generate form configurations for all pages
   */
  generateFormConfigurations(internalPages) {
    const forms = {};

    internalPages.forEach(page => {
      if (page.forms && page.forms.length > 0) {
        page.forms.forEach(formType => {
          forms[formType] = {
            pageType: page.type,
            slug: page.slug,
            validation: this.generateFormValidation(formType),
            submission: this.generateFormSubmission(formType),
            successRedirect: this.getFormSuccessRedirect(formType)
          };
        });
      }
    });

    return forms;
  }

  /**
   * Generate interaction handlers for dynamic features
   */
  generateInteractionHandlers(internalPages) {
    const interactions = {};

    internalPages.forEach(page => {
      if (page.interactions && page.interactions.length > 0) {
        page.interactions.forEach(interactionType => {
          interactions[interactionType] = {
            pageType: page.type,
            slug: page.slug,
            handler: this.getInteractionHandler(interactionType),
            dependencies: this.getInteractionDependencies(interactionType)
          };
        });
      }
    });

    return interactions;
  }

  /**
   * Get page display name for navigation
   */
  getPageDisplayName(pageType) {
    const displayNames = {
      'trial': 'Free Trial',
      'reservation': 'Book Now',
      'shop': 'Shop',
      'consultation': 'Consultation',
      'portfolio': 'Portfolio',
      'contact': 'Contact',
      'about': 'About',
      'services': 'Services',
      'pricing': 'Pricing',
      'testimonials': 'Reviews',
      'blog': 'Blog'
    };

    return displayNames[pageType] || pageType.charAt(0).toUpperCase() + pageType.slice(1);
  }

  /**
   * Get React component name for page type
   */
  getPageComponent(pageType) {
    const componentMap = {
      'trial': 'TrialPage',
      'reservation': 'ReservationPage',
      'shop': 'ShopPage',
      'consultation': 'ConsultationPage',
      'portfolio': 'PortfolioPage',
      'contact': 'ContactPage',
      'about': 'AboutPage',
      'services': 'ServicesPage',
      'pricing': 'PricingPage',
      'testimonials': 'TestimonialsPage',
      'blog': 'BlogPage'
    };

    return componentMap[pageType] || 'GenericPage';
  }

  /**
   * Generate default content for homepage sections
   */
  generateDefaultHero(business) {
    return {
      headline: `Welcome to ${business.name}`,
      subheadline: business.tagline || `Premium ${business.type} services for your needs`,
      cta: {
        primary: 'Get Started',
        secondary: 'Learn More'
      }
    };
  }

  generateDefaultAbout(business) {
    return {
      headline: `About ${business.name}`,
      content: `${business.name} is a leading ${business.type} company dedicated to providing exceptional service and innovative solutions. Our team of experts works tirelessly to ensure our clients receive the best possible experience.`
    };
  }

  generateDefaultServices(business) {
    const servicesByType = {
      'software': ['Custom Development', 'System Integration', 'Technical Support'],
      'consulting': ['Strategic Planning', 'Process Optimization', 'Training Programs'],
      'marketing': ['Digital Marketing', 'Brand Strategy', 'Content Creation'],
      'design': ['Brand Design', 'Web Design', 'Print Materials']
    };

    return {
      headline: 'Our Services',
      services: (servicesByType[business.type] || ['Premium Service', 'Expert Consultation', 'Ongoing Support']).map(service => ({
        name: service,
        description: `Professional ${service.toLowerCase()} tailored to your specific needs.`
      }))
    };
  }

  generateDefaultTestimonials(business) {
    return {
      headline: 'What Our Clients Say',
      testimonials: [
        {
          text: `${business.name} exceeded our expectations. Their professional approach and attention to detail made all the difference.`,
          author: 'Sarah Johnson',
          company: 'TechCorp Industries'
        },
        {
          text: `Outstanding service and results. I highly recommend ${business.name} to anyone looking for quality ${business.type} services.`,
          author: 'Michael Chen',
          company: 'Global Solutions LLC'
        }
      ]
    };
  }

  generateDefaultContact(business) {
    return {
      headline: 'Get in Touch',
      address: `${Math.floor(Math.random() * 9999) + 100} Business Ave, Suite ${Math.floor(Math.random() * 999) + 100}`,
      phone: `(555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
      email: `info@${business.name.toLowerCase().replace(/\s+/g, '')}.com`
    };
  }

  generateDefaultFooter(business) {
    return {
      copyright: `© ${new Date().getFullYear()} ${business.name}. All rights reserved.`,
      links: ['Privacy Policy', 'Terms of Service', 'Contact Us']
    };
  }

  generateDefaultDesign(business) {
    return {
      theme: 'modern',
      primaryColor: '#2563eb',
      secondaryColor: '#64748b',
      fontFamily: 'Inter, sans-serif'
    };
  }

  generateSEOKeywords(business) {
    const baseKeywords = [business.name, business.type];
    const typeKeywords = {
      'software': ['software development', 'custom applications', 'tech solutions'],
      'consulting': ['business consulting', 'strategic planning', 'management advice'],
      'marketing': ['digital marketing', 'brand strategy', 'marketing services'],
      'design': ['graphic design', 'web design', 'creative services']
    };

    return [...baseKeywords, ...(typeKeywords[business.type] || [])].join(', ');
  }

  extractSiteFeatures(internalPages) {
    const features = ['responsive-design', 'seo-optimized'];
    
    internalPages.forEach(page => {
      if (page.forms && page.forms.length > 0) {
        features.push('contact-forms');
      }
      if (page.type === 'shop') {
        features.push('e-commerce');
      }
      if (page.type === 'reservation') {
        features.push('online-booking');
      }
      if (page.type === 'blog') {
        features.push('content-management');
      }
    });

    return [...new Set(features)]; // Remove duplicates
  }

  generateSocialMediaConfig(business) {
    const baseName = business.name.toLowerCase().replace(/\s+/g, '');
    return {
      facebook: `https://facebook.com/${baseName}`,
      twitter: `https://twitter.com/${baseName}`,
      linkedin: `https://linkedin.com/company/${baseName}`,
      instagram: `https://instagram.com/${baseName}`
    };
  }

  generateFormValidation(formType) {
    const validations = {
      'contact': ['required-email', 'required-name', 'message-length'],
      'trial': ['required-email', 'required-name', 'valid-phone'],
      'reservation': ['required-email', 'required-name', 'valid-date', 'valid-phone'],
      'consultation': ['required-email', 'required-name', 'consultation-type'],
      'newsletter': ['required-email']
    };

    return validations[formType] || ['required-email', 'required-name'];
  }

  generateFormSubmission(formType) {
    return {
      method: 'POST',
      endpoint: `/api/forms/${formType}`,
      successMessage: this.getFormSuccessMessage(formType),
      errorMessage: 'There was an error submitting your form. Please try again.'
    };
  }

  getFormSuccessMessage(formType) {
    const messages = {
      'contact': 'Thank you for your message! We\'ll get back to you within 24 hours.',
      'trial': 'Your free trial has been activated! Check your email for login details.',
      'reservation': 'Your reservation has been confirmed! You\'ll receive a confirmation email shortly.',
      'consultation': 'Your consultation has been scheduled! We\'ll send you a calendar invite.',
      'newsletter': 'Thank you for subscribing! You\'ll receive our latest updates.'
    };

    return messages[formType] || 'Thank you for your submission!';
  }

  getFormSuccessRedirect(formType) {
    const redirects = {
      'trial': '/trial/welcome',
      'reservation': '/reservation/confirmation',
      'consultation': '/consultation/confirmation'
    };

    return redirects[formType] || null;
  }

  getInteractionHandler(interactionType) {
    const handlers = {
      'form-validation': 'handleFormValidation',
      'calendar-selection': 'handleCalendarSelection',
      'product-filter': 'handleProductFilter',
      'cart-management': 'handleCartManagement',
      'portfolio-filter': 'handlePortfolioFilter',
      'testimonial-filter': 'handleTestimonialFilter'
    };

    return handlers[interactionType] || 'handleGenericInteraction';
  }

  getInteractionDependencies(interactionType) {
    const dependencies = {
      'calendar-selection': ['date-picker', 'validation'],
      'product-filter': ['search', 'sorting'],
      'cart-management': ['local-storage', 'validation'],
      'portfolio-filter': ['animation', 'lazy-loading']
    };

    return dependencies[interactionType] || [];
  }

  generateWebsiteId() {
    return 'site_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  log(message, level = 'info') {
    if (this.options.enableLogging) {
      console.log(`[CompleteWebsiteGenerator:${level.toUpperCase()}] ${message}`);
    }
  }
}

export default CompleteWebsiteGenerator;