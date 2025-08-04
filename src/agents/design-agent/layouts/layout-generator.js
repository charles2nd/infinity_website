// Layout Pattern Generator
// Generates unique layout structures for different business types

export const layoutPatterns = {
  // E-commerce Layouts
  'grid-hero-sidebar': {
    name: 'Grid Hero with Sidebar',
    structure: {
      header: 'sticky top-0 z-50',
      hero: 'relative min-h-screen flex items-center',
      main: 'grid grid-cols-1 lg:grid-cols-4 gap-8 py-16',
      sidebar: 'lg:col-span-1',
      content: 'lg:col-span-3',
      footer: 'mt-20'
    },
    components: [
      {
        section: 'hero',
        layout: 'flex flex-col lg:flex-row items-center justify-between min-h-screen px-4 lg:px-8',
        content: {
          left: 'flex-1 space-y-8',
          right: 'flex-1 relative'
        }
      },
      {
        section: 'featured-products',
        layout: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
        content: {
          card: 'group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300'
        }
      },
      {
        section: 'categories',
        layout: 'grid grid-cols-2 md:grid-cols-4 gap-4',
        content: {
          item: 'aspect-square relative overflow-hidden rounded-lg group cursor-pointer'
        }
      }
    ],
    breakpoints: {
      mobile: 'grid-cols-1',
      tablet: 'md:grid-cols-2',
      desktop: 'lg:grid-cols-4'
    }
  },

  'featured-collections': {
    name: 'Featured Collections Layout',
    structure: {
      header: 'fixed top-0 w-full z-50 backdrop-blur-md',
      hero: 'relative h-screen flex items-center justify-center',
      collections: 'py-20',
      featured: 'py-16',
      testimonials: 'py-20',
      footer: 'mt-16'
    },
    components: [
      {
        section: 'hero',
        layout: 'relative h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center text-center',
        content: {
          overlay: 'absolute inset-0 bg-black/30',
          content: 'relative z-10 max-w-4xl mx-auto px-4'
        }
      },
      {
        section: 'collections',
        layout: 'container mx-auto px-4',
        content: {
          grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12',
          card: 'group relative overflow-hidden rounded-2xl aspect-[4/3] hover:scale-105 transition-transform duration-500'
        }
      },
      {
        section: 'featured-banner',
        layout: 'relative py-32 bg-gradient-to-r',
        content: {
          container: 'container mx-auto px-4 text-center',
          grid: 'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'
        }
      }
    ]
  },

  // Restaurant Layouts
  'hero-menu-split': {
    name: 'Hero Menu Split Layout',
    structure: {
      header: 'absolute top-0 w-full z-50',
      hero: 'relative min-h-screen',
      about: 'py-20',
      menu: 'py-16',
      gallery: 'py-20',
      contact: 'py-16',
      footer: 'mt-20'
    },
    components: [
      {
        section: 'hero',
        layout: 'relative min-h-screen flex items-center',
        content: {
          background: 'absolute inset-0 bg-cover bg-center',
          overlay: 'absolute inset-0 bg-black/50',
          content: 'relative z-10 container mx-auto px-4 text-center text-white'
        }
      },
      {
        section: 'menu-preview',
        layout: 'container mx-auto px-4',
        content: {
          tabs: 'flex flex-wrap justify-center mb-12 gap-4',
          grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
          card: 'bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow'
        }
      },
      {
        section: 'story',
        layout: 'grid grid-cols-1 lg:grid-cols-2 gap-16 items-center',
        content: {
          text: 'space-y-6',
          image: 'relative aspect-[4/3] rounded-lg overflow-hidden'
        }
      }
    ]
  },

  'story-driven': {
    name: 'Story-Driven Restaurant Layout',
    structure: {
      header: 'sticky top-0 z-50',
      hero: 'relative h-screen',
      story: 'py-32',
      philosophy: 'py-20',
      menu: 'py-32',
      chef: 'py-20',
      location: 'py-16',
      footer: 'mt-20'
    },
    components: [
      {
        section: 'hero-story',
        layout: 'relative h-screen flex items-center justify-center',
        content: {
          video: 'absolute inset-0 w-full h-full object-cover',
          overlay: 'absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60',
          content: 'relative z-10 text-center text-white max-w-4xl mx-auto px-4'
        }
      },
      {
        section: 'story-timeline',
        layout: 'container mx-auto px-4',
        content: {
          timeline: 'relative max-w-4xl mx-auto',
          item: 'relative mb-16 last:mb-0',
          content: 'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'
        }
      },
      {
        section: 'chef-profile',
        layout: 'relative py-32 bg-gradient-to-br',
        content: {
          container: 'container mx-auto px-4',
          profile: 'max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16 items-center'
        }
      }
    ]
  },

  // Professional Services Layouts
  'expertise-showcase': {
    name: 'Expertise Showcase Layout',
    structure: {
      header: 'sticky top-0 z-50 backdrop-blur-md',
      hero: 'relative py-32',
      services: 'py-20',
      expertise: 'py-32',
      case_studies: 'py-20',
      team: 'py-32',
      contact: 'py-20',
      footer: 'mt-16'
    },
    components: [
      {
        section: 'hero-professional',
        layout: 'container mx-auto px-4 py-32',
        content: {
          grid: 'grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[80vh]',
          content: 'space-y-8',
          visual: 'relative aspect-[4/3] rounded-lg overflow-hidden'
        }
      },
      {
        section: 'services-grid',
        layout: 'container mx-auto px-4',
        content: {
          grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
          card: 'relative p-8 rounded-xl border hover:shadow-lg transition-all duration-300 group'
        }
      },
      {
        section: 'expertise-stats',
        layout: 'relative py-32 bg-gradient-to-r',
        content: {
          container: 'container mx-auto px-4 text-center',
          stats: 'grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto'
        }
      }
    ]
  },

  'team-centered': {
    name: 'Team-Centered Professional Layout',
    structure: {
      header: 'fixed top-0 w-full z-50',
      hero: 'relative py-40',
      philosophy: 'py-32',
      team: 'py-20',
      process: 'py-32',
      results: 'py-20',
      contact: 'py-32',
      footer: 'mt-20'
    },
    components: [
      {
        section: 'team-hero',
        layout: 'container mx-auto px-4 text-center',
        content: {
          intro: 'max-w-4xl mx-auto space-y-8 mb-20',
          grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12'
        }
      },
      {
        section: 'process-timeline',
        layout: 'container mx-auto px-4',
        content: {
          timeline: 'relative max-w-5xl mx-auto',
          step: 'relative mb-20 last:mb-0',
          content: 'grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'
        }
      },
      {
        section: 'results-showcase',
        layout: 'relative py-32',
        content: {
          container: 'container mx-auto px-4',
          metrics: 'grid grid-cols-1 md:grid-cols-3 gap-8 mb-20',
          cases: 'grid grid-cols-1 lg:grid-cols-2 gap-12'
        }
      }
    ]
  },

  // Creative Portfolio Layouts
  'portfolio-masonry': {
    name: 'Portfolio Masonry Layout',
    structure: {
      header: 'fixed top-0 w-full z-50 mix-blend-difference',
      hero: 'relative min-h-screen',
      portfolio: 'py-20',
      about: 'py-32',
      process: 'py-20',
      contact: 'py-32',
      footer: 'mt-20'
    },
    components: [
      {
        section: 'creative-hero',
        layout: 'relative min-h-screen flex items-center justify-center',
        content: {
          background: 'absolute inset-0 grid grid-cols-6 grid-rows-6 gap-2 p-4',
          overlay: 'absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/40',
          content: 'relative z-10 text-center text-white max-w-2xl mx-auto px-4'
        }
      },
      {
        section: 'masonry-grid',
        layout: 'container mx-auto px-4',
        content: {
          filters: 'flex flex-wrap justify-center mb-12 gap-4',
          grid: 'columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6',
          item: 'break-inside-avoid relative group cursor-pointer'
        }
      },
      {
        section: 'creative-process',
        layout: 'container mx-auto px-4',
        content: {
          intro: 'text-center mb-20',
          steps: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'
        }
      }
    ]
  },

  'project-showcase': {
    name: 'Project Showcase Layout',
    structure: {
      header: 'absolute top-0 w-full z-50',
      hero: 'relative h-screen',
      featured: 'py-32',
      portfolio: 'py-20',
      skills: 'py-32',
      testimonials: 'py-20',
      contact: 'py-32',
      footer: 'mt-20'
    },
    components: [
      {
        section: 'project-hero',
        layout: 'relative h-screen overflow-hidden',
        content: {
          slider: 'absolute inset-0',
          slide: 'absolute inset-0 flex items-center justify-center',
          content: 'relative z-10 text-center text-white max-w-4xl mx-auto px-4'
        }
      },
      {
        section: 'featured-work',
        layout: 'container mx-auto px-4',
        content: {
          intro: 'text-center mb-16',
          projects: 'space-y-32',
          project: 'grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'
        }
      },
      {
        section: 'skills-visual',
        layout: 'relative py-32 bg-gradient-to-br',
        content: {
          container: 'container mx-auto px-4 text-center',
          skills: 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-4xl mx-auto'
        }
      }
    ]
  },

  // Technology Layouts
  'feature-focused': {
    name: 'Feature-Focused Tech Layout',
    structure: {
      header: 'sticky top-0 z-50 backdrop-blur-md',
      hero: 'relative py-32',
      features: 'py-20',
      demo: 'py-32',
      integrations: 'py-20',
      pricing: 'py-32',
      cta: 'py-20',
      footer: 'mt-16'
    },
    components: [
      {
        section: 'tech-hero',
        layout: 'container mx-auto px-4 text-center py-32',
        content: {
          content: 'max-w-4xl mx-auto space-y-8 mb-16',
          demo: 'relative max-w-6xl mx-auto aspect-video rounded-xl overflow-hidden shadow-2xl',
          features: 'grid grid-cols-1 md:grid-cols-3 gap-8 mt-20'
        }
      },
      {
        section: 'feature-showcase',
        layout: 'container mx-auto px-4',
        content: {
          features: 'space-y-32',
          feature: 'grid grid-cols-1 lg:grid-cols-2 gap-16 items-center',
          visual: 'relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg'
        }
      },
      {
        section: 'integration-grid',
        layout: 'relative py-32 bg-gradient-to-br',
        content: {
          container: 'container mx-auto px-4 text-center',
          grid: 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 max-w-5xl mx-auto'
        }
      }
    ]
  },

  'demo-centered': {
    name: 'Demo-Centered Tech Layout',
    structure: {
      header: 'fixed top-0 w-full z-50',
      hero: 'relative min-h-screen',
      demo: 'py-20',
      features: 'py-32',
      use_cases: 'py-20',
      pricing: 'py-32',
      contact: 'py-20',
      footer: 'mt-16'
    },
    components: [
      {
        section: 'demo-hero',
        layout: 'relative min-h-screen flex items-center',
        content: {
          container: 'container mx-auto px-4',
          grid: 'grid grid-cols-1 lg:grid-cols-2 gap-16 items-center',
          demo: 'relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl'
        }
      },
      {
        section: 'interactive-demo',
        layout: 'container mx-auto px-4',
        content: {
          tabs: 'flex justify-center mb-12',
          demo_area: 'relative max-w-5xl mx-auto aspect-video rounded-xl overflow-hidden shadow-xl',
          features: 'grid grid-cols-1 md:grid-cols-3 gap-8 mt-16'
        }
      },
      {
        section: 'use-cases',
        layout: 'relative py-32',
        content: {
          container: 'container mx-auto px-4',
          cases: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
        }
      }
    ]
  }
};

export const getLayoutPattern = (patternName) => {
  return layoutPatterns[patternName] || null;
};

export const generateLayoutStructure = (pattern, businessType) => {
  const layout = getLayoutPattern(pattern);
  if (!layout) return null;

  return {
    name: layout.name,
    structure: layout.structure,
    components: layout.components,
    breakpoints: layout.breakpoints || {
      mobile: 'grid-cols-1',
      tablet: 'md:grid-cols-2',
      desktop: 'lg:grid-cols-3'
    },
    businessType,
    responsive: generateResponsiveClasses(layout),
    accessibility: generateAccessibilityClasses(layout)
  };
};

export const generateResponsiveClasses = (layout) => {
  return {
    container: 'container mx-auto px-4 sm:px-6 lg:px-8',
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8',
    flex: 'flex flex-col md:flex-row items-center justify-between gap-8',
    spacing: 'py-8 md:py-12 lg:py-16',
    text: 'text-sm md:text-base lg:text-lg',
    heading: 'text-2xl md:text-3xl lg:text-4xl xl:text-5xl'
  };
};

export const generateAccessibilityClasses = (layout) => {
  return {
    navigation: 'focus:outline-none focus:ring-2 focus:ring-offset-2',
    buttons: 'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500',
    images: 'alt="" role="img"',
    headings: 'role="heading"',
    sections: 'role="region"',
    landmarks: {
      header: 'role="banner"',
      main: 'role="main"',
      nav: 'role="navigation"',
      footer: 'role="contentinfo"'
    },
    skipLinks: 'sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-white p-2 rounded'
  };
};

export const generateMobileOptimizations = (layout) => {
  return {
    navigation: 'md:hidden mobile-menu',
    hamburger: 'block md:hidden',
    gridCollapse: 'grid-cols-1 md:grid-cols-2',
    stackOnMobile: 'flex-col md:flex-row',
    hideOnMobile: 'hidden md:block',
    showOnMobile: 'block md:hidden',
    touchTargets: 'min-h-[44px] min-w-[44px]',
    spacing: 'px-4 py-2 md:px-6 md:py-3'
  };
};

export const generateLayoutVariation = (basePattern, variationType = 'minimal') => {
  const base = getLayoutPattern(basePattern);
  if (!base) return null;

  const variations = {
    minimal: {
      spacing: 'py-8 md:py-12',
      shadows: 'shadow-sm',
      borders: 'border border-gray-200',
      backgrounds: 'bg-white'
    },
    bold: {
      spacing: 'py-16 md:py-24',
      shadows: 'shadow-2xl',
      borders: 'border-2 border-black',
      backgrounds: 'bg-gradient-to-br'
    },
    playful: {
      spacing: 'py-12 md:py-20',
      shadows: 'shadow-xl shadow-colored',
      borders: 'border-4 border-dashed',
      backgrounds: 'bg-gradient-to-r'
    }
  };

  return {
    ...base,
    variation: variationType,
    modifiers: variations[variationType] || variations.minimal
  };
};