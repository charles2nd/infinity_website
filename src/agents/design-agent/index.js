// Main Design Agent Controller
// Orchestrates the generation of unique, contextual website designs

import { businessDesignMapping, getDesignOptions, getRandomLayout, getRandomColorScheme, getRandomTypography } from '../../data/design-patterns/business-design-mapping.js';
import { colorSchemes, getColorScheme, generateColorClasses, generateAccessibleColorPair } from './color-schemes/color-generator.js';
import { typographySystems, getTypographySystem, generateTypographyClasses, generateAccessibleTypography } from './typography/font-system.js';
import { layoutPatterns, getLayoutPattern, generateLayoutStructure, generateLayoutVariation } from './layouts/layout-generator.js';
import { componentLibrary, getComponent, generateComponentClasses, generateResponsiveComponent, generateAccessibleComponent } from './components/component-library.js';

export class DesignAgent {
  constructor() {
    this.businessTypes = Object.keys(businessDesignMapping);
    this.availableLayouts = Object.keys(layoutPatterns);
    this.availableColorSchemes = Object.keys(colorSchemes);
    this.availableTypography = Object.keys(typographySystems);
    this.componentCategories = Object.keys(componentLibrary);
  }

  // Generate a complete design system for a business
  generateCompleteDesign(businessType, preferences = {}) {
    try {
      const designOptions = getDesignOptions(businessType);
      if (!designOptions) {
        throw new Error(`Business type '${businessType}' not supported`);
      }

      // Select design elements based on preferences or randomly
      const layout = preferences.layout || getRandomLayout(businessType);
      const colorScheme = preferences.colorScheme || getRandomColorScheme(businessType);
      const typography = preferences.typography || getRandomTypography(businessType);

      // Generate the complete design system
      const design = {
        businessType,
        metadata: {
          name: designOptions.name,
          generated: new Date().toISOString(),
          preferences
        },
        layout: this.generateLayout(layout, businessType, preferences.layoutVariation),
        colorScheme: this.generateColorSystem(colorScheme),
        typography: this.generateTypographySystem(typography),
        components: this.generateComponentSystem(businessType, colorScheme, typography),
        responsive: this.generateResponsiveSystem(),
        accessibility: this.generateAccessibilitySystem(),
        performance: this.generatePerformanceOptimizations()
      };

      return design;
    } catch (error) {
      console.error('Error generating complete design:', error);
      return null;
    }
  }

  // Generate layout system
  generateLayout(layoutName, businessType, variation = 'default') {
    const layoutStructure = generateLayoutStructure(layoutName, businessType);
    if (!layoutStructure) return null;

    const layoutVariation = variation !== 'default' 
      ? generateLayoutVariation(layoutName, variation)
      : layoutStructure;

    return {
      name: layoutName,
      businessType,
      structure: layoutVariation.structure,
      components: layoutVariation.components,
      breakpoints: layoutVariation.breakpoints,
      responsive: layoutVariation.responsive,
      accessibility: layoutVariation.accessibility,
      variation: variation,
      modifiers: layoutVariation.modifiers || {}
    };
  }

  // Generate color system
  generateColorSystem(schemeName) {
    const scheme = getColorScheme(schemeName);
    const colorClasses = generateColorClasses(schemeName);

    return {
      name: schemeName,
      colors: scheme,
      classes: colorClasses,
      accessible: {
        button: generateAccessibleColorPair(schemeName, 'button'),
        card: generateAccessibleColorPair(schemeName, 'card'),
        input: generateAccessibleColorPair(schemeName, 'input')
      },
      css: this.generateColorCSS(scheme),
      variables: this.generateCSSVariables(scheme)
    };
  }

  // Generate typography system
  generateTypographySystem(systemName) {
    const typography = getTypographySystem(systemName);

    return {
      name: systemName,
      fonts: typography.fonts,
      classes: typography.tailwindClasses,
      letterSpacing: typography.letterSpacing,
      responsive: this.generateResponsiveTypography(typography),
      accessibility: this.generateTypographyAccessibility(typography),
      css: this.generateTypographyCSS(typography)
    };
  }

  // Generate component system
  generateComponentSystem(businessType, colorScheme, typography) {
    const designOptions = getDesignOptions(businessType);
    if (!designOptions) return {};

    const components = {};

    // Generate navigation components
    if (designOptions.components.navigation) {
      components.navigation = designOptions.components.navigation.map(navType => {
        const component = getComponent('navigation', navType, businessType);
        return generateComponentClasses('navigation', navType, businessType, colorScheme);
      });
    }

    // Generate button components
    if (designOptions.components.buttons) {
      components.buttons = designOptions.components.buttons.map(buttonType => {
        const component = getComponent('buttons', 'primary-button', businessType);
        return generateComponentClasses('buttons', 'primary-button', businessType, colorScheme);
      });
    }

    // Generate card components based on business type
    const cardTypes = this.getBusinessCardTypes(businessType);
    components.cards = cardTypes.map(cardType => {
      const component = getComponent('cards', cardType.component, cardType.variant);
      return generateComponentClasses('cards', cardType.component, cardType.variant, colorScheme);
    });

    // Generate form components
    components.forms = [
      generateComponentClasses('forms', 'contact-form', businessType, colorScheme),
      generateComponentClasses('forms', 'newsletter-signup', 'inline', colorScheme)
    ];

    return components;
  }

  // Get appropriate card types for business
  getBusinessCardTypes(businessType) {
    const cardMapping = {
      ecommerce: [
        { component: 'product-card', variant: 'image-focus' },
        { component: 'product-card', variant: 'compact-grid' }
      ],
      restaurant: [
        { component: 'service-card', variant: 'icon-featured' },
        { component: 'portfolio-card', variant: 'project-preview' }
      ],
      professional: [
        { component: 'service-card', variant: 'process-steps' },
        { component: 'service-card', variant: 'benefit-focused' }
      ],
      creative: [
        { component: 'portfolio-card', variant: 'hover-reveal' },
        { component: 'portfolio-card', variant: 'project-preview' }
      ],
      technology: [
        { component: 'service-card', variant: 'icon-featured' },
        { component: 'service-card', variant: 'benefit-focused' }
      ]
    };

    return cardMapping[businessType] || cardMapping.professional;
  }

  // Generate responsive system
  generateResponsiveSystem() {
    return {
      breakpoints: {
        mobile: '640px',
        tablet: '768px',
        desktop: '1024px',
        wide: '1280px'
      },
      containers: {
        mobile: 'max-w-sm mx-auto px-4',
        tablet: 'max-w-4xl mx-auto px-6',
        desktop: 'max-w-6xl mx-auto px-8',
        wide: 'max-w-7xl mx-auto px-8'
      },
      spacing: {
        mobile: 'py-8 px-4',
        tablet: 'py-12 px-6',
        desktop: 'py-16 px-8',
        wide: 'py-20 px-8'
      },
      typography: {
        mobile: 'text-sm leading-relaxed',
        tablet: 'text-base leading-relaxed',
        desktop: 'text-lg leading-relaxed'
      }
    };
  }

  // Generate accessibility system
  generateAccessibilitySystem() {
    return {
      colorContrast: {
        normal: '4.5:1 minimum',
        large: '3:1 minimum',
        enhanced: '7:1 preferred'
      },
      focusManagement: {
        focusRing: 'focus:ring-2 focus:ring-offset-2 focus:ring-blue-500',
        skipLinks: 'sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2',
        tabIndex: 'tabindex="0" for interactive elements'
      },
      semanticHTML: {
        landmarks: ['header', 'nav', 'main', 'aside', 'footer'],
        headings: 'Proper heading hierarchy (h1-h6)',
        lists: 'Use ul/ol for grouped content',
        buttons: 'Use button element for interactions'
      },
      ariaLabels: {
        navigation: 'aria-label="Main navigation"',
        buttons: 'aria-label describing the action',
        forms: 'aria-label and aria-describedby',
        images: 'alt text for all images'
      },
      keyboardNavigation: {
        tabOrder: 'Logical tab order',
        escapeKey: 'Close modals/dropdowns',
        arrowKeys: 'Navigate menus/carousels',
        enterSpace: 'Activate buttons/links'
      }
    };
  }

  // Generate performance optimizations
  generatePerformanceOptimizations() {
    return {
      css: {
        critical: 'Inline critical CSS for above-the-fold content',
        minification: 'Minify and compress CSS files',
        unused: 'Remove unused CSS with PurgeCSS',
        lazy: 'Lazy load non-critical CSS'
      },
      images: {
        optimization: 'Compress and optimize all images',
        responsive: 'Use responsive images with srcset',
        lazy: 'Lazy load images below the fold',
        formats: 'Use modern formats (WebP, AVIF)'
      },
      fonts: {
        preload: 'Preload critical fonts',
        display: 'font-display: swap for web fonts',
        subset: 'Use font subsets to reduce file size',
        system: 'Fallback to system fonts'
      },
      javascript: {
        defer: 'Defer non-critical JavaScript',
        async: 'Load scripts asynchronously',
        bundle: 'Bundle and minify JavaScript',
        tree: 'Tree shake unused code'
      }
    };
  }

  // Generate specific design variations
  generateDesignVariations(businessType, count = 3) {
    const variations = [];
    const designOptions = getDesignOptions(businessType);
    
    if (!designOptions) return variations;

    for (let i = 0; i < Math.min(count, designOptions.layouts.length); i++) {
      const layout = designOptions.layouts[i];
      const colorScheme = designOptions.colorSchemes[i % designOptions.colorSchemes.length];
      const typography = designOptions.typography[i % designOptions.typography.length];

      const variation = this.generateCompleteDesign(businessType, {
        layout,
        colorScheme,
        typography,
        layoutVariation: i === 0 ? 'minimal' : i === 1 ? 'bold' : 'playful'
      });

      if (variation) {
        variations.push({
          id: `${businessType}-variation-${i + 1}`,
          name: `${designOptions.name} Design ${i + 1}`,
          ...variation
        });
      }
    }

    return variations;
  }

  // Utility methods for CSS generation
  generateColorCSS(colors) {
    return `
      :root {
        --color-primary: ${colors.primary};
        --color-secondary: ${colors.secondary};
        --color-accent: ${colors.accent};
        --color-background: ${colors.background};
        --color-surface: ${colors.surface};
        --color-text: ${colors.text};
        --color-text-secondary: ${colors.textSecondary};
        --color-border: ${colors.border};
        --color-success: ${colors.success};
        --color-warning: ${colors.warning};
        --color-error: ${colors.error};
      }
    `;
  }

  generateCSSVariables(colors) {
    const variables = {};
    Object.entries(colors).forEach(([key, value]) => {
      variables[`--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`] = value;
    });
    return variables;
  }

  generateTypographyCSS(typography) {
    return `
      .font-primary { font-family: ${typography.fonts.primary}; }
      .font-secondary { font-family: ${typography.fonts.secondary}; }
      .font-accent { font-family: ${typography.fonts.accent}; }
    `;
  }

  generateResponsiveTypography(typography) {
    return {
      mobile: {
        heading1: `${typography.tailwindClasses.heading1.replace(/lg:text-\w+/, '')}`,
        body: `${typography.tailwindClasses.body} text-sm`
      },
      tablet: {
        heading1: `${typography.tailwindClasses.heading1.replace(/lg:text-\w+/, 'md:text-4xl')}`,
        body: `${typography.tailwindClasses.body} md:text-base`
      },
      desktop: {
        heading1: typography.tailwindClasses.heading1,
        body: typography.tailwindClasses.body
      }
    };
  }

  generateTypographyAccessibility(typography) {
    return {
      lineHeight: 'Minimum 1.5 line height for body text',
      letterSpacing: 'Adequate letter spacing for readability',
      fontWeight: 'Sufficient font weight contrast',
      fontSize: 'Minimum 16px for body text',
      contrast: 'WCAG AA compliant color contrast'
    };
  }

  // Public API methods
  getSupportedBusinessTypes() {
    return this.businessTypes;
  }

  getAvailableOptions(businessType) {
    return getDesignOptions(businessType);
  }

  validateDesignRequest(businessType, preferences = {}) {
    if (!this.businessTypes.includes(businessType)) {
      return { valid: false, error: `Unsupported business type: ${businessType}` };
    }

    const options = getDesignOptions(businessType);
    
    if (preferences.layout && !options.layouts.includes(preferences.layout)) {
      return { valid: false, error: `Layout '${preferences.layout}' not available for ${businessType}` };
    }

    if (preferences.colorScheme && !options.colorSchemes.includes(preferences.colorScheme)) {
      return { valid: false, error: `Color scheme '${preferences.colorScheme}' not available for ${businessType}` };
    }

    return { valid: true };
  }
}

// Export singleton instance
export const designAgent = new DesignAgent();

// Export main generation function for easy use
export const generateWebsiteDesign = (businessType, preferences = {}) => {
  return designAgent.generateCompleteDesign(businessType, preferences);
};

export const generateMultipleDesigns = (businessType, count = 3) => {
  return designAgent.generateDesignVariations(businessType, count);
};

// Export utility functions
export { 
  businessDesignMapping, 
  colorSchemes, 
  typographySystems, 
  layoutPatterns, 
  componentLibrary 
};