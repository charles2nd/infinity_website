/**
 * Interaction Patterns
 * 
 * Handles user interaction patterns for buttons, forms, and other interactive elements
 */

class InteractionPatterns {
  constructor(options = {}) {
    this.options = options;
    this.debounceTimers = new Map();
  }

  /**
   * Enhance a button with appropriate animations and interactions
   */
  enhanceButton(button) {
    // Add base animation class
    button.classList.add('btn-animate');
    
    // Add business-type specific class
    const businessClass = this.getBusinessClass('button');
    if (businessClass) {
      button.classList.add(businessClass);
    }

    // Add ripple effect for mobile
    if (this.options.isMobile) {
      this.addRippleEffect(button);
    }

    // Handle loading states
    this.setupButtonLoadingState(button);

    // Add click feedback
    this.addClickFeedback(button);

    // Handle disabled state transitions
    this.setupDisabledStateTransitions(button);
  }

  /**
   * Setup button loading state
   */
  setupButtonLoadingState(button) {
    const originalClick = button.onclick;
    
    button.addEventListener('click', async (e) => {
      if (button.classList.contains('loading')) {
        e.preventDefault();
        return;
      }

      // Check if button has async operation
      if (button.dataset.async === 'true' || button.hasAttribute('data-loading')) {
        this.setButtonLoading(button, true);
        
        try {
          if (originalClick) {
            await originalClick.call(button, e);
          }
        } finally {
          // Auto-remove loading state after minimum time
          setTimeout(() => {
            this.setButtonLoading(button, false);
          }, 1000);
        }
      }
    });
  }

  /**
   * Set button loading state
   */
  setButtonLoading(button, loading) {
    if (loading) {
      button.classList.add('loading');
      button.disabled = true;
      
      // Store original content
      if (!button.dataset.originalContent) {
        button.dataset.originalContent = button.innerHTML;
      }
      
      // Show loading text if provided
      const loadingText = button.dataset.loadingText;
      if (loadingText) {
        button.innerHTML = loadingText;
      }
    } else {
      button.classList.remove('loading');
      button.disabled = false;
      
      // Restore original content
      if (button.dataset.originalContent) {
        button.innerHTML = button.dataset.originalContent;
      }
    }
  }

  /**
   * Add click feedback animation
   */
  addClickFeedback(button) {
    button.addEventListener('click', (e) => {
      if (button.disabled || button.classList.contains('loading')) return;

      // Create click wave effect
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      const wave = document.createElement('span');
      wave.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: clickWave 0.6s ease-out;
        pointer-events: none;
      `;

      button.style.position = 'relative';
      button.style.overflow = 'hidden';
      button.appendChild(wave);

      setTimeout(() => {
        wave.remove();
      }, 600);
    });

    // Add CSS for click wave animation
    if (!document.getElementById('click-wave-styles')) {
      const styles = document.createElement('style');
      styles.id = 'click-wave-styles';
      styles.textContent = `
        @keyframes clickWave {
          to {
            transform: scale(2);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(styles);
    }
  }

  /**
   * Setup disabled state transitions
   */
  setupDisabledStateTransitions(button) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'disabled') {
          if (button.disabled) {
            button.classList.add('disabled-transition');
          } else {
            button.classList.remove('disabled-transition');
          }
        }
      });
    });

    observer.observe(button, { attributes: true });
  }

  /**
   * Enhance a form with better interactions
   */
  enhanceForm(form) {
    // Setup form validation animations
    this.setupFormValidation(form);
    
    // Add progress indicator for multi-step forms
    this.setupFormProgress(form);
    
    // Handle form submission with better UX
    this.setupFormSubmission(form);
  }

  /**
   * Setup form validation with animations
   */
  setupFormValidation(form) {
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
      this.enhanceInput(input);
    });

    // Real-time validation
    form.addEventListener('input', this.debounce((e) => {
      if (e.target.matches('input, textarea, select')) {
        this.validateInput(e.target);
      }
    }, 300));
  }

  /**
   * Enhance individual input elements
   */
  enhanceInput(input) {
    input.classList.add('input-animate');

    // Focus and blur animations
    input.addEventListener('focus', () => {
      input.classList.add('focused');
      this.animateLabel(input, true);
    });

    input.addEventListener('blur', () => {
      input.classList.remove('focused');
      this.animateLabel(input, false);
      this.validateInput(input);
    });

    // Setup floating labels if needed
    this.setupFloatingLabel(input);
  }

  /**
   * Animate input labels (floating label effect)
   */
  animateLabel(input, focused) {
    const label = input.parentElement.querySelector('label');
    if (!label) return;

    if (focused || input.value) {
      label.classList.add('label-float');
    } else {
      label.classList.remove('label-float');
    }
  }

  /**
   * Setup floating label functionality
   */
  setupFloatingLabel(input) {
    const wrapper = input.parentElement;
    if (!wrapper.classList.contains('input-wrapper')) return;

    const label = wrapper.querySelector('label');
    if (!label) return;

    // Add styles for floating labels
    if (!document.getElementById('floating-label-styles')) {
      const styles = document.createElement('style');
      styles.id = 'floating-label-styles';
      styles.textContent = `
        .input-wrapper {
          position: relative;
        }
        .input-wrapper label {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          transition: all 0.2s ease;
          pointer-events: none;
          color: #6b7280;
        }
        .input-wrapper label.label-float {
          top: 0;
          transform: translateY(-50%);
          font-size: 0.875rem;
          color: #3b82f6;
          background: white;
          padding: 0 4px;
        }
        .input-wrapper input:focus + label,
        .input-wrapper input:not(:placeholder-shown) + label {
          top: 0;
          transform: translateY(-50%);
          font-size: 0.875rem;
          color: #3b82f6;
          background: white;
          padding: 0 4px;
        }
      `;
      document.head.appendChild(styles);
    }
  }

  /**
   * Validate input with visual feedback
   */
  validateInput(input) {
    // Remove previous validation classes
    input.classList.remove('error', 'success');

    // Basic validation
    let isValid = true;
    let errorMessage = '';

    if (input.required && !input.value.trim()) {
      isValid = false;
      errorMessage = 'This field is required';
    } else if (input.type === 'email' && input.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
      }
    } else if (input.type === 'tel' && input.value) {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(input.value)) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number';
      }
    }

    // Apply validation feedback
    if (isValid && input.value) {
      input.classList.add('success');
      this.hideValidationMessage(input);
    } else if (!isValid) {
      input.classList.add('error');
      this.showValidationMessage(input, errorMessage);
      this.shakeElement(input);
    } else {
      this.hideValidationMessage(input);
    }

    return isValid;
  }

  /**
   * Show validation message
   */
  showValidationMessage(input, message) {
    let messageElement = input.parentElement.querySelector('.validation-message');
    
    if (!messageElement) {
      messageElement = document.createElement('div');
      messageElement.className = 'validation-message';
      messageElement.style.cssText = `
        color: #ef4444;
        font-size: 0.875rem;
        margin-top: 4px;
        opacity: 0;
        transform: translateY(-10px);
        transition: all 0.3s ease;
      `;
      input.parentElement.appendChild(messageElement);
    }

    messageElement.textContent = message;
    requestAnimationFrame(() => {
      messageElement.style.opacity = '1';
      messageElement.style.transform = 'translateY(0)';
    });
  }

  /**
   * Hide validation message
   */
  hideValidationMessage(input) {
    const messageElement = input.parentElement.querySelector('.validation-message');
    if (messageElement) {
      messageElement.style.opacity = '0';
      messageElement.style.transform = 'translateY(-10px)';
      setTimeout(() => {
        messageElement.remove();
      }, 300);
    }
  }

  /**
   * Setup form progress indicator
   */
  setupFormProgress(form) {
    if (!form.hasAttribute('data-multi-step')) return;

    const steps = form.querySelectorAll('[data-step]');
    if (steps.length <= 1) return;

    // Create progress indicator
    const progressContainer = document.createElement('div');
    progressContainer.className = 'form-progress';
    progressContainer.innerHTML = `
      <div class="progress-bar">
        <div class="progress-bar-fill" style="width: ${100 / steps.length}%"></div>
      </div>
      <div class="step-indicators">
        ${Array.from(steps).map((_, index) => 
          `<div class="step-indicator ${index === 0 ? 'active' : ''}">${index + 1}</div>`
        ).join('')}
      </div>
    `;

    form.insertBefore(progressContainer, form.firstChild);

    // Add progress styles
    if (!document.getElementById('form-progress-styles')) {
      const styles = document.createElement('style');
      styles.id = 'form-progress-styles';
      styles.textContent = `
        .form-progress {
          margin-bottom: 2rem;
        }
        .step-indicators {
          display: flex;
          justify-content: space-between;
          margin-top: 1rem;
        }
        .step-indicator {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #e5e7eb;
          color: #6b7280;
          font-weight: bold;
          transition: all 0.3s ease;
        }
        .step-indicator.active {
          background: #3b82f6;
          color: white;
        }
        .step-indicator.completed {
          background: #10b981;
          color: white;
        }
      `;
      document.head.appendChild(styles);
    }
  }

  /**
   * Setup form submission with better UX
   */
  setupFormSubmission(form) {
    form.addEventListener('submit', (e) => {
      // Validate all inputs
      const inputs = form.querySelectorAll('input, textarea, select');
      let isFormValid = true;

      inputs.forEach(input => {
        if (!this.validateInput(input)) {
          isFormValid = false;
        }
      });

      if (!isFormValid) {
        e.preventDefault();
        this.focusFirstError(form);
        return;
      }

      // Add loading state to submit button
      const submitButton = form.querySelector('[type="submit"]');
      if (submitButton) {
        this.setButtonLoading(submitButton, true);
      }
    });
  }

  /**
   * Focus first error field
   */
  focusFirstError(form) {
    const firstError = form.querySelector('.error');
    if (firstError) {
      firstError.focus();
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /**
   * Shake element for error feedback
   */
  shakeElement(element) {
    element.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
      element.style.animation = '';
    }, 500);
  }

  /**
   * Add ripple effect to element
   */
  addRippleEffect(element) {
    element.classList.add('touch-ripple');

    element.addEventListener('touchstart', (e) => {
      element.classList.add('ripple-active');
    });

    element.addEventListener('touchend', () => {
      setTimeout(() => {
        element.classList.remove('ripple-active');
      }, 300);
    });
  }

  /**
   * Get business-specific CSS class
   */
  getBusinessClass(elementType) {
    const businessClasses = {
      professional: {
        button: 'professional-hover',
        card: 'professional-card'
      },
      creative: {
        button: 'creative-bounce',
        card: 'creative-card'
      },
      tech: {
        button: 'tech-glow',
        card: 'tech-card'
      },
      retail: {
        button: 'retail-wiggle',
        card: 'retail-card'
      }
    };

    const businessType = this.options.businessType || 'professional';
    return businessClasses[businessType]?.[elementType];
  }

  /**
   * Debounce utility function
   */
  debounce(func, wait) {
    return (...args) => {
      const key = func.toString();
      clearTimeout(this.debounceTimers.get(key));
      this.debounceTimers.set(key, setTimeout(() => func.apply(this, args), wait));
    };
  }

  /**
   * Setup hover intent (delayed hover)
   */
  setupHoverIntent(element, onEnter, onLeave, delay = 300) {
    let enterTimeout, leaveTimeout;

    element.addEventListener('mouseenter', () => {
      clearTimeout(leaveTimeout);
      enterTimeout = setTimeout(onEnter, delay);
    });

    element.addEventListener('mouseleave', () => {
      clearTimeout(enterTimeout);
      leaveTimeout = setTimeout(onLeave, delay);
    });
  }

  /**
   * Create tooltip interaction
   */
  createTooltip(element, content, position = 'top') {
    const tooltip = document.createElement('div');
    tooltip.className = `tooltip tooltip-${position}`;
    tooltip.textContent = content;
    tooltip.style.cssText = `
      position: absolute;
      z-index: 1000;
      background: #1f2937;
      color: white;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 14px;
      white-space: nowrap;
    `;

    document.body.appendChild(tooltip);

    this.setupHoverIntent(
      element,
      () => {
        this.positionTooltip(tooltip, element, position);
        tooltip.classList.add('show');
      },
      () => {
        tooltip.classList.remove('show');
      },
      200
    );

    return tooltip;
  }

  /**
   * Position tooltip relative to element
   */
  positionTooltip(tooltip, element, position) {
    const rect = element.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    let left, top;

    switch (position) {
      case 'top':
        left = rect.left + (rect.width - tooltipRect.width) / 2;
        top = rect.top - tooltipRect.height - 10;
        break;
      case 'bottom':
        left = rect.left + (rect.width - tooltipRect.width) / 2;
        top = rect.bottom + 10;
        break;
      case 'left':
        left = rect.left - tooltipRect.width - 10;
        top = rect.top + (rect.height - tooltipRect.height) / 2;
        break;
      case 'right':
        left = rect.right + 10;
        top = rect.top + (rect.height - tooltipRect.height) / 2;
        break;
    }

    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }
}

export default InteractionPatterns;