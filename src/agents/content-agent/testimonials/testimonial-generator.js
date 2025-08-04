/**
 * Testimonial Generator - Creates realistic, authentic customer testimonials
 * Generates believable testimonials with industry-specific problems and solutions
 */

class TestimonialGenerator {
  constructor() {
    this.customerProfiles = this.initializeCustomerProfiles();
    this.industryProblems = this.initializeIndustryProblems();
    this.testimonialTemplates = this.initializeTestimonialTemplates();
    this.reviewPlatforms = this.initializeReviewPlatforms();
    this.nameGenerator = this.initializeNameGenerator();
  }

  /**
   * Generate testimonials for a business
   * @param {Object} config - Testimonial generation configuration
   * @returns {Object} Complete set of testimonials and reviews
   */
  generateTestimonials(config) {
    const { industry, businessName, services } = config;
    const testimonialCount = this.getTestimonialCount();
    
    const testimonials = [];
    const reviews = [];
    const caseStudies = [];
    
    for (let i = 0; i < testimonialCount; i++) {
      const testimonial = this.generateSingleTestimonial(industry, businessName, services, i);
      testimonials.push(testimonial);
      
      // Generate some reviews (shorter format)
      if (i < 8) {
        const review = this.generateReview(industry, businessName, services, i);
        reviews.push(review);
      }
      
      // Generate case studies (detailed format)
      if (i < 3) {
        const caseStudy = this.generateCaseStudy(industry, businessName, services, i);
        caseStudies.push(caseStudy);
      }
    }
    
    return {
      testimonials,
      reviews,
      caseStudies,
      averageRating: this.generateAverageRating(),
      totalReviews: this.generateTotalReviewCount(),
      platforms: this.getReviewPlatforms(industry)
    };
  }

  /**
   * Generate single testimonial
   * @private
   */
  generateSingleTestimonial(industry, businessName, services, index) {
    const customerProfile = this.generateCustomerProfile(industry, index);
    const problem = this.selectProblem(industry, index);
    const solution = this.selectSolution(services, index);
    const testimonialText = this.generateTestimonialText(industry, problem, solution, businessName, customerProfile);
    
    return {
      id: `testimonial-${index + 1}`,
      customer: customerProfile,
      text: testimonialText,
      rating: this.generateRating(),
      date: this.generateDate(),
      service: solution.name,
      verified: true,
      featured: index < 3, // First 3 are featured
      source: 'website'
    };
  }

  /**
   * Generate review (shorter format)
   * @private
   */
  generateReview(industry, businessName, services, index) {
    const customerProfile = this.generateCustomerProfile(industry, index, true); // Anonymous option
    const reviewText = this.generateReviewText(industry, businessName, index);
    
    return {
      id: `review-${index + 1}`,
      customer: customerProfile,
      text: reviewText,
      rating: this.generateRating(),
      date: this.generateDate(),
      platform: this.selectReviewPlatform(industry),
      helpfulCount: this.generateHelpfulCount(),
      verified: Math.random() > 0.3 // 70% verified
    };
  }

  /**
   * Generate case study
   * @private
   */
  generateCaseStudy(industry, businessName, services, index) {
    const client = this.generateCorporateClient(industry, index);
    const challenge = this.generateBusinessChallenge(industry, index);
    const solution = this.generateSolutionApproach(services, industry, index);
    const results = this.generateResults(industry, index);
    
    return {
      id: `case-study-${index + 1}`,
      title: `${client.name}: ${challenge.title}`,
      client: client,
      challenge: challenge,
      solution: solution,
      results: results,
      timeline: this.generateTimeline(industry),
      testimonialQuote: this.generateExecutiveQuote(client, results),
      metrics: this.generateMetrics(industry, index)
    };
  }

  /**
   * Generate customer profile
   * @private
   */
  generateCustomerProfile(industry, index, anonymous = false) {
    const profiles = this.customerProfiles[industry] || this.customerProfiles.default;
    const profile = profiles[index % profiles.length];
    
    const firstName = this.generateFirstName();
    const lastName = anonymous ? this.generateLastInitial() : this.generateLastName();
    const fullName = anonymous ? `${firstName} ${lastName}.` : `${firstName} ${lastName}`;
    
    return {
      name: fullName,
      title: profile.title,
      company: anonymous ? profile.companyType : this.generateCompanyName(profile.companyType),
      location: this.generateLocation(),
      industry: profile.industry || industry,
      photo: null, // Would be generated or linked in real implementation
      linkedIn: !anonymous
    };
  }

  /**
   * Generate testimonial text
   * @private
   */
  generateTestimonialText(industry, problem, solution, businessName, customer) {
    const templates = this.testimonialTemplates[industry] || this.testimonialTemplates.default;
    const template = this.randomChoice(templates);
    
    const replacements = {
      '{businessName}': businessName,
      '{problem}': problem.description,
      '{solution}': solution.description,
      '{result}': this.generateResult(industry),
      '{customerName}': customer.name.split(' ')[0], // First name only
      '{company}': customer.company,
      '{timeframe}': this.generateTimeframe(),
      '{specificBenefit}': this.generateSpecificBenefit(industry)
    };
    
    let text = template;
    Object.keys(replacements).forEach(placeholder => {
      text = text.replace(new RegExp(placeholder, 'g'), replacements[placeholder]);
    });
    
    return text;
  }

  /**
   * Generate review text (shorter format)
   * @private
   */
  generateReviewText(industry, businessName, index) {
    const shortReviews = {
      'financial-services': [
        `Excellent financial advice and professional service. ${businessName} helped me restructure my portfolio and I'm seeing much better returns.`,
        `Very knowledgeable team. They took time to explain everything and made the whole process simple and stress-free.`,
        `Outstanding service! They saved me thousands in taxes and set up a solid retirement plan. Highly recommend.`,
        `Professional, responsive, and results-driven. Exactly what I was looking for in a financial advisor.`,
        `The team at ${businessName} transformed my financial situation. Clear communication and excellent results.`
      ],
      'healthcare': [
        `Dr. Smith and the team provide exceptional care. Always thorough, caring, and professional.`,
        `Best medical practice I've ever been to. They really listen and take time with each patient.`,
        `Outstanding healthcare professionals. They caught something other doctors missed. Very grateful.`,
        `Excellent service from scheduling to follow-up. The staff is friendly and the care is top-notch.`,
        `Professional, compassionate care. The office runs efficiently and the doctors are very knowledgeable.`
      ],
      'technology': [
        `${businessName} solved our IT problems quickly and efficiently. Great technical expertise and customer service.`,
        `Excellent technology solutions. They modernized our systems and improved our productivity significantly.`,
        `Outstanding IT support. Responsive, knowledgeable, and they actually understand our business needs.`,
        `Professional service and reliable solutions. They've become an essential part of our business operations.`,
        `Great experience with ${businessName}. They delivered on time and on budget with excellent results.`
      ],
      'legal': [
        `Excellent legal representation. Professional, knowledgeable, and they achieved exactly what we needed.`,
        `Outstanding attorneys who really know their stuff. They handled our case expertly and efficiently.`,
        `Professional legal services with clear communication throughout. Would definitely recommend.`,
        `They handled our legal matter with expertise and professionalism. Very satisfied with the outcome.`,
        `Excellent legal counsel. They explained everything clearly and achieved great results for our case.`
      ],
      'consulting': [
        `${businessName} provided excellent strategic guidance that significantly improved our operations.`,
        `Outstanding consulting services. They understood our challenges and delivered practical solutions.`,
        `Professional consultants who really deliver results. Our business has improved dramatically.`,
        `Excellent analytical skills and strategic thinking. They helped us identify and solve key issues.`,
        `Great consulting experience. Clear recommendations and strong implementation support.`
      ]
    };
    
    const industryReviews = shortReviews[industry] || shortReviews.consulting;
    return industryReviews[index % industryReviews.length];
  }

  /**
   * Generate corporate client for case studies
   * @private
   */
  generateCorporateClient(industry, index) {
    const corporateClients = {
      'financial-services': [
        { name: 'Regional Manufacturing Corp', industry: 'Manufacturing', size: '500 employees', type: 'Mid-market' },
        { name: 'Tech Innovations LLC', industry: 'Technology', size: '150 employees', type: 'Growth-stage' },
        { name: 'Healthcare Partners Group', industry: 'Healthcare', size: '300 employees', type: 'Professional Services' }
      ],
      'technology': [
        { name: 'Metropolitan Credit Union', industry: 'Financial Services', size: '200 employees', type: 'Regional Financial' },
        { name: 'Advanced Manufacturing Solutions', industry: 'Manufacturing', size: '750 employees', type: 'Industrial' },
        { name: 'Premier Medical Group', industry: 'Healthcare', size: '120 employees', type: 'Medical Practice' }
      ],
      'consulting': [
        { name: 'Growth Dynamics Corp', industry: 'Retail', size: '1,200 employees', type: 'Multi-location Retail' },
        { name: 'Innovation Systems Ltd', industry: 'Technology', size: '400 employees', type: 'Software Company' },
        { name: 'Strategic Holdings Group', industry: 'Investment', size: '85 employees', type: 'Investment Firm' }
      ]
    };
    
    const industryClients = corporateClients[industry] || corporateClients.consulting;
    return industryClients[index % industryClients.length];
  }

  /**
   * Initialize customer profiles
   * @private
   */
  initializeCustomerProfiles() {
    return {
      'financial-services': [
        { title: 'Small Business Owner', companyType: 'Local Business', industry: 'Retail' },
        { title: 'Senior Manager', companyType: 'Technology Company', industry: 'Technology' },
        { title: 'Director of Operations', companyType: 'Manufacturing Company', industry: 'Manufacturing' },
        { title: 'Retired Teacher', companyType: 'Individual Client', industry: 'Education' },
        { title: 'Marketing Executive', companyType: 'Marketing Agency', industry: 'Marketing' },
        { title: 'Physician', companyType: 'Medical Practice', industry: 'Healthcare' }
      ],
      'healthcare': [
        { title: 'Parent', companyType: 'Family', industry: 'Personal' },
        { title: 'Project Manager', companyType: 'Consulting Firm', industry: 'Business' },
        { title: 'Teacher', companyType: 'School District', industry: 'Education' },
        { title: 'Engineer', companyType: 'Tech Company', industry: 'Technology' },
        { title: 'Retiree', companyType: 'Individual', industry: 'Personal' },
        { title: 'Sales Director', companyType: 'Software Company', industry: 'Technology' }
      ],
      'technology': [
        { title: 'CEO', companyType: 'Startup', industry: 'Technology' },
        { title: 'IT Director', companyType: 'Manufacturing Company', industry: 'Manufacturing' },
        { title: 'Operations Manager', companyType: 'Retail Chain', industry: 'Retail' },
        { title: 'Partner', companyType: 'Law Firm', industry: 'Legal' },
        { title: 'CFO', companyType: 'Non-profit Organization', industry: 'Non-profit' },
        { title: 'Practice Manager', companyType: 'Medical Group', industry: 'Healthcare' }
      ],
      'legal': [
        { title: 'Business Owner', companyType: 'Local Business', industry: 'Business' },
        { title: 'Real Estate Developer', companyType: 'Development Company', industry: 'Real Estate' },
        { title: 'HR Director', companyType: 'Manufacturing Company', industry: 'Manufacturing' },
        { title: 'Entrepreneur', companyType: 'Startup', industry: 'Technology' },
        { title: 'Individual Client', companyType: 'Personal Matter', industry: 'Personal' },
        { title: 'Executive', companyType: 'Financial Services', industry: 'Finance' }
      ],
      'consulting': [
        { title: 'CEO', companyType: 'Mid-size Company', industry: 'Business' },
        { title: 'VP of Operations', companyType: 'Retail Chain', industry: 'Retail' },
        { title: 'Director', companyType: 'Non-profit', industry: 'Non-profit' },
        { title: 'COO', companyType: 'Technology Company', industry: 'Technology' },
        { title: 'General Manager', companyType: 'Manufacturing Plant', industry: 'Manufacturing' },
        { title: 'Principal', companyType: 'Investment Firm', industry: 'Finance' }
      ],
      default: [
        { title: 'Business Owner', companyType: 'Local Business', industry: 'Business' },
        { title: 'Manager', companyType: 'Corporation', industry: 'Business' },
        { title: 'Director', companyType: 'Organization', industry: 'Business' },
        { title: 'Executive', companyType: 'Company', industry: 'Business' }
      ]
    };
  }

  /**
   * Initialize testimonial templates
   * @private
   */
  initializeTestimonialTemplates() {
    return {
      'financial-services': [
        "Working with {businessName} has been a game-changer for our financial future. {problem} We were struggling to make sense of our investment options and retirement planning. Their team provided clear guidance and helped us develop a comprehensive strategy that's already showing results. {result} I can't recommend them highly enough.",
        "I was hesitant about working with a financial advisor, but {businessName} exceeded all my expectations. {problem} They took the time to understand our unique situation and goals, then created a personalized plan that addressed everything from tax optimization to college savings. {result} The peace of mind alone has been worth it.",
        "{businessName} transformed how we think about money and investments. {problem} Their expertise in {solution} made all the difference. Within {timeframe}, we saw {specificBenefit}. The team is professional, responsive, and genuinely cares about our success.",
        "After years of managing our finances on our own, we decided to work with {businessName} and wish we had done it sooner. {problem} They streamlined our investments, reduced our tax burden, and set us up for a comfortable retirement. {result} Professional service with a personal touch."
      ],
      'healthcare': [
        "The care I received at {businessName} was exceptional from start to finish. {problem} The medical team was thorough, compassionate, and really listened to my concerns. {result} I felt confident in their treatment plan and saw improvement quickly. Highly recommend to anyone looking for quality healthcare.",
        "I've been a patient at {businessName} for several years now and consistently receive outstanding care. {problem} The staff is knowledgeable, the facilities are modern, and they coordinate everything seamlessly. {result} It's rare to find healthcare providers who truly care about their patients.",
        "{businessName} provided exactly the level of care and attention I was hoping for. {problem} From the initial consultation through follow-up care, everything was handled professionally and efficiently. {result} The entire team made a stressful situation much more manageable.",
        "Outstanding medical care with a personal touch. {problem} The doctors at {businessName} took time to explain everything and involved me in every decision. {result} I felt supported throughout the entire process and am grateful for their expertise."
      ],
      'technology': [
        "{businessName} solved our technology challenges and transformed how our business operates. {problem} Their team understood our needs immediately and proposed solutions that were both practical and innovative. {result} Our productivity has increased significantly and our systems are more reliable than ever.",
        "Working with {businessName} was one of the best business decisions we've made. {problem} They implemented {solution} that not only solved our immediate issues but positioned us for future growth. {result} Professional, knowledgeable, and they deliver on their promises.",
        "The team at {businessName} provided exceptional service from consultation through implementation. {problem} They took time to understand our business and designed a solution that fit perfectly. {result} Our operations are now more efficient and we're better positioned for growth.",
        "{businessName} exceeded our expectations in every way. {problem} Their technical expertise and customer service are outstanding. Within {timeframe}, we experienced {specificBenefit}. I wouldn't hesitate to work with them again."
      ],
      'legal': [
        "{businessName} provided exactly the legal expertise we needed during a complex situation. {problem} Their attorneys were knowledgeable, responsive, and kept us informed throughout the entire process. {result} Professional representation that delivered the outcome we were hoping for.",
        "I was impressed by the level of service and expertise at {businessName}. {problem} They handled our legal matter efficiently and achieved better results than I expected. {result} Clear communication, fair pricing, and excellent results.",
        "The legal team at {businessName} was professional, thorough, and truly understood our needs. {problem} They provided strategic guidance that made all the difference in our case. {result} I would definitely recommend them to anyone needing quality legal representation.",
        "Excellent legal services from start to finish. {problem} The attorneys at {businessName} were well-prepared, strategic, and achieved exactly what we needed. {result} Professional service with the expertise to handle complex legal matters."
      ],
      'consulting': [
        "{businessName} helped us identify and solve critical business challenges that were holding us back. {problem} Their analytical approach and strategic recommendations were exactly what we needed. {result} Our business has improved dramatically since implementing their suggestions.",
        "Working with {businessName} was a turning point for our organization. {problem} They brought fresh perspective and practical solutions that we could actually implement. {result} The ROI has been excellent and we continue to see benefits from their work.",
        "The consulting team at {businessName} provided exceptional strategic guidance. {problem} They understood our industry and challenges immediately, then developed a comprehensive plan that addressed all our concerns. {result} Professional service that delivered measurable results.",
        "{businessName} transformed how we approach our business challenges. {problem} Their expertise in {solution} was evident from day one. Within {timeframe}, we achieved {specificBenefit}. Outstanding consulting services that actually deliver results."
      ],
      default: [
        "Working with {businessName} exceeded all our expectations. {problem} Their professional approach and expertise made all the difference. {result} I would definitely recommend their services to anyone looking for quality and results.",
        "The team at {businessName} provided outstanding service from start to finish. {problem} They understood our needs and delivered solutions that worked perfectly for our situation. {result} Professional, reliable, and results-driven.",
        "{businessName} transformed our approach to {solution}. {problem} Their expertise and guidance helped us achieve goals we didn't think were possible. {result} Excellent service and exceptional results."
      ]
    };
  }

  /**
   * Utility methods for name generation and other functions
   * @private
   */
  initializeNameGenerator() {
    return {
      firstNames: [
        'Michael', 'Sarah', 'David', 'Jennifer', 'Robert', 'Lisa', 'James', 'Karen',
        'John', 'Nancy', 'William', 'Betty', 'Richard', 'Helen', 'Joseph', 'Sandra',
        'Thomas', 'Donna', 'Christopher', 'Carol', 'Daniel', 'Ruth', 'Paul', 'Sharon',
        'Mark', 'Michelle', 'Donald', 'Laura', 'Steven', 'Sarah'
      ],
      lastNames: [
        'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez',
        'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas',
        'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White',
        'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker'
      ]
    };
  }

  generateFirstName() {
    return this.randomChoice(this.nameGenerator.firstNames);
  }

  generateLastName() {
    return this.randomChoice(this.nameGenerator.lastNames);
  }

  generateLastInitial() {
    return this.randomChoice(this.nameGenerator.lastNames)[0];
  }

  generateLocation() {
    const locations = [
      'New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX', 'Phoenix, AZ',
      'Philadelphia, PA', 'San Antonio, TX', 'San Diego, CA', 'Dallas, TX', 'San Jose, CA',
      'Austin, TX', 'Jacksonville, FL', 'Fort Worth, TX', 'Columbus, OH', 'Charlotte, NC',
      'San Francisco, CA', 'Indianapolis, IN', 'Seattle, WA', 'Denver, CO', 'Washington, DC'
    ];
    return this.randomChoice(locations);
  }

  generateCompanyName(companyType) {
    const prefixes = ['Advanced', 'Premier', 'Global', 'Regional', 'Strategic', 'Elite', 'Professional'];
    const suffixes = ['Solutions', 'Group', 'Partners', 'Corporation', 'LLC', 'Associates', 'Industries'];
    
    if (companyType.includes('Local')) {
      return `${this.randomChoice(['Metro', 'City', 'Downtown', 'Regional'])} ${this.randomChoice(['Business', 'Services', 'Solutions'])}`;
    }
    
    return `${this.randomChoice(prefixes)} ${this.randomChoice(suffixes)}`;
  }

  generateRating() {
    // Weighted towards higher ratings (4-5 stars)
    const weights = [0, 0, 5, 25, 35, 35]; // 0, 1, 2, 3, 4, 5 stars
    const random = Math.random() * 100;
    let cumulative = 0;
    
    for (let i = 0; i < weights.length; i++) {
      cumulative += weights[i];
      if (random <= cumulative) {
        return i;
      }
    }
    return 5; // Default to 5 stars
  }

  generateDate() {
    const now = new Date();
    const monthsAgo = Math.floor(Math.random() * 24); // Up to 2 years ago
    return new Date(now.getFullYear(), now.getMonth() - monthsAgo, Math.floor(Math.random() * 28) + 1);
  }

  generateAverageRating() {
    return 4.6 + (Math.random() * 0.3); // Between 4.6 and 4.9
  }

  generateTotalReviewCount() {
    return Math.floor(Math.random() * 200) + 50; // Between 50 and 250 reviews
  }

  getTestimonialCount() {
    return Math.floor(Math.random() * 4) + 6; // Between 6 and 9 testimonials
  }

  randomChoice(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  selectProblem(industry, index) {
    const problems = this.industryProblems[industry] || this.industryProblems.default;
    return problems[index % problems.length];
  }

  selectSolution(services, index) {
    return services[index % services.length] || { name: 'Professional Services', description: 'expert guidance and solutions' };
  }

  generateResult(industry) {
    const results = {
      'financial-services': [
        'increased our portfolio returns by 18%',
        'saved us over $15,000 in taxes',
        'helped us reach our retirement goals 5 years early',
        'reduced our investment fees by 60%'
      ],
      'healthcare': [
        'improved my health significantly',
        'caught a condition early that could have been serious',
        'helped me manage my chronic condition effectively',
        'provided peace of mind about my health'
      ],
      'technology': [
        'increased our productivity by 40%',
        'reduced our IT costs by 30%',
        'eliminated our system downtime',
        'improved our security posture dramatically'
      ]
    };
    
    const industryResults = results[industry] || results['technology'];
    return this.randomChoice(industryResults);
  }

  generateTimeframe() {
    const timeframes = ['3 months', '6 months', 'the first year', 'just a few weeks', 'less than 90 days'];
    return this.randomChoice(timeframes);
  }

  generateSpecificBenefit(industry) {
    const benefits = {
      'financial-services': ['better returns', 'significant tax savings', 'improved financial security', 'clearer investment strategy'],
      'healthcare': ['better health outcomes', 'peace of mind', 'improved quality of life', 'better understanding of my condition'],
      'technology': ['improved efficiency', 'better security', 'reduced costs', 'increased productivity']
    };
    
    const industryBenefits = benefits[industry] || benefits['technology'];
    return this.randomChoice(industryBenefits);
  }

  initializeIndustryProblems() {
    return {
      'financial-services': [
        { description: 'We were paying too much in fees and not getting the returns we expected from our investments.' },
        { description: 'Our retirement planning was scattered across multiple accounts and we had no clear strategy.' },
        { description: 'We were losing money to taxes and needed better planning to optimize our financial situation.' },
        { description: 'Managing our portfolio was taking too much time and we lacked the expertise to make good decisions.' }
      ],
      'healthcare': [
        { description: 'I was having persistent health issues that other doctors couldn\'t diagnose properly.' },
        { description: 'We needed a healthcare provider who would take time to really understand our family\'s needs.' },
        { description: 'Managing my chronic condition was becoming overwhelming and affecting my quality of life.' },
        { description: 'I wanted preventive care that would help me stay healthy rather than just treating problems.' }
      ],
      'technology': [
        { description: 'Our IT systems were outdated and causing constant productivity issues for our team.' },
        { description: 'We were experiencing frequent security breaches and needed better cybersecurity measures.' },
        { description: 'Our technology costs were spiraling out of control without delivering proportional value.' },
        { description: 'We needed to modernize our infrastructure but didn\'t have the internal expertise.' }
      ],
      default: [
        { description: 'We were facing challenges that required specialized expertise we didn\'t have internally.' },
        { description: 'Our current approach wasn\'t delivering the results we needed for our business.' },
        { description: 'We needed professional guidance to navigate a complex situation.' }
      ]
    };
  }

  // Additional methods for platform selection, case studies, etc.
  selectReviewPlatform(industry) {
    const platforms = {
      'financial-services': ['Google Reviews', 'Yelp', 'Better Business Bureau', 'Financial Planning Association'],
      'healthcare': ['Google Reviews', 'Healthgrades', 'Yelp', 'Vitals'],
      'technology': ['Google Reviews', 'Clutch', 'G2', 'TrustPilot'],
      'legal': ['Google Reviews', 'Avvo', 'Martindale-Hubbell', 'Better Business Bureau'],
      'consulting': ['Google Reviews', 'Clutch', 'LinkedIn', 'G2']
    };
    
    const industryPlatforms = platforms[industry] || platforms['consulting'];
    return this.randomChoice(industryPlatforms);
  }

  getReviewPlatforms(industry) {
    const platforms = {
      'financial-services': ['Google Reviews', 'Yelp', 'Better Business Bureau'],
      'healthcare': ['Google Reviews', 'Healthgrades', 'Vitals'],
      'technology': ['Google Reviews', 'Clutch', 'G2'],
      'legal': ['Google Reviews', 'Avvo', 'Martindale-Hubbell'],
      'consulting': ['Google Reviews', 'Clutch', 'LinkedIn']
    };
    
    return platforms[industry] || platforms['consulting'];
  }

  generateHelpfulCount() {
    return Math.floor(Math.random() * 25) + 1; // 1-25 helpful votes
  }

  generateBusinessChallenge(industry, index) {
    const challenges = {
      'financial-services': [
        { title: 'Portfolio Optimization and Risk Management', description: 'Complex investment portfolio requiring strategic restructuring and risk mitigation.' },
        { title: 'Multi-Generational Wealth Transfer', description: 'Estate planning for high-net-worth family with complex tax implications.' },
        { title: 'Corporate Retirement Plan Optimization', description: 'Employee benefits optimization and fiduciary compliance for growing company.' }
      ],
      'technology': [
        { title: 'Digital Transformation Initiative', description: 'Legacy system modernization and cloud migration for operational efficiency.' },
        { title: 'Cybersecurity Infrastructure Overhaul', description: 'Comprehensive security assessment and implementation of enterprise-grade protection.' },
        { title: 'Scalable IT Infrastructure Design', description: 'Technology infrastructure to support rapid business growth and expansion.' }
      ],
      'consulting': [
        { title: 'Operational Efficiency Improvement', description: 'Process optimization and cost reduction initiative across multiple departments.' },
        { title: 'Market Expansion Strategy', description: 'Strategic planning for entry into new geographic markets and customer segments.' },
        { title: 'Organizational Restructuring', description: 'Change management and restructuring to improve performance and competitiveness.' }
      ]
    };
    
    const industryChallenges = challenges[industry] || challenges['consulting'];
    return industryChallenges[index % industryChallenges.length];
  }

  generateSolutionApproach(services, industry, index) {
    // This would generate a detailed solution approach based on available services
    return {
      phase1: 'Discovery and Analysis',
      phase2: 'Strategy Development',
      phase3: 'Implementation',
      phase4: 'Monitoring and Optimization',
      keyServices: services.slice(0, 3).map(s => s.name)
    };
  }

  generateResults(industry, index) {
    const results = {
      'financial-services': [
        'Achieved 23% improvement in portfolio performance while reducing risk by 15%',
        'Successfully transferred $2.3M in assets with 40% reduction in tax liability',
        'Improved employee participation by 35% and reduced plan costs by 18%'
      ],
      'technology': [
        'Reduced operational costs by 32% while improving system reliability by 99.5%',
        'Eliminated security incidents and achieved compliance with industry standards',
        'Enabled 300% business growth with scalable technology infrastructure'
      ],
      'consulting': [
        'Achieved 28% reduction in operational costs and 15% improvement in productivity',
        'Successfully launched in 3 new markets with $4.2M in first-year revenue',
        'Completed restructuring with 25% improvement in performance metrics'
      ]
    };
    
    const industryResults = results[industry] || results['consulting'];
    return industryResults[index % industryResults.length];
  }

  generateTimeline(industry) {
    const timelines = {
      'financial-services': '6-8 months',
      'technology': '4-6 months',
      'consulting': '8-12 months',
      'legal': '3-9 months',
      'healthcare': '2-4 months'
    };
    
    return timelines[industry] || '6-8 months';
  }

  generateExecutiveQuote(client, results) {
    const quotes = [
      `"The results exceeded our expectations. ${results} The team's expertise and professionalism made this a seamless experience."`,
      `"This partnership transformed our business. ${results} I would highly recommend their services to any organization looking for real results."`,
      `"Outstanding work from start to finish. ${results} Their strategic approach and attention to detail made all the difference."`
    ];
    
    return this.randomChoice(quotes);
  }

  generateMetrics(industry, index) {
    const metrics = {
      'financial-services': [
        { metric: 'Portfolio Performance', improvement: '+23%' },
        { metric: 'Risk Reduction', improvement: '-15%' },
        { metric: 'Tax Savings', improvement: '$45,000' }
      ],
      'technology': [
        { metric: 'System Uptime', improvement: '99.9%' },
        { metric: 'Cost Reduction', improvement: '-32%' },
        { metric: 'Security Incidents', improvement: '0' }
      ],
      'consulting': [
        { metric: 'Operational Efficiency', improvement: '+28%' },
        { metric: 'Revenue Growth', improvement: '+15%' },
        { metric: 'Cost Savings', improvement: '$280,000' }
      ]
    };
    
    return metrics[industry] || metrics['consulting'];
  }
}

module.exports = TestimonialGenerator;