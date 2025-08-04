/**
 * Micro Elements
 * 
 * Small UI elements and details that enhance the user experience
 */

class MicroElements {
  constructor(options = {}) {
    this.options = options;
    this.loadedImages = new Set();
    this.badges = new Map();
  }

  /**
   * Setup lazy loading for images with smooth transitions
   */
  setupLazyImage(img) {
    // Create placeholder
    this.createImagePlaceholder(img);

    // Setup intersection observer for lazy loading
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.loadImage(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '50px'
    });

    observer.observe(img);
  }

  /**
   * Create image placeholder with skeleton loading effect
   */
  createImagePlaceholder(img) {
    const wrapper = document.createElement('div');
    wrapper.className = 'image-placeholder';
    wrapper.style.cssText = `
      position: relative;
      overflow: hidden;
      background: #f0f0f0;
      display: inline-block;
      width: ${img.width || '100%'};
      height: ${img.height || '200px'};
    `;

    // Create skeleton loader
    const skeleton = document.createElement('div');
    skeleton.className = 'skeleton-loading';
    skeleton.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
    `;

    wrapper.appendChild(skeleton);
    
    // Insert wrapper before image
    img.parentNode.insertBefore(wrapper, img);
    wrapper.appendChild(img);

    // Hide image initially
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.5s ease';
  }

  /**
   * Load image with smooth transition
   */
  loadImage(img) {
    if (this.loadedImages.has(img)) return;

    const wrapper = img.parentElement;
    const actualSrc = img.dataset.lazy || img.dataset.src;

    if (!actualSrc) return;

    // Create new image to preload
    const tempImg = new Image();
    
    tempImg.onload = () => {
      // Update actual image
      img.src = actualSrc;
      img.style.opacity = '1';
      
      // Remove skeleton loader
      const skeleton = wrapper.querySelector('.skeleton-loading');
      if (skeleton) {
        skeleton.style.opacity = '0';
        setTimeout(() => skeleton.remove(), 500);
      }

      this.loadedImages.add(img);
      
      // Dispatch loaded event
      img.dispatchEvent(new CustomEvent('imageLoaded'));
    };

    tempImg.onerror = () => {
      // Handle error state
      this.handleImageError(img, wrapper);
    };

    tempImg.src = actualSrc;
  }

  /**
   * Handle image loading error
   */
  handleImageError(img, wrapper) {
    const errorElement = document.createElement('div');
    errorElement.className = 'image-error';
    errorElement.innerHTML = `
      <div style="
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100%;
        color: #6b7280;
        font-size: 14px;
      ">
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
        </svg>
        <span style="margin-left: 8px;">Image not available</span>
      </div>
    `;

    const skeleton = wrapper.querySelector('.skeleton-loading');
    if (skeleton) skeleton.remove();
    
    wrapper.appendChild(errorElement);
  }

  /**
   * Setup content loading animation
   */
  setupContentLoading(section) {
    const loadingType = section.dataset.loading || 'skeleton';
    
    if (loadingType === 'skeleton') {
      this.createSkeletonContent(section);
    } else if (loadingType === 'spinner') {
      this.createSpinnerLoading(section);
    } else if (loadingType === 'dots') {
      this.createDotsLoading(section);
    }

    // Auto-remove loading after specified time or when content is ready
    const duration = parseInt(section.dataset.loadingDuration) || 2000;
    setTimeout(() => {
      this.removeContentLoading(section);
    }, duration);
  }

  /**
   * Create skeleton content placeholder
   */
  createSkeletonContent(section) {
    const skeletonHTML = `
      <div class="skeleton-content">
        <div class="skeleton-line" style="width: 80%; height: 20px; margin-bottom: 12px;"></div>
        <div class="skeleton-line" style="width: 60%; height: 16px; margin-bottom: 8px;"></div>
        <div class="skeleton-line" style="width: 90%; height: 16px; margin-bottom: 8px;"></div>
        <div class="skeleton-line" style="width: 70%; height: 16px;"></div>
      </div>
    `;

    section.innerHTML = skeletonHTML;

    // Add skeleton styles
    if (!document.getElementById('skeleton-content-styles')) {
      const styles = document.createElement('style');
      styles.id = 'skeleton-content-styles';
      styles.textContent = `
        .skeleton-content {
          padding: 20px;
        }
        .skeleton-line {
          background: #f0f0f0;
          border-radius: 4px;
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: skeletonLoading 1.5s infinite;
        }
      `;
      document.head.appendChild(styles);
    }
  }

  /**
   * Create spinner loading
   */
  createSpinnerLoading(section) {
    section.innerHTML = `
      <div class="spinner-loading" style="
        display: flex;
        justify-content: center;
        align-items: center;
        height: 200px;
      ">
        <div class="spinner" style="
          width: 40px;
          height: 40px;
          border: 4px solid #e0e0e0;
          border-top: 4px solid #3b82f6;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        "></div>
      </div>
    `;

    // Add spinner styles
    if (!document.getElementById('spinner-styles')) {
      const styles = document.createElement('style');
      styles.id = 'spinner-styles';
      styles.textContent = `
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `;
      document.head.appendChild(styles);
    }
  }

  /**
   * Create dots loading animation
   */
  createDotsLoading(section) {
    section.innerHTML = `
      <div class="dots-loading" style="
        display: flex;
        justify-content: center;
        align-items: center;
        height: 200px;
      ">
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
      </div>
    `;

    // Add dots styles
    if (!document.getElementById('dots-loading-styles')) {
      const styles = document.createElement('style');
      styles.id = 'dots-loading-styles';
      styles.textContent = `
        .dots-loading .dot {
          width: 12px;
          height: 12px;
          background: #3b82f6;
          border-radius: 50%;
          margin: 0 4px;
          animation: dotPulse 1.4s infinite ease-in-out;
        }
        .dots-loading .dot:nth-child(1) { animation-delay: -0.32s; }
        .dots-loading .dot:nth-child(2) { animation-delay: -0.16s; }
        @keyframes dotPulse {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
      `;
      document.head.appendChild(styles);
    }
  }

  /**
   * Remove content loading animation
   */
  removeContentLoading(section) {
    const loadingElement = section.querySelector('.skeleton-content, .spinner-loading, .dots-loading');
    if (loadingElement) {
      loadingElement.style.opacity = '0';
      loadingElement.style.transition = 'opacity 0.5s ease';
      
      setTimeout(() => {
        // Replace with actual content or remove loading
        const actualContent = section.dataset.content;
        if (actualContent) {
          section.innerHTML = actualContent;
        } else {
          loadingElement.remove();
        }
        
        // Trigger content loaded event
        section.dispatchEvent(new CustomEvent('contentLoaded'));
      }, 500);
    }
  }

  /**
   * Create animated badge
   */
  createBadge(container, options = {}) {
    const {
      text = 'New',
      type = 'primary',
      position = 'top-right',
      pulse = false,
      count = null
    } = options;

    const badge = document.createElement('div');
    badge.className = `ui-badge badge-${type} badge-${position}`;
    
    if (pulse) {
      badge.classList.add('badge-animate');
    }

    badge.textContent = count !== null ? count : text;
    badge.style.cssText = `
      position: absolute;
      z-index: 10;
      font-size: 12px;
      font-weight: bold;
      padding: 4px 8px;
      border-radius: 12px;
      transform: scale(0);
      animation: badgeAppear 0.3s ease-out forwards;
    `;

    // Position the badge
    this.positionBadge(badge, position);
    
    // Apply type styling
    this.applyBadgeTypeStyles(badge, type);

    container.style.position = 'relative';
    container.appendChild(badge);

    // Store badge reference
    this.badges.set(badge, { container, options });

    // Add badge styles if not present
    this.addBadgeStyles();

    return badge;
  }

  /**
   * Position badge on container
   */
  positionBadge(badge, position) {
    const positions = {
      'top-right': { top: '-8px', right: '-8px' },
      'top-left': { top: '-8px', left: '-8px' },
      'bottom-right': { bottom: '-8px', right: '-8px' },
      'bottom-left': { bottom: '-8px', left: '-8px' },
      'center': { top: '50%', left: '50%', transform: 'translate(-50%, -50%) scale(0)' }
    };

    const pos = positions[position] || positions['top-right'];
    Object.assign(badge.style, pos);
  }

  /**
   * Apply badge type styles
   */
  applyBadgeTypeStyles(badge, type) {
    const typeStyles = {
      primary: { background: '#3b82f6', color: 'white' },
      success: { background: '#10b981', color: 'white' },
      warning: { background: '#f59e0b', color: 'white' },
      error: { background: '#ef4444', color: 'white' },
      info: { background: '#06b6d4', color: 'white' },
      secondary: { background: '#6b7280', color: 'white' }
    };

    const styles = typeStyles[type] || typeStyles.primary;
    Object.assign(badge.style, styles);
  }

  /**
   * Update badge count with animation
   */
  updateBadgeCount(badge, newCount) {
    if (newCount === 0) {
      this.hideBadge(badge);
      return;
    }

    // Animate count change
    badge.style.animation = 'badgeUpdate 0.3s ease-out';
    setTimeout(() => {
      badge.textContent = newCount;
      badge.style.animation = '';
    }, 150);
  }

  /**
   * Hide badge with animation
   */
  hideBadge(badge) {
    badge.style.animation = 'badgeDisappear 0.3s ease-in forwards';
    setTimeout(() => {
      badge.remove();
      this.badges.delete(badge);
    }, 300);
  }

  /**
   * Add badge CSS styles
   */
  addBadgeStyles() {
    if (document.getElementById('badge-styles')) return;

    const styles = document.createElement('style');
    styles.id = 'badge-styles';
    styles.textContent = `
      @keyframes badgeAppear {
        0% { transform: scale(0); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
      }
      
      @keyframes badgeDisappear {
        0% { transform: scale(1); }
        100% { transform: scale(0); }
      }
      
      @keyframes badgeUpdate {
        0% { transform: scale(1); }
        50% { transform: scale(1.3); }
        100% { transform: scale(1); }
      }
    `;
    document.head.appendChild(styles);
  }

  /**
   * Create contextual icon with animation
   */
  createIcon(container, iconName, options = {}) {
    const {
      size = 24,
      color = 'currentColor',
      animation = 'fadeIn',
      position = 'before'
    } = options;

    const icon = document.createElement('span');
    icon.className = `ui-icon icon-${iconName}`;
    icon.innerHTML = this.getIconSVG(iconName, size, color);
    icon.style.cssText = `
      display: inline-flex;
      align-items: center;
      margin: ${position === 'before' ? '0 8px 0 0' : '0 0 0 8px'};
    `;

    // Apply animation
    if (animation) {
      icon.style.opacity = '0';
      icon.style.transform = 'scale(0.8)';
      icon.style.transition = 'all 0.3s ease';
      
      requestAnimationFrame(() => {
        icon.style.opacity = '1';
        icon.style.transform = 'scale(1)';
      });
    }

    if (position === 'before') {
      container.insertBefore(icon, container.firstChild);
    } else {
      container.appendChild(icon);
    }

    return icon;
  }

  /**
   * Get SVG icon markup
   */
  getIconSVG(iconName, size, color) {
    const icons = {
      check: `<svg width="${size}" height="${size}" fill="${color}" viewBox="0 0 24 24">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
      </svg>`,
      error: `<svg width="${size}" height="${size}" fill="${color}" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>`,
      warning: `<svg width="${size}" height="${size}" fill="${color}" viewBox="0 0 24 24">
        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
      </svg>`,
      info: `<svg width="${size}" height="${size}" fill="${color}" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
      </svg>`,
      loading: `<svg width="${size}" height="${size}" fill="${color}" viewBox="0 0 24 24">
        <path d="M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z">
          <animateTransform attributeName="transform" attributeType="XML" type="rotate" dur="1s" from="0 12 12" to="360 12 12" repeatCount="indefinite"/>
        </path>
      </svg>`,
      arrow: `<svg width="${size}" height="${size}" fill="${color}" viewBox="0 0 24 24">
        <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
      </svg>`
    };

    return icons[iconName] || icons.info;
  }

  /**
   * Create hover card with smooth transitions
   */
  createHoverCard(trigger, content, options = {}) {
    const {
      position = 'bottom',
      delay = 300,
      maxWidth = 300
    } = options;

    const card = document.createElement('div');
    card.className = 'hover-card';
    card.innerHTML = content;
    card.style.cssText = `
      position: absolute;
      z-index: 1000;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 16px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      max-width: ${maxWidth}px;
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.3s ease;
      pointer-events: none;
    `;

    document.body.appendChild(card);

    let showTimeout, hideTimeout;

    trigger.addEventListener('mouseenter', () => {
      clearTimeout(hideTimeout);
      showTimeout = setTimeout(() => {
        this.positionHoverCard(card, trigger, position);
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        card.style.pointerEvents = 'auto';
      }, delay);
    });

    trigger.addEventListener('mouseleave', () => {
      clearTimeout(showTimeout);
      hideTimeout = setTimeout(() => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
        card.style.pointerEvents = 'none';
      }, 100);
    });

    return card;
  }

  /**
   * Position hover card relative to trigger
   */
  positionHoverCard(card, trigger, position) {
    const triggerRect = trigger.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    let left, top;

    switch (position) {
      case 'top':
        left = triggerRect.left + (triggerRect.width - cardRect.width) / 2;
        top = triggerRect.top - cardRect.height - 10;
        break;
      case 'bottom':
        left = triggerRect.left + (triggerRect.width - cardRect.width) / 2;
        top = triggerRect.bottom + 10;
        break;
      case 'left':
        left = triggerRect.left - cardRect.width - 10;
        top = triggerRect.top + (triggerRect.height - cardRect.height) / 2;
        break;
      case 'right':
        left = triggerRect.right + 10;
        top = triggerRect.top + (triggerRect.height - cardRect.height) / 2;
        break;
    }

    // Keep card within viewport
    left = Math.max(10, Math.min(left, window.innerWidth - cardRect.width - 10));
    top = Math.max(10, Math.min(top, window.innerHeight - cardRect.height - 10));

    card.style.left = `${left}px`;
    card.style.top = `${top}px`;
  }

  /**
   * Create notification with auto-dismiss
   */
  createNotification(options = {}) {
    const {
      message = 'Notification',
      type = 'info',
      duration = 5000,
      position = 'top-right',
      actions = []
    } = options;

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const actionsHTML = actions.map(action => 
      `<button class="notification-action" data-action="${action.action}">${action.label}</button>`
    ).join('');

    notification.innerHTML = `
      <div class="notification-content">
        <div class="notification-message">${message}</div>
        ${actionsHTML ? `<div class="notification-actions">${actionsHTML}</div>` : ''}
      </div>
      <button class="notification-close">×</button>
    `;

    notification.style.cssText = `
      position: fixed;
      z-index: 10000;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 16px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      max-width: 400px;
      transform: translateX(100%);
      transition: all 0.3s ease;
    `;

    // Position notification
    this.positionNotification(notification, position);
    
    // Apply type styling
    this.applyNotificationTypeStyles(notification, type);

    document.body.appendChild(notification);

    // Animate in
    requestAnimationFrame(() => {
      notification.style.transform = 'translateX(0)';
    });

    // Setup close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
      this.dismissNotification(notification);
    });

    // Setup action handlers
    const actionBtns = notification.querySelectorAll('.notification-action');
    actionBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const action = e.target.dataset.action;
        this.handleNotificationAction(action, notification);
      });
    });

    // Auto-dismiss
    if (duration > 0) {
      setTimeout(() => {
        this.dismissNotification(notification);
      }, duration);
    }

    return notification;
  }

  /**
   * Position notification based on specified position
   */
  positionNotification(notification, position) {
    const positions = {
      'top-right': { top: '20px', right: '20px' },
      'top-left': { top: '20px', left: '20px' },
      'bottom-right': { bottom: '20px', right: '20px' },
      'bottom-left': { bottom: '20px', left: '20px' },
      'top-center': { top: '20px', left: '50%', transform: 'translateX(-50%)' },
      'bottom-center': { bottom: '20px', left: '50%', transform: 'translateX(-50%)' }
    };

    const pos = positions[position] || positions['top-right'];
    Object.assign(notification.style, pos);
  }

  /**
   * Apply notification type styles
   */
  applyNotificationTypeStyles(notification, type) {
    const typeStyles = {
      success: { borderLeftColor: '#10b981', borderLeftWidth: '4px' },
      error: { borderLeftColor: '#ef4444', borderLeftWidth: '4px' },
      warning: { borderLeftColor: '#f59e0b', borderLeftWidth: '4px' },
      info: { borderLeftColor: '#06b6d4', borderLeftWidth: '4px' }
    };

    const styles = typeStyles[type];
    if (styles) {
      Object.assign(notification.style, styles);
    }
  }

  /**
   * Dismiss notification with animation
   */
  dismissNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    notification.style.opacity = '0';
    
    setTimeout(() => {
      notification.remove();
    }, 300);
  }

  /**
   * Handle notification action
   */
  handleNotificationAction(action, notification) {
    // Dispatch custom event for action handling
    const event = new CustomEvent('notificationAction', {
      detail: { action, notification }
    });
    document.dispatchEvent(event);
    
    // Dismiss notification after action
    this.dismissNotification(notification);
  }
}

export default MicroElements;