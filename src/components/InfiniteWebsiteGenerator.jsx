import React, { useState, useEffect, useRef } from 'react';
import AgentCoordinator from '../services/agent-coordinator.js';
import CompleteWebsiteGenerator from '../services/complete-website-generator.js';
import SelfContainedWebsite from './SelfContainedWebsite.jsx';

/**
 * InfiniteWebsiteGenerator - Main component that generates self-contained functional websites
 * Uses the Agent OS architecture to create complete, interactive business websites
 */
const InfiniteWebsiteGenerator = () => {
  const [currentWebsite, setCurrentWebsite] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [generationHistory, setGenerationHistory] = useState([]);
  const [metrics, setMetrics] = useState({});
  const [showMetrics, setShowMetrics] = useState(false);
  
  const agentCoordinatorRef = useRef(null);
  const completeWebsiteGeneratorRef = useRef(null);
  const generationCountRef = useRef(0);

  // Initialize Agent Coordinator and Complete Website Generator
  useEffect(() => {
    agentCoordinatorRef.current = new AgentCoordinator({
      enableLogging: true,
      performanceMode: 'balanced',
      cacheEnabled: true,
      maxCacheSize: 50
    });

    completeWebsiteGeneratorRef.current = new CompleteWebsiteGenerator({
      enableLogging: true,
      maxPagesPerSite: 8,
      generateAllCTAPages: true
    });
  }, []);

  /**
   * Generate a new complete self-contained website
   */
  const generateWebsite = async (context = {}) => {
    if (isGenerating) return;
    
    setIsGenerating(true);
    setError(null);

    try {
      const startTime = performance.now();
      
      // First, generate the base website structure using Agent Coordinator
      const baseWebsite = await agentCoordinatorRef.current.generateWebsite({
        ...context,
        previousWebsite: currentWebsite?.baseWebsite,
        generationCount: generationCountRef.current,
        userPreferences: getUserPreferences()
      });

      // Then, generate the complete self-contained website with all functional pages
      const completeWebsite = await completeWebsiteGeneratorRef.current.generateCompleteWebsite(
        baseWebsite,
        {
          includeEcommerce: context.includeEcommerce,
          includeBooking: context.includeBooking,
          ...context
        }
      );

      const generationTime = performance.now() - startTime;

      // Combine base website data with complete website structure
      const finalWebsite = {
        ...completeWebsite,
        baseWebsite,
        cached: baseWebsite.cached || false
      };

      // Update state
      setCurrentWebsite(finalWebsite);
      setGenerationHistory(prev => [...prev.slice(-19), finalWebsite]); // Keep last 20
      generationCountRef.current++;

      // Update metrics
      const newMetrics = agentCoordinatorRef.current.getMetrics();
      setMetrics({
        ...newMetrics,
        lastGeneration: {
          time: Math.round(generationTime),
          businessType: baseWebsite.metadata.businessType,
          subtype: baseWebsite.metadata.subtype,
          totalPages: finalWebsite.pages.length + 1, // +1 for homepage
          cached: finalWebsite.cached || false
        }
      });

      // Scroll to top smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Log generation for analytics
      console.log('Complete website generated:', {
        businessType: baseWebsite.metadata.businessType,
        totalPages: finalWebsite.pages.length + 1,
        generationTime: Math.round(generationTime),
        cached: finalWebsite.cached || false
      });

    } catch (err) {
      console.error('Website generation failed:', err);
      setError(`Failed to generate website: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  /**
   * Get user preferences based on interaction history
   */
  const getUserPreferences = () => {
    if (generationHistory.length === 0) return {};

    const businessTypes = generationHistory.map(w => w.baseWebsite?.metadata?.businessType || w.metadata?.businessType);
    const favoriteTypes = getMostFrequent(businessTypes.filter(Boolean));
    
    return {
      favoriteBusinessTypes: favoriteTypes,
      sessionLength: generationHistory.length,
      averageEngagementTime: calculateAverageEngagementTime()
    };
  };

  /**
   * Get most frequent items from array
   */
  const getMostFrequent = (arr) => {
    const frequency = {};
    arr.forEach(item => frequency[item] = (frequency[item] || 0) + 1);
    
    return Object.entries(frequency)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([item]) => item);
  };

  /**
   * Calculate average engagement time
   */
  const calculateAverageEngagementTime = () => {
    if (generationHistory.length < 2) return 0;
    
    const times = generationHistory.map(w => w.generated ? new Date(w.generated).getTime() : Date.now());
    const intervals = [];
    
    for (let i = 1; i < times.length; i++) {
      intervals.push(times[i] - times[i-1]);
    }
    
    return intervals.length > 0 ? 
      Math.round(intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length / 1000) : 0;
  };

  /**
   * Start a fresh journey
   */
  const startNewJourney = () => {
    setGenerationHistory([]);
    setCurrentWebsite(null);
    generationCountRef.current = 0;
    agentCoordinatorRef.current?.clearCache();
    completeWebsiteGeneratorRef.current = new CompleteWebsiteGenerator({
      enableLogging: true,
      maxPagesPerSite: 8,
      generateAllCTAPages: true
    });
    generateWebsite({ freshStart: true });
  };

  /**
   * Handle exploring another business website
   */
  const handleExploreAnother = () => {
    generateWebsite({ 
      exploreAnother: true,
      previousBusinessType: currentWebsite?.baseWebsite?.metadata?.businessType || currentWebsite?.metadata?.businessType
    });
  };

  /**
   * Render metrics dashboard
   */
  const renderMetrics = () => {
    if (!showMetrics) return null;

    return (
      <div className="metrics-dashboard">
        <h3>Generation Metrics</h3>
        <div className="metrics-grid">
          <div className="metric-item">
            <div className="metric-value">{metrics.totalGenerated || 0}</div>
            <div className="metric-label">Websites Generated</div>
          </div>
          <div className="metric-item">
            <div className="metric-value">{Math.round(metrics.averageGenerationTime || 0)}ms</div>
            <div className="metric-label">Avg Generation Time</div>
          </div>
          <div className="metric-item">
            <div className="metric-value">{Math.round(metrics.cacheHitRate || 0)}%</div>
            <div className="metric-label">Cache Hit Rate</div>
          </div>
          <div className="metric-item">
            <div className="metric-value">{generationHistory.length}</div>
            <div className="metric-label">Session Length</div>
          </div>
        </div>
        {metrics.lastGeneration && (
          <div className="last-generation">
            <h4>Last Generation</h4>
            <p>
              <strong>{metrics.lastGeneration.businessType}</strong> 
              ({metrics.lastGeneration.subtype}) - 
              {metrics.lastGeneration.totalPages} pages - 
              {metrics.lastGeneration.time}ms
              {metrics.lastGeneration.cached && ' (cached)'}
            </p>
          </div>
        )}
      </div>
    );
  };

  // Auto-generate first website on mount
  useEffect(() => {
    if (!currentWebsite && !isGenerating) {
      generateWebsite({ initialGeneration: true });
    }
  }, []);

  return (
    <div className="infinite-website-generator">
      {/* Top Controls - Only shown during loading or for metrics */}
      {(isGenerating || showMetrics || error || !currentWebsite) && (
        <div className="generator-controls">
          <div className="control-group">
            <div className="generator-brand">
              <span className="brand-icon">∞</span>
              <span className="brand-text">Infinite Websites</span>
              {generationCountRef.current > 0 && (
                <span className="generation-counter">#{generationCountRef.current}</span>
              )}
            </div>
          </div>

          <div className="control-group">
            <button
              onClick={() => setShowMetrics(!showMetrics)}
              className="control-button metrics-toggle"
              title="Toggle Metrics"
            >
              📊
            </button>
            
            <button
              onClick={() => generateWebsite()}
              disabled={isGenerating}
              className="control-button generate-button"
            >
              {isGenerating ? '⏳ Generating...' : '🎲 Generate New Site'}
            </button>
            
            <button
              onClick={startNewJourney}
              className="control-button new-journey-button"
              title="Start Fresh Journey"
            >
              🔄 New Journey
            </button>
          </div>
        </div>
      )}

      {/* Metrics Dashboard */}
      {renderMetrics()}

      {/* Error Display */}
      {error && (
        <div className="error-banner">
          <p>⚠️ {error}</p>
          <button onClick={() => generateWebsite()} className="retry-button">
            Try Again
          </button>
        </div>
      )}

      {/* Loading State */}
      {isGenerating && (
        <div className="generation-loading">
          <div className="loading-animation">
            <div className="loading-spinner"></div>
          </div>
          <h2>Creating Your Complete Business Website...</h2>
          <div className="loading-progress">
            <div className="progress-step">
              <span className="step-icon">🏢</span>
              <span>Generating business identity...</span>
            </div>
            <div className="progress-step">
              <span className="step-icon">🎨</span>
              <span>Designing website layout...</span>
            </div>
            <div className="progress-step">
              <span className="step-icon">📝</span>
              <span>Creating authentic content...</span>
            </div>
            <div className="progress-step">
              <span className="step-icon">🔗</span>
              <span>Building functional pages...</span>
            </div>
            <div className="progress-step">
              <span className="step-icon">⚡</span>
              <span>Adding interactive features...</span>
            </div>
          </div>
          <p className="loading-subtext">Every button will work, every link will lead somewhere meaningful</p>
        </div>
      )}

      {/* Welcome State */}
      {!currentWebsite && !isGenerating && (
        <div className="welcome-state">
          <div className="welcome-icon">∞</div>
          <h1>Welcome to Infinite Websites</h1>
          <p>
            Experience complete, functional business websites where every button works and every link leads somewhere meaningful. 
            Each site is a fully self-contained experience with working forms, shopping carts, booking systems, and more.
          </p>
          <div className="welcome-features">
            <div className="feature-item">
              <span className="feature-icon">🛒</span>
              <span>Functional shopping carts</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📅</span>
              <span>Working booking systems</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📧</span>
              <span>Contact forms that submit</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🔄</span>
              <span>Internal page navigation</span>
            </div>
          </div>
          <button
            onClick={() => generateWebsite()}
            className="start-journey-button"
          >
            Generate Your First Website
          </button>
        </div>
      )}

      {/* Generated Website Display */}
      {currentWebsite && !isGenerating && (
        <SelfContainedWebsite 
          websiteData={currentWebsite}
          onExploreAnother={handleExploreAnother}
        />
      )}

      {/* Embedded Styles */}
      <style jsx>{`
        .infinite-website-generator {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .generator-controls {
          position: sticky;
          top: 0;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 1000;
        }

        .generator-brand {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: bold;
          font-size: 1.25rem;
        }

        .brand-icon {
          font-size: 2rem;
          color: #667eea;
        }

        .generation-counter {
          background: #667eea;
          color: white;
          padding: 0.25rem 0.5rem;
          border-radius: 1rem;
          font-size: 0.875rem;
        }

        .control-group {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .control-button {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 0.5rem;
          background: #667eea;
          color: white;
          cursor: pointer;
          transition: all 0.2s;
          font-weight: 500;
        }

        .control-button:hover {
          background: #5a67d8;
          transform: translateY(-1px);
        }

        .control-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .metrics-dashboard {
          background: rgba(0, 0, 0, 0.8);
          color: white;
          padding: 1.5rem;
          margin: 1rem 2rem;
          border-radius: 1rem;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
          margin-top: 1rem;
        }

        .metric-item {
          text-align: center;
        }

        .metric-value {
          font-size: 2rem;
          font-weight: bold;
          color: #667eea;
        }

        .metric-label {
          font-size: 0.875rem;
          opacity: 0.8;
        }

        .error-banner {
          background: #fed7d7;
          color: #c53030;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .generation-loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 80vh;
          color: white;
          text-align: center;
          padding: 2rem;
        }

        .loading-animation {
          margin-bottom: 2rem;
        }

        .loading-spinner {
          width: 80px;
          height: 80px;
          border: 4px solid rgba(255, 255, 255, 0.3);
          border-top: 4px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .generation-loading h2 {
          font-size: 2.5rem;
          margin-bottom: 2rem;
          font-weight: bold;
        }

        .loading-progress {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin: 2rem 0;
          max-width: 400px;
        }

        .progress-step {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 0.5rem;
          animation: fadeInUp 0.5s ease-out;
        }

        .step-icon {
          font-size: 1.5rem;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .loading-subtext {
          font-size: 1.1rem;
          opacity: 0.9;
          line-height: 1.6;
          max-width: 600px;
        }

        .welcome-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 80vh;
          color: white;
          text-align: center;
          padding: 2rem;
        }

        .welcome-icon {
          font-size: 6rem;
          margin-bottom: 2rem;
          opacity: 0.9;
        }

        .welcome-state h1 {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
          font-weight: bold;
        }

        .welcome-state > p {
          font-size: 1.3rem;
          max-width: 700px;
          margin-bottom: 3rem;
          opacity: 0.9;
          line-height: 1.6;
        }

        .welcome-features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
          max-width: 800px;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 0.5rem;
          backdrop-filter: blur(5px);
        }

        .feature-icon {
          font-size: 1.5rem;
        }

        .start-journey-button {
          padding: 1.5rem 3rem;
          font-size: 1.3rem;
          background: white;
          color: #667eea;
          border: none;
          border-radius: 2rem;
          cursor: pointer;
          font-weight: bold;
          transition: all 0.3s;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .start-journey-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }

        @media (max-width: 768px) {
          .generator-controls {
            flex-direction: column;
            gap: 1rem;
            padding: 1rem;
          }

          .control-group {
            width: 100%;
            justify-content: center;
          }

          .welcome-state h1 {
            font-size: 2.5rem;
          }

          .generation-loading h2 {
            font-size: 2rem;
          }

          .welcome-features {
            grid-template-columns: 1fr;
          }

          .loading-progress {
            max-width: 300px;
          }
        }
      `}</style>
    </div>
  );
};

export default InfiniteWebsiteGenerator;