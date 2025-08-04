/**
 * Content Generation Agent - Main Controller
 * Produces realistic, authentic business content
 */

const NameGenerator = require('./business-names/name-generator');
const CopyGenerator = require('./copy-templates/copy-generator');
const CatalogGenerator = require('./product-catalogs/catalog-generator');
const TestimonialGenerator = require('./testimonials/testimonial-generator');
const TeamGenerator = require('./team-profiles/team-generator');

class ContentGenerationAgent {
  constructor() {
    this.nameGenerator = new NameGenerator();
    this.copyGenerator = new CopyGenerator();
    this.catalogGenerator = new CatalogGenerator();
    this.testimonialGenerator = new TestimonialGenerator();
    this.teamGenerator = new TeamGenerator();
  }

  /**
   * Generate complete business identity with realistic content
   * @param {Object} config - Business generation configuration
   * @param {string} config.industry - Industry type
   * @param {string} config.location - Geographic location
   * @param {string} config.businessType - Type of business (startup, established, enterprise)
   * @param {string} config.tone - Brand tone (professional, casual, creative, luxury)
   * @returns {Object} Complete business content package
   */
  generateBusiness(config) {
    const {
      industry,
      location = 'United States',
      businessType = 'established',
      tone = 'professional'
    } = config;

    // Generate business identity
    const businessIdentity = this.nameGenerator.generateBusinessIdentity({
      industry,
      location,
      businessType
    });

    // Generate copy and messaging
    const copyContent = this.copyGenerator.generateCopySet({
      industry,
      businessName: businessIdentity.name,
      tone,
      businessType
    });

    // Generate product/service catalog
    const catalog = this.catalogGenerator.generateCatalog({
      industry,
      businessType,
      tone
    });

    // Generate team profiles
    const team = this.teamGenerator.generateTeam({
      industry,
      businessSize: this.determineBusinessSize(businessType),
      location
    });

    // Generate testimonials
    const testimonials = this.testimonialGenerator.generateTestimonials({
      industry,
      businessName: businessIdentity.name,
      services: catalog.services || catalog.products
    });

    return {
      identity: businessIdentity,
      copy: copyContent,
      catalog,
      team,
      testimonials,
      metadata: {
        industry,
        location,
        businessType,
        tone,
        generatedAt: new Date().toISOString()
      }
    };
  }

  /**
   * Generate specific content type
   * @param {string} contentType - Type of content to generate
   * @param {Object} config - Configuration for content generation
   * @returns {Object} Generated content
   */
  generateContent(contentType, config) {
    switch (contentType) {
      case 'businessName':
        return this.nameGenerator.generateBusinessIdentity(config);
      
      case 'copy':
        return this.copyGenerator.generateCopySet(config);
      
      case 'catalog':
        return this.catalogGenerator.generateCatalog(config);
      
      case 'testimonials':
        return this.testimonialGenerator.generateTestimonials(config);
      
      case 'team':
        return this.teamGenerator.generateTeam(config);
      
      default:
        throw new Error(`Unknown content type: ${contentType}`);
    }
  }

  /**
   * Generate content variations for A/B testing
   * @param {string} contentType - Type of content to vary
   * @param {Object} config - Base configuration
   * @param {number} variations - Number of variations to generate
   * @returns {Array} Array of content variations
   */
  generateVariations(contentType, config, variations = 3) {
    const results = [];
    
    for (let i = 0; i < variations; i++) {
      // Add variation seed to ensure different results
      const variationConfig = {
        ...config,
        variationSeed: i,
        tone: this.varyTone(config.tone, i)
      };
      
      results.push(this.generateContent(contentType, variationConfig));
    }
    
    return results;
  }

  /**
   * Generate industry-specific content bundle
   * @param {string} industry - Target industry
   * @param {Object} options - Additional options
   * @returns {Object} Industry-specific content package
   */
  generateIndustryBundle(industry, options = {}) {
    const industryConfig = {
      industry,
      location: options.location || 'United States',
      businessType: options.businessType || 'established',
      tone: options.tone || this.getDefaultToneForIndustry(industry)
    };

    return this.generateBusiness(industryConfig);
  }

  /**
   * Determine business size based on type
   * @private
   */
  determineBusinessSize(businessType) {
    const sizeMap = {
      startup: 'small',
      established: 'medium',
      enterprise: 'large',
      local: 'small',
      boutique: 'small'
    };
    
    return sizeMap[businessType] || 'medium';
  }

  /**
   * Vary tone for A/B testing
   * @private
   */
  varyTone(baseTone, variation) {
    const toneVariations = {
      professional: ['professional', 'authoritative', 'trustworthy'],
      casual: ['casual', 'friendly', 'approachable'],
      creative: ['creative', 'innovative', 'bold'],
      luxury: ['luxury', 'premium', 'exclusive']
    };
    
    const variations = toneVariations[baseTone] || [baseTone];
    return variations[variation % variations.length];
  }

  /**
   * Get default tone for industry
   * @private
   */
  getDefaultToneForIndustry(industry) {
    const industryTones = {
      'financial-services': 'professional',
      'healthcare': 'professional',
      'legal': 'authoritative',
      'technology': 'innovative',
      'creative-agency': 'creative',
      'hospitality': 'friendly',
      'luxury-goods': 'luxury',
      'retail': 'casual',
      'consulting': 'professional',
      'real-estate': 'trustworthy'
    };
    
    return industryTones[industry] || 'professional';
  }

  /**
   * Get supported industries
   * @returns {Array} List of supported industry types
   */
  getSupportedIndustries() {
    return [
      'financial-services',
      'healthcare',
      'legal',
      'technology',
      'creative-agency',
      'hospitality',
      'luxury-goods',
      'retail',
      'consulting',
      'real-estate',
      'fitness-wellness',
      'education',
      'automotive',
      'construction',
      'manufacturing'
    ];
  }

  /**
   * Validate configuration
   * @private
   */
  validateConfig(config) {
    const required = ['industry'];
    const missing = required.filter(field => !config[field]);
    
    if (missing.length > 0) {
      throw new Error(`Missing required fields: ${missing.join(', ')}`);
    }
    
    if (!this.getSupportedIndustries().includes(config.industry)) {
      throw new Error(`Unsupported industry: ${config.industry}`);
    }
    
    return true;
  }
}

module.exports = ContentGenerationAgent;