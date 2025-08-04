/**
 * Catalog Generator - Creates realistic product/service catalogs with proper pricing
 * Generates industry-appropriate offerings with authentic pricing structures
 */

class CatalogGenerator {
  constructor() {
    this.industryServices = this.initializeIndustryServices();
    this.pricingStructures = this.initializePricingStructures();
    this.serviceDescriptions = this.initializeServiceDescriptions();
    this.packageTiers = this.initializePackageTiers();
  }

  /**
   * Generate complete catalog for a business
   * @param {Object} config - Catalog generation configuration
   * @returns {Object} Complete service/product catalog
   */
  generateCatalog(config) {
    const { industry, businessType, tone } = config;
    
    const isServiceBusiness = this.isServiceIndustry(industry);
    
    if (isServiceBusiness) {
      return this.generateServiceCatalog(config);
    } else {
      return this.generateProductCatalog(config);
    }
  }

  /**
   * Generate service catalog
   * @private
   */
  generateServiceCatalog(config) {
    const { industry, businessType, tone } = config;
    
    const services = this.getIndustryServices(industry, businessType);
    const packages = this.generateServicePackages(industry, businessType);
    
    return {
      type: 'services',
      services: services.map(service => ({
        ...service,
        pricing: this.generateServicePricing(service, industry, businessType)
      })),
      packages: packages,
      addOns: this.generateAddOnServices(industry),
      pricingModel: this.getPricingModel(industry, businessType),
      consultationInfo: this.generateConsultationInfo(industry)
    };
  }

  /**
   * Generate product catalog
   * @private
   */
  generateProductCatalog(config) {
    const { industry, businessType, tone } = config;
    
    const products = this.getIndustryProducts(industry, businessType);
    const categories = this.generateProductCategories(industry);
    
    return {
      type: 'products',
      categories: categories,
      products: products.map(product => ({
        ...product,
        pricing: this.generateProductPricing(product, industry, businessType)
      })),
      bundles: this.generateProductBundles(industry, businessType),
      shippingInfo: this.generateShippingInfo(businessType),
      warrantyInfo: this.generateWarrantyInfo(industry)
    };
  }

  /**
   * Get industry-specific services
   * @private
   */
  getIndustryServices(industry, businessType) {
    const allServices = this.industryServices[industry] || this.industryServices.consulting;
    
    // Filter services based on business type
    const serviceCount = this.getServiceCount(businessType);
    return this.shuffleArray([...allServices]).slice(0, serviceCount);
  }

  /**
   * Generate service packages/tiers
   * @private
   */
  generateServicePackages(industry, businessType) {
    const tierNames = this.packageTiers[industry] || this.packageTiers.default;
    const basePricing = this.getBasePricing(industry, businessType);
    
    return tierNames.map((tier, index) => {
      const multiplier = [1, 1.8, 3.2][index] || 1;
      const price = Math.round(basePricing * multiplier);
      
      return {
        name: tier.name,
        description: tier.description,
        price: price,
        billing: tier.billing || 'monthly',
        features: this.generatePackageFeatures(industry, index),
        popular: index === 1, // Middle tier is usually most popular
        customizable: tier.customizable || false
      };
    });
  }

  /**
   * Generate service pricing
   * @private
   */
  generateServicePricing(service, industry, businessType) {
    const pricingStructure = this.pricingStructures[industry] || this.pricingStructures.default;
    const serviceType = service.type || 'consultation';
    
    const basePrices = pricingStructure[serviceType] || pricingStructure.consultation;
    const businessMultiplier = this.getBusinessTypeMultiplier(businessType);
    
    if (service.pricingType === 'hourly') {
      return {
        type: 'hourly',
        price: Math.round(basePrices.hourly * businessMultiplier),
        minimum: basePrices.minimum || 1,
        currency: 'USD'
      };
    } else if (service.pricingType === 'project') {
      return {
        type: 'project',
        priceRange: {
          min: Math.round(basePrices.project.min * businessMultiplier),
          max: Math.round(basePrices.project.max * businessMultiplier)
        },
        currency: 'USD',
        timeline: basePrices.timeline || '2-4 weeks'
      };
    } else {
      return {
        type: 'monthly',
        price: Math.round(basePrices.monthly * businessMultiplier),
        currency: 'USD',
        billing: 'monthly'
      };
    }
  }

  /**
   * Generate add-on services
   * @private
   */
  generateAddOnServices(industry) {
    const addOns = {
      'financial-services': [
        { name: 'Tax Planning Review', price: 250, description: 'Comprehensive tax strategy analysis' },
        { name: 'Estate Planning Consultation', price: 500, description: 'Estate planning and legacy strategies' },
        { name: 'Insurance Review', price: 150, description: 'Life and disability insurance analysis' }
      ],
      'healthcare': [
        { name: 'Wellness Coaching', price: 100, description: 'Personal wellness and lifestyle guidance' },
        { name: 'Nutrition Consultation', price: 125, description: 'Personalized nutrition planning' },
        { name: 'Telehealth Visit', price: 75, description: 'Remote consultation via video call' }
      ],
      'technology': [
        { name: 'Security Audit', price: 2500, description: 'Comprehensive cybersecurity assessment' },
        { name: 'Staff Training', price: 150, description: 'Per-person technology training session' },
        { name: 'Emergency Support', price: 200, description: 'After-hours emergency technical support' }
      ],
      'legal': [
        { name: 'Document Review', price: 300, description: 'Legal document analysis and review' },
        { name: 'Contract Drafting', price: 500, description: 'Custom contract creation' },
        { name: 'Legal Research', price: 250, description: 'Specialized legal research services' }
      ],
      'consulting': [
        { name: 'Market Research', price: 1500, description: 'Industry and competitive analysis' },
        { name: 'Training Workshop', price: 2000, description: 'Custom team training session' },
        { name: 'Follow-up Consultation', price: 200, description: 'Post-project support and guidance' }
      ]
    };

    return addOns[industry] || addOns.consulting;
  }

  /**
   * Generate consultation information
   * @private
   */
  generateConsultationInfo(industry) {
    const consultationTypes = {
      'financial-services': {
        name: 'Financial Planning Consultation',
        duration: '60 minutes',
        price: 0, // Often free for financial services
        description: 'Comprehensive review of your financial goals and current situation'
      },
      'healthcare': {
        name: 'Initial Health Assessment',
        duration: '45 minutes',
        price: 150,
        description: 'Complete health evaluation and treatment planning'
      },
      'technology': {
        name: 'Technology Assessment',
        duration: '90 minutes',
        price: 200,
        description: 'Analysis of your current technology infrastructure and needs'
      },
      'legal': {
        name: 'Legal Consultation',
        duration: '30 minutes',
        price: 250,
        description: 'Initial case evaluation and legal strategy discussion'
      },
      'consulting': {
        name: 'Strategy Consultation',
        duration: '60 minutes',
        price: 300,
        description: 'Business analysis and strategic planning session'
      }
    };

    return consultationTypes[industry] || consultationTypes.consulting;
  }

  /**
   * Initialize industry services
   * @private
   */
  initializeIndustryServices() {
    return {
      'financial-services': [
        {
          name: 'Financial Planning',
          description: 'Comprehensive financial strategy development including retirement, education, and goal-based planning',
          type: 'consultation',
          pricingType: 'monthly',
          duration: 'Ongoing',
          deliverables: ['Custom financial plan', 'Quarterly reviews', 'Performance reports']
        },
        {
          name: 'Investment Management',
          description: 'Professional portfolio management with diversified investment strategies',
          type: 'management',
          pricingType: 'percentage',
          duration: 'Ongoing',
          deliverables: ['Portfolio construction', 'Regular rebalancing', 'Performance monitoring']
        },
        {
          name: 'Retirement Planning',
          description: 'Strategic retirement preparation including 401(k) optimization and IRA planning',
          type: 'consultation',
          pricingType: 'project',
          duration: '4-6 weeks',
          deliverables: ['Retirement analysis', 'Savings strategy', 'Implementation plan']
        },
        {
          name: 'Tax Strategy',
          description: 'Proactive tax planning to minimize tax burden and maximize after-tax returns',
          type: 'consultation',
          pricingType: 'hourly',
          duration: 'As needed',
          deliverables: ['Tax strategy plan', 'Implementation guidance', 'Annual review']
        },
        {
          name: 'Estate Planning',
          description: 'Comprehensive estate planning including wills, trusts, and legacy strategies',
          type: 'consultation',
          pricingType: 'project',
          duration: '6-8 weeks',
          deliverables: ['Estate plan', 'Legal documents', 'Implementation support']
        }
      ],
      'healthcare': [
        {
          name: 'Primary Care',
          description: 'Comprehensive primary healthcare including preventive care and chronic disease management',
          type: 'care',
          pricingType: 'visit',
          duration: '30-45 minutes',
          deliverables: ['Health assessment', 'Treatment plan', 'Follow-up care']
        },
        {
          name: 'Specialty Consultation',
          description: 'Specialized medical consultation for complex conditions and specialized care needs',
          type: 'consultation',
          pricingType: 'visit',
          duration: '45-60 minutes',
          deliverables: ['Specialist evaluation', 'Treatment recommendations', 'Care coordination']
        },
        {
          name: 'Preventive Care',
          description: 'Comprehensive wellness programs including screenings and health maintenance',
          type: 'wellness',
          pricingType: 'package',
          duration: 'Annual',
          deliverables: ['Health screenings', 'Wellness plan', 'Lifestyle guidance']
        },
        {
          name: 'Chronic Care Management',
          description: 'Ongoing management of chronic conditions with coordinated care approaches',
          type: 'management',
          pricingType: 'monthly',
          duration: 'Ongoing',
          deliverables: ['Care coordination', 'Monitoring', 'Medication management']
        }
      ],
      'technology': [
        {
          name: 'IT Consulting',
          description: 'Strategic technology planning and IT infrastructure assessment',
          type: 'consultation',
          pricingType: 'hourly',
          duration: 'Project-based',
          deliverables: ['Technology assessment', 'Strategic plan', 'Implementation roadmap']
        },
        {
          name: 'Cloud Migration',
          description: 'Complete cloud infrastructure setup and migration services',
          type: 'implementation',
          pricingType: 'project',
          duration: '8-12 weeks',
          deliverables: ['Migration plan', 'Cloud setup', 'Staff training']
        },
        {
          name: 'Cybersecurity Services',
          description: 'Comprehensive cybersecurity assessment and protection implementation',
          type: 'security',
          pricingType: 'monthly',
          duration: 'Ongoing',
          deliverables: ['Security audit', 'Protection setup', 'Monitoring services']
        },
        {
          name: 'Custom Software Development',
          description: 'Bespoke software solutions tailored to your business requirements',
          type: 'development',
          pricingType: 'project',
          duration: '12-24 weeks',
          deliverables: ['Requirements analysis', 'Custom software', 'Support and maintenance']
        },
        {
          name: 'IT Support & Maintenance',
          description: 'Ongoing technical support and system maintenance services',
          type: 'support',
          pricingType: 'monthly',
          duration: 'Ongoing',
          deliverables: ['24/7 support', 'System maintenance', 'Performance monitoring']
        }
      ],
      'creative-agency': [
        {
          name: 'Brand Identity Design',
          description: 'Complete brand identity development including logo, colors, and visual guidelines',
          type: 'design',
          pricingType: 'project',
          duration: '4-6 weeks',
          deliverables: ['Logo design', 'Brand guidelines', 'Marketing materials']
        },
        {
          name: 'Website Design & Development',
          description: 'Custom website design and development with responsive, modern interfaces',
          type: 'development',
          pricingType: 'project',
          duration: '6-10 weeks',
          deliverables: ['Website design', 'Development', 'Content management system']
        },
        {
          name: 'Digital Marketing Campaigns',
          description: 'Comprehensive digital marketing strategy and campaign execution',
          type: 'marketing',
          pricingType: 'monthly',
          duration: '3-6 months',
          deliverables: ['Marketing strategy', 'Campaign execution', 'Performance analytics']
        },
        {
          name: 'Print & Collateral Design',
          description: 'Professional print design for brochures, business cards, and marketing materials',
          type: 'design',
          pricingType: 'project',
          duration: '2-3 weeks',
          deliverables: ['Design concepts', 'Print-ready files', 'Brand consistency']
        }
      ],
      'legal': [
        {
          name: 'Business Law Services',
          description: 'Comprehensive business legal services including contracts and corporate law',
          type: 'legal',
          pricingType: 'hourly',
          duration: 'As needed',
          deliverables: ['Legal analysis', 'Document preparation', 'Legal representation']
        },
        {
          name: 'Litigation Support',
          description: 'Full litigation services from case assessment through trial representation',
          type: 'litigation',
          pricingType: 'hourly',
          duration: 'Case duration',
          deliverables: ['Case strategy', 'Legal representation', 'Documentation']
        },
        {
          name: 'Contract Review & Drafting',
          description: 'Professional contract analysis, review, and custom contract creation',
          type: 'contracts',
          pricingType: 'project',
          duration: '1-2 weeks',
          deliverables: ['Contract analysis', 'Recommendations', 'Final documents']
        },
        {
          name: 'Compliance Consulting',
          description: 'Regulatory compliance assessment and ongoing compliance management',
          type: 'compliance',
          pricingType: 'monthly',
          duration: 'Ongoing',
          deliverables: ['Compliance audit', 'Policy development', 'Ongoing monitoring']
        }
      ],
      'consulting': [
        {
          name: 'Strategic Planning',
          description: 'Comprehensive business strategy development and implementation planning',
          type: 'strategy',
          pricingType: 'project',
          duration: '8-12 weeks',
          deliverables: ['Strategic analysis', 'Implementation plan', 'Performance metrics']
        },
        {
          name: 'Operational Efficiency',
          description: 'Process optimization and operational improvement consulting',
          type: 'operations',
          pricingType: 'project',
          duration: '6-10 weeks',
          deliverables: ['Process analysis', 'Optimization plan', 'Implementation support']
        },
        {
          name: 'Change Management',
          description: 'Organizational change management and transformation consulting',
          type: 'change',
          pricingType: 'project',
          duration: '12-16 weeks',
          deliverable: ['Change strategy', 'Training programs', 'Implementation support']
        },
        {
          name: 'Performance Improvement',
          description: 'Business performance analysis and improvement strategy development',
          type: 'performance',
          pricingType: 'monthly',
          duration: '6-12 months',
          deliverables: ['Performance audit', 'Improvement plan', 'Regular monitoring']
        }
      ]
    };
  }

  /**
   * Initialize pricing structures
   * @private
   */
  initializePricingStructures() {
    return {
      'financial-services': {
        consultation: { hourly: 300, monthly: 2500, project: { min: 5000, max: 15000 } },
        management: { percentage: 1.0, minimum: 2500 }, // 1% of assets under management
        planning: { project: { min: 3000, max: 8000 }, timeline: '4-6 weeks' }
      },
      'healthcare': {
        visit: { primary: 200, specialist: 350, followup: 150 },
        consultation: { initial: 300, follow: 200 },
        package: { annual: 2500, comprehensive: 4000 }
      },
      'technology': {
        consultation: { hourly: 175, project: { min: 10000, max: 50000 } },
        development: { hourly: 150, project: { min: 25000, max: 100000 } },
        support: { monthly: 500, enterprise: 2500 },
        implementation: { project: { min: 15000, max: 75000 } }
      },
      'creative-agency': {
        design: { hourly: 125, project: { min: 5000, max: 25000 } },
        development: { hourly: 100, project: { min: 8000, max: 40000 } },
        marketing: { monthly: 3000, campaign: { min: 10000, max: 50000 } }
      },
      'legal': {
        consultation: { hourly: 350, initial: 500, minimum: 2 },
        litigation: { hourly: 450, retainer: 10000 },
        contracts: { project: { min: 1500, max: 5000 }, timeline: '1-2 weeks' },
        compliance: { monthly: 2000, audit: 5000 }
      },
      'consulting': {
        strategy: { hourly: 250, project: { min: 15000, max: 75000 } },
        operations: { hourly: 200, project: { min: 10000, max: 50000 } },
        change: { project: { min: 25000, max: 100000 }, timeline: '12-16 weeks' },
        performance: { monthly: 5000, project: { min: 20000, max: 80000 } }
      },
      default: {
        consultation: { hourly: 150, project: { min: 5000, max: 25000 } },
        service: { monthly: 1000, project: { min: 3000, max: 15000 } }
      }
    };
  }

  /**
   * Initialize package tiers
   * @private
   */
  initializePackageTiers() {
    return {
      'financial-services': [
        { name: 'Essential', description: 'Basic financial planning and investment guidance', billing: 'monthly' },
        { name: 'Professional', description: 'Comprehensive planning with active portfolio management', billing: 'monthly' },
        { name: 'Premium', description: 'Full-service wealth management with dedicated advisor', billing: 'monthly' }
      ],
      'technology': [
        { name: 'Starter', description: 'Essential IT support and basic cloud services', billing: 'monthly' },
        { name: 'Business', description: 'Comprehensive IT management with enhanced security', billing: 'monthly' },
        { name: 'Enterprise', description: 'Full-scale IT services with dedicated support team', billing: 'monthly' }
      ],
      'creative-agency': [
        { name: 'Launch', description: 'Brand essentials and basic marketing materials', billing: 'project' },
        { name: 'Growth', description: 'Complete brand development with digital presence', billing: 'project' },
        { name: 'Premium', description: 'Full-service branding with ongoing marketing support', billing: 'monthly' }
      ],
      default: [
        { name: 'Basic', description: 'Essential services to get you started', billing: 'monthly' },
        { name: 'Professional', description: 'Comprehensive service package with premium features', billing: 'monthly' },
        { name: 'Enterprise', description: 'Full-service solution with dedicated support', billing: 'monthly' }
      ]
    };
  }

  /**
   * Utility methods
   * @private
   */
  isServiceIndustry(industry) {
    const serviceIndustries = [
      'financial-services', 'healthcare', 'legal', 'consulting', 
      'creative-agency', 'technology', 'real-estate'
    ];
    return serviceIndustries.includes(industry);
  }

  getServiceCount(businessType) {
    const counts = {
      startup: 3,
      established: 5,
      enterprise: 7,
      boutique: 4
    };
    return counts[businessType] || 4;
  }

  getBasePricing(industry, businessType) {
    const basePrices = {
      'financial-services': 1500,
      'healthcare': 800,
      'technology': 2000,
      'legal': 1200,
      'consulting': 2500,
      'creative-agency': 1000
    };
    
    const base = basePrices[industry] || 1000;
    return Math.round(base * this.getBusinessTypeMultiplier(businessType));
  }

  getBusinessTypeMultiplier(businessType) {
    const multipliers = {
      startup: 0.7,
      established: 1.0,
      enterprise: 1.5,
      boutique: 1.2
    };
    return multipliers[businessType] || 1.0;
  }

  generatePackageFeatures(industry, tierIndex) {
    const features = {
      'financial-services': [
        ['Basic portfolio review', 'Quarterly check-ins', 'Investment recommendations'],
        ['Monthly portfolio management', 'Tax optimization', 'Retirement planning', 'Priority support'],
        ['Weekly market updates', 'Custom investment strategies', 'Estate planning', 'Dedicated advisor', '24/7 support']
      ],
      'technology': [
        ['8x5 support', 'Basic monitoring', 'Monthly reports'],
        ['24x7 support', 'Advanced monitoring', 'Security management', 'Weekly reports'],
        ['Dedicated support team', 'Proactive monitoring', 'Full security suite', 'Daily reports', 'Custom solutions']
      ]
    };
    
    const industryFeatures = features[industry] || features['technology']; // Default fallback
    return industryFeatures[tierIndex] || industryFeatures[0];
  }

  getPricingModel(industry, businessType) {
    const models = {
      'financial-services': 'Assets Under Management (AUM) Fee',
      'healthcare': 'Fee-for-Service',
      'technology': 'Monthly Recurring Revenue (MRR)',
      'legal': 'Hourly Billing',
      'consulting': 'Project-Based or Retainer',
      'creative-agency': 'Project-Based with Monthly Retainer Options'
    };
    
    return models[industry] || 'Project-Based';
  }

  shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
}

module.exports = CatalogGenerator;