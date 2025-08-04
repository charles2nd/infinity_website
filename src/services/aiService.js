/**
 * AI Service for generating infinite website content
 * Supports OpenAI and Claude APIs with fallback mechanisms
 */

class AIService {
  constructor() {
    this.openaiKey = import.meta.env.VITE_OPENAI_API_KEY || '';
    this.claudeKey = import.meta.env.VITE_CLAUDE_API_KEY || '';
    this.currentProvider = 'openai';
    this.rateLimitDelay = 1000;
    this.maxRetries = 3;
  }

  /**
   * Generate a complete website page with contextual navigation
   */
  async generatePage(context = {}) {
    const { previousPage, pageType, userPath, depth = 0 } = context;
    
    try {
      const prompt = this.buildPrompt(previousPage, pageType, userPath, depth);
      const response = await this.callAI(prompt);
      
      return this.parseAIResponse(response, context);
    } catch (error) {
      console.error('AI Generation failed:', error);
      return this.getFallbackContent(context);
    }
  }

  /**
   * Build context-aware prompt for AI generation
   */
  buildPrompt(previousPage, pageType, userPath, depth) {
    const basePrompt = `Generate a complete, realistic website page as a JSON object with the following structure:

{
  "title": "Page title",
  "pageType": "blog|product|portfolio|service|about|contact|news",
  "content": {
    "hero": "Hero section HTML with Tailwind classes",
    "main": "Main content HTML with Tailwind classes", 
    "sidebar": "Optional sidebar HTML with Tailwind classes"
  },
  "navigation": [
    {
      "label": "Button text",
      "type": "blog|product|portfolio|service|about|contact|news",
      "context": "Brief context for next page"
    }
  ],
  "metadata": {
    "description": "Page description",
    "keywords": ["key", "words"],
    "style": "professional|casual|creative|modern"
  }
}`;

    if (previousPage) {
      return `${basePrompt}

CONTEXT: The user just visited a ${previousPage.pageType} page about "${previousPage.title}".
Generate a ${pageType || 'contextually relevant'} page that logically connects to this.
Current user path depth: ${depth}
Navigation should offer 2-4 contextually relevant options.

Make content realistic, engaging, and professionally written.
Ensure navigation creates interesting exploration paths.
Use Tailwind CSS classes for styling.`;
    }

    return `${basePrompt}

Generate a random ${pageType || 'interesting'} page to start an infinite exploration journey.
This is the entry point - make it engaging and offer diverse navigation options.
Navigation should provide 3-4 different types of pages to explore.
Use Tailwind CSS classes for styling.`;
  }

  /**
   * Call AI API with fallback logic
   */
  async callAI(prompt, retries = 0) {
    try {
      if (this.currentProvider === 'openai' && this.openaiKey) {
        return await this.callOpenAI(prompt);
      } else if (this.claudeKey) {
        return await this.callClaude(prompt);
      } else {
        throw new Error('No AI API keys configured');
      }
    } catch (error) {
      if (retries < this.maxRetries) {
        await this.delay(this.rateLimitDelay * (retries + 1));
        return this.callAI(prompt, retries + 1);
      }
      throw error;
    }
  }

  /**
   * Call OpenAI API
   */
  async callOpenAI(prompt) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.openaiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a web content generator. Always respond with valid JSON only.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  }

  /**
   * Call Claude API
   */
  async callClaude(prompt) {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': this.claudeKey,
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 2000,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`Claude API error: ${response.status}`);
    }

    const data = await response.json();
    return data.content[0].text;
  }

  /**
   * Parse AI response and validate structure
   */
  parseAIResponse(response, context) {
    try {
      const parsed = JSON.parse(response);
      
      // Validate required fields
      const required = ['title', 'pageType', 'content', 'navigation'];
      for (const field of required) {
        if (!parsed[field]) {
          throw new Error(`Missing required field: ${field}`);
        }
      }

      // Ensure navigation has proper structure
      if (!Array.isArray(parsed.navigation) || parsed.navigation.length === 0) {
        parsed.navigation = this.generateFallbackNavigation(parsed.pageType);
      }

      // Add generation metadata
      parsed.generated = {
        timestamp: Date.now(),
        depth: context.depth || 0,
        provider: this.currentProvider
      };

      return parsed;
    } catch (error) {
      console.error('Failed to parse AI response:', error);
      return this.getFallbackContent(context);
    }
  }

  /**
   * Generate fallback navigation options
   */
  generateFallbackNavigation(pageType) {
    const navOptions = {
      blog: [
        { label: 'Related Articles', type: 'blog', context: 'Similar blog posts' },
        { label: 'Author Profile', type: 'portfolio', context: 'Writer information' },
        { label: 'Contact Us', type: 'contact', context: 'Get in touch' }
      ],
      product: [
        { label: 'Similar Products', type: 'product', context: 'Related items' },
        { label: 'Customer Reviews', type: 'blog', context: 'User feedback' },
        { label: 'Company Info', type: 'about', context: 'About the business' }
      ],
      portfolio: [
        { label: 'More Projects', type: 'portfolio', context: 'Other work samples' },
        { label: 'Services Offered', type: 'service', context: 'What we do' },
        { label: 'Client Testimonials', type: 'blog', context: 'Success stories' }
      ]
    };

    return navOptions[pageType] || [
      { label: 'Explore More', type: 'blog', context: 'Continue browsing' },
      { label: 'Learn About Us', type: 'about', context: 'Company information' },
      { label: 'Get Started', type: 'contact', context: 'Take action' }
    ];
  }

  /**
   * Fallback content when AI fails
   */
  getFallbackContent(context) {
    const types = ['blog', 'product', 'portfolio', 'service', 'about'];
    const randomType = types[Math.floor(Math.random() * types.length)];
    
    return {
      title: `Exploring ${randomType.charAt(0).toUpperCase() + randomType.slice(1)}`,
      pageType: randomType,
      content: {
        hero: `<div class="text-center py-16 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg mb-8"><h1 class="text-4xl font-bold mb-4">Welcome to Our ${randomType} Page</h1><p class="text-xl">This content is temporarily unavailable, but the journey continues!</p></div>`,
        main: `<div class="prose prose-lg max-w-none"><p class="text-lg mb-6">We're generating amazing content for you. This ${randomType} page represents one of infinite possibilities in your exploration journey.</p><p class="text-lg mb-6">Each click opens new doors to different worlds of content. Keep exploring to discover what's possible!</p><div class="bg-blue-50 p-6 rounded-lg"><h3 class="text-xl font-semibold mb-3">What makes this special?</h3><ul class="list-disc list-inside space-y-2"><li>Every page is uniquely generated</li><li>Content adapts to your journey path</li><li>Infinite exploration possibilities</li><li>No two visits are the same</li></ul></div></div>`,
        sidebar: null
      },
      navigation: this.generateFallbackNavigation(randomType),
      metadata: {
        description: `A ${randomType} page in your infinite journey`,
        keywords: [randomType, 'exploration', 'infinite', 'journey'],
        style: 'modern'
      },
      generated: {
        timestamp: Date.now(),
        depth: context.depth || 0,
        provider: 'fallback',
        isFallback: true
      }
    };
  }

  /**
   * Utility: Add delay for rate limiting
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default new AIService();