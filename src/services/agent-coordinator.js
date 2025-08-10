/**
 * Agent Coordinator - Orchestrates all agents to generate realistic websites
 * Coordinates the Design, Content, UI Details, and Classifier agents
 */

import { DesignAgent } from '../agents/design-agent/index.js';
import ContentAgent from '../agents/content-agent/index.js';
import UIDetailsAgent from '../agents/ui-details-agent/index.js';
import ClassifierAgent from '../agents/classifier-agent/index.js';

class AgentCoordinator {
  constructor(options = {}) {
    this.options = {
      enableLogging: options.enableLogging || false,
      performanceMode: options.performanceMode || 'balanced', // 'fast', 'balanced', 'quality'
      cacheEnabled: options.cacheEnabled || true,
      maxCacheSize: options.maxCacheSize || 100,
      ...options
    };

    // Initialize agents
    this.designAgent = new DesignAgent();
    this.contentAgent = new ContentAgent();
    this.uiDetailsAgent = new UIDetailsAgent();
    this.classifierAgent = new ClassifierAgent();

    // Cache for generated websites
    this.websiteCache = new Map();
    
    // Performance tracking
    this.metrics = {
      totalGenerated: 0,
      averageGenerationTime: 0,
      cacheHitRate: 0,
      userSatisfaction: []
    };

    this.log('Agent Coordinator initialized');
  }

  /**
   * Generate a complete website using all agents
   * @param {Object} context - Generation context
   * @returns {Object} Complete website data
   */
  async generateWebsite(context = {}) {
    const startTime = performance.now();
    const requestId = this.generateRequestId();
    
    this.log(`Starting website generation`, { requestId, context });

    try {
      // Step 1: Classify what type of website to generate
      const classification = await this.classifierAgent.classifyNext(context);
      this.log(`Classification complete`, { requestId, classification });

      // Check cache first
      const cacheKey = this.generateCacheKey(classification);
      if (this.options.cacheEnabled && this.websiteCache.has(cacheKey)) {
        const cachedWebsite = this.websiteCache.get(cacheKey);
        this.updateMetrics(startTime, true);
        this.log(`Cache hit`, { requestId, cacheKey });
        return this.enhanceWithUIDetails(cachedWebsite);
      }

      // Step 2: Generate design, content, and UI details in parallel
      const [design, content, uiDetails] = await Promise.all([
        this.designAgent.generateWebsiteDesign(classification.businessType, {
          subtype: classification.subtype,
          complexity: classification.complexity,
          layout: classification.suggestedLayout,
          ...context
        }),
        this.contentAgent.generateBusinessContent(classification.businessType, {
          subtype: classification.subtype,
          tone: classification.suggestedTone,
          size: classification.businessSize,
          ...context
        }),
        this.uiDetailsAgent.generateUIEnhancements(classification.businessType, {
          interactionLevel: classification.interactionLevel,
          animationStyle: classification.animationStyle,
          ...context
        })
      ]);

      this.log(`All agents completed`, { requestId });

      // Step 3: Integrate all components into final website
      const website = await this.integrateComponents({
        requestId,
        classification,
        design,
        content,
        uiDetails,
        context
      });

      // Step 4: Quality assurance check
      const qualityCheck = await this.performQualityCheck(website);
      if (!qualityCheck.passed) {
        this.log(`Quality check failed, regenerating`, { requestId, issues: qualityCheck.issues });
        // Recursive call with quality feedback
        return this.generateWebsite({
          ...context,
          qualityFeedback: qualityCheck.feedback,
          retryCount: (context.retryCount || 0) + 1
        });
      }

      // Step 5: Cache the result
      if (this.options.cacheEnabled) {
        this.cacheWebsite(cacheKey, website);
      }

      // Step 6: Update metrics and return
      this.updateMetrics(startTime, false);
      this.classifierAgent.recordGeneration(classification, website);
      
      this.log(`Website generation complete`, { requestId, generationTime: performance.now() - startTime });
      
      return website;

    } catch (error) {
      this.log(`Website generation failed`, { requestId, error: error.message });
      throw new Error(`Website generation failed: ${error.message}`);
    }
  }

  /**
   * Integrate all agent outputs into a cohesive website
   */
  async integrateComponents({ requestId, classification, design, content, uiDetails, context }) {
    this.log(`Integrating components`, { requestId });

    const website = {
      id: requestId,
      timestamp: Date.now(),
      
      // Metadata
      metadata: {
        businessType: classification.businessType,
        subtype: classification.subtype,
        generatedBy: 'agent-coordinator',
        version: '1.0.0',
        classification
      },

      // Business information
      business: {
        name: content.businessName,
        tagline: content.tagline,
        description: content.description,
        industry: classification.businessType,
        size: classification.businessSize,
        established: content.established,
        location: content.location
      },

      // Design system
      design: {
        layout: design.layout,
        colorScheme: design.colorScheme,
        typography: design.typography,
        components: design.components,
        breakpoints: design.breakpoints,
        customCSS: design.customCSS
      },

      // Content sections
      content: {
        hero: this.integrateHeroSection(design, content, uiDetails),
        about: this.integrateAboutSection(design, content, uiDetails),
        services: this.integrateServicesSection(design, content, uiDetails),
        team: this.integrateTeamSection(design, content, uiDetails),
        testimonials: this.integrateTestimonialsSection(design, content, uiDetails),
        contact: this.integrateContactSection(design, content, uiDetails),
        footer: this.integrateFooterSection(design, content, uiDetails)
      },

      // Navigation and structure
      navigation: {
        main: content.navigation.main,
        footer: content.navigation.footer,
        breadcrumbs: content.navigation.breadcrumbs,
        cta: content.navigation.cta
      },

      // UI enhancements
      interactions: {
        animations: uiDetails.animations,
        microInteractions: uiDetails.microInteractions,
        mobileOptimizations: uiDetails.mobileOptimizations,
        accessibilityFeatures: uiDetails.accessibilityFeatures
      },

      // Performance data
      performance: {
        estimatedLoadTime: this.calculateEstimatedLoadTime(design, content, uiDetails),
        optimizations: uiDetails.performanceOptimizations,
        cacheability: this.calculateCacheability(design, content)
      },

      // SEO and meta information
      seo: {
        title: content.seo.title,
        description: content.seo.description,
        keywords: content.seo.keywords,
        ogTags: content.seo.ogTags,
        structuredData: content.seo.structuredData
      }
    };

    return website;
  }

  /**
   * Integrate hero section with design, content, and UI details
   */
  integrateHeroSection(design, content, uiDetails) {
    return {
      type: 'hero',
      layout: design.layout.hero,
      content: {
        headline: content.hero.headline,
        subheadline: content.hero.subheadline,
        cta: content.hero.cta,
        backgroundImage: content.hero.backgroundImage,
        features: content.hero.features
      },
      styling: design.components.hero,
      interactions: uiDetails.sections.hero,
      html: this.generateHeroHTML(design.components.hero, content.hero, uiDetails.sections.hero)
    };
  }

  /**
   * Integrate about section
   */
  integrateAboutSection(design, content, uiDetails) {
    return {
      type: 'about',
      layout: design.layout.about,
      content: {
        title: content.about.title,
        description: content.about.description,
        story: content.about.story,
        values: content.about.values,
        achievements: content.about.achievements
      },
      styling: design.components.about,
      interactions: uiDetails.sections.about,
      html: this.generateAboutHTML(design.components.about, content.about, uiDetails.sections.about)
    };
  }

  /**
   * Integrate services section
   */
  integrateServicesSection(design, content, uiDetails) {
    return {
      type: 'services',
      layout: design.layout.services,
      content: {
        title: content.services.title,
        subtitle: content.services.subtitle,
        services: content.services.items,
        packages: content.services.packages
      },
      styling: design.components.services,
      interactions: uiDetails.sections.services,
      html: this.generateServicesHTML(design.components.services, content.services, uiDetails.sections.services)
    };
  }

  /**
   * Integrate team section
   */
  integrateTeamSection(design, content, uiDetails) {
    return {
      type: 'team',
      layout: design.layout.team,
      content: {
        title: content.team.title,
        subtitle: content.team.subtitle,
        members: content.team.members
      },
      styling: design.components.team,
      interactions: uiDetails.sections.team,
      html: this.generateTeamHTML(design.components.team, content.team, uiDetails.sections.team)
    };
  }

  /**
   * Integrate testimonials section
   */
  integrateTestimonialsSection(design, content, uiDetails) {
    return {
      type: 'testimonials',
      layout: design.layout.testimonials,
      content: {
        title: content.testimonials.title,
        testimonials: content.testimonials.items,
        caseStudies: content.testimonials.caseStudies
      },
      styling: design.components.testimonials,
      interactions: uiDetails.sections.testimonials,
      html: this.generateTestimonialsHTML(design.components.testimonials, content.testimonials, uiDetails.sections.testimonials)
    };
  }

  /**
   * Integrate contact section
   */
  integrateContactSection(design, content, uiDetails) {
    return {
      type: 'contact',
      layout: design.layout.contact,
      content: {
        title: content.contact.title,
        subtitle: content.contact.subtitle,
        contactInfo: content.contact.info,
        form: content.contact.form,
        locations: content.contact.locations
      },
      styling: design.components.contact,
      interactions: uiDetails.sections.contact,
      html: this.generateContactHTML(design.components.contact, content.contact, uiDetails.sections.contact)
    };
  }

  /**
   * Integrate footer section
   */
  integrateFooterSection(design, content, uiDetails) {
    return {
      type: 'footer',
      layout: design.layout.footer,
      content: {
        businessInfo: content.footer.businessInfo,
        links: content.footer.links,
        social: content.footer.social,
        legal: content.footer.legal,
        newsletter: content.footer.newsletter
      },
      styling: design.components.footer,
      interactions: uiDetails.sections.footer,
      html: this.generateFooterHTML(design.components.footer, content.footer, uiDetails.sections.footer)
    };
  }

  /**
   * Generate hero section HTML
   */
  generateHeroHTML(styling, content, interactions) {
    const ctaButton = interactions.ctaAnimation ? 
      `<button class="${styling.cta.classes} ${interactions.ctaAnimation.classes}" ${interactions.ctaAnimation.attributes}>
        ${content.cta.text}
      </button>` :
      `<button class="${styling.cta.classes}">${content.cta.text}</button>`;

    return `
      <section class="${styling.container.classes}" ${interactions.containerAnimation?.attributes || ''}>
        <div class="${styling.content.classes}">
          <h1 class="${styling.headline.classes}" ${interactions.headlineAnimation?.attributes || ''}>
            ${content.headline}
          </h1>
          <p class="${styling.subheadline.classes}" ${interactions.subheadlineAnimation?.attributes || ''}>
            ${content.subheadline}
          </p>
          ${ctaButton}
          ${content.features ? this.generateFeaturesList(styling.features, content.features, interactions.featuresAnimation) : ''}
        </div>
        ${content.backgroundImage ? `<div class="${styling.background.classes}" style="background-image: url(${content.backgroundImage})"></div>` : ''}
      </section>
    `;
  }

  /**
   * Generate about section HTML
   */
  generateAboutHTML(styling, content, interactions) {
    return `
      <section class="${styling.container.classes}">
        <div class="${styling.content.classes}">
          <h2 class="${styling.title.classes}">${content.title}</h2>
          <p class="${styling.description.classes}">${content.description}</p>
          ${content.story ? `<div class="${styling.story.classes}">${content.story}</div>` : ''}
          ${content.values ? this.generateValuesList(styling.values, content.values) : ''}
          ${content.achievements ? this.generateAchievementsList(styling.achievements, content.achievements) : ''}
        </div>
      </section>
    `;
  }

  /**
   * Generate services section HTML
   */
  generateServicesHTML(styling, content, interactions) {
    const servicesHTML = content.services.map(service => `
      <div class="${styling.serviceCard.classes}" ${interactions.cardHover?.attributes || ''}>
        <h3 class="${styling.serviceTitle.classes}">${service.name}</h3>
        <p class="${styling.serviceDescription.classes}">${service.description}</p>
        ${service.price ? `<div class="${styling.servicePrice.classes}">Starting at ${service.price}</div>` : ''}
        <button class="${styling.serviceButton.classes}">Learn More</button>
      </div>
    `).join('');

    return `
      <section class="${styling.container.classes}">
        <div class="${styling.content.classes}">
          <h2 class="${styling.title.classes}">${content.title}</h2>
          ${content.subtitle ? `<p class="${styling.subtitle.classes}">${content.subtitle}</p>` : ''}
          <div class="${styling.servicesGrid.classes}">
            ${servicesHTML}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Generate team section HTML
   */
  generateTeamHTML(styling, content, interactions) {
    const teamHTML = content.members.map(member => `
      <div class="${styling.memberCard.classes}" ${interactions.memberHover?.attributes || ''}>
        <img src="${member.photo}" alt="${member.name}" class="${styling.memberPhoto.classes}">
        <h3 class="${styling.memberName.classes}">${member.name}</h3>
        <p class="${styling.memberRole.classes}">${member.role}</p>
        <p class="${styling.memberBio.classes}">${member.bio}</p>
      </div>
    `).join('');

    return `
      <section class="${styling.container.classes}">
        <div class="${styling.content.classes}">
          <h2 class="${styling.title.classes}">${content.title}</h2>
          ${content.subtitle ? `<p class="${styling.subtitle.classes}">${content.subtitle}</p>` : ''}
          <div class="${styling.teamGrid.classes}">
            ${teamHTML}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Generate testimonials section HTML
   */
  generateTestimonialsHTML(styling, content, interactions) {
    const testimonialsHTML = content.testimonials.map(testimonial => `
      <div class="${styling.testimonialCard.classes}">
        <blockquote class="${styling.testimonialQuote.classes}">
          "${testimonial.quote}"
        </blockquote>
        <div class="${styling.testimonialAuthor.classes}">
          <strong>${testimonial.author}</strong>
          <span class="${styling.testimonialCompany.classes}">${testimonial.company}</span>
        </div>
      </div>
    `).join('');

    return `
      <section class="${styling.container.classes}">
        <div class="${styling.content.classes}">
          <h2 class="${styling.title.classes}">${content.title}</h2>
          <div class="${styling.testimonialsGrid.classes}">
            ${testimonialsHTML}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Generate contact section HTML
   */
  generateContactHTML(styling, content, interactions) {
    const formHTML = `
      <form class="${styling.form.classes}" ${interactions.formValidation?.attributes || ''}>
        <input type="text" placeholder="Your Name" class="${styling.input.classes}" required>
        <input type="email" placeholder="Your Email" class="${styling.input.classes}" required>
        <textarea placeholder="Your Message" class="${styling.textarea.classes}" required></textarea>
        <button type="submit" class="${styling.submitButton.classes}">Send Message</button>
      </form>
    `;

    return `
      <section class="${styling.container.classes}">
        <div class="${styling.content.classes}">
          <h2 class="${styling.title.classes}">${content.title}</h2>
          ${content.subtitle ? `<p class="${styling.subtitle.classes}">${content.subtitle}</p>` : ''}
          <div class="${styling.contactGrid.classes}">
            <div class="${styling.contactInfo.classes}">
              <div class="${styling.contactItem.classes}">
                <strong>Phone:</strong> ${content.contactInfo.phone}
              </div>
              <div class="${styling.contactItem.classes}">
                <strong>Email:</strong> ${content.contactInfo.email}
              </div>
              <div class="${styling.contactItem.classes}">
                <strong>Address:</strong> ${content.contactInfo.address}
              </div>
            </div>
            <div class="${styling.formContainer.classes}">
              ${formHTML}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Generate footer section HTML
   */
  generateFooterHTML(styling, content, interactions) {
    const linksHTML = Object.entries(content.links).map(([category, links]) => `
      <div class="${styling.linkColumn.classes}">
        <h4 class="${styling.linkTitle.classes}">${category}</h4>
        <ul class="${styling.linkList.classes}">
          ${links.map(link => `<li><a href="${link.url}" class="${styling.link.classes}">${link.text}</a></li>`).join('')}
        </ul>
      </div>
    `).join('');

    return `
      <footer class="${styling.container.classes}">
        <div class="${styling.content.classes}">
          <div class="${styling.footerGrid.classes}">
            <div class="${styling.businessInfo.classes}">
              <h3 class="${styling.businessName.classes}">${content.businessInfo.name}</h3>
              <p class="${styling.businessDescription.classes}">${content.businessInfo.description}</p>
            </div>
            ${linksHTML}
          </div>
          <div class="${styling.bottomBar.classes}">
            <p class="${styling.copyright.classes}">${content.legal.copyright}</p>
            <div class="${styling.legalLinks.classes}">
              ${content.legal.links.map(link => `<a href="${link.url}" class="${styling.legalLink.classes}">${link.text}</a>`).join('')}
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  /**
   * Perform quality assurance check on generated website
   */
  async performQualityCheck(website) {
    const issues = [];
    const feedback = {};

    // Check content completeness
    if (!website.business.name || website.business.name.length < 2) {
      issues.push('Business name too short or missing');
    }

    // Check design consistency
    if (!website.design.colorScheme || !website.design.typography) {
      issues.push('Incomplete design system');
    }

    // Check content quality
    const sections = Object.keys(website.content);
    const emptySections = sections.filter(section => 
      !website.content[section] || 
      (website.content[section].html && website.content[section].html.length < 50)
    );
    
    if (emptySections.length > sections.length * 0.3) {
      issues.push('Too many empty or incomplete sections');
      feedback.sectionsToImprove = emptySections;
    }

    // Check performance estimates
    if (website.performance.estimatedLoadTime > 5000) {
      issues.push('Estimated load time too high');
      feedback.optimizationNeeded = true;
    }

    return {
      passed: issues.length === 0,
      issues,
      feedback,
      score: Math.max(0, 100 - (issues.length * 20))
    };
  }

  /**
   * Enhance website with UI details after cache retrieval
   */
  enhanceWithUIDetails(website) {
    // Apply fresh UI interactions to cached content
    return {
      ...website,
      interactions: {
        ...website.interactions,
        timestamp: Date.now(),
        enhanced: true
      }
    };
  }

  /**
   * Generate cache key for website
   */
  generateCacheKey(classification) {
    return `${classification.businessType}_${classification.subtype}_${classification.complexity}`;
  }

  /**
   * Cache website result
   */
  cacheWebsite(key, website) {
    if (this.websiteCache.size >= this.options.maxCacheSize) {
      // Remove oldest entry
      const firstKey = this.websiteCache.keys().next().value;
      this.websiteCache.delete(firstKey);
    }
    
    this.websiteCache.set(key, {
      ...website,
      cached: true,
      cacheTime: Date.now()
    });
  }

  /**
   * Calculate estimated load time
   */
  calculateEstimatedLoadTime(design, content, uiDetails) {
    let estimatedTime = 500; // Base time
    
    // Add time for complex designs
    if (design.complexity === 'high') estimatedTime += 1000;
    
    // Add time for rich content
    const contentComplexity = Object.keys(content).length;
    estimatedTime += contentComplexity * 100;
    
    // Add time for animations
    if (uiDetails.animations && uiDetails.animations.length > 5) {
      estimatedTime += 500;
    }
    
    return estimatedTime;
  }

  /**
   * Calculate cacheability score
   */
  calculateCacheability(design, content) {
    let score = 100;
    
    // Dynamic content reduces cacheability
    if (content.dynamic && content.dynamic.length > 0) {
      score -= content.dynamic.length * 10;
    }
    
    // Complex designs are less cacheable
    if (design.complexity === 'high') score -= 20;
    
    return Math.max(0, score);
  }

  /**
   * Update performance metrics
   */
  updateMetrics(startTime, cacheHit) {
    const generationTime = performance.now() - startTime;
    this.metrics.totalGenerated++;
    
    // Update average generation time
    this.metrics.averageGenerationTime = (
      (this.metrics.averageGenerationTime * (this.metrics.totalGenerated - 1)) + generationTime
    ) / this.metrics.totalGenerated;
    
    // Update cache hit rate
    if (cacheHit) {
      this.metrics.cacheHitRate = (this.metrics.cacheHitRate * (this.metrics.totalGenerated - 1) + 100) / this.metrics.totalGenerated;
    } else {
      this.metrics.cacheHitRate = (this.metrics.cacheHitRate * (this.metrics.totalGenerated - 1)) / this.metrics.totalGenerated;
    }
  }

  /**
   * Generate unique request ID
   */
  generateRequestId() {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Generate features list HTML
   */
  generateFeaturesList(styling, features, animation) {
    if (!features || features.length === 0) return '';
    
    const featuresHTML = features.map(feature => `
      <li class="${styling.featureItem.classes}">${feature}</li>
    `).join('');
    
    return `
      <ul class="${styling.featuresList.classes}" ${animation?.attributes || ''}>
        ${featuresHTML}
      </ul>
    `;
  }

  /**
   * Generate values list HTML
   */
  generateValuesList(styling, values) {
    if (!values || values.length === 0) return '';
    
    const valuesHTML = values.map(value => `
      <div class="${styling.valueItem.classes}">
        <h4 class="${styling.valueTitle.classes}">${value.title}</h4>
        <p class="${styling.valueDescription.classes}">${value.description}</p>
      </div>
    `).join('');
    
    return `
      <div class="${styling.valuesContainer.classes}">
        <h3 class="${styling.valuesTitle.classes}">Our Values</h3>
        <div class="${styling.valuesGrid.classes}">
          ${valuesHTML}
        </div>
      </div>
    `;
  }

  /**
   * Generate achievements list HTML
   */
  generateAchievementsList(styling, achievements) {
    if (!achievements || achievements.length === 0) return '';
    
    const achievementsHTML = achievements.map(achievement => `
      <div class="${styling.achievementItem.classes}">
        <div class="${styling.achievementNumber.classes}">${achievement.number}</div>
        <div class="${styling.achievementLabel.classes}">${achievement.label}</div>
      </div>
    `).join('');
    
    return `
      <div class="${styling.achievementsContainer.classes}">
        <div class="${styling.achievementsGrid.classes}">
          ${achievementsHTML}
        </div>
      </div>
    `;
  }

  /**
   * Get current performance metrics
   */
  getMetrics() {
    return { ...this.metrics };
  }

  /**
   * Reset cache
   */
  clearCache() {
    this.websiteCache.clear();
    this.log('Cache cleared');
  }

  /**
   * Logging utility
   */
  log(message, data = {}) {
    if (this.options.enableLogging) {
      console.log(`[AgentCoordinator] ${message}`, data);
    }
  }
}

export default AgentCoordinator;