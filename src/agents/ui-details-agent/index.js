/**
 * UI Details Agent - Main Controller
 * 
 * Orchestrates micro-interactions, animations, and subtle design elements
 * that make websites feel alive and professional.
 */

import AnimationLibrary from './animations/animation-library.js';
import InteractionPatterns from './interactions/interaction-patterns.js';
import MicroElements from './micro-components/micro-elements.js';
import TouchInteractions from './mobile/touch-interactions.js';
import FocusManagement from './accessibility/focus-management.js';

class UIDetailsAgent {
  constructor(options = {}) {
    this.options = {
      businessType: 'professional', // professional, creative, tech, retail
      animationDuration: 300,
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      isMobile: /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),
      ...options
    };

    this.animationLibrary = new AnimationLibrary(this.options);
    this.interactionPatterns = new InteractionPatterns(this.options);
    this.microElements = new MicroElements(this.options);
    this.touchInteractions = new TouchInteractions(this.options);
    this.focusManagement = new FocusManagement(this.options);

    this.initialized = false;
    this.observers = new Map();
  }

  /**
   * Initialize the UI Details Agent
   */
  init() {
    if (this.initialized) return;

    this.injectStyles();
    this.setupEventListeners();
    this.initializeComponents();
    this.setupIntersectionObservers();
    
    this.initialized = true;
    this.emit('initialized');
  }

  /**
   * Inject required CSS styles
   */
  injectStyles() {
    if (document.getElementById('ui-details-styles')) return;

    const styles = document.createElement('style');
    styles.id = 'ui-details-styles';
    styles.textContent = this.animationLibrary.getBaseStyles();
    document.head.appendChild(styles);
  }

  /**
   * Setup global event listeners
   */
  setupEventListeners() {
    // Reduced motion preference change
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionQuery.addEventListener('change', (e) => {
      this.options.reducedMotion = e.matches;
      this.updateAnimationSettings();
    });

    // Resize handling
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        this.handleResize();
      }, 150);
    });

    // Page visibility change
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pauseAnimations();
      } else {
        this.resumeAnimations();
      }
    });
  }

  /**
   * Initialize all UI components
   */
  initializeComponents() {
    this.enhanceButtons();
    this.enhanceForms();
    this.setupLoadingStates();
    this.addScrollAnimations();
    this.setupMobileInteractions();
    this.enhanceAccessibility();
  }

  /**
   * Enhance all buttons with micro-interactions
   */
  enhanceButtons() {
    const buttons = document.querySelectorAll('button, .btn, [role="button"]');
    
    buttons.forEach(button => {
      if (button.dataset.uiEnhanced) return;
      
      this.interactionPatterns.enhanceButton(button);
      button.dataset.uiEnhanced = 'true';
    });
  }

  /**
   * Enhance form elements
   */
  enhanceForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
      if (form.dataset.uiEnhanced) return;
      
      this.interactionPatterns.enhanceForm(form);
      form.dataset.uiEnhanced = 'true';
    });

    // Enhance individual form elements
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      if (input.dataset.uiEnhanced) return;
      
      this.interactionPatterns.enhanceInput(input);
      input.dataset.uiEnhanced = 'true';
    });
  }

  /**
   * Setup loading states for various elements
   */
  setupLoadingStates() {
    // Images
    const images = document.querySelectorAll('img[data-lazy]');
    images.forEach(img => {
      this.microElements.setupLazyImage(img);
    });

    // Content sections
    const contentSections = document.querySelectorAll('[data-loading]');
    contentSections.forEach(section => {
      this.microElements.setupContentLoading(section);
    });
  }

  /**
   * Add scroll-triggered animations
   */
  addScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    animatedElements.forEach(element => {
      if (element.dataset.observing) return;
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.animationLibrary.animateElement(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      observer.observe(element);
      element.dataset.observing = 'true';
      this.observers.set(element, observer);
    });

    // Setup parallax effects
    this.setupParallaxEffects();
  }

  /**
   * Setup parallax effects for hero sections
   */
  setupParallaxEffects() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    if (parallaxElements.length === 0 || this.options.reducedMotion) return;

    let ticking = false;
    
    const updateParallax = () => {
      parallaxElements.forEach(element => {
        const speed = parseFloat(element.dataset.parallax) || 0.5;
        const rect = element.getBoundingClientRect();
        const offset = rect.top * speed;
        
        element.style.transform = `translateY(${offset}px)`;
      });
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    });
  }

  /**
   * Setup mobile-specific interactions
   */
  setupMobileInteractions() {
    if (!this.options.isMobile) return;

    // Touch ripple effects
    const touchElements = document.querySelectorAll('[data-touch-ripple]');
    touchElements.forEach(element => {
      this.touchInteractions.addRippleEffect(element);
    });

    // Swipe gestures
    const swipeElements = document.querySelectorAll('[data-swipe]');
    swipeElements.forEach(element => {
      this.touchInteractions.addSwipeGesture(element);
    });
  }

  /**
   * Enhance accessibility features
   */
  enhanceAccessibility() {
    this.focusManagement.setupFocusTrapping();
    this.focusManagement.enhanceKeyboardNavigation();
    this.focusManagement.setupSkipLinks();
  }

  /**
   * Setup intersection observers for performance
   */
  setupIntersectionObservers() {
    // Setup general purpose observers for different types of animations
    this.setupVisibilityObserver();
    this.setupViewportObserver();
  }

  /**
   * Setup visibility observer for fade-in animations
   */
  setupVisibilityObserver() {
    const fadeElements = document.querySelectorAll('[data-fade]');
    
    if (fadeElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animationLibrary.fadeIn(entry.target);
        }
      });
    }, {
      threshold: 0.2
    });

    fadeElements.forEach(element => observer.observe(element));
  }

  /**
   * Setup viewport observer for performance optimizations
   */
  setupViewportObserver() {
    const performanceElements = document.querySelectorAll('[data-performance]');
    
    if (performanceElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-viewport');
        } else {
          entry.target.classList.remove('in-viewport');
        }
      });
    });

    performanceElements.forEach(element => observer.observe(element));
  }

  /**
   * Handle window resize
   */
  handleResize() {
    // Recalculate mobile state
    this.options.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;
    
    // Refresh mobile interactions if needed
    if (this.options.isMobile) {
      this.setupMobileInteractions();
    }

    this.emit('resize');
  }

  /**
   * Update animation settings based on user preferences
   */
  updateAnimationSettings() {
    document.documentElement.style.setProperty(
      '--animation-duration',
      this.options.reducedMotion ? '0ms' : `${this.options.animationDuration}ms`
    );

    this.emit('animationSettingsUpdated');
  }

  /**
   * Pause all animations (when tab is hidden)
   */
  pauseAnimations() {
    document.documentElement.classList.add('animations-paused');
  }

  /**
   * Resume animations (when tab becomes visible)
   */
  resumeAnimations() {
    document.documentElement.classList.remove('animations-paused');
  }

  /**
   * Add new elements to be enhanced (for dynamic content)
   */
  enhanceNewContent(container) {
    if (!container) return;

    // Re-run enhancement on new content
    const buttons = container.querySelectorAll('button, .btn, [role="button"]');
    buttons.forEach(button => {
      if (!button.dataset.uiEnhanced) {
        this.interactionPatterns.enhanceButton(button);
        button.dataset.uiEnhanced = 'true';
      }
    });

    const inputs = container.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      if (!input.dataset.uiEnhanced) {
        this.interactionPatterns.enhanceInput(input);
        input.dataset.uiEnhanced = 'true';
      }
    });

    // Setup new animated elements
    const animatedElements = container.querySelectorAll('[data-animate]');
    animatedElements.forEach(element => {
      if (!element.dataset.observing) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              this.animationLibrary.animateElement(entry.target);
            }
          });
        });

        observer.observe(element);
        element.dataset.observing = 'true';
        this.observers.set(element, observer);
      }
    });
  }

  /**
   * Clean up observers and event listeners
   */
  destroy() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers.clear();
    
    const styles = document.getElementById('ui-details-styles');
    if (styles) styles.remove();

    this.initialized = false;
    this.emit('destroyed');
  }

  /**
   * Simple event emitter
   */
  emit(eventName, data = null) {
    const event = new CustomEvent(`uiDetails:${eventName}`, {
      detail: data
    });
    document.dispatchEvent(event);
  }

  /**
   * Listen to UI Details events
   */
  on(eventName, callback) {
    document.addEventListener(`uiDetails:${eventName}`, callback);
  }

  /**
   * Remove event listener
   */
  off(eventName, callback) {
    document.removeEventListener(`uiDetails:${eventName}`, callback);
  }
}

// Auto-initialize if script is loaded directly
if (typeof window !== 'undefined' && !window.UIDetailsAgent) {
  window.UIDetailsAgent = UIDetailsAgent;
  
  // Auto-init if DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (!window.uiDetailsInstance) {
        window.uiDetailsInstance = new UIDetailsAgent();
        window.uiDetailsInstance.init();
      }
    });
  } else {
    if (!window.uiDetailsInstance) {
      window.uiDetailsInstance = new UIDetailsAgent();
      window.uiDetailsInstance.init();
    }
  }
}

export default UIDetailsAgent;