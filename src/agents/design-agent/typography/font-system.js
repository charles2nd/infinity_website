// Typography System Generator
// Creates contextual font combinations with proper hierarchy

export const typographySystems = {
  // E-commerce Typography
  'modern-sans': {
    name: 'Modern Sans-Serif',
    fonts: {
      primary: 'Inter, system-ui, sans-serif',
      secondary: 'Inter, system-ui, sans-serif',
      accent: 'Inter, system-ui, sans-serif'
    },
    tailwindClasses: {
      heading1: 'font-bold text-4xl md:text-5xl lg:text-6xl',
      heading2: 'font-bold text-3xl md:text-4xl lg:text-5xl',
      heading3: 'font-semibold text-2xl md:text-3xl lg:text-4xl',
      heading4: 'font-semibold text-xl md:text-2xl',
      heading5: 'font-medium text-lg md:text-xl',
      heading6: 'font-medium text-base md:text-lg',
      body: 'font-normal text-base leading-relaxed',
      bodyLarge: 'font-normal text-lg leading-relaxed',
      bodySmall: 'font-normal text-sm leading-relaxed',
      caption: 'font-normal text-xs uppercase tracking-wide',
      button: 'font-medium text-sm uppercase tracking-wide',
      link: 'font-medium underline underline-offset-2'
    },
    letterSpacing: {
      tight: 'tracking-tight',
      normal: 'tracking-normal',
      wide: 'tracking-wide',
      wider: 'tracking-wider'
    }
  },

  'elegant-serif': {
    name: 'Elegant Serif',
    fonts: {
      primary: 'Playfair Display, Georgia, serif',
      secondary: 'Source Sans Pro, system-ui, sans-serif',
      accent: 'Playfair Display, Georgia, serif'
    },
    tailwindClasses: {
      heading1: 'font-bold text-4xl md:text-5xl lg:text-7xl font-serif',
      heading2: 'font-bold text-3xl md:text-4xl lg:text-6xl font-serif',
      heading3: 'font-semibold text-2xl md:text-3xl lg:text-5xl font-serif',
      heading4: 'font-semibold text-xl md:text-2xl font-serif',
      heading5: 'font-medium text-lg md:text-xl',
      heading6: 'font-medium text-base md:text-lg',
      body: 'font-normal text-base leading-relaxed',
      bodyLarge: 'font-normal text-lg leading-relaxed',
      bodySmall: 'font-normal text-sm leading-relaxed',
      caption: 'font-normal text-xs uppercase tracking-wide',
      button: 'font-medium text-sm uppercase tracking-wide',
      link: 'font-medium underline underline-offset-2'
    },
    letterSpacing: {
      tight: 'tracking-tight',
      normal: 'tracking-normal',
      wide: 'tracking-wide',
      wider: 'tracking-wider'
    }
  },

  // Restaurant Typography
  'handwritten-script': {
    name: 'Handwritten Script',
    fonts: {
      primary: 'Dancing Script, cursive',
      secondary: 'Open Sans, system-ui, sans-serif',
      accent: 'Dancing Script, cursive'
    },
    tailwindClasses: {
      heading1: 'font-bold text-5xl md:text-6xl lg:text-8xl',
      heading2: 'font-bold text-4xl md:text-5xl lg:text-7xl',
      heading3: 'font-semibold text-3xl md:text-4xl lg:text-6xl',
      heading4: 'font-semibold text-2xl md:text-3xl',
      heading5: 'font-medium text-xl md:text-2xl',
      heading6: 'font-medium text-lg md:text-xl',
      body: 'font-normal text-base leading-relaxed',
      bodyLarge: 'font-normal text-lg leading-relaxed',
      bodySmall: 'font-normal text-sm leading-relaxed',
      caption: 'font-normal text-xs uppercase tracking-wide',
      button: 'font-medium text-sm uppercase tracking-wide',
      link: 'font-medium underline underline-offset-2'
    },
    letterSpacing: {
      tight: 'tracking-tight',
      normal: 'tracking-normal',
      wide: 'tracking-wide',
      wider: 'tracking-wider'
    }
  },

  'classic-serif': {
    name: 'Classic Serif',
    fonts: {
      primary: 'Crimson Text, Georgia, serif',
      secondary: 'Lato, system-ui, sans-serif',
      accent: 'Crimson Text, Georgia, serif'
    },
    tailwindClasses: {
      heading1: 'font-bold text-4xl md:text-5xl lg:text-6xl font-serif',
      heading2: 'font-bold text-3xl md:text-4xl lg:text-5xl font-serif',
      heading3: 'font-semibold text-2xl md:text-3xl lg:text-4xl font-serif',
      heading4: 'font-semibold text-xl md:text-2xl font-serif',
      heading5: 'font-medium text-lg md:text-xl',
      heading6: 'font-medium text-base md:text-lg',
      body: 'font-normal text-base leading-relaxed',
      bodyLarge: 'font-normal text-lg leading-relaxed',
      bodySmall: 'font-normal text-sm leading-relaxed',
      caption: 'font-normal text-xs uppercase tracking-wide',
      button: 'font-medium text-sm uppercase tracking-wide',
      link: 'font-medium underline underline-offset-2'
    },
    letterSpacing: {
      tight: 'tracking-tight',
      normal: 'tracking-normal',
      wide: 'tracking-wide',
      wider: 'tracking-wider'
    }
  },

  // Professional Services Typography
  'authoritative-serif': {
    name: 'Authoritative Serif',
    fonts: {
      primary: 'Merriweather, Georgia, serif',
      secondary: 'Source Sans Pro, system-ui, sans-serif',
      accent: 'Merriweather, Georgia, serif'
    },
    tailwindClasses: {
      heading1: 'font-bold text-4xl md:text-5xl lg:text-6xl font-serif',
      heading2: 'font-bold text-3xl md:text-4xl lg:text-5xl font-serif',
      heading3: 'font-semibold text-2xl md:text-3xl lg:text-4xl font-serif',
      heading4: 'font-semibold text-xl md:text-2xl font-serif',
      heading5: 'font-medium text-lg md:text-xl',
      heading6: 'font-medium text-base md:text-lg',
      body: 'font-normal text-base leading-relaxed',
      bodyLarge: 'font-normal text-lg leading-relaxed',
      bodySmall: 'font-normal text-sm leading-relaxed',
      caption: 'font-normal text-xs uppercase tracking-wide',
      button: 'font-medium text-sm uppercase tracking-wide',
      link: 'font-medium underline underline-offset-2'
    },
    letterSpacing: {
      tight: 'tracking-tight',
      normal: 'tracking-normal',
      wide: 'tracking-wide',
      wider: 'tracking-wider'
    }
  },

  'clean-sans': {
    name: 'Clean Sans-Serif',
    fonts: {
      primary: 'Nunito Sans, system-ui, sans-serif',
      secondary: 'Nunito Sans, system-ui, sans-serif',
      accent: 'Nunito Sans, system-ui, sans-serif'
    },
    tailwindClasses: {
      heading1: 'font-bold text-4xl md:text-5xl lg:text-6xl',
      heading2: 'font-bold text-3xl md:text-4xl lg:text-5xl',
      heading3: 'font-semibold text-2xl md:text-3xl lg:text-4xl',
      heading4: 'font-semibold text-xl md:text-2xl',
      heading5: 'font-medium text-lg md:text-xl',
      heading6: 'font-medium text-base md:text-lg',
      body: 'font-normal text-base leading-relaxed',
      bodyLarge: 'font-normal text-lg leading-relaxed',
      bodySmall: 'font-normal text-sm leading-relaxed',
      caption: 'font-normal text-xs uppercase tracking-wide',
      button: 'font-medium text-sm uppercase tracking-wide',
      link: 'font-medium underline underline-offset-2'
    },
    letterSpacing: {
      tight: 'tracking-tight',
      normal: 'tracking-normal',
      wide: 'tracking-wide',
      wider: 'tracking-wider'
    }
  },

  // Creative Portfolio Typography
  'creative-display': {
    name: 'Creative Display',
    fonts: {
      primary: 'Oswald, system-ui, sans-serif',
      secondary: 'Roboto, system-ui, sans-serif',
      accent: 'Oswald, system-ui, sans-serif'
    },
    tailwindClasses: {
      heading1: 'font-bold text-5xl md:text-6xl lg:text-8xl uppercase',
      heading2: 'font-bold text-4xl md:text-5xl lg:text-7xl uppercase',
      heading3: 'font-semibold text-3xl md:text-4xl lg:text-6xl uppercase',
      heading4: 'font-semibold text-2xl md:text-3xl uppercase',
      heading5: 'font-medium text-xl md:text-2xl',
      heading6: 'font-medium text-lg md:text-xl',
      body: 'font-normal text-base leading-relaxed',
      bodyLarge: 'font-normal text-lg leading-relaxed',
      bodySmall: 'font-normal text-sm leading-relaxed',
      caption: 'font-normal text-xs uppercase tracking-wide',
      button: 'font-medium text-sm uppercase tracking-wide',
      link: 'font-medium underline underline-offset-2'
    },
    letterSpacing: {
      tight: 'tracking-tight',
      normal: 'tracking-normal',
      wide: 'tracking-wide',
      wider: 'tracking-wider'
    }
  },

  'artistic-script': {
    name: 'Artistic Script',
    fonts: {
      primary: 'Pacifico, cursive',
      secondary: 'Poppins, system-ui, sans-serif',
      accent: 'Pacifico, cursive'
    },
    tailwindClasses: {
      heading1: 'font-normal text-5xl md:text-6xl lg:text-8xl',
      heading2: 'font-normal text-4xl md:text-5xl lg:text-7xl',
      heading3: 'font-normal text-3xl md:text-4xl lg:text-6xl',
      heading4: 'font-normal text-2xl md:text-3xl',
      heading5: 'font-medium text-xl md:text-2xl',
      heading6: 'font-medium text-lg md:text-xl',
      body: 'font-normal text-base leading-relaxed',
      bodyLarge: 'font-normal text-lg leading-relaxed',
      bodySmall: 'font-normal text-sm leading-relaxed',
      caption: 'font-normal text-xs uppercase tracking-wide',
      button: 'font-medium text-sm uppercase tracking-wide',
      link: 'font-medium underline underline-offset-2'
    },
    letterSpacing: {
      tight: 'tracking-tight',
      normal: 'tracking-normal',
      wide: 'tracking-wide',
      wider: 'tracking-wider'
    }
  },

  // Technology Typography
  'tech-mono': {
    name: 'Tech Monospace',
    fonts: {
      primary: 'JetBrains Mono, Consolas, monospace',
      secondary: 'Inter, system-ui, sans-serif',
      accent: 'JetBrains Mono, Consolas, monospace'
    },
    tailwindClasses: {
      heading1: 'font-bold text-4xl md:text-5xl lg:text-6xl font-mono',
      heading2: 'font-bold text-3xl md:text-4xl lg:text-5xl font-mono',
      heading3: 'font-semibold text-2xl md:text-3xl lg:text-4xl font-mono',
      heading4: 'font-semibold text-xl md:text-2xl font-mono',
      heading5: 'font-medium text-lg md:text-xl',
      heading6: 'font-medium text-base md:text-lg',
      body: 'font-normal text-base leading-relaxed',
      bodyLarge: 'font-normal text-lg leading-relaxed',
      bodySmall: 'font-normal text-sm leading-relaxed',
      caption: 'font-normal text-xs uppercase tracking-wide',
      button: 'font-medium text-sm uppercase tracking-wide',
      link: 'font-medium underline underline-offset-2'
    },
    letterSpacing: {
      tight: 'tracking-tight',
      normal: 'tracking-normal',
      wide: 'tracking-wide',
      wider: 'tracking-wider'
    }
  },

  'futuristic-display': {
    name: 'Futuristic Display',
    fonts: {
      primary: 'Orbitron, system-ui, sans-serif',
      secondary: 'Rajdhani, system-ui, sans-serif',
      accent: 'Orbitron, system-ui, sans-serif'
    },
    tailwindClasses: {
      heading1: 'font-bold text-4xl md:text-5xl lg:text-7xl uppercase',
      heading2: 'font-bold text-3xl md:text-4xl lg:text-6xl uppercase',
      heading3: 'font-semibold text-2xl md:text-3xl lg:text-5xl uppercase',
      heading4: 'font-semibold text-xl md:text-2xl uppercase',
      heading5: 'font-medium text-lg md:text-xl',
      heading6: 'font-medium text-base md:text-lg',
      body: 'font-normal text-base leading-relaxed',
      bodyLarge: 'font-normal text-lg leading-relaxed',
      bodySmall: 'font-normal text-sm leading-relaxed',
      caption: 'font-normal text-xs uppercase tracking-wide',
      button: 'font-medium text-sm uppercase tracking-wide',
      link: 'font-medium underline underline-offset-2'
    },
    letterSpacing: {
      tight: 'tracking-tight',
      normal: 'tracking-normal',
      wide: 'tracking-wide',
      wider: 'tracking-wider'
    }
  }
};

export const getTypographySystem = (systemName) => {
  return typographySystems[systemName] || typographySystems['modern-sans'];
};

export const generateTypographyClasses = (system, element = 'heading1') => {
  const typography = getTypographySystem(system);
  return typography.tailwindClasses[element] || typography.tailwindClasses.body;
};

export const generateFontFace = (system) => {
  const typography = getTypographySystem(system);
  
  return `
    .font-primary { font-family: ${typography.fonts.primary}; }
    .font-secondary { font-family: ${typography.fonts.secondary}; }
    .font-accent { font-family: ${typography.fonts.accent}; }
  `;
};

export const getResponsiveTypography = (system, baseSize = 'base') => {
  const sizeMap = {
    xs: 'text-xs md:text-sm lg:text-base',
    sm: 'text-sm md:text-base lg:text-lg',
    base: 'text-base md:text-lg lg:text-xl',
    lg: 'text-lg md:text-xl lg:text-2xl',
    xl: 'text-xl md:text-2xl lg:text-3xl',
    '2xl': 'text-2xl md:text-3xl lg:text-4xl',
    '3xl': 'text-3xl md:text-4xl lg:text-5xl',
    '4xl': 'text-4xl md:text-5xl lg:text-6xl',
    '5xl': 'text-5xl md:text-6xl lg:text-7xl',
    '6xl': 'text-6xl md:text-7xl lg:text-8xl'
  };
  
  return sizeMap[baseSize] || sizeMap.base;
};

export const generateAccessibleTypography = (system, colorScheme) => {
  const typography = getTypographySystem(system);
  
  return {
    heading: `${typography.tailwindClasses.heading1} text-${colorScheme.text}`,
    subheading: `${typography.tailwindClasses.heading3} text-${colorScheme.textSecondary}`,
    body: `${typography.tailwindClasses.body} text-${colorScheme.text}`,
    caption: `${typography.tailwindClasses.caption} text-${colorScheme.textSecondary}`,
    link: `${typography.tailwindClasses.link} text-${colorScheme.accent} hover:text-${colorScheme.primary}`,
    button: `${typography.tailwindClasses.button} text-white`
  };
};