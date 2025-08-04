/**
 * Touch Interactions
 * 
 * Mobile-specific touch interactions and gestures
 */

class TouchInteractions {
  constructor(options = {}) {
    this.options = options;
    this.activeGestures = new Map();
    this.ripples = new Set();
  }

  /**
   * Add ripple effect to element
   */
  addRippleEffect(element) {
    element.classList.add('touch-ripple');
    
    // Handle touch events
    element.addEventListener('touchstart', (e) => {
      this.createRipple(element, e);
    });

    element.addEventListener('mousedown', (e) => {
      // Also support mouse for testing on desktop
      this.createRipple(element, e);
    });
  }

  /**
   * Create ripple animation
   */
  createRipple(element, event) {
    // Remove existing ripples
    this.clearRipples(element);

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    
    let clientX, clientY;
    
    if (event.touches && event.touches[0]) {
      clientX = event.touches[0].clientX;
      clientY = event.touches[0].clientY;
    } else {
      clientX = event.clientX;
      clientY = event.clientY;
    }
    
    const x = clientX - rect.left - size / 2;
    const y = clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.className = 'ripple-effect';
    ripple.style.cssText = `
      position: absolute;
      left: ${x}px;
      top: ${y}px;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.3);
      transform: scale(0);
      animation: rippleAnimation 0.6s ease-out;
      pointer-events: none;
      z-index: 1;
    `;

    // Ensure element has relative positioning
    if (getComputedStyle(element).position === 'static') {
      element.style.position = 'relative';
    }
    element.style.overflow = 'hidden';

    element.appendChild(ripple);
    this.ripples.add(ripple);

    // Remove ripple after animation
    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.remove();
      }
      this.ripples.delete(ripple);
    }, 600);

    // Add ripple CSS if not present
    this.addRippleStyles();
  }

  /**
   * Clear existing ripples from element
   */
  clearRipples(element) {
    const existingRipples = element.querySelectorAll('.ripple-effect');
    existingRipples.forEach(ripple => {
      ripple.remove();
      this.ripples.delete(ripple);
    });
  }

  /**
   * Add ripple CSS styles
   */
  addRippleStyles() {
    if (document.getElementById('ripple-styles')) return;

    const styles = document.createElement('style');
    styles.id = 'ripple-styles';
    styles.textContent = `
      @keyframes rippleAnimation {
        to {
          transform: scale(1);
          opacity: 0;
        }
      }
      
      .touch-ripple {
        position: relative;
        overflow: hidden;
        transition: background-color 0.2s ease;
      }
      
      .touch-ripple:active {
        background-color: rgba(0, 0, 0, 0.05);
      }
    `;
    document.head.appendChild(styles);
  }

  /**
   * Add swipe gesture to element
   */
  addSwipeGesture(element) {
    const swipeConfig = {
      threshold: 50, // Minimum distance for swipe
      allowedTime: 300, // Maximum time for swipe
      restraint: 100, // Maximum perpendicular distance
      ...this.parseSwipeConfig(element.dataset.swipe)
    };

    let startX, startY, startTime;
    let tracking = false;

    element.addEventListener('touchstart', (e) => {
      const touch = e.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      startTime = Date.now();
      tracking = true;
    });

    element.addEventListener('touchmove', (e) => {
      if (!tracking) return;
      
      // Prevent scrolling during swipe
      if (this.shouldPreventScroll(e, startX, startY)) {
        e.preventDefault();
      }
    });

    element.addEventListener('touchend', (e) => {
      if (!tracking) return;
      
      const touch = e.changedTouches[0];
      const endX = touch.clientX;
      const endY = touch.clientY;
      const endTime = Date.now();
      
      tracking = false;
      
      const swipeResult = this.detectSwipe(
        { x: startX, y: startY, time: startTime },
        { x: endX, y: endY, time: endTime },
        swipeConfig
      );

      if (swipeResult) {
        this.handleSwipe(element, swipeResult);
      }
    });
  }

  /**
   * Parse swipe configuration from data attribute
   */
  parseSwipeConfig(configString) {
    if (!configString) return {};
    
    try {
      return JSON.parse(configString);
    } catch {
      // Handle simple string format like "left,right"
      const directions = configString.split(',').map(d => d.trim());
      return { directions };
    }
  }

  /**
   * Determine if scrolling should be prevented
   */
  shouldPreventScroll(event, startX, startY) {
    const touch = event.touches[0];
    const deltaX = Math.abs(touch.clientX - startX);
    const deltaY = Math.abs(touch.clientY - startY);
    
    // Prevent scroll if horizontal movement is greater than vertical
    return deltaX > deltaY;
  }

  /**
   * Detect swipe direction and validate
   */
  detectSwipe(start, end, config) {
    const distX = end.x - start.x;
    const distY = end.y - start.y;
    const elapsedTime = end.time - start.time;
    
    // Check time constraint
    if (elapsedTime > config.allowedTime) return null;
    
    // Check minimum distance
    const distance = Math.sqrt(distX * distX + distY * distY);
    if (distance < config.threshold) return null;
    
    // Determine primary direction
    let direction;
    if (Math.abs(distX) >= Math.abs(distY)) {
      // Horizontal swipe
      if (Math.abs(distY) > config.restraint) return null;
      direction = distX > 0 ? 'right' : 'left';
    } else {
      // Vertical swipe
      if (Math.abs(distX) > config.restraint) return null;
      direction = distY > 0 ? 'down' : 'up';
    }

    // Check if direction is allowed
    if (config.directions && !config.directions.includes(direction)) {
      return null;
    }

    return {
      direction,
      distance,
      velocity: distance / elapsedTime,
      deltaX: distX,
      deltaY: distY
    };
  }

  /**
   * Handle detected swipe
   */
  handleSwipe(element, swipeData) {
    // Add visual feedback
    this.addSwipeFeedback(element, swipeData.direction);
    
    // Dispatch custom event
    const event = new CustomEvent('swipe', {
      detail: swipeData
    });
    element.dispatchEvent(event);

    // Handle specific swipe actions based on element type
    this.handleSwipeAction(element, swipeData);
  }

  /**
   * Add visual feedback for swipe
   */
  addSwipeFeedback(element, direction) {
    element.classList.add(`swipe-${direction}`);
    
    // Remove feedback class after animation
    setTimeout(() => {
      element.classList.remove(`swipe-${direction}`);
    }, 300);

    // Add swipe feedback styles if not present
    this.addSwipeFeedbackStyles();
  }

  /**
   * Add swipe feedback CSS styles
   */
  addSwipeFeedbackStyles() {
    if (document.getElementById('swipe-feedback-styles')) return;

    const styles = document.createElement('style');
    styles.id = 'swipe-feedback-styles';
    styles.textContent = `
      .swipe-left {
        animation: swipeLeftFeedback 0.3s ease-out;
      }
      
      .swipe-right {
        animation: swipeRightFeedback 0.3s ease-out;
      }
      
      .swipe-up {
        animation: swipeUpFeedback 0.3s ease-out;
      }
      
      .swipe-down {
        animation: swipeDownFeedback 0.3s ease-out;
      }
      
      @keyframes swipeLeftFeedback {
        0% { transform: translateX(0); }
        50% { transform: translateX(-10px); }
        100% { transform: translateX(0); }
      }
      
      @keyframes swipeRightFeedback {
        0% { transform: translateX(0); }
        50% { transform: translateX(10px); }
        100% { transform: translateX(0); }
      }
      
      @keyframes swipeUpFeedback {
        0% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
        100% { transform: translateY(0); }
      }
      
      @keyframes swipeDownFeedback {
        0% { transform: translateY(0); }
        50% { transform: translateY(10px); }
        100% { transform: translateY(0); }
      }
    `;
    document.head.appendChild(styles);
  }

  /**
   * Handle specific swipe actions
   */
  handleSwipeAction(element, swipeData) {
    const actionType = element.dataset.swipeAction;
    
    switch (actionType) {
      case 'dismiss':
        this.handleSwipeDismiss(element, swipeData);
        break;
      case 'navigate':
        this.handleSwipeNavigate(element, swipeData);
        break;
      case 'reveal':
        this.handleSwipeReveal(element, swipeData);
        break;
      case 'carousel':
        this.handleSwipeCarousel(element, swipeData);
        break;
    }
  }

  /**
   * Handle swipe to dismiss
   */
  handleSwipeDismiss(element, swipeData) {
    if (swipeData.direction === 'left' || swipeData.direction === 'right') {
      element.style.transform = `translateX(${swipeData.direction === 'left' ? '-' : ''}100%)`;
      element.style.opacity = '0';
      element.style.transition = 'all 0.3s ease-out';
      
      setTimeout(() => {
        element.remove();
      }, 300);
    }
  }

  /**
   * Handle swipe navigation
   */
  handleSwipeNavigate(element, swipeData) {
    const targetUrl = element.dataset[`swipe${swipeData.direction.charAt(0).toUpperCase() + swipeData.direction.slice(1)}`];
    
    if (targetUrl) {
      // Add page transition effect
      document.body.style.transform = `translateX(${swipeData.direction === 'left' ? '100%' : '-100%'})`;
      document.body.style.transition = 'transform 0.3s ease-out';
      
      setTimeout(() => {
        window.location.href = targetUrl;
      }, 300);
    }
  }

  /**
   * Handle swipe to reveal actions
   */
  handleSwipeReveal(element, swipeData) {
    const actions = element.querySelector('.swipe-actions');
    if (!actions) return;

    if (swipeData.direction === 'left') {
      actions.style.transform = 'translateX(0)';
      actions.style.opacity = '1';
    } else if (swipeData.direction === 'right') {
      actions.style.transform = 'translateX(100%)';
      actions.style.opacity = '0';
    }
  }

  /**
   * Handle carousel swipe
   */
  handleSwipeCarousel(element, swipeData) {
    const carousel = element.closest('.carousel') || element;
    const currentIndex = parseInt(carousel.dataset.currentIndex) || 0;
    const totalItems = carousel.querySelectorAll('.carousel-item').length;
    
    let newIndex = currentIndex;
    
    if (swipeData.direction === 'left' && currentIndex < totalItems - 1) {
      newIndex = currentIndex + 1;
    } else if (swipeData.direction === 'right' && currentIndex > 0) {
      newIndex = currentIndex - 1;
    }
    
    if (newIndex !== currentIndex) {
      this.animateCarousel(carousel, newIndex);
    }
  }

  /**
   * Animate carousel to new index
   */
  animateCarousel(carousel, newIndex) {
    const items = carousel.querySelectorAll('.carousel-item');
    const itemWidth = items[0].offsetWidth;
    const container = carousel.querySelector('.carousel-container');
    
    if (container) {
      container.style.transform = `translateX(-${newIndex * itemWidth}px)`;
      carousel.dataset.currentIndex = newIndex;
      
      // Update indicators if present
      const indicators = carousel.querySelectorAll('.carousel-indicator');
      indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === newIndex);
      });
    }
  }

  /**
   * Add pull-to-refresh functionality
   */
  addPullToRefresh(container, callback) {
    let startY = 0;
    let currentY = 0;
    let pulling = false;
    let threshold = 100;
    
    const refreshIndicator = this.createRefreshIndicator();
    container.insertBefore(refreshIndicator, container.firstChild);

    container.addEventListener('touchstart', (e) => {
      if (container.scrollTop === 0) {
        startY = e.touches[0].clientY;
        pulling = true;
      }
    });

    container.addEventListener('touchmove', (e) => {
      if (!pulling) return;
      
      currentY = e.touches[0].clientY;
      const deltaY = currentY - startY;
      
      if (deltaY > 0) {
        e.preventDefault();
        const pullDistance = Math.min(deltaY, threshold * 1.5);
        const progress = pullDistance / threshold;
        
        refreshIndicator.style.transform = `translateY(${pullDistance}px)`;
        refreshIndicator.style.opacity = Math.min(progress, 1);
        
        if (pullDistance >= threshold) {
          refreshIndicator.classList.add('ready');
        } else {
          refreshIndicator.classList.remove('ready');
        }
      }
    });

    container.addEventListener('touchend', () => {
      if (!pulling) return;
      
      const deltaY = currentY - startY;
      pulling = false;
      
      if (deltaY >= threshold) {
        // Trigger refresh
        refreshIndicator.classList.add('refreshing');
        refreshIndicator.style.transform = `translateY(${threshold}px)`;
        
        if (callback) {
          callback().finally(() => {
            // Hide refresh indicator
            refreshIndicator.style.transform = 'translateY(-100%)';
            refreshIndicator.style.opacity = '0';
            refreshIndicator.classList.remove('refreshing', 'ready');
            
            setTimeout(() => {
              refreshIndicator.style.transform = 'translateY(0)';
            }, 300);
          });
        }
      } else {
        // Reset indicator
        refreshIndicator.style.transform = 'translateY(0)';
        refreshIndicator.style.opacity = '0';
        refreshIndicator.classList.remove('ready');
      }
    });
  }

  /**
   * Create pull-to-refresh indicator
   */
  createRefreshIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'pull-refresh-indicator';
    indicator.innerHTML = `
      <div class="refresh-icon">
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
        </svg>
      </div>
      <div class="refresh-text">Pull to refresh</div>
    `;
    
    indicator.style.cssText = `
      position: absolute;
      top: -60px;
      left: 0;
      right: 0;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      color: #6b7280;
      font-size: 14px;
      opacity: 0;
      transition: all 0.3s ease;
      z-index: 10;
    `;

    // Add refresh indicator styles
    this.addRefreshIndicatorStyles();

    return indicator;
  }

  /**
   * Add refresh indicator CSS styles
   */
  addRefreshIndicatorStyles() {
    if (document.getElementById('refresh-indicator-styles')) return;

    const styles = document.createElement('style');
    styles.id = 'refresh-indicator-styles';
    styles.textContent = `
      .pull-refresh-indicator.ready .refresh-text {
        content: 'Release to refresh';
      }
      
      .pull-refresh-indicator.ready .refresh-icon svg {
        animation: refreshIconSpin 1s linear infinite;
      }
      
      .pull-refresh-indicator.refreshing .refresh-icon svg {
        animation: refreshIconSpin 1s linear infinite;
      }
      
      @keyframes refreshIconSpin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(styles);
  }

  /**
   * Add long press gesture
   */
  addLongPress(element, callback, duration = 500) {
    let pressTimer = null;
    let startPosition = null;
    
    const startPress = (e) => {
      if (e.touches) {
        startPosition = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY
        };
      }
      
      pressTimer = setTimeout(() => {
        callback(e);
        element.classList.add('long-pressed');
        
        // Add haptic feedback if available
        if (navigator.vibrate) {
          navigator.vibrate(50);
        }
      }, duration);
    };
    
    const endPress = () => {
      if (pressTimer) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }
      element.classList.remove('long-pressed');
    };
    
    const movePress = (e) => {
      if (!startPosition || !pressTimer) return;
      
      const currentPosition = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY
      };
      
      const distance = Math.sqrt(
        Math.pow(currentPosition.x - startPosition.x, 2) +
        Math.pow(currentPosition.y - startPosition.y, 2)
      );
      
      // Cancel long press if finger moves too much
      if (distance > 10) {
        endPress();
      }
    };

    element.addEventListener('touchstart', startPress);
    element.addEventListener('touchend', endPress);
    element.addEventListener('touchcancel', endPress);
    element.addEventListener('touchmove', movePress);
    
    // Also support mouse events for testing
    element.addEventListener('mousedown', startPress);
    element.addEventListener('mouseup', endPress);
    element.addEventListener('mouseleave', endPress);
  }

  /**
   * Clean up touch interactions
   */
  cleanup() {
    // Clear all active ripples
    this.ripples.forEach(ripple => {
      if (ripple.parentNode) {
        ripple.remove();
      }
    });
    this.ripples.clear();
    
    // Clear active gestures
    this.activeGestures.clear();
  }
}

export default TouchInteractions;