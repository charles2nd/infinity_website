/**
 * Business Type Navigation Mappings
 * Defines logical connections and flow patterns between different business types
 */

export const BUSINESS_CATEGORIES = {
  restaurant: {
    displayName: 'Restaurant',
    complexity: 'medium',
    subtypes: [
      {
        name: 'fine-dining',
        displayName: 'Fine Dining',
        description: 'Upscale restaurant with sophisticated cuisine',
        designPatterns: ['elegant', 'minimalist', 'sophisticated']
      },
      {
        name: 'casual-dining',
        displayName: 'Casual Dining',
        description: 'Family-friendly restaurant with relaxed atmosphere',
        designPatterns: ['warm', 'inviting', 'accessible']
      },
      {
        name: 'fast-casual',
        displayName: 'Fast Casual',
        description: 'Quick service with higher quality ingredients',
        designPatterns: ['modern', 'efficient', 'vibrant']
      },
      {
        name: 'cafe',
        displayName: 'Café',
        description: 'Coffee shop with light meals and cozy atmosphere',
        designPatterns: ['cozy', 'rustic', 'community-focused']
      }
    ],
    temporalFactors: {
      peakHours: [11, 12, 13, 18, 19, 20], // Lunch and dinner times
      peakDays: [5, 6], // Friday, Saturday
      peakMonths: [11, 0] // December, January (holiday dining)
    },
    geographicFactors: {
      urbanRelevance: true,
      ruralRelevance: true,
      regions: ['all']
    }
  },

  'tech-startup': {
    displayName: 'Tech Startup',
    complexity: 'high',
    subtypes: [
      {
        name: 'saas',
        displayName: 'SaaS Platform',
        description: 'Software as a Service company',
        designPatterns: ['clean', 'modern', 'data-driven']
      },
      {
        name: 'mobile-app',
        displayName: 'Mobile App',
        description: 'Mobile application development company',
        designPatterns: ['sleek', 'mobile-first', 'interactive']
      },
      {
        name: 'ai-ml',
        displayName: 'AI/ML Company',
        description: 'Artificial Intelligence and Machine Learning',
        designPatterns: ['futuristic', 'technical', 'innovative']
      },
      {
        name: 'fintech',
        displayName: 'FinTech',
        description: 'Financial technology startup',
        designPatterns: ['trustworthy', 'secure', 'professional']
      }
    ],
    temporalFactors: {
      peakHours: [9, 10, 11, 14, 15, 16], // Business hours
      peakDays: [1, 2, 3, 4], // Tuesday-Friday
      peakMonths: [0, 1, 8, 9] // Jan, Feb, Sep, Oct (funding/launch seasons)
    },
    geographicFactors: {
      urbanRelevance: true,
      ruralRelevance: false,
      regions: ['silicon-valley', 'nyc', 'austin', 'seattle']
    }
  },

  'creative-agency': {
    displayName: 'Creative Agency',
    complexity: 'medium',
    subtypes: [
      {
        name: 'advertising',
        displayName: 'Advertising Agency',
        description: 'Full-service advertising and marketing agency',
        designPatterns: ['bold', 'creative', 'portfolio-focused']
      },
      {
        name: 'design-studio',
        displayName: 'Design Studio',
        description: 'Graphic and web design studio',
        designPatterns: ['artistic', 'portfolio-heavy', 'visual']
      },
      {
        name: 'digital-marketing',
        displayName: 'Digital Marketing',
        description: 'Digital marketing and social media agency',
        designPatterns: ['dynamic', 'social-proof', 'results-driven']
      },
      {
        name: 'branding',
        displayName: 'Branding Agency',
        description: 'Brand strategy and identity design',
        designPatterns: ['sophisticated', 'case-study-focused', 'strategic']
      }
    ],
    temporalFactors: {
      peakHours: [9, 10, 11, 14, 15, 16],
      peakDays: [1, 2, 3, 4, 5],
      peakMonths: [0, 1, 8, 9] // New year and back-to-school campaigns
    },
    geographicFactors: {
      urbanRelevance: true,
      ruralRelevance: false,
      regions: ['nyc', 'la', 'chicago', 'miami']
    }
  },

  'fitness-studio': {
    displayName: 'Fitness Studio',
    complexity: 'low',
    subtypes: [
      {
        name: 'yoga',
        displayName: 'Yoga Studio',
        description: 'Yoga and meditation studio',
        designPatterns: ['calm', 'natural', 'wellness-focused']
      },
      {
        name: 'crossfit',
        displayName: 'CrossFit Gym',
        description: 'High-intensity functional fitness',
        designPatterns: ['energetic', 'community-driven', 'results-oriented']
      },
      {
        name: 'pilates',
        displayName: 'Pilates Studio',
        description: 'Pilates and core strengthening',
        designPatterns: ['clean', 'precise', 'wellness-focused']
      },
      {
        name: 'boxing',
        displayName: 'Boxing Gym',
        description: 'Boxing and martial arts training',
        designPatterns: ['bold', 'energetic', 'strength-focused']
      }
    ],
    temporalFactors: {
      peakHours: [6, 7, 8, 17, 18, 19], // Early morning and evening
      peakDays: [1, 2, 3, 4, 5], // Weekdays
      peakMonths: [0, 1, 4, 5] // New Year resolution and summer prep
    },
    geographicFactors: {
      urbanRelevance: true,
      ruralRelevance: true,
      regions: ['all']
    }
  },

  'law-firm': {
    displayName: 'Law Firm',
    complexity: 'high',
    subtypes: [
      {
        name: 'corporate',
        displayName: 'Corporate Law',
        description: 'Business and corporate legal services',
        designPatterns: ['professional', 'trustworthy', 'corporate']
      },
      {
        name: 'personal-injury',
        displayName: 'Personal Injury',
        description: 'Personal injury and accident law',
        designPatterns: ['compassionate', 'results-focused', 'accessible']
      },
      {
        name: 'family',
        displayName: 'Family Law',
        description: 'Divorce, custody, and family legal matters',
        designPatterns: ['supportive', 'professional', 'empathetic']
      },
      {
        name: 'criminal',
        displayName: 'Criminal Defense',
        description: 'Criminal defense and litigation',
        designPatterns: ['strong', 'trustworthy', 'experienced']
      }
    ],
    temporalFactors: {
      peakHours: [9, 10, 11, 13, 14, 15, 16],
      peakDays: [1, 2, 3, 4, 5],
      peakMonths: [0, 1, 8, 9] // New year and fall business season
    },
    geographicFactors: {
      urbanRelevance: true,
      ruralRelevance: true,
      regions: ['all']
    }
  },

  'medical-practice': {
    displayName: 'Medical Practice',
    complexity: 'high',
    subtypes: [
      {
        name: 'general-practice',
        displayName: 'General Practice',
        description: 'Family medicine and general healthcare',
        designPatterns: ['clean', 'trustworthy', 'accessible']
      },
      {
        name: 'dental',
        displayName: 'Dental Practice',
        description: 'Dental care and oral health',
        designPatterns: ['clean', 'modern', 'comfort-focused']
      },
      {
        name: 'specialist',
        displayName: 'Medical Specialist',
        description: 'Specialized medical care',
        designPatterns: ['professional', 'expertise-focused', 'credible']
      },
      {
        name: 'wellness',
        displayName: 'Wellness Center',
        description: 'Holistic health and wellness',
        designPatterns: ['calm', 'natural', 'healing-focused']
      }
    ],
    temporalFactors: {
      peakHours: [8, 9, 10, 11, 13, 14, 15, 16],
      peakDays: [1, 2, 3, 4, 5],
      peakMonths: [0, 1, 8, 9] // New year health resolutions and back-to-school
    },
    geographicFactors: {
      urbanRelevance: true,
      ruralRelevance: true,
      regions: ['all']
    }
  },

  'retail-store': {
    displayName: 'Retail Store',
    complexity: 'medium',
    subtypes: [
      {
        name: 'fashion',
        displayName: 'Fashion Boutique',
        description: 'Clothing and fashion accessories',
        designPatterns: ['stylish', 'visual-heavy', 'trendy']
      },
      {
        name: 'electronics',
        displayName: 'Electronics Store',
        description: 'Consumer electronics and gadgets',
        designPatterns: ['tech-focused', 'product-driven', 'modern']
      },
      {
        name: 'home-goods',
        displayName: 'Home Goods',
        description: 'Furniture and home decoration',
        designPatterns: ['cozy', 'lifestyle-focused', 'inspirational']
      },
      {
        name: 'specialty',
        displayName: 'Specialty Store',
        description: 'Niche products and specialized items',
        designPatterns: ['unique', 'expertise-focused', 'community-driven']
      }
    ],
    temporalFactors: {
      peakHours: [10, 11, 12, 14, 15, 16, 17, 18],
      peakDays: [5, 6, 0], // Friday, Saturday, Sunday
      peakMonths: [10, 11, 3, 4] // Holiday shopping and spring season
    },
    geographicFactors: {
      urbanRelevance: true,
      ruralRelevance: true,
      regions: ['all']
    }
  },

  consulting: {
    displayName: 'Consulting Firm',
    complexity: 'high',
    subtypes: [
      {
        name: 'business',
        displayName: 'Business Consulting',
        description: 'Strategic business consulting',
        designPatterns: ['professional', 'results-driven', 'expertise-focused']
      },
      {
        name: 'it',
        displayName: 'IT Consulting',
        description: 'Technology and IT consulting',
        designPatterns: ['technical', 'modern', 'solution-oriented']
      },
      {
        name: 'hr',
        displayName: 'HR Consulting',
        description: 'Human resources and organizational development',
        designPatterns: ['people-focused', 'professional', 'supportive']
      },
      {
        name: 'financial',
        displayName: 'Financial Consulting',
        description: 'Financial planning and advisory services',
        designPatterns: ['trustworthy', 'data-driven', 'secure']
      }
    ],
    temporalFactors: {
      peakHours: [9, 10, 11, 14, 15, 16],
      peakDays: [1, 2, 3, 4],
      peakMonths: [0, 1, 8, 9]
    },
    geographicFactors: {
      urbanRelevance: true,
      ruralRelevance: false,
      regions: ['major-cities']
    }
  },

  photography: {
    displayName: 'Photography Studio',
    complexity: 'medium',
    subtypes: [
      {
        name: 'wedding',
        displayName: 'Wedding Photography',
        description: 'Wedding and event photography',
        designPatterns: ['romantic', 'portfolio-heavy', 'emotional']
      },
      {
        name: 'portrait',
        displayName: 'Portrait Studio',
        description: 'Professional portrait photography',
        designPatterns: ['clean', 'professional', 'gallery-focused']
      },
      {
        name: 'commercial',
        displayName: 'Commercial Photography',
        description: 'Business and commercial photography',
        designPatterns: ['professional', 'portfolio-driven', 'versatile']
      },
      {
        name: 'artistic',
        displayName: 'Art Photography',
        description: 'Fine art and creative photography',
        designPatterns: ['artistic', 'gallery-style', 'creative']
      }
    ],
    temporalFactors: {
      peakHours: [10, 11, 12, 13, 14, 15, 16],
      peakDays: [5, 6, 0], // Weekends for events
      peakMonths: [4, 5, 6, 7, 8, 9] // Wedding and event season
    },
    geographicFactors: {
      urbanRelevance: true,
      ruralRelevance: true,
      regions: ['all']
    }
  },

  'real-estate': {
    displayName: 'Real Estate Agency',
    complexity: 'medium',
    subtypes: [
      {
        name: 'residential',
        displayName: 'Residential Real Estate',
        description: 'Home buying and selling services',
        designPatterns: ['trustworthy', 'lifestyle-focused', 'local-expertise']
      },
      {
        name: 'commercial',
        displayName: 'Commercial Real Estate',
        description: 'Business and commercial properties',
        designPatterns: ['professional', 'data-driven', 'investment-focused']
      },
      {
        name: 'luxury',
        displayName: 'Luxury Real Estate',
        description: 'High-end luxury properties',
        designPatterns: ['elegant', 'sophisticated', 'exclusive']
      },
      {
        name: 'property-management',
        displayName: 'Property Management',
        description: 'Rental and property management services',
        designPatterns: ['reliable', 'service-focused', 'efficient']
      }
    ],
    temporalFactors: {
      peakHours: [9, 10, 11, 14, 15, 16, 17],
      peakDays: [5, 6, 0], // Weekends for showings
      peakMonths: [2, 3, 4, 5, 8, 9] // Spring and fall markets
    },
    geographicFactors: {
      urbanRelevance: true,
      ruralRelevance: true,
      regions: ['all']
    }
  },

  education: {
    displayName: 'Educational Institution',
    complexity: 'high',
    subtypes: [
      {
        name: 'private-school',
        displayName: 'Private School',
        description: 'Private educational institution',
        designPatterns: ['academic', 'trustworthy', 'community-focused']
      },
      {
        name: 'tutoring',
        displayName: 'Tutoring Center',
        description: 'Academic tutoring and test prep',
        designPatterns: ['educational', 'results-focused', 'supportive']
      },
      {
        name: 'online-course',
        displayName: 'Online Learning Platform',
        description: 'Digital education and courses',
        designPatterns: ['modern', 'user-friendly', 'interactive']
      },
      {
        name: 'trade-school',
        displayName: 'Trade School',
        description: 'Vocational and technical training',
        designPatterns: ['practical', 'career-focused', 'hands-on']
      }
    ],
    temporalFactors: {
      peakHours: [8, 9, 10, 11, 13, 14, 15, 16],
      peakDays: [1, 2, 3, 4, 5],
      peakMonths: [7, 8, 0, 1] // Back-to-school and new year
    },
    geographicFactors: {
      urbanRelevance: true,
      ruralRelevance: true,
      regions: ['all']
    }
  },

  'non-profit': {
    displayName: 'Non-Profit Organization',
    complexity: 'medium',
    subtypes: [
      {
        name: 'charity',
        displayName: 'Charitable Organization',
        description: 'Community service and charitable work',
        designPatterns: ['compassionate', 'mission-driven', 'community-focused']
      },
      {
        name: 'environmental',
        displayName: 'Environmental Group',
        description: 'Environmental conservation and advocacy',
        designPatterns: ['natural', 'cause-driven', 'action-oriented']
      },
      {
        name: 'social-services',
        displayName: 'Social Services',
        description: 'Community support and social services',
        designPatterns: ['supportive', 'accessible', 'helpful']
      },
      {
        name: 'advocacy',
        displayName: 'Advocacy Organization',
        description: 'Policy advocacy and social change',
        designPatterns: ['strong', 'cause-driven', 'informative']
      }
    ],
    temporalFactors: {
      peakHours: [9, 10, 11, 13, 14, 15, 16],
      peakDays: [1, 2, 3, 4, 5],
      peakMonths: [10, 11, 0] // Holiday giving season
    },
    geographicFactors: {
      urbanRelevance: true,
      ruralRelevance: true,
      regions: ['all']
    }
  }
};

export const NAVIGATION_FLOWS = {
  restaurant: {
    logical: ['fitness-studio', 'retail-store', 'photography'],
    complementary: ['catering', 'event-planning', 'food-truck'],
    similarComplexity: ['retail-store', 'fitness-studio', 'photography'],
    contrast: ['tech-startup', 'law-firm', 'consulting'],
    surprise: ['medical-practice', 'education'],
    journeyPaths: {
      lifestyle: ['restaurant', 'fitness-studio', 'photography', 'retail-store'],
      local_business: ['restaurant', 'retail-store', 'real-estate', 'medical-practice'],
      service_economy: ['restaurant', 'consulting', 'creative-agency', 'law-firm']
    }
  },

  'tech-startup': {
    logical: ['consulting', 'creative-agency', 'education'],
    complementary: ['law-firm', 'accounting', 'marketing-agency'],
    similarComplexity: ['law-firm', 'medical-practice', 'consulting'],
    contrast: ['restaurant', 'fitness-studio', 'retail-store'],
    surprise: ['photography', 'non-profit'],
    journeyPaths: {
      innovation: ['tech-startup', 'creative-agency', 'consulting', 'education'],
      business_services: ['tech-startup', 'consulting', 'law-firm', 'accounting'],
      disruption: ['tech-startup', 'restaurant', 'retail-store', 'real-estate']
    }
  },

  'creative-agency': {
    logical: ['tech-startup', 'photography', 'retail-store'],
    complementary: ['printing', 'web-development', 'video-production'],
    similarComplexity: ['consulting', 'law-firm', 'architecture'],
    contrast: ['medical-practice', 'fitness-studio', 'restaurant'],
    surprise: ['non-profit', 'education'],
    journeyPaths: {
      creative_services: ['creative-agency', 'photography', 'video-production', 'printing'],
      digital_transformation: ['creative-agency', 'tech-startup', 'consulting', 'education'],
      brand_building: ['creative-agency', 'retail-store', 'restaurant', 'real-estate']
    }
  },

  'fitness-studio': {
    logical: ['medical-practice', 'restaurant', 'retail-store'],
    complementary: ['nutrition', 'massage-therapy', 'sports-medicine'],
    similarComplexity: ['restaurant', 'retail-store', 'photography'],
    contrast: ['tech-startup', 'law-firm', 'consulting'],
    surprise: ['creative-agency', 'education'],
    journeyPaths: {
      wellness: ['fitness-studio', 'medical-practice', 'nutrition', 'massage-therapy'],
      lifestyle: ['fitness-studio', 'restaurant', 'retail-store', 'photography'],
      community: ['fitness-studio', 'non-profit', 'education', 'restaurant']
    }
  },

  'law-firm': {
    logical: ['consulting', 'real-estate', 'medical-practice'],
    complementary: ['accounting', 'court-reporting', 'investigation'],
    similarComplexity: ['medical-practice', 'consulting', 'tech-startup'],
    contrast: ['restaurant', 'fitness-studio', 'photography'],
    surprise: ['creative-agency', 'retail-store'],
    journeyPaths: {
      professional_services: ['law-firm', 'consulting', 'accounting', 'real-estate'],
      trust_based: ['law-firm', 'medical-practice', 'financial-planning', 'insurance'],
      b2b_services: ['law-firm', 'consulting', 'tech-startup', 'creative-agency']
    }
  },

  'medical-practice': {
    logical: ['fitness-studio', 'law-firm', 'consulting'],
    complementary: ['pharmacy', 'physical-therapy', 'medical-equipment'],
    similarComplexity: ['law-firm', 'consulting', 'tech-startup'],
    contrast: ['restaurant', 'retail-store', 'photography'],
    surprise: ['creative-agency', 'education'],
    journeyPaths: {
      healthcare: ['medical-practice', 'fitness-studio', 'pharmacy', 'physical-therapy'],
      professional_trust: ['medical-practice', 'law-firm', 'financial-planning', 'insurance'],
      community_care: ['medical-practice', 'non-profit', 'education', 'fitness-studio']
    }
  },

  'retail-store': {
    logical: ['restaurant', 'creative-agency', 'photography'],
    complementary: ['shipping', 'payment-processing', 'inventory-management'],
    similarComplexity: ['restaurant', 'fitness-studio', 'photography'],
    contrast: ['law-firm', 'medical-practice', 'consulting'],
    surprise: ['tech-startup', 'education'],
    journeyPaths: {
      commerce: ['retail-store', 'restaurant', 'real-estate', 'shipping'],
      local_business: ['retail-store', 'restaurant', 'fitness-studio', 'photography'],
      customer_experience: ['retail-store', 'creative-agency', 'tech-startup', 'consulting']
    }
  },

  consulting: {
    logical: ['tech-startup', 'law-firm', 'creative-agency'],
    complementary: ['training', 'software-development', 'market-research'],
    similarComplexity: ['law-firm', 'medical-practice', 'tech-startup'],
    contrast: ['restaurant', 'fitness-studio', 'retail-store'],
    surprise: ['photography', 'non-profit'],
    journeyPaths: {
      b2b_services: ['consulting', 'tech-startup', 'creative-agency', 'law-firm'],
      expertise_driven: ['consulting', 'education', 'training', 'research'],
      transformation: ['consulting', 'tech-startup', 'education', 'non-profit']
    }
  },

  photography: {
    logical: ['creative-agency', 'retail-store', 'restaurant'],
    complementary: ['videography', 'event-planning', 'printing'],
    similarComplexity: ['creative-agency', 'retail-store', 'fitness-studio'],
    contrast: ['law-firm', 'medical-practice', 'tech-startup'],
    surprise: ['consulting', 'education'],
    journeyPaths: {
      creative_services: ['photography', 'creative-agency', 'videography', 'event-planning'],
      visual_commerce: ['photography', 'retail-store', 'restaurant', 'real-estate'],
      personal_services: ['photography', 'fitness-studio', 'beauty-salon', 'wedding-planning']
    }
  },

  'real-estate': {
    logical: ['law-firm', 'consulting', 'photography'],
    complementary: ['mortgage', 'home-inspection', 'moving-services'],
    similarComplexity: ['law-firm', 'consulting', 'medical-practice'],
    contrast: ['restaurant', 'fitness-studio', 'retail-store'],
    surprise: ['creative-agency', 'tech-startup'],
    journeyPaths: {
      property_services: ['real-estate', 'law-firm', 'home-inspection', 'moving-services'],
      investment: ['real-estate', 'financial-planning', 'consulting', 'law-firm'],
      lifestyle: ['real-estate', 'restaurant', 'fitness-studio', 'retail-store']
    }
  },

  education: {
    logical: ['consulting', 'tech-startup', 'non-profit'],
    complementary: ['tutoring', 'educational-technology', 'school-supplies'],
    similarComplexity: ['consulting', 'medical-practice', 'law-firm'],
    contrast: ['restaurant', 'retail-store', 'fitness-studio'],
    surprise: ['photography', 'creative-agency'],
    journeyPaths: {
      knowledge_economy: ['education', 'tech-startup', 'consulting', 'research'],
      community_impact: ['education', 'non-profit', 'community-center', 'library'],
      skill_development: ['education', 'consulting', 'training', 'certification']
    }
  },

  'non-profit': {
    logical: ['education', 'medical-practice', 'consulting'],
    complementary: ['fundraising', 'volunteer-management', 'grant-writing'],
    similarComplexity: ['education', 'consulting', 'government'],
    contrast: ['tech-startup', 'retail-store', 'restaurant'],
    surprise: ['photography', 'creative-agency'],
    journeyPaths: {
      social_impact: ['non-profit', 'education', 'medical-practice', 'community-center'],
      mission_driven: ['non-profit', 'education', 'environmental', 'advocacy'],
      community_building: ['non-profit', 'fitness-studio', 'restaurant', 'community-center']
    }
  }
};

export default { BUSINESS_CATEGORIES, NAVIGATION_FLOWS };