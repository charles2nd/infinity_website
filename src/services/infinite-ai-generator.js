/**
 * Infinite AI Internet Generator
 * 
 * Core AI website generation engine that creates contextually appropriate
 * websites based on user interactions. Each click generates a new AI-powered
 * website that relates to what was clicked.
 * 
 * Features:
 * - Context-aware content generation
 * - Infinite browsing without dead ends
 * - Professional business website templates
 * - Dynamic content creation
 * - Smart business type detection
 */

export class InfiniteAIGenerator {
    constructor() {
        this.contextCache = new Map();
        this.generationHistory = [];
        this.businessDatabase = this.initializeBusinessDatabase();
        this.templateLibrary = this.initializeTemplateLibrary();
        this.contentPatterns = this.initializeContentPatterns();
    }

    /**
     * Initialize comprehensive business type database
     */
    initializeBusinessDatabase() {
        return {
            technology: {
                types: ['tech startup', 'software company', 'saas platform', 'ai company', 'cybersecurity firm', 'cloud services', 'mobile app development', 'web development agency', 'data analytics firm', 'blockchain company'],
                keywords: ['tech', 'software', 'app', 'digital', 'cloud', 'api', 'data', 'ai', 'ml', 'automation', 'platform', 'system', 'code', 'development', 'innovation'],
                colors: ['#1e3c72', '#2a5298', '#667eea', '#764ba2'],
                icons: ['💻', '🚀', '⚡', '🔧', '📱', '🌐', '⚙️', '🔗']
            },
            food: {
                types: ['restaurant', 'cafe', 'bakery', 'food delivery', 'catering service', 'food truck', 'fine dining', 'fast casual', 'brewery', 'wine bar'],
                keywords: ['menu', 'food', 'dining', 'restaurant', 'cafe', 'kitchen', 'chef', 'recipe', 'cuisine', 'delivery', 'takeout', 'reservation', 'table'],
                colors: ['#ff9a9e', '#fecfef', '#fa709a', '#fee140'],
                icons: ['🍕', '🍔', '🥗', '🍝', '🍷', '☕', '🥐', '🍰']
            },
            creative: {
                types: ['design agency', 'marketing firm', 'photography studio', 'video production', 'branding agency', 'advertising agency', 'creative studio', 'art gallery', 'media company', 'content agency'],
                keywords: ['design', 'creative', 'brand', 'marketing', 'portfolio', 'gallery', 'art', 'visual', 'campaign', 'advertising', 'media', 'content', 'style'],
                colors: ['#fc466b', '#3f5efb', '#667eea', '#764ba2'],
                icons: ['🎨', '📸', '🎬', '✨', '🎭', '🖼️', '🎪', '🌈']
            },
            ecommerce: {
                types: ['online store', 'marketplace', 'fashion retailer', 'electronics store', 'subscription box', 'dropshipping', 'b2b marketplace', 'luxury goods', 'sporting goods', 'home goods'],
                keywords: ['shop', 'store', 'buy', 'cart', 'checkout', 'product', 'sale', 'discount', 'shipping', 'order', 'inventory', 'catalog', 'marketplace'],
                colors: ['#fa709a', '#fee140', '#a8edea', '#fed6e3'],
                icons: ['🛍️', '🛒', '💳', '📦', '🏪', '💎', '👕', '📱']
            },
            education: {
                types: ['online course platform', 'university', 'training center', 'coding bootcamp', 'language school', 'certification program', 'tutoring service', 'educational technology', 'e-learning platform', 'corporate training'],
                keywords: ['learn', 'course', 'education', 'training', 'school', 'university', 'student', 'teacher', 'curriculum', 'certification', 'skill', 'knowledge'],
                colors: ['#a8edea', '#fed6e3', '#96fbc4', '#f9f586'],
                icons: ['📚', '🎓', '✏️', '🏫', '💡', '🧠', '📝', '🔬']
            },
            finance: {
                types: ['bank', 'investment firm', 'insurance company', 'fintech startup', 'accounting firm', 'financial advisor', 'cryptocurrency exchange', 'payment processor', 'wealth management', 'credit union'],
                keywords: ['finance', 'money', 'investment', 'bank', 'insurance', 'loan', 'credit', 'payment', 'financial', 'advisor', 'wealth', 'portfolio', 'trading'],
                colors: ['#134e5e', '#71b280', '#667eea', '#764ba2'],
                icons: ['💰', '📈', '🏦', '💳', '📊', '⚖️', '🔐', '💎']
            },
            health: {
                types: ['medical practice', 'fitness center', 'wellness spa', 'telemedicine', 'mental health', 'dental clinic', 'physical therapy', 'nutrition counseling', 'yoga studio', 'medical device company'],
                keywords: ['health', 'medical', 'fitness', 'wellness', 'doctor', 'clinic', 'therapy', 'exercise', 'nutrition', 'mental', 'care', 'treatment'],
                colors: ['#96fbc4', '#f9f586', '#a8edea', '#fed6e3'],
                icons: ['⚕️', '🏥', '💪', '🧘', '🩺', '💊', '🫀', '🧬']
            },
            consulting: {
                types: ['business consulting', 'hr consulting', 'management consulting', 'strategy firm', 'coaching', 'it consulting', 'marketing consulting', 'operations consulting', 'change management', 'executive search'],
                keywords: ['consulting', 'advisor', 'strategy', 'management', 'business', 'solution', 'expert', 'professional', 'service', 'analysis', 'optimization', 'growth'],
                colors: ['#667eea', '#764ba2', '#fc466b', '#3f5efb'],
                icons: ['💼', '📋', '🎯', '📊', '🤝', '⚡', '🔍', '📈']
            },
            real_estate: {
                types: ['real estate agency', 'property management', 'commercial real estate', 'real estate investment', 'home staging', 'property development', 'mortgage brokerage', 'real estate technology', 'property valuation', 'relocation services'],
                keywords: ['property', 'real estate', 'home', 'house', 'apartment', 'commercial', 'residential', 'rent', 'buy', 'sell', 'mortgage', 'listing'],
                colors: ['#134e5e', '#71b280', '#fa709a', '#fee140'],
                icons: ['🏠', '🏢', '🏘️', '🔑', '📍', '🏗️', '📋', '💰']
            },
            travel: {
                types: ['travel agency', 'hotel booking', 'airline', 'tour operator', 'vacation rental', 'travel blog', 'cruise line', 'adventure travel', 'business travel', 'travel insurance'],
                keywords: ['travel', 'vacation', 'hotel', 'flight', 'booking', 'tour', 'destination', 'trip', 'adventure', 'explore', 'journey', 'holiday'],
                colors: ['#667eea', '#764ba2', '#96fbc4', '#f9f586'],
                icons: ['✈️', '🏨', '🗺️', '🧳', '🏖️', '🗿', '🎒', '🚢']
            }
        };
    }

    /**
     * Initialize context mapping patterns
     */
    initializeContentPatterns() {
        return {
            // Navigation-based contexts
            navigation: {
                'about': ['hr consulting', 'business consulting', 'professional services', 'company profile'],
                'team': ['hr consulting', 'recruitment agency', 'team building', 'corporate services'],
                'product': ['tech startup', 'software company', 'saas platform', 'product showcase'],
                'demo': ['software company', 'tech startup', 'saas platform', 'product demo'],
                'pricing': ['saas platform', 'software company', 'subscription service', 'pricing plans'],
                'contact': ['consulting firm', 'professional services', 'customer service', 'business services'],
                'sales': ['sales consulting', 'crm company', 'business development', 'sales automation'],
                'menu': ['restaurant', 'cafe', 'food delivery', 'catering'],
                'portfolio': ['design agency', 'creative studio', 'marketing firm', 'photography'],
                'gallery': ['photography studio', 'art gallery', 'creative agency', 'visual arts'],
                'blog': ['media company', 'news site', 'content agency', 'publishing'],
                'news': ['news outlet', 'media company', 'journalism', 'broadcasting'],
                'shop': ['e-commerce', 'retail store', 'online marketplace', 'shopping'],
                'store': ['retail store', 'e-commerce', 'boutique', 'specialty store'],
                'cart': ['e-commerce', 'online store', 'shopping platform', 'retail'],
                'learn': ['education platform', 'online courses', 'training center', 'e-learning'],
                'course': ['education platform', 'online learning', 'university', 'certification'],
                'support': ['tech support', 'customer service', 'help desk', 'technical assistance'],
                'help': ['support center', 'customer service', 'help documentation', 'troubleshooting'],
                'login': ['saas platform', 'software company', 'web app', 'user portal'],
                'signup': ['saas platform', 'software company', 'membership site', 'registration'],
                'booking': ['service business', 'appointment booking', 'reservation system', 'scheduling'],
                'schedule': ['scheduling service', 'appointment booking', 'calendar app', 'time management']
            },
            
            // Action-based contexts
            actions: {
                'buy': ['e-commerce', 'online store', 'retail', 'marketplace'],
                'learn': ['education', 'training', 'courses', 'tutorials'],
                'book': ['travel', 'hospitality', 'appointments', 'reservations'],
                'hire': ['recruiting', 'hr services', 'staffing', 'talent acquisition'],
                'invest': ['finance', 'investment', 'wealth management', 'trading'],
                'create': ['creative services', 'design', 'development', 'content creation'],
                'optimize': ['consulting', 'efficiency', 'performance', 'improvement'],
                'analyze': ['analytics', 'data science', 'business intelligence', 'insights'],
                'automate': ['technology', 'software', 'ai solutions', 'process automation'],
                'connect': ['networking', 'social platform', 'communication', 'collaboration']
            },
            
            // Industry-specific contexts
            industries: {
                'finance': ['fintech', 'banking', 'investment', 'insurance'],
                'health': ['healthcare', 'medical', 'wellness', 'fitness'],
                'education': ['e-learning', 'training', 'university', 'certification'],
                'technology': ['software', 'ai', 'cloud', 'cybersecurity'],
                'marketing': ['advertising', 'branding', 'digital marketing', 'content'],
                'real estate': ['property', 'real estate', 'construction', 'development'],
                'travel': ['tourism', 'hospitality', 'booking', 'destinations'],
                'food': ['restaurant', 'catering', 'food delivery', 'culinary'],
                'retail': ['e-commerce', 'fashion', 'electronics', 'marketplace'],
                'consulting': ['business consulting', 'strategy', 'management', 'advisory']
            }
        };
    }

    /**
     * Initialize template library with responsive layouts
     */
    initializeTemplateLibrary() {
        return {
            hero_sections: {
                tech: [
                    'Revolutionary AI Technology',
                    'Next-Generation Software Solutions',
                    'Cutting-Edge Digital Innovation',
                    'Transform Your Business with Technology',
                    'Advanced Cloud Computing Solutions'
                ],
                business: [
                    'Strategic Business Solutions',
                    'Professional Consulting Services',
                    'Expert Business Advisory',
                    'Growth-Focused Strategies',
                    'Results-Driven Solutions'
                ],
                creative: [
                    'Creative Excellence Delivered',
                    'Innovative Design Solutions',
                    'Your Vision, Our Expertise',
                    'Transforming Ideas into Reality',
                    'Award-Winning Creative Services'
                ]
            },
            
            call_to_actions: {
                tech: ['Start Free Trial', 'Request Demo', 'Get Started Today', 'Try It Now', 'Schedule Consultation'],
                business: ['Get Quote', 'Contact Us', 'Free Consultation', 'Learn More', 'Book Meeting'],
                creative: ['View Portfolio', 'Start Project', 'Get Proposal', 'See Our Work', 'Discuss Ideas'],
                ecommerce: ['Shop Now', 'Browse Catalog', 'View Products', 'Add to Cart', 'Start Shopping'],
                education: ['Enroll Now', 'Start Learning', 'Browse Courses', 'Join Program', 'Get Certified']
            }
        };
    }

    /**
     * Analyze clicked element context to determine appropriate business type
     */
    analyzeContext(element, clickHistory = []) {
        const text = element.textContent?.toLowerCase() || '';
        const context = element.getAttribute('data-context')?.toLowerCase() || '';
        const className = element.className?.toLowerCase() || '';
        const tagName = element.tagName?.toLowerCase() || '';
        
        // Create comprehensive context string
        const fullContext = `${text} ${context} ${className}`.toLowerCase();
        
        // Check navigation patterns first
        for (const [key, businesses] of Object.entries(this.contentPatterns.navigation)) {
            if (fullContext.includes(key)) {
                return this.selectBusinessType(businesses, clickHistory);
            }
        }
        
        // Check action patterns
        for (const [key, businesses] of Object.entries(this.contentPatterns.actions)) {
            if (fullContext.includes(key)) {
                return this.selectBusinessType(businesses, clickHistory);
            }
        }
        
        // Check industry patterns
        for (const [key, businesses] of Object.entries(this.contentPatterns.industries)) {
            if (fullContext.includes(key)) {
                return this.selectBusinessType(businesses, clickHistory);
            }
        }
        
        // Advanced semantic analysis
        return this.performSemanticAnalysis(fullContext, clickHistory);
    }

    /**
     * Select appropriate business type with variety consideration
     */
    selectBusinessType(businesses, clickHistory) {
        // Add variety by avoiding recently generated types
        const recentTypes = clickHistory.slice(-3).map(h => h.businessType);
        const availableTypes = businesses.filter(type => !recentTypes.includes(type));
        
        if (availableTypes.length > 0) {
            return availableTypes[Math.floor(Math.random() * availableTypes.length)];
        }
        
        return businesses[Math.floor(Math.random() * businesses.length)];
    }

    /**
     * Perform semantic analysis for context understanding
     */
    performSemanticAnalysis(context, clickHistory) {
        const semanticMappings = {
            'corporate': ['business consulting', 'corporate services', 'enterprise solutions'],
            'startup': ['tech startup', 'startup accelerator', 'venture capital'],
            'enterprise': ['enterprise software', 'b2b solutions', 'corporate technology'],
            'small business': ['local business', 'small business consulting', 'entrepreneur services'],
            'innovation': ['innovation lab', 'r&d company', 'technology incubator'],
            'digital': ['digital agency', 'digital transformation', 'digital marketing'],
            'mobile': ['mobile app development', 'mobile technology', 'app store'],
            'cloud': ['cloud services', 'cloud computing', 'saas platform'],
            'data': ['data analytics', 'big data', 'data science'],
            'security': ['cybersecurity', 'data protection', 'security consulting'],
            'social': ['social media', 'social networking', 'community platform'],
            'commerce': ['e-commerce', 'online retail', 'digital marketplace'],
            'content': ['content management', 'media company', 'publishing platform'],
            'automation': ['process automation', 'ai automation', 'workflow optimization'],
            'analytics': ['business analytics', 'data insights', 'performance tracking']
        };

        for (const [key, businesses] of Object.entries(semanticMappings)) {
            if (context.includes(key)) {
                return this.selectBusinessType(businesses, clickHistory);
            }
        }

        // Fallback to random business type from a category
        return this.generateFallbackBusinessType(clickHistory);
    }

    /**
     * Generate fallback business type with category variety
     */
    generateFallbackBusinessType(clickHistory) {
        const categories = Object.keys(this.businessDatabase);
        const recentCategories = clickHistory.slice(-2).map(h => this.getCategoryForType(h.businessType));
        const availableCategories = categories.filter(cat => !recentCategories.includes(cat));
        
        const selectedCategory = availableCategories.length > 0 
            ? availableCategories[Math.floor(Math.random() * availableCategories.length)]
            : categories[Math.floor(Math.random() * categories.length)];
        
        const categoryData = this.businessDatabase[selectedCategory];
        return categoryData.types[Math.floor(Math.random() * categoryData.types.length)];
    }

    /**
     * Get category for a business type
     */
    getCategoryForType(businessType) {
        for (const [category, data] of Object.entries(this.businessDatabase)) {
            if (data.types.includes(businessType)) {
                return category;
            }
        }
        return 'consulting'; // fallback
    }

    /**
     * Generate business name based on type and context
     */
    generateBusinessName(businessType, context = '') {
        const category = this.getCategoryForType(businessType);
        const categoryData = this.businessDatabase[category];
        
        const prefixes = [
            'Digital', 'Smart', 'Pro', 'Elite', 'Prime', 'Next', 'Global', 'Modern', 
            'Advanced', 'Creative', 'Strategic', 'Innovative', 'Dynamic', 'Premier',
            'Apex', 'Zenith', 'Quantum', 'Stellar', 'Nexus', 'Vertex'
        ];
        
        const suffixes = [
            'Solutions', 'Systems', 'Labs', 'Works', 'Group', 'Hub', 'Studio', 'Co', 
            'Inc', 'Partners', 'Ventures', 'Technologies', 'Enterprises', 'Collective',
            'Alliance', 'Network', 'Institute', 'Academy', 'Center', 'Agency'
        ];
        
        const typeSpecificWords = {
            'tech startup': ['Tech', 'Soft', 'Code', 'Data', 'Cloud', 'AI', 'Cyber', 'Digital'],
            'restaurant': ['Bistro', 'Kitchen', 'Table', 'Plate', 'Fork', 'Flavor', 'Taste', 'Spice'],
            'design agency': ['Design', 'Creative', 'Art', 'Visual', 'Brand', 'Style', 'Pixel', 'Canvas'],
            'e-commerce': ['Shop', 'Store', 'Market', 'Buy', 'Trade', 'Cart', 'Retail', 'Commerce'],
            'consulting': ['Consult', 'Advice', 'Strategy', 'Business', 'Growth', 'Success', 'Insight', 'Vision']
        };
        
        const words = typeSpecificWords[businessType] || categoryData?.keywords.slice(0, 8) || ['Business', 'Service', 'Company'];
        
        const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        const word = words[Math.floor(Math.random() * words.length)];
        const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
        
        // Capitalize properly
        const capitalizedWord = word.charAt(0).toUpperCase() + word.slice(1);
        
        return `${prefix}${capitalizedWord} ${suffix}`;
    }

    /**
     * Generate complete website HTML
     */
    async generateWebsite(businessType, context = '', clickHistory = []) {
        const category = this.getCategoryForType(businessType);
        const businessName = this.generateBusinessName(businessType, context);
        
        // Use specialized generators based on business type
        const generators = {
            'tech startup': () => this.generateTechStartup(businessName, category),
            'software company': () => this.generateSoftwareCompany(businessName, category),
            'saas platform': () => this.generateSaasWebsite(businessName, category),
            'restaurant': () => this.generateRestaurant(businessName, category),
            'cafe': () => this.generateCafe(businessName, category),
            'design agency': () => this.generateDesignAgency(businessName, category),
            'e-commerce': () => this.generateEcommerce(businessName, category),
            'online store': () => this.generateOnlineStore(businessName, category),
            'consulting firm': () => this.generateConsulting(businessName, category),
            'education platform': () => this.generateEducation(businessName, category),
            'medical practice': () => this.generateMedicalPractice(businessName, category),
            'fitness center': () => this.generateFitnessCenter(businessName, category),
            'real estate agency': () => this.generateRealEstate(businessName, category),
            'travel agency': () => this.generateTravelAgency(businessName, category)
        };
        
        const generator = generators[businessType] || (() => this.generateGenericBusiness(businessName, businessType, category));
        
        return {
            html: generator(),
            businessName,
            businessType,
            category,
            timestamp: Date.now()
        };
    }

    /**
     * Get background class for category
     */
    getBackgroundClass(category) {
        const mappings = {
            'technology': 'tech-bg',
            'food': 'food-bg',
            'creative': 'creative-bg',
            'ecommerce': 'ecommerce-bg',
            'education': 'education-bg',
            'finance': 'finance-bg',
            'health': 'health-bg',
            'consulting': 'consulting-bg',
            'real_estate': 'finance-bg',
            'travel': 'creative-bg'
        };
        return mappings[category] || 'gradient-bg';
    }

    /**
     * Generate tech startup website
     */
    generateTechStartup(name, category) {
        const bgClass = this.getBackgroundClass(category);
        const categoryData = this.businessDatabase[category];
        const icon = categoryData.icons[Math.floor(Math.random() * categoryData.icons.length)];
        
        return `
            <div class="${bgClass} min-h-screen">
                <nav class="bg-white shadow-lg">
                    <div class="max-w-7xl mx-auto px-4">
                        <div class="flex justify-between items-center py-4">
                            <div onclick="generateSite(this, 'company headquarters')" class="clickable-element text-2xl font-bold text-blue-600 cursor-pointer">${name}</div>
                            <div class="hidden md:flex space-x-8">
                                <a onclick="generateSite(this, 'product demo')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">Products</a>
                                <a onclick="generateSite(this, 'enterprise solutions')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">Solutions</a>
                                <a onclick="generateSite(this, 'api documentation')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">Developers</a>
                                <a onclick="generateSite(this, 'pricing plans')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">Pricing</a>
                                <a onclick="generateSite(this, 'about team')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">About</a>
                                <a onclick="generateSite(this, 'contact sales')" class="clickable-element bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer">Contact</a>
                            </div>
                        </div>
                    </div>
                </nav>
                <div class="max-w-7xl mx-auto px-4 py-20">
                    <div class="text-center text-white">
                        <div class="text-6xl mb-6">${icon}</div>
                        <h1 class="text-5xl font-bold mb-6">Revolutionary AI Technology</h1>
                        <p class="text-xl mb-8 text-gray-200">Transform your business with cutting-edge artificial intelligence solutions</p>
                        <div class="space-x-4">
                            <button onclick="generateSite(this, 'free trial')" class="clickable-element bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">Start Free Trial</button>
                            <button onclick="generateSite(this, 'product demo')" class="clickable-element border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600">Watch Demo</button>
                        </div>
                    </div>
                    <div class="grid md:grid-cols-3 gap-8 mt-20">
                        <div onclick="generateSite(this, 'ai analytics platform')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                            <div class="text-4xl mb-4">📊</div>
                            <h3 class="text-xl font-semibold text-white mb-3">AI Analytics</h3>
                            <p class="text-gray-200">Advanced data insights powered by machine learning algorithms</p>
                        </div>
                        <div onclick="generateSite(this, 'automation tools')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                            <div class="text-4xl mb-4">⚡</div>
                            <h3 class="text-xl font-semibold text-white mb-3">Smart Automation</h3>
                            <p class="text-gray-200">Streamline workflows with intelligent process automation</p>
                        </div>
                        <div onclick="generateSite(this, 'api integration')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                            <div class="text-4xl mb-4">🔗</div>
                            <h3 class="text-xl font-semibold text-white mb-3">API Integration</h3>
                            <p class="text-gray-200">Seamless integration with existing systems and platforms</p>
                        </div>
                    </div>
                    <div class="mt-16 bg-white bg-opacity-10 p-8 rounded-lg">
                        <h2 class="text-2xl font-bold text-white mb-6 text-center">Trusted by Industry Leaders</h2>
                        <div class="grid md:grid-cols-4 gap-6">
                            <div onclick="generateSite(this, 'enterprise client')" class="clickable-element text-center p-4 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded-lg">
                                <div class="text-3xl mb-2">🏢</div>
                                <div class="text-white font-semibold">Fortune 500</div>
                                <div class="text-gray-300 text-sm">Enterprise Solutions</div>
                            </div>
                            <div onclick="generateSite(this, 'startup client')" class="clickable-element text-center p-4 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded-lg">
                                <div class="text-3xl mb-2">🚀</div>
                                <div class="text-white font-semibold">Startups</div>
                                <div class="text-gray-300 text-sm">Rapid Growth</div>
                            </div>
                            <div onclick="generateSite(this, 'developer tools')" class="clickable-element text-center p-4 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded-lg">
                                <div class="text-3xl mb-2">👨‍💻</div>
                                <div class="text-white font-semibold">Developers</div>
                                <div class="text-gray-300 text-sm">API Access</div>
                            </div>
                            <div onclick="generateSite(this, 'partner program')" class="clickable-element text-center p-4 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded-lg">
                                <div class="text-3xl mb-2">🤝</div>
                                <div class="text-white font-semibold">Partners</div>
                                <div class="text-gray-300 text-sm">Integration Network</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Generate restaurant website
     */
    generateRestaurant(name, category) {
        const bgClass = this.getBackgroundClass(category);
        const categoryData = this.businessDatabase[category];
        const icon = categoryData.icons[Math.floor(Math.random() * categoryData.icons.length)];
        
        const cuisineTypes = ['Italian', 'Mediterranean', 'Asian Fusion', 'Modern American', 'French', 'Mexican', 'Japanese', 'Indian'];
        const cuisine = cuisineTypes[Math.floor(Math.random() * cuisineTypes.length)];
        
        return `
            <div class="${bgClass} min-h-screen">
                <nav class="bg-white shadow-lg">
                    <div class="max-w-6xl mx-auto px-4">
                        <div class="flex justify-between items-center py-4">
                            <div onclick="generateSite(this, 'restaurant story')" class="clickable-element text-3xl font-bold text-pink-600 cursor-pointer flex items-center">
                                <span class="mr-2">${icon}</span>${name}
                            </div>
                            <div class="flex space-x-6">
                                <a onclick="generateSite(this, 'our menu')" class="clickable-element text-gray-700 hover:text-pink-600 cursor-pointer">Menu</a>
                                <a onclick="generateSite(this, 'table reservation')" class="clickable-element text-gray-700 hover:text-pink-600 cursor-pointer">Reservations</a>
                                <a onclick="generateSite(this, 'private dining')" class="clickable-element text-gray-700 hover:text-pink-600 cursor-pointer">Events</a>
                                <a onclick="generateSite(this, 'about chef')" class="clickable-element text-gray-700 hover:text-pink-600 cursor-pointer">About</a>
                                <a onclick="generateSite(this, 'contact restaurant')" class="clickable-element bg-pink-600 text-white px-4 py-2 rounded-lg cursor-pointer">Contact</a>
                            </div>
                        </div>
                    </div>
                </nav>
                <div class="max-w-6xl mx-auto px-4 py-16">
                    <div class="text-center text-white mb-16">
                        <h1 class="text-5xl font-bold mb-4">Authentic ${cuisine} Dining</h1>
                        <p class="text-xl mb-8">Experience exquisite flavors crafted with passion and tradition</p>
                        <div class="space-x-4">
                            <button onclick="generateSite(this, 'book table')" class="clickable-element bg-white text-pink-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">Book Your Table</button>
                            <button onclick="generateSite(this, 'view menu')" class="clickable-element border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-pink-600">View Menu</button>
                        </div>
                    </div>
                    <div class="grid md:grid-cols-3 gap-8 mb-16">
                        <div onclick="generateSite(this, 'appetizers menu')" class="clickable-element bg-white bg-opacity-90 p-6 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">🥗</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Appetizers</h3>
                            <p class="text-gray-600">Fresh starters to awaken your palate</p>
                            <div class="text-pink-600 font-semibold mt-3">From $12</div>
                        </div>
                        <div onclick="generateSite(this, 'main courses')" class="clickable-element bg-white bg-opacity-90 p-6 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">🍖</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Main Courses</h3>
                            <p class="text-gray-600">Signature dishes crafted with premium ingredients</p>
                            <div class="text-pink-600 font-semibold mt-3">From $28</div>
                        </div>
                        <div onclick="generateSite(this, 'dessert menu')" class="clickable-element bg-white bg-opacity-90 p-6 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">🍰</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Desserts</h3>
                            <p class="text-gray-600">Artisanal sweets to complete your experience</p>
                            <div class="text-pink-600 font-semibold mt-3">From $9</div>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-90 p-8 rounded-lg">
                        <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Special Experiences</h2>
                        <div class="grid md:grid-cols-2 gap-8">
                            <div onclick="generateSite(this, 'wine tasting')" class="clickable-element p-6 border border-pink-200 rounded-lg cursor-pointer hover:bg-pink-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">🍷</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Wine Tasting Events</h3>
                                        <p class="text-gray-600 text-sm">Every Friday & Saturday 7-9 PM</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Curated wine pairings with chef-selected small plates</p>
                            </div>
                            <div onclick="generateSite(this, 'catering services')" class="clickable-element p-6 border border-pink-200 rounded-lg cursor-pointer hover:bg-pink-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">🎉</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Private Catering</h3>
                                        <p class="text-gray-600 text-sm">Corporate & special events</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Full-service catering for memorable celebrations</p>
                            </div>
                            <div onclick="generateSite(this, 'cooking classes')" class="clickable-element p-6 border border-pink-200 rounded-lg cursor-pointer hover:bg-pink-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">👨‍🍳</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Cooking Classes</h3>
                                        <p class="text-gray-600 text-sm">Learn from our master chef</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Hands-on ${cuisine} cooking workshops</p>
                            </div>
                            <div onclick="generateSite(this, 'loyalty program')" class="clickable-element p-6 border border-pink-200 rounded-lg cursor-pointer hover:bg-pink-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">⭐</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">VIP Rewards</h3>
                                        <p class="text-gray-600 text-sm">Exclusive member benefits</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Earn points, get discounts, and priority reservations</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Generate design agency website
     */
    generateDesignAgency(name, category) {
        const bgClass = this.getBackgroundClass(category);
        const categoryData = this.businessDatabase[category];
        
        const specialties = ['Branding', 'Web Design', 'UI/UX', 'Print Design', 'Digital Marketing', 'Motion Graphics'];
        const specialty = specialties[Math.floor(Math.random() * specialties.length)];
        
        return `
            <div class="${bgClass} min-h-screen">
                <header class="bg-white bg-opacity-95 backdrop-blur-sm">
                    <div class="max-w-7xl mx-auto px-4 py-4">
                        <div class="flex justify-between items-center">
                            <div onclick="generateSite(this, 'agency story')" class="clickable-element text-2xl font-bold text-purple-600 cursor-pointer">${name}</div>
                            <nav class="flex space-x-8">
                                <a onclick="generateSite(this, 'design portfolio')" class="clickable-element text-gray-700 hover:text-purple-600 cursor-pointer">Portfolio</a>
                                <a onclick="generateSite(this, 'design services')" class="clickable-element text-gray-700 hover:text-purple-600 cursor-pointer">Services</a>
                                <a onclick="generateSite(this, 'client testimonials')" class="clickable-element text-gray-700 hover:text-purple-600 cursor-pointer">Clients</a>
                                <a onclick="generateSite(this, 'design team')" class="clickable-element text-gray-700 hover:text-purple-600 cursor-pointer">Team</a>
                                <a onclick="generateSite(this, 'start project')" class="clickable-element bg-purple-600 text-white px-6 py-2 rounded-lg cursor-pointer">Start Project</a>
                            </nav>
                        </div>
                    </div>
                </header>
                <main class="max-w-7xl mx-auto px-4 py-20">
                    <div class="text-center text-white mb-20">
                        <h1 class="text-6xl font-bold mb-6">Creative Excellence</h1>
                        <p class="text-xl mb-4">Specializing in ${specialty} & Strategic Design</p>
                        <p class="text-lg mb-8 text-gray-200">We transform your vision into compelling visual experiences</p>
                        <button onclick="generateSite(this, 'view our work')" class="clickable-element bg-white text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100">View Our Work</button>
                    </div>
                    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        <div onclick="generateSite(this, 'branding services')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                            <div class="text-4xl mb-4">🎨</div>
                            <h3 class="text-lg font-semibold text-white mb-2">Brand Identity</h3>
                            <p class="text-gray-200 text-sm">Complete brand strategy and visual identity design</p>
                        </div>
                        <div onclick="generateSite(this, 'web design services')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                            <div class="text-4xl mb-4">💻</div>
                            <h3 class="text-lg font-semibold text-white mb-2">Web Design</h3>
                            <p class="text-gray-200 text-sm">Modern, responsive websites that convert</p>
                        </div>
                        <div onclick="generateSite(this, 'print design')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                            <div class="text-4xl mb-4">📄</div>
                            <h3 class="text-lg font-semibold text-white mb-2">Print Design</h3>
                            <p class="text-gray-200 text-sm">Beautiful printed materials that make an impact</p>
                        </div>
                        <div onclick="generateSite(this, 'ui ux design')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                            <div class="text-4xl mb-4">📱</div>
                            <h3 class="text-lg font-semibold text-white mb-2">UI/UX Design</h3>
                            <p class="text-gray-200 text-sm">User-centered design for digital products</p>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-10 p-8 rounded-lg mb-16">
                        <h2 class="text-2xl font-bold text-white mb-6 text-center">Featured Projects</h2>
                        <div class="grid md:grid-cols-3 gap-6">
                            <div onclick="generateSite(this, 'project case study')" class="clickable-element bg-white bg-opacity-10 p-4 rounded-lg cursor-pointer hover:bg-opacity-20">
                                <div class="h-40 bg-gradient-to-br from-pink-400 to-red-500 rounded-lg mb-4 flex items-center justify-center">
                                    <div class="text-white text-lg font-semibold">Brand Redesign</div>
                                </div>
                                <h3 class="font-semibold text-white mb-1">Tech Startup Rebrand</h3>
                                <p class="text-gray-200 text-sm">Complete visual identity transformation</p>
                                <div class="text-purple-300 text-sm mt-2">View Case Study →</div>
                            </div>
                            <div onclick="generateSite(this, 'web project showcase')" class="clickable-element bg-white bg-opacity-10 p-4 rounded-lg cursor-pointer hover:bg-opacity-20">
                                <div class="h-40 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg mb-4 flex items-center justify-center">
                                    <div class="text-white text-lg font-semibold">E-commerce</div>
                                </div>
                                <h3 class="font-semibold text-white mb-1">Fashion Retailer Website</h3>
                                <p class="text-gray-200 text-sm">Modern e-commerce experience</p>
                                <div class="text-purple-300 text-sm mt-2">View Project →</div>
                            </div>
                            <div onclick="generateSite(this, 'mobile app design')" class="clickable-element bg-white bg-opacity-10 p-4 rounded-lg cursor-pointer hover:bg-opacity-20">
                                <div class="h-40 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg mb-4 flex items-center justify-center">
                                    <div class="text-white text-lg font-semibold">Mobile App</div>
                                </div>
                                <h3 class="font-semibold text-white mb-1">Fitness Tracking App</h3>
                                <p class="text-gray-200 text-sm">Intuitive mobile user experience</p>
                                <div class="text-purple-300 text-sm mt-2">View App →</div>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-10 p-8 rounded-lg">
                        <h2 class="text-2xl font-bold text-white mb-6 text-center">Why Choose Us</h2>
                        <div class="grid md:grid-cols-2 gap-8">
                            <div onclick="generateSite(this, 'design process')" class="clickable-element cursor-pointer hover:bg-white hover:bg-opacity-10 p-4 rounded-lg">
                                <h3 class="font-semibold text-white mb-2">Strategic Approach</h3>
                                <p class="text-gray-200 text-sm">Every project begins with research and strategy to ensure impactful results</p>
                            </div>
                            <div onclick="generateSite(this, 'award winning design')" class="clickable-element cursor-pointer hover:bg-white hover:bg-opacity-10 p-4 rounded-lg">
                                <h3 class="font-semibold text-white mb-2">Award-Winning Team</h3>
                                <p class="text-gray-200 text-sm">Recognized by industry leaders for creative excellence and innovation</p>
                            </div>
                            <div onclick="generateSite(this, 'client collaboration')" class="clickable-element cursor-pointer hover:bg-white hover:bg-opacity-10 p-4 rounded-lg">
                                <h3 class="font-semibold text-white mb-2">Collaborative Process</h3>
                                <p class="text-gray-200 text-sm">We work closely with clients to bring their vision to life</p>
                            </div>
                            <div onclick="generateSite(this, 'ongoing support')" class="clickable-element cursor-pointer hover:bg-white hover:bg-opacity-10 p-4 rounded-lg">
                                <h3 class="font-semibold text-white mb-2">Ongoing Support</h3>
                                <p class="text-gray-200 text-sm">Continued partnership beyond project completion</p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        `;
    }

    /**
     * Generate SaaS platform website
     */
    generateSaasWebsite(name, category) {
        const bgClass = this.getBackgroundClass(category);
        const categoryData = this.businessDatabase[category];
        const icon = categoryData.icons[Math.floor(Math.random() * categoryData.icons.length)];
        
        const saasFeatures = ['Analytics Dashboard', 'API Management', 'Team Collaboration', 'Security & Compliance', 'Integration Hub', 'Custom Workflows'];
        const selectedFeatures = saasFeatures.sort(() => 0.5 - Math.random()).slice(0, 3);
        
        return `
            <div class="${bgClass} min-h-screen">
                <nav class="bg-white shadow-lg">
                    <div class="max-w-7xl mx-auto px-4">
                        <div class="flex justify-between items-center py-4">
                            <div onclick="generateSite(this, 'saas platform overview')" class="clickable-element text-2xl font-bold text-blue-600 cursor-pointer flex items-center">
                                <span class="mr-2">${icon}</span>${name}
                            </div>
                            <div class="hidden md:flex space-x-8">
                                <a onclick="generateSite(this, 'product features')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">Features</a>
                                <a onclick="generateSite(this, 'pricing tiers')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">Pricing</a>
                                <a onclick="generateSite(this, 'api documentation')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">API Docs</a>
                                <a onclick="generateSite(this, 'customer success')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">Customers</a>
                                <a onclick="generateSite(this, 'user login')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">Login</a>
                                <a onclick="generateSite(this, 'free trial signup')" class="clickable-element bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer">Start Free Trial</a>
                            </div>
                        </div>
                    </div>
                </nav>
                <div class="max-w-7xl mx-auto px-4 py-20">
                    <div class="text-center text-white mb-20">
                        <h1 class="text-6xl font-bold mb-6">Scale Your Business with Confidence</h1>
                        <p class="text-xl mb-8 text-gray-200">The all-in-one platform that grows with your team</p>
                        <div class="space-x-4">
                            <button onclick="generateSite(this, '14 day free trial')" class="clickable-element bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100">Start Free Trial</button>
                            <button onclick="generateSite(this, 'product demo')" class="clickable-element border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600">Request Demo</button>
                        </div>
                        <p class="text-sm text-gray-300 mt-4">No credit card required • 14-day free trial</p>
                    </div>
                    <div class="grid md:grid-cols-3 gap-8 mb-20">
                        ${selectedFeatures.map((feature, index) => `
                            <div onclick="generateSite(this, '${feature.toLowerCase()}')" class="clickable-element bg-white bg-opacity-10 p-8 rounded-lg cursor-pointer hover:bg-opacity-20">
                                <div class="text-4xl mb-4">${['⚡', '🔒', '🚀'][index]}</div>
                                <h3 class="text-xl font-semibold text-white mb-3">${feature}</h3>
                                <p class="text-gray-200">Advanced ${feature.toLowerCase()} capabilities designed for modern teams</p>
                            </div>
                        `).join('')}
                    </div>
                    <div class="bg-white bg-opacity-10 p-8 rounded-lg mb-16">
                        <h2 class="text-2xl font-bold text-white mb-8 text-center">Trusted by 10,000+ Companies</h2>
                        <div class="grid md:grid-cols-4 gap-6">
                            <div onclick="generateSite(this, 'enterprise testimonial')" class="clickable-element text-center p-4 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded-lg">
                                <div class="text-3xl mb-2">🏢</div>
                                <div class="text-white font-semibold">Enterprise</div>
                                <div class="text-gray-300 text-sm">Fortune 500 Companies</div>
                            </div>
                            <div onclick="generateSite(this, 'startup success stories')" class="clickable-element text-center p-4 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded-lg">
                                <div class="text-3xl mb-2">🚀</div>
                                <div class="text-white font-semibold">Startups</div>
                                <div class="text-gray-300 text-sm">Y Combinator Alumni</div>
                            </div>
                            <div onclick="generateSite(this, 'agency partnerships')" class="clickable-element text-center p-4 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded-lg">
                                <div class="text-3xl mb-2">🎯</div>
                                <div class="text-white font-semibold">Agencies</div>
                                <div class="text-gray-300 text-sm">Digital Marketing</div>
                            </div>
                            <div onclick="generateSite(this, 'developer community')" class="clickable-element text-center p-4 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded-lg">
                                <div class="text-3xl mb-2">👨‍💻</div>
                                <div class="text-white font-semibold">Developers</div>
                                <div class="text-gray-300 text-sm">Open Source Community</div>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-10 p-8 rounded-lg">
                        <h2 class="text-2xl font-bold text-white mb-6 text-center">Simple, Transparent Pricing</h2>
                        <div class="grid md:grid-cols-3 gap-6">
                            <div onclick="generateSite(this, 'starter plan details')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                                <h3 class="font-semibold text-white mb-2">Starter</h3>
                                <div class="text-3xl font-bold text-white mb-4">$29<span class="text-lg text-gray-300">/month</span></div>
                                <p class="text-gray-200 text-sm">Perfect for small teams getting started</p>
                            </div>
                            <div onclick="generateSite(this, 'professional plan details')" class="clickable-element bg-white bg-opacity-20 p-6 rounded-lg cursor-pointer hover:bg-opacity-30 border-2 border-white border-opacity-50">
                                <div class="text-xs bg-blue-500 text-white px-2 py-1 rounded mb-2 inline-block">Most Popular</div>
                                <h3 class="font-semibold text-white mb-2">Professional</h3>
                                <div class="text-3xl font-bold text-white mb-4">$99<span class="text-lg text-gray-300">/month</span></div>
                                <p class="text-gray-200 text-sm">Advanced features for growing businesses</p>
                            </div>
                            <div onclick="generateSite(this, 'enterprise plan details')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                                <h3 class="font-semibold text-white mb-2">Enterprise</h3>
                                <div class="text-3xl font-bold text-white mb-4">Custom</div>
                                <p class="text-gray-200 text-sm">Tailored solutions for large organizations</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Generate cafe website
     */
    generateCafe(name, category) {
        const bgClass = this.getBackgroundClass(category);
        const categoryData = this.businessDatabase[category];
        const icon = categoryData.icons[Math.floor(Math.random() * categoryData.icons.length)];
        
        const cafeStyles = ['Artisan Coffee House', 'Cozy Neighborhood Cafe', 'Modern Minimalist Cafe', 'European Bistro Style', 'Rustic Coffee Roastery'];
        const style = cafeStyles[Math.floor(Math.random() * cafeStyles.length)];
        
        return `
            <div class="${bgClass} min-h-screen">
                <nav class="bg-white bg-opacity-95 backdrop-blur-sm shadow-lg">
                    <div class="max-w-6xl mx-auto px-4">
                        <div class="flex justify-between items-center py-4">
                            <div onclick="generateSite(this, 'cafe story')" class="clickable-element text-3xl font-bold text-amber-700 cursor-pointer flex items-center">
                                <span class="mr-2">${icon}</span>${name}
                            </div>
                            <div class="flex space-x-6">
                                <a onclick="generateSite(this, 'coffee menu')" class="clickable-element text-gray-700 hover:text-amber-700 cursor-pointer">Menu</a>
                                <a onclick="generateSite(this, 'coffee beans shop')" class="clickable-element text-gray-700 hover:text-amber-700 cursor-pointer">Beans</a>
                                <a onclick="generateSite(this, 'events calendar')" class="clickable-element text-gray-700 hover:text-amber-700 cursor-pointer">Events</a>
                                <a onclick="generateSite(this, 'cafe location')" class="clickable-element text-gray-700 hover:text-amber-700 cursor-pointer">Location</a>
                                <a onclick="generateSite(this, 'online ordering')" class="clickable-element bg-amber-700 text-white px-4 py-2 rounded-lg cursor-pointer">Order Online</a>
                            </div>
                        </div>
                    </div>
                </nav>
                <div class="max-w-6xl mx-auto px-4 py-16">
                    <div class="text-center text-white mb-16">
                        <h1 class="text-5xl font-bold mb-4">${style}</h1>
                        <p class="text-xl mb-8">Handcrafted coffee, fresh pastries, and community vibes</p>
                        <div class="space-x-4">
                            <button onclick="generateSite(this, 'order ahead')" class="clickable-element bg-white text-amber-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">Order Ahead</button>
                            <button onclick="generateSite(this, 'loyalty program')" class="clickable-element border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-amber-700">Join Rewards</button>
                        </div>
                    </div>
                    <div class="grid md:grid-cols-3 gap-8 mb-16">
                        <div onclick="generateSite(this, 'signature drinks')" class="clickable-element bg-white bg-opacity-90 p-6 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">☕</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Signature Coffee</h3>
                            <p class="text-gray-600">Single-origin beans roasted to perfection</p>
                            <div class="text-amber-700 font-semibold mt-3">From $4.50</div>
                        </div>
                        <div onclick="generateSite(this, 'fresh pastries')" class="clickable-element bg-white bg-opacity-90 p-6 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">🥐</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Fresh Pastries</h3>
                            <p class="text-gray-600">Baked daily in our kitchen</p>
                            <div class="text-amber-700 font-semibold mt-3">From $3.25</div>
                        </div>
                        <div onclick="generateSite(this, 'breakfast menu')" class="clickable-element bg-white bg-opacity-90 p-6 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">🍳</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">All-Day Breakfast</h3>
                            <p class="text-gray-600">Hearty meals made with local ingredients</p>
                            <div class="text-amber-700 font-semibold mt-3">From $8.95</div>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-90 p-8 rounded-lg mb-16">
                        <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Weekly Events & Specials</h2>
                        <div class="grid md:grid-cols-2 gap-8">
                            <div onclick="generateSite(this, 'live music nights')" class="clickable-element p-6 border border-amber-200 rounded-lg cursor-pointer hover:bg-amber-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">🎵</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Live Music</h3>
                                        <p class="text-gray-600 text-sm">Every Thursday 7-9 PM</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Local artists perform acoustic sets</p>
                            </div>
                            <div onclick="generateSite(this, 'coffee cupping sessions')" class="clickable-element p-6 border border-amber-200 rounded-lg cursor-pointer hover:bg-amber-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">👨‍🎓</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Coffee Cupping</h3>
                                        <p class="text-gray-600 text-sm">Saturdays 11 AM</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Learn about coffee tasting and origins</p>
                            </div>
                            <div onclick="generateSite(this, 'book club meetings')" class="clickable-element p-6 border border-amber-200 rounded-lg cursor-pointer hover:bg-amber-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">📚</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Book Club</h3>
                                        <p class="text-gray-600 text-sm">First Sunday monthly</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Community reading discussions</p>
                            </div>
                            <div onclick="generateSite(this, 'student discount')" class="clickable-element p-6 border border-amber-200 rounded-lg cursor-pointer hover:bg-amber-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">🎓</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Student Special</h3>
                                        <p class="text-gray-600 text-sm">15% off with valid ID</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Supporting local students and learning</p>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-90 p-8 rounded-lg">
                        <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Visit Us</h2>
                        <div class="grid md:grid-cols-2 gap-8">
                            <div onclick="generateSite(this, 'directions map')" class="clickable-element cursor-pointer hover:bg-amber-50 p-4 rounded-lg">
                                <h3 class="font-semibold text-gray-800 mb-2">Hours & Location</h3>
                                <p class="text-gray-600 text-sm mb-2">Monday - Friday: 6:30 AM - 8:00 PM</p>
                                <p class="text-gray-600 text-sm mb-2">Saturday - Sunday: 7:00 AM - 9:00 PM</p>
                                <p class="text-amber-700 font-medium">123 Main Street, Downtown</p>
                            </div>
                            <div onclick="generateSite(this, 'contact info')" class="clickable-element cursor-pointer hover:bg-amber-50 p-4 rounded-lg">
                                <h3 class="font-semibold text-gray-800 mb-2">Get in Touch</h3>
                                <p class="text-gray-600 text-sm mb-2">Phone: (555) 123-CAFE</p>
                                <p class="text-gray-600 text-sm mb-2">Email: hello@${name.toLowerCase().replace(/\s+/g, '')}.com</p>
                                <p class="text-amber-700 font-medium">Follow us on social media</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Generate online store website
     */
    generateOnlineStore(name, category) {
        const bgClass = this.getBackgroundClass(category);
        const categoryData = this.businessDatabase[category];
        const icon = categoryData.icons[Math.floor(Math.random() * categoryData.icons.length)];
        
        const storeTypes = ['Fashion & Lifestyle', 'Electronics & Gadgets', 'Home & Garden', 'Sports & Outdoors', 'Books & Media', 'Health & Beauty'];
        const storeType = storeTypes[Math.floor(Math.random() * storeTypes.length)];
        
        return `
            <div class="${bgClass} min-h-screen">
                <header class="bg-white shadow-sm sticky top-0 z-50">
                    <div class="max-w-7xl mx-auto px-4 py-4">
                        <div class="flex justify-between items-center">
                            <div onclick="generateSite(this, 'store homepage')" class="clickable-element text-2xl font-bold text-pink-600 cursor-pointer flex items-center">
                                <span class="mr-2">${icon}</span>${name}
                            </div>
                            <nav class="hidden md:flex space-x-8">
                                <a onclick="generateSite(this, 'all products')" class="clickable-element text-gray-700 hover:text-pink-600 cursor-pointer">Shop All</a>
                                <a onclick="generateSite(this, 'new arrivals')" class="clickable-element text-gray-700 hover:text-pink-600 cursor-pointer">New</a>
                                <a onclick="generateSite(this, 'sale items')" class="clickable-element text-gray-700 hover:text-pink-600 cursor-pointer">Sale</a>
                                <a onclick="generateSite(this, 'customer reviews')" class="clickable-element text-gray-700 hover:text-pink-600 cursor-pointer">Reviews</a>
                            </nav>
                            <div class="flex items-center space-x-4">
                                <a onclick="generateSite(this, 'customer account')" class="clickable-element text-gray-700 hover:text-pink-600 cursor-pointer">Account</a>
                                <a onclick="generateSite(this, 'shopping cart')" class="clickable-element bg-pink-600 text-white px-4 py-2 rounded-lg cursor-pointer flex items-center">
                                    Cart <span class="ml-1 bg-white text-pink-600 rounded-full px-2 py-1 text-xs">3</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </header>
                <main class="max-w-7xl mx-auto px-4 py-16">
                    <div class="text-center text-white mb-16">
                        <h1 class="text-5xl font-bold mb-6">Premium ${storeType}</h1>
                        <p class="text-xl mb-8">Curated collection of high-quality products at unbeatable prices</p>
                        <div class="space-x-4">
                            <button onclick="generateSite(this, 'browse catalog')" class="clickable-element bg-white text-pink-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100">Browse Collection</button>
                            <button onclick="generateSite(this, 'exclusive deals')" class="clickable-element border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-pink-600">View Deals</button>
                        </div>
                        <p class="text-sm text-gray-200 mt-4">Free shipping on orders over $75 • 30-day returns</p>
                    </div>
                    
                    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        <div onclick="generateSite(this, 'featured products')" class="clickable-element bg-white bg-opacity-90 p-6 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="h-40 bg-gradient-to-br from-pink-300 to-purple-400 rounded-lg mb-4 flex items-center justify-center">
                                <div class="text-white text-lg font-semibold">Featured</div>
                            </div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-2">Best Sellers</h3>
                            <p class="text-gray-600 text-sm mb-3">Our most popular items</p>
                            <div class="flex justify-between items-center">
                                <span class="text-pink-600 font-bold">From $24.99</span>
                                <span class="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">Hot</span>
                            </div>
                        </div>
                        <div onclick="generateSite(this, 'new arrivals')" class="clickable-element bg-white bg-opacity-90 p-6 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="h-40 bg-gradient-to-br from-blue-300 to-indigo-400 rounded-lg mb-4 flex items-center justify-center">
                                <div class="text-white text-lg font-semibold">New</div>
                            </div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-2">Latest Arrivals</h3>
                            <p class="text-gray-600 text-sm mb-3">Fresh inventory weekly</p>
                            <div class="flex justify-between items-center">
                                <span class="text-pink-600 font-bold">From $19.99</span>
                                <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">New</span>
                            </div>
                        </div>
                        <div onclick="generateSite(this, 'sale section')" class="clickable-element bg-white bg-opacity-90 p-6 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="h-40 bg-gradient-to-br from-green-300 to-teal-400 rounded-lg mb-4 flex items-center justify-center">
                                <div class="text-white text-lg font-semibold">Sale</div>
                            </div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-2">Clearance Sale</h3>
                            <p class="text-gray-600 text-sm mb-3">Up to 60% off select items</p>
                            <div class="flex justify-between items-center">
                                <span class="text-pink-600 font-bold">From $9.99</span>
                                <span class="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">60% Off</span>
                            </div>
                        </div>
                        <div onclick="generateSite(this, 'premium collection')" class="clickable-element bg-white bg-opacity-90 p-6 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="h-40 bg-gradient-to-br from-purple-300 to-pink-400 rounded-lg mb-4 flex items-center justify-center">
                                <div class="text-white text-lg font-semibold">Premium</div>
                            </div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-2">Premium Line</h3>
                            <p class="text-gray-600 text-sm mb-3">Luxury quality items</p>
                            <div class="flex justify-between items-center">
                                <span class="text-pink-600 font-bold">From $99.99</span>
                                <span class="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">Premium</span>
                            </div>
                        </div>
                    </div>

                    <div class="bg-white bg-opacity-90 p-8 rounded-lg mb-16">
                        <h2 class="text-2xl font-bold text-gray-800 mb-8 text-center">Customer Favorites</h2>
                        <div class="grid md:grid-cols-3 gap-6">
                            <div onclick="generateSite(this, 'product details')" class="clickable-element p-6 border border-pink-200 rounded-lg cursor-pointer hover:bg-pink-50 hover:shadow-md">
                                <div class="h-48 bg-gradient-to-br from-purple-300 to-pink-400 rounded-lg mb-4 flex items-center justify-center">
                                    <div class="text-white text-lg font-semibold">Premium Product</div>
                                </div>
                                <h3 class="font-semibold text-gray-800 mb-2">Customer's Choice</h3>
                                <div class="flex items-center mb-2">
                                    <div class="text-yellow-500 text-sm">★★★★★</div>
                                    <span class="text-gray-600 text-sm ml-2">(247 reviews)</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <div>
                                        <span class="text-pink-600 font-bold text-lg">$149.99</span>
                                        <span class="text-gray-500 line-through text-sm ml-2">$199.99</span>
                                    </div>
                                    <button onclick="generateSite(this, 'add to cart'); event.stopPropagation();" class="clickable-element bg-pink-600 text-white px-4 py-2 rounded text-sm hover:bg-pink-700">Add to Cart</button>
                                </div>
                            </div>
                            <div onclick="generateSite(this, 'product comparison')" class="clickable-element p-6 border border-pink-200 rounded-lg cursor-pointer hover:bg-pink-50 hover:shadow-md">
                                <div class="h-48 bg-gradient-to-br from-blue-300 to-purple-400 rounded-lg mb-4 flex items-center justify-center">
                                    <div class="text-white text-lg font-semibold">Best Value</div>
                                </div>
                                <h3 class="font-semibold text-gray-800 mb-2">Editor's Pick</h3>
                                <div class="flex items-center mb-2">
                                    <div class="text-yellow-500 text-sm">★★★★☆</div>
                                    <span class="text-gray-600 text-sm ml-2">(156 reviews)</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <div>
                                        <span class="text-pink-600 font-bold text-lg">$79.99</span>
                                    </div>
                                    <button onclick="generateSite(this, 'quick buy'); event.stopPropagation();" class="clickable-element bg-pink-600 text-white px-4 py-2 rounded text-sm hover:bg-pink-700">Quick Buy</button>
                                </div>
                            </div>
                            <div onclick="generateSite(this, 'product reviews')" class="clickable-element p-6 border border-pink-200 rounded-lg cursor-pointer hover:bg-pink-50 hover:shadow-md">
                                <div class="h-48 bg-gradient-to-br from-green-300 to-blue-400 rounded-lg mb-4 flex items-center justify-center">
                                    <div class="text-white text-lg font-semibold">Top Rated</div>
                                </div>
                                <h3 class="font-semibold text-gray-800 mb-2">Highly Recommended</h3>
                                <div class="flex items-center mb-2">
                                    <div class="text-yellow-500 text-sm">★★★★★</div>
                                    <span class="text-gray-600 text-sm ml-2">(312 reviews)</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <div>
                                        <span class="text-pink-600 font-bold text-lg">$89.99</span>
                                    </div>
                                    <button onclick="generateSite(this, 'read reviews'); event.stopPropagation();" class="clickable-element bg-gray-600 text-white px-4 py-2 rounded text-sm hover:bg-gray-700">Reviews</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="bg-white bg-opacity-90 p-8 rounded-lg">
                        <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Why Shop With Us?</h2>
                        <div class="grid md:grid-cols-4 gap-6">
                            <div onclick="generateSite(this, 'shipping info')" class="clickable-element text-center p-4 cursor-pointer hover:bg-pink-50 rounded-lg">
                                <div class="text-3xl mb-3">🚚</div>
                                <h3 class="font-semibold text-gray-800 mb-2">Free Shipping</h3>
                                <p class="text-gray-600 text-sm">On orders over $75</p>
                            </div>
                            <div onclick="generateSite(this, 'returns policy')" class="clickable-element text-center p-4 cursor-pointer hover:bg-pink-50 rounded-lg">
                                <div class="text-3xl mb-3">↩️</div>
                                <h3 class="font-semibold text-gray-800 mb-2">Easy Returns</h3>
                                <p class="text-gray-600 text-sm">30-day return policy</p>
                            </div>
                            <div onclick="generateSite(this, 'customer support')" class="clickable-element text-center p-4 cursor-pointer hover:bg-pink-50 rounded-lg">
                                <div class="text-3xl mb-3">💬</div>
                                <h3 class="font-semibold text-gray-800 mb-2">24/7 Support</h3>
                                <p class="text-gray-600 text-sm">Always here to help</p>
                            </div>
                            <div onclick="generateSite(this, 'secure checkout')" class="clickable-element text-center p-4 cursor-pointer hover:bg-pink-50 rounded-lg">
                                <div class="text-3xl mb-3">🔒</div>
                                <h3 class="font-semibold text-gray-800 mb-2">Secure Payment</h3>
                                <p class="text-gray-600 text-sm">SSL encrypted checkout</p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        `;
    }

    /**
     * Generate medical practice website
     */
    generateMedicalPractice(name, category) {
        const bgClass = this.getBackgroundClass(category);
        const categoryData = this.businessDatabase[category];
        const icon = categoryData.icons[Math.floor(Math.random() * categoryData.icons.length)];
        
        const specialties = ['Family Medicine', 'Internal Medicine', 'Pediatrics', 'Cardiology', 'Dermatology', 'Orthopedics'];
        const specialty = specialties[Math.floor(Math.random() * specialties.length)];
        
        return `
            <div class="${bgClass} min-h-screen">
                <nav class="bg-white shadow-lg">
                    <div class="max-w-7xl mx-auto px-4">
                        <div class="flex justify-between items-center py-4">
                            <div onclick="generateSite(this, 'medical practice overview')" class="clickable-element text-2xl font-bold text-teal-600 cursor-pointer flex items-center">
                                <span class="mr-2">${icon}</span>${name}
                            </div>
                            <div class="hidden md:flex space-x-8">
                                <a onclick="generateSite(this, 'medical services')" class="clickable-element text-gray-700 hover:text-teal-600 cursor-pointer">Services</a>
                                <a onclick="generateSite(this, 'doctor profiles')" class="clickable-element text-gray-700 hover:text-teal-600 cursor-pointer">Our Doctors</a>
                                <a onclick="generateSite(this, 'patient portal')" class="clickable-element text-gray-700 hover:text-teal-600 cursor-pointer">Patient Portal</a>
                                <a onclick="generateSite(this, 'health resources')" class="clickable-element text-gray-700 hover:text-teal-600 cursor-pointer">Resources</a>
                                <a onclick="generateSite(this, 'appointment booking')" class="clickable-element bg-teal-600 text-white px-4 py-2 rounded-lg cursor-pointer">Book Appointment</a>
                            </div>
                        </div>
                    </div>
                </nav>
                <div class="max-w-7xl mx-auto px-4 py-20">
                    <div class="text-center text-white mb-20">
                        <h1 class="text-5xl font-bold mb-6">Comprehensive ${specialty}</h1>
                        <p class="text-xl mb-8">Compassionate care for you and your family</p>
                        <div class="space-x-4">
                            <button onclick="generateSite(this, 'schedule appointment')" class="clickable-element bg-white text-teal-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100">Schedule Appointment</button>
                            <button onclick="generateSite(this, 'virtual consultation')" class="clickable-element border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-teal-600">Virtual Visit</button>
                        </div>
                        <p class="text-sm text-gray-200 mt-4">Same-day appointments available • Telehealth services</p>
                    </div>
                    <div class="grid md:grid-cols-3 gap-8 mb-20">
                        <div onclick="generateSite(this, 'preventive care')" class="clickable-element bg-white bg-opacity-90 p-8 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">🩺</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Preventive Care</h3>
                            <p class="text-gray-600">Regular check-ups and health screenings to keep you healthy</p>
                        </div>
                        <div onclick="generateSite(this, 'chronic disease management')" class="clickable-element bg-white bg-opacity-90 p-8 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">💊</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Chronic Care</h3>
                            <p class="text-gray-600">Comprehensive management of diabetes, hypertension, and more</p>
                        </div>
                        <div onclick="generateSite(this, 'urgent care services')" class="clickable-element bg-white bg-opacity-90 p-8 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">🚨</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Urgent Care</h3>
                            <p class="text-gray-600">Walk-in services for non-emergency medical needs</p>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-90 p-8 rounded-lg mb-16">
                        <h2 class="text-2xl font-bold text-gray-800 mb-8 text-center">Meet Our Medical Team</h2>
                        <div class="grid md:grid-cols-3 gap-6">
                            <div onclick="generateSite(this, 'dr smith profile')" class="clickable-element p-6 border border-teal-200 rounded-lg cursor-pointer hover:bg-teal-50 hover:shadow-md">
                                <div class="w-20 h-20 bg-gradient-to-br from-teal-300 to-blue-400 rounded-full mb-4 mx-auto flex items-center justify-center">
                                    <div class="text-white text-2xl">👨‍⚕️</div>
                                </div>
                                <h3 class="font-semibold text-gray-800 text-center mb-2">Dr. Sarah Johnson</h3>
                                <p class="text-gray-600 text-sm text-center mb-2">Board Certified ${specialty}</p>
                                <p class="text-teal-600 text-sm text-center">15+ years experience</p>
                            </div>
                            <div onclick="generateSite(this, 'dr martinez profile')" class="clickable-element p-6 border border-teal-200 rounded-lg cursor-pointer hover:bg-teal-50 hover:shadow-md">
                                <div class="w-20 h-20 bg-gradient-to-br from-green-300 to-teal-400 rounded-full mb-4 mx-auto flex items-center justify-center">
                                    <div class="text-white text-2xl">👩‍⚕️</div>
                                </div>
                                <h3 class="font-semibold text-gray-800 text-center mb-2">Dr. Michael Chen</h3>
                                <p class="text-gray-600 text-sm text-center mb-2">Internal Medicine Specialist</p>
                                <p class="text-teal-600 text-sm text-center">12+ years experience</p>
                            </div>
                            <div onclick="generateSite(this, 'nurse practitioner')" class="clickable-element p-6 border border-teal-200 rounded-lg cursor-pointer hover:bg-teal-50 hover:shadow-md">
                                <div class="w-20 h-20 bg-gradient-to-br from-blue-300 to-purple-400 rounded-full mb-4 mx-auto flex items-center justify-center">
                                    <div class="text-white text-2xl">👩‍⚕️</div>
                                </div>
                                <h3 class="font-semibold text-gray-800 text-center mb-2">Lisa Rodriguez, NP</h3>
                                <p class="text-gray-600 text-sm text-center mb-2">Nurse Practitioner</p>
                                <p class="text-teal-600 text-sm text-center">8+ years experience</p>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-90 p-8 rounded-lg">
                        <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Patient Services</h2>
                        <div class="grid md:grid-cols-2 gap-8">
                            <div onclick="generateSite(this, 'online appointment')" class="clickable-element p-6 border border-teal-200 rounded-lg cursor-pointer hover:bg-teal-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">📅</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Online Scheduling</h3>
                                        <p class="text-gray-600 text-sm">24/7 appointment booking</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Book appointments online anytime, anywhere</p>
                            </div>
                            <div onclick="generateSite(this, 'telemedicine')" class="clickable-element p-6 border border-teal-200 rounded-lg cursor-pointer hover:bg-teal-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">💻</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Telemedicine</h3>
                                        <p class="text-gray-600 text-sm">Virtual consultations</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Convenient video visits from home</p>
                            </div>
                            <div onclick="generateSite(this, 'lab results')" class="clickable-element p-6 border border-teal-200 rounded-lg cursor-pointer hover:bg-teal-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">🧪</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Lab Results</h3>
                                        <p class="text-gray-600 text-sm">Secure online access</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">View test results through patient portal</p>
                            </div>
                            <div onclick="generateSite(this, 'prescription refills')" class="clickable-element p-6 border border-teal-200 rounded-lg cursor-pointer hover:bg-teal-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">💊</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Prescription Refills</h3>
                                        <p class="text-gray-600 text-sm">Easy online requests</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Request refills through our patient portal</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Generate fitness center website
     */
    generateFitnessCenter(name, category) {
        const bgClass = this.getBackgroundClass(category);
        const categoryData = this.businessDatabase[category];
        const icon = categoryData.icons[Math.floor(Math.random() * categoryData.icons.length)];
        
        const fitnessTypes = ['Full-Service Gym', 'Boutique Fitness Studio', 'CrossFit Box', 'Yoga & Wellness Center', 'Personal Training Studio'];
        const fitnessType = fitnessTypes[Math.floor(Math.random() * fitnessTypes.length)];
        
        return `
            <div class="${bgClass} min-h-screen">
                <nav class="bg-white shadow-lg">
                    <div class="max-w-7xl mx-auto px-4">
                        <div class="flex justify-between items-center py-4">
                            <div onclick="generateSite(this, 'fitness center overview')" class="clickable-element text-2xl font-bold text-green-600 cursor-pointer flex items-center">
                                <span class="mr-2">${icon}</span>${name}
                            </div>
                            <div class="hidden md:flex space-x-8">
                                <a onclick="generateSite(this, 'fitness classes')" class="clickable-element text-gray-700 hover:text-green-600 cursor-pointer">Classes</a>
                                <a onclick="generateSite(this, 'membership plans')" class="clickable-element text-gray-700 hover:text-green-600 cursor-pointer">Membership</a>
                                <a onclick="generateSite(this, 'personal training')" class="clickable-element text-gray-700 hover:text-green-600 cursor-pointer">Training</a>
                                <a onclick="generateSite(this, 'fitness facilities')" class="clickable-element text-gray-700 hover:text-green-600 cursor-pointer">Facilities</a>
                                <a onclick="generateSite(this, 'free trial')" class="clickable-element bg-green-600 text-white px-4 py-2 rounded-lg cursor-pointer">Free Trial</a>
                            </div>
                        </div>
                    </div>
                </nav>
                <div class="max-w-7xl mx-auto px-4 py-20">
                    <div class="text-center text-white mb-20">
                        <h1 class="text-5xl font-bold mb-6">Transform Your Body & Mind</h1>
                        <p class="text-xl mb-8">Premium ${fitnessType} with expert trainers and state-of-the-art equipment</p>
                        <div class="space-x-4">
                            <button onclick="generateSite(this, 'start free trial')" class="clickable-element bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100">Start Free Trial</button>
                            <button onclick="generateSite(this, 'tour facilities')" class="clickable-element border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-green-600">Tour Facilities</button>
                        </div>
                        <p class="text-sm text-gray-200 mt-4">No commitment required • 7-day free trial</p>
                    </div>
                    <div class="grid md:grid-cols-3 gap-8 mb-20">
                        <div onclick="generateSite(this, 'strength training')" class="clickable-element bg-white bg-opacity-90 p-8 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">💪</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Strength Training</h3>
                            <p class="text-gray-600">Premium weights and resistance equipment for all fitness levels</p>
                        </div>
                        <div onclick="generateSite(this, 'cardio workouts')" class="clickable-element bg-white bg-opacity-90 p-8 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">🏃‍♀️</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Cardio Zone</h3>
                            <p class="text-gray-600">Latest cardio machines with entertainment systems and heart rate monitoring</p>
                        </div>
                        <div onclick="generateSite(this, 'group fitness classes')" class="clickable-element bg-white bg-opacity-90 p-8 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">🧘‍♀️</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Group Classes</h3>
                            <p class="text-gray-600">Dynamic group fitness classes led by certified instructors</p>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-90 p-8 rounded-lg mb-16">
                        <h2 class="text-2xl font-bold text-gray-800 mb-8 text-center">Weekly Class Schedule</h2>
                        <div class="grid md:grid-cols-3 gap-6">
                            <div onclick="generateSite(this, 'yoga classes')" class="clickable-element p-6 border border-green-200 rounded-lg cursor-pointer hover:bg-green-50 hover:shadow-md">
                                <h3 class="font-semibold text-gray-800 mb-2">Yoga Flow</h3>
                                <p class="text-gray-600 text-sm mb-2">Mon, Wed, Fri • 7:00 AM & 6:00 PM</p>
                                <p class="text-green-600 font-medium">Beginner to Advanced</p>
                            </div>
                            <div onclick="generateSite(this, 'hiit classes')" class="clickable-element p-6 border border-green-200 rounded-lg cursor-pointer hover:bg-green-50 hover:shadow-md">
                                <h3 class="font-semibold text-gray-800 mb-2">HIIT Training</h3>
                                <p class="text-gray-600 text-sm mb-2">Tue, Thu • 6:30 AM & 7:00 PM</p>
                                <p class="text-green-600 font-medium">High Intensity</p>
                            </div>
                            <div onclick="generateSite(this, 'spin classes')" class="clickable-element p-6 border border-green-200 rounded-lg cursor-pointer hover:bg-green-50 hover:shadow-md">
                                <h3 class="font-semibold text-gray-800 mb-2">Spin Cycle</h3>
                                <p class="text-gray-600 text-sm mb-2">Daily • 6:00 AM, 12:00 PM, 6:30 PM</p>
                                <p class="text-green-600 font-medium">All Levels</p>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-90 p-8 rounded-lg">
                        <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Membership Options</h2>
                        <div class="grid md:grid-cols-3 gap-6">
                            <div onclick="generateSite(this, 'basic membership')" class="clickable-element p-6 border border-green-200 rounded-lg cursor-pointer hover:bg-green-50 hover:shadow-md">
                                <h3 class="font-semibold text-gray-800 mb-2">Basic</h3>
                                <div class="text-3xl font-bold text-green-600 mb-4">$29<span class="text-lg text-gray-500">/month</span></div>
                                <ul class="text-gray-600 text-sm space-y-2">
                                    <li>✓ Gym access during off-peak hours</li>
                                    <li>✓ Basic cardio and strength equipment</li>
                                    <li>✓ Locker room access</li>
                                </ul>
                            </div>
                            <div onclick="generateSite(this, 'premium membership')" class="clickable-element p-6 border border-green-200 rounded-lg cursor-pointer hover:bg-green-50 hover:shadow-md bg-green-50">
                                <div class="text-xs bg-green-500 text-white px-2 py-1 rounded mb-2 inline-block">Most Popular</div>
                                <h3 class="font-semibold text-gray-800 mb-2">Premium</h3>
                                <div class="text-3xl font-bold text-green-600 mb-4">$59<span class="text-lg text-gray-500">/month</span></div>
                                <ul class="text-gray-600 text-sm space-y-2">
                                    <li>✓ 24/7 gym access</li>
                                    <li>✓ All group fitness classes</li>
                                    <li>✓ Guest privileges (2 per month)</li>
                                    <li>✓ Nutrition consultation</li>
                                </ul>
                            </div>
                            <div onclick="generateSite(this, 'elite membership')" class="clickable-element p-6 border border-green-200 rounded-lg cursor-pointer hover:bg-green-50 hover:shadow-md">
                                <h3 class="font-semibold text-gray-800 mb-2">Elite</h3>
                                <div class="text-3xl font-bold text-green-600 mb-4">$99<span class="text-lg text-gray-500">/month</span></div>
                                <ul class="text-gray-600 text-sm space-y-2">
                                    <li>✓ Everything in Premium</li>
                                    <li>✓ Personal training sessions (2/month)</li>
                                    <li>✓ Recovery spa services</li>
                                    <li>✓ Priority class booking</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Generate real estate agency website
     */
    generateRealEstate(name, category) {
        const bgClass = this.getBackgroundClass(category);
        const categoryData = this.businessDatabase[category];
        const icon = categoryData.icons[Math.floor(Math.random() * categoryData.icons.length)];
        
        const serviceTypes = ['Residential Sales', 'Commercial Properties', 'Investment Properties', 'Luxury Real Estate', 'Property Management'];
        const serviceType = serviceTypes[Math.floor(Math.random() * serviceTypes.length)];
        
        return `
            <div class="${bgClass} min-h-screen">
                <nav class="bg-white shadow-lg">
                    <div class="max-w-7xl mx-auto px-4">
                        <div class="flex justify-between items-center py-4">
                            <div onclick="generateSite(this, 'real estate agency overview')" class="clickable-element text-2xl font-bold text-blue-800 cursor-pointer flex items-center">
                                <span class="mr-2">${icon}</span>${name}
                            </div>
                            <div class="hidden md:flex space-x-8">
                                <a onclick="generateSite(this, 'property listings')" class="clickable-element text-gray-700 hover:text-blue-800 cursor-pointer">Properties</a>
                                <a onclick="generateSite(this, 'buying guide')" class="clickable-element text-gray-700 hover:text-blue-800 cursor-pointer">Buy</a>
                                <a onclick="generateSite(this, 'selling services')" class="clickable-element text-gray-700 hover:text-blue-800 cursor-pointer">Sell</a>
                                <a onclick="generateSite(this, 'real estate agents')" class="clickable-element text-gray-700 hover:text-blue-800 cursor-pointer">Agents</a>
                                <a onclick="generateSite(this, 'free home valuation')" class="clickable-element bg-blue-800 text-white px-4 py-2 rounded-lg cursor-pointer">Free Valuation</a>
                            </div>
                        </div>
                    </div>
                </nav>
                <div class="max-w-7xl mx-auto px-4 py-20">
                    <div class="text-center text-white mb-20">
                        <h1 class="text-5xl font-bold mb-6">Your Dream Home Awaits</h1>
                        <p class="text-xl mb-8">Expert ${serviceType} services with personalized attention</p>
                        <div class="space-x-4">
                            <button onclick="generateSite(this, 'search properties')" class="clickable-element bg-white text-blue-800 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100">Search Properties</button>
                            <button onclick="generateSite(this, 'schedule showing')" class="clickable-element border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-800">Schedule Showing</button>
                        </div>
                        <p class="text-sm text-gray-200 mt-4">Free consultation • Local market expertise</p>
                    </div>
                    <div class="grid md:grid-cols-3 gap-8 mb-20">
                        <div onclick="generateSite(this, 'home buying process')" class="clickable-element bg-white bg-opacity-90 p-8 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">🏠</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Buy a Home</h3>
                            <p class="text-gray-600">Find your perfect home with our comprehensive search tools and expert guidance</p>
                        </div>
                        <div onclick="generateSite(this, 'home selling services')" class="clickable-element bg-white bg-opacity-90 p-8 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">💰</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Sell Your Home</h3>
                            <p class="text-gray-600">Get top dollar for your property with our proven marketing strategies</p>
                        </div>
                        <div onclick="generateSite(this, 'market analysis')" class="clickable-element bg-white bg-opacity-90 p-8 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">📊</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Market Analysis</h3>
                            <p class="text-gray-600">Stay informed with local market trends and property valuations</p>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-90 p-8 rounded-lg mb-16">
                        <h2 class="text-2xl font-bold text-gray-800 mb-8 text-center">Featured Properties</h2>
                        <div class="grid md:grid-cols-3 gap-6">
                            <div onclick="generateSite(this, 'luxury home listing')" class="clickable-element border border-blue-200 rounded-lg cursor-pointer hover:shadow-md overflow-hidden">
                                <div class="h-48 bg-gradient-to-br from-blue-300 to-teal-400 flex items-center justify-center">
                                    <div class="text-white text-lg font-semibold">Luxury Home</div>
                                </div>
                                <div class="p-4">
                                    <h3 class="font-semibold text-gray-800 mb-2">Modern Family Home</h3>
                                    <p class="text-gray-600 text-sm mb-2">4 bed • 3 bath • 2,800 sq ft</p>
                                    <div class="flex justify-between items-center">
                                        <span class="text-blue-800 font-bold text-lg">$750,000</span>
                                        <span class="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">New Listing</span>
                                    </div>
                                </div>
                            </div>
                            <div onclick="generateSite(this, 'condo listing')" class="clickable-element border border-blue-200 rounded-lg cursor-pointer hover:shadow-md overflow-hidden">
                                <div class="h-48 bg-gradient-to-br from-purple-300 to-pink-400 flex items-center justify-center">
                                    <div class="text-white text-lg font-semibold">Downtown Condo</div>
                                </div>
                                <div class="p-4">
                                    <h3 class="font-semibold text-gray-800 mb-2">Urban Lifestyle Condo</h3>
                                    <p class="text-gray-600 text-sm mb-2">2 bed • 2 bath • 1,200 sq ft</p>
                                    <div class="flex justify-between items-center">
                                        <span class="text-blue-800 font-bold text-lg">$425,000</span>
                                        <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Price Reduced</span>
                                    </div>
                                </div>
                            </div>
                            <div onclick="generateSite(this, 'starter home listing')" class="clickable-element border border-blue-200 rounded-lg cursor-pointer hover:shadow-md overflow-hidden">
                                <div class="h-48 bg-gradient-to-br from-green-300 to-blue-400 flex items-center justify-center">
                                    <div class="text-white text-lg font-semibold">Starter Home</div>
                                </div>
                                <div class="p-4">
                                    <h3 class="font-semibold text-gray-800 mb-2">Perfect First Home</h3>
                                    <p class="text-gray-600 text-sm mb-2">3 bed • 2 bath • 1,600 sq ft</p>
                                    <div class="flex justify-between items-center">
                                        <span class="text-blue-800 font-bold text-lg">$325,000</span>
                                        <span class="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Move-in Ready</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-90 p-8 rounded-lg">
                        <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Why Choose Our Team?</h2>
                        <div class="grid md:grid-cols-2 gap-8">
                            <div onclick="generateSite(this, 'local market expertise')" class="clickable-element p-6 border border-blue-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">🎯</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Local Market Experts</h3>
                                        <p class="text-gray-600 text-sm">15+ years in the community</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Deep knowledge of neighborhoods, schools, and market trends</p>
                            </div>
                            <div onclick="generateSite(this, 'full service real estate')" class="clickable-element p-6 border border-blue-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">🔧</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Full-Service Support</h3>
                                        <p class="text-gray-600 text-sm">From listing to closing</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Complete real estate services with trusted professional network</p>
                            </div>
                            <div onclick="generateSite(this, 'marketing strategy')" class="clickable-element p-6 border border-blue-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">📢</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Proven Marketing</h3>
                                        <p class="text-gray-600 text-sm">Multi-channel exposure</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Professional photography, online listings, and social media marketing</p>
                            </div>
                            <div onclick="generateSite(this, 'client testimonials')" class="clickable-element p-6 border border-blue-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">⭐</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">5-Star Service</h3>
                                        <p class="text-gray-600 text-sm">200+ happy clients</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Outstanding reviews and referrals from satisfied homebuyers and sellers</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Generate travel agency website
     */
    generateTravelAgency(name, category) {
        const bgClass = this.getBackgroundClass(category);
        const categoryData = this.businessDatabase[category];
        const icon = categoryData.icons[Math.floor(Math.random() * categoryData.icons.length)];
        
        const travelTypes = ['Adventure Travel', 'Luxury Vacations', 'Family Travel', 'Business Travel', 'Cultural Tours', 'Cruise Specialist'];
        const travelType = travelTypes[Math.floor(Math.random() * travelTypes.length)];
        
        return `
            <div class="${bgClass} min-h-screen">
                <nav class="bg-white shadow-lg">
                    <div class="max-w-7xl mx-auto px-4">
                        <div class="flex justify-between items-center py-4">
                            <div onclick="generateSite(this, 'travel agency overview')" class="clickable-element text-2xl font-bold text-teal-600 cursor-pointer flex items-center">
                                <span class="mr-2">${icon}</span>${name}
                            </div>
                            <div class="hidden md:flex space-x-8">
                                <a onclick="generateSite(this, 'vacation packages')" class="clickable-element text-gray-700 hover:text-teal-600 cursor-pointer">Packages</a>
                                <a onclick="generateSite(this, 'destinations guide')" class="clickable-element text-gray-700 hover:text-teal-600 cursor-pointer">Destinations</a>
                                <a onclick="generateSite(this, 'cruise deals')" class="clickable-element text-gray-700 hover:text-teal-600 cursor-pointer">Cruises</a>
                                <a onclick="generateSite(this, 'travel planning')" class="clickable-element text-gray-700 hover:text-teal-600 cursor-pointer">Planning</a>
                                <a onclick="generateSite(this, 'book consultation')" class="clickable-element bg-teal-600 text-white px-4 py-2 rounded-lg cursor-pointer">Plan My Trip</a>
                            </div>
                        </div>
                    </div>
                </nav>
                <div class="max-w-7xl mx-auto px-4 py-20">
                    <div class="text-center text-white mb-20">
                        <h1 class="text-5xl font-bold mb-6">Unforgettable Adventures Await</h1>
                        <p class="text-xl mb-8">Specializing in ${travelType} with personalized itineraries</p>
                        <div class="space-x-4">
                            <button onclick="generateSite(this, 'start planning trip')" class="clickable-element bg-white text-teal-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100">Start Planning</button>
                            <button onclick="generateSite(this, 'browse destinations')" class="clickable-element border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-teal-600">Browse Destinations</button>
                        </div>
                        <p class="text-sm text-gray-200 mt-4">Free consultation • Expert travel advice • Best price guarantee</p>
                    </div>
                    <div class="grid md:grid-cols-3 gap-8 mb-20">
                        <div onclick="generateSite(this, 'vacation planning')" class="clickable-element bg-white bg-opacity-90 p-8 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">🗺️</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Custom Itineraries</h3>
                            <p class="text-gray-600">Personalized travel plans designed around your interests and budget</p>
                        </div>
                        <div onclick="generateSite(this, 'group travel')" class="clickable-element bg-white bg-opacity-90 p-8 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">👥</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">Group Adventures</h3>
                            <p class="text-gray-600">Join like-minded travelers on curated group tours and expeditions</p>
                        </div>
                        <div onclick="generateSite(this, '24-7 travel support')" class="clickable-element bg-white bg-opacity-90 p-8 rounded-lg cursor-pointer hover:bg-opacity-100 hover:shadow-lg">
                            <div class="text-4xl mb-4">📞</div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3">24/7 Support</h3>
                            <p class="text-gray-600">Round-the-clock assistance while you travel for peace of mind</p>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-90 p-8 rounded-lg mb-16">
                        <h2 class="text-2xl font-bold text-gray-800 mb-8 text-center">Featured Destinations</h2>
                        <div class="grid md:grid-cols-3 gap-6">
                            <div onclick="generateSite(this, 'european vacation')" class="clickable-element border border-teal-200 rounded-lg cursor-pointer hover:shadow-md overflow-hidden">
                                <div class="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                                    <div class="text-white text-2xl font-semibold">🏰 Europe</div>
                                </div>
                                <div class="p-4">
                                    <h3 class="font-semibold text-gray-800 mb-2">Grand European Tour</h3>
                                    <p class="text-gray-600 text-sm mb-2">14 days • 7 countries • All-inclusive</p>
                                    <div class="flex justify-between items-center">
                                        <span class="text-teal-600 font-bold text-lg">From $3,299</span>
                                        <span class="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">Early Bird</span>
                                    </div>
                                </div>
                            </div>
                            <div onclick="generateSite(this, 'tropical getaway')" class="clickable-element border border-teal-200 rounded-lg cursor-pointer hover:shadow-md overflow-hidden">
                                <div class="h-48 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                                    <div class="text-white text-2xl font-semibold">🏝️ Caribbean</div>
                                </div>
                                <div class="p-4">
                                    <h3 class="font-semibold text-gray-800 mb-2">Tropical Paradise</h3>
                                    <p class="text-gray-600 text-sm mb-2">7 days • Resort & spa • All meals</p>
                                    <div class="flex justify-between items-center">
                                        <span class="text-teal-600 font-bold text-lg">From $1,899</span>
                                        <span class="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Best Value</span>
                                    </div>
                                </div>
                            </div>
                            <div onclick="generateSite(this, 'adventure expedition')" class="clickable-element border border-teal-200 rounded-lg cursor-pointer hover:shadow-md overflow-hidden">
                                <div class="h-48 bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                                    <div class="text-white text-2xl font-semibold">🏔️ Adventure</div>
                                </div>
                                <div class="p-4">
                                    <h3 class="font-semibold text-gray-800 mb-2">Mountain Expedition</h3>
                                    <p class="text-gray-600 text-sm mb-2">10 days • Guided hiking • Small groups</p>
                                    <div class="flex justify-between items-center">
                                        <span class="text-teal-600 font-bold text-lg">From $2,499</span>
                                        <span class="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs">Limited Spots</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-90 p-8 rounded-lg">
                        <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Why Travel With Us?</h2>
                        <div class="grid md:grid-cols-2 gap-8">
                            <div onclick="generateSite(this, 'travel expertise')" class="clickable-element p-6 border border-teal-200 rounded-lg cursor-pointer hover:bg-teal-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">🧳</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Travel Experts</h3>
                                        <p class="text-gray-600 text-sm">20+ years of experience</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Our team has personally visited every destination we recommend</p>
                            </div>
                            <div onclick="generateSite(this, 'best price guarantee')" class="clickable-element p-6 border border-teal-200 rounded-lg cursor-pointer hover:bg-teal-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">💰</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Best Price Guarantee</h3>
                                        <p class="text-gray-600 text-sm">We'll match any competitor</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Find a lower price elsewhere? We'll match it and give you 5% off</p>
                            </div>
                            <div onclick="generateSite(this, 'travel insurance')" class="clickable-element p-6 border border-teal-200 rounded-lg cursor-pointer hover:bg-teal-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">🛡️</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">Travel Protection</h3>
                                        <p class="text-gray-600 text-sm">Comprehensive coverage</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Complete travel insurance and emergency assistance worldwide</p>
                            </div>
                            <div onclick="generateSite(this, 'customer reviews travel')" class="clickable-element p-6 border border-teal-200 rounded-lg cursor-pointer hover:bg-teal-50 hover:shadow-md">
                                <div class="flex items-center mb-4">
                                    <div class="text-3xl mr-4">⭐</div>
                                    <div>
                                        <h3 class="font-semibold text-gray-800">5-Star Reviews</h3>
                                        <p class="text-gray-600 text-sm">1,000+ happy travelers</p>
                                    </div>
                                </div>
                                <p class="text-gray-600">Outstanding customer satisfaction and repeat client rate</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Generate generic business website with category styling
     */
    generateGenericBusiness(name, type, category) {
        const bgClass = this.getBackgroundClass(category);
        const categoryData = this.businessDatabase[category] || this.businessDatabase.consulting;
        const icon = categoryData.icons[Math.floor(Math.random() * categoryData.icons.length)];
        
        return `
            <div class="${bgClass} min-h-screen">
                <nav class="bg-white shadow-lg">
                    <div class="max-w-7xl mx-auto px-4">
                        <div class="flex justify-between items-center py-4">
                            <div onclick="generateSite(this, 'company overview')" class="clickable-element text-2xl font-bold text-blue-600 cursor-pointer flex items-center">
                                <span class="mr-2">${icon}</span>${name}
                            </div>
                            <div class="flex space-x-8">
                                <a onclick="generateSite(this, 'our services')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">Services</a>
                                <a onclick="generateSite(this, 'solutions overview')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">Solutions</a>
                                <a onclick="generateSite(this, 'about us')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">About</a>
                                <a onclick="generateSite(this, 'contact information')" class="clickable-element text-gray-700 hover:text-blue-600 cursor-pointer">Contact</a>
                                <a onclick="generateSite(this, 'get quote')" class="clickable-element bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer">Get Started</a>
                            </div>
                        </div>
                    </div>
                </nav>
                <div class="max-w-7xl mx-auto px-4 py-20">
                    <div class="text-center text-white mb-16">
                        <h1 class="text-5xl font-bold mb-6">Professional ${type.charAt(0).toUpperCase() + type.slice(1)} Services</h1>
                        <p class="text-xl mb-8">Excellence in ${type} solutions for modern businesses</p>
                        <button onclick="generateSite(this, 'learn more services')" class="clickable-element bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">Learn More</button>
                    </div>
                    <div class="grid md:grid-cols-3 gap-8 mb-16">
                        <div onclick="generateSite(this, 'service details')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                            <div class="text-4xl mb-4">🚀</div>
                            <h3 class="text-xl font-semibold text-white mb-3">Premium Solutions</h3>
                            <p class="text-gray-200">High-quality solutions tailored to your specific needs</p>
                        </div>
                        <div onclick="generateSite(this, 'consultation booking')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                            <div class="text-4xl mb-4">💼</div>
                            <h3 class="text-xl font-semibold text-white mb-3">Expert Consultation</h3>
                            <p class="text-gray-200">Professional advice and strategic planning services</p>
                        </div>
                        <div onclick="generateSite(this, 'customer support')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                            <div class="text-4xl mb-4">🎯</div>
                            <h3 class="text-xl font-semibold text-white mb-3">Dedicated Support</h3>
                            <p class="text-gray-200">24/7 customer support and ongoing assistance</p>
                        </div>
                    </div>
                    <div class="bg-white bg-opacity-10 p-8 rounded-lg">
                        <h2 class="text-2xl font-bold text-white mb-6 text-center">Why Choose ${name}?</h2>
                        <div class="grid md:grid-cols-2 gap-6">
                            <div onclick="generateSite(this, 'success stories')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                                <h3 class="font-semibold text-white mb-2">Proven Track Record</h3>
                                <p class="text-gray-200 text-sm">Years of experience delivering exceptional results for clients across industries</p>
                            </div>
                            <div onclick="generateSite(this, 'innovative approach')" class="clickable-element bg-white bg-opacity-10 p-6 rounded-lg cursor-pointer hover:bg-opacity-20">
                                <h3 class="font-semibold text-white mb-2">Innovation-Driven</h3>
                                <p class="text-gray-200 text-sm">Cutting-edge approaches and latest industry best practices</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Cache generated content for performance
     */
    cacheContent(key, content) {
        this.contextCache.set(key, {
            content,
            timestamp: Date.now(),
            expires: Date.now() + (5 * 60 * 1000) // 5 minutes
        });
    }

    /**
     * Get cached content if available and not expired
     */
    getCachedContent(key) {
        const cached = this.contextCache.get(key);
        if (cached && cached.expires > Date.now()) {
            return cached.content;
        }
        return null;
    }

    /**
     * Clean expired cache entries
     */
    cleanCache() {
        const now = Date.now();
        for (const [key, value] of this.contextCache.entries()) {
            if (value.expires <= now) {
                this.contextCache.delete(key);
            }
        }
    }
}

export default InfiniteAIGenerator;