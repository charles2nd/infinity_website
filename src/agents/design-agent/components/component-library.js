// Component Library Generator
// Creates contextual UI component variations with proper styling

export const componentLibrary = {
  // Navigation Components
  navigation: {
    'mega-menu': {
      name: 'Mega Menu Navigation',
      structure: 'sticky top-0 z-50 backdrop-blur-md',
      variants: {
        ecommerce: {
          layout: 'flex items-center justify-between px-4 lg:px-8 py-4',
          logo: 'flex-shrink-0',
          menu: 'hidden lg:flex items-center space-x-8',
          actions: 'flex items-center space-x-4',
          mobile: 'lg:hidden',
          megaPanel: 'absolute top-full left-0 w-full bg-white shadow-xl border-t grid grid-cols-4 gap-8 p-8'
        },
        professional: {
          layout: 'flex items-center justify-between px-6 lg:px-12 py-6',
          logo: 'flex-shrink-0',
          menu: 'hidden lg:flex items-center space-x-12',
          actions: 'flex items-center space-x-6',
          mobile: 'lg:hidden',
          cta: 'bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700'
        },
        creative: {
          layout: 'flex items-center justify-between px-4 lg:px-8 py-6',
          logo: 'flex-shrink-0 mix-blend-difference',
          menu: 'hidden lg:flex items-center space-x-16',
          actions: 'flex items-center space-x-8',
          mobile: 'lg:hidden',
          style: 'mix-blend-difference text-white'
        }
      }
    },

    'minimal-nav': {
      name: 'Minimal Navigation',
      structure: 'fixed top-0 w-full z-50',
      variants: {
        restaurant: {
          layout: 'flex items-center justify-center py-8',
          logo: 'absolute left-8',
          menu: 'flex items-center space-x-12',
          reservation: 'absolute right-8 bg-amber-600 text-white px-6 py-2 rounded-full'
        },
        technology: {
          layout: 'flex items-center justify-between px-8 py-4',
          logo: 'flex items-center space-x-2',
          menu: 'flex items-center space-x-8',
          actions: 'flex items-center space-x-4',
          trial: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg'
        }
      }
    }
  },

  // Hero Components
  hero: {
    'split-hero': {
      name: 'Split Hero Section',
      structure: 'relative min-h-screen flex items-center',
      variants: {
        ecommerce: {
          layout: 'grid grid-cols-1 lg:grid-cols-2 gap-16 items-center container mx-auto px-4',
          content: 'space-y-8',
          visual: 'relative aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden',
          cta: 'flex flex-col sm:flex-row gap-4',
          background: 'bg-gradient-to-br from-gray-50 to-white'
        },
        restaurant: {
          layout: 'grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-screen',
          content: 'flex flex-col justify-center px-8 lg:px-16 py-16 bg-black text-white',
          visual: 'relative bg-cover bg-center',
          overlay: 'absolute inset-0 bg-black/40',
          cta: 'flex flex-col sm:flex-row gap-6 mt-12'
        },
        professional: {
          layout: 'container mx-auto px-4 py-32 text-center',
          content: 'max-w-4xl mx-auto space-y-8',
          visual: 'relative max-w-6xl mx-auto mt-16 aspect-video rounded-xl overflow-hidden shadow-2xl',
          cta: 'flex flex-col sm:flex-row justify-center gap-6 mt-12',
          background: 'bg-gradient-to-br from-blue-50 to-indigo-100'
        }
      }
    },

    'video-hero': {
      name: 'Video Hero Section',
      structure: 'relative h-screen overflow-hidden',
      variants: {
        creative: {
          layout: 'relative h-screen flex items-center justify-center',
          video: 'absolute inset-0 w-full h-full object-cover',
          overlay: 'absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60',
          content: 'relative z-10 text-center text-white max-w-4xl mx-auto px-4',
          cta: 'flex justify-center gap-8 mt-12'
        },
        restaurant: {
          layout: 'relative h-screen flex items-end pb-20',
          video: 'absolute inset-0 w-full h-full object-cover',
          overlay: 'absolute inset-0 bg-black/40',
          content: 'relative z-10 container mx-auto px-4 text-white',
          info: 'grid grid-cols-1 md:grid-cols-3 gap-8 mt-16'
        }
      }
    }
  },

  // Card Components
  cards: {
    'product-card': {
      name: 'Product Card',
      structure: 'group relative overflow-hidden rounded-lg',
      variants: {
        'image-focus': {
          layout: 'group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300',
          image: 'aspect-square overflow-hidden bg-gray-100',
          content: 'p-6 space-y-4',
          price: 'text-lg font-semibold',
          action: 'w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-colors'
        },
        'compact-grid': {
          layout: 'group relative overflow-hidden rounded-lg border hover:shadow-lg transition-all duration-300',
          image: 'aspect-[4/3] overflow-hidden',
          content: 'p-4 space-y-2',
          price: 'text-base font-medium',
          action: 'text-sm bg-gray-900 text-white px-4 py-2 rounded hover:bg-gray-700'
        },
        'detailed-card': {
          layout: 'group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-500',
          image: 'aspect-[3/4] overflow-hidden relative',
          overlay: 'absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity',
          content: 'p-8 space-y-6',
          description: 'text-gray-600 line-clamp-3',
          action: 'flex gap-4'
        }
      }
    },

    'service-card': {
      name: 'Service Card',
      structure: 'relative p-8 rounded-xl',
      variants: {
        'icon-featured': {
          layout: 'relative p-8 rounded-xl border hover:shadow-lg transition-all duration-300 group text-center',
          icon: 'w-16 h-16 mx-auto mb-6 p-4 rounded-full bg-blue-100 text-blue-600',
          content: 'space-y-4',
          cta: 'inline-flex items-center text-blue-600 font-medium hover:text-blue-700'
        },
        'process-steps': {
          layout: 'relative p-8 rounded-xl bg-white shadow-md hover:shadow-lg transition-shadow',
          number: 'absolute -top-4 -left-4 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold',
          content: 'space-y-4 pt-4',
          description: 'text-gray-600 leading-relaxed'
        },
        'benefit-focused': {
          layout: 'relative p-10 rounded-2xl bg-gradient-to-br from-white to-gray-50 border hover:shadow-xl transition-all duration-500',
          header: 'flex items-start gap-6 mb-6',
          icon: 'flex-shrink-0 w-12 h-12 p-3 rounded-lg bg-blue-600 text-white',
          content: 'space-y-6',
          benefits: 'space-y-3',
          benefit: 'flex items-center gap-3 text-gray-700'
        }
      }
    },

    'portfolio-card': {
      name: 'Portfolio Card',
      structure: 'group relative overflow-hidden cursor-pointer',
      variants: {
        'hover-reveal': {
          layout: 'group relative overflow-hidden rounded-lg cursor-pointer',
          image: 'aspect-[4/3] bg-gray-100 transition-transform duration-500 group-hover:scale-110',
          overlay: 'absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300',
          content: 'absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300'
        },
        'project-preview': {
          layout: 'group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500',
          image: 'aspect-video bg-gray-100',
          content: 'p-8 space-y-4',
          tags: 'flex flex-wrap gap-2',
          tag: 'px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full',
          meta: 'flex items-center justify-between text-sm text-gray-500'
        }
      }
    }
  },

  // Button Components
  buttons: {
    'primary-button': {
      name: 'Primary Button',
      variants: {
        ecommerce: {
          default: 'bg-black text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors duration-200 font-medium',
          large: 'bg-black text-white px-12 py-6 rounded-xl hover:bg-gray-800 transition-colors duration-200 font-semibold text-lg',
          small: 'bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors duration-200 font-medium text-sm'
        },
        restaurant: {
          default: 'bg-amber-600 text-white px-8 py-4 rounded-full hover:bg-amber-700 transition-colors duration-200 font-medium',
          large: 'bg-amber-600 text-white px-12 py-6 rounded-full hover:bg-amber-700 transition-colors duration-200 font-semibold text-lg',
          reservation: 'bg-gradient-to-r from-amber-600 to-orange-600 text-white px-10 py-4 rounded-full hover:from-amber-700 hover:to-orange-700 transition-all duration-200 font-semibold'
        },
        professional: {
          default: 'bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium',
          consultation: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-4 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold',
          outline: 'border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200 font-medium'
        },
        creative: {
          default: 'bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-700 transition-colors duration-200 font-medium',
          artistic: 'bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white px-10 py-4 rounded-full hover:shadow-lg transition-all duration-300 font-semibold',
          minimal: 'bg-black text-white px-8 py-4 hover:bg-gray-800 transition-colors duration-200 font-medium'
        },
        technology: {
          default: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium',
          cta: 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-12 py-6 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-200 font-semibold text-lg shadow-lg',
          ghost: 'border border-gray-300 text-gray-700 px-8 py-4 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium'
        }
      }
    },

    'icon-button': {
      name: 'Icon Button',
      variants: {
        social: 'w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors duration-200',
        action: 'w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors duration-200',
        floating: 'fixed bottom-8 right-8 w-16 h-16 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all duration-300 flex items-center justify-center'
      }
    }
  },

  // Form Components
  forms: {
    'contact-form': {
      name: 'Contact Form',
      structure: 'space-y-6',
      variants: {
        professional: {
          container: 'max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg',
          fieldGroup: 'space-y-2',
          label: 'block text-sm font-medium text-gray-700',
          input: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors',
          textarea: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none',
          button: 'w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold'
        },
        creative: {
          container: 'max-w-2xl mx-auto bg-gradient-to-br from-purple-50 to-pink-50 p-10 rounded-2xl',
          fieldGroup: 'space-y-3',
          label: 'block text-sm font-medium text-gray-800',
          input: 'w-full px-6 py-4 border-2 border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white/80',
          textarea: 'w-full px-6 py-4 border-2 border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white/80 resize-none',
          button: 'w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 font-semibold'
        }
      }
    },

    'newsletter-signup': {
      name: 'Newsletter Signup',
      structure: 'flex flex-col sm:flex-row gap-4',
      variants: {
        inline: {
          container: 'flex flex-col sm:flex-row gap-4 max-w-md',
          input: 'flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
          button: 'px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium'
        },
        centered: {
          container: 'text-center space-y-6',
          input: 'w-full max-w-md mx-auto px-6 py-4 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center',
          button: 'w-full max-w-md mx-auto bg-blue-600 text-white py-4 rounded-full hover:bg-blue-700 transition-colors duration-200 font-semibold'
        }
      }
    }
  },

  // Section Components
  sections: {
    'feature-section': {
      name: 'Feature Section',
      structure: 'py-20',
      variants: {
        'grid-layout': {
          container: 'container mx-auto px-4',
          header: 'text-center mb-16',
          grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
          feature: 'text-center space-y-4',
          icon: 'w-16 h-16 mx-auto mb-6 p-4 rounded-full bg-blue-100 text-blue-600'
        },
        'alternating-layout': {
          container: 'container mx-auto px-4',
          features: 'space-y-32',
          feature: 'grid grid-cols-1 lg:grid-cols-2 gap-16 items-center',
          content: 'space-y-6',
          visual: 'relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg'
        }
      }
    },

    'testimonial-section': {
      name: 'Testimonial Section',
      structure: 'py-20 bg-gray-50',
      variants: {
        'carousel': {
          container: 'container mx-auto px-4 text-center',
          header: 'mb-16',
          carousel: 'relative max-w-4xl mx-auto',
          testimonial: 'space-y-8',
          quote: 'text-xl md:text-2xl text-gray-700 italic leading-relaxed',
          author: 'flex items-center justify-center gap-4'
        },
        'grid': {
          container: 'container mx-auto px-4',
          header: 'text-center mb-16',
          grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
          testimonial: 'bg-white p-8 rounded-xl shadow-md space-y-6',
          quote: 'text-gray-700 leading-relaxed',
          author: 'flex items-center gap-4'
        }
      }
    }
  }
};

export const getComponent = (category, componentName, variant = 'default') => {
  const component = componentLibrary[category]?.[componentName];
  if (!component) return null;

  return {
    name: component.name,
    structure: component.structure,
    variant: component.variants[variant] || component.variants.default || Object.values(component.variants)[0]
  };
};

export const generateComponentClasses = (category, componentName, variant, colorScheme) => {
  const component = getComponent(category, componentName, variant);
  if (!component) return null;

  // Apply color scheme to component classes
  const applyColorScheme = (classes, scheme) => {
    if (typeof classes === 'string') {
      return classes.replace(/bg-\w+-\d+|text-\w+-\d+|border-\w+-\d+/g, (match) => {
        if (match.includes('bg-blue-')) return `bg-${scheme.primary}`;
        if (match.includes('text-blue-')) return `text-${scheme.primary}`;
        if (match.includes('border-blue-')) return `border-${scheme.primary}`;
        return match;
      });
    }
    
    if (typeof classes === 'object') {
      const result = {};
      for (const [key, value] of Object.entries(classes)) {
        result[key] = applyColorScheme(value, scheme);
      }
      return result;
    }
    
    return classes;
  };

  return {
    ...component,
    classes: applyColorScheme(component.variant, colorScheme)
  };
};

export const generateResponsiveComponent = (category, componentName, variant) => {
  const component = getComponent(category, componentName, variant);
  if (!component) return null;

  const responsiveModifiers = {
    spacing: {
      mobile: 'px-4 py-2',
      tablet: 'md:px-6 md:py-3',
      desktop: 'lg:px-8 lg:py-4'
    },
    text: {
      mobile: 'text-sm',
      tablet: 'md:text-base',
      desktop: 'lg:text-lg'
    },
    grid: {
      mobile: 'grid-cols-1',
      tablet: 'md:grid-cols-2',
      desktop: 'lg:grid-cols-3'
    }
  };

  return {
    ...component,
    responsive: responsiveModifiers
  };
};

export const generateAccessibleComponent = (category, componentName, variant) => {
  const component = getComponent(category, componentName, variant);
  if (!component) return null;

  const accessibilityFeatures = {
    buttons: {
      attributes: 'role="button" tabindex="0"',
      classes: 'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500',
      keyboardSupport: true
    },
    forms: {
      attributes: 'aria-label="Contact form"',
      classes: 'focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
      validation: true
    },
    navigation: {
      attributes: 'role="navigation" aria-label="Main navigation"',
      classes: 'focus:outline-none focus:ring-2 focus:ring-offset-2',
      keyboardNavigation: true
    },
    cards: {
      attributes: 'role="article"',
      classes: 'focus:outline-none focus:ring-2 focus:ring-blue-500',
      semanticMarkup: true
    }
  };

  return {
    ...component,
    accessibility: accessibilityFeatures[category] || {}
  };
};