/**
 * Team Generator - Creates realistic team member profiles
 * Generates believable team profiles with industry-appropriate backgrounds and expertise
 */

class TeamGenerator {
  constructor() {
    this.industryRoles = this.initializeIndustryRoles();
    this.qualifications = this.initializeQualifications();
    this.experienceTemplates = this.initializeExperienceTemplates();
    this.bioTemplates = this.initializeBioTemplates();
    this.nameGenerator = this.initializeNameGenerator();
    this.skillsets = this.initializeSkillsets();
  }

  /**
   * Generate team profiles for a business
   * @param {Object} config - Team generation configuration
   * @returns {Object} Complete team structure with profiles
   */
  generateTeam(config) {
    const { industry, businessSize, location } = config;
    
    const teamStructure = this.getTeamStructure(businessSize);
    const teamMembers = [];
    
    // Generate leadership team
    const leadership = this.generateLeadership(industry, teamStructure.leadership, location);
    teamMembers.push(...leadership);
    
    // Generate core team members
    const coreTeam = this.generateCoreTeam(industry, teamStructure.coreTeam, location);
    teamMembers.push(...coreTeam);
    
    // Generate supporting team (if needed)
    if (teamStructure.supportingTeam > 0) {
      const supportingTeam = this.generateSupportingTeam(industry, teamStructure.supportingTeam, location);
      teamMembers.push(...supportingTeam);
    }
    
    return {
      totalMembers: teamMembers.length,
      structure: teamStructure,
      members: teamMembers,
      organizationChart: this.generateOrgChart(teamMembers),
      companyValues: this.generateCompanyValues(industry),
      teamStats: this.generateTeamStats(teamMembers, industry)
    };
  }

  /**
   * Generate leadership team
   * @private
   */
  generateLeadership(industry, count, location) {
    const leaders = [];
    const leadershipRoles = this.getLeadershipRoles(industry);
    
    for (let i = 0; i < Math.min(count, leadershipRoles.length); i++) {
      const role = leadershipRoles[i];
      const profile = this.generateTeamMemberProfile(role, industry, 'leadership', location, i);
      leaders.push(profile);
    }
    
    return leaders;
  }

  /**
   * Generate core team members
   * @private
   */
  generateCoreTeam(industry, count, location) {
    const coreTeam = [];
    const coreRoles = this.getCoreRoles(industry);
    
    for (let i = 0; i < count; i++) {
      const role = coreRoles[i % coreRoles.length];
      const profile = this.generateTeamMemberProfile(role, industry, 'core', location, i);
      coreTeam.push(profile);
    }
    
    return coreTeam;
  }

  /**
   * Generate supporting team members
   * @private
   */
  generateSupportingTeam(industry, count, location) {
    const supportingTeam = [];
    const supportingRoles = this.getSupportingRoles(industry);
    
    for (let i = 0; i < count; i++) {
      const role = supportingRoles[i % supportingRoles.length];
      const profile = this.generateTeamMemberProfile(role, industry, 'supporting', location, i);
      supportingTeam.push(profile);
    }
    
    return supportingTeam;
  }

  /**
   * Generate individual team member profile
   * @private
   */
  generateTeamMemberProfile(role, industry, level, location, index) {
    const name = this.generateName();
    const experience = this.generateExperience(industry, role, level);
    const qualifications = this.generateQualificationsForRole(role, industry);
    const bio = this.generateBio(name, role, industry, experience, level);
    const expertise = this.generateExpertise(role, industry);
    
    return {
      id: `team-member-${index + 1}`,
      name: name,
      title: role.title,
      department: role.department,
      level: level,
      bio: bio,
      experience: experience,
      qualifications: qualifications,
      expertise: expertise,
      skills: this.generateSkills(role, industry),
      education: this.generateEducation(role, industry),
      certifications: this.generateCertifications(role, industry),
      location: location,
      yearsWithCompany: this.generateTenure(level),
      specializations: this.generateSpecializations(role, industry),
      achievements: this.generateAchievements(role, industry),
      linkedIn: this.generateLinkedInProfile(name),
      photo: null, // Would be generated or linked in real implementation
      featured: level === 'leadership' || index < 3
    };
  }

  /**
   * Generate realistic name
   * @private
   */
  generateName() {
    const firstName = this.randomChoice(this.nameGenerator.firstNames);
    const lastName = this.randomChoice(this.nameGenerator.lastNames);
    return `${firstName} ${lastName}`;
  }

  /**
   * Generate experience description
   * @private
   */
  generateExperience(industry, role, level) {
    const experienceRanges = {
      leadership: { min: 15, max: 25 },
      core: { min: 8, max: 15 },
      supporting: { min: 3, max: 8 }
    };
    
    const range = experienceRanges[level];
    const years = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
    
    const templates = this.experienceTemplates[industry] || this.experienceTemplates.default;
    const roleTemplates = templates[role.category] || templates.general;
    const template = this.randomChoice(roleTemplates);
    
    return {
      totalYears: years,
      description: template.replace('{years}', years).replace('{industry}', this.humanizeIndustry(industry))
    };
  }

  /**
   * Generate bio text
   * @private
   */
  generateBio(name, role, industry, experience, level) {
    const templates = this.bioTemplates[level] || this.bioTemplates.core;
    const template = this.randomChoice(templates);
    
    const firstName = name.split(' ')[0];
    const industrySpecific = this.getIndustrySpecificBioElement(industry, role);
    
    return template
      .replace('{firstName}', firstName)
      .replace('{name}', name)
      .replace('{title}', role.title)
      .replace('{years}', experience.totalYears)
      .replace('{industry}', this.humanizeIndustry(industry))
      .replace('{specialization}', industrySpecific)
      .replace('{department}', role.department);
  }

  /**
   * Generate qualifications for specific role
   * @private
   */
  generateQualificationsForRole(role, industry) {
    const industryQualifications = this.qualifications[industry] || this.qualifications.default;
    const roleQualifications = industryQualifications[role.category] || industryQualifications.general;
    
    // Select 2-4 relevant qualifications
    const count = Math.floor(Math.random() * 3) + 2;
    return this.shuffleArray([...roleQualifications]).slice(0, count);
  }

  /**
   * Generate expertise areas
   * @private
   */
  generateExpertise(role, industry) {
    const expertise = {
      'financial-services': {
        leadership: ['Wealth Management', 'Investment Strategy', 'Financial Planning', 'Risk Management'],
        advisor: ['Portfolio Management', 'Retirement Planning', 'Tax Strategy', 'Estate Planning'],
        analyst: ['Market Analysis', 'Investment Research', 'Financial Modeling', 'Risk Assessment']
      },
      'healthcare': {
        leadership: ['Healthcare Administration', 'Clinical Operations', 'Quality Improvement', 'Patient Care'],
        physician: ['Internal Medicine', 'Preventive Care', 'Chronic Disease Management', 'Patient Education'],
        nurse: ['Patient Care', 'Care Coordination', 'Health Education', 'Clinical Assessment']
      },
      'technology': {
        leadership: ['Technology Strategy', 'Digital Transformation', 'Team Leadership', 'Product Development'],
        developer: ['Software Development', 'System Architecture', 'Database Design', 'API Development'],
        consultant: ['IT Strategy', 'Technology Implementation', 'Process Optimization', 'System Integration']
      },
      'legal': {
        leadership: ['Legal Strategy', 'Practice Management', 'Client Relations', 'Business Development'],
        attorney: ['Legal Research', 'Case Management', 'Client Counseling', 'Litigation Strategy'],
        paralegal: ['Legal Research', 'Document Preparation', 'Case Support', 'Client Communication']
      },
      'consulting': {
        leadership: ['Strategic Planning', 'Business Development', 'Client Relations', 'Team Management'],
        consultant: ['Business Analysis', 'Process Improvement', 'Strategic Planning', 'Change Management'],
        analyst: ['Data Analysis', 'Market Research', 'Financial Modeling', 'Report Writing']
      }
    };
    
    const industryExpertise = expertise[industry] || expertise.consulting;
    const roleExpertise = industryExpertise[role.category] || industryExpertise.consultant;
    
    // Select 3-4 expertise areas
    return this.shuffleArray([...roleExpertise]).slice(0, 4);
  }

  /**
   * Generate skills list
   * @private
   */
  generateSkills(role, industry) {
    const industrySkills = this.skillsets[industry] || this.skillsets.default;
    const roleSkills = industrySkills[role.category] || industrySkills.general;
    
    // Select 4-6 skills
    const count = Math.floor(Math.random() * 3) + 4;
    return this.shuffleArray([...roleSkills]).slice(0, count);
  }

  /**
   * Generate education background
   * @private
   */
  generateEducation(role, industry) {
    const educationLevels = {
      leadership: ['MBA', 'Masters', 'PhD'],
      core: ['Masters', 'Bachelors', 'Professional Degree'],
      supporting: ['Bachelors', 'Associates', 'Certification']
    };
    
    const degrees = {
      'financial-services': {
        MBA: ['MBA in Finance', 'MBA in Business Administration'],
        Masters: ['MS in Finance', 'MS in Economics', 'MS in Accounting'],
        Bachelors: ['BS in Finance', 'BS in Economics', 'BS in Business Administration'],
        'Professional Degree': ['CPA', 'CFP', 'CFA']
      },
      'healthcare': {
        'Professional Degree': ['MD', 'DO', 'RN', 'NP'],
        Masters: ['MSN', 'MHA', 'MPH'],
        Bachelors: ['BSN', 'BS in Healthcare Administration', 'BS in Biology']
      },
      'technology': {
        Masters: ['MS in Computer Science', 'MS in Information Technology', 'MS in Engineering'],
        Bachelors: ['BS in Computer Science', 'BS in Information Technology', 'BS in Engineering']
      },
      'legal': {
        'Professional Degree': ['JD', 'LLM'],
        Masters: ['MA in Legal Studies'],
        Bachelors: ['BA in Political Science', 'BA in History', 'BS in Business']
      }
    };
    
    const levelOptions = educationLevels[role.level] || educationLevels.core;
    const level = this.randomChoice(levelOptions);
    
    const industryDegrees = degrees[industry] || degrees['technology'];
    const degreeOptions = industryDegrees[level] || ['BS in Business Administration'];
    const degree = this.randomChoice(degreeOptions);
    
    const universities = [
      'Harvard University', 'Stanford University', 'MIT', 'University of Pennsylvania',
      'Northwestern University', 'University of Chicago', 'Columbia University',
      'New York University', 'University of California Berkeley', 'Duke University',
      'University of Michigan', 'Georgetown University', 'Boston University',
      'Northeastern University', 'George Washington University'
    ];
    
    return {
      degree: degree,
      institution: this.randomChoice(universities),
      year: this.generateGraduationYear(role.level)
    };
  }

  /**
   * Generate certifications
   * @private
   */
  generateCertifications(role, industry) {
    const certifications = {
      'financial-services': ['CFA', 'CFP', 'CPA', 'FRM', 'CAIA', 'Series 7', 'Series 66'],
      'healthcare': ['Board Certification', 'ACLS', 'BLS', 'CCRN', 'CEN', 'PCCN'],
      'technology': ['AWS Certified', 'Microsoft Certified', 'Cisco Certified', 'CompTIA', 'PMP', 'Scrum Master'],
      'legal': ['State Bar Admission', 'Trial Advocacy Certification', 'Mediation Certification'],
      'consulting': ['PMP', 'Six Sigma', 'Change Management', 'Lean Certification']
    };
    
    const industryCerts = certifications[industry] || certifications.consulting;
    const count = Math.floor(Math.random() * 3) + 1; // 1-3 certifications
    
    return this.shuffleArray([...industryCerts]).slice(0, count);
  }

  /**
   * Get team structure based on business size
   * @private
   */
  getTeamStructure(businessSize) {
    const structures = {
      small: { leadership: 2, coreTeam: 3, supportingTeam: 0 },
      medium: { leadership: 3, coreTeam: 5, supportingTeam: 2 },
      large: { leadership: 4, coreTeam: 8, supportingTeam: 4 }
    };
    
    return structures[businessSize] || structures.medium;
  }

  /**
   * Get leadership roles by industry
   * @private
   */
  getLeadershipRoles(industry) {
    const roles = {
      'financial-services': [
        { title: 'Managing Partner', department: 'Leadership', category: 'leadership' },
        { title: 'Chief Investment Officer', department: 'Investments', category: 'leadership' },
        { title: 'Director of Financial Planning', department: 'Planning', category: 'leadership' }
      ],
      'healthcare': [
        { title: 'Medical Director', department: 'Clinical', category: 'leadership' },
        { title: 'Chief Operating Officer', department: 'Operations', category: 'leadership' },
        { title: 'Director of Nursing', department: 'Nursing', category: 'leadership' }
      ],
      'technology': [
        { title: 'Chief Technology Officer', department: 'Technology', category: 'leadership' },
        { title: 'VP of Engineering', department: 'Engineering', category: 'leadership' },
        { title: 'Director of Solutions', department: 'Solutions', category: 'leadership' }
      ],
      'legal': [
        { title: 'Managing Partner', department: 'Leadership', category: 'leadership' },
        { title: 'Senior Partner', department: 'Legal', category: 'leadership' },
        { title: 'Director of Business Development', department: 'Business Development', category: 'leadership' }
      ],
      'consulting': [
        { title: 'Managing Director', department: 'Leadership', category: 'leadership' },
        { title: 'Senior Partner', department: 'Consulting', category: 'leadership' },
        { title: 'Practice Director', department: 'Operations', category: 'leadership' }
      ]
    };
    
    return roles[industry] || roles.consulting;
  }

  /**
   * Get core roles by industry
   * @private
   */
  getCoreRoles(industry) {
    const roles = {
      'financial-services': [
        { title: 'Senior Financial Advisor', department: 'Advisory', category: 'advisor' },
        { title: 'Investment Analyst', department: 'Research', category: 'analyst' },
        { title: 'Financial Planner', department: 'Planning', category: 'advisor' },
        { title: 'Portfolio Manager', department: 'Investments', category: 'advisor' },
        { title: 'Client Relations Manager', department: 'Client Services', category: 'advisor' }
      ],
      'healthcare': [
        { title: 'Senior Physician', department: 'Clinical', category: 'physician' },
        { title: 'Nurse Practitioner', department: 'Clinical', category: 'nurse' },
        { title: 'Practice Manager', department: 'Administration', category: 'administrator' },
        { title: 'Clinical Coordinator', department: 'Clinical', category: 'nurse' }
      ],
      'technology': [
        { title: 'Senior Software Engineer', department: 'Engineering', category: 'developer' },
        { title: 'Solutions Architect', department: 'Architecture', category: 'consultant' },
        { title: 'IT Consultant', department: 'Consulting', category: 'consultant' },
        { title: 'Systems Administrator', department: 'Operations', category: 'consultant' },
        { title: 'Project Manager', department: 'Project Management', category: 'consultant' }
      ],
      'legal': [
        { title: 'Senior Attorney', department: 'Legal', category: 'attorney' },
        { title: 'Associate Attorney', department: 'Legal', category: 'attorney' },
        { title: 'Legal Counsel', department: 'Legal', category: 'attorney' },
        { title: 'Senior Paralegal', department: 'Legal Support', category: 'paralegal' }
      ],
      'consulting': [
        { title: 'Senior Consultant', department: 'Consulting', category: 'consultant' },
        { title: 'Principal Consultant', department: 'Consulting', category: 'consultant' },
        { title: 'Business Analyst', department: 'Analysis', category: 'analyst' },
        { title: 'Strategy Consultant', department: 'Strategy', category: 'consultant' }
      ]
    };
    
    return roles[industry] || roles.consulting;
  }

  /**
   * Initialize all the data structures
   * @private
   */
  initializeIndustryRoles() {
    // This is implemented through the specific role getter methods above
    return {};
  }

  initializeQualifications() {
    return {
      'financial-services': {
        leadership: ['MBA in Finance', 'CFA Charter', '20+ years experience', 'Series 7 & 66 Licensed'],
        advisor: ['CFP Certification', 'Series 7 Licensed', 'Fiduciary Standard', 'Advanced Planning'],
        analyst: ['CFA Level II', 'Financial Modeling', 'Investment Research', 'Market Analysis']
      },
      'healthcare': {
        leadership: ['MD/MBA', 'Healthcare Administration', 'Clinical Excellence', 'Quality Improvement'],
        physician: ['Board Certified', 'Medical Degree', 'Residency Training', 'Continuing Education'],
        nurse: ['Licensed RN', 'BSN Degree', 'Clinical Certification', 'Patient Care Excellence']
      },
      'technology': {
        leadership: ['MS Computer Science', 'Technology Leadership', 'Digital Transformation', 'Team Building'],
        developer: ['CS Degree', 'Software Engineering', 'Full Stack Development', 'Agile Methodology'],
        consultant: ['IT Strategy', 'System Implementation', 'Project Management', 'Client Relations']
      },
      default: {
        general: ['Professional Experience', 'Industry Knowledge', 'Client Focus', 'Results-Driven']
      }
    };
  }

  initializeExperienceTemplates() {
    return {
      'financial-services': {
        leadership: [
          'Over {years} years of leadership experience in financial services, specializing in wealth management and investment strategy.',
          '{years} years of experience building and leading high-performing financial advisory teams.',
          'Extensive {years}-year background in {industry} with expertise in strategic planning and business development.'
        ],
        advisor: [
          '{years} years of experience providing comprehensive financial planning and investment management services.',
          'Over {years} years helping individuals and families achieve their financial goals through personalized strategies.',
          '{years} years of expertise in portfolio management and financial planning for high-net-worth clients.'
        ],
        analyst: [
          '{years} years of experience in investment research and financial analysis.',
          'Over {years} years of market analysis and investment research experience.',
          '{years} years specializing in financial modeling and investment evaluation.'
        ]
      },
      'healthcare': {
        leadership: [
          '{years} years of healthcare leadership experience focusing on clinical excellence and operational efficiency.',
          'Over {years} years leading medical teams and improving patient care outcomes.',
          '{years} years of experience in healthcare administration and quality improvement.'
        ],
        physician: [
          '{years} years of clinical experience providing comprehensive medical care.',
          'Over {years} years of medical practice with expertise in preventive care and chronic disease management.',
          '{years} years dedicated to patient care and medical excellence.'
        ],
        nurse: [
          '{years} years of nursing experience with expertise in patient care and clinical coordination.',
          'Over {years} years providing compassionate nursing care and patient education.',
          '{years} years of clinical nursing experience across multiple healthcare settings.'
        ]
      },
      'technology': {
        leadership: [
          '{years} years of technology leadership experience driving digital transformation initiatives.',
          'Over {years} years leading technology teams and delivering innovative solutions.',
          '{years} years of experience in technology strategy and organizational growth.'
        ],
        developer: [
          '{years} years of software development experience building scalable applications.',
          'Over {years} years of full-stack development expertise across multiple technologies.',
          '{years} years specializing in software engineering and system architecture.'
        ],
        consultant: [
          '{years} years of technology consulting experience helping organizations optimize their IT infrastructure.',
          'Over {years} years providing strategic technology guidance and implementation services.',
          '{years} years of expertise in IT strategy and digital transformation.'
        ]
      },
      default: {
        general: [
          '{years} years of professional experience in {industry} with expertise in client service and results delivery.',
          'Over {years} years of experience providing exceptional service and strategic guidance.',
          '{years} years dedicated to professional excellence and client success.'
        ]
      }
    };
  }

  initializeBioTemplates() {
    return {
      leadership: [
        '{name} brings over {years} years of leadership experience to our team. As {title}, {firstName} oversees strategic planning and ensures our commitment to excellence in {industry}. {firstName} is passionate about {specialization} and building lasting client relationships.',
        'With {years} years in {industry}, {name} leads our team with expertise in {specialization}. As {title}, {firstName} is committed to delivering exceptional results and fostering innovation within our organization.',
        '{firstName} has spent {years} years building expertise in {industry} and leading high-performing teams. As {title}, {name} focuses on strategic growth and maintaining our reputation for excellence in {specialization}.'
      ],
      core: [
        '{name} is a dedicated {title} with {years} years of experience in {industry}. {firstName} specializes in {specialization} and is committed to delivering outstanding results for our clients.',
        'With {years} years of professional experience, {name} brings deep expertise in {specialization} to our {department} team. {firstName} is known for exceptional client service and innovative solutions.',
        '{firstName} has built a strong reputation over {years} years in {industry}. As {title}, {name} combines technical expertise with genuine care for client success, specializing in {specialization}.'
      ],
      supporting: [
        '{name} is a valuable member of our {department} team, bringing {years} years of experience in {industry}. {firstName} is dedicated to supporting our clients and ensuring smooth operations.',
        'With {years} years of experience, {name} plays an important role in our team as {title}. {firstName} is committed to excellence and supporting our mission of delivering exceptional service.',
        '{firstName} brings {years} years of professional experience to our team. As {title}, {name} is dedicated to client success and operational excellence.'
      ]
    };
  }

  initializeNameGenerator() {
    return {
      firstNames: [
        'Michael', 'Sarah', 'David', 'Jennifer', 'Robert', 'Lisa', 'James', 'Karen',
        'John', 'Nancy', 'William', 'Betty', 'Richard', 'Helen', 'Joseph', 'Sandra',
        'Thomas', 'Donna', 'Christopher', 'Carol', 'Daniel', 'Ruth', 'Paul', 'Sharon',
        'Mark', 'Michelle', 'Donald', 'Laura', 'Steven', 'Sarah', 'Kenneth', 'Kimberly',
        'Joshua', 'Deborah', 'Kevin', 'Dorothy', 'Brian', 'Lisa', 'George', 'Nancy',
        'Timothy', 'Karen', 'Ronald', 'Betty', 'Jason', 'Helen', 'Edward', 'Sandra',
        'Jeffrey', 'Donna', 'Ryan', 'Carol', 'Jacob', 'Ruth', 'Gary', 'Sharon',
        'Nicholas', 'Michelle', 'Eric', 'Laura', 'Jonathan', 'Sarah', 'Stephen', 'Kimberly',
        'Larry', 'Deborah', 'Justin', 'Dorothy', 'Scott', 'Amy', 'Brandon', 'Angela',
        'Benjamin', 'Ashley', 'Samuel', 'Brenda', 'Gregory', 'Emma', 'Alexander', 'Olivia'
      ],
      lastNames: [
        'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez',
        'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas',
        'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White',
        'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
        'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill',
        'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell',
        'Mitchell', 'Carter', 'Roberts', 'Gomez', 'Phillips', 'Evans', 'Turner',
        'Diaz', 'Parker', 'Cruz', 'Edwards', 'Collins', 'Reyes', 'Stewart', 'Morris',
        'Morales', 'Murphy', 'Cook', 'Rogers', 'Gutierrez', 'Ortiz', 'Morgan',
        'Cooper', 'Peterson', 'Bailey', 'Reed', 'Kelly', 'Howard', 'Ramos', 'Kim'
      ]
    };
  }

  initializeSkillsets() {
    return {
      'financial-services': {
        leadership: ['Strategic Planning', 'Team Leadership', 'Business Development', 'Client Relations', 'Risk Management'],
        advisor: ['Financial Planning', 'Portfolio Management', 'Client Counseling', 'Risk Assessment', 'Tax Planning'],
        analyst: ['Financial Modeling', 'Market Research', 'Data Analysis', 'Investment Analysis', 'Report Writing']
      },
      'healthcare': {
        leadership: ['Healthcare Administration', 'Quality Improvement', 'Staff Management', 'Strategic Planning', 'Regulatory Compliance'],
        physician: ['Clinical Diagnosis', 'Patient Care', 'Medical Research', 'Treatment Planning', 'Health Education'],
        nurse: ['Patient Assessment', 'Care Coordination', 'Health Education', 'Clinical Skills', 'Documentation']
      },
      'technology': {
        leadership: ['Technology Strategy', 'Team Management', 'Digital Transformation', 'Project Management', 'Innovation'],
        developer: ['Software Development', 'System Design', 'Database Management', 'API Development', 'Testing'],
        consultant: ['IT Strategy', 'System Analysis', 'Project Management', 'Client Communication', 'Implementation']
      },
      default: {
        general: ['Problem Solving', 'Communication', 'Project Management', 'Client Service', 'Team Collaboration']
      }
    };
  }

  /**
   * Utility methods
   * @private
   */
  getSupportingRoles(industry) {
    const roles = {
      'financial-services': [
        { title: 'Client Service Associate', department: 'Client Services', category: 'support' },
        { title: 'Operations Coordinator', department: 'Operations', category: 'support' }
      ],
      'healthcare': [
        { title: 'Medical Assistant', department: 'Clinical Support', category: 'support' },
        { title: 'Administrative Coordinator', department: 'Administration', category: 'support' }
      ],
      'technology': [
        { title: 'Technical Support Specialist', department: 'Support', category: 'support' },
        { title: 'Operations Coordinator', department: 'Operations', category: 'support' }
      ]
    };
    
    return roles[industry] || roles['technology'];
  }

  generateTenure(level) {
    const ranges = {
      leadership: { min: 8, max: 15 },
      core: { min: 3, max: 8 },
      supporting: { min: 1, max: 4 }
    };
    
    const range = ranges[level] || ranges.core;
    return Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
  }

  generateGraduationYear(level) {
    const currentYear = new Date().getFullYear();
    const ageRanges = {
      leadership: { min: 45, max: 60 },
      core: { min: 30, max: 45 },
      supporting: { min: 25, max: 35 }
    };
    
    const range = ageRanges[level] || ageRanges.core;
    const age = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
    return currentYear - age + 22; // Assuming graduation at 22
  }

  generateSpecializations(role, industry) {
    // Generate 1-2 specializations based on role and industry
    const specializations = this.generateExpertise(role, industry);
    return specializations.slice(0, 2);
  }

  generateAchievements(role, industry) {
    const achievements = {
      'financial-services': [
        'Top 10% performer in client satisfaction',
        'Achieved 98% client retention rate',
        'Recognized for outstanding investment performance',
        'Built practice from $50M to $200M AUM'
      ],
      'healthcare': [
        'Recognized for excellence in patient care',
        'Achieved 99% patient satisfaction rating',
        'Led quality improvement initiative',
        'Board certification in specialty area'
      ],
      'technology': [
        'Led successful digital transformation project',
        'Achieved 99.9% system uptime',
        'Recognized for innovation in technology solutions',
        'Built scalable systems supporting 10x growth'
      ]
    };
    
    const industryAchievements = achievements[industry] || achievements.technology;
    return [this.randomChoice(industryAchievements)];
  }

  generateLinkedInProfile(name) {
    const slugName = name.toLowerCase().replace(' ', '-');
    return `https://linkedin.com/in/${slugName}`;
  }

  generateOrgChart(teamMembers) {
    // Simple org chart structure
    const leadership = teamMembers.filter(m => m.level === 'leadership');
    const core = teamMembers.filter(m => m.level === 'core');
    const supporting = teamMembers.filter(m => m.level === 'supporting');
    
    return {
      leadership: leadership.map(m => ({ name: m.name, title: m.title })),
      departments: this.groupByDepartment(core.concat(supporting))
    };
  }

  groupByDepartment(members) {
    const departments = {};
    members.forEach(member => {
      if (!departments[member.department]) {
        departments[member.department] = [];
      }
      departments[member.department].push({
        name: member.name,
        title: member.title
      });
    });
    return departments;
  }

  generateCompanyValues(industry) {
    const values = {
      'financial-services': ['Integrity', 'Excellence', 'Client-First', 'Transparency', 'Innovation'],
      'healthcare': ['Compassion', 'Excellence', 'Patient-Centered', 'Integrity', 'Innovation'],
      'technology': ['Innovation', 'Excellence', 'Collaboration', 'Integrity', 'Growth'],
      'legal': ['Justice', 'Excellence', 'Integrity', 'Client Service', 'Professionalism'],
      'consulting': ['Excellence', 'Innovation', 'Results', 'Integrity', 'Partnership']
    };
    
    return values[industry] || values.consulting;
  }

  generateTeamStats(teamMembers, industry) {
    const totalExperience = teamMembers.reduce((sum, member) => sum + member.experience.totalYears, 0);
    const avgExperience = Math.round(totalExperience / teamMembers.length);
    
    return {
      totalMembers: teamMembers.length,
      averageExperience: avgExperience,
      totalYearsExperience: totalExperience,
      certifications: this.countCertifications(teamMembers),
      advancedDegrees: this.countAdvancedDegrees(teamMembers)
    };
  }

  countCertifications(teamMembers) {
    return teamMembers.reduce((count, member) => count + member.certifications.length, 0);
  }

  countAdvancedDegrees(teamMembers) {
    return teamMembers.filter(member => 
      member.education.degree.includes('MBA') || 
      member.education.degree.includes('Masters') || 
      member.education.degree.includes('PhD') ||
      member.education.degree.includes('JD') ||
      member.education.degree.includes('MD')
    ).length;
  }

  getIndustrySpecificBioElement(industry, role) {
    const elements = {
      'financial-services': 'wealth management and financial planning',
      'healthcare': 'patient care and clinical excellence',
      'technology': 'innovative technology solutions',
      'legal': 'legal excellence and client advocacy',
      'consulting': 'strategic consulting and business transformation'
    };
    
    return elements[industry] || 'professional excellence';
  }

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

module.exports = TeamGenerator;