/**
 * Animation Library
 * 
 * Provides CSS animations, transitions, and keyframes for various UI elements
 */

class AnimationLibrary {
  constructor(options = {}) {
    this.options = options;
    this.businessAnimations = this.getBusinessTypeAnimations();
  }

  /**
   * Get base CSS styles for animations
   */
  getBaseStyles() {
    return `
      :root {
        --animation-duration: ${this.options.reducedMotion ? '0ms' : this.options.animationDuration || 300}ms;
        --animation-easing: cubic-bezier(0.4, 0, 0.2, 1);
        --animation-easing-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
        --animation-easing-elastic: cubic-bezier(0.175, 0.885, 0.32, 1.275);
      }

      /* Reduce animations if user prefers reduced motion */
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      }

      /* Pause animations when tab is hidden */
      .animations-paused * {
        animation-play-state: paused !important;
      }

      /* Base animation classes */
      .ui-animate {
        transition: all var(--animation-duration) var(--animation-easing);
      }

      .ui-animate-fast {
        transition: all calc(var(--animation-duration) * 0.7) var(--animation-easing);
      }

      .ui-animate-slow {
        transition: all calc(var(--animation-duration) * 1.5) var(--animation-easing);
      }

      /* Fade animations */
      .fade-in {
        opacity: 0;
        transform: translateY(20px);
        animation: fadeInUp var(--animation-duration) var(--animation-easing) forwards;
      }

      .fade-in-left {
        opacity: 0;
        transform: translateX(-30px);
        animation: fadeInLeft var(--animation-duration) var(--animation-easing) forwards;
      }

      .fade-in-right {
        opacity: 0;
        transform: translateX(30px);
        animation: fadeInRight var(--animation-duration) var(--animation-easing) forwards;
      }

      .fade-in-scale {
        opacity: 0;
        transform: scale(0.8);
        animation: fadeInScale var(--animation-duration) var(--animation-easing) forwards;
      }

      /* Button animations */
      .btn-animate {
        position: relative;
        overflow: hidden;
        transition: all var(--animation-duration) var(--animation-easing);
        transform: translateZ(0);
      }

      .btn-animate:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
      }

      .btn-animate:active {
        transform: translateY(0);
        transition-duration: calc(var(--animation-duration) * 0.5);
      }

      .btn-animate.loading {
        pointer-events: none;
        opacity: 0.7;
      }

      .btn-animate.loading::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20px;
        height: 20px;
        margin: -10px 0 0 -10px;
        border: 2px solid transparent;
        border-top: 2px solid currentColor;
        border-radius: 50%;
        animation: buttonSpinner 0.8s linear infinite;
      }

      /* Form animations */
      .input-animate {
        transition: all var(--animation-duration) var(--animation-easing);
        position: relative;
      }

      .input-animate:focus {
        transform: scale(1.02);
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      }

      .input-animate.error {
        animation: shake 0.5s ease-in-out;
        border-color: #ef4444;
      }

      .input-animate.success {
        border-color: #10b981;
      }

      .input-animate.success::after {
        content: '✓';
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: #10b981;
        font-weight: bold;
      }

      /* Loading animations */
      .skeleton-loading {
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: skeletonLoading 1.5s infinite;
      }

      .pulse-loading {
        animation: pulseLoading 1.5s ease-in-out infinite;
      }

      /* Hover effects for cards and images */
      .hover-lift {
        transition: all var(--animation-duration) var(--animation-easing);
      }

      .hover-lift:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      }

      .hover-zoom {
        overflow: hidden;
        transition: all var(--animation-duration) var(--animation-easing);
      }

      .hover-zoom img {
        transition: transform var(--animation-duration) var(--animation-easing);
      }

      .hover-zoom:hover img {
        transform: scale(1.1);
      }

      /* Tooltip animations */
      .tooltip {
        opacity: 0;
        transform: translateY(10px);
        transition: all var(--animation-duration) var(--animation-easing);
        pointer-events: none;
      }

      .tooltip.show {
        opacity: 1;
        transform: translateY(0);
        pointer-events: auto;
      }

      /* Badge and notification animations */
      .badge-animate {
        animation: badgePulse 2s infinite;
      }

      .notification-slide-in {
        transform: translateX(100%);
        animation: slideInRight var(--animation-duration) var(--animation-easing) forwards;
      }

      /* Mobile touch ripple effect */
      .touch-ripple {
        position: relative;
        overflow: hidden;
      }

      .touch-ripple::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: translate(-50%, -50%);
        transition: width 0.3s, height 0.3s;
        pointer-events: none;
      }

      .touch-ripple.ripple-active::before {
        width: 300px;
        height: 300px;
      }

      /* Progress indicators */
      .progress-bar {
        height: 4px;
        background: #e5e7eb;
        border-radius: 2px;
        overflow: hidden;
      }

      .progress-bar-fill {
        height: 100%;
        background: linear-gradient(90deg, #3b82f6, #1d4ed8);
        border-radius: 2px;
        transition: width var(--animation-duration) var(--animation-easing);
      }

      .progress-bar-loading {
        background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 50%, #3b82f6 100%);
        background-size: 200% 100%;
        animation: progressLoading 1.5s linear infinite;
      }

      /* Keyframe animations */
      @keyframes fadeInUp {
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes fadeInLeft {
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes fadeInRight {
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes fadeInScale {
        to {
          opacity: 1;
          transform: scale(1);
        }
      }

      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
      }

      @keyframes buttonSpinner {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }

      @keyframes skeletonLoading {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }

      @keyframes pulseLoading {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }

      @keyframes badgePulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
      }

      @keyframes slideInRight {
        to {
          transform: translateX(0);
        }
      }

      @keyframes progressLoading {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }

      /* Business type specific animations */
      ${this.getBusinessSpecificStyles()}
    `;
  }

  /**
   * Get business-specific animation styles
   */
  getBusinessSpecificStyles() {
    const styles = {
      professional: `
        .professional-hover {
          transition: all 0.2s ease;
        }
        .professional-hover:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
      `,
      creative: `
        .creative-bounce:hover {
          animation: creativeBounce 0.6s var(--animation-easing-bounce);
        }
        @keyframes creativeBounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `,
      tech: `
        .tech-glow:hover {
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
          transition: box-shadow 0.3s ease;
        }
      `,
      retail: `
        .retail-wiggle:hover {
          animation: retailWiggle 0.5s ease-in-out;
        }
        @keyframes retailWiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(1deg); }
          75% { transform: rotate(-1deg); }
        }
      `
    };

    return styles[this.options.businessType] || styles.professional;
  }

  /**
   * Get business-type specific animations
   */
  getBusinessTypeAnimations() {
    const animations = {
      professional: {
        button: 'professional-hover',
        card: 'hover-lift',
        fadeIn: 'fade-in'
      },
      creative: {
        button: 'creative-bounce',
        card: 'hover-zoom',
        fadeIn: 'fade-in-scale'
      },
      tech: {
        button: 'tech-glow',
        card: 'hover-lift',
        fadeIn: 'fade-in-left'
      },
      retail: {
        button: 'retail-wiggle',
        card: 'hover-zoom',
        fadeIn: 'fade-in-right'
      }
    };

    return animations[this.options.businessType] || animations.professional;
  }

  /**
   * Animate an element based on its data attributes
   */
  animateElement(element) {
    const animationType = element.dataset.animate;
    const delay = parseInt(element.dataset.animateDelay) || 0;
    const duration = parseInt(element.dataset.animateDuration) || this.options.animationDuration;

    if (this.options.reducedMotion) {
      element.classList.add('fade-in');
      return;
    }

    setTimeout(() => {
      switch (animationType) {
        case 'fade-in':
          this.fadeIn(element, duration);
          break;
        case 'fade-in-left':
          this.fadeInLeft(element, duration);
          break;
        case 'fade-in-right':
          this.fadeInRight(element, duration);
          break;
        case 'fade-in-scale':
          this.fadeInScale(element, duration);
          break;
        case 'slide-up':
          this.slideUp(element, duration);
          break;
        default:
          this.fadeIn(element, duration);
      }
    }, delay);
  }

  /**
   * Fade in animation
   */
  fadeIn(element, duration = null) {
    if (duration) {
      element.style.animationDuration = `${duration}ms`;
    }
    element.classList.add('fade-in');
  }

  /**
   * Fade in from left
   */
  fadeInLeft(element, duration = null) {
    if (duration) {
      element.style.animationDuration = `${duration}ms`;
    }
    element.classList.add('fade-in-left');
  }

  /**
   * Fade in from right
   */
  fadeInRight(element, duration = null) {
    if (duration) {
      element.style.animationDuration = `${duration}ms`;
    }
    element.classList.add('fade-in-right');
  }

  /**
   * Fade in with scale
   */
  fadeInScale(element, duration = null) {
    if (duration) {
      element.style.animationDuration = `${duration}ms`;
    }
    element.classList.add('fade-in-scale');
  }

  /**
   * Slide up animation
   */
  slideUp(element, duration = null) {
    element.style.transform = 'translateY(30px)';
    element.style.opacity = '0';
    element.style.transition = `all ${duration || this.options.animationDuration}ms var(--animation-easing)`;
    
    requestAnimationFrame(() => {
      element.style.transform = 'translateY(0)';
      element.style.opacity = '1';
    });
  }

  /**
   * Create a stagger animation for multiple elements
   */
  staggerAnimation(elements, animationType = 'fade-in', delay = 100) {
    elements.forEach((element, index) => {
      setTimeout(() => {
        this.animateElement(element);
      }, index * delay);
    });
  }

  /**
   * Create a loading animation
   */
  createLoadingAnimation(element, type = 'skeleton') {
    if (type === 'skeleton') {
      element.classList.add('skeleton-loading');
    } else if (type === 'pulse') {
      element.classList.add('pulse-loading');
    }
  }

  /**
   * Remove loading animation
   */
  removeLoadingAnimation(element) {
    element.classList.remove('skeleton-loading', 'pulse-loading');
  }

  /**
   * Create a progress bar animation
   */
  animateProgress(element, progress) {
    const fill = element.querySelector('.progress-bar-fill');
    if (fill) {
      fill.style.width = `${progress}%`;
    }
  }

  /**
   * Create a number counting animation
   */
  animateNumber(element, endValue, duration = 2000) {
    const startValue = 0;
    const startTime = performance.now();
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const currentValue = Math.floor(startValue + (endValue - startValue) * progress);
      element.textContent = currentValue.toLocaleString();
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }

  /**
   * Create a typewriter effect
   */
  typewriter(element, text, speed = 50) {
    element.textContent = '';
    let i = 0;
    
    const type = () => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    };
    
    type();
  }

  /**
   * Shake animation for errors
   */
  shake(element) {
    element.classList.add('shake');
    setTimeout(() => {
      element.classList.remove('shake');
    }, 500);
  }

  /**
   * Pulse animation for notifications
   */
  pulse(element, duration = 1000) {
    element.style.animation = `pulseLoading ${duration}ms ease-in-out`;
    setTimeout(() => {
      element.style.animation = '';
    }, duration);
  }
}

export default AnimationLibrary;