/**
 * Copy Generator - Creates industry-specific, authentic business copy
 * Generates realistic marketing copy that matches industry standards and tone
 */

class CopyGenerator {
  constructor() {
    this.industryTemplates = this.initializeIndustryTemplates();
    this.toneModifiers = this.initializeToneModifiers();
    this.callToActions = this.initializeCallToActions();
    this.valuePropositions = this.initializeValuePropositions();
    this.benefitStatements = this.initializeBenefitStatements();
  }

  /**
   * Generate complete copy set for a business
   * @param {Object} config - Copy generation configuration
   * @returns {Object} Complete set of business copy
   */
  generateCopySet(config) {
    const { industry, businessName, tone, businessType } = config;
    
    return {
      heroHeadline: this.generateHeroHeadline(config),
      heroSubheadline: this.generateHeroSubheadline(config),
      valueProposition: this.generateValueProposition(config),
      aboutUs: this.generateAboutUs(config),
      servicesIntro: this.generateServicesIntro(config),
      ctaPrimary: this.generateCallToAction(config, 'primary'),
      ctaSecondary: this.generateCallToAction(config, 'secondary'),
      benefitsSection: this.generateBenefitsSection(config),
      trustSignals: this.generateTrustSignals(config),
      contactCopy: this.generateContactCopy(config),
      footerCopy: this.generateFooterCopy(config)
    };
  }

  /**
   * Generate hero headline
   * @private
   */
  generateHeroHeadline(config) {
    const { industry, tone, businessType } = config;
    
    const headlines = {
      'financial-services': {
        professional: [
          'Secure Your Financial Future with Expert Guidance',
          'Strategic Wealth Management for Smart Investors',
          'Your Trusted Partner in Financial Success',
          'Building Wealth Through Proven Strategies',
          'Professional Financial Planning You Can Trust'
        ],
        trustworthy: [
          'Trusted Financial Advisors Since [YEAR]',
          'Your Money Deserves Expert Care',
          'Reliable Financial Solutions for Every Goal',
          'Where Your Financial Security Comes First',
          'Proven Track Record in Wealth Management'
        ]
      },
      'healthcare': {
        professional: [
          'Comprehensive Healthcare Solutions for Your Family',
          'Advanced Medical Care When You Need It Most',
          'Your Health is Our Top Priority',
          'Excellence in Patient Care and Treatment',
          'Trusted Healthcare Providers in Your Community'
        ],
        caring: [
          'Compassionate Care That Makes a Difference',
          'Healing Hands, Caring Hearts',
          'Where Every Patient Matters',
          'Your Health Journey Starts Here',
          'Dedicated to Your Complete Wellness'
        ]
      },
      'technology': {
        innovative: [
          'Transform Your Business with Cutting-Edge Technology',
          'Innovation That Drives Real Results',
          'Next-Generation Solutions for Modern Challenges',
          'Where Technology Meets Your Vision',
          'Powering Digital Transformation Success'
        ],
        professional: [
          'Enterprise Technology Solutions That Scale',
          'Strategic IT Services for Growing Businesses',
          'Reliable Technology Infrastructure and Support',
          'Your Trusted Technology Implementation Partner',
          'Custom Software Solutions for Complex Challenges'
        ]
      },
      'creative-agency': {
        creative: [
          'Where Bold Ideas Come to Life',
          'Creative Solutions That Capture Attention',
          'Your Brand Story, Beautifully Told',
          'Design That Inspires Action',
          'Bringing Your Vision to Vibrant Reality'
        ],
        professional: [
          'Strategic Creative Services for Growing Brands',
          'Professional Design Solutions That Deliver Results',
          'Your Partner in Brand Development and Growth',
          'Creative Excellence with Measurable Impact',
          'Comprehensive Marketing and Design Services'
        ]
      },
      'legal': {
        authoritative: [
          'Experienced Legal Representation You Can Trust',
          'Protecting Your Rights with Proven Expertise',
          'Justice Through Excellence and Dedication',
          'Your Legal Advocates When It Matters Most',
          'Comprehensive Legal Solutions for Complex Issues'
        ],
        professional: [
          'Professional Legal Services for Every Need',
          'Skilled Attorneys Committed to Your Success',
          'Legal Excellence with Personal Attention',
          'Your Trusted Legal Counsel and Advisors',
          'Results-Driven Legal Representation'
        ]
      },
      'consulting': {
        professional: [
          'Strategic Consulting That Drives Real Growth',
          'Transform Your Business with Expert Guidance',
          'Solutions That Deliver Measurable Results',
          'Your Partners in Strategic Success',
          'Consulting Excellence for Sustainable Growth'
        ],
        strategic: [
          'Unlock Your Organization\'s Full Potential',
          'Strategic Insights That Create Competitive Advantage',
          'Where Strategy Meets Execution Excellence',
          'Catalyzing Growth Through Strategic Innovation',
          'Results-Driven Consulting for Market Leaders'
        ]
      }
    };

    const industryHeadlines = headlines[industry] || headlines.consulting;
    const toneHeadlines = industryHeadlines[tone] || industryHeadlines.professional || industryHeadlines[Object.keys(industryHeadlines)[0]];
    
    let headline = this.randomChoice(toneHeadlines);
    
    // Replace placeholders
    headline = headline.replace('[YEAR]', this.generateEstablishedYear(businessType));
    
    return headline;
  }

  /**
   * Generate hero subheadline
   * @private
   */
  generateHeroSubheadline(config) {
    const { industry, tone } = config;
    
    const subheadlines = {
      'financial-services': [
        'From retirement planning to investment management, we provide comprehensive financial solutions tailored to your unique goals and risk tolerance.',
        'Our experienced team of certified financial planners helps individuals and businesses build lasting wealth through strategic planning and smart investment choices.',
        'Discover personalized financial strategies designed to protect and grow your assets while minimizing risk and maximizing returns.'
      ],
      'healthcare': [
        'Our dedicated team of healthcare professionals provides compassionate, comprehensive care using the latest medical advances and treatment options.',
        'From preventive care to specialized treatments, we\'re committed to supporting your health and wellness at every stage of life.',
        'Experience personalized healthcare that combines clinical excellence with genuine care for you and your family\'s wellbeing.'
      ],
      'technology': [
        'We deliver custom technology solutions that streamline operations, enhance productivity, and drive digital transformation across your organization.',
        'From cloud infrastructure to custom software development, our expert team provides the technical expertise you need to stay competitive.',
        'Leverage cutting-edge technology to solve complex business challenges and unlock new opportunities for growth and innovation.'
      ],
      'creative-agency': [
        'Our creative team combines strategic thinking with artistic excellence to develop compelling brand experiences that resonate with your target audience.',
        'From brand identity to digital marketing campaigns, we create cohesive creative solutions that drive engagement and deliver measurable results.',
        'Transform your brand vision into powerful visual communications that capture attention and inspire action across all touchpoints.'
      ],
      'legal': [
        'Our experienced attorneys provide comprehensive legal representation across multiple practice areas, delivering personalized solutions for complex legal challenges.',
        'From corporate law to litigation support, we combine deep legal expertise with strategic thinking to protect your interests and achieve favorable outcomes.',
        'Navigate complex legal matters with confidence, backed by our proven track record of successful case resolution and client satisfaction.'
      ],
      'consulting': [
        'Our seasoned consultants work alongside your team to identify opportunities, overcome challenges, and implement strategies that drive sustainable business growth.',
        'From operational efficiency to strategic planning, we provide data-driven insights and proven methodologies to help you achieve your business objectives.',
        'Partner with us to unlock your organization\'s potential through expert analysis, strategic planning, and hands-on implementation support.'
      ]
    };

    const industrySubheadlines = subheadlines[industry] || subheadlines.consulting;
    return this.randomChoice(industrySubheadlines);
  }

  /**
   * Generate value proposition
   * @private
   */
  generateValueProposition(config) {
    const { industry, businessType } = config;
    
    const valueProps = this.valuePropositions[industry] || this.valuePropositions.default;
    const businessTypeProps = valueProps[businessType] || valueProps.established;
    
    return this.randomChoice(businessTypeProps);
  }

  /**
   * Generate About Us section
   * @private
   */
  generateAboutUs(config) {
    const { industry, businessName, businessType } = config;
    
    const aboutTemplates = {
      startup: [
        `${businessName} was founded with a simple mission: to revolutionize how {industry} services are delivered. Our innovative approach combines cutting-edge technology with deep industry expertise to provide solutions that are both effective and accessible.`,
        `At ${businessName}, we believe that {industry} should be more transparent, efficient, and customer-focused. Our team of industry veterans and fresh talent work together to challenge conventional approaches and deliver exceptional results.`,
        `${businessName} represents the next generation of {industry} services. Founded by experienced professionals who saw an opportunity to do things better, we're committed to innovation, excellence, and putting our clients' success first.`
      ],
      established: [
        `For over a decade, ${businessName} has been a trusted partner to clients seeking excellence in {industry}. Our proven track record and commitment to continuous improvement have made us a leader in our field.`,
        `${businessName} combines years of industry experience with a forward-thinking approach to deliver superior results. Our team of seasoned professionals understands the complexities of {industry} and provides solutions that work.`,
        `Since our founding, ${businessName} has built a reputation for reliability, expertise, and exceptional service in {industry}. We take pride in the long-term relationships we've developed with our clients and the results we've achieved together.`
      ],
      enterprise: [
        `${businessName} is a leading provider of {industry} solutions, serving organizations across multiple sectors with comprehensive, scalable services. Our enterprise-grade approach ensures consistency, reliability, and measurable outcomes.`,
        `As a recognized leader in {industry}, ${businessName} delivers enterprise-level solutions that drive transformation and growth. Our global expertise and local presence enable us to serve clients wherever they are, whenever they need us.`,
        `${businessName} sets the standard for excellence in {industry} services. Our comprehensive suite of solutions, experienced professionals, and proven methodologies make us the preferred partner for organizations seeking enterprise-level results.`
      ]
    };

    const templates = aboutTemplates[businessType] || aboutTemplates.established;
    let aboutText = this.randomChoice(templates);
    
    // Replace industry placeholder
    aboutText = aboutText.replace(/{industry}/g, this.humanizeIndustry(industry));
    
    return aboutText;
  }

  /**
   * Generate services intro
   * @private
   */
  generateServicesIntro(config) {
    const { industry } = config;
    
    const serviceIntros = {
      'financial-services': 'Our comprehensive financial services are designed to help you achieve your financial goals through strategic planning, expert guidance, and personalized solutions.',
      'healthcare': 'We offer a full range of healthcare services designed to meet your medical needs with compassion, expertise, and the highest standards of care.',
      'technology': 'Our technology services encompass everything from strategic planning to implementation, ensuring your organization has the tools and systems needed for success.',
      'creative-agency': 'Our creative services combine strategic thinking with artistic excellence to help your brand stand out and connect with your target audience.',
      'legal': 'Our legal services cover a broad spectrum of practice areas, providing expert representation and counsel for individuals and businesses.',
      'consulting': 'Our consulting services are designed to help organizations optimize performance, overcome challenges, and achieve sustainable growth through proven strategies.',
      default: 'Our professional services are tailored to meet your specific needs and deliver measurable results that drive your success forward.'
    };

    return serviceIntros[industry] || serviceIntros.default;
  }

  /**
   * Generate call-to-action
   * @private
   */
  generateCallToAction(config, type = 'primary') {
    const { industry, tone } = config;
    
    const ctas = this.callToActions[industry] || this.callToActions.default;
    const typeCtas = ctas[type] || ctas.primary;
    
    return this.randomChoice(typeCtas);
  }

  /**
   * Generate benefits section
   * @private
   */
  generateBenefitsSection(config) {
    const { industry } = config;
    
    const benefits = this.benefitStatements[industry] || this.benefitStatements.default;
    
    // Select 3-4 random benefits
    const selectedBenefits = this.shuffleArray([...benefits]).slice(0, 4);
    
    return selectedBenefits.map(benefit => ({
      title: benefit.title,
      description: benefit.description
    }));
  }

  /**
   * Generate trust signals
   * @private
   */
  generateTrustSignals(config) {
    const { industry, businessType } = config;
    
    const trustSignals = {
      'financial-services': [
        'SEC Registered Investment Advisor',
        'Certified Financial Planner (CFP®)',
        'Over $500M in Assets Under Management',
        'FINRA Member Firm',
        '95% Client Retention Rate'
      ],
      'healthcare': [
        'Board Certified Physicians',
        'Accredited by Joint Commission',
        'Over 25 Years of Combined Experience',
        '98% Patient Satisfaction Rating',
        'Participating Provider with Major Insurance Plans'
      ],
      'technology': [
        'Microsoft Gold Partner',
        'AWS Advanced Consulting Partner',
        'ISO 27001 Certified',
        '99.9% Uptime Guarantee',
        'Serving Fortune 500 Companies'
      ],
      'legal': [
        'AV-Rated by Martindale-Hubbell',
        'Super Lawyers Recognition',
        'Over 100 Years Combined Experience',
        'Admitted to Federal Courts',
        '85% Case Success Rate'
      ],
      'consulting': [
        'Fortune 500 Client Portfolio',
        'MBA-Level Consultants',
        'Proven ROI Track Record',
        'Industry Recognition Awards',
        '90% Client Renewal Rate'
      ]
    };

    const industrySignals = trustSignals[industry] || trustSignals.consulting;
    return this.shuffleArray([...industrySignals]).slice(0, 3);
  }

  /**
   * Generate contact copy
   * @private
   */
  generateContactCopy(config) {
    const { industry, tone } = config;
    
    const contactCopy = {
      professional: {
        heading: 'Ready to Get Started?',
        subheading: 'Contact us today to discuss how we can help you achieve your goals.',
        description: 'Our team is ready to provide you with personalized solutions and expert guidance. Reach out to schedule a consultation and discover what we can accomplish together.'
      },
      friendly: {
        heading: 'Let\'s Talk!',
        subheading: 'We\'d love to hear about your project and explore how we can help.',
        description: 'Every great partnership starts with a conversation. Get in touch today and let\'s discuss how we can work together to achieve your objectives.'
      },
      urgent: {
        heading: 'Don\'t Wait - Contact Us Today',
        subheading: 'Time is valuable. Let\'s start working on your solution right away.',
        description: 'The sooner we start, the sooner you\'ll see results. Contact our team today to begin your journey toward success.'
      }
    };

    const toneCategory = this.getToneCategory(tone);
    return contactCopy[toneCategory] || contactCopy.professional;
  }

  /**
   * Generate footer copy
   * @private
   */
  generateFooterCopy(config) {
    const { businessName, industry } = config;
    
    return {
      description: `${businessName} is your trusted partner for professional ${this.humanizeIndustry(industry)} services. We're committed to delivering excellence and building lasting relationships with our clients.`,
      copyright: `© ${new Date().getFullYear()} ${businessName}. All rights reserved.`,
      disclaimer: this.generateDisclaimer(industry)
    };
  }

  /**
   * Initialize industry templates
   * @private
   */
  initializeIndustryTemplates() {
    // This would contain more detailed templates for specific copy needs
    return {};
  }

  /**
   * Initialize tone modifiers
   * @private
   */
  initializeToneModifiers() {
    return {
      professional: ['expert', 'reliable', 'trusted', 'proven', 'experienced'],
      casual: ['friendly', 'approachable', 'easy', 'simple', 'straightforward'],
      creative: ['innovative', 'bold', 'unique', 'fresh', 'dynamic'],
      luxury: ['premium', 'exclusive', 'sophisticated', 'elite', 'distinguished']
    };
  }

  /**
   * Initialize call-to-actions
   * @private
   */
  initializeCallToActions() {
    return {
      'financial-services': {
        primary: ['Schedule a Consultation', 'Get Your Free Assessment', 'Start Planning Today', 'Speak with an Advisor'],
        secondary: ['Download Our Guide', 'Learn More', 'View Our Services', 'Request Information']
      },
      'healthcare': {
        primary: ['Schedule an Appointment', 'Book Your Visit', 'Call Us Today', 'Get Care Now'],
        secondary: ['Learn About Our Services', 'Find a Provider', 'Patient Portal', 'Contact Us']
      },
      'technology': {
        primary: ['Request a Demo', 'Get Started Today', 'Schedule a Consultation', 'Contact Our Experts'],
        secondary: ['Learn More', 'View Case Studies', 'Download Resources', 'Explore Solutions']
      },
      'creative-agency': {
        primary: ['Start Your Project', 'Get a Quote', 'Let\'s Create Together', 'Begin Your Brand Journey'],
        secondary: ['View Our Portfolio', 'See Our Work', 'Learn Our Process', 'Get Inspired']
      },
      'legal': {
        primary: ['Schedule a Consultation', 'Contact Our Attorneys', 'Get Legal Help Now', 'Speak with a Lawyer'],
        secondary: ['Learn About Our Practice', 'Read Our Resources', 'Find an Attorney', 'Get Information']
      },
      'consulting': {
        primary: ['Schedule a Strategy Session', 'Get Your Assessment', 'Start Your Transformation', 'Contact Our Experts'],
        secondary: ['Learn Our Approach', 'View Case Studies', 'Download Resources', 'Explore Services']
      },
      default: {
        primary: ['Get Started Today', 'Contact Us Now', 'Schedule a Consultation', 'Learn More'],
        secondary: ['View Our Services', 'Read More', 'Get Information', 'Contact Us']
      }
    };
  }

  /**
   * Initialize value propositions
   * @private
   */
  initializeValuePropositions() {
    return {
      'financial-services': {
        startup: [
          'Modern financial planning with transparent fees and personalized strategies that adapt to your changing needs.',
          'Technology-driven wealth management that provides real-time insights and automated portfolio optimization.',
          'Financial planning reimagined for the digital age with 24/7 access to your portfolio and expert advice.'
        ],
        established: [
          'Proven financial strategies backed by decades of experience and a track record of consistent client success.',
          'Comprehensive wealth management services that protect and grow your assets through market cycles.',
          'Trusted financial partnership that adapts to your evolving needs and life milestones.'
        ],
        enterprise: [
          'Institutional-grade financial services with personalized attention and sophisticated portfolio management.',
          'Multi-generational wealth strategies designed to preserve and transfer assets across generations.',
          'Comprehensive financial solutions for high-net-worth individuals and families with complex needs.'
        ]
      },
      default: {
        startup: [
          'Fresh perspective and innovative solutions designed for modern challenges.',
          'Agile, technology-driven approach that delivers results faster than traditional methods.',
          'Personalized service with the flexibility to adapt as your needs evolve.'
        ],
        established: [
          'Proven track record of success with the experience to handle complex challenges.',
          'Comprehensive solutions backed by years of industry expertise and client satisfaction.',
          'Reliable partnership that consistently delivers measurable results.'
        ],
        enterprise: [
          'Enterprise-grade solutions with the scale and expertise to handle your most complex needs.',
          'Strategic partnership that aligns with your organization\'s long-term objectives.',
          'Comprehensive suite of services designed for maximum efficiency and impact.'
        ]
      }
    };
  }

  /**
   * Initialize benefit statements
   * @private
   */
  initializeBenefitStatements() {
    return {
      'financial-services': [
        { title: 'Personalized Planning', description: 'Custom financial strategies tailored to your unique goals and risk tolerance.' },
        { title: 'Expert Guidance', description: 'Access to certified financial planners with decades of combined experience.' },
        { title: 'Transparent Fees', description: 'Clear, upfront pricing with no hidden costs or surprise charges.' },
        { title: 'Regular Reviews', description: 'Quarterly portfolio reviews and strategy adjustments to keep you on track.' },
        { title: 'Tax Optimization', description: 'Strategic tax planning to minimize your tax burden and maximize returns.' }
      ],
      'healthcare': [
        { title: 'Comprehensive Care', description: 'Full-spectrum medical services from prevention to specialized treatment.' },
        { title: 'Board-Certified Physicians', description: 'Expert medical professionals with specialized training and certifications.' },
        { title: 'Advanced Technology', description: 'State-of-the-art medical equipment and diagnostic capabilities.' },
        { title: 'Personalized Treatment', description: 'Individualized care plans designed around your specific health needs.' },
        { title: 'Convenient Scheduling', description: 'Flexible appointment times and multiple location options.' }
      ],
      'technology': [
        { title: 'Scalable Solutions', description: 'Technology infrastructure that grows with your business needs.' },
        { title: 'Expert Implementation', description: 'Experienced technicians handle setup, configuration, and training.' },
        { title: '24/7 Support', description: 'Round-the-clock technical support to keep your systems running smoothly.' },
        { title: 'Security First', description: 'Enterprise-grade security measures to protect your sensitive data.' },
        { title: 'Cost Optimization', description: 'Efficient solutions that reduce operational costs and improve ROI.' }
      ],
      'creative-agency': [
        { title: 'Strategic Creativity', description: 'Creative solutions grounded in strategic thinking and market research.' },
        { title: 'Brand Consistency', description: 'Cohesive brand experiences across all touchpoints and channels.' },
        { title: 'Measurable Results', description: 'Data-driven creative campaigns that deliver quantifiable outcomes.' },
        { title: 'Collaborative Process', description: 'Close partnership throughout the creative development process.' },
        { title: 'Industry Expertise', description: 'Deep understanding of your industry and target audience.' }
      ],
      default: [
        { title: 'Expert Knowledge', description: 'Deep industry expertise and proven methodologies.' },
        { title: 'Personalized Service', description: 'Tailored solutions designed specifically for your needs.' },
        { title: 'Proven Results', description: 'Track record of successful outcomes and satisfied clients.' },
        { title: 'Ongoing Support', description: 'Continued partnership and support beyond initial engagement.' },
        { title: 'Value-Driven', description: 'Solutions that deliver measurable value and ROI.' }
      ]
    };
  }

  /**
   * Utility methods
   * @private
   */
  randomChoice(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  generateEstablishedYear(businessType) {
    const currentYear = new Date().getFullYear();
    const yearRanges = {
      startup: [2020, currentYear],
      established: [2005, 2015],
      enterprise: [1995, 2010]
    };
    
    const range = yearRanges[businessType] || yearRanges.established;
    return Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0];
  }

  getToneCategory(tone) {
    const toneMap = {
      professional: 'professional',
      authoritative: 'professional',
      trustworthy: 'professional',
      casual: 'friendly',
      friendly: 'friendly',
      approachable: 'friendly',
      creative: 'friendly',
      bold: 'urgent',
      innovative: 'professional'
    };
    
    return toneMap[tone] || 'professional';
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

  generateDisclaimer(industry) {
    const disclaimers = {
      'financial-services': 'Investment advisory services offered through our registered investment advisor. Past performance does not guarantee future results.',
      'healthcare': 'This website provides general health information and is not intended as medical advice. Please consult with your healthcare provider for personalized medical guidance.',
      'legal': 'This website provides general legal information and does not constitute legal advice. Consult with a qualified attorney for advice specific to your situation.',
      default: 'The information provided on this website is for general informational purposes only and should not be considered professional advice.'
    };
    
    return disclaimers[industry] || disclaimers.default;
  }
}

module.exports = CopyGenerator;