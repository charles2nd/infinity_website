/**
 * Focus Management
 * 
 * Accessibility features including focus trapping, keyboard navigation, and skip links
 */

class FocusManagement {
  constructor(options = {}) {
    this.options = options;
    this.focusTraps = new Map();
    this.skipLinks = [];
    this.keyboardNavElements = new Set();
    this.lastFocusedElement = null;
  }

  /**
   * Setup focus trapping for modals and overlays
   */
  setupFocusTrapping() {
    // Auto-detect modal and overlay elements
    const modals = document.querySelectorAll('[data-modal], .modal, [role="dialog"]');
    const overlays = document.querySelectorAll('[data-overlay], .overlay');
    
    [...modals, ...overlays].forEach(element => {
      this.createFocusTrap(element);
    });
  }

  /**
   * Create focus trap for specific element
   */
  createFocusTrap(container) {
    if (this.focusTraps.has(container)) return;

    const focusTrap = {
      container,
      focusableElements: this.getFocusableElements(container),
      firstFocusable: null,
      lastFocusable: null,
      active: false
    };

    // Update focusable elements references
    this.updateFocusableElements(focusTrap);

    // Store trap
    this.focusTraps.set(container, focusTrap);

    // Setup trap activation/deactivation
    this.setupTrapToggling(container, focusTrap);

    return focusTrap;
  }

  /**
   * Get all focusable elements within container
   */
  getFocusableElements(container) {
    const focusableSelectors = [
      'button',
      '[href]',
      'input',
      'select',
      'textarea',
      '[tabindex]:not([tabindex="-1"])',
      '[contenteditable]'
    ];

    return container.querySelectorAll(focusableSelectors.join(', '));
  }

  /**
   * Update focusable elements references
   */
  updateFocusableElements(focusTrap) {
    focusTrap.focusableElements = this.getFocusableElements(focusTrap.container);
    focusTrap.firstFocusable = focusTrap.focusableElements[0];
    focusTrap.lastFocusable = focusTrap.focusableElements[focusTrap.focusableElements.length - 1];
  }

  /**
   * Setup focus trap activation/deactivation
   */
  setupTrapToggling(container, focusTrap) {
    // Observe visibility changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        if (mutation.attributeName === 'style' || 
            mutation.attributeName === 'class' ||
            mutation.attributeName === 'hidden') {
          
          const isVisible = this.isElementVisible(container);
          
          if (isVisible && !focusTrap.active) {
            this.activateFocusTrap(focusTrap);
          } else if (!isVisible && focusTrap.active) {
            this.deactivateFocusTrap(focusTrap);
          }
        }
      });
    });

    observer.observe(container, {
      attributes: true,
      attributeFilter: ['style', 'class', 'hidden']
    });

    // Handle show/hide events
    container.addEventListener('show', () => {
      this.activateFocusTrap(focusTrap);
    });

    container.addEventListener('hide', () => {
      this.deactivateFocusTrap(focusTrap);
    });
  }

  /**
   * Check if element is visible
   */
  isElementVisible(element) {
    if (element.hidden) return false;
    if (element.style.display === 'none') return false;
    if (element.style.visibility === 'hidden') return false;
    if (element.classList.contains('hidden')) return false;
    
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  /**
   * Activate focus trap
   */
  activateFocusTrap(focusTrap) {
    if (focusTrap.active) return;

    // Store currently focused element
    this.lastFocusedElement = document.activeElement;

    // Update focusable elements
    this.updateFocusableElements(focusTrap);

    // Focus first element
    if (focusTrap.firstFocusable) {
      focusTrap.firstFocusable.focus();
    }

    // Add keyboard event listener
    focusTrap.keydownHandler = (e) => this.handleTrapKeydown(e, focusTrap);
    document.addEventListener('keydown', focusTrap.keydownHandler);

    focusTrap.active = true;

    // Add visual focus indicators
    this.addFocusIndicators(focusTrap.container);
  }

  /**
   * Deactivate focus trap
   */
  deactivateFocusTrap(focusTrap) {
    if (!focusTrap.active) return;

    // Remove keyboard event listener
    if (focusTrap.keydownHandler) {
      document.removeEventListener('keydown', focusTrap.keydownHandler);
      focusTrap.keydownHandler = null;
    }

    // Restore focus to previously focused element
    if (this.lastFocusedElement) {
      this.lastFocusedElement.focus();
      this.lastFocusedElement = null;
    }

    focusTrap.active = false;

    // Remove visual focus indicators
    this.removeFocusIndicators(focusTrap.container);
  }

  /**
   * Handle keydown events for focus trap
   */
  handleTrapKeydown(event, focusTrap) {
    if (event.key !== 'Tab') return;

    // If no focusable elements, prevent tabbing
    if (focusTrap.focusableElements.length === 0) {
      event.preventDefault();
      return;
    }

    if (event.shiftKey) {
      // Shift + Tab (backwards)
      if (document.activeElement === focusTrap.firstFocusable) {
        event.preventDefault();
        focusTrap.lastFocusable.focus();
      }
    } else {
      // Tab (forwards)
      if (document.activeElement === focusTrap.lastFocusable) {
        event.preventDefault();
        focusTrap.firstFocusable.focus();
      }
    }
  }

  /**
   * Add visual focus indicators
   */
  addFocusIndicators(container) {
    container.classList.add('focus-trapped');

    // Add focus indicator styles if not present
    this.addFocusIndicatorStyles();
  }

  /**
   * Remove visual focus indicators
   */
  removeFocusIndicators(container) {
    container.classList.remove('focus-trapped');
  }

  /**
   * Add focus indicator CSS styles
   */
  addFocusIndicatorStyles() {
    if (document.getElementById('focus-indicator-styles')) return;

    const styles = document.createElement('style');
    styles.id = 'focus-indicator-styles';
    styles.textContent = `
      /* Enhanced focus indicators */
      .focus-trapped *:focus {
        outline: 2px solid #3b82f6;
        outline-offset: 2px;
        border-radius: 4px;
      }
      
      /* Skip link styles */
      .skip-link {
        position: absolute;
        top: -40px;
        left: 6px;
        background: #000;
        color: #fff;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 100000;
        transition: top 0.3s ease;
      }
      
      .skip-link:focus {
        top: 6px;
      }
      
      /* Keyboard navigation hints */
      .keyboard-nav-hint {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 12px 16px;
        border-radius: 8px;
        font-size: 14px;
        z-index: 10000;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
        pointer-events: none;
      }
      
      .keyboard-nav-hint.show {
        opacity: 1;
        transform: translateY(0);
      }
      
      /* Custom focus styles for different elements */
      button:focus,
      [role="button"]:focus {
        outline: 2px solid #3b82f6;
        outline-offset: 2px;
        box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.2);
      }
      
      input:focus,
      textarea:focus,
      select:focus {
        outline: 2px solid #3b82f6;
        outline-offset: 2px;
        border-color: #3b82f6;
        box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.2);
      }
      
      a:focus {
        outline: 2px solid #3b82f6;
        outline-offset: 2px;
        border-radius: 4px;
        background-color: rgba(59, 130, 246, 0.1);
      }
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        *:focus {
          outline: 3px solid;
          outline-offset: 2px;
        }
      }
      
      /* Reduced motion respect */
      @media (prefers-reduced-motion: reduce) {
        .skip-link,
        .keyboard-nav-hint {
          transition: none;
        }
      }
    `;
    document.head.appendChild(styles);
  }

  /**
   * Enhance keyboard navigation
   */
  enhanceKeyboardNavigation() {
    // Add arrow key navigation for grouped elements
    this.setupArrowKeyNavigation();
    
    // Add escape key handling
    this.setupEscapeKeyHandling();
    
    // Add enter/space key handling for custom interactive elements
    this.setupActivationKeys();

    // Show keyboard navigation hints
    this.setupKeyboardHints();
  }

  /**
   * Setup arrow key navigation for grouped elements
   */
  setupArrowKeyNavigation() {
    const groups = document.querySelectorAll('[data-keyboard-nav="group"]');
    
    groups.forEach(group => {
      const items = group.querySelectorAll('[data-keyboard-nav="item"]');
      if (items.length === 0) return;

      let currentIndex = 0;

      group.addEventListener('keydown', (e) => {
        let newIndex = currentIndex;

        switch (e.key) {
          case 'ArrowDown':
          case 'ArrowRight':
            e.preventDefault();
            newIndex = (currentIndex + 1) % items.length;
            break;
          case 'ArrowUp':
          case 'ArrowLeft':
            e.preventDefault();
            newIndex = currentIndex === 0 ? items.length - 1 : currentIndex - 1;
            break;
          case 'Home':
            e.preventDefault();
            newIndex = 0;
            break;
          case 'End':
            e.preventDefault();
            newIndex = items.length - 1;
            break;
        }

        if (newIndex !== currentIndex) {
          currentIndex = newIndex;
          items[currentIndex].focus();
        }
      });

      // Track current focused item
      items.forEach((item, index) => {
        item.addEventListener('focus', () => {
          currentIndex = index;
        });
      });
    });
  }

  /**
   * Setup escape key handling
   */
  setupEscapeKeyHandling() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        // Close modals, overlays, dropdowns, etc.
        const activeModal = document.querySelector('.modal.active, [data-modal].active');
        const activeOverlay = document.querySelector('.overlay.active, [data-overlay].active');
        const activeDropdown = document.querySelector('.dropdown.active, [data-dropdown].active');

        if (activeModal) {
          this.closeElement(activeModal);
        } else if (activeOverlay) {
          this.closeElement(activeOverlay);
        } else if (activeDropdown) {
          this.closeElement(activeDropdown);
        }
      }
    });
  }

  /**
   * Close element and manage focus
   */
  closeElement(element) {
    // Hide element
    element.classList.remove('active');
    element.style.display = 'none';
    element.hidden = true;

    // Trigger close event
    element.dispatchEvent(new CustomEvent('close'));

    // Return focus to trigger element if available
    const triggerId = element.dataset.triggeredBy;
    if (triggerId) {
      const trigger = document.getElementById(triggerId);
      if (trigger) {
        trigger.focus();
      }
    }
  }

  /**
   * Setup activation keys (Enter/Space) for custom interactive elements
   */
  setupActivationKeys() {
    const customInteractive = document.querySelectorAll('[role="button"], [data-clickable]');
    
    customInteractive.forEach(element => {
      if (element.tagName === 'BUTTON' || element.tagName === 'A') return;

      element.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          element.click();
        }
      });

      // Ensure element is focusable
      if (!element.hasAttribute('tabindex')) {
        element.tabIndex = 0;
      }
    });
  }

  /**
   * Setup keyboard navigation hints
   */
  setupKeyboardHints() {
    let hintTimeout;
    let hintElement;

    const showHint = (message) => {
      if (hintElement) {
        hintElement.remove();
      }

      hintElement = document.createElement('div');
      hintElement.className = 'keyboard-nav-hint';
      hintElement.textContent = message;
      document.body.appendChild(hintElement);

      // Show hint
      requestAnimationFrame(() => {
        hintElement.classList.add('show');
      });

      // Auto-hide after 3 seconds
      clearTimeout(hintTimeout);
      hintTimeout = setTimeout(() => {
        if (hintElement) {
          hintElement.classList.remove('show');
          setTimeout(() => {
            if (hintElement) {
              hintElement.remove();
              hintElement = null;
            }
          }, 300);
        }
      }, 3000);
    };

    // Show hints for common keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'k':
            showHint('Press / to search');
            break;
          case '/':
            showHint('Use Tab to navigate, Enter to select');
            break;
        }
      } else if (e.key === 'Tab' && !e.shiftKey) {
        // First tab shows navigation hint
        if (!sessionStorage.getItem('keyboard-nav-hint-shown')) {
          showHint('Use Tab to navigate, Shift+Tab to go back');
          sessionStorage.setItem('keyboard-nav-hint-shown', 'true');
        }
      }
    });
  }

  /**
   * Setup skip links for better navigation
   */
  setupSkipLinks() {
    // Auto-create skip links for common landmarks
    const landmarks = [
      { selector: 'main, [role="main"]', text: 'Skip to main content' },
      { selector: 'nav, [role="navigation"]', text: 'Skip to navigation' },
      { selector: 'aside, [role="complementary"]', text: 'Skip to sidebar' },
      { selector: 'footer, [role="contentinfo"]', text: 'Skip to footer' }
    ];

    const skipLinksContainer = document.createElement('div');
    skipLinksContainer.className = 'skip-links';
    skipLinksContainer.setAttribute('aria-label', 'Skip links');

    landmarks.forEach(landmark => {
      const target = document.querySelector(landmark.selector);
      if (target) {
        const skipLink = this.createSkipLink(landmark.text, target);
        skipLinksContainer.appendChild(skipLink);
        this.skipLinks.push(skipLink);
      }
    });

    // Insert skip links at the beginning of the document
    if (skipLinksContainer.children.length > 0) {
      document.body.insertBefore(skipLinksContainer, document.body.firstChild);
    }
  }

  /**
   * Create individual skip link
   */
  createSkipLink(text, target) {
    const skipLink = document.createElement('a');
    skipLink.href = `#${target.id || this.generateId(target)}`;
    skipLink.className = 'skip-link';
    skipLink.textContent = text;

    // Ensure target has an ID
    if (!target.id) {
      target.id = this.generateId(target);
    }

    // Make target focusable if it isn't already
    if (!target.hasAttribute('tabindex')) {
      target.tabIndex = -1;
    }

    skipLink.addEventListener('click', (e) => {
      e.preventDefault();
      target.focus();
      target.scrollIntoView({ behavior: 'smooth' });
    });

    return skipLink;
  }

  /**
   * Generate unique ID for element
   */
  generateId(element) {
    const tagName = element.tagName.toLowerCase();
    const existingIds = Array.from(document.querySelectorAll('[id]')).map(el => el.id);
    let counter = 1;
    let id = `${tagName}-${counter}`;
    
    while (existingIds.includes(id)) {
      counter++;
      id = `${tagName}-${counter}`;
    }
    
    return id;
  }

  /**
   * Announce content changes to screen readers
   */
  announceToScreenReader(message, priority = 'polite') {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', priority);
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.style.cssText = `
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    `;

    document.body.appendChild(announcement);

    // Add message after a brief delay to ensure it's announced
    setTimeout(() => {
      announcement.textContent = message;
    }, 100);

    // Remove after announcement
    setTimeout(() => {
      announcement.remove();
    }, 2000);
  }

  /**
   * Manage focus for dynamic content changes
   */
  manageFocusForDynamicContent(container) {
    // When new content is added, check if focus needs to be managed
    const observer = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          mutation.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              // If this is a modal or overlay being added
              if (node.matches('[data-modal], .modal, [role="dialog"]')) {
                this.createFocusTrap(node);
              }
              
              // If this contains focusable elements, enhance them
              const focusableElements = this.getFocusableElements(node);
              if (focusableElements.length > 0) {
                this.enhanceNewFocusableElements(focusableElements);
              }
            }
          });
        }
      });
    });

    observer.observe(container, {
      childList: true,
      subtree: true
    });
  }

  /**
   * Enhance newly added focusable elements
   */
  enhanceNewFocusableElements(elements) {
    elements.forEach(element => {
      // Add to keyboard navigation if it's part of a group
      const group = element.closest('[data-keyboard-nav="group"]');
      if (group) {
        element.setAttribute('data-keyboard-nav', 'item');
      }

      // Add activation keys for custom interactive elements
      if (element.hasAttribute('role') && element.getAttribute('role') === 'button') {
        this.setupActivationKeys();
      }
    });
  }

  /**
   * Clean up focus management
   */
  cleanup() {
    // Deactivate all focus traps
    this.focusTraps.forEach(trap => {
      this.deactivateFocusTrap(trap);
    });
    this.focusTraps.clear();

    // Remove skip links
    this.skipLinks.forEach(link => {
      if (link.parentNode) {
        link.parentNode.remove();
      }
    });
    this.skipLinks = [];

    // Clear keyboard nav elements
    this.keyboardNavElements.clear();
  }
}

export default FocusManagement;