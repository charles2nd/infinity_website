/**
 * Business Name Generator - Creates realistic, authentic business names
 * Generates industry-appropriate names that sound like real businesses
 */

class NameGenerator {
  constructor() {
    this.industryPatterns = this.initializeIndustryPatterns();
    this.geographicModifiers = this.initializeGeographicModifiers();
    this.businessSuffixes = this.initializeBusinessSuffixes();
    this.adjectives = this.initializeAdjectives();
    this.nouns = this.initializeNouns();
  }

  /**
   * Generate complete business identity including name, tagline, and positioning
   * @param {Object} config - Configuration for business identity
   * @returns {Object} Complete business identity
   */
  generateBusinessIdentity(config) {
    const { industry, location, businessType } = config;
    
    const businessName = this.generateBusinessName(config);
    const tagline = this.generateTagline(businessName, industry, businessType);
    const brandPositioning = this.generateBrandPositioning(industry, businessType);
    
    return {
      name: businessName,
      tagline,
      brandPositioning,
      brandPersonality: this.generateBrandPersonality(industry),
      targetAudience: this.generateTargetAudience(industry),
      industry,
      location,
      businessType
    };
  }

  /**
   * Generate realistic business name
   * @param {Object} config - Name generation configuration
   * @returns {string} Realistic business name
   */
  generateBusinessName(config) {
    const { industry, location, businessType } = config;
    const patterns = this.industryPatterns[industry] || this.industryPatterns.default;
    
    // Choose naming pattern based on business type
    const patternType = this.selectPatternType(businessType);
    const availablePatterns = patterns[patternType] || patterns.professional;
    
    const pattern = this.randomChoice(availablePatterns);
    
    return this.applyPattern(pattern, industry, location);
  }

  /**
   * Apply naming pattern to generate name
   * @private
   */
  applyPattern(pattern, industry, location) {
    const replacements = {
      '{adjective}': () => this.randomChoice(this.adjectives[industry] || this.adjectives.general),
      '{noun}': () => this.randomChoice(this.nouns[industry] || this.nouns.general),
      '{location}': () => this.extractLocationName(location),
      '{founder}': () => this.generateFounderName(),
      '{tech}': () => this.randomChoice(this.nouns.technology),
      '{service}': () => this.randomChoice(this.nouns[industry] || this.nouns.general),
      '{suffix}': () => this.randomChoice(this.businessSuffixes[industry] || this.businessSuffixes.general)
    };

    let name = pattern;
    
    // Replace placeholders
    Object.keys(replacements).forEach(placeholder => {
      if (name.includes(placeholder)) {
        name = name.replace(placeholder, replacements[placeholder]());
      }
    });

    return this.capitalizeWords(name);
  }

  /**
   * Generate tagline for business
   * @private
   */
  generateTagline(businessName, industry, businessType) {
    const taglines = {
      'financial-services': [
        'Your Financial Future, Secured',
        'Building Wealth, Building Trust',
        'Smart Money, Smarter Decisions',
        'Where Your Success Meets Our Expertise',
        'Navigating Your Financial Journey'
      ],
      'healthcare': [
        'Your Health, Our Priority',
        'Caring Beyond Expectations',
        'Where Healing Meets Hope',
        'Compassionate Care, Professional Excellence',
        'Health Solutions That Work'
      ],
      'technology': [
        'Innovation That Transforms',
        'Building Tomorrow, Today',
        'Where Technology Meets Purpose',
        'Powering Digital Excellence',
        'Solutions Beyond Imagination'
      ],
      'creative-agency': [
        'Where Ideas Come to Life',
        'Creating Stories That Matter',
        'Bold Ideas, Beautiful Results',
        'Creativity Without Limits',
        'Your Vision, Our Passion'
      ],
      'legal': [
        'Justice Through Excellence',
        'Your Rights, Our Mission',
        'Legal Excellence, Personal Service',
        'Protecting What Matters Most',
        'Experience You Can Trust'
      ],
      'consulting': [
        'Strategies That Deliver',
        'Your Growth, Our Expertise',
        'Solutions That Transform',
        'Excellence in Every Detail',
        'Partners in Your Success'
      ],
      'real-estate': [
        'Your Home, Our Commitment',
        'Where Dreams Find Addresses',
        'Making Moves That Matter',
        'Your Property Experts',
        'Turning Keys, Opening Doors'
      ],
      'retail': [
        'Quality You Can Trust',
        'Where Style Meets Value',
        'Your Lifestyle, Our Passion',
        'Curated for You',
        'Exceptional Every Day'
      ]
    };

    const industryTaglines = taglines[industry] || taglines.consulting;
    return this.randomChoice(industryTaglines);
  }

  /**
   * Generate brand positioning statement
   * @private
   */
  generateBrandPositioning(industry, businessType) {
    const positioningTemplates = {
      startup: [
        'A fresh approach to {industry} that puts innovation first',
        'Disrupting {industry} with cutting-edge solutions',
        'The next generation of {industry} services'
      ],
      established: [
        'A trusted leader in {industry} with proven results',
        'Delivering excellence in {industry} for over a decade',
        'Your reliable partner in {industry} success'
      ],
      enterprise: [
        'The definitive authority in {industry} solutions',
        'Setting the global standard for {industry} excellence',
        'Where enterprise meets innovation in {industry}'
      ]
    };

    const templates = positioningTemplates[businessType] || positioningTemplates.established;
    const template = this.randomChoice(templates);
    
    return template.replace('{industry}', this.humanizeIndustry(industry));
  }

  /**
   * Generate brand personality traits
   * @private
   */
  generateBrandPersonality(industry) {
    const personalities = {
      'financial-services': ['Trustworthy', 'Professional', 'Reliable', 'Analytical', 'Secure'],
      'healthcare': ['Compassionate', 'Caring', 'Professional', 'Reliable', 'Knowledgeable'],
      'technology': ['Innovative', 'Forward-thinking', 'Reliable', 'Efficient', 'Smart'],
      'creative-agency': ['Creative', 'Bold', 'Inspirational', 'Collaborative', 'Artistic'],
      'legal': ['Authoritative', 'Trustworthy', 'Professional', 'Thorough', 'Advocate'],
      'consulting': ['Expert', 'Strategic', 'Results-driven', 'Professional', 'Insightful'],
      'hospitality': ['Welcoming', 'Attentive', 'Warm', 'Service-oriented', 'Memorable'],
      'retail': ['Trendy', 'Customer-focused', 'Quality-driven', 'Accessible', 'Stylish']
    };

    return personalities[industry] || personalities.consulting;
  }

  /**
   * Generate target audience description
   * @private
   */
  generateTargetAudience(industry) {
    const audiences = {
      'financial-services': 'Individuals and businesses seeking comprehensive financial planning and investment management services',
      'healthcare': 'Patients and families looking for compassionate, high-quality medical care and wellness services',
      'technology': 'Businesses and organizations looking to leverage technology for competitive advantage and operational efficiency',
      'creative-agency': 'Brands and businesses seeking creative solutions that connect with their audience and drive engagement',
      'legal': 'Individuals and businesses requiring expert legal representation and counsel across various practice areas',
      'consulting': 'Organizations looking to optimize performance, solve complex challenges, and achieve strategic objectives',
      'hospitality': 'Travelers and event planners seeking exceptional service and memorable experiences',
      'retail': 'Style-conscious consumers looking for quality products and exceptional shopping experiences'
    };

    return audiences[industry] || audiences.consulting;
  }

  /**
   * Initialize industry-specific naming patterns
   * @private
   */
  initializeIndustryPatterns() {
    return {
      'financial-services': {
        professional: [
          '{location} Capital Partners',
          '{adjective} Wealth Management',
          '{founder} Financial Group',
          '{location} Investment Associates',
          'Prime {adjective} Financial'
        ],
        modern: [
          '{adjective} Finance Co.',
          'Vertex {service}',
          'Atlas Wealth',
          'Meridian Capital',
          'Pinnacle Advisors'
        ]
      },
      'healthcare': {
        professional: [
          '{location} Medical Center',
          '{adjective} Health Partners',
          '{location} Wellness Group',
          'Advanced {service} Associates',
          '{founder} Medical Practice'
        ],
        caring: [
          'Healing Hands {service}',
          'Compassionate Care Center',
          'Wellness First Medical',
          'Gentle Touch Healthcare',
          'Caring Hearts Clinic'
        ]
      },
      'technology': {
        innovative: [
          '{adjective} Tech Solutions',
          'Digital {noun} Labs',
          'Code & {noun}',
          'NextGen {service}',
          'Quantum {adjective} Systems'
        ],
        professional: [
          '{location} Technology Group',
          'Enterprise {service} Solutions',
          '{adjective} Software Partners',
          'Strategic Tech Advisors',
          'Advanced Systems Corp'
        ]
      },
      'creative-agency': {
        creative: [
          'Studio {adjective}',
          '{noun} & Co. Creative',
          'The {adjective} Collective',
          'Bright {noun} Agency',
          'Creative {adjective} Studios'
        ],
        professional: [
          '{location} Creative Partners',
          '{adjective} Brand Agency',
          'Strategic Creative Group',
          'Brand & {noun} Associates',
          'The Creative Consultancy'
        ]
      },
      'legal': {
        traditional: [
          '{founder} & Associates',
          '{location} Law Group',
          '{adjective} Legal Partners',
          'The {founder} Law Firm',
          '{location} Legal Associates'
        ],
        modern: [
          'Justice {adjective} Law',
          'Legal Edge Partners',
          'The Law Collective',
          'Modern Legal Solutions',
          'Progressive Law Group'
        ]
      },
      'consulting': {
        professional: [
          '{location} Strategy Group',
          '{adjective} Consulting Partners',
          'Strategic {noun} Advisors',
          '{founder} & Associates',
          'Excellence Consulting Group'
        ],
        modern: [
          'Catalyst {service}',
          'Transform Consulting',
          'Strategic Edge Partners',
          'The Growth Collective',
          'Innovation Advisors'
        ]
      },
      default: {
        professional: [
          '{location} {service} Group',
          '{adjective} {service} Partners',
          '{founder} & Associates',
          'Professional {service} Solutions',
          '{location} Business Services'
        ]
      }
    };
  }

  /**
   * Initialize geographic modifiers
   * @private
   */
  initializeGeographicModifiers() {
    return {
      'United States': ['Metro', 'City', 'Regional', 'National', 'Premier'],
      'Canada': ['Maple', 'Northern', 'Canadian', 'True North', 'Great Lakes'],
      'United Kingdom': ['Royal', 'Crown', 'Thames', 'London', 'British'],
      'Australia': ['Southern Cross', 'Harbour', 'Outback', 'Sydney', 'Melbourne']
    };
  }

  /**
   * Initialize business suffixes
   * @private
   */
  initializeBusinessSuffixes() {
    return {
      'financial-services': ['Capital', 'Wealth', 'Advisors', 'Financial', 'Investments'],
      'healthcare': ['Medical', 'Health', 'Wellness', 'Care', 'Clinic'],
      'technology': ['Tech', 'Systems', 'Solutions', 'Labs', 'Digital'],
      'legal': ['Law', 'Legal', 'Associates', 'Partners', 'Counsel'],
      'consulting': ['Consulting', 'Advisors', 'Partners', 'Group', 'Associates'],
      general: ['Group', 'Associates', 'Partners', 'Solutions', 'Services']
    };
  }

  /**
   * Initialize adjectives by industry
   * @private
   */
  initializeAdjectives() {
    return {
      'financial-services': ['Strategic', 'Premier', 'Elite', 'Trusted', 'Professional', 'Excellence', 'Prime'],
      'healthcare': ['Advanced', 'Comprehensive', 'Caring', 'Premier', 'Complete', 'Integrated', 'Compassionate'],
      'technology': ['Advanced', 'Smart', 'Digital', 'Innovative', 'Next-Gen', 'Quantum', 'Intelligent'],
      'creative-agency': ['Bold', 'Bright', 'Creative', 'Dynamic', 'Fresh', 'Vivid', 'Artistic'],
      'legal': ['Premier', 'Excellence', 'Strategic', 'Professional', 'Trusted', 'Elite', 'Justice'],
      'consulting': ['Strategic', 'Elite', 'Premier', 'Excellence', 'Advanced', 'Professional', 'Growth'],
      general: ['Premier', 'Elite', 'Professional', 'Strategic', 'Advanced', 'Excellence', 'Quality']
    };
  }

  /**
   * Initialize nouns by industry
   * @private
   */
  initializeNouns() {
    return {
      'financial-services': ['Capital', 'Wealth', 'Investments', 'Assets', 'Portfolio', 'Treasury', 'Finance'],
      'healthcare': ['Health', 'Wellness', 'Care', 'Medical', 'Healing', 'Recovery', 'Life'],
      'technology': ['Systems', 'Solutions', 'Digital', 'Code', 'Data', 'Cloud', 'Innovation'],
      'creative-agency': ['Design', 'Brand', 'Creative', 'Studio', 'Vision', 'Art', 'Media'],
      'legal': ['Justice', 'Legal', 'Rights', 'Counsel', 'Advocacy', 'Law', 'Defense'],
      'consulting': ['Strategy', 'Growth', 'Solutions', 'Performance', 'Excellence', 'Success', 'Results'],
      general: ['Solutions', 'Services', 'Group', 'Partners', 'Associates', 'Excellence', 'Professional']
    };
  }

  /**
   * Utility methods
   * @private
   */
  randomChoice(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  selectPatternType(businessType) {
    const typeMap = {
      startup: 'modern',
      established: 'professional',
      enterprise: 'professional',
      boutique: 'creative',
      local: 'traditional'
    };
    
    return typeMap[businessType] || 'professional';
  }

  extractLocationName(location) {
    // Extract city or region from location string
    const locationMap = {
      'United States': ['Metro', 'Summit', 'Capitol', 'Harbor', 'Valley'],
      'New York': ['Manhattan', 'Brooklyn', 'Queens', 'Empire', 'Hudson'],
      'California': ['Golden State', 'Pacific', 'Silicon', 'Coastal', 'Sunset'],
      'Texas': ['Lone Star', 'Dallas', 'Houston', 'Austin', 'Hill Country'],
      'Florida': ['Sunshine', 'Miami', 'Tampa', 'Orlando', 'Coastal']
    };
    
    const options = locationMap[location] || locationMap['United States'];
    return this.randomChoice(options);
  }

  generateFounderName() {
    const firstNames = ['Anderson', 'Mitchell', 'Parker', 'Sterling', 'Harrison', 'Bradford', 'Wellington'];
    const lastNames = ['& Associates', '& Partners', '& Co.', 'Group', 'Associates'];
    
    return this.randomChoice(firstNames) + ' ' + this.randomChoice(lastNames);
  }

  capitalizeWords(str) {
    return str.replace(/\b\w/g, l => l.toUpperCase());
  }

  humanizeIndustry(industry) {
    const humanized = {
      'financial-services': 'financial services',
      'creative-agency': 'creative services',
      'real-estate': 'real estate',
      'fitness-wellness': 'fitness and wellness'
    };
    
    return humanized[industry] || industry.replace('-', ' ');
  }
}

module.exports = NameGenerator;