// Color Scheme Generator
// Generates contextual color palettes with Tailwind CSS classes

export const colorSchemes = {
  // E-commerce Color Schemes
  'modern-minimal': {
    primary: 'slate-900',
    secondary: 'slate-600',
    accent: 'blue-600',
    background: 'white',
    surface: 'gray-50',
    text: 'gray-900',
    textSecondary: 'gray-600',
    border: 'gray-200',
    success: 'green-600',
    warning: 'amber-500',
    error: 'red-600',
    gradients: ['from-slate-900', 'to-slate-700'],
    shadows: 'shadow-lg shadow-slate-900/10'
  },

  'vibrant-retail': {
    primary: 'pink-600',
    secondary: 'purple-600',
    accent: 'orange-500',
    background: 'white',
    surface: 'pink-50',
    text: 'gray-900',
    textSecondary: 'gray-700',
    border: 'pink-200',
    success: 'green-500',
    warning: 'yellow-500',
    error: 'red-500',
    gradients: ['from-pink-600', 'via-purple-600', 'to-orange-500'],
    shadows: 'shadow-xl shadow-pink-500/20'
  },

  'luxury-dark': {
    primary: 'amber-400',
    secondary: 'gray-300',
    accent: 'emerald-400',
    background: 'gray-900',
    surface: 'gray-800',
    text: 'white',
    textSecondary: 'gray-300',
    border: 'gray-700',
    success: 'emerald-400',
    warning: 'amber-400',
    error: 'red-400',
    gradients: ['from-gray-900', 'to-gray-800'],
    shadows: 'shadow-2xl shadow-black/50'
  },

  // Restaurant Color Schemes
  'warm-rustic': {
    primary: 'amber-700',
    secondary: 'orange-600',
    accent: 'red-600',
    background: 'orange-50',
    surface: 'white',
    text: 'amber-900',
    textSecondary: 'amber-700',
    border: 'amber-200',
    success: 'green-600',
    warning: 'yellow-600',
    error: 'red-600',
    gradients: ['from-amber-700', 'to-orange-600'],
    shadows: 'shadow-lg shadow-amber-700/20'
  },

  'elegant-dining': {
    primary: 'gray-800',
    secondary: 'gray-600',
    accent: 'rose-600',
    background: 'stone-50',
    surface: 'white',
    text: 'gray-900',
    textSecondary: 'gray-700',
    border: 'stone-200',
    success: 'emerald-600',
    warning: 'amber-600',
    error: 'red-600',
    gradients: ['from-gray-800', 'to-gray-600'],
    shadows: 'shadow-xl shadow-gray-800/15'
  },

  // Professional Services Color Schemes
  'corporate-blue': {
    primary: 'blue-700',
    secondary: 'blue-600',
    accent: 'indigo-600',
    background: 'blue-50',
    surface: 'white',
    text: 'blue-900',
    textSecondary: 'blue-700',
    border: 'blue-200',
    success: 'green-600',
    warning: 'amber-600',
    error: 'red-600',
    gradients: ['from-blue-700', 'to-indigo-600'],
    shadows: 'shadow-lg shadow-blue-700/20'
  },

  'trustworthy-navy': {
    primary: 'slate-800',
    secondary: 'slate-600',
    accent: 'blue-600',
    background: 'slate-50',
    surface: 'white',
    text: 'slate-900',
    textSecondary: 'slate-700',
    border: 'slate-200',
    success: 'emerald-600',
    warning: 'amber-600',
    error: 'red-600',
    gradients: ['from-slate-800', 'to-slate-600'],
    shadows: 'shadow-lg shadow-slate-800/20'
  },

  // Creative Portfolio Color Schemes
  'artistic-bold': {
    primary: 'purple-600',
    secondary: 'pink-600',
    accent: 'yellow-500',
    background: 'white',
    surface: 'purple-50',
    text: 'gray-900',
    textSecondary: 'gray-700',
    border: 'purple-200',
    success: 'green-500',
    warning: 'orange-500',
    error: 'red-500',
    gradients: ['from-purple-600', 'via-pink-600', 'to-yellow-500'],
    shadows: 'shadow-xl shadow-purple-600/25'
  },

  'minimal-mono': {
    primary: 'black',
    secondary: 'gray-700',
    accent: 'gray-900',
    background: 'white',
    surface: 'gray-50',
    text: 'black',
    textSecondary: 'gray-700',
    border: 'gray-300',
    success: 'gray-800',
    warning: 'gray-600',
    error: 'gray-900',
    gradients: ['from-black', 'to-gray-700'],
    shadows: 'shadow-lg shadow-black/10'
  },

  // Technology Color Schemes
  'tech-blue-gradient': {
    primary: 'blue-600',
    secondary: 'cyan-600',
    accent: 'indigo-600',
    background: 'slate-50',
    surface: 'white',
    text: 'slate-900',
    textSecondary: 'slate-700',
    border: 'slate-200',
    success: 'emerald-500',
    warning: 'amber-500',
    error: 'red-500',
    gradients: ['from-blue-600', 'via-cyan-600', 'to-indigo-600'],
    shadows: 'shadow-lg shadow-blue-600/20'
  },

  'innovation-purple': {
    primary: 'violet-600',
    secondary: 'purple-600',
    accent: 'fuchsia-600',
    background: 'violet-50',
    surface: 'white',
    text: 'violet-900',
    textSecondary: 'violet-700',
    border: 'violet-200',
    success: 'emerald-600',
    warning: 'amber-600',
    error: 'red-600',
    gradients: ['from-violet-600', 'to-fuchsia-600'],
    shadows: 'shadow-xl shadow-violet-600/25'
  },

  // Healthcare Color Schemes
  'medical-blue': {
    primary: 'blue-600',
    secondary: 'blue-500',
    accent: 'teal-600',
    background: 'blue-50',
    surface: 'white',
    text: 'blue-900',
    textSecondary: 'blue-700',
    border: 'blue-200',
    success: 'green-600',
    warning: 'amber-600',
    error: 'red-600',
    gradients: ['from-blue-600', 'to-teal-600'],
    shadows: 'shadow-lg shadow-blue-600/15'
  },

  'healing-green': {
    primary: 'emerald-600',
    secondary: 'green-600',
    accent: 'teal-600',
    background: 'emerald-50',
    surface: 'white',
    text: 'emerald-900',
    textSecondary: 'emerald-700',
    border: 'emerald-200',
    success: 'green-600',
    warning: 'amber-600',
    error: 'red-600',
    gradients: ['from-emerald-600', 'to-teal-600'],
    shadows: 'shadow-lg shadow-emerald-600/15'
  },

  // Non-Profit Color Schemes
  'hope-blue': {
    primary: 'sky-600',
    secondary: 'blue-600',
    accent: 'cyan-600',
    background: 'sky-50',
    surface: 'white',
    text: 'sky-900',
    textSecondary: 'sky-700',
    border: 'sky-200',
    success: 'emerald-600',
    warning: 'amber-600',
    error: 'red-600',
    gradients: ['from-sky-600', 'to-cyan-600'],
    shadows: 'shadow-lg shadow-sky-600/20'
  },

  'charity-red': {
    primary: 'red-600',
    secondary: 'rose-600',
    accent: 'pink-600',
    background: 'red-50',
    surface: 'white',
    text: 'red-900',
    textSecondary: 'red-700',
    border: 'red-200',
    success: 'green-600',
    warning: 'amber-600',
    error: 'red-700',
    gradients: ['from-red-600', 'to-rose-600'],
    shadows: 'shadow-lg shadow-red-600/20'
  }
};

export const getColorScheme = (schemeName) => {
  return colorSchemes[schemeName] || colorSchemes['modern-minimal'];
};

export const generateColorClasses = (scheme) => {
  const colors = getColorScheme(scheme);
  
  return {
    // Background classes
    bgPrimary: `bg-${colors.primary}`,
    bgSecondary: `bg-${colors.secondary}`,
    bgAccent: `bg-${colors.accent}`,
    bgBackground: `bg-${colors.background}`,
    bgSurface: `bg-${colors.surface}`,
    
    // Text classes
    textPrimary: `text-${colors.primary}`,
    textSecondary: `text-${colors.secondary}`,
    textAccent: `text-${colors.accent}`,
    textMain: `text-${colors.text}`,
    textMuted: `text-${colors.textSecondary}`,
    
    // Border classes
    borderPrimary: `border-${colors.primary}`,
    borderSecondary: `border-${colors.secondary}`,
    borderAccent: `border-${colors.accent}`,
    borderDefault: `border-${colors.border}`,
    
    // Hover states
    hoverBgPrimary: `hover:bg-${colors.primary}`,
    hoverBgSecondary: `hover:bg-${colors.secondary}`,
    hoverBgAccent: `hover:bg-${colors.accent}`,
    hoverTextPrimary: `hover:text-${colors.primary}`,
    
    // Focus states
    focusRingPrimary: `focus:ring-${colors.primary}`,
    focusRingAccent: `focus:ring-${colors.accent}`,
    
    // Gradient classes
    gradientBg: `bg-gradient-to-r ${colors.gradients.join(' ')}`,
    gradientText: `bg-gradient-to-r ${colors.gradients.join(' ')} bg-clip-text text-transparent`,
    
    // Shadow classes
    shadow: colors.shadows,
    
    // Status colors
    success: `text-${colors.success} bg-${colors.success}`,
    warning: `text-${colors.warning} bg-${colors.warning}`,
    error: `text-${colors.error} bg-${colors.error}`,
    
    // Raw color values for custom styling
    colors: colors
  };
};

export const getContrastingTextColor = (backgroundColor, scheme) => {
  const colors = getColorScheme(scheme);
  
  // Simple contrast logic - in a real implementation, you'd calculate luminance
  const darkBackgrounds = ['gray-900', 'slate-900', 'black', 'gray-800', 'slate-800'];
  const isDark = darkBackgrounds.some(color => backgroundColor.includes(color));
  
  return isDark ? colors.background : colors.text;
};

export const generateAccessibleColorPair = (scheme, element = 'button') => {
  const colors = getColorScheme(scheme);
  
  const pairs = {
    button: {
      primary: {
        bg: `bg-${colors.primary}`,
        text: `text-white`,
        hover: `hover:bg-${colors.secondary}`,
        focus: `focus:ring-2 focus:ring-${colors.primary} focus:ring-offset-2`
      },
      secondary: {
        bg: `bg-${colors.surface}`,
        text: `text-${colors.primary}`,
        border: `border border-${colors.primary}`,
        hover: `hover:bg-${colors.primary} hover:text-white`,
        focus: `focus:ring-2 focus:ring-${colors.primary} focus:ring-offset-2`
      }
    },
    card: {
      bg: `bg-${colors.surface}`,
      text: `text-${colors.text}`,
      border: `border border-${colors.border}`,
      shadow: colors.shadows
    },
    input: {
      bg: `bg-${colors.background}`,
      text: `text-${colors.text}`,
      border: `border border-${colors.border}`,
      focus: `focus:ring-2 focus:ring-${colors.accent} focus:border-${colors.accent}`
    }
  };
  
  return pairs[element] || pairs.button.primary;
};