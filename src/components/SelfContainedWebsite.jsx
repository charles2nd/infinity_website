import React, { useState, useEffect } from 'react';

/**
 * SelfContainedWebsite - Renders complete self-contained websites with internal routing
 * Handles navigation between pages within the same generated website
 */
const SelfContainedWebsite = ({ websiteData, onExploreAnother }) => {
  const [currentPage, setCurrentPage] = useState('/');
  const [formData, setFormData] = useState({});
  const [showSuccessMessage, setShowSuccessMessage] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [selectedServices, setSelectedServices] = useState([]);

  // Reset state when new website loads
  useEffect(() => {
    setCurrentPage('/');
    setFormData({});
    setShowSuccessMessage('');
    setCartItems([]);
    setSelectedServices([]);
  }, [websiteData.id]);

  if (!websiteData) {
    return (
      <div className="loading-website">
        <div className="loading-spinner"></div>
        <p>Loading website...</p>
      </div>
    );
  }

  const { homepage, pages, navigation, business, routing, forms, interactions } = websiteData;

  /**
   * Navigate to a specific page within the website
   */
  const navigateToPage = (slug) => {
    setCurrentPage(slug);
    setShowSuccessMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * Get current page data
   */
  const getCurrentPageData = () => {
    if (currentPage === '/') {
      return homepage;
    }
    return pages.find(page => page.slug === currentPage) || homepage;
  };

  /**
   * Handle form submission
   */
  const handleFormSubmit = async (formType, data) => {
    try {
      // Simulate form processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const formConfig = forms[formType];
      if (formConfig) {
        setShowSuccessMessage(formConfig.submission.successMessage);
        
        // Handle specific form actions
        if (formType === 'trial-signup') {
          // Simulate trial activation
          setTimeout(() => navigateToPage('/trial/welcome'), 2000);
        } else if (formType === 'reservation') {
          // Add to calendar simulation
          setTimeout(() => navigateToPage('/reservation/confirmation'), 2000);
        }
      }

      // Reset form
      setFormData({});
      
    } catch (error) {
      console.error('Form submission error:', error);
      setShowSuccessMessage('There was an error. Please try again.');
    }
  };

  /**
   * Handle shopping cart actions
   */
  const handleCartAction = (action, product) => {
    switch (action) {
      case 'add':
        setCartItems(prev => {
          const existing = prev.find(item => item.name === product.name);
          if (existing) {
            return prev.map(item => 
              item.name === product.name 
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
          }
          return [...prev, { ...product, quantity: 1 }];
        });
        setShowSuccessMessage(`${product.name} added to cart!`);
        break;
      case 'remove':
        setCartItems(prev => prev.filter(item => item.name !== product.name));
        break;
      case 'update':
        setCartItems(prev => 
          prev.map(item => 
            item.name === product.name 
              ? { ...item, quantity: product.quantity }
              : item
          )
        );
        break;
    }
  };

  /**
   * Render navigation bar
   */
  const renderNavigation = () => (
    <nav className="site-navigation">
      <div className="nav-container">
        <div className="nav-brand" onClick={() => navigateToPage('/')}>
          <h1>{business.name}</h1>
          {business.tagline && <span className="tagline">{business.tagline}</span>}
        </div>
        
        <div className="nav-links">
          {navigation.main.map((item) => (
            <button
              key={item.slug}
              className={`nav-link ${currentPage === item.slug ? 'active' : ''}`}
              onClick={() => navigateToPage(item.slug)}
            >
              {item.label}
            </button>
          ))}
          
          {/* Shopping cart indicator */}
          {cartItems.length > 0 && (
            <button className="cart-indicator" onClick={() => navigateToPage('/shop')}>
              🛒 ({cartItems.length})
            </button>
          )}
        </div>
      </div>
    </nav>
  );

  /**
   * Render success messages
   */
  const renderSuccessMessage = () => {
    if (!showSuccessMessage) return null;

    return (
      <div className="success-banner">
        <div className="success-content">
          <span className="success-icon">✅</span>
          <p>{showSuccessMessage}</p>
          <button 
            onClick={() => setShowSuccessMessage('')}
            className="close-button"
          >
            ×
          </button>
        </div>
      </div>
    );
  };

  /**
   * Render form component
   */
  const renderForm = (formConfig, formType) => {
    if (!formConfig || !formConfig.fields) return null;

    return (
      <form 
        className="website-form"
        onSubmit={(e) => {
          e.preventDefault();
          handleFormSubmit(formType, formData);
        }}
      >
        <div className="form-fields">
          {formConfig.fields.map((field) => (
            <div key={field.name} className="form-field">
              <label htmlFor={field.name}>
                {field.label}
                {field.required && <span className="required">*</span>}
              </label>
              
              {field.type === 'textarea' ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  required={field.required}
                  value={formData[field.name] || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    [field.name]: e.target.value
                  }))}
                  placeholder={field.placeholder}
                />
              ) : field.type === 'select' ? (
                <select
                  id={field.name}
                  name={field.name}
                  required={field.required}
                  value={formData[field.name] || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    [field.name]: e.target.value
                  }))}
                >
                  <option value="">Select {field.label}</option>
                  {field.options && field.options.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  id={field.name}
                  name={field.name}
                  required={field.required}
                  value={formData[field.name] || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    [field.name]: e.target.value
                  }))}
                  placeholder={field.placeholder}
                />
              )}
            </div>
          ))}
        </div>
        
        <button type="submit" className="form-submit">
          {formConfig.submitText || 'Submit'}
        </button>
        
        {formConfig.disclaimer && (
          <p className="form-disclaimer">{formConfig.disclaimer}</p>
        )}
      </form>
    );
  };

  /**
   * Render shopping cart
   */
  const renderShoppingCart = () => {
    if (cartItems.length === 0) {
      return <div className="empty-cart">Your cart is empty</div>;
    }

    const total = cartItems.reduce((sum, item) => {
      const price = parseFloat(item.price.replace('$', ''));
      return sum + (price * item.quantity);
    }, 0);

    return (
      <div className="shopping-cart">
        <h3>Shopping Cart</h3>
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.name} className="cart-item">
              <div className="item-info">
                <h4>{item.name}</h4>
                <p className="item-price">{item.price} each</p>
              </div>
              <div className="item-controls">
                <button 
                  onClick={() => handleCartAction('update', {...item, quantity: Math.max(1, item.quantity - 1)})}
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  onClick={() => handleCartAction('update', {...item, quantity: item.quantity + 1})}
                >
                  +
                </button>
                <button 
                  onClick={() => handleCartAction('remove', item)}
                  className="remove-item"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="cart-total">
          <strong>Total: ${total.toFixed(2)}</strong>
        </div>
        <button className="checkout-button">
          Proceed to Checkout
        </button>
      </div>
    );
  };

  /**
   * Render product grid for shop page
   */
  const renderProductGrid = (products) => {
    if (!products || products.length === 0) return null;

    return (
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.name} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-price">{product.price}</p>
              <button 
                className="add-to-cart-btn"
                onClick={() => handleCartAction('add', product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render page content based on type
   */
  const renderPageContent = () => {
    const pageData = getCurrentPageData();
    
    switch (pageData.type) {
      case 'homepage':
        return (
          <div className="homepage-content">
            {/* Hero Section */}
            {pageData.content.hero && (
              <section className="hero-section">
                <div className="hero-content">
                  <h1>{pageData.content.hero.headline}</h1>
                  <p>{pageData.content.hero.subheadline}</p>
                  {pageData.content.hero.cta && (
                    <div className="hero-cta">
                      <button 
                        className="cta-primary"
                        onClick={() => {
                          // Find the first CTA page and navigate to it
                          const firstCTAPage = pages.find(p => p.type !== 'about' && p.type !== 'contact');
                          if (firstCTAPage) {
                            navigateToPage(firstCTAPage.slug);
                          }
                        }}
                      >
                        {pageData.content.hero.cta.primary}
                      </button>
                      <button 
                        className="cta-secondary"
                        onClick={() => navigateToPage('/about')}
                      >
                        {pageData.content.hero.cta.secondary}
                      </button>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Services Section */}
            {pageData.content.services && (
              <section className="services-section">
                <h2>{pageData.content.services.headline}</h2>
                <div className="services-grid">
                  {pageData.content.services.services && pageData.content.services.services.map((service, index) => (
                    <div key={index} className="service-card">
                      <h3>{service.name}</h3>
                      <p>{service.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Testimonials Section */}
            {pageData.content.testimonials && (
              <section className="testimonials-section">
                <h2>{pageData.content.testimonials.headline}</h2>
                <div className="testimonials-grid">
                  {pageData.content.testimonials.testimonials && pageData.content.testimonials.testimonials.map((testimonial, index) => (
                    <div key={index} className="testimonial-card">
                      <p>"{testimonial.text}"</p>
                      <div className="testimonial-author">
                        <strong>{testimonial.author}</strong>
                        {testimonial.company && <span>, {testimonial.company}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        );

      case 'trial':
        return (
          <div className="trial-page">
            <section className="page-hero">
              <h1>{pageData.content.hero.headline}</h1>
              <p>{pageData.content.hero.subheadline}</p>
              {pageData.content.hero.benefits && (
                <ul className="benefits-list">
                  {pageData.content.hero.benefits.map((benefit, index) => (
                    <li key={index}>✓ {benefit}</li>
                  ))}
                </ul>
              )}
            </section>

            <section className="trial-form-section">
              {pageData.content.form && renderForm(pageData.content.form, 'trial-signup')}
            </section>

            {pageData.content.testimonial && (
              <section className="social-proof">
                <div className="testimonial-highlight">
                  <p>"{pageData.content.testimonial.text}"</p>
                  <div className="author">
                    - {pageData.content.testimonial.author}, {pageData.content.testimonial.company}
                  </div>
                </div>
              </section>
            )}
          </div>
        );

      case 'shop':
        return (
          <div className="shop-page">
            <section className="page-hero">
              <h1>{pageData.content.hero.headline}</h1>
              <p>{pageData.content.hero.subheadline}</p>
            </section>

            {pageData.content.categories && (
              <section className="categories-section">
                <div className="category-filters">
                  {pageData.content.categories.map((category, index) => (
                    <button key={index} className="category-filter">
                      {category}
                    </button>
                  ))}
                </div>
              </section>
            )}

            <section className="products-section">
              {pageData.content.products && renderProductGrid(pageData.content.products)}
            </section>

            <section className="cart-section">
              {renderShoppingCart()}
            </section>
          </div>
        );

      case 'reservation':
        return (
          <div className="reservation-page">
            <section className="page-hero">
              <h1>{pageData.content.hero.headline}</h1>
              <p>{pageData.content.hero.subheadline}</p>
            </section>

            {pageData.content.services && (
              <section className="bookable-services">
                <h2>Available Services</h2>
                <div className="services-list">
                  {pageData.content.services.map((service, index) => (
                    <div key={index} className="service-option">
                      <div className="service-info">
                        <h3>{service.name}</h3>
                        <p>{service.duration} - {service.price}</p>
                      </div>
                      <button 
                        className={`select-service ${selectedServices.includes(service.name) ? 'selected' : ''}`}
                        onClick={() => {
                          setSelectedServices(prev => 
                            prev.includes(service.name) 
                              ? prev.filter(s => s !== service.name)
                              : [...prev, service.name]
                          );
                        }}
                      >
                        {selectedServices.includes(service.name) ? 'Selected' : 'Select'}
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="reservation-form-section">
              {pageData.content.form && renderForm(pageData.content.form, 'reservation')}
            </section>
          </div>
        );

      case 'contact':
        return (
          <div className="contact-page">
            <section className="page-hero">
              <h1>{pageData.content.hero.headline}</h1>
              <p>{pageData.content.hero.subheadline}</p>
            </section>

            <div className="contact-content">
              <div className="contact-info">
                {pageData.content.contactInfo && (
                  <div className="contact-details">
                    <h3>Contact Information</h3>
                    <p>📍 {pageData.content.contactInfo.address}</p>
                    <p>📞 {pageData.content.contactInfo.phone}</p>
                    <p>✉️ {pageData.content.contactInfo.email}</p>
                  </div>
                )}

                {pageData.content.hours && (
                  <div className="business-hours">
                    <h3>Business Hours</h3>
                    {Object.entries(pageData.content.hours).map(([days, hours]) => (
                      <p key={days}><strong>{days}:</strong> {hours}</p>
                    ))}
                  </div>
                )}
              </div>

              <div className="contact-form">
                {pageData.content.form && renderForm(pageData.content.form, 'contact')}
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="generic-page">
            <section className="page-hero">
              <h1>{pageData.title}</h1>
            </section>
            <section className="page-content">
              <div dangerouslySetInnerHTML={{ __html: pageData.content.html || '<p>Page content coming soon...</p>' }} />
            </section>
          </div>
        );
    }
  };

  /**
   * Render footer
   */
  const renderFooter = () => (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>{business.name}</h3>
          <p>{business.tagline}</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            {navigation.footer.map((link) => (
              <li key={link.slug}>
                <button onClick={() => navigateToPage(link.slug)}>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-section">
          <h4>Connect With Us</h4>
          <div className="social-links">
            {websiteData.metadata.socialMedia && Object.entries(websiteData.metadata.socialMedia).map(([platform, url]) => (
              <a key={platform} href={url} target="_blank" rel="noopener noreferrer">
                {platform.charAt(0).toUpperCase() + platform.slice(1)}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>{homepage.content.footer?.copyright || `© ${new Date().getFullYear()} ${business.name}. All rights reserved.`}</p>
        
        {/* Subtle exploration option */}
        <button 
          className="explore-another-btn"
          onClick={onExploreAnother}
          title="Generate a different business website"
        >
          🔄 Explore Another Business
        </button>
      </div>
    </footer>
  );

  return (
    <div className="self-contained-website">
      {renderNavigation()}
      {renderSuccessMessage()}
      
      <main className="site-content">
        {renderPageContent()}
      </main>

      {renderFooter()}

      {/* Embedded Styles */}
      <style jsx>{`
        .self-contained-website {
          min-height: 100vh;
          background: white;
        }

        /* Navigation */
        .site-navigation {
          background: #1f2937;
          color: white;
          padding: 1rem 0;
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-brand {
          cursor: pointer;
        }

        .nav-brand h1 {
          margin: 0;
          font-size: 1.5rem;
        }

        .tagline {
          font-size: 0.875rem;
          opacity: 0.8;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }

        .nav-link {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          padding: 0.5rem 1rem;
          border-radius: 0.25rem;
          transition: all 0.2s;
        }

        .nav-link:hover,
        .nav-link.active {
          background: rgba(255, 255, 255, 0.1);
        }

        .cart-indicator {
          background: #059669;
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 1rem;
          cursor: pointer;
        }

        /* Success Messages */
        .success-banner {
          background: #d1fae5;
          border: 1px solid #10b981;
          padding: 1rem;
          margin: 1rem 0;
        }

        .success-content {
          display: flex;
          align-items: center;
          gap: 1rem;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .success-icon {
          font-size: 1.25rem;
        }

        .close-button {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          margin-left: auto;
        }

        /* Main Content */
        .site-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        /* Hero Sections */
        .hero-section,
        .page-hero {
          text-align: center;
          padding: 4rem 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          margin: -2rem -2rem 3rem -2rem;
        }

        .hero-content h1,
        .page-hero h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .hero-content p,
        .page-hero p {
          font-size: 1.25rem;
          margin-bottom: 2rem;
          opacity: 0.9;
        }

        .benefits-list {
          list-style: none;
          padding: 0;
          max-width: 600px;
          margin: 2rem auto;
          text-align: left;
        }

        .benefits-list li {
          padding: 0.5rem 0;
          font-size: 1.1rem;
        }

        .hero-cta {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .cta-primary,
        .cta-secondary {
          padding: 1rem 2rem;
          border: none;
          border-radius: 0.5rem;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cta-primary {
          background: white;
          color: #667eea;
        }

        .cta-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }

        .cta-secondary {
          background: rgba(255, 255, 255, 0.2);
          color: white;
          border: 2px solid white;
        }

        .cta-secondary:hover {
          background: white;
          color: #667eea;
        }

        /* Grid Layouts */
        .services-grid,
        .testimonials-grid,
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .service-card,
        .testimonial-card,
        .product-card {
          padding: 2rem;
          border: 1px solid #e5e7eb;
          border-radius: 0.5rem;
          background: white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s;
        }

        .service-card:hover,
        .testimonial-card:hover,
        .product-card:hover {
          transform: translateY(-2px);
        }

        /* Product Cards */
        .product-image {
          width: 100%;
          height: 200px;
          background: #f3f4f6;
          border-radius: 0.5rem;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 0.5rem;
        }

        .product-info h3 {
          margin: 0 0 0.5rem 0;
        }

        .product-price {
          font-size: 1.25rem;
          font-weight: bold;
          color: #059669;
          margin-bottom: 1rem;
        }

        .add-to-cart-btn {
          width: 100%;
          padding: 0.75rem;
          background: #059669;
          color: white;
          border: none;
          border-radius: 0.25rem;
          cursor: pointer;
          font-weight: bold;
        }

        .add-to-cart-btn:hover {
          background: #047857;
        }

        /* Shopping Cart */
        .shopping-cart {
          background: #f9fafb;
          padding: 2rem;
          border-radius: 0.5rem;
          margin-top: 2rem;
        }

        .cart-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          border-bottom: 1px solid #e5e7eb;
        }

        .item-controls {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .item-controls button {
          padding: 0.25rem 0.5rem;
          border: 1px solid #d1d5db;
          background: white;
          cursor: pointer;
        }

        .remove-item {
          background: #ef4444 !important;
          color: white !important;
          border: none !important;
          padding: 0.5rem 1rem !important;
          border-radius: 0.25rem;
        }

        .cart-total {
          text-align: right;
          padding: 1rem;
          font-size: 1.25rem;
        }

        .checkout-button {
          width: 100%;
          padding: 1rem;
          background: #1f2937;
          color: white;
          border: none;
          border-radius: 0.5rem;
          font-weight: bold;
          cursor: pointer;
        }

        /* Forms */
        .website-form {
          max-width: 600px;
          margin: 2rem auto;
          padding: 2rem;
          background: #f9fafb;
          border-radius: 0.5rem;
        }

        .form-fields {
          display: grid;
          gap: 1.5rem;
        }

        .form-field label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: bold;
        }

        .required {
          color: #ef4444;
        }

        .form-field input,
        .form-field textarea,
        .form-field select {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.25rem;
          font-size: 1rem;
        }

        .form-submit {
          width: 100%;
          padding: 1rem;
          background: #059669;
          color: white;
          border: none;
          border-radius: 0.5rem;
          font-weight: bold;
          cursor: pointer;
          margin-top: 1rem;
        }

        .form-submit:hover {
          background: #047857;
        }

        .form-disclaimer {
          text-align: center;
          font-size: 0.875rem;
          color: #6b7280;
          margin-top: 1rem;
        }

        /* Services List */
        .services-list {
          display: grid;
          gap: 1rem;
        }

        .service-option {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border: 1px solid #e5e7eb;
          border-radius: 0.5rem;
        }

        .select-service {
          padding: 0.5rem 1rem;
          border: 1px solid #059669;
          background: white;
          color: #059669;
          cursor: pointer;
          border-radius: 0.25rem;
        }

        .select-service.selected {
          background: #059669;
          color: white;
        }

        /* Contact Page */
        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          margin-top: 2rem;
        }

        .contact-details h3,
        .business-hours h3 {
          margin-bottom: 1rem;
        }

        .contact-details p,
        .business-hours p {
          margin: 0.5rem 0;
        }

        /* Footer */
        .site-footer {
          background: #1f2937;
          color: white;
          padding: 3rem 0 1rem;
          margin-top: 4rem;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .footer-section h3,
        .footer-section h4 {
          margin-bottom: 1rem;
        }

        .footer-section ul {
          list-style: none;
          padding: 0;
        }

        .footer-section ul li {
          margin: 0.5rem 0;
        }

        .footer-section button {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          text-align: left;
          padding: 0;
        }

        .footer-section button:hover {
          text-decoration: underline;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-links a {
          color: white;
          text-decoration: none;
          padding: 0.5rem;
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 0.25rem;
        }

        .social-links a:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .footer-bottom {
          max-width: 1200px;
          margin: 2rem auto 0;
          padding: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .explore-another-btn {
          background: rgba(255, 255, 255, 0.1);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.3);
          padding: 0.5rem 1rem;
          border-radius: 0.25rem;
          cursor: pointer;
          font-size: 0.875rem;
          transition: all 0.2s;
        }

        .explore-another-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .nav-container,
          .hero-cta {
            flex-direction: column;
            gap: 1rem;
          }

          .nav-links {
            flex-wrap: wrap;
            justify-content: center;
          }

          .hero-content h1,
          .page-hero h1 {
            font-size: 2rem;
          }

          .contact-content {
            grid-template-columns: 1fr;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }

          .site-content {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default SelfContainedWebsite;